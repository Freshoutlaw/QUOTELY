import crypto from 'crypto'

const RESET_TOKEN_TTL_MS = 1000 * 60 * 60
const PASSWORD_KEY_LENGTH = 64

export function normalizeEmail(email = '') {
  return String(email).trim().toLowerCase()
}

export function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email))
}

export function validatePasswordStrength(password = '') {
  if (!password || password.length < 8) {
    return 'Password must be at least 8 characters long.'
  }

  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Password must contain at least one letter and one number.'
  }

  return null
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const derivedKey = crypto.scryptSync(password, salt, PASSWORD_KEY_LENGTH).toString('hex')
  return `${salt}:${derivedKey}`
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false

  const [salt, storedKey] = storedHash.split(':')
  const derivedKey = crypto.scryptSync(password, salt, PASSWORD_KEY_LENGTH)
  const storedBuffer = Buffer.from(storedKey, 'hex')

  if (storedBuffer.length !== derivedKey.length) return false

  return crypto.timingSafeEqual(storedBuffer, derivedKey)
}

export function hashResetToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex')
}

export function createPasswordResetToken() {
  const token = crypto.randomBytes(32).toString('hex')

  return {
    token,
    tokenHash: hashResetToken(token),
    expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
  }
}

export function getTrialEndDate(days = 14) {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000)
}
