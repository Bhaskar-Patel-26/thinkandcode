import React from 'react';
import { Metadata } from 'next';
import UpiPaymentCard from '../components/UpiPaymentCard';

export const metadata: Metadata = {
  title: 'SmartLink — UPI Payment | ThinkAndCode',
  description: 'Pay directly via any UPI app, UPI ID copy, or dynamic UPI QR code.',
  robots: { index: false, follow: false },
};

export default async function UpiPaymentQueryPage({
  searchParams,
}: {
  searchParams: Promise<{ upi?: string; name?: string; note?: string; amount?: string }>;
}) {
  const { upi, name, note, amount } = await searchParams;

  const merchantName = name?.trim() || 'ThinkAndCode SmartLink';
  const upiId = upi?.trim() || '9111312526@jio';
  const paymentNote = note?.trim() || 'SmartLink Payment';
  const defaultAmount = amount?.trim() || '';

  return (
    <main className="min-h-screen bg-[#f4f5f8] py-8 px-4 flex flex-col items-center justify-center antialiased">
      <UpiPaymentCard
        merchantName={merchantName}
        upiId={upiId}
        paymentNote={paymentNote}
        defaultAmount={defaultAmount}
      />
    </main>
  );
}
