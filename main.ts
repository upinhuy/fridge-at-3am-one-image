// One Image: The Fridge at 3 A.M. — "The Cake's Alibi"
// This program does NOT render anything at runtime.
// The image entry.png was created during the build session and is
// committed alongside this file; this program only copies it to the
// output directory required by the competition harness.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
