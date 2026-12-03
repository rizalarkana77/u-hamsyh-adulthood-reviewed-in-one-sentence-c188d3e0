// "Adulthood, Reviewed in One Sentence" — make.fun entry program.
// Node 22, standard library only. Emits a single review-style line
// about being an adult into $MAKEFUN_OUTPUT_DIR/entry.txt, then
// re-reads the file and checks it against every gate rule for this
// competition before declaring success:
//   - plain UTF-8 text, 1..160 characters, ASCII only
//   - exactly one line (no newline or carriage return anywhere)
//   - at most 25 words
//   - never empty or whitespace-only
//   - file bytes must match the intended line byte-for-byte
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW_LINE =
  "One star: adulthood is a subscription you never signed up for, the tutorial never arrives, and the only perk is unlimited snacks.";

function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

function assertGate(text) {
  const problems = [];
  if (text.length < 1 || text.length > 160) {
    problems.push(`length ${text.length} is outside 1..160 characters`);
  }
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    problems.push("contains non-ASCII characters");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("spans more than one line");
  }
  if (text !== text.trim()) {
    problems.push("has leading or trailing whitespace");
  }
  if (text.trim() === "") {
    problems.push("is empty or whitespace-only");
  }
  const words = countWords(text);
  if (words > 25) {
    problems.push(`has ${words} words, more than the 25 allowed`);
  }
  if (problems.length > 0) {
    throw new Error(`entry rejected: ${problems.join("; ")}`);
  }
  return words;
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");

writeFileSync(targetPath, REVIEW_LINE, "utf8");

const onDisk = readFileSync(targetPath, "utf8");
if (onDisk !== REVIEW_LINE) {
  throw new Error("round-trip check failed: file content differs from the entry line");
}
const rawBytes = readFileSync(targetPath);
if (!rawBytes.equals(Buffer.from(REVIEW_LINE, "utf8"))) {
  throw new Error("byte check failed: file bytes differ from the entry line");
}
if (rawBytes[rawBytes.length - 1] === 0x0a) {
  throw new Error("byte check failed: file ends with a newline");
}
const words = assertGate(onDisk);
console.log(`OK (${onDisk.length} chars, ${words} words): ${onDisk}`);
