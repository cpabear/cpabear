---
number: 5.1
title: Employee or contractor, // and who pays the payroll tax
subtitle: The same pay, taxed two ways
bear: camera
voice: Rob
spoken: shine
years: as recorded
---

## Two ways to work for a business (hook)

```screen
# The tax law puts workers in __@ti1 two groups__
cards h=320
- @emp ![mia] __@emp+0.2 Employee__ ;; The business // __@h1* controls how__ the work is done
- @con ![owen] __@con+0.2 Independent contractor__ ;; __@h0 Runs a business__, // and promises __@h2* a result__
--- @matters
# It matters because of __@ti2 the payroll taxes__
table What the business does | Employee | Contractor
- @held Withholds tax from the pay | @held __@held+0.3* Yes__ | @nei __@nei+0.3=yellow No__
- @adds Adds some tax of its own | @adds __@adds+0.3* Yes__ | @nei __@nei+0.3=yellow No__
--- @uber
# One word matters a lot to __@ti3 Uber__
logo uber
[left 38]
image car 10:9 w=470
[right]
big @treat It treats its drivers // as __@treat+0.8 contractors__
text @quote "Our business would be __@adv=line adversely affected__ if Drivers were classified as __@h3=line employees__, workers or quasi-employees."
small @ar Uber's __@ar Form 10-K for 2025__
```

When somebody works for a business, the tax law puts them in one of [ti1] two groups. [emp] An employee works [h1] under the business's control: when, where, and how. [con] An independent contractor [h0] runs a business of their own, and promises [h2] a result. [matters] It matters because of [ti2] the payroll taxes. For an employee, the business [held] withholds tax from the pay, [adds] and adds some tax of its own. For a contractor, [nei] it does neither. [uber] That's why companies fight over it. Take [ti3] Uber. [treat] It treats its drivers as contractors. And in its [ar] annual report for 2025, it tells investors, [quote] quote, "Our business would be [adv] adversely affected if Drivers were classified as [h3] employees, workers or quasi-employees." [title] In this video, we'll see [hundred four ceo] who pays each tax, and then [facts owen] how the IRS decides who's an employee. We'll look at two famous cases, [fedex] FedEx and [microsoft] Microsoft, and at [statute] the workers that the law decides for us.

## Where $100 of pay goes (hundred)

```screen
# Start with one worker, and $100 of her pay
[left 38]
image mia 1:1 w=500 | @mi Mia
[right]
list plain
- @mi __@pot Takes pictures__ of tents // for Grizzly Inc.
- @sixty Earns __@s60 $60,000__ a year
- @just We will follow just __@just+0.6 $100__ of it
--- @e1
# What happens to $100 of Mia's pay?
svg h=640
<g data-at="e1"><text x="0" y="32" font-weight="500" hl="n1">As an employee</text></g>
<g data-at="e1" data-fx="sweep"><bar x="0" y="74" width="1320" class="gray" /></g>
<g data-at="e1+0.4"><text x="0" y="212">Mia keeps $92.35</text><text class="ax" x="0" y="264">Before income tax</text></g>
<pointer from="318 200" to="420 162" class="gray" data-at="e1+0.6" bend="0.24" />
<g data-at="e2" data-fx="fade"><bar x="1337" y="74" width="107" class="dark" /></g>
<g data-at="e2+0.3"><text x="1270" y="212" text-anchor="end" hl="p1">Mia pays $7.65</text></g>
<pointer from="1290 200" to="1391 162" class="dark" data-at="e2+0.5" bend="0.24" />
<g data-at="ssm"><text class="ax" x="1157" y="264" text-anchor="end">For Social Security and Medicare</text></g><g data-at="fica"><text class="ax" x="1270" y="264" text-anchor="end" hl="fica+0.5">(FICA)</text></g>
<g data-at="e3" data-fx="fade"><bar x="1473" y="74" width="107" class="green" /></g>
<g data-at="e3+0.3"><text x="1400" y="32" text-anchor="end" hl="p2">Grizzly Inc. adds $7.65</text></g>
<pointer from="1424 20" to="1527 62" class="green" data-at="e3+0.5" bend="-0.3" />
<g data-at="c1"><text x="0" y="400" font-weight="500" hl="n2">As a contractor</text></g>
<g data-at="c1" data-fx="sweep"><bar x="0" y="442" width="1224" class="gray" /></g>
<g data-at="c1+0.4"><text x="0" y="580">Mia keeps $85.87</text><text class="ax" x="0" y="632">Before income tax</text></g>
<pointer from="318 568" to="420 530" class="gray" data-at="c1+0.6" bend="0.24" />
<g data-at="c3" data-fx="fade"><bar x="1473" y="442" width="107" class="hatch" /></g>
<g data-at="c3+0.3"><text x="1400" y="400" text-anchor="end" hl="p3">Grizzly Inc. adds $0</text></g>
<pointer from="1424 388" to="1527 430" class="gray" data-at="c3+0.5" bend="-0.3" />
<g data-at="c2" data-fx="fade"><bar x="1241" y="442" width="203" class="dark" /></g>
<g data-at="c2+0.3"><text x="1222" y="580" text-anchor="end" hl="p4">Mia pays $14.13</text></g>
<pointer from="1242 568" to="1343 530" class="dark" data-at="c2+0.5" bend="0.24" />
<g data-at="setax"><text class="ax" x="1222" y="632" text-anchor="end" hl="setax+0.3">Both halves, as self-employment tax</text></g>
--- @half
# The rate is __@r15 15.3%__, but not on all of it
stack @h1 max=100 The __@whl $100__ that Mia earns
- @h2 gray 92.35 __@p5 $92.35__ ;; Taxed at 15.3%
- @h6 (hatch) 7.65 $7.65 ;; __@p6=yellow Left out__
text @both An employee pays __@nth=yellow no tax__ on that half, so __@both2 Mia does not, either__
eq @h3 $92.35 × __@p8 15.3%__ | @h4 = ((@p7 **$14.13**))
text @h5 She deducts __@h7 half__ when she figures her adjusted gross income
```

Let's start with the money. [mi] Mia [pot] takes pictures of tents for Grizzly Inc., which sells camping gear, [sixty] and it pays her [s60] $60,000 a year. [just] Follow just $100 of that. [e1] Say she's [n1] an employee. Before she ever sees the money, [e2] Grizzly takes out [p1] $7.65, [ssm] for Social Security and Medicare. That's her share, [fica] and it's called FICA. [e3] Then Grizzly adds [p2] $7.65 of its own, on top of the $100. So each side pays half. [c1] Now make her [n2] a contractor. Nobody takes anything out of her pay, [c3] and Grizzly [p3] adds nothing. [c2] So Mia pays both halves herself, [setax] as self-employment tax. If she has no expenses, it comes to [p4] $14.13. Why isn't it exactly double? [half] The rate is double. It's [r15] 15.3%. [h1] But you don't use [whl] the whole $100. [h2] You use [p5] 92.35% of it. [h6] The rest gets [p6] left out, to stand in for the employer's half. [both] An employee [nth] doesn't pay this tax on the employer's half, [both2] so Mia doesn't, either. [h3] Take [p8] 15.3% of what's left, [h4] and that's [p7] $14.13. [h5] Then she gets one more break. She can deduct [h7] half of the tax when she figures her adjusted gross income.

## Four taxes, and who pays each one (four)

```screen
# __@ti1 Two of these taxes are shared__, and __@ti2 two are not__
svg h=626
<g data-at="ss"><text x="0" y="36" font-weight="500">Social Security</text><text class="ax" x="0" y="80" hl="f1">6.2% from each side</text></g>
<g data-at="ss" data-fx="sweep"><bar x="602" y="0" width="694" height="52" class="gray" /></g><g data-at="ss+0.4"><text x="602" y="96" hl="s1">The first $184,500, in 2026</text></g>
<g data-at="med"><text x="0" y="198" font-weight="500">Medicare</text><text class="ax" x="0" y="242" hl="f2">1.45% from each side</text></g>
<g data-at="med" data-fx="sweep"><bar x="602" y="162" width="978" height="52" class="gray" /></g><g data-at="med+0.4"><text x="602" y="258" hl="s2">Every dollar</text></g>
<g data-at="ext"><text x="0" y="360" font-weight="500">Additional Medicare</text></g><g data-at="exr"><text class="ax" x="0" y="404" hl="s4=yellow">0.9% from the employee only</text></g>
<g data-at="ext" data-fx="sweep"><bar x="1354" y="324" width="226" height="52" class="green" /></g><g data-at="ext+0.4"><text x="1580" y="420" text-anchor="end" hl="s3">Over $200,000</text></g>
<g data-at="fut"><text x="0" y="522" font-weight="500" hl="ftx">FUTA</text><text class="ax" x="0" y="566" hl="unm">Federal Unemployment Tax Act</text><text class="ax" x="0" y="610" hl="eon">0.6% from the employer only</text></g>
<g data-at="fut" data-fx="sweep"><bar x="602" y="486" width="26" height="52" class="green" /></g><g data-at="fut+0.4"><text x="602" y="582">The first $7,000</text></g>
--- @frate
# FUTA is usually 0.6%
table On __@s5* the first $7,000__ of a worker's wages | Rate
- @frate The federal rate | ((@six=black 6.0%))
- @crd Less __@crd+0.4 a credit for state unemployment tax__ | (5.4%)
- (total) @fur What Grizzly Inc. pays | ((@s6 0.6%))
text @non Nothing comes out of __@mpy Mia's pay__
--- @year
# Mia costs __@s7 $4,632 more__ as an employee
table Grizzly Inc.'s cost for the year | Employee | Contractor
- @y1 Mia's pay | ((@y60 $60,000)) | $60,000
- @y2 Its share of FICA, 7.65% | ((@s8 4,590)) | 0
- @y3 FUTA, 0.6% of $7,000 | ((@s9 42)) | 0
- (total) @y4 __@y4+0.15=arrow Total__ | ((@tha $64,632)) | ((@tha+0.4=black $60,000))
--- @tip
# Tips and overtime still owe __@ti3* FICA__
[left 38]
image overtime 1:1 w=460
[right]
big @obb Under __@obb2 OBBBA__ (2025 to 2028)
list plain
- @inc Income tax gets // __@inc2* a new deduction__
- @fic __@fic2=yellow* FICA still applies__ to qualified // tips and overtime
```

Now the four taxes, where each starts and stops. [ss] Social Security is [f1] 6.2% each, up to a limit: for 2026, [s1] the first $184,500. [med] Medicare is [f2] 1.45% each, and [s2] never stops. Together, [ti1] that's 7.65%. [ext] [ti2] The other two aren't shared. Over [s3] $200,000, another 0.9% Medicare tax comes [exr] [s4] only from the employee. Grizzly withholds it, without matching it. [fut] The last is [eon] only Grizzly's: [ftx] FUTA, for [unm] unemployment. [frate] It's [six] 6% on the first [s5] $7,000, minus [crd] a state credit, usually [fur] [s6] 0.6%. [non] Nothing leaves [mpy] Mia's pay. [year] So Grizzly's year: [y1] Mia's [y60] $60,000, [y2] FICA of [s8] $4,590, [y3] FUTA of [s9] $42. [y4] That's [s7] $4,632 more [tha] than a contractor. [tip] One trap under [obb] [obb2] {OBBBA|O B B B A}: [inc] qualified tips and overtime get [inc2] an income tax deduction, [fic] but they [ti3] [fic2] still owe FICA.

## A salary above the limits (ceo)

```screen
# Now a salary __@ti1 above the limits__
[left 38]
image boss 1:1 w=500
[right]
big @pay The CEO of Grizzly Inc.
list plain
- @pay Earns __@p220 $220,000__ in 2026
- @much What does Grizzly Inc. pay // in __@much+0.6 payroll tax__ on it?
--- @w0
# What Grizzly Inc. pays on its CEO's $220,000
table Grizzly Inc. pays | On wages of | Tax
- @w1 Social Security, __@p62 6.2%__ | ((@w1a $184,500)) | $11,439
- @w2 Medicare, __@p14 1.45%__ | ((@w2a 220,000)) | 3,190
- @w3 FUTA, 0.6% | 7,000 | ((@w3a 42))
- (total) @w4 Grizzly Inc.'s tax | | ((@w4a $14,671))
note @w5 The __@w5a=yellow* extra 0.9%__ is not here ;; It is $180, on __@l20 the last $20,000__, and __@w6 it comes out of the CEO's own pay__.
```

Now try bigger numbers, where [ti1] the limits matter. [pay] Grizzly's CEO earns [p220] $220,000 in 2026. [much] How much payroll tax does Grizzly pay on that one salary? [w0] Take the taxes one at a time. [w1] Social Security stops at the limit, so it's [p62] 6.2% of [w1a] $184,500. [w2] Medicare doesn't stop, so it's [p14] 1.45% of all [w2a] $220,000. [w3] And FUTA is the same [w3a] $42. [w4] That's [w4a] $14,671. [w5] The mistake here is to add [w5a] the 0.9%. [l20] The wages did pass $200,000, but that part is the CEO's, and [w6] it comes out of the paycheck.

## Who controls how the work is done (facts)

```screen
# The contract __@ti1=yellow does not decide it__
[left 48]
doc Agreement ;; Grizzly Inc. and Mia
- @doc Work | Photographs
- @doc Pay | $30 an hour
- @doc Status | __@lab=line Contractor__
[right]
cap @real What __@g0* really happens__
list
- @f1 She works __@g1 9 to 5__, // in Grizzly Inc.'s studio
- @f2 The company __@g2 taught her how__ // to light a tent
- @f3 She uses __@g3 its cameras__
- @f4 There is __@g4 no end date__
--- @q
# __@ti2 One question__ decides it
[left 38]
image mia 1:1 w=500
[right]
big @q Who has the right to control // __@how how__ the work gets done?
list plain
- @notw Not only what gets done, but __@hw2 how__
- @her Here, it is __@her+0.2 Grizzly Inc.__
- @so4 So Mia is __@so4+0.2 an employee__, // no matter what she signed
```

So the label is worth money. Which one is Mia? [doc] Grizzly says that's easy. Just read her agreement. It says she's [lab] a contractor. But a label [ti1] doesn't settle it. [real] The IRS wants to know what [g0] really happens. [f1] Mia works from [g1] 9 to 5, in Grizzly's studio. [f2] Grizzly [g2] taught her how to light a tent, its own way. [f3] She uses [g3] its cameras. [f4] And the job has [g4] no end date. [q] So here's [ti2] the question to ask. Who has the right to control [how] how the work gets done? [notw] Not only what gets done, but [hw2] how. [her] Here, it's Grizzly. [so4] So Mia's an employee, no matter what she signed.

## The FedEx drivers (fedex)

```screen
# FedEx Ground: contractors __@ti1 on paper__
logo fedex
[left 38]
image van 4:3 w=520
[right]
big @drv About __@n23 2,300 full-time drivers__ // in California, 2000 to 2007
list plain
- @call They were __@call+0.4* called contractors__
- @agr And on paper, nobody could set // __@d8 their hours__, or their route
--- @s1
# But FedEx controlled how they worked
logo fedex
buckets h=190
- @s1 ![packages] The packages
  - @d9 __@d9 Which ones__ to deliver
  - @d1 On __@d1 which days__
  - @d2 And at __@d2 what times__
- @s2 ![uniform] The look
  - @s2 A __@d3 white truck__
  - @d4 __@d4 A uniform__
  - @shv A clean shave
  - @d5 __@d5 Neat hair__
- @s3 ![longday] The day
  - @s3 A load that fills // __@d6 9.5 to 11 hours__
--- @hold
# __@ti2 The court__ looked past the label
logo fedex
[left 38]
image gavel 1:1 w=470
[right]
big @hold2 In 2014: __@hold2+0.6* employees__
list plain
- @cal It used __@cal+0.4 California's test__, // not the IRS's
- @same But both ask who can control // __@same2 how the work is done__
--- @dog
# A label does not change what it is
[left 38]
image dog 1:1 w=470
[right]
big @tail "Calling a dog's tail a leg // __@dnm=line does not make it a leg__."
small @dog Credited to __@lin Abraham Lincoln__, // and quoted by one of the judges
```

That happened to a company you know. [drv] FedEx Ground had about [n23] 2,300 full-time drivers in California [call] who were called contractors. [agr] Their agreement [ti1] said so, and it said that nobody at FedEx could set [d8] their hours, or tell them what route to take. [s1] But FedEx told them [d9] which packages to deliver, [d1] on which days, and [d2] at what times. [s2] The truck had to be a particular [d3] shade of white. The driver had to [d4] wear a uniform, and be [shv] clean shaven, with [d5] hair that was neat and trimmed. [s3] And the loads were planned to fill [d6] nine and a half to eleven hours a day. [hold] In 2014, [ti2] a federal appeals court looked at all that, [hold2] and said that the drivers were employees. [cal] It used California's test, not the IRS's. [same] But both ask the same question: who has the right to control [same2] how the work is done? [dog] One of the judges quoted a line that's credited to [lin] Abraham Lincoln. [tail] Calling a dog's tail a leg [dnm] doesn't make it a leg.

## The three kinds of evidence (owen)

```screen
# __@ti1 Meet Owen__, who also takes pictures
[left 38]
image owen 1:1 w=480 | @ow Owen
[right]
list plain
- @cov He shoots __@cvr the cover__ // of Grizzly Inc.'s catalog
- @once Just __@once+0.2 once a year__
- @next Three kinds of evidence will tell // __@nxm him and Mia__ apart
--- @be
# The same pictures, but a different job
table The evidence | Mia | Owen
- @be __@bhc* Behavioral control__ | @be1 __@i7 Shown how__ to do it | @be2 __@i8 Decides how__ to do it
- @fi __@fnc* Financial control__ | @fi1 Paid __@i1 by the hour__ | @fi2 Paid __@i2 a flat fee__, // and buys __@ocl his own cameras__
- @re __@rls* The relationship__ | @re1 __@i3 No end date__ | @re2 __@i4 One project__, // and __@otc other clients__
- @so __@so=arrow So Grizzly Inc. has__ | @so An employee | @so __@so+0.3 A contractor__
--- @red
# Now __@ti2 change one fact__
big @i0 "__@i0=line A red tent, by a lake, by June 1__"
buckets h=170
- @i5 ![redtent] What Grizzly Inc. gets
  - @i5 That is __@i5+0.3* only the result__
- @i6 ![owen] How Owen gets there
  - @i6 That is __@i6+0.3 still up to him__
text @ss8 Not sure which one somebody is? __@irs Ask the IRS__, on __@form Form SS-8__.
```

The IRS sorts the evidence into three groups. To see them, [ow] [ti1] meet Owen. [cov] He shoots [cvr] the cover of Grizzly's catalog, [once] once a year, [next] and we'll put him [nxm] next to Mia. [be] The first is [bhc] behavioral control. [be1] Somebody [i7] showed Mia how to do the job. [be2] Owen [i8] decides for himself. [fi] Then there's [fnc] financial control. [fi1] Mia gets paid [i1] by the hour, and she can't lose money. [fi2] Owen gets [i2] a flat fee, and he pays for [ocl] his own cameras and lights. If the shoot takes too long, that's his problem. [re] And then there's [rls] the relationship. [re1] Mia's job [i3] goes on and on. [re2] Owen's [i4] ends when the cover's done, and he has [otc] other clients. No single fact decides it, but these all point the same way. [so] Owen's a contractor. [red] Now [ti2] change one fact. Say Grizzly tells him it wants [i0] a red tent, by a lake, by June 1. Is he an employee now? No. That's [i5] only the result. [i6] How he gets there is still up to him. [ss8] And if you can't tell which one somebody is, either side can [irs] ask the IRS to decide, on [form] {Form SS-8|Form S S eight}.

## Microsoft's freelancers (microsoft)

```screen
# Microsoft's freelancers, __@ti1 around 1990__
logo microsoft
[left 38]
image team 3:2 w=520
[right]
big @m1 On paper: __@c2f contractors__
list plain
- @owntax They would pay __@oto their own taxes__
- @m2 But they were on the __@c2a same teams__, // and worked the __@c2b same hours__
--- @m3
# The wrong label cost more than tax
logo microsoft
buckets h=230
- @m3 ![audit] __@m3+0.2 The IRS audit__
  - @emp4 Many of them were __@c2c* employees__
  - @wh So Microsoft should // have __@wht withheld tax__
- @m4 ![courthouse] __@m4+0.9 The court, in 1997__
  - @ben Then what about // __@ebf the employee benefits__?
  - @spp They could join // the __@c2d stock purchase plan__
--- @flsa
# Overtime law has __@ti3 a test of its own__
buckets h=230
- @pt ![boss] __@pt+1.3 For payroll tax__
  - @pt Who controls how the work is done?
- @mw ![overtime] __@mw For minimum wage // and overtime__
  - @dep Does the worker depend on // the business __@dep2 to make a living__?
```

And getting it wrong can cost more than tax. [ti1] Around {1990|nineteen ninety}, Microsoft had freelancers [m1] who had signed agreements. The agreements said that they were [c2f] contractors, [owntax] and that they'd pay [oto] their own taxes. [m2] But they worked on the [c2a] same teams as Microsoft's employees, for the same supervisors, and the [c2b] same hours. [m3] The IRS audited, and decided that [emp4] many of them were [c2c] employees. [wh] So Microsoft should have been [wht] withholding tax all along. [m4] Then the workers went to court. [ben] If they were employees, what about [ebf] the employee benefits? [spp] In {1997|nineteen ninety-seven}, a federal appeals court said that they could take part in the company's [c2d] stock purchase plan, going back to when they worked there. [flsa] One warning for the exam. [pt] All of this is the test for payroll tax. [mw] Minimum wage and overtime use [ti3] a separate one, which asks [dep] if the worker really depends on the business [dep2] to make a living.

## When the law has already decided (statute)

```screen
# Sometimes there is __@ti1 no test to run__
[left 38]
image gavel 1:1 w=470
[right]
big @cong Congress __@ald already decided__
list plain
- @first The first group: // __@first+0.8* statutory employees__
- @four There are __@four+0.3 four kinds__
--- @a1
# Statutory employees: the test does not matter
cards h=230
- @a1 ![insurance] __@lia Life insurance // agent__ ;; Full time
- @a2 ![salesperson] __@tsp Traveling // salesperson__ ;; Full time, with // orders from // businesses
- @a3 ![driver] __@a3+0.2 Delivery driver__ ;; Food, laundry, or drinks __@mlk=yellow* other than milk__
- @a4 ![home] __@whm Home worker__ ;; Your materials, made __@l6 your way__
--- @own
# Four jobs, and one set of rules
buckets h=200
- @own ![driver] The worker
  - @own Does the work __@own+0.8 in person__
  - @keep And __@keep+0.2 keeps doing it__
  - @mon With __@mon+0.2 little of their own money__ in it, // apart from a car or a truck
- @a5 ![boss] The business
  - @a5 Handles __@a6* FICA__, both halves
  - @l1 Withholds __@l1=yellow no income tax__
--- @box
# Part employee, part contractor
cards h=300
- @box ![w2] __@box+0.4 A W-2__ ;; With __@spb a special box__ checked
- @sc ![receipts] __@sc+1.6 Schedule C__ ;; Where they __@sc+0.4 deduct their expenses__
--- @non
# __@ti2 Statutory nonemployees__: always self-employed
cards h=320
- @b1 ![realtor] __@b1+0.3 Licensed real estate agent__
- @b2 ![seller] __@b2+0.4 Direct seller__ ;; __@l7 In homes__, not in a store
--- @b3
# This time, the contract does matter
[left 38]
image contract 1:1 w=460
[right]
list numbers
- @l2 Pay __@l2+0.2* by the sale__, not by the hour
- @l3 A __@l3+0.2* written__ __@cdm contract__ that says // __@l4* not an employee__
text @self Then they are __@self+0.6 self-employed__, // __@tr even if the business trains them__
```

For a few kinds of work, you [ti1] don't run the test at all, [cong] because Congress [ald] already decided. [first] The first group is called statutory employees, [four] and there are four. [a1] Full-time [lia] life insurance agents. [a2] Full-time [tsp] traveling salespeople, who take orders from businesses. [a3] Drivers who deliver food, laundry, or drinks [mlk] other than milk, on commission. [a4] And people who [whm] work at home, with your materials, and make things [l6] the way you want them. [own] They have to do the work themselves, [keep] and keep doing it, [mon] without much of their own money in it, apart from a car or a truck. [a5] For them, the business withholds Social Security and Medicare, and pays its half. That's [a6] FICA. [l1] But it doesn't withhold income tax. [box] They get a W-2 with [spb] a special box checked, [sc] and they deduct their expenses on Schedule C. [non] The second group goes the other way. They're [ti2] statutory nonemployees, and there are only two. [b1] Licensed real estate agents, [b2] and direct sellers, who sell things [l7] in people's homes. [b3] They have to be paid [l2] by the sale, not by the hour, [l3] and a written contract has to say that they [l4] won't be treated as employees. [self] Then they're self-employed, [tr] even if the business trains them and tells them when to show up. This is the one place where [cdm] the contract does matter.

## What Grizzly Inc. has to do (duties)

```screen
# Two workers, and __@ti1 two sets of paperwork__
buckets h=210
- @e ![mia] For Mia, an employee
  - @e1 Withhold __@t1 income tax and FICA__
  - @e2 Pay __@t2 its share of FICA__, and FUTA
  - @e3 Give her a __@t3* Form W-2__
- @c ![owen] For Owen, a contractor
  - @c1 Withhold __@t4 nothing__
  - @c2 Pay __@t5 no payroll tax__
  - @c3 Report it on __@t6* Form 1099-NEC__, // from __@lim* $2,000__ up, not __@old=yellow $600__
--- @w
# What if Grizzly Inc. __@w+0.6 treats Mia like Owen__?
[left 38]
image audit 1:1 w=460
[right]
big @omt It can owe // __@omt+0.2 all the missed tax__
list plain
- @omt What it should have withheld
- @pai What it __@pai should have paid__
- @l5 And __@l5=yellow penalties and interest__
--- @tfr
# Willfully keep the tax? __@ti2=yellow* 100% personal penalty__
[left 38]
image gavel 1:1 w=460
[right]
big @trp Trust Fund Recovery Penalty
list plain
- @rsp Hits __@rsp2* responsible officers__ // who willfully fail to pay
- @wit Equals 100% of __@wit2* withheld income // tax and employee FICA__
```

That decides [ti1] Grizzly's paperwork. [e] For Mia, [e1] withhold [t1] income tax and FICA, [e2] pay [t2] employer FICA and FUTA, [e3] and issue [t3] Form W-2. [c] For Owen, [c1] withhold [t4] nothing, [c2] pay [t5] no payroll tax, [c3] and file [t6] Form {1099-NEC|ten ninety-nine N E C} if paid [lim] $2,000 or more in 2026, up from [old] $600. [w] Treat Mia like Owen? Grizzly owes [omt] all missed withholdings [pai] and taxes, plus [l5] penalties and interest. [tfr] Worse, under the [trp] Trust Fund Recovery Penalty, [rsp] [rsp2] responsible officers who willfully fail to remit withheld taxes face [ti2] 100% personal liability. [wit] That hits [wit2] withheld income tax and employee FICA, not employer taxes.

## The whole thing on one screen (recap)

```screen
# Who pays what?
recap
- @r1 :users: FICA, 7.65% each | __@r1+0.3* Both sides__
- @r2 :circle-plus: The 0.9%, over $200,000 | Only the __@r2+0.4* employee__
- @r3 :umbrella: FUTA, on the first $7,000 | Only the __@r3+0.4* employer__
- @r4 :wallet: Self-employment tax, 15.3% | Only the __@r4+0.4* contractor__
- @r5 :scale: Employee or contractor? | Who __@z5* controls how__ // the work is done
- @r6 :landmark: Decided by law | __@r6+0.4 Four are employees__ for FICA, // and two never are
```

Here's the whole thing. [r1] Both sides pay FICA. [r2] Only the employee pays the extra 0.9%, [r3] and only the employer pays FUTA. [r4] A contractor pays self-employment tax, and the business pays nothing. [r5] And to know which one you've got, don't read the label. Ask who [z5] controls how the work is done. [r6] And for six kinds of work, the law has already answered.

## Where to go next (outro)

So the next time you see a delivery van, or get into somebody's car, ask who controls how that work gets done. Then you'll know who pays the tax. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort out the workers yourself. [next] In the next video, we'll count employees, part-timers and all, to see if a company has to offer health coverage. [date] See you there.
