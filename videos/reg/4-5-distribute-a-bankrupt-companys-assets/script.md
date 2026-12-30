---
number: 4.5
title: Simulation: distribute a // bankrupt company's assets
subtitle: Lowell Kitchen Supply's last $126,850
bear: pie
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Who gets paid, and how much (hook)

```screen
# Somebody has to __@ti1 hand out what is left__
[left 38]
image last-slice 1:1 w=490
[right]
big @h0 When a company goes bankrupt
list plain
- @h1 Some people get __@h1b* every dollar__
- @h2 And some get __@h2b=yellow* only cents__
--- @leh
# In June 2025, __@ti2 Lehman Brothers__ was still paying
logo lehman-brothers
[left 38]
image bank 1:1 w=480
[right]
list plain
- @l1 It filed under Chapter 11 // in __@l1b September 2008__
- @l2 A group at the parent company: // __@l2b general unsecured creditors__
- @l3 By June 2025, they had gotten // __@l3b* about 44 cents__ on the dollar
small Lehman Brothers Holdings Inc., Form 8-K, // report as of June 30, 2025
--- @low
# __@ti3 Lowell Kitchen Supply__ is $150,000 short
stack @o1 max=276850 What it still owes
- @o1 gray 276850 __@o1b $276,850__ ;; To its bank, its staff, its customers, the IRS, and more
stack @c1 max=276850 What the trustee has
- @c1 green 126850 __@c1b* $126,850__
- @c2 (hatch) 150000 __@c2b=yellow $150,000__ ;; Nobody gets this
```

When a company goes bankrupt, [h0] somebody has to [ti1] hand out what's left. [h1] Some of the people it owes get [h1b] every dollar. [h2] And some get [h2b] only cents. [leh] Take [ti2] Lehman Brothers, the investment bank. [l1] It filed under Chapter 11 [l1b] in September 2008. [l2] At the parent company, there's a group called [l2b] the general unsecured creditors. [l3] By June 2025, they had gotten [l3b] about 44 cents for each dollar that they were owed. [low] Our company is a lot smaller. [ti3] Lowell Kitchen Supply still owes [o1] [o1b] $276,850, to its bank, its staff, its customers, the IRS, and more. [c1] The trustee has [c1b] $126,850. [c2] So [c2b] $150,000 won't be paid. Who goes without? [title] In this video, we'll work a whole simulation. We'll see [view] what's on the screen, [plan] who's first in line, and [clocks ninety] what the trustee can get back. Then we'll [wages deposits priority] pay everybody with priority, [general cells] split what's left, and [prove] make sure that every dollar went somewhere.

## What is on the screen (view)

```screen
# Lowell Kitchen Supply __@ti1=yellow is closing__
[left 46]
image empty-warehouse 3:2 w=640
[right]
list plain
- @w1 It sold kitchens to __@w1b homes and restaurants__
- @w2 It filed under Chapter 7 // on __@w2b* September 14, 2026__
- @w3 A trustee sold __@w3b what was left__
--- @shot
# There are __@ti2 three exhibits__ and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,228,940,1404 ;; 1
- @colb box 1232,1074,601,341 ;; 2
[right]
list numbers
- @exh __@exh+0.3* Exhibits__ ;; Each opens beside the task
- @colb __@colb+0.3* Part 1__ ;; Pick from a menu
- @two __@two+0.3* Part 2__ ;; Scroll down, // and type amounts
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Lowell sold kitchens [w1] to [w1b] homes and restaurants, and now it's [ti1] closing. [w2] It filed under Chapter 7 on [w2b] September 14, 2026, [w3] and a trustee sold [w3b] what was left. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top, there are [ti2] three exhibits. [open] Click one, and it opens beside the task. [colb] Part 1 has five deals that Lowell made before it filed. For each one, you say whether the trustee can get the money back. [two] Then scroll down to Part 2, and type in what each of five creditors ends up with.

## Who is first in line (plan)

```screen
# The bank starts with __@ti1* its collateral__
[left 38]
image warehouse 1:1 w=480
[right]
list plain
- @b1 It lent __@b1b=black $150,000__
- @b2 The equipment behind the loan // was sold for __@b2b* $110,000__
- @b3 The other __@b3b=yellow $40,000__ has nothing behind it
--- @line
# After that, there is __@ti2 a line__
[left 40]
image bankruptcy-waterfall 7:6 w=520
[right]
big @eac Each group is __@eac2* paid in full__ // before the next one
list numbers
- @n1 Family support
- @n2 __@n2b* Running the case__
- @n3 New debts, if creditors started it
- @n4 __@n4b* Pay for work__
--- @lin
# And last, __@n8b=yellow everybody else__
[left 36]
image waiting-line 1:1 w=460
[right]
list numbers from=5
- @n5 Benefit plans
- @n6 __@n6b* Deposits__
- @n7 __@n7b* Taxes__
- @n8 Everybody else: __@n8c=yellow* general claims__
--- @back
# The first cell is __@ti3 the last one you fill in__
[left 34]
image exhibits 1:1 w=430
[right]
list numbers
- @s1 Pay __@s1b* every claim with priority__
- @s2 See __@s2b* what is left__
- @s3 Find __@s3b* the rate__ for everybody else
- @s4 Then fill in __@s4b* the bank__
```

Who's first in line? The bank doesn't start in line, because it has [ti1] collateral. [b1] It lent [b1b] $150,000. [b2] The equipment behind that loan was sold, and the bank got [b2b] $110,000. [b3] But the other [b3b] $40,000 has nothing behind it. [line] After that, [ti2] there's a line, [eac] and each group is [eac2] paid in full before the next one gets anything. [n1] First is family support, but a company doesn't have any. [n2] Then it's [n2b] the cost of running the case. [n3] Then new debts, but only when creditors started the case. [n4] Then [n4b] pay for work. [lin] After those, there are [n5] benefit plans, [n6] [n6b] deposits, [n7] and [n7b] taxes. [n8] And last, it's [n8b] everybody else, with [n8c] general claims. [back] In Part 2, the first cell is the bank's. But it's [ti3] the last one you can fill in. [s1] First, you pay [s1b] every claim with priority. [s2] Then you see [s2b] what's left. [s3] That gives you [s3b] the rate for everybody else, [s4] and only then do you know what [s4b] the bank gets.

## Three clocks (clocks)

```screen
# How far back __@ti1 can the trustee go__?
[left 34]
image hourglass 1:1 w=420
[right]
table What happened | Its name | How far
- @d1 One creditor paid ahead | __@d1c Preference__ | __@d1b* 90 days__
- @d2 The same, for an insider | Preference | __@d2b* 1 year__
- @d3 Sold for too little | __@d3c Fraudulent transfer__ | __@d3b* 2 years__
--- @tl
# Count back from __@ti4 September 14, 2026__
timeline pad=0 -770..30
- @f0 0 w=160 It files
- @tr -543 w=300 __@trb March 20, 2025__ ;; A truck is sold
- @pl -117 w=260 __@plb May 20, 2026__ ;; A loan is repaid
- @tl span row=3 gray -730..0 2 years
- @tl span row=2 gray -365..0 1 year
- @tl span green -90..0 90 days
text @ins It was __@ins2=yellow insolvent__ the whole time: it owed more than it owned
--- @trk
# The truck was __@ti2=yellow almost a gift__
[left 38]
image cheap-truck 1:1 w=490
[right]
list plain
- @t1 It was worth __@t1b* $40,000__
- @t2 The president's brother-in-law // paid __@t2b=yellow $5,000__
- @t3 It was about 18 months before: // __@t3b inside the 2 years__
big @t4! It comes back as // __@t4b* a fraudulent transfer__
--- @lon
# The loan was __@ti3 a real debt__
[left 38]
image boss 1:1 w=470
[right]
list plain
- @p1 The president had lent it // __@p1b* $60,000__, with no collateral
- @p2 It was repaid __@p2b=black 117 days__ before
- @p3 But the president is __@p3b=yellow an insider__
big @p4! It comes back as // __@p4b* a preference__
```

Part 1 is about time. [ti1] How far back can the trustee go? [d1] If Lowell paid one creditor ahead of the others, that's called [d1c] a preference, and it's [d1b] 90 days. [d2] For an insider, it's [d2b] a whole year. [d3] And if it sold something for much less than it was worth, that's [d3c] a fraudulent transfer, and it's [d3b] 2 years. [tl] So count back from [ti4] September 14, 2026, [f0] when it filed. [tr] In [trb] March 2025, Lowell sold a truck. [pl] And in [plb] May 2026, it paid back a loan. [ins] It was [ins2] insolvent the whole time, so it owed more than it owned. [trk] Look at the truck. [t1] It was worth [t1b] $40,000, [t2] and the president's [ti2] brother-in-law got it for only [t2b] $5,000. [t3] That was about 18 months before, so it's [t3b] inside the 2 years. [t4] It comes back as [t4b] a fraudulent transfer. [lon] The loan was different. It was [ti3] a real debt, [p1] because the president had lent Lowell [p1b] $60,000, with no collateral. And Lowell paid back all of it. [p2] That was [p2b] 117 days before. For most creditors, that's safe. [p3] But a president is [p3b] an insider, so the clock is a year. [p4] It comes back as [p4b] a preference.

## Inside the 90 days (ninety)

```screen
# Three payments are __@ti1 inside the 90 days__
timeline pad=0 -100..12
- @m1 -76 w=340 __@m1b June 30__ ;; Pacific Auto Finance
- @m2 -46 w=320 __@m2b July 30__ ;; Brennan Appliance
- @m3 -20 w=260 __@m3b August 25__ ;; Hollis Steel
- @m0 0 w=200 It files
- @m0 span green -90..0 90 days
list numbers
- @a1 Was it for __@a1b* an old debt__?
- @a2 Did it get __@a2b* more than the line__ would have paid?
--- @ans
# Two of them __@ti2 stay paid__
buckets h=220
- @q1 ![van] Pacific Auto Finance: $10,000
  - @q1b An old debt? Yes, a loan on a van
  - @q1c More than its share? __@q1d=yellow No__, // because the van covers it
- @q3 ![cash] Hollis Steel: $12,000
  - @q3b An old debt? __@q3c=yellow No__
  - @q3d It was paid in cash, // __@q3e on the day it delivered__
--- @bre
# And one of them __@ti5 comes back__
[left 38]
image invoice 1:1 w=470
[right]
big @q2 Brennan Appliance: __@q2a=black $45,000__
list ticks
- @q2b An old debt, more than // __@q2c* seven months late__
- @q2d All of it, and it had __@q2e* no collateral__
- @q2f Not business as usual: // __@q2g it had threatened to sue__
text @q2h! It comes back as __@q2i* a preference__
--- @pot
# Do not add it to the cash __@ti3=yellow a second time__
[left 54]
doc Trustee's Report ;; November 30, 2026
- @u1 (hl@u1b) Cash, transfers recovered | $126,850
- @u3 Equipment, sold | $110,000
- @u4 Paid to Granger Bank | (110,000)
[right]
list
- (x@u2) @u2 The transfers are // __@u2b=yellow already in the cash__
- (x@u5) @u5 The equipment money // __@u5b=yellow is already gone__
```

The other three payments are all [m0] [ti1] inside the 90 days. [m1] [m1b] June 30, [m2] [m2b] July 30, [m3] and [m3b] August 25. So the date isn't enough. Ask two more things. [a1] Was it for [a1b] an old debt? [a2] And did that creditor get [a2b] more than it would have gotten in line? [ans] For two of them, the answer is that they [ti2] stay paid. [q1] Pacific had a loan on a van. [q1b] That's an old debt. [q1c] But the van was worth more than the loan, so [q1d] no, Pacific would have been paid in full anyway. [q3] And with Hollis, [q3b] there was [q3c] no old debt. [q3d] It was paid in cash, [q3e] on the day that it delivered. [bre] But [ti5] this one comes back. [q2] Brennan got [q2a] $45,000. [q2b] The bill was more than [q2c] seven months late. [q2d] It got all of it, and it had [q2e] no collateral. [q2f] And Lowell always used to pay within 30 days. This time, it paid [q2g] after a threat to sue. [q2h] So it's [q2i] a preference. [pot] So three of the five come back. Do you add them to the cash? Read the report. [u1] The [u1b] $126,850 is what the trustee has with every transfer recovered. [u2] So they're [u2b] already in there, [ti3] and you'd be counting them twice. [u3] The equipment brought in $110,000, [u4] and that went to the bank, [u5] so it's [u5b] already gone.

## The people who worked there (wages)

```screen
# __@ti1 Three people__ are waiting for their pay
[left 48]
image three-workers 3:2 w=660 | @rob Rob | @mar Maria | @tom Tom
[right]
list plain
- @rob+0.3 __@rob2* Rob__ ran the sales
- @mar+0.3 __@mar2* Maria__ installed kitchens
- @tom+0.3 __@tom2* Tom__ has already left
--- @v1
# Which pay __@ti4 has priority__?
[left 38]
image calendar 1:1 w=470
[right]
list plain
- @v1 Pay has priority if it was earned // in __@v1b* the last 180 days__
- @v2 For each person, // up to __@v2b* $17,150__
--- @when
# When did they __@ti2 earn it__?
timeline pad=0 -262..24
- @g0 -180 w=300 __@g0b March 18__
- @g0 0 w=300 September 14
- @g0 span green -180..0 180 days
- @g1 span row=2 gray -75..0 __@g1b Maria__
- @g2 span row=3 gray -105..0 __@g2b Rob__
- @g3 span row=2 gray -256..-226 __@g3b=yellow Tom__
text @g4 Tom earned his in January: __@g4b=yellow too early__
--- @split
# Split each claim __@ti3 in two__
table | Owed | Priority | General
- @j1 Maria Chen | $9,400 | @j1b! __@j1c* $9,400__ | @j1b! $0
- @j2 Rob Ellis | 21,150 | @j2b! __@j2c* 17,150__ | @j2d! __@j2e=yellow 4,000__
- @j3 Tom Fisk | 6,000 | @j3b! __@j3c=yellow 0__ | @j3d! __@j3e=yellow 6,000__
```

Now Part 2. [ti1] Three people are waiting for their pay. [rob] Rob [rob2] ran the sales, [mar] Maria [mar2] installed kitchens, [tom] and Tom [tom2] has already left. [v1] Pay [ti4] has priority if it was earned in [v1b] the last 180 days before the filing. [v2] And there's a limit for each person, [v2b] $17,150. [when] So when did they [ti2] earn it? [g0] The 180 days start on [g0b] March 18. [g1] [g1b] Maria earned hers from July on, [g2] and [g2b] Rob from June on. They're both inside. [g3] [g3b] Tom earned his [g4] in January, and that's [g4b] too early. [split] Now split each claim [ti3] in two. [j1] Maria is owed $9,400, and that's under the limit, [j1b] so [j1c] all of it has priority. [j2] Rob is owed $21,150. [j2b] He gets priority for [j2c] $17,150, [j2d] and the other [j2e] $4,000 is a general claim, at the end of the line. [j3] For Tom, [j3b] [j3c] nothing has priority. [j3d] But he's still owed it, so all [j3e] $6,000 is a general claim.

## The people who paid a deposit (deposits)

```screen
# They paid, and __@ti1=yellow nothing came__
[left 38]
image half-kitchen 1:1 w=490
[right]
big @k0 A deposit has priority // up to __@k0b* $3,800__ each
list
- (v@k1) @k1 For __@k1b* a person__
- (v@k2) @k2 Who bought it for __@k2b* home use__
- (x@k3) @k3 Not for __@k3b=yellow a business__
--- @dep
# Who was it for, and __@ti2 how much__?
buckets h=210
- @e1 ![kitchen-box] Hannah: $5,000
  - @e1b Priority: __@e1c* $3,800__
  - @e1d General: __@e1e=yellow $1,200__
- @e2 ![packages] Ken: $2,500
  - @e2b Priority: __@e2c* $2,500__
  - @e2b General: $0
--- @e3
# Coral Bay is __@ti3=yellow a restaurant__
[left 38]
image restaurant 1:1 w=490
[right]
big @e3 It paid __@e3a=black $8,000__
list plain
- @e3b Priority: __@e3c=yellow* nothing__
- @e3d General claim: __@e3e* all $8,000__
```

Then there are three customers. They paid deposits, and [ti1] nothing came. [k0] The limit for a deposit is [k0b] $3,800, [k1] and it's only for [k1b] a person, [k2] who bought something for [k2b] home use, [k3] and [k3b] not for a business. [dep] So look at who paid, and [ti2] how much. [e1] Hannah paid $5,000, for her home. [e1b] So [e1c] $3,800 has priority, [e1d] and [e1e] $1,200 is general. [e2] Ken paid $2,500, for his home, [e2b] and [e2c] all of that is under the limit. [e3] And Coral Bay paid [e3a] $8,000. But it's [ti3] a restaurant, so [e3b] it gets [e3c] no priority, [e3d] and [e3e] all $8,000 goes to the end of the line.

## The cash after priority (priority)

```screen
# Everybody with priority __@ti1 is paid in full__
table | Claims | Paid
- @z1 Running the case | The trustee and the accountants | __@z1b* $26,000__
- @z2 Pay | $9,400 + $17,150 | __@z2b* 26,550__
- @z3 Deposits | $3,800 + $2,500 | __@z3b* 6,300__
- @z4 Taxes | The IRS, for 2025 | __@z4b* 18,000__
- (total) @z6 __@z6+0.3=arrow Total__ | | ((@z6b $76,850))
--- @lef
# That leaves __@ti2 $50,000__
bridge h=430 $
- @lef (start) The cash | 126,850
- @z7 Claims with priority | ((@z7b -76,850))
- @z5 (total) What is left | ((@z5b 50,000))
```

Now go down the line. Everybody with priority [ti1] is paid in full. [z1] The trustee and the accountants get [z1b] $26,000. [z2] Pay is Maria's part and Rob's part, [z2b] $26,550. [z3] Deposits are Hannah's part and Ken's, [z3b] $6,300. [z4] And the IRS gets [z4b] $18,000 for 2025, because that tax is recent. [z6] Altogether, that's [z6b] $76,850. [lef] So take the cash, [z7] [z7b] pay all of that, [z5] [ti2] and what's left is [z5b] $50,000.

## Everybody else (general)

```screen
# The bank __@ti1 comes back__ for the rest
[left 38]
image banker 1:1 w=480
[right]
eq @x0 $150,000 - $110,000 | @x1 = ((@x1b $40,000))
big @x4 It is a general claim, // __@x4b* like any other__
--- @tot
# What is owed at __@ti3 the end of the line__?
stack max=200000 __@y0 General claims: $200,000__
- @x5 green 40000 __@x5b $40,000__ ;; The bank
- @x3 gray 140800 __@x3b $140,800__ ;; Suppliers and others
- @x2 gray 19200 __@x2b $19,200__ ;; What we split off
text @x2 Rob $4,000, Tom $6,000, // Hannah $1,200, and Coral Bay $8,000
--- @rate
# They share __@ti2 $50,000__
[left 38]
image last-slice 1:1 w=480
[right]
eq @r1 $50,000 ÷ $200,000 | @r2 = ((@r2b 25%))
big @r3 Everybody here gets // __@r3b* 25 cents on the dollar__
```

This is where the bank [ti1] comes back. [x0] Its collateral didn't cover everything, [x1] and the other [x1b] $40,000 [x4] is a general claim, [x4b] like any other. [tot] So what's owed at [ti3] the end of the line? [x5] There's the bank's [x5b] $40,000. [x3] The report says that suppliers and others are owed [x3b] $140,800. [x2] And the parts that we split off come to [x2b] $19,200. [y0] That's $200,000. [rate] And they share [ti2] $50,000. [r1] Divide that by what they're owed, [r2] and you get [r2b] 25%. [r3] So everybody here gets [r3b] 25 cents on the dollar.

## Fill in the five cells (cells)

```screen
# Now you can fill in __@ti1 the bank__
[left 34]
image bank 1:1 w=430
[right]
eq @c0 25% × $40,000 | @c0b = __@c0c $10,000__
eq @c1 $110,000 + $10,000 | @c1b! = ((@c1c $120,000))
text @c1d It asks for __@c1e* the total__, // with the collateral
--- @fou
# And then __@ti2 the other four__
table | Priority | 25% of | Total
- @c2 Rob Ellis | $17,150 | $4,000 | @c2b! ((@c2c $18,150))
- @c3 Tom Fisk | 0 | 6,000 | @c3b! ((@c3c 1,500))
- @c4 Hannah Ross | 3,800 | 1,200 | @c4b! ((@c4c 4,100))
- @c5 Coral Bay | 0 | 8,000 | @c5b! ((@c5c 2,000))
```

That's the rate you were waiting for, so now you can fill in [ti1] the bank. [c0] A quarter of $40,000 [c0b] is [c0c] $10,000. [c1] Add the $110,000 from the equipment, [c1b] and it's [c1c] $120,000. [c1d] The question asks for [c1e] the total, so don't stop at $10,000. [fou] Then [ti2] the other four. [c2] Rob gets $17,150, and a quarter of $4,000. [c2b] That's [c2c] $18,150. [c3] Tom gets a quarter of $6,000, [c3b] or [c3c] $1,500. [c4] Hannah gets $3,800, and a quarter of $1,200. [c4b] That's [c4c] $4,100. [c5] And Coral Bay gets a quarter of its claim, [c5b] or [c5c] $2,000.

## Does every dollar go somewhere? (prove)

```screen
# __@ti1 Add it up__ before you move on
table From the $126,850 | Paid out
- @d1 The five cells, less the bank's $110,000 | __@d1b $35,750__
- @d2 The trustee, the IRS, Maria, and Ken | __@d2b 55,900__
- @d3 Everybody else: 25% of $140,800 | __@d3b 35,200__
- (total) @d4 __@d4+0.3=arrow Total__ | ((@d4b $126,850))
--- @why
# If your answer was __@ti2=yellow different__
table You typed | What happened
- @i1 The bank: $110,000 | __@i1b=yellow Stopped at the collateral__
- @i2 Rob: $17,150 | __@i2b=yellow Stopped at the limit__
- @i3 Tom: $0 | __@i3b=yellow He only lost his priority__
- @i4 Coral Bay: more than $3,800 | __@i4b=yellow A business is not a person__
```

Does every dollar go somewhere? [ti1] Add it up. [d1] The five cells, without the bank's $110,000, are [d1b] $35,750. [d2] Four more were paid in full, and they got [d2b] $55,900. [d3] And everybody else gets a quarter of what they're owed, or [d3b] $35,200. [d4] The total is [d4b] $126,850, and that's all of the cash. [why] And if your answer was [ti2] different, here's why. [i1] With $110,000 for the bank, you [i1b] stopped at the collateral. [i2] With $17,150 for Rob, you [i2b] stopped at the limit. [i3] With zero for Tom, you left him out, [i3b] but he only lost his priority. [i4] And with more than $3,800 for Coral Bay, you treated [i4b] a business like a person.

## Habits for the next one (recap)

```screen
# __@ti1 Five habits__ for a distribution
recap
- @r1 :calendar: Count the days back | __@r1b* 90 days, 1 year, or 2 years__
- @r2 :scissors: Split every claim in two | __@r2b* Priority__, and the rest
- @r3 :user: Check who, when, and the limit | __@r3b* Coral Bay, Tom, and Rob__
- @r4 :divide: Find the rate last | __@r4b* What is left__, over what is owed
- @r5 :check: Add it all up | __@r5b* Every dollar__ goes to somebody
```

Take [ti1] five habits to the next one. [r1] Count the days back from the filing: [r1b] 90 days, 1 year, or 2 years. [r2] Split every claim in two, [r2b] the part with priority, and the rest. [r3] Check who it is, when it was, and the limit. [r3b] Coral Bay, Tom, and Rob each had a claim that moved down the line. [r4] Find the rate last, [r4b] because it comes from what's left. [r5] And add it all up, so that [r5b] every dollar goes to somebody.

## Where to go next (outro)

So Rob and Tom worked in the same place, and one of them gets a lot more of his pay, only because of when he earned it. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on debtors and creditors. [next] In the next video, somebody earns $100. We'll pay it to an employee, and then to a contractor, and see who owes the payroll tax. [date] See you there.
