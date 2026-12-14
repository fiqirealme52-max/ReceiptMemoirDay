// Receipt Autobiography Day
// A tiny invented holiday: the longest receipt you own gets read aloud
// like a memoir, signed, and honored on the fridge door for one night.
// The program writes that one celebration line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Kept as two joined pieces so the name and the ritual stay easy to
// audit against the 140-character gate; no trailing newline is added,
// because the gate counts every character the file holds.
const holidayLine =
  "Receipt Autobiography Day: read your longest receipt aloud like a memoir, " +
  "sign it 'still becoming,' and give it fridge-door honors tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", holidayLine, "utf8");
