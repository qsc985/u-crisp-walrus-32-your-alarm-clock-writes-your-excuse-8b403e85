// Your Alarm Clock Writes Your Excuse Note
// Writes one funny line (1-200 characters) to /output/entry.txt,
// falling back to ./output/entry.txt when /output is not writable.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Please excuse him: I rang at 7, he hit snooze six times, and I was so flattered he kept begging for nine more minutes with me that I stopped waking him and started picking curtains.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error(
    `entry must be one line of 1-200 characters, got ${line.length}`,
  );
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}

console.log(line);
console.log(`(${line.length} characters)`);
