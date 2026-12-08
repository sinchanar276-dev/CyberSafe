import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const failures = [];

function walkFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'data') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Check .gitignore protects sensitive files
const gitignore = fs.existsSync(path.join(ROOT, '.gitignore'))
  ? fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8')
  : '';
for (const pattern of ['.env*', 'data/', '*.db']) {
  if (!gitignore.includes(pattern)) {
    failures.push(`.gitignore missing required exclusion: ${pattern}`);
  }
}

// 2. Ensure no committed .env file exists with real secrets
for (const file of fs.readdirSync(ROOT)) {
  if (file.startsWith('.env') && file !== '.env.example') {
    failures.push(`Unexpected local env file in workspace root: ${file}`);
  }
}

// 3. Scan client and server files for exposed API keys, VITE_ secret leaks, or unsafe DOM sinks
const codeFiles = [
  ...walkFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.js', '.jsx']),
  ...walkFiles(path.join(ROOT, 'server'), ['.ts', '.js']),
  path.join(ROOT, 'server.ts'),
  path.join(ROOT, 'index.html'),
].filter((f) => fs.existsSync(f));

const SECRET_PATTERNS = [
  { name: 'Google API Key literal', rx: /AIza[0-9A-Za-z\-_]{35}/ },
  { name: 'OpenAI/Stripe secret key literal', rx: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: 'GitHub PAT literal', rx: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { name: 'Client-exposed private env prefix', rx: /VITE_(GEMINI|SECRET|ADMIN|DB|PASSWORD|PRIVATE)/ },
];

const UNSAFE_CLIENT_PATTERNS = [
  { name: 'dangerouslySetInnerHTML', rx: /dangerouslySetInnerHTML/ },
  { name: 'innerHTML assignment', rx: /\.innerHTML\s*=/ },
  { name: 'outerHTML assignment', rx: /\.outerHTML\s*=/ },
  { name: 'document.write', rx: /document\.write\s*\(/ },
  { name: 'eval() call', rx: /\beval\s*\(/ },
];

for (const file of codeFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);

  for (const pat of SECRET_PATTERNS) {
    if (pat.rx.test(content)) {
      failures.push(`${rel}: matched ${pat.name}`);
    }
  }

  if (rel.startsWith('src' + path.sep) || rel === 'index.html') {
    for (const pat of UNSAFE_CLIENT_PATTERNS) {
      if (pat.rx.test(content)) {
        failures.push(`${rel}: matched unsafe DOM sink (${pat.name})`);
      }
    }
    if (/process\.env\.(GEMINI_API_KEY|ADMIN_PASSCODE|SESSION_SECRET)/.test(content)) {
      failures.push(`${rel}: references private server env variable in client code`);
    }
  }
}

// 4. Verify SQLite queries in server/db.ts are parameterized (no template interpolation in db.prepare/exec)
const dbFile = path.join(ROOT, 'server', 'db.ts');
if (fs.existsSync(dbFile)) {
  const dbContent = fs.readFileSync(dbFile, 'utf8');
  if (/db\.(prepare|exec)\(\s*`[^`]*\$\{/.test(dbContent)) {
    failures.push('server/db.ts: detected string interpolation inside SQL statement');
  }
}

// 5. Run dependency vulnerability audit matching bun.lock if available
if (fs.existsSync(path.join(ROOT, 'bun.lock'))) {
  try {
    execSync('bun audit', { stdio: 'pipe' });
  } catch (err) {
    const out = err?.stdout?.toString?.() || err?.message || 'bun audit reported advisories';
    failures.push(`Dependency audit failed: ${out.trim()}`);
  }
}

if (failures.length > 0) {
  console.error('Security verification failed:');
  for (const f of failures) {
    console.error(` - ${f}`);
  }
  process.exit(1);
}

console.log(`Security verification passed (${codeFiles.length} files scanned, 0 issues found).`);
