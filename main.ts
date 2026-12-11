// Entry for the make.fun bounty "It Works on My Machine: One Line Excuse".
//
// The excuse is a constant; the program's only responsibility is to put
// it, unchanged, into entry.txt in the output directory (MAKEFUN_OUTPUT_DIR,
// or /output when that is unset). Standard library only, no state, so
// every run produces exactly the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "It works on my machine - and my machine has seen things. Yours is simply too innocent to run this code.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  // Exactly one trailing newline: a well-mannered text file, nothing more.
  writeFileSync(join(dir, "entry.txt"), EXCUSE + "\n", "utf8");
}

main();
