// Rapid BTC Call Sprint — one-line Bitcoin call.
// Writes the entry line to /output/entry.txt, deterministically.
//
// Market read (5 Dec 2026, ~08:15 WIB): BTC ~$44.6k after plunging to a
// $41.7k intraday low, down ~13% in a day on quantum-cryptography fears,
// $3.62B of liquidations and record $715M spot-ETF outflows. The call below
// is a single committed sentence: direction, level, timeframe, and signal.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line: one sentence, direction + level + timeframe + read.
const ENTRY_LINE =
  "Bitcoin retests $42,000 within 48 hours: the quantum scare broke realized price near $52,500 and $715M of ETF outflows says dip buyers are spent.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only whitespace, a single committed sentence.
const MIN_LENGTH = 1;
const MAX_LENGTH = 160;

function validateEntry(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY_LINE);

  const outPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(outPath), { recursive: true });
  } catch {
    // Directory may already exist or be read-only; the write below decides.
  }
  try {
    writeFileSync(outPath, ENTRY_LINE, "utf8");
  } catch (error) {
    throw new Error(
      `failed to write ${outPath}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  // Self-check: read the file back and confirm it holds exactly the entry
  // line, so a truncated or re-encoded write can never pass silently.
  // A read that itself fails only warns — the write above already succeeded.
  try {
    const onDisk = readFileSync(outPath, "utf8");
    if (onDisk !== ENTRY_LINE) {
      throw new Error(
        `verification failed: ${outPath} holds ${onDisk.length} characters, expected ${ENTRY_LINE.length}`,
      );
    }
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("verification failed")) {
      throw error;
    }
    console.error(`warning: could not read back ${outPath}: ${error instanceof Error ? error.message : String(error)}`);
  }
  console.log(`wrote ${ENTRY_LINE.length} characters to ${outPath}`);
}

main();
