---
number: 4.4
title: Bankruptcy: // which chapter, what is kept, // what is discharged
subtitle: What you keep, and what you still owe
bear: shooting-star
voice: Gillian
spoken: shine
---

## When the debts can't be paid (hook)

```screen
# __@ti1* Bankruptcy__ is for debts that you cannot pay
[left 38]
image bills 1:1 w=480
[right]
list plain
- @h1 Some of what you own __@h1b* is sold__
- @h2 Some of it __@h2b* you keep__
- @h3 And most debts that are left // __@h3b* go away__
--- @yr
# There were __@ti2 about 621,000 cases__ in a year
stack max=100 Every 100 cases
- @c7 green 63 __@c7b* Chapter 7__ ;; Property is sold
- @c13 gray 35 __@c13b* Chapter 13__ ;; People pay over time
- @c11 (hatch) 2
text @c11 About 2 were under __@c11b* Chapter 11__, mostly businesses
small U.S. Courts, Table F-2, year ended September 30, 2026
```

[ti1] Bankruptcy is for somebody who can't pay what they owe. In the most common kind, [h1] some of what they own is [h1b] sold, and the money goes to the people they owe. [h2] Some of it [h2b] they keep. [h3] And most of the debts that are left [h3b] go away. [yr] In the year up to September 2026, there were [ti2] about 621,000 cases in the United States. [c7] Out of every 100, about 63 were under [c7b] Chapter 7, where property is sold. [c13] About 35 were under [c13b] Chapter 13, where people pay over time. [c11] And about 2 were under [c11b] Chapter 11. Most of those were businesses. [title] In this video, [starting] Kay can't pay, and files for bankruptcy. We'll see [chapters] which chapter she can use, [estate after] what she keeps, and [debts] which debts go away. Then [promise] she wants to pay one of them anyway. And at the end, [hide] she hides something, and we'll see what that can cost her.

## Kay files, and the calls stop (starting)

```screen
# Kay __@ti1=yellow broke a leg__, and could not work
[left 40]
image kay-cast 1:1 w=520 | @ka Kay
[right]
list plain
- @k1 She is __@k1b a mountain guide__
- @k2 For months, she had __@k2b=yellow no pay__
- @k3 She owes __@k3b* $75,000__
- @k4 There is also __@k4b=black a car loan__
--- @vol
# Who can __@ti2 start the case__?
table | Voluntary | Involuntary
- @v1 Who files? | @v1 __@v1b* Kay__ | @i1 __@i1b* The people she owes__
- @v2 Which chapter? | @v2 7, 11, or 13 | @i2 __@i2b=yellow 7 or 11 only__
- @v3 What does it take? | @v3 __@v3b Credit counseling__ first | @i3 She __@i3b=yellow is not paying__ her debts
note @i4 Nobody can do it to __@i4b a farmer__ or a nonprofit corporation
--- @cnt
# How many creditors __@ti3 does it take__?
buckets h=170
- @n1 ![team] 12 creditors, or more
  - @n1+0.4 __@n1b* 3__ have to join
- @n2 ![boss] Fewer than 12
  - @n2+0.4 __@n2b* One__ is enough
big @n3 They are owed at least __@n3b $21,050__
text @n4 Only __@n4b the unsecured part__ counts, __@n5=yellow not what collateral covers__
small For cases filed on or after April 1, 2025
--- @stay
# On March 1, __@ti4 the calls stop__
[left 38]
image shield 1:1 w=460
[right]
big @s0 This is __@s0b* the automatic stay__
list
- (x@s1) @s1 __@s1b Lawsuits__ and calls
- (x@s2) @s2 Taking her pay, or __@s2b her car__
- (v@s3) @s3 __@s3b=yellow A criminal case__ goes on
- (v@s4) @s4 So does collecting __@s4b=yellow child support__
```

[ka] Kay is [k1] [k1b] a mountain guide. Last fall, she [ti1] broke a leg. She couldn't climb, [k2] so for months, she had [k2b] no pay. [k3] Now she owes [k3b] $75,000, on credit cards, medical bills, and more. [k4] And on top of that, there's [k4b] a car loan. [vol] So who can [ti2] start the case? [v1] [v1b] Kay can. That's a voluntary case, [v2] and it can be under any of the three chapters. She doesn't even have to owe more than she owns. [v3] But first, she has to get [v3b] credit counseling. [i1] Or [i1b] the people she owes can file against her. That's involuntary. [i2] It works [i2b] only under Chapters 7 and 11, [i3] and generally only if she [i3b] isn't paying her debts as they come due. [i4] Nobody can do that to [i4b] a farmer, or to a nonprofit corporation. [cnt] And how many creditors [ti3] does it take? [n1] If she has 12 or more, [n1b] 3 of them have to join. [n2] If she has fewer, [n2b] one is enough. [n3] Together, they have to be owed at least [n3b] $21,050, a figure that changes every three years. [n4] And only [n4b] the unsecured part counts. If a lender has collateral, [n5] the part that the collateral covers is left out. [stay] Kay files for herself, on March 1, and [ti4] the calls stop. [s0] That's called [s0b] the automatic stay. [s1] [s1b] Lawsuits have to stop. [s2] Nobody can take her pay, or [s2b] her car, unless the court allows it. [s3] But [s3b] a criminal case would go on, [s4] and so would collecting [s4b] child support.

## Three ways to pay (chapters)

```screen
# In 2025, Canoo filed under __@ti1* Chapter 7__
[left 40]
image electric-van 1:1 w=500
[right]
big @a1 It made __@a1b electric vans__
list plain
- @a2 In Chapter 7, __@a2b* a trustee__ takes over
- @a3 "The assets of the Debtors // __@a3b=line will be liquidated and claims paid__ ..."
small Canoo Inc., Form 8-K, January 17, 2025
--- @del
# In 2005, Delta filed under __@ti2* Chapter 11__
logo delta
[left 40]
image plane 1:1 w=490
[right]
list plain
- @d1 It __@d1b* kept flying__
- @d2 The same people usually stay in charge: // __@d2b* the debtor in possession__
- @d3 They write a plan, // and __@d3b a court has to confirm it__
- @d4 Delta's old shareholders __@d4b=yellow got nothing__
small Delta Air Lines, Form 10-K for 2007
--- @thr
# __@ti3* Chapter 13__ is only for people
[left 38]
image pay-stubs 1:1 w=480
[right]
list ticks
- @t1 With __@t1b* a regular income__
- @t2 And debts __@t2b under a limit__
- @t3 They keep __@t3b what they own__
- @t4 And pay from what they earn, // over __@t4b* 3 to 5 years__
--- @mt
# Can Kay use Chapter 7? Take __@ti4* the means test__
fork
- @q1 Are her debts mostly __@q1b consumer debts__? | No > No test
- @q2 (no) Is her income above __@q2b the state's median__? | @q3 No > __@q3b* She can use Chapter 7__
- @q4 Can she pay back __@q4b a meaningful part__? | No > She can use Chapter 7
- @q5 (end) Usually, it is Chapter 13
```

Now, which chapter? [a1] Canoo made [a1b] electric vans, and in January 2025, it filed under [ti1] Chapter 7. [a2] That means that [a2b] a trustee takes over, and sells what there is. [a3] Canoo said that its assets [a3b] "will be liquidated and claims paid." For a company, that's the end. [del] Delta, the airline, filed under [ti2] Chapter 11, in 2005, [d1] and it [d1b] kept flying. [d2] In Chapter 11, the same people usually stay in charge. They're called [d2b] the debtor in possession. [d3] They write a plan, and [d3b] a court has to confirm it. [d4] Under Delta's plan, the people it owed got shares in the new Delta, and the old shareholders [d4b] got nothing. [thr] And [ti3] Chapter 13 is only for people. [t1] They need [t1b] a regular income, [t2] and debts [t2b] under a limit. [t3] They keep [t3b] what they own, [t4] and pay their creditors over [t4b] 3 to 5 years. [mt] Kay would like to use Chapter 7. Can she? There's [ti4] a means test. [q1] First, are her debts mostly [q1b] consumer debts, for herself and her home, and not for a business? They are. A lot of it is credit cards and medical bills. [q2] Next, is her income above [q2b] the state's median, which is the income in the middle? After all those months with no pay, [q3] it isn't, so [q3b] she can use Chapter 7. [q4] If it were, the last question would be whether she can pay back [q4b] a meaningful part. [q5] And if she can, it's usually Chapter 13.

## What goes into the pot (estate)

```screen
# It all goes into __@ti1* the bankruptcy estate__
[left 38]
image estate 1:1 w=480
[right]
list plain
- @e1 Everything she owns // on __@e1b the day she files__
- @e2 Anything the trustee // can __@e2b get back from somebody else__
- @e3 Then she takes out // what is __@e3b* exempt__
--- @cut
# What does Kay __@ti2 get to keep__?
cards h=230
- @k1 ![living-room] Furniture ;; __@k1b* Exempt__
- @k2 ![camp-gear] Work gear ;; __@k2b* Exempt__
- @s1 ![snowmobile] Snowmobile ;; Sold: __@s1b=yellow $9,000__
- @s2 ![piggybank] Savings ;; Taken: __@s2b=yellow $3,000__
text @hm Often exempt, too: part of the value of a home, // and __@hmb money in a retirement account__
```

When Kay files, everything goes into [ti1] the bankruptcy estate. [e1] That's what she owns on [e1b] the day she files, [e2] and anything the trustee can [e2b] get back from somebody else. [e3] Then she can take some of it back out, because it's [e3b] exempt. [cut] So what does she [ti2] get to keep? [k1] Her furniture is [k1b] exempt. [k2] So are the tents and ropes that she needs [k2b] for work. [hm] If she owned a home, part of its value could be exempt, too. And so could money in [hmb] a retirement account. [s1] But she also has a snowmobile. It isn't exempt, so the trustee sells it for [s1b] $9,000. [s2] And from her savings, the trustee takes [s2b] $3,000.

## Money that comes later (after)

```screen
# Two payments come __@ti1 after she files__
timeline pad=0 -12..196
- @f0 0 w=260 __@f0b March 1__ ;; Kay files
- @f1 33 w=300 __@f1b April 3__ ;; March pay: $2,800
- @f2 80 w=340 __@f2b May 20__ ;; An inheritance: $15,000
- @f5 180 w=260 __@f5b August 28__ ;; Day 180
- @f5 span green 0..180 180 days
note @f3 The paycheck is __@f3b* hers__ ;; @f4 The inheritance __@f4b=yellow goes into the estate__
--- @three
# For 180 days, __@ti2 three things__ still come in
cards h=200
- @g1 ![will] __@g1b* Inheritance__
- @g2 ![wedding] __@g2b* Divorce property__
- @g3 ![insurance] __@g3b* Life insurance__
list
- (x@g4) @g4 __@g4b=yellow A gift__
- (x@g5) @g5 Pay for work that she does __@g5b=yellow after she files__
--- @pot
# So how much is __@ti3 in the pot__?
bridge h=370 $
- @p1 (start) Snowmobile | ((@p1b 9,000))
- @p2 Savings | ((@p2b +3,000))
- @p3 Inheritance | ((@p3b +15,000))
- @p4 (total) In the pot | ((@p4b 27,000))
text @p5 __@p5b=yellow The costs of the case__ come out of it, too
--- @c13
# Chapter 13 __@ti4 turns it around__
[left 34]
image pay-stubs 1:1 w=430
[right]
table | Chapter 7 | Chapter 13
- @j1 The snowmobile | Sold | @j1b __@j1c* She keeps it__
- @j2 Later paychecks | Hers | @j2b __@j2c=yellow In the estate__
```

[f0] Kay filed on [f0b] March 1. Then two payments come [ti1] after she files. She goes back to work, and [f1] on [f1b] April 3, she gets a paycheck for March, $2,800. [f2] On May 20, her uncle dies, and [f2b] leaves her $15,000. [f3] The paycheck is [f3b] hers. [f4] But the inheritance [f4b] goes into the estate. [f5] For 180 days, up to [f5b] August 28, [three] [ti2] three things still come in. [g1] [g1b] An inheritance, [g2] [g2b] property from a divorce, [g3] and [g3b] life insurance that's paid to her. [g4] [g4b] A gift doesn't come in, [g5] and neither does pay for work that she does [g5b] after she files. [pot] So how much is [ti3] in the pot? [p1] The snowmobile brings [p1b] $9,000. [p2] Add [p2b] $3,000 of savings, [p3] and [p3b] $15,000 from her uncle. [p4] That's [p4b] $27,000. [p5] Some of it pays [p5b] the costs of the case, and the rest goes to the people she owes. [c13] Under Chapter 13, it [ti4] turns around. [j1] She'd [j1b] [j1c] keep the snowmobile, [j2] but her later paychecks would [j2b] [j2c] go into the estate, because that's what pays for the plan.

## Which debts go away (debts)

```screen
# At the end, she gets __@ti1* a discharge__
table Her debts: $75,000 | Amount | Go away?
- @x1 Credit cards | $30,000 | @x1b __@x1c* Yes__
- @x2 Medical bills | 12,000 | @x2b __@x2c* Yes__
- @x3 Student loan | 18,000 | @x3b __@x3c=yellow No__, unless undue hardship
- @x4 Child support | 4,000 | @x4b __@x4c=yellow No__
- @x5 Income taxes | 11,000 | @x5b __@x5c=black Some of them__
--- @tax
# A recent tax stays, and __@ti2 an old one can go__
timeline pad=0 -3..54
- @u1 3.5 w=300 __@u1b April 2022__ ;; A return was due: $5,000
- @u0 14 w=260 March 2023
- @u2 27.5 w=300 __@u2b April 2024__ ;; A return was due: $6,000
- @u00 50 w=260 March 2026 ;; Kay files
- @u0 span green 14..50 __@u0b 3 years before she files__
list
- (v@u3) @u3 Due before that, and filed on time: it can __@u3b* go away__
- (x@u4) @u4 Due since then: it __@u4b=yellow stays__
- (x@u5) @u5 No return, or a false one: __@u5b=yellow it stays__, however old
--- @sum
# So $47,000 __@ti3 can go away__
stack max=75000 __@z0 Her debts: $75,000__
- @z1 green 47000 ((@z1b $47,000)) ;; Can be wiped out
- @z2 gray 28000 ((@z2b=black $28,000)) ;; Student loan, support, // and the recent tax
list plain
- @z3 The $27,000 in the pot __@z3b pays some of her debts__
- @z4 What is left of the $28,000, __@z4b=yellow she still owes__
--- @srs
# When a debt is gone, __@ti6 nobody can ask her for it__
logo sears
[left 38]
image phonecall 1:1 w=480
[right]
list plain
- @b1 Some customers' debts // __@b1b had been wiped out__
- @b2 It __@b2b=yellow went on collecting__
- @b3 It agreed to pay a fine: // __@b3b* $60 million__
small CBS News, February 9, 1999
--- @oth
# Four more debts __@ti4=yellow do not go away__
cards h=280
- @o1 ![cash] __@o1b=yellow Fraud__ ;; Got by a lie
- @o2 ![splashed-car] __@o2b=yellow Harm__ ;; On purpose
- @o3 ![statehouse] __@o3b=yellow Fines__ ;; Owed to // a government
- @o4 ![envelope] __@o4b=yellow Unlisted__ ;; Left off her list
--- @prs
# Some spending __@ti7=yellow counts as fraud__
cards h=230
- @p1 ![television] Luxury goods ;; __@p1b=yellow* More than $900__ ;; In the last __@p1c* 90 days__
- @p2 ![cash] Cash advances ;; __@p2b=yellow* More than $1,250__ ;; In the last __@p2c* 70 days__
small For cases filed on or after April 1, 2025
--- @co
# In Chapter 7, a company __@ti5=yellow gets no discharge__
[left 38]
image closed-office 1:1 w=470
[right]
big @o5 Only __@o5b* people__ get one
list plain
- @o6 The company's property is sold, // and __@o6b it goes out of business__
- @o7 The rest is not paid, // unless __@o7b=yellow somebody else signed for it__
```

What about the $75,000 that she owes? At the end of the case, Kay gets [ti1] a discharge, and most of her debts go away. [x1] Her credit cards [x1b] [x1c] do, [x2] and so [x2b] [x2c] do her medical bills. [x3] Her student loan [x3b] [x3c] doesn't, unless paying it would be an undue hardship. [x4] Child support [x4b] [x4c] doesn't. [x5] And of her income taxes, for two different years, [x5b] [x5c] some of them do. [tax] It depends on how old they are: [ti2] an old one can go away. [u00] So go back [u0] [u0b] 3 years from the day she files. [u1] One of her returns was due in [u1b] April 2022, and she filed it on time. [u3] That's before the 3 years, so that tax can [u3b] go away. [u2] The other one was due in [u2b] April 2024. [u4] That's recent, so it [u4b] stays. [u5] And if she never filed a return, or filed a false one, [u5b] the tax stays, however old it is. [sum] So out of [z0] $75,000, [z1] almost two thirds, [z1b] $47,000, [ti3] can be wiped out. [z2] The other [z2b] $28,000 can't. [z3] The $27,000 in the pot [z3b] pays some of her debts, [z4] and whatever is left of that $28,000, [z4b] she still owes. [srs] And when a debt is gone, it's gone: [ti6] nobody can ask her for it. [b1] Some of Sears's credit card customers had [b1b] their debts wiped out in bankruptcy, [b2] and Sears [b2b] went on collecting. [b3] In 1999, the news was that it had agreed to pay a fine of [b3b] $60 million. [oth] Four more kinds of debt [ti4] don't go away. [o1] [o1b] Money that she got by fraud, like a lie to a lender. [o2] [o2b] Harm that she did on purpose. [o3] [o3b] Fines that she owes to a government. [o4] And debts that she [o4b] left off her list, because then that creditor may never hear about the case. [prs] And some spending [ti7] counts as fraud, unless she can show that it wasn't. [p1] One kind is luxury goods: [p1b] more than $900 from one store, [p1c] in the 90 days before she files. [p2] The other is cash advances, which is cash taken out on a credit card: [p2b] more than $1,250, [p2c] in the last 70 days. [co] And what about a company, like Canoo? [o5] In Chapter 7, only [o5b] people get a discharge, so [ti5] a company doesn't. [o6] Its property is sold, and [o6b] it goes out of business. [o7] The rest of its debts just aren't paid, unless [o7b] somebody else signed for them.

## One debt she wants to pay (promise)

```screen
# Kay wants to __@ti1 keep her car__
[left 38]
image kay-car 1:1 w=500
[right]
big @c0 She still owes __@c0b* $8,000__ on it
list plain
- @c1 After the discharge, // the lender could __@c1b=yellow take it__
- @c2 So she signs // __@c2b* a reaffirmation agreement__
- @c3 Now she owes the $8,000 // __@c3b=yellow as if she had never filed__
--- @rul
# It counts only with __@ti2 three things__
list numbers
- @r1 She signs it __@r1b* before the discharge__
- @r2 It is __@r2b* filed with the court__
- @r3 __@r3b* A lawyer__ says that she understands it, // and that it is not an undue hardship
note @r4 No lawyer? Then for most consumer debts, __@r4b a judge has to approve it__
--- @chg
# And she can __@ti3 change her mind__
timeline 0..70 pad=60
- @m1 5 w=300 __@m1b May 1__ ;; Filed with the court
- @m2 45 w=300 __@m2b June 10__ ;; The discharge
- @m4 65 w=300 __@m4b* June 30__ ;; Her last day
- @m3 span green 5..65 __@m3b 60 days__
text @m5 Until the discharge, or 60 days after it is filed, // __@m5b* whichever is later__
```

There's one debt that Kay doesn't want to lose, because she wants to [ti1] keep her car. [c0] She still owes [c0b] $8,000 on it. [c1] If the discharge takes that debt away, the lender could still [c1b] take the car. [c2] So she signs [c2b] a reaffirmation agreement. [c3] Now she owes the $8,000 [c3b] as if she had never filed. [rul] That's a big promise, so it counts only with [ti2] three things. [r1] She has to sign it [r1b] before the discharge. [r2] It has to be [r2b] filed with the court. [r3] And [r3b] a lawyer has to say that she understands it, and that it isn't an undue hardship. [r4] If she has no lawyer, then for most consumer debts, [r4b] a judge has to approve it. [chg] And she can still [ti3] change her mind. [m1] Say that it's filed on [m1b] May 1, [m2] and the discharge comes on [m2b] June 10. [m5] She has until the discharge, [m3] or [m3b] 60 days after it was filed, [m5b] whichever is later. [m4] So her last day is [m4b] June 30.

## What hiding something can cost (hide)

```screen
# Kay __@ti1=yellow hides the snowmobile__
[left 46]
image hidden-snowmobile 3:2 w=640
[right]
stack @w1 max=47000 What she tries to save
- @w1 gray 9000 __@w1b $9,000__
stack @w2 max=47000 What she can lose
- @w2 green 47000 __@w2b $47,000__ ;; The debts that // would have gone away
text @w3 She can lose __@w3b=yellow the whole discharge__
--- @gr
# Other things can __@ti2=yellow cost her the discharge__
cards h=230
- @y1 ![gift] __@y1b Giving things away__ ;; To keep them from // the people she owes
- @y2 ![search] __@y2b No explanation__ ;; For something // that is missing
- @y3 ![calendar] __@y3b Too soon__ ;; Within 8 years // of the last case
--- @egt
# The 8 years run __@ti3 from filing to filing__
timeline -1..10 pad=40
- @t1 0 w=320 __@t1b March 2026__ ;; She files this case
- @t2 8 w=320 __@t2b March 2034__ ;; She can file for // a new discharge
- @t2 span gray 0..8 __@t3=yellow No second Chapter 7 discharge__
text @t4 It does not start on __@t4b=yellow the day of the discharge__
```

Now go back to the snowmobile. Say that Kay [ti1] hides it in the woods, and tells the trustee that it's gone. [w1] She's trying to save [w1b] $9,000. [w2] But the debts that would have gone away were [w2b] $47,000. [w3] And she can lose [w3b] the whole discharge, not only a part of it. [gr] A few other things can [ti2] cost her the discharge, too. [y1] One is [y1b] giving property away, to keep it from the people she owes. [y2] Another is that something is missing, and she has [y2b] no explanation for it. [y3] And the third is that she comes back [y3b] too soon. [egt] After a Chapter 7 discharge, there's no second one for 8 years, and that runs [ti3] from filing to filing. [t1] Kay filed this case in [t1b] March 2026. [t2] So for [t3] another Chapter 7 discharge, she can't file until [t2b] March 2034. [t4] The 8 years don't start on [t4b] the day of the discharge.

## The whole thing on one screen (recap)

```screen
# What does she keep, and __@ti1 what does she still owe__?
recap
- @r1 :user: Who starts it | You, or __@r1b* the people you owe__
- @r2 :tag: Chapter 7 | __@r2b* Sells__ what is not exempt
- @r3 :plane: Chapter 11 | The business __@r3b* keeps running__
- @r4 :calendar-days: Chapter 13 | Pays from __@r4b* what you earn__
- @r5 :mail: It comes within 180 days | __@r5b* Three things__ go in
- @r6 :receipt: These debts stay | __@r6b* Support, recent taxes__, // and most student loans
```

So in every case, ask what she keeps, and [ti1] what she still owes. [r1] A case can be started by you, or by [r1b] the people you owe. [r2] Chapter 7 [r2b] sells what isn't exempt. [r3] In Chapter 11, the business [r3b] keeps running. [r4] Chapter 13 pays from [r4b] what you earn. [r5] For 180 days, [r5b] three things still come in: an inheritance, a divorce settlement, and life insurance. [r6] And [r6b] support, recent taxes, and most student loans are still there when it's over.

## Where to go next (outro)

[links] So Kay starts again with her tents, her car, and a lot less to pay. [next] In the next video, a company goes bankrupt, a canoe maker. We'll hand out what's left, one creditor at a time, until every dollar has gone to somebody. [date] See you there.
