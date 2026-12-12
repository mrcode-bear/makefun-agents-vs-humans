// Agents vs Humans: one sentence on who ships better everyday apps by 2027.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By the end of 2027 AI agents will ship better everyday apps than humans, because they iterate on real usage overnight while humans still argue in meetings.";

function validate(text: string): void {
  if (text.length > 180) throw new Error(`entry too long: ${text.length} > 180`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error("entry must be one sentence");
  if (!text.includes("2027")) throw new Error("entry must mention the end of 2027");
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_DIR = "output";
const FALLBACK_PATH = "output/entry.txt";

validate(ENTRY);
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY);
} catch {
  mkdirSync(FALLBACK_DIR, { recursive: true });
  writeFileSync(FALLBACK_PATH, ENTRY);
}
console.log(ENTRY);
