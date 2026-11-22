'use client';

import React, { useEffect, useState } from 'react';

export default function BusinessAnalyticsPage() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/smartlink/analytics?days=${days}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setAnalytics(data.analytics);
      })
      .finally(() => setLoading(false));
  }, [days]);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading visitor analytics...</div>
      </div>
    );
  }

  const qrCount = analytics?.qrScans ?? 0;
  const nfcCount = analytics?.nfcTaps ?? 0;
  const totalScans = analytics?.totalScans ?? 0;
  const qrPercent = totalScans > 0 ? Math.round((qrCount / totalScans) * 100) : 50;
  const nfcPercent = totalScans > 0 ? Math.round((nfcCount / totalScans) * 100) : 50;

  return (
    <div className="space-y-8">
      {/* Header & Date Range Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Visitor & Scan Analytics</h1>
          <p className="text-sm text-slate-400 mt-1">
            Privacy-conscious conversion analytics distinguishing physical QR scans from NFC taps
          </p>
        </div>

        {/* Date Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto text-xs font-semibold">
          {[
            { label: 'Today', value: 1 },
            { label: 'Last 7 Days', value: 7 },
            { label: 'Last 30 Days', value: 30 },
          ].map((pill) => (
            <button
              key={pill.value}
              onClick={() => setDays(pill.value)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                days === pill.value
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Conversion Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Total Scans & Taps
          </div>
          <div className="text-3xl font-bold text-white">{totalScans}</div>
          <div className="text-xs text-indigo-400 mt-2">Human visitor requests</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            QR Code Scans
          </div>
          <div className="text-3xl font-bold text-indigo-400">{qrCount}</div>
          <div className="text-xs text-slate-400 mt-2">{qrPercent}% of customer traffic</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            NFC Hardware Taps
          </div>
          <div className="text-3xl font-bold text-emerald-400">{nfcCount}</div>
          <div className="text-xs text-slate-400 mt-2">{nfcPercent}% of customer traffic</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Estimated Unique Visitors
          </div>
          <div className="text-3xl font-bold text-white">{analytics?.estimatedVisitors ?? 0}</div>
          <div className="text-xs text-slate-400 mt-2">Salted IP deduplication</div>
        </div>
      </div>

      {/* Visual QR vs NFC Traffic Comparison Bar */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-white">QR Code vs NFC Tap Distribution</h3>
            <p className="text-xs text-slate-400">Compare customer engagement by physical medium</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-slate-300">QR Scans ({qrCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-slate-300">NFC Taps ({nfcCount})</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-4 w-full bg-slate-950 rounded-full overflow-hidden flex border border-slate-800 p-0.5">
          <div
            className="h-full bg-indigo-600 rounded-l-full transition-all duration-500"
            style={{ width: `${qrPercent}%` }}
          />
          <div
            className="h-full bg-emerald-500 rounded-r-full transition-all duration-500"
            style={{ width: `${nfcPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <span>{qrPercent}% Scanned Camera QR Code</span>
          <span>{nfcPercent}% Tapped Smartphone via NFC</span>
        </div>
      </div>

      {/* Privacy Notice Card */}
      <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-800/30 text-xs text-slate-400 leading-relaxed flex items-start gap-3">
        <span className="text-indigo-400 text-lg">🛡️</span>
        <div>
          <span className="font-bold text-white">Privacy-Compliant Visitor Analytics:</span> No raw IP addresses, cookies, or personally identifiable information are permanently stored on visitors. We use a salted daily cryptographic hash to estimate unique sessions while maintaining complete GDPR and user privacy compliance.
        </div>
      </div>
    </div>
  );
}
