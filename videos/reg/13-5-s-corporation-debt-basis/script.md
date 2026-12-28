---
number: 13.5
title: Lending to your own // S corporation: debt basis
subtitle: Who does the company owe?
bear: piggy
voice: Rob
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## What debt basis is (hook)

```screen
# Your S corporation __@ti1 owes you money__
[left 38]
image offer 1:1 w=480
[right]
big @de Your basis in __@de2* a loan that you made__ // to your own corporation
list plain
- @de3 It lets you deduct __@de4 more of a loss__
- @de5 Signing for __@de6=yellow the bank's loan__ // does not give you any
--- @mal
# An owner signed for __@ti2 $4 million__
[left 38]
image contract 1:1 w=470
[right]
big @m0 His companies owed it to a bank
list plain
- @m1 He __@m1b signed the loan__ with them
- @m2 He __@m2b guaranteed__ it
- @m3 He __@m3b pledged his stock__, // and a life insurance policy
- @m4 But he __@m4b=yellow* never had to pay__
--- @cou
# The court gave him __@ti3=yellow no basis__
[left 38]
image courthouse 1:1 w=480
[right]
text @q0 Deductions stop at // "__@q1=line what the company owes him__"
big @q2 More than __@q2b* $3 million__ of tax
small Maloof v. Commissioner, // federal appeals court in Cincinnati, 2006
```

If your S corporation [ti1] owes you money, you have what's called debt basis. [de] It's your basis in [de2] a loan that you made to your own corporation. [de3] When your stock basis runs out, it lets you [de4] deduct more of a loss. [de5] But signing for [de6] the bank's loan doesn't give you any. [mal] One owner found that out in court. He owned several S corporations, and in 1993 [m0] they'd borrowed [ti2] $4 million from a bank. [m1] He [m1b] signed the loan with them. [m2] He [m2b] guaranteed it. [m3] He even [m3b] pledged his stock, and a life insurance policy. Then he deducted the companies' losses. [m4] But the bank [m4b] never made him pay, and he never did. [cou] So in 2006, a federal appeals court said that the loan gave him [ti3] no basis. [q0] His deductions stopped at, quote, [q1] "what the company owes him." [q2] And it upheld more than [q2b] $3 million of tax. [title] So in this video, we'll start with [owe] the one question that decides it, and look at [lend] a few loans that seem alike. Then we'll see [loss] how a loss uses up debt basis, and [back] how income puts it back. We'll see that [cash] debt basis doesn't help with a distribution, and [early] what happens when the loan is paid back too soon. And at the end, there's [ends] a deadline.

## Who does the company owe? (owe)

```screen
# Roger owns __@ti1 a drive-in movie theater__
[left 38]
image roger 1:1 w=520 | @ro Roger
[right]
big @g0 Grizzly Inc., an S corporation
list plain
- @g1 Roger owns __@g1b* all of the stock__
--- @tor
# The old screen __@ti4 is torn__
[left 38]
image torn-screen 1:1 w=500
[right]
big @g2 A new one costs __@g2b $40,000__
list plain
- @g3 A bank has the money
- @g4 __@g3b* Who should borrow it__, // Grizzly Inc. or Roger?
--- @two
# Ask one thing: __@ti2* who does the company owe?__
svg h=440
<g data-at="a1"><picture name="bank" x="150" y="210" width="300" height="270" /><text x="150" y="282" text-anchor="middle" class="ax">Bank</text></g>
<g data-at="a2"><picture name="drive-in" x="790" y="210" width="310" height="270" /><text x="790" y="282" text-anchor="middle" class="ax">Grizzly Inc.</text></g>
<road y="130" from="330" to="610" data-at="a2" />
<g data-at="a4"><text x="1030" y="110" font-weight="500" hl="a4b=yellow">It owes the bank</text></g>
<g data-at="a5"><text x="1030" y="172" hl="a6=yellow*">Debt basis: $0</text></g>
<text x="0" y="400" data-at="a3" hl="a3b">Roger guarantees the loan</text>
--- @b0
# What if the bank __@ti5 lends to Roger__ instead?
svg h=640
<g data-at="b0"><picture name="bank" x="120" y="230" width="220" height="200" /><text x="120" y="282" text-anchor="middle" class="ax">Bank</text></g>
<g data-at="b0"><picture name="drive-in" x="860" y="230" width="230" height="200" /><text x="860" y="282" text-anchor="middle" class="ax">Grizzly Inc.</text></g>
<road y="140" from="250" to="730" data-at="b0" />
<g data-at="b0"><text x="1040" y="120" font-weight="500">It owes the bank</text><text x="1040" y="176">Debt basis: $0</text></g>
<g data-at="b1"><picture name="bank" x="120" y="560" width="220" height="200" /><text x="120" y="612" text-anchor="middle" class="ax">Bank</text></g>
<g data-at="b2"><picture name="roger" x="490" y="560" width="220" height="210" /><text x="490" y="612" text-anchor="middle" class="ax">Roger</text></g>
<g data-at="b3"><picture name="drive-in" x="860" y="560" width="230" height="200" /><text x="860" y="612" text-anchor="middle" class="ax">Grizzly Inc.</text></g>
<road y="470" from="250" to="370" class="green" data-at="b2" />
<road y="470" from="610" to="730" class="green" data-at="b3" />
<g data-at="b4"><text x="1040" y="450" font-weight="500" hl="b4b">It owes Roger</text><text x="1040" y="506" hl="b5*">Debt basis: $40,000</text></g>
--- @why
# Basis is what Roger __@ti3 has put in__
cards h=270
- @y1 ![signing] He guarantees the loan ;; A promise. He has spent __@y1b=yellow* $0__ so far.
- @y2 ![offer] He lends the money ;; He has put in __@y2b* $40,000__.
```

[ro] This is Roger. He owns [ti1] a drive-in movie theater, [g0] and it's an S corporation, Grizzly Inc. [g1] Roger has [g1b] all of the stock. He opens it every summer, and people watch from their cars. [tor] But the old screen [ti4] is torn, [g2] and a new one costs [g2b] $40,000. [g3] A bank is ready to lend the money. [g4] So [g3b] who should borrow it, Grizzly or Roger? It sounds like a detail, but it changes his basis. [two] To see why, ask one thing: [ti2] who does the company owe? [a1] Say that the bank lends the money [a2] straight to Grizzly, [a3] and Roger [a3b] guarantees the loan. [a4] Then Grizzly [a4b] owes the bank. It doesn't owe Roger anything, [a5] so [a6] his debt basis is zero. [b0] Now change one thing. [b1] The bank [ti5] lends the money to [b2] Roger, and he lends it [b3] to Grizzly. [b4] Now Grizzly [b4b] owes Roger, and his debt basis is [b5] $40,000. It's the same bank and the same money, but now the debt is to him. [why] And there's a reason for that. Basis measures what Roger [ti3] has put in. [y1] A guarantee is only a promise. He may have to pay one day, but so far he has spent [y1b] nothing. [y2] When he lends the money, he has really put in [y2b] $40,000, even if he borrowed it first. If the company fails, he can lose it all.

## Loans that look alike (lend)

```screen
# Which loans __@ti1 give Roger basis__?
table Who lends the money to Grizzly Inc.? | Debt basis?
- @s1 Roger, from his savings | __@s1b* Yes__
- @s2 Roger, with money that he borrowed | __@s2b* Yes__
- @s3 Roger's brother | __@s3b=yellow* No__
- @s4 Another company that Roger owns | __@s4b=yellow* No__
- @s5 A bank, with Roger's guarantee | __@s5b=yellow* No__, until he pays
--- @pay
# He guarantees a loan, and then __@ti2 has to pay__
[left 38]
image check 1:1 w=470
[right]
big @p1 Grizzly Inc. misses its payments, // and Roger pays the bank __@p1b $15,000__
list plain
- @p2 Now Grizzly Inc. __@p2b owes him $15,000__
- @p3 So __@p3b* that much__ is debt basis
- @p4 What the bank is still owed // adds __@p4b=yellow nothing__
--- @par
# A partner __@ti3 gets more__ from a bank loan
cards h=250
- @h1 ![partners] A partner with half ;; Of a $60,000 bank loan, // __@h1b* $30,000__ is basis
- @h2 ![shareholders] A shareholder with half ;; Of a $60,000 bank loan, // __@h2b=yellow* $0__ is basis
```

So [ti1] which loans count? [s1] Roger lends his savings: [s1b] yes. [s2] Roger borrows the money himself, and lends it: also [s2b] yes. [s3] His brother lends it: [s3b] no, because then Grizzly owes the brother. [s4] Another company that Roger owns lends it: still [s4b] no, because it owes that company. [s5] And a bank lends it, with his guarantee: [s5b] no, until he really pays. [pay] And he [ti2] may have to. [p1] Say that Grizzly misses its payments, and Roger pays the bank [p1b] $15,000 of his own money. [p2] Now Grizzly [p2b] owes him $15,000, [p3] so [p3b] that much is debt basis. [p4] The part that's still owed to the bank adds [p4b] nothing. [par] All of this is stricter than for a partnership, and the exam often tests the difference. [h1] A partner with half of the business gets basis for a share of [ti3] the bank's loan, here [h1b] $30,000. [h2] A shareholder with half gets [h2b] nothing.

## How a loss uses it up (loss)

```screen
# 2026 is __@ti1 a rainy summer__
[left 38]
image rainy-lot 1:1 w=500
[right]
big @l4 Grizzly Inc. loses __@l4b=yellow $20,000__
list plain
- @l0 Roger lent it __@l0b $40,000__ in January
- @l5 How much of the loss __@l5b can he deduct__?
--- @lim
# For a loss, __@ti5 add up both__ kinds of basis
stack @lim max=50000 Roger's basis on January 1, 2026
- @l1 gray 10000 __@l1b $10,000__ ;; Stock basis
- @l2 green 40000 __@l2b $40,000__ ;; Debt basis: his loan
text @l3! The most that he can deduct: __@l3b* $50,000__
--- @eat
# The loss takes __@ti2* the stock basis first__
columns h=460 $
- (legend) gray Stock basis
- (legend) green Debt basis
- @c1 Before the loss | 10000 | 40000
- @c2 After the loss | ((@c3=black 0)) | ((@c4 30000))
text @c5 He deducts __@c5b* all $20,000__
--- @big
# What if the loss were __@ti3 $58,000__?
stack max=58000 The loss: $58,000
- @e1 gray 10000 __@e1b $10,000__ ;; Stock basis
- @e2 green 40000 __@e2b $40,000__ ;; Debt basis
- @e3 (hatch) 8000 __@e3b $8,000__ ;; Waits
text @e4 With only a guarantee, he could deduct __@e4b=yellow* $10,000__
--- @csh
# And what if he also __@ti4 took out cash__?
[left 34]
image cash 1:1 w=430
[right]
table $58,000 loss, $6,000 of cash |
- @w1 Roger's stock basis | $10,000
- @w2 __@w2b Cash comes first__, tax free | ((@w2c (6,000)))
- @w3 His debt basis | ((@w3b=black 40,000))
- (total) @w4 The most that he can deduct | ((@w4b $44,000))
text @w5 So __@w5b=yellow* $14,000__ of the loss waits, not $8,000
```

So say that [l0] Roger lends Grizzly the [l0b] $40,000 himself. Then comes [ti1] a rainy summer, and nobody wants to watch a movie in the rain. [l4] Grizzly loses [l4b] $20,000. [l5] How much of that [l5b] can he deduct? [lim] For a loss, you [ti5] add up both kinds of basis. [l1] His stock basis is [l1b] $10,000, [l2] and his debt basis is [l2b] $40,000. [l3] So the most that he can deduct is [l3b] $50,000. So this loss fits. But which basis does it use? [eat] It takes [ti2] the stock basis first. [c1] Before the loss, there's $10,000 in the stock, and $40,000 in the loan. [c2] The first $10,000 of the loss takes the stock to [c3] zero. The other $10,000 comes out of the loan, and leaves [c4] $30,000. [c5] He deducts [c5b] all of it. [big] And what if the loss were bigger, say, [ti3] $58,000? [e1] The stock covers [e1b] $10,000, [e2] and the loan covers [e2b] $40,000. [e3] The other [e3b] $8,000 waits, until he has basis again. [e4] And if he'd only guaranteed a bank loan? Then he could deduct just [e4b] $10,000. [csh] Now put cash into the same year. Say that Grizzly also [ti4] paid him $6,000 as the owner. [w1] Start with his stock basis, $10,000. [w2] In stock basis, [w2b] cash comes before losses, so it takes out [w2c] $6,000. [w3] Then add the loan, [w3b] $40,000. [w4] Now he can deduct only [w4b] $44,000, [w5] and [w5b] $14,000 of the loss has to wait.

## How income puts it back (back)

```screen
# 2027 is __@ti1 a warm, dry summer__
[left 38]
image full-lot 1:1 w=500
[right]
big @i1 Grizzly Inc. earns __@i1b $14,000__
list plain
- @i2 Roger takes out no cash, // so that is the __@i2b* net increase__
- @i3 His stock is at __@i3b $0__, // and his loan is at __@i3c $30,000__
- @i4 __@i4b Which one__ gets the income?
--- @res
# Income fills __@ti2* the loan first__
columns h=460 $
- (legend) gray Stock basis
- (legend) green Debt basis
- @r1 Start of 2027 | 0 | 30000
- @r2 End of 2027 | ((@r5=black 4000)) | ((@r3 40000))
text @r4 The loan stops at __@r4b* the $40,000 that he is owed__
--- @mix
# Going down and going up are __@ti3 opposites__
table | First | Then
- @x1 A loss goes down through | __@x1b The stock__ | __@x1c The loan__
- @x2 Income goes up through | __@x2b The loan__ | __@x2c The stock__
text @x3 Mixed up, you get __@x3b=yellow* $14,000 in the stock__, // and a loan that is __@x4=yellow* stuck at $30,000__
```

2027 is [ti1] a warm, dry summer, and the lot is full. [i1] Grizzly earns [i1b] $14,000, [i2] and Roger takes out no cash. So that's the year's [i2b] net increase in basis. [i3] After that $20,000 loss, his stock is at [i3b] zero, and his loan is at [i3c] $30,000. [i4] So [i4b] which one gets the income? A loss takes the stock first. A net increase goes the other way. [res] It fills [ti2] the loan first. [r1] We start with zero and $30,000. [r2] The first $10,000 takes the loan back to [r3] $40,000. [r4] It stops there, because that's [r4b] all that he's owed. The other $4,000 goes [r5] to his stock. Tax-exempt income counts for this, too. [mix] So the two directions are [ti3] opposites. [x1] A loss goes down through [x1b] the stock, and then [x1c] the loan. [x2] Income goes back up through [x2b] the loan, and then [x2c] the stock. [x3] If you mix them up, you'll put [x3b] $14,000 in his stock, and leave the loan [x4] at $30,000.

## Cash looks only at the stock (cash)

```screen
# Does debt basis make __@ti1 cash tax free__?
big @ti2! No. __@ti3=yellow* Only his stock basis__ does.
stack max=6000 In 2028, Grizzly Inc. breaks even, and pays Roger __@d0 $6,000__
- @d1 gray 4000 __@d1b $4,000__ ;; Tax free: his stock basis
- @d2 dark 2000 __@d2b $2,000__ ;; Capital gain
text @d7 Grizzly Inc. was __@d8* never a C corporation__
--- @wh
# So __@ti4 which basis__ do you use?
table The question | Stock basis | Debt basis
- @d5 How much loss can he deduct? | __@d5b Counts__ | __@d5c* Counts__
- @d6 How much cash is tax free? | __@d6b Counts__ | __@d6c=yellow* Does not count__
text @d3 Roger's loan still has __@d3b $40,000__ of basis
```

Now, does debt basis also make a distribution [ti1] tax free? [ti2] No. [ti3] Only his stock basis does. In 2028, Grizzly breaks even, and it pays Roger [d0] $6,000 as the owner. [d1] His stock basis is $4,000, so [d1b] $4,000 is tax free. [d2] The other [d2b] $2,000 is a capital gain. [d7] That's the rule for a corporation like this one, which was [d8] never a C corporation. [wh] So before you use a number, ask [ti4] which basis the question is about. [d5] For a loss, [d5b] the stock counts, [d5c] and so does the loan. [d6] For cash, [d6b] only the stock counts, [d6c] and the loan doesn't. [d3] Roger's loan still has [d3b] $40,000 of basis, and the $6,000 of cash never touches it.

## A loan that is paid back too soon (early)

```screen
# What if Roger __@ti1 gets paid back early__?
[left 38]
image wallet 1:1 w=460
[right]
big @go Go back to the end of 2026
list plain
- @fa In 2027, Grizzly Inc. __@fab only breaks even__
- @f4 But it pays back __@f4b $12,000__ of the loan
- @fb It is his own money. __@fbb* Is it tax free?__
--- @tab
# He deducted __@tj part of this loan__ already
[left 38]
image loan 1:1 w=460
[right]
table The loan at the end of 2026 |
- @f1 What Grizzly Inc. owes him | ((@f1b=black $40,000))
- @f2 His basis in the loan | ((@f2b (30,000)))
- (total) @f3 What he deducted already | ((@f3b $10,000))
--- @spl
# __@ti2* A quarter__ of each payment is a gain
stack max=40000 The loan: $40,000
- @j1 gray 30000 __@j1b $30,000__ ;; His basis
- @j2 (hatch) 10000 __@j2b $10,000__ ;; Deducted already: __@j2c a quarter__
stack max=40000 The payment: $12,000
- @j3 gray 9000 __@j3b $9,000__ ;; Tax free
- @j4 dark 3000 __@j4b $3,000__ ;; Gain
--- @lft
# What is __@tl left of the loan__?
table Roger's loan | Grizzly Inc. owes | Roger's basis
- @q3 At the end of 2026 | $40,000 | $30,000
- @q4 The payment | ((@q4b=black (12,000))) | ((@q4c=black (9,000)))
- (total) @q5 What is left | ((@q5b $28,000)) | ((@q5c $21,000))
--- @q6
# The next payment __@ti5 works the same way__
stack max=40000 The loan now: __@q7 $28,000__
- @q8 gray 21000 __@q8b $21,000__ ;; His basis
- @q9 (hatch) 7000 __@q9b $7,000__ ;; Deducted already: __@q6b* still a quarter__
text @qa Until income __@qab puts some basis back__
--- @var
# It depends on __@ti3 his basis in the loan__
[left 36]
image calendar 1:1 w=440
[right]
table Grizzly Inc. pays back $12,000 | Gain
- @k1 His basis is $30,000 | ((@k1b=black $3,000))
- @k2 His basis is $0 | ((@k2b=black $12,000))
- @k3 Income filled it up first | ((@k3b $0))
--- @pap
# What kind of gain? __@ti4 Look for a note.__
cards h=250
- @o1 ![contract] A written note ;; __@o1b* Capital gain__
- @o2 ![ledger] No note, // only a line in the books ;; __@o2b=yellow* Ordinary income__
```

There's one more trap. What if Grizzly [ti1] pays the loan back early, before income has restored the basis? [go] Go back to the end of 2026, right after the $20,000 loss. [fa] This time, 2027 is no better. Grizzly [fab] only breaks even. [f4] But it pays back [f4b] $12,000 of the loan. [fb] It's his own money, so [fbb] is it tax free? [tab] Not all of it, because he already deducted [tj] part of this loan. [f1] Grizzly owes him [f1b] $40,000, [f2] and his basis in the loan is [f2b] $30,000. [f3] The other [f3b] $10,000 is what the loss took. [spl] Draw it. [j1] He has [j1b] $30,000 of basis in this loan. [j2] He already deducted [j2b] $10,000, and that's [j2c] a quarter of it. So [ti2] a quarter of every payment is a gain. [j3] Of the $12,000, [j3b] $9,000 is tax free, [j4] and [j4b] $3,000 is taxed. [lft] So what's [tl] left? [q3] We had $40,000, with $30,000 of basis. [q4] The payment takes [q4b] $12,000 off the debt, but only [q4c] $9,000 off his basis. [q5] Now Grizzly owes him [q5b] $28,000, and his basis is [q5c] $21,000. [q6] And the next payment [ti5] works the same way. He's owed [q7] $28,000, [q8] and [q8b] $21,000 of that is basis. [q9] The other [q9b] $7,000 is [q6b] still a quarter. [qa] It stays a quarter until income [qab] puts some basis back. [var] So the gain depends on [ti3] his basis in the loan. [k1] With $30,000, the gain is [k1b] $3,000. [k2] If losses had taken his basis to zero, [k2b] all $12,000 would be a gain. [k3] And if a good year had filled the loan up first, there'd be [k3b] no gain at all. So bring his basis up to date first. [pap] And [ti4] what kind of gain is it? [o1] If the loan is on a written note, it's [o1b] a capital gain. [o2] If there's no note, only a line in the books, it's [o2b] ordinary income.

## When the S election ends (ends)

```screen
# A waiting loss gets __@ti1 one last chance__
[left 38]
image hourglass 1:1 w=440
[right]
big @n1 Grizzly Inc. stops being // an S corporation
list plain
- @n0 That is on December 31, 2026
- @n2 Roger's $8,000 loss __@n2b still waits__
--- @tl
# He usually has __@n3b* about a year__
timeline pad=0 0..24
- @tl year gray 0..12 2026
- @tl year gray 12..24 2027
- @t1 span gray 0..12 The last S year
- @t2 span green 12..24 __@t2b* Post-termination transition period__
text @n4 To use the loss, he needs __@n4b=yellow* stock basis__ by the end of it
--- @fix
# So this time, __@ti2 a loan does not help__
table What Roger does with $8,000 | Loss that he can deduct
- @u1 Lends it to Grizzly Inc. | ((@u1b=black $0))
- @u2 Puts it in as an owner | ((@u2b $8,000))
text @u3 A loss that still waits after that __@u3b=yellow* is gone__
```

Last, the deadline. Take the big loss, the one that left $8,000 waiting. [n1] And say that Grizzly stops being an S corporation [n0] at the end of 2026, [n2] while that loss [n2b] still waits. Then it gets [ti1] one last chance. [tl] [t1] After the last S year, Roger usually has [n3b] about a year to get more basis. [t2] That's called the [t2b] post-termination transition period. [n4] But now, only [n4b] stock basis counts. [fix] So now [ti2] a loan doesn't help. [u1] If he lends Grizzly another $8,000, he can deduct [u1b] nothing. [u2] If he puts the $8,000 into the company as an owner, that's stock basis, and he can deduct [u2b] all of it. [u3] And when the year is over, any loss that still waits [u3b] is gone.

## The whole thing on one screen (recap)

```screen
# Debt basis on one screen
recap
- @z1 :hand-coins: The company owes you | It is __@z1b* debt basis__
- @z2 :signature: You guarantee the bank's loan | Nothing, __@z2b=yellow* until you pay__
- @z3 :trending-down: A loss | Takes __@z3b* the stock first__
- @z4 :trending-up: Income | Fills __@z4b* the loan first__
- @z5 :banknote: A distribution | Looks __@z5b=yellow* only at the stock__
- @z6 :undo-2: A loan that is paid back too soon | Some or all is __@z6b=yellow* a gain__
```

Here it is on one screen. [z1] If the company owes you, you have [z1b] debt basis. [z2] If you guarantee the bank's loan, you have nothing [z2b] until you pay. [z3] A loss takes [z3b] the stock first, and then the loan. [z4] Income fills [z4b] the loan first, and then the stock. [z5] A distribution looks [z5b] only at the stock. [z6] And when a loan is paid back before income has filled it up, some or all of the payment is [z6b] a gain.

## Where to go next (outro)

So when a question mentions a loan, don't look at who signed. Look at who's owed. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, an S corporation used to be a C corporation, and it pays cash to its owner. We'll see why some of that cash is tax free, and some of it is a dividend. [date] See you there.
