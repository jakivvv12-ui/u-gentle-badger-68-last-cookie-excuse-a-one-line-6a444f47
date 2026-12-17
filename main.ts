import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// One-line excuse for eating the last Christmas cookie.
const line = "It was me or Santa for the last Christmas cookie, and I refuse to lose to a man in pajamas.";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
