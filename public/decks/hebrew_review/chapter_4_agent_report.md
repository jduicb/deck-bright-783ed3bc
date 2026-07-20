# Chapter 4 Hebrew QA Agent Report

## Scope

- Chapter checked: Chapter 4
- Scope topics: Network Layer data plane, forwarding/routing, router internals, longest prefix matching, packet scheduling, IPv4, subnetting/CIDR, DHCP, NAT, IPv6 tunneling, generalized forwarding, OpenFlow, and middleboxes.
- Policy: Hebrew-first QA with minimal edits only; previous Chapter 1-3 clean-deck fixes preserved.

## Sources Used

- Clean Hebrew deck as base: `public/decks/study_mate_kurose_merged_he_clean.tsv`
- Hebrew source deck: `public/decks/study_mate_kurose_merged_he.tsv`
- English support deck: `public/decks/study_mate_kurose_merged.tsv`
- Official Kurose/Ross Knowledge Checks: `https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/problem.php?c=4&s=1` through `s=5`
- Official Kurose/Ross Interactive Exercises index: `https://gaia.cs.umass.edu/kurose_ross/interactive/index.php#chapter-4`
- Official interactives checked for dynamic context: `subnet_addressing.php`, `ip_tunneling.php`, and `openflow.php`
- Local images: `public/img` and `public/decks/images`

## Pre-Edit Inspection

- TSV schema inspected: `CardID`, `Front`, `Back`, `Tags`, `Images`, `Options`, `Source`.
- Image folders inspected: Chapter 4 local images exist under `public/decks/images`; no referenced local Chapter 4 image path was missing.
- Chapter 4 cards identified: 112 cards (`c4s...` knowledge checks and `c4_q...` interactive cards).

## Five-Card Sample Before Editing

- `c4s1_q1`: network-layer location MCQ; answer/options aligned, no edit.
- `c4s2_q1`: router-component matching card had clear mappings, no edit.
- `c4s3_q1`: IPv4 protocol components MCQ; answer/options aligned, no edit.
- `c4_q1`: longest-prefix interactive card had a usable local table image and correct Back, no edit.
- `c4_q20`: NAT interactive card had usable local image/context and correct Back, no edit.

## Final Summary

- Chapter checked: Chapter 4
- Cards checked: 112
- Unchanged verified: 57
- Fixed answers: 4
- Fixed options: 7
- Fixed open answers: 42
- Fixed images: 14
- Fixed garbage text: 6
- Fixed calculation/table answers: 9
- Needs human review: 0

## Changed Cards

CardID: c4s2_q4
Issue: Longest-prefix matching card had TODO Back and scraped navigation fragments in Options.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
This is the second destination address in the list that maps to output port 1. | This is the first destination address in the list that maps to output port 1. | This is the second destination address in the list that maps to output port 3. | This is the first destination address in the list that maps to output port 3. | This is the first destination address in the list that maps to output port 0. | This is the second destination address in the list that maps to output port 0. | This is the first destination address in the list that maps to output port 2. | This is the second destination address in the list that maps to output port 2. | 100. ← | 101. →
```

New value:

```
Back:
11001000 00010111 00010010 10101101 → output port 0. 11001000 00010111 00011000 00001101 → output port 1. 11001000 00010111 00011001 11001101 → output port 2. 10001000 11100000 00011000 00001101 → output port 3. 11001000 00010111 00011000 11001111 → output port 1. 11001000 00010111 00010001 01010101 → output port 0. 11001000 00010111 00011101 01101101 → output port 2.

Options:
This is the second destination address in the list that maps to output port 1. | This is the first destination address in the list that maps to output port 1. | This is the second destination address in the list that maps to output port 3. | This is the first destination address in the list that maps to output port 3. | This is the first destination address in the list that maps to output port 0. | This is the second destination address in the list that maps to output port 0. | This is the first destination address in the list that maps to output port 2. | This is the second destination address in the list that maps to output port 2.
```

Evidence: Forwarding table: 11001000 00010111 00010*** → port 0; 11001000 00010111 00011000 → port 1; 11001000 00010111 00011*** → port 2; otherwise → port 3. Applying longest-prefix matching to the seven listed destinations gives ports 0,1,2,3,1,0,2.
Confidence: High

CardID: c4s2_q7
Issue: Packet-scheduling card had TODO Back and Options contained feedback/note garbage rather than answer choices.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
[Note: You can find more examples of problems similar to this | here | .] | Not quite. One of more of your packets are in the incorrect order.
```

New value:

```
Back:
1 2 3 4 5 6 7

Options:

```

Evidence: Scenario 1 FCFS sends packets in arrival order. Each packet takes one slot and can start only at the beginning of a slot after arrival.
Confidence: High

CardID: c4s2_q8
Issue: Packet-scheduling card had TODO Back and Options contained feedback/note garbage rather than answer choices.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
Give your answer as 7 ordered digits (each corresponding to the packet number of a departing packet), with a single space between each digit, and no spaces before the first or after the last digit, e.g., in a form like 7 6 5 4 3 2 1). | [Note: You can find more examples of problems similar to this | here | .] | Not quite. One of more of your packets are in the incorrect order.
```

New value:

```
Back:
1 2 3 5 4 7 6

Options:

```

Evidence: Scenario 1 priority scheduling serves red packets before green packets when both are queued. Each packet takes one slot and can start only at the beginning of a slot after arrival.
Confidence: High

CardID: c4s2_q9
Issue: Packet-scheduling card had TODO Back and Options contained feedback/note garbage rather than answer choices.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
Give your answer as 7 ordered digits (each corresponding to the packet number of a departing packet), with a single space between each digit, and no spaces before the first or after the last digit, e.g., in a form like 7 6 5 4 3 2 1). | [Note: You can find more examples of problems similar to this | here | .] | Not quite. One of more of your packets are in the incorrect order.
```

New value:

```
Back:
1 3 2 4 5 7 6

Options:

```

Evidence: Scenario 1 round robin alternates classes when possible, with red starting after an idle slot. Each packet takes one slot and can start only at the beginning of a slot after arrival.
Confidence: High

CardID: c4s2_q10
Issue: Packet-scheduling card had TODO Back and Options contained feedback/note garbage rather than answer choices.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
[Note: You can find more examples of problems similar to this | here | .] | Not quite. One of more of your packets are in the incorrect order.
```

New value:

```
Back:
1 2 3 4 5 6 7

Options:

```

Evidence: Scenario 2 FCFS sends packets in arrival order. Each packet takes one slot and can start only at the beginning of a slot after arrival.
Confidence: High

CardID: c4s2_q11
Issue: Packet-scheduling card had TODO Back and Options contained feedback/note garbage rather than answer choices.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
Give your answer as 7 ordered digits (each corresponding to the packet number of a departing packet), with a single space between each digit, and no spaces before the first or after the last digit, e.g., in a form like 7 6 5 4 3 2 1). | [Note: You can find more examples of problems similar to this | here | .] | Not quite. One of more of your packets are in the incorrect order.
```

New value:

```
Back:
1 2 4 3 5 6 7

Options:

```

Evidence: Scenario 2 priority scheduling serves red packets before green packets when both are queued. Each packet takes one slot and can start only at the beginning of a slot after arrival.
Confidence: High

CardID: c4s2_q12
Issue: Packet-scheduling card had TODO Back and Options contained feedback/note garbage rather than answer choices.
Changed fields: Back, Options
Old value:

```
Back:
TODO — להשלים ידנית

Options:
Give your answer as 7 ordered digits (each corresponding to the packet number of a departing packet), with a single space between each digit, and no spaces before the first or after the last digit, e.g., in a form like 7 6 5 4 3 2 1). | [Note: You can find more examples of problems similar to this | here | .] | Not quite. One of more of your packets are in the incorrect order.
```

New value:

```
Back:
1 2 4 3 5 6 7

Options:

```

Evidence: Scenario 2 round robin alternates classes when possible, with red starting after an idle slot. Each packet takes one slot and can start only at the beginning of a slot after arrival.
Confidence: High

CardID: c4s3_q4
Issue: Incomplete subnet MCQ answer.
Changed fields: Back
Old value:

```
1
```

New value:

```
1, 3
```

Evidence: An IP subnet is characterized both by interfaces that can physically reach one another without an intervening router and by a shared network prefix/high-order address bits.
Confidence: High

CardID: c4s3_q7
Issue: Missing subnet-addressing answer.
Changed fields: Back
Old value:

```
TODO — להשלים ידנית
```

New value:

```
1, 3, 5
```

Evidence: A /29 block for 223.1.3.0 covers addresses 223.1.3.0 through 223.1.3.7. Therefore 223.1.2.6 is outside the subnet, and 223.1.3.16 and 223.1.3.28 are in other /29 blocks.
Confidence: High

CardID: c4s3_q10
Issue: The Hebrew Front changed the source question's meaning and Back selected fields that are not IPv6-only.
Changed fields: Front, Back
Old value:

```
Front:
IPv4 לעומת IPv6. אילו מהשדות הבאים מופיעים רק ב־IPv4 או רק ב־IPv6, ולא בשניהם?

Back:
1, 2, 5, 7
```

New value:

```
Front:
IPv4 לעומת IPv6. אילו מהשדות הבאים מופיעים רק ב־IPv6 datagram header, כלומר מופיעים ב־IPv6 header אבל לא ב־IPv4 header?

Back:
3, 8
```

Evidence: The official Knowledge Check asks for fields that occur only in the IPv6 header. Among these options, the IPv6-only fields are flow label and 128-bit source/destination IP addresses.
Confidence: High

CardID: c4s4_q2
Issue: OpenFlow generalized match+action answer incorrectly included URL matching.
Changed fields: Back
Old value:

```
1, 2, 3, 5, 6
```

New value:

```
1, 2, 3, 5
```

Evidence: OpenFlow 1.0 generalized forwarding can match on link/IP/transport header fields and can forward or drop; it does not match on an HTTP URL inside application payload.
Confidence: High

CardID: c4s4_q4
Issue: OpenFlow matching card had TODO Back.
Changed fields: Back
Old value:

```
TODO — להשלים ידנית
```

New value:

```
Source 1.2.56.32 / Destination 128.116.40.186 → Rule 2, עם action drop. Source 65.92.15.27 / Destination 3.4.65.76 → Rule 1, עם action forward(2). Source 10.1.2.3 / Destination 7.8.9.2 → Rule 3, עם action send to controller. Source 10.1.34.56 / Destination 54.72.29.90 → No match to any rule.
```

Evidence: Rules are evaluated in order: dest=3.4._._ forwards on Rule 1; src=1.2._._ drops on Rule 2; src=10.1.2.3 sends to controller on Rule 3; if no rule matches, the datagram is dropped.
Confidence: High

CardID: c4s5_q3
Issue: Incomplete end-to-end principle answer.
Changed fields: Back
Old value:

```
2
```

New value:

```
2, 3
```

Evidence: The end-to-end argument places correctness-critical functionality at the edge and also allows some redundant in-network functionality when it improves performance.
Confidence: High

CardID: c4_q4
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: האם מרחב הכתובות הוא public או private?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: האם מרחב הכתובות הוא public או private?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q5
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: כמה hosts יכולים להיות במרחב כתובות זה?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: כמה hosts יכולים להיות במרחב כתובות זה?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q6
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־subnet של subnet A? כתוב ב־CIDR notation.

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־subnet של subnet A? כתוב ב־CIDR notation.

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q7
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־broadcast של subnet A?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־broadcast של subnet A?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q8
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת ההתחלתית של subnet A?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת ההתחלתית של subnet A?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q9
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת הסופית של subnet A?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת הסופית של subnet A?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q10
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־subnet של subnet B? כתוב ב־CIDR notation.

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־subnet של subnet B? כתוב ב־CIDR notation.

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q11
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־broadcast של subnet B?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־broadcast של subnet B?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q12
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת ההתחלתית של subnet B?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת ההתחלתית של subnet B?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q13
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת הסופית של subnet B?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת הסופית של subnet B?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q14
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־subnet של subnet C? כתוב ב־CIDR notation.

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־subnet של subnet C? כתוב ב־CIDR notation.

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q15
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־broadcast של subnet C?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי כתובת ה־broadcast של subnet C?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q16
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת ההתחלתית של subnet C?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת ההתחלתית של subnet C?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q17
Issue: Subnet interactive image conflicts with the text instance and makes the calculation ambiguous.
Changed fields: Front, Images
Old value:

```
Front:
Subnet Addressing. התבונן ב־router ובשלוש ה־subnets המחוברות אליו למטה, A, B ו־C. מספר ה־hosts מוצג גם הוא למטה. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת הסופית של subnet C?

Images:
/decks/images/interactive_4_Subnet_Addressing.png
```

New value:

```
Front:
Subnet Addressing. נתון router עם שלוש subnets מחוברות: A עם 45 hosts, B עם 24 hosts, ו־C עם 181 hosts. ה־subnets חולקות את 23 הביטים הגבוהים של מרחב הכתובות: 69.56.198.0/23. שאלה: מהי הכתובת הסופית של subnet C?

Images:

```

Evidence: The local image contains a conflicting large address block label, while the Front/Back instance consistently uses 69.56.198.0/23 with A=45 hosts, B=24 hosts, and C=181 hosts. No alternate local image was found, so the needed scenario values were made explicit in Front and the broken image was removed.
Confidence: High

CardID: c4_q45
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q46
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q47
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q48
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q49
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q50
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q51
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s1, לאיזה interface צריך להעביר את ה־packets?
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s1, לאיזה interface צריך להעביר את ה־packets?
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q52
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q53
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q54
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q55
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q56
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q57
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q58
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s2, לאיזה interface צריך להעביר את ה־packets?
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s2, לאיזה interface צריך להעביר את ה־packets?
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q59
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q60
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q61
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q62
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q63
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q64
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q65
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s3, לאיזה interface צריך להעביר את ה־packets?
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s3, לאיזה interface צריך להעביר את ה־packets?
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q66
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, מה צריך להיות הערך של IP Src? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q67
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, מה צריך להיות הערך של IP Dst? בחר כתובת ספציפית, כולל CIDR,‏ any, או none.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q68
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, מה צריך להיות הערך של Src Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q69
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, מה צריך להיות הערך של Dst Port? בחר port ספציפי או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q70
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, מה צריך להיות הערך של IP Proto? בחר TCP,‏ UDP, או any.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q71
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, מה צריכה להיות פעולת ה־rule? דוגמאות כוללות forward, allow, deny, וכו'.
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

CardID: c4_q72
Issue: OpenFlow interactive card omitted the forwarding behavior/path needed to determine the flow-table entry.
Changed fields: Front
Old value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. שאלה: עבור router s4, לאיזה interface צריך להעביר את ה־packets?
```

New value:

```
OpenFlow Flow Tables. התבונן ברשת בת 4 routers המוצגת למטה, שבה packet forwarding נשלט על ידי flow tables, למשל מוגדרות דרך OpenFlow ב־SDN controller, ולא על ידי forwarding table שמחושבת על ידי routing algorithm. מוצגות גם כתובות הרשתות המחוברות לכל router. ה־interfaces בכל אחד מה־routers מסומנים גם הם. נניח שרוצים לממש את ההתנהגות הבאה: packets מהרשת 128.120/16 שמיועדים ל־128.122/16 מועברים לאורך הנתיב s2 -> s1 -> s3 -> s4, ללא סינון לפי port או protocol; כל packet שאינו מתאים לכלל נזרק. שאלה: עבור router s4, לאיזה interface צריך להעביר את ה־packets?
```

Evidence: The existing answers consistently encode packets from 128.120/16 to 128.122/16, with any transport ports/protocol, forwarded along s2 -> s1 -> s3 -> s4. Adding that source/destination/path context makes each flow-table field question answerable.
Confidence: High

## Needs Human Review

None.
