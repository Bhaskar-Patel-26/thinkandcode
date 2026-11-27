import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SmartLink - Dynamic NFC Cards & QR Review Stands for Businesses | Think And Code',
  description:
    'Power your physical storefront with dynamic NFC Google review cards, smart stands, and all-in-one digital business profiles. Update destinations anytime without reprinting.',
  alternates: {
    canonical: '/smartlink',
  },
  openGraph: {
    title: 'SmartLink - Dynamic NFC Cards & QR Review Stands for Businesses',
    description:
      'Boost Google 5-star reviews, tap-to-review NFC cards, digital menus, and business landing pages with ThinkAndCode SmartLink.',
    url: 'https://thinkandcode.in/smartlink',
    siteName: 'ThinkAndCode SmartLink',
    type: 'website',
    images: [
      {
        url: '/logo_white.png',
        width: 1200,
        height: 630,
        alt: 'ThinkAndCode SmartLink',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SmartLink - Dynamic NFC Cards & QR Stands',
    description: 'Grow your business with dynamic NFC review cards and instant landing pages.',
    images: ['/logo_white.png'],
  },
};

export default function SmartLinkLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <Link href="/smartlink" className="flex items-center gap-2 min-w-0 shrink-0">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                <path d="M13.25 2.75 6.5 13h5l-.75 8.25L17.5 11h-5l.75-8.25Z" fill="currentColor" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-bold text-base sm:text-lg text-white whitespace-nowrap">SmartLink</span>
              <span className="hidden min-[360px]:block text-[10px] sm:text-xs text-indigo-400 font-medium whitespace-nowrap">by ThinkAndCode</span>
            </div>
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <Link
              href="/smartlink/login"
              className="hidden sm:inline-flex px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/smartlink/login"
              className="inline-flex items-center justify-center h-10 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/25 transition-colors whitespace-nowrap"
            >
              <span className="sm:hidden">Dashboard</span>
              <span className="hidden sm:inline">Business Dashboard</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.25),rgba(255,255,255,0))]" />
        
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6">
            Physical NFC Cards & QR Stands That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400">
              Never Expire.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Equip your counter, tables, or business cards with smart NFC and permanent QR codes.
            Change where they lead at any time from your dashboard—without ever re-printing or rewriting a tag.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/smartlink/login"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 transition-all transform hover:-translate-y-0.5 text-base"
            >
              Open Dashboard →
            </Link>
            <Link
              href="/q/rRcy6mpn3zv5"
              target="_blank"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all text-base"
            >
              Test Live TC001 Scan 📱
            </Link>
          </div>

          {/* Feature Badges */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-indigo-400 text-xl mb-1">🔄</div>
              <div className="font-semibold text-white text-sm">100% Reusable</div>
              <div className="text-xs text-slate-400">Never reprint cards or reflash tags.</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-indigo-400 text-xl mb-1">⚡</div>
              <div className="font-semibold text-white text-sm">Instant Redirect</div>
              <div className="text-xs text-slate-400">Mode A Direct or Mode B Landing Page.</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-indigo-400 text-xl mb-1">📊</div>
              <div className="font-semibold text-white text-sm">QR vs NFC Analytics</div>
              <div className="text-xs text-slate-400">Compare tap vs scan conversion.</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-indigo-400 text-xl mb-1">🛡️</div>
              <div className="font-semibold text-white text-sm">Multi-Tenant RBAC</div>
              <div className="text-xs text-slate-400">Strict isolation for businesses & admin.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Demonstration Card */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800/60">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              How ThinkAndCode SmartLink Works
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              A single physical product powers every stage of customer interaction.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold mb-4">
                1
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Permanent Physical Hardware</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Super Admin registers card <code className="text-indigo-300">TC001</code>. The system generates permanent cryptographically secure URLs:
                <br /><code className="text-xs text-slate-500 mt-2 block">/q/[token] (QR code)</code>
                <code className="text-xs text-slate-500 block">/n/[token] (NFC tag)</code>
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center font-bold mb-4">
                2
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Business Configures Destination</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                The business owner logs in and selects Direct Redirect or Branded Mobile Landing Page. Enter Google Review, Instagram, WhatsApp, or an online menu with one click.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold mb-4">
                3
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Real-Time Routing & Analytics</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Customer taps or scans. The system logs the device and traffic source (distinguishing QR scans from NFC taps), then instantly redirects the customer without lag.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-5 text-center text-xs text-slate-500 border-t border-slate-900">
        © {new Date().getFullYear()} ThinkAndCode SmartLink. All rights reserved.
      </footer>
    </div>
  );
}
