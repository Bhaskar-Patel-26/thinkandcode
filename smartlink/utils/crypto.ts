import crypto from 'node:crypto';

const TOKEN_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz'; // Base58-like (no 0, O, 1, I, l)

/**
 * Generate a cryptographically secure random public token.
 * Length defaults to 12 characters, offering > 70 bits of entropy.
 */
export function generatePublicToken(length = 12): string {
  const bytes = crypto.randomBytes(length);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += TOKEN_ALPHABET[bytes[i] % TOKEN_ALPHABET.length];
  }
  return result;
}

/**
 * Generate a 6-digit numeric activation PIN for retail card packaging (e.g. 849201).
 */
export function generateActivationPin(): string {
  return crypto.randomInt(100000, 999999).toString();
}

/**
 * Hash a password using PBKDF2 with SHA-512 and a random salt.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const iterations = 10000;
  const keyLen = 64;
  const hash = crypto.pbkdf2Sync(password, salt, iterations, keyLen, 'sha512').toString('hex');
  return `${salt}:${iterations}:${hash}`;
}

/**
 * Verify a plain password against the stored salt:iterations:hash.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const [salt, iterationsStr, hash] = storedHash.split(':');
    if (!salt || !iterationsStr || !hash) return false;
    const iterations = parseInt(iterationsStr, 10);
    const keyLen = 64;
    const derived = crypto.pbkdf2Sync(password, salt, iterations, keyLen, 'sha512').toString('hex');
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(derived, 'hex'));
  } catch (err) {
    return false;
  }
}
