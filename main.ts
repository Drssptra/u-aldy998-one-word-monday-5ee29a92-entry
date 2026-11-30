// One Word Monday — my Monday in exactly one word.
//
// The weekend is a pause. Monday is the moment life unpauses —
// the week resumes whether you are ready or not. "unpaused" is
// that feeling in one hit: no alarm, no dread, just the world
// pressing play again.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "unpaused";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
