---
number: 5.1
title: Employee or contractor, // and who pays the payroll tax
subtitle: The same pay, taxed two ways
bear: camera
voice: Rob
---

## Two ways to work for a business (hook)

```screen
# The tax law puts workers in two groups
cards h=440
- @emp ![mia] Employee ;; The business controls how the work is done
- @con ![owen] Independent contractor ;; Runs a business, and promises a result
--- @uber
# One word matters a lot to Uber
[left 42]
image car 10:9 w=620
[right]
text @quote "Our business would be adversely affected if Drivers were classified as employees, workers or quasi-employees."
small @quote Uber's Form 10-K for 2025
```

When somebody works for a business, the tax law puts them in one of two groups. [emp] An employee works under the business's control: when, where, and how. [con] An independent contractor runs a business of their own, and promises a result. It matters because of the payroll taxes. For an employee, the business withholds tax from the pay, and adds some tax of its own. For a contractor, it does neither. [uber] That's why companies fight over it. Take Uber. It treats its drivers as contractors. And in its annual report for 2025, it tells investors, [quote] quote, "Our business would be adversely affected if Drivers were classified as employees, workers or quasi-employees." [title] In this video, we'll see who pays each tax, and then how the IRS decides who's an employee. We'll look at two famous cases, FedEx and Microsoft, and at the workers that the law decides for us.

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

Let's start with the money. Mia takes pictures of tents for Grizzly Inc., which sells camping gear, and it pays her $60,000 a year. Follow just $100 of that. [e1] Say she's an employee. Before she ever sees the money, [e2] Grizzly takes out $7.65, for Social Security and Medicare. That's her share, and it's called FICA. [e3] Then Grizzly adds $7.65 of its own, on top of the $100. So each side pays half. [c1] Now make her a contractor. Nobody takes anything out of her pay, [c3] and Grizzly adds nothing. [c2] So Mia pays both halves herself, as self-employment tax. If she has no expenses, it comes to $14.13. Why isn't it exactly double? [half] The rate is double. It's 15.3%. [h1] But you don't use the whole $100. [h2] You use 92.35% of it. [h6] The rest gets left out, to stand in for the employer's half. An employee doesn't pay this tax on the employer's half, so Mia doesn't, either. [h3] Take 15.3% of what's left, [h4] and that's $14.13. [h5] Then she gets one more break. She can deduct [h7] half of the tax when she figures her adjusted gross income.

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

## A bigger salary (ceo)

```screen
# What Grizzly pays on its CEO's $220,000
table Grizzly pays | On wages of | Tax
- @w1 Social Security, 6.2% | $184,500 | $11,439
- @w2 Medicare, 1.45% | 220,000 | 3,190
- @w3 FUTA, 0.6% | 7,000 | 42
- (total) @w4 Grizzly's tax | | $14,671
note @w5 The extra 0.9% is not here ;; It is $180, on the last $20,000, and it comes out of the CEO's own pay.
```

Now try bigger numbers, where the limits matter. Grizzly's CEO earns $220,000 in 2026. How much payroll tax does Grizzly pay on that one salary? Take the taxes one at a time. [w1] Social Security stops at the limit, so it's 6.2% of $184,500. [w2] Medicare doesn't stop, so it's 1.45% of all $220,000. [w3] And FUTA is the same $42. [w4] That's $14,671. [w5] The mistake here is to add the 0.9%. The wages did pass $200,000, but that part is the CEO's, and it comes out of the paycheck.

## Who controls how the work is done (facts)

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

So the label is worth money. Which one is Mia? [doc] Grizzly says that's easy. Just read her agreement. [lab] It says she's a contractor. But a label doesn't settle it. [real] The IRS wants to know what really happens. [f1] Mia works from 9 to 5, in Grizzly's studio. [f2] Grizzly taught her how to light a tent, its own way. [f3] She uses its cameras. [f4] And the job has no end date. So here's the question to ask. [q] Who has the right to control [how] how the work gets done? Not only what gets done, but how. Here, it's Grizzly. So Mia's an employee, no matter what she signed.

## The FedEx drivers (fedex)

```screen
# FedEx Ground: contractors on paper
[left 46]
image van 4:3 w=700
[right]
table |
- @agr The agreement | Nobody at FedEx sets your hours or your route
- @s1 The work | FedEx picks the packages, the days, and the times
- @s2 The look | The truck's paint, a uniform, and a clean shave
- @s3 The day | Loads that fill 9.5 to 11 hours
text @hold The court, in 2014: ==@hold2 employees==
```

That happened to a company you know. FedEx Ground had about 2,300 full-time drivers in California who were called contractors. [agr] Their agreement said so, and it said that nobody at FedEx could set their hours, or tell them what route to take. [s1] But FedEx told them which packages to deliver, on which days, and at what times. [s2] The truck had to be a particular shade of white. The driver had to wear a uniform, and be clean shaven, with hair that was neat and trimmed. [s3] And the loads were planned to fill nine and a half to eleven hours a day. [hold] In 2014, a federal appeals court looked at all that, [hold2] and said that the drivers were employees. It used California's test, not the IRS's. But both ask the same question: who has the right to control how the work is done? One of the judges quoted a line that's credited to Abraham Lincoln. Calling a dog's tail a leg doesn't make it a leg.

## The three kinds of evidence (owen)

```screen
# The same pictures, but a different job
table The evidence | Mia | Owen
- @be Behavioral control | @be1 Shown how to do it | @be2 Decides how to do it
- @fi Financial control | @fi1 Paid by the hour | @fi2 Paid a flat fee
- @re The relationship | @re1 No end date | @re2 One project
- (hl@so) @so So Grizzly has | @so An employee | @so A contractor
note @red "A red tent, by a lake, by June 1" ;; That tells Owen what to do, not how
```

The IRS sorts the evidence into three groups. To see them, meet Owen. He shoots the cover of Grizzly's catalog, once a year, and we'll put him next to Mia. [be] The first is behavioral control. [be1] Somebody showed Mia how to do the job. [be2] Owen decides for himself. [fi] Then there's financial control. [fi1] Mia gets paid by the hour, and she can't lose money. [fi2] Owen gets a flat fee, and he pays for his own cameras and lights. If the shoot takes too long, that's his problem. [re] And then there's the relationship. [re1] Mia's job goes on and on. [re2] Owen's ends when the cover's done, and he has other clients. No single fact decides it, but these all point the same way. [so] Owen's a contractor. Now change one fact. [red] Say Grizzly tells him it wants a red tent, by a lake, by June 1. Is he an employee now? No. That's only the result. How he gets there is still up to him. And if you can't tell which one somebody is, either side can ask the IRS to decide, on {Form SS-8|Form S S eight}.

## Microsoft's freelancers (microsoft)

```screen
# What a wrong label cost Microsoft
[left 46]
image team 3:2 w=700
[right]
table |
- @m1 On paper | Contractors, who pay their own taxes
- @m2 At work | The same teams, bosses, and hours
- @m3 The IRS, 1990 | Employees, so taxes were due
- @m4 A court, 1997 | They can join the stock purchase plan
text @flsa Overtime law has a test of its own
```

And getting it wrong can cost more than tax. Around 1990, Microsoft had freelancers [m1] who had signed agreements. The agreements said that they were contractors, and that they'd pay their own taxes. [m2] But they worked on the same teams as Microsoft's employees, for the same supervisors, and the same hours. [m3] The IRS audited, and decided that many of them were employees. So Microsoft should have been withholding tax all along. [m4] Then the workers went to court. If they were employees, what about the employee benefits? In 1997, a federal appeals court said that they could take part in the company's stock purchase plan, going back to when they worked there. [flsa] One warning for the exam. All of this is the test for payroll tax. Minimum wage and overtime use a separate one, which asks if the worker really depends on the business to make a living.

## When the law has already decided (statute)

```screen
# Statutory employees: the test does not matter
cards h=280
- @a1 ![insurance] Life insurance agent ;; Full time
- @a2 ![salesperson] Traveling salesperson ;; Full time, taking orders from businesses
- @a3 ![driver] Delivery driver ;; Food, laundry, or drinks other than milk
- @a4 ![home] Home worker ;; Your materials, made your way
text @a5 The business handles ==@a6 FICA==, but withholds **no income tax**
--- @non
# Statutory nonemployees: always self-employed
cards h=400
- @b1 ![realtor] Licensed real estate agent
- @b2 ![seller] Direct seller ;; In homes, not in a store
text @b3 Paid by the sale, with a written contract that says **not an employee**
```

For a few kinds of work, you don't run the test at all, because Congress already decided. The first group is called statutory employees, and there are four. [a1] Full-time life insurance agents. [a2] Full-time traveling salespeople, who take orders from businesses. [a3] Drivers who deliver food, laundry, or drinks other than milk, on commission. [a4] And people who work at home, with your materials, and make things the way you want them. They have to do the work themselves, and keep doing it, without much of their own money in it, apart from a car or a truck. [a5] For them, the business withholds Social Security and Medicare, and pays its half. [a6] That's FICA. But it doesn't withhold income tax. They get a W-2 with a special box checked, and they deduct their expenses on Schedule C. [non] The second group goes the other way. They're statutory nonemployees, and there are only two. [b1] Licensed real estate agents, [b2] and direct sellers, who sell things in people's homes. [b3] They have to be paid by the sale, not by the hour, and a written contract has to say that they won't be treated as employees. Then they're self-employed, even if the business trains them and tells them when to show up. This is the one place where the contract does matter.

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

## The whole thing on one screen (recap)

```screen
# Who pays what?
recap
- @r1 FICA, 7.65% each | Both sides
- @r2 The 0.9%, over $200,000 | Only the employee
- @r3 FUTA, on the first $7,000 | Only the employer
- @r4 Self-employment tax, 15.3% | Only the contractor
- @r5 Employee or contractor? | Who controls how the work is done
- @r6 Decided by law | Four are employees for FICA, and two never are
```

Here's the whole thing. [r1] Both sides pay FICA. [r2] Only the employee pays the extra 0.9%, [r3] and only the employer pays FUTA. [r4] A contractor pays self-employment tax, and the business pays nothing. [r5] And to know which one you've got, don't read the label. Ask who controls how the work is done. [r6] And for six kinds of work, the law has already answered.

## Where to go next (outro)

So the next time you see a delivery van, or get into somebody's car, ask who controls how that work gets done. Then you'll know who pays the tax. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort out the workers yourself. [next] In the next video, we'll count employees, part-timers and all, to see if a company has to offer health coverage. [date] See you there.
