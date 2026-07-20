# Chapter 2 Hebrew QA Agent Report

## Scope

- Chapter checked: Chapter 2
- Scope topics: Application Layer, HTTP, email/SMTP/IMAP, DNS, video/CDN/DASH, and socket programming basics.
- Policy: Hebrew-first QA with minimal edits only; no style-only rewrites.

## Sources Used

- Hebrew deck: `public/decks/study_mate_kurose_merged_he.tsv`
- Existing clean deck as base when present: `public/decks/study_mate_kurose_merged_he_clean.tsv`
- English deck for support: `public/decks/study_mate_kurose_merged.tsv`
- Official Kurose/Ross Knowledge Checks: `https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/`
- Official Kurose/Ross Interactive Exercises index: `https://gaia.cs.umass.edu/kurose_ross/interactive/index.php`
- Local images: `public/img` and `public/decks/images`

## Pre-Edit Inspection

- TSV schema inspected: `CardID`, `Front`, `Back`, `Tags`, `Images`, `Options`, `Source`.
- Image folders inspected: Chapter 2 images exist under `public/decks/images`; no referenced Chapter 2 local image path was missing.
- Chapter 2 cards identified: 83 cards (`c2s...` knowledge checks and `c2_q...` interactive cards).

## Five-Card Sample Before Editing

- `c2s1_q1`: MCQ on client-server behavior; answer/options aligned, no edit.
- `c2s2_q7`: HTTP GET/conditional GET MCQ; Hebrew options are cleaned and answer points to the correct option, no edit.
- `c2s4_q2`: DNS caching MCQ; answer/options aligned, no edit.
- `c2_q4`: DNS basics open-answer card; attached image exists and answer is useful, no edit.
- `c2_q41`: P2P distribution calculation depends on generated scenario values missing from the usable image; marked for human review.

## Final Summary

- Chapter checked: Chapter 2
- Cards checked: 83
- Unchanged verified: 61
- Fixed answers: 2
- Fixed options: 0
- Fixed open answers: 6
- Fixed images: 0
- Fixed garbage text: 0
- Needs human review: 14

## Changed Cards

CardID: c2s1_q3
Issue: Missing answer placeholder.
Changed fields: Back
Old value:

```
TODO — להשלים ידנית
```

New value:

```
False
```

Evidence: The card asks whether UDP provides real-time delivery. UDP is best-effort datagram service and does not guarantee real-time delivery, so the statement is false.
Confidence: High

CardID: c2s3_q1
Issue: Incorrect MCQ answer pointer.
Changed fields: Back
Old value:

```
1
```

New value:

```
4
```

Evidence: Independent timing: TCP connection setup costs 1 RTT; SMTP initial server greeting plus HELO/response before message data adds 1.5 RTT, totaling 2.5 RTT. In the Hebrew options, 2.5 is option 4.
Confidence: High

CardID: c2_q14
Issue: Calculation card omitted the numeric RTT scenario values needed to solve it.
Changed fields: Front
Old value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. שאלה: בהנחה שזמן השידור של אובייקט ה־HTML הוא אפס, כמה זמן במילישניות עובר מהרגע שהלקוח לוחץ על הקישור ועד שהלקוח מקבל את האובייקט?
```

New value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. נניח RTT0 = 3 msec, RTT1 = 2 msec, ו־RTTHTTP = 99 msec.

שאלה: בהנחה שזמן השידור של אובייקט ה־HTML הוא אפס, כמה זמן במילישניות עובר מהרגע שהלקוח לוחץ על הקישור ועד שהלקוח מקבל את האובייקט?
```

Evidence: The attached DNS/HTTP delays image only labels RTT0, RTT1, and RTTHTTP. The existing answers consistently use RTT0=3 msec, RTT1=2 msec, RTTHTTP=99 msec; adding these values makes the calculation card answerable without changing its answer.
Confidence: High

CardID: c2_q15
Issue: Calculation card omitted the numeric RTT scenario values needed to solve it.
Changed fields: Front
Old value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. שאלה: כעת נניח שאובייקט ה־HTML מפנה ל־5 אובייקטים קטנים מאוד על אותו שרת. בהתעלמות מזמני שידור, כמה זמן במילישניות עובר מהרגע שהלקוח לוחץ על הקישור ועד שאובייקט הבסיס וכל 5 האובייקטים הנוספים מתקבלים משרת ה־Web אצל הלקוח, בהנחה של non-persistent HTTP וללא חיבורי TCP מקבילים?
```

New value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. נניח RTT0 = 3 msec, RTT1 = 2 msec, ו־RTTHTTP = 99 msec.

שאלה: כעת נניח שאובייקט ה־HTML מפנה ל־5 אובייקטים קטנים מאוד על אותו שרת. בהתעלמות מזמני שידור, כמה זמן במילישניות עובר מהרגע שהלקוח לוחץ על הקישור ועד שאובייקט הבסיס וכל 5 האובייקטים הנוספים מתקבלים משרת ה־Web אצל הלקוח, בהנחה של non-persistent HTTP וללא חיבורי TCP מקבילים?
```

Evidence: The attached DNS/HTTP delays image only labels RTT0, RTT1, and RTTHTTP. The existing answers consistently use RTT0=3 msec, RTT1=2 msec, RTTHTTP=99 msec; adding these values makes the calculation card answerable without changing its answer.
Confidence: High

CardID: c2_q16
Issue: Calculation card omitted the numeric RTT scenario values needed to solve it.
Changed fields: Front
Old value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. שאלה: נניח שאובייקט ה־HTML מפנה ל־5 אובייקטים קטנים מאוד על אותו שרת, אבל נניח שהלקוח מוגדר לתמוך במקסימום 5 חיבורי TCP מקבילים, עם non-persistent HTTP. כמה זמן במילישניות עובר עד שכל האובייקטים מתקבלים?
```

New value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. נניח RTT0 = 3 msec, RTT1 = 2 msec, ו־RTTHTTP = 99 msec.

שאלה: נניח שאובייקט ה־HTML מפנה ל־5 אובייקטים קטנים מאוד על אותו שרת, אבל נניח שהלקוח מוגדר לתמוך במקסימום 5 חיבורי TCP מקבילים, עם non-persistent HTTP. כמה זמן במילישניות עובר עד שכל האובייקטים מתקבלים?
```

Evidence: The attached DNS/HTTP delays image only labels RTT0, RTT1, and RTTHTTP. The existing answers consistently use RTT0=3 msec, RTT1=2 msec, RTTHTTP=99 msec; adding these values makes the calculation card answerable without changing its answer.
Confidence: High

CardID: c2_q17
Issue: Calculation card omitted the numeric RTT scenario values needed to solve it.
Changed fields: Front
Old value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. שאלה: נניח שאובייקט ה־HTML מפנה ל־5 אובייקטים קטנים מאוד על אותו שרת, אבל נניח שהלקוח מוגדר לתמוך במקסימום 5 חיבורי TCP מקבילים, עם persistent HTTP. כמה זמן במילישניות עובר עד שכל האובייקטים מתקבלים?
```

New value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. נניח RTT0 = 3 msec, RTT1 = 2 msec, ו־RTTHTTP = 99 msec.

שאלה: נניח שאובייקט ה־HTML מפנה ל־5 אובייקטים קטנים מאוד על אותו שרת, אבל נניח שהלקוח מוגדר לתמוך במקסימום 5 חיבורי TCP מקבילים, עם persistent HTTP. כמה זמן במילישניות עובר עד שכל האובייקטים מתקבלים?
```

Evidence: The attached DNS/HTTP delays image only labels RTT0, RTT1, and RTTHTTP. The existing answers consistently use RTT0=3 msec, RTT1=2 msec, RTTHTTP=99 msec; adding these values makes the calculation card answerable without changing its answer.
Confidence: High

CardID: c2_q18
Issue: Calculation card omitted the numeric RTT scenario values needed to solve it.
Changed fields: Front
Old value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. שאלה: מהי השיטה המהירה ביותר שבדקנו: Nonpersistent-serial, Nonpersistent-parallel, או Persistent-parallel?
```

New value:

```
DNS and HTTP delays. לפני ביצוע שאלה זו, כדאי לחזור על סעיפים 2.2.1 ו־2.2.2 על HTTP, במיוחד הטקסט סביב Figure 2.7, ועל פעולת DNS, במיוחד הטקסט סביב Figure 2.19. נניח RTT0 = 3 msec, RTT1 = 2 msec, ו־RTTHTTP = 99 msec.

שאלה: מהי השיטה המהירה ביותר שבדקנו: Nonpersistent-serial, Nonpersistent-parallel, או Persistent-parallel?
```

Evidence: The attached DNS/HTTP delays image only labels RTT0, RTT1, and RTTHTTP. The existing answers consistently use RTT0=3 msec, RTT1=2 msec, RTTHTTP=99 msec; adding these values makes the calculation card answerable without changing its answer.
Confidence: High

CardID: c2_q29
Issue: Calculation card omitted the cache-miss percentage needed to solve it.
Changed fields: Front
Old value:

```
Browser Caching. התבונן בשרת HTTP ולקוח כפי שמוצג באיור למטה. נניח שהשהיית RTT בין הלקוח לשרת היא 20 msecs; הזמן שהשרת צריך כדי לשדר אובייקט לתוך הקישור היוצא שלו הוא 0.25 msecs; וכל הודעת HTTP אחרת שאינה מכילה אובייקט היא בעלת זמן שידור זניח, כלומר אפס. נניח שהלקוח שוב מבצע 60 בקשות, אחת אחרי השנייה, וממתין לתשובה לבקשה לפני שליחת הבקשה הבאה. שאלה: כמה זמן עובר, במילישניות, בין שידור הבקשה הראשונה על ידי הלקוח לבין השלמת הבקשה האחרונה?
```

New value:

```
Browser Caching. התבונן בשרת HTTP ולקוח כפי שמוצג באיור למטה. נניח שהשהיית RTT בין הלקוח לשרת היא 20 msecs; הזמן שהשרת צריך כדי לשדר אובייקט לתוך הקישור היוצא שלו הוא 0.25 msecs; וכל הודעת HTTP אחרת שאינה מכילה אובייקט היא בעלת זמן שידור זניח, כלומר אפס. נניח שהלקוח שוב מבצע 60 בקשות, אחת אחרי השנייה, וממתין לתשובה לבקשה לפני שליחת הבקשה הבאה. נניח ש־50% מהאובייקטים המבוקשים אינם זמינים מה־cache ולכן דורשים שידור אובייקט מהשרת.

שאלה: כמה זמן עובר, במילישניות, בין שידור הבקשה הראשונה על ידי הלקוח לבין השלמת הבקשה האחרונה?
```

Evidence: The attached browser caching image provides the RTT but not the percentage. The existing answer formula uses (100-50)/100, so the missing scenario value is 50% not cached.
Confidence: High

## Needs Human Review

CardID: c2_q19
Reason: Figure-dependent HTTP GET question is not answerable from the attached image.
What is missing/uncertain: The image path exists but shows only a generic HTTP request/reply diagram, not the generated GET request line needed to verify the requested filename.

CardID: c2_q20
Reason: Figure-dependent HTTP GET question is not answerable from the attached image.
What is missing/uncertain: The image path exists but does not show the generated GET request version line needed to verify HTTP/1.0 versus another version.

CardID: c2_q21
Reason: Figure-dependent HTTP GET question is not answerable from the attached image.
What is missing/uncertain: The image path exists but does not show the If-Modified-Since header value needed to verify the cached-copy timestamp.

CardID: c2_q22
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The image path exists but shows only a generic HTTP request/reply diagram, not the generated HTTP response headers.

CardID: c2_q23
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The generated status line needed to verify successful response status is missing from the attached image.

CardID: c2_q24
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The generated Content-Length value needed to verify the document size is missing from the attached image.

CardID: c2_q25
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The generated Connection/header context needed to verify persistent versus non-persistent behavior is missing from the attached image.

CardID: c2_q26
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The generated Content-Type value needed to verify the file type is missing from the attached image.

CardID: c2_q27
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The generated Server header needed to verify the server software/version is missing from the attached image.

CardID: c2_q28
Reason: Figure-dependent HTTP response question is not answerable from the attached image.
What is missing/uncertain: The generated ETag/source context is missing from the attached image; the conceptual answer is plausible but the source instance cannot be verified.

CardID: c2_q38
Reason: P2P/client-server calculation card is missing generated numeric scenario values.
What is missing/uncertain: The image path exists but shows only the formula diagram, not F, Us, peer rates, or peer count values; the 300-second answer cannot be independently verified from the card.

CardID: c2_q39
Reason: P2P/client-server calculation card is missing generated numeric scenario values.
What is missing/uncertain: The image path exists but shows only the formula diagram, not the generated parameters needed to verify the answer.

CardID: c2_q40
Reason: P2P/client-server calculation card is missing generated numeric scenario values.
What is missing/uncertain: The image path exists but shows only the formula diagram, not the generated parameters needed to identify and verify the bottleneck term.

CardID: c2_q41
Reason: P2P/client-server calculation card is missing generated numeric scenario values.
What is missing/uncertain: The image path exists but shows only the formula diagram, not the generated parameters needed to verify the comparison with the client-server result.
