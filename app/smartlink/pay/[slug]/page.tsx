import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { findPageBySlug } from '../../../../smartlink/repositories/page.repository';
import UpiPaymentCard from '../../components/UpiPaymentCard';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await findPageBySlug(slug);

  if (!page || !page.isPublished) {
    return {
      title: 'UPI Payment Page Not Found | SmartLink',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Pay ${page.title} via UPI | SmartLink`,
    description: `Instant UPI payment page for ${page.title}. Pay via any UPI app or scan the dynamic QR code.`,
    robots: { index: false, follow: false },
  };
}

export default async function BusinessUpiPayPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ amount?: string }>;
}) {
  const { slug } = await params;
  const { amount } = await searchParams;

  const page = await findPageBySlug(slug);
  if (!page || !page.isPublished) {
    notFound();
  }

  const upiModule = page.modules.find((m: any) => {
    const cfg = (m.configJson as Record<string, any>) || {};
    return Boolean(cfg.isUpi && cfg.upiId);
  });

  if (!upiModule) {
    notFound();
  }

  const cfg = (upiModule.configJson as Record<string, any>) || {};
  const merchantName = cfg.merchantName || page.title;
  const upiId = cfg.upiId;
  const paymentNote = cfg.paymentNote || `${page.title} Payment`;

  return (
    <main className="min-h-screen bg-[#f4f5f8] py-8 px-4 flex flex-col items-center justify-center antialiased">
      <UpiPaymentCard
        merchantName={merchantName}
        upiId={upiId}
        paymentNote={paymentNote}
        defaultAmount={amount || ''}
        backUrl={`/smartlink/p/${slug}`}
      />
    </main>
  );
}
