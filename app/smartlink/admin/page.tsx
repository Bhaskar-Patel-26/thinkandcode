'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function SuperAdminOverviewPage() {
  const [stats, setStats] = useState<any>(null);
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/smartlink/admin/analytics').then((r) => r.json()),
      fetch('/api/smartlink/admin/inventory').then((r) => r.json()),
    ])
      .then(([analyticsData, inventoryData]) => {
        if (analyticsData.success) setStats(analyticsData.analytics);
        if (inventoryData.success) setCards(inventoryData.cards);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading global platform analytics...</div>
      </div>
    );
  }

  const primaryCard = cards[0];

  return (
    <>
      {/* =========================================================================
          MOBILE VIEW (Visible ONLY on mobile screens < md)
          Matches the reference commerce app UI style (LocalGrow):
          - Featured spotlight card banner
          - "Deals / Live Traffic" orange countdown strip
          - 2-Column Product-style Hardware Cards Grid with badges & actions
         ========================================================================= */}
      <div className="block md:hidden space-y-4 -mx-4 -mt-4">
        {/* 1. Featured Spotlight Banner (Matches the Hero image banner) */}
        <div className="px-3">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-5 min-h-[180px] flex flex-col justify-between">
            {/* Background glowing orb */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-2">
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                {stats?.totalCards ?? cards.length} Physical Units
              </h2>

              <p className="text-xs text-slate-300 max-w-[270px] line-clamp-2 leading-relaxed">
                {stats?.assignedCards ?? 0} assigned across {stats?.totalBusinesses ?? 0} businesses. NTAG213 tags & permanent dynamic QR stands active.
              </p>
            </div>

            <div className="relative z-10 pt-3 flex items-center justify-between">
              <Link
                href="/smartlink/admin/inventory"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-600/30 transition-transform active:scale-95 flex items-center gap-1.5"
              >
                <span>Register New Card</span>
                <span>→</span>
              </Link>

              {/* Indicator dots */}
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Deals / Live Traffic Banner (Matches orange deals strip) */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 py-3 px-4 shadow-md text-white flex items-center justify-between">
          <div>
            <div className="font-extrabold text-sm flex items-center gap-1.5">
              Global Traffic
            </div>
            <div className="text-[10px] text-orange-100 font-medium">QR scans : NFC taps : Total</div>
          </div>

          {/* Traffic counter badges [ QR ] : [ NFC ] : [ Total ] */}
          <div className="flex items-center gap-1 font-mono font-bold text-xs">
            <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-white">
              {String(stats?.qrScans ?? 0).padStart(2, '0')}
            </span>
            <span className="text-orange-200">:</span>
            <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-emerald-300">
              {String(stats?.nfcTaps ?? 0).padStart(2, '0')}
            </span>
            <span className="text-orange-200">:</span>
            <span className="px-2 py-1 rounded bg-black/30 backdrop-blur-sm text-amber-300">
              {String(stats?.totalScans ?? 0).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* 4. Two-Column Hardware Cards Grid (Matches the 2-column product cards in screenshot) */}
        <div className="px-3 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-white">Hardware Inventory ({cards.length})</h3>
            <Link href="/smartlink/admin/inventory" className="text-xs text-amber-400 font-semibold">
              Manage All ›
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between shadow-lg relative overflow-hidden"
              >
                {/* QR Code thumbnail & Physical Status Badge */}
                <div className="relative rounded-xl overflow-hidden bg-white p-2 mb-2 text-center">
                  {/* Status Badge (Matches "62% OFF" in screenshot) */}
                  <span
                    className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase shadow ${
                      card.physicalStatus === 'VERIFIED'
                        ? 'bg-emerald-600 text-white'
                        : card.physicalStatus === 'PROGRAMMED'
                        ? 'bg-blue-600 text-white'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {card.physicalStatus}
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
                    {card.business ? card.business.name : 'Unassigned Hardware'}
                  </h4>

                  {/* Rating / Token badge (Matches "4.8 ★ (114)" in screenshot) */}
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold">
                    <span>★ 5.0</span>
                    <span className="text-slate-400 font-normal truncate max-w-[70px]">
                      {card.publicToken.slice(0, 6)}...
                    </span>
                  </div>

                  {/* Assignment Status summary */}
                  <div className="pt-1">
                    <div className="text-xs font-extrabold text-white truncate">
                      {card.assignmentStatus === 'ASSIGNED' ? 'Assigned' : 'In Stock'}
                    </div>
                    <div className="text-[10px] text-emerald-400 font-mono">
                      NTAG213 Ready
                    </div>
                  </div>
                </div>

                {/* Quick Action Button */}
                <div className="mt-3 pt-2 border-t border-slate-800/80">
                  <Link
                    href="/smartlink/admin/inventory"
                    className="block w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px] text-center shadow-md shadow-amber-600/20 transition-all active:scale-95"
                  >
                    Manage Card
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Business Tenants Quick Carousel / Section */}
        <div className="px-3 pt-2 pb-6 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-white">Active Businesses</h3>
            <Link href="/smartlink/admin/businesses" className="text-xs text-amber-400 font-semibold">
              View All ›
            </Link>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg">
                🏢
              </div>
              <div>
                <div className="text-xs font-bold text-white">Multi-Tenant Management</div>
                <div className="text-[10px] text-slate-400">Create, activate & assign cards to businesses</div>
              </div>
            </div>
            <Link
              href="/smartlink/admin/businesses"
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow"
            >
              Manage
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          DESKTOP VIEW (Visible ONLY on large screens md and above)
          Original full-featured desktop administration layout
         ========================================================================= */}
      <div className="hidden md:block space-y-8">
        {/* Title & Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Platform Administration</h1>
            <p className="text-sm text-slate-400 mt-1">
              Global physical card inventory, tenant businesses & scan traffic metrics
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/smartlink/admin/inventory"
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <span>+</span> Register Physical Card
            </Link>
            <Link
              href="/smartlink/admin/businesses"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-xs sm:text-sm transition-all flex items-center gap-2"
            >
              <span>🏢</span> Manage Businesses
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Total Businesses
            </div>
            <div className="text-3xl font-bold text-white">{stats?.totalBusinesses ?? 0}</div>
            <div className="text-xs text-indigo-400 mt-2">Active Multi-Tenant Accounts</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Hardware Cards & NFC
            </div>
            <div className="text-3xl font-bold text-white">{stats?.totalCards ?? 0}</div>
            <div className="text-xs text-emerald-400 mt-2">
              {stats?.assignedCards ?? 0} Assigned to Businesses
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Total Scans & Taps
            </div>
            <div className="text-3xl font-bold text-white">{stats?.totalScans ?? 0}</div>
            <div className="text-xs text-slate-400 mt-2">Human visitor requests</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              QR vs NFC Ratio
            </div>
            <div className="text-3xl font-bold text-white">
              <span className="text-indigo-400">{stats?.qrScans ?? 0}</span>
              <span className="text-slate-600 text-xl font-normal mx-1">/</span>
              <span className="text-emerald-400">{stats?.nfcTaps ?? 0}</span>
            </div>
            <div className="text-xs text-slate-400 mt-2">QR Scans / NFC Taps</div>
          </div>
        </div>

        {/* Recent Inventory Cards */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-white">Hardware Card Inventory Snapshot</h3>
              <p className="text-xs text-slate-400">Physical NTAG213 cards & QR stands registered in system</p>
            </div>
            <Link
              href="/smartlink/admin/inventory"
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              View All Inventory →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950/60 text-xs uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3 font-semibold">Code</th>
                  <th className="px-5 py-3 font-semibold">Public Token</th>
                  <th className="px-5 py-3 font-semibold">Physical Status</th>
                  <th className="px-5 py-3 font-semibold">Assignment</th>
                  <th className="px-5 py-3 font-semibold">Assigned Business</th>
                  <th className="px-5 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono text-xs">
                {cards.slice(0, 5).map((card) => (
                  <tr key={card.id} className="hover:bg-slate-850 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-white">{card.internalCode}</td>
                    <td className="px-5 py-3.5 text-indigo-300">{card.publicToken}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-sans font-bold uppercase ${
                          card.physicalStatus === 'VERIFIED'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : card.physicalStatus === 'PROGRAMMED'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {card.physicalStatus}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-sans font-bold uppercase ${
                          card.assignmentStatus === 'ASSIGNED'
                            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {card.assignmentStatus}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-sans text-slate-200">
                      {card.business ? card.business.name : <span className="text-slate-500 italic">Unassigned</span>}
                    </td>
                    <td className="px-5 py-3.5 font-sans text-right">
                      <Link
                        href={`/smartlink/dashboard/cards/${card.id}`}
                        className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
                      >
                        View Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
