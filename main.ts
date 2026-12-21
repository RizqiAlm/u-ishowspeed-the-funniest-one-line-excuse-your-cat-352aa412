// The funniest one-line excuse your cat gave for knocking it over.
//
// This cat is not sorry and does not do chaos. This cat runs audits.
// A water glass found outside its approved zone at 3 a.m. is not an
// accident waiting to happen; it is a compliance failure, and
// compliance failures get decommissioned to the floor, effective
// immediately. Appeals are accepted in writing, on paper, so the
// auditor can sit on them. That is the whole appeals process.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHARACTER_LIMIT = 280;

const excuse =
  "At 3 a.m. my audit found your water glass operating outside its " +
  "approved zone (the coaster), so I decommissioned it to the floor, " +
  "effective immediately. You may appeal in writing. I will sit on " +
  "the appeal.";

function auditTheExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the auditor filed a blank report, which never happens");
  }
  if (text.length > CHARACTER_LIMIT) {
    throw new Error(
      `excuse runs ${text.length} characters, past the ${CHARACTER_LIMIT} limit`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("one line only: the report does not wrap onto page two");
  }
  if (text !== text.trim()) {
    throw new Error("no padding; the auditor measures to the character");
  }
}

auditTheExcuse(excuse);

// The gate counts characters in a UTF-8 file. This excuse is plain
// ASCII, so characters and bytes must agree exactly; if they ever
// stop agreeing, something multibyte crept into the report.
if (Buffer.byteLength(excuse, "utf8") !== excuse.length) {
  throw new Error("unexpected non-ASCII finding in the audit");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
