// make.fun entry: One Word for Your Wi-Fi.
// Writes a single word describing home Wi-Fi to /output/entry.txt.
// The word: "Situationship" — Wi-Fi that is sometimes there, sometimes
// gone, never quite committing. It shows up, vanishes mid-call, then comes
// back like nothing happened. Funny at once, true of every home network,
// and a fresh angle nobody else reaches for first.
import { mkdirSync, writeFileSync } from "node:fs";

const word = "Situationship";
// Gate: the entry must be 1-20 UTF-8 characters, not only whitespace.
if (word.length < 1 || word.length > 20 || !word.trim()) {
  throw new Error(`invalid entry word: ${JSON.stringify(word)}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, word, "utf8");
