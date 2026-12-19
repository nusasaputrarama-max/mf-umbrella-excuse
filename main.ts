// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// Writes exactly one funny line, in the umbrella's own voice, to the
// kit output path (/output/entry.txt, or $ENTRY_OUTPUT when set).
//
// The joke works because the umbrella is not lost, it resigned:
//   1. denial    - "I didn't vanish, I quit"
//   2. grievance - only remembered when it pours, forced open in a
//                  hurricane, then abandoned dripping by the door
//   3. punch     - "buy a raincoat, we're done"

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after a first read: "wrestle me open" and "abandon me" make
// the umbrella sound properly fed up, not just inconvenienced.
const LINE =
  "I didn't vanish, I quit: you only remember me when it's pouring, wrestle me open in a hurricane, then abandon me dripping by the door like a wet sock — buy a raincoat, we're done.";

// The gate accepts 1 to 280 characters; fail loudly rather than submit junk.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1..280`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${out}`);
