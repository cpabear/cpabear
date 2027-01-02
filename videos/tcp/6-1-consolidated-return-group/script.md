---
number: 6.1
title: Who may file // a consolidated return
subtitle: Six companies, and only some of them fit
bear: high-five
voice: Wren
spoken: shine
links: Consolidated Returns: the chapter, its practice questions, and a simulation
---

## Two returns, or one (hook)

```screen
# A consolidated return is __@a0* one return for a group__
[left 38]
image one-return-many-companies 1:1 w=480
[right]
big @a1 A parent and its subsidiaries // can __@a1b file together__
list plain
- @a2 One company's loss // __@a2b comes off another's income__
- @a3 But __@a3b=yellow not every company__ can be on it
--- @ko
# Koala Inc. owns __@b0 a new bakery__
cards h=230
- @b1 ![office] Koala Inc. ;; Makes ((@b1b=black $500,000)) // in 2026
- @b2 ![bakery] The bakery ;; A separate corporation, // and it loses ((@b2b=black $300,000))
--- @two
# One return saves __@c0 $63,000__ this year
table 2026 | Two returns | One return
- @k Koala Inc.'s income | @k1 $500,000 | @m1 $500,000
- @b The bakery's loss | @n1 0 | @m2 __@m2+0.2 (300,000)__
- (total) @t Taxed now | @n2 $500,000 | @m3 $200,000
- @x Tax at 21% | @n3 ((@n3+0.2=black $105,000)) | @m4 ((@m4+0.2 $42,000))
```

A consolidated return is [a0] one tax return for a whole group of companies. [a1] A parent company and its subsidiaries [a1b] file together, [a2] so one company's loss [a2b] can come off another one's income. [a3] But [a3b] not every company can be on it. [ko] Here's why anybody would want one. Koala Inc. owns [b0] a new bakery. [b1] In 2026, Koala makes [b1b] $500,000. [b2] The bakery is a separate corporation, and it loses [b2b] $300,000. [two] If they file two returns, [n1] that loss just sits there, waiting for a better year. [k] [k1] So Koala [t] [n2] pays tax on the full $500,000, [x] [n3] and that's $105,000. But what if they file one return, together? [m1] You start with the same $500,000, [b] [m2] and the loss comes off right away. [m3] They're taxed on $200,000, [m4] and they owe $42,000. [c0] That's $63,000 less this year. [title] In this video, we'll look at [family] six companies in one family, learn [rule] the 80% test, and work out [sort] which ones belong. We'll see [forms] how they file, and [commit] what they agree to. Then [join] one company joins, [old] with an old loss, and [leave] another one leaves.

## The family (family)

```screen
# Which of these six __@q can file together__?
svg h=650
<path data-at="k" d="M790 118V150H540V176" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="c" d="M790 118V150H1440V176" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g data-at="a"><picture name="owner" x="790" y="112" width="120" height="116" /><text x="872" y="70" font-weight="500" hl="a2">Ana</text></g>
<g data-at="k"><picture name="office" x="540" y="296" width="130" height="112" /><text x="622" y="256" font-weight="500">Koala Inc.</text><text class="ax" x="516" y="176" text-anchor="end">100%</text></g>
<g data-at="c"><picture name="cafe" x="1440" y="296" width="130" height="112" /><text x="1440" y="342" text-anchor="middle" font-weight="500">The cafe</text><text class="ax" x="1464" y="176">100%</text></g>
<path data-at="b" d="M540 304V384H140V416" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="t" d="M540 304V416" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="t2" d="M222 484H456" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="s" d="M540 304V384H960V416" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="n" d="M540 304V384H1440V416" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g data-at="b"><picture name="bakery" x="140" y="540" width="130" height="112" /><text x="140" y="592" text-anchor="middle" font-weight="500">The bakery</text><text class="ax" x="116" y="420" text-anchor="end">100%</text></g>
<g data-at="t"><picture name="truck" x="540" y="540" width="130" height="112" /><text x="540" y="592" text-anchor="middle" font-weight="500">The trucks</text><text class="ax" x="516" y="420" text-anchor="end">50%</text></g>
<text data-at="t2" class="ax" x="340" y="466" text-anchor="middle">40%</text>
<g data-at="s"><picture name="shops" x="960" y="540" width="150" height="112" /><text x="960" y="592" text-anchor="middle" font-weight="500">The shops</text></g>
<text data-at="s1" class="ax" x="984" y="420" hl="s1+0.3">85% of votes,</text><text data-at="s2" class="ax" x="1216" y="420" hl="s2+0.3">70% of value</text>
<g data-at="n"><picture name="parent-abroad" x="1440" y="540" width="150" height="112" /><text x="1440" y="592" text-anchor="middle" font-weight="500">Spanish company</text></g>
<text data-at="n" class="ax" x="1464" y="420">100%</text>
```

This is the whole family. [a] Ana is at the top. [a2] She's a person. [k] She owns Koala Inc., [c] and she owns a cafe, which is its own corporation. Koala has a piece of four more. [b] It owns all of the bakery. [t] It owns 50% of a trucking company, [t2] and the bakery owns another 40% of it. [s] Then there's a chain of shops. Koala has [s1] 85% of the votes there, [s2] but only 70% of the value. [n] And last, there's a company in Spain. Koala owns all of it, but it's a Spanish corporation. So who can be [q] on Koala's return?

## The 80% test (rule)

```screen
# At the top, you need __@p0* a parent corporation__
[left 38]
image office 1:1 w=460
[right]
big @p1 It has to be a corporation, // __@p1b=yellow never a person__
list plain
- @p2 It has to own enough of // __@p2b at least one company, directly__
- @p3 After that, the members' shares // __@p3b can be added together__
--- @te
# It takes 80% of __@v0* the votes__ and 80% of __@w0* the value__
[left 62]
stack max=100 Koala Inc.'s votes in the shops
- @v1 gray 85 85% ;; __@v1b Enough__
- (mark) @v 80 80%
stack max=100 Koala Inc.'s share of their value
- @w1 green 70 70% ;; __@w1b=yellow Not enough__
- (mark) @w 80 80%
[right]
image shops 4:3 w=440
--- @add
# Shares held inside the group __@j0* add up__
[left 62]
stack max=100 Who owns the trucking company?
- @j1 gray 50 50% ;; Koala Inc.
- @j2 green 40 40% ;; The bakery
- @j3 (hatch) 10 10% ;; Outsiders
- (mark) @j4 80 80%
eq @j5 50% + 40% | @j6 = ((@j6+0.3 90%))
[right]
image truck 4:3 w=420
--- @pre
# Plain preferred stock __@o0* doesn't count__
[left 38]
image shares 1:1 w=440
[right]
big @o1 Leave it out if all four are true
list ticks
- (v@o2) It can't vote
- (v@o3) Its dividend is fixed
- (v@o4) Its payoff is fixed, too
- (v@o5) It can't be turned into common stock
text @o6 __@o6b=yellow Fail one,__ and it counts like common stock
```

Here's the test. [p0] You need a parent at the top, [p1] and it has to be a corporation, [p1b] never a person. [p2] The parent has to own enough of [p2b] at least one company directly. [p3] After that, the members' shares [p3b] can be added together. [te] How much is enough? The group needs [v] [v0] at least 80% of the votes, [w] [w0] and at least 80% of the value. Both of them. So try it on the shops. [v1] 85% of the votes [v1b] is plenty. [w1] But 70% of the value [w1b] isn't enough, so the shops don't pass. [add] The trucking company looks worse at first, because nobody owns 80% of it. [j1] Koala has half. [j2] But the bakery has 40%, and the bakery is already in the group. [j0] So its shares count, too. [j5] Put them together, [j6] and that's 90%. [j4] It's over the line, [j3] and it doesn't matter that outsiders have the rest. [pre] One more thing about the count. Some companies have plain preferred stock, [o0] and you leave it out. [o1] It has to pass four tests. [o2] It can't vote. [o3] Its dividend is fixed, so it doesn't share in the company's growth. [o4] What it gets when it's bought back is about what it was sold for. [o5] And it can't be turned into common stock. [o6] If it [o6b] fails any one of them, you count it like common stock.

## Who is in (sort)

```screen
# __@z Three of the six__ can file together
svg h=650
<path d="M790 118V150H540V176M790 118V150H1440V176M540 304V384H140V416M540 304V416M222 484H456M540 304V384H960V416M540 304V384H1440V416" fill="none" stroke="var(--quiet)" stroke-width="3" />
<picture name="owner" x="790" y="112" width="120" height="116" /><text x="872" y="70" font-weight="500">Ana</text>
<picture name="office" x="540" y="296" width="130" height="112" /><text x="622" y="250" font-weight="500" hl="kk*">Koala Inc.</text><text class="ax" x="516" y="176" text-anchor="end">100%</text>
<picture name="cafe" x="1440" y="296" width="130" height="112" /><text x="1440" y="342" text-anchor="middle" font-weight="500">The cafe</text><text class="ax" x="1464" y="176">100%</text>
<picture name="bakery" x="140" y="540" width="130" height="112" /><text x="140" y="592" text-anchor="middle" font-weight="500" hl="bb*">The bakery</text><text class="ax" x="116" y="420" text-anchor="end">100%</text>
<picture name="truck" x="540" y="540" width="130" height="112" /><text x="540" y="592" text-anchor="middle" font-weight="500" hl="tt*">The trucks</text><text class="ax" x="516" y="420" text-anchor="end">50%</text><text class="ax" x="340" y="466" text-anchor="middle">40%</text>
<picture name="shops" x="960" y="540" width="150" height="112" /><text x="960" y="592" text-anchor="middle" font-weight="500">The shops</text><text class="ax" x="984" y="420">85% of votes,</text><text class="ax" x="1216" y="420">70% of value</text>
<picture name="parent-abroad" x="1440" y="540" width="150" height="112" /><text x="1440" y="592" text-anchor="middle" font-weight="500">Spanish company</text><text class="ax" x="1464" y="420">100%</text>
<text data-at="kk!" data-fx="fade" class="ax" x="622" y="298">The parent</text>
<text data-at="bb!" data-fx="fade" class="ax" x="140" y="640" text-anchor="middle">In, at 100%</text>
<text data-at="tt!" data-fx="fade" class="ax" x="540" y="640" text-anchor="middle">In, at 90%</text>
<text data-at="ss!" data-fx="fade" class="ax" x="960" y="640" text-anchor="middle">Out, for now</text>
<text data-at="nn!" data-fx="fade" class="ax" x="1440" y="640" text-anchor="middle">Out</text>
<text data-at="cc!" data-fx="fade" class="ax" x="1524" y="250">Out</text>
--- @nev
# Some corporations can __@e0=yellow* never be on it__
cards h=200
- @e1 ![foreign-branch-globe] __@e1b Foreign__ ;; Like the Spanish one, // even at 100%
- @e2 ![partners] __@e2b S corporations__ ;; Taxed through // their owners
- @e3 ![donated-food] __@e3b Tax-exempt__ ;; Such as charities
- @e4 ![apartments] __@e4b REITs__ ;; Real estate // investment trusts
--- @sis
# One owner doesn't make __@f0=yellow* a group__
[left 38]
image owner 1:1 w=460
[right]
big @f1 Ana owns all of Koala Inc. // and __@f1b all of the cafe__
list plain
- @f2 But she is __@f2b a person__, not a parent corporation
- @f3 They are __@f3b* brother-sister corporations__
- @f4 So the cafe __@f4b files by itself__
```

Now go back to the family. [kk] Koala Inc. is the parent. [bb] The bakery is in, at 100%. [tt] The trucks are in, at 90%. [ss] The shops are out, for now, [nn] and so is the Spanish company, [cc] and so is the cafe. [z] That leaves three. Let's look at the last two that we left out. [nev] Some corporations can [e0] never be on the return, no matter how much of them you own. [e1] One kind is a [e1b] foreign corporation, and that's the Spanish one. [e2] The same goes for [e2b] S corporations, [e3] [e3b] tax-exempt organizations, [e4] and [e4b] REITs, which are real estate investment trusts. [sis] And then the cafe. [f1] Ana owns all of Koala, and [f1b] all of the cafe. [f2] But Ana is [f2b] a person, so there's no parent corporation above the two of them. [f3] They're called [f3b] brother-sister corporations, [f0] and they aren't a group. [f4] So the cafe [f4b] files by itself. The exam likes that one.

## How they file (forms)

```screen
# They choose it __@g0* just by filing it__
timeline 0..24 pad=150
- @y1 year gray 0..12 2026
- @y2 year green 12..24 2027
- @g1 15.5 ^ w=420 April 15 ;; The parent's due date
- @g2 21.5 w=400 October 15 ;; With an extension
text @g3 After that date, they __@g3b=yellow* can't take it back__
--- @two
# The first year, __@h0 two forms__ go with it
[left 50]
doc Form 851 ;; Who is in the group
- @h1 Koala Inc. | Parent
- @h2 The bakery | 100%
- @h3 The trucks | 90%
[right]
doc Form 1122 ;; A subsidiary's consent
- @i1 The bakery | Signed
- @i2 The trucks | Signed
text @i3 The parent __@i3b signs none__
--- @next
# After that, __@l0* only Form 851__ goes in again
table With the group's Form 1120 | 2026 | 2027
- @l1 __@l1b Form 851__ ;; The list of members | Yes | @l2 __@l2+0.2 Yes__
- @l3 __@l3b Form 1122__ ;; The consent | Yes | @l4 __@l4+0.2=yellow None__
text @l5 Not even from a company that __@l5b joins in 2027__
```

How do they choose it? [g0] They just file it. [y1] For 2026, Koala files one return for everybody. [y2] [g1] It's due when the parent's own return is due, April 15. [g2] One extension covers the whole group, to October 15. [g3] After that date, they [g3b] can't take it back. [two] In the first year, [h0] two forms go with it. [h1] Form 851 is the list of who's in the group, [h2] and how much of each one [h3] the group owns. [i1] The other is Form 1122. It's a consent, [i2] and each subsidiary signs one. [i3] Koala [i3b] doesn't sign one, because the parent consents by filing the return. [next] Now jump ahead a year, when Koala files the group's Form 1120 again. [l1] [l1b] The list goes in again, [l2] because Form 851 goes with the return every year. [l3] But [l3b] a consent is only for the first year. [l0] [l4] In 2027, nobody signs one, [l5] not even a company that [l5b] joins that year.

## What they signed up for (commit)

```screen
# It is easy to get in, and __@m0 hard to get out__
[left 36]
image joins-with-the-others 1:1 w=450
[right]
big @m1 __@m1b* Keep filing together__
text @m1c Until __@m1d the IRS lets them stop__, // for a good reason
--- @mo
# Three more things __@mm0 come with it__
[left 62]
list numbers
- @m2 __@m2b* Nobody is left out__, // if the company passes the test
- @m3 __@m3b* One tax year__: the parent's
- @m4 __@m4b* One voice__ with the IRS: // the parent's, too
[right]
image consultant 1:1 w=420
--- @irs
# The group owes __@r0 $90,000 more__ for 2026
[left 38]
image bills 1:1 w=420
[right]
big @r1 How much can the IRS take // from __@r1b the trucking company__?
list plain
- @r2 The members have an agreement
- @r3 It says the trucking company // pays only __@r3b 10% of any tax__
--- @all
# __@s0=yellow* Each member__ owes the whole tax
stack max=90000 By their agreement
- @s1 gray 81000 __@s1b $81,000__ ;; The others
- @s2 dark 9000 __@s2b $9,000__ ;; The trucks
stack max=90000 By law, from the trucking company
- @s3 green 90000 __@s3b* All $90,000__ ;; It was a member in 2026
text @s4 The agreement only counts __@s4b between the members__
```

So what have they agreed to? [m1] They have to [m1b] keep filing together. [m1c] If they want to stop, they need a good reason, [m1d] and the IRS has to say yes. [m0] So it's easy to get in, and hard to get out. [mo] [mm0] Three more things come with it. [m2] [m2b] Nobody can be left out. If a company passes the test, it's on the return, even if it would rather save its loss for itself. [m3] Everyone uses [m3b] the parent's tax year, [m4] and [m4b] the parent does all of the talking with the IRS. Then there's the big one. [irs] Say that the IRS looks at 2026, and the group owes [r0] $90,000 more. [r1] How much of that can it collect from [r1b] the trucking company? [r2] The members have an agreement among themselves. [r3] It says that the trucking company only pays [r3b] 10% of any tax. [all] [s1] By that agreement, the others pay [s1b] $81,000, [s2] and the trucks pay [s2b] $9,000. [s3] But the IRS can collect [s3b] all of it from the trucking company. [s0] Every company that was a member at any time in the year owes the entire tax. [s4] Their agreement only counts [s4b] between themselves.

## The shops join (join)

```screen
# In 2027, the shops __@n0 pass the test__
timeline 0..12 pad=130
- @c1 6 w=420 June 30, 2027 ;; Koala Inc. passes 80% // on both tests
- @c2 span gray 0..6 The shops' own return
- @c3 span green 6..12 The group's return
text @c4 The change counts __@c4b* at the end of the day__
--- @clo
# How much income goes __@d0 on each return__?
columns h=360
- @d1b Their own return | $46,000
- @d1c The group's return | $100,000
text @d1 One way: __@d1d* close the books__ on June 30
--- @spr
# Or __@d2* spread it evenly__, by the day
eq @d3 $146,000 ÷ 365 days | @d3a = $400 a day
table 2027 | Days | × $400
- @d3b The shops' own return | 181 | @d4b ((@d4b+0.2=black $72,400))
- @d3c The group's return | 184 | @d4c ((@d4c+0.2=black $73,600))
text @d5 Only if the new member __@d5b keeps its tax year__
--- @ext
# Some things are __@e0=yellow* never spread__
[left 38]
image land-deal 1:1 w=440
[right]
big @e1 The shops sell a building // __@e1b on March 1__
list plain
- @e2 The whole gain goes // on __@e2b their own return__
- @e3 The rules call it __@e3b* an extraordinary item__
```

The next summer, Koala buys more stock in the shops. [c1] On June 30, 2027, [n0] it gets past 80% on both tests. So now they're in. [c4] A company joins [c4b] at the end of the day, and that splits its year in two. [c2] The first half goes on its own return. [c3] From July 1, it's on the group's return. [clo] But how much income [d0] goes on each one? [d1] Normally, you [d1d] close the books that day, and use the real numbers. [d1b] Here, that's $46,000 before, [d1c] and $100,000 after. [spr] There's another choice. They can [d2] spread the year's ordinary income evenly, by the day. [d3] The whole year is $146,000, [d3a] so it's $400 a day. [d3b] The first 181 days [d4b] come to $72,400, [d3c] and the other 184 [d4c] come to $73,600. [d5] They may do that because the shops [d5b] don't have to change their tax year. [ext] Some things [e0] never get spread, though. [e1] Say that the shops sold a building [e1b] on March 1. [e2] That was before they joined, so the whole gain goes on [e2b] their own return. [e3] The rules call it [e3b] an extraordinary item.

## The old loss (old)

```screen
# The shops bring __@o0 an old loss__ with them
[left 38]
image waiting-suitcase 1:1 w=460
[right]
big @o1 __@o1b $250,000__ is left from 2024
list plain
- @o2 2024 was __@o2b before they joined__
- @o3 Can the group use it // __@o3b against everybody's income__?
- @o4 __@o4b=yellow No.__ Groups would shop // for companies with old losses
--- @lim
# It can only touch __@q0* the shops' own income__
stack max=700 The group's income for 2027: $700,000
- @q1 gray 600 $600,000 ;; Everybody else
- @q2 green 100 __@q2b $100,000__ ;; The shops
stack max=700 The old loss: $250,000
- @q3 green 80 __@q3b $80,000__ ;; Used
- @q4 (hatch) 170 __@q4b $170,000__ ;; Waits
eq @q5 $100,000 × 80% | @q6 = ((@q6+0.3 $80,000))
--- @srly
# This is called __@u0 the SRLY rule__
[left 38]
image locked-fund 1:1 w=440
[right]
big @u1 __@u1b* Separate return limitation year__
list plain
- @u2 A year when the company // __@u2b wasn't in the group__
- @u3 Its loss is used __@u3b only as it earns__
--- @sec
# Only __@v0* one of the two limits__ applies
table How the shops joined | Change in ownership | The limit
- @v1 Koala Inc. went from 70% to 85% | @v2 __@v2+0.2=black 15 points__ | @v3 __@v3+0.2* SRLY__
- @v4 If it had bought them all at once | @v5 __@v5+0.2=black 100 points__ | @v6 __@v6+0.2* Section 382__
text @v7 Section 382 needs __@v7b more than 50 points__ in three years
```

The shops bring something else with them. [o0] It's an old loss, [o2] from 2024. [o1] They used some of it on their own returns, and [o1b] $250,000 is left. [o2b] That was before they joined. [o3] So can the group use it [o3b] against everybody's income? [o4] [o4b] No. If it could, groups would go shopping for companies with old losses. So there's a limit. [lim] [q1] The group makes $700,000 this year, [q2] but only [q2b] $100,000 of that comes from the shops. [q0] That's the only income that the old loss can touch. [q5] The usual 80% limit applies to it, too, [q6] and that's $80,000. [q3] So the group deducts [q3b] $80,000, [q4] and the other [q4b] $170,000 waits for the shops to earn more. [srly] It's called [u0] the {SRLY|surly} rule. [u1] That stands for [u1b] separate return limitation year. [u2] It means a year when the company [u2b] wasn't in the group. [u3] A loss from a year like that is used [u3b] only as the company itself earns. [sec] And what about the limit from the last video, {Section 382|Section three eighty-two}? [v7] That one needs the ownership to move by [v7b] more than 50 points within three years. [v1] Here, [v2] it only moved 15. [v3] So it's just {SRLY|surly}. [v4] If Koala had bought all of the shops at once, [v5] that's 100 points. [v6] Then {Section 382|Section three eighty-two} would apply, [v0] and {SRLY|surly} wouldn't.

## The trucks leave (leave)

```screen
# What if Koala Inc. __@w0 sells the trucks__?
[left 38]
image member-moves-out 1:1 w=480
[right]
big @w1 Their year is __@w1b split in two__, as before
list plain
- @w2 They take __@w2b* their share__ // of any loss the group didn't use
- @w3 Gains that were waiting // __@w3b* are taxed right away__
--- @bk
# And they can't __@w4=yellow* come right back__
timeline 0..6 pad=130
- @w5 0.3 w=380 They leave
- @w6 span gray 0.3..5.3 __@w6b Not in the group__
- @w7 5.3 w=420 Five years later ;; They can join again
text @w8 Unless __@w8b the IRS allows it__ sooner
```

What if it goes the other way, and Koala [w0] sells the trucks? [w1] Their year is [w1b] split in two, just like before. [w2] If the group has a loss that it didn't use, the trucks take [w2b] their share of it with them. [w3] Some gains between members wait, and we'll see that in the next video. When a member leaves, those gains [w3b] are taxed right away. [bk] And once the trucks are gone, [w4] they can't come right back. [w5] From the day they leave, [w6] they stay out of this group [w6b] for about five years. [w7] After that, they can join again. [w8] It's only sooner [w8b] if the IRS allows it.

## On one screen (recap)

```screen
# Who is in, and what comes with it
recap
- @r1 :building-2: The parent | @r1b __@r1c* A corporation__, never a person
- @r2 :percent: Every other member | @r2b 80% of __@r2c* the votes and the value__
- @r3 :ban: Never in | @r3b __@r3c* Foreign and S corporations__
- @r4 :files: The forms | @r4b __@r4c* 851__ every year, and __@r4d* 1122__ once
- @r5 :scale: The tax | @r5b Each member owes __@r5c* all of it__
- @r6 :luggage: An old loss | @r6b __@r6c* Its own income__, or Section 382
```

So let's put it together. [r1] The parent is [r1b] [r1c] a corporation, not a person. [r2] Everyone else needs [r2b] 80% of [r2c] the votes and the value, held inside the group. [r3] [r3b] [r3c] Foreign corporations and S corporations are never in. [r4] [r4b] Form [r4c] 851 goes in every year, and Form [r4d] 1122 only once. [r5] Each member [r5b] owes [r5c] the whole tax. [r6] And an old loss [r6b] only comes off [r6c] its own company's income, unless {Section 382|Section three eighty-two} takes over.

## Where to go next (outro)

[links] So before you add up anybody's income, draw the chart, and count the shares. [next] In the next video, Koala sells some land to one of its own subsidiaries. There's a gain, and nobody pays tax on it, at least for a while. [date] Take a break first, if you need one.
