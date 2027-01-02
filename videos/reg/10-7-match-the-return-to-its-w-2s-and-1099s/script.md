---
number: 10.7
title: Match the return // to its W-2s and 1099s
subtitle: Every box has a line, and some boxes are not income
bear: books
voice: Tegan
spoken: shine
links: How to Review Form 1040: the chapter, its practice questions, and a simulation
---

## The IRS has a copy (hook)

```screen
# The IRS has __@ti1 a copy__ of your forms
[left 40]
image form-wall 1:1 w=500
[right]
big @f1 About __@f1b 4.5 billion forms__ // in one year
list plain
- @f2 A computer matches them // with people's returns
- @f3 About __@f3b 987,000 cases__ // with a notice
- @f4 About __@f4b $5.9 billion__ more in tax // and interest
small @f1 IRS Data Book, fiscal year 2025, Table 3-8
--- @cp
# Did Astrid and Linus have __@ti2 that much__ income?
[left 40]
image couple 1:1 w=500 | @cp1 Astrid | @cp1+0.3 Linus
[right]
table Total income, 2026 |
- @d1 On their first draft | ((@d1b=black $243,850))
- @d2 What they really had | ((@d2b $86,420))
text @d3 They entered __@d3b=yellow* every box__ as income
```

To review a return, you match it to its W-2s and 1099s, because the IRS has [ti1] a copy of them, too. [f1] In fiscal year 2025, it got about [f1b] 4.5 billion forms like these. [f2] A computer matches them with people's returns. [f3] The IRS closed about [f3b] 987,000 cases where it had sent a notice about a difference, [f4] and assessed about [f4b] $5.9 billion more, with interest. [cp] So here's a stack to match. [cp1] It belongs to Astrid and Linus, who file together. [d1] On their first draft, their income is [d1b] $243,850. [ti2] But they really had [d2] [d2b] $86,420. What happened? [d3] They entered [d3b] every box as income. [title] In this video, we'll find [stack] the right line for each box, and [looks] the boxes that only look like income. We'll see what to do when [differ] a form is wrong, with a real case about [painter] a house painter, or when [none] there's no form at all. Then we'll look at [more] three more forms, find [basis] a missing basis, [sum] add it all up, and [letter] answer a letter from the IRS.

## One box, one line (stack)

```screen
# There are __@ti1 seven forms__ in the stack
[left 58]
table tight Form | From
- @s1 W-2 | Astrid's job at Polar Inc.
- @s2 1099-INT | A bank
- @s2 1099-DIV | A broker
- @s3 1099-R | Linus's old 401(k) plan
- @s4 1099-G | Their state
- @s5 1099-NEC | A music school
- @s6 1099-B | The broker, for two sales
[right]
image piano-tuner 1:1 w=440
--- @ln
# Three boxes go __@ti2 straight to a line__
svg h=520
<g data-at="a1"><text x="0" y="90" font-weight="500">W-2, box 1</text><text class="ax" x="0" y="140">Wages</text><text x="640" y="110" text-anchor="end">$74,000</text></g>
<trail y="96" stops="a1 740, a2 1180" />
<g data-at="a2"><text x="1260" y="110" font-weight="500" hl="a2b">Line 1a</text></g>
<g data-at="b1"><text x="0" y="250" font-weight="500">1099-INT, box 1</text><text class="ax" x="0" y="300">Interest</text><text x="640" y="270" text-anchor="end">$420</text></g>
<trail y="256" stops="b1 740, b2 1180" />
<g data-at="b2"><text x="1260" y="270" font-weight="500" hl="b2b">Line 2b</text></g>
<g data-at="c1"><text x="0" y="410" font-weight="500">1099-DIV, box 1a</text><text class="ax" x="0" y="460">Dividends</text><text x="640" y="430" text-anchor="end">$1,900</text></g>
<trail y="416" stops="c1 740, c2 1180" />
<g data-at="c2"><text x="1260" y="430" font-weight="500" hl="c2b">Line 3b</text></g>
```

There are [ti1] seven forms in the stack. [s1] Astrid has a W-2 from her job. [s2] There's interest from a bank, and dividends from a broker. [s3] Linus has an old 401(k) plan. [s4] Their state sent a refund. [s5] Linus tunes pianos for a music school, [s6] and they sold some investments. [ln] Three of the boxes go [ti2] straight to a line on {Form 1040|Form ten forty}. [a1] Box 1 of the W-2 has $74,000 of wages, [a2] for [a2b] line {1a|1 A}. [b1] The bank's $420 of interest [b2] is for [b2b] line {2b|2 B}. [c1] And $1,900 of dividends [c2] is for [c2b] line {3b|3 B}. The draft has all three, but it added something to two of them.

## Four boxes that only look like income (looks)

```screen
# Code DD is __@ti1 not pay__
[left 40]
image hospital 1:1 w=480
[right]
doc Form W-2 ;; Astrid, 2026
- @w1 Box 1, wages | $74,000
- @w2 Box 12, code DD | ((@w2b=black 14,200))
text @w3 The cost of her health plan: __@w3b* for information only__
--- @dv
# Box 1b is __@ti2 inside__ box 1a
stack max=1900 Box 1a, all of the dividends: $1,900
- @v1 green 1500 __@v1b $1,500__ ;; Box 1b, qualified: lower rates, line 3a
- @v2 gray 400 $400 ;; The rest
text @v3 The draft added them: __@v3b=yellow $3,400__
--- @rl
# His 401(k) went __@ti3 straight into an IRA__
[left 58]
table Form 1040 | Draft | Correct
- @r1 Line 5a: the whole amount | $62,000 | $62,000
- @r2 Line 5b: the taxable part | ((@r2b=black $62,000)) | ((@r2c $0))
- @r3 Line 5c: Rollover box | Empty | __@r3b* Checked__
[right]
image ira-shares 1:1 w=400
small @rl Form 1099-R, box 7, code G: a direct rollover
--- @rf
# The state gave back a tax __@ti4 they never deducted__
timeline pad=0 0..2
- @g0 year gray 0..1 2025
- @g0 year gray 1..2 2026
- @g1 0.5 They paid the state too much ;; And took // __@g1b the standard deduction__
- @g2 1.4 The state sent back $780 ;; Form 1099-G: __@g2b* not income__
text @g3 If they had __@g3b itemized__, and deducted that tax, // the refund __@g3c=yellow could be income__
```

The other boxes are harder. [w1] Go back to Astrid's W-2. [w2] Box 12 has [w2b] $14,200, with code {DD|D D}. [w3] That's what her health plan cost, and it's there [w3b] for information only. [ti1] It isn't pay, so it goes nowhere. [dv] On the dividend form, box {1a|1 A} is $1,900, [v1] and box {1b|1 B} is [v1b] $1,500. But 1b is [ti2] inside 1a. [v2] It's the part that gets lower rates. [v3] The draft added the two, and got [v3b] $3,400. [rl] Next, the {Form 1099-R|Form ten ninety-nine R}, for $62,000. Code G means a direct rollover, so the money went [ti3] straight into an IRA. [r1] The whole amount goes on line {5a|5 A}. [r2] The draft [r2b] taxed all of it, but line {5b|5 B} is [r2c] zero. [r3] And you [r3b] check the rollover box, so the IRS can see why. [rf] Last, a state tax refund of $780. [g0] Is that income? Look at the year before. [g1] In 2025, they took [g1b] the standard deduction. So the state gave back a tax that [ti4] they never deducted, [g2] and that [g2b] isn't income. [g3] If they had [g3b] itemized, and that tax had lowered their tax bill, [g3c] some or all of the refund would be income. So check last year's return first.

## Three ways to disagree (differ)

```screen
# Why would a form and a return __@ti1 not agree__?
cards h=230
- @c1 ![invoice] __@c1b A wrong form__ ;; Report what // is right
- @c2 ![piggybank] __@c2b Another owner__ ;; Subtract // their share
- @c3 ![coins] __@c3b No form__ ;; Report it // anyway
--- @nc
# The school typed __@ti2 one zero too many__
[left 40]
image receipts 1:1 w=460
[right]
table What the school paid Linus |
- @n1 On its __@n1c Form 1099-NEC__ | ((@n1b=black $41,000))
- (total) @n2 His invoices and bank deposits | ((@n2b $4,100))
--- @st
# So he takes __@ti3 four steps__
list numbers
- @t1 Ask the school for __@t1b a corrected form__
- @t2 Report __@t2b the right amount__, // even if the new form is late
- @t3 Attach __@t3b* a statement__ to Schedule C // that explains the difference
- @t4 Keep __@t4b the proof__
```

So why would a form and a return [ti1] not agree, when nobody made a mistake on the return? [c1] The form can be [c1b] wrong. [c2] The income can be [c2b] somebody else's, like a brother's share of a joint account. Then you report it all, and subtract his part. [c3] Or there's [c3b] no form at all. [nc] Take the first one. [n1] The music school sent [n1c] a 1099-NEC, the form for people who aren't employees. It says that the school paid Linus [n1b] $41,000. [n2] His invoices and his bank deposits say [n2b] $4,100. Somebody typed [ti2] one zero too many. [st] So he takes [ti3] four steps. [t1] He asks for [t1b] a corrected form. [t2] He reports [t2b] the right amount, even if the new form is late. [t3] If it is, he attaches [t3b] a statement to his Schedule C that explains the difference. [t4] And he keeps [t4b] the proof. Why is that so important?

## A painter and a wrong form (painter)

```screen
# A house painter had __@ti1 the same problem__
[left 40]
image house-painter 1:1 w=500
[right]
big One contractor's payments, 1984
list plain
- @p1 On the painter's return: __@p1b $10,800__
- @p2 On the contractor's 1099: __@p2b $35,305__
small Portillo v. Commissioner, federal appeals court, 1991
--- @wh
# What could the contractor __@ti2 prove__?
stack max=35305 The contractor's form: $35,305
- @k1 gray 10800 $10,800 ;; Reported
- @k2 green 3125 $3,125 ;; Missed
- @k3 (hatch) 21380 $21,380 ;; "Cash," __@k3b=yellow with no records__
text @k4 The IRS __@k4b=yellow taxed the whole gap__, because of the form
--- @ct
# The form alone was __@ti3 not enough__
[left 40]
image judge 1:1 w=460
[right]
big @ct In 1991, a court said that // the IRS's notice "__@q1b=line lacks any 'ligaments of fact.'__"
list plain
- @q2 He still owed tax // on __@q2b the $3,125__
- @q3 And lost $7,462 of supplies: // __@q3b=yellow no receipts__
--- @lw
# Then Congress wrote __@ti4 a rule__ for a case in court
buckets h=210
- @lw1 ![family-papers] The taxpayer
  - @lw1+0.4 __@lw1b Disputes__ the form, reasonably
  - @lw2 Has cooperated __@lw2b fully__
- @lw3 ![exhibits] The IRS has to bring
  - @lw3+0.4 __@lw3b* More than the form__
```

Because the IRS may believe the form. A house painter had [ti1] the same problem. [p1] For 1984, he'd reported [p1b] $10,800 from one contractor. [p2] The contractor's 1099 said [p2b] $35,305. [wh] So what could the contractor [ti2] prove? [k1] It had checks for the $10,800, [k2] and for $3,125 more, which the painter agreed he'd missed. [k3] It said that the rest was cash, but it had [k3b] no records. [k4] The IRS still [k4b] taxed him on all of it, because of the form. [ct] In 1991, a federal appeals court said that the form alone was [ti3] not enough. The IRS's notice, it said, [q1b] "lacks any ligaments of fact." But this doesn't mean that you can ignore a 1099. [q2] He still owed tax on [q2b] the $3,125, [q3] and he lost a deduction for supplies, because he had [q3b] no receipts. [lw] Since then, Congress has written [ti4] a rule. [lw1] If you reasonably [lw1b] dispute a form, and it gets to court, [lw2] and you've cooperated [lw2b] fully, [lw3] the IRS has to bring [lw3b] more than the form.

## Income with no form (none)

```screen
# No form, but __@ti1 still income__
[left 38]
image coin-jar 1:1 w=440
[right]
big @e1 $850 in cash, from the neighbors
list plain
- @e2 Neighbors send __@e2b no form__
- @e3 For 2026, a business sends one only // from __@e3b $2,000__, up from __@e3c=black $600__
- @e4 Linus __@e4b* reports all of it__
--- @mi
# People get more wrong when __@ti3 nobody reports it__
columns h=400 %
- @mi1 gray Wages, // with a W-2 | 1%
- @mi2 gray A form, but // no withholding | 6%
- @mi3 green Little or // no reporting | ((@mi3+0.6 55%))
small @mi1 Income misreported: the IRS's estimates for 2014 to 2016, Publication 5869
--- @sc
# Now the piano work __@ti2 is right__
[left 62]
table Schedule C | Draft | Correct
- @z1 The music school | $41,000 | $4,100
- @z2 The neighbors | 0 | ((@z2b=black 850))
- @z3 Tools and travel | (950) | (950)
- (total) @z4 Net profit, line 31 | ((@z4c=black $40,050)) | ((@z4b $4,000))
[right]
image piano-tuner 1:1 w=400
```

Now the opposite. Linus also tuned pianos for his neighbors, [e1] for $850 in cash. [e2] Neighbors [e2b] don't send a form. [e3] And for 2026, a business generally sends one only if it paid him [e3b] $2,000 or more. That used to be [e3c] $600. So more income comes with no form now, but it's [ti1] still income, and [e4] he [e4b] reports all of it. [mi] Not everybody does. The IRS estimates how much income people get wrong. [mi1] For wages, it's about 1%. [mi2] With a form but no withholding, it's 6%. [mi3] And when [ti3] nobody reports it, or almost nobody, it's 55%. That's why you ask. [sc] Put that on his Schedule C. [z1] It has $4,100 from the school, [z2] and [z2b] $850 from the neighbors. [z3] Take off $950 for tools and travel. [z4] His net profit is [z4b] $4,000, so now [ti2] it's right. The draft had [z4c] $40,050.

## Three forms they didn't get (more)

```screen
# What about __@ti1 unemployment and gambling__?
buckets h=210
- @v1 ![closed-office] Form 1099-G, box 1
  - @v1 Unemployment pay
  - @v1b __@v1b All of it is income__
- @v2 ![lottery-balls] Form W-2G
  - @v2 Gambling winnings
  - @v2b __@v2b All of it is income__
  - @v3 Losses: __@v3b=yellow only if you itemize__
--- @hs
# What did __@ti2 the health savings__ pay for?
buckets h=200
- @h1 ![pretax-pharmacy] Medical bills
  - @h1 __@h1b* Not income__
- @h2 ![boat] Anything else
  - @h2 __@h2b Income__
  - @h3 Plus __@h3b=yellow 20% more__, before age 65
small @hs Form 1099-SA shows only how much came out
```

Before the last form, here are three that Astrid and Linus didn't get, but that you should know. [v1] A 1099-G can also show [ti1] unemployment pay, in box 1. [v1b] All of that is income. [v2] And a W-2G shows what somebody won at gambling. [v2b] That's all income, too. [v3] You never subtract the losses there. They're an itemized deduction, so without itemizing, [v3b] you get nothing for them. [hs] The third one is a 1099-SA, for money that came out of [ti2] a health savings account. It only says how much. [h1] If it paid medical bills, it [h1b] isn't income. [h2] If it paid for anything else, it's [h2b] income, [h3] and there's [h3b] an extra 20% tax, unless the owner is 65 or disabled. So ask for the receipts.

## Two sales with no basis (basis)

```screen
# The broker left the basis __@ti1 blank__
doc Form 1099-B ;; Two sales in 2026
- @b1 Grizzly Inc. shares: proceeds | ((@b4=black $38,000))
- @b1 Cost or other basis | __@b1b=yellow Blank__
- @b2 A mutual fund: proceeds | $31,000
- @b2 Cost or other basis | __@b2b=yellow Blank__
text @b3 A blank basis __@b3b* does not mean zero__
--- @ih
# She __@ti2 inherited__ the Grizzly Inc. shares
[left 38]
image old-shares 1:1 w=460
[right]
table Grizzly Inc. shares |
- @i1 Sold in June 2026 | $38,000
- @i2 Worth in February, when her aunt died | ((@i2b=black (36,500)))
- (total) @i3 Gain | ((@i3b $1,500))
--- @i8
# How does the return show __@i8t an inheritance__?
doc Form 8949, Part II ;; __@i4b* Long-term__, after four months
- @i5 Column (a), property | Grizzly Inc. shares
- @i6 Column (b), date acquired | __@i6b* INHERITED__
- @i7 Column (d), proceeds | $38,000
- @i7 Column (e), basis | 36,500
- (total) @i9 Column (h), gain | $1,500
--- @fd
# The fund __@ti3 bought more shares__ for them
stack max=31000 The fund, sold for $31,000
- @j1 gray 20000 $20,000 ;; They paid in 2000
- @j2 dark 6400 __@j2b $6,400__ ;; Reinvested
- @j3 green 4600 __@j3b $4,600__ ;; Gain
text @j4 They paid tax on those dividends in the years they came: __@j4b* part of the basis__
text @j5 The draft left them out, so its gain was __@j5b=yellow $11,000__
--- @fm
# Where does __@ti4 the right basis__ go?
table Form 8949 | Blank on the form | Reported wrong
- @m1 Column (e), basis | __@m1b* The right one__ | @m3 __@m3b The broker's__
- @m2 Columns (f) and (g) | Nothing | Code B, and __@m2b* the difference__
```

Now the last form in their stack, from the broker, for two sales. [b1] It shows what they got for some shares of Grizzly Inc., but the basis is [ti1] [b1b] blank. [b2] And for a mutual fund, [b2b] it's blank again. [b3] A blank basis [b3b] doesn't mean zero. But the draft used zero for the shares, so it taxed all [b4] $38,000. [ih] Take those shares first. [i1] Astrid sold them for $38,000. But she had [ti2] inherited them from her aunt, [i2] so her basis is what they were worth when her aunt died, [i2b] $36,500. [i3] Her gain is only [i3b] $1,500. [i8] On {Form 8949|Form eighty-nine forty-nine}, [i5] you list the shares, [i6] and for the date, you write the word [i8t] [i6b] inherited. [i7] Then the two amounts, [i9] and the gain. She only held them for four months, but inherited property is always [i4b] long-term. [fd] The fund is different. [j1] They paid $20,000 for it. [j2] Then, for years, the fund kept their dividends, and [ti3] bought more shares with them. That was [j2b] $6,400. [j4] They paid tax on those dividends in the years they came, so they're [j4b] part of the basis. [j3] The gain is [j3b] $4,600. [j5] The draft forgot those dividends, and had [j5b] $11,000. [fm] So where does [ti4] the right basis go on Form 8949? [m1] When the broker's form is blank, [m1b] the right one goes in column {(e)|E}, and there's nothing to adjust. [m3] When the broker reported a wrong one to the IRS, [m3b] you leave the broker's number there. [m2] Then you put code B in column {(f)|F}, and [m2b] the difference in column {(g)|G}.

## What they really had (sum)

```screen
# From $243,850 __@ti1 to $86,420__
bridge h=430 $
- @l1 (start) Draft | 243,850
- @l2 Health // plan | -14,200
- @l3 Dividends | -1,500
- @l4 Rollover | -62,000
- @l5 Gains | ((@l5b=black -42,900))
- @l6 Refund | -780
- @l7 Pianos | ((@l7b=black -36,050))
- @l8 (total) Line 9 | 86,420
--- @se
# The piano work changes __@ti2 one more line__
[left 58]
table Schedule SE |
- @se1 Net profit | $4,000
- @se2 Self-employment tax | ((@se2b=black $565))
- @se3 Half of it, taken off income | (283)
- (total) @se4 AGI, line 11a | ((@se4b $86,137))
[right]
image calculator-tape 1:1 w=380
```

Now correct the draft. [l1] It started at $243,850. [l2] The health plan comes out, [l3] and the dividends that were counted twice. [l4] So does the rollover. [l5] The gains lose [l5b] $42,900, [l6] the refund goes, [l7] and the piano work loses [l7b] $36,050. [l8] So the total income on line 9 is [ti1] $86,420. [se] The piano work changes [ti2] one more line. [se1] On $4,000 of profit, [se2] Linus owes [se2b] $565 of self-employment tax, [se3] and half of that comes off their income. [se4] So their AGI is [se4b] $86,137.

## A letter from the IRS (letter)

```screen
# What if she had __@ti1 left a sale off__?
[left 38]
image letter 1:1 w=440
[right]
table Grizzly Inc. shares |
- @x1 On the return | $0
- @x2 On the broker's form | $38,000
- @x3 The IRS may propose to add | ((@x3b=black $38,000))
- (total) @x4 The right change | ((@x4b $1,500))
--- @cp2
# A CP2000 is __@ti2 a proposal, not a bill__
buckets h=200
- @y1 ![check] They agree
  - @y1+0.4 __@y1b Sign and send it back__
  - @y2 No amended return
- @y3 ![notes] They don't
  - @y3+0.4 __@y3b* A signed statement__
  - @y4 __@y4b Copies__ of the proof
--- @tm
# The answer is due __@y7b in 30 days__
timeline pad=0 0..12
- @tm year gray 0..3 The CP2000
- @y5 year gray 3..7.2 No answer
- @y5 year gray 7.2..12
- @y7 3 __@y7c 30 days__ ;; The answer is due
- @y5 7.2 __@y5b=yellow A notice of deficiency__ ;; By certified mail
- @y6 10.8 __@y6b 90 days__ ;; To go to Tax Court
text @y8 Is the same mistake in an earlier year? __@y8b Amend that return__
--- @ow
# Or let __@ti3 the return explain itself__
table When the form shows | The return shows
- @o1 A rollover | Line 5a, and __@o1b the box__
- @o2 Somebody else's interest | All of it, less __@o2b their share__
- @o3 Too much pay | __@o3b A statement__ with Schedule C
- @o4 No basis | The sale, with __@o4b the right one__
```

What if Astrid had [ti1] left the Grizzly shares off, because an inheritance isn't income? [x1] Then the return shows nothing, [x2] and the broker's form shows $38,000. [x3] So she could get a letter that adds [x3b] all of it to her income. [x4] The right change is [x4b] $1,500. [cp2] The letter is called a {CP2000|C P two thousand}. It's [ti2] a proposal, not a bill. [y1] If they agree, they [y1b] sign it, and [y2] they don't need to amend the return if nothing else changes. [y3] If they don't, they send [y3b] a signed statement [y4] and [y4b] copies of the proof. [tm] How long do they have? [y7] The answer is due [y7b] within [y7c] 30 days of the date on the letter. [y5] If they never answer, the IRS sends a [y5b] notice of deficiency, by certified mail. [y6] Then they have [y6b] 90 days to take it to Tax Court, before there's a bill. [y8] And if they made the same mistake in an earlier year, they don't wait for another letter. They [y8b] amend that return, too. [ow] But it's better to let [ti3] the return explain itself. [o1] If there's a rollover, show all of it, and [o1b] check the box. [o2] If some of the interest is somebody else's, show it all, and then subtract [o2b] their share. [o3] If a form has too much pay, attach [o3b] a statement. [o4] And if it has no basis, list the sale anyway, with [o4b] the right one.

## The whole thing on one screen (recap)

```screen
# Match the form, then __@ti1 ask what it is__
recap
- @u1 :files: Every form | Find it on the return: __@u1b* the IRS has a copy__
- @u2 :eye-off: Not income | Code DD, box 1b, a rollover, __@u2b* some refunds__
- @u3 :file-x: A wrong form | __@u3b* The right amount__, and a statement
- @u4 :hand-coins: No form | __@u4b* Still income__
- @u5 :circle-help: A blank basis | __@u5b* Not zero__: find the real one
- @u6 :mail-open: A CP2000 | A proposal: __@u6b* answer in 30 days__
```

Here's the whole thing. [u1] Find every form on the return, because [u1b] the IRS has a copy. [ti1] Then ask what each box is. [u2] Code {DD|D D}, box {1b|1 B}, a rollover, and [u2b] some refunds aren't new income. [u3] If the form is wrong, report [u3b] the right amount, and explain it. [u4] If there's no form, it's [u4b] still income. [u5] A blank basis [u5b] isn't zero, so look for the real one. [u6] And a {CP2000|C P two thousand} is a proposal, so [u6b] answer it in 30 days.

## Where to go next (outro)

[links] The best return is one that answers the question before the IRS asks it. [next] In the next video, a draft return has a loss on almost every page, and most of them don't belong there. [date] Before then, close your eyes and list today's main points.
