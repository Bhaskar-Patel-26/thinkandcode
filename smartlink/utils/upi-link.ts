export interface UpiLinkParams {
  upiId: string;
  merchantName?: string;
  paymentNote?: string;
}

/**
 * Builds an internal SmartLink UPI payment path from a merchant's UPI details.
 */
export function buildSmartLinkUpiUrl(params: UpiLinkParams): string {
  const search = new URLSearchParams();
  search.set('upi', params.upiId.trim());
  if (params.merchantName?.trim()) {
    search.set('name', params.merchantName.trim());
  }
  if (params.paymentNote?.trim()) {
    search.set('note', params.paymentNote.trim());
  }
  return `/smartlink/pay?${search.toString()}`;
}

/**
 * Extracts UPI details if a destination URL points to the SmartLink UPI payment page.
 */
export function parseSmartLinkUpiUrl(url?: string | null): UpiLinkParams | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed.startsWith('/smartlink/pay') && !trimmed.includes('/smartlink/pay?')) {
    return null;
  }

  const queryStart = trimmed.indexOf('?');
  if (queryStart === -1) return { upiId: '' };

  const search = new URLSearchParams(trimmed.slice(queryStart + 1));
  return {
    upiId: search.get('upi') || '',
    merchantName: search.get('name') || '',
    paymentNote: search.get('note') || '',
  };
}
