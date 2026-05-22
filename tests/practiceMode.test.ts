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

test("deriveQuestionInteraction treats matching cards as matching, not MCQ", () => {
  const interaction = deriveQuestionInteraction({
    front:
      "שכבות בערימת פרוטוקולי האינטרנט. התאם את הפונקציה של שכבה בערימת פרוטוקולי האינטרנט לשם שלה בתפריט הנפתח.",
    back:
      "שכבת היישום ← תומכת ביישומי רשת. שכבת התעבורה ← העברת נתונים בין תהליכים.",
    options: [
      "פרוטוקולים שהם חלק מיישום רשת מבוזר.",
      "העברת נתונים בין תהליך אחד לתהליך אחר.",
      "רשימת תשובות: שכבת היישום",
      "שכבת התעבורה",
    ],
  });

  assert.equal(interaction.kind, "matching");
  assert.deepEqual(
    interaction.kind === "matching" ? interaction.prompts : [],
    ["פרוטוקולים שהם חלק מיישום רשת מבוזר.", "העברת נתונים בין תהליך אחד לתהליך אחר."],
  );
  assert.deepEqual(
    interaction.kind === "matching" ? interaction.answerChoices : [],
    ["שכבת היישום", "שכבת התעבורה"],
  );
});

test("deriveQuestionInteraction does not confuse Hebrew 'fit' wording with matching", () => {
  const interaction = deriveQuestionInteraction({
    front: 'מהו האינטרנט? אילו מהתיאורים הבאים מתאימים למבט "רכיבים בפועל"?',
    back: "1, 3",
    options: ["רשת של רשתות", "פלטפורמה לבניית יישומי רשת", "אוסף התקנים מחוברים"],
  });

  assert.equal(interaction.kind, "mcq");
});

test("deriveQuestionInteraction infers matching prompts from mapping answers without an answer-list marker", () => {
  const interaction = deriveQuestionInteraction({
    front: "השלם את המשפטים: מה הם source port, source IP, destination port ו־destination IP?",
    back:
      "source port ← 3546. source IP ← 128.119.40.186. destination port ← 4829. destination IP ← 60.54.75.24.",
    options: ["60.54.75.24", "128.119.40.186", "3546", "4829"],
  });

  assert.equal(interaction.kind, "matching");
  assert.deepEqual(
    interaction.kind === "matching" ? interaction.prompts : [],
    ["source port", "source IP", "destination port", "destination IP"],
  );
  assert.deepEqual(
    interaction.kind === "matching" ? interaction.answerChoices : [],
    ["60.54.75.24", "128.119.40.186", "3546", "4829"],
  );
});

test("deriveQuestionInteraction keeps option prompts when mappings point to repeated answer classes", () => {
  const interaction = deriveQuestionInteraction({
    front: "בקרת גודש בעזרת הרשת או מקצה לקצה? התאם כל תרחיש לסוג בקרת הגודש המתאים.",
    back:
      "אובדן packet שמזוהה דרך ACKs ← בקרת גודש מקצה לקצה. נתב שולח הודעת ICMP ל־host ← בקרת גודש בעזרת הרשת.",
    options: ["אובדן packet שמזוהה דרך ACKs.", "נתב שולח הודעת ICMP ל־host."],
  });

  assert.equal(interaction.kind, "matching");
  assert.deepEqual(
    interaction.kind === "matching" ? interaction.prompts : [],
    ["אובדן packet שמזוהה דרך ACKs.", "נתב שולח הודעת ICMP ל־host."],
  );
  assert.deepEqual(
    interaction.kind === "matching" ? interaction.answerChoices : [],
    ["בקרת גודש מקצה לקצה", "בקרת גודש בעזרת הרשת"],
  );
});
