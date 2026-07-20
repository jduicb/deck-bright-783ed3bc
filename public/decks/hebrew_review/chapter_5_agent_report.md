# Chapter 5 Hebrew QA Report

## Pre-Edit Inspection

- TSV schema inspected: CardID, Front, Back, Tags, Images, Options, Source.
- Image folders inspected: public/img and public/decks/images.
- Chapter 5 row set identified by CardID prefix c5: 28 cards.
- Five-card sample:
  - c5s1_q1: routing/forwarding MCQ aligned with options; unchanged.
  - c5s2_q1: route definition answer is usable and correct; unchanged.
  - c5s3_q1: interdomain/intradomain matching answer is already textual and useful; unchanged.
  - c5_q1: local Dijkstra image exists and answer matches the graph; unchanged.
  - c5s2_q4: TODO answer and scraped option fragments found; fixed.

## Changed Cards

CardID: c5s2_q4
Issue: Dijkstra knowledge-check card had a TODO answer and Options contained scraped note fragments rather than answer choices.
Changed fields: Back, Options
Old value:
Back: TODO — להשלים ידנית
Options: [Note: You can find more examples of problems similar to this | here | .]
New value:
Back: e
Options:
Evidence: Official Chapter 5 section 2 Dijkstra graph: with b and d already in N', the tentative costs from a are e=4 via d, c=5, and f=6. The next node added is e. The existing option fragments were only source-site feedback/link text, not usable options.
Confidence: High

CardID: c5s2_q5
Issue: Dijkstra knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 3
Evidence: Using the same official graph and state where b and d are in N', the next node is e with cost 4. In the preserved option order, option 3 is 4.
Confidence: High

CardID: c5s4_q2
Issue: BGP policy knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 2
Evidence: Under the stated policy, a provider advertises a customer route to its customers. Among the listed choices, C advertises route Cy to x, not to w.
Confidence: High

CardID: c5s4_q3
Issue: BGP policy knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 1
Evidence: A route learned from provider/peer C can be advertised by A to A's customer w, but should not be exported to a non-customer as transit. In the preserved option order, w is option 1.
Confidence: High

CardID: c5s4_q4
Issue: BGP policy knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 1
Evidence: Network x should not advertise xCy to other networks because that would make x carry transit traffic not to/from itself. In the preserved option order, 'none of the other networks' is option 1.
Confidence: High

CardID: c5s5_q2
Issue: SDN controller knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 1, 3, 4, 5, 8
Evidence: The official SDN-controller sublayers figure places host information, link-state information, switch information, flow tables, and statistics in network-wide state management.
Confidence: High

CardID: c5s5_q3
Issue: SDN controller knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 2, 8
Evidence: The official SDN-controller sublayers figure shows intent and network graph as examples of the northbound interface/abstractions exposed to control applications.
Confidence: High

CardID: c5s5_q4
Issue: SDN controller knowledge-check card had a TODO answer.
Changed fields: Back
Old value:
Back: TODO — להשלים ידנית
New value:
Back: 7
Evidence: The official SDN-controller sublayers figure shows OpenFlow protocol as the southbound controller-to-switch protocol among the listed choices.
Confidence: High

CardID: c5_q4
Issue: Open-answer Dijkstra card depended on a completed table that was not present in the Hebrew Front, making the existing answer impossible to derive from the card.
Changed fields: Front
Old value:
Front: Dijkstra's Link State Algorithm - Advanced. התבונן ברשת לא מלאה בת 6 צמתים המוצגת למטה, עם עלויות הקישורים הנתונות. שאלה: עבור link X, מהי העלות המשויכת לקישור זה? אם אי אפשר לקבוע את התשובה לפי המידע הנתון, ענה n/a.
New value:
Front: Dijkstra's Link State Algorithm - Advanced. התבונן ברשת לא מלאה בת 6 צמתים המוצגת למטה, עם עלויות הקישורים הנתונות. נתון גם שמקור החישוב הוא node x, ושבטבלת Dijkstra הסופית D(y)=2 ו־p(y)=x.

שאלה: עבור link X, מהי העלות המשויכת לקישור זה? אם אי אפשר לקבוע את התשובה לפי המידע הנתון, ענה n/a.
Evidence: The official advanced Dijkstra interactive exercise includes a graph plus a completed Dijkstra table. For link X, the relevant table facts are source x, D(y)=2, and p(y)=x, so the link cost is 2 - 0 = 2.
Confidence: High

CardID: c5_q5
Issue: Open-answer Dijkstra card depended on a completed table that was not present in the Hebrew Front, making the existing answer impossible to derive from the card.
Changed fields: Front
Old value:
Front: Dijkstra's Link State Algorithm - Advanced. התבונן ברשת לא מלאה בת 6 צמתים המוצגת למטה, עם עלויות הקישורים הנתונות. שאלה: עבור link Y, מהי העלות המשויכת לקישור זה? אם אי אפשר לקבוע את התשובה לפי המידע הנתון, ענה n/a.
New value:
Front: Dijkstra's Link State Algorithm - Advanced. התבונן ברשת לא מלאה בת 6 צמתים המוצגת למטה, עם עלויות הקישורים הנתונות. נתון גם שמקור החישוב הוא node x, ושבטבלת Dijkstra הסופית D(v)=7 ו־p(v)=x.

שאלה: עבור link Y, מהי העלות המשויכת לקישור זה? אם אי אפשר לקבוע את התשובה לפי המידע הנתון, ענה n/a.
Evidence: The official advanced Dijkstra interactive exercise includes a graph plus a completed Dijkstra table. For link Y, the relevant table facts are source x, D(v)=7, and p(v)=x, so the link cost is 7 - 0 = 7.
Confidence: High

## Needs Human Review

None.

## Final Summary

- Chapter checked: Chapter 5
- Cards checked: 28
- Unchanged verified: 18
- Fixed answers: 6
- Fixed options: 1
- Fixed open answers: 2
- Fixed images: 0
- Fixed garbage text: 1
- Fixed calculation/algorithm answers: 2
- Needs human review: 0
