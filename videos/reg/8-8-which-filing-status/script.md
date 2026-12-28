---
number: 8.8
title: Which filing status
subtitle: Five statuses, and the questions that lead to each one
bear: idea
voice: Rob
spoken: shine
links: Filing Status and Dependency: the chapter, practice questions, and a simulation
---

## The first box on the return (hook)

```screen
# The first choice on a tax return is __@ti1 the filing status__
cards h=250
- @a ![scale] __@a1 Tax brackets__
- @b ![coins] __@b1 Standard // deduction__
- @c ![student] __@c1 Credits__
--- @by
# One couple divorced twice, and __@ti2 married again both times__
timeline pad=0 1975.7..1977.4
- @d1 1975.94 ^ w=330 __@d1b December 1975__ ;; Divorced in Haiti
- @m1 1976.06 w=330 __@m1b January 1976__ ;; Married again
- @d2 1976.87 ^ w=360 __@d2b November 1976__ ;; Divorced again
- @m2 1977.12 w=330 __@m2b February 1977__ ;; Married again
text @f1 They lived together, and __@f2 filed as unmarried people__
--- @ct
# Two courts looked __@ti3 at the divorces__
[left 38]
image courthouse 1:1 w=460
[right]
list plain
- @ct1 The Tax Court treated them // __@ct2 as married, for both years__
- @ct3 The appeals court __@ct4 sent it back__, to ask // whether the divorces were a sham
small Boyter v. Commissioner, federal appeals court, // Fourth Circuit, 1981
```

The first choice on a tax return is [ti1] your filing status. [a] It decides [a1] your tax brackets, [b] [b1] your standard deduction, [c] and [c1] which credits you can take. One couple in Maryland knew it well. [by] In [d1] [d1b] December 1975, they got a divorce in Haiti. In [m1] [m1b] January, they [ti2] married each other again. In [d2] [d2b] November, they got another divorce, [m2] and in [m2b] February, they had another wedding. [f1] They never stopped living together, but they [f2] filed as unmarried people for both years, to pay less tax. [ct] Two courts looked [ti3] at that. [ct1] The Tax Court treated them [ct2] as married. [ct3] Then the appeals court [ct4] sent the case back, to ask whether the divorces were a sham. [title] In this video, we'll see [one] how one day decides it, [five] what the five statuses are worth, and [map] the questions that lead to each. We'll try them on [todd] a widower, [gina] a mother, [rel] a son with a father in a nursing home, [lila] and a wife who gets treated as if she weren't married. Last, [sep] why a couple would file apart, and [who] who has to file at all.

## One day decides it (one)

```screen
# December 31 decides it __@ti1 for the whole year__
[left 40]
image winter-wedding 1:1 w=500 | @rh Rhea | @jo Joel
[right]
table In 2026 | For the whole year
- @w1 A wedding on December 30 | __@w2* Married__
- @w3 A divorce, final on December 18 | __@w4* Unmarried__
--- @ap
# __@ti2=yellow Living apart__ does not end a marriage
table On December 31 | For taxes
- @p1 They live apart, and that is all | __@p1b=yellow* Married__
- @p2 They filed for divorce, and it is not final | __@p2b=yellow* Married__
- @p3 A court gave them a decree // of separate maintenance | __@p3b* Unmarried__
--- @p4
# Two cases __@ti3 are special__
buckets h=200
- @p4 ![calendar] One of them died this year
  - @p4 __@p4b* Married__, for this year
- @p5 ![torn-contract] The marriage was annulled
  - @p5 __@p5b* Unmarried__, from the start
  - @p6 They have to __@p6b fix the old joint returns__
```

Why do it in December? Because your marriage is tested on one day. December 31 decides it [ti1] for the whole year. [rh] Say that Rhea [jo] and Joel have [w1] their wedding on December 30. For taxes, they're [w2] married for all of 2026. [w3] And if your divorce is final on December 18, you're [w4] unmarried for all of it. [ap] Be careful with couples who've split up. [p1] [ti2] Living apart isn't enough. They're [p1b] still married. [p2] If they've filed for divorce, but it isn't final, they're [p2b] still married, too. [p3] But a decree of separate maintenance is a legal separation, and it makes them [p3b] unmarried. [p4] Two cases [ti3] are special. If one of them died, they count as [p4b] married for that year. [p5] And if the marriage was annulled, for taxes [p5b] it never happened, [p6] so they have to go back and [p6b] fix their old joint returns.

## Five statuses, five amounts (five)

```screen
# __@ti1 Half of all returns__ come from single people
columns h=330 bare lines=2
- @f1 gray Single // __@f1b 80.3 million__ | 80.3
- @f2 gray Joint // __@f2b 54.5 million__ | 54.5
- @f3 gray Head of household // __@f3b 21.6 million__ | 21.6
- @f4 gray Married, separate // __@f4b 4.1 million__ | 4.1
- @f5 green Surviving spouse // __@f5b About 77,000__ | 0.4
small IRS, Publication 4801, tax year 2023. A joint return counts once, for two people.
--- @wo
# They are not __@ti2 worth the same__
columns h=330 bare lines=2
- @s1 gray Joint // __@s1b $32,200__ | 32200
- @s2 gray Surviving spouse // __@s2b $32,200__ | 32200
- @s3 gray Head of household // __@s3b $24,150__ | 24150
- @s4 gray Single // __@s4b $16,100__ | 16100
- @s5 gray Married, separate // __@s5b $16,100__ | 16100
small The standard deduction for 2026
--- @s6
# So take __@ti3 the best one__ that fits
list numbers
- @k1 __@k1b Married filing jointly__ ;; MFJ
- @k1 __@k2b Qualifying surviving spouse__ ;; QSS, the same as MFJ
- @k3 __@k3b Head of household__ ;; HOH
- @k4 __@k4b Single__
- @k5 __@k5b=yellow Married filing separately__ ;; MFS
text @s7 The tax brackets __@s7b* run in the same order__
```

There are five statuses. [f1] On returns for 2023, [ti1] half were from [f1b] single people. [f2] About a third were [f2b] joint returns. [f3] Then there's [f3b] head of household, [f4] and [f4b] married people who file separately. [f5] And the last one is rare: only [f5b] about 77,000 were from a qualifying surviving spouse. [wo] They aren't [ti2] worth the same. [s1] For 2026, a joint return has a standard deduction of [s1b] $32,200, [s2] and a surviving spouse [s2b] gets that, too. [s3] Head of household gets [s3b] $24,150. [s4] Single gets [s4b] $16,100, [s5] and so does [s5b] married filing separately. [s6] So if two of them fit, take [ti3] the best one. [k1] At the top, there's [k1b] a joint return [k2b] and a surviving spouse, [k3] then [k3b] head of household, [k4] then [k4b] single. [k5] And [k5b] filing separately comes last, because it loses a lot of other things. [s7] The tax brackets [s7b] run in the same order.

## The questions, in order (map)

```screen
# If somebody was __@ti1 married__ on December 31
fork
- @q1 Are they __@q1b filing together__? | @q1y Yes > __@q1z* Married filing jointly__
- @q2 Do they count as __@q2b unmarried__ anyway? | @q2n No > __@q2z* Married filing separately__
- @q3 (end) __@q3b* Head of household__
small @nr If either one was __@nr2=yellow a nonresident alien__ during the year, they need an election to file together
--- @un
# If somebody was __@ti2 not married__
fork
- @u1 Did a husband or wife die __@u1b in the last two years__, // and is there a child at home? | @u1y Yes > __@u1z* Qualifying surviving spouse__
- @u2 Do they __@u2b keep up a home__ // for a relative who qualifies? | @u2y Yes > __@u2z* Head of household__
- @u3 (end) __@u3b* Single__
```

So which one is it? Ask in this order. Start with somebody who was [ti1] married on December 31. [q1] Are the two of them [q1b] filing together? [q1y] If so, it's [q1z] married filing jointly. [nr] If one of them was [nr2] a nonresident alien, though, they'd first have to choose to treat that one as a U.S. resident. [q2] If they aren't, does this one [q2b] count as unmarried anyway? [q2n] If not, it's [q2z] married filing separately. [q3] But if so, it's [q3b] head of household. [un] Now take somebody who was [ti2] not married. [u1] Did a husband or wife die [u1b] in the last two years, and is there a child at home? [u1y] That's [u1z] a qualifying surviving spouse. [u2] If not, do they [u2b] keep up a home for a relative who qualifies? [u2y] That's [u2z] head of household. [u3] And if it's none of those, it's [u3b] single.

## After a husband or wife dies (todd)

```screen
# Todd is bringing up his daughter __@ti1 by himself__
[left 40]
image todd 1:1 w=500 | @td Todd
[right]
table Todd's family |
- @t1 His wife died | __@t1b May 2025__
- @t2 His daughter | 6, and his dependent
- @t3 Has he remarried? | No
--- @tl
# He keeps the joint amounts for __@ti2* two more years__
timeline pad=0 2025..2029
- @y1 span gray 2025..2026 Joint return
- @y2 span green 2026..2028 Qualifying surviving spouse
- @y3 span gray 2028..2029 Head of household
- @tl year gray 2025..2026 2025
- @tl year gray 2026..2027 2026
- @tl year gray 2027..2028 2027
- @tl year gray 2028..2029 2028
text @y4 In the year of the death, __@y4b* he still counts as married__
--- @nd
# He needs __@ti3 all of these__
cards h=165
- @n1 ![wedding] __@n1b He has not // remarried__
- @n2 ![childcare] __@n2b* His own child, // or a stepchild__
- @n3 ![calendar] __@n3b* At home for // the entire year__
- @n4 ![house] __@n4b Over half of // the home's cost__
- @n5 ![tax-return] __@n5b A joint return was // possible for 2025__
--- @ch
# Change one fact, and __@ti4 it changes__
table For 2026, what if | Then he files as
- @c1 It is __@c1a his mother__ at home, and not a child | __@c1b Head of household__
- @c2 There is __@c2a nobody__ at home | __@c2b Single__
- @c3 He __@c3a remarries__ by December 31 | __@c3b Married__, with his new wife
```

[td] Todd is [ti1] bringing up his daughter by himself. [t1] His wife died in [t1b] May of 2025, [t2] and his daughter's only 6. [t3] He hasn't remarried. [tl] [y1] For 2025, he files one last joint return. [y4] That year, [y4b] he still counts as married. [y2] Then he's a qualifying surviving spouse, for [ti2] two more years. He isn't married anymore, but he keeps the brackets and the standard deduction of a couple. [y3] In 2028, that's over, and if she's still at home, he's head of household. [nd] He needs [ti3] all of these. [n1] He [n1b] hasn't remarried. [n2] The dependent at home is [n2b] his own child, or a stepchild. [n3] She lives there for [n3b] the entire year. [n4] He [n4b] pays more than half of what the home costs. [n5] And he [n5b] could have filed a joint return for 2025, even if he didn't. [ch] Now [ti4] change one fact. [c1] If it's [c1a] his mother who lives with him, he's only [c1b] head of household. [c2] If there's [c2a] nobody at home, he's [c2b] single. [c3] And if he [c3a] remarries by the end of the year, he files [c3b] as married, with his new wife.

## Head of household (gina)

```screen
# Head of household takes __@ti1 three things__
[left 40]
image gina 1:1 w=500 | @gi Gina
[right]
list numbers
- @g1 On December 31, __@g1b she is unmarried__
- @g2 She pays __@g2b more than half__ // of what the home costs
- @g3 A qualifying person lives there // for __@g3b more than half the year__
--- @co
# So what does __@ti2 the home__ cost?
[left 38]
image apartments 1:1 w=460
[right]
table For all of 2026 |
- @h1 Rent | $13,200
- @h2 Utilities | 2,800
- @h3 Food they eat at home | 6,000
- (total) @h4 To keep up the home | ((@h4b=black $22,000))
small @ow For a home they own: mortgage interest, // property taxes, __@owb insurance, and repairs__
--- @x0
# Leave out what is __@ti4=yellow for the people__
cards h=165
- @x1 ![uniform] __@x1b=yellow Clothes__
- @x2 ![student] __@x2b=yellow School__
- @x3 ![medicine] __@x3b=yellow Doctors__
- @x4 ![plane] __@x4b=yellow Vacations__
- @x5 ![insurance] __@x5b=yellow Life insurance__
--- @pa
# Gina pays __@ti3 more than half__ of it
stack max=22000 To keep up the home: $22,000
- @a1 green 12500 __@a1b $12,500__ ;; Gina
- @a2 gray 9500 __@a2b=black $9,500__ ;; Her former husband
- (mark) @a3 11000 Half: $11,000
text @a4 So she is __@a4b* head of household__
```

[gi] Gina's divorce was final on December 18, and her son lives with her. Head of household takes [ti1] three things. [g1] On December 31, [g1b] she's unmarried. [g2] She pays [g2b] more than half of what the home costs. [g3] And a qualifying person, here her son, lives there for [g3b] more than half the year. [co] So what does [ti2] the home cost? [h1] Count the rent, [h2] the utilities, [h3] and the food that they eat at home. [h4] That's [h4b] $22,000. [ow] If you own the home, it's the mortgage interest and property taxes, [owb] the insurance, and repairs. [x0] Leave out what's [ti4] for the people, and not for the home: [x1] [x1b] clothes, [x2] [x2b] school, [x3] [x3b] doctors, [x4] [x4b] vacations, [x5] and [x5b] life insurance. [pa] [a1] Gina paid [a1b] $12,500, [a2] and her former husband paid [a2b] $9,500. [a3] Half is $11,000. She paid [ti3] more than that, [a4] so she's [a4b] head of household.

## Which relatives count (rel)

```screen
# Quinn lives alone, and __@ti1 he is head of household__
[left 40]
image quinn-father 1:1 w=500 | @fa His father | @qu Quinn
[right]
big @k1 A parent __@k1b* can live somewhere else__
list plain
- @k2 His father is his dependent
- @k3 Quinn pays __@k3b more than half the cost__ // of the nursing home
--- @wh
# Everybody else __@ti2 has to live with you__
table Who is it? | Do they have to live with you?
- @v1 Your child, not married | __@v1b More than half the year__
- @v2 Your child, married, // and you can claim them | __@v2b More than half the year__
- @v3 Another relative, // who is your dependent | __@v3b More than half the year__
- @v4 A parent, who is your dependent | __@v4b* No__
--- @bo
# It takes __@ti3 a relative__ who is also __@ti4 a dependent__
table Somebody at home all year | A relative? | A dependent? | It counts?
- @b1 A friend with no income | __@b1a=yellow No__ | Yes | __@b1c=yellow* No__
- @b2 An uncle who earns $45,000 | Yes | __@b2b=yellow No__ | __@b2c=yellow* No__
```

[qu] Quinn has never been married, and he lives alone. That sounds like single. [fa] But his father's in a nursing home, [k1] and a parent [k1b] can live somewhere else. [k2] He's Quinn's dependent, [k3] and Quinn pays [k3b] more than half the cost of the home. So Quinn's [ti1] head of household. [wh] Everybody else [ti2] has to live with you. [v1] That's your unmarried child, for [v1b] more than half the year. [v2] It's a married child, too, [v2b] if you can claim them as a dependent. [v3] And it's another relative, [v3b] if they're your dependent. [v4] Only a parent [v4b] can be somewhere else. [bo] And for anybody but your own child, it takes [ti3] a relative who's also [ti4] a dependent. [b1] Say that Quinn's friend lives with him all year, and Quinn supports him. The friend could be his dependent, but [b1a] he isn't a relative, so [b1c] he doesn't count. [b2] What if it's his uncle, who earns $45,000? He's a relative, but he earns too much to be [b2b] a dependent, so [b2c] he doesn't count, either.

## Married, but treated as unmarried (lila)

```screen
# Lila is __@ti1=yellow still married__
[left 38]
image parent-child 1:1 w=480 | @ml Mila | @li Lila
[right]
table Lila in 2026 |
- @l1 Divorced, or legally separated? | __@l1b No__
- @l2 Will he sign a joint return? | __@l2b No__
- @l3 So she would file as | __@l3b=yellow Married, separately__
--- @fi
# Five tests can make her __@ti2 considered unmarried__
cards h=165
- @e1 ![tax-return] __@e1b A return // of her own__
- @e2 ![house] __@e2b Over half of // the home's cost__
- @e3 ![porch-bags] __@e3b* He is gone // from July on__
- @e4 ![childcare] __@e4b Her child's // main home__
- @e5 ![form] __@e5b She can claim // the child__
--- @ap
# He moved out __@ti3 on April 10__
timeline pad=0 0..12
- @r1 3.3 __@r1b April 10__ ;; He moves out
- @r2 6 ^ __@r2b July 1__
- @r3 span green 6..12 He cannot live there at any time
- @ap year gray 0..12 2026
text @r4 So Lila files as __@r4b* head of household__
--- @au
# What if it was __@ti4=yellow August 15__?
timeline pad=0 0..12
- @z1 7.5 __@z1b=yellow August 15__ ;; He moves out
- @z1 6 ^ July 1
- @z1 span gray 6..12 He lived there for part of this
- @au year gray 0..12 2026
text @z2 So Lila files as __@z2b=yellow* married filing separately__
--- @mo
# What if it was __@ti5=yellow her mother__ at home?
buckets h=200
- @o1 ![quinn-father] Quinn, who is unmarried
  - @o1 A dependent parent __@o1b* is enough__
- @o2 ![parent-child] Lila, who is married
  - @o2 It has to be __@o2b=yellow* her child__, a stepchild, // or a foster child
```

[li] Lila lives with her daughter, [ml] Mila. She's [ti1] still married. [l1] There's [l1b] no divorce, and no decree. [l2] And her husband [l2b] won't sign a joint return. [l3] So it looks like [l3b] married filing separately, the worst one. [fi] But there's a way out. If she passes five tests, she's [ti2] considered unmarried. [e1] She files [e1b] a return of her own. [e2] She pays [e2b] more than half of what the home costs. [e3] Her husband [e3b] didn't live there at any time in the last six months of the year. [e4] It was [e4b] her child's main home for more than half the year. [e5] And [e5b] she can claim the child, or could have, if she hadn't let the other parent do it. [ap] The dates matter most. [r1] He moved out [ti3] on [r1b] April 10. [r2] The last six months start on [r2b] July 1, [r3] and he was already gone, [r4] so Lila's [r4b] head of household. [au] What if he left on [ti4] August 15? [z1] Then he was still there [z1b] in July, [z2] and she's back to [z2b] married filing separately. [mo] And what if it was [ti5] her mother at home, and not her child? [o1] For Quinn, a dependent parent [o1b] is enough, because he isn't married. [o2] But Lila is, so it has to be [o2b] a child of hers.

## When a couple files apart (sep)

```screen
# Filing separately __@ti1=yellow usually costs more__
table What a couple loses |
- @i1 College credits, and some deductions | __@i1b=yellow Gone__
- @i2 Earned income and child care credits | __@i2b=yellow Gone__, if they live together
- @i3 Limits on state taxes and capital losses | __@i3b=yellow Cut in half__
- @i4 If one of them itemizes | __@i4b=yellow* The other has to__
--- @re
# So why would Rhea and Joel __@ti2 do it__?
buckets h=230
- @oa ![two-desks] Each pays their own tax
  - @ob On a joint return, the IRS can // collect __@obb* all of it from either one__
- @oc ![hospital] One has large medical bills
  - @od A lower income means // __@odb* a lower floor__
--- @me
# Rhea has __@ti3 $8,000__ of medical bills
table | Separately | Jointly
- @m1 Adjusted gross income | $40,000 | $120,000
- @m2 The floor, 7.5% of it | 3,000 | 9,000
- (total) @m3 Medical bills she can deduct | ((@m3b $5,000)) | __@m3c=yellow $0__
--- @sw
# They can __@ti4 change their minds__, mostly one way
timeline pad=0 2026.6..2030.9
- @j1 2027.29 w=360 __@j1b April 15, 2027__ ;; The due date for 2026
- @j3 2030.29 w=360 __@j3b April 15, 2030__ ;; Three years later
- @j2 span green 2027.29..2030.29 From separate to joint
- @sw year gray 2026.6..2027 2026
- @sw year gray 2027..2028 2027
- @sw year gray 2028..2029 2028
- @sw year gray 2029..2030 2029
- @sw year gray 2030..2030.9 2030
text @j4 From joint to separate? __@j4b=yellow* Not after the due date__
```

A married couple can choose separate returns, but [ti1] it usually costs more. [i1] The credits for college are [i1b] gone, and so are the deductions for student loan interest, tips, and overtime. [i2] The earned income and child care credits are [i2b] gone, too, unless they lived apart for the last six months. [i3] The limits on state taxes and on capital losses are [i3b] cut in half. [i4] And if one of them itemizes, [i4b] the other one has to. [re] So why would Rhea and Joel [ti2] do it? [oa] For one thing, each pays their own tax. [ob] On a joint return, the IRS can collect [obb] all of it from either one. [oc] For another, one may have large medical bills. [od] You can only deduct what's over 7.5% of adjusted gross income, so a lower income means [odb] a lower floor. [me] Rhea has [ti3] $8,000 of bills. [m1] On her own $40,000 of income, [m2] the floor is $3,000, [m3] so she can deduct [m3b] $5,000. Together, they have $120,000, and she can deduct [m3c] nothing. [sw] Can they [ti4] change their minds later? [j1] Their returns for 2026 are due [j1b] April 15, 2027. [j2] They can go from separate to joint [j3] for [j3b] three more years. [j4] But from joint to separate, [j4b] it's too late after the due date.

## Who has to file at all (who)

```screen
# File once income reaches __@ti1 the standard deduction__
table For 2026 | Gross income of
- @g1 Single | ((@g1b=black $16,100))
- @g2 Head of household | ((@g2b=black $24,150))
text @g3 It is higher from age 65, // but __@g3b=yellow not for somebody who is blind__
--- @ex
# Some people have to file __@ti2 with much less__
cards h=220
- @x1 ![form] __@x1b $5__ ;; Married filing separately
- @x2 ![painter] __@x2b $400__ ;; Net earnings from // working for yourself
- @x3 ![check] __@x3b Any amount__ ;; To get a refund
```

So does everybody have to file? No. Usually, you have to when your gross income reaches [ti1] your standard deduction. [g1] For a single person, that's [g1b] $16,100. [g2] For a head of household, it's [g2b] $24,150. [g3] It's higher from age 65, but [g3b] being blind doesn't change it. [ex] Some people file [ti2] with much less. [x1] Married filing separately, it's only [x1b] $5. [x2] If you work for yourself, it's [x2b] $400 of net earnings, because you owe self-employment tax. [x3] And with [x3b] any amount, file if you want your withholding back.

## Six things to keep (recap)

```screen
# Which filing status is it?
recap
- @r1 :calendar: Married or not? | __@k1* December 31__ decides it for the year
- @r2 :baby: Surviving spouse | __@k2* Two years__, with their child at home
- @r3 :house: Head of household | __@k3* Over half__ of the home, for a relative
- @r4 :accessibility: A dependent parent | __@k4* Can live somewhere else__
- @r5 :door-open: Considered unmarried | __@k5=yellow* Gone before July 1__, child at home
- @r6 :split: Married filing separately | __@k6=yellow* Costs more__, most of the time
```

So here's how to find it. [r1] Look at [k1] December 31 first. [r2] After a death, there's one last joint return, and then [k2] two years as a surviving spouse, with a child at home all year. [r3] Head of household pays for [k3] more than half of a home for a relative. [r4] Only a dependent parent [k4] can live somewhere else. [r5] A married person can be treated as unmarried, if the other one [k5] left before July 1, and it's her child at home. [r6] And filing separately [k6] costs more, most of the time.

## Where to go next (outro)

So start with one day, and take the best status that fits. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three more households to work out. [next] We kept saying "dependent". In the next video, we'll see who is one: a child, a student, a parent, or a friend. [date] See you there.
