import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import {
  findCardByPublicToken,
  findCardById,
  activateCardByToken,
} from '@/smartlink/repositories/card.repository';
import { findUserByEmail, createUser } from '@/smartlink/repositories/user.repository';
import { createBusiness } from '@/smartlink/repositories/business.repository';
import { upsertPageWithModules } from '@/smartlink/repositories/page.repository';
import { verifyPassword, hashPassword } from '@/smartlink/utils/crypto';
import { isValidDestinationUrl } from '@/smartlink/utils/url-validator';
import { signJwt } from '@/smartlink/utils/jwt';
import { AUTH_COOKIE_NAME } from '@/smartlink/services/auth.service';
import { SessionData, UserRole } from '@/smartlink/types/auth';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    // Accept either public token (e.g. 8xKp92LmQw7Z) or UUID id
    const card = (await findCardByPublicToken(id)) || (await findCardById(id));

    if (!card) {
      return NextResponse.json(
        { success: false, error: 'Physical SmartLink card not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      card: {
        id: card.id,
        internalCode: card.internalCode,
        publicToken: card.publicToken,
        planTier: card.planTier,
        isActivated: Boolean(card.directUrl || card.landingPageId),
        activeMode: card.activeMode,
        currentDestination: card.directUrl || (card.landingPage ? `/smartlink/p/${card.landingPage.slug}` : null),
        physicalStatus: card.physicalStatus,
        businessName: card.business?.name || null,
        landingPageSlug: card.landingPage?.slug || null,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal error' },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const { mode, editPassword, newPassword } = body;

    if (!editPassword || typeof editPassword !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Please enter the QR edit password / PIN from card packaging' },
        { status: 400 }
      );
    }

    const card = (await findCardByPublicToken(id)) || (await findCardById(id));
    if (!card) {
      return NextResponse.json(
        { success: false, error: 'Card not found' },
        { status: 404 }
      );
    }

    // Verify Password against activationPin OR editPasswordHash
    let isPasswordValid = false;

    // Check custom editPasswordHash first if user previously set one
    if (card.editPasswordHash) {
      isPasswordValid = verifyPassword(editPassword.trim(), card.editPasswordHash);
    }

    // Also check default activationPin (e.g. "849201" from physical packaging)
    if (!isPasswordValid && card.activationPin) {
      if (editPassword.trim() === card.activationPin.trim()) {
        isPasswordValid = true;
      }
    }

    // Fallback if neither was set yet (e.g. legacy cards initialized before PINs)
    if (!card.editPasswordHash && !card.activationPin) {
      isPasswordValid = true;
    }

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          error: 'Incorrect QR edit password / PIN. Please check the code printed on your card or packaging.',
        },
        { status: 401 }
      );
    }

    // =========================================================================
    // MODE B: MULTI-LINK LANDING PAGE + DASHBOARD ACCOUNT (₹499 / ₹999 PLANS)
    // =========================================================================
    if (mode === 'MULTI_LINK') {
      if (card.planTier === 'TIER_299' || card.planTier === 'TIER_199') {
        return NextResponse.json(
          {
            success: false,
            error: 'The Starter Card supports single direct redirect (Google Reviews, Instagram, WhatsApp, etc.). Multi-link landing pages and dashboard access are available exclusively on Pro and Growth plans.',
          },
          { status: 403 }
        );
      }

      const {
        businessName,
        slug: rawSlug,
        ownerName,
        email,
        password,
        links,
        profileImage,
        reviewShieldEnabled,
      } = body;

      if (!businessName || typeof businessName !== 'string' || businessName.trim().length < 2) {
        return NextResponse.json(
          { success: false, error: 'Please enter a valid business name (at least 2 characters).' },
          { status: 400 }
        );
      }

      if (!email || typeof email !== 'string' || !email.includes('@')) {
        return NextResponse.json(
          { success: false, error: 'Please enter a valid email address for dashboard login.' },
          { status: 400 }
        );
      }

      if (!password || typeof password !== 'string' || password.length < 6) {
        return NextResponse.json(
          { success: false, error: 'Dashboard login password must be at least 6 characters.' },
          { status: 400 }
        );
      }

      // Format clean slug
      let pageSlug = (rawSlug || businessName)
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');

      if (!pageSlug || pageSlug.length < 2) {
        pageSlug = 'biz-1';
      }

      // Check if slug exists in DB, append clean sequential numbers (-1, -2, etc.) if taken
      let counter = 1;
      let finalSlug = pageSlug;
      while (true) {
        const existing = await prisma.sLBusiness.findUnique({ where: { slug: finalSlug } });
        if (!existing) break;
        finalSlug = `${pageSlug}-${counter}`;
        counter++;
      }
      pageSlug = finalSlug;

      // Find or create user
      const existingUser = await findUserByEmail(email);
      let userId: string;
      let userName = (ownerName || businessName).trim();
      let userEmail = email.trim().toLowerCase();
      let userRole: UserRole = 'BUSINESS_OWNER';

      if (existingUser) {
        if (!verifyPassword(password, existingUser.passwordHash)) {
          return NextResponse.json(
            {
              success: false,
              error: 'An account with this email already exists. Please enter your existing dashboard password to link this card.',
            },
            { status: 401 }
          );
        }
        userId = existingUser.id;
        userName = existingUser.name;
        userEmail = existingUser.email;
        userRole = existingUser.role as UserRole;
      } else {
        const newUser = await createUser({
          email: userEmail,
          passwordHash: hashPassword(password),
          name: userName,
          role: 'BUSINESS_OWNER',
        });
        userId = newUser.id;
      }

      // Check if user already has an existing business (e.g. adding 2nd or 3rd card)
      let business: any;
      const existingBusiness = existingUser?.memberships?.[0]?.business;

      if (existingBusiness) {
        business = existingBusiness;
      } else {
        // Create new Business
        business = await createBusiness({
          name: businessName.trim(),
          slug: pageSlug,
          logoUrl: profileImage || null,
          planTier: card.planTier,
          ownerUserId: userId,
        });
      }

      // Check if business already has an existing landing page
      let page = await prisma.sLPage.findFirst({
        where: { businessId: business.id },
      });

      if (!page) {
        // Prepare Modules stack
        const modules: any[] = [];
        let orderIndex = 0;

        // 1. Google Review Module
        if (links?.googleReview && links.googleReview.trim()) {
          modules.push({
            type: 'REVIEW',
            title: 'Review Us on Google',
            subtitle: reviewShieldEnabled
              ? 'Rate your 5-star experience with us'
              : 'Tap to leave your review on Google',
            configJson: { url: links.googleReview.trim(), reviewShield: Boolean(reviewShieldEnabled) },
            order: orderIndex++,
            isVisible: true,
          });
        }

        // 2. WhatsApp Module
        if (links?.whatsapp && links.whatsapp.trim()) {
          const phone = links.whatsapp.replace(/[^0-9]/g, '');
          modules.push({
            type: 'WHATSAPP',
            title: 'Chat & Order on WhatsApp',
            subtitle: 'Instant response on WhatsApp',
            configJson: { phone, message: `Hi ${business.name}, I connected via SmartLink!` },
            order: orderIndex++,
            isVisible: true,
          });
        }

        // 3. Instagram / Social Module
        if (links?.instagram && links.instagram.trim()) {
          let igUrl = links.instagram.trim();
          if (!igUrl.startsWith('http')) {
            igUrl = `https://instagram.com/${igUrl.replace(/^@/, '')}`;
          }
          modules.push({
            type: 'SOCIAL',
            title: 'Follow Us on Instagram',
            subtitle: 'Check out our latest stories & updates',
            configJson: { url: igUrl, instagram: igUrl },
            order: orderIndex++,
            isVisible: true,
          });
        }

        // 4. Menu / Website Module
        if (links?.websiteOrMenu && links.websiteOrMenu.trim()) {
          let menuUrl = links.websiteOrMenu.trim();
          if (!menuUrl.startsWith('http://') && !menuUrl.startsWith('https://')) {
            menuUrl = `https://${menuUrl}`;
          }
          modules.push({
            type: 'MENU',
            title: 'Digital Menu & Website',
            subtitle: 'Explore our catalog & offerings',
            configJson: { url: menuUrl, menuUrl },
            order: orderIndex++,
            isVisible: true,
          });
        }

        // 5. UPI Payment Module
        if (links?.upiId && typeof links.upiId === 'string' && links.upiId.trim()) {
          modules.push({
            type: 'BOOKING',
            title: 'Pay via UPI',
            subtitle: 'Scan QR or pay directly via any UPI app',
            configJson: {
              isUpi: true,
              upiId: links.upiId.trim(),
              merchantName: business.name,
              paymentNote: `${business.name} Payment`,
            },
            order: orderIndex++,
            isVisible: true,
          });
        }

        // 6. Custom Manual Buttons (Title & URL)
        const customLinksInput = Array.isArray(links?.customLinks) ? links.customLinks : [];
        for (const item of customLinksInput) {
          if (item?.title?.trim() && item?.url?.trim()) {
            let customUrl = item.url.trim();
            if (
              !customUrl.startsWith('http://') &&
              !customUrl.startsWith('https://') &&
              !customUrl.startsWith('tel:') &&
              !customUrl.startsWith('mailto:')
            ) {
              customUrl = `https://${customUrl}`;
            }
            modules.push({
              type: 'OFFERS',
              title: item.title.trim(),
              subtitle: '',
              configJson: { url: customUrl, isCustom: true, icon: '🔗' },
              order: orderIndex++,
              isVisible: true,
            });
          }
        }

        // Fallback module if no links provided
        if (modules.length === 0) {
          modules.push({
            type: 'REVIEW',
            title: 'Review Us on Google',
            subtitle: 'Share your feedback with us',
            configJson: { url: 'https://google.com' },
            order: 0,
            isVisible: true,
          });
        }

        // Create SmartLinkPage with modules
        page = await upsertPageWithModules({
          businessId: business.id,
          data: {
            title: business.name,
            slug: business.slug,
            description: 'Scan or tap to connect with us!',
            profileImageUrl: profileImage || business.logoUrl || null,
            logoUrl: profileImage || business.logoUrl || null,
            themeColor: card.planTier === 'TIER_999' ? '#059669' : '#ea580c',
            backgroundColor: '#090d16',
            buttonStyle: 'rounded-2xl',
            isPublished: true,
            modules,
          },
        });
      }

      // Link card to landing page
      await prisma.sLCard.update({
        where: { id: card.id },
        data: {
          activeMode: 'LANDING_PAGE',
          landingPageId: page?.id,
          businessId: business.id,
          assignmentStatus: 'ASSIGNED',
          physicalStatus: 'VERIFIED',
        },
      });

      // Create session JWT token and set auth cookie
      const sessionPayload: Omit<SessionData, 'exp'> = {
        userId,
        email: userEmail,
        name: userName,
        role: userRole,
        businessId: business.id,
        businessRole: 'BUSINESS_OWNER',
      };
      const token = signJwt(sessionPayload);

      const response = NextResponse.json({
        success: true,
        message: 'Your Multi-Link Landing Page and Business Dashboard are now live!',
        mode: 'MULTI_LINK',
        pageSlug,
        pageUrl: `/smartlink/p/${pageSlug}`,
        dashboardUrl: '/smartlink/dashboard',
      });

      response.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    // =========================================================================
    // MODE A: SINGLE DIRECT REDIRECT (AND OPTIONAL PRO/GROWTH ACCOUNT SETUP)
    // =========================================================================
    const { targetUrl, createAccount, businessName: directBusinessName, email: directEmail, password: directPassword } = body;
    if (!targetUrl || typeof targetUrl !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid destination target URL' },
        { status: 400 }
      );
    }

    // Validate destination URL against SSRF / loopback
    const urlValidation = isValidDestinationUrl(targetUrl.trim());
    if (!urlValidation.valid) {
      return NextResponse.json(
        { success: false, error: urlValidation.error || 'Destination URL is invalid or unsafe.' },
        { status: 400 }
      );
    }

    // Hash new password if user specified one
    let newPasswordHash: string | undefined;
    if (newPassword && typeof newPassword === 'string' && newPassword.trim().length >= 4) {
      newPasswordHash = hashPassword(newPassword.trim());
    }

    // Update the card in the database
    const updated = await activateCardByToken({
      token: card.publicToken,
      targetUrl: urlValidation.normalizedUrl!,
      newPasswordHash,
    });

    // Optional: For Pro / Growth cards, let users create a Dashboard account even when starting in Direct mode
    const isProOrGrowth = card.planTier === 'TIER_499' || card.planTier === 'TIER_999';
    if (isProOrGrowth && createAccount && directEmail && directPassword) {
      if (typeof directEmail !== 'string' || !directEmail.includes('@')) {
        return NextResponse.json(
          { success: false, error: 'Please enter a valid email address for dashboard login.' },
          { status: 400 }
        );
      }
      if (typeof directPassword !== 'string' || directPassword.length < 6) {
        return NextResponse.json(
          { success: false, error: 'Dashboard login password must be at least 6 characters.' },
          { status: 400 }
        );
      }

      const cleanEmail = directEmail.trim().toLowerCase();
      const bizLabel =
        (typeof directBusinessName === 'string' && directBusinessName.trim().length >= 2
          ? directBusinessName.trim()
          : card.business?.name || `SmartLink ${card.internalCode}`);

      const existingUser = await findUserByEmail(cleanEmail);
      let userId: string;
      let userName = bizLabel;
      let userRole: UserRole = 'BUSINESS_OWNER';

      if (existingUser) {
        if (!verifyPassword(directPassword, existingUser.passwordHash)) {
          return NextResponse.json(
            {
              success: false,
              error: 'An account with this email already exists. Please enter your existing dashboard password to link this card.',
            },
            { status: 401 }
          );
        }
        userId = existingUser.id;
        userName = existingUser.name;
        userRole = existingUser.role as UserRole;
      } else {
        const newUser = await createUser({
          email: cleanEmail,
          passwordHash: hashPassword(directPassword),
          name: bizLabel,
          role: 'BUSINESS_OWNER',
        });
        userId = newUser.id;
      }

      let business: any = existingUser?.memberships?.[0]?.business;
      if (!business) {
        let baseSlug = bizLabel
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
        if (!baseSlug || baseSlug.length < 2) baseSlug = 'biz-1';
        let counter = 1;
        let finalSlug = baseSlug;
        while (true) {
          const existing = await prisma.sLBusiness.findUnique({ where: { slug: finalSlug } });
          if (!existing) break;
          finalSlug = `${baseSlug}-${counter}`;
          counter++;
        }

        business = await createBusiness({
          name: bizLabel,
          slug: finalSlug,
          planTier: card.planTier,
          ownerUserId: userId,
        });
      }

      await prisma.sLCard.update({
        where: { id: card.id },
        data: { businessId: business.id },
      });

      const token = signJwt({
        userId,
        email: cleanEmail,
        name: userName,
        role: userRole,
        businessId: business.id,
        businessRole: 'BUSINESS_OWNER',
      });

      const response = NextResponse.json({
        success: true,
        message: 'Direct destination & Dashboard account activated!',
        mode: 'DIRECT',
        destinationUrl: updated.directUrl,
        dashboardUrl: '/smartlink/dashboard',
      });

      response.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

      return response;
    }

    return NextResponse.json({
      success: true,
      message: 'QR destination activated successfully!',
      mode: 'DIRECT',
      destinationUrl: updated.directUrl,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Activation failed' },
      { status: 500 }
    );
  }
}
