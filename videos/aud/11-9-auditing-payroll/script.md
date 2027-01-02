---
number: 11.9
title: Auditing payroll
subtitle: From the hiring file to the accrual, and ghosts on the payroll
bear: flag
voice: Brendon
spoken: shine
links: Auditing Debt and Equity: the chapter, practice questions, and simulations
---

## Paying people, every two weeks (hook)

```screen
# Payroll is how a company __@pa1 pays its workers__
[left 38]
image pay-stubs 1:1 w=480
[right]
list plain
- @p1 It comes around __@p1b every two weeks__
- @p2 There are a lot of payments, // and __@p2b each one is small__
- @p3 So a wrong one is __@p3b=yellow* easy to miss__
--- @as
# An auditor asks __@as1 three questions__
cards h=220
- @q1 ![id-badge] Did this person // really work here? ;; __@q1b* Occurrence__
- @q2 ![calculator-tape] Is the pay right? ;; __@q2b* Accuracy__
- @q3 ![calendar] Is anything missing // at year-end? ;; __@q3b* Completeness__
```

Payroll is everything that a company does [pa1] to pay its workers. [p1] In most companies, it comes around [p1b] every two weeks. [p2] So there are a lot of payments, [p2b] and each one is small. [p3] That makes a wrong one [p3b] easy to miss. [as] When you audit payroll, you ask [as1] three questions. [q1] Did this person really work here? The exam calls that [q1b] occurrence. [q2] Was the pay worked out right? That's [q2b] accuracy. [q3] And at year-end, does the company owe its workers for days that it hasn't paid yet? That's [q3b] completeness. [title] In this video, we'll see [controls] which jobs a company keeps apart, [trend] and what the total can tell you. Then we'll [ghosts] look for a worker who doesn't exist, [recalc] work out somebody's pay, [data] and let a computer check every payment. We'll see [found] who has to hear about a thief, and finish with [accrual] what a company owes its workers at year-end.

## Three jobs, three people (controls)

```screen
# Grizzly Services Co. __@a0 cleans offices__
[left 38]
image mop-bucket 1:1 w=460
[right]
list plain
- @a1 It has __@a1b 85 workers__
- @a2 It pays them by __@a2b* direct deposit__, // straight into their bank accounts
- @a3 We are __@a3b its auditors__
--- @b0
# Payroll is __@b0b* three jobs__, kept apart
cards h=210
- @b1 ![signing] Human resources (HR) ;; Approves new workers, // and their pay // __@b1b* Authorization__
- @b2 ![calculator-tape] The payroll department ;; Works out the pay, // and keeps the list // __@b2b* Recording__
- @b3 ![bank] The treasurer ;; Sends the money // __@b3b* Custody__
--- @c0
# Where do __@c0b the hours__ come from?
[left 38]
image overtime 1:1 w=440
[right]
list numbers
- @c1 Each worker __@c1b records their time__
- @c2 A supervisor __@c2b* approves it__
- @c3 Payroll uses __@c3b only approved hours__
--- @d0
# In this company, one clerk __@d0b=yellow does two jobs__
[left 38]
image typing 1:1 w=480
[right]
big The payroll clerk can also
list
- (x@d1b) @d1 Add __@d1b=yellow a new name__ to the payroll
- (x@d2b) @d2 Decide __@d2b=yellow what that person earns__
text @d3 __@d3b=yellow* Authorization and recording__ // are in the same hands
text @d4 So the clerk could __@d4b=yellow make somebody up__
--- @e0
# What would __@e0b stop the clerk__?
table The company could | Would that work?
- @e1 Look harder at the total | @e1b __@e1c=yellow No__, one more in 85 won't show
- @e2 Work out the pay again | @e2b __@e2c=yellow No__, the math is right
- @e3 __@e3b* Let only HR add a name__ | @e3c __@e3d* Yes__
```

Grizzly Services [a0] cleans offices. [a1] It has [a1b] 85 workers, [a2] and it pays them by [a2b] direct deposit, which means straight into their bank accounts. [a3] We're [a3b] its auditors. [b0] Payroll is really [b0b] three jobs, and different people should do them. [b1] Human resources, or HR, approves new workers, and what they'll be paid. That's [b1b] authorization. [b2] The payroll department works out each person's pay, and keeps the list. That's [b2b] recording. [b3] And the treasurer sends the money. That's [b3b] custody. [c0] Where do [c0b] the hours come from? [c1] Each worker [c1b] records their time, [c2] and a supervisor [c2b] approves it. [c3] Payroll uses [c3b] only the hours that somebody approved. [d0] But at Grizzly, one clerk [d0b] does two of these jobs. The payroll clerk works out the pay. And the same clerk can also [d1] [d1b] add a new name to the payroll, [d2] and decide [d2b] what that person earns. [d3] So [d3b] authorization and recording are in the same hands. [d4] The clerk could [d4b] make somebody up, and pay them. [e0] What would [e0b] stop that? [e1] The treasurer could look harder at the total. [e1b] But [e1c] that won't help, because one more person doesn't show in a payroll of 85. [e2] Somebody could work out the pay again. [e2b] That [e2c] won't help, either. The math for a made-up worker is right, too. [e3] What works is to let [e3b] only HR add a name. [e3c] Then the clerk [e3d] can't pay anybody that HR doesn't know.

## Does the total make sense? (trend)

```screen
# Start with __@f0 the whole picture__
table Department | Workers | Its pay, next to last year
- @f1 Cleaning | 60 | __@f1b Up 3%__
- @f2 Repairs | 15 | ((@f2b Up 30%))
- @f3 The office | 10 | __@f3b Up 3%__
text @f4 Everybody got __@f4b a 3% raise__, and no department grew
--- @g0
# An answer is __@g0b=yellow not enough__. Check it.
[left 38]
image broken-pipe 1:1 w=480
[right]
list plain
- @g1 The manager says that __@g1b a storm broke a lot of pipes__
- @g2 So there was __@g2b a lot of overtime__
- @g3 Look at the time records // that __@g3b* supervisors approved__
- @g4 Do those hours __@g4b* explain the 30%__?
- @g5 This test finds __@g5b big things__, not one small thief
```

Before we look at people, we look at [f0] the whole picture. We put each department's pay next to last year's, and next to how many workers it has. [f4] At Grizzly, everybody got [f4b] a 3% raise, and no department grew. So we'd expect pay to go up by about 3%. [f1] In cleaning, [f1b] it did. [f3] In the office, [f3b] it did. [f2] But in repairs, it went up [f2b] 30%, with the same 15 workers. [g0] So we ask why. [g1] The manager says that [g1b] a storm broke a lot of pipes, [g2] so there was [g2b] a lot of overtime. That could be true. But somebody's answer is [g0b] never enough by itself. [g3] We go to the time records that [g3b] supervisors approved, [g4] and see if those hours [g4b] really explain the 30%. [g5] This kind of test finds [g5b] big things. It won't find one small thief.

## Somebody who isn't there (ghosts)

```screen
# A __@h0* ghost employee__ gets paid, and isn't there
cards h=250
- @h1 ![ghost-employee-payroll] A made-up person ;; HR __@h1b never hired them__
- @h2 ![leaving] A worker who left ;; Nobody __@h2b took them off the payroll__
text @h3 Somebody else __@h3b=yellow* collects the pay__
--- @i0
# Start from __@i0b* the people who got paid__
svg h=224
<icon data-at="i1" name="receipt-text" x="170" y="46" size="72" /><text data-at="i1" x="170" y="156" text-anchor="middle" hl="i1b">Payroll register</text><text data-at="i1" x="170" y="206" text-anchor="middle" class="ax">Everybody who was paid</text>
<arrow x="400" y="18" width="760" class="green" data-at="i3" text="We pick 25 names" size="38" />
<icon data-at="i4" name="folder-open" x="1390" y="46" size="72" /><text data-at="i4" x="1390" y="156" text-anchor="middle" hl="i4b">HR's files</text><text data-at="i4" x="1390" y="206" text-anchor="middle" class="ax">Everybody who was hired</text>
text @i5 Is there __@i5b a hiring form__, and __@i6b an approved rate of pay__?
--- @j0
# 24 names are fine, and __@j0b=yellow one is not__
[left 56]
doc Payroll register ;; Grizzly Services Co., December
- @j1 24 workers | __@j1b Hired by HR__
- @j2 Devon Brooks, $2,400 | __@j2b=yellow* No file in HR__
[right]
image empty-chairs 1:1 w=360
text @j3 No form, and no approved pay
--- @k0
# The other way, you __@k0b=yellow never find a ghost__
svg h=180
<icon data-at="k1" name="receipt-text" x="170" y="46" size="72" /><text data-at="k1" x="170" y="156" text-anchor="middle">Payroll register</text>
<arrow x="400" y="18" width="760" way="back" class="gray" data-at="k2" text="Was every worker paid?" size="38" />
<icon data-at="k1" name="folder-open" x="1390" y="46" size="72" /><text data-at="k1" x="1390" y="156" text-anchor="middle" hl="k1b">HR's files</text>
list plain
- @k3 This tests __@k3b* completeness__
- @k4 A ghost __@k4b=yellow* has no file__ to start from
```

Now the people. A [h0] ghost employee is a name that gets paid, with no real worker behind it. There are two kinds. [h1] It can be a made-up person, [h1b] who was never hired. [h2] Or it can be a real worker who left, and [h2b] nobody took them off the payroll. [h3] Either way, somebody else [h3b] collects the pay. [i0] How do you find one? Start from [i0b] the people who got paid. [i1] The [i1b] payroll register lists everybody who was paid, and how much. [i3] We pick 25 names from it, [i4] and go to [i4b] HR's files. [i5] Is there [i5b] a hiring form? And is there [i6b] an approved rate of pay? [j0] [j1] For 24 of them, [j1b] everything is there. [j0b] One isn't like the others. [j2] Devon Brooks gets $2,400 every two weeks, and HR has [j2b] no file with that name. [j3] So nobody hired this person, and nobody approved the pay. [k0] What if we'd gone the other way? [k1] Say that we'd started in [k1b] HR's files, [k2] and looked for each of those names on the payroll. [k3] That tests [k3b] completeness: whether every real worker was paid. [k4] But a ghost [k4b] has no file, so we'd [k0b] never have picked that name. To find a ghost, go from the payroll to HR.

## Is the pay right? (recalc)

```screen
# Work out __@l0 one person's pay__ again
[left 56]
doc Pay slip ;; Samir Patel, December
- @l1 Gross pay, 80 hours at $40 | __@l1b $3,200__
- @l2 Taxes taken out | __@l2b (640)__
- (total) @l3 Net pay | ((@l3b $2,560))
[right]
image hospital-janitor 1:1 w=380
text @l4 HR approved the rate, // and a supervisor the hours
--- @m0
# Where did __@m0b the $640__ go?
[left 38]
image withheld-not-yet-sent 1:1 w=480
[right]
list plain
- @m1 The company holds it __@m1b for the government__
- @m2 Was the __@m2b right amount__ taken out?
- @m3 Was it __@m3b sent on time__? See the bank statement
- @m4 Not sent by year-end? __@m4b* It is a liability__
--- @n0
# Right math __@n0b=yellow does not make a person real__
table | Samir Patel | Devon Brooks
- @n1 Is the math right? | @n1b __@n1c Yes__ | @n1d __@n1e Yes__
- @n2 Did HR hire them? | @n2b __@n2c Yes__ | @n2d __@n2e=yellow* No__
```

Next, is the pay right? We take some of the real workers, and [l0] do the math again. Here's Samir Patel, one of the cleaners. [l4] HR approved $40 an hour, and a supervisor approved 80 hours. [l1] So his gross pay, before taxes, is [l1b] $3,200. [l2] The company took out [l2b] $640 for taxes, [l3] and Samir got [l3b] $2,560. That's net pay, and it's right. [m0] So where did [m0b] the $640 go? [m1] It isn't the company's money. It's holding it [m1b] for the government. [m2] We check that [m2b] the right amount was taken out, [m3] and that it was [m3b] sent on time. The bank statement shows that. [m4] And what hasn't been sent by year-end is [m4b] a liability. [n0] One warning, though. Right math [n0b] doesn't make a person real. [n1] Work out Samir's pay, [n1b] and [n1c] it's right. Work out Devon's pay, [n1d] and [n1e] it's right, too. [n2] Only HR's files tell them apart. [n2b] [n2c] Samir was hired, [n2d] and [n2e] Devon wasn't.

## Let a computer check every payment (data)

```screen
# A computer can check __@o0* every payment__ of the year
[left 38]
image ai-schedule-magnifier 1:1 w=480
[right]
big @o0c Ask it for three things
list numbers
- @o1 Two names with __@o1b* one bank account__, // or one address
- @o2 Pay with __@o2b* no tax taken out__
- @o3 Pay __@o3b* after somebody left__
--- @p0
# Devon Brooks and the clerk __@p0b=yellow share an account__
[left 38]
image same-buyer-two-names 1:1 w=440
[right]
list plain
- @p1 The pay goes to __@p1b=yellow the payroll clerk__
- @p2 No tax was __@p2b ever taken out__
eq @p3 10 payments × $2,400 | @p4 = ((@p4+0.3 $24,000))
--- @r0
# Elena Ortiz left, and __@r0b=yellow the pay went on__
timeline 0..92 pad=0
- @r1 year gray 0..31 October
- @r1 year gray 31..61 November
- @r1 year gray 61..92 December
- @r1 11 w=340 __@r1b October 12__ ;; The last day of work
- @r2 span green 25..81 __@r2b Five more payments__
eq @r3 5 payments × $2,000 | @r4 = ((@r4+0.3 $10,000))
text @r5 Somebody had __@r5b=yellow* changed the bank account__
--- @s0
# The sample found one. The computer __@s0b* found both.__
table | Names on the payroll | Paid
- @s1 Real workers, on HR's list | 85 |
- @s2 Devon Brooks | 1 | $24,000
- @s3 Elena Ortiz | 1 | 10,000
- (total) @s4 __@s4=arrow Two ghosts__ | __@s5 87__ | ((@s4b $34,000))
--- @t0
# What if the company __@t0b paid by check__?
[left 38]
image pay-window 1:1 w=480
[right]
list plain
- @t1 Watch them being handed out, __@t1b* by surprise__
- @t2 Everybody __@t2b shows an ID__
- @t3 Nobody comes for a check? __@t3b=yellow* Ask why__
```

We were lucky to pick Devon's name. A computer doesn't need luck. It can check [o0] every payment of the year. [o0c] Ask it for three things. [o1] One, two names with [o1b] the same bank account, or the same address. [o2] Two, pay with [o2b] no tax taken out. A thief would rather keep that money, too. [o3] And three, pay [o3b] after somebody left. [p0] Here's what it finds. Devon Brooks and the payroll clerk [p0b] share a bank account. [p1] So the pay goes [p1b] to the clerk. [p2] No tax was [p2b] ever taken out. [p3] And there were ten payments of $2,400, [p4] which is $24,000. [r0] The second one is Elena Ortiz, a real worker. [r1] Elena's last day was [r1b] October 12. [r0b] But the pay went on, [r2] for [r2b] five more payments. [r3] At $2,000 each, [r4] that's $10,000. [r5] And somebody had [r5b] changed the bank account. [s0] So our sample found one ghost, and the computer [s0b] found both. [s1] HR's list has 85 workers. [s5] The payroll had 87 names. [s2] [s3] The two extra ones [s4] cost Grizzly [s4b] $34,000. [t0] All of this works because Grizzly pays by direct deposit. What if it [t0b] paid by check? [t1] Then we could come [t1b] by surprise, and watch the checks being handed out. [t2] Everybody [t2b] shows an ID. [t3] And if nobody comes for a check, [t3b] we ask why.

## Who has to hear about it (found)

```screen
# This may be __@u0=yellow* fraud__, so we tell people
cards h=230
- @u1 ![boss] Management ;; Somebody __@u1b* above // the people involved__
- @u2 ![board] The audit committee ;; A __@u2a significant deficiency__, // or worse: __@u2b* in writing__
- @u3 ![audit] Our own team ;; Look at __@u3b* the risk // of fraud__ again
```

So what do we do now? This may be [u0] fraud. [u1] First, we tell management, and it has to be somebody [u1b] above the people involved. [u2] Then there's the control that let this happen. If that's [u2a] a significant deficiency, or worse, the audit committee hears about it [u2b] in writing. [u3] And our own team looks at [u3b] the risk of fraud again, in the whole audit. Somebody who did this may have done more.

## Days worked, and not paid yet (accrual)

```screen
# At year-end, the company __@v0* owes its workers__
svg h=430
<g data-at="v1" data-fx="fade"><rect x="0" y="0" width="930" height="54" style="fill:var(--track)" /><rect x="936" y="0" width="644" height="54" style="fill:var(--track)" /><text x="24" y="38">December, Year 1</text><text x="960" y="38">January, Year 2</text></g>
<column data-at="v2" x="30" y="90" width="120" height="120" class="green" /><column data-at="v2+0.1" x="180" y="90" width="120" height="120" class="green" /><column data-at="v2+0.2" x="330" y="90" width="120" height="120" class="green" /><column data-at="v2+0.3" x="480" y="90" width="120" height="120" class="green" /><column data-at="v2+0.4" x="630" y="90" width="120" height="120" class="green" /><column data-at="v2+0.5" x="780" y="90" width="120" height="120" class="green" />
<column data-at="v3" x="966" y="90" width="120" height="120" class="gray" /><column data-at="v3" x="1116" y="90" width="120" height="120" class="gray" /><column data-at="v3" x="1266" y="90" width="120" height="120" class="gray" /><column data-at="v3" x="1416" y="90" width="120" height="120" class="gray" />
<text x="465" y="278" text-anchor="middle" data-at="v2" hl="v2b">6 working days</text><text x="1251" y="278" text-anchor="middle" data-at="v3" hl="v3b">4 working days</text>
<text x="1536" y="372" text-anchor="end" data-at="v4" hl="v4b">Payday is January 4</text>
--- @w0
# How much of it __@w0b belongs to Year 1__?
eq @w1 __@w1b $250,000__ | @w2 × 6/10 | @w3 = ((@w3+0.3 $150,000))
stack max=250000 Grizzly Services Co.'s first payroll in January
- @w4 green 150000 $150,000 ;; Year 1: __@w4b* accrued wages__
- @w5 gray 100000 $100,000 ;; __@w5b Year 2__
--- @x0
# The company pays __@x0b its own tax__ on wages, too
eq @x1 $150,000 | @x2 × 8% | @x3 = __@x3+0.3 $12,000__
stack max=162000 What it owes at December 31
- @x4 gray 150000 $150,000 ;; Wages
- @x5 green 12000 $12,000 ;; The company's // payroll tax
text @x6 Together, ((@x6b $162,000))
--- @y0
# This is the entry that we __@y0b propose__
journal December 31, Year 1
- @y1 Dr __@y1b Wages expense__ | 150,000
- @y2 Dr __@y2b Payroll tax expense__ | 12,000
- @y3 Cr __@y3b Accrued wages payable__ | 150,000
- @y4 Cr __@y4b Accrued payroll taxes payable__ | 12,000
text @y5 Without it, debts are $162,000 too low, // and profit before tax is __@y5b=yellow* $162,000 too high__
--- @z0
# Two mistakes are __@z0b=yellow easy to make__
table What you count | You get | Is it right?
- @z1 All ten days | $250,000 | __@z1b=yellow* Four of them are Year 2's__
- @z2 The four days in January | 100,000 | __@z2b=yellow* The wrong four__
- @z3 The six days in December | 150,000 | __@z3b* Yes__
--- @bb
# Three debts __@bb0 come with one payroll__
bridge h=340 $
- @bb1 (start) Wages | 150000
- @bb2 The company's // payroll tax | +12000
- @bb3 Taxes taken out, // not sent yet | ((@bb3b=black +40000))
- @bb4 (total) green Owed at // December 31 | ((@bb4b 202000))
text @bb5 The taxes taken out are __@bb5b already on the books__
--- @ck
# Check every accrual __@ck0 three ways__
cards h=210
- @ck1 ![pay-stubs] The payroll register ;; Is it really __@ck1b $250,000__?
- @ck2 ![calendar] The calendar ;; Is it really __@ck2b six days__?
- @ck3 ![two-books] Last year's accrual ;; Did it __@ck3b change a lot__?
```

Last, is anything missing at year-end? Workers don't send a bill. So it's easy to forget that [v0] the company owes them for days they've already worked. [v1] Grizzly's first payroll in January covers ten working days. [v2] [v2b] Six of them were in December, [v3] and [v3b] four were in January. [v4] And it's all paid [v4b] on January 4. [w0] So how much of it [w0b] belongs to Year 1? [w1] The payroll was [w1b] $250,000. [w2] Take six tenths of that, [w3] and you have $150,000. [w4] Those are [w4b] accrued wages, an expense of Year 1, and a liability at December 31. [w5] The other $100,000 belongs to [w5b] Year 2. [x0] But don't stop there. A company pays [x0b] a payroll tax of its own, on top of the wages. [x1] So take the $150,000, [x2] and say that the tax is 8%. [x3] That's $12,000. [x4] [x5] Put it next to the wages, [x6] and the company owes [x6b] $162,000. [y0] Grizzly hadn't recorded any of it, so we [y0b] propose an entry. [y1] Debit [y1b] wages expense for $150,000, [y2] and [y2b] payroll tax expense for $12,000, because the work was done in Year 1. [y3] Credit [y3b] accrued wages, [y4] and [y4b] accrued payroll taxes, because none of it has been paid. [y5] Without this entry, the debts would be $162,000 too low, and the profit [y5b] $162,000 too high. [z0] Two mistakes are [z0b] easy to make here. [z1] One is to take the whole $250,000, when [z1b] four of those days belong to Year 2. [z2] The other is to take the four days in January, [z2b] which are the wrong days. [z3] You want the six days [z3b] before year-end. [bb] And look for one more debt, because [bb0] three of them come with one payroll. [bb1] We have the wages, [bb2] and the company's own tax. [bb3] But Grizzly also took taxes out of its workers' pay in December, [bb3b] $40,000, and it hasn't sent them yet. [bb5] That's [bb5b] already on its books, and it's a debt, too. [bb4] So for payroll, it owes [bb4b] $202,000 in all. [ck] We check every accrual [ck0] three ways. [ck1] The $250,000 [ck1b] comes from the payroll register. [ck2] The six days [ck2b] come from a calendar. [ck3] And last year's accrual tells us if this one [ck3b] changed more than it should.

## All of it on one screen (recap)

```screen
# How to audit payroll
recap
- @rc1 :users: Three jobs | HR approves, payroll records, __@rz1* the treasurer pays__
- @rc2 :chart-column: The total | Compare pay __@rz2* with the number of workers__
- @rc3 :ghost: A ghost | Go __@rz3* from the payroll to HR__
- @rc4 :calculator: The math | It shows accuracy, and __@rz4=yellow* not that a person is real__
- @rc5 :scan-search: The computer | One account twice, no tax, __@rz5* pay after leaving__
- @rc6 :calendar-clock: At year-end | The days before December 31, __@rz6* plus payroll tax__
```

Here's all of it on one screen. [rc1] HR approves, payroll records, and [rz1] the treasurer pays. [rc2] Compare the pay of each department [rz2] with its number of workers. [rc3] To find a ghost, go [rz3] from the payroll to HR. [rc4] Doing the math again shows accuracy, and [rz4] not that a person is real. [rc5] Let the computer look for one bank account with two names, for no tax, and for [rz5] pay after somebody left. [rc6] And at year-end, accrue the days worked before December 31, [rz6] plus the payroll tax on them.

## Where to go next (outro)

[links] So behind every name on the payroll, look for a person that HR knows. [next] In the next video, we'll compare a company's books with what its suppliers say, and find a new roof in the repairs. [date] We'll be here when you're ready.
