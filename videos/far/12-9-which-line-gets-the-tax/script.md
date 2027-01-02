---
number: 12.9
title: Which line gets the tax
subtitle: Splitting a year's tax, and tax on an investee's earnings
bear: idea
voice: Gillian
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## One tax bill, several lines (hook)

```screen
# __@ye One year's tax__ __@sp* is split__ between several lines
[left 38]
image sorting 1:1 w=500
[right]
big @ip It is called __@ip1* intraperiod tax allocation__
list plain
- @in "Intra" means __@in1 within__
- @in2 One year's tax, shared out // __@in3 within that same year__
--- @pl
# The tax can go to __@pl1 four places__
table Where | What belongs there
- @p1 __@p1+0.2 Continuing operations__ | The business that __@p1b carries on__
- @p2 __@p2+0.2 Discontinued operations__ | A business that was __@p2b sold or closed__
- @p3 __@p3+0.2 Other comprehensive income (OCI)__ | Gains that __@p3b skip net income__
- @p4 __@p4+0.2 Equity__ | Changes made __@p4b in retained earnings__
--- @ru
# One rule sorts __@ru0 all four__
big @ru1 The tax follows __@ru2* whatever caused it__
buckets h=230
- @g1 ![coins] A gain
  - @g2 Takes __@g2b its tax__ along
- @l1 ![share-drop] A loss
  - @l2 Takes __@l2b its tax saving__ along
```

A company gets one income tax bill [ye] for the year. But its statements don't show all of that tax on one line. [sp] They split it between several lines. [ip] That's called [ip1] intraperiod tax allocation. [in] "Intra" means [in1] within. [in2] So you're sharing out one year's tax [in3] within that same year. [pl] There are [pl1] four places it can go. [p1] Most of it goes to continuing operations, the business that [p1b] carries on. [p2] Some can go to discontinued operations, a business that was [p2b] sold or closed. [p3] Some can go to other comprehensive income, or OCI, for gains that [p3b] skip net income. [p4] And some can go straight to equity, [p4b] in retained earnings. [ru] One rule sorts [ru0] all four. [ru1] The tax follows [ru2] whatever caused it. [g1] So a gain [g2] takes [g2b] its tax along, [l1] and a loss [l2] takes [l2b] its tax saving. [title] In this video, we'll split one company's tax, line by line. We'll do [order] the business that carries on, [disc] the one that was sold, [oci] a gain in OCI, and [equity] an old mistake. Then we'll see [noback] what a new tax rate does, and finish with [investee drd foreign] the tax on another company's profit.

## Continuing operations go first (order)

```screen
# Panda Manufacturing Corp. __@a1 makes skis__
[left 38]
image ski-factory 1:1 w=500
[right]
big @a2 It used to make __@a2b snowmobiles__, too
list plain
- @a3 In Year 1, it __@a3b sold that whole business__
- @a4 Its tax rate is __@a4b 21%__
--- @fa
# This is Year 1, __@fa1 before any tax__
cards h=230
- @f1 ![skis] __@f1+0.2 Skis__ ;; A profit of ((@f1b=black $800,000))
- @f2 ![city-bond] __@f2+0.2 City bonds__ ;; __@f2b $40,000__ of that profit // is __@f2c never taxed__
- @f3 ![snowmobile] __@f3+0.2 Snowmobiles__ ;; A loss of ((@f3b=black $150,000))
--- @al
# The tax is split __@al1 in this order__
list numbers
- @o1 Work out the tax on continuing operations __@o1b* alone__ ;; @o1c As if nothing else had happened this year
- @o2 Then look at each other item ;; @o2b Give it __@o2c* the tax that it adds, or saves__
--- @ct
# So, for now, __@ct1 forget the snowmobiles__
[left 38]
image ski-maker 1:1 w=480
[right]
eq @c1 $800,000 | @c2 - $40,000 | @c3 = __@c3+0.3 $760,000__
eq @c4 $760,000 | @c4+0.4 × 21% | @c5 = ((@c5+0.3 $159,600))
text @c6 This is the tax on __@c6b continuing operations__
```

Panda Manufacturing Corp. [a1] makes skis. [a2] It used to make [a2b] snowmobiles, too, [a3] but in Year 1, it [a3b] sold that whole business. [a4] Its tax rate is [a4b] 21%. [fa] Here's Year 1, [fa1] before any tax. [f1] The skis, which carry on, made a profit of [f1b] $800,000. [f2] And [f2b] $40,000 of that is interest on some city bonds, which is [f2c] never taxed. [f3] The snowmobiles had a loss of [f3b] $150,000, counting the sale. [al] Now, [al1] the order matters. [o1] First, you work out the tax on continuing operations [o1b] alone, [o1c] as if nothing else had happened this year. [o2] Only then do you look at each of the other items, [o2b] and give it [o2c] the tax that it adds, or saves. [ct] So, for now, [ct1] forget the snowmobiles. [c1] Start with the $800,000, [c2] and take out the $40,000 of bond interest. [c3] That leaves $760,000. [c4] At 21%, [c5] the tax is $159,600. [c6] That's the whole tax on [c6b] continuing operations.

## The business it sold (disc)

```screen
# The loss __@d0 cuts the tax bill__
[left 34]
image snowmobile 1:1 w=440
[right]
eq @d1 $150,000 | @d2 × 21% | @d3 = ((@d3+0.3 $31,500))
stack max=150000 The loss on the snowmobiles
- @s1 green 31500 __@s1b $31,500__ ;; Tax saved
- @s2 gray 118500 __@s2b $118,500__ ;; Loss that is left
text @nt "Net of tax" means __@nt1* after its own tax__
--- @is
# The snowmobiles get __@is1 a line of their own__
statement Panda Manufacturing Corp. ;; Income Statement, Year 1 | Amount
- @i1 Income before income taxes | $800,000
- @i2 Income tax expense | ((@i2b=black (159,600)))
- @i3 (total) __@i3b Income from continuing operations__ | 640,400
- @i4 Loss from discontinued operations, __@i4b* net of tax__ | ((@i4c=black (118,500)))
- @i5 (double) __@i5b=arrow Net income__ | ((@i5c $521,900))
--- @tr
# The tax return __@tr1=yellow does not show the split__
[left 38]
image tax-return 1:1 w=460
[right]
eq @t1 $159,600 | @t2 - $31,500 | @t3 = ((@t3+0.3=black $128,100))
list plain
- @t4 This is __@t4b the tax for the whole year__
- @t5 It is __@t5b=yellow not__ the tax on continuing operations
--- @cmp
# What if you use __@k0=yellow the wrong figure__?
table Year 1 | Split | Not split
- @k1 Income tax expense | $159,600 | @k1b __@k1b+0.2=yellow $128,100__
- @k2 Income from continuing operations | 640,400 | @k2b __@k2b+0.2=yellow 671,900__
- @k3 Loss from discontinued operations | (118,500) | @k3b __@k3b+0.2=yellow (150,000)__
- @k4 (double) Net income | $521,900 | @k4b ((@k4b+0.2=black $521,900))
text @k5 Net income is right both times, __@k5b* so it can't warn you__
--- @ga
# What if the sale had made __@ga1 a gain__?
[left 38]
image company-handover-deal 1:1 w=480
[right]
eq @g3 $100,000 | @g3+0.4 × 21% | @g4 = __@g4+0.3 $21,000__
eq @g5 $100,000 | @g5+0.3 - $21,000 | @g6 = ((@g6+0.3 $79,000))
text @g7 A gain brings __@g7b* its own tax__
```

Now the snowmobiles. [d0] Their loss lowers the income on Panda's tax return, so it cuts the tax bill. [d1] The loss was $150,000. [d2] At 21%, [d3] that saves $31,500. [s1] So part of the loss [s1b] comes back as a tax saving, [s2] and $118,500 is [s2b] the loss that's left. [nt] That's what "net of tax" means. It's the amount [nt1] after its own tax. [is] On the income statement, [is1] it gets a line of its own. [i1] Start with the $800,000 before tax. [i2] Take off [i2b] the $159,600, [i3] and you have [i3b] income from continuing operations, $640,400. [i4] Under it goes the loss from discontinued operations, [i4b] net of tax, [i4c] $118,500. [i5] And [i5b] net income is [i5c] $521,900. [tr] Here's the trap. Panda's tax return [tr1] doesn't show this split. [t1] It has the $159,600, [t2] less the $31,500 saving, [t3] so all it shows is $128,100. [t4] That's the tax [t4b] for the whole year. [t5] It's [t5b] not the tax on continuing operations. [cmp] So what if you put [k0] that figure in by mistake? [k1] The tax expense [k1b] is too low. [k2] Income from continuing operations comes out [k2b] too high, at $671,900. [k3] And the loss [k3b] shows at its full $150,000. [k4] But net income [k4b] is the same both ways, [k5] [k5b] so it can't warn you. [ga] And what if the snowmobiles had been sold at [ga1] a gain? [g3] Say it's $100,000. [g4] The tax on that is $21,000, [g5] so the line shows the gain [g6] at $79,000. [g7] A gain brings [g7b] its own tax.

## A gain that skips net income (oci)

```screen
# Panda Manufacturing Corp. __@b0 owns some bonds__
[left 38]
image bond 1:1 w=480
[right]
big @b1 They are __@b1b* available for sale__
list plain
- @b2 In Year 1, their value __@b2b rises by $90,000__
- @b3 It has __@b3b not sold them__
- @b4 So the gain goes __@b4b* in OCI__
--- @dt
# The tax comes __@dt1 when it sells them__
[left 38]
image calendar 1:1 w=460
[right]
eq @u1 $90,000 | @u2 × 21% | @u3 = ((@u3+0.3 $18,900))
list plain
- @u4 There is __@u4b nothing to pay this year__
- @u5 It is a __@u5b* deferred tax liability__
--- @en
# The gain and its tax __@en1 go in together__
journal December 31, Year 1
- @j1 Dr __@j1b Fair value adjustment__ | 90,000
- @j2 Cr __@j2b* Deferred tax liability__ | 18,900
- @j3 Cr __@j3b Unrealized gain on bonds (OCI)__ | 71,100
text @j4 Income tax expense __@j4b=yellow is not in this entry__
--- @ci
# The statement goes on, __@ci1 below net income__
statement Panda Manufacturing Corp. ;; Statement of Comprehensive Income, Year 1 | Amount
- @v1 Net income | $521,900
- @v2 Unrealized gain on bonds, __@v2b* net of tax__ | ((@v2c=black 71,100))
- @v3 (double) __@v3b=arrow Comprehensive income__ | ((@v3c $593,000))
```

The third place is OCI. [b0] Panda also owns some bonds. [b1] It may sell them before they're due, so they're called [b1b] available for sale. [b2] In Year 1, their value [b2b] rises by $90,000. [b3] Panda [b3b] hasn't sold them, [b4] so the gain skips net income, and goes [b4b] in OCI. [dt] Does that gain have any tax? It does, [dt1] but only when Panda sells the bonds. [u1] The gain is $90,000. [u2] At 21%, [u3] the tax will be $18,900. [u4] There's [u4b] nothing to pay this year, [u5] so it's [u5b] a deferred tax liability. [en] In the entry, [en1] the gain and its tax go in together. [j1] Debit [j1b] the fair value adjustment for $90,000, because the bonds are worth more. [j2] Credit [j2b] the deferred tax liability for $18,900. [j3] And credit [j3b] the gain in OCI for what's left, $71,100. [j4] Income tax expense [j4b] isn't in this entry at all, because the tax went where the gain went. [ci] The statement goes on [ci1] below net income. [v1] You have the $521,900. [v2] Add the gain, [v2b] net of tax, [v2c] $71,100. [v3] And you get [v3b] comprehensive income, [v3c] $593,000.

## An old mistake (equity)

```screen
# Panda Manufacturing Corp. finds __@e0 an old mistake__
[left 38]
image old-folder 1:1 w=480
[right]
big @e1 Year 0 __@e1b left out $20,000 of repairs__
list plain
- @e2 So Year 0's profit was __@e2b too high__
- @e3 That is __@e3b=yellow not__ an expense of Year 1
- @e4 It comes out of __@e4b* retained earnings__
- @e5 This is __@e5b a prior period adjustment__
--- @ta
# Its tax saving goes __@ta1 to the same place__
tacct Retained earnings
- @x1 left Repairs left out | ((@x1b=black 20,000))
- @x2 right __@x2b* Tax saved__, at 21% | ((@x2c=black 4,200))
- @x3 left (total) Net decrease | ((@x3b 15,800))
--- @al4
# Here is all of Year 1's tax, __@al5 piece by piece__
table What caused it | Tax | Where it goes
- @q1 The skis | $159,600 | __@q1b Continuing operations__
- @q2 The snowmobiles | (31,500) | __@q2b Discontinued operations__
- @q3 The bonds | 18,900 | __@q3b OCI__
- @q4 The old mistake | (4,200) | __@q4b Retained earnings__
```

The last place is equity. [e0] Panda looks at its old files, and finds a mistake. [e1] In Year 0, the year before, it [e1b] left out $20,000 of repairs. [e2] So that year's profit was [e2b] too high. [e3] You [e3b] don't charge those repairs to Year 1. [e4] You take them out of [e4b] the retained earnings that Year 1 started with. [e5] That's called [e5b] a prior period adjustment. [ta] And the tax goes [ta1] to the same place. [x1] The repairs take out [x1b] $20,000. [x2] They also [x2b] save tax, and 21% of $20,000 is [x2c] $4,200. That goes back in. [x3] So retained earnings fall by [x3b] $15,800. [al4] Now we've placed all of Year 1's tax, [al5] piece by piece. [q1] The tax on the skis is in [q1b] continuing operations. [q2] The snowmobiles' tax saving is in [q2b] discontinued operations. [q3] The tax on the bonds is in [q3b] OCI. [q4] And the old mistake's tax is in [q4b] retained earnings. Each piece sits with whatever caused it.

## Then the tax rate changes (noback)

```screen
# In Year 2, a new law __@n0 raises the rate__
[left 38]
image government 1:1 w=480
[right]
timeline 0..2 pad=0
- @n1 year gray 0..1 Year 1: 21%
- @n2 year green 1..2 Year 2: 25%
list plain
- @n3 The bonds still have __@n3b the same $90,000 gain__
- @n4 But its tax __@n4b will now be 25%__
--- @co
# The liability __@co1 has to grow__
[left 50]
columns h=360 max=24000 $
- @m1 At 21% | ((@m1b=black 18900))
- @m2 green At 25% | ((@m2b=black 22500))
[right]
eq @m3 $22,500 - $18,900 | @m4 = ((@m4+0.3 $3,600))
text @m5 That is __@m5b more tax, on the same gain__
--- @wh
# Who gets __@wh1 the extra $3,600__?
buckets h=220
- @w1 ![bond] OCI
  - @w2 It took __@w2b the first $18,900__
  - @w3 __@w3b=yellow But it gets none of this__
- @w4 ![ski-maker] Continuing operations
  - @w5 Takes __@w5b* all $3,600__
  - @w6 __@w6b* The new law__ caused it, not the bonds
--- @je
# The rule is called __@je1* no backward tracing__
journal Year 2, when the law is signed
- @y1 Dr __@y1b* Income tax expense__ | 3,600
- @y2 Cr __@y2b Deferred tax liability__ | 3,600
list plain
- @y3 You don't follow the tax __@y3b back to where it started__
- @y4 A new gain in Year 2 still takes __@y4b its tax to OCI__
```

Now it's Year 2, and [n0] a new law raises the tax rate. [n1] It was 21%, [n2] and now it's 25%. [n3] The bonds still have [n3b] the same $90,000 gain. [n4] But when Panda sells them, its tax [n4b] will be 25%. [co] So the liability [co1] has to grow. [m1] It was [m1b] $18,900. [m2] At 25%, it's [m2b] $22,500. [m3] Take one from the other, [m4] and that's $3,600 [m5] [m5b] more tax, on the same gain. [wh] So who gets [wh1] the extra $3,600? [w1] You might say OCI, [w2] because it took [w2b] the first $18,900. [w3] But [w3b] it gets none of this. [w4] Continuing operations [w5] [w5b] takes all of it. [w6] Think about what caused it. [w6b] The bonds didn't do anything new. The law did. [je] This rule is called [je1] no backward tracing. [y1] You debit [y1b] income tax expense for $3,600, [y2] and credit [y2b] the deferred tax liability. [y3] You don't follow the tax [y3b] back to where it started. [y4] But if the bonds gain more in Year 2, that new gain still takes [y4b] its own tax to OCI.

## Profit that hasn't been paid out (investee)

```screen
# In Year 3, it buys __@k00 30% of Koala Parts Inc.__
[left 38]
image stake 1:1 w=460
[right]
big @h1 Koala Parts Inc. makes __@h1b ski boots__
list plain
- @h2 With 30%, Panda Manufacturing Corp. // has __@h2b a real say__
- @h3 So it uses __@h3b* the equity method__
- @h4 It books 30% of the profit, __@h4b paid out or not__
--- @sh
# Most of its share __@sh1 has not been paid out__
eq @r1 $600,000 profit | @r1+0.5 × 30% | @r2 = ((@r2+0.3=black $180,000))
stack max=180000 Panda Manufacturing Corp.'s share
- @r3 gray 60000 __@r3b $60,000__ ;; Paid out
- @r4 green 120000 __@r4b $120,000__ ;; Still at Koala Parts Inc.
--- @br
# The books and the tax return __@br1 don't agree__
buckets h=210
- @z1 ![ledger] The books
  - @z1b Count __@z1c all $180,000__
- @z2 ![tax-return] The tax return
  - @z2b Counts only __@z2c the $60,000__ paid out
text @z3 The other $120,000 will be taxed later: __@z3b* a temporary difference__
```

That leaves tax on another company's profit. In Year 3, Panda buys [k00] 30% of Koala Parts Inc., [h1] which makes [h1b] ski boots. [h2] With 30%, Panda has [h2b] a real say in how Koala is run, [h3] so it uses [h3b] the equity method. [h4] That means it books 30% of Koala's profit, [h4b] whether that's paid out or not. [sh] [r1] In Year 3, Koala earns $600,000, [r2] so Panda books $180,000. [r3] Koala paid [r3b] $60,000 of that to Panda, as dividends. [r4] But [sh1] most of it, [r4b] $120,000, is still at Koala. [br] So the books and the tax return [br1] don't agree. [z1] The books [z1b] count [z1c] all $180,000. [z2] The tax return [z2b] counts only [z2c] the $60,000 that was paid out. [z3] The other $120,000 will be taxed later, when it's paid out. So it's [z3b] a temporary difference, and it needs a deferred tax liability.

## Part of a dividend is tax-free (drd)

```screen
# A dividend from a U.S. company gets __@dr0 a tax break__
[left 38]
image twice-sliced-pie 1:1 w=460
[right]
big @dr1 The __@dr1b* dividends-received deduction__
list plain
- @dr2 Koala Parts Inc. __@dr2b has already paid tax__ // on this profit
- @dr3 So the law __@dr3b does not tax all of it__ again
--- @ow
# The break depends on __@ow0 how much you own__
table You own | You deduct | That leaves taxed
- @ow1 Less than 20% | 50% | 50%
- @ow2 20% or more, but less than 80% | ((@ow2b=black 65%)) | @ow2c ((@ow2d 35%))
- @ow3 80% or more | 100% | @ow3b Nothing
--- @st
# For Panda Manufacturing Corp., __@st0 only 35% is taxed__
table Its share of the profit | Not paid out yet | Paid out
- @st1 Dividends, before the deduction | ((@st1b=black $120,000)) | @pa1 ((@pa1b=black $60,000))
- @st2 The 35% that is taxed | @st3 ((@st3+0.2=black $42,000)) | @pa3 ((@pa3+0.2=black $21,000))
- @st5 (total) Tax, at 25% | @st6 ((@st6+0.2 $10,500)) | @pa6 ((@pa6+0.2 $5,250))
- @st7 The kind of tax | @st7 __@st7b* Deferred__ | @pa7 __@pa7b* Current__
--- @ke
# The entry has __@ke0 both parts__
journal December 31, Year 3
- @ke1 Dr __@ke1b Income tax expense__ | 15,750
- @ke2 Cr __@ke2b Income taxes payable__ | 5,250
- @ke3 Cr __@ke3b* Deferred tax liability__ | 10,500
--- @se
# How will the money __@se0 come home__?
buckets h=200
- @se1 ![cash] As dividends
  - @se2 65% is deducted
  - @se3 The liability is __@se3b $10,500__
- @se4 ![handshake] By selling the shares
  - @se5 __@se5b=yellow Nothing is deducted__
  - @se6 $120,000 × 25% = __@se6b=yellow $30,000__
```

But don't multiply by the tax rate yet. A dividend from another U.S. company gets [dr0] a tax break, [dr1] called [dr1b] the dividends-received deduction. [dr2] Here's why. Koala [dr2b] has already paid tax on this profit. [dr3] So when it passes some on to Panda, the law [dr3b] doesn't tax all of it again. [ow] The size of the break depends on [ow0] how much you own. [ow1] Under 20%, you deduct half of the dividend. [ow2] From 20% up to 80%, you deduct [ow2b] 65%, [ow2c] so only [ow2d] 35% is taxed. [ow3] From 80% up, you can deduct [ow3b] all of it. [st] Panda's stake is in the middle, so [st0] 35% is taxed. [st1] Start with the part that hasn't been paid out, [st1b] $120,000. [st2] 35% of that [st3] is $42,000. [st5] The tax rate is now 25%, [st6] so the tax is $10,500. [st7] That's for later, so it's [st7b] deferred. Then do the same with the part that was paid out, [pa1] [pa1b] $60,000. [pa3] 35% of that is $21,000, [pa6] and the tax is $5,250. [pa7] It's due now, so it's [pa7b] current. [ke] The entry has [ke0] both parts. [ke1] Debit [ke1b] income tax expense for $15,750. [ke2] Credit [ke2b] income taxes payable for the $5,250 that's due now. [ke3] And credit [ke3b] the deferred tax liability for the $10,500 that comes later. [se] One word of warning. Ask how the company expects the money [se0] to come home. [se1] [se2] We said dividends, [se3] so the liability was [se3b] $10,500. [se4] If Panda plans to sell its shares instead, [se5] there's [se5b] no deduction. [se6] Then it's 25% of the full $120,000, [se6b] or $30,000.

## When no tax is recorded (foreign)

```screen
# A company abroad may be __@fo0 different__
[left 38]
image parent-abroad 1:1 w=500
[right]
big @fo1 The parent plans to leave the profit there __@fo1b for good__
list plain
- @fo2 Then it records __@fo2b* no deferred tax__ on it
- @fo3 Allowed for __@fo3b a foreign subsidiary__
- @fo4 And for __@fo4b a foreign joint venture__
- @fo5 __@fo5b=yellow Not for a 30% stake__ in Koala Parts Inc.
```

There's one exception. [fo0] Say a company owns a subsidiary abroad, [fo1] and plans to leave the profit there [fo1b] for good, to build up that business. [fo2] Then it can record [fo2b] no deferred tax on that profit. [fo3] This is allowed for [fo3b] a foreign subsidiary, [fo4] and for [fo4b] a foreign corporate joint venture. [fo5] It's [fo5b] not allowed for a 30% stake in a U.S. company like Koala.

## The whole thing on one screen (recap)

```screen
# Which line gets the tax
recap
- @re1 :list-ordered: Continuing operations | @re1b Go __@re1c* first, and alone__
- @re2 :store: Discontinued operations | @re2b One line, __@re2c* net of its own tax__
- @re3 :chart-line: A gain in OCI | @re3b Its deferred tax __@re3c* goes to OCI, too__
- @re4 :undo-2: An old mistake | @re4b Its tax goes to __@re4c* retained earnings__
- @re5 :landmark: A new tax rate | @re5b The change goes to __@re5c* continuing operations__
- @re6 :chart-pie: An investee's profit | @re6b Deferred tax __@re6c* after the dividend deduction__
```

Here's all of it on one screen. [re1] Continuing operations [re1b] go [re1c] first, and alone. [re2] Discontinued operations [re2b] get one line, [re2c] net of their own tax. [re3] A gain in OCI [re3b] takes its deferred tax [re3c] to OCI, too. [re4] The tax on an old mistake [re4b] goes to [re4c] retained earnings. [re5] When the tax rate changes, [re5b] the whole change goes to [re5c] continuing operations, even for a gain in OCI. [re6] And on an investee's profit that hasn't been paid out, [re6b] you record deferred tax [re6c] after the dividend deduction.

## Where to go next (outro)

[links] So when you see a tax amount, ask what caused it, and you'll know which line it belongs on. [next] In the next video, we'll follow one company's deferred taxes for three years, with a different tax rate in each one. [date] Keep a calculator nearby.
