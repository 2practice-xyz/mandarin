import fs from 'node:fs';
import path from 'node:path';
import amphtmlValidator from 'amphtml-validator';

const publicDir = path.resolve('public');

if (!fs.existsSync(publicDir)) {
  console.error('Khong tim thay thu muc public/. Hay chay "zola build" truoc.');
  process.exit(1);
}

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results.sort();
}

const files = collectHtmlFiles(publicDir);
const validator = await amphtmlValidator.getInstance();

let failCount = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const result = validator.validateString(html);
  const rel = path.relative(process.cwd(), file);
  if (result.status === 'PASS') {
    console.log(`PASS  ${rel}`);
  } else {
    failCount += 1;
    console.error(`FAIL  ${rel}`);
    for (const err of result.errors) {
      const loc = `${rel}:${err.line}:${err.col}`;
      let msg = `  [${err.severity}] ${loc} ${err.message}`;
      if (err.specUrl) msg += ` (${err.specUrl})`;
      console.error(msg);
    }
  }
}

console.log(`\nTong ket: ${files.length - failCount}/${files.length} trang dat chuan 100% Google AMP.`);
if (failCount > 0) {
  process.exit(1);
}
