#!/usr/bin/env node

/**
 * Script to generate secure random secrets for Strapi deployment
 * Run with: node generate-secrets.js
 */

const crypto = require('crypto');

function generateSecret() {
  return crypto.randomBytes(32).toString('base64');
}

console.log('\n🔐 Generate Strapi Secrets\n');
console.log('Copy these values to your deployment platform:\n');

console.log('APP_KEYS (run 4 times, join with commas):');
for (let i = 0; i < 4; i++) {
  console.log(`  ${generateSecret()}`);
}

console.log('\nAPI_TOKEN_SALT:');
console.log(`  ${generateSecret()}`);

console.log('\nADMIN_JWT_SECRET:');
console.log(`  ${generateSecret()}`);

console.log('\nTRANSFER_TOKEN_SALT:');
console.log(`  ${generateSecret()}`);

console.log('\nJWT_SECRET:');
console.log(`  ${generateSecret()}`);

console.log('\n✅ Done! Copy these values to your environment variables.\n');
