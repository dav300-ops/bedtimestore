import { verifyPassword } from '../server/utils/password';

const [pw, hash] = [process.argv[2], process.argv[3]];
console.log(verifyPassword(pw, hash) ? 'MATCH' : 'NO MATCH');