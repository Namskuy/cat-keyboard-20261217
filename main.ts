// Deny Everything — cat on keyboard, gate: PNG <=1 MiB, <=1024x1024.
// Twist: caught red-pawed with a keycap stuck to her cheek and gibberish
// glowing on the monitor, she points accusingly at the computer mouse.
// The mouse, sweating, knows exactly how this trial ends. Deny
// everything, blame the only other suspect in the room.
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
