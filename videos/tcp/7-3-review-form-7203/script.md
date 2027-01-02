---
number: 7.3
title: Review a shareholder's // Form 7203
subtitle: Every number is real, and the answer is wrong
bear: checklist
voice: Brendon
spoken: shine
links: Review Exercise: Basis Schedules: the chapter and a simulation
---

## A form that adds up (hook)

```screen
# Form 7203 tracks __@ti1 a shareholder's basis__
[left 38]
image form 1:1 w=450
[right]
big @h1 For the owner of // __@h1b an S corporation__
list
- @h2 Losses are deductible only // __@h2b up to that basis__
- @h3 So a wrong basis means // __@h3b=yellow a wrong tax return__
--- @dr
# The draft uses up __@ti2 his stock basis__
[left 38]
image notes-check 1:1 w=450
[right]
doc Draft, Part I ;; Seth's stock basis
- @a1 Cash he put in | $20,000
- @a2 Gain on a lot | 15,000
- @a3 Loss | (35,000)
- @a4 Left for distributions | __@a4b $0__
- @a5 Distributions, all gain | __@a5b=yellow $15,000__
--- @dd
# It uses his debt basis for __@ti3 the rest of the loss__
[left 38]
image two-debts 1:1 w=450
[right]
doc Draft, Part II ;; Seth's debt basis
- @b1 His note from Bruin Corp. | $30,000
- @b2 A bank loan that he guaranteed | 40,000
- @b3 Loss | (15,000)
- @b4 December 31 | __@b4b $55,000__
--- @off
# It all adds up, and __@ti4=yellow* it is wrong__
table The loss Seth can deduct | Amount
- @o1 The draft | __@o1b $50,000__
- @o2 After a review | ((@o2b $13,000))
- (total) @o3 Too much | __@o3b=yellow $37,000__
```

Form 7203 tracks [ti1] a shareholder's basis in [h1] [h1b] an S corporation. Basis is what the owner has invested, for tax purposes, [h2] and losses are deductible only [h2b] up to that amount. [h3] So if the basis is wrong, [h3b] the tax return is wrong. Here's a draft to review. [dr] Seth owns all of Bruin Corp., and somebody on your staff worked out [ti2] his stock basis for the year. [a1] He put in some cash, [a2] and Bruin had a gain on a lot. [a3] Then part of Bruin's loss takes all of it, [a4] and [a4b] nothing's left. [a5] So what Bruin paid out to him is [a5b] all gain. [dd] Next is his debt basis, which comes from lending money to the company. [b1] The draft has a note, [b2] and a bank loan. [b3] They cover [ti3] the rest of the loss, [b4] and [b4b] $55,000 is left. [off] Every number on it came from a real piece of paper. It all adds up, and [ti4] it's wrong. [o1] It lets Seth deduct [o1b] $50,000. [o2] He should get [o2b] $13,000. [o3] That's [o3b] $37,000 too much. [title] In this video, you're the reviewer. You'll go back to the papers, and find five mistakes: [order] one in the order, [lot] one in the distributions, [fine] one that's missing, [note bank] and two in the loans.

## Three checks (plan)

```screen
# __@ti1 Three checks__ for any basis schedule
[left 38]
image analysis-review-list 1:1 w=450
[right]
list numbers
- @p1 Does each line __@p1b match its paper__?
- @p2 Are the lines in __@p2b the right order__?
- @p3 Does it start where // __@p3b last year ended__?
--- @who
# The form goes with __@ti2 the shareholder's own return__
table Seth attaches it in a year when he | In 2026
- @w1 Claims a loss from the company | __@y1 Yes__
- @w2 Gets a distribution that is not a dividend | __@y2 Yes__
- @w3 Sells some of his stock | __@y3=black No__
- @w4 Is paid back on a loan to the company | __@y4=black No__
```

Somebody else built this schedule, so you need a way to check it. Use [ti1] three checks. [p1] First, does each line [p1b] match its paper? [p2] Second, are the lines in [p2b] the right order? [p3] And third, does the year start where [p3b] last year ended? That's the one that people forget. [who] And whose form is it? It isn't Bruin's. It goes with [ti2] Seth's own return, in any year when he does one of four things. [w1] He claims a loss from the company, [y1] and this year he does. [w2] He gets a distribution that isn't a dividend, [y2] and he did. [w3] He sells some of his stock. [y3] He didn't. [w4] Or the company pays him back on a loan, [y4] and it hasn't. In other years, he still has to keep track of his basis.

## The order (order)

```screen
# __@ti1 Distributions__ come before losses
table Step | The draft's order | The form's order
- @d1 1 | @d1a Income | @f1 Income
- @d2 2 | @d2a __@d2b=yellow Losses__ | @f2 __@f2b Distributions__
- @d3 3 | @d3a Distributions | @f3 __@f3b Expenses nobody can deduct__
- @d4 4 | | @f4 __@f4b Losses__
--- @room
# So is there __@ti2 really a gain__?
stack max=35000 The draft: __@x0 $35,000__ of basis
- @x1 (hatch) 35000 $35,000 ;; The loss takes all of it
stack max=35000 The form's order
- @x2 green 15000 __@x2b $15,000__ ;; Distributions
- @x3 gray 20000 __@x3b $20,000__ ;; Still there
--- @dv
# Could they be __@ti3 a dividend__?
buckets h=230
- @v1 ![new-chest] __@v1b Always an S corporation__
  - @v2 No old earnings, // so __@v2b no dividend__
- @v3 ![old-chest] __@v3b Once a C corporation__
  - @v4 Look for old earnings // that could be __@v4b=yellow a dividend__
```

Start with the order, because it changes everything under it. [d1] The draft does [d1a] income, [d2] [d2a] then losses, [d3] [d3a] then distributions. [d2b] The loss is too early. Look at the form. [f1] Income goes first. [f2] Then [f2b] distributions. [f3] Then [f3b] expenses that nobody can deduct, like a fine. [d4] [f4] And [f4b] losses go last. [room] It's a good order for Seth. His cash and the lot's gain give him [x0] $35,000 of basis. [x1] In the draft, the loss takes all of it, so the money that came out looks like a gain. Put [ti1] the distributions first. [x2] The draft has [x2b] $15,000 of them, [x3] and there'd still be [x3b] $20,000 left. So maybe there's [ti2] no gain at all. [dv] Could the distributions be [ti3] a dividend? [v1] Bruin has [v1b] always been an S corporation. [v2] It has no old earnings, so there's [v2b] no dividend. [v3] If it had [v3b] once been a C corporation, [v4] you'd look for old earnings, because some of the money could be [v4b] a dividend.

## The lot (lot)

```screen
# __@ti0 Seth received__ cash __@ti1 and a lot__
[left 38]
image empty-lot 4:3 w=500
[right]
doc Statement with his K-1 ;; What Bruin Corp. gave him
- @s1 Cash | __@s1b $5,000__
- @s2 The lot, what it is worth | __@s2b $25,000__
- @s3 The lot, the company's basis | __@s3b $10,000__
--- @dist
# The lot leaves at __@ti2 what it is worth__
table Distributions | The draft | Corrected
- @t1 Cash | @t1a $5,000 | @t1b $5,000
- @t2 The lot | @t2a __@t2c=yellow 10,000__ | @t2b __@t2d 25,000__
- (total) @t3 Total | @t3a __@t3d $15,000__ | @t3b ((@t3c $30,000))
text @ok Under his __@ok2 $35,000__ of basis, so there is __@ok3* no gain__
--- @why
# The gain went in, so __@ti3 the whole value__ comes out
stack max=25000 The lot is worth __@v0 $25,000__
- @v1 gray 10000 __@v1b $10,000__ ;; Bruin Corp.'s basis
- @v2 green 15000 __@v2b $15,000__ ;; Gain, already in Seth's basis
text @v3 Seth's own basis in the lot: __@v3b $25,000__
```

Next, [ti0] what did Seth receive? Pull the statement that came with his Schedule K-1. [s1] He got [s1b] $5,000 in cash, [s2] and he got [ti1] a lot that Bruin used to own. It's worth [s2b] $25,000, [s3] and Bruin's basis in it was [s3b] $10,000. [dist] [t1] The cash is right, [t1a] [t1b] in both columns. [t2] But for the lot, [t2a] the draft used [t2c] Bruin's basis, $10,000. [t2b] What leaves is [ti2] the lot's value, [t2d] $25,000. [t3] [t3a] So they aren't [t3d] $15,000. [t3b] They're [t3c] $30,000. [ok] That's still under his [ok2] $35,000 of basis, so [ok3] the gain on the draft is gone. [why] Why the value? When a company hands over a lot that's [v0] worth $25,000, [v1] and its basis is [v1b] $10,000, [v2] it has a gain of [v2b] $15,000. That gain has already gone up into Seth's basis, so [ti3] the whole value has to come out. [v3] And his own basis in the lot is its value, too, [v3b] $25,000.

## The fine (fine)

```screen
# Build his stock basis again, __@ti1 in the right order__
[left 66]
table Stock basis | Amount
- @u0 From last year's form | __@u0b $0__
- @u1 Cash he put in | __@u1b 20,000__
- @u2 Gain on the lot | __@u2b 15,000__
- @u3 Distributions | __@u3b (30,000)__
- (total) @u4 Left, so far | ((@u4b=black $5,000))
[right]
image calculator-tape 1:1 w=340
--- @k1
# One item on the K-1 is __@ti2=yellow not on the draft__
[left 38]
image fine-notice 1:1 w=450
[right]
table Stock basis | Amount
- @m1 Left, so far | __@m1b $5,000__
- @m2 __@m2c Fine paid to the city__ | __@m2b (2,000)__
- (total) @m3 Left for the loss | ((@m3b $3,000))
--- @down
# Go __@ti3 down the K-1__, and look for each item
[left 38]
image marked-return 1:1 w=450
[right]
list plain
- @j1 From the draft to the K-1: // you find what is __@j1b wrong__
- @j2 From the K-1 to the draft: // you find what is __@j2b* missing__
```

Now build it again, [ti1] in the right order. [u0] Last year's form ended at [u0b] zero, so the start is right. [u1] Seth put in [u1b] $20,000 of cash, and the bank has a record of it. [u2] Add the [u2b] $15,000 gain. [u3] Take out the [u3b] $30,000. [u4] That leaves [u4b] $5,000, so far. [k1] Now look at the K-1 once more. In box 16, there's [m2] a fine from the city, and it's [ti2] not on the draft anywhere. Maybe somebody thought that it doesn't matter, because nobody can deduct a fine. But [m2c] the money's gone, so the basis goes, too. [m1] From [m1b] $5,000, take off [m2b] $2,000, [m3] and [m3b] $3,000 is left for the loss. [down] An item that's missing is harder to see than one that's wrong. [j1] If you go from the draft to the K-1, you'll find what's [j1b] wrong. [j2] To find what's [j2b] missing, go the other way. Start [ti3] at the K-1, and look for each item on the draft.

## His own note (note)

```screen
# The draft starts with __@ti1 the whole note__
[left 62]
stack max=30000 Bruin Corp. owes Seth __@n0 $30,000__
- @n1 gray 30000 __@n1b $30,000__ ;; Debt basis on the draft
text @n2 The loan: two years ago, // from __@n2b his own money__
[right]
image own-pocket-first 1:1 w=400
--- @last
# Last year's loss __@ti2=yellow already used__ most of it
stack max=30000 Bruin Corp. still owes Seth __@q0 $30,000__
- @q1 (hatch) 20000 __@q1b $20,000__ ;; Used by last year's loss
- @q2 green 10000 __@q2b* $10,000__ ;; Debt basis on January 1
text @q3 Start at $30,000, and he would deduct // __@q3b=yellow the same $20,000 twice__
--- @two
# You need __@ti3 two papers__ for this one line
buckets h=230
- @g1 ![loan] __@g1b The note__
  - @g2 What Bruin Corp. // __@g2b owes him__
- @g3 ![old-folder] __@g3b Last year's Form 7203__
  - @g4 What basis // __@g4b he has left__
```

Now go to the loans. [n2] Two years ago, Seth lent Bruin some of [n2b] his own money. There's a written note, [n0] for $30,000. [n1] And the draft starts with [ti1] [n1b] all of it. Why is that wrong? That's the third check. [last] Look at how last year ended. [q0] Bruin still owes him the full $30,000. [q1] But last year's loss was bigger than his stock basis, so it [ti2] used [q1b] $20,000 of his debt basis, too. [q2] He has [q2b] $10,000 left. [q3] If you start again at $30,000, he deducts [q3b] the same $20,000 twice. [two] So you need [ti3] two papers for this one line. [g1] [g1b] The note [g2] tells you what Bruin [g2b] owes him. [g3] [g3b] Last year's Form 7203 [g4] tells you what basis [g4b] he has left.

## The bank's loan (bank)

```screen
# __@ti1 Who does Bruin Corp. owe__?
svg h=360
<g data-at="k1" data-fx="fade"><icon name="landmark" x="140" y="66" size="84" /><text x="140" y="230" text-anchor="middle" font-weight="500">Bank</text></g>
<g data-at="k2" data-fx="fade"><icon name="factory" x="780" y="66" size="84" /><text x="780" y="230" text-anchor="middle" font-weight="500">Bruin Corp.</text></g>
<g data-at="k3" data-fx="fade"><icon name="user" x="1420" y="66" size="84" /><text x="1420" y="230" text-anchor="middle" font-weight="500">Seth</text></g>
<road y="108" from="240" to="680" around="460" data-at="k2" />
<g data-at="k2+0.4" data-fx="fade"><icon name="banknote" x="460" y="76" size="64" /></g><text x="460" y="230" text-anchor="middle" style="font-size:36px;fill:var(--quiet)" data-at="k2+0.4" hl="k2b">$40,000 loan</text>
<road y="108" from="1320" to="880" around="1100" data-at="k4" class="green" />
<g data-at="k4+0.4" data-fx="fade"><icon name="banknote" x="1100" y="76" size="64" /></g><text x="1100" y="230" text-anchor="middle" style="font-size:36px;fill:var(--quiet)" data-at="k4+0.4" hl="k4b">$30,000 note</text>
<text x="460" y="326" text-anchor="middle" data-at="k5" hl="k5">No basis for Seth</text>
<text x="1100" y="326" text-anchor="middle" font-weight="500" data-at="k6" hl="k6">Debt basis</text>
--- @cnt
# __@ti2=yellow A guarantee__ is not a loan from Seth
buckets h=230
- @z1 ![shareholder-term-loan] __@z1b He pays the bank__
  - @z2 If the company cannot pay, // __@z2b what he pays__ counts
- @z3 ![friend-loan] __@z3b He lends it himself__
  - @z4 He borrows the money, // and __@z4b lends it to Bruin Corp.__
```

One more line. The draft has another $40,000 of debt basis, from a bank loan. [k1] So read the loan agreement, and ask [ti1] one question: who does Bruin owe? [k2] The bank lent [k2b] $40,000 to Bruin, so Bruin owes the bank. [k3] Seth only signed a guarantee. [k4] [k4b] His own note is different. He handed over his own money, and Bruin owes him. [k5] So the bank's loan gives him no basis, [k6] and the note does. Take out the whole $40,000. [cnt] [ti2] A guarantee isn't a loan. What would count? [z1] If Bruin stopped paying, and Seth [z1b] paid the bank, [z2] he'd get basis for [z2b] what he paid. [z3] Or he could have [z3b] made the loan himself. [z4] He borrows the money, and then [z4b] he lends it to Bruin. Now Bruin owes him.

## Put it back together (fixed)

```screen
# He can deduct __@ti1 $13,000__ this year
eq @l1 __@l1b $3,000__ of stock | @l2 + __@l2b $10,000__ of debt | @l2c = ((@l2d $13,000))
stack max=50000 Bruin Corp.'s loss: __@l0 $50,000__
- @l3 green 13000 __@l3b $13,000__ ;; Allowed by basis
- @l4 (hatch) 37000 __@l4b $37,000__ ;; Carried forward
--- @mix
# What if there were __@ti2 two kinds of loss__?
table Bruin Corp.'s losses | Loss | Share | Allowed
- @i1 From the business | __@i1b $40,000__ | @i1c __@i1d 80%__ | @i1e __@i1f $10,400__
- @i2 On a truck it sold | __@i2b 10,000__ | @i2c __@i2d 20%__ | @i2e __@i2f 2,600__
- (total) @i3 Total | $50,000 | 100% | __@i3b $13,000__
--- @ret
# Follow it to __@ti3 the tax return__
table Seth's 2026 | The draft | Corrected
- @r1 Loss allowed by basis | @r1a $50,000 | @r1b __@r1c $13,000__
- @r2 Gain on distributions | @r2a 15,000 | @r2b __@r2c 0__
- @r3 Loss carried to 2027 | @r3a 0 | @r3b __@r3c 37,000__
- @r4 Debt basis, December 31 | @r4a 55,000 | @r4b __@r4c 0__
--- @r5
# Next year, __@ti4=yellow a payment on the note__ is a gain
buckets h=230
- @e1 ![loan] __@e1b With a written note__
  - @e2 It is __@e2b a capital gain__
- @e3 ![wallet] __@e3b With no written note__
  - @e4 It is __@e4b ordinary income__
text @e0 He is owed __@e0b $30,000__, and his basis in it is __@e0c $0__
```

So how much of the loss does Seth get? [l1] [l1b] $3,000 against his stock, [l2] and [l2b] $10,000 against the note. [l2c] That's [ti1] [l2d] $13,000. [l0] Bruin lost $50,000. [l3] So [l3b] $13,000 is allowed now, [l4] and the other [l4b] $37,000 waits until he has basis again. [mix] Bruin's loss was all from its business. But what if there had been [ti2] two kinds? [i1] Say that [i1b] $40,000 was from the business, [i2] and [i2b] $10,000 was on a truck it sold. Then each kind gets its share of the basis. [i1c] The business loss is [i1d] 80% of the total, [i1e] so it gets 80% of the $13,000, or [i1f] $10,400. [i2c] The truck gets [i2d] 20%, [i2e] or [i2f] $2,600. [i3] That's [i3b] $13,000 again. [ret] A review isn't done until you've followed it to [ti3] the tax return. [r1] The loss goes from [r1a] $50,000 [r1b] to [r1c] $13,000, and it still has to get past the at-risk and passive rules. [r2] The [r2a] $15,000 gain [r2b] [r2c] goes away. [r3] [r3a] The draft had no carryforward, [r3b] and now there's [r3c] $37,000. [r4] And his debt basis doesn't end at [r4a] $55,000. [r4b] It ends at [r4c] zero. [r5] So leave a note in the file. [e0] Bruin still owes him [e0b] $30,000, and he has [e0c] no basis in it. If Bruin pays him back before new income restores that basis, [ti4] every dollar is a gain. [e1] [e1b] With a written note, [e2] it's [e2b] a capital gain. [e3] [e3b] Without one, [e4] it's usually [e4b] ordinary income.

## The whole review (recap)

```screen
# __@ti1 Five questions__ that a reviewer asks
recap
- @q1 :list-ordered: Is the order right? | @q1b Distributions __@q1c* before losses__
- @q2 :land-plot: What did property leave at? | @q2b __@q2c* Its value__, not the company's basis
- @q3 :search: Is every K-1 item here? | @q3b __@q3c* Even a fine__ that nobody can deduct
- @q4 :history: Where does it start? | @q4b At __@q4c* last year's ending__, for each loan too
- @q5 :landmark: Who does the company owe? | @q5b Only __@q5c* the owner's own loan__ counts
```

So here are your [ti1] five questions. [q1] Is the order right? [q1b] Distributions come [q1c] before losses. [q2] What did the property leave at? [q2b] It's [q2c] the value, not the company's basis. [q3] Is every item on the K-1 here, [q3b] [q3c] even a fine that nobody can deduct? [q4] Does it start [q4b] where [q4c] last year ended? Check the stock, and check each loan. [q5] And who does the company owe? [q5b] Only [q5c] the owner's own loan counts.

## Where to go next (outro)

[links] Seth's draft added up, and it was still wrong in five places. [next] In the next video, we'll go back to partnerships. A partner takes home some cash and a piece of land, and she may not owe any tax at all.
