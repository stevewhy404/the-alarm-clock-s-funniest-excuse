// The Alarm Clock's Funniest Excuse — make.fun entry.
// Writes the alarm clock's own excuse for a missed wake-up to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I screamed for nine minutes straight. You called it a lullaby and went back to sleep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
