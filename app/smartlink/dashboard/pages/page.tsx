'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function LandingPageBuilderPage() {
  const [pages, setPages] = useState<any[]>([]);
  const [activePage, setActivePage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form states for active page
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
  const [themeColor, setThemeColor] = useState('#4f46e5');
  const [backgroundColor, setBackgroundColor] = useState('#090d16');
  const [buttonStyle, setButtonStyle] = useState('rounded-2xl');
  const [modules, setModules] = useState<any[]>([]);

  const loadPages = () => {
    fetch('/api/smartlink/pages')
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.pages) {
          setPages(data.pages);
          if (data.pages.length > 0 && !activePage) {
            selectPage(data.pages[0]);
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPages();
  }, []);

  const selectPage = (page: any) => {
    setActivePage(page);
    setTitle(page.title || '');
    setSlug(page.slug || '');
    setDescription(page.description || '');
    setProfileImageUrl(page.profileImageUrl || page.logoUrl || null);
    setThemeColor(page.themeColor || '#4f46e5');
    setBackgroundColor(page.backgroundColor || '#090d16');
    setButtonStyle(page.buttonStyle || 'rounded-2xl');
    setModules(page.modules || []);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('Photo must be smaller than 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfileImageUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotification(null);

    try {
      const res = await fetch('/api/smartlink/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: activePage?.id,
          title,
          slug,
          description,
          profileImageUrl,
          logoUrl: profileImageUrl,
          themeColor,
          backgroundColor,
          buttonStyle,
          isPublished: true,
          modules,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save landing page');
      }

      setNotification({ type: 'success', text: 'Landing page published successfully!' });
      loadPages();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const addModule = (type: string) => {
    let newMod: any = {
      type,
      title: 'New Module',
      order: modules.length,
      isVisible: true,
      configJson: {},
    };

    if (type === 'REVIEW') {
      newMod.title = 'Review Us on Google ⭐⭐⭐⭐⭐';
      newMod.subtitle = 'Help our local business grow!';
      newMod.configJson = { url: 'https://g.page/r/thinkandcode/review', reviewShield: true };
    } else if (type === 'WHATSAPP') {
      newMod.title = 'Order via WhatsApp 💬';
      newMod.subtitle = 'Chat directly with our team';
      newMod.configJson = { phone: '+919999999999', message: 'Hi! I scanned your SmartLink.' };
    } else if (type === 'SOCIAL') {
      newMod.title = 'Follow Our Instagram & Socials 📸';
      newMod.configJson = { instagram: 'https://instagram.com/thinkandcode', youtube: 'https://youtube.com/@thinkandcode' };
    } else if (type === 'MENU') {
      newMod.title = 'View Our Digital Menu ☕';
      newMod.subtitle = 'Chef specials and drinks';
      newMod.configJson = {
        items: [
          { name: 'Specialty Latte', price: '$4.50', description: 'Oat milk & vanilla' },
          { name: 'Fresh Croissant', price: '$3.50', description: 'Baked daily' },
        ],
      };
    } else if (type === 'WEBSITE') {
      newMod.title = 'Visit Official Website 🌐';
      newMod.configJson = { url: 'https://thinkandcode.in' };
    } else if (type === 'MAPS') {
      newMod.title = 'Get Directions on Maps 📍';
      newMod.configJson = { address: 'ThinkAndCode Studio, 123 Innovation Way' };
    }

    setModules([...modules, newMod]);
  };

  const removeModule = (index: number) => {
    setModules(modules.filter((_, i) => i !== index));
  };

  const toggleModuleVisibility = (index: number) => {
    const updated = [...modules];
    updated[index].isVisible = !updated[index].isVisible;
    setModules(updated);
  };

  const updateModuleField = (index: number, field: string, val: any) => {
    const updated = [...modules];
    updated[index] = { ...updated[index], [field]: val };
    setModules(updated);
  };

  const updateModuleConfig = (index: number, configKey: string, val: any) => {
    const updated = [...modules];
    updated[index].configJson = { ...updated[index].configJson, [configKey]: val };
    setModules(updated);
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <div>Loading landing page builder...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Mobile Landing Page Builder</h1>
          <p className="text-sm text-slate-400 mt-1">
            Build branded landing pages for customers who scan your SmartLink in Mode B
          </p>
        </div>

        {activePage?.slug && (
          <a
            href={`/smartlink/p/${activePage.slug}`}
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-indigo-400 hover:text-indigo-300 text-xs sm:text-sm font-semibold flex items-center gap-2 self-start sm:self-auto transition-all"
          >
            <span>📱</span> Open Live Visitor Page ↗
          </a>
        )}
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

      {/* Main Builder Grid: Editor (Left 3 cols) and Live Mobile Phone Preview (Right 2 cols) */}
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left Column: Editor Controls (3 Cols) */}
        <div className="lg:col-span-3 space-y-6">
          <form onSubmit={handleSave} className="space-y-6">
            {/* Business Page Branding Card */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
              <h2 className="text-base font-bold text-white">1. Business Profile & Branding</h2>

              {/* Profile Photo / Logo Uploader */}
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                  Business Photo / Logo
                </label>
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="relative">
                    {profileImageUrl ? (
                      <img
                        src={profileImageUrl}
                        alt="Profile preview"
                        className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500 shadow-md"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl text-slate-400">
                        🏢
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-1">
                    <label className="inline-block px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer transition-colors">
                      <span>{profileImageUrl ? 'Change Photo' : 'Upload Logo / Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    {profileImageUrl && (
                      <button
                        type="button"
                        onClick={() => setProfileImageUrl(null)}
                        className="ml-2 text-xs text-red-400 hover:text-red-300 font-medium cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                    <p className="text-[11px] text-slate-500">
                      Supports JPG, PNG or WEBP (Max 2MB). Renders on public visitor page.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Display Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. ThinkAndCode Cafe"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Public URL Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    placeholder="e.g. thinkandcode-cafe"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Tagline / Bio
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Welcome! Scan to review, order coffee, or connect on Instagram."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Color Customization */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Theme Button Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="w-9 h-9 rounded-lg bg-transparent cursor-pointer border border-slate-800"
                    />
                    <input
                      type="text"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="w-28 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Background Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-9 h-9 rounded-lg bg-transparent cursor-pointer border border-slate-800"
                    />
                    <input
                      type="text"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-28 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Modules List Card */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-white">2. Interactive Modules & Buttons</h2>
                  <p className="text-xs text-slate-400">Configure what modules appear on the customer's phone</p>
                </div>
              </div>

              {/* Module cards list */}
              <div className="space-y-4">
                {modules.map((mod, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-bold text-[10px] uppercase">
                          {mod.type}
                        </span>
                        <span className="font-bold text-sm text-white">{mod.title}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => toggleModuleVisibility(index)}
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                            mod.isVisible ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                          }`}
                        >
                          {mod.isVisible ? 'Visible' : 'Hidden'}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeModule(index)}
                          className="text-red-400 hover:text-red-300 text-xs cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>

                    {/* Module inputs depending on type */}
                    <div className="space-y-2 pt-1 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400 font-semibold uppercase">Button Label</label>
                        <input
                          type="text"
                          value={mod.title}
                          onChange={(e) => updateModuleField(index, 'title', e.target.value)}
                          className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                        />
                      </div>

                      {mod.type === 'REVIEW' && (
                        <div className="space-y-2">
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Google Review URL</label>
                            <input
                              type="text"
                              value={mod.configJson?.url || ''}
                              onChange={(e) => updateModuleConfig(index, 'url', e.target.value)}
                              placeholder="https://g.page/r/.../review"
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono text-xs"
                            />
                          </div>

                          <label className="flex items-start gap-2.5 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(mod.configJson?.reviewShield)}
                              onChange={(e) => updateModuleConfig(index, 'reviewShield', e.target.checked)}
                              className="mt-0.5 w-4 h-4 rounded text-orange-600 focus:ring-orange-500 bg-slate-900 border-slate-700"
                            />
                            <div>
                              <div className="text-xs text-amber-300 font-bold flex items-center gap-1.5">
                                <span>🛡️</span>
                                <span>Smart Review Shield Active (Growth Tier)</span>
                              </div>
                              <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                                Only 4–5 star raters go to Google Maps. 1–3 star negative feedback is intercepted privately into your dashboard inbox.
                              </p>
                            </div>
                          </label>
                        </div>
                      )}

                      {mod.type === 'WHATSAPP' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Phone (with country code)</label>
                            <input
                              type="text"
                              value={mod.configJson?.phone || ''}
                              onChange={(e) => updateModuleConfig(index, 'phone', e.target.value)}
                              placeholder="+919999999999"
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Prefilled Message</label>
                            <input
                              type="text"
                              value={mod.configJson?.message || ''}
                              onChange={(e) => updateModuleConfig(index, 'message', e.target.value)}
                              placeholder="Hi! I want to order..."
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            />
                          </div>
                        </div>
                      )}

                      {mod.type === 'SOCIAL' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Instagram URL</label>
                            <input
                              type="text"
                              value={mod.configJson?.instagram || ''}
                              onChange={(e) => updateModuleConfig(index, 'instagram', e.target.value)}
                              placeholder="https://instagram.com/..."
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">YouTube URL</label>
                            <input
                              type="text"
                              value={mod.configJson?.youtube || ''}
                              onChange={(e) => updateModuleConfig(index, 'youtube', e.target.value)}
                              placeholder="https://youtube.com/..."
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            />
                          </div>
                        </div>
                      )}

                      {mod.type === 'WEBSITE' && (
                        <div>
                          <label className="text-[10px] text-slate-400 font-semibold uppercase">Website URL</label>
                          <input
                            type="text"
                            value={mod.configJson?.url || ''}
                            onChange={(e) => updateModuleConfig(index, 'url', e.target.value)}
                            placeholder="https://yourwebsite.com"
                            className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Module Buttons */}
              <div className="pt-2">
                <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">
                  + Add Interactive Module
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => addModule('REVIEW')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    ⭐ Google Review
                  </button>
                  <button
                    type="button"
                    onClick={() => addModule('WHATSAPP')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    💬 WhatsApp Order
                  </button>
                  <button
                    type="button"
                    onClick={() => addModule('MENU')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    ☕ Digital Menu
                  </button>
                  <button
                    type="button"
                    onClick={() => addModule('SOCIAL')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    📸 Social Links
                  </button>
                  <button
                    type="button"
                    onClick={() => addModule('WEBSITE')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    🌐 Website Link
                  </button>
                  <button
                    type="button"
                    onClick={() => addModule('MAPS')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    📍 Maps & Location
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition-all disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'Publishing...' : 'Publish Landing Page →'}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Live Mobile Mockup Preview (2 Cols) */}
        <div className="lg:col-span-2 sticky top-24">
          <div className="text-center mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Visitor Mobile Preview
            </span>
          </div>

          {/* Smartphone Frame */}
          <div
            className="w-[320px] mx-auto rounded-[40px] p-3 shadow-2xl border-4 border-slate-700 relative overflow-hidden"
            style={{ backgroundColor }}
          >
            {/* Notch */}
            <div className="w-24 h-4 bg-slate-800 rounded-b-xl mx-auto mb-4" />

            <div className="p-4 text-center space-y-4 min-h-[480px] flex flex-col justify-between">
              <div>
                {profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Logo preview"
                    className="w-16 h-16 rounded-full mx-auto mb-3 object-cover shadow-xl border-2 border-white/20"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center font-bold text-2xl text-white shadow-xl" style={{ backgroundColor: themeColor }}>
                    ⚡
                  </div>
                )}
                <h3 className="font-extrabold text-lg text-white">{title || 'Your Business Name'}</h3>
                <p className="text-xs text-slate-300 mt-1 max-w-[240px] mx-auto leading-relaxed">
                  {description || 'Scan our card to review, view our digital menu, or chat with us.'}
                </p>
              </div>

              {/* Live Buttons Stack */}
              <div className="space-y-2.5 my-auto">
                {modules.filter((m) => m.isVisible).map((mod, i) => (
                  <div
                    key={i}
                    className={`py-3 px-4 ${buttonStyle} text-white font-semibold text-xs shadow-lg transition-transform hover:scale-[1.02] cursor-pointer text-center`}
                    style={{ backgroundColor: themeColor }}
                  >
                    {mod.title}
                  </div>
                ))}
              </div>

              {/* Bottom Watermark */}
              <div className="text-[10px] text-slate-500 pb-2">
                Powered by ThinkAndCode SmartLink
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
