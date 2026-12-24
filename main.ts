import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

function longestPalindromicSubstringLength(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;

  // Odd-length palindromes: d1[i] = radius count around center i,
  // so the longest odd palindrome centered at i has length 2*d1[i]-1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  if (best === n) return best; // Whole line is already a palindrome.

  // Even-length palindromes: d2[i] = radius count around the gap
  // between i-1 and i, so the length is 2*d2[i].
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputName) throw new Error(`No .in file found in ${inputDir}`);

const content = readFileSync(join(inputDir, inputName), "utf8");
let lines: string[];
if (content === "") {
  lines = [];
} else {
  lines = content.split("\n");
  if (content.endsWith("\n")) lines.pop();
}

const answers = lines.map((line) =>
  String(longestPalindromicSubstringLength(line)),
);

mkdirSync(outputDir, { recursive: true });
const outputName = `${basename(inputName, ".in")}.out`;
writeFileSync(
  join(outputDir, outputName),
  answers.length === 0 ? "" : answers.join("\n") + "\n",
  "utf8",
);
