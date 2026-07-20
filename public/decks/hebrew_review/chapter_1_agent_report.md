# Hebrew Review Report - Chapter 1

## Sources Used

- Hebrew deck: `public/decks/study_mate_kurose_merged_he.tsv`
- English deck: `public/decks/study_mate_kurose_merged.tsv`
- Official Kurose/Ross Knowledge Checks: `https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/problem.php?c=1&s=1` through `s=8`
- Official Kurose/Ross Interactive Exercises: `https://gaia.cs.umass.edu/kurose_ross/interactive/index.php#chapter-1` and linked Chapter 1 exercises
- Local Chapter 1 PDF was inspected for context; no edit depended on it as primary evidence.

## Summary

- Chapter checked: Chapter 1
- Number of cards checked: 91
- Number unchanged_verified: 60
- Number fixed_garbage: 0
- Number fixed_answer: 2
- Number fixed_options: 1
- Number fixed_open_answer: 26
- Number fixed_translation_error: 0
- Number needs_human_review: 2

## Changed Cards

### c1s1_q3

Classification: fixed_answer
Issue: Back pointed to option 7, but the Hebrew Options field has only 5 options after the scraped English phrase was consolidated.
Old value:

```
Back: 2, 4, 7
```

New value:

```
Back: 2, 4, 5
```

Evidence: The Hebrew options are: reading, asking/getting the time, sleeping, introductions, and the student/teacher exchange. Official KC c=1&s=1 treats the time exchange, introductions, and student/teacher exchange as protocol scenarios.
Confidence: High

### c1s3_q6

Classification: fixed_options
Issue: The actual MCQ prompt was replaced by one answer choice, one source option was missing from Options, and Back was still TODO.
Old value:

```
Front: מהי רשת של רשתות? האינטרנט מורכב מרשתות גישה בקצה, רשתות tier-1 בליבה, וגם מרשתות אזוריות ורשתות של ספקי תוכן שמחוברות זו לזו.
Back: TODO — להשלים ידנית
Options: האינטרנט הוא הרשת הגדולה ביותר שנבנתה אי פעם. | האינטרנט הוא הרשת המהירה ביותר שנבנתה אי פעם. | האינטרנט מורכב מהרבה רשתות שונות שמחוברות זו לזו.
```

New value:

```
Front: מהי רשת של רשתות? כשאומרים שהאינטרנט הוא "רשת של רשתות", למה מתכוונים? סמן את כל התשובות המתאימות. [רמז: שתי תשובות או יותר נכונות].
Back: 1, 2, 3
Options: האינטרנט הוא הרשת הגדולה ביותר שנבנתה אי פעם. | האינטרנט מורכב מרשתות גישה בקצה, רשתות tier-1 בליבה, וגם מרשתות אזוריות ורשתות של ספקי תוכן שמחוברות זו לזו. | האינטרנט מורכב מהרבה רשתות שונות שמחוברות זו לזו. | האינטרנט הוא הרשת המהירה ביותר שנבנתה אי פעם.
```

Evidence: Official KC c=1&s=3 asks what “network of networks” means and lists largest network, interconnected access/core/regional/content networks, many interconnected networks, and fastest network; the first three are the technically correct choices.
Confidence: High

### c1s3_q7

Classification: fixed_answer
Issue: Matching question had numeric Back values that did not correspond to existing Hebrew options.
Old value:

```
Back: 2, 7
```

New value:

```
Back: קצב ממוצע 2.1 Mbps ושידור בקצב 15 Mbps ← אף אחת מהשיטות אינה עובדת היטב בתרחיש עומס־יתר זה. קצב ממוצע 2 Mbps ושידור בקצב 2 Mbps ← מיתוג מעגלים. קצב ממוצע 0.21 Mbps ושידור בקצב 15 Mbps ← מיתוג מנות.
```

Evidence: With 5 users over 10 Mbps: aggregate average 5*2.1=10.5 Mbps is overload; 5*2=10 Mbps can be reserved by circuit switching; low average load with bursty users is the packet-switching/statistical multiplexing case.
Confidence: High

### c1s4_q7

Classification: fixed_open_answer
Issue: Calculation card had TODO Back, a client-link capacity mislabeled as R instead of RC, and placeholder answer text in Options.
Old value:

```
Front: חישוב תפוקה. התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור R = 90 Mbps. מהי התפוקה מקצה לקצה המקסימלית הניתנת להשגה, כערך שלם ב־Mbps, עבור כל אחד מארבעת זוגות הלקוח־שרת, בהנחה שהקישור האמצעי מתחלק בצורה הוגנת, כלומר מחלק את קצב השידור שלו שווה בשווה, וכל השרתים מנסים לשלוח בקצב המקסימלי שלהם?
Back: TODO — להשלים ידנית
Options: התשובה שלך: [A] Mbps
```

New value:

```
Front: חישוב תפוקה. התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור RC = 90 Mbps. מהי התפוקה מקצה לקצה המקסימלית הניתנת להשגה, כערך שלם ב־Mbps, עבור כל אחד מארבעת זוגות הלקוח־שרת, בהנחה שהקישור האמצעי מתחלק בצורה הוגנת, כלומר מחלק את קצב השידור שלו שווה בשווה, וכל השרתים מנסים לשלוח בקצב המקסימלי שלהם?
Back: 50 Mbps. חישוב: min(RS=50, R/4=75, RC=90) = 50.
Options: [empty]
```

Evidence: Official KC c=1&s=4 uses R=300 Mbps, RS=50 Mbps, RC=90 Mbps. Fair share on the middle link is R/4=75 Mbps, so the end-to-end bottleneck is min(50,75,90)=50 Mbps.
Confidence: High

### c1s4_q8

Classification: fixed_open_answer
Issue: Utilization card had TODO Back, a client-link capacity mislabeled as R instead of RC, and placeholder answer text in Options.
Old value:

```
Front: חישוב ניצולת (1). התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור R = 90 Mbps. בהנחה שכל השרתים שולחים בקצב המקסימלי האפשרי שלהם, מהן הניצולות של קישורי השרתים, שקיבולת השידור שלהם היא RS? הזן את התשובה בצורה עשרונית של 1.00 אם הניצולת היא 1, או 0.xx אם הניצולת קטנה מ־1, מעוגל ל־xx הקרוב ביותר.
Back: TODO — להשלים ידנית
Options: התשובה שלך: הניצולת של קישורי השרתים היא: [A]
```

New value:

```
Front: חישוב ניצולת (1). התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור RC = 90 Mbps. בהנחה שכל השרתים שולחים בקצב המקסימלי האפשרי שלהם, מהן הניצולות של קישורי השרתים, שקיבולת השידור שלהם היא RS? הזן את התשובה בצורה עשרונית של 1.00 אם הניצולת היא 1, או 0.xx אם הניצולת קטנה מ־1, מעוגל ל־xx הקרוב ביותר.
Back: 1.00. התפוקה לכל זוג היא 50 Mbps, ולכן ניצולת קישורי השרתים היא 50/50 = 1.00.
Options: [empty]
```

Evidence: From c1s4_q7, each flow gets 50 Mbps. Server-link capacity RS is 50 Mbps, so utilization is 50/50=1.00.
Confidence: High

### c1s4_q9

Classification: fixed_open_answer
Issue: Shared-link utilization card had TODO Back, a client-link capacity mislabeled as R instead of RC, and placeholder answer text in Options.
Old value:

```
Front: חישוב ניצולת (2). התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור R = 90 Mbps. בהנחה שכל השרתים שולחים בקצב המקסימלי האפשרי שלהם, מהי הניצולת של הקישור המשותף, שקיבולת השידור שלו היא R? הזן את התשובה בצורה עשרונית של 1.00 אם הניצולת היא 1, או 0.xx אם הניצולת קטנה מ־1, מעוגל ל־xx הקרוב ביותר.
Back: TODO — להשלים ידנית
Options: התשובה שלך: הניצולת של הקישור המשותף היא: [A]
```

New value:

```
Front: חישוב ניצולת (2). התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור RC = 90 Mbps. בהנחה שכל השרתים שולחים בקצב המקסימלי האפשרי שלהם, מהי הניצולת של הקישור המשותף, שקיבולת השידור שלו היא R? הזן את התשובה בצורה עשרונית של 1.00 אם הניצולת היא 1, או 0.xx אם הניצולת קטנה מ־1, מעוגל ל־xx הקרוב ביותר.
Back: 0.67. ארבעת הזוגות מעבירים יחד 4*50 = 200 Mbps בקישור המשותף, ולכן 200/300 = 0.67.
Options: [empty]
```

Evidence: Each of four flows gets 50 Mbps, so the shared link carries 200 Mbps total over a 300 Mbps link; rounded utilization is 0.67.
Confidence: High

### c1s4_q10

Classification: fixed_open_answer
Issue: Client-link utilization card had TODO Back, R/RC labeling errors, and placeholder answer text in Options.
Old value:

```
Front: חישוב ניצולת (3). התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור R = 90 Mbps. בהנחה שכל השרתים שולחים בקצב המקסימלי האפשרי שלהם, מהן הניצולות של קישורי הלקוחות, שקיבולת השידור שלהם היא R? הזן את התשובה בצורה עשרונית של 1.00 אם הניצולת היא 1, או 0.xx אם הניצולת קטנה מ־1, מעוגל ל־xx הקרוב ביותר.
Back: TODO — להשלים ידנית
Options: התשובה שלך: הניצולת של קישור הלקוח היא: [A]
```

New value:

```
Front: חישוב ניצולת (3). התבונן בתרחיש המוצג למטה, עם ארבעה שרתים שונים המחוברים לארבעה לקוחות שונים דרך ארבעה מסלולים בני שלוש קפיצות. ארבעת הזוגות חולקים קפיצה אמצעית משותפת עם קיבולת שידור R = 300 Mbps. ארבעת הקישורים מהשרתים אל הקישור המשותף הם בעלי קיבולת שידור RS = 50 Mbps. כל אחד מארבעת הקישורים מהקישור האמצעי המשותף אל לקוח הוא בעל קיבולת שידור RC = 90 Mbps. בהנחה שכל השרתים שולחים בקצב המקסימלי האפשרי שלהם, מהן הניצולות של קישורי הלקוחות, שקיבולת השידור שלהם היא RC? הזן את התשובה בצורה עשרונית של 1.00 אם הניצולת היא 1, או 0.xx אם הניצולת קטנה מ־1, מעוגל ל־xx הקרוב ביותר.
Back: 0.56. התפוקה לכל זוג היא 50 Mbps, ולכן ניצולת קישור הלקוח היא 50/90 = 0.56.
Options: [empty]
```

Evidence: Each flow gets 50 Mbps and each client link has capacity RC=90 Mbps, so rounded utilization is 50/90=0.56.
Confidence: High

### c1_q12

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: מרגע שמכונית נכנסת לשירות בעמדת האגרה, כמה זמן לוקח עד שהיא יוצאת מהשירות?
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: מרגע שמכונית נכנסת לשירות בעמדת האגרה, כמה זמן לוקח עד שהיא יוצאת מהשירות?
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q13

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: כמה זמן לוקח לכל השיירה לקבל שירות בעמדת האגרה, כלומר הזמן מהרגע שבו המכונית הראשונה נכנסת לשירות עד שהמכונית האחרונה עוזבת את עמדת האגרה?
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: כמה זמן לוקח לכל השיירה לקבל שירות בעמדת האגרה, כלומר הזמן מהרגע שבו המכונית הראשונה נכנסת לשירות עד שהמכונית האחרונה עוזבת את עמדת האגרה?
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q14

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: מרגע שהמכונית הראשונה עוזבת את עמדת האגרה, כמה זמן לוקח עד שהיא מגיעה לעמדת האגרה הבאה?
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: מרגע שהמכונית הראשונה עוזבת את עמדת האגרה, כמה זמן לוקח עד שהיא מגיעה לעמדת האגרה הבאה?
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q15

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: מרגע שהמכונית האחרונה עוזבת את עמדת האגרה, כמה זמן לוקח עד שהיא מגיעה לעמדת האגרה הבאה?
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: מרגע שהמכונית האחרונה עוזבת את עמדת האגרה, כמה זמן לוקח עד שהיא מגיעה לעמדת האגרה הבאה?
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q16

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: מרגע שהמכונית הראשונה עוזבת את עמדת האגרה, כמה זמן לוקח עד שהיא נכנסת לשירות בעמדת האגרה הבאה?
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: מרגע שהמכונית הראשונה עוזבת את עמדת האגרה, כמה זמן לוקח עד שהיא נכנסת לשירות בעמדת האגרה הבאה?
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q17

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: האם אי פעם יש שתי מכוניות שמקבלות שירות באותו זמן, אחת בעמדת האגרה הראשונה ואחת בעמדת האגרה השנייה? ענה Yes או No.
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: האם אי פעם יש שתי מכוניות שמקבלות שירות באותו זמן, אחת בעמדת האגרה הראשונה ואחת בעמדת האגרה השנייה? ענה Yes או No.
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q18

Classification: fixed_open_answer
Issue: Front omitted the generated caravan parameters needed to solve the open-answer card.
Old value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. שאלה: האם אי פעם יש אפס מכוניות שמקבלות שירות באותו זמן, כלומר שיירת המכוניות סיימה בעמדת האגרה הראשונה אבל עדיין לא הגיעה לעמדת האגרה השנייה? ענה Yes או No.
```

New value:

```
Front: Car - Caravan Analogy. התבונן באיור למטה, שמותאם מ־Figure 1.17 בספר, ומציג את האנלוגיה בין שידור store-and-forward והתפשטות bits ב־packet לאורך קישור, לבין מכוניות בשיירה שמקבלות שירות בעמדת אגרה ואז נוסעות בכביש לעמדת האגרה הבאה. נניח שהשיירה כוללת 20 מכוניות, שעמדת האגרה מטפלת במכונית אחת כל 5 שניות, שהעמדה הבאה נמצאת 200 km משם, והמכוניות נוסעות במהירות 20 km/s. כשהמכונית הראשונה מגיעה לעמדת אגרה, עליה להמתין בכניסה עד שכל שאר המכוניות בשיירה הגיעו ונעמדו מאחוריה לפני תחילת השירות. שאלה: האם אי פעם יש אפס מכוניות שמקבלות שירות באותו זמן, כלומר שיירת המכוניות סיימה בעמדת האגרה הראשונה אבל עדיין לא הגיעה לעמדת האגרה השנייה? ענה Yes או No.
```

Evidence: Official Interactive “Car - Caravan Analogy” includes the caravan size, tollbooth service time, road distance/speed, and store-before-forwarding assumption. The existing Hebrew Back values imply 20 cars, 5 seconds per car, 200 km, and 20 km/s.
Confidence: High

### c1_q21

Classification: fixed_open_answer
Issue: Front omitted the generated queueing-delay constants/formula needed to solve the card.
Old value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. שאלה: בפועל, האם השהיית התור נוטה להשתנות הרבה? ענה Yes או No.
```

New value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. נניח קצב שידור קבוע R = 1,000,000 bps, אורך packet קבוע L = 6600 bits, ו־a הוא קצב הגעה ממוצע של packets לשנייה. עוצמת התעבורה היא I = La/R, והשהיית התור מחושבת כ־I(L/R)(1 - I) עבור I < 1. שאלה: בפועל, האם השהיית התור נוטה להשתנות הרבה? ענה Yes או No.
```

Evidence: Official Interactive “Queuing Delay” supplies R, L, traffic intensity I=La/R, and the queueing-delay formula. Existing Hebrew Back calculations use R=1,000,000 bps and L=6600 bits.
Confidence: High

### c1_q22

Classification: fixed_open_answer
Issue: Front omitted the generated queueing-delay constants/formula needed to solve the card.
Old value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. שאלה: בהנחה ש־a = 28, מהי השהיית התור? תן את התשובה במילישניות (ms).
```

New value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. נניח קצב שידור קבוע R = 1,000,000 bps, אורך packet קבוע L = 6600 bits, ו־a הוא קצב הגעה ממוצע של packets לשנייה. עוצמת התעבורה היא I = La/R, והשהיית התור מחושבת כ־I(L/R)(1 - I) עבור I < 1. שאלה: בהנחה ש־a = 28, מהי השהיית התור? תן את התשובה במילישניות (ms).
```

Evidence: Official Interactive “Queuing Delay” supplies R, L, traffic intensity I=La/R, and the queueing-delay formula. Existing Hebrew Back calculations use R=1,000,000 bps and L=6600 bits.
Confidence: High

### c1_q23

Classification: fixed_open_answer
Issue: Front omitted the generated queueing-delay constants/formula needed to solve the card.
Old value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. שאלה: בהנחה ש־a = 66, מהי השהיית התור? תן את התשובה במילישניות (ms).
```

New value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. נניח קצב שידור קבוע R = 1,000,000 bps, אורך packet קבוע L = 6600 bits, ו־a הוא קצב הגעה ממוצע של packets לשנייה. עוצמת התעבורה היא I = La/R, והשהיית התור מחושבת כ־I(L/R)(1 - I) עבור I < 1. שאלה: בהנחה ש־a = 66, מהי השהיית התור? תן את התשובה במילישניות (ms).
```

Evidence: Official Interactive “Queuing Delay” supplies R, L, traffic intensity I=La/R, and the queueing-delay formula. Existing Hebrew Back calculations use R=1,000,000 bps and L=6600 bits.
Confidence: High

### c1_q24

Classification: fixed_open_answer
Issue: Front omitted the generated queueing-delay constants/formula needed to solve the card.
Old value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. שאלה: בהנחה שהחוצץ של ה־router הוא אינסופי, השהיית התור היא 1.6226 ms, ו־1119 packets מגיעים. כמה packets יהיו בחוצץ אחרי שנייה אחת?
```

New value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. נניח קצב שידור קבוע R = 1,000,000 bps, אורך packet קבוע L = 6600 bits, ו־a הוא קצב הגעה ממוצע של packets לשנייה. עוצמת התעבורה היא I = La/R, והשהיית התור מחושבת כ־I(L/R)(1 - I) עבור I < 1. שאלה: בהנחה שהחוצץ של ה־router הוא אינסופי, השהיית התור היא 1.6226 ms, ו־1119 packets מגיעים. כמה packets יהיו בחוצץ אחרי שנייה אחת?
```

Evidence: Official Interactive “Queuing Delay” supplies R, L, traffic intensity I=La/R, and the queueing-delay formula. Existing Hebrew Back calculations use R=1,000,000 bps and L=6600 bits.
Confidence: High

### c1_q25

Classification: fixed_open_answer
Issue: Front omitted the generated queueing-delay constants/formula needed to solve the card.
Old value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. שאלה: אם לחוצץ יש גודל מקסימלי של 904 packets, כמה מתוך 1119 ה־packets ייזרקו בעת ההגעה, לפי השאלה הקודמת?
```

New value:

```
Front: Queuing Delay. התבונן בהשהיית תור בחוצץ router, שבה ה־packet חווה השהיה בזמן שהוא ממתין לשידור על הקישור. אורך השהיית התור של packet מסוים תלוי במספר ה־packets שהגיעו לפניו ונמצאים בתור וממתינים לשידור על הקישור. אם התור ריק ואין packet אחר שנמצא כרגע בשידור, אז השהיית התור של ה־packet שלנו תהיה אפס. מצד שני, אם התעבורה כבדה והרבה packets אחרים גם ממתינים לשידור, השהיית התור תהיה ארוכה. נניח קצב שידור קבוע R = 1,000,000 bps, אורך packet קבוע L = 6600 bits, ו־a הוא קצב הגעה ממוצע של packets לשנייה. עוצמת התעבורה היא I = La/R, והשהיית התור מחושבת כ־I(L/R)(1 - I) עבור I < 1. שאלה: אם לחוצץ יש גודל מקסימלי של 904 packets, כמה מתוך 1119 ה־packets ייזרקו בעת ההגעה, לפי השאלה הקודמת?
```

Evidence: Official Interactive “Queuing Delay” supplies R, L, traffic intensity I=La/R, and the queueing-delay formula. Existing Hebrew Back calculations use R=1,000,000 bps and L=6600 bits.
Confidence: High

### c1_q26

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי השהיית השידור של קישור 1?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי השהיית השידור של קישור 1?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q27

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי השהיית ההתפשטות של קישור 1?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי השהיית ההתפשטות של קישור 1?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q28

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי ההשהיה הכוללת של קישור 1?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי ההשהיה הכוללת של קישור 1?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q29

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי השהיית השידור של קישור 2?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי השהיית השידור של קישור 2?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q30

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי השהיית ההתפשטות של קישור 2?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי השהיית ההתפשטות של קישור 2?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q31

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי ההשהיה הכוללת של קישור 2?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי ההשהיה הכוללת של קישור 2?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q32

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי השהיית השידור של קישור 3?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי השהיית השידור של קישור 3?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q33

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי השהיית ההתפשטות של קישור 3?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי השהיית ההתפשטות של קישור 3?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q34

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי ההשהיה הכוללת של קישור 3?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי ההשהיה הכוללת של קישור 3?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

### c1_q35

Classification: fixed_open_answer
Issue: Front omitted the packet length and propagation speed needed to solve the end-to-end delay card.
Old value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. שאלה: מהי ההשהיה הכוללת?
```

New value:

```
Front: End-to-End Delay. התבונן באיור למטה, עם שלושה קישורים, שלכל אחד מהם קצב שידור ואורך קישור נתונים. נניח שאורך ה־packet הוא 12000 bits ומהירות ההתפשטות בכל קישור היא 3x10^8 m/sec. שאלה: מהי ההשהיה הכוללת?
```

Evidence: Official Interactive “End-to-End Delay” supplies packet length and propagation speed. The local image gives link rates/lengths; existing Back values imply L=12000 bits and propagation speed 3x10^8 m/sec.
Confidence: High

## Needs Human Review

### c1_q19

Issue: Front lacks concrete L and R values, while the image is generic. The numeric Back cannot be tied to a unique generated instance.
Old value: unchanged
New value: unchanged
Evidence: Back 0.00016 and c1_q20 Back 6250 are reciprocals, but many L/R pairs produce those values. Official Interactive pages randomize the generated constants.
Confidence: Low

### c1_q20

Issue: Front lacks concrete L and R values, while the image is generic. The numeric Back cannot be tied to a unique generated instance.
Old value: unchanged
New value: unchanged
Evidence: Back 6250 and c1_q19 Back 0.00016 are reciprocals, but many L/R pairs produce those values. Official Interactive pages randomize the generated constants.
Confidence: Low
