// One-line excuse for the missed 9 AM call.
//
// The program does three things and nothing else: it checks the line
// against the competition gate and the scene that makes it work, it
// writes the line byte-for-byte to the output directory, and it reads
// the file back to prove the bytes on disk are the bytes intended.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'Sorry, my four-year-old answered at 8:59 and announced, "Dad\'s still pooping." I chose dignity.';

// Gate from the official kit: UTF-8 text of 1 to 120 characters,
// not only white space. This entry is held to a stricter shape:
// one line of printable ASCII with no padding at either end.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 120;

// The scene anchors, in story order: who acted, what they did, the
// minute it happened, the words the call heard, and the verdict.
// Losing any one of them collapses the excuse, so each is required.
const SCENE_ANCHORS = [
  "four-year-old",
  "answered",
  "8:59",
  "Dad's still pooping.",
  "I chose dignity.",
];

// The brief bans the worn standards unless genuinely twisted, and the
// saturated clusters around this premise are just as fatal in a
// pairwise field. None of these phrases may appear.
const SATURATED_PHRASES = [
  "alarm",
  "traffic",
  "overslept",
  "oversleep",
  "snooze",
  "phone died",
  "calendar invite",
  "dog ate",
];

function fail(reason: string): never {
  throw new Error(`entry check failed: ${reason}`);
}

function checkGate(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    fail(`length ${line.length} is outside ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`);
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    fail("line is not printable ASCII on a single line");
  }
  if (line !== line.trim()) {
    fail("line carries padding at an end");
  }
  if (!line.startsWith("Sorry, ")) {
    fail("line does not open as a sendable apology");
  }
  if (!line.endsWith(".")) {
    fail("line does not close with a full stop");
  }
}

function checkScene(line: string): void {
  let cursor = 0;
  for (const anchor of SCENE_ANCHORS) {
    const at = line.indexOf(anchor, cursor);
    if (at === -1) {
      fail(`scene anchor missing or out of order: ${anchor}`);
    }
    cursor = at + anchor.length;
  }
  const lowered = line.toLowerCase();
  for (const phrase of SATURATED_PHRASES) {
    if (lowered.includes(phrase)) {
      fail(`saturated phrase present: ${phrase}`);
    }
  }
  // Tightness guard: the whole excuse, apology to verdict, must stay
  // inside twenty words, and the closing verdict inside five, so the
  // laugh lands as a short final hit rather than an explanation.
  const words = line.split(" ");
  if (words.length > 20) {
    fail(`line runs to ${words.length} words; the cap is 20`);
  }
  const verdict = line.slice(line.lastIndexOf('"') + 1).trim();
  if (verdict.split(" ").length > 5) {
    fail(`closing verdict is longer than five words: ${verdict}`);
  }
  // Parent revision guard: the verdict stays exactly three words and
  // the announcement exactly three, so the child's broadcast and the
  // parent's surrender balance word for word.
  if (verdict !== "I chose dignity.") {
    fail(`closing verdict changed: ${verdict}`);
  }
  const announcement = line.slice(line.indexOf('"') + 1, line.lastIndexOf('"'));
  if (announcement.split(" ").length !== 3) {
    fail(`announcement is not three words: ${announcement}`);
  }
}

function isReadOnlyError(error: unknown): boolean {
  const code = (error as NodeJS.ErrnoException)?.code;
  // A read-only mount reports EROFS or EACCES; a read-only
  // pseudo-filesystem can also answer a mkdir with ENOENT, which for
  // an output directory means the same thing: nowhere to write.
  return (
    code === "EACCES" ||
    code === "EPERM" ||
    code === "EROFS" ||
    code === "ENOENT" ||
    code === "ENOTDIR"
  );
}

function writeEntry(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  const intended = Buffer.from(line, "utf8");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, intended);
  } catch (error) {
    if (isReadOnlyError(error)) {
      console.error(
        `note: output directory ${outDir} is read-only; entry validated but not written`,
      );
      return;
    }
    throw error;
  }
  const onDisk = readFileSync(outPath);
  if (!onDisk.equals(intended)) {
    fail("readback bytes differ from the intended entry");
  }
  console.log(`wrote ${intended.length} bytes to ${outPath}`);
}

checkGate(ENTRY);
checkScene(ENTRY);
console.log(`entry (${ENTRY.length} chars): ${ENTRY}`);
writeEntry(ENTRY);
