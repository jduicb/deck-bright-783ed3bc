# Chapter 3 Hebrew QA Agent Report

## Scope

- Chapter checked: Chapter 3
- Scope topics: Transport Layer, UDP/TCP, reliable data transfer, pipelining, GBN/SR, TCP RTT/timeout, flow control, connection management, and congestion control.
- Policy: Hebrew-first QA with minimal edits only; no style-only rewrites.

## Sources Used

- Hebrew clean deck as input when present: `public/decks/study_mate_kurose_merged_he_clean.tsv`
- Hebrew source deck: `public/decks/study_mate_kurose_merged_he.tsv`
- English support deck: `public/decks/study_mate_kurose_merged.tsv`
- Official Kurose/Ross Knowledge Checks, especially Chapter 3 Section 3: `https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/problem.php?c=3&s=3`
- Official Kurose/Ross Interactive Exercises index and Chapter 3 interactives: `https://gaia.cs.umass.edu/kurose_ross/interactive/index.php#chapter-3`
- Official Internet checksum interactive: `https://gaia.cs.umass.edu/kurose_ross/interactive/internet_checksum.php`
- Official rdt2.2 interactive: `https://gaia.cs.umass.edu/kurose_ross/interactive/rdt22.php`
- Official rdt3.0 interactive: `https://gaia.cs.umass.edu/kurose_ross/interactive/rdt30.php`
- Local images: `public/img` and `public/decks/images`

## Pre-Edit Inspection

- TSV schema inspected: `CardID`, `Front`, `Back`, `Tags`, `Images`, `Options`, `Source`.
- Image folders inspected: Chapter 3 local interactive images exist under `public/decks/images`; no referenced local Chapter 3 image path was missing.
- Chapter 3 cards identified: 121 cards (`c3s...` knowledge checks and `c3_q...` interactive cards).

## Five-Card Sample Before Editing

- `c3s1_q1`: transport-layer location MCQ; answer/options aligned, no edit.
- `c3s2_q1`: demultiplexing MCQ; answer/options aligned, no edit.
- `c3s4_q1`: matching-style RDT mechanisms card already had clear textual mappings, no edit.
- `c3_q1`: checksum calculation card was missing the binary operands in the Front; fixed.
- `c3_q30`: TCP congestion-window figure exists and supports the fast-recovery answer, no edit.

## Final Summary

- Chapter checked: Chapter 3
- Cards checked: 121
- Unchanged verified: 102
- Fixed answers: 1
- Fixed options: 0
- Fixed open answers: 2
- Fixed images: 0
- Fixed garbage text: 1
- Fixed calculation answers: 1
- Needs human review: 14

## Changed Cards

CardID: c3_q1
Issue: Checksum calculation front omitted the two 16-bit words needed to solve the card.
Changed fields: Front
Old value:

```
Internet checksum. התבונן בשתי המילים הבאות של 16 ביט, המוצגות בבינארי. נזכיר שכדי לחשב Internet checksum של קבוצת מילים בנות 16 ביט, מחשבים את סכום המשלים ל־1 של שתי המילים. כלומר, מחברים את שני המספרים יחד, תוך הקפדה שכל carry אל הביט ה־17 של הסכום הראשוני מתווסף חזרה למקום ה־1 של הסכום שמתקבל; לאחר מכן לוקחים את המשלים ל־1 של התוצאה. חשב את ערך Internet checksum עבור שתי המילים האלה של 16 ביט. שאלה: מהו הסכום של שני מספרי 16 הביט האלה? אל תשים רווחים בתשובה.
```

New value:

```
Internet checksum. התבונן בשתי המילים הבאות של 16 ביט, המוצגות בבינארי. נזכיר שכדי לחשב Internet checksum של קבוצת מילים בנות 16 ביט, מחשבים את סכום המשלים ל־1 של שתי המילים. כלומר, מחברים את שני המספרים יחד, תוך הקפדה שכל carry אל הביט ה־17 של הסכום הראשוני מתווסף חזרה למקום ה־1 של הסכום שמתקבל; לאחר מכן לוקחים את המשלים ל־1 של התוצאה. חשב את ערך Internet checksum עבור שתי המילים האלה של 16 ביט. המילים לחישוב הן: 00110110 00001010 ו־00100100 01101110.

שאלה: מהו הסכום של שני מספרי 16 הביט האלה? אל תשים רווחים בתשובה.
```

Evidence: The official Internet-checksum interactive presents the two binary words before the questions. The existing Back identifies the instance words as 00110110 00001010 and 00100100 01101110; their one's-complement sum is 0101101001111000.
Confidence: High

CardID: c3_q2
Issue: Checksum calculation front depended on Question 1 but did not include the needed sum.
Changed fields: Front
Old value:

```
Internet checksum. התבונן בשתי המילים הבאות של 16 ביט, המוצגות בבינארי. נזכיר שכדי לחשב Internet checksum של קבוצת מילים בנות 16 ביט, מחשבים את סכום המשלים ל־1 של שתי המילים. כלומר, מחברים את שני המספרים יחד, תוך הקפדה שכל carry אל הביט ה־17 של הסכום הראשוני מתווסף חזרה למקום ה־1 של הסכום שמתקבל; לאחר מכן לוקחים את המשלים ל־1 של התוצאה. חשב את ערך Internet checksum עבור שתי המילים האלה של 16 ביט. שאלה: בעזרת הסכום משאלה 1, מהו ה־checksum? אל תשים רווחים בתשובה.
```

New value:

```
Internet checksum. התבונן בשתי המילים הבאות של 16 ביט, המוצגות בבינארי. נזכיר שכדי לחשב Internet checksum של קבוצת מילים בנות 16 ביט, מחשבים את סכום המשלים ל־1 של שתי המילים. כלומר, מחברים את שני המספרים יחד, תוך הקפדה שכל carry אל הביט ה־17 של הסכום הראשוני מתווסף חזרה למקום ה־1 של הסכום שמתקבל; לאחר מכן לוקחים את המשלים ל־1 של התוצאה. חשב את ערך Internet checksum עבור שתי המילים האלה של 16 ביט. הסכום משאלה 1 הוא 0101101001111000.

שאלה: בעזרת הסכום משאלה 1, מהו ה־checksum? אל תשים רווחים בתשובה.
```

Evidence: The official Internet-checksum interactive asks Question 2 using the sum from Question 1. For this deck instance, 00110110 00001010 + 00100100 01101110 = 0101101001111000, whose one's complement is 1010010110000111.
Confidence: High

CardID: c3s3_q4
Issue: Incomplete MCQ answer for UDP checksum coverage.
Changed fields: Back
Old value:

```
1
```

New value:

```
1, 2
```

Evidence: The UDP checksum covers the UDP segment except the checksum field, and in Internet UDP it is also computed with selected IP pseudoheader fields, including sender and receiver IP addresses. The English support deck also marks both corresponding options.
Confidence: High

CardID: c3s3_q7
Issue: Incorrect Internet checksum MCQ answer.
Changed fields: Back
Old value:

```
3
```

New value:

```
2
```

Evidence: Independent calculation: 01000001 11000100 (0x41C4) + 00100000 00101011 (0x202B) = 01100001 11101111 (0x61EF). The one's complement is 10011110 00010000 (0x9E10), which is option 2.
Confidence: High

CardID: c3_q33
Issue: Back contained scraped solution-image text that refers to an image not attached to the card.
Changed fields: Back
Old value:

```
הזמנים שבהם ssthresh משתנה הם: 5,9,27,33. הפתרון המלא מוצג באיור למטה: עבור פרקי זמן שבהם TCP נמצא ב־slow start, הערך המצויר של cwnd מוצג כריבוע ירוק. עבור פרקי זמן שבהם TCP נמצא ב־congestion avoidance, הערך המצויר של cwnd מוצג כריבוע צהוב. עבור פרקי זמן שבהם TCP נמצא ב־fast recovery, הערך המצויר של cwnd מוצג כריבוע כתום. הערכים של ssthresh מוצגים לאחר שינוי כסימן פלוס אדום. Flight של packets שחווה אובדן מסומן מעליו בסוג האובדן, שקובע את הערך הבא של cwnd.
```

New value:

```
הזמנים שבהם ssthresh משתנה הם: 5,9,27,33.
```

Evidence: The answer needed for studying is the list of times. The remaining text says the full solution is shown below and describes colored markers, but the Images field contains only the base cwnd plot, not that annotated solution figure.
Confidence: High

## Needs Human Review

CardID: c3_q3
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q4
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q5
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q6
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q7
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q8
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q9
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q10
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q11
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q12
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q13
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q14
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q15
Reason: RDT 2.2 interactive card depends on a generated packet/ACK exchange that is not present in the local image.
What is missing/uncertain: The official rdt2.2 interactive includes sender and receiver FSMs plus a generated exchange figure with corrupt/OK labels. The local image only shows the static sender FSM, so the time-specific answer cannot be independently verified from the card.

CardID: c3_q16
Reason: RDT 3.0 interactive card is missing the generated transition sequence needed to identify the omitted transition.
What is missing/uncertain: The official rdt3.0 interactive includes a generated transition sequence with one missing entry. The Hebrew front and local image do not include that sequence, and generated instances vary, so the Back cannot be verified without guessing.
