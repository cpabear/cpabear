---
number: 2.1
title: Tips, overtime, // seniors, and car loans: // the 2025-2028 deductions
subtitle: Four new deductions, and what each one leaves out
bear: coffee
voice: Tegan
spoken: shine
---

## Four people, four deductions (hook)

```screen
# Four deductions __@ti1 that end after 2028__
cards h=230
- @a ![guest-check] Tips
- @b ![overtime] Overtime pay
- @c ![new-suv] Car loan interest
- @d ![grandparent] Age 65 and up
--- @bo
# Here is __@ti2 what four people heard__
[left 45]
image schedule-1a-deductions 3:2 w=620
[right]
list plain
- @t Tess waits tables ;; "__@t1 No tax on tips__"
- @o Arlo repairs power lines ;; "__@o1 No tax on overtime__"
- @m Miles bought a new car ;; "__@m1 Deduct the interest__"
- @w Walt is 75 ;; "__@w1 $6,000 off, for your age__"
text @pt Each one is __@pt1=yellow missing something__
```

[ti1] Congress wrote four new income tax deductions, and they only last from 2025 through 2028. [a] One is for tips. [b] One is for overtime pay. [c] One is for the interest on a car loan. [d] And one is for people who are 65 or older. [bo] Now, here's [ti2] what four people heard about them. [t] Tess waits tables, and she heard that there's [t1] no tax on tips. [o] Arlo repairs power lines, and he heard that there's [o1] no tax on overtime. [m] Miles bought a new car, and he heard that he can [m1] deduct the interest on his loan. [w] And Walt is 75. He heard that he gets [w1] $6,000 off, just for his age. [pt] Are they right? Partly. Each one is [pt1] missing something that the exam asks about. [title] In this video, we'll see [where] where these deductions come off, [tips] what counts as a tip, and [half] which part of overtime counts. Then we'll see [slide] how they shrink as income goes up, [steps] what's different about the car loan, and [joint] what changes for a married couple.

## Where the deduction comes off (where)

```screen
# Tess made __@ti0 $50,000__, and some of it is tips
[left 36]
image waiter 1:1 w=450 | @te Tess
[right]
stack max=50000 Her adjusted gross income, or __@agi1 AGI__
- @ag2 gray 40000 $40,000 ;; Her other pay
- @ag3 green 10000 __@ag4 $10,000__ ;; Tips
--- @co
# The tips come off __@ti1 after AGI__
bridge h=480 $
- @agi (start) AGI | ((@agi2=black 50,000))
- @sd gray Standard // deduction | ((@sd1=black -16,100))
- @tip green Tips | ((@tip1 -10,000))
- @ti (total) Taxable // income | ((@ti2 23,900))
text @bk Her AGI is __@bk1 still $50,000__
--- @ei
# You can have them __@ti3 either way__
cards join=or h=250
- @s1 ![stamp] Standard deduction ;; One flat amount
- @s2 ![checklist] Itemized deductions ;; A list of what you paid
text @pl Then take off any of the four, __@pl1 on top__
--- @fica
# Her tips __@ti4=yellow still have payroll tax__
table Tess's $10,000 of tips | Before | Now
- @i Income tax, at 12% | ((@i1=black $1,200)) | ((@i2 $0))
- @p Social Security and Medicare, at 7.65% | ((@p1=black 765)) | __@p2=yellow 765__
- (total) @tt What she pays | ((@tt1=black $1,965)) | ((@tt2 $765))
text @nt It is __@nt1 no income tax__, and not __@nt2=yellow no tax__
```

Start with Tess, in 2026. [te] She's single, and she made [ti0] $50,000. That's her adjusted gross income, or [agi1] {AGI|A G I}. It's all of her income, less a few costs that the law lets people take first. [ag2] $40,000 of it is her other pay, [ag3] and [ag4] $10,000 is tips. [co] So here's her tax return. [agi] It starts with her [agi2] {AGI|A G I}. [sd] Next, she takes the standard deduction. In 2026, that's [sd1] $16,100. [tip] And then she takes off her tips, [tip1] $10,000. [ti] So she pays income tax on [ti2] $23,900. [bk] But look back at the first column. Her {AGI|A G I} is [bk1] still $50,000, with the tips in it. These deductions come [ti1] after it. [ei] And Tess didn't have to choose. Some people take [s1] the standard deduction, which is one flat amount. [s2] Others itemize. They list what they paid, such as state taxes, and gifts to charity. You can have these four [ti3] either way. [pl] They come off [pl1] on top. [fica] Now, here's what Tess missed. [i] At 12%, the tips would've cost her [i1] $1,200 of income tax, and [i2] now that's gone. [p] But Social Security and Medicare come out of her tips, too. That's [p1] $765. And [ti4] she still has to pay it, [p2] every dollar. [tt] So she used to pay [tt1] $1,965 on her tips, and now it's [tt2] $765. [nt] It's [nt1] no income tax. It isn't [nt2] no tax.

## What counts as a tip (tips)

```screen
# A tip is __@ti1 left by choice__
[left 50]
doc The Corner Diner ;; Table 9, party of eight
- Food | $200
- @svc (hl@svc1) Service charge, 18% | 36
- @tp (hl@tp1) Tip | 20
- (total) Total | $256
[right]
list plain
- @sv2 The service charge // __@sv3=yellow* Not a tip__, just pay
- @tp2 The $20 // __@tp3* A tip__
--- @fo
# There are __@ti2 four tests__
list numbers
- @v1 __@v1b The customer chose to leave it__
- @v2 __@v2b It was reported__ ;; On __@v2d a W-2 or a 1099__, or __@v2c Form 4137__
- @v3 __@v3b The job is on Treasury's list__ ;; A server is on it
- @v4 It is __@v4b=yellow not in health, law, or consulting__ ;; Or a few other fields like those
--- @cap
# One return can deduct __@ti3 $25,000 of tips__
[left 34]
image couple 1:1 w=430
[right]
big Two servers, __@c9 married to each other__
stack max=33000 Their tips: __@c0 $33,000__
- @c1 green 25000 __@c1b $25,000__ ;; They deduct
- @c2 (hatch) 8000 __@c2b=yellow $8,000__ ;; Taxed
```

So what counts as a tip? Here's a check from Tess's diner, for a big table. [svc] The diner adds a service charge of 18%. That's [svc1] $36, and the customers can't say no to it. [sv2] So [sv3] it isn't a tip. It's just part of her pay. [tp] But somebody also left [tp1] $20. [tp2] Nobody made them do it, [tp3] so that's a tip. It was [ti1] left by choice. [fo] That's the first of [ti2] four tests. [v1] The customer [v1b] chose to leave it. [v2] Second, [v2b] it was reported. Usually, it's on [v2d] a W-2 or a 1099. If her boss doesn't know about some of it, she reports that herself, on [v2c] Form 4137. [v3] Third, her job is [v3b] on a list that the Treasury made, of jobs where people usually get tips. A server is on it. [v4] And last, the work isn't in [v4b] a field such as health, law, or consulting. So a lawyer can't call part of the fee a tip. [cap] There's a limit, too. One return can deduct up to [ti3] $25,000 of tips, and that's the same for a married couple. Say that two servers are [c9] married, and together, they made [c0] $33,000 of tips. [c1] They can deduct [c1b] $25,000. [c2] They pay tax on [c2b] the other $8,000.

## Which part of overtime counts (half)

```screen
# Only __@ti1 the extra half__ counts
[left 68]
stack max=75 One hour at time and a half: __@r1 $75__
- @reg gray 50 __@reg1 $50__ ;; His regular pay
- @ext green 25 __@ext1 $25__ ;; The extra half
text @fl The law here is // __@fl1 the Fair Labor Standards Act__
[right]
image overtime 1:1 w=380
--- @dt
# At double time, it is __@ti4 still just the half__
stack max=100 One hour at double time: __@dt1 $100__
- @dr gray 50 $50 ;; His regular pay
- @dx green 25 __@dx1 $25__ ;; Still the half
- @dz (hatch) 25 __@dz1=yellow $25__ ;; Extra
text @df That is __@df1 a fourth of the overtime pay__
--- @yr
# Arlo got $30,000, and __@ti2 $10,000 of it counts__
table Arlo's overtime in 2026 | One hour | __@h1 400 hours__
- @y1 His regular pay | $50 | __@y1b $20,000__
- @y2 The extra half | 25 | ((@y2b $10,000))
- (total) @y3 What he was paid | $75 | $30,000
text @tr At time and a half, that is __@tr1 a third of the overtime pay__
--- @mo
# Overtime has __@ti3 a limit, and a catch__
[left 38]
image pay-stubs 1:1 w=480
[right]
list plain
- @cp The most is __@cp1 $12,500__ ;; @cp2 Or __@cp3 $25,000__ on a joint return
- @pr He __@pr1=yellow still pays payroll tax__ ;; On all $30,000
- @wg If a question just says "wages," // __@wg1=yellow* leave tips and overtime out__
```

Now Arlo. He makes [reg] $50 an hour. When he works more than 40 hours in a week, [fl] a law called [fl1] the Fair Labor Standards Act says that he gets time and a half, [r1] so that's $75. How much of that can he deduct? Split it in two. [reg1] $50 is what he'd make for any hour. [ext] The other [ext1] $25 is there because it's overtime, and [ti1] that's the only part that counts. [dt] What if his boss pays him double time? Then an hour is [dt1] $100. [dr] But the law only asks for time and a half, [dx] so he can [ti4] still deduct just [dx1] $25. [dz] The rest is [dz1] extra, from his boss. [df] So that's [df1] a fourth of what he got. [yr] Now look at his whole year, at time and a half. He did [h1] 400 hours. [y1] His regular pay for those hours was [y1b] $20,000. [y2] The extra half was [y2b] $10,000. [y3] So he was paid $30,000, and [ti2] he can deduct $10,000. [tr] Here's a shortcut. At time and a half, it's always [tr1] a third of the overtime pay. [mo] And as with tips, there's [ti3] a limit, and a catch. [cp] The most that he can deduct is [cp1] $12,500. [cp2] This one does double on a joint return, [cp3] to $25,000. [pr] And he [pr1] still pays payroll tax on all $30,000. [wg] Here's something else to know for the exam. If a question just gives you somebody's wages, [wg1] there are no tips or overtime in there, unless it says so.

## How they shrink (slide)

```screen
# They all __@ti0=yellow shrink as income goes up__
[left 38]
image trend 1:1 w=480
[right]
list plain
- @mg You go by __@mg1* modified AGI__ ;; @mg2 AGI, plus some income from abroad
- @mg3 For most people, // it is __@mg4 the same as AGI__
--- @to
# Above $150,000, __@ti1 tips and overtime shrink__
[left 66]
chart h=440 x=40..280 y=0..12000:4000 $ xt="40 , 50 $50, 150 $150, 250 $250"
- @l1 line gray 40,10000 150,10000 250,0
- @tess dot green 50,10000 at=46,11300 ;; Tess
- @arlo dot green 170,8000 at=178,9100 ;; Arlo
small What they can deduct, by modified AGI in thousands
[right]
list plain
- @s1 Whole up to __@s1b $150,000__ ;; For a single person
- @s2 Then __@s2b=yellow $100 less__ ;; For each full $1,000
--- @ar
# Arlo is over the line, so __@ti2=yellow he loses some__
[left 62]
table Arlo's deduction | Amount
- @a1 His modified AGI | __@a1b $170,000__
- @a2 Over $150,000 by | __@a2b 20,000__
- @a3 20 steps, at $100 each | __@a3b 2,000__
- (total) @a4 $10,000 less $2,000 | ((@a4b $8,000))
[right]
image height-bar 1:1 w=400
--- @wa
# Walt loses __@ti3=yellow 6% of whatever is over $75,000__
[left 62]
table Walt's deduction | Amount
- @w1 His modified AGI | __@w1b $100,000__
- @w2 Over $75,000 by | __@w2b 25,000__
- @w3 6% of that | __@w3b 1,500__
- (total) @w4 $6,000 less $1,500 | ((@w4b $4,500))
[right]
image retired 1:1 w=400 | @wt Walt
--- @go
# Far enough up, __@ti5=yellow they are gone__
svg h=470
<text x="0" y="52">Seniors</text><path d="M330 12H560L868 78H330Z" fill="var(--tint)" /><path d="M330 12H560L868 78" fill="none" stroke="var(--quiet)" stroke-width="5" />
<text x="0" y="172">Overtime</text><path d="M330 132H791L1175 198H330Z" fill="var(--tint)" /><path d="M330 132H791L1175 198" fill="none" stroke="var(--quiet)" stroke-width="5" />
<text x="0" y="292">Tips</text><path d="M330 252H791L1560 318H330Z" fill="var(--tint)" /><path d="M330 252H791L1560 318" fill="none" stroke="var(--quiet)" stroke-width="5" />
<line x1="330" x2="1560" y1="380" y2="380" stroke="var(--line)" stroke-width="4" />
<text x="560" y="440" text-anchor="middle" class="sm ax">$75,000</text>
<text x="791" y="440" text-anchor="middle" class="sm ax">$150,000</text>
<g data-at="g1!" data-fx="fade"><circle cx="868" cy="78" r="11" fill="var(--green)" /><text x="900" y="66" hl="g1b">$175,000</text></g>
<g data-at="g2!" data-fx="fade"><circle cx="1175" cy="198" r="11" fill="var(--green)" /><text x="1207" y="186" hl="g2b">$275,000</text></g>
<g data-at="g3!" data-fx="fade"><circle cx="1560" cy="318" r="11" fill="var(--green)" /><text x="1560" y="286" text-anchor="end" hl="g3b">$400,000</text></g>
```

There's one more thing that all four of them have to check, and it's how much they make. As income goes up, [ti0] these deductions shrink. [mg] You go by [mg1] modified {AGI|A G I}. [mg2] That adds back some income from abroad. [mg3] So for most people, it's [mg4] the same as {AGI|A G I}. [to] Start with tips and overtime. [l1] They work alike. [s1] For a single person, they stay whole up to [s1b] $150,000. [s2] After that, you [s2b] lose $100 for every full $1,000. [tess] Tess is way down here, so she keeps it all. [arlo] But Arlo is [ti1] past the edge. [ar] So [ti2] he loses some of his. [a1] With his other income, he's at [a1b] $170,000. [a2] So he's [a2b] $20,000 over. [a3] That's 20 steps, at $100 each, and [a3b] he loses $2,000. [a4] His $10,000 becomes [a4b] $8,000. [wa] The senior deduction starts to shrink [ti3] much sooner, at $75,000, and it uses a percentage. You lose 6% of whatever's over. [wt] So take Walt. [w1] He's at [w1b] $100,000, [w2] so he's [w2b] $25,000 over. [w3] 6% of that is [w3b] $1,500, [w4] and his $6,000 becomes [w4b] $4,500. [go] If you go far enough up, [ti5] there's nothing left. For a single person, [g1] the senior deduction is gone at [g1b] $175,000. [g2] Even the largest overtime deduction is gone at [g2b] $275,000, [g3] and the largest one for tips, at [g3b] $400,000.

## The car loan's own rules (steps)

```screen
# The loan, and the car, __@ti1 have to fit__
[left 38]
image new-suv 1:1 w=480
[right]
list ticks
- (v@n1) The loan is __@n1b from after 2024__
- (v@n2) The car is __@n2b new__
- (v@n3) It is for __@n3b personal use__
- (v@n4) It was __@n4b put together in the U.S.__
- (v@n5) __@n5b The car secures the loan__
- (v@n6) Its __@n6b identification number__ // is on the tax return
--- @sh
# The deduction goes down __@ti2 in steps__
[left 66]
chart h=440 x=99..108 y=0..3000:1000 $ xt="99 , 100 $100, 104 $104, 108 $108"
- @st line gray 99,2800 100,2800 100,2600 101,2600 101,2400 102,2400 102,2200 103,2200 103,2000 104,2000 104,1800 105,1800 105,1600 106,1600 106,1400 107,1400 107,1200 108,1200
- @d dot green 104.3,1800 at=103.6,2450 ;; Miles: $104,300
small What he can deduct, by modified AGI in thousands
[right]
list plain
- @x1 Up to __@x1b $10,000__ ;; Of interest a year
- @x2 Whole up to __@x2b $100,000__ ;; For a single person
- @x3 Then __@x3b=yellow $200 less__ ;; @x4 For each $1,000, // __@x4b=yellow* or part of it__
--- @co
# Miles is __@ti3 five steps down__
table Miles's deduction | Amount
- @f1 Over $100,000 by | __@f1b $4,300__
- @f2 4 full steps, and a part | __@f2b 5 steps__
- @f3 5 steps, at $200 each | __@f3b $1,000__
- (total) @f4 $2,800 of interest less $1,000 | ((@f4b $1,800))
text @f5 The other three __@f5b=yellow never round up__
```

Next is Miles, and his car loan. [ti1] Not every loan counts. [n1] His has to be [n1b] from after 2024. [n2] The car has to be [n2b] new. A used one won't work. [n3] It's for [n3b] personal use, and not for a business. [n4] It was [n4b] put together in the United States. [n5] And [n5b] the car secures the loan, so the lender can take it if he stops paying. [n6] He also has to put the car's [n6b] identification number on his tax return. [sh] If it all fits, [x1] he can deduct up to [x1b] $10,000 of interest a year. [x2] And for a single person, it starts to shrink at [x2b] $100,000. [x3] You lose [x3b] $200 for each $1,000. But look at the small words here. [x4] It's for each $1,000, [x4b] or any part of it. [st] So it goes down [ti2] in steps. [d] Miles is at $104,300. [co] How many steps [ti3] down is that? [f1] He's [f1b] $4,300 over. [f2] That's four full steps, and then the last $300 costs him a whole step, too. [f2b] So it's five. [f3] Five times $200 is [f3b] $1,000. [f4] He paid $2,800 of interest this year, so [f4b] he can deduct $1,800. [f5] Be careful with that rounding. The car loan is the only one of the four [f5b] that rounds up.

## Two people on one return (joint)

```screen
# On a joint return, __@ti1 the starting points double__
[left 34]
image wedding 1:1 w=420
[right]
table Starts to shrink at | Single | Joint
- @j1 Tips and overtime | $150,000 | __@j1b $300,000__
- @j2 Car loan interest | 100,000 | __@j2b 200,000__
- @j3 Seniors | 75,000 | __@j3b 150,000__
--- @cu
# Each spouse gets one, and __@ti2=yellow each one shrinks__
table Together, they make $170,000 | Walt, 75 | His wife, 70
- @m The senior deduction | __@m1 $6,000__ | __@m2 $6,000__
- @c 6% of the __@c0 $20,000 over $150,000__ | __@c1=yellow (1,200)__ | __@c2=yellow (1,200)__
- (total) @t What each one gets | $4,800 | $4,800
text @tw Together, it is __@tw1* $9,600__
text @u If she were 62: __@u1 one deduction, and $4,800__
--- @ru
# Two rules __@ti3 about the return__
buckets h=210
- @q0 ![couple] Married? ;; For tips, overtime, and seniors
  - @q1 __@q1b* File jointly__, or // you get nothing
- @q2 ![w2] Everybody ;; For the same three
  - @q3 __@q3b* A Social Security number__ // on the return
text @q4 The car loan __@q4b=yellow has neither rule__
```

Now change one fact. Walt gets married, and his wife is 70. On a joint return, [ti1] the points where these start to shrink all double. [j1] For tips and overtime, it's [j1b] $300,000. [j2] For a car loan, it's [j2b] $200,000. [j3] And for seniors, it's [j3b] $150,000. [cu] Say that together, Walt and his wife make $170,000. [m] They're both over 65, so each of them starts with $6,000, [m1] one for him, [m2] and one for her. [c] They're [c0] $20,000 over, and 6% of that is $1,200. Here's what people miss. [ti2] It comes off twice. [c1] He loses $1,200, [c2] and so does she. [t] So each of them gets $4,800, [tw] and together, it's [tw1] $9,600. [u] What if she were 62? Then there'd be [u1] just one deduction, and only one to shrink. [ru] And there are [ti3] two rules about the return itself. [q0] If you're married, then for tips, overtime, and seniors, [q1] you have to [q1b] file jointly. On separate returns, you get nothing. [q2] And for the same three, married or not, [q3] [q3b] a Social Security number has to be on the return. [q4] The car loan [q4b] has neither of those rules.

## All four together (recap)

```screen
# Four deductions, __@ti1 for a single person__
table  | The most | Shrinks above | By
- @r1 __@r1a Tips__ | __@r1b* $25,000__ a return | $150,000 | $100 for each full $1,000
- @r2 __@r2a Overtime__ | __@r2b* $12,500__ | $150,000 | $100 for each full $1,000
- @r3 __@r3a Car loans__ | __@r3b* $10,000__ | $100,000 | __@r3c=yellow* $200 for any part of $1,000__
- @r4 __@r4a Seniors__ | __@r4b* $6,000__ a person | $75,000 | 6% of the rest
text @j On a joint return, __@j1 double where they start to shrink__
--- @wh
# What all four __@ti2 have in common__
cards h=230
- @k1 ![calendar] 2025 through 2028 ;; No change // __@k1b for inflation__
- @k2 ![tax-return] After AGI ;; With the standard // deduction, __@k2b or itemized__
- @k3 ![wallet] Income tax only ;; Payroll tax // __@k3b=yellow is still due__
```

Here they are on one screen, [ti1] for a single person. [r1] [r1a] Tips, up to [r1b] $25,000 for the whole return. [r2] [r2a] Overtime, up to [r2b] $12,500, and only the extra half. [r3] [r3a] Car loan interest, up to [r3b] $10,000, and it goes down [r3c] in steps of $200. [r4] [r4a] And seniors, [r4b] $6,000 for each person who's 65 or older. [j] On a joint return, [j1] double the income where they start to shrink. [wh] And this is [ti2] true of all four. [k1] They last through 2028, and the amounts [k1b] don't go up with inflation, so the exam can ask about them. [k2] They come off after {AGI|A G I}, [k2b] whether or not you itemize. [k3] And they only cut the income tax. Tips and overtime [k3b] still have payroll tax.

## Where to go next (outro)

[links] So all four of them were partly right. [next] In the next video, we'll take just one more dollar of income, and see how much of it is really left. Because of deductions that shrink, like these, it's often less than you'd think.
