'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminInventoryPage() {
  const [cards, setCards] = useState<any[]>([]);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New card modal
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newPlanTier, setNewPlanTier] = useState('TIER_299');
  const [newPin, setNewPin] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [registering, setRegistering] = useState(false);

  // Assignment modal
  const [assigningCard, setAssigningCard] = useState<any>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState('');
  const [assignNotes, setAssignNotes] = useState('');
  const [assigning, setAssigning] = useState(false);

  // Status message
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = () => {
    Promise.all([
      fetch('/api/smartlink/admin/inventory').then((r) => r.json()),
      fetch('/api/smartlink/admin/businesses').then((r) => r.json()),
    ])
      .then(([invData, bizData]) => {
        if (invData.success) setCards(invData.cards);
        if (bizData.success) {
          setBusinesses(bizData.businesses);
          if (bizData.businesses.length > 0 && !selectedBusinessId) {
            setSelectedBusinessId(bizData.businesses[0].id);
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRegisterCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;

    setRegistering(true);
    setNotification(null);

    try {
      const res = await fetch('/api/smartlink/admin/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          internalCode: newCode.trim(),
          planTier: newPlanTier,
          activationPin: newPin.trim() || undefined,
          notes: newNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Registration failed');
      }

      setNotification({
        type: 'success',
        text: `Registered card ${data.card.internalCode} (PIN: ${data.card.activationPin || 'auto'}) on ${data.card.planTier}`,
      });
      setNewCode('');
      setNewPin('');
      setNewNotes('');
      setIsRegisterOpen(false);
      loadData();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    } finally {
      setRegistering(false);
    }
  };

  const handleUpdateStatus = async (cardId: string, physicalStatus: string) => {
    try {
      const res = await fetch('/api/smartlink/admin/inventory', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardId, physicalStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update status');
      }
      setNotification({ type: 'success', text: `Physical status updated to ${physicalStatus}` });
      loadData();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    }
  };

  const handleUpdatePlanTier = async (cardId: string, planTier: string) => {
    try {
      const res = await fetch('/api/smartlink/admin/inventory', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardId, planTier }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update plan tier');
      }
      setNotification({ type: 'success', text: `Plan tier updated to ${planTier}` });
      loadData();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    }
  };

  const handleAssignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningCard || !selectedBusinessId) return;

    setAssigning(true);
    try {
      const res = await fetch('/api/smartlink/admin/assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId: assigningCard.id,
          businessId: selectedBusinessId,
          notes: assignNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Assignment failed');
      }

      setNotification({ type: 'success', text: `Card ${assigningCard.internalCode} assigned successfully!` });
      setAssigningCard(null);
      setAssignNotes('');
      loadData();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    } finally {
      setAssigning(false);
    }
  };

  const handleUnassign = async (cardId: string) => {
    if (!confirm('Are you sure you want to unassign this card from its current business?')) return;
    try {
      const res = await fetch(`/api/smartlink/admin/assign?cardId=${cardId}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to unassign');
      }
      setNotification({ type: 'success', text: 'Card unassigned successfully.' });
      loadData();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading hardware inventory...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Card Inventory</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage physical NTAG213 cards, generate permanent tokens & assign cards to businesses
          </p>
        </div>

        <button
          onClick={() => setIsRegisterOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          Register New Hardware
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

      {/* Inventory Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="font-bold text-base text-white">
            All Hardware Cards ({cards.length})
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950/60 text-xs uppercase text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-semibold">Card Code</th>
                <th className="px-5 py-3 font-semibold">Plan & Edit PIN</th>
                <th className="px-5 py-3 font-semibold">Public Token</th>
                <th className="px-5 py-3 font-semibold">Permanent URLs</th>
                <th className="px-5 py-3 font-semibold">Physical Status</th>
                <th className="px-5 py-3 font-semibold">Assignment</th>
                <th className="px-5 py-3 font-semibold">Assigned Business</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {cards.map((card) => (
                <tr key={card.id} className="hover:bg-slate-850/50 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-white text-sm">
                    {card.internalCode}
                  </td>
                  <td className="px-5 py-4 space-y-1.5">
                    <select
                      value={card.planTier === 'TIER_199' ? 'TIER_299' : (card.planTier || 'TIER_299')}
                      onChange={(e) => handleUpdatePlanTier(card.id, e.target.value)}
                      className="bg-slate-950 border border-amber-500/30 rounded-lg px-2 py-1 text-xs font-bold text-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
                      title="Change Card Plan Tier"
                    >
                      <option value="TIER_299">₹299 Retail</option>
                      <option value="TIER_499">₹499 Pro Multi-Link</option>
                      <option value="TIER_999">₹999 Growth Shield</option>
                    </select>
                    <div className="font-mono text-[11px] text-slate-300 flex items-center gap-1.5">
                      <span className="text-slate-500">PIN:</span>
                      <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-sky-400 font-bold select-all">
                        {card.activationPin || '849201'}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-indigo-300">
                    {card.publicToken}
                  </td>
                  <td className="px-5 py-4 space-y-1 font-mono text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 font-sans">QR</span>
                      <a href={card.qrUrl} target="_blank" className="hover:text-indigo-400 underline truncate max-w-[200px]">
                        {card.qrUrl}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/40 text-[10px] font-sans">NFC</span>
                      <a href={card.nfcUrl} target="_blank" className="hover:text-emerald-400 underline truncate max-w-[200px]">
                        {card.nfcUrl}
                      </a>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={card.physicalStatus}
                      onChange={(e) => handleUpdateStatus(card.id, e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                    >
                      <option value="BLANK">BLANK (Unprogrammed)</option>
                      <option value="PROGRAMMED">PROGRAMMED</option>
                      <option value="VERIFIED">VERIFIED (Tested)</option>
                      <option value="DAMAGED">DAMAGED</option>
                    </select>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        card.assignmentStatus === 'ASSIGNED'
                          ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {card.assignmentStatus}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-200">
                    {card.business ? (
                      <div className="font-semibold">{card.business.name}</div>
                    ) : (
                      <span className="text-slate-500 italic">Retail / Unassigned</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right space-x-1.5">
                    {/* Live Test Activation Link */}
                    <a
                      href={`/smartlink/activate/${card.publicToken}`}
                      target="_blank"
                      className="inline-block px-2.5 py-1 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-[11px] font-semibold transition-colors"
                      title="Open Self-Serve Activation / Edit page"
                    >
                      Activate / Edit ↗
                    </a>

                    {/* QR Download Links */}
                    <a
                      href={`/api/smartlink/cards/${card.id}/qr?format=png&download=true`}
                      className="inline-block px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-medium transition-colors"
                      title="Download PNG QR code"
                    >
                      PNG
                    </a>
                    <a
                      href={`/api/smartlink/cards/${card.id}/qr?format=print`}
                      className="inline-block px-2 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 text-[11px] font-medium transition-colors border border-indigo-500/30"
                      title="Download High-Res 1024px Print Quality QR"
                    >
                      Print
                    </a>

                    {card.assignmentStatus === 'ASSIGNED' ? (
                      <button
                        onClick={() => handleUnassign(card.id)}
                        className="px-2 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[11px] font-medium border border-red-500/20 transition-all cursor-pointer"
                      >
                        Unassign
                      </button>
                    ) : (
                      <button
                        onClick={() => setAssigningCard(card)}
                        className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition-all cursor-pointer"
                      >
                        Assign →
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Register New Card */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2">Register Physical Card / NFC Stand</h3>
            <p className="text-xs text-slate-400 mb-5">
              Enter the unique inventory hardware code stamped or engraved on the card (e.g. TC002). The system will generate a cryptographically secure permanent token.
            </p>

            <form onSubmit={handleRegisterCard} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Internal Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="TC002"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Plan Tier
                </label>
                <select
                  value={newPlanTier}
                  onChange={(e) => setNewPlanTier(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="TIER_299">₹299 - Standalone Retail (Password Activation, Direct Redirect)</option>
                  <option value="TIER_499">₹499 - Pro Multi-Link (Landing Page + Business Dashboard)</option>
                  <option value="TIER_999">₹999 - Growth (Smart Review Filter & Leads)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Edit Password / PIN (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Auto-generate 6-digit PIN if left blank"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  This PIN is printed on physical packaging or stickers for self-serve activation.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Acrylic Stand Batch #2, Black Finish"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsRegisterOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={registering}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {registering ? 'Generating...' : 'Register & Generate Token'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Assign Card to Business */}
      {assigningCard && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-1">
              Assign Card {assigningCard.internalCode}
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Select which registered business receives this card. Card history is preserved across reassignments.
            </p>

            <form onSubmit={handleAssignSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Select Business
                </label>
                <select
                  value={selectedBusinessId}
                  onChange={(e) => setSelectedBusinessId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {businesses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.slug})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Assignment Notes
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dispatched to main dining hall table 4"
                  value={assignNotes}
                  onChange={(e) => setAssignNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setAssigningCard(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={assigning}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {assigning ? 'Assigning...' : 'Confirm Assignment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
