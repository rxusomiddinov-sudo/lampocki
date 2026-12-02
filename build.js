const fs = require('fs');
const path = require('path');

// Load .env locally if present
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2];
    }
  }
}

const config = {
  SUPABASE_URL: process.env.SUPABASE_URL || '',
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || ''
};

fs.writeFileSync(
  path.join(__dirname, 'admin', 'env.js'),
  `window.ENV = ${JSON.stringify(config, null, 2)};\n`,
  'utf8'
);
console.log('Generated admin/env.js');
