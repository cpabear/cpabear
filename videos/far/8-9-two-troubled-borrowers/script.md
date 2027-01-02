---
number: 8.9
title: Two troubled borrowers
subtitle: New terms, an asset handed over, and the 10% test
bear: hub
voice: Gillian
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## When a borrower can't pay (hook)

```screen
# Two borrowers __@h0=yellow can't pay__ what they owe
cards h=270
- @h1 ![home] __@h1+0.2 Polar Textiles Co.__ ;; It pays the bank // __@h1b with land__
- @h2 ![soup-pot] __@h2+0.2 Kodiak Foods Corp.__ ;; The bank gives it // __@h2b new terms__
--- @wt
# In 2016, an oil company __@w0 got new terms__, too
[left 38]
image note-swap 1:1 w=480
[right]
big W&T Offshore, an oil and gas company
list plain
- @w1 Its lenders gave up __@w1b $710 million__ of notes
- @w2 For __@w2b $302 million__ of new ones, // and some stock
- @w3 It recorded __@w3b a gain__
- @w4 And on the new debt, it recorded // __@w4b* no interest expense__
small Rounded, from its Form 10-Q for the third quarter of 2016
```

What happens when a company [h0] can't pay what it owes? Often, it makes a deal with the bank. In this video, we'll follow two of them. [h1] Polar Textiles pays its bank [h1b] with a piece of land. [h2] Kodiak Foods keeps its loan, but the bank gives it [h2b] new terms. [wt] These deals have strange accounting. In 2016, an oil company called {W&T|W and T} Offshore [w0] got new terms. [w1] Its lenders gave up [w1b] $710 million of its old notes. [w2] They took [w2b] $302 million of new ones, and some of its stock. [w3] {W&T|W and T} recorded [w3b] a gain. [w4] And on the new debt, its interest expense that quarter was [w4b] zero. How can that be? [title] You'll see. First, we'll ask [qualify] if a deal is a troubled debt restructuring. Then we'll do [asset] the land, [combo] land and new terms together, and [terms] new terms alone. And at the end, [tenpct] the borrower is healthy, and everything changes.

## Is it a troubled debt restructuring (qualify)

```screen
# Every new deal on a debt starts with __@q0 two questions__
fork
- @q1 Is the borrower in trouble, // and did the lender give something up? | @q1y Yes > __@q1b* A TDR__
- @q2 Does the present value of the payments // change by 10% or more? | @q2y Yes > __@q2b Extinguishment__
- @q3 (end) __@q3b Modification__
--- @tr
# First, __@r0 is it in trouble__?
[left 38]
image worried 1:1 w=480
[right]
big @r1 Any of these is a sign
list plain
- @r2 It __@r2b missed a payment__, or probably will
- @r3 It is going __@r3b into bankruptcy__
- @r4 It might __@r4b not stay in business__
- @r5 Nobody else would lend to it // __@r5b at a normal rate__
--- @co
# Then, __@s0 did the lender give something up__?
[left 38]
image banker 1:1 w=480
[right]
big @s1 That is called __@s1b a concession__
list plain
- @s2 Work out what the loan costs // the borrower __@s2b now__, as a rate
- @s3 If that is __@s3b* lower than before__, // there is a concession
--- @th
# It takes __@u0 both__
table The deal | In trouble? | A lower rate? | So it is
- @u1 A healthy company gets a lower rate | @u1b __@u1c=yellow No__ | Yes | Not a TDR
- @u2 One in default gets more time, // at a higher rate | @u2b Yes | __@u2c=yellow No__ | Not a TDR
- @u3 One in default gets a lower rate | @u3b Yes | Yes | __@u3c* A TDR__
text @u4 These are the borrower's rules. The lender __@u4b has its own__.
```

Every new deal on a debt starts with [q0] two questions, always in this order. [q1] Is the borrower in trouble, and did the lender give something up? [q1y] If both are true, it's [q1b] a troubled debt restructuring, or {TDR|T D R}. [q2] If not, ask how much the present value of the payments changed. [q2y] 10% or more [q2b] is an extinguishment. [q3] Less than that [q3b] is a modification. [tr] So, [r0] is the borrower in trouble? [r1] There are a few signs. [r2] It [r2b] missed a payment, or it probably will. [r3] It's going [r3b] into bankruptcy. [r4] There's real doubt that it can [r4b] stay in business. [r5] Or nobody else would lend to it [r5b] at a normal rate. [co] Then, [s0] did the lender give something up? [s1] That's called [s1b] a concession. [s2] You work out what the loan costs the borrower [s2b] now, as an effective rate. [s3] If that's [s3b] lower than it was before, there's a concession. [th] And it takes [u0] both. [u1] Say a healthy company gets a lower rate. [u1b] It isn't [u1c] in trouble, so that's not a {TDR|T D R}. [u2] Now say a company in default gets more time, but at a higher rate. [u2b] The lender [u2c] gave nothing up, so that's not one, either. [u3] But if a company in default gets a lower rate, [u3b] that's both, [u3c] and it's a {TDR|T D R}. [u4] One more thing. These are the borrower's rules. The lender [u4b] has its own, with its credit losses.

## Polar Textiles pays with land (asset)

```screen
# Polar Textiles Co. __@a0=yellow is in default__
[left 38]
image missed-date 1:1 w=480
[right]
table What it owes the bank |
- @a1 Note payable | $600,000
- @a2 Interest that it never paid | __@a2b 60,000__
- (total) @a3 On the books | ((@a3b $660,000))
--- @ld
# It owns land, and __@b0 the bank will take it__
[left 38]
image empty-lot 1:1 w=480
[right]
table The land |
- @b1 What Polar Textiles Co. paid | ((@b1b=black $320,000))
- @b2 What it is worth today | ((@b2b $450,000))
text @b3 The bank calls the debt __@b3b* paid in full__: a TDR
--- @tg
# That makes __@c0 two gains__
stack max=660000 The debt that goes away: $660,000
- @c1 gray 320000 $320,000 ;; What the land cost
- @c2 dark 130000 __@c2b $130,000__ ;; Gain on the land
- @c3 green 210000 __@c3b $210,000__ ;; Gain on the debt
eq @c4 Land: $450,000 - $320,000 | @c5 = ((@c5+0.3=black $130,000))
eq @c6 Debt: $660,000 - $450,000 | @c7 = ((@c7+0.3 $210,000))
--- @ae
# So the entry __@d0 has two gains in it__
journal December 31, Year 2
- @d1 Dr __@d1+0.2 Notes payable__ | 600,000
- @d2 Dr __@d2+0.2 Interest payable__ | 60,000
- @d3 Cr __@d3+0.2 Land__ | 320,000
- @d4 Cr __@d4+0.2 Gain on disposition of land__ | 130,000
- @d5 Cr __@d5+0.2 Gain on restructuring__ | 210,000
text @d6 Both are in __@d6b income from continuing operations__
--- @st
# What if it paid with __@e0 its own stock__?
table | Land | Stock
- @e1 Worth | $450,000 | @e1b __@e1c $450,000__
- @e2 Gain on what it gave | $130,000 | @e2b __@e2c=yellow None__
- @e3 Gain on the debt | $210,000 | @e3b ((@e3c $210,000))
```

Polar Textiles makes shirts, and business is bad. [a0] It's in default. [a1] It owes the bank $600,000 on a note, [a2] and [a2b] $60,000 of interest that it never paid. [a3] The interest counts, too, so the whole debt is [a3b] $660,000. [ld] Polar also owns a piece of land, and [b0] the bank will take it. [b1] Polar paid [b1b] $320,000 for it. [b2] Today, it's worth [b2b] $450,000. [b3] That's less than the debt, but the bank calls it [b3b] paid in full. So it's a {TDR|T D R}. [tg] Now, imagine two steps. [c1] First, Polar sells land that cost $320,000 [c4] for what it's worth, $450,000. [c5] [c2] That's a gain of [c2b] $130,000 on the land. [c6] Then it uses the $450,000 to get rid of a $660,000 debt. [c7] [c3] That's a gain of [c3b] $210,000 on the debt. [c0] Two gains, and you never mix them. [ae] The entry has [d0] both. [d1] The note goes, [d2] and so does the interest. [d3] The land goes at its cost. [d4] There's the gain on the land, [d5] and then the gain on the debt. That one is called a gain on restructuring. [d6] They're two lines, but both of them go in [d6b] income from continuing operations. [st] And what if Polar had paid with [e0] its own stock? [e1] [e1b] Say the shares are worth [e1c] $450,000, too. [e2] A company never has a gain on its own stock, [e2b] so there's [e2c] none. [e3] But the gain on the debt [e3b] is the same [e3c] $210,000.

## Some land, and new terms for the rest (combo)

```screen
# What if the land is __@f0 not enough__?
[left 38]
image land-deal 1:1 w=480
[right]
big @f1 The debt is still $660,000
list plain
- @f2 The land is smaller: it cost $140,000, // and it is worth __@f2b $200,000__
- @f3 The rest becomes a new note: // __@f3b $380,000__, at 5%, for two years
- @f4 Work it out __@f4b in two steps__
--- @s1
# Step 1: __@g0 take the land off the debt__
stack max=660000 The debt: $660,000
- @g1 green 200000 __@g1b $200,000__ ;; The land, at what it is worth
- @g2 gray 460000 ((@g2b=black $460,000)) ;; Still on the books
text @g3 Gain on the land: $200,000 - $140,000 = __@g3b $60,000__
text @g4 There is __@g4b=yellow no gain on the debt__ yet
--- @s2
# Step 2: __@i0 add up the new payments__
table The new note | Amount
- @i1 To pay back | $380,000
- @i2 Interest: $19,000 × 2 years | 38,000
- (total) @i3 All the payments | ((@i3b=black $418,000))
eq @i4 $460,000 - $418,000 | @i5 = ((@i5+0.3 $42,000)) __@i5b a gain__
--- @ce
# In one entry, __@k0 two gains again__
journal December 31, Year 2
- @k1 Dr __@k1+0.2 Notes payable__ | 600,000
- @k2 Dr __@k2+0.2 Interest payable__ | 60,000
- @k3 Cr __@k3+0.2 Land__ | 140,000
- @k4 Cr __@k4+0.2 Gain on disposition of land__ | 60,000
- @k5 Cr __@k5+0.2 Restructured note payable__ | 418,000
- @k6 Cr __@k6+0.2 Gain on restructuring__ | 42,000
```

Sometimes the land is [f0] not enough to settle it. [f1] Say Polar still owes $660,000, [f2] but its land is smaller. It cost $140,000, and it's worth [f2b] $200,000. [f3] So the bank takes the land, and turns the rest into a new note: [f3b] $380,000, at 5%, for two years. [f4] You work that out [f4b] in two steps. [s1] Step one, [g0] take the land off the debt. [g1] It comes off at [g1b] $200,000, what it's worth. [g2] That leaves [g2b] $460,000 on the books. [g3] There's a gain on the land, [g3b] $60,000, [g4] but [g4b] no gain on the debt yet. [s2] Step two, [i0] add up every payment on the new note. [i1] Polar will pay back $380,000, [i2] and two years of interest, $38,000. [i3] That's [i3b] $418,000. [i4] It has $460,000 on the books, and it'll only pay $418,000. [i5] So now [i5b] there's a gain of $42,000. [ce] You can put it all [k0] in one entry. [k1] The old note goes, [k2] and the interest that it owed. [k3] The land goes at its cost, [k4] with its gain. [k5] The new note goes on at $418,000, which is all of the payments. [k6] And the gain on restructuring is $42,000.

## Kodiak Foods gets new terms (terms)

```screen
# Kodiak Foods Corp. __@l0=yellow missed its payments__, too
[left 38]
image soup-pot 1:1 w=480
[right]
table What it owes the bank |
- @l1 Note payable | $800,000
- @l2 Interest that it never paid | 80,000
- (total) @l3 On the books | ((@l3b $880,000))
--- @nd
# In the new deal, __@m0 it pays much less__
table The new deal | Amount
- @m1 To pay back, in three years | $650,000
- @m2 Interest at 4% ;; $26,000 × 3 years | 78,000
- (total) @m3 All the payments | ((@m3b $728,000))
text @m4 Just add them up. There is __@m4b=yellow* no discounting__ in a TDR.
--- @gn
# The rest __@n0 will never be paid__
stack max=880000 On the books: $880,000
- @n1 gray 728000 $728,000 ;; Every payment still to come
- @n2 (hatch) 152000 ((@n2b $152,000)) ;; __@n2c* The gain__
--- @ke
# The new note __@o0 has its interest in it already__
journal December 31, Year 2
- @o1 Dr __@o1+0.2 Notes payable__ | 800,000
- @o2 Dr __@o2+0.2 Interest payable__ | 80,000
- @o3 Cr __@o3+0.2 Restructured note payable__ | ((@o3b 728,000))
- @o4 Cr __@o4+0.2 Gain on restructuring__ | 152,000
--- @ze
# So every payment just __@p0 shrinks the note__
table Year | Payment | Interest expense | Note
- @p1 2 | | | $728,000
- @p2 3 | $26,000 | __@p2b=yellow* $0__ | 702,000
- @p3 4 | 26,000 | 0 | 676,000
- @p4 5 | 676,000 | 0 | __@p4b 0__
text @p5 That is how W&T Offshore's interest expense __@p5b was zero__
--- @ng
# What if the bank gives up __@aa0 only a little__?
table Cut to $780,000, at 6% | Amount
- @aa1 To pay back, in three years | $780,000
- @aa2 Interest at 6% ;; $46,800 × 3 years | 140,400
- (total) @aa3 All the payments | ((@aa3b $920,400))
text @aa4 That is more than $880,000, so __@aa4b=yellow* there is no gain__
--- @nr
# Then the extra $40,400 __@bb0 is interest__
stack max=920400 Every payment still to come: $920,400
- @bb1 gray 880000 $880,000 ;; The note, as it was
- @bb2 green 40400 __@bb2+0.3 $40,400__ ;; Interest
text @bb3 Spread it over the three years with __@bb3a a new rate__
--- @yr
# The new rate here is __@xx0 only 1.59%__
text @xx1 At that rate, the payments are worth __@xx1b $880,000__ today
table Year 3 | Amount
- @bb4 Interest expense ;; $880,000 × 1.59% | ((@bb4b $13,992))
- @bb5 Off the note ;; $46,800 - $13,992 | __@bb5b 32,808__
```

Now the second borrower. Kodiak Foods makes soup, [l0] and it missed its payments, too. [l1] It owes $800,000, [l2] and $80,000 of interest. [l3] That's [l3b] $880,000 on the books. [nd] The bank makes [m0] a new deal. It forgets the unpaid interest. [m1] Kodiak will pay back only $650,000, in three years. [m2] And at 4%, it'll pay $26,000 of interest a year. [m3] So all of its payments add up to [m3b] $728,000. [m4] And that's the whole test. Don't discount anything, [m4b] because this is a {TDR|T D R}. [gn] On the books, it owes $880,000. [n1] It'll only ever pay $728,000. [n2] So [n2b] $152,000 [n0] will never be paid, and [n2c] that's the gain. [ke] In the entry, [o1] the old note goes, [o2] and so does the interest. [o3] The new note goes on at $728,000. [o4] And the gain is $152,000. Look at that new note. [o3b] It's every payment that Kodiak will ever make, [o0] with the interest in it already. [ze] So from now on, [p0] every payment just shrinks the note. [p1] It starts at $728,000. [p2] In Year 3, Kodiak pays $26,000, and the interest expense [p2b] is zero. [p3] The next year is the same. [p4] And the last payment takes the note down [p4b] to nothing. [p5] That's what happened at {W&T|W and T} Offshore. It wasn't free money. [p5b] The interest was in the note already. [ng] But what if the bank gives up [aa0] only a little? [aa1] Say it cuts the loan to $780,000, [aa2] at 6%. [aa3] Then the payments add up to [aa3b] $920,400. [aa4] That's more than the $880,000 on the books, so [aa4b] there's no gain. [nr] So what happens to the extra? [bb1] The note stays at $880,000. [bb2] And the other $40,400 [bb0] is interest. [bb3] You spread it over the three years, with [bb3a] a new rate. [yr] Which rate? [xx1] The one that makes those payments worth [xx1b] $880,000 today. Here, [xx0] it's only 1.59%. [bb4] So in Year 3, the interest expense is [bb4b] $13,992. [bb5] The rest of the payment, [bb5b] $32,808, comes off the note.

## When the borrower is healthy (tenpct)

```screen
# Now say Kodiak Foods Corp. __@cc0 is healthy__
[left 38]
image handshake 1:1 w=480
[right]
table Its loan |
- @cc1 It owes | $1,000,000
- @cc2 It is due in | five years
- @cc3 The old rate | ((@cc3b=black 10%))
- @cc4 The new rate | ((@cc4b 7%))
text @cc5 No trouble, so __@cc5b=yellow no TDR__. Run the 10% test.
--- @pv
# What are the new payments __@dd0 worth today__?
table At the old rate, 10% | How | Worth today
- @dd1 Interest, $70,000 a year | × 3.790787 | $265,355
- @dd2 The loan, $1,000,000 | × 0.620921 | 620,921
- (total) @dd3 The new payments | | ((@dd3b $886,276))
--- @cm
# The change is __@yy0 more than 10%__
stack max=1000000 The old payments, worth $1,000,000 today
- @dd4 gray 1000000 $1,000,000
stack max=1000000 The new payments, worth $886,276 today
- @dd4b gray 886276 $886,276
- @dd4c (hatch) 113724 __@dd4c+0.3 $113,724__ ;; The change
eq @dd5 $113,724 ÷ $1,000,000 | @dd5b = ((@dd5b+0.3 11.4%))
text @dd6 So it is __@dd6b* an extinguishment__
--- @fe
# A fee can __@ee0 change the answer__
buckets h=230
- @ee1 ![banker] $20,000 to the bank
  - @ee2 __@ee2b It counts__: $906,276
  - @ee3 The change is now 9.4%
  - @ee4 __@ee4b* A modification__
- @ee5 ![lawyer] $20,000 to a lawyer
  - @ee6 __@ee6b=yellow It does not count__
  - @ee7 The change is still 11.4%
  - @ee8 __@ee8b* An extinguishment__
--- @ex
# With the lawyer, it is __@ff0 a new loan__
table The new loan, at today's rate of 8% | How | Fair value
- @ff1 Interest, $70,000 a year | × 3.992710 | $279,490
- @ff2 The loan, $1,000,000 | × 0.680583 | 680,583
- (total) @ff3 The new loan | | ((@ff3b=black $960,073))
--- @nl
# The old loan goes, and __@zz0 the new one comes on__
journal The day of the deal
- @ff4 Dr __@ff4+0.2 Notes payable__ (old) | 1,000,000
- @ff5 Cr __@ff5+0.2 Notes payable__ (new, net) | 960,073
- @ff5b Cr __@ff5b+0.2 Gain on extinguishment__ | 39,927
text @ff6 The lawyer's $20,000 is __@ff6b an issue cost__ of the new loan: // $960,073 - $20,000 = __@ff6c $940,073__ on the books
--- @mo
# With the bank's fee, it is __@gg0 the same old loan__
[left 36]
image pen-change 1:1 w=440
[right]
eq @gg1 $1,000,000 | @gg2 - $20,000 | @gg3 = ((@gg3+0.3=black $980,000))
list plain
- @gg4 __@gg4b=yellow No gain and no loss__
- @gg5 A new rate, about __@gg5b 7.49%__, // spreads the fee over five years
--- @ft
# The costs __@ii0 trade places__
table The cost | Extinguishment | Modification
- @ii1 Fee to the bank | @ii1b __@ii1c In the gain or loss__ | @ii1d __@ii1e Spread out__
- @ii2 Lawyers and others | @ii2b __@ii2c Spread out__ | @ii2d __@ii2e=yellow Expense now__
- @ii3 Old issue costs | @ii3b __@ii3c In the gain or loss__ | @ii3d __@ii3e Still spread out__
```

Now change one thing. Kodiak [cc0] is healthy. [cc1] It owes $1,000,000, [cc2] due in five years, [cc3] at [cc3b] 10%. [cc4] And the bank lowers the rate to [cc4b] 7%, because other banks would. [cc5] There's no trouble, so [cc5b] it can't be a {TDR|T D R}. You run the 10% test, and now you do discount. [pv] What are the new payments [dd0] worth today? You always use the old rate for that, 10%. [dd1] The interest is worth $265,355. [dd2] The loan itself is worth $620,921. [dd3] Together, that's [dd3b] $886,276. [cm] Now compare. [dd4] At the old rate, the old payments are worth just what Kodiak owes, $1,000,000. [dd4b] The new ones are worth less. [dd4c] The change is $113,724, [dd5] and out of a million, [dd5b] that's 11.4%. [yy0] It's over 10%, [dd6] so it's [dd6b] an extinguishment. [fe] But a fee can [ee0] change the answer. [ee1] Say Kodiak also pays the bank $20,000. [ee2] That's part of the deal between them, so [ee2b] it counts as one more payment, and the total is $906,276. [ee3] The change is only 9.4%, [ee4] so now [ee4b] it's a modification. [ee5] But what if the $20,000 goes to a lawyer? [ee6] The bank never gets it, so [ee6b] it doesn't count. [ee7] It's still 11.4%, [ee8] and [ee8b] still an extinguishment. [ex] Take the lawyer first. An extinguishment means the old loan is gone, and [ff0] there's a new one. It goes on at fair value, and today's rate is 8%. [ff1] The interest is worth $279,490, [ff2] and the loan, $680,583. [ff3] So the new loan is [ff3b] $960,073. [nl] In the entry, [ff4] $1,000,000 of old debt goes off the books. [ff5] $960,073 of new debt [zz0] comes on. [ff5b] The difference, $39,927, is a gain. [ff6] And what about the lawyer? That $20,000 is [ff6b] an issue cost of the new loan. It comes off, and leaves [ff6c] $940,073. [mo] Now take the bank's fee. In a modification, it's still [gg0] the same old loan. [gg1] The $1,000,000 stays, [gg2] and the fee comes off it. [gg3] That's $980,000. [gg4] There's [gg4b] no gain and no loss. [gg5] You just find the new rate, about [gg5b] 7.49%, and it spreads the fee over the five years. [ft] So look at the costs. They [ii0] trade places. [ii1] In an extinguishment, [ii1b] a fee to the bank [ii1c] goes in the gain or loss. [ii1d] In a modification, [ii1e] you spread it out. [ii2] Lawyers are the other way around. [ii2b] For a new loan, [ii2c] you spread the cost out. [ii2d] For the same old loan, [ii2e] it's an expense now. [ii3] And the old loan may have issue costs left. [ii3b] If the loan is gone, [ii3c] they go in the gain or loss. [ii3d] If it stays, [ii3e] so do they.

## The whole thing on one screen (recap)

```screen
# In trouble, or healthy?
recap
- @r1 :life-buoy: A TDR | __@r1b* Trouble__, and a concession
- @r2 :map: Paid with an asset | __@r2b* Two gains__
- @r3 :layers: An asset and new terms | __@r3b* The asset comes off first__
- @r4 :calculator: New terms | Books, less all payments, __@r4b=yellow* no discounting__
- @r5 :percent: Healthy borrower | The 10% test, __@r5b* at the old rate__
- @r6 :receipt: Fees in the test | __@r6b* The lender's__, never the lawyer's
```

Let's put it all together. [r1] A {TDR|T D R} needs a borrower [r1b] in trouble, and a lender that gives something up. [r2] If the borrower pays with an asset, there are [r2b] two gains, one on the asset and one on the debt. [r3] If there are new terms as well, [r3b] the asset comes off first, at what it's worth. [r4] For new terms, compare the books with all of the payments, [r4b] with no discounting. If there's a gain, there's no interest expense later. [r5] And if the borrower is healthy, run the 10% test [r5b] at the old rate. [r6] In that test, [r6b] the lender's fee counts, and the lawyer's doesn't.

## Where to go next (outro)

[links] So ask if the borrower is in trouble before you reach for a calculator. That one answer picks the rules. [next] In the next video, a company raises money without borrowing any. It sells its own stock. [date] Thanks for learning with us.
