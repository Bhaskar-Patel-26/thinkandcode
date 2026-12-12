'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';

export interface UpiPaymentCardProps {
  merchantName: string;
  upiId: string;
  paymentNote?: string;
  defaultAmount?: string;
  backUrl?: string;
  onClose?: () => void;
}

export default function UpiPaymentCard({
  merchantName,
  upiId,
  paymentNote = 'SmartLink Payment',
  defaultAmount = '',
  backUrl,
  onClose,
}: UpiPaymentCardProps) {
  const [amountInput, setAmountInput] = useState(defaultAmount);
  const [showOptions, setShowOptions] = useState(Boolean(defaultAmount));
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copyStatus, setCopyStatus] = useState<string>('');
  const optionsRef = useRef<HTMLDivElement>(null);

  const cleanMerchant = merchantName.trim() || 'Your Business';
  const cleanUpi = upiId.trim();
  const cleanNote = paymentNote.trim() || 'SmartLink Payment';

  const makeUpiUrl = (amtStr: string): string => {
    const params = new URLSearchParams({
      pa: cleanUpi,
      pn: cleanMerchant,
      cu: 'INR',
      tn: cleanNote,
    });
    const parsed = Number(amtStr);
    if (amtStr.trim() !== '' && Number.isFinite(parsed) && parsed > 0) {
      params.set('am', parsed.toFixed(2));
    }
    return `upi://pay?${params.toString()}`;
  };

  const upiUrl = makeUpiUrl(amountInput);

  useEffect(() => {
    if (!showOptions || !cleanUpi) return;

    let cancelled = false;
    QRCode.toDataURL(upiUrl, { width: 200, margin: 1 })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [showOptions, upiUrl, cleanUpi]);

  const handleShowOptions = () => {
    setShowOptions(true);
    setTimeout(() => {
      optionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(cleanUpi);
      setCopyStatus('UPI ID copied.');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = cleanUpi;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopyStatus('UPI ID copied.');
    }

    setTimeout(() => {
      setCopyStatus('');
    }, 3000);
  };

  return (
    <div className="w-full max-w-[440px] mx-auto bg-white text-[#191a22] border border-[#e5e7eb] rounded-[20px] p-6 shadow-[0_12px_32px_rgba(20,25,40,0.08)] relative">
      {/* Top Row: Brand & Optional Close / Back */}
      <div className="flex items-center justify-between">
        <div className="text-[12px] text-[#6b7280] font-bold tracking-[0.08em] uppercase">
          SmartLink Payments
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f3f4f6] hover:bg-[#e5e7eb] text-[#374151] text-xs font-bold flex items-center justify-center cursor-pointer"
            aria-label="Close payment window"
          >
            ✕
          </button>
        ) : backUrl ? (
          <Link
            href={backUrl}
            className="text-xs font-semibold text-[#2563eb] hover:underline"
          >
            ← Back
          </Link>
        ) : null}
      </div>

      <h1 className="mt-2 mb-1 text-[24px] font-bold tracking-tight text-[#191a22]">
        {cleanMerchant}
      </h1>
      <p className="text-[#6b7280] text-[14px] mb-5">
        Choose how you&apos;d like to pay.
      </p>

      {/* Amount Input */}
      <label
        htmlFor="smartlink-upi-amount"
        className="block text-[13px] font-semibold mb-1.5 text-[#191a22]"
      >
        Payment amount (₹)
      </label>
      <input
        id="smartlink-upi-amount"
        type="number"
        inputMode="decimal"
        min="1"
        step="0.01"
        placeholder="Enter amount (optional)"
        value={amountInput}
        onChange={(e) => setAmountInput(e.target.value)}
        className="w-full px-3.5 py-3 border border-[#d1d5db] rounded-[11px] text-[17px] text-[#191a22] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
      />

      <button
        type="button"
        onClick={handleShowOptions}
        className="mt-5 flex items-center justify-center gap-2 w-full rounded-[12px] py-3.5 px-4 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-[15px] cursor-pointer transition-colors"
      >
        Show payment options
      </button>

      {/* Expandable Payment Options */}
      {showOptions && (
        <div
          ref={optionsRef}
          aria-live="polite"
          className="mt-5 pt-5 border-t border-[#e5e7eb]"
        >
          <p className="text-[15px] font-bold mb-3 text-[#191a22]">
            Pay with any supported UPI app
          </p>
          <a
            href={upiUrl}
            className="flex items-center justify-center gap-2 w-full rounded-[12px] py-3.5 px-4 bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#1d4ed8] font-bold text-[15px] no-underline transition-colors"
          >
            Open UPI app ↗
          </a>

          <p className="text-[15px] font-bold mt-5 mb-2.5 text-[#191a22]">
            Or copy the UPI ID
          </p>
          <div className="flex items-center gap-2.5 p-2.5 border border-[#e5e7eb] rounded-[12px]">
            <div className="min-w-0 flex-1 break-all text-[14px] font-semibold text-[#191a22]">
              {cleanUpi}
            </div>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="py-2.5 px-3.5 rounded-[10px] bg-[#f3f4f6] hover:bg-[#e5e7eb] text-[#222] text-[13px] font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              Copy
            </button>
          </div>
          <p className="min-h-[18px] text-[#16834a] text-[12px] font-medium mt-1.5" role="status">
            {copyStatus}
          </p>

          <div className="text-center mt-4 mb-2">
            <p className="text-[15px] font-bold mb-3 text-[#191a22]">
              Or scan this UPI QR code
            </p>
            <div
              className="inline-flex items-center justify-center min-w-[180px] min-h-[180px] p-2.5 border border-[#e5e7eb] rounded-[14px] bg-white"
              aria-label="UPI payment QR code"
            >
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="UPI payment QR code"
                  width={180}
                  height={180}
                  className="max-w-full h-auto"
                />
              ) : (
                <span className="text-xs text-[#6b7280]">Generating QR...</span>
              )}
            </div>
          </div>

          <p className="text-[#6b7280] text-[12px] leading-[1.5] mt-3">
            If the app doesn&apos;t open, use the QR code or copy the UPI ID and pay from your preferred UPI app.
          </p>
        </div>
      )}

      {/* Verification Safety Warning */}
      <div className="bg-[#fff8e7] text-[#78520b] rounded-[10px] p-3 mt-4 text-[12px] leading-[1.5]">
        Before approving payment, check the recipient name and amount inside your UPI app. This page cannot confirm whether a payment was successful.
      </div>
    </div>
  );
}
