/**
 * Validates whether an external destination URL is safe to redirect to.
 * Enforces protocol safety and blocks SSRF / loopback destinations.
 */
export function isValidDestinationUrl(inputUrl?: string | null): { valid: boolean; error?: string; normalizedUrl?: string } {
  if (!inputUrl || typeof inputUrl !== 'string') {
    return { valid: false, error: 'Destination URL is required.' };
  }

  const trimmed = inputUrl.trim();

  // Allow safe internal SmartLink UPI payment route
  if (trimmed === '/smartlink/pay' || trimmed.startsWith('/smartlink/pay?')) {
    return { valid: true, normalizedUrl: trimmed };
  }

  // Allow custom protocols: tel:, mailto:, sms:, whatsapp:
  if (
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('sms:') ||
    trimmed.startsWith('whatsapp:')
  ) {
    return { valid: true, normalizedUrl: trimmed };
  }

  // Ensure standard web protocol
  let urlObj: URL;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    urlObj = new URL(withProtocol);
  } catch (err) {
    return { valid: false, error: 'Invalid URL format.' };
  }

  if (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:') {
    return { valid: false, error: 'Only HTTP and HTTPS URLs are allowed.' };
  }

  const hostname = urlObj.hostname.toLowerCase();

  // Block localhost and internal loopback/private hostnames
  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname === '0.0.0.0' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname.startsWith('127.')
  ) {
    return { valid: false, error: 'Cannot redirect to localhost or internal addresses.' };
  }

  // Block Cloud metadata IPs
  if (hostname === '169.254.169.254' || hostname === 'metadata.google.internal') {
    return { valid: false, error: 'Destination address not permitted.' };
  }

  // Block private IPv4 ranges (10.x.x.x, 192.168.x.x, 172.16.x.x - 172.31.x.x)
  const ipMatch = hostname.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipMatch) {
    const octet1 = parseInt(ipMatch[1], 10);
    const octet2 = parseInt(ipMatch[2], 10);

    if (
      octet1 === 10 ||
      (octet1 === 172 && octet2 >= 16 && octet2 <= 31) ||
      (octet1 === 192 && octet2 === 168)
    ) {
      return { valid: false, error: 'Private IP networks are not allowed.' };
    }
  }

  return { valid: true, normalizedUrl: urlObj.toString() };
}
