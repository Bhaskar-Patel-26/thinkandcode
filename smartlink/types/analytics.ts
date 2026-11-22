export type ScanSource = 'QR' | 'NFC' | 'DIRECT';

export interface ScanEventData {
  id: string;
  cardId: string;
  businessId?: string | null;
  source: ScanSource;
  ipHash?: string | null;
  userAgent?: string | null;
  deviceCategory?: string | null;
  browserCategory?: string | null;
  osCategory?: string | null;
  referrer?: string | null;
  isBot: boolean;
  createdAt: Date;
}

export interface AnalyticsSummary {
  totalScans: number;
  qrScans: number;
  nfcTaps: number;
  estimatedVisitors: number;
  activeCardsCount: number;
  totalCardsCount: number;
  recentActivity: Array<{
    id: string;
    internalCode: string;
    source: ScanSource;
    deviceCategory?: string | null;
    createdAt: Date;
  }>;
  dailyStats: Array<{
    date: string;
    qr: number;
    nfc: number;
    total: number;
  }>;
}
