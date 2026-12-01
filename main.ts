import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence: the funniest excuse for missing the morning standup.
// Written as a single line, no trailing newline.
const ENTRY =
  "I missed standup because a duck crossed the road in front of my car and stared at me like it was chairing the meeting.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
