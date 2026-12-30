---
number: 1.5
title: Assertions: what does // this test prove?
subtitle: From what the auditor did, back to the claim it checks
bear: lantern
voice: Rob
spoken: shine
links: Financial Statement Assertions: the chapter and its practice questions
---

## One test, one claim (hook)

```screen
# One test checks __@ti1* one or two claims__
[left 46]
image one-light 3:2 w=640
[right]
list plain
- @l1 A test is like __@l1b a light__
- @l2 It shows you __@l2b one claim__
- @l3 The others __@l3b=yellow stay dark__
--- @ex
# We count __@ti2 200 canoes__
[left 38]
image canoe-rack 1:1 w=480
[right]
table tight The question | What the count says
- @e1 Are they there? | __@e1b* Yes__
- @e2 Does the company own them? | __@e2b=yellow Nothing__
- @e3 What are they worth? | __@e3b=yellow Nothing__
--- @xm
# The exam asks it __@ti3 in two directions__
svg h=500
<g><icon name="message-circle-question-mark" x="200" y="220" size="80" /><text x="200" y="338" text-anchor="middle" font-weight="500">The claim</text></g>
<g><icon name="search" x="1390" y="220" size="80" /><text x="1390" y="338" text-anchor="middle" font-weight="500">The test</text></g>
<arrow x="150" y="40" width="1290" class="gray" data-at="x1" text="You are worried: which test would you do?" />
<arrow x="150" y="400" width="1290" class="green" way="back" data-at="x2" text="You did a test: what does it prove?" />
<text x="795" y="272" text-anchor="middle" font-weight="500" data-at="x3" hl="x3b*">This video: from the test to the claim</text>
```

A test is what an auditor does to check a claim. And each test is good for [ti1] one claim, or maybe two. [l1] Think of it as [l1b] a light. [l2] It shows you [l2b] one claim clearly, [l3] and the others [l3b] stay dark. [ex] Here's an example. We go into a warehouse, and [ti2] we count 200 canoes. [e1] Are they there? [e1b] Yes, we saw them. [e2] Does the company own them? [e2b] A count can't tell you that. [e3] Are they worth what the books say? [e3b] It can't tell you that, either. [xm] The exam asks about this [ti3] in two directions. [x1] Sometimes you're worried about something, and you pick the test. [x2] And sometimes it tells you what the auditor did, and asks which assertion that tests. [x3] This video is about [x3b] the second one. [title] We'll start with [rel] which claims need a test at all, and [where] why it matters where a test starts. We'll see [letter] what a customer's letter proves, [miss] how you find something that isn't there, and [machine] why one machine needs four tests. Then we'll test [dates] dates and accounts, [notes] and the notes. And at the end, [six] we'll take six tests, and name the claim for each one.

## Which claims need a test? (rel)

```screen
# Kodiak Corp. __@ti1 makes canoes__
[left 38]
image canoe-machine 1:1 w=480
[right]
big On its balance sheet
list plain
- @k1 Cash in the bank: __@k1b $900,000__
- @k2 Canoes: __@k2b $3,000,000__
--- @rl
# What could be wrong __@ti2 with the cash__?
[left 38]
image safe 1:1 w=450
[right]
list plain
- @c1 It might not be there: __@c1b* existence__
- @c2 A dollar is worth a dollar, so // valuation is __@c2b=yellow usually no worry__
--- @v0
# And what could be wrong __@ti5 with the canoes__?
[left 38]
image canoe-rack 1:1 w=480
[right]
list plain
- @v1 Some may be stolen: __@v1b* existence__
- @v2 Some may not be ours: __@v2b* rights__
- @v3 Some may sell for less // than they cost: __@v3b* valuation__
--- @rd
# The claims that matter are __@ti3* relevant__
[left 38]
image search 1:1 w=450
[right]
big Relevant assertion
list plain
- @r1 There could __@r1b reasonably__ be a mistake
- @r2 And it could be __@r2b material__
- @r3 So it gets __@r3b* substantive procedures__
--- @ct
# Decide it __@ti4* before you look at controls__
[left 38]
image watched-count 1:1 w=500
[right]
big Kodiak Corp. counts every month
list plain
- @t1 Is existence still relevant? __@t1b* Yes__
- @t2 A good count can mean __@t2b fewer tests__
- @t3 It does not make // __@t3b=yellow the worry go away__
```

Kodiak Corp. [ti1] makes canoes, and we're its auditors. [k1] It has [k1b] $900,000 in the bank, [k2] and [k2b] $3 million of canoes. [rl] So do we worry about the same claims for both? Take [ti2] the cash. [c1] It might not be there, so [c1b] existence is a worry. [c2] But a dollar in a U.S. bank is worth a dollar, so valuation [c2b] usually isn't. [v0] Now take [ti5] the canoes. [v1] Some may be stolen. [v1b] Existence. [v2] Some may belong to somebody else. [v2b] Rights. [v3] And last year's canoes may sell for less than they cost. [v3b] Valuation. [rd] The claims that you worry about are called [ti3] relevant. An assertion is relevant when [r1] there could [r1b] reasonably be a mistake, [r2] and that mistake could reasonably be [r2b] material, which means big enough to matter. [r3] And each relevant assertion gets [r3b] substantive procedures. Those are tests of the amount itself. [ct] Here's a trap. Kodiak counts its canoes every month, and it does it well. [t1] So is existence still relevant? [t1b] Yes. You decide that [ti4] before you look at controls. [t2] Good controls can mean [t2b] fewer tests. [t3] But they don't make [t3b] the worry go away.

## Where does the test start? (where)

```screen
# One list, and __@ti1 two ways to use it__
[left 38]
image canoe-list 1:1 w=500
[right]
list plain
- @f1 Start with the list, // and __@f1b find the canoe__
- @g1 Start with a canoe, // and __@g1b find it on the list__
--- @sv
# The same canoes, and __@ti2 two different claims__
svg h=560
<g><icon name="clipboard-list" x="200" y="236" size="84" /><text x="200" y="358" text-anchor="middle" font-weight="500">The list</text></g>
<picture name="canoe-rack" x="1390" y="300" width="240" height="190" /><text x="1390" y="358" text-anchor="middle" font-weight="500">The warehouse</text>
<arrow x="150" y="0" width="1290" class="green" data-at="sv" text="Start with the list: is it there?" />
<text x="795" y="172" text-anchor="middle" font-weight="500" data-at="sv2" hl="sv2*">Existence</text>
<arrow x="150" y="436" width="1290" class="gray" way="back" data-at="s2" text="Start with a canoe: is it on the list?" />
<text x="795" y="384" text-anchor="middle" font-weight="500" data-at="s3" hl="s3*">Completeness</text>
--- @pa
# So find __@ti3* where the test starts__
buckets h=200
- @p1 ![ledger] In the books
  - @p2 A sale, back to its shipping paper: // __@p5 vouching__
  - @p3 Is it __@p3b real__?
  - @p4 __@p4b* Existence or occurrence__
- @q1 ![shipping-log] Outside the books
  - @q2 A shipping paper, to its sale: // __@q5 tracing__
  - @q3 Is anything __@q3b missing__?
  - @q4 __@q4b* Completeness__
```

We go into Kodiak's warehouse with its inventory list. There are [ti1] two ways to use it. [f1] You can pick a canoe from the list, and go and [f1b] find it. [g1] Or you can pick a canoe in the warehouse, and look for it [g1b] on the list. It's the same work, on the same day. [sv] But it tests [ti2] two different claims. If a canoe is on the list, and it isn't there, the list has something that isn't real. So that way tests [sv2] existence. [s2] If a canoe is there, and it isn't on the list, the list has something missing. So that way tests [s3] completeness. [pa] And it's the same with papers. So when a question tells you what the auditor did, find [ti3] where the test starts. [p1] Say that it starts in the books. [p2] The auditor picks a recorded sale, and looks for its shipping paper. That's called [p5] vouching. [p3] That asks if the sale is [p3b] real. [p4] So it's [p4b] existence, or occurrence. [q1] Now say that it starts outside the books. [q2] The auditor picks a shipping paper, and looks for the sale. That's called [q5] tracing. [q3] That asks if anything is [q3b] missing. [q4] So it's [q4b] completeness.

## What does a letter prove? (letter)

```screen
# A customer __@ti1 writes back__
[left 38]
image lake-rentals 1:1 w=490
[right]
doc Blue Lake Rentals ;; Sent straight to the auditor
- @b1 We owe Kodiak Corp. | ((@b2 $36,000))
- @b3 At | December 31
--- @wp
# What did that letter __@ti2 prove__?
table The question | The letter says
- @a1 Is the debt real? | __@a1b* Yes__
- @a2 Is it Kodiak's to keep? | __@a2b Partly__: won't show // if pledged or sold
- @a3 Will Blue Lake Rentals pay? | __@a3b=yellow Nothing__
- @a4 Is any customer missing? | __@a4b=yellow Nothing__
--- @py
# The best proof of value is __@ti3 cash__
timeline 0..10 pad=170
- @y0 1.6 December 31 ;; It owes $36,000
- @y1 6.6 __@y1b February 3__ ;; It pays $36,000
list plain
- @y2 See __@y2b how late__ each customer is
- @y3 See __@y3b who has paid__ since year-end
text @y4 Both test __@y4b* valuation__
--- @th
# 300 letters __@ti4=yellow still can't prove it__
[left 38]
image letter 1:1 w=480
[right]
list plain
- @h1 Every letter is about a customer // __@h1b on the list__
- @h2 Evidence for one claim // __@h2b* can't replace evidence for another__
```

Blue Lake Rentals bought some canoes, and it hasn't paid for them yet. We write to it, and [ti1] it writes back, straight to us. [b1] It says that it owes Kodiak [b2] $36,000, [b3] at December 31. [wp] So what did that letter [ti2] prove? [a1] Is the debt real? [a1b] Yes. [a2] Is it Kodiak's to keep? [a2b] Only partly. The customer knows whom it bought from, not whether Kodiak has pledged or sold the receivable to a bank. For rights, you still check loan and factoring agreements. [a3] Will Blue Lake pay? [a3b] The letter doesn't say. [a4] And is there a customer who's missing from Kodiak's list? [a4b] It can't tell you that, either. So a letter is strong for existence, and weak for the rest. [py] Then how do you test if they'll pay? [y0] At year-end, Blue Lake owes the money. [y1] And on [y1b] February 3, it pays all of it. [ti3] Cash is the best proof that you can get. [y2] So you look at [y2b] how late each customer is, [y3] and at [y3b] who has paid since year-end. [y4] That's how you test [y4b] valuation. [th] Now say that we send 300 letters, and all 300 come back with a yes. Is any customer missing? [ti4] You still don't know, [h1] because you only wrote to customers [h1b] who were on the list. [h2] Strong evidence for one claim [h2b] can't replace evidence for another.

## How do you find what isn't there? (miss)

```screen
# __@ti1 Every rent payment__ is right
[left 38]
image missing-month 1:1 w=490
[right]
big __@m0 Kodiak Corp.'s rent__ for the year
list plain
- @m1 In the books: __@m1b $66,000__
- @m2 We check it against // the landlord's bills: __@m2b all correct__
- @m3 So is the rent right?
--- @ls
# The lease says __@ti2 12 months__
blocks 12 ;; January | December
- @n1 green 11
table | Rent
- @n2 The lease: 12 months × $6,000 | __@n2b $72,000__
- @n3 In the books: 11 months | $66,000
- (total) @n4 Missing: December | __@n4b=yellow* $6,000__
--- @n5
# The books __@n5b=yellow won't show you__ what's missing
[left 38]
image ledger 1:1 w=480
[right]
list plain
- @n6 11 payments, and __@n6b all of them right__
- @n7 The lease told us __@n7b* about the 12th__
--- @ln
# Work out __@ti3* what should be there__
table A loan | Amount
- @i1 Interest expense | __@i1b $48,000__
- @i2 The bank charges | 6%
- @i3 So the loans should be about | __@i3b $800,000__
- @i4 On the balance sheet | $500,000
- (total) @i5 Where is the rest? | __@i5b=yellow* $300,000__
--- @jb
# A missing bill __@ti4 gets paid later__
[left 38]
image bills 1:1 w=470
[right]
list plain
- @j1 Look at what was paid __@j1b after year-end__
- @j2 Which of it was __@j2b owed in December__?
- @j3 That is __@j3b* completeness__, for payables
```

Completeness is the hard one, because you can't look at something that isn't there. Now, [m0] Kodiak rents its warehouse. [m1] Its books show [m1b] $66,000 of rent for the year. [m2] We check [ti1] every payment against the landlord's bills, and they're [m2b] all correct. [m3] So is the rent right? [ls] Now read the lease. It says $6,000 a month, for [ti2] 12 months. [n2] That's [n2b] $72,000. [n1] The books have 11 payments, [n3] or $66,000. [n4] So December [n4b] is missing. Nobody paid it, and nobody recorded it. [n5] And the books [n5b] won't show you that. [n6] You could check those 11 payments all day, and [n6b] they'd all be right. [n7] It was the lease that told us about [n7b] the 12th. So to find what's missing, [ln] work out [ti3] what should be there. It works for loans, too. [i1] Kodiak has [i1b] $48,000 of interest expense, [i2] and the bank charges 6%. [i3] That's a year's interest on [i3b] $800,000. [i4] But the balance sheet shows only $500,000. [i5] So where's the other [i5b] $300,000? There may be a loan that nobody recorded. [jb] And a missing bill usually [ti4] gets paid later. [j1] So look at what the company paid [j1b] after year-end, [j2] and ask how much of it was [j2b] already owed in December. [j3] That's [j3b] completeness, for payables.

## One machine, four tests (machine)

```screen
# A __@ti0 $500,000 machine__ that presses canoes
[left 34]
image canoe-machine 1:1 w=440
[right]
table What we do | What it tests
- @w1 Go and look at it | @x1 __@x1b* Existence__
- @w2 Read who owns it | @x2 __@x2b* Rights__
- @w3 Compare the cost with the invoice | @x3 __@x3b* Accuracy__
- @w4 Recompute the depreciation | @x4 __@x4b* Allocation__
--- @dp
# How long will it __@ti2 really last__?
[left 50]
columns h=400 $
- @d1 Over // 20 years | ((@d1b=black 25000))
- @d2 green Over // 8 years | ((@d2b 62500))
[right]
big Depreciation for the year
list plain
- @d3 In the books, __@d3b 20 years__
- @d4 It has always replaced machines // like this one __@d4b after 8__
- @d5 The machine is __@d5b=yellow* $37,500 too high__
--- @mt
# Right math, __@ti3=yellow* and the wrong answer__
[left 38]
image calculator-tape 1:1 w=450
[right]
list
- (v@o1) @o1 $500,000 ÷ 20 is __@o1b $25,000__
- (x@o2) @o2 The __@o2b=yellow 20__ is wrong
- (v@o3) @o3 Ask if __@o3b* each number makes sense__
```

Let's take one thing, and test everything about it. At the start of the year, Kodiak paid [ti0] $500,000 for a machine that presses canoes. [w1] Go into the factory, and look at it. [x1] That's [x1b] existence. [w2] Read the papers that say who owns it. [x2] That's [x2b] rights. [w3] Compare the cost with the invoice. [x3] That's [x3b] accuracy. [w4] And work out the depreciation again. [x4] That's [x4b] allocation. The first three are fine. The fourth one isn't. [dp] [d3] The books spread the cost [d3b] over 20 years, with nothing left at the end. [d1] That's [d1b] $25,000 a year. [d4] But Kodiak has always replaced machines like this one [d4b] after 8 years. So how long will it [ti2] really last? [d2] Over 8 years, it's [d2b] $62,500. [d5] So the expense is too low, and the machine is [d5b] $37,500 too high on the balance sheet. [mt] And see what happened here. [o1] $500,000 divided by 20 [o1b] really is $25,000. The math is right, [ti3] and the answer is wrong, [o2] because [o2b] the 20 is wrong. So don't only do the math again. [o3] Ask if the numbers that go into it [o3b] make sense.

## The right period, and the right account (dates)

```screen
# For cutoff, test the days __@ti1* around year-end__
table Shipping paper | It left on | In the books on
- @d1 No. 311 | December 30 | @n1 __@n1b December 30__
- @d1+0.6 No. 312 | December 31 | @n2 __@n2b December 31__
- @d2 No. 313 | __@n3b January 2__ | @n4 __@n4b=yellow* December 31__
--- @rp
# For classification, __@ti2* read the big invoices__
[left 56]
doc Repairs expense ;; Kodiak Corp., Year 2
- @r1 Oil | $1,200
- @r2 New belts | 900
- @r3 "Work on machine" | __@r3b=yellow 45,000__
[right]
note @r4 The invoice says ;; A second machine. // It is __@r4b equipment__, // and not a repair
```

For cutoff, the risk is in [ti1] the few days around year-end. So take [d1] the last few shipping papers of the year, [d2] and the first few of the next one, and compare each date with the books. [n1] The first one left on December 30, and it's in the books [n1b] on December 30. That's fine. [n2] The next one is fine, [n2b] too. But this one left [n3b] on January 2, [n4] and it's in the books [n4b] on December 31. That's a cutoff mistake. [rp] For classification, [ti2] read the invoices behind the big entries, and the strange ones. Here's Kodiak's repairs expense. [r1] There's some oil, [r2] and some new belts. [r3] And then there's one for [r3b] $45,000. [r4] We read the invoice, and it isn't a repair. Kodiak bought a second machine, so it should be [r4b] in equipment.

## The notes need tests, too (notes)

```screen
# Three tests __@ti1 for the notes__
[left 36]
image notes-check 1:1 w=460
[right]
table What we do | What it tests
- @t1 Work out the loan payments again | @u1 __@u1b* Accuracy__
- @t2 Read the board's minutes | @u2 __@u2b* Completeness__
- @t3 Read the notes as an outsider | @u3 __@u3b* Presentation__
--- @mi
# The hard one is __@ti2* what isn't there__
[left 40]
image board 3:2 w=560
[right]
big __@o0 The board's minutes__, November
list plain
- @o1 They agreed to buy // __@o1b $2 million of wood__ next year
- @o2 The notes __@o2b=yellow do not mention it__
```

The notes make claims, too, so [ti1] they need tests. One note shows what Kodiak has to pay on its loans in each of the next five years. [t1] We work it out again from the loan agreements. [u1] That's [u1b] accuracy. [t2] We read the minutes, which are the record of the board's meetings. [u2] That's [u2b] completeness. [t3] And we read the notes the way that an outsider would. [u3] If they're true, and nobody can follow them, that's [u3b] presentation. [mi] The hard one is [ti2] completeness, because a note that isn't there won't ask you any questions. So look at what [o0] the minutes say. [o1] In November, the board agreed to buy [o1b] $2 million of wood next year. [o2] And the notes [o2b] don't mention it.

## Six tests, one after another (six)

```screen
# What does each one __@ti1 mainly test__?
cards h=230
- @a1 ![postbox] Write to // the customers ;; @z1! __@z1b* Existence__
- @a2 ![bills] Look at bills // paid in January ;; @z2! __@z2b* Completeness__
- @a3 ![deed] Read the deed // to a building ;; @z3! __@z3b* Rights__
--- @a0
# And __@ti2 these three__?
cards h=230
- @a4 ![calculator-tape] Work out // the interest again ;; @z4! __@z4b* Accuracy__
- @a5 ![aging-piles] See who is late, // and who has paid ;; @z5! __@z5b* Valuation__
- @a6 ![shipping-log] Compare // shipping dates ;; @z6! __@z6b* Cutoff__
small @a4 The names are the AICPA's under GAAS
```

Now let's take six tests, one after another. For each one, [ti1] what does it mainly test? [a1] We write to the customers. [z1] That's [z1b] existence. [a2] We look at the bills that were paid in January. [z2] That's [z2b] completeness, for payables. [a3] We read the deed to a building. [z3] That's [z3b] rights. [a0] And [ti2] three more. [a4] We work out the interest again. [z4] That's [z4b] accuracy. [a5] We see which customers are late, and who has paid since. [z5] That's [z5b] valuation. [a6] And we compare shipping dates with the dates in the books. [z6] That's [z6b] cutoff.

## What does this test prove? (recap)

```screen
# When you hear __@ti1 what the auditor did__
recap
- @r1 :bell: Before any test | Pick the __@r1b* relevant__ claims
- @r2 :book-text: It starts in the books | __@r2b* Existence__, or __@r2c* occurrence__
- @r3 :files: It starts outside the books | __@r3b* Completeness__
- @r4 :key-round: Deeds, titles, and agreements | __@r4b* Rights and obligations__
- @r5 :calculator: Math, late customers, later cash | __@r5b* Accuracy, or valuation__
- @r6 :flashlight: Good evidence for one claim | __@r6b=yellow* Can't replace another__
```

So when you hear [ti1] what the auditor did, here's how to name the claim. [r1] Before any test, pick the claims that are [r1b] relevant. [r2] If a test starts in the books, it asks what's real. That's [r2b] existence, or [r2c] occurrence. [r3] If it starts outside the books, it asks what's missing. That's [r3b] completeness. [r4] Deeds, titles, and agreements are for [r4b] rights and obligations. [r5] Doing the math again is accuracy, and looking at late customers and later cash is valuation. For a balance, they're [r5b] parts of one claim. [r6] And good evidence for one claim [r6b] can't replace evidence for another.

## Where to go next (outro)

So the next time that somebody says, "We tested it," ask them which claim they tested. [links] The full chapter is free on cpabear.com, along with practice questions on all of these tests. [next] In the next video, there's a sale in the last days of the year, and the papers behind it don't agree. Somebody has an easy explanation, and we'll see why it's so tempting to believe it. [date] See you there.
