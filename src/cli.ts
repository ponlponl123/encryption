import { scryptSync } from 'crypto'

export function getKeyFromArgs(): Buffer | null {
  const keyArgIndex = process.argv.findIndex(arg => arg === '-k' || arg === '--key')
  if (keyArgIndex !== -1 && process.argv[keyArgIndex + 1]) {
    const keyString = process.argv[keyArgIndex + 1]

    if (!keyString) return null;

    // If hex string, convert to Buffer
    if (/^[0-9a-fA-F]{64}$/.test(keyString)) {
      return Buffer.from(keyString, 'hex')
    }

    // If base64 string
    if (/^[A-Za-z0-9+/=]{43,44}$/.test(keyString)) {
      return Buffer.from(keyString, 'base64')
    }

    // Fallback: derive key from string using scrypt
    const salt = 'for-more-salty'
    return scryptSync(keyString, salt, 32)
  }

  return null
}