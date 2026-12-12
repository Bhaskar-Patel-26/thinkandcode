'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { buildSmartLinkUpiUrl, parseSmartLinkUpiUrl } from '@/smartlink/utils/upi-link';

export default function ActivateCardPage() {
  const params = useParams();
  const router = useRouter();
  const token = params?.token as string;

  const [loading, setLoading] = useState(true);
  const [card, setCard] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'multi' | 'direct'>('multi');

  // Single Direct Mode states
  const [directType, setDirectType] = useState<'url' | 'upi'>('url');
  const [targetUrl, setTargetUrl] = useState('');
  const [directUpiId, setDirectUpiId] = useState('');
  const [directUpiName, setDirectUpiName] = useState('');
  const [directUpiNote, setDirectUpiNote] = useState('');
  const [editPassword, setEditPassword] = useState('');

  // Multi-Link Mode states
  const [businessName, setBusinessName] = useState('');
  const [slug, setSlug] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [googleReview, setGoogleReview] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [instagram, setInstagram] = useState('');
  const [websiteOrMenu, setWebsiteOrMenu] = useState('');
  const [upiId, setUpiId] = useState('');
  const [customLinks, setCustomLinks] = useState<{ title: string; url: string }[]>([]);
  const [reviewShieldEnabled, setReviewShieldEnabled] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any>(null);

  useEffect(() => {
    if (!token) return;

    fetch(`/api/smartlink/cards/${token}/activate`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCard(data.card);
          if (data.card.planTier === 'TIER_299' || data.card.planTier === 'TIER_199') {
            setActiveTab('direct');
          } else {
            setActiveTab('multi');
          }
          if (data.card.currentDestination && !data.card.currentDestination.startsWith('/smartlink/p/')) {
            const parsedUpi = parseSmartLinkUpiUrl(data.card.currentDestination);
            if (parsedUpi) {
              setDirectType('upi');
              setDirectUpiId(parsedUpi.upiId);
              setDirectUpiName(parsedUpi.merchantName || '');
              setDirectUpiNote(parsedUpi.paymentNote || '');
            } else {
              setDirectType('url');
              setTargetUrl(data.card.currentDestination);
            }
          }
        } else {
          setError(data.error || 'Card not found');
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  // Handle image upload from camera or file picker
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError('Profile image must be less than 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setProfileImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Auto-generate slug when business name changes
  const handleBusinessNameChange = (name: string) => {
    setBusinessName(name);
    const generated = name
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    setSlug(generated);
  };

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedTargetUrl =
      directType === 'upi'
        ? buildSmartLinkUpiUrl({
            upiId: directUpiId,
            merchantName: directUpiName,
            paymentNote: directUpiNote,
          })
        : targetUrl.trim();

    if (directType === 'upi' && !directUpiId.trim()) {
      setError('Please enter your UPI ID (e.g. 9111312526@jio)');
      return;
    }

    if (!resolvedTargetUrl || !editPassword.trim()) {
      setError('Please fill in both your destination and QR edit password / PIN');
      return;
    }

    if (!isTier299) {
      if (!businessName.trim() || !email.trim() || !password || password.length < 6) {
        setError('Please fill in Business Name, Email, and Dashboard Password (min 6 characters)');
        return;
      }
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/smartlink/cards/${token}/activate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'DIRECT',
          targetUrl: resolvedTargetUrl,
          editPassword: editPassword.trim(),
          ...(!isTier299
            ? {
                createAccount: true,
                businessName: businessName.trim(),
                email: email.trim().toLowerCase(),
                password,
              }
            : {}),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Activation failed');
      }

      setSuccessData({
        title: data.dashboardUrl ? 'Direct Link & Dashboard Ready!' : 'Destination Activated!',
        message: data.dashboardUrl
          ? 'Redirecting to your dashboard where you can manage links & convert to Multi-Link anytime...'
          : 'Redirecting to your live link in 2 seconds...',
        url: data.destinationUrl,
        dashboardUrl: data.dashboardUrl,
      });

      setTimeout(() => {
        window.location.href = data.dashboardUrl || data.destinationUrl;
      }, 1800);
    } catch (err: any) {
      setError(err.message || 'Error occurred while activating card');
    } finally {
      setSubmitting(false);
    }
  };

  const handleMultiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !email.trim() || !password || !editPassword.trim()) {
      setError('Please fill in Business Name, Email, Password, and your card PIN');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/smartlink/cards/${token}/activate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'MULTI_LINK',
          editPassword: editPassword.trim(),
          businessName: businessName.trim(),
          slug: slug.trim() || undefined,
          profileImage: profileImage || undefined,
          ownerName: ownerName.trim() || businessName.trim(),
          email: email.trim().toLowerCase(),
          password,
          links: {
            googleReview: googleReview.trim() || undefined,
            whatsapp: whatsapp.trim() || undefined,
            instagram: instagram.trim() || undefined,
            websiteOrMenu: websiteOrMenu.trim() || undefined,
            upiId: upiId.trim() || undefined,
            customLinks: customLinks
              .filter((c) => c.title.trim() && c.url.trim())
              .map((c) => ({ title: c.title.trim(), url: c.url.trim() })),
          },
          reviewShieldEnabled: card?.planTier === 'TIER_999' ? reviewShieldEnabled : false,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Activation failed');
      }

      setSuccessData({
        title: '🎉 Multi-Link Business Page Live!',
        message: 'Your page is published and your dashboard account is ready.',
        pageUrl: data.pageUrl,
        dashboardUrl: data.dashboardUrl,
      });

      setTimeout(() => {
        router.push(data.dashboardUrl || '/smartlink/dashboard');
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'Error occurred while activating card');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="smartlink-activate-page min-h-screen bg-[#070b14] flex items-center justify-center text-slate-400 p-4">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Connecting to SmartLink Hardware...</span>
        </div>
      </div>
    );
  }

  const isTier999 = card?.planTier === 'TIER_999';
  const isTier499 = card?.planTier === 'TIER_499';
  const isTier299 = card?.planTier === 'TIER_299' || card?.planTier === 'TIER_199';

  return (
    <div className="smartlink-activate-page min-h-screen w-full bg-[#070b14] text-white flex items-center justify-center p-3 sm:p-5 overflow-x-hidden antialiased">
      <div className="w-full max-w-lg bg-[#0d1527] border border-slate-800/90 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden my-auto">
        {/* Glow accent */}
        <div className="absolute -top-16 -right-16 w-44 h-44 bg-gradient-to-bl from-orange-500/20 via-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Brand Label & Plan Badge */}
        <div className="flex items-center justify-between mb-2">
          <div className="text-[11px] font-extrabold tracking-widest uppercase text-sky-400">
            THINKANDCODE
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
              isTier999
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                : isTier499
                ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
            }`}
          >
            {isTier999 ? '🚀 Growth' : isTier499 ? '💎 Pro' : '⚡ Starter'}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-1">
          {card?.isActivated ? 'Update Hardware Stand' : 'Activate Smart Stand'}
        </h1>

        {isTier299 ? (
          <div className="mb-3.5 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs flex items-center justify-between">
            <div>
              <div className="font-bold text-blue-300 flex items-center gap-1.5">
                <span>⚡</span> Single Direct Destination
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Stand <span className="text-amber-400 font-mono font-bold">{card?.internalCode}</span> instantly redirects to your target link when scanned or tapped.
              </div>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed mb-3">
              Stand <span className="text-amber-400 font-mono font-bold">{card?.internalCode}</span> [Token: {card?.publicToken?.slice(0, 8)}...]. Select mode:
            </p>

            {/* Tabs to switch between Multi-Link and Single Direct (Only for ₹499 & ₹999) */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#141e33] border border-slate-800 rounded-xl mb-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('multi')}
                className={`py-1.5 px-2 rounded-lg transition-all text-center text-xs ${
                  activeTab === 'multi'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                📑 Multi-Link Page
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('direct')}
                className={`py-1.5 px-2 rounded-lg transition-all text-center text-xs ${
                  activeTab === 'direct'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ⚡ Single Direct URL
              </button>
            </div>

            {card?.isActivated && card?.activeMode === 'DIRECT' && activeTab === 'direct' && (
              <div className="mb-3 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200 flex items-center justify-between gap-2">
                <span>Currently in Single Link mode. Want multiple buttons?</span>
                <button
                  type="button"
                  onClick={() => setActiveTab('multi')}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[10px] whitespace-nowrap cursor-pointer hover:bg-amber-400"
                >
                  Convert to Multi-Link →
                </button>
              </div>
            )}
          </>
        )}

        {/* Feedback Alerts */}
        {error && (
          <div className="mb-3 p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2">
            <span className="font-bold">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {successData && (
          <div className="mb-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs space-y-1.5">
            <div className="font-bold text-sm flex items-center gap-1.5">
              <span>✅</span> {successData.title}
            </div>
            <p className="text-slate-300">{successData.message}</p>
            {successData.pageUrl && (
              <div className="pt-1">
                <span className="text-slate-400 text-[11px]">Public Page: </span>
                <Link href={successData.pageUrl} className="text-sky-400 underline font-mono text-[11px]">
                  {successData.pageUrl}
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB 1: MULTI-LINK LANDING PAGE + DASHBOARD (₹499 & ₹999 ONLY) */}
        {activeTab === 'multi' && !isTier299 && (
          <form onSubmit={handleMultiSubmit} className="space-y-3">
            {/* Step 1: Business Profile & Logo Upload */}
            <div className="bg-[#10192e] border border-slate-800 rounded-2xl p-3 space-y-2.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                <span>🏢</span> 1. Business Profile & Photo
              </div>

              {/* Profile Image Upload with Live Avatar Preview */}
              <div className="flex items-center gap-3 pb-1">
                <div className="relative group cursor-pointer flex-shrink-0">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile preview"
                      className="w-14 h-14 rounded-full object-cover border-2 border-orange-500 shadow-md"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#17233d] border-2 border-dashed border-slate-600 flex flex-col items-center justify-center text-slate-400 text-[10px] group-hover:border-orange-500 transition-colors">
                      <span className="text-base">📷</span>
                      <span className="text-[9px]">Photo</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    title="Upload profile picture or logo"
                  />
                </div>

                <div className="flex-1 text-left">
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>Profile / Store Photo</span>
                    {profileImage && (
                      <button
                        type="button"
                        onClick={() => setProfileImage(null)}
                        className="text-[10px] text-red-400 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Upload your store logo or banner picture (optional)
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                  Business / Store Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Viru Cafe & Restro"
                  value={businessName}
                  onChange={(e) => handleBusinessNameChange(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              {slug && (
                <div className="text-[10px] text-slate-400 font-mono">
                  URL: <span className="text-sky-400 font-bold">/smartlink/p/{slug}</span>{' '}
                  <span className="text-slate-500 text-[9px]">(if taken, appends -1, -2)</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="owner@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Dashboard Password *
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Min 6 chars"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Links Stack */}
            <div className="bg-[#10192e] border border-slate-800 rounded-2xl p-3 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <span>🔗</span> 2. Your Multi-Links
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                    ⭐ Google Review Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://g.page/r/.../review"
                    value={googleReview}
                    onChange={(e) => setGoogleReview(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                    💬 WhatsApp Order Number
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 919876543210"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                    📸 Instagram Profile / URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://instagram.com/virucafe"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                    🍽️ Menu or Website Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourcafe.com/menu"
                    value={websiteOrMenu}
                    onChange={(e) => setWebsiteOrMenu(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                  💳 UPI ID for Instant Payments (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. yourname@okicici or 9111312526@jio"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              {/* Custom Manual Buttons (Title & URL) */}
              {customLinks.length > 0 && (
                <div className="pt-2 space-y-2 border-t border-slate-800/80">
                  {customLinks.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 items-center bg-[#141e33] p-2 rounded-xl border border-slate-800">
                      <input
                        type="text"
                        placeholder="Button Title (e.g. Offer)"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...customLinks];
                          updated[idx] = { ...updated[idx], title: e.target.value };
                          setCustomLinks(updated);
                        }}
                        className="sm:col-span-5 px-2.5 py-1.5 rounded-lg bg-[#0d1527] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                      <input
                        type="text"
                        placeholder="https://example.com"
                        value={item.url}
                        onChange={(e) => {
                          const updated = [...customLinks];
                          updated[idx] = { ...updated[idx], url: e.target.value };
                          setCustomLinks(updated);
                        }}
                        className="sm:col-span-6 px-2.5 py-1.5 rounded-lg bg-[#0d1527] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setCustomLinks(customLinks.filter((_, i) => i !== idx))}
                        className="sm:col-span-1 text-red-400 hover:text-red-300 text-xs font-bold py-1 cursor-pointer text-center"
                        title="Remove button"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setCustomLinks([...customLinks, { title: '', url: '' }])}
                className="w-full py-1.5 px-3 rounded-xl bg-[#17233d] hover:bg-[#1e2d4f] border border-dashed border-amber-500/40 text-amber-300 text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>+</span>
                <span>Add Custom Button (Title &amp; URL)</span>
              </button>

              {/* Growth Review Shield Switch */}
              {isTier999 && (
                <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-emerald-400">🛡️ 5-Star Review Shield</div>
                    <div className="text-[9px] text-slate-400">4-5★ goes to Google, 1-3★ to private feedback</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={reviewShieldEnabled}
                    onChange={(e) => setReviewShieldEnabled(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Packaging PIN */}
            <div>
              <div className="flex items-center justify-between mb-0.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300">
                  QR EDIT PIN *
                </label>
                <span className="text-[9px] text-slate-400">Printed on card packaging</span>
              </div>
              <input
                type="text"
                required
                placeholder="Enter 6-digit PIN"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#141e33] border border-slate-700/80 text-white text-sm font-mono tracking-widest focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="w-full py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 active:scale-[0.98] text-indigo-300 hover:text-white font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>👁️</span>
                <span>Preview Multi-Link Page</span>
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 active:scale-[0.98] text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-orange-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Launching Page & Dashboard...</span>
                  </>
                ) : (
                  <span>🚀 Launch Multi-Link Page & Go to Dashboard</span>
                )}
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: SINGLE DIRECT URL */}
        {activeTab === 'direct' && (
          <form onSubmit={handleDirectSubmit} className="space-y-3">
            {/* Step 1: Business Profile & Dashboard Account (Pro / Growth Only — same position as Multi-Link mode) */}
            {!isTier299 && (
              <div className="bg-[#10192e] border border-slate-800 rounded-2xl p-3 space-y-2.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                  <span>🏢</span> 1. Business Profile &amp; Dashboard Login
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Business / Store Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Viru Cafe & Restro"
                    value={businessName}
                    onChange={(e) => handleBusinessNameChange(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="owner@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      Dashboard Password *
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Min 6 chars"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 leading-snug">
                  Use this login anytime at <span className="text-sky-400">/smartlink/login</span> to view scans or convert to Multi-Link.
                </p>
              </div>
            )}

            {/* Step 2: Direct Destination (Website / Social Link OR UPI Payment) */}
            <div className={!isTier299 ? 'bg-[#10192e] border border-slate-800 rounded-2xl p-3 space-y-2.5' : 'space-y-3'}>
              {!isTier299 && (
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <span>⚡</span> 2. Direct Destination
                </div>
              )}

              {/* Switch between Regular Link & UPI Payment */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#141e33] border border-slate-800 rounded-xl text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setDirectType('url')}
                  className={`py-1.5 px-2 rounded-lg transition-all text-center cursor-pointer ${
                    directType === 'url'
                      ? 'bg-blue-600 text-white shadow font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🔗 Website / Social
                </button>
                <button
                  type="button"
                  onClick={() => setDirectType('upi')}
                  className={`py-1.5 px-2 rounded-lg transition-all text-center cursor-pointer ${
                    directType === 'upi'
                      ? 'bg-blue-600 text-white shadow font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  💳 UPI Payment
                </button>
              </div>

              {directType === 'url' ? (
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-wider uppercase text-slate-300">
                    DESTINATION TARGET URL *
                  </label>

                  <input
                    type="url"
                    required
                    placeholder="https://example.com/target"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#141e33] border border-slate-700/80 text-white placeholder-slate-500 text-xs font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <div className="flex items-center gap-1.5 pt-0.5 overflow-x-auto scrollbar-none text-[10px]">
                    <span className="text-slate-500 text-[9px] uppercase font-bold">Presets:</span>
                    <button
                      type="button"
                      onClick={() => setTargetUrl('https://g.page/r/your-google-review-id/review')}
                      className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-amber-300 cursor-pointer"
                    >
                      ⭐ Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setTargetUrl('https://wa.me/917000485141')}
                      className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-emerald-300 cursor-pointer"
                    >
                      💬 WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => setTargetUrl('https://instagram.com/yourbrand')}
                      className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-pink-300 cursor-pointer"
                    >
                      📸 Instagram
                    </button>
                    <button
                      type="button"
                      onClick={() => setDirectType('upi')}
                      className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-sky-300 cursor-pointer"
                    >
                      💳 UPI Pay
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#141e33]/60 border border-blue-500/25 rounded-xl p-3 space-y-2.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                    <span>💳</span> Instant UPI Payment Setup
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                      Your UPI ID (VPA) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 9111312526@jio or shop@okicici"
                      value={directUpiId}
                      onChange={(e) => setDirectUpiId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                        Business / Payee Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Viru Cafe (Optional)"
                        value={directUpiName}
                        onChange={(e) => setDirectUpiName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block mb-0.5">
                        Payment Note
                      </label>
                      <input
                        type="text"
                        placeholder="SmartLink Payment"
                        value={directUpiNote}
                        onChange={(e) => setDirectUpiNote(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-[#17233d] border border-slate-700/80 text-white text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-snug">
                    Customers scanning this stand automatically open a clean UPI checkout page with app deep links, Copy UPI ID, and dynamic QR.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-extrabold tracking-wider uppercase text-slate-300">
                  QR EDIT PIN / PASSWORD *
                </label>
                <span className="text-[9px] text-slate-400">From card packaging</span>
              </div>

              <input
                type="text"
                required
                placeholder="Enter 6-digit PIN"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#141e33] border border-slate-700/80 text-white text-sm font-mono tracking-widest focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Activating Link...</span>
                </>
              ) : (
                <span>Activate Direct Link</span>
              )}
            </button>

            {/* Upsell for ₹299 Card Owners */}
            {isTier299 && (
              <div className="pt-1">
                <div className="p-3 rounded-xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                    <span>✨</span> Need Multiple Links & Digital Menu?
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Multi-link pages with custom logo, WhatsApp orders, and business dashboard are included on our <strong className="text-white">Pro</strong> &amp; <strong className="text-white">Growth Review Shield</strong> cards.
                  </p>
                </div>
              </div>
            )}
          </form>
        )}

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 text-center">
          <p className="text-[10px] text-slate-500">
            Powered by{' '}
            <Link href="/smartlink" className="text-slate-400 hover:text-white font-semibold">
              ThinkAndCode SmartLink
            </Link>
          </p>
        </div>
      </div>

      {/* LIVE MULTI-LINK PAGE PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-sm bg-[#0d1527] border border-slate-800 rounded-3xl p-4 shadow-2xl space-y-4 my-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">📱</span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                  Live Multi-Link Preview
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>

            {/* Simulated Mobile Phone Screen */}
            <div className="rounded-[32px] bg-[#090d16] border-4 border-slate-700 p-4 shadow-inner min-h-[420px] flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="w-20 h-3 bg-slate-800 rounded-full mx-auto" />

                {/* Business Profile Header */}
                <div className="text-center space-y-2 pt-1">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Business preview"
                      className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-white/20 shadow-lg"
                    />
                  ) : (
                    <div
                      className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center font-bold text-2xl text-white shadow-lg"
                      style={{ backgroundColor: isTier999 ? '#059669' : '#ea580c' }}
                    >
                      ⚡
                    </div>
                  )}
                  <h3 className="font-extrabold text-base text-white">
                    {businessName.trim() || 'Your Business Name'}
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Scan or tap to connect with us!
                  </p>
                </div>

                {/* Live Buttons Stack */}
                <div className="space-y-2.5">
                  {googleReview.trim() && (
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-center shadow-lg">
                      <div className="font-extrabold text-xs flex items-center justify-center gap-1.5">
                        <span>⭐</span>
                        <span>Review Us on Google</span>
                      </div>
                      <div className="text-[10px] text-white/90 mt-0.5">
                        {isTier999 && reviewShieldEnabled
                          ? 'Rate your 5-star experience with us'
                          : 'Tap to leave your review on Google'}
                      </div>
                    </div>
                  )}

                  {whatsapp.trim() && (
                    <div className="p-3 rounded-2xl bg-emerald-600 text-white text-center shadow-lg">
                      <div className="font-extrabold text-xs flex items-center justify-center gap-1.5">
                        <span>💬</span>
                        <span>Chat &amp; Order on WhatsApp</span>
                      </div>
                      <div className="text-[10px] text-white/90 mt-0.5">
                        Instant response on WhatsApp
                      </div>
                    </div>
                  )}

                  {instagram.trim() && (
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 text-white text-center shadow-lg">
                      <div className="font-extrabold text-xs flex items-center justify-center gap-1.5">
                        <span>📸</span>
                        <span>Follow Us on Instagram</span>
                      </div>
                      <div className="text-[10px] text-white/90 mt-0.5">
                        Check out our latest stories &amp; updates
                      </div>
                    </div>
                  )}

                  {websiteOrMenu.trim() && (
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center shadow-lg">
                      <div className="font-extrabold text-xs flex items-center justify-center gap-1.5">
                        <span>🍽️</span>
                        <span>Digital Menu &amp; Website</span>
                      </div>
                      <div className="text-[10px] text-white/90 mt-0.5">
                        Explore our catalog &amp; offerings
                      </div>
                    </div>
                  )}

                  {upiId.trim() && (
                    <div className="p-3 rounded-2xl bg-[#2563eb] text-white text-center shadow-lg">
                      <div className="font-extrabold text-xs flex items-center justify-center gap-1.5">
                        <span>💳</span>
                        <span>Pay via UPI</span>
                      </div>
                      <div className="text-[10px] text-white/90 mt-0.5">
                        Scan QR or pay directly via any UPI app
                      </div>
                    </div>
                  )}

                  {customLinks
                    .filter((c) => c.title.trim() || c.url.trim())
                    .map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl text-white text-center shadow-lg"
                        style={{ backgroundColor: isTier999 ? '#059669' : '#ea580c' }}
                      >
                        <div className="font-extrabold text-xs flex items-center justify-center gap-1.5">
                          <span>🔗</span>
                          <span>{item.title.trim() || 'Custom Button'}</span>
                        </div>
                      </div>
                    ))}

                  {!googleReview.trim() &&
                    !whatsapp.trim() &&
                    !instagram.trim() &&
                    !websiteOrMenu.trim() &&
                    !upiId.trim() &&
                    !customLinks.some((c) => c.title.trim() || c.url.trim()) && (
                      <div className="p-4 rounded-2xl bg-slate-900/80 border border-dashed border-slate-700 text-center text-[11px] text-slate-400">
                        Add links in the form to preview your interactive buttons here.
                      </div>
                    )}
                </div>
              </div>

              <div className="text-[10px] text-slate-500 text-center pt-2">
                Powered by ThinkAndCode SmartLink
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowPreview(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer"
            >
              ← Back to Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
