---
number: 7.2
title: Vouching and tracing: // which way are you going?
subtitle: Where the test starts decides what it can find
bear: globe
question: MCQ-AUD-01487
---

## Two problems in four days (hook)

```screen
# One sale is fake, and one is missing
svg h=490
<rect data-at="rec" data-fx="fade" x="0" y="0" width="680" height="478" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="ship" data-fx="fade" x="1000" y="0" width="680" height="478" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="fake" data-fx="sweep" x="35" y="333.4" width="280.6" height="14.8" fill="var(--marker)" />
<rect data-at="fake" data-fx="sweep" x="549.8" y="333.4" width="95.3" height="14.8" fill="var(--marker)" />
<rect data-at="miss" data-fx="sweep" x="1035" y="333.4" width="293.7" height="14.8" fill="var(--marker)" />
<rect data-at="miss" data-fx="sweep" x="1416.5" y="333.4" width="228.6" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="rec" data-fx="fade"><text x="40" y="70" font-weight="600">Sales journal</text><path class="gr" d="M40 104H640" />
<text x="40" y="178">Cub Entertainment</text><text x="640" y="178" text-anchor="end">$4,200</text>
<text x="40" y="262">Grizzly Inc.</text><text x="640" y="262" text-anchor="end">1,900</text>
<text x="40" y="346">Kodiak Partners</text><text x="640" y="346" text-anchor="end">9,600</text>
<text x="40" y="430">Sloth Security</text><text x="640" y="430" text-anchor="end">2,700</text>
</g>
<g data-at="ship" data-fx="fade"><text x="1040" y="70" font-weight="600">Shipping documents</text><path class="gr" d="M1040 104H1640" />
<text x="1040" y="178">Cub Entertainment</text><text x="1640" y="178" text-anchor="end">December 28</text>
<text x="1040" y="262">Grizzly Inc.</text><text x="1640" y="262" text-anchor="end">December 29</text>
<text x="1040" y="346">Panda Industries</text><text x="1640" y="346" text-anchor="end">December 30</text>
<text x="1040" y="430">Sloth Security</text><text x="1640" y="430" text-anchor="end">December 31</text>
</g>
</g>
```

Here are the last four days of the year at Polar Inc. [rec] On the left are the sales that it recorded. [ship] On the right are the papers from its warehouse, for the goods that it shipped. Two things are wrong here. [fake] The sale to Kodiak never happened. [miss] And the shipment to Panda was never recorded. There's a test for each of them. But neither test can find the other problem, no matter how many items you pick. [title] In this video, you'll learn which test finds which, and all you'll need to know is where the test starts.

## Two places to start (places)

```screen
# The same two papers, but two places to start
buckets
- @vou Vouching ;; Start in the records
  - image office 2:1 ;; An auditor in an accounting office, a finger on one line of a sales report
- @tra Tracing ;; Start with what happened
  - image dock 2:1 ;; The same auditor at a loading dock, pulling one paper from a full box
```

An auditor can walk into this company through two doors. [vou] The first one is the accounting office. You pick something that's already in the records, and you go looking for the proof behind it. That's vouching. Think of what it means to vouch for somebody. You're saying that they're real. [tra] The other door is the loading dock. You start with something that really happened, and you follow it to see if it ever got into the records. That's tracing. Both tests use the same two papers. The only difference is which one you pick from.

## Vouch from the journal (vouch)

```screen
# Vouching: is each recorded sale real?
svg h=490
<rect x="0" y="0" width="680" height="478" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1000" y="0" width="680" height="478" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="from" data-fx="sweep" x="35" y="57.4" width="230.4" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g><text x="40" y="70" font-weight="600">Sales journal</text><path class="gr" d="M40 104H640" />
<text x="40" y="178">Cub Entertainment</text><text x="640" y="178" text-anchor="end">$4,200</text>
<text x="40" y="262">Grizzly Inc.</text><text x="640" y="262" text-anchor="end">1,900</text>
<text x="40" y="346">Kodiak Partners</text><text x="640" y="346" text-anchor="end">9,600</text>
<text x="40" y="430">Sloth Security</text><text x="640" y="430" text-anchor="end">2,700</text>
</g>
<g><text x="1040" y="70" font-weight="600">Shipping documents</text><path class="gr" d="M1040 104H1640" />
<text x="1040" y="178">Cub Entertainment</text><text x="1640" y="178" text-anchor="end" class="ax">December 28</text>
<text x="1040" y="262">Grizzly Inc.</text><text x="1640" y="262" text-anchor="end" class="ax">December 29</text>
<text x="1040" y="346">Panda Industries</text><text x="1640" y="346" text-anchor="end" class="ax">December 30</text>
<text x="1040" y="430">Sloth Security</text><text x="1640" y="430" text-anchor="end" class="ax">December 31</text>
</g>
</g>
<path data-at="v1" data-fx="fade" d="M704 165H976M956 151L976 165L956 179" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="v2" data-fx="fade" d="M704 249H976M956 235L976 249L956 263" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<g data-at="v3" data-fx="fade"><path d="M704 333H916" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="v3+0.6" data-fx="fade"><circle cx="952" cy="333" r="24" fill="var(--quiet)" /><path d="M943 324L961 342M961 324L943 342" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<path data-at="v4" data-fx="fade" d="M704 417H976M956 403L976 417L956 431" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
[left 50]
note @ask Kodiak has no shipment ;; @look Ask why, and look for an order
[right]
note @cant Panda is not in the journal ;; So this test can never pick it
```

Let's do it. We'll vouch first, [from] so we pick from the sales journal. [v1] Cub Entertainment, $4,200. We look for the shipping document, and there it is. [v2] Grizzly has one, too. [v3] Then Kodiak Partners, for $9,600. We look, and there's nothing. [v4] Sloth is fine. So what do you do about Kodiak? [ask] You ask, and you don't stop at the first answer. [look] You look for the customer's order, and for a payment after year-end. If nobody can show you any of that, the sale may not be real, and Polar's revenue is too high by $9,600. But what about Panda? [cant] We went through every line in the journal, and we never saw it. We couldn't have. It isn't in there to be picked.

## Trace from the warehouse (trace)

```screen
# Tracing: was each shipment recorded?
svg h=490
<rect x="0" y="0" width="680" height="478" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1000" y="0" width="680" height="478" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="from" data-fx="sweep" x="1035" y="57.4" width="361.8" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g><text x="40" y="70" font-weight="600">Sales journal</text><path class="gr" d="M40 104H640" />
<text x="40" y="178">Cub Entertainment</text><text x="640" y="178" text-anchor="end">$4,200</text>
<text x="40" y="262">Grizzly Inc.</text><text x="640" y="262" text-anchor="end">1,900</text>
<text x="40" y="346">Kodiak Partners</text><text x="640" y="346" text-anchor="end">9,600</text>
<text x="40" y="430">Sloth Security</text><text x="640" y="430" text-anchor="end">2,700</text>
</g>
<g><text x="1040" y="70" font-weight="600">Shipping documents</text><path class="gr" d="M1040 104H1640" />
<text x="1040" y="178">Cub Entertainment</text><text x="1640" y="178" text-anchor="end" class="ax">December 28</text>
<text x="1040" y="262">Grizzly Inc.</text><text x="1640" y="262" text-anchor="end" class="ax">December 29</text>
<text x="1040" y="346">Panda Industries</text><text x="1640" y="346" text-anchor="end" class="ax">December 30</text>
<text x="1040" y="430">Sloth Security</text><text x="1640" y="430" text-anchor="end" class="ax">December 31</text>
</g>
</g>
<path data-at="v1" data-fx="fade" d="M704 165H976M724 151L704 165L724 179" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="v2" data-fx="fade" d="M704 249H976M724 235L704 249L724 263" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<g data-at="v3" data-fx="fade"><path d="M764 333H976" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="v3+0.6" data-fx="fade"><circle cx="728" cy="333" r="24" fill="var(--quiet)" /><path d="M719 324L737 342M737 324L719 342" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<path data-at="v4" data-fx="fade" d="M704 417H976M724 403L704 417L724 431" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
[left 50]
note @cant Kodiak has no shipping document ;; So this test can never pick it
[right]
note @ask Panda was never recorded ;; Polar's sales are too low
```

Now turn around. [from] This time, we pick from the shipping documents, and we get them from the warehouse, not from the people who keep the books. [v1] Cub's shipment. Is it in the journal? Yes. [v2] So is Grizzly's. [v3] Panda Industries, on December 30. The goods left the building, and there's no sale. [v4] Sloth's is there. [ask] So Polar shipped something and never recorded it, and its sales are too low. This is the only one of the two tests that could find that. [cant] And what about Kodiak, the fake one? It never comes up. Nothing was shipped, so there's no paper to pick.

## What each test proves (proves)

```screen
# The starting point decides the assertion
table  | Vouching | Tracing
- @st You pick from | The records | The source documents
- @qu You ask | @qu1 Is it real? | @qu2 Was it recorded?
- (hl@as2) @as The assertion | @as1 Occurrence or existence | @as2 Completeness
- @er It finds amounts that are | @er1 Too high | @er2 Too low
```

So let's put names on this. [st] When you vouch, you pick from the records. When you trace, you pick from the source documents. [qu] And each one asks its own question. [qu1] Vouching asks, is it real? [qu2] Tracing asks, was it recorded? [as] On the exam, you'll need the name of the assertion. [as1] For vouching, it's occurrence, if you're testing something that happened, like a sale. If it's a balance, like receivables at year-end, it's existence. [as2] For tracing, it's completeness. Is everything that should be there really there? [er] And that tells you which mistakes each one can find. [er1] Vouching finds amounts that are too high, because something in there isn't real. [er2] Tracing finds amounts that are too low, because something got left out.

## Forward and back (chain)

```screen
# One sale leaves a trail
svg h=400
<defs><linearGradient id="tracing"><stop offset="0" stop-color="#b4f3c2" stop-opacity="0.3" /><stop offset="1" stop-color="#b4f3c2" /></linearGradient><linearGradient id="vouching" x1="1" x2="0"><stop offset="0" stop-color="#d3d8dd" stop-opacity="0.3" /><stop offset="1" stop-color="#d3d8dd" /></linearGradient></defs>
<path d="M150 176H1530" stroke="var(--text)" stroke-width="4" />
<g data-at="c1"><circle cx="150" cy="176" r="8" fill="var(--text)" /><text x="150" y="234" text-anchor="middle">Customer's order</text></g>
<g data-at="c2"><circle cx="495" cy="176" r="8" fill="var(--text)" /><text x="495" y="234" text-anchor="middle">Shipping document</text></g>
<g data-at="c3"><circle cx="840" cy="176" r="8" fill="var(--text)" /><text x="840" y="234" text-anchor="middle">Sales invoice</text></g>
<g data-at="c4"><circle cx="1185" cy="176" r="8" fill="var(--text)" /><text x="1185" y="234" text-anchor="middle">Sales journal</text></g>
<g data-at="c5"><circle cx="1530" cy="176" r="8" fill="var(--text)" /><text x="1530" y="234" text-anchor="middle">General ledger</text></g>
<g data-at="fwd" data-fx="fade"><path d="M150 26H1530L1568 67L1530 108H150Z" fill="url(#tracing)" /><path d="M1530 26L1568 67L1530 108H1524.5L1562.5 67L1524.5 26Z" fill="var(--green)" /><text x="178" y="82" font-weight="600">Tracing goes forward: was it recorded?</text></g>
<g data-at="back" data-fx="fade"><path d="M1530 294H150L112 335L150 376H1530Z" fill="url(#vouching)" /><path d="M150 294L112 335L150 376H155.5L117.5 335L155.5 294Z" fill="var(--text)" /><text x="1502" y="350" text-anchor="end" font-weight="600">Vouching goes back: is it real?</text></g>
```

Here's another way to see it. Every sale leaves a trail. [c1] First there's the customer's order. [c2] The warehouse ships the goods. [c3] Somebody sends an invoice. [c4] It goes in the sales journal, [c5] and then in the general ledger. [fwd] Tracing goes forward, the same way that the sale did, from the paper to the records. [back] Vouching goes back, from the records to the paper. So in a question, find the two documents, and work out which one came first. If the auditor picked the earlier one, it's tracing. If they picked the later one, it's vouching.

## Which mistake are you worried about? (risk)

```screen
# Pick the test that fits the risk
table At Polar | What could go wrong | So the auditor
- @sales Sales | @sales1 Fake ones get recorded | @sales2! Vouches from the sales journal
- @pay Accounts payable | @pay1 Bills get left out | @pay2! Traces from the receiving reports
```

How do you know which one to use? Ask what you're worried about. [sales] Take sales. A company that wants to look better would like them to be higher. [sales1] So you worry about sales that never happened. Which way do you go? [pause 1.5] [sales2] You vouch, starting from the sales in the journal. [pay] Now take accounts payable. Nobody makes up a bill that they'd have to pay. [pay1] You worry about the ones that somebody left out. [pay2] So you start at the receiving dock, with the reports of what came in, and you trace those to the purchases journal. If you started from the list of payables, a missing bill would never come up.

## Three tests (sort)

```screen
# Which assertion does each test address?
[left 62]
table tight  | You pick | You look for it
- @t1 1 | <A line on the count sheet | <On the shelf
- @t2 2 | <An item on the shelf | <On the count sheet
- @t3 3 | <A receiving report | <In the purchases journal
[right]
countdown
--- @done
# Look only at what the auditor picked
table You pick | Records, or what happened? | Assertion
- @a1 A line on the count sheet | @b1 Records | @d1 Existence
- @a2 An item on the shelf | @b2 What is there | @d2 Completeness
- @a3 A receiving report | @b3 What came in | @d3 Completeness
```

Your turn. Polar is counting its inventory, and we've got three tests. [t1] In the first one, you pick a line on the count sheet, and you go find it on the shelf. [t2] In the second, you pick something off the shelf, and look for it on the count sheet. [t3] In the third, you pick a receiving report, and look for it in the purchases journal. Which assertion does each one address? [stop] Stop the video here, and work it out. [pause 8] [done] Look only at the first step. [a1] A count sheet [b1] is a record. You're asking if the item is really there, [d1] so it's existence. [a2] An item on the shelf [b2] is a real thing. You're asking if somebody counted it, [d2] and that's completeness. [a3] And a receiving report [b3] shows what came in. Was it recorded? [d3] That's completeness, too.

## Before you answer (recap)

```screen
# Look at the first step of the test
recap
- @r1 It starts in the records | Vouching: occurrence or existence
- @r2 It starts with what happened | Tracing: completeness
- @r3 It is missing from the records | You cannot find it there
```

So when a question describes a test, look at where it starts. [r1] If the auditor picks from the records, it's vouching, and it tests occurrence or existence. [r2] If they pick from something that shows what really happened, it's tracing, and it tests completeness. [r3] And if something was never recorded, you'll never find it by picking from the records, even if you look at every line.

## One from the book (question)

Here's one from the practice set. The client is Panda Industries, and this time it's payroll. The auditor runs two tests on the same two records, and picks from a different one each time. Look at where each test starts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Register first, then time cards
[left 46]
table It starts from | Assertion
- @one Payroll register | @one2 Occurrence
- @two Time cards | @two2 Completeness
[right]
answers
- @ok Occurrence; completeness
- @x1 Occurrence; occurrence ;; Time cards are not the records
- @x2 Completeness; occurrence ;; Backwards
- @x3 Completeness; completeness ;; The register cannot show what it left out
```

The first test starts in the payroll register, [one] and that's the record. So it's asking if each payment is real. Did a real person do this work? A made-up employee would be in the register, with no file and no time card. [one2] That's occurrence. [two] The second test starts from the time cards, and those show who really worked. It's asking if all of that work got into the register. [two2] So it's completeness. [ok] Occurrence, then completeness. [x2] If you got them backwards, you were probably looking at where each test ends. [x1] The second test can't be occurrence, since it doesn't start in the records. [x3] And the first one can't be completeness, because the register can't show you what it left out.

## Where to go next (outro)

So look at the first step. It tells you what the test can find, and what it'll never see. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll sit in on an interview with a sales manager, and see what an answer is worth as evidence. [date] See you there.
