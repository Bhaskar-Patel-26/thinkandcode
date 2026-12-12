'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const MODULE_OPTIONS = [
  { type: 'REVIEW', label: 'Google Review', icon: '⭐' },
  { type: 'WHATSAPP', label: 'WhatsApp', icon: '💬' },
  { type: 'WEBSITE', label: 'Website', icon: '🌐' },
  { type: 'MENU', label: 'Menu Link', icon: '🍽️' },
  { type: 'SOCIAL', label: 'Instagram', icon: '📸' },
  { type: 'MAPS', label: 'Location', icon: '📍' },
  { type: 'BOOKING', label: 'UPI Payment', icon: '💳' },
];

export default function LandingPageBuilderPage() {
  const [pages, setPages] = useState<any[]>([]);
  const [activePage, setActivePage] = useState<any>(null);
  const [planTier, setPlanTier] = useState<string>('TIER_499');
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
    fetch('/api/smartlink/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.user?.planTier) {
          setPlanTier(data.user.planTier);
        }
      })
      .catch(() => {});
  }, []);

  const selectPage = (page: any) => {
    setActivePage(page);
    if (page.business?.planTier) {
      setPlanTier(page.business.planTier);
    }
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

      if (data.page) {
        setActivePage(data.page);
      }

      setNotification({
        type: 'success',
        text:
          data.linkedCardsCount > 0
            ? `Landing page published & activated on ${data.linkedCardsCount} card(s)! QR/NFC scans will now open this page.`
            : 'Landing page published successfully!',
      });
      loadPages();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const addModule = (type: string) => {
    // Prevent duplicate modules - only one button allowed per module type
    if (modules.some((m) => m.type === type)) {
      alert(`The ${type} button has already been added to your landing page. Only one button is allowed per link type.`);
      return;
    }

    let newMod: any = {
      type,
      title: 'New Button',
      subtitle: '',
      order: modules.length,
      isVisible: true,
      configJson: {},
    };

    if (type === 'REVIEW') {
      newMod.title = 'Review Us on Google';
      newMod.subtitle = 'Tap to leave your review on Google';
      newMod.configJson = {
        url: 'https://g.page/r/thinkandcode/review',
        reviewShield: planTier === 'TIER_999',
      };
    } else if (type === 'WHATSAPP') {
      newMod.title = 'Chat & Order on WhatsApp';
      newMod.subtitle = 'Instant response on WhatsApp';
      newMod.configJson = {
        phone: '+917000485141',
        message: 'Hi! I connected via SmartLink.',
      };
    } else if (type === 'WEBSITE') {
      newMod.title = 'Visit Official Website';
      newMod.subtitle = 'Explore our catalog & offerings';
      newMod.configJson = {
        url: 'https://thinkandcode.in',
      };
    } else if (type === 'MENU') {
      newMod.title = 'Digital Menu & Offerings';
      newMod.subtitle = 'Explore our catalog & offerings';
      newMod.configJson = {
        url: 'https://thinkandcode.in/menu',
        menuUrl: 'https://thinkandcode.in/menu',
      };
    } else if (type === 'SOCIAL') {
      newMod.title = 'Follow Us on Instagram';
      newMod.subtitle = 'Latest updates & stories';
      newMod.configJson = {
        instagram: 'https://instagram.com/thinkandcode',
        url: 'https://instagram.com/thinkandcode',
      };
    } else if (type === 'MAPS') {
      newMod.title = 'Find Our Location';
      newMod.subtitle = 'Get directions on Google Maps';
      newMod.configJson = {
        url: '',
        address: 'ThinkAndCode Studio, 123 Innovation Way',
      };
    } else if (type === 'BOOKING') {
      newMod.title = 'Pay via UPI';
      newMod.subtitle = 'Scan QR or pay directly via any UPI app';
      newMod.configJson = {
        isUpi: true,
        upiId: '',
        merchantName: title || '',
        paymentNote: 'SmartLink Payment',
      };
    }

    setModules([...modules, newMod]);
  };

  const addCustomButton = () => {
    const customCount = modules.filter((m) => m.configJson?.isCustom || m.type === 'OFFERS').length;
    setModules([
      ...modules,
      {
        type: 'OFFERS',
        title: `Custom Link ${customCount + 1}`,
        subtitle: '',
        order: modules.length,
        isVisible: true,
        configJson: {
          url: '',
          isCustom: true,
          icon: '🔗',
        },
      },
    ]);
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

  const isGrowthPlan = planTier === 'TIER_999';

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
                    Button Color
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
                  <p className="text-xs text-slate-400">Configure preset buttons or add custom buttons manually with title &amp; URL</p>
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
                          {mod.configJson?.isUpi ? '💳 UPI PAYMENT' : mod.configJson?.isCustom ? '🔗 CUSTOM BUTTON' : mod.type}
                        </span>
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
                          className="text-red-400 hover:text-red-300 text-xs cursor-pointer p-1"
                          title="Remove Button"
                        >
                          ✕
                        </button>
                      </div>
                    </div>

                    {/* Common Button Label and Subtitle Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400 font-semibold uppercase">Button Title *</label>
                        <input
                          type="text"
                          required
                          value={mod.title}
                          onChange={(e) => updateModuleField(index, 'title', e.target.value)}
                          placeholder="e.g. Visit Website"
                          className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 font-semibold uppercase">Subtitle (Optional)</label>
                        <input
                          type="text"
                          value={mod.subtitle || ''}
                          onChange={(e) => updateModuleField(index, 'subtitle', e.target.value)}
                          placeholder="e.g. Tap to connect"
                          className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                        />
                      </div>
                    </div>

                    {/* Module inputs depending on type */}
                    <div className="space-y-2 pt-1 text-xs">
                      {/* 1. REVIEW */}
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

                          {/* Smart Review Shield toggle is strictly shown ONLY on Growth Plan (TIER_999) */}
                          {isGrowthPlan && (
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
                          )}
                        </div>
                      )}

                      {/* 2. WHATSAPP */}
                      {mod.type === 'WHATSAPP' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Phone (with country code)</label>
                            <input
                              type="text"
                              value={mod.configJson?.phone || ''}
                              onChange={(e) => updateModuleConfig(index, 'phone', e.target.value)}
                              placeholder="+919826155650"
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

                      {/* 3. WEBSITE */}
                      {mod.type === 'WEBSITE' && (
                        <div>
                          <label className="text-[10px] text-slate-400 font-semibold uppercase">Official Website URL</label>
                          <input
                            type="text"
                            value={mod.configJson?.url || ''}
                            onChange={(e) => updateModuleConfig(index, 'url', e.target.value)}
                            placeholder="https://yourwebsite.com"
                            className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                          />
                        </div>
                      )}

                      {/* 4. MENU */}
                      {mod.type === 'MENU' && (
                        <div>
                          <label className="text-[10px] text-slate-400 font-semibold uppercase">Digital Menu Link (URL)</label>
                          <input
                            type="text"
                            value={mod.configJson?.url || mod.configJson?.menuUrl || ''}
                            onChange={(e) => {
                              updateModuleConfig(index, 'url', e.target.value);
                              updateModuleConfig(index, 'menuUrl', e.target.value);
                            }}
                            placeholder="https://yourcafe.com/menu"
                            className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono text-xs"
                          />
                        </div>
                      )}

                      {/* 5. INSTAGRAM (SOCIAL) */}
                      {mod.type === 'SOCIAL' && (
                        <div>
                          <label className="text-[10px] text-slate-400 font-semibold uppercase">Instagram Profile URL</label>
                          <input
                            type="text"
                            value={mod.configJson?.instagram || mod.configJson?.url || ''}
                            onChange={(e) => {
                              updateModuleConfig(index, 'instagram', e.target.value);
                              updateModuleConfig(index, 'url', e.target.value);
                            }}
                            placeholder="https://instagram.com/yourbusiness"
                            className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                          />
                        </div>
                      )}

                      {/* 6. MAPS & LOCATION */}
                      {mod.type === 'MAPS' && (
                        <div className="space-y-2">
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Google Maps Link (URL)</label>
                            <input
                              type="text"
                              value={mod.configJson?.url || ''}
                              onChange={(e) => updateModuleConfig(index, 'url', e.target.value)}
                              placeholder="https://maps.app.goo.gl/..."
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Or Business Physical Address</label>
                            <input
                              type="text"
                              value={mod.configJson?.address || ''}
                              onChange={(e) => updateModuleConfig(index, 'address', e.target.value)}
                              placeholder="e.g. Shop 4, Near City Mall, Indore"
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            />
                          </div>
                        </div>
                      )}

                      {/* 7. UPI PAYMENT */}
                      {mod.configJson?.isUpi && (
                        <div className="space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] text-slate-400 font-semibold uppercase">UPI ID (VPA) *</label>
                              <input
                                type="text"
                                required
                                value={mod.configJson?.upiId || ''}
                                onChange={(e) => updateModuleConfig(index, 'upiId', e.target.value)}
                                placeholder="e.g. 9111312526@jio"
                                className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono text-xs"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-slate-400 font-semibold uppercase">Merchant / Payee Name</label>
                              <input
                                type="text"
                                value={mod.configJson?.merchantName || ''}
                                onChange={(e) => updateModuleConfig(index, 'merchantName', e.target.value)}
                                placeholder={title || 'e.g. Viru Cafe'}
                                className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Payment Note</label>
                            <input
                              type="text"
                              value={mod.configJson?.paymentNote || ''}
                              onChange={(e) => updateModuleConfig(index, 'paymentNote', e.target.value)}
                              placeholder="SmartLink Payment"
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            />
                          </div>
                          {activePage?.slug && (
                            <div className="text-[11px] text-sky-400 pt-0.5 flex items-center justify-between">
                              <span>Direct Payment Page: <code className="font-mono">/smartlink/pay/{activePage.slug}</code></span>
                              <a
                                href={`/smartlink/pay/${activePage.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline font-semibold hover:text-sky-300"
                              >
                                Test Pay Page ↗
                              </a>
                            </div>
                          )}
                        </div>
                      )}

                      {/* 8. CUSTOM BUTTON / OFFERS / BOOKING / CONTACT */}
                      {!mod.configJson?.isUpi && (mod.configJson?.isCustom || ['OFFERS', 'BOOKING', 'CONTACT'].includes(mod.type)) && (
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                          <div className="sm:col-span-3">
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Button URL *</label>
                            <input
                              type="text"
                              required
                              value={mod.configJson?.url || mod.configJson?.link || ''}
                              onChange={(e) => updateModuleConfig(index, 'url', e.target.value)}
                              placeholder="https://example.com"
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold uppercase">Icon</label>
                            <select
                              value={mod.configJson?.icon || '🔗'}
                              onChange={(e) => updateModuleConfig(index, 'icon', e.target.value)}
                              className="w-full mt-0.5 px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                            >
                              <option value="🔗">🔗 Link</option>
                              <option value="🎁">🎁 Offer</option>
                              <option value="📅">📅 Book</option>
                              <option value="📄">📄 Form / PDF</option>
                              <option value="🛒">🛒 Shop</option>
                              <option value="📞">📞 Call</option>
                              <option value="▶️">▶️ Video</option>
                              <option value="✨">✨ Special</option>
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Module Buttons */}
              <div className="pt-2 space-y-3">
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">
                    + Add Interactive Module (One per link)
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {MODULE_OPTIONS.map((opt) => {
                      const isAdded = modules.some((m) => m.type === opt.type);
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          disabled={isAdded}
                          onClick={() => addModule(opt.type)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            isAdded
                              ? 'bg-slate-900/60 text-slate-500 border border-slate-800 cursor-not-allowed opacity-60'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer hover:border-slate-600'
                          }`}
                          title={isAdded ? 'Already added to page' : `Add ${opt.label} button`}
                        >
                          <span>{opt.icon}</span>
                          <span>{opt.label}</span>
                          {isAdded && (
                            <span className="text-[10px] text-emerald-400 font-bold ml-0.5">✓ Added</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Add Manual Custom Button (Unlimited) */}
                <div className="pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={addCustomButton}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600/15 hover:bg-indigo-600/25 border border-dashed border-indigo-500/40 text-indigo-300 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>+</span>
                    <span>Add Custom Button (Title &amp; URL)</span>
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
                {modules.filter((m) => m.isVisible).map((mod, i) => {
                  let btnBg = themeColor;
                  let icon = '✨';

                  if (mod.type === 'REVIEW') {
                    icon = '⭐';
                    btnBg = '#ea580c';
                  } else if (mod.type === 'WHATSAPP') {
                    icon = '💬';
                    btnBg = '#059669';
                  } else if (mod.type === 'SOCIAL') {
                    icon = '📸';
                    btnBg = '#d946ef';
                  } else if (mod.type === 'MENU') {
                    icon = '🍽️';
                    btnBg = '#3b82f6';
                  } else if (mod.type === 'WEBSITE') {
                    icon = '🌐';
                    btnBg = '#0284c7';
                  } else if (mod.type === 'MAPS') {
                    icon = '📍';
                    btnBg = '#0d9488';
                  } else if (mod.configJson?.isUpi) {
                    icon = '💳';
                    btnBg = '#2563eb';
                  } else if (mod.configJson?.isCustom || ['OFFERS', 'BOOKING', 'CONTACT'].includes(mod.type)) {
                    icon = mod.configJson?.icon || '🔗';
                    btnBg = themeColor;
                  }

                  return (
                    <div
                      key={i}
                      className={`py-3 px-4 ${buttonStyle} text-white font-semibold text-xs shadow-lg transition-transform hover:scale-[1.02] cursor-pointer text-center`}
                      style={{ backgroundColor: btnBg }}
                    >
                      <div className="flex items-center justify-center gap-1.5">
                        <span>{icon}</span>
                        <span>{mod.title}</span>
                      </div>
                      {mod.subtitle && (
                        <div className="text-[10px] text-white/80 font-normal mt-0.5">
                          {mod.subtitle}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Watermark */}
              <div className="text-[10px] text-slate-500 pb-2">
                Powered by <Link href="https://thinkandcode.in" target="_blank" rel="noopener noreferrer" className="underline">
                  ThinkAndCode
                </Link> <Link href="https://thinkandcode.in/smartlink" target="_blank" rel="noopener noreferrer" className="underline">
                  SmartLink
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
