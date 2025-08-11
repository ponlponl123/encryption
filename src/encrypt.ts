import { encrypt, generateKey } from './encryption'
import { writeFile, readFile } from 'fs/promises'
import { join } from 'path'
import { getKeyFromArgs } from './cli'

const encryptedPath = join(import.meta.dir, '../encrypted')
const decryptedPath = join(import.meta.dir, '../decrypted')

async function main() {
  // Read original text from file
  const originalText = await readFile(decryptedPath, 'utf8')

  // Generate a key (or replace with your custom one)
  const customKey = getKeyFromArgs()
  const key = customKey || generateKey()

  // Encrypt
  const encrypted = encrypt(originalText, key)
  console.log('Encrypted:', encrypted)

  console.log(`Encrypted with key: ${key.toString('hex')}`)

  // Write decrypted text to file
  await writeFile(encryptedPath, encrypted, 'utf8')
  console.log(`Decrypted content written to: ${encryptedPath}`)
}

main().catch(console.error)
