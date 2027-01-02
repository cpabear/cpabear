---
number: 7.1
title: Accrued liabilities: // wages, vacation, // bonuses, self-insurance
subtitle: What a company owes before any bill arrives
bear: tcp
voice: Brendon
spoken: shine
strip: Wages | Payroll | Bonus | Vacation | Claims | Taxes
links: Current Liabilities: the chapter, practice questions, and simulations
---

## What you owe with no bill (hook)

```screen
# What a company owes __@ti1 before any bill arrives__
cards h=250
- @c1 ![chair-line] __@c1+0.4 Work__ ;; Done, but not paid for
- @c2 ![hammock] __@c2+0.4 Time off__ ;; Earned, but not taken
- @c3 ![bandaged-paw] __@c3+0.4 Medical care__ ;; Given, but not billed
text @c4 Leave one out, and __@c4b=yellow* income is too high__
--- @fx
# What FedEx owed __@ti2 its own people__
logo fedex
stack max=3.8 On May 31, 2026
- @f1 gray 1.4 $1.4 billion ;; Salaries
- @f2 gray 1.6 $1.6 billion ;; Benefits, and "variable // compensation"
- @f3 green 0.8 __@f3b $0.8 billion__ ;; Time off
big @f4 Together: __@f4b* $3.8 billion__
small Rounded, from FedEx's Form 10-K for fiscal 2026
```

At the end of the year, a company can owe a lot of money [ti1] before any bill arrives. [c1] People have done work that they haven't been paid for. [c2] They've earned time off. [c3] And they've been to the doctor, at the company's cost. Those are accrued liabilities. [c4] And if you leave one out, [c4b] your income is too high. [fx] Here's what FedEx owed [ti2] its own people at the end of its fiscal 2026. [f1] $1.4 billion of salaries. [f2] $1.6 billion of benefits, and what it calls variable compensation, which includes things like bonuses. [f3] And [f3b] $0.8 billion of time off that they'd already earned. [f4] Together, that's [f4b] $3.8 billion. [title] In this video, we'll use [rule] one test to find every one of these. Then we'll work out what one company owes for [wages payroll] wages and payroll taxes, [bonus] a bonus, [vacation] vacation, [claims] medical claims, and [taxes] its other taxes. And at the end, we'll [total] add it all up.

## One test for all of them (rule)

```screen
# Has it __@ti1 already happened__?
timeline 0..10 pad=40
- @a1 2 The work is done
- @a2 6 __@a2b December 31__ ;; Record what is owed
- @a3 9 The money goes out
- @a4 span green 2..9 __@a4b* An accrued liability__
--- @b
# If it has not happened, __@ti2=yellow nobody is owed anything__
buckets h=230
- @b1 ![bamboo-chairs] Last week's work
  - @b1b __@b1c* Owed__, even with no bill
- @b2 ![storm-later] Next year's storm
  - @b2a No insurance
  - @b2b __@b2c=yellow* Not owed__, however likely it is
```

The test is one question. Has it [ti1] already happened? [a1] Somebody did the work, [a3] and the money goes out later. [a4] In between, the company owes it, and that's [a4b] an accrued liability. [a2] So on [a2b] December 31, record what's owed, even with no bill. [b] It works the other way, too. Take Panda Industries, which makes bamboo chairs. [b1] It owes its people for [b1b] [b1c] last week's work. [b2] But next year, a storm could tear the roof off its warehouse, and Panda has [b2a] no insurance. Does it owe anything for that? [b2b] No. [ti2] Nobody is owed anything for a storm that hasn't happened, [b2c] however likely it is.

## Wages: count the working days (wages)

```screen
strip 1
# Payday is in Year 2, but __@ti1 the work is not__
[left 62]
svg h=350
<g data-at="cal" data-fx="fade">
<text class="ax" x="93" y="34" text-anchor="middle">Mon</text>
<text class="ax" x="279" y="34" text-anchor="middle">Tue</text>
<text class="ax" x="465" y="34" text-anchor="middle">Wed</text>
<text class="ax" x="651" y="34" text-anchor="middle">Thu</text>
<text class="ax" x="837" y="34" text-anchor="middle">Fri</text>
</g>
<rect data-at="four+0.0" data-fx="fade" data-hide="1" x="4" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="four+0.2" data-fx="fade" data-hide="1" x="190" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="four+0.4" data-fx="fade" data-hide="1" x="376" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="four+0.6" data-fx="fade" data-hide="1" x="562" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="six+0.00" data-fx="fade" data-hide="1" x="748" y="60" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.15" data-fx="fade" data-hide="1" x="4" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.30" data-fx="fade" data-hide="1" x="190" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.45" data-fx="fade" data-hide="1" x="376" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.60" data-fx="fade" data-hide="1" x="562" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.75" data-fx="fade" data-hide="1" x="748" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<g data-at="cal" data-fx="fade">
<path class="gr" d="M0 56H930M0 196H930M0 336H930M0 56V336M186 56V336M372 56V336M558 56V336M744 56V336M930 56V336" fill="none" />
<text x="93" y="138" text-anchor="middle" font-weight="500">Dec 28</text>
<text x="279" y="138" text-anchor="middle" font-weight="500">29</text>
<text x="465" y="138" text-anchor="middle" font-weight="500">30</text>
<text x="651" y="138" text-anchor="middle" font-weight="500">31</text>
<text x="837" y="138" text-anchor="middle" font-weight="500">Jan 1</text>
<text x="93" y="278" text-anchor="middle" font-weight="500">4</text>
<text x="279" y="278" text-anchor="middle" font-weight="500">5</text>
<text x="465" y="278" text-anchor="middle" font-weight="500">6</text>
<text x="651" y="278" text-anchor="middle" font-weight="500">7</text>
<text x="837" y="260" text-anchor="middle" font-weight="500">8</text>
</g>
<text data-at="pay" x="837" y="304" text-anchor="middle">Payday</text>
<path data-at="line" data-fx="fade" d="M744 12V196" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" />
[right]
list plain
- @pay __@payb $100,000__ for // 10 working days
- @four __@fourb* 4 days__ in Year 1
eq @calc $100,000 × 4/10 // = __@calcb* **$40,000**__
--- @en
strip done 1 @k1 $40,000
# Year 1 gets __@ti2 its own four days__
journal December 31, Year 1
- @k1 Dr __@k1b Wages expense__ | 40,000
- @k2 Cr __@k2b Wages payable__ | 40,000
--- @jn
# On payday, only __@ti3 six days are an expense__
journal January 8, Year 2
- @m1 Dr __@m1b Wages payable__ | 40,000
- @m2 Dr __@m2b* Wages expense__ | 60,000
- @m3 Cr Cash | 100,000
--- @er
# If nobody records it, __@ti4 two years are wrong__
table No entry on December 31 | Year 1 | Year 2
- @e1 Wages expense | __@e1b $40,000 too low__ | @e2 $40,000 too high
- @e1 Net income, before tax | @e3 __@e3b=yellow* Too high__ | @e4 __@e4b=yellow* Too low__
```

Start with wages. [cal] Panda pays its people every two weeks, [pay] and that's [payb] $100,000 for 10 working days. The next payday is January 8. [line] But the year ends here, on Thursday. [four] By then, they've worked [fourb] four of those days. So it doesn't matter that payday is in Year 2, because [ti1] the work isn't. [calc] Panda owes four tenths of the $100,000, and that's [calcb] $40,000. [six] The other six days haven't been worked yet. [en] So on December 31, [k1] debit [k1b] wages expense for $40,000, because [ti2] those four days belong to Year 1, [k2] and credit [k2b] wages payable. There's no cash in this entry, because nobody has been paid yet. [jn] Then payday comes, on January 8. [m1] $40,000 pays off [m1b] the payable. [m2] Only [m2b] the other $60,000 is an expense of Year 2, for [ti3] six days. [m3] And $100,000 of cash goes out. [er] What if nobody records it in December? Then [ti4] two years are wrong. [e1] Year 1's expense is [e1b] $40,000 too low, [e2] and Year 2 gets all of it. [e3] So Year 1's income is [e3b] too high, [e4] and Year 2's is [e4b] too low.

## Payroll taxes: whose money is it? (payroll)

```screen
strip 2
# Some of the pay __@ti1 never reaches the employee__
[left 32]
image split-pay 1:1 w=400
[right]
stack max=100000 The last payday of December: $100,000
- @p1 green 77650 $77,650 ;; Paid to the employees
- @p2 gray 22350 __@p2b $22,350__ ;; Kept back for taxes
list plain
- @p3 Income taxes: $14,700
- @p4 FICA, 7.65%: $7,650 ;; Federal Insurance Contributions Act, // for Social Security and Medicare
--- @ow
strip done 2 @o4 $30,000
# What Panda Industries owes __@ti2 the government__
table | Owed | A new expense?
- @o1 Kept back from the employees | $22,350 | @o1b __@o1c=yellow* No__, it was in the $100,000
- @o2 FICA again, from the employer | @o2b 7,650 | @o3 __@o3b* Yes__
- @o4 (total) Payroll taxes payable | ((@o4b $30,000))
text @o9 Left out, to keep it simple: __@o9b taxes on the $40,000 of unpaid wages__
--- @pe
# The match is __@ti3 an extra cost__
journal The same payday
- @q1 Dr __@q1b Payroll tax expense__ | 7,650
- @q2 Cr __@q2b FICA taxes payable__ | 7,650
--- @un
# Unemployment taxes __@ti4 are over early__
timeline 0..12 pad=40
- @o5 0 January
- @o5 span green 0..1.75 Tax
- @o6 1.75 w=360 __@o6b Late February__ ;; $4,000 a month passes $7,000
- @o7 span gray 1.75..12 No more federal unemployment tax
- @o7 12 December 31
text @o8 Each state has __@o8b a limit of its own__
```

Next, payroll taxes. On the last payday of December, Panda's people earned $100,000, but [ti1] some of that never reaches them. [p1] They got $77,650. [p2] Panda kept back [p2b] $22,350: [p3] their income taxes, [p4] and their FICA, which is 7.65%, for Social Security and Medicare. [ow] That isn't Panda's money. It belongs to [ti2] the government, so it's a liability. [o1] But is it a new expense? [o1b] [o1c] No, because it was already part of the $100,000 of wages. [o2] Then the employer pays the same FICA again, [o2b] another $7,650, [o3] and that one [o3b] is an extra expense. [o4] So on December 31, Panda still owes [o4b] $30,000. [o9] To keep it simple, we'll leave out the payroll taxes on [o9b] the wages that it hasn't paid yet. [pe] For its own share, it [q1] debits [q1b] payroll tax expense, because that's [ti3] an extra cost, [q2] and credits [q2b] what it owes. [un] What about unemployment taxes? [o5] The federal one covers only the first $7,000 that each employee earns in a year. [o6] Somebody who makes $4,000 a month gets there [o6b] in February. [o7] [o8] And each state has [o8b] a limit of its own. So by December, these taxes [ti4] are usually over, and there's little or nothing left to accrue.

## The bonus: read the plan (bonus)

```screen
strip 3
# The plan says __@ti0 25%, but of what__?
[left 40]
image race-winner 1:1 w=460
[right]
doc Bonus plan ;; For Year 1, paid in March
- @d1 Managers share | __@d1b 25%__
- @d2 Of income | __@d2b* after the bonus__
- @d3 Income before it | __@d3b $300,000__
--- @st
# 25% of income __@ti1 after the bonus__
stack max=300000 Panda Industries has $300,000 of income before the bonus
- @s1 green 60000 __@s1b $60,000__ ;; The bonus
- @s2 gray 240000 $240,000 ;; What is left
text @s3 25% of what is left is __@s3b* $60,000__, so it works
--- @fo
strip done 3 @g3 $60,000
# How to __@ti2 find it__
eq @g1 B = 25% × ($300,000 - B)
eq @g2 1.25 B = $75,000
eq @g3 B = ((@g3b **$60,000**))
--- @be
# Expense now, and __@ti5 pay it in March__
journal December 31, Year 1
- @g4 Dr __@g4b Bonus expense__ | 60,000
- @g5 Cr __@g5b Bonus payable__ | 60,000
--- @th
# One 25%, and __@ti3 three answers__
table 25% of income... | Bonus
- @n1 __@n1b Before the bonus__ | $75,000
- @n2 __@n2b After the bonus__ | $60,000
- @n3 __@n3b* After the bonus and taxes__ | $50,000
--- @tx
# After the bonus __@ti4 and a 20% tax__
stack max=300000 $300,000 of income before the bonus
- @x7 green 50000 __@x7b $50,000__ ;; The bonus
- @x8 gray 50000 $50,000 ;; Tax, 20%
- @x9 dark 200000 $200,000 ;; What is left
list plain
- @x7c After the bonus, before tax: __@x7d $250,000__
- @x10 25% of $200,000 is __@x10b* $50,000__, so it works
```

Now the bonus. [d1] Panda's managers share [d1b] 25% of income. They'll be paid in March, but they earned it in Year 1, so it's an expense of Year 1. But [ti0] 25% of what? [d2] The plan says income [d2b] after the bonus, [d3] and income before it is [d3b] $300,000. [st] So you need the bonus [ti1] to find the bonus. [s1] The answer is [s1b] $60,000. [s2] Take that away, and $240,000 is left. [s3] And 25% of that is [s3b] $60,000. [fo] Here's how to [ti2] find it. [g1] Call the bonus B. It's 25% of $300,000 minus B. [g2] Put the Bs together, and 1.25 times B is $75,000. [g3] So B is [g3b] $60,000. [be] So on December 31, [g4] debit [g4b] bonus expense, [g5] and credit [g5b] bonus payable. When Panda [ti5] pays it in March, that's no expense at all. [th] Watch the wording, because the same 25% has [ti3] three answers. [n1] If the plan says [n1b] before the bonus, it's $75,000. [n2] If it says [n2b] after the bonus, it's $60,000. [n3] And if it says [n3b] after the bonus and income taxes, it's $50,000. [tx] Check that last one, with [ti4] a 20% tax. [x7] Take away [x7b] a $50,000 bonus, [x7c] and [x7d] $250,000 is left. [x8] The tax on that is $50,000, [x9] so Panda keeps $200,000. [x10] And 25% of that is [x10b] $50,000.

## Vacation, sick days, and long leaves (vacation)

```screen
strip 4
strip done 4 @v5 $30,000
# Days that were __@ti1 earned and not taken__
[left 36]
image waiting-suitcase 1:1 w=430
[right]
table Vacation days | Days
- @v1 Earned in Year 1 | 500
- @v2 Taken | (350)
- @v3 (total) Still owed | ((@v3b=black 150))
eq @v4 150 days × $200 | @v5 = ((@v5+0.1 **$30,000**))
--- @cd
# Accrue it when __@ti2 all four are true__
list numbers
- @w1 The work is __@w1b done__
- @w2 The days __@w2b vest, or accumulate__
- @w3 The company will __@w3b probably pay__
- @w4 It can __@w4b estimate__ the amount
--- @vs
# What do __@ti4 those two words__ mean?
buckets
- @va They vest
  - @va1 __@va2* You get paid for them__, // even if you leave
- @vb They accumulate
  - @vb1 __@vb2* They carry over__ // to next year
text @w5 Sick days that carry over, but do not vest: accruing them __@w5b=yellow* is a choice__
--- @sb
# Three months off, __@ti3 after seven years__
[left 38]
image sailing-leave 1:1 w=440
[right]
list plain
- @x1 Free to do anything: // __@x1b* accrue it over the 7 years__
- @x2 $84,000 × 3/12 ÷ 7 = __@x2b $3,000 a year__
- @x3 Only to do research for the company: // __@x3b=yellow* nothing in advance__
```

Vacation works the same way. [v1] In Year 1, Panda's people earned 500 days off, [v2] and they took 350. [v3] So [v3b] 150 days are [ti1] earned and not taken. [v4] At $200 a day, [v5] that's $30,000. [cd] A company accrues time off when [ti2] four things are true. [w1] The work is [w1b] done. [w2] The days [w2b] vest, or they accumulate. [w3] The company will [w3b] probably pay, [w4] and it can [w4b] estimate how much. [vs] And [ti4] those two words? [va] Vest means that [va1] you [va2] get paid for the days, even if you leave. [vb] Accumulate means that [vb1] they [vb2] carry over to next year. [w5] There's one exception. If sick days carry over, but you lose them when you leave, accruing them [w5b] is a choice. [sb] And what about a long leave? Say that a designer who earns $84,000 gets three months off, with pay, [ti3] after seven years. [x1] If the designer can go sailing, it's pay for those seven years, so [x1b] accrue it over them, [x2] at [x2b] $3,000 a year. [x3] But if it's only for research that helps the company, that's future work, so there's [x3b] nothing to record in advance.

## Claims that nobody has sent yet (claims)

```screen
strip 5
strip done 5 @y4 $20,000
# Panda Industries is __@ti1 its own insurance company__
[left 36]
image bandaged-paw 1:1 w=430
[right]
table Medical care by December 31 | Owed
- @y1 Claims that have come in | $12,000
- @y2 Care that has happened, // __@y2b* but no claim yet__ | @y3 8,000
- @y4 (total) Self-insurance liability | ((@y4b $20,000))
--- @ib
# Incurred, but __@ti2 not reported__
timeline 0..10 pad=40
- @z1 2 __@z1b December 20__ ;; Sees the doctor
- @z2 5 December 31
- @z3 8.5 January 25 ;; The claim comes in
- @z4 span green 2..8.5 __@z4b* IBNR__
--- @ac
# The same accident, __@ti4 a week apart__
table When it happens | When the claim comes in | Which year?
- @k5 __@k5b* December 30__ | February | @k6 __@k6b* Year 1__
- @k7 __@k7b January 6__ | January | @k8 __@k8b=yellow* Year 2__
--- @fq
# FedEx says it, __@ti3 in its own words__
logo fedex
note Form 10-K for fiscal 2026 ;; "Accruals are primarily based on the __@qz=line actuarially estimated cost of claims__, which __@qa=line includes incurred-but-not-reported claims__."
text @q2 On May 31, 2026, its current liability for claims was about __@q2b* $2 billion__
```

Panda also pays for its people's medical care itself. It's [ti1] its own insurance company. [y1] By year-end, $12,000 of claims have come in. [y2] But people have also been to the doctor and [y2b] not sent in the claim yet. That's probable, and from past years, Panda can estimate it at [y3] $8,000. [y4] So it owes [y4b] $20,000. [ib] Why count claims that nobody has sent? Use the test. [z1] If you see a doctor on [z1b] December 20, it has happened. [z3] The claim just [z2] comes in later. That's called incurred, but [ti2] not reported, [z4] or [z4b] {IBNR|I B N R}. [ac] So the date of the claim doesn't matter. If somebody gets hurt on [k5] [k5b] December 30, and the claim comes in February, [k6] it's a cost of [k6b] Year 1. If it happens [ti4] a week later, on [k7] [k7b] January 6, and the claim comes in that same month, [k8] it's a cost of [k8b] Year 2. [fq] FedEx insures itself for things like accidents on the road, and here's how it says it, [ti3] in its own words. It records [qz] the estimated cost of claims. Actuarially means that a specialist works it out from past claims. And that cost [qa] includes incurred-but-not-reported claims. [q2] Its current liability for claims was about [q2b] $2 billion.

## Sales tax and property tax (taxes)

```screen
strip 6
# Sales tax was __@ti1=yellow never revenue__
[left 34]
image chair-shop 1:1 w=420
[right]
stack max=108000 Chairs sold in December: $108,000 collected
- @h1 green 100000 __@h1b $100,000__ ;; Sales revenue
- @h2 gray 8000 __@h2b* $8,000__ ;; Sales tax payable, 8%
--- @rg
# What if you __@ti3 only know the total__?
[left 34]
image register 1:1 w=420
[right]
list plain
- (x@j1) @j1 $108,000 × 8% = __@j1b=yellow $8,640__ // The 8% goes on the price
- (v@j2) @j2 $108,000 ÷ 1.08 = __@j2b* $100,000__ // The other $8,000 is tax
--- @pt
strip done 6 @i4 $20,000
# Property tax is owed __@ti2 month by month__
text @i1 __@i1b $24,000__ for the year, not paid yet
timeline 0..12 pad=40
- @i1 0 July 1 ;; The tax year starts
- @i2 6 __@i2b December 31__
- @i1 12 June 30
- @i3 span green 0..6 6 months: $12,000
- @i1 span gray 6..12 Next year's expense
eq @i4 Sales tax $8,000 + property tax $12,000 | @i4 = **$20,000**
--- @pp
# Paid late, or __@ti4 paid ahead__
table The $24,000 property tax | On December 31 | Expense in Year 1
- @l1 Not paid yet | @l2 __@l2b $12,000 owed__ | @l2 $12,000
- @l3 All paid in July | @l4 __@l4b* $12,000 prepaid__ | @l5 $12,000
```

Two more taxes. [h1] In December, Panda sold [h1b] $100,000 of chairs, [h2] and with an 8% sales tax, it collected another [h2b] $8,000. That was [ti1] never revenue. Panda collected it for the state, and owes it from the first day. [rg] Now say that you [ti3] only know the total, $108,000. [j1] Don't take [j1b] 8% of that, because the 8% goes on the price. [j2] Divide by 1.08, [j2b] and the price is $100,000. [pt] Property tax builds up [ti2] month by month. [i1] The tax year runs from July 1 to June 30, and it's [i1b] $24,000, not paid yet. [i2] By [i2b] December 31, [i3] six months have gone by, so that's $12,000. [i4] With the sales tax, it's $20,000. [pp] [l1] If Panda hasn't paid yet, the balance sheet shows [l2] [l2b] $12,000 owed. [l3] But if Panda [ti4] paid the whole $24,000 in July, [l4] it shows [l4b] $12,000 as a prepaid, because it's paid for six months that haven't happened. [l5] The expense is the same both times.

## Add it all up (total)

```screen
strip off
# __@ti1 Almost no bills__, and $200,000 owed
statement Panda Industries ;; Accrued liabilities, December 31 | Year 1
- @t1 Wages | $40,000
- @t2 Payroll taxes | 30,000
- @t3 Bonus | 60,000
- @t4 Vacation | 30,000
- @t5 Medical claims | 20,000
- @t6 Sales and property taxes | 20,000
- @t7 (total) Total | __@t7b* $200,000__
--- @nx
# How much of it is __@ti2 an expense__?
bridge h=400 $
- @u1 (start) Owed | 200,000
- @u2 Kept back // from pay | -22,350
- @u3 Sales tax | -8,000
- @u4 (total) Expenses | ((@u4b 169,650))
text @u5 Leave all of it out, and income is __@u5b=yellow* too high__ by that much, before tax
```

Now add it all up. [t1] $40,000 of wages, [t2] $30,000 of payroll taxes, [t3] a $60,000 bonus, [t4] $30,000 of vacation, [t5] $20,000 of medical claims, [t6] and $20,000 of other taxes. [t7] With [ti1] almost no bills, Panda owes [t7b] $200,000. [nx] [u1] But not all of that is [ti2] an expense. [u2] Take out the tax that it kept back from people's pay, [u3] and the sales tax, because that was never Panda's money. [u4] That leaves [u4b] $169,650. [u5] So if Panda had left all of this out, its income would be [u5b] too high by that much, before tax.

## The whole thing on one screen (recap)

```screen
# Owed on December 31, even with no bill
recap
- @r1 :calendar-check: The test | It has __@r1b* already happened__
- @r2 :hammer: Wages | Count __@r2b* the working days__
- @r3 :landmark: Taxes that you collect | Other people's money: __@r3b=yellow* no new expense__
- @r4 :trophy: Bonus | 25% __@r4b* of what__? Read the plan
- @r5 :sun: Time off | It __@r5b* vests or accumulates__
- @r6 :stethoscope: Self-insurance | __@r6b* Include IBNR__, but no future losses
```

Here it is on one screen. [r1] You owe it if it has [r1b] already happened. [r2] For wages, count [r2b] the working days. [r3] Taxes that you collect for the government are other people's money, so they're a liability, but [r3b] not an expense. [r4] For a bonus, ask 25% [r4b] of what. [r5] Accrue time off that [r5b] vests or accumulates. [r6] And for claims, [r6b] include the ones that nobody has reported yet, but never the ones that haven't happened.

## Where to go next (outro)

[links] So at year-end, don't look for bills. Look for what has already happened. [next] In the next video, a company decides to close one of its plants. You'd think that it owes something from that day on, but the decision alone puts nothing on the balance sheet. [date] Until then, take care.
