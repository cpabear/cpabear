---
number: 5.1
title: Employee or contractor, // and who pays the payroll tax
subtitle: The same pay, taxed two ways
bear: camera
---

## One photographer, two prices (hook)

```screen
[left 46]
image tent-photo 4:3 ;; A photographer, a bear with a camera at one eye, taking a picture of a tent set up indoors under studio lights
[right]
# Mia earns $60,000. Who pays the tax?
table If Mia is | Grizzly also pays
- @emp An employee | $4,632
- @con A contractor | $0
text @why So why not call everyone a contractor?
```

Mia takes pictures of tents. She works for Grizzly Inc., which sells camping gear, and it pays her $60,000 a year. [emp] If Mia's an employee, Grizzly also owes $4,632 in payroll tax. [con] If she's an independent contractor, it owes nothing. Her pay is the same, and so are the pictures. [why] So why doesn't every business just call its people contractors? [title] Because it isn't up to the business. In this video, you'll see who pays each tax, and then how the IRS decides which one Mia is.

## Follow $100 of her pay (hundred)

```screen
# What happens to $100 of Mia's pay?
svg h=600
<g data-at="e1"><text x="0" y="32" font-weight="500">As an employee</text></g>
<g data-at="e1" data-fx="sweep"><bar x="0" y="62" width="1404" class="gray" /></g>
<g data-at="e1+0.4"><text x="0" y="184">$92.35</text><text class="ax" x="0" y="228">Left, before income tax</text></g>
<g data-at="e2" data-fx="fade"><bar x="1422" y="62" width="114" class="dark" /></g>
<g data-at="e2+0.3"><text x="1536" y="184" text-anchor="end">$7.65</text><text class="ax" x="1536" y="228" text-anchor="end">Taken from Mia's pay</text></g>
<g data-at="e3" data-fx="fade"><bar x="1566" y="62" width="114" class="green" /></g>
<g data-at="e3+0.3"><text x="1680" y="32" text-anchor="end">Grizzly adds $7.65</text></g>
<g data-at="c1"><text x="0" y="372" font-weight="500">As a contractor</text></g>
<g data-at="c1" data-fx="sweep"><bar x="0" y="402" width="1302" class="gray" /></g>
<g data-at="c1+0.4"><text x="0" y="524">$85.87</text><text class="ax" x="0" y="568">Left, before income tax</text></g>
<g data-at="c2" data-fx="fade"><bar x="1320" y="402" width="216" class="dark" /></g>
<g data-at="c2+0.3"><text x="1536" y="524" text-anchor="end">$14.13</text><text class="ax" x="1536" y="568" text-anchor="end">Mia pays both halves</text></g>
<g data-at="c3"><text x="1680" y="372" text-anchor="end">Grizzly adds $0</text></g>
--- @half
# The rate is 15.3%, but not on all of it
stack @h1 max=100 The $100 that Mia earns
- @h2 gray 92.35 $92.35 ;; Taxed at 15.3%
- @h6 (hatch) 7.65 $7.65 ;; Left out
eq @h3 $92.35 × 15.3% | @h4 **= $14.13**
text @h5 She deducts ==@h7 half== when she figures her adjusted gross income
```

Let's follow $100 of Mia's pay. [e1] Say she's an employee. Before she ever sees the money, [e2] Grizzly takes out $7.65, for Social Security and Medicare. That's her share, and it's called FICA. [e3] Then Grizzly adds $7.65 of its own, on top of the $100. So each side pays half. [c1] Now make her a contractor. Nobody takes anything out of her pay, [c3] and Grizzly adds nothing. [c2] So Mia pays both halves herself, as self-employment tax. If she has no expenses, it comes to $14.13. Why isn't it exactly double? [half] The rate is double. It's 15.3%. [h1] But you don't use the whole $100. [h2] You use 92.35% of it. [h6] The rest gets left out, to stand in for the employer's half. An employee doesn't pay this tax on the employer's half, so Mia doesn't, either. [h3] Take 15.3% of what's left, [h4] and that's $14.13. [h5] Then she gets one more break. She can deduct [h7] half of the tax when she figures her adjusted gross income.

## Shared, or not (four)

```screen
# Two of these taxes are shared, and two are not
svg h=604
<g data-at="ss"><text x="0" y="36" font-weight="500">Social Security</text><text class="ax" x="0" y="80">6.2% from each side</text></g>
<g data-at="ss" data-fx="sweep"><bar x="640" y="0" width="738" height="52" class="gray" /></g><g data-at="ss+0.4"><text x="640" y="96">The first $184,500, in 2026</text></g>
<g data-at="med"><text x="0" y="198" font-weight="500">Medicare</text><text class="ax" x="0" y="242">1.45% from each side</text></g>
<g data-at="med" data-fx="sweep"><bar x="640" y="162" width="1040" height="52" class="gray" /></g><g data-at="med+0.4"><text x="640" y="258">Every dollar</text></g>
<g data-at="ext"><text x="0" y="360" font-weight="500">Additional Medicare</text></g><g data-at="exr"><text class="ax" x="0" y="404">0.9% from the employee only</text></g>
<g data-at="ext" data-fx="sweep"><bar x="1440" y="324" width="240" height="52" class="green" /></g><g data-at="ext+0.4"><text x="1680" y="420" text-anchor="end">Over $200,000</text></g>
<g data-at="fut"><text x="0" y="522" font-weight="500">FUTA</text></g><g data-at="fur"><text class="ax" x="0" y="566">0.6% from the employer only</text></g>
<g data-at="fut" data-fx="sweep"><bar x="640" y="486" width="28" height="52" class="green" /></g><g data-at="fut+0.4"><text x="640" y="582">The first $7,000</text></g>
--- @year
# That is where the $4,632 comes from
table Grizzly's cost for the year | Employee | Contractor
- @y1 Mia's pay | $60,000 | $60,000
- @y2 Its share of FICA, 7.65% | 4,590 | 0
- @y3 FUTA, 0.6% of $7,000 | 42 | 0
- (total) @y4 Total | $64,632 | $60,000
```

Now the four taxes, one at a time. The exam likes to ask where each one starts and stops. [ss] Social Security is 6.2% from each side, but only up to a limit. For 2026, that's the first $184,500 of wages. [med] Medicare is 1.45% from each side, and it never stops. Put the two together, and you've got the 7.65%. [ext] The other two aren't shared. Once wages pass $200,000, there's another 0.9% of Medicare tax, and it comes [exr] only from the employee. Grizzly withholds it, but it doesn't match it. [fut] And the last one is only Grizzly's. It's FUTA, for unemployment. The rate is 6% of the first $7,000, but there's a credit for state unemployment tax, so it's usually [fur] 0.6%. Nothing comes out of Mia's pay for it. [year] So here's Grizzly's year. [y1] Mia's $60,000. [y2] Its share of FICA is $4,590. [y3] FUTA is $42. [y4] That's $4,632 more than a contractor would cost.

## The chief executive (ceo)

```screen
# What does Grizzly pay on its CEO's salary?
[left 60]
table tight
- @f1 CEO's wages in 2026 | $220,000
- @f2 Social Security limit | $184,500
- @f3 FUTA, after the credit | 0.6%
[right]
countdown
--- @done
# The employer never pays the extra 0.9%
table Grizzly pays | On wages of | Tax
- @w1 Social Security, 6.2% | $184,500 | $11,439
- @w2 Medicare, 1.45% | 220,000 | 3,190
- @w3 FUTA, 0.6% | 7,000 | 42
- (total) @w4 Grizzly's tax | | $14,671
text @w5 The CEO pays the 0.9% on $20,000: $180, withheld from the CEO's pay
```

Try one with bigger numbers. [f1] Grizzly's CEO earns $220,000 in 2026. [f2] You know the Social Security limit, [f3] and you know the FUTA rate. How much payroll tax does Grizzly pay on this one salary? [stop] Stop the video here, and work it out. [pause 8] [done] Take them one at a time. [w1] Social Security stops at the limit, so it's 6.2% of $184,500. [w2] Medicare doesn't stop, so it's 1.45% of all $220,000. [w3] And FUTA is the same $42. [w4] That's $14,671. [w5] Did you add the 0.9%? The wages did pass $200,000, but that part is the CEO's, and it comes out of the paycheck.

## What the contract says (facts)

```screen
# The contract does not decide it
[left 48]
doc Agreement ;; Grizzly Inc. and Mia
- @doc Work | Photographs
- @doc Pay | $30 an hour
- (hl@lab) @doc Status | Contractor
[right]
cap @real What really happens
list tight
- @f1 She works 9 to 5, in Grizzly's studio
- @f2 Grizzly taught her how to light a tent
- @f3 She uses Grizzly's cameras
- @f4 There is no end date
text @q Who controls ==@how how== the work is done?
```

So which one is Mia? [doc] Grizzly says that's easy. Just read her agreement. [lab] It says she's a contractor. But a label doesn't settle it. [real] The IRS wants to know what really happens. [f1] Mia works from 9 to 5, in Grizzly's studio. [f2] Grizzly taught her how to light a tent, its own way. [f3] She uses its cameras. [f4] And the job has no end date. So here's the question to ask. [q] Who has the right to control [how] how the work gets done? Not only what gets done, but how. Here, it's Grizzly. So Mia's an employee, no matter what she signed.

## A second photographer (owen)

```screen
# The same pictures, but a different job
table The evidence | Mia | Owen
- @be Behavioral control | @be1 Shown how to do it | @be2 Decides how to do it
- @fi Financial control | @fi1 Paid by the hour | @fi2 Paid a flat fee
- @re The relationship | @re1 No end date | @re2 One project
- (hl@so) @so So Grizzly has | @so An employee | @so A contractor
note @red "A red tent, by a lake, by June 1" ;; That tells Owen what to do, not how
```

Now meet Owen. He shoots the cover of the catalog, once a year. The IRS sorts the evidence into three groups, so let's put him next to Mia. [be] The first is behavioral control. [be1] Somebody showed Mia how to do the job. [be2] Owen decides for himself. [fi] Then there's financial control. [fi1] Mia gets paid by the hour, and she can't lose money. [fi2] Owen gets a flat fee, and he pays for his own cameras and lights. If the shoot takes too long, that's his problem. [re] And then there's the relationship. [re1] Mia's job goes on and on. [re2] Owen's ends when the cover's done, and he has other clients. No single fact decides it, but these all point the same way. [so] Owen's a contractor. Now change one fact. [red] Say Grizzly tells him it wants a red tent, by a lake, by June 1. Is he an employee now? No. That's only the result. How he gets there is still up to him.

## What Grizzly has to do (duties)

```screen
# Two workers, and two sets of paperwork
buckets
- @e For Mia, an employee
  - @e1 Withhold income tax and FICA
  - @e2 Pay its share of FICA, and FUTA
  - @e3 Give her a Form W-2
- @c For Owen, a contractor
  - @c1 Withhold nothing
  - @c2 Pay no payroll tax
  - @c3 Report it on Form 1099-NEC
text @w Get it wrong, and Grizzly can owe the missed tax, **plus penalties and interest**
```

That decides what Grizzly has to do. [e] For Mia, [e1] it withholds income tax and FICA. [e2] It pays its own share of FICA, and the FUTA. [e3] And after the year ends, she gets a Form W-2. [c] For Owen, [c1] it withholds nothing, [c2] and it pays no payroll tax. [c3] It just reports what it paid him, on Form {1099-NEC|ten ninety-nine N E C}, if that's $2,000 or more in 2026. It used to be $600, so watch for the old number. [w] And if Grizzly treats Mia like Owen? Then it can owe all the tax that it should've withheld and paid, with penalties and interest on top.

## Before you answer (recap)

```screen
# Who pays what?
recap
- @r1 FICA, 7.65% each | Both sides
- @r2 The 0.9%, over $200,000 | Only the employee
- @r3 FUTA, on the first $7,000 | Only the employer
- @r4 Self-employment tax, 15.3% | Only the contractor
- @r5 Employee or contractor? | Who controls how the work is done
```

Here's the whole thing. [r1] Both sides pay FICA. [r2] Only the employee pays the extra 0.9%, [r3] and only the employer pays FUTA. [r4] A contractor pays self-employment tax, and the business pays nothing. [r5] And to know which one you've got, don't read the label. Ask who controls how the work is done.

## Your turn (question)

Here's one from the book. Polar Co. brings in a designer to redo its online store, and you get four facts about her. Take each fact by itself, and ask which way it points. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one fact points to an employee
[left 46]
table The fact | It is about
- @a1 Hours and training | How she works
- @a2 Her own computer | Money
- @a3 A flat fee | Money
- @a4 The contract | Only a label
[right]
answers
- @ok Polar sets her hours and... ;; Behavioral control
- @x1 Her written contract... ;; The facts decide, not the label
- @x2 She uses her own computer... ;; Points to a contractor
- @x3 She is paid a flat fee... ;; Points to a contractor
```

[a1] The first fact is about how she works. Polar tells her when to work, and teaches her its own way to design. [ok] That's behavioral control, and it's the strongest sign of an employee. [a2] Now the rest. She uses her own computer and software. [x2] That's her own money in the job, so it points to a contractor. [a3] So does a flat fee for each project, [x3] because she could make money on it, or lose it. [a4] And the contract calls her an independent contractor. [x1] That one's just a label. It doesn't decide anything, and even if it did, it points the other way.

## Where to go next (outro)

So look past the label, and ask who controls how the work gets done. Then you'll know who pays. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort out the workers yourself. [next] In the next video, we'll count employees, part-timers and all, to see if a company has to offer health coverage. [date] See you there.
