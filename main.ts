// Doomsday prediction entry for make.fun competition
// u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// Writes one 149-character line to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "On April 1, 2029, the world ends because my 12-year-old Tamagotchi finally dies for real, and it drags the rest of us down with it out of pure spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
