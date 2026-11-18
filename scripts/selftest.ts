// scripts/selftest.ts
import { hashPassword, verifyPassword } from '../server/utils/password';

const pw = 'TestPass123';
const h = hashPassword(pw);
console.log('length:', h.length); // expect 168
console.log('correct pw:', verifyPassword(pw, h));        // expect true
console.log('wrong pw:  ', verifyPassword('nope', h));    // expect false