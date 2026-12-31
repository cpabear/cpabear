---
number: 12.3
title: Simulation: review a // draft Form 4797
subtitle: Two sellers, five sales, and two software messages
bear: laptop
strip: His building | His scanner | The corporation | Proof
links: This simulation, more like it, and the chapter
---

## A draft with nothing coming back (hook)

```screen
[left 50]
doc Fixed asset ledger ;; Desmond's 3D scanner
- @c Cost, 2025 | 95,000
- @d Bonus depreciation | (95,000)
- (total) @b Tax basis | 0
[right]
doc Draft Form 4797 ;; Desmond Achebe, 2026
- @s Gain on the $70,000 sale | 70,000
- (hl@o+0.8) @o Ordinary income | 0
- Section 1231 gain | 70,000
[full]
text @q He deducted all of it, and in this draft, ==@q+2 none of it comes back==
```

This is a draft {Form 4797|Form forty-seven ninety-seven}, for Desmond Achebe, and for a corporation that he owns. Look at just one of the sales. [c] Desmond bought a 3D scanner for $95,000. [d] He deducted the whole thing in the first year, [b] so his basis is zero. [s] Then he sold it for $70,000, and that's a gain of $70,000. [o] And the draft says that none of it is ordinary income. [q] After the last video, that should bother you. He got the full deduction, and nothing comes back. [title] So you're the reviewer. We'll work the whole simulation, and at the end, there's a quick way to prove that you didn't lose any of the gain.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,228,940,1404 ;; 1
- @colb (until@colc) box 1064,1090,360,586 ;; 2
- @colc box 1424,1090,400,586 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What the draft says
- @colc Column C ;; Yours, and 0 is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top are three exhibits: the fixed asset ledger, the closing statements, and the draft. [open] Click one, and it opens beside the task. Scroll down in the draft, because the software messages and a note from the staff accountant are at the bottom. [colb] In the table, column B is what the draft says. [colc] Column C is yours. There are seven lines, and then two short questions below them.

## What each exhibit is for (plan)

```screen
# Start with the documents, not with the draft
[left 68]
table Exhibit | What it gives you
- @p1 Fixed asset ledger | Cost, depreciation, and tax basis
- @p2 Closing statements | The price, and the buyer
- @p3 Draft Form 4797 | A claim to test
text @who There are two sellers: ==@who+1.4 a person, and a C corporation==
[right]
image depreciation-recapture-bars 1:1 w=360
```

Here's what each one is for. [p1] The ledger gives you the cost, the depreciation, and the tax basis. [p2] The closing statements give you the price, and they tell you about the buyers. [p3] And the draft is a claim. The staff note explains why some of the lines look the way they do, but a reason can be wrong, too. [who] One more thing before you start. There are two sellers here. Desmond is a person, and Achebe Metalworks is a C corporation. The rules for a building are different for each of them, so keep track of who sold what.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image qsbs-exclusion-shield 1:1 w=280
```

Now try it yourself. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and fill in every cell before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Five gains (gains)

```screen
# Every gain in the draft is the right amount
table | Price | Tax basis | Gain
- @g1 Desmond's office building | $760,000 | $432,000 | @g1b $328,000
- @g2 The land under it | 150,000 | 110,000 | @g2b 40,000
- @g3 Desmond's scanner | 70,000 | 0 | @g3b 70,000
- @g4 The corporation's factory | 1,070,000 | 750,000 | @g4b 320,000
- @g5 The corporation's machine | 200,000 | 90,000 | @g5b 110,000
- (total) @g6 Total gain | | | @g6b $868,000
--- @clear
# Three questions to clear first
[left 68]
table Question | Here
- @c1 Was it held for more than a year? | @c1b Yes, all five
- @c2 Is any buyer related to the seller? | @c2b No
- @c3 Any Section 1231 losses from earlier years? | @c3b None
text @c4 So what is left is ==@c4+0.8 recapture==
[right]
image obbba-cost-recovery-flow 1:1 w=360
```

Welcome back. Start with the five sales, and get the gain on each one. [g1] The office building sold for $760,000, and the basis is $432,000. [g1b] So that's $328,000 of gain. [g2] The land under it [g2b] is $40,000. [g3] The scanner [g3b] is $70,000. [g4] The corporation's factory [g4b] is $320,000, [g5] and its machine [g5b] is $110,000. [g6] [g6b] All together, it's $868,000. Remember that one. Now check those against the draft, and they all agree. So the amounts are fine. What's wrong is the kind of gain. [clear] Before you sort that out, clear three questions. [c1] Was everything held for more than a year? [c1b] Yes. [c2] Is any buyer related to the seller? [c2b] The closing statements say no. [c3] And are there old {Section 1231|Section twelve thirty-one} losses to look back at? [c3b] The task says there aren't. [c4] So the only thing left to work on is recapture.

## Desmond's office building (building)

```screen
strip 1
# The 25% rate stops at the depreciation
stack max=328 Gain on the office building: $328,000
- @dep green 192 $192,000 ;; From depreciation
- @gro gray 136 $136,000 ;; Above the cost
table tight | Draft | Corrected
- @r1 Section 1250 ordinary income | 0 | @a1! 0
- @r2 Unrecaptured Section 1250 gain | 328,000 | @a2! **192,000**
--- @low
strip 1
# The rest goes with the land
[left 70]
table Section 1231 gain at 0%, 15%, or 20% | Draft | Corrected
- @l1 Land | 40,000 | 40,000
- @l2 Office building, above the cost | 0 | @l2b! 136,000
- (total) @l3 Total | 40,000 | @l3b! ==@l3b+0.5 176,000==
[right]
image marked-return 1:1 w=340
```

Start with Desmond's office building. [r1] The first line is ordinary income, and the draft says zero. Check it anyway. The ledger says straight-line, so there's nothing extra to take back, [a1] and zero is right. [r2] The next line is the gain that's taxed at up to 25%, and by the way, 25% is the answer to one of the two short questions. The draft put the whole gain there. The staff note says it's because the building was depreciated. But that isn't enough. [dep] The 25% is only for the part that came from the depreciation, and Desmond took $192,000. [gro] The other $136,000 is above what he paid for the building, so it's growth. [a2] This line should be $192,000. [low] So where does the growth go? It goes to the next line, with the land. [l1] The land's $40,000 was already there, and nobody depreciates land, so none of that is taxed at 25%. [l2] Now add the growth on the building, [l2b] $136,000. [l3] And the total [l3b] is $176,000. The draft had most of that at the wrong rate.

## Desmond's scanner (scanner)

```screen
strip 2
# Bonus depreciation comes back, too
[left 70]
stack max=95 Depreciation on the scanner: $95,000
- @back green 70 $70,000 ;; Comes back as ordinary income
- @keep gray 25 $25,000 ;; Real loss in value
table tight | Draft | Corrected
- @r1 Section 1245 ordinary income | 0 | @a1! **70,000**
- @r2 Section 1231 gain | 70,000 | @a2! **0**
[right]
image land-deal 1:1 w=340
```

Next is the scanner. [r1] The draft has nothing as ordinary income, [r2] and all $70,000 as {Section 1231|Section twelve thirty-one} gain. So put your two numbers side by side. The depreciation is $95,000, and the gain is $70,000. The gain is smaller, [back] so all $70,000 comes back as ordinary income. [keep] The other $25,000 doesn't, because the scanner really did lose that much. So why did the draft say zero? The staff note says that bonus depreciation isn't regular depreciation. That's true, and it doesn't matter. For equipment, all of the depreciation counts. [a1] So ordinary income is $70,000, [a2] and the {Section 1231|Section twelve thirty-one} gain is zero. That second one isn't a cell you fill in, but you'd have to fix it on the return.

## The corporation (corp)

```screen
strip 3
# The same kind of building, with a different seller
table | Desmond's office | The corporation's factory
- @s2 Depreciation | $192,000 | $420,000
- @s3 Gain | 328,000 | 320,000
- @s4 The smaller one | $192,000 | ==@s4+4 $320,000==
- @s5 What happens to it | Up to 25% | @s6 20% is ordinary
--- @fac
strip 3
# So 20% of the gain is ordinary
stack max=320 Gain on the factory building: $320,000
- @f1 green 64 $64,000 ;; 20%, ordinary
- @f2 gray 256 $256,000 ;; Section 1231 gain
table tight | Draft | Corrected
- @r1 Section 291 ordinary income | 0 | @a1! **64,000**
- @r2 Section 1231 gain | 320,000 | @a2! **256,000**
--- @cnc
strip 3
# Some lines are right, so leave them alone
table The corporation's machine | Amount
- @m1 Depreciation | 150,000
- @m2 Gain | 110,000
- @m3 Ordinary income, the smaller one | ==@m3+0.8 110,000==
text @m4 The draft says 110,000, too
```

Now the corporation. It sold a factory building, and that was depreciated straight-line, just like Desmond's office. So look at the two of them side by side. [s2] The factory's depreciation is $420,000, [s3] and its gain is $320,000. [s4] For Desmond, the depreciation was the smaller number. Here, it's the gain, because the factory sold for less than it cost. [s5] And the rule is different, too. Desmond's part is taxed at up to 25%. [s6] A C corporation uses {Section 291|Section two ninety-one}, and that makes 20% of the smaller number ordinary. [fac] So take 20% of $320,000, [f1] and that's $64,000. [f2] The other $256,000 is still {Section 1231|Section twelve thirty-one} gain. [r1] The draft had zero on the first line, [a1] and it should be $64,000. [r2] That brings the next line down [a2] to $256,000. [cnc] The last line is the corporation's machine. [m1] It took $150,000 of depreciation, [m2] and the gain is $110,000. [m3] The smaller one is the gain, so it's all ordinary. [m4] And that's what the draft has. When a line is right, leave it alone.

## The messages (messages)

```screen
strip 3
# Work every message, then look past them
shot messages.png w=1680
- @m1 (until@m2) fill 333,20,1290,42 ;; none
- @m1 (until@m2) fill 30,63,426,42 ;; none
- @m2 (until@n1) fill 458,63,1186,42 ;; none
- @n1 (until@m3) fill 190,138,1480,42 ;; none
- @n1 (until@m3) fill 30,182,1364,42 ;; none
table tight What you found | How you found it
- @m1 The scanner is ordinary | Message 1
- @m2 The factory needs its 20% | Message 2
- @m3 $136,000 is not 25% gain | ==@m3+3 No message at all==
```

Now go back to the messages at the bottom of the draft. [m1] The first one says to confirm recapture on the scanner. You did, and the draft was wrong. [m2] The second one says that a corporation sold a building with no {Section 291|Section two ninety-one} amount. That's the other short question under the table: how do you clear it? You enter the 20% of ordinary income. [n1] Then there's the staff note. It gives two reasons, and neither one held up. [m3] But look at what isn't here. No message warned you about the $136,000 that was at the wrong rate. The software didn't notice. So when all the messages are gone, you're still not done.

## Prove it (check)

```screen
strip done 4 @same Agrees at $868,000
# The kind of gain changed, and the total did not
[left 70]
table Both returns together | Draft | Corrected
- @p1 Ordinary income | $110,000 | @p1b $244,000
- @p2 Taxed at 25% or less | 328,000 | @p2b 192,000
- @p3 Other Section 1231 gain | 430,000 | @p3b 432,000
- (total) @p4 Total gain | $868,000 | ==@same $868,000==
[right]
image phonecall 1:1 w=340
```

Here's the way to prove it. You moved gains from one line to another, but you never changed a price or a basis. So the total can't change. [p1] Ordinary income was $110,000, and now, with the scanner and the factory, [p1b] it's $244,000. [p2] The 25% part went from $328,000 [p2b] down to $192,000. [p3] And the rest of the {Section 1231|Section twelve thirty-one} gain [p3b] is $432,000. [p4] Add up the draft, and you get $868,000. Now add up yours, [same] and it's $868,000 again. That doesn't prove that every line is right. But if the two totals were different, you'd know that you'd dropped something.

## The habits to keep (recap)

```screen
# Five habits for a draft Form 4797
[left 66]
recap
- @r1 Get the gains first | @r1b Price, less tax basis
- @r2 Ask who the seller is | @r2b A person, or a C corporation
- @r3 Count all of the depreciation | @r3b Bonus, too
- @r4 Use the smaller number | @r4b The gain, or the depreciation
- @r5 Look past the messages | @r5b The $136,000 had none
[right]
image farmtruck 1:1 w=360
```

So here's what to take to the next one. [r1] Get the gains first, [r1b] from the price and the tax basis. [r2] Ask who the seller is, [r2b] because a corporation's building has its own rule. [r3] Count all of the depreciation, [r3b] however fast it was. [r4] Use the smaller number, [r4b] the gain or the depreciation. [r5] And work every message, [r5b] but don't stop there.

## Where to go next (outro)

That's one whole simulation. [links] It's free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, the buyer pays over several years, so we'll work out how much of the gain goes in each year. [date] See you there.
