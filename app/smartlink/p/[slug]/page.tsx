import React from 'react';
import { notFound } from 'next/navigation';
import { findPageBySlug } from '../../../../smartlink/repositories/page.repository';
import ReviewShieldButton from './ReviewShieldButton';

export const dynamic = 'force-dynamic';

export default async function CustomerLandingPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ src?: string }>;
}) {
  const { slug } = await params;
  const { src } = await searchParams;

  const page = await findPageBySlug(slug);

  if (!page || !page.isPublished) {
    notFound();
  }

  const themeColor = page.themeColor || '#4f46e5';
  const backgroundColor = page.backgroundColor || '#090d16';
  const buttonStyle = page.buttonStyle || 'rounded-2xl';
  const avatarUrl = page.profileImageUrl || page.logoUrl || null;

  return (
    <div
      className="min-h-screen text-white flex flex-col justify-between py-6 sm:py-8 px-4 antialiased selection:bg-indigo-500 selection:text-white overflow-x-hidden"
      style={{ backgroundColor }}
    >
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Business Branding Card */}
        <div className="text-center space-y-3">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={page.title}
              className="w-20 h-20 rounded-full mx-auto object-cover shadow-2xl border-2 border-white/20 transition-transform hover:scale-105"
            />
          ) : (
            <div
              className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center font-bold text-3xl text-white shadow-2xl transition-transform hover:scale-105"
              style={{ backgroundColor: themeColor }}
            >
              ⚡
            </div>
          )}
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">{page.title}</h1>
            {page.description && (
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-sm mx-auto leading-relaxed">
                {page.description}
              </p>
            )}
          </div>

          {src && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-400 font-mono uppercase">
              <span>{src === 'nfc' ? '📶 Tapped via NFC' : '📷 Scanned via QR'}</span>
            </div>
          )}
        </div>

        {/* Modules Stack */}
        <div className="space-y-3.5">
          {page.modules.map((mod: any) => {
            const config = (mod.configJson as Record<string, any>) || {};

            // 1. Google Review Module with Smart Review Shield (4-5★ to Google, 1-3★ to Owner)
            if (mod.type === 'REVIEW') {
              return (
                <ReviewShieldButton
                  key={mod.id}
                  buttonTitle={mod.title}
                  buttonSubtitle={mod.subtitle}
                  buttonStyle={buttonStyle}
                  themeColor={themeColor}
                  googleReviewUrl={config.url || '#'}
                  hasReviewShield={Boolean(config.reviewShield)}
                  businessId={page.business.id}
                  businessName={page.business.name}
                  pageId={page.id}
                />
              );
            }

            // 2. WhatsApp Chat & Ordering
            if (mod.type === 'WHATSAPP') {
              const phoneClean = (config.phone || '').replace(/[^0-9]/g, '');
              const waUrl = `https://wa.me/${phoneClean}?text=${encodeURIComponent(
                config.message || 'Hello! I scanned your SmartLink.'
              )}`;

              return (
                <a
                  key={mod.id}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block p-4 ${buttonStyle} bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl transition-all transform hover:-translate-y-0.5 text-center`}
                >
                  <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
                    <span>💬</span>
                    <span>{mod.title}</span>
                  </div>
                  {mod.subtitle && (
                    <div className="text-xs text-white/80 mt-1">{mod.subtitle}</div>
                  )}
                </a>
              );
            }

            // 3. Digital Menu
            if (mod.type === 'MENU') {
              const items = config.items || [];
              return (
                <div
                  key={mod.id}
                  className={`p-5 ${buttonStyle} bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 text-left`}
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="font-bold text-sm text-white flex items-center gap-2">
                      <span>☕</span>
                      <span>{mod.title}</span>
                    </div>
                    {mod.subtitle && (
                      <span className="text-[11px] text-slate-400">{mod.subtitle}</span>
                    )}
                  </div>

                  <div className="divide-y divide-slate-800/60">
                    {items.map((item: any, i: number) => (
                      <div key={i} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                        <div>
                          <div className="font-semibold text-white">{item.name}</div>
                          {item.description && (
                            <div className="text-slate-400 text-[11px] mt-0.5">{item.description}</div>
                          )}
                        </div>
                        <div className="font-mono font-bold text-indigo-400 text-sm whitespace-nowrap">
                          {item.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            // 4. Social Links Module
            if (mod.type === 'SOCIAL') {
              return (
                <div
                  key={mod.id}
                  className={`p-4 ${buttonStyle} bg-slate-900/90 border border-slate-800 shadow-xl text-center space-y-3`}
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {mod.title}
                  </div>
                  <div className="flex justify-center items-center gap-4 text-xl">
                    {config.instagram && (
                      <a
                        href={config.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-pink-600/20 hover:bg-pink-600/40 border border-pink-500/30 flex items-center justify-center transition-all"
                        title="Instagram"
                      >
                        📸
                      </a>
                    )}
                    {config.youtube && (
                      <a
                        href={config.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-red-600/20 hover:bg-red-600/40 border border-red-500/30 flex items-center justify-center transition-all"
                        title="YouTube"
                      >
                        ▶️
                      </a>
                    )}
                    {config.facebook && (
                      <a
                        href={config.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 flex items-center justify-center transition-all"
                        title="Facebook"
                      >
                        👥
                      </a>
                    )}
                  </div>
                </div>
              );
            }

            // 5. Website Link
            if (mod.type === 'WEBSITE') {
              return (
                <a
                  key={mod.id}
                  href={config.url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block p-4 ${buttonStyle} bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white shadow-xl transition-all transform hover:-translate-y-0.5 text-center`}
                >
                  <div className="font-bold text-sm flex items-center justify-center gap-2">
                    <span>🌐</span>
                    <span>{mod.title}</span>
                  </div>
                </a>
              );
            }

            // 6. Generic/Other Modules (Maps, Contact, Booking, Offers)
            return (
              <a
                key={mod.id}
                href={config.url || config.mapsUrl || config.bookingUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={`block p-4 ${buttonStyle} bg-slate-900 hover:bg-slate-850 border border-slate-800 text-white shadow-xl transition-all transform hover:-translate-y-0.5 text-center`}
              >
                <div className="font-bold text-sm">{mod.title}</div>
                {mod.subtitle && (
                  <div className="text-xs text-slate-400 mt-1">{mod.subtitle}</div>
                )}
              </a>
            );
          })}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="text-center text-xs text-slate-500 pt-8 pb-4">
        Powered by <span className="font-semibold text-slate-400">ThinkAndCode SmartLink</span>
      </div>
    </div>
  );
}
