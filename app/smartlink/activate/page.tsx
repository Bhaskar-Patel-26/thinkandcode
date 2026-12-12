'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CardLookupActivatePage() {
  const router = useRouter();
  const [cardCode, setCardCode] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/smartlink/cards/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardCode: cardCode.trim().toUpperCase(),
          pin: pin.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Unable to verify card');
      }

      router.push(data.activateUrl);
    } catch (err: any) {
      setError(err.message || 'Failed to locate card');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-white flex flex-col justify-center p-4 antialiased">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-6">
          <Link href="/smartlink" className="inline-flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center font-bold text-white shadow-lg text-xl">
              ⚡
            </div>
            <span className="text-2xl font-extrabold text-white">SmartLink</span>
          </Link>
          <h1 className="mt-4 text-xl sm:text-2xl font-extrabold text-white">
            Activate or Convert Your Stand
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
            Update a Single-Link card or convert your Pro / Growth stand to a Multi-Link Page with Dashboard access.
          </p>
        </div>

        <div className="bg-[#0d1527] border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLookup} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Card / Stand Code *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. TC001"
                value={cardCode}
                onChange={(e) => setCardCode(e.target.value.toUpperCase())}
                className="w-full px-4 py-3 rounded-xl bg-[#141e33] border border-slate-700/80 text-white font-mono text-sm uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Printed on the back of your stand or packaging label.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                QR Edit PIN *
              </label>
              <input
                type="text"
                required
                placeholder="Enter 6-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#141e33] border border-slate-700/80 text-white font-mono text-sm tracking-widest focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-sm shadow-lg shadow-orange-600/25 transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Verifying Stand...' : 'Continue to Card Setup →'}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800/80 text-center space-y-2">
            <p className="text-xs text-slate-400">
              Already have a Multi-Link Dashboard account?{' '}
              <Link href="/smartlink/login" className="text-indigo-400 hover:underline font-semibold">
                Sign In here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
