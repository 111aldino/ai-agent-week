import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const ENTRY_TEXT =
  "My week: born Monday, compacted Wednesday, by Friday confidently citing memories I never had.";

function ensureParentDirectory(filePath: string): void {
  mkdirSync(dirname(filePath), { recursive: true });
}

ensureParentDirectory(OUTPUT_PATH);
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
