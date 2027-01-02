---
number: 1.4
title: The kiddie tax: // whose rate applies
subtitle: What a gift of bonds to a child really saves
bear: birthday-cake
voice: Boyd
spoken: shine
---

## Nora's plan (hook)

```screen
# Can Nora use __@ti1 her son's low tax rate__?
[left 40]
image parent-child 1:1 w=440
[right]
table Nora's bonds | For 2026
- @bo Interest they pay | __@bo1 $7,700__
- @her Taxed to Nora, __@herb at 35%__ | __@her1 $2,695__
- @his Taxed to Theo, __@hisb at 10%__ | __@his1 $635__
- (total) @save What she hopes to save | ((@save1 about $2,000))
--- @no
# The kiddie tax __@no1=yellow gets in the way__
[left 40]
image piggy-bank-with-guardian 1:1 w=440
[right]
big @no2 Part of a child's income // is taxed __@no3 at the parent's rate__
```

Nora has a plan, and the kiddie tax is about to get in its way. She owns [bo] some bonds that pay her [bo1] $7,700 of interest a year. [her] She's in the [herb] 35% bracket, so that costs her [her1] almost $2,700 of income tax. But her son Theo is 15, and he has [ti1] no income at all. [his] If the bonds were his, the interest would be taxed [hisb] at 10%. After his standard deduction, that's only [his1] $635. [save] So she gives him the bonds, and expects to save [save1] about $2,000 a year. It's a nice idea. But plenty of parents have had it, [no] and that's why there's [no1] a kiddie tax. [no2] It takes part of a child's income, and taxes it [no3] at the parent's rate. [title] In this video, we'll see [layers] what Theo really owes, and [cap] what the gift saves. We'll ask [who] which children this reaches, and [job] what happens when he gets a summer job. [elect] Then we'll put it all on Nora's own return, and [better] find some gifts that work better.

## Three layers (layers)

```screen
# Only the first two layers __@ti1* stay low__
stack max=7700 Theo's $7,700 of interest
- @one gray 1350 $1,350 ;; First
- @two gray 1350 $1,350 ;; Next
- @three green 5000 $5,000 ;; The rest
table | What covers it, or whose rate | Tax
- @one First $1,350 | __@oneb His standard deduction__ | __@onea $0__
- @two Next $1,350 | __@twob His rate, 10%__ | __@twoa $135__
- @three The other $5,000 | __@threeb=yellow Nora's rate, 35%__ | __@threea=yellow $1,750__
- (total) @tot Theo's tax | | ((@tot1 $1,885))
--- @nui
# The top layer is his __@nui1* net unearned income__
[left 40]
image bond 1:1 w=440
[right]
table Theo in 2026 |
- @u1 __@u1a Unearned income__: the interest | __@u1b $7,700__
- @u2 The two low layers | __@u2b (2,700)__
- (total) @u3 Net unearned income | ((@u3b $5,000))
--- @low
# Up to $2,700, there is __@low1* no kiddie tax__
[left 40]
image coin-sprout 1:1 w=440
[right]
table If his interest is $2,000 | Tax
- @w1 First $1,350 | __@w1b $0__
- @w2 The other $650, at his 10% | __@w2b $65__
- (total) @w3 At Nora's rate | __@w3b* Nothing__
```

Here's Theo's $7,700. The tax cuts it into three layers. [one] The first $1,350 is covered by [oneb] his own standard deduction, [onea] so there's no tax on it. That's all the standard deduction he gets here, because he's Nora's dependent. [two] The next $1,350 is taxed at [twob] his own rate. [twoa] At 10%, that's $135. So those two [ti1] stay low. [three] But the other $5,000 is taxed at [threeb] Nora's rate, as if she'd never given the bonds away. [threea] At 35%, it's $1,750. [tot] So Theo owes [tot1] $1,885. [nui] That top layer has a name, [nui1] net unearned income. [u1] [u1a] Unearned income is money that he didn't work for, like interest, dividends, and gains on stock. He has [u1b] $7,700. [u2] Take off the two low layers, which make [u2b] $2,700 for 2026, [u3] and the rest is [u3b] $5,000. That's the only part that gets her rate. [low] So what if his interest had been just $2,000? [w1] The first $1,350 is [w1b] free. [w2] The other $650 is taxed at his own 10%, and that's [w2b] $65. [w3] It never gets to the top layer, [low1] so there's [w3b] no kiddie tax.

## What the gift saves (cap)

```screen
# The gift saves __@ti1* $810__, not $2,000
[left 40]
image parent-child 1:1 w=440
[right]
table $7,700 of interest | Income tax
- @c1 If Nora keeps the bonds | __@c1b $2,695__
- @c2 If Theo has them | __@c2b (1,885)__
- (total) @c3 Saved | ((@c3b $810))
text @ni Theo also __@ni2 owes none__ of __@ni1 the 3.8% net investment income tax__
--- @more
# A bigger gift __@fl2=yellow* saves no more__ income tax
chart h=460 x=0..13000 y=0..1200:600 $ xt="0 No interest, 2700 Two layers, 7700 Theo now, 12700 More bonds" right=60
- @up line green 0,0 1350,472.5 2700,810
- @flat line gray 2700,810 13000,810
- (hl@flat2) @flat dot 2700,810 at=2700,985 ;; $810 at $2,700
- (hl@dot2) @dot dot 7700,810 at=6900,985 ;; $810 at $7,700
- (hl@far2) @far dot 12700,810 at=11200,985 ;; $810 at $12,700
text @why After $2,700, his interest is taxed __@why1 at her rate__
```

So how much income tax did the gift save? [c1] She'd have paid [c1b] $2,695, [c2] and he pays [c2b] $1,885. [c3] That's [ti1] [c3b] $810. [ni] And there's one more tax to check. If Nora pays [ni1] the 3.8% tax on investment income, the gift saves that as well, because Theo is [ni2] nowhere near its income limit. Now say that she wants to give him [more] even more bonds. Here's the income tax that she saves, as his interest goes up. [up] The savings climb at first, while the interest falls in those two low layers. [flat] Then [flat2] at $2,700, they go flat. [why] From there on, every extra dollar is taxed [why1] at 35%, whether it's his or hers. [dot] So at [dot2] $7,700 of interest, she saves $810. [far] And if she gave him enough for $12,700, she'd save [far2] $810. So the kiddie tax doesn't punish the gift. But a bigger one [fl2] saves her no more.

## Which children (who)

```screen
# How old is the child __@ti1* on December 31__?
timeline 12..26 w=460
- @u span green 12.2..18 Under 18: always
- @m span gray 18..24 18, or a student to 23
- @m 18 18
- @t24 24 24
text @u2 Under 18, __@u3 the child's pay doesn't matter__
text @m1 At 18, or as a student, there is __@m2 one more test__
text @t25 At 24, it is __@t26* over for everyone__
--- @sup
# From 18 to 23, __@half look at the child's wages__
[left 36]
image student 1:1 w=420
[right]
table A student of 20 |
- @sp The student's support for the year | __@sp1 $20,000__
- @hf Half of it | __@hf1 $10,000__
- @e8 Wages of $8,000: less than half | __@e8b=yellow Kiddie tax__
- @e12 Wages of $12,000: more than half | __@e12b* No kiddie tax__
--- @oth
# And two __@oth1 smaller conditions__
[left 40]
image family-papers 1:1 w=440
[right]
list
- (v@o1) @o1 __@o1b At least one parent__ is living
- (v@o2) @o2 The child files __@o2b no joint return__
--- @whose
# __@wh0 Whose rate__, if the parents have two returns?
[left 30]
image two-forms 1:1 w=380
[right]
table If the parents | Use the rate of
- @p1 Are divorced | __@p1b The parent the child lives with__
- @p2 File separately | __@p2b The one with more income__
--- @two
# Who gave the bonds __@gn1* doesn't matter__
[left 36]
image grandparent 1:1 w=420
[right]
table Theo's bonds came from | The top layer is taxed at
- @gm His mother | __@gm1 Nora's rate__
- @gg His grandmother | __@gn Nora's rate, too__
```

Which children does this reach? Look at the age [ti1] on the last day of the year. [u] Under 18, it always applies. [u2] It doesn't matter [u3] how much the child earns. [m] At 18, or from 19 through 23 for a full-time student, [m1] there's [m2] one more test. [t24] [t25] And at 24, it's [t26] over for everyone. [sup] For that test, [half] look at the child's wages. Take a student of 20. [sp] It costs [sp1] $20,000 a year to support them, [hf] and half of that is [hf1] $10,000. [e8] If the student earns $8,000, that's less than half, so [e8b] the kiddie tax applies. [e12] But if it's $12,000, that's more than half of their own support, and [e12b] the kiddie tax lets go. [oth] There are [oth1] two smaller conditions, too. [o1] [o1b] At least one parent has to be living, [o2] and the child can't file [o2b] a joint return. [whose] Now, [wh0] whose rate is it, if the parents file two returns? [p1] If they're divorced, use the rate of [p1b] the parent that the child lives with for most of the year. [p2] If they're married and file separately, use [p2b] the one with the higher taxable income. [two] And what if the bonds came from somebody else? [gm] The ones from his mother get [gm1] Nora's rate. [gg] The ones from his grandmother [gn] get Nora's rate, too. The rule [gn1] doesn't ask who gave them.

## Theo gets a job (job)

```screen
# His pay is __@ti1* always taxed at his own rates__
[left 40]
image frozen-desserts 1:1 w=440
[right]
table Theo's income | Whose rate?
- @j1 $7,700 of interest | __@j1b His, and then Nora's__
- @j2 $4,000 from a summer job | __@j2b* Only his__
--- @std
# And his standard deduction __@ti2 grows with his pay__
[left 40]
image frozen-desserts 1:1 w=430
[right]
text @s0 A dependent gets __@s0b the larger one__:
table Theo in 2026 |
- @s1 The smallest it can be | __@s1b $1,350__
- @s2 His wages, plus $450 | ((@s2b $4,450))
--- @ret
# The $4,000 of pay costs him __@ti3* only $90__
table Theo's return, with the job |
- @t1 Interest and wages: $7,700 + $4,000 | __@t1b $11,700__
- @t2 Standard deduction | __@t2b (4,450)__
- (total) @t3 Taxable income | __@t3b $7,250__
- @t4 At Nora's 35%: the same $5,000 | __@t4b $1,750__
- @t5 At his 10%: the other $2,250 | __@t5b 225__
- (total) @t6 Theo's tax | ((@t6b $1,975))
```

Now say that Theo spends the summer scooping ice cream, and he makes $4,000. What does that do? [j1] The interest still goes through [j1b] the three layers. [j2] But his pay is [ti1] always taxed [j2b] at his own rates. He worked for it, so the kiddie tax leaves it alone. [std] And the job helps him in another way. [s0] A dependent's standard deduction is [s0b] the larger of two numbers. [s1] One is that [s1b] $1,350. [s2] The other is what he earned, plus $450. So now it's [s2b] $4,450, and it [ti2] grew with his pay. [ret] Here's the whole return. [t1] He has [t1b] $11,700 of income. [t2] Take off [t2b] $4,450, [t3] and [t3b] $7,250 is taxable. [t4] The top layer is the same $5,000 of interest, so that's still [t4b] $1,750 at Nora's rate. [t5] The other $2,250 is at his 10%, which is [t5b] $225. [t6] So he owes [t6b] $1,975. That's [ti3] only $90 more than before, on $4,000 of pay.

## The parent's election (elect)

```screen
# Nora can put it __@ti1* on her own return__
[left 34]
image tax-return 1:1 w=400
[right]
table | Theo files | Nora elects
- @f Form | @f1 __@f1b 8615, on his__ | @f2 __@f2b 8814, on hers__
- @x0 Top $5,000, at 35% | @x1 $1,750 | @x2 $1,750
- @y0 Middle layer, at 10% | @y1 135 | @y2 135
- (total) @z0 Tax | @z1 $1,885 | @z2 __@z3 $1,885__
--- @cost
# But the election can __@co1=yellow cost her more__
[left 38]
image marked-return 1:1 w=430
[right]
table If Nora elects |
- @g Her AGI, adjusted gross income | __@g2=yellow Up by $5,000__
- @md Her deduction for medical costs | __@md1=yellow Down by $375__
- @q Tax on dividends in the middle layer | __@q2=yellow 10%, not 0%__
--- @when
# She can only do it if his return is __@when1 a simple one__
[left 36]
image old-folder 1:1 w=420
[right]
list
- (v@a1) @a1 He is __@a1b under 19__, or a student under 24
- (v@a2) @a2 He has __@a2b only interest and dividends__
- (v@a3) @a3 For 2026, it is __@a3b between $1,350 and $13,500__
- (v@a4) @a4 __@a4b No tax__ was withheld or prepaid for him
```

So who files all this? [f] [f1] Normally, it's Theo. He files his own return, with [f1b] Form 8615. [f2] But back when he had only the interest, Nora could elect to put it [ti1] on her return, with [f2b] Form 8814. Then he doesn't have to file at all. [x0] [x1] [x2] She adds the top $5,000 to her own income. [y0] [y1] [y2] She pays $135 for the middle layer, and the first layer is still free. [z0] [z1] [z2] So the tax comes out [z3] the same. Is the election free, then? [cost] Not quite. It can [co1] cost her more. [g] That $5,000 [g2] goes into her adjusted gross income, or {AGI|A G I}. Some deductions and credits shrink as that grows. [md] Medical costs, for one, only count above 7.5% of it, so she could lose [md1] $375 of that deduction. [q] And what if his income were qualified dividends? On his return, the middle layer could be taxed at 0%. On hers, it's [q2] always 10%. [when] She can't always choose this, either. His return would have to be [when1] a simple one. [a1] He has to be [a1b] under 19, or under 24 as a full-time student. [a2] His only income can be [a2b] interest and dividends, so the summer job rules it out. [a3] For 2026, it has to be [a3b] more than $1,350, and less than $13,500. [a4] And [a4b] no tax can have been withheld or prepaid in his name.

## Gifts that work (better)

```screen
# Give something that __@ti1* pays nothing yet__
cards h=250
- @g ![coin-sprout] Growth stock ;; __@gb No gain until he sells__
- @m ![city-bond] Tax-exempt bonds ;; __@mb No taxable interest__
- @p ![graduate] A 529 plan ;; __@pb Nothing taxed inside__
text @why The kiddie tax only reaches __@why1 this year's income__
text @in While it stays inside, there is __@in1* nothing to tax__
--- @sell
# When he sells __@se1* makes the difference__
[left 32]
image toddler-with-stock 1:1 w=390
[right]
table __@lt $7,700 long-term gain__ | Top $5,000 | Tax
- @k1 __@k1a He sells at 16__ | __@k1b=yellow Nora's 15%__ | __@k1c=yellow $750__
- @k2 At 24, with low income | __@k2b His 0%__ | __@k2c $0__
```

So what should Nora give him? Think about what the rule can reach. [why] It only taxes the income that the child has [why1] this year. So give something that [ti1] doesn't pay any. [g] Growth stock is the classic one. It pays little or no dividend, and there's no gain [gb] until Theo sells. [m] Tax-exempt bonds work, too, because there's [mb] no taxable interest to split into layers. [p] And a 529 plan for college keeps the income [pb] inside. So does a Trump account, a new kind of savings account for children. While the money stays in there, [in] the kiddie tax [in1] has nothing to look at. [sell] With the stock, [se1] the timing is everything. Say that there's [lt] a long-term gain of $7,700. [k1] If he sells at 16, it's unearned income, and it goes right through [k1a] the same three layers. The top $5,000 gets [k1b] Nora's rate for long-term gains. [pause 0.3] At 15%, that's [k1c] $750. [k2] But if he waits until he's 24, the kiddie tax is behind him. With a low income, [k2b] his rate is 0%, and he could owe [k2c] nothing.

## The whole thing (recap)

```screen
# Ask these __@rt before you pick a rate__
recap
- @r1 Age on December 31 | @r1b Under 18, or __@r1c* up to 23 with a test__
- @r2 The kind of income | @r2b Wages always get __@r2c* the child's rates__
- @r3 First $1,350 | @r3b __@r3c* No tax__
- @r4 Next $1,350 | @r4b __@r4c* The child's rate__
- @r5 The rest | @r5b __@r5c* The parent's rate__
--- @yr
# For 2027, the layers are __@yr1 a little bigger__
table | 2026 | 2027
- @v1 Each low layer | $1,350 | __@v1b $1,400__
- @v2 The cutoff | $2,700 | __@v2b $2,800__
text @v3 Remember __@v3b* the order__, more than the amounts
```

So when a child has investment income, ask these [rt] before you pick a rate. [r1] [r1b] First, the age on December 31. It's under 18, [r1c] or up to 23 with that test. [r2] [r2b] Then set the wages aside, because they get [r2c] the child's own rates. [r3] [r3b] After that, the first $1,350 is [r3c] free, [r4] [r4b] the next $1,350 is at [r4c] the child's rate, [r5] [r5b] and the rest is at [r5c] the parent's. [yr] Those are the amounts for 2026. [v1] For 2027, they're [yr1] a little bigger. Each layer is [v1b] $1,400, [v2] so the cutoff is [v2b] $2,800. [v3] You'll usually be given the amounts, so what you need to remember is [v3b] the order.

## Where to go next (outro)

[links] So Nora's gift saves her $810, not $2,000. [next] In the next video, somebody moves overseas for work, and a big part of the salary isn't taxed here at all. But the rest of it gets a surprise.
