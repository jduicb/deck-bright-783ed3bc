import test from "node:test";
import assert from "node:assert/strict";
import { deriveQuestionInteraction } from "../src/lib/flashcards/practiceMode.ts";

test("deriveQuestionInteraction extracts lettered multiple-choice options", () => {
  const interaction = deriveQuestionInteraction({
    front: "Which protocol is connectionless?\nA. TCP\nB. UDP\nC. HTTP",
    back: "UDP",
  });

  assert.equal(interaction.kind, "mcq");
  assert.deepEqual(
    interaction.kind === "mcq" ? interaction.options.map((option) => option.text) : [],
    ["TCP", "UDP", "HTTP"],
  );
  assert.deepEqual(
    interaction.kind === "mcq" ? interaction.options.map((option) => option.correct) : [],
    [false, true, false],
  );
});

test("deriveQuestionInteraction extracts numbered multiple-choice options", () => {
  const interaction = deriveQuestionInteraction({
    front: "Choose the switching technique:\n1) Circuit switching\n2) Packet switching",
    back: "Packet switching",
  });

  assert.equal(interaction.kind, "mcq");
  assert.deepEqual(
    interaction.kind === "mcq" ? interaction.options.map((option) => option.text) : [],
    ["Circuit switching", "Packet switching"],
  );
});

test("deriveQuestionInteraction falls back to typed mode without explicit options", () => {
  const interaction = deriveQuestionInteraction({
    front: "What does DNS do?",
    back: "It maps names to IP addresses.",
  });

  assert.deepEqual(interaction, { kind: "typed" });
});

test("deriveQuestionInteraction falls back to typed mode when no option matches the answer", () => {
  const interaction = deriveQuestionInteraction({
    front: "Choose one:\nA. TCP\nB. UDP\nC. HTTP",
    back: "IP",
  });

  assert.deepEqual(interaction, { kind: "typed" });
});
