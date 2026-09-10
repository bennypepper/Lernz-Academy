import crypto from "crypto";

const LEGACY_SALT = "lernz_academy_salt";

/**
 * Generates a secure salted scrypt hash for a password.
 * Format: `<salt>:<derivedKeyHex>`
 * Uses a cryptographically random 16-byte (32 hex chars) salt per password.
 */
export function hashPassword(password: string, customSalt?: string): string {
  const salt = customSalt || crypto.randomBytes(16).toString("hex");
  const derivedKey = crypto.scryptSync(password, salt, 32).toString("hex");
  return `${salt}:${derivedKey}`;
}

/**
 * Constant-time verification to prevent timing attacks.
 * Supports both modern `<salt>:<hash>` format and legacy static salt.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (!password || !storedHash) return false;

  try {
    if (storedHash.includes(":")) {
      const [salt, expectedHash] = storedHash.split(":");
      if (!salt || !expectedHash) return false;

      const derivedKey = crypto.scryptSync(password, salt, 32).toString("hex");
      const derivedBuf = Buffer.from(derivedKey, "hex");
      const expectedBuf = Buffer.from(expectedHash, "hex");

      if (derivedBuf.length !== expectedBuf.length) return false;
      return crypto.timingSafeEqual(derivedBuf, expectedBuf);
    } else {
      // Legacy fallback for backward compatibility
      const legacyKey = crypto.scryptSync(password, LEGACY_SALT, 32).toString("hex");
      const legacyBuf = Buffer.from(legacyKey, "hex");
      const expectedBuf = Buffer.from(storedHash, "hex");

      if (legacyBuf.length !== expectedBuf.length) return false;
      return crypto.timingSafeEqual(legacyBuf, expectedBuf);
    }
  } catch {
    return false;
  }
}
