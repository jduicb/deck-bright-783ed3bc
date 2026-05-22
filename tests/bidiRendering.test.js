import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

function cssRule(css, selector) {
  const match = css.match(new RegExp(`${selector.replace(".", "\\.")}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `${selector} rule should exist`);
  return match[1];
}

test("bidi text utilities isolate mixed Hebrew and English content", () => {
  const css = read("src/styles.css");

  const textRule = cssRule(css, ".bidi-text");
  assert.match(textRule, /unicode-bidi:\s*plaintext;/);
  assert.match(textRule, /text-align:\s*start;/);
  assert.match(textRule, /white-space:\s*pre-wrap;/);

  const controlRule = cssRule(css, ".bidi-control");
  assert.match(controlRule, /unicode-bidi:\s*plaintext;/);
  assert.match(controlRule, /text-align:\s*start;/);
});

test("quiz card content and controls use auto direction with bidi utilities", () => {
  const quiz = read("src/routes/quiz.tsx");

  assert.match(quiz, /import \{ BidiText, bidiDirection \} from "@\/components\/flashcards\/BidiText";/);
  assert.match(quiz, /dir="auto"\s+className=\{`bidi-text \$\{/);
  assert.match(quiz, /className="bidi-control mt-5 min-h-32 resize-none text-base"/);
  assert.match(quiz, /className="bidi-text"/);
  assert.match(quiz, /dir="auto"\s+className=\{`bidi-control flex items-start/);
  assert.match(quiz, /<span dir="auto" className="bidi-control leading-6">/);
  assert.match(quiz, /<BidiText\s+text=\{card\.front\}/);
  assert.match(quiz, /<BidiText\s+text=\{card\.back\}/);
  assert.match(quiz, /<BidiText\s+as="span"\s+text=\{option\.text\}/);
  assert.match(quiz, /dir=\{bidiDirection\(written \|\| card\.front\)\}/);
});

test("results missed-card previews use the shared bidi text utility", () => {
  const results = read("src/routes/results.tsx");

  assert.match(results, /import \{ BidiText \} from "@\/components\/flashcards\/BidiText";/);
  assert.match(results, /<div dir="auto" className="bidi-text font-medium">/);
  assert.match(results, /<div dir="auto" className="bidi-text mt-1 text-sm text-muted-foreground">/);
  assert.match(results, /<BidiText\s+text=\{c\.front\}/);
  assert.match(results, /<BidiText\s+text=\{c\.back\}/);
});

test("BidiText wraps LTR runs in Hebrew text with semantic isolation", () => {
  const bidiText = read("src/components/flashcards/BidiText.tsx");

  assert.match(bidiText, /const HEBREW_RE = \/\[\\u0590-\\u05FF\]\//);
  assert.match(bidiText, /const LTR_RUN_RE =/);
  assert.match(bidiText, /return HEBREW_RE\.test\(text\) \? "rtl" : "auto";/);
  assert.match(bidiText, /<bdi key=\{index\} dir="ltr" className="bidi-ltr">/);
});
