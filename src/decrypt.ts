import { decrypt, generateKey } from './encryption'
import { writeFile, readFile } from 'fs/promises'
import { join } from 'path'
import { getKeyFromArgs } from './cli'

const encryptedPath = join(import.meta.dir, '../encrypted')
const decryptedPath = join(import.meta.dir, '../decrypted')

async function main() {
  // Read original text from file
  const originalText = await readFile(encryptedPath, 'utf8')

  // Generate a key (or replace with your custom one)
  const customKey = getKeyFromArgs()
  const key = customKey || generateKey()

  // Decrypt
  const decrypted = decrypt(originalText, key)
  console.log('Decrypted:', decrypted)

  console.log(`Decrypted with key: ${key.toString('hex')}`)

  // Write decrypted text to file
  await writeFile(decryptedPath, decrypted, 'utf8')
  console.log(`Decrypted content written to: ${decryptedPath}`)
}

main().catch(console.error)
