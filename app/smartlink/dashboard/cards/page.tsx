'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function BusinessCardsPage() {
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/smartlink/cards')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setCards(data.cards);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading smart cards...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Smart Cards & Stands</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your physical NFC tags and dynamic QR codes. Update where they lead with zero re-printing.
          </p>
        </div>
      </div>

      {/* Cards List Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm">
                    📱
                  </span>
                  <div>
                    <h3 className="font-mono font-bold text-lg text-white">{card.internalCode}</h3>
                    <div className="text-[10px] text-slate-500 font-mono">Token: {card.publicToken}</div>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    card.activeMode === 'DIRECT'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  }`}
                >
                  {card.activeMode === 'DIRECT' ? 'Direct' : 'Landing Page'}
                </span>
              </div>

              {/* Destination Box */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                <div className="text-[10px] uppercase font-semibold text-slate-500 mb-1">
                  Active Redirect Destination
                </div>
                <div className="text-slate-200 font-mono truncate">
                  {card.activeMode === 'DIRECT' ? (
                    card.directUrl || <span className="text-amber-400 italic">No destination configured yet</span>
                  ) : (
                    card.landingPage?.title || 'Branded Landing Page'
                  )}
                </div>
              </div>

              {/* Permanent URLs info */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[11px]">QR Permanent URL:</span>
                  <a
                    href={card.qrUrl}
                    target="_blank"
                    className="font-mono text-[11px] text-indigo-400 hover:text-indigo-300 underline"
                  >
                    Open Link ↗
                  </a>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[11px]">NFC Permanent URL:</span>
                  <a
                    href={card.nfcUrl}
                    target="_blank"
                    className="font-mono text-[11px] text-emerald-400 hover:text-emerald-300 underline"
                  >
                    Open Link ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Hardware Linked
              </span>

              <Link
                href={`/smartlink/dashboard/cards/${card.id}`}
                className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all"
              >
                Configure Destination →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
