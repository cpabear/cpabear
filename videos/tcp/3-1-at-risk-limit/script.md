---
number: 3.1
title: At risk: how much // you could actually lose
subtitle: Which loans count, and what happens below zero
bear: fishing
voice: Wren
spoken: shine
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## A storm tonight (hook)

```screen
# What if __@ti1 a storm__ took every boat?
[left 40]
image boat 1:1 w=480 | @hu Hugo
[right]
text @hc He owns part of // __@hc2 Brown Bear Fishing__
big @q1 How much of his own money // would Hugo __@q1b really lose__?
text @q2 The __@q2b* at-risk rules__ ask this // at the end of __@q2c every year__
--- @hl
# How much of the loss __@ti2 can Hugo use__?
[left 34]
image stake 1:1 w=400
[right]
table Hugo in 2026 | Amount
- @loss His share of the company's loss | __@lossb $100,000__
- @bas His basis in the company | __@basb $120,000__
- @can What he can use this year | ((@canb $75,000))
```

[hu] This is Hugo. [hc] He owns part of a company, [hc2] Brown Bear Fishing. Suppose that [ti1] a storm takes every boat it has, tonight. [q1] How much of his own money would Hugo [q1b] really lose? [q2] The tax law has a set of rules that ask that same question. They're called [q2b] the at-risk rules, and they ask it at the end of [q2c] every year. If the answer is small, they hold back part of a loss. [hl] In 2026, [loss] his share of the company's loss is [lossb] $100,000. [bas] His basis is [basb] $120,000, so there's plenty of room. [can] And still, [ti2] he can use only [canb] $75,000 of it this year. [title] In this video, we'll [build] build that $75,000, one piece at a time. You'll see [debt] which loans count, and why [estate] a loan on a building is different. Then we'll see [next] when the rest comes back, and [below] what happens if the amount drops below zero.

## The second of four limits (order)

```screen
# The at-risk rules are __@ti1 the second limit__ of four
svg h=440
<trail y="180" stops="c1 190, c2 590, c3 990, c4 1390" />
<g data-at="c1"><icon name="wallet" x="190" y="78" size="56" /><text x="190" y="250" text-anchor="middle" font-weight="500">Basis</text><text class="ax" x="190" y="296" text-anchor="middle">Is there enough?</text></g>
<g data-at="c2"><icon name="life-buoy" x="590" y="78" size="56" /><text x="590" y="250" text-anchor="middle" font-weight="500">At risk</text><text class="ax" x="590" y="296" text-anchor="middle">Could he lose it?</text></g>
<g data-at="c3"><icon name="armchair" x="990" y="78" size="56" /><text x="990" y="250" text-anchor="middle" font-weight="500">Passive</text><text class="ax" x="990" y="296" text-anchor="middle">Does he work there?</text></g>
<g data-at="c4"><icon name="ruler" x="1390" y="78" size="56" /><text x="1390" y="250" text-anchor="middle" font-weight="500">Excess loss</text><text class="ax" x="1390" y="296" text-anchor="middle">Is it too large?</text></g>
<text class="ax" data-at="ord" x="0" y="-20">What stops at one limit never gets to the next</text>
<text data-at="r1" x="190" y="390" text-anchor="middle">$120,000: clears</text>
<text data-at="r2" x="590" y="390" text-anchor="middle" hl="r2b*">Stops</text>
<text data-at="r3" x="990" y="390" text-anchor="middle">Full time: clears</text>
<text data-at="r4" x="1390" y="390" text-anchor="middle">Clears</text>
--- @two
# In a partnership, they __@ti2=yellow are not the same__
buckets h=230
- @k1 ![partners-share-the-load] __@k1b* Basis__
  - @k2 What he has put in
  - @k3 His share of __@k3b every loan__ // that the company has
- @k4 ![who-pays-if-it-fails] __@k4b* At risk__
  - @k5 What he has put in
  - @k6 Only the loans that __@k6b he would have to pay__
--- @who
# Who has to follow __@ti3 the at-risk rules__?
[left 38]
image calendar 1:1 w=430
[right]
list
- @o1 __@o1b* Individuals__, like Hugo
- @o2 __@o2b* Closely held C corporations__: // five people or fewer own over half
text @o3 One business __@o3b at a time__
text @o4 Measured __@o4b on the last day of the year__
```

In REG, you took a loss past four limits, always in the same order. [c1] First, basis. Is there enough? [c2] [ti1] The second is at risk. Could you really lose that much? [c3] The third is passive. Do you work in the business? [c4] And the last is excess business loss. Is the loss just too large? [ord] What's stopped at one limit never gets to the next. For Hugo, [r1] basis is easy. He has $120,000, so the whole loss gets through. [r3] He runs the boats full time, so the loss isn't passive. [r4] And it isn't big enough for the last one. [r2] So everything turns on the second one. [r2b] That's where part of it stops. [two] Basis and at risk look alike, [ti2] but they aren't the same. The company is taxed as a partnership, so [k1] his [k1b] basis is [k2] what he has put in, [k3] plus his share of [k3b] every loan that the company has. [k4] The amount [k4b] at risk [k5] also starts with what he has put in. [k6] But it takes only the loans that [k6b] he would really have to pay. [who] And who has to follow [ti3] these rules? [o1] [o1b] Individuals do, and partners and S corporation shareholders are individuals, most of the time. [o2] So do [o2b] closely held C corporations. Those are companies where five people or fewer own more than half of the stock. [o3] You take one business [o3b] at a time, [o4] and you measure [o4b] on the last day of the year.

## What Hugo could lose (build)

```screen
# Start with __@ti1 what Hugo put in__
cards h=270
- @b1 ![cash] Cash ;; ((@b1b $30,000))
- @b2 ![boat] His own boat ;; Its value: __@b2v=yellow $35,000__ // Its basis: __@b2b* $20,000__
--- @ln
# On the first loan, __@ti2 Hugo is liable__
[left 38]
image signing 1:1 w=470
[right]
big @n1 His share is __@n1b $25,000__
text @n1x If the company can't pay the bank, // __@n1c he has to__
text @n1y This is __@n1d* recourse debt__, and it counts
--- @lo
# On the second one, __@ti4=yellow nobody is liable__
[left 38]
image keys-back-to-bank 1:1 w=480
[right]
big @n2 His share is __@n2b $45,000__
text @n2x The bank can take the boats, // __@n2c and nothing else__
text @n2y This is __@n2d=yellow* nonrecourse debt__, // and it doesn't count
--- @bar
# Hugo could lose __@ti3 $75,000__, not $120,000
svg h=540
<text data-at="w1" x="0" y="36" font-weight="500">His basis: $120,000</text>
<bar x="0" y="62" width="360" class="green" data-at="w1" />
<g data-at="w1+0.3"><text x="0" y="190" font-weight="500">$30,000</text><text class="ax" x="0" y="234">Cash</text></g>
<bar x="394" y="62" width="226" class="green" data-at="w2" />
<g data-at="w2+0.3"><text x="394" y="190" font-weight="500">$20,000</text><text class="ax" x="394" y="234">His boat</text></g>
<bar x="656" y="62" width="294" class="green" data-at="w3" />
<g data-at="w3+0.3"><text x="656" y="190" font-weight="500">$25,000</text><text class="ax" x="656" y="234">First loan</text></g>
<bar x="1000" y="62" width="580" class="hatch" data-at="w4" />
<g data-at="w4+0.3"><text x="1020" y="190" font-weight="500">$45,000</text><text class="ax" x="1020" y="234">Second loan</text></g>
<g data-at="line!" data-fx="fade"><path d="M986 4V524" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="948" y="36" text-anchor="end" font-weight="500">At risk: $75,000</text></g>
<text data-at="lay" x="0" y="328" font-weight="500">His share of the loss: $100,000</text>
<bar x="0" y="354" width="950" class="gray" data-at="lay" />
<g data-at="l1"><text x="0" y="482" font-weight="500" hl="l1b">$75,000</text><text class="ax" x="0" y="526">Goes through</text></g>
<bar x="1000" y="354" width="317" class="hatch" data-at="lay" />
<g data-at="l2"><text x="1020" y="482" font-weight="500" hl="l2b">$25,000</text><text class="ax" x="1020" y="526">Waits</text></g>
```

Let's build it, and [ti1] start with what he put in. [b1] There's [b1b] $30,000 of cash. If the company fails, that's gone. [b2] He also put in his own boat. It was worth [b2v] $35,000 that day, but his basis in it was $20,000. Which one counts? [b2b] His basis. The exam likes to offer you the other number. [ln] Then there are the loans, and the company has two. [n1] Hugo's share of the first one is [n1b] $25,000, and [ti2] he's personally liable for it. [n1x] If the company can't pay the bank, [n1c] he has to. [n1y] That's called [n1d] recourse debt, and it counts. [lo] [n2] His share of the second one is [n2b] $45,000, and [ti4] nobody is personally liable for that one. [n2x] If it isn't paid, the bank takes the boats, [n2c] and that's the end of it. [n2y] That's [n2d] nonrecourse debt. It's in his basis, but it isn't his to lose. [bar] Now put the four pieces side by side. [w1] The cash, [w2] the boat, [w3] the loan that he'd have to pay, [w4] and the one that he wouldn't. [line] So at the end of the year, he has [ti3] $75,000 at risk. [lay] Lay the loss over that. [l1] [l1b] $75,000 goes through, [l2] and [l2b] $25,000 waits.

## Who loses the money? (debt)

```screen
# For any loan, ask __@ti1 who loses if nobody pays__
table If the company cannot pay | At risk for Hugo?
- @d1 Hugo has to pay it __@d1b himself__ | @a1 __@a1b Yes__
- @d2 The bank can take __@d2b his own stock__ // in another company | @a2 __@a2b* Yes, up to the stock's value__
- @d3 The bank can take __@d3b only the company's boats__ | @a3 __@a3b=yellow* No__
--- @net
# What if somebody __@ti2 promises to cover his loss__?
[left 38]
image safety-net-below 1:1 w=470
[right]
cap @u1 His uncle agrees to pay // the __@u1b first $10,000__ of any loss
eq @u2 $75,000 | @u3 - $10,000 | @u4 = ((@u4+0.3 $65,000))
text @u5 That part is __@u5b=yellow* not at risk__
```

So for any loan, ask one thing. [ti1] Who loses if nobody pays it back? [d1] If Hugo has to pay it [d1b] himself, [a1] he's [a1b] at risk. [d2] What if he isn't liable, but he pledged something of his own that the business doesn't use? Say it's [d2b] some stock. [a2] Then it counts, [a2b] up to what the stock is worth, because he could lose the stock. [d3] If all that the bank can take is [d3b] the company's own boats, [a3] it [a3b] doesn't count. [net] And it works the other way, too. What if somebody [ti2] promises to cover part of his loss? [u1] Say that his uncle agrees to pay [u1b] the first $10,000. Now there's a net under him, so he can't lose that part. [u2] Start with the $75,000, [u3] take off $10,000, [u4] and he'd have only $65,000 at risk. [u5] A promise like that [u5b] counts against him, even if the money that he put in was his own. Now let's leave the uncle out.

## A loan on a building (estate)

```screen
# Bea buys __@ti1 a small apartment building__
[left 36]
image apartments 1:1 w=450
[right]
table Bea pays | Amount
- @e1 Her own cash | __@e1b $20,000__
- @e2 A loan from a bank | __@e2b $180,000__
- (total) @e3 The price | __@e3b $200,000__
text @e4 She is __@e4b=yellow not liable__ for the loan: // the bank can take __@e4c only the building__
--- @qnf
# This loan counts, even though __@ti2 nobody is liable__
[left 38]
image bank-loan-on-the-building 1:1 w=480
[right]
cap @f1 __@f1b* Qualified nonrecourse financing__
list plain
- @f2 It is secured by __@f2b real property__
- @f3 It is from __@f3b a bank__, or from the government
- @f4 The lender is __@f4b not related__ to her
eq @f5 $20,000 + $180,000 = | @f5 __@f5+0.3 $200,000__ at risk
text @f6 Without this rule, most owners // would have __@f6b=yellow very little__ at risk
--- @sel
# A loan __@ti3=yellow from the seller__ never counts
svg h=560
<text x="0" y="36" font-weight="500">The bank lends her $180,000</text>
<bar x="0" y="62" width="130" class="green" />
<g><text x="0" y="190" font-weight="500">$20,000</text><text class="ax" x="0" y="234">Cash</text></g>
<bar x="172" y="62" width="1170" class="green" />
<g><text x="192" y="190" font-weight="500">$180,000</text><text class="ax" x="192" y="234">The bank's loan</text></g>
<text x="1342" y="36" text-anchor="end" font-weight="500">At risk: $200,000</text>
<text data-at="s1" x="0" y="352" font-weight="500">The seller lends her $180,000</text>
<bar x="0" y="378" width="130" class="green" data-at="s1" />
<g data-at="s1+0.3"><text x="0" y="506" font-weight="500" hl="s1b">$20,000</text><text class="ax" x="0" y="550">Cash</text></g>
<bar x="172" y="378" width="1170" class="hatch" data-at="s1" />
<g data-at="s2"><text x="192" y="506" font-weight="500">$180,000</text><text class="ax" x="192" y="550">The seller's loan</text></g>
<text data-at="s3" x="1342" y="352" text-anchor="end" font-weight="500" hl="s3b*">At risk: $20,000</text>
--- @los
# The building __@ti4 loses $30,000__ this year
stack max=30000 The bank is the lender
- @g1 green 30000 __@g1b $30,000__ ;; All of it goes through
stack max=30000 The seller is the lender
- @g2 green 20000 __@g2b $20,000__ ;; Goes through
- @g3 (hatch) 10000 __@g3b=yellow $10,000__ ;; Waits
text @g4 See a mortgage? __@g4b* Find the lender__
```

Real estate breaks the pattern. Bea is buying [ti1] a small apartment building. [e1] She pays [e1b] $20,000 of her own cash, [e2] and a bank lends her the other [e2b] $180,000. [e3] That's the price, [e3b] $200,000. [e4] She [e4b] isn't liable for the loan. The bank can take [e4c] the building, and nothing else. So you'd think that it doesn't count. [qnf] But it does, [ti2] even though nobody is liable. It's called [f1] [f1b] qualified nonrecourse financing. [f2] The loan is secured by [f2b] real property, like land or a building. [f3] It comes from [f3b] a bank, or from the government. [f4] And the lender has [f4b] nothing to do with her. [f5] So all $200,000 is at risk. Loans on buildings are often like this one. [f6] So without the rule, most owners [f6b] would have very little at risk. [sel] Now change one fact. The seller says to skip the bank, [s1] and just pay him over time. It's the same building, [s1b] the same $20,000 of cash, and she still isn't liable. [s2] But [ti3] a loan like that from the person who sold you the property never qualifies. [s3] So Bea has only [s3b] $20,000 at risk. [los] What does that do? Say that the building [ti4] loses $30,000 this year. [g1] With the bank's loan, [g1b] all of it goes through. [g2] With the seller's loan, only [g2b] $20,000 does, [g3] and [g3b] $10,000 has to wait. [g4] So when you see a mortgage in a question, [g4b] find the lender.

## When the rest comes back (next)

```screen
# What moves __@ti1 the amount at risk__?
buckets h=200
- @m1 ![coin-sprout] __@m1b* Up__
  - @m2 Income that he leaves in
  - @m3 More cash that he puts in
  - @m4 More debt that he must repay
- @m5 ![coins-down] __@m5b* Down__
  - @m6 Cash that he takes out
  - @m7 Debt that is paid off
  - @m8 Losses that got through
--- @wk
# How much of the $25,000 __@ti2 comes back in 2027__?
table tight Hugo in 2027 | At risk | Still waiting
- @w1 On January 1 | __@w1b $0__ | __@w1c $25,000__
- @w2 His share of the income | __@w2b 18,000__ |
- @w3 __@w7=yellow Cash paid to him__ | __@w3b (8,000)__ |
- (total) @w4 Room for old losses | ((@w4b $10,000)) |
- @w5 The loss that comes back | __@w5b (10,000)__ | __@w5c (10,000)__
- (total) @w6 On December 31 | __@w6b $0__ | ((@w6c $15,000))
--- @bs
# His __@ti3 basis__ goes its own way
[left 62]
table Hugo's basis | Amount
- @v1 Before the 2026 loss | __@v1b $120,000__
- @v2 The __@v2c=yellow whole__ loss | __@v2b (100,000)__
- @v3 Income in 2027 | __@v3b 18,000__
- @v4 Cash paid to him in 2027 | __@v4b (8,000)__
- (total) @v5 End of 2027 | ((@v5b $30,000))
[right]
image wallet 1:1 w=380
```

What happens to the part that waits? It can wait for as long as it takes, until [ti1] he has more at risk. [m1] The amount goes [m1b] up [m2] when the company makes money and he leaves it in, [m3] when he puts in more cash, [m4] or when he takes on more debt that he'd have to repay. [m5] It goes [m5b] down [m6] when he takes cash out, [m7] when that debt is paid off, [m8] and when a loss gets through. [wk] So let's see what [ti2] comes back in 2027. [w1] He starts the year with [w1b] nothing at risk, because the loss that got through used it all up. And [w1c] $25,000 is waiting. [w2] His share of this year's income is [w2b] $18,000. [w3] The company pays him [w3b] $8,000 in cash, so take that off. Neither loan changes. [w4] That makes room for [w4b] $10,000. [w5] So [w5b] $10,000 of the old loss gets through, [w5c] and comes off what's waiting. [w6] He's back to [w6b] zero, and [w6c] $15,000 still waits. Don't let the whole $18,000 come back. [w7] The cash that he took out comes off first. [bs] Now check [ti3] his basis, because we'll need it. [v1] It was [v1b] $120,000. [v2] The whole [v2b] $100,000 comes off, because [v2c] all of it got past the basis limit, even the part that stopped after that. [v3] Add the [v3b] $18,000 of income, [v4] take off the [v4b] $8,000 of cash, [v5] and he has [v5b] $30,000 of basis. But he has nothing at risk.

## Below zero (below)

```screen
# In 2028, Hugo __@ti1 takes out $12,000__
svg h=628
<path d="M0 436H660" stroke="var(--text)" stroke-width="3" /><path d="M840 436H1500" stroke="var(--text)" stroke-width="3" />
<text x="0" y="36" font-weight="500">His basis</text>
<column x="50" y="135" width="220" height="300" class="gray" data-at="b0" />
<g data-at="b0+0.3"><text x="160" y="114" text-anchor="middle" font-weight="500">$30,000</text></g>
<column x="390" y="255" width="220" height="180" class="gray" data-at="b1" />
<g data-at="b1+0.3"><text x="500" y="234" text-anchor="middle" font-weight="500">$18,000</text></g>
<text class="ax" data-at="b0" x="160" y="488" text-anchor="middle">Before</text><text class="ax" data-at="b1" x="500" y="488" text-anchor="middle">After</text>
<text x="840" y="36" font-weight="500">His amount at risk</text>
<g data-at="r0"><path d="M890 436H1110" stroke="var(--quiet)" stroke-width="8" /><text x="1000" y="408" text-anchor="middle" font-weight="500">$0</text><text class="ax" x="1000" y="488" text-anchor="middle">Before</text></g>
<g data-at="r1" data-fx="fade"><rect x="1230" y="438" width="220" height="115" fill="var(--tint)" /><rect x="1230" y="553" width="220" height="5" fill="var(--green)" /></g>
<g data-at="r1+0.3"><text x="1340" y="612" text-anchor="middle" font-weight="500" ring="r2">-$12,000</text><text class="ax" x="1340" y="408" text-anchor="middle">After</text></g>
--- @mean
# Why should anything happen __@ti4 below zero__?
[left 38]
image own-money-on-the-table 1:1 w=470
[right]
text @x1 He deducted losses because // __@x1b his own money__ was at risk
text @x2 Now he is __@x2b=yellow* taking that money out__
--- @give
# So he has to __@ti2 give some of the deduction back__
[left 40]
image give-back 1:1 w=500
[right]
cap @g1 This is __@g1b* recapture__
list plain
- @g2 __@g2b $12,000__ goes into // his income for 2028
- @g3 It can't be more than // __@g3b the losses he deducted before__
eq @g4 $75,000 | @g5 + $10,000 | @g6 = __@g6+0.3 $85,000__
--- @wait
# But the deduction __@ti3 is not gone__
[left 62]
table Losses still waiting | Amount
- @h1 Left from 2026 | __@h1b $15,000__
- @h2 Given back in 2028 | __@h2b 12,000__
- (total) @h3 Carried to 2029 | ((@h3b $27,000))
text @h4 It comes back __@h4b* as he has more at risk__
[right]
image waiting-suitcase 1:1 w=380
```

In 2028, the company breaks even, and it [ti1] pays him $12,000. Is that taxed? Start with basis. [b0] He has $30,000, [b1] so the cash just takes it down to $18,000, and there's no tax from that. But he had nothing at risk, [r0] and now he has taken out another $12,000. [r1] Basis can't go below zero, but the amount at risk can. [r2] He's at negative $12,000. [mean] Why should anything happen [ti4] below zero? [x1] Think about why he got to deduct those losses. It was because [x1b] his own money was at risk. [x2] And now he's [x2b] taking that money out. [give] So he has to [ti2] give some of the deduction back. [g1] It's called [g1b] recapture. [g2] [g2b] $12,000 goes into his income for 2028. [g3] There's a cap. It can't be more than [g3b] the losses that he has deducted from this company before. [g4] That's the first $75,000, [g5] plus the $10,000 that came back in 2027, [g6] so $85,000. He's well under it. [wait] But the deduction [ti3] isn't gone. [h1] He had [h1b] $15,000 still waiting. [h2] The [h2b] $12,000 joins it, [h3] so [h3b] $27,000 carries to 2029. [h4] It comes back the same way, [h4b] as he has more at risk.

## The whole thing (recap)

```screen
# Count __@ti1 what could come out of his pocket__
recap
- @r1 :wallet: What he put in | @r1b Cash, and property at __@r1c* its basis__
- @r2 :pen-line: Debt that he must repay | @r2b __@r2c* Counts__
- @r3 :landmark: A bank's loan on real estate | @r3b __@r3c* Counts__, even with nobody liable
- @r4 :anchor: Other nonrecourse debt | @r4b __@r4c=yellow* Only in basis__
- @r5 :trending-down: Below zero on December 31 | @r5b Income now, and __@r5c* a deduction later__
```

So when a question asks what's at risk, count [ti1] what could come out of the owner's pocket. [r1] Take what he put in, [r1b] the cash, and the property at [r1c] its basis. [r2] Debt that he has to repay [r2b] [r2c] counts. [r3] So does a bank's loan on real estate, [r3b] [r3c] even if nobody is liable. [r4] Any other loan that nobody is liable for [r4b] is [r4c] only in basis. [r5] And if the total is below zero at the end of the year, [r5b] that's income now, and [r5c] a deduction later.

## Where to go next (outro)

[links] So whenever you see a debt, ask who would really lose the money. [next] Hugo runs the boats himself, so the next limit didn't touch him. In the next video, we'll count some hours, and find out who else can say that.
