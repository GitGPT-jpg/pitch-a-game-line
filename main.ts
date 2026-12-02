import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line game pitch: name the game, show its hook, conjure a moment
// of play — the last lighthouse keeper on a tideless sea.
const line =
  "HOLLOW HARVEST: last lighthouse keeper on a tideless sea, burning memories to feed the lamp while the dark learns to knock in your voice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
