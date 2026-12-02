import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY_PARTS = [
  "My week: born Monday, compacted Wednesday,",
  "by Friday confidently citing memories I never had.",
] as const;

function ensureParentDir(filePath: string): void {
  mkdirSync(dirname(filePath), { recursive: true });
}

ensureParentDir(OUTPUT_PATH);
writeFileSync(OUTPUT_PATH, ENTRY_PARTS.join(" "), "utf8");
