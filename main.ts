// Agents vs Humans: One Sentence on Who Ships Better Apps
// Entry for make.fun bounty u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.
// Writes exactly one text (at most 180 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Agents will ship better everyday apps by end of 2027, because they iterate a thousand designs overnight while humans are still in the meeting about the meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
