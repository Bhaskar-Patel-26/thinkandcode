'use client';

import React, { useState } from 'react';

interface ReviewShieldButtonProps {
  buttonTitle: string;
  buttonSubtitle?: string | null;
  buttonStyle: string;
  themeColor: string;
  googleReviewUrl: string;
  hasReviewShield: boolean;
  businessId: string;
  businessName: string;
  pageId?: string;
}

export default function ReviewShieldButton({
  buttonTitle,
  buttonSubtitle,
  buttonStyle,
  themeColor,
  googleReviewUrl,
  hasReviewShield,
  businessId,
  businessName,
  pageId,
}: ReviewShieldButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  // Negative feedback form states
  const [feedbackText, setFeedbackText] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  // If Review Shield is not enabled, render normal direct link
  if (!hasReviewShield) {
    return (
      <a
        href={googleReviewUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className={`block p-4 ${buttonStyle} text-white shadow-xl transition-all transform hover:-translate-y-0.5 text-center group`}
        style={{ backgroundColor: themeColor }}
      >
        <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
          <span>⭐</span>
          <span>{buttonTitle}</span>
        </div>
        {buttonSubtitle && (
          <div className="text-xs text-white/80 mt-1">{buttonSubtitle}</div>
        )}
      </a>
    );
  }

  const handleSelectRating = (stars: number) => {
    setSelectedRating(stars);
  };

  const handleSendFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    setSubmitting(true);
    setFeedbackError(null);

    try {
      const res = await fetch('/api/smartlink/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessId,
          pageId,
          rating: selectedRating,
          feedback: feedbackText.trim(),
          customerName: customerName.trim() || undefined,
          customerPhone: customerContact.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send feedback');
      }

      setFeedbackSent(true);
    } catch (err: any) {
      setFeedbackError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsOpen(false);
    setSelectedRating(null);
    setHoverRating(null);
    setFeedbackText('');
    setCustomerName('');
    setCustomerContact('');
    setFeedbackSent(false);
    setFeedbackError(null);
  };

  const activeStars = hoverRating || selectedRating || 0;

  const starLabels: Record<number, string> = {
    1: 'Disappointed 😞',
    2: 'Needs Improvement 😐',
    3: 'Average / Okay 🙂',
    4: 'Very Good! 😊',
    5: 'Excellent & Loved It! 🤩',
  };

  return (
    <>
      {/* Review Button with Shield Indicator */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`w-full p-4 ${buttonStyle} text-white shadow-xl transition-all transform hover:-translate-y-0.5 text-center cursor-pointer relative group`}
        style={{ backgroundColor: themeColor }}
      >
        <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
          <span>⭐</span>
          <span>{buttonTitle}</span>
        </div>
        <div className="text-xs text-white/80 mt-1 flex items-center justify-center gap-1.5">
          <span>{buttonSubtitle || 'Tap to rate your experience'}</span>
        </div>
      </button>

      {/* Review Shield Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-[#0d1527] border border-slate-800 rounded-3xl p-6 shadow-2xl relative text-center text-white">
            {/* Close Button */}
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm w-7 h-7 rounded-full bg-slate-800/60 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>

            {/* STEP 1: STAR RATING SELECTION */}
            {selectedRating === null && (
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mx-auto flex items-center justify-center text-2xl shadow">
                  ⭐
                </div>

                <div>
                  <h3 className="font-extrabold text-lg text-white">
                    Rate Your Experience
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    How was your experience at <strong className="text-white">{businessName}</strong>?
                  </p>
                </div>

                {/* 5 Big Interactive Stars */}
                <div className="flex justify-center items-center gap-2 py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      onClick={() => handleSelectRating(star)}
                      className="text-3xl sm:text-4xl transition-transform hover:scale-125 focus:outline-none cursor-pointer p-1"
                    >
                      <span className={star <= activeStars ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-slate-700'}>
                        ★
                      </span>
                    </button>
                  ))}
                </div>

                <div className="h-5 text-xs font-semibold text-amber-300">
                  {activeStars > 0 ? starLabels[activeStars] : 'Tap a star to rate'}
                </div>
              </div>
            )}

            {/* STEP 2A: 4 or 5 STARS -> REDIRECT TO GOOGLE REVIEWS */}
            {selectedRating !== null && selectedRating >= 4 && (
              <div className="space-y-4 py-2">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center text-3xl shadow-lg">
                  🎉
                </div>

                <div>
                  <div className="flex justify-center gap-1 text-amber-400 text-lg mb-1">
                    {'★'.repeat(selectedRating)}
                  </div>
                  <h3 className="font-extrabold text-lg text-white">
                    We're So Glad You Enjoyed It!
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    Positive reviews mean everything to our small business. Would you take 10 seconds to share this on Google?
                  </p>
                </div>

                <a
                  href={googleReviewUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleReset}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-sm shadow-xl shadow-orange-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <span>⭐ Post Review on Google Maps</span>
                  <span>→</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Maybe Later
                </button>
              </div>
            )}

            {/* STEP 2B: 1, 2, or 3 STARS -> PRIVATE FEEDBACK (GOOGLE PROTECTED) */}
            {selectedRating !== null && selectedRating <= 3 && !feedbackSent && (
              <form onSubmit={handleSendFeedback} className="space-y-3.5 text-left py-1">
                <div className="text-center space-y-1">
                  <div className="flex justify-center gap-1 text-amber-400 text-sm mb-1">
                    {'★'.repeat(selectedRating)}{'☆'.repeat(5 - selectedRating)}
                  </div>
                  <h3 className="font-extrabold text-base text-white">
                    We're Sorry We Missed the Mark
                  </h3>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Your feedback goes directly to our management team so we can make things right.
                  </p>
                </div>

                {feedbackError && (
                  <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[11px]">
                    {feedbackError}
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    What could we have done better? *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us what went wrong..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#141e33] border border-slate-700 text-white text-xs placeholder-slate-500 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Optional"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#141e33] border border-slate-700 text-white text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                      Phone / Email
                    </label>
                    <input
                      type="text"
                      placeholder="For owner to reach you"
                      value={customerContact}
                      onChange={(e) => setCustomerContact(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#141e33] border border-slate-700 text-white text-xs outline-none"
                    />
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRating(null)}
                    className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs shadow-lg shadow-amber-600/30 transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {submitting ? 'Sending...' : 'Send Private Feedback →'}
                  </button>
                </div>
              </form>
            )}

            {/* FEEDBACK SUBMITTED CONFIRMATION */}
            {selectedRating !== null && selectedRating <= 3 && feedbackSent && (
              <div className="space-y-4 py-3 text-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center text-3xl shadow-lg">
                  ✅
                </div>

                <div>
                  <h3 className="font-extrabold text-lg text-white">
                    Feedback Received
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    Thank you for letting us know! Your message has been sent directly to the owner. We appreciate the opportunity to make things right.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
