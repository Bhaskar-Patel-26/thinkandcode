import crypto from 'node:crypto';

const SALT = process.env.ANALYTICS_SALT || 'smartlink_privacy_salt_2026';

/**
 * Creates a one-way privacy hash of the visitor's IP address combined with the current date,
 * allowing same-day unique visitor estimation without storing raw personal IP data.
 */
export function hashIpForPrivacy(ipAddress?: string | null): string {
  if (!ipAddress) return 'anonymous';

  // Format YYYY-MM-DD
  const dateStr = new Date().toISOString().slice(0, 10);
  const data = `${SALT}:${dateStr}:${ipAddress.trim()}`;

  return crypto.createHash('sha256').update(data).digest('hex').slice(0, 24);
}
