import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { GRAMMAR } from "../src/data/grammar/index.js";

const out = fileURLToPath(new URL("../src/data/grammarIndex.js", import.meta.url));
const rows = GRAMMAR.map((point) => ({ id: point.id, pattern: point.pattern, title: point.title }));
writeFileSync(out, `export const GRAMMAR_INDEX = ${JSON.stringify(rows)};\n`);
console.log(`grammarIndex: ${rows.length} points`);
