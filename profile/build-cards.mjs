// Generates the profile SVGs. Run: node profile/build-cards.mjs
import { writeFileSync } from 'node:fs';

const C = { bg: '#0d0d0f', line: '#26262b', text: '#f2f2f2', muted: '#9a9aa2', accent: '#e8b04b' };
const FONT = "font-family=\"Segoe UI, Helvetica, Arial, sans-serif\"";
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const out = (name, svg) => writeFileSync(new URL(name, import.meta.url), svg.trim() + '\n');

out('header.svg', `
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="170" viewBox="0 0 880 170" ${FONT}>
  <rect width="880" height="170" rx="14" fill="${C.bg}" stroke="${C.line}"/>
  <rect x="32" y="40" width="6" height="90" rx="3" fill="${C.accent}"/>
  <text x="58" y="78" fill="${C.text}" font-size="34" font-weight="700">Felipe Monteiro Caldas</text>
  <text x="58" y="108" fill="${C.muted}" font-size="16">Founder · BLACK DOG — custom websites, web apps and SaaS</text>
  <text x="58" y="132" fill="${C.muted}" font-size="14">React · TypeScript · Supabase · Rust · Tauri  —  Brazil</text>
  <g fill="none" stroke="${C.line}" stroke-width="1.5">
    <path d="M620 120 C 660 80, 700 80, 740 120 S 820 160, 850 110"/>
    <path d="M620 135 C 660 95, 700 95, 740 135 S 820 175, 850 125" stroke="${C.accent}" opacity="0.7"/>
  </g>
</svg>`);

const card = (file, { title, tag, lines, stack, note }) => out(file, `
<svg xmlns="http://www.w3.org/2000/svg" width="430" height="200" viewBox="0 0 430 200" ${FONT}>
  <rect x="0.5" y="0.5" width="429" height="199" rx="12" fill="${C.bg}" stroke="${C.line}"/>
  <text x="24" y="44" fill="${C.text}" font-size="22" font-weight="700">${esc(title)}</text>
  <rect x="${406 - tag.length * 7.2 - 16}" y="26" width="${tag.length * 7.2 + 16}" height="24" rx="12" fill="none" stroke="${C.accent}"/>
  <text x="${406 - 8}" y="43" fill="${C.accent}" font-size="12" text-anchor="end" font-weight="600">${esc(tag)}</text>
  ${lines.map((l, i) => `<text x="24" y="${80 + i * 22}" fill="${C.muted}" font-size="14">${esc(l)}</text>`).join('\n  ')}
  <line x1="24" x2="406" y1="152" y2="152" stroke="${C.line}"/>
  <text x="24" y="178" fill="${C.text}" font-size="13">${esc(stack)}</text>
  <text x="406" y="178" fill="${C.muted}" font-size="12" text-anchor="end">${esc(note)}</text>
</svg>`);

card('card-tidewise.svg', {
  title: 'Tidewise', tag: 'OPEN SOURCE · MIT',
  lines: ['Tide, weather and beach forecasts for Pernambuco.', 'Harmonic tide model fitted by least squares (QR),', 'offline mode, SQLite cache, 43 Rust tests.'],
  stack: 'Rust · Tauri 2 · React · TypeScript', note: 'desktop app',
});
card('card-audiodash.svg', {
  title: 'AudioDash', tag: 'SAAS',
  lines: ['Clinical platform for audiologists:', 'patients, exams, audiograms, schedule', 'and progress tracking.'],
  stack: 'React · TypeScript · Supabase', note: 'private code',
});
card('card-blackdogflow.svg', {
  title: 'BlackDog Flow', tag: 'INTERNAL TOOL',
  lines: ['Agency management: clients, projects,', 'calendar, finances and proposals', 'in one place.'],
  stack: 'React · TypeScript', note: 'private code',
});
card('card-clients.svg', {
  title: 'Client websites', tag: '6+ LIVE',
  lines: ['Industry, architecture, schools and health:', 'multilingual sites, fast and responsive,', 'designed and built end to end.'],
  stack: 'Next.js · React · Tailwind · Vercel', note: 'private code',
});
