'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function BusinessDashboardOverview() {
  const [cards, setCards] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [userPlanTier, setUserPlanTier] = useState<string>('TIER_499');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/smartlink/cards').then((r) => r.json()),
      fetch('/api/smartlink/analytics').then((r) => r.json()),
      fetch('/api/smartlink/feedback').then((r) => r.json()),
      fetch('/api/smartlink/auth/me').then((r) => r.json()),
    ])
      .then(([cardsData, analyticsData, feedbackData, authData]) => {
        if (cardsData.success) setCards(cardsData.cards);
        if (analyticsData.success) setAnalytics(analyticsData.analytics);
        if (feedbackData.success) setFeedbacks(feedbackData.feedbacks || []);
        if (authData.success && authData.user?.planTier) {
          setUserPlanTier(authData.user.planTier);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleResolveFeedback = async (feedbackId: string) => {
    try {
      await fetch('/api/smartlink/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedbackId, status: 'RESOLVED' }),
      });
      setFeedbacks((prev) =>
        prev.map((f) => (f.id === feedbackId ? { ...f, status: 'RESOLVED' } : f))
      );
    } catch (err) {
      console.error('Resolve error:', err);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading business dashboard...</div>
      </div>
    );
  }

  const activeCards = cards.filter((c) => c.assignmentStatus === 'ASSIGNED');
  const primaryCard = cards[0];
  const hasTier999Card =
    cards.some((c) => c.planTier === 'TIER_999' || c.business?.planTier === 'TIER_999') ||
    userPlanTier === 'TIER_999';

  return (
    <>
      {/* =========================================================================
          MOBILE VIEW (Visible ONLY on mobile screens < md)
          Matches the mobile shopping / merchant UI from the user screenshot:
          - Featured spotlight card banner
          - "Deals of the Day / Live Traffic" orange countdown strip
          - 2-Column Product-style Hardware Cards Grid with badges, ratings & quick actions
          - Recent Customer Taps strip
          - Smart Review Shield Intercepted Feedback card
         ========================================================================= */}
      <div className="block md:hidden space-y-4 -mx-4 -mt-4">
        {/* 1. Featured Spotlight Banner (Matches the Hero image banner) */}
        <div className="px-3">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-5 min-h-[180px] flex flex-col justify-between">
            {/* Background glowing orb */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-orange-500/20 to-transparent rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-2">
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                {primaryCard ? `Card ${primaryCard.internalCode} is Live` : 'Hardware Stand Ready'}
              </h2>

              <p className="text-xs text-slate-300 max-w-[260px] line-clamp-2 leading-relaxed">
                {primaryCard?.activeMode === 'DIRECT'
                  ? `Routing directly to: ${primaryCard.directUrl || 'Google Reviews'}`
                  : 'Customer mobile landing page active.'}
              </p>
            </div>

            <div className="relative z-10 pt-3 flex items-center justify-between">
              {primaryCard ? (
                <Link
                  href={`/smartlink/dashboard/cards/${primaryCard.id}`}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-600/30 transition-transform active:scale-95 flex items-center gap-1.5"
                >
                  <span>Edit Destination</span>
                  <span>→</span>
                </Link>
              ) : (
                <Link
                  href="/smartlink/dashboard/cards"
                  className="px-4 py-2 rounded-xl bg-orange-600 text-white font-bold text-xs"
                >
                  View Cards →
                </Link>
              )}

              {/* Indicator dots */}
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Deals of the Day / Live Traffic Banner (Matches orange deals strip) */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 py-3 px-4 shadow-md text-white flex items-center justify-between">
          <div>
            <div className="font-extrabold text-sm flex items-center gap-1.5">
              Live Scan Traffic
            </div>
            <div className="text-[10px] text-orange-100 font-medium">Real-time visitor taps</div>
          </div>

          {/* Traffic counter badges [ QR ] : [ NFC ] : [ Total ] */}
          <div className="flex items-center gap-1 font-mono font-bold text-xs">
            <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-white">
              {String(analytics?.qrScans ?? 0).padStart(2, '0')}
            </span>
            <span className="text-orange-200">:</span>
            <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-emerald-300">
              {String(analytics?.nfcTaps ?? 0).padStart(2, '0')}
            </span>
            <span className="text-orange-200">:</span>
            <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-amber-300">
              {String(analytics?.totalScans ?? 0).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* 3. Two-Column Hardware Cards Grid */}
        <div className="px-3 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-white">Hardware Cards & Stands</h3>
            <Link href="/smartlink/dashboard/cards" className="text-xs text-orange-400 font-semibold">
              See All ({cards.length}) ›
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between shadow-lg relative overflow-hidden"
              >
                {/* QR Code thumbnail & Badge */}
                <div className="relative rounded-xl overflow-hidden bg-white p-2 mb-2 text-center">
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-600 text-white shadow">
                    {card.activeMode === 'DIRECT' ? 'DIRECT' : 'PAGE'}
                  </span>

                  <img
                    src={`/api/smartlink/cards/${card.id}/qr?format=png`}
                    alt={`QR Code ${card.internalCode}`}
                    className="w-24 h-24 mx-auto object-contain"
                  />
                </div>

                {/* Card Details */}
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {card.internalCode}
                  </div>

                  <h4 className="font-bold text-xs text-white truncate">
                    {card.activeMode === 'DIRECT'
                      ? (card.directUrl ? card.directUrl.replace(/^https?:\/\//i, '').split('/')[0] : 'Stand TC001')
                      : 'Landing Page'}
                  </h4>

                  {/* Rating / Scan badge */}
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold">
                    <span>★ 4.9</span>
                    <span className="text-slate-400 font-normal">
                      ({card._count?.scanEvents ?? analytics?.totalScans ?? 0})
                    </span>
                  </div>

                  {/* Destination summary */}
                  <div className="pt-1">
                    <div className="text-xs font-extrabold text-white truncate">
                      {card.activeMode === 'DIRECT'
                        ? (card.directUrl ? 'Google Review' : 'Set Link')
                        : 'Custom Page'}
                    </div>
                    <div className="text-[10px] text-emerald-400 font-mono">
                      NFC & QR Active
                    </div>
                  </div>
                </div>

                {/* Quick Action Button */}
                <div className="mt-3 pt-2 border-t border-slate-800/80">
                  <Link
                    href={`/smartlink/dashboard/cards/${card.id}`}
                    className="block w-full py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-[11px] text-center shadow-md shadow-orange-600/20 transition-all active:scale-95"
                  >
                    Configure →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Mobile Recent Scans Strip */}
        <div className="px-3 pb-2">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="font-bold text-xs text-white">Recent Customer Taps</div>
              <span className="text-[10px] text-slate-400">Live</span>
            </div>

            <div className="space-y-2">
              {analytics?.recentScans && analytics.recentScans.length > 0 ? (
                analytics.recentScans.slice(0, 3).map((scan: any) => (
                  <div
                    key={scan.id}
                    className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          scan.source === 'QR'
                            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        {scan.source}
                      </span>
                      <span className="font-medium text-white text-[11px]">Card {scan.internalCode}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">
                      {new Date(scan.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center text-slate-500 text-[11px] py-3">
                  No scan events recorded yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5. Mobile Smart Review Shield Feedbacks OR ₹999 Growth Upsell */}
        <div className="px-3 pb-6">
          {hasTier999Card ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">🛡️</span>
                  <div>
                    <div className="font-bold text-xs text-white">Smart Review Shield</div>
                    <div className="text-[10px] text-slate-400">Private customer feedback</div>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    feedbacks.some((f) => f.status === 'PENDING')
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}
                >
                  {feedbacks.filter((f) => f.status === 'PENDING').length} Pending
                </span>
              </div>

              <div className="space-y-2.5">
                {feedbacks.length > 0 ? (
                  feedbacks.map((f) => (
                    <div
                      key={f.id}
                      className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-amber-400 font-bold text-xs">
                            {'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">
                            ({f.rating}/5 Stars)
                          </span>
                        </div>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                            f.status === 'RESOLVED'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {f.status}
                        </span>
                      </div>

                      <p className="text-white text-xs leading-relaxed italic bg-slate-900/50 p-2 rounded-lg border border-slate-800/50">
                        "{f.feedback}"
                      </p>

                      <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                        <div>
                          {f.customerName ? (
                            <span className="text-slate-200 font-semibold">{f.customerName}</span>
                          ) : (
                            <span>Anonymous</span>
                          )}
                          {f.customerPhone && (
                            <a
                              href={`tel:${f.customerPhone}`}
                              className="ml-2 text-indigo-400 font-mono hover:underline"
                            >
                              📞 {f.customerPhone}
                            </a>
                          )}
                        </div>
                        <span>
                          {new Date(f.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                      </div>

                      {f.status === 'PENDING' && (
                        <button
                          onClick={() => handleResolveFeedback(f.id)}
                          className="w-full mt-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-all cursor-pointer"
                        >
                          ✓ Mark as Resolved
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-slate-500 text-xs space-y-1">
                    <div className="text-base">🛡️</div>
                    <div className="font-medium text-slate-400 text-xs">Public rating 100% shielded</div>
                    <div className="text-[10px] text-slate-500">
                      Negative reviews (1–3★) are intercepted here. 4–5★ reviews go to Google Maps.
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900 border border-amber-500/30 rounded-2xl p-4 shadow-xl space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛡️</span>
                  <div>
                    <div className="font-bold text-xs text-white">Smart Review Shield</div>
                    <div className="text-[10px] text-amber-400 font-semibold">₹999 Growth Card Feature</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  LOCKED
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed">
                Want to protect your 5-star Google rating? With a ₹999 Growth Card, low ratings (1–3★) are intercepted privately here so you can resolve customer complaints before they reach Google Maps.
              </p>

              <a
                href="https://wa.me/917000485141?text=Hello%20ThinkAndCode!%20I%20want%20to%20order%20the%20₹999%20Growth%20Card%20with%20Smart%20Review%20Shield."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-xs text-center shadow-lg shadow-orange-600/30 transition-all active:scale-95"
              >
                Upgrade to ₹999 Growth Card →
              </a>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          DESKTOP VIEW (Visible ONLY on md and above screens)
          Preserved exactly as requested: "for large screen it is good"
         ========================================================================= */}
      <div className="hidden md:block space-y-8">
        {/* Top Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Dashboard Overview</h1>
            <p className="text-sm text-slate-400 mt-1">
              Real-time status of your physical NFC tags, dynamic QR codes, and customer visits
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/smartlink/dashboard/cards"
              className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-orange-600/30 transition-all flex items-center gap-2"
            >
              <span>📱</span> Manage Cards & Destinations
            </Link>
            <Link
              href="/smartlink/dashboard/pages"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-xs sm:text-sm transition-all flex items-center gap-2"
            >
              <span>✨</span> Landing Page Builder
            </Link>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Assigned Hardware
            </div>
            <div className="text-3xl font-bold text-white">{cards.length}</div>
            <div className="text-xs text-orange-400 mt-2 font-medium">
              {activeCards.length} Active in Service
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Total Customer Scans
            </div>
            <div className="text-3xl font-bold text-white">{analytics?.totalScans ?? 0}</div>
            <div className="text-xs text-slate-400 mt-2">All time customer requests</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              QR Scans vs NFC Taps
            </div>
            <div className="text-3xl font-bold text-white">
              <span className="text-indigo-400">{analytics?.qrScans ?? 0}</span>
              <span className="text-slate-600 text-xl font-normal mx-1">/</span>
              <span className="text-emerald-400">{analytics?.nfcTaps ?? 0}</span>
            </div>
            <div className="text-xs text-slate-400 mt-2">
              <span className="text-indigo-400 font-medium">QR Scans</span> vs <span className="text-emerald-400 font-medium">NFC Taps</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Estimated Unique Visitors
            </div>
            <div className="text-3xl font-bold text-emerald-400">
              {analytics?.estimatedVisitors ?? 0}
            </div>
            <div className="text-xs text-slate-400 mt-2">Privacy-compliant salted hash</div>
          </div>
        </div>

        {/* Main Two-Column Section: Cards and Activity */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column (2 Cols): Cards */}
          <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="font-bold text-base text-white">Your SmartLink Hardware</h3>
                <p className="text-xs text-slate-400">Cards and stands assigned to your business</p>
              </div>
              <Link
                href="/smartlink/dashboard/cards"
                className="text-xs text-orange-400 hover:text-orange-300 font-semibold"
              >
                View Details →
              </Link>
            </div>

            <div className="divide-y divide-slate-800/60">
              {cards.map((card) => (
                <div key={card.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white text-base">{card.internalCode}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          card.activeMode === 'DIRECT'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        }`}
                      >
                        {card.activeMode === 'DIRECT' ? 'Direct Redirect' : 'Landing Page'}
                      </span>
                    </div>

                    <div className="text-xs text-slate-400 truncate max-w-md">
                      Destination:{' '}
                      <span className="text-slate-200 font-mono">
                        {card.activeMode === 'DIRECT'
                          ? card.directUrl || 'Not configured'
                          : card.landingPage?.title || 'Branded Page'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/smartlink/dashboard/cards/${card.id}`}
                      className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold transition-all shadow-md shadow-orange-600/20"
                    >
                      Change Destination →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Recent Activity Feed */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white">Recent Customer Activity</h3>
              <p className="text-xs text-slate-400">Live feed of visitor scans & taps</p>
            </div>

            <div className="space-y-3">
              {analytics?.recentScans && analytics.recentScans.length > 0 ? (
                analytics.recentScans.slice(0, 6).map((scan: any) => (
                  <div
                    key={scan.id}
                    className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[10px] ${
                          scan.source === 'QR'
                            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        {scan.source}
                      </span>
                      <div>
                        <div className="font-semibold text-white">Card {scan.internalCode}</div>
                        <div className="text-[10px] text-slate-400">{scan.deviceCategory || 'Mobile'}</div>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {new Date(scan.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-500 text-xs">
                  No scans recorded yet today. Scan a QR code or tap an NFC tag to see live activity!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Smart Review Shield - Intercepted Negative Reviews Inbox OR ₹999 Growth Upsell Banner */}
        {hasTier999Card ? (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🛡️</span>
                  <h3 className="font-bold text-lg text-white">
                    Smart Review Shield — Private Feedback Inbox
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    Growth ₹999 Shield Active
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Negative ratings (1–3 stars) intercepted privately before reaching Google Maps. Review customer complaints and reach out directly to resolve them.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 font-medium">
                    Total Intercepted: <strong className="text-white">{feedbacks.length}</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 font-medium">
                    Pending Action:{' '}
                    <strong className="text-amber-300">
                      {feedbacks.filter((f) => f.status === 'PENDING').length}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {feedbacks.length > 0 ? (
              <div className="divide-y divide-slate-800/60">
                {feedbacks.map((item) => (
                  <div key={item.id} className="py-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="flex text-amber-400 text-sm">
                          {'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}
                        </div>
                        <span className="text-xs font-bold text-slate-400">
                          {item.rating} / 5 Stars
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                            item.status === 'RESOLVED'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {item.status}
                        </span>
                        <span className="text-xs text-slate-500">
                          {new Date(item.createdAt).toLocaleString([], {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-sm text-slate-200">
                        "{item.feedback}"
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                        <div>
                          Customer: <strong className="text-white">{item.customerName || 'Anonymous Customer'}</strong>
                        </div>
                        {item.customerPhone && (
                          <div>
                            Phone:{' '}
                            <a
                              href={`tel:${item.customerPhone}`}
                              className="text-indigo-400 font-mono hover:underline"
                            >
                              📞 {item.customerPhone}
                            </a>
                          </div>
                        )}
                        {item.customerEmail && (
                          <div>
                            Email:{' '}
                            <a
                              href={`mailto:${item.customerEmail}`}
                              className="text-indigo-400 font-mono hover:underline"
                            >
                              ✉️ {item.customerEmail}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start md:self-center">
                      {item.status === 'PENDING' ? (
                        <button
                          onClick={() => handleResolveFeedback(item.id)}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>✓</span>
                          <span>Mark Resolved</span>
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                          <span>✓</span> Resolved
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center text-2xl">
                  🛡️
                </div>
                <h4 className="text-sm font-bold text-white">Your Public Rating is 100% Shielded</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  No negative reviews have been intercepted yet. When a visitor gives 1–3 stars on your landing page, their feedback will appear here privately instead of going to Google Maps.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
                  🛡️
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-lg text-white">Smart Review Shield</h3>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      ₹999 Growth Plan Exclusive
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Private customer feedback interception & Google Maps reputation protection
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/917000485141?text=Hello%20ThinkAndCode!%20I%20want%20to%20upgrade%20my%20business%20to%20the%20₹999%20Growth%20Card%20with%20Smart%20Review%20Shield."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-600/30 transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer"
              >
                <span>🚀 Upgrade to ₹999 Growth Card</span>
                <span>→</span>
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
                <div className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                  <span>⛔</span>
                  <span>Intercept 1–3★ Bad Reviews</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Prevents unhappy customers from posting directly on Google Maps by giving them an instant private feedback form.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
                <div className="text-emerald-400 font-bold text-xs flex items-center gap-1.5">
                  <span>⭐</span>
                  <span>Send 4–5★ Directly to Google</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Happy customers are guided straight to your public Google Business profile to boost your 5-star rating.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5">
                <div className="text-indigo-400 font-bold text-xs flex items-center gap-1.5">
                  <span>📱</span>
                  <span>Direct Customer Follow-up</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Receive customer phone numbers and issues right in this inbox so your team can resolve complaints immediately.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
