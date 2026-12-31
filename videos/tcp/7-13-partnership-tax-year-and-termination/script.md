---
number: 7.13
title: Choosing a tax year, // and when a partnership ends
subtitle: Three steps in order, two ways out, and what ends a partnership
bear: hourglass
voice: Rob
spoken: shine
strip: Three-step test | Least deferral | Other years | When it ends
links: Partnerships: the chapter, practice questions, and a simulation
---

## Why a partnership cannot pick its year (hook)

```screen
# Why the law limits a __@ti1 partnership's tax year__
[left 38]
image weigh-dates 1:1 w=460
[right]
big @h0 Partners report income when the // partnership's year __@h0b* ends__
list plain
- @h1 Without rules, partners would pick // a __@h1b mismatched fiscal year__
- @h2 That pushes profits into __@h2b next year's return__
- @h3 So the Code locks partnerships into // __@h3b* three steps in strict order__
--- @def
# A January 31 year-end defers __@ti2 11 months of tax__
timeline pad=0 0..24
- @d1 year gray 0..12 2026
- @d2 year green 12..24 2027
- @d3 span green 1..13 Partnership year: Feb 2026 to Jan 31, 2027
- @d4 6 w=380 __@d4b Feb to Dec 2026__ ;; 11 months of profit earned
- @d5 18 w=380 __@d5b 2027 tax return__ ;; All 12 months taxed here
text @d6 Eleven months of 2026 profits wait until __@d6b* 2027__ to be taxed
--- @both
# __@ti3 Two compliance rules__ for Bear Partners
cards h=225
- @b1 ![calendar] __@b1b Required tax year__ ;; Three strict steps, // or two elections
- @b2 ![closed-office] __@b2b Partnership termination__ ;; When it ends, and // when a sale does not
```

A partnership cannot simply pick whatever tax year it wants, and [ti1] one timing rule explains why. [h0] Partners report their distributive shares and guaranteed payments in their own tax year in which the partnership's tax year [h0b] ends. [h1] Without guardrails, calendar-year partners would choose [h1b] a mismatched fiscal year [h2] to defer almost a full year of profits into [h2b] next year's tax return. [def] Look at [ti2] a January 31 year-end for calendar-year individuals. [d1] [d3] A partnership tax year running from February 2026 through January 31, 2027 [d4] earns [d4b] eleven months of profit during 2026, [d2] yet ends inside 2027, [d5] so [d5b] all twelve months land on the partners' 2027 return. [d6] Eleven months of 2026 profit wait until [d6b] 2027 to be taxed. [h3] To stop free deferrals, the Code requires partnerships to test their tax year in [h3b] three steps in strict order. [both] We will walk Bear Partners through [ti3] both compliance rules: [b1] first, [b1b] choosing a required tax year and the two exceptions that allow another year, [b2] and second, [b2b] when a partnership actually terminates and why a big sale no longer ends it. [title] We will apply [steps12] majority interest and principal partners, compute [defer] least aggregate deferral step by step, compare [exceptions] business purpose with Section 444, and cover [ends] termination and [sale60] the repealed 50% sale trap.

## Steps 1 and 2: majority and principal partners (steps12)

```screen
strip 1
# Three tests run in __@ti1* strict order__
flow
- @q1 Step 1: Do partners sharing one year own >50%? | @q1b Yes > Majority interest year | No
- @q2 Step 2: Do all 5%+ partners share one year? | @q2b Yes > Principal partners' year | No
- @q3 (end) Step 3: Least aggregate deferral
--- @maj
# Step 1: __@ti2* majority interest__ (more than 50%)
[left 38]
image team 4:3 w=470
[right]
table Bear Partners (Case A) | Share | Tax year
- @m1 Polar Inc. | 35% | June 30
- @m2 Panda Industries | 20% | June 30
- @m3 45 individuals (1% each) | 45% | Dec 31
- (total) @m4 June 30 group | ((@m4b 55%)) | __@m4c* Wins Step 1__
--- @head
# Count __@ti3* ownership interests__, never headcount
[left 38]
image calendar 1:1 w=450
[right]
big @hc0 45 of 47 partners use // December 31
list plain
- @hc1 Headcount does __@hc1b=yellow* not decide__ the year
- @hc2 Only partners' __@hc2b share of profits and capital__ counts
- @hc3 55% beats 50%, so __@hc3b June 30__ stops the test
--- @exact
# Exactly __@ti4=yellow* 50%__ fails Step 1
[left 38]
image partners 4:3 w=470
[right]
big @ex0 Change one share: Polar Inc. // drops to 30%
list plain
- @ex1 June 30 group: 30% + 20% = __@ex1b 50%__
- @ex2 Step 1 needs __@ex2b=yellow* more than 50%__, not exactly 50%
- @ex3 Step 1 fails, so move to __@ex3b Step 2__
--- @prin
strip done 1 @s1done Step 2: June 30
# Step 2: __@ti5* all principal partners__ (5% or more)
table Bear Partners (Case B) | Share | 5% or more? | Tax year
- @p1 Polar Inc. | 30% | __@p1a Yes__ | June 30
- @p2 Panda Industries | 20% | __@p2a Yes__ | June 30
- @p3 Cub Inc. | 4% | __@p3a=yellow No__ | Sept 30
- @p4 46 individuals (1% each) | 46% | __@p4a=yellow No__ | Dec 31
text @p5 Every 5%+ partner uses __@s1done* June 30__, so June 30 wins Step 2
```

A partnership must use the first required year that applies across [ti1] three strict steps, and you never skip ahead. [q1] Step one asks whether one or more partners sharing the same tax year own more than 50% of profits and capital. [q1b] If yes, stop immediately and use that majority interest year. [q2] If no, step two asks whether all principal partners, meaning every partner owning 5% or more, share one tax year. [q2b] If yes, stop and use that year. [q3] Only if both fail do you calculate step three, least aggregate deferral. [maj] Try Step 1 on Bear Partners, where each partner's profit share equals its capital share. [m1] Polar Inc. owns 35% with a June 30 year-end. [m2] Panda Industries owns 20%, also June 30. [m3] And 45 individuals own 1% each, 45% total, on December 31. [m4] Combine the June 30 partners: 35% plus 20% is [m4b] 55%, more than 50%, so [ti2] majority interest applies and [m4c] June 30 wins immediately. [head] Watch the headcount trap: [hc0] 45 of the 47 partners use December 31. [hc1] Headcount [hc1b] never decides the test. [hc2] Count strictly [ti3] [hc2b] ownership shares of profits and capital. [hc3] At 55%, [hc3b] June 30 ends the search. [exact] Now change one number: [ex0] Polar drops to 30%, Cub Inc. joins at 4% on September 30, and 46 individuals own 46%. [ex1] June 30 partners now hold [ex1b] exactly 50%. [ex2] Step 1 demands [ti4] [ex2b] more than 50%, so 50% fails. [ex3] Move down to [ex3b] Step 2. [prin] Step 2 checks [ti5] all principal partners owning 5% or more. [p1] Polar at 30% is [p1a] yes, June 30. [p2] Panda at 20% is [p2a] yes, June 30. [p3] Cub owns only 4%, so [p3a] no. [p4] The 46 individuals own 1% each, so [p4a] none qualifies either. [p5] Every principal partner shares [s1done] June 30, so June 30 wins at Step 2 and Step 3 is never reached.

## Step 3: least aggregate deferral (defer)

```screen
strip 2
# Change one partner: __@ti1 Steps 1 and 2 both fail__
[left 38]
image weigh-dates 1:1 w=460
[right]
table Bear Partners (Case C) | Share | Tax year
- @c1 Polar Inc. | 40% | __@c1b June 30__
- @c2 Panda Industries | 30% | __@c2b Sept 30__
- @c3 30 individuals (1% each) | 30% | Dec 31
text @c4 Highest group is 40% (no >50%); // 5%+ partners __@c4b=yellow* disagree__
--- @how
# How to compute __@ti2 least aggregate deferral__
[left 38]
image scale 1:1 w=450
[right]
list numbers
- @hw1 Test __@hw1b each partner's__ tax year-end
- @hw2 Count months forward from that test // date to __@hw2b* each partner's year-end__
- @hw3 Multiply months by each partner's // __@hw3b profit share__ and add them up
- @hw4 __@hw4b* Lowest total__ is the required year
--- @math
# Testing all three __@ti3 candidate year-ends__
table Test year-end | Weighted months of deferral | Score
- @mt1 June 30 | 40%×0 + __@mt1a 30%×3__ + __@mt1b 30%×6__ | ((@mt1c 2.70))
- @mt2 Sept 30 | __@mt2a 40%×9__ + 30%×0 + __@mt2b 30%×3__ | ((@mt2c=black 4.50))
- @mt3 Dec 31 | __@mt3a 40%×6__ + __@mt3b 30%×9__ + 30%×0 | ((@mt3c=black 5.10))
--- @win
strip done 2 @s2done June 30 (2.70)
# __@ti4 June 30__ produces the least deferral
columns h=370
- (legend) gray Aggregate deferral score
- @wn1 June 30 | ((@s2done 2.70))
- @wn2 Sept 30 | ((@wn2b=black 4.50))
- @wn3 Dec 31 | ((@wn3b=black 5.10))
text @wn4 When Steps 1 and 2 fail, Step 3 __@wn4b* always picks a required year__
```

Now force Step 3. Change Bear Partners again: [c1] Polar owns 40% on [c1b] June 30, [c2] Panda owns 30% on [c2b] September 30, [c3] and 30 individuals own 1% each, 30% total, on December 31. [c4] No group tops 50%, and the two principal partners [c4b] use different years. [ti1] Both Step 1 and Step 2 fail, sending us to Step 3. [how] Run [ti2] least aggregate deferral in four steps. [hw1] Test [hw1b] each partner's year-end as a candidate. [hw2] Always count months forward from the test date to [hw2b] each partner's own year-end, never backward. [hw3] Multiply each partner's deferral months by their [hw3b] profit share and add them up. [hw4] [hw4b] The lowest total wins. [math] Score [ti3] all three candidates. [mt1] First, test June 30: Polar matches at zero; from June 30 forward to Panda's September 30 is [mt1a] three months times 30%, or 0.90; to December 31 is [mt1b] six months times 30%, or 1.80. Total: [mt1c] 2.70. [mt2] Next, test September 30: forward to Polar's next June 30 is [mt2a] nine months times 40%, or 3.60; Panda is zero; forward to December 31 is [mt2b] three months times 30%, or 0.90. Total: [mt2c] 4.50. [mt3] Last, test December 31: Polar is [mt3a] six months times 40%, 2.40; Panda is [mt3b] nine months times 30%, 2.70; individuals zero. Total: [mt3c] 5.10. [win] [wn1] [ti4] June 30 wins clearly at [s2done] 2.70, [wn2] beating [wn2b] 4.50 [wn3] and [wn3b] 5.10. [wn4] Step 3 [wn4b] always yields a required year; a partnership never gets a free choice.

## Business purpose and Section 444 (exceptions)

```screen
strip 3
# Two ways to use __@ti1 a different tax year__
buckets h=205
- @op1 ![register] Business purpose
  - @op1a Natural business year: // __@op1b* 25% of gross receipts__ in last 2 months
  - @op1c __@op1d No IRS deposit__ required
- @op2 ![safe] Section 444 election
  - @op2a __@op2b* 3 months maximum__ deferral
  - @op2c Must pay a __@op2d* Section 7519 deposit__
--- @nat
# Natural business year: the __@ti2* 25% gross receipts__ test
[left 38]
image register 1:1 w=450
[right]
big @nt0 A winter ski-gear partnership // earns $1,000,000 a year
list plain
- @nt1 Jan and Feb receipts: __@nt1b $280,000__ (__@nt1c 28%__)
- @nt2 Meets the __@nt2b* 25% threshold__ in the last 2 months
- @nt3 Qualifies for a __@nt3b February 28__ fiscal year
--- @s444
# Section 444: __@ti3* three months__ max deferral
[left 38]
image hourglass 1:1 w=450
[right]
big @f0 Suppose required year is // __@f0b December 31__
list plain
- @f1 Allowed: __@f1b* Sept 30__ (3 mo), Oct 31 (2 mo), // or Nov 30 (1 mo)
- @f2 Not allowed: __@f2b=yellow June 30__ (6 months deferral)
- @f3 No business purpose needed
--- @dep
strip done 3 @s3done 25% / 3 mo
# The catch: a __@ti4* Section 7519 deposit__
[left 38]
image bank 1:1 w=450
[right]
big @dp0 Section 444 is __@dp0b=yellow not a free tax loan__
list plain
- @dp1 Partnership makes a __@dp1b* required payment__ // to the IRS each year
- @dp2 Roughly __@dp2b offsets the deferral benefit__
- @dp3 Held on account, adjusted as __@s3done profits move__
```

Two narrow exceptions allow [ti1] a different tax year. [op1] First, prove a business purpose, most often a natural business year where at least [op1a] [op1b] 25% of gross receipts arrive in the final two months of the requested year for three consecutive years, [op1c] with [op1d] no IRS deposit required. [op2] Second, make a Section 444 election, allowing [op2a] [op2b] up to three months of deferral [op2c] paired with a required [op2d] Section 7519 deposit. [nat] Test [ti2] the 25% gross receipts rule. [nt0] A winter ski-gear partnership collects $1,000,000 a year, [nt1] with [nt1b] $280,000, or [nt1c] 28%, arriving in January and February. [nt2] Clearing [nt2b] 25% in the final two months [nt3] qualifies it for [nt3b] a February 28 fiscal year. [s444] Without a seasonal peak, [f3] Section 444 needs no business purpose, [ti3] yet caps deferral at three months from the required year. [f0] Against a [f0b] December 31 required year, [f1] [f1b] September 30, October 31, or November 30 qualify; [f2] [f2b] June 30 fails at six months of deferral. [dep] The catch is [ti4] the Section 7519 deposit. [dp0] Section 444 is [dp0b] not a free tax loan: [dp1] the partnership keeps a [dp1b] required payment on deposit with the IRS [dp2] designed to [dp2b] roughly offset the partners' deferral benefit, [dp3] adjusted up or down each year as [s3done] profits move.

## When a partnership actually terminates (ends)

```screen
strip 4
# Only two events __@ti1* actually end__ a partnership
buckets h=210
- @en1 ![closed-office] Business stops
  - @en1a No part of the business continues // in __@en1b* a partnership__
  - @en1c Partnership winds up and distributes assets
- @en2 ![keys] Only one owner remains
  - @en2a One owner buys out every other partner
  - @en2b One person __@en2c=yellow* cannot be a partnership__
--- @one
# One owner left: __@ti2 the partnership terminates__
[left 38]
image keys 1:1 w=450
[right]
big @on0 Sam buys out __@on0b all other partners__ // in Bear Partners
list plain
- @on1 Even if the store __@on1b stays open__ every day
- @on2 Bear Partners __@on2b* ends on that date__
- @on3 Becomes a sole proprietorship or // __@on3b single-member LLC__
--- @death
# Selling or dying closes the year __@ti3 only for that partner__
[left 38]
image marked-return 1:1 w=450
[right]
big @dt0 Leaving does not close __@dt0b the partnership's year__
list plain
- @dt1 Full sale: year closes on sale date // __@dt1b* for the seller only__
- @dt2 Partner's death: income through death on // __@dt2b final return__; rest to estate
- @dt3 For every remaining partner, the year __@dt3b runs on__
```

Under Section 708, a partnership terminates only when no part of its business continues to be carried on by any of its partners in a partnership. [ti1] Only two events do that. [en1] First, [en1a] the business stops, winding up operations and distributing assets so nothing continues in [en1b] a partnership. [en1c] [en2] Second, [en2a] only one owner remains, [en2b] because one person [en2c] cannot be a partnership. [one] Watch that buyout rule closely. [on0] If Sam buys out [on0b] every other partner in Bear Partners, owning 100%, [on1] even if the store [on1b] stays open without missing a day, [ti2] [on2] Bear Partners [on2b] ends on that date [on3] and converts into a sole proprietorship or a disregarded [on3b] single-member LLC. [death] When one partner exits while at least two partners remain, [dt0] [dt0b] the partnership's own tax year stays open. [dt1] A full sale closes the year on the sale date [ti3] [dt1b] for that selling partner only, so the seller's share of income through then adjusts basis before figuring gain. [dt2] A partner's death works the same way: income through death goes on the partner's [dt2b] final return, and income after death goes to the estate or successor. [dt3] For every other partner, the year [dt3b] keeps running to year-end.

## The 50% sale trap after TCJA (sale60)

```screen
# A __@ti1 60% sale__ does NOT end Bear Partners
[left 38]
image handover 1:1 w=470
[right]
big @sl0 Calendar-year Bear Partners has // four partners and a __@sl0b Section 754 election__
list plain
- @sl1 May 1, 2026: two partners sell // __@sl1b 35%__ and __@sl1c 25%__ to Sam
- @sl2 Total sold in one day: __@sl2b 60%__
- @sl3 Two partners stay; business keeps running
--- @tcja
# The __@ti2 Tax Cuts and Jobs Act__ ended technical terminations
[left 38]
image law-books 1:1 w=450
[right]
big @tj0 Old rule (before 2018): // 50%+ sale in 12 months __@tj0b=yellow ended the firm__
list plain
- @tj1 Repealed by the __@tj1b* TCJA__ for tax years // beginning after 2017
- @tj2 Selling 60% today causes // __@tj2b* no termination at all__
--- @stay
strip done 4 @s4done No tech term
# __@ti3 What stays alive__ at Bear Partners
table After the May 1 sale of 60% | Result today
- @st1 Partnership continues? | __@st1b* Yes__ (three partners remain)
- @st2 Tax year closes on May 1? | __@st2b Only for the two sellers__
- @st3 Section 754 election | __@st3b* Stays in effect__ for Sam
- @st4 Depreciation schedules | __@s4done Continue unchanged__
--- @vs
# Compare the two exits on __@ti4 May 1, 2026__
[left 38]
image tax-return 1:1 w=450
[right]
table Sam buys | Ends? | Elections & year
- @vs1 60% (2 stay) | __@vs1a* No__ | Carry on unchanged
- @vs2 100% (alone) | __@vs2a=yellow* Yes__ | Partnership ends
```

Now watch the number one termination exam trap. [sl0] Calendar-year Bear Partners has four partners and [sl0b] a Section 754 election already in effect. [sl1] On May 1, 2026, two partners sell [sl1b] 35% and [sl1c] 25% to Sam, [sl2] shifting [ti1] [sl2b] 60% in a single day, [sl3] while two partners stay and operations continue. Does Bear Partners terminate? [tcja] Before 2018, [tj0] selling 50% or more of partnership capital and profits within 12 months triggered a "technical termination" that [tj0b] ended the firm, closing its year, wiping out elections, and restarting depreciation. [tj1] The [ti2] Tax Cuts and Jobs Act, [tj1b] TCJA, repealed technical terminations for partnership tax years beginning after 2017. [tj2] Selling 60% today causes [tj2b] no termination at all. [stay] Check [ti3] everything that stays alive after May 1. [st1] Bear Partners continues: [st1b] yes, three partners still run the business. [st2] May 1 closes the tax year [st2b] only for the two selling partners; Sam and the staying partners run to December 31. [st3] The Section 754 election [st3b] stays in effect, giving Sam a special basis adjustment under the existing election without making a new one. [st4] And depreciation schedules [s4done] continue right where they were. [vs] Compare [ti4] both May 1 buyouts side by side: [vs1] Sam buys 60% while two partners stay, meaning [vs1a] no termination; [vs2] Sam buys 100% leaving one owner, and [vs2a] Bear Partners terminates.

## The whole thing on one screen (recap)

```screen
# Partnership tax years and termination, in order
recap
- @r1 :list-checks: Step 1: Majority | @r1b One year owns __@z1* more than 50%__
- @r2 :users: Step 2: Principal | @r2b All __@z2* 5%+ partners__ share one year
- @r3 :scale: Step 3: Deferral | @r3b Weight months by share; __@z3* lowest wins__
- @r4 :calendar: Business purpose | @r4b __@z4* 25%+ gross receipts__ in last 2 months
- @r5 :clock: Section 444 | @r5b Max __@z5* 3 months__ deferral + Section 7519 deposit
- @r6 :power-off: Termination | @r6b Business stops or 1 owner left, __@z6 not a 50% sale__
```

Here it is on one screen. [r1] Step one: majority interest, where partners sharing one year own [r1b] [z1] more than 50% of profits and capital. [r2] Step two: principal partners, where every [r2b] [z2] 5% or more partner shares one year. [r3] Step three: least aggregate deferral, where [r3b] [z3] the lowest weighted score wins. [r4] Escape via business purpose with [r4b] [z4] 25% or more of gross receipts in the last two months, [r5] or Section 444 for up to [r5b] [z5] three months deferral plus a Section 7519 deposit. [r6] And a partnership terminates only when business stops or one owner remains, [r6b] [z6] never from a 50% sale.

## Where to go next (outro)

That is how partnerships pick a tax year and when they end. [links] The full Partnerships chapter, practice questions, and a simulation are free on cpabear.com. [next] In the next video, we move to trusts and see who the parties are and who pays the tax. [date] See you there.
