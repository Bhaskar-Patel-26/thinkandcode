'use client';

import React, { useEffect, useState } from 'react';

export default function BusinessSettingsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/smartlink/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setUser(data.user);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading business settings...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Business Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your business identity, tenant settings, and user authorization
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        <h2 className="text-base font-bold text-white">Business Profile</h2>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Business Name
            </label>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-white font-medium">
              {user?.businessName || 'ThinkAndCode Cafe & Studio'}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Public Business Slug
            </label>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400 font-mono">
              /{user?.businessSlug || 'tc-demo'}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Current Logged-in User
            </label>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-white">
              {user?.name} ({user?.email})
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Assigned Tenant Role
            </label>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-bold uppercase text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {user?.role}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white">Physical Hardware & Security Guidelines</h2>
        <div className="text-xs text-slate-400 space-y-3 leading-relaxed">
          <p>
            • <strong>NTAG213 Physical Locking:</strong> NTAG213 chips can be permanently locked against overwriting. Ensure your card has been verified in the Super Admin inventory before applying physical lock bits.
          </p>
          <p>
            • <strong>Tenant Isolation:</strong> Your business can only view and modify hardware cards assigned to it by platform administrators. Destination changes take effect globally within milliseconds across both QR and NFC.
          </p>
        </div>
      </div>
    </div>
  );
}
