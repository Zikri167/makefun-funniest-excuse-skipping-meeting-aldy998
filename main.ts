// The funniest excuse for skipping a meeting.
// Writes exactly one line to /output/entry.txt (UTF-8, 1-140 chars,
// no trailing newline). Node stdlib only, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I have to skip the meeting \u2014 my fridge started beeping in Morse code and I\u2019m worried it\u2019s trying to quit on my behalf.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} out of range 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Read-back check: what landed on disk must be exactly the line above.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
