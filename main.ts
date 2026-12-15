import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse for running late today, capped at 200
// characters. It has to land on first read with no setup, so the GPS
// metaphor does all the work: the route went through the speaker's
// own past decisions, and the traffic there was terrible.
const LINE =
  "Sorry I'm late — my GPS rerouted me through my own past decisions and traffic was terrible.";

const MAX_CHARS = 200;

function validate(line: string): string {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single line without control characters");
  }
  if (!/^Sorry I'm late/.test(line)) {
    throw new Error("entry must open as an apology for being late");
  }
  return line;
}

const entry = validate(LINE);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
