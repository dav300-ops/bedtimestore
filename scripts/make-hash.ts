import { hashPassword } from '../server/utils/password'; // adjust path

const pw = process.argv[2];
if (!pw) {
  console.error('Usage: npx tsx scripts/make-hash.ts \'YourPassword\'');
  process.exit(1);
}
console.log(hashPassword(pw));