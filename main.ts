import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Robot Vacuum Dating Bio — v2 revision: fresher angle.
// The "I suck" joke is the obvious one; this one leans into the vacuum's
// actual life — socks, dust bunnies, getting stuck — with the turn at the end.
const bio =
  "Looking for someone who won't ghost me — I eat socks, chase dust bunnies, and get stuck under the couch. Swipe right, I clean up nice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bio, "utf8");
