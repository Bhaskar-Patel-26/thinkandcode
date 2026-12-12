'use client';

import React, { useState } from 'react';
import UpiPaymentCard from '../../components/UpiPaymentCard';

interface UpiPaymentButtonProps {
  buttonTitle: string;
  buttonSubtitle?: string | null;
  buttonStyle: string;
  merchantName: string;
  upiId: string;
  paymentNote?: string;
}

export default function UpiPaymentButton({
  buttonTitle,
  buttonSubtitle,
  buttonStyle,
  merchantName,
  upiId,
  paymentNote,
}: UpiPaymentButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`w-full p-4 ${buttonStyle} bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer`}
      >
        <div className="font-extrabold text-sm sm:text-base flex items-center justify-center gap-2">
          <span>💳</span>
          <span>{buttonTitle}</span>
        </div>
        {buttonSubtitle && (
          <div className="text-xs text-white/90 mt-1">{buttonSubtitle}</div>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-[440px] my-auto">
            <UpiPaymentCard
              merchantName={merchantName}
              upiId={upiId}
              paymentNote={paymentNote}
              onClose={() => setIsOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
