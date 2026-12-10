// btc-tomorrow-call — emit the pinned one-line BTC close call.
//
// The call is a fixed, pre-grounded sentence (grounding is documented in
// README.md). Nothing is fetched or computed at runtime: this program emits
// the pinned sentence and guards it, so a typo, a stray digit, or a second
// sentence can never slip into the submitted file.

import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The deliverable: one sentence, 125 chars, pinned price $51,200.
const CALL =
  "Bitcoin closes tomorrow at $51,200 as a soft November CPI print extends the first back-to-back spot ETF inflows in six weeks.";

const PINNED_PRICE = "$51,200";
const MAX_CHARS = 160;

function guardFail(reason: string): never {
  throw new Error(`entry guard failed: ${reason}`);
}

// Every invariant the bounty text must satisfy, checked before any write.
function checkCall(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    guardFail(`length ${text.length} is outside 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    guardFail("text is only whitespace");
  }
  if (text !== text.trim()) {
    guardFail("leading or trailing whitespace");
  }
  if (/  /.test(text)) {
    guardFail("double space inside the call");
  }

  // Single-sentence shape: one trailing full stop, no sentence ends inside.
  const trimmed = text.trim();
  if (!trimmed.endsWith(".")) {
    guardFail("must end with a full stop");
  }
  if (/[.!?]/.test(trimmed.slice(0, -1))) {
    guardFail("contains more than one sentence");
  }

  // Exactly one price figure, and it must be the pinned one.
  const prices = text.match(/\$\d[\d,]*/g) ?? [];
  if (prices.length !== 1) {
    guardFail(`expected exactly 1 price figure, found ${prices.length}`);
  }
  if (prices[0] !== PINNED_PRICE) {
    guardFail(`price ${prices[0]} is not the pinned ${PINNED_PRICE}`);
  }

  // No digits anywhere outside that price figure.
  if (/\d/.test(text.replace(PINNED_PRICE, ""))) {
    guardFail("digits found outside the price figure");
  }
}

function main(): void {
  checkCall(CALL);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  // Clear only the file we own; the output directory itself is never removed.
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, CALL, "utf8");

  // Read back and prove the file on disk is exactly the pinned call.
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== CALL) {
    guardFail("read-back does not match the pinned call");
  }
  // Extra verification: the file's byte length must equal the call's,
  // so no trailing newline or encoding surprise can hide in the output.
  if (Buffer.byteLength(roundTrip, "utf8") !== Buffer.byteLength(CALL, "utf8")) {
    guardFail("read-back byte length does not match the pinned call");
  }

  console.log(`wrote ${target} (${CALL.length} chars)`);
}

main();
