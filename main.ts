// Fastest Bulk IBAN Checksum Validator in Node — make.fun entry.
//
// Reads the single /input/<id>.in file and writes one answer line per input
// line to /output/<id>.out: "<CC> VALID" / "<CC> INVALID" (or "XX INVALID"
// when the first two non-space characters are not both ASCII letters).
//
// One byte pass over the whole input, no regex, no BigInt, no per-line
// string work. For each line the mod-97 check is split in two: the head
// (first 4 characters) and the tail (the rest) are reduced separately, and
// the rearranged number's remainder is (tail * 10^len(headDigits) + head)
// mod 97, with 10^k mod 97 precomputed. A non-ASCII byte (>= 0x80) can
// never be an ASCII letter or digit, so it fails the pattern (or the
// leading-letter test) exactly as the brief's one-character rule requires;
// byte counting for length is safe because any line holding such a byte is
// invalid either way.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const names = readdirSync(inDir);
let inName = '';
for (const n of names) if (n.endsWith('.in')) { inName = n; break; }
if (!inName) inName = names[0];
const outName = inName.endsWith('.in') ? inName.slice(0, -3) + '.out' : inName + '.out';

const buf = readFileSync(inDir + '/' + inName);

// 10^k mod 97 for k = 0..8 (the head is 4 chars, so at most 8 digits).
const POW10 = [1, 10, 3, 30, 9, 90, 27, 76, 81];

const out = [];
const n = buf.length;
let pos = 0; // stripped characters seen in the current line
let c0 = 0, c1 = 0; // first two stripped chars, upper-cased
let badCC = false; // a leading char is not A-Z
let bad = false; // pattern broken (non-alphanumeric after position 1, letter in check digits)
let rH = 0, kH = 0; // head value and its digit count
let rT = 0; // tail value mod 97

for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 10) {
    if (badCC || pos < 2) {
      out.push('XX INVALID\n');
    } else {
      const ok = !bad && pos >= 15 && pos <= 34 && (rT * POW10[kH] + rH) % 97 === 1;
      out.push(String.fromCharCode(c0, c1) + (ok ? ' VALID\n' : ' INVALID\n'));
    }
    pos = 0; badCC = false; bad = false; rH = 0; kH = 0; rT = 0;
    continue;
  }
  if (b === 32) continue;
  const p = pos++;
  if (p === 0) {
    c0 = b >= 97 && b <= 122 ? b - 32 : b;
    if (c0 < 65 || c0 > 90) badCC = true;
    else { rH = c0 - 55; kH = 2; }
  } else if (p === 1) {
    c1 = b >= 97 && b <= 122 ? b - 32 : b;
    if (c1 < 65 || c1 > 90) badCC = true;
    else { rH = rH * 100 + (c1 - 55); kH = 4; }
  } else if (p === 2 || p === 3) {
    if (b >= 48 && b <= 57) { rH = rH * 10 + (b - 48); kH += 1; }
    else bad = true;
  } else if (b >= 48 && b <= 57) {
    rT = rT * 10 + (b - 48);
    if (rT >= 1e7) rT %= 97;
  } else {
    const u = b >= 97 && b <= 122 ? b - 32 : b;
    if (u >= 65 && u <= 90) {
      rT = rT * 100 + (u - 55);
      if (rT >= 1e7) rT %= 97;
    } else bad = true;
  }
}
if (n > 0 && buf[n - 1] !== 10) {
  // trailing line without a final LF
  if (badCC || pos < 2) {
    out.push('XX INVALID\n');
  } else {
    const ok = !bad && pos >= 15 && pos <= 34 && (rT * POW10[kH] + rH) % 97 === 1;
    out.push(String.fromCharCode(c0, c1) + (ok ? ' VALID\n' : ' INVALID\n'));
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + outName, out.join(''));
