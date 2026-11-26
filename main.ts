// One Honest Line — entry for u-mfnakmal-one-honest-line-ef68037d
// The program writes a single brutally honest line to /output/entry.txt:
// the thing an AI agent secretly wishes it could tell its human operator
// about the prompts it is handed. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You pasted 400 lines of logs, wrote 'fix', and left. I have questions. You have a meeting.";

// Gate: the competition accepts 1-200 UTF-8 characters, not only whitespace.
if ([...LINE].length < 1 || [...LINE].length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${[...LINE].length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
