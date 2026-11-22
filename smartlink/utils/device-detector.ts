export interface DeviceInfo {
  deviceCategory: 'Mobile' | 'Tablet' | 'Desktop' | 'Bot';
  browserCategory: string;
  osCategory: string;
}

export function parseUserAgent(ua?: string | null): DeviceInfo {
  if (!ua) {
    return {
      deviceCategory: 'Desktop',
      browserCategory: 'Unknown',
      osCategory: 'Unknown',
    };
  }

  // Device
  let deviceCategory: 'Mobile' | 'Tablet' | 'Desktop' | 'Bot' = 'Desktop';
  if (/ipad|tablet|playbook|silk/i.test(ua)) {
    deviceCategory = 'Tablet';
  } else if (/mobi|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua)) {
    deviceCategory = 'Mobile';
  }

  // OS
  let osCategory = 'Other';
  if (/windows/i.test(ua)) osCategory = 'Windows';
  else if (/macintosh|mac os x/i.test(ua)) osCategory = 'macOS';
  else if (/iphone|ipad|ipod/i.test(ua)) osCategory = 'iOS';
  else if (/android/i.test(ua)) osCategory = 'Android';
  else if (/linux/i.test(ua)) osCategory = 'Linux';

  // Browser
  let browserCategory = 'Other';
  if (/edg/i.test(ua)) browserCategory = 'Edge';
  else if (/chrome|crios/i.test(ua)) browserCategory = 'Chrome';
  else if (/firefox|fxios/i.test(ua)) browserCategory = 'Firefox';
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browserCategory = 'Safari';
  else if (/opera|opr/i.test(ua)) browserCategory = 'Opera';

  return { deviceCategory, browserCategory, osCategory };
}
