'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function BusinessDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  useEffect(() => {
    fetch('/api/smartlink/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (!data.success || !data.user) {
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
      <div className="smartlink-dashboard-layout min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 text-sm">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading SmartLink Dashboard...</span>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Overview', href: '/smartlink/dashboard', icon: '🏠' },
    { label: 'Smart Cards', href: '/smartlink/dashboard/cards', icon: '💳' },
    { label: 'Landing Pages', href: '/smartlink/dashboard/pages', icon: '📑' },
    { label: 'Analytics', href: '/smartlink/dashboard/analytics', icon: '📊' },
    { label: 'Settings', href: '/smartlink/dashboard/settings', icon: '⚙️' },
  ];

  return (
    <div className="smartlink-dashboard-layout min-h-screen bg-slate-950 text-white flex flex-col antialiased">
      {/* =========================================================================
          DESKTOP HEADER (Visible on md and above)
         ========================================================================= */}
      <header className="hidden md:block border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/smartlink/dashboard" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center font-bold text-white shadow-md shadow-orange-600/30 text-sm">
                ⚡
              </div>
              <span className="font-bold text-base text-white">SmartLink</span>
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
            {user?.role === 'SUPER_ADMIN' && (
              <Link
                href="/smartlink/admin"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-xs text-amber-400 transition-colors font-medium"
              >
                <span>⚡</span> Super Admin Panel
              </Link>
            )}

            <div className="text-right">
              <div className="text-xs font-medium text-white">{user?.name}</div>
              <div className="text-[10px] text-slate-400">{user?.email}</div>
            </div>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-all cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================================
          MOBILE APP HEADER (Visible ONLY on mobile screens < md)
          Inspired by mobile shopping / commerce apps (LocalGrow style)
         ========================================================================= */}
      <header className="md:hidden sticky top-0 z-40 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white shadow-lg px-4 py-3">
        <div className="flex items-center">
          {/* Hamburger Menu Trigger */}
          <button
            onClick={() => setIsMobileDrawerOpen(true)}
            className="p-1.5 rounded-lg hover:bg-white/10 active:bg-white/20 transition-colors cursor-pointer"
            aria-label="Open navigation menu"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo & Brand Name */}
          <Link href="/smartlink/dashboard" className="flex items-center gap-2">
            <span className="font-extrabold text-lg tracking-tight text-white drop-shadow-sm">
              SmartLink
            </span>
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
                    <div className="text-xs text-orange-400 font-medium truncate max-w-[150px]">
                      {user?.businessName || 'Business Portal'}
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
                          ? 'bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="text-base">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                {user?.role === 'SUPER_ADMIN' && (
                  <Link
                    href="/smartlink/admin"
                    onClick={() => setIsMobileDrawerOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 mt-4"
                  >
                    <span>⚡</span>
                    <span>Super Admin Panel</span>
                  </Link>
                )}
              </nav>
            </div>

            {/* User footer */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div>
                <div className="text-xs font-bold text-white">{user?.name}</div>
                <div className="text-[11px] text-slate-400">{user?.email}</div>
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
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-8 pb-24 md:pb-8">
        {children}
      </main>

      {/* =========================================================================
          MOBILE FIXED BOTTOM NAVIGATION BAR (Visible ONLY on mobile screens < md)
          Matches the exact layout shown in the user screenshot:
          [ Home ] [ Cards ] [ Pages ] [ Analytics ] [ Account ]
         ========================================================================= */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/90 py-1.5 px-3 flex justify-around items-center shadow-2xl">
        <Link
          href="/smartlink/dashboard"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname === '/smartlink/dashboard'
              ? 'text-orange-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname === '/smartlink/dashboard' && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px]">Home</span>
        </Link>

        <Link
          href="/smartlink/dashboard/cards"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname.startsWith('/smartlink/dashboard/cards')
              ? 'text-orange-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname.startsWith('/smartlink/dashboard/cards') && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span className="text-[10px]">Cards</span>
        </Link>

        <Link
          href="/smartlink/dashboard/pages"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname.startsWith('/smartlink/dashboard/pages')
              ? 'text-orange-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname.startsWith('/smartlink/dashboard/pages') && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span className="text-[10px]">Pages</span>
        </Link>

        <Link
          href="/smartlink/dashboard/analytics"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname === '/smartlink/dashboard/analytics'
              ? 'text-orange-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname === '/smartlink/dashboard/analytics' && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px]">Analytics</span>
        </Link>

        <Link
          href="/smartlink/dashboard/settings"
          className={`flex flex-col items-center py-1 px-3 relative transition-all ${
            pathname === '/smartlink/dashboard/settings'
              ? 'text-orange-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {pathname === '/smartlink/dashboard/settings' && (
            <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          )}
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[10px]">Account</span>
        </Link>
      </nav>
    </div>
  );
}
