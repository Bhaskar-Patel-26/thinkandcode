import QRCode from 'qrcode';

export interface QrOptions {
  width?: number;
  margin?: number;
  color?: {
    dark?: string;
    light?: string;
  };
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
}

const DEFAULT_OPTIONS: QrOptions = {
  width: 400,
  margin: 3, // Quiet zone for reliable scanning
  errorCorrectionLevel: 'M',
  color: {
    dark: '#0f172a', // Deep slate for contrast
    light: '#ffffff',
  },
};

/**
 * Generates an SVG string representation of the QR code.
 */
export async function generateQrSvg(text: string, options: QrOptions = {}): Promise<string> {
  const merged = { ...DEFAULT_OPTIONS, ...options };
  return QRCode.toString(text, {
    type: 'svg',
    width: merged.width,
    margin: merged.margin,
    errorCorrectionLevel: merged.errorCorrectionLevel,
    color: merged.color,
  });
}

/**
 * Generates a PNG Base64 Data URL for the QR code.
 */
export async function generateQrDataUrl(text: string, options: QrOptions = {}): Promise<string> {
  const merged = { ...DEFAULT_OPTIONS, ...options };
  return QRCode.toDataURL(text, {
    width: merged.width,
    margin: merged.margin,
    errorCorrectionLevel: merged.errorCorrectionLevel,
    color: merged.color,
  });
}

/**
 * Generates a high-resolution PNG Buffer for physical printing (default 1024px).
 */
export async function generatePrintableQrBuffer(
  text: string,
  options: QrOptions = {}
): Promise<Buffer> {
  const printOptions: QrOptions = {
    width: 1024,
    margin: 4,
    errorCorrectionLevel: 'H', // High error correction for printed physical media
    color: { dark: '#000000', light: '#ffffff' },
    ...options,
  };

  return QRCode.toBuffer(text, {
    width: printOptions.width,
    margin: printOptions.margin,
    errorCorrectionLevel: printOptions.errorCorrectionLevel,
    color: printOptions.color,
  });
}
