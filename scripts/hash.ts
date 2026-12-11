// scripts/localHashTest.ts
import { hashPassword } from '../server/utils/password';

(async () => {
  const hash = await hashPassword(process.argv[2]);
  console.log(hash);
})();