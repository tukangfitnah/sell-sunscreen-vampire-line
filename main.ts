// SPDX-License-Identifier: MIT
// Verified output: entry.txt is 169 bytes (167 characters, one em-dash) with no trailing newline.
// Output contract: entry.txt holds the line exactly — no trailing newline.
// Sell Sunscreen to a Vampire: one line, at most 199 characters,
// that pitches sunscreen to a vampire. The pitch here reframes the sun
// itself as the vampire's enemy: not garlic, not stakes, not hunters —
// the sun has killed more vampires than every hunter combined, and it
// has never once been charged. One bottle of SPF 100 is the vampire's
// answer to that enemy, the thing that finally lets the vampire meet
// its oldest rival on equal terms.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: it opens with the vampire's real problem — sunlight is
// the one thing that actually kills vampires — and gives it a sharp
// twist, a courtroom joke: the sun is an uncharged killer. The sunscreen
// is named outright as SPF 100, so the product is unmistakable, and the
// close turns the purchase into a showdown the vampire can finally win:
// its oldest enemy meets its match. The joke is about the sun and the
// law, not about coffins, mirrors or garlic, and the vampire gets a real
// reason to want this bottle: it is the only thing that ever stood
// between the vampire and noon.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The sun has killed more vampires than every hunter combined — and it has never once been charged. One bottle of SPF 100, and your oldest enemy finally meets its match.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
