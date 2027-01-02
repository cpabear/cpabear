---
number: 7.2
title: Section 179, // then bonus, then MACRS
subtitle: Three rules that share one cost
bear: rocket
voice: Gillian
spoken: shine
---

## Most of the cost, in the first year (hook)

```screen
# __@ti1 Three rules__ share the cost of one machine
[left 46]
image obbba-cost-recovery-flow 4:3 w=580
[right]
stack max=100 What __@mc the machine cost__
- @a green 30 __@a+0.4* Section 179__ ;; First
- @b dark 40 __@b+0.4* Bonus depreciation__ ;; Second
- @c gray 30 __@c+0.4* MACRS__ ;; Last
text @yrs MACRS spreads what is left over __@yrs+0.6 several years__
small MACRS: Modified Accelerated Cost Recovery System
--- @amz
# __@ti2 Amazon__ paid less income tax in 2025
logo amazon
columns h=300 $
- (legend) gray Income taxes that Amazon paid in cash, in billions
- @y24 2024 | ((@y24+0.9=black 12.3))
- @y25 2025 | ((@y25+0.5 8.3))
text @q "The __@q0 2025 Tax Act__ __@q1=line significantly decreased our cash taxes__ in 2025."
small Amazon's annual report (Form 10-K), 2025
--- @soon
# The deduction comes __@ti3* sooner__. It is not bigger.
[left 38]
image coins 1:1 w=460
[right]
big @perm The same law made // __@perm+0.8* 100% bonus__ permanent
list plain
- @less More deducted now, // so __@less+0.4 less tax now__
- @later Less to deduct later, // so __@later+0.4 more tax later__
```

When a business [mc] buys a machine, the tax law lets it deduct much of the cost in the first year, and sometimes all of it. [ti1] Three rules share that cost, always in the same order. [a] Section 179 goes first. [b] Bonus depreciation is second. [c] And MACRS comes last. [yrs] It spreads whatever is left over several years. [amz] Does that matter to a big company? Look at [ti2] Amazon. [y24] It paid $12.3 billion of income taxes in 2024, [y25] and $8.3 billion in 2025. [q] It gave a new law as one reason. Quote, "The [q0] 2025 Tax Act [q1] significantly decreased our cash taxes in 2025." [soon] That law did many things, [perm] and one of them was to make 100% bonus depreciation permanent. But the deduction isn't bigger. It only comes [ti3] sooner. [less] A company deducts more now, and pays less tax now. [later] Then it has less to deduct later. [title] In this video, we'll take one machine through [macrs bonus order] each rule, and then [date] all three at once. After that, we'll see [covers list] what each rule covers, and [income dollar] the two limits on Section 179.

## MACRS alone (macrs)

```screen
# Grizzly Inc. buys __@ti1 a harvester__
[left 38]
image harvester 1:1 w=500
[right]
big @cost $400,000
list plain
- @jun Bought and used // from __@jun+0.3 June 2026__
- @only Its __@only+0.3 only purchase__ of the year
- @five New farm machinery: __@five+0.5* 5-year property__
--- @m0
# With MACRS alone, most of it waits
stack max=400000 The harvester: $400,000
- @y gray 80000 __@y+0.4 $80,000__ ;; 2026
- @lt (hatch) 320000 __@lt+0.6 $320,000__ ;; Later years
eq @hy $400,000 × ((@r20 20%)) = $80,000
small The first-year rate for 5-year property, under the half-year convention
```

Grizzly Inc. grows corn. [jun] In June 2026, it buys [ti1] a new harvester [cost] for $400,000. [only] It's the only thing it buys all year. [five] New farm machinery is 5-year property. [m0] We'll start with MACRS alone, the way we did in the video on its conventions. [hy] With the half-year convention, the first-year rate is [r20] 20%. [y] So Grizzly deducts $80,000 this year, [lt] and the other $320,000 has to wait.

## Bonus is automatic (bonus)

```screen
# Two rules are __@ti1 much faster__
buckets h=220
- @s ![signing] __@s+0.2 Section 179__
  - @s1 __@s1+0.2* A choice__: you elect it
  - @s2 For __@s2+0.3 one asset at a time__
- @b ![cash] __@b+0.3 Bonus depreciation__
  - @b1 __@b1+0.2* Automatic__
  - @b2 __@b2+0.8* 100%__ of the cost
--- @none
# What if Grizzly Inc. __@ti2 says nothing__?
stack max=400000 The harvester: $400,000
- @all dark 400000 __@all+0.8 $400,000__ ;; Bonus depreciation, in 2026
text @zero MACRS gets __@zero+0.3 nothing__
--- @no
# To say no, Grizzly Inc. has to __@ti3* elect out__
[left 38]
image form 1:1 w=460
[right]
list plain
- @one Not for __@one+0.2=yellow the harvester alone__
- @cls For __@cls+0.2* a whole class__, for the year
- @eg Such as all the 5-year property // it bought in 2026
```

The other two rules are [ti1] much faster. [s] Section 179 is [s1] a choice. You elect it, [s2] one asset at a time, for as much of the cost as you want. [b] Bonus depreciation works the other way. [b1] It's automatic, [b2] and for a machine you buy today, it's 100% of the cost. [none] So what happens if Grizzly files its return, and [ti2] says nothing about it? [all] It deducts all $400,000 in 2026. [zero] And MACRS gets nothing. [no] If Grizzly doesn't want that, it has to [ti3] elect out. And it can't do that for [one] the harvester alone. [cls] It elects out for a whole class, [eg] such as all the 5-year property that it bought this year.

## Section 179 goes first (order)

```screen
# Why would anybody __@ti1 turn bonus down__?
[left 38]
image small-harvest 1:1 w=500
[right]
big @poor A bad year for corn
list plain
- @kp Grizzly Inc. wants to keep // some of the deduction __@kp+1.4 for later__
- @ch1 So it __@ch1+0.3 elects out__ of bonus
- @ch2 And elects __@ch2+0.4 $100,000__ of Section 179
--- @o0
# MACRS works on __@ti2 what is left__
stack max=400000 The harvester: $400,000
- @o1 green 100000 __@o1+0.4 $100,000__ ;; Section 179
- @o4 gray 60000 __@o4+0.8 $60,000__ ;; MACRS
- @o6 (hatch) 240000 __@o6+0.4 $240,000__ ;; Later years
eq @o3 $400,000 - $100,000 = ((@o3+0.8=black $300,000)) left
eq @o4 20% of $300,000 = $60,000
eq @o5 In 2026: $100,000 + $60,000 = ((@o5+0.9 $160,000))
--- @tr
# Do not use __@ti3=yellow the full cost__ again
table MACRS on | Amount | Rate | MACRS
- @tr What is left | __@tr+0.4* $300,000__ | 20% | ((@tr+1.1 $60,000))
- @tr2 The full cost | __@ti3+0.8=yellow $400,000__ | 20% | __@tr3=yellow $80,000__
text @tw Part of __@tw+0.4 the first $100,000__ would be deducted twice
--- @rev
# Can Grizzly Inc. __@ti4 take the election back__?
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @rv1 Yes, on __@rv1+0.4* an amended return__
- @rv2 But that is __@rv2+0.4=yellow final__
```

Why would anybody [ti1] turn bonus down? [poor] Say that it's a bad year for corn, and the farm makes less than usual. [kp] Grizzly wants to keep some of the deduction for later. [ch1] So it elects out of bonus for its 5-year property, [ch2] and it elects just $100,000 of Section 179. [o0] Section 179 always goes first, [o1] so take that $100,000 off the cost. There's no bonus, so MACRS is next, and it works on [ti2] what's left. [o3] That's $300,000. [o4] 20% of it is $60,000. [o5] In total, Grizzly deducts $160,000 this year, [o6] and $240,000 waits. [tr] So the 20% goes on $300,000. The common mistake is to put it on [ti3] the full cost again. [tr2] That gives you [tr3] $80,000, [tw] and it deducts part of the cost twice. [rev] What if Grizzly [ti4] wants to take the election back? [rv1] It can, on an amended return. [rv2] But that's final. It can't elect it again for that machine.

## The date on the contract (date)

```screen
# The 100% rate depends on __@ti1* a date__
[left 38]
image contract 1:1 w=460
[right]
big @jan Acquired __@jan+0.7* after January 19, 2025__
list plain
- @arr The harvester came in June 2026
- @con But what if Grizzly Inc. signed // __@con+1.4 a contract in 2024__?
--- @t0
# Acquired on __@ti2* the day Grizzly Inc. signed__
timeline pad=0 0..24
- @cut span gray 0..6.6 Older rates
- @cut+0.5 span green 6.6..24 100%, after __@cut+1 January 19, 2025__
- @sig 5.4 __@sig+0.3 December 2024__ ;; Grizzly Inc. signs a // written, binding contract
- @t0+0.4 23.4 w=330 __@nd=yellow June 2026__ ;; The harvester arrives
- @t0 year gray 0..6 2024
- @t0 year gray 6..18 2025
- @t0 year gray 18..24 2026
--- @old
# The older bonus rates __@ol2 end after 2026__
columns h=340 max=50
- @r1 gray 2025 | ((@r1+0.6 40%))
- @r2 green 2026 | ((@r2+0.3 20%))
- @r3 gray 2027 and after | ((@r3+0.4 0%))
small The year is the one when the property is placed in service
--- @th
# Now __@ti3 all three rules__ get a turn
table The rule | Works on | Deducts
- @t1 Section 179 | $400,000 | ((@t1+0.6 $100,000))
- @t2 Bonus, 20% | ((@t2a=black 300,000)) | ((@t2b 60,000))
- @t3 MACRS, 20% | ((@t3a=black 240,000)) | ((@t3b 48,000))
- (total) @t4 __@t4+0.1=arrow Deducted in 2026__ | | ((@t4b $208,000))
--- @sum
# No dollar is __@ti4* deducted twice__
stack max=400000 The harvester: $400,000
- @sum+0.2 green 100000 $100,000 ;; Section 179
- @sum+0.5 dark 60000 $60,000 ;; Bonus
- @sum+0.8 gray 48000 $48,000 ;; MACRS
- @sum+1.1 (hatch) 192000 __@wt $192,000__ ;; Later years
text @df The same 20%, but on __@df+0.6* a smaller amount__ each time
```

The 100% rate depends on [ti1] a date. [jan] It's for property that you acquired after January 19, 2025. [arr] Our harvester came in June 2026, so that's fine. [con] But what if Grizzly had signed a contract for it back in 2024? [t0] If it's a written, binding contract, the harvester was acquired on [ti2] the day Grizzly signed. [sig] That's December 2024, [cut] before the cutoff, [nd] and it doesn't matter that it arrived in June 2026. [old] So it stays on an older schedule. [r1] Bonus was 40% for property placed in service in 2025. [r2] It's 20% in 2026, [r3] and [ol2] after that, there's nothing. [th] Now [ti3] all three rules get a turn. Grizzly elects $100,000 again, and this time it doesn't elect out of bonus. [t1] Section 179 takes $100,000. [t2] Bonus works on [t2a] the $300,000 that's left, and 20% of that is [t2b] $60,000. [t3] MACRS works on [t3a] the last $240,000, and 20% of that is [t3b] $48,000. [t4] Together, that's [t4b] $208,000. [sum] Look at the whole cost again. No dollar was [ti4] deducted twice, [wt] and $192,000 is left for later years. [df] Both rates are 20%, but each one works on a smaller amount than the rule before it.

## Equipment, and a farm store (covers)

```screen
# __@ti1 Equipment__ can use both rules
[left 38]
image harvester 1:1 w=500
[right]
big @us New or __@us+0.2* used__
list plain
- @us1 If Grizzly Inc. __@us1+0.4 never used it before__
- @us2 And did not buy it // from __@us2+0.6* a related party__
--- @bl
# What can Grizzly Inc.'s __@fs farm store__ use?
cards h=220
- @pk ![parking-lot] Parking lot ;; __@pk1* Bonus only__
- @rf ![new-roof] Roof ;; __@rf1* Section 179 only__
- @wl ![inside-walls] Inside walls ;; __@wl1* Both__
- @st ![shop] Building ;; __@st1=yellow* Neither__
--- @why
# Bonus stops at __@ti2* 20 years__
svg h=600
<g><path class="gr" d="M0 500H1580" /></g>
<g data-at="why"><text class="ax" x="1580" y="200" text-anchor="end">20 years</text></g>
<g data-at="why" data-fx="fade"><path d="M0 243H1420" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="c1" data-fx="fade"><column x="60" y="308" width="220" height="192" class="green" /><text x="170" y="286" text-anchor="middle" hl="c1+0.6">15</text><text x="170" y="556" text-anchor="middle">Parking lot</text></g>
<g data-at="c2" data-fx="fade"><column x="440" y="308" width="220" height="192" class="green" /><text x="550" y="286" text-anchor="middle" hl="c2+0.4">15</text><text x="550" y="556" text-anchor="middle">Inside walls</text></g>
<g data-at="c3" data-fx="fade"><column x="820" y="0" width="220" height="500" class="gray" /><text x="930" y="60" text-anchor="middle" hl="c3+0.8=yellow">39</text><text x="930" y="556" text-anchor="middle">Roof</text></g>
<g data-at="c4" data-fx="fade"><column x="1200" y="0" width="220" height="500" class="gray" /><text x="1310" y="60" text-anchor="middle" hl="c4+0.4=yellow">39</text><text x="1310" y="556" text-anchor="middle">Building</text></g>
--- @qip
# Inside work has __@ti3 a name of its own__
[left 38]
image inside-walls 1:1 w=500
[right]
big @qn Qualified improvement property // (QIP)
list plain
- @q1 Work __@q1+0.2* inside__ a building
- @q2 A business building, // __@q2+0.5=yellow not a place to live__
```

What can each rule take? [ti1] Equipment, like the harvester, can use both. [us] It can be new or used, [us1] as long as Grizzly never used it before, [us2] and didn't buy it from a related party. [bl] But Grizzly also has [fs] a farm store, and there, the two rules are very different. [pk] A new parking lot can take [pk1] bonus, but not Section 179. [rf] A new roof is the other way around. It can take [rf1] Section 179, but not bonus. [wl] New walls inside the store can take [wl1] both. [st] And the building itself takes [st1] neither. [why] Here's the reason. Bonus goes by the recovery period, and it stops at [ti2] 20 years. [c1] A parking lot is 15-year property, [c2] and so are the inside walls. [c3] But a roof is part of the building, so it takes 39 years, [c4] like the rest of it. [qip] Those inside walls have [ti3] a name you should know. [qn] It's qualified improvement property. [q1] That means work inside [q2] a business building, not one that people live in.

## What Section 179 has on its list (list)

```screen
# Section 179 has __@ti1* a list__ instead
buckets h=210
- @l1 ![tractor] Things for the business
  - @l1+0.2 __@l1+0.5* Equipment__, more than half // for business
  - @l2 __@l2+0.4* Software__, off the shelf
- @l3 ![shop] Work on a business building
  - @l3+0.3 __@l3+0.6* Inside work__ (QIP)
  - @l4 __@l4+0.2* Roofs__
  - @l5 __@l5+0.3* Heating and air conditioning__
  - @l6 __@l6+0.2* Fire protection and alarms__
  - @l7 __@l7+0.2* Security systems__
--- @buy
# And the property has to be __@ti2* bought__
buckets h=210
- @by1 ![gift] A gift
  - @by1+0.4 __@by1+0.6=yellow Does not count__
- @by2 ![will] An inheritance
  - @by2+0.4 __@by2+0.6=yellow Does not count__
- @by3 ![family] From a parent, // child, or spouse
  - @by3+0.8 __@by3+1.6=yellow Does not count__
--- @fac
# One building gets __@ti3 a separate 100% allowance__
[left 38]
image factory 1:1 w=480
[right]
big @qpp Where products are made: // __@qn* qualified production property__
list plain
- @fa It is not automatic, like regular bonus
- @fa2 The owner has to __@fa2+0.3* elect it__
--- @fb
# It has dates to meet, and limits
[left 38]
image ski-build 1:1 w=480
[right]
list plain
- @fb2 Construction starts // after January 19, 2025, and __@fb3* before 2029__
- @fe In use __@fe+0.9* before 2031__
- @fc __@fc+0.3=yellow Offices and retail food__ do not count
- @fd A new use __@fd2=yellow within 10 years__? // The deduction __@fd3* comes back as income__
```

Section 179 doesn't go by years. It has [ti1] a list. [l1] Equipment is on it, if more than half of its use is for business. [l2] So is off-the-shelf software, [l3] and work inside a business building. Then come four things that the building needs: [l4] roofs, [l5] heating and air conditioning, [l6] fire protection and alarms, [l7] and security systems. [buy] And you have to have [ti2] bought the property. [by1] A gift doesn't count, [by2] an inheritance doesn't, [by3] and neither does something that you buy from your parent, your child, or your spouse. [fac] There's also a separate rule for manufacturing and production real property. [qpp] The part of a new building where products are made can get [ti3] a separate 100% special depreciation allowance. It's called [qn] qualified production property. [fa] Unlike regular bonus depreciation, [fa2] the owner has to elect it. [fb] Construction has to start [fb2] after January 19, 2025, [fb3] and before 2029, [fe] and the building has to be in use before 2031. [fc] Offices and retail food or beverage spaces don't count. [fd] And if the building stops being used that way [fd2] within ten years, [fd3] the deduction comes back as income.

## When the business makes less (income)

```screen
# Section 179 has __@ti0* two limits__
buckets h=240
- @lm1 ![small-harvest] __@lm1+0.2 Income__
  - @lm1+0.5 How much the business makes
- @lm2 ![machine-row] __@lm2+0.2 Dollars__
  - @lm2+0.5 How much it buys
--- @i0
# Section 179 stops __@ti1* at zero__
text @el Grizzly Inc. elects __@el2 $400,000__ of Section 179
bridge h=300 $
- @inc (start) Income before Section 179 | ((@inc+1.4=black 250000))
- @d1 green Section 179 | ((@d1+0.6 -250000))
- @z (total) Income left | 0
text @cf The other __@cf+0.3 $150,000__ __@cf2* carries forward__
--- @two
# Bonus can go __@ti2* below zero__
bridge h=400 $ min=-150000
- @two (start) Income before bonus | 250000
- @d2 dark Bonus | ((@d2+0.6 -400000))
- @ls (total) A loss | ((@ls+0.4 -150000))
--- @own
# What if the farm has __@ti3 one owner__?
[left 38]
image farmer 1:1 w=480
[right]
table The owner's income for the limit | Amount
- @w1 The farm | ((@w1+0.4=black $250,000))
- @w2 __@w2+0.2* Wages__ from another job | ((@w2+0.9 50,000))
- (total) @w3 Section 179 can take | ((@w3+0.8 $300,000))
- @w5 Carries forward, of $400,000 | ((@w5+0.3 100,000))
text @w4 __@w4+0.2=yellow Interest and dividends__ do not count
```

Section 179 also has [ti0] two limits, and bonus has neither. [lm1] One looks at how much the business makes, [lm2] and the other at how much it buys. [i0] Start with income. Say that Grizzly [el] elects Section 179 for [el2] the whole $400,000, [inc] but its business made only $250,000 this year. [d1] Section 179 can take that income down [ti1] to zero, [z] and there it stops. [cf] The other $150,000 [cf2] carries forward, for as long as it takes. [two] Now give the same year to bonus. [d2] It takes the whole $400,000, so it goes [ti2] below zero, [ls] and Grizzly has a loss of $150,000. [own] Next, say that the farm belongs to [ti3] one person, as a sole proprietor. [w1] The farm still makes $250,000. [w2] But wages from another job count, too, and this farmer earns $50,000. [w3] So the limit goes up to $300,000, and [w5] only $100,000 carries forward. [w4] Interest and dividends don't count, because they aren't from working in a business.

## When the business buys more (dollar)

```screen
# Then Grizzly Inc. has __@ti1 a very big year__
[left 38]
image machine-row 3:2 w=560
[right]
big @big $4,290,000 of new equipment
list plain
- @mx In 2026, Section 179 can take // __@mx+1.8* $2,560,000__ at most
- @gv A question __@gv+0.4 gives you__ these amounts
--- @dn
# The limit __@ti2* comes down__ as you buy more
chart h=560 x=0..7 y=0..3:1 $ left=130 right=60 xt="0 $0, 4.09 $4.09 million, 6.65 $6.65 million"
- @dn line green 0,2.56 4.09,2.56
- @fl line green 4.09,2.56 6.65,0
- @fl! arrow 2.9,1.25 4.02,2.47 ;; Over $4,090,000: // a dollar less for each dollar
- @bg dot dark 4.29,2.36 at=4.75,2.78 ;; Grizzly Inc.: $2.36 million
- @bg! ring 4.29,2.36 w=44 h=44
small The most that Section 179 can take in 2026, in millions
--- @cal
# What can Grizzly Inc. __@ti3 deduct__?
table Section 179 in 2026 | Amount
- @k1 The most for the year | $2,560,000
- @k2 $4,290,000 - $4,090,000 | ((@k2+1.6 (200,000)))
- (total) @k3 Grizzly Inc. can elect | ((@k3+0.4 $2,360,000))
- @k4 Its business income | ((@k4+0.6=black 2,000,000))
- @k5 __@k5+0.2* Carries forward__ | ((@k5+0.8 $360,000))
--- @rst
# What happens to __@ti4 the rest__?
stack max=4290000 Bought in 2026: $4,290,000
- @k6 green 2000000 __@k6+0.4 $2,000,000__ ;; Section 179
- @k8 dark 1930000 __@k8+0.6 $1,930,000__ ;; Bonus
- @k7 (hatch) 360000 $360,000 ;; Later
text @k9 Bonus has __@k9+0.3* no dollar limit__ and __@k9+1.3* no income limit__
```

The second limit is a dollar amount. Say that Grizzly has [ti1] a very big year, [big] and it buys $4,290,000 of equipment. [mx] In 2026, the most that Section 179 can take is $2,560,000. [gv] These amounts change every year, so a question will give them to you. [dn] And the limit [ti2] comes down as you buy more. [fl] After $4,090,000, it loses a dollar for every extra dollar. [bg] Grizzly is just past that point. [cal] So how much can it [ti3] deduct? [k1] Start with the limit. [k2] Grizzly is $200,000 over, so take off $200,000. [k3] It can elect $2,360,000. [k4] But its business income is only $2 million, after its other deductions. So it deducts $2 million, [k5] and $360,000 carries forward. [rst] And [ti4] the rest of the equipment? [k6] Section 179 has its $2 million, [k7] $360,000 waits, [k8] and bonus already took the other $1,930,000. [k9] It has no dollar limit, and no income limit.

## One cost, in order (recap)

```screen
# __@ti1 Five steps__ for one purchase
recap
- @r1 :calendar-check: When was it acquired? | @r1b That sets __@r1c* the bonus rate__
- @r2 :list-checks: Can the rule take it? | @r2b __@r2c 20 years__, or __@r2d* the list__
- @r3 :hand: Section 179 | @r3b __@r3c* What you elect__, up to two limits
- @r4 :zap: Bonus depreciation | @r4b __@r4b+0.4* What is left__, unless you elect out
- @r5 :calendar-range: MACRS | @r5b __@r5b+0.4* What is left after that__
```

Here are [ti1] the steps on one screen. [r1] First, find the day it was acquired. [r1b] That sets [r1c] the bonus rate. [r2] Check that the rule can take it: [r2b] [r2c] 20 years or less for bonus, [r2d] and the list for Section 179. [r3] Then take off Section 179. [r3b] That's [r3c] whatever the business elects, up to the dollar limit and its income. [r4] Bonus [r4b] works on what's left, unless the business elected out. [r5] And MACRS [r5b] works on what's left after that.

## Where to go next (outro)

[links] So before you use any rate, ask what's left to put it on. [next] In the next video, a company buys most of its equipment late in the year, and that changes the deduction on everything it bought. [date] See you there.
