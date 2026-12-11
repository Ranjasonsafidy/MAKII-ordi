// Adds a strict Content-Security-Policy to game/index.html (idempotent) and checks the game talks to nothing else.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'game', 'index.html');
let html = fs.readFileSync(file, 'utf8');
const hosts = [...new Set(html.match(/https:\/\/[a-z0-9.-]+/gi) || [])];
const allowed = hosts.filter((h) => /^https:\/\/[a-z0-9]+\.supabase\.co$/i.test(h));
if (hosts.length !== allowed.length) throw new Error('unexpected external address in the game: ' + hosts.join(', '));
const csp = [
  "default-src 'none'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:", "font-src 'self' data:", "media-src 'self' data: blob:",
  `connect-src ${allowed.join(' ')} data: blob:`, "base-uri 'none'", "form-action 'none'", "object-src 'none'", "frame-src 'none'",
].join('; ');
const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}" />`;
html = html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
html = html.replace(/(<meta charset="utf-8" \/>)/, `$1\n  ${meta}`);
if (!html.includes(meta)) throw new Error('could not insert the CSP');
fs.writeFileSync(file, html);
console.log('CSP set; allowed servers:', allowed.join(', ') || 'none');
