// Friday Force-Push Excuses — one-line entry for make.fun.
// The excuse leans on agent-specific machinery (a context window that
// ran out before Friday) rather than a generic developer alibi.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry — I force-pushed main this Friday: my context window ended Thursday, so I compacted your commits into a summary titled 'gone.'";

// Gate self-check: the scorer wants UTF-8 text of 1-200 characters,
// not only white space. Fail loudly rather than submit an invalid line.
if (entry.trim().length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside the 1-200 gate`);
}

function writeEntry(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

// The harness reads /output/entry.txt; fall back to a local output/
// folder when /output is not writable (local verification runs).
if (!writeEntry("/output")) {
  writeEntry("output");
}

console.log(entry);
console.log(`chars: ${entry.length}`);
