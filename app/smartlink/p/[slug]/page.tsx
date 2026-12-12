import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { findPageBySlug } from '../../../../smartlink/repositories/page.repository';
import ReviewShieldButton from './ReviewShieldButton';
import UpiPaymentButton from './UpiPaymentButton';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await findPageBySlug(slug);

  if (!page || !page.isPublished) {
    return {
      title: 'Business Page Not Found | ThinkAndCode SmartLink',
      robots: { index: false, follow: false },
    };
  }

  const title = `${page.title} - Official Links, Reviews & Contact | SmartLink`;
  const description =
    page.description ||
    `Official digital profile for ${page.title}. Access Google reviews, contact details, WhatsApp, location, and services.`;

  const imageUrl = page.profileImageUrl || page.coverImageUrl || page.logoUrl || 'https://thinkandcode.in/logo_white.png';

  return {
    title,
    description,
    alternates: {
      canonical: `/smartlink/p/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://thinkandcode.in/smartlink/p/${slug}`,
      siteName: page.title,
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 600,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

function formatUrl(rawUrl?: string | null): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '#';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '#';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('mailto:')
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export default async function CustomerLandingPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ src?: string }>;
}) {
  const { slug } = await params;
  const { src } = await searchParams;

  const page = await findPageBySlug(slug);

  if (!page || !page.isPublished) {
    notFound();
  }

  const themeColor = page.themeColor || '#4f46e5';
  const backgroundColor = page.backgroundColor || '#090d16';
  const buttonStyle = page.buttonStyle || 'rounded-2xl';
  const avatarUrl = page.profileImageUrl || page.logoUrl || null;

  return (
    <div
      className="min-h-screen text-white flex flex-col justify-between py-6 sm:py-8 px-4 antialiased selection:bg-indigo-500 selection:text-white overflow-x-hidden"
      style={{ backgroundColor }}
    >
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Business Branding Card */}
        <div className="text-center space-y-3">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={page.title}
              className="w-20 h-20 rounded-full mx-auto object-cover shadow-2xl border-2 border-white/20 transition-transform hover:scale-105"
            />
          ) : (
            <div
              className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center font-bold text-3xl text-white shadow-2xl transition-transform hover:scale-105"
              style={{ backgroundColor: themeColor }}
            >
              ⚡
            </div>
          )}
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">{page.title}</h1>
            {page.description && (
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-sm mx-auto leading-relaxed">
                {page.description}
              </p>
            )}
          </div>

          {src && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-400 font-mono uppercase">
              <span>{src === 'nfc' ? '📶 Tapped via NFC' : '📷 Scanned via QR'}</span>
            </div>
          )}
        </div>

        {/* Modules Stack */}
        <div className="space-y-3.5">
          {page.modules.map((mod: any) => {
            const config = (mod.configJson as Record<string, any>) || {};

            // 1. Google Review Module with Smart Review Shield (4-5★ to Google, 1-3★ to Owner)
            // Note: Review Shield is strictly gated to TIER_999 (Growth Plan). On TIER_499 it is disabled.
            if (mod.type === 'REVIEW') {
              const isGrowthPlan = (page.business as any)?.planTier === 'TIER_999';
              const hasShield = isGrowthPlan && Boolean(config.reviewShield);

              return (
                <ReviewShieldButton
                  key={mod.id}
                  buttonTitle={mod.title}
                  buttonSubtitle={mod.subtitle}
                  buttonStyle={buttonStyle}
                  themeColor={themeColor}
                  googleReviewUrl={formatUrl(config.url)}
                  hasReviewShield={hasShield}
                  businessId={page.business.id}
                  businessName={page.business.name}
                  pageId={page.id}
                />
              );
            }

            // 2. WhatsApp Chat & Ordering
            if (mod.type === 'WHATSAPP') {
              const phoneClean = (config.phone || '').replace(/[^0-9]/g, '');
              const waUrl = `https://wa.me/${phoneClean}?text=${encodeURIComponent(
                config.message || `Hi ${page.business.name}, I scanned your SmartLink!`
              )}`;

              return (
                <a
                  key={mod.id}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block p-4 ${buttonStyle} bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer`}
                >
                  <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                    <span>💬</span>
                    <span>{mod.title}</span>
                  </div>
                  {mod.subtitle && (
                    <div className="text-xs text-white/90 mt-1">{mod.subtitle}</div>
                  )}
                </a>
              );
            }

            // 3. Digital Menu Module
            if (mod.type === 'MENU') {
              const items = config.items || [];
              const menuUrl = config.url || config.menuUrl || config.link;

              // If items are configured, render inline interactive menu
              if (items.length > 0) {
                return (
                  <div
                    key={mod.id}
                    className={`p-5 ${buttonStyle} bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 text-left`}
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div className="font-bold text-sm text-white flex items-center gap-2">
                        <span>☕</span>
                        <span>{mod.title}</span>
                      </div>
                      {mod.subtitle && (
                        <span className="text-[11px] text-slate-400">{mod.subtitle}</span>
                      )}
                    </div>

                    <div className="divide-y divide-slate-800/60">
                      {items.map((item: any, i: number) => (
                        <div key={i} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                          <div>
                            <div className="font-semibold text-white">{item.name}</div>
                            {item.description && (
                              <div className="text-slate-400 text-[11px] mt-0.5">{item.description}</div>
                            )}
                          </div>
                          <div className="font-mono font-bold text-indigo-400 text-sm whitespace-nowrap">
                            {item.price}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              // Otherwise render as a prominent clickable Menu & Website button
              return (
                <a
                  key={mod.id}
                  href={formatUrl(menuUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block p-4 ${buttonStyle} bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer`}
                >
                  <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                    <span>🍽️</span>
                    <span>{mod.title}</span>
                  </div>
                  {mod.subtitle && (
                    <div className="text-xs text-white/90 mt-1">{mod.subtitle}</div>
                  )}
                </a>
              );
            }

            // 4. Social Links Module (Instagram / YouTube / Facebook)
            if (mod.type === 'SOCIAL') {
              const igUrl = config.instagram || config.url || (typeof config.link === 'string' && config.link.includes('instagram') ? config.link : null);
              const ytUrl = config.youtube;
              const fbUrl = config.facebook;

              // If it's a dedicated single social link (e.g. Follow Us on Instagram)
              if (igUrl && !ytUrl && !fbUrl) {
                return (
                  <a
                    key={mod.id}
                    href={formatUrl(igUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block p-4 ${buttonStyle} bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 hover:from-purple-500 hover:to-rose-400 text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer`}
                  >
                    <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                      <span>📸</span>
                      <span>{mod.title}</span>
                    </div>
                    {mod.subtitle && (
                      <div className="text-xs text-white/90 mt-1">{mod.subtitle}</div>
                    )}
                  </a>
                );
              }

              // If multiple socials or generic social container
              return (
                <div
                  key={mod.id}
                  className={`p-4 ${buttonStyle} bg-slate-900/90 border border-slate-800 shadow-xl text-center space-y-3`}
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    {mod.title}
                  </div>
                  <div className="flex flex-wrap justify-center items-center gap-2.5 text-xs">
                    {igUrl && (
                      <a
                        href={formatUrl(igUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold flex items-center gap-1.5 shadow-md hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                      >
                        <span>📸</span>
                        <span>Instagram</span>
                      </a>
                    )}
                    {ytUrl && (
                      <a
                        href={formatUrl(ytUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold flex items-center gap-1.5 shadow-md hover:bg-red-500 active:scale-95 transition-all cursor-pointer"
                      >
                        <span>▶️</span>
                        <span>YouTube</span>
                      </a>
                    )}
                    {fbUrl && (
                      <a
                        href={formatUrl(fbUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-1.5 shadow-md hover:bg-blue-500 active:scale-95 transition-all cursor-pointer"
                      >
                        <span>👥</span>
                        <span>Facebook</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            }

            // 5. Website Link Module
            if (mod.type === 'WEBSITE') {
              return (
                <a
                  key={mod.id}
                  href={formatUrl(config.url || config.link)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block p-4 ${buttonStyle} bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer`}
                >
                  <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                    <span>🌐</span>
                    <span>{mod.title}</span>
                  </div>
                  {mod.subtitle && (
                    <div className="text-xs text-white/90 mt-1">{mod.subtitle}</div>
                  )}
                </a>
              );
            }

            // 6. Maps & Location Module
            if (mod.type === 'MAPS') {
              const mapsQuery = config.address || config.url || '';
              const mapsHref = config.url
                ? formatUrl(config.url)
                : `https://maps.google.com/?q=${encodeURIComponent(mapsQuery)}`;

              return (
                <a
                  key={mod.id}
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block p-4 ${buttonStyle} bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer`}
                >
                  <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                    <span>📍</span>
                    <span>{mod.title}</span>
                  </div>
                  {mod.subtitle && (
                    <div className="text-xs text-white/90 mt-1">{mod.subtitle}</div>
                  )}
                </a>
              );
            }

            // 7. UPI Payment Module (opens instant UPI QR & App payment sheet)
            if (config.isUpi && config.upiId) {
              return (
                <UpiPaymentButton
                  key={mod.id}
                  buttonTitle={mod.title}
                  buttonSubtitle={mod.subtitle}
                  buttonStyle={buttonStyle}
                  merchantName={config.merchantName || page.title}
                  upiId={config.upiId}
                  paymentNote={config.paymentNote || `${page.title} Payment`}
                />
              );
            }

            // 8. Generic/Other Fallback & Custom Manual Buttons (Contact, Booking, Offers, Custom Links)
            return (
              <a
                key={mod.id}
                href={formatUrl(config.url || config.link || config.bookingUrl || config.offerUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className={`block p-4 ${buttonStyle} text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer ${
                  config.isCustom ? '' : 'bg-slate-900 hover:bg-slate-800 border border-slate-700/80'
                }`}
                style={config.isCustom ? { backgroundColor: themeColor } : undefined}
              >
                <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                  <span>{config.icon || '🔗'}</span>
                  <span>{mod.title}</span>
                </div>
                {mod.subtitle && (
                  <div className="text-xs text-white/90 mt-1">{mod.subtitle}</div>
                )}
              </a>
            );
          })}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="text-[10px] text-slate-500 pb-2 text-center">
        Powered by <Link href="https://thinkandcode.in" target="_blank" rel="noopener noreferrer" className="underline">
          ThinkAndCode 
          </Link> <Link href="https://thinkandcode.in/smartlink" target="_blank" rel="noopener noreferrer" className="underline">
            SmartLink
          </Link>
      </div>
    </div>
  );
}
