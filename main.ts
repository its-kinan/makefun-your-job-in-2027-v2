// Your Job in 2027 — entry v2 (resubmission).
// Writes one line, a prediction about what AI does to a radiologist's job
// by 2027, to /output/entry.txt. Deterministic: the line is a constant,
// no network, no clock, no randomness, no paths or timestamps in output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 AI flags every scan before the radiologist sits down \u2014 the radiologist's job is signing the report the AI won't take the blame for.";

// Gate from RULES.txt: /output/entry.txt must be 1-140 UTF-8 characters,
// not only whitespace. Refuse to write anything outside the gate rather
// than emit an invalid entry.
const MAX_CHARS = 140;

function entryText(): string {
  if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
    throw new Error("entry line outside the 1-140 character gate");
  }
  return LINE;
}

function writeEntry(): void {
  const text = entryText();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry();
