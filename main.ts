// Deny Everything — cat on keyboard, gate: PNG <=1 MiB, <=1024x1024.
// Tier-check v2: one focus, close-up. A tuxedo cat sprawls across
// the keyboard with one paw still planted on the big red key and
// the other raised in a toe-beans "not me", three loose keycaps
// stuck to her chest as evidence, monitor squiggle with no letters.
// The denial is the body language; the paw on the key is the joke.
// Thumbnail test: face, raised paw, red key read at 160px.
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
