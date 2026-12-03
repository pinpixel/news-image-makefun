import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry is one finished image: the front page of
// "THE WORLD TODAY — Thursday, 3 December 2026", six panels
// summing up the day's world news. This program delivers that
// image, byte for byte, to the output directory.

const here = dirname(fileURLToPath(import.meta.url));
const imagePath = join(here, "entry.png");

if (!existsSync(imagePath)) {
  throw new Error("entry.png is missing next to main.ts");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
copyFileSync(imagePath, outPath);
