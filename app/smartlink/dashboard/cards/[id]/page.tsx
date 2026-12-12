'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { buildSmartLinkUpiUrl, parseSmartLinkUpiUrl } from '@/smartlink/utils/upi-link';

export default function CardDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [card, setCard] = useState<any>(null);
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [mode, setMode] = useState<'DIRECT' | 'LANDING_PAGE'>('DIRECT');
  const [directType, setDirectType] = useState<'url' | 'upi'>('url');
  const [directUrl, setDirectUrl] = useState('');
  const [directUpiId, setDirectUpiId] = useState('');
  const [directUpiName, setDirectUpiName] = useState('');
  const [directUpiNote, setDirectUpiNote] = useState('');
  const [landingPageId, setLandingPageId] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadCard = () => {
    Promise.all([
      fetch(`/api/smartlink/cards/${id}`).then((r) => r.json()),
      fetch('/api/smartlink/pages').then((r) => r.json()),
    ])
      .then(([cardData, pagesData]) => {
        if (cardData.success) {
          setCard(cardData.card);
          setMode(cardData.card.activeMode || 'DIRECT');
          const loadedUrl = cardData.card.directUrl || '';
          const parsedUpi = parseSmartLinkUpiUrl(loadedUrl);
          if (parsedUpi) {
            setDirectType('upi');
            setDirectUpiId(parsedUpi.upiId);
            setDirectUpiName(parsedUpi.merchantName || cardData.card.business?.name || '');
            setDirectUpiNote(parsedUpi.paymentNote || '');
          } else {
            setDirectType('url');
            setDirectUrl(loadedUrl);
            if (cardData.card.business?.name && !directUpiName) {
              setDirectUpiName(cardData.card.business.name);
            }
          }
          setLandingPageId(cardData.card.landingPageId || '');
        }
        if (pagesData.success) {
          setPages(pagesData.pages);
          if (pagesData.pages.length > 0 && !cardData.card.landingPageId) {
            setLandingPageId(pagesData.pages[0].id);
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCard();
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotification(null);

    try {
      const resolvedDirectUrl =
        mode === 'DIRECT'
          ? directType === 'upi'
            ? buildSmartLinkUpiUrl({
                upiId: directUpiId,
                merchantName: directUpiName || card?.business?.name || '',
                paymentNote: directUpiNote,
              })
            : directUrl.trim()
          : null;

      if (mode === 'DIRECT' && directType === 'upi' && !directUpiId.trim()) {
        throw new Error('Please enter your UPI ID (e.g. 9111312526@jio)');
      }

      const res = await fetch(`/api/smartlink/cards/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activeMode: mode,
          directUrl: resolvedDirectUrl,
          landingPageId: mode === 'LANDING_PAGE' ? landingPageId : null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update destination');
      }

      setNotification({
        type: 'success',
        text: 'Destination updated in real time! The same physical QR and NFC card will now immediately route to this new destination.',
      });
      loadCard();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  // Helper preset quick buttons for common business destinations
  const applyPreset = (presetUrl: string) => {
    setMode('DIRECT');
    setDirectType('url');
    setDirectUrl(presetUrl);
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading card configurations...</div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <h2 className="text-xl font-bold text-white mb-2">Card Not Found</h2>
        <Link href="/smartlink/dashboard/cards" className="text-indigo-400 underline">
          ← Return to cards
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Breadcrumb & Header */}
      <div>
        <Link
          href="/smartlink/dashboard/cards"
          className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1 mb-2"
        >
          ← Back to All Cards
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
                Card {card.internalCode}
              </h1>
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase ${
                  card.assignmentStatus === 'ASSIGNED'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {card.assignmentStatus}
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Permanent Token: <span className="text-indigo-300 font-bold">{card.publicToken}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={card.qrUrl}
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium transition-all"
            >
              Test Live URL ↗
            </a>
            <a
              href="https://wa.me/917000485141?text=Hello%20ThinkAndCode!%20I%20want%20to%20order%20additional%20SmartLink%20NFC%20Cards%20/%20Stands"
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all flex items-center gap-1.5"
            >
              <span>+</span> Order More Stands / Cards
            </a>
          </div>
        </div>
      </div>

      {notification && (
        <div
          className={`p-4 rounded-xl text-sm flex items-center justify-between ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-red-500/10 border border-red-500/20 text-red-400'
          }`}
        >
          <span>{notification.text}</span>
          <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-white text-xs">
            ✕
          </button>
        </div>
      )}

      {/* Main Grid: Left Destination Form, Right QR Preview & NFC Instructions */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Real-Time Destination Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white mb-1">Dynamic Routing Configuration</h2>
              <p className="text-xs text-slate-400">
                Choose what customers see when they scan the QR code or tap the NFC tag.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              {/* Mode Toggle Radio */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Select Redirect Mode
                </label>
                <div className="grid gap-3">
                  <button
                    type="button"
                    onClick={() => setMode('DIRECT')}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      mode === 'DIRECT'
                        ? 'bg-indigo-600/15 border-indigo-500 text-white ring-1 ring-indigo-500'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-sm text-white mb-1 flex items-center gap-1.5">
                      <span>⚡</span> Mode A: Direct Redirect
                    </div>
                    <div className="text-xs text-slate-400 leading-snug">
                      Instantly opens Google Reviews, Instagram, WhatsApp, or any website.
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('LANDING_PAGE')}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      mode === 'LANDING_PAGE'
                        ? 'bg-indigo-600/15 border-indigo-500 text-white ring-1 ring-indigo-500'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-sm text-white mb-1 flex items-center gap-1.5">
                      <span>📱</span> Mode B: Landing Page
                    </div>
                    <div className="text-xs text-slate-400 leading-snug">
                      Shows a mobile-first page with multiple buttons (Menu, Review, WhatsApp).
                    </div>
                  </button>
                </div>
              </div>

              {/* Mode A Input */}
              {mode === 'DIRECT' && (
                <div className="space-y-4 pt-2">
                  {/* Switch between Website/Social Link and UPI Payment */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 border border-slate-800 rounded-xl text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setDirectType('url')}
                      className={`py-2 px-3 rounded-lg transition-all cursor-pointer ${
                        directType === 'url'
                          ? 'bg-indigo-600 text-white shadow font-bold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      🔗 Website / Social Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setDirectType('upi')}
                      className={`py-2 px-3 rounded-lg transition-all cursor-pointer ${
                        directType === 'upi'
                          ? 'bg-blue-600 text-white shadow font-bold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      💳 UPI Payment
                    </button>
                  </div>

                  {directType === 'url' ? (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                          Direct Destination URL
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="https://g.page/r/your-review-link"
                          value={directUrl}
                          onChange={(e) => setDirectUrl(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <div className="text-[11px] text-slate-500 mt-1">
                          Supports full HTTPS links, Google Review shortlinks, Instagram, WhatsApp (`https://wa.me/...`), or phone (`tel:...`).
                        </div>
                      </div>

                      {/* Quick Preset Buttons */}
                      <div>
                        <div className="text-[11px] text-slate-400 mb-2 font-medium">Quick Preset Templates:</div>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => applyPreset('https://g.page/r/thinkandcode/review')}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 cursor-pointer"
                          >
                            ⭐ Google Review
                          </button>
                          <button
                            type="button"
                            onClick={() => applyPreset('https://instagram.com/thinkandcode')}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 cursor-pointer"
                          >
                            📸 Instagram
                          </button>
                          <button
                            type="button"
                            onClick={() => applyPreset('https://wa.me/917000485141?text=Hello%20SmartLink')}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 cursor-pointer"
                          >
                            💬 WhatsApp Chat
                          </button>
                          <button
                            type="button"
                            onClick={() => applyPreset('https://thinkandcode.in')}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 cursor-pointer"
                          >
                            🌐 Company Website
                          </button>
                          <button
                            type="button"
                            onClick={() => setDirectType('upi')}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-sky-300 hover:text-white hover:border-sky-500/40 cursor-pointer"
                          >
                            💳 UPI Payment
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-950 border border-blue-500/30 space-y-3">
                      <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                        <span>💳</span>
                        <span>Direct UPI Payment Configuration</span>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                          UPI ID (VPA) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 9111312526@jio or shop@okicici"
                          value={directUpiId}
                          onChange={(e) => setDirectUpiId(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                            Business / Payee Name
                          </label>
                          <input
                            type="text"
                            placeholder={card?.business?.name || 'Your Business'}
                            value={directUpiName}
                            onChange={(e) => setDirectUpiName(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                            Payment Note (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="SmartLink Payment"
                            value={directUpiNote}
                            onChange={(e) => setDirectUpiNote(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Customers tapping/scanning this card will go straight to a clean SmartLink UPI checkout page with app deep links, Copy UPI ID, and a dynamic QR code.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Mode B Input */}
              {mode === 'LANDING_PAGE' && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                      Choose Branded Landing Page
                    </label>
                    {pages.length > 0 ? (
                      <select
                        value={landingPageId}
                        onChange={(e) => setLandingPageId(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {pages.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} (/{p.slug})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
                        No landing pages created yet.{' '}
                        <Link href="/smartlink/dashboard/pages" className="underline font-bold">
                          Create your first landing page here →
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-800">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-12 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {saving ? 'Updating...' : 'Save & Publish Destination'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right 1 Col: Live QR Preview & NFC Instructions */}
        <div className="space-y-6">
          {/* Permanent QR Code Box */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl text-center space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Permanent QR Code
            </div>

            {/* QR Image Preview */}
            <div className="bg-white p-4 rounded-2xl inline-block shadow-md border border-slate-200">
              <img
                src={`/api/smartlink/cards/${card.id}/qr?format=png`}
                alt={`QR Code for ${card.internalCode}`}
                className="w-48 h-48 mx-auto object-contain"
              />
            </div>

            <div className="text-xs text-slate-400 leading-relaxed">
              Encoded URL:<br />
              <span className="font-mono text-indigo-400 break-all text-[11px]">{card.qrUrl}</span>
            </div>

            {/* Hardware Status & Add-on Order */}
            <div className="pt-2">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Hardware Paired & Active
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  This QR code and NFC tag are pre-bonded to your physical card/stand. Changing your destination above updates your physical card instantly.
                </p>
              </div>
            </div>
          </div>

          {/* Need More Stands CTA */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-500/20 shadow-xl space-y-3 text-xs">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <span>🪧</span> Order Extra Stands & Table Cards
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Equip more tables, billing counters, or takeout desks with matching acrylic stands and tap-to-review cards.
            </p>
            <div className="p-3 rounded-xl bg-indigo-900/20 border border-indigo-500/30 text-indigo-200 text-xs">
              <strong>Only ₹299</strong> per additional stand — pre-printed, pre-programmed, and ready to deploy.
            </div>
            <a
              href="https://wa.me/917000485141?text=Hello%20ThinkAndCode!%20I%20want%20to%20order%20additional%20smart%20stands%20for%20my%20business."
              target="_blank"
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <span>💬</span> Order via WhatsApp (+₹299)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
