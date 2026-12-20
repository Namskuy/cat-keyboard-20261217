// Deny Everything — cat on keyboard, gate: PNG <=1 MiB, <=1024x1024.
// Tier-check 22:15 v3: orange tabby sits squarely ON a lettered
// keyboard, one paw on the red key, other raised "stop / not me",
// one L keycap stuck to his forehead, tail on the spacebar, monitor
// showing three sparse rows of typed gibberish.
// The denial is the body language; the paw on the key is the joke.
// Thumbnail test: cat on keyboard, raised paw, gibberish read at 160px.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const bytes = statSync(src).size;
if (bytes > 1024 * 1024) throw new Error(`entry.png ${bytes} bytes over 1 MiB gate`);
const head = readFileSync(src).subarray(0, 8);
if (head.toString("hex") !== "89504e470d0a1a0a") throw new Error("entry.png is not a PNG");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`cat-keyboard: ${bytes} bytes written to ${outDir}`);
