'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminBusinessesPage() {
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New business form modal
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [creating, setCreating] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadBusinesses = () => {
    fetch('/api/smartlink/admin/businesses')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setBusinesses(data.businesses);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBusinesses();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) return;

    setCreating(true);
    setNotification(null);

    try {
      const res = await fetch('/api/smartlink/admin/businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), slug: slug.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to create business');
      }

      setNotification({ type: 'success', text: `Business "${data.business.name}" created successfully!` });
      setName('');
      setSlug('');
      setIsOpen(false);
      loadBusinesses();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    } finally {
      setCreating(false);
    }
  };

  const handleStatusChange = async (businessId: string, status: string) => {
    try {
      const res = await fetch('/api/smartlink/admin/businesses', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Status update failed');
      }
      setNotification({ type: 'success', text: `Business status changed to ${status}` });
      loadBusinesses();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading tenant businesses...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Business Tenants</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage multi-tenant businesses, allocate smart cards & control access statuses
          </p>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          Create New Business
        </button>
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

      {/* Businesses Long Card / Compact List View */}
      <div className="space-y-3">
        {businesses.map((biz) => (
          <div
            key={biz.id}
            className="p-4 sm:px-6 sm:py-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg hover:border-slate-700 transition-all"
          >
            {/* Left: Icon, Name, Status & Slug */}
            <div className="flex items-center gap-3.5 min-w-[280px]">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-lg flex-shrink-0">
                🏢
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-white truncate">{biz.name}</h3>
                  <select
                    value={biz.status}
                    onChange={(e) => handleStatusChange(biz.id, e.target.value)}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold focus:outline-none cursor-pointer ${
                      biz.status === 'ACTIVE'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : biz.status === 'SUSPENDED'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    <option value="ACTIVE" className="bg-slate-900 text-white">ACTIVE</option>
                    <option value="SUSPENDED" className="bg-slate-900 text-white">SUSPENDED</option>
                    <option value="DEACTIVATED" className="bg-slate-900 text-white">DEACTIVATED</option>
                  </select>
                </div>
                <div className="text-xs font-mono text-indigo-400 mt-0.5">/{biz.slug}</div>
              </div>
            </div>

            {/* Middle: Horizontal Counts & Creation Date */}
            <div className="flex items-center gap-6 sm:gap-8 text-xs text-slate-400 py-2 lg:py-0 border-y lg:border-y-0 border-slate-800/60">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Cards:</span>
                <span className="font-bold text-white text-sm bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {biz._count?.cards ?? 0}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-500">Pages:</span>
                <span className="font-bold text-white text-sm bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {biz._count?.pages ?? 0}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-500">Users:</span>
                <span className="font-bold text-white text-sm bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {biz._count?.memberships ?? 0}
                </span>
              </div>

              <div className="hidden xl:block text-slate-500 text-[11px]">
                Created {new Date(biz.createdAt).toLocaleDateString()}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3 justify-end flex-shrink-0">
              <span className="xl:hidden text-slate-500 text-[11px]">
                {new Date(biz.createdAt).toLocaleDateString()}
              </span>
              <Link
                href={`/smartlink/dashboard?biz=${biz.id}`}
                className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <span>Dashboard</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create Business */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-1">Create New Business Tenant</h3>
            <p className="text-xs text-slate-400 mb-5">
              Businesses manage their own cards, change destinations, and access analytics.
            </p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Coffee & Eatery"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!slug) {
                      setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
                    }
                  }}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Unique Slug
                </label>
                <input
                  type="text"
                  required
                  placeholder="acme-coffee"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {creating ? 'Creating...' : 'Create Business'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
