'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  useEffect(() => {
    fetch('/api/smartlink/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (!data.success || data.user.role !== 'SUPER_ADMIN') {
          router.push('/smartlink/login');
        } else {
          setUser(data.user);
          setLoading(false);
        }
      })
      .catch(() => {
        router.push('/smartlink/login');
      });
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/smartlink/auth/logout', { method: 'POST' });
    router.push('/smartlink/login');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 text-sm">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span>Verifying Super Admin Authorization...</span>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Overview', href: '/smartlink/admin', icon: '🏠' },
    { label: 'Card & NFC Inventory', href: '/smartlink/admin/inventory', icon: '📦' },
    { label: 'Businesses', href: '/smartlink/admin/businesses', icon: '🏢' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col antialiased">
      {/* =========================================================================
          DESKTOP HEADER (Visible on md and above)
         ========================================================================= */}
      <header className="hidden md:block border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/smartlink/admin" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-600/30 text-sm">
                ⚡
              </div>
              <div>
                <span className="font-bold text-base text-white">SmartLink</span>
                <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase">
                  Super Admin
                </span>
              </div>
            </Link>

            <nav className="flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-slate-800 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-3 text-sm">
            <Link
              href="/smartlink/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 transition-colors"
            >
              <span>🏪</span> Switch to Business View
            </Link>

            <div className="text-right hidden sm:block">
              <div className="text-xs font-medium text-white">{user?.name}</div>
              <div className="text-[10px] text-slate-400">{user?.email}</div>
            </div>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-medium transition-all cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================================
          MOBILE APP HEADER (Visible ONLY on mobile screens < md)
          Matches the reference commerce app UI style
         ========================================================================= */}
      <header className="md:hidden sticky top-0 z-40 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white shadow-lg px-4 py-3">
        <div className="flex items-center">
          {/* Hamburger Menu Trigger */}
          <button
            onClick={() => setIsMobileDrawerOpen(true)}
            className="p-1.5 rounded-lg hover:bg-white/10 active:bg-white/20 transition-colors cursor-pointer"
            aria-label="Open admin navigation menu"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo & Brand Name */}
          <Link href="/smartlink/admin" className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-white drop-shadow-sm leading-tight">
                SmartLink
              </span>
              <span className="text-[9px] font-bold text-amber-200 uppercase tracking-wider leading-none">
                Super Admin
              </span>
            </div>
          </Link>
        </div>
      </header>

      {/* =========================================================================
          MOBILE SLIDE-OVER DRAWER MENU
         ========================================================================= */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Content */}
          <div className="relative w-4/5 max-w-xs bg-slate-900 border-r border-slate-800 p-6 flex flex-col justify-between z-10 shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center font-bold text-white shadow-md">
                    ⚡
                  </div>
                  <div>
                    <div className="font-bold text-white text-base">SmartLink</div>
                    <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                      Super Admin
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  ✕
                </button>
              </div>

              {/* Navigation list */}
              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileDrawerOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="text-base">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                <Link
                  href="/smartlink/dashboard"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 mt-4"
                >
                  <span className="text-base">🏪</span>
                  <span>Switch to Business View</span>
                </Link>
              </nav>
            </div>

            {/* User footer */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div>
                <div className="text-xs font-bold text-white">{user?.name}</div>
                <div className="text-[11px] text-slate-400">{user?.email}</div>
                <div className="text-[10px] text-amber-400 font-semibold mt-0.5">Role: SUPER_ADMIN</div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-semibold transition-all cursor-pointer text-center"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MAIN CONTENT AREA
         ========================================================================= */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 md:py-8 pb-24 md:pb-8">
        {children}
      </main>

      {/* =========================================================================
          MOBILE FIXED BOTTOM NAVIGATION BAR (Visible ONLY on mobile screens < md)
          Matches the reference image:
          [ Overview ] [ Inventory ] [ Businesses ] [ Client View ]
         ========================================================================= */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/90 py-1.5 px-3 flex justify-around items-center shadow-2xl">
        <Link
          href="/smartlink/admin"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname === '/smartlink/admin'
              ? 'text-amber-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname === '/smartlink/admin' && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px]">Overview</span>
        </Link>

        <Link
          href="/smartlink/admin/inventory"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname.startsWith('/smartlink/admin/inventory')
              ? 'text-amber-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname.startsWith('/smartlink/admin/inventory') && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span className="text-[10px]">Inventory</span>
        </Link>

        <Link
          href="/smartlink/admin/businesses"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname.startsWith('/smartlink/admin/businesses')
              ? 'text-amber-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname.startsWith('/smartlink/admin/businesses') && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span className="text-[10px]">Businesses</span>
        </Link>

        <Link
          href="/smartlink/dashboard"
          className="flex flex-col items-center py-1 px-3 relative transition-all text-slate-400 hover:text-slate-200"
        >
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span className="text-[10px]">Client View</span>
        </Link>
      </nav>
    </div>
  );
}
