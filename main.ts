// One Polite Rule for the Office Microwave — make.fun entry,
// written to entry.txt.
//
// Brief: one polite rule for the shared office microwave, in a
// single sentence. The tone stays courteous; the content is
// where the absurdity lives.
//
// Revision: the fish funeral is the joke every entrant reaches
// for first, so this rule goes for the quieter, more specific
// crime — stopping the microwave at 0:01 and walking away,
// leaving the timer blinking for the next person. The rule
// asks, with perfect courtesy, that nobody be forced to defuse
// a colleague's lunch before heating their own soup. Everyone
// who has used a shared microwave has stood in front of that
// blinking 0:01; the bomb squad is the absurd escalation that
// makes the politeness land.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please, if you stop the microwave at 0:01, kindly press " +
  "Cancel, so the next person need not defuse your lunch like " +
  "a bomb squad armed only with a soup container.";

const MAX_CHARS = 200;

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the rule is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.toLowerCase().startsWith("please"),
    why: "a polite rule opens with please",
  },
  {
    ok: (t) => t.toLowerCase().includes("microwave"),
    why: "the rule must name the microwave",
  },
  { ok: (t) => !/[!]/.test(t), why: "no exclamation marks: politeness only" },
  {
    ok: (t) => t.includes("0:01"),
    why: "the crime scene is the blinking 0:01",
  },
  {
    ok: (t) => t.includes("Cancel"),
    why: "the polite remedy is pressing Cancel",
  },
  {
    ok: (t) => t.toLowerCase().includes("bomb squad"),
    why: "the absurd escalation must stay",
  },
  {
    ok: (t) => t.toLowerCase().includes("soup container"),
    why: "the next person is armed only with soup",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`microwave-rule entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`microwave-rule: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
