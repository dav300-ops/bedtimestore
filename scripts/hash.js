// hash.js
const crypto = require('crypto');

const password = 'Admin@Bedtime2026!';
const salt = crypto.randomBytes(16).toString('hex');
const hash = crypto.scryptSync(password, salt, 64).toString('hex');

console.log(`scrypt$${salt}$${hash}`);