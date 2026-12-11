// Restart Required to Update: The Honest One-Line Popup — entry program.
// Writes the one-line popup to /output/entry.txt for the judge.
// Gate: UTF-8 text of 1 to 199 characters, not only whitespace.
// validate() enforces the gate before anything is written, and the
// read-back check proves the file on disk is exactly the line the
// judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Restart required to install updates. 'Remind me later' means in 10 minutes, mid-screen-share. '5 minutes' means 45, minimum. Your 40 unsaved tabs will be remembered fondly.";

const MAX_CHARS = 199;
const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const count = [...line].length;
  if (count > MAX_CHARS) {
    throw new Error(`entry line is ${count} chars, over the ${MAX_CHARS} limit`);
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
  console.log(`chars: ${[...LINE].length}`);
}

main();
