// Alarm-clock excuse note, confessed by the clock itself.
// Emits exactly one line to the grader's entry file.

import * as fs from "node:fs";
import * as path from "node:path";

const excuse: string =
  "Please excuse him: I rang at 7, he hit snooze six times, and I was so flattered he kept begging for nine more minutes with me that I stopped waking him and started choosing curtains.";

const size = [...excuse].length;
if (size === 0 || size > 200 || excuse.includes("\n")) {
  throw new Error(`bad excuse length: ${size}`);
}

const candidates = [
  "/output/entry.txt",
  path.resolve(process.cwd(), "output", "entry.txt"),
];

let saved = "";
for (const target of candidates) {
  try {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, excuse, { encoding: "utf8" });
    saved = target;
    break;
  } catch {
    // try the next candidate location
  }
}
if (!saved) throw new Error("could not write entry.txt anywhere");

process.stdout.write(`${excuse}\n(${size} characters, saved to ${saved})\n`);
