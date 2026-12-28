---
number: 5.1
title: Employee or contractor, // and who pays the payroll tax
subtitle: The same pay, taxed two ways
bear: camera
voice: Rob
spoken: shine
---

## Two ways to work for a business (hook)

```screen
# The tax law puts workers in two groups
cards h=320
- @emp ![mia] Employee ;; The business __@h1 controls how__ the work is done
- @con ![owen] Independent contractor ;; __@h0 Runs a business__, and promises __@h2 a result__
--- @uber
# One word matters a lot to Uber
[left 38]
image car 10:9 w=470
[right]
text @quote "Our business would be adversely affected if Drivers were classified as __@h3=line employees__, workers or quasi-employees."
small @quote Uber's Form 10-K for 2025
```

When somebody works for a business, the tax law puts them in one of two groups. [emp] An employee works [h1] under the business's control: when, where, and how. [con] An independent contractor [h0] runs a business of their own, and promises [h2] a result. It matters because of the payroll taxes. For an employee, the business withholds tax from the pay, and adds some tax of its own. For a contractor, it does neither. [uber] That's why companies fight over it. Take Uber. It treats its drivers as contractors. And in its annual report for 2025, it tells investors, [quote] quote, "Our business would be adversely affected if Drivers were classified as [h3] employees, workers or quasi-employees." [title] In this video, we'll see who pays each tax, and then how the IRS decides who's an employee. We'll look at two famous cases, FedEx and Microsoft, and at the workers that the law decides for us.

## Where $100 of pay goes (hundred)

```screen
# What happens to $100 of Mia's pay?
svg h=600
<g data-at="e1"><text x="0" y="32" font-weight="500" hl="n1">As an employee</text></g>
<g data-at="e1" data-fx="sweep"><bar x="0" y="62" width="1320" class="gray" /></g>
<g data-at="e1+0.4"><text x="0" y="190">$92.35</text><text class="ax" x="0" y="247">Left, before income tax</text></g>
<g data-at="e2" data-fx="fade"><bar x="1337" y="62" width="107" class="dark" /></g>
<g data-at="e2+0.3"><text x="1445" y="190" text-anchor="end" ring="p1">$7.65</text><text class="ax" x="1445" y="247" text-anchor="end">Taken from Mia's pay</text></g>
<g data-at="e3" data-fx="fade"><bar x="1473" y="62" width="107" class="green" /></g>
<g data-at="e3+0.3"><text x="1580" y="32" text-anchor="end" hl="p2">Grizzly adds $7.65</text></g>
<g data-at="c1"><text x="0" y="372" font-weight="500" hl="n2">As a contractor</text></g>
<g data-at="c1" data-fx="sweep"><bar x="0" y="402" width="1224" class="gray" /></g>
<g data-at="c1+0.4"><text x="0" y="530">$85.87</text><text class="ax" x="0" y="587">Left, before income tax</text></g>
<g data-at="c2" data-fx="fade"><bar x="1241" y="402" width="203" class="dark" /></g>
<g data-at="c2+0.3"><text x="1445" y="530" text-anchor="end" ring="p4">$14.13</text><text class="ax" x="1445" y="587" text-anchor="end">Mia pays both halves</text></g>
<g data-at="c3"><text x="1580" y="372" text-anchor="end" hl="p3">Grizzly adds $0</text></g>
--- @half
# The rate is 15.3%, but not on all of it
stack @h1 max=100 The $100 that Mia earns
- @h2 gray 92.35 __@p5 $92.35__ ;; Taxed at 15.3%
- @h6 (hatch) 7.65 $7.65 ;; __@p6=yellow Left out__
eq @h3 $92.35 × __@p8 15.3%__ | @h4 = ((@p7 **$14.13**))
text @h5 She deducts __@h7 half__ when she figures her adjusted gross income
```

Let's start with the money. Mia takes pictures of tents for Grizzly Inc., which sells camping gear, and it pays her $60,000 a year. Follow just $100 of that. [e1] Say she's [n1] an employee. Before she ever sees the money, [e2] Grizzly takes out [p1] $7.65, for Social Security and Medicare. That's her share, and it's called FICA. [e3] Then Grizzly adds [p2] $7.65 of its own, on top of the $100. So each side pays half. [c1] Now make her [n2] a contractor. Nobody takes anything out of her pay, [c3] and Grizzly [p3] adds nothing. [c2] So Mia pays both halves herself, as self-employment tax. If she has no expenses, it comes to [p4] $14.13. Why isn't it exactly double? [half] The rate is double. It's 15.3%. [h1] But you don't use the whole $100. [h2] You use [p5] 92.35% of it. [h6] The rest gets [p6] left out, to stand in for the employer's half. An employee doesn't pay this tax on the employer's half, so Mia doesn't, either. [h3] Take [p8] 15.3% of what's left, [h4] and that's [p7] $14.13. [h5] Then she gets one more break. She can deduct [h7] half of the tax when she figures her adjusted gross income.

## Four taxes, and who pays each one (four)

```screen
# Two of these taxes are shared, and two are not
svg h=604
<g data-at="ss"><text x="0" y="36" font-weight="500">Social Security</text><text class="ax" x="0" y="80" hl="f1">6.2% from each side</text></g>
<g data-at="ss" data-fx="sweep"><bar x="602" y="0" width="694" height="52" class="gray" /></g><g data-at="ss+0.4"><text x="602" y="96" hl="s1">The first $184,500, in 2026</text></g>
<g data-at="med"><text x="0" y="198" font-weight="500">Medicare</text><text class="ax" x="0" y="242" hl="f2">1.45% from each side</text></g>
<g data-at="med" data-fx="sweep"><bar x="602" y="162" width="978" height="52" class="gray" /></g><g data-at="med+0.4"><text x="602" y="258" hl="s2">Every dollar</text></g>
<g data-at="ext"><text x="0" y="360" font-weight="500">Additional Medicare</text></g><g data-at="exr"><text class="ax" x="0" y="404" hl="s4=yellow">0.9% from the employee only</text></g>
<g data-at="ext" data-fx="sweep"><bar x="1354" y="324" width="226" height="52" class="green" /></g><g data-at="ext+0.4"><text x="1580" y="420" text-anchor="end" hl="s3">Over $200,000</text></g>
<g data-at="fut"><text x="0" y="522" font-weight="500">FUTA</text></g><g data-at="fur"><text class="ax" x="0" y="566" hl="s6">0.6% from the employer only</text></g>
<g data-at="fut" data-fx="sweep"><bar x="602" y="486" width="26" height="52" class="green" /></g><g data-at="fut+0.4"><text x="602" y="582" hl="s5">The first $7,000</text></g>
--- @year
# Mia costs $4,632 more as an employee
table Grizzly's cost for the year | Employee | Contractor
- @y1 Mia's pay | $60,000 | $60,000
- @y2 Its share of FICA, 7.65% | ((@s8 4,590)) | 0
- @y3 FUTA, 0.6% of $7,000 | ((@s9 42)) | 0
- (total) @y4 __@y4+0.15=arrow Total__ | ((@s7 $64,632)) | $60,000
```

Now the four taxes, one at a time. The exam likes to ask where each one starts and stops. [ss] Social Security is [f1] 6.2% from each side, but only up to a limit. For 2026, that's [s1] the first $184,500 of wages. [med] Medicare is [f2] 1.45% from each side, and it [s2] never stops. Put the two together, and you've got the 7.65%. [ext] The other two aren't shared. Once wages pass [s3] $200,000, there's another 0.9% of Medicare tax, and it comes [exr] [s4] only from the employee. Grizzly withholds it, but it doesn't match it. [fut] And the last one is only Grizzly's. It's FUTA, for unemployment. The rate is 6% of the first [s5] $7,000, but there's a credit for state unemployment tax, so it's usually [fur] [s6] 0.6%. Nothing comes out of Mia's pay for it. [year] So here's Grizzly's year. [y1] Mia's $60,000. [y2] Its share of FICA is [s8] $4,590. [y3] FUTA is [s9] $42. [y4] That's [s7] $4,632 more than a contractor would cost.

## A salary above the limits (ceo)

```screen
# What Grizzly pays on its CEO's $220,000
table Grizzly pays | On wages of | Tax
- @w1 Social Security, 6.2% | ((@w1a $184,500)) | $11,439
- @w2 Medicare, 1.45% | ((@w2a 220,000)) | 3,190
- @w3 FUTA, 0.6% | 7,000 | ((@w3a 42))
- (total) @w4 Grizzly's tax | | ((@w4a $14,671))
note @w5 The __@w5a=yellow extra 0.9%__ is not here ;; It is $180, on the last $20,000, and __@w6 it comes out of the CEO's own pay__.
```

Now try bigger numbers, where the limits matter. Grizzly's CEO earns $220,000 in 2026. How much payroll tax does Grizzly pay on that one salary? Take the taxes one at a time. [w1] Social Security stops at the limit, so it's 6.2% of [w1a] $184,500. [w2] Medicare doesn't stop, so it's 1.45% of all [w2a] $220,000. [w3] And FUTA is the same [w3a] $42. [w4] That's [w4a] $14,671. [w5] The mistake here is to add [w5a] the 0.9%. The wages did pass $200,000, but that part is the CEO's, and [w6] it comes out of the paycheck.

## Who controls how the work is done (facts)

```screen
# The contract does not decide it
[left 48]
doc Agreement ;; Grizzly Inc. and Mia
- @doc Work | Photographs
- @doc Pay | $30 an hour
- @doc Status | __@lab=line Contractor__
[right]
cap @real What __@g0 really happens__
list tight
- @f1 She works __@g1 9 to 5__, in Grizzly's studio
- @f2 Grizzly __@g2 taught her how__ to light a tent
- @f3 She uses __@g3 Grizzly's cameras__
- @f4 There is __@g4 no end date__
text @q Who controls __@how how__ the work is done?
```

So the label is worth money. Which one is Mia? [doc] Grizzly says that's easy. Just read her agreement. It says she's [lab] a contractor. But a label doesn't settle it. [real] The IRS wants to know what [g0] really happens. [f1] Mia works from [g1] 9 to 5, in Grizzly's studio. [f2] Grizzly [g2] taught her how to light a tent, its own way. [f3] She uses [g3] its cameras. [f4] And the job has [g4] no end date. So here's the question to ask. [q] Who has the right to control [how] how the work gets done? Not only what gets done, but how. Here, it's Grizzly. So Mia's an employee, no matter what she signed.

## The FedEx drivers (fedex)

```screen
# FedEx Ground: contractors on paper
[left 38]
image van 4:3 w=520
[right]
big @agr On paper, they set __@d8 the hours and route__
list tight
- @s1 But FedEx __@d9 chose the packages__, // __@d1 the days__, and __@d2 the times__
- @s2 It set __@d3 the truck's color__, // __@d4 the uniform__, and even __@d5 the hair__
- @s3 Its loads filled __@d6 9.5 to 11 hours__
text @hold The court, in 2014: __@hold2 employees__
```

That happened to a company you know. FedEx Ground had about 2,300 full-time drivers in California who were called contractors. [agr] Their agreement said so, and it said that nobody at FedEx could set [d8] their hours, or tell them what route to take. [s1] But FedEx told them [d9] which packages to deliver, [d1] on which days, and [d2] at what times. [s2] The truck had to be a particular [d3] shade of white. The driver had to [d4] wear a uniform, and be clean shaven, with [d5] hair that was neat and trimmed. [s3] And the loads were planned to fill [d6] nine and a half to eleven hours a day. [hold] In 2014, a federal appeals court looked at all that, [hold2] and said that the drivers were employees. It used California's test, not the IRS's. But both ask the same question: who has the right to control how the work is done? One of the judges quoted a line that's credited to Abraham Lincoln. Calling a dog's tail a leg doesn't make it a leg.

## The three kinds of evidence (owen)

```screen
# The same pictures, but a different job
table The evidence | Mia | Owen
- @be Behavioral control | @be1 __@i7 Shown how__ to do it | @be2 __@i8 Decides how__ to do it
- @fi Financial control | @fi1 Paid __@i1 by the hour__ | @fi2 Paid __@i2 a flat fee__
- @re The relationship | @re1 __@i3 No end date__ | @re2 __@i4 One project__
- @so __@so=arrow So Grizzly has__ | @so An employee | @so __@so+0.3 A contractor__
note @red "__@i0=line A red tent, by a lake, by June 1__" ;; That tells Owen __@i5 what__ to do, not __@i6 how__
```

The IRS sorts the evidence into three groups. To see them, meet Owen. He shoots the cover of Grizzly's catalog, once a year, and we'll put him next to Mia. [be] The first is behavioral control. [be1] Somebody [i7] showed Mia how to do the job. [be2] Owen [i8] decides for himself. [fi] Then there's financial control. [fi1] Mia gets paid [i1] by the hour, and she can't lose money. [fi2] Owen gets [i2] a flat fee, and he pays for his own cameras and lights. If the shoot takes too long, that's his problem. [re] And then there's the relationship. [re1] Mia's job [i3] goes on and on. [re2] Owen's [i4] ends when the cover's done, and he has other clients. No single fact decides it, but these all point the same way. [so] Owen's a contractor. Now change one fact. [red] Say Grizzly tells him it wants [i0] a red tent, by a lake, by June 1. Is he an employee now? No. That's [i5] only the result. [i6] How he gets there is still up to him. And if you can't tell which one somebody is, either side can ask the IRS to decide, on {Form SS-8|Form S S eight}.

## Microsoft's freelancers (microsoft)

```screen
# What a wrong label cost Microsoft
[left 38]
image team 3:2 w=520
[right]
table tight Freelancers |
- @m1 On paper | __@c2f Contractors__
- @m2 At work | __@c2a Same teams__, __@c2b same hours__
- @m3 The IRS | __@c2c Employees__
- @m4 A court | In the __@c2d stock plan__, too
text @flsa Overtime law has __@c2e=yellow a test of its own__
```

And getting it wrong can cost more than tax. Around 1990, Microsoft had freelancers [m1] who had signed agreements. The agreements said that they were [c2f] contractors, and that they'd pay their own taxes. [m2] But they worked on the [c2a] same teams as Microsoft's employees, for the same supervisors, and the [c2b] same hours. [m3] The IRS audited, and decided that many of them were [c2c] employees. So Microsoft should have been withholding tax all along. [m4] Then the workers went to court. If they were employees, what about the employee benefits? In 1997, a federal appeals court said that they could take part in the company's [c2d] stock purchase plan, going back to when they worked there. [flsa] One warning for the exam. All of this is the test for payroll tax. Minimum wage and overtime use [c2e] a separate one, which asks if the worker really depends on the business to make a living.

## When the law has already decided (statute)

```screen
# Statutory employees: the test does not matter
cards h=190
- @a1 ![insurance] Life insurance agent ;; Full time
- @a2 ![salesperson] Traveling salesperson ;; Full time, with // orders from // businesses
- @a3 ![driver] Delivery driver ;; Food, laundry, or drinks other than milk
- @a4 ![home] Home worker ;; Your materials, made __@l6 your way__
text @a5 The business handles __@a6 FICA__, but withholds __@l1=yellow no income tax__
--- @non
# Statutory nonemployees: always self-employed
cards h=280
- @b1 ![realtor] Licensed real estate agent
- @b2 ![seller] Direct seller ;; __@l7 In homes__, not in a store
text @b3 Paid __@l2 by the sale__, with a __@l3 written contract__ that says __@l4 not an employee__
```

For a few kinds of work, you don't run the test at all, because Congress already decided. The first group is called statutory employees, and there are four. [a1] Full-time life insurance agents. [a2] Full-time traveling salespeople, who take orders from businesses. [a3] Drivers who deliver food, laundry, or drinks other than milk, on commission. [a4] And people who work at home, with your materials, and make things [l6] the way you want them. They have to do the work themselves, and keep doing it, without much of their own money in it, apart from a car or a truck. [a5] For them, the business withholds Social Security and Medicare, and pays its half. [a6] That's FICA. But it [l1] doesn't withhold income tax. They get a W-2 with a special box checked, and they deduct their expenses on Schedule C. [non] The second group goes the other way. They're statutory nonemployees, and there are only two. [b1] Licensed real estate agents, [b2] and direct sellers, who sell things [l7] in people's homes. [b3] They have to be paid [l2] by the sale, not by the hour, and [l3] a written contract has to say that they [l4] won't be treated as employees. Then they're self-employed, even if the business trains them and tells them when to show up. This is the one place where the contract does matter.

## What Grizzly has to do (duties)

```screen
# Two workers, and two sets of paperwork
buckets
- @e For Mia, an employee
  - @e1 Withhold __@t1 income tax and FICA__
  - @e2 Pay __@t2 its share of FICA__, and FUTA
  - @e3 Give her a __@t3 Form W-2__
- @c For Owen, a contractor
  - @c1 Withhold __@t4 nothing__
  - @c2 Pay __@t5 no payroll tax__
  - @c3 Report it on __@t6 Form 1099-NEC__
text @w Get it wrong, and Grizzly can owe the missed tax, __@l5=yellow plus penalties and interest__
```

That decides what Grizzly has to do. [e] For Mia, [e1] it withholds [t1] income tax and FICA. [e2] It pays [t2] its own share of FICA, and the FUTA. [e3] And after the year ends, she gets a [t3] Form W-2. [c] For Owen, [c1] it withholds [t4] nothing, [c2] and it pays [t5] no payroll tax. [c3] It just reports what it paid him, on [t6] Form {1099-NEC|ten ninety-nine N E C}, if that's $2,000 or more in 2026. It used to be $600, so watch for the old number. [w] And if Grizzly treats Mia like Owen? Then it can owe all the tax that it should've withheld and paid, with [l5] penalties and interest on top.

## The whole thing on one screen (recap)

```screen
# Who pays what?
recap
- @r1 FICA, 7.65% each | __@r1+0.3 Both sides__
- @r2 The 0.9%, over $200,000 | Only the __@r2+0.4 employee__
- @r3 FUTA, on the first $7,000 | Only the __@r3+0.4 employer__
- @r4 Self-employment tax, 15.3% | Only the __@r4+0.4 contractor__
- @r5 Employee or contractor? | Who __@z5 controls how__ the work is done
- @r6 Decided by law | __@r6+0.4 Four are employees__ for FICA, and two never are
```

Here's the whole thing. [r1] Both sides pay FICA. [r2] Only the employee pays the extra 0.9%, [r3] and only the employer pays FUTA. [r4] A contractor pays self-employment tax, and the business pays nothing. [r5] And to know which one you've got, don't read the label. Ask who [z5] controls how the work is done. [r6] And for six kinds of work, the law has already answered.

## Where to go next (outro)

So the next time you see a delivery van, or get into somebody's car, ask who controls how that work gets done. Then you'll know who pays the tax. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort out the workers yourself. [next] In the next video, we'll count employees, part-timers and all, to see if a company has to offer health coverage. [date] See you there.
