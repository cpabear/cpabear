---
number: 12.7
title: How bad is // this control problem?
subtitle: Deficiency, significant deficiency, or material weakness
bear: watering-can
voice: Reece
spoken: shine
links: Misstatements and Internal Control Deficiencies: the chapter, practice questions, and simulations
---

## Which one is worse? (hook)

```screen
# A control does not work. __@ti1 How bad is it?__
[left 38]
image bike-shop 1:1 w=500
[right]
list plain
- @ctr A control is a check that __@ctr2 stops mistakes__, // or finds them
- @griz Grizzly Inc. sells __@griz+0.6 mountain bikes__
- @two2 We found __@two2+0.3 two problems__ with its controls
--- @cash
# Which one __@wor is worse__?
cards h=250
- @cash ![new-chest] The cash box was left open ;; __@c15=yellow $1,500 was stolen__
- @ven ![pays-alone] One person adds vendors, // and pays them ;; It has cost __@v0 nothing, so far__
text @sec! The second one: we will __@brd* write to the board__ about it
```

[ctr] A control is a check inside a company that [ctr2] stops mistakes, or finds them. When one doesn't work, the auditor has to decide [ti1] how bad it is. [griz] This is Grizzly Inc. It sells mountain bikes, [two2] and we found two problems there. [cash] There's a box of petty cash, which is money for small things, like stamps. Somebody left it open, and [c15] $1,500 was stolen. [ven] And in the office, one person can add a new vendor, a company that Grizzly buys from, and then pay it. [v0] That hasn't cost Grizzly anything. [wor] So which one is worse? If you go by what it cost, it's the cash box. [sec] But it's the second one that we'll [brd] write to the board about. [title] In this video, we'll go through [levels] the three levels, and [two] the two questions that pick one. We'll see why [could] what could happen counts, and not only what did. Then we'll look at [move] what makes a problem smaller, [combine] what makes it bigger, and [signs] four signs that it's serious. And at the end, [tell] who has to hear about it, and [audit] what it does to our audit.

## Three levels (levels)

```screen
# There are __@ti1 three levels__
svg h=440
<g data-at="l1"><text x="0" y="248" font-weight="500" hl="l1+0.4">Deficiency</text><text class="ax" x="0" y="296">The control does not</text><text class="ax" x="0" y="340">do its job</text></g>
<column data-at="l1" data-fx="rise" x="0" y="370" width="430" height="70" class="gray" />
<g data-at="l2"><text x="520" y="148" font-weight="500" hl="l2+0.4">Significant deficiency</text><text class="ax" x="520" y="196">The board</text><text class="ax" x="520" y="240">should know</text></g>
<column data-at="l2" data-fx="rise" x="520" y="270" width="430" height="170" class="gray" />
<g data-at="l3"><text x="1040" y="38" font-weight="500" hl="l3+0.4*">Material weakness</text><text class="ax" x="1040" y="86">A material error</text><text class="ax" x="1040" y="130">could get through</text></g>
<column data-at="l3" data-fx="rise" x="1040" y="160" width="430" height="280" class="green" />
small @same The same three levels for private and public companies
--- @why
# A control can fail in __@why2 two ways__
[left 38]
image careless 1:1 w=500
[right]
list plain
- @ds __@ds+0.6* The design__ ;; Nobody was ever asked to check, // or the check could never work
- @op __@op+0.6* The operation__ ;; Somebody was asked, and did not do it, // or __@wp the wrong person__ did it
--- @rp
# It only has to be __@rem2 more than remote__
svg h=250
<path d="M0 110H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="rem"><rect x="330" y="90" width="1150" height="40" fill="var(--marker)" /><path d="M330 60V150" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="rp2"><text x="905" y="48" text-anchor="middle" font-weight="500">A reasonable possibility</text></g>
<g data-at="rem"><text x="165" y="196" text-anchor="middle">Remote</text></g>
<text x="1480" y="196" text-anchor="end">Likely</text>
text @rp A material weakness is a __@rp2 reasonable possibility__ that a // __@rp3 material__ error will not be stopped, or found in time
```

There are [ti1] three levels. [l1] At the bottom, there's a deficiency. A control doesn't stop mistakes, or find them in time. [l2] In the middle is a significant deficiency. It's important enough that the board should know. [l3] And at the top is a material weakness. A material error could get through. [same] Private and public companies have the same three. [why] A control can fail in [why2] two ways. [ds] It can be the design: nobody was asked to check, or the check could never work. [op] Or it can be the operation, when somebody was asked and didn't do it, or [wp] the wrong person did, like a clerk who signs for the manager. [rp] Now, look at the top level again. The rules say that there's a [rp2] reasonable possibility that [rp3] a material error gets through. [rem] That sounds like a lot, but it only means [rem2] more than remote. It doesn't have to be likely.

## Two questions (two)

```screen
# First: __@ti1 how large__ could the error be?
svg h=440
<g data-at="mt"><path d="M460 60V430" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="460" y="36" text-anchor="middle">Materiality, $200,000</text></g>
<g data-at="b1"><text x="0" y="122">Petty cash</text><text x="485" y="122" hl="pno=yellow">$1,500</text></g><g data-at="b1" data-fx="fade"><rect x="380" y="86" width="3" height="50" fill="var(--quiet)" /></g>
<g data-at="b2"><text x="0" y="214">Vendors</text></g><g data-at="b2" data-fx="sweep"><bar x="380" y="176" width="960" height="52" class="green" /></g><g data-at="b2"><text x="1360" y="214" hl="so3">$2,400,000</text></g>
<g data-at="b3"><text x="0" y="306">Warranty</text></g><g data-at="b3" data-fx="sweep"><bar x="380" y="268" width="240" height="52" class="green" /></g><g data-at="b3"><text x="640" y="306" hl="so3+0.3">$600,000</text></g>
<g data-at="b4"><text x="0" y="398">A rare lease</text></g><g data-at="b4" data-fx="sweep"><bar x="380" y="360" width="360" height="52" class="green" /></g><g data-at="b4"><text x="760" y="398" hl="so3+0.6">$900,000</text></g>
--- @lk
# Second: __@ti2 how likely__ is it?
table | Why | How likely
- @k1 Petty cash | Cash is __@k1+0.3 easy to take__ | More than remote
- @k2 Vendors | One person __@k2+0.8 does it all__ | More than remote
- @k3 Warranty | An estimate __@k3+0.6 takes judgment__ | More than remote
- @k4 A rare lease | Once in __@k4b ten years__ | __@rmt=yellow* Remote__
small @jdg Nobody can measure this. It is our judgment.
--- @map
# A material weakness needs __@ti3 both__
svg h=500
<g data-at="corner" data-fx="fade"><rect x="760" y="10" width="720" height="215" fill="var(--marker)" fill-opacity="0.6" /></g>
<g data-at="corner"><text x="1460" y="54" text-anchor="end" font-weight="500">Material weakness</text></g>
<path d="M240 10V430H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M240 225H1480M760 10V430" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" />
<text class="ax" x="215" y="44" text-anchor="end">Large</text><text x="215" y="238" text-anchor="end">$200,000</text><text class="ax" x="215" y="430" text-anchor="end">Small</text>
<text class="ax" x="240" y="484">Remote</text><text x="760" y="484" text-anchor="middle">More than remote</text><text class="ax" x="1480" y="484" text-anchor="end">Likely</text>
<g data-at="p1"><circle cx="1290" cy="370" r="15" fill="var(--quiet)" /><text x="1262" y="383" text-anchor="end">Petty cash</text></g>
<g data-at="p2"><circle cx="1290" cy="110" r="15" fill="var(--green)" /><text x="1262" y="123" text-anchor="end">Vendors</text></g>
<g data-at="p3"><circle cx="1060" cy="178" r="15" fill="var(--green)" /><text x="1032" y="191" text-anchor="end">Warranty</text></g>
<g data-at="p4"><circle cx="380" cy="150" r="15" fill="var(--quiet)" /><text x="408" y="163">A rare lease</text></g>
--- @rk
# So __@ti4 what do we call them__?
table | Large? | More than remote? | Level
- @g1 Vendors | Yes | Yes | __@g1+1.0* Material weakness__
- @g1w Warranty | Yes | Yes | __@g1w+0.6* Material weakness__
- @g2 Petty cash | __@g2+0.3=yellow No__ | Yes | Not a material weakness
- @g3 A rare lease | Yes | __@g3+0.3=yellow No__ | Not a material weakness
list plain
- @g4 For those two: __@g4b should the board know__?
- @g5 Petty cash, __@g5+0.7=yellow probably not__. The lease, __@g6+0.3 maybe__
```

To pick a level, start with [ti1] how large the error could be. [mt] At Grizzly, materiality is $200,000. [b1] The petty cash box only holds $1,500. [b2] The payments to vendors were $2,400,000 this year. [b3] There's a warranty estimate of $600,000 that nobody checks. [b4] And there's a rare kind of lease, for about $900,000, that nobody would review. So [so3] three of these could be material, and [pno] the cash box can't. [lk] Then ask [ti2] how likely it is. [jdg] Nobody can measure that, so it's our judgment. [k1] Cash is easy to take. [k2] With the vendors, one person does everything. [k3] An estimate takes judgment, so it's easy to get wrong. [k4] But Grizzly only signs that lease about once in [k4b] ten years, [rmt] so the chance is remote. [map] Now put both answers on a map. It's large at the top, and likely on the right. [corner] A material weakness needs [ti3] both, so it's in this corner. [p1] The cash box is likely, but it's small. [p4] The lease is large, but it's remote. [p2] The vendors are in the corner, [p3] and so is the warranty. [rk] So [ti4] what do we call them? [g1] The vendors have two yeses, so they're a material weakness, [g1w] and so is the warranty. [g2] The cash box isn't one, because it's too small. [g3] And the lease isn't, because it's remote. [g4] To choose between the two lower levels, ask if [g4b] the board should know. [g5] A box with $1,500 in it? Probably not. [g6] The lease? Maybe, because it's large.

## What could happen, not what did (could)

```screen
# "It is __@sma=yellow only $3,000"__
svg h=330
<g data-at="f3" data-fx="fade"><rect x="0" y="10" width="7" height="64" fill="var(--green)" /></g>
<g data-at="f3"><text x="36" y="56"><tspan font-weight="500">$3,000</tspan>: the error we found</text></g>
<g data-at="f6" data-fx="sweep"><bar x="0" y="150" width="1480" height="64" class="gray" /></g>
<g data-at="f6"><text x="0" y="276"><tspan font-weight="500">$600,000</tspan>: the whole estimate, which nobody checks</text></g>
text @nx Ask what __@nx+0.6* could get through__, not only what did
--- @ven2
# A clean test __@ti2=yellow does not fix a control__
[left 38]
image bills 1:1 w=460
[right]
list
- (v@vok) @vok We tested the payments to vendors, // and __@vok2 every one was fine__
- (v@gfs) @gfs That is good news for // __@gfs+0.6 the financial statements__
- (x@brk) @brk The control is __@brk+0.3=yellow* still broken__
--- @cap
# Too low can be __@ti3 worse than too high__
svg h=370
<g data-at="cap" data-fx="sweep"><bar x="0" y="170" width="600" height="70" class="gray" /></g>
<text x="0" y="296">The warranty: $600,000 on the books</text>
<arrow x="0" y="84" width="600" class="gray" way="back" data-at="hi!" />
<g data-at="hi+0.4"><text x="0" y="48">Too high: <tspan font-weight="500">at most $600,000</tspan></text></g>
<arrow x="620" y="167" width="850" class="green" data-at="lo!" />
<g data-at="lo+0.4"><text x="620" y="136">Too low: <tspan font-weight="500">no limit</tspan></text></g>
```

Here's the mistake that people make. [f3] In that warranty estimate, we found one error, for $3,000. [sma] So somebody says that it's only $3,000, and it's a small problem. [f6] But the whole estimate is $600,000, and nobody checks any of it. [nx] So ask what could get through next time, and not only what got through this time. [ven2] It's the same with the vendors. [vok] We tested the payments, and [vok2] every one was fine. [gfs] That's good news for the financial statements. [brk] But the control is [ti2] still broken, so the level doesn't change. [cap] And one more thing about the size. The warranty is a liability, and Grizzly has $600,000 on the books. [hi] Say that the real cost is zero. Then it's $600,000 too high, and it can't get worse than that. [lo] But if it's too low, there's no limit. The real cost could be $1 million, or $3 million. So too low [ti3] can be worse than too high.

## What makes it smaller? (move)

```screen
# A second lock on __@ti1 the same door__
[left 38]
image two-locks 1:1 w=500
[right]
list plain
- @ctl Each month, the controller looks at // __@ctl+1.6 every new vendor__
- @c5 And at every payment __@c5+0.5 over $5,000__
- @cmp That is __@cmp+0.3* a compensating control__
- @tst Test it first. It only counts // if __@tst2 it works__
--- @mp
# Now the vendors __@ti2 leave the corner__
svg h=500
<rect x="760" y="10" width="720" height="215" fill="var(--marker)" fill-opacity="0.6" /><text x="1460" y="54" text-anchor="end" font-weight="500">Material weakness</text>
<path d="M240 10V430H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M240 225H1480M760 10V430" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" />
<text class="ax" x="215" y="44" text-anchor="end">Large</text><text x="215" y="238" text-anchor="end">$200,000</text><text class="ax" x="215" y="430" text-anchor="end">Small</text>
<text class="ax" x="240" y="484">Remote</text><text x="760" y="484" text-anchor="middle">More than remote</text><text class="ax" x="1480" y="484" text-anchor="end">Likely</text>
<circle cx="1290" cy="130" r="15" fill="var(--quiet)" /><text x="1318" y="143">Vendors</text>
<arrow x="600" y="92" width="660" class="green" way="back" data-at="go!" />
<g data-at="land"><circle cx="430" cy="130" r="15" fill="var(--green)" /><text x="430" y="196" text-anchor="middle">After the review</text></g>
text @sd One person still does both jobs: __@sd2* a significant deficiency__
--- @prc
# How much can __@ti3 get past the review__?
svg h=370
<g data-at="p5"><text x="0" y="110">It looks at payments over $5,000</text></g><g data-at="p5" data-fx="sweep"><bar x="0" y="130" width="22" height="60" class="green" /></g>
<g data-at="p30"><text x="0" y="272">What if it were only over $300,000?</text></g><g data-at="p30" data-fx="sweep"><bar x="0" y="292" width="1320" height="60" class="gray" /></g>
<g data-at="pmt"><path d="M880 60V360" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="880" y="36" text-anchor="middle">Materiality, $200,000</text></g>
text @nod Then __@nod+0.4=yellow the vendors stay in the corner__
```

Can anything make a problem smaller? Yes. Go back to the vendors. [ctl] Every month, Grizzly's controller looks at each new vendor, [c5] and at every payment over $5,000. [cmp] That's a compensating control. It's like a second lock on [ti1] the same door. [tst] We test it first, because it only counts if [tst2] it works. [mp] Now look at the map. [go] The review makes it a lot less likely that something big gets past everybody. So the vendors move to the left, and [land] [ti2] leave the corner. [sd] It isn't over, though. One person still does both jobs, and the board should know, so we call it [sd2] a significant deficiency. [prc] And ask how much can [ti3] get past the review. [p5] This one looks at every new vendor, and every payment over $5,000, so not much. [p30] But say it only looked at payments over $300,000. [pmt] Then a wrong one for $250,000 gets through, and that's material. [nod] A review like that wouldn't move the vendors at all.

## What makes it bigger? (combine)

```screen
# Two small holes, __@ti1 in the same place__
[left 38]
image two-fences 1:1 w=500
[right]
list plain
- @h1 Old prices can __@h1+0.8 stay in the system__ ;; By itself, __@h1d a deficiency__
- @h2 Nobody __@h2+0.8 checks the prices__ // after the count ;; By itself, __@h2d a deficiency__
--- @both
# Put them __@ti2 together__
cards h=220
- @both ![price-list] Old prices stay in ;; __@dd1 A deficiency__
- @both+0.6 ![covered-eyes] Nobody checks them ;; __@dd1+0.6 A deficiency__
note @lrg Together: __@cmw* a material weakness__ ;; __@thr=yellow Nothing is left__ to catch a wrong price, // and the inventory is far over materiality
--- @when2
# Judge them together when __@ti3 they share something__
cards h=230
- @sh1 ![warehouse] The same account ;; Like __@sh1+0.6 inventory__
- @sh2 ![scale] The same assertion ;; A claim, like __@sh2b what // the inventory is worth__
- @sh3 ![cabinet-guard] The same component ;; A part of internal control, // like __@sh3b monitoring__
```

And what makes it bigger? Look at Grizzly's inventory. [h1] When a price changes, the old one can stay in the system. [h1d] By itself, that's a deficiency, because somebody could still catch it. [h2] And after the inventory is counted, nobody checks the prices. [h2d] By itself, that's a deficiency, too. But they're two holes [ti1] in the same place. [both] So put them [ti2] together. [dd1] Neither one is serious alone. [lrg] But now a wrong price goes in, and [thr] nothing's left to catch it. And Grizzly has a lot of inventory, so the mistake could be large. Together, they're [cmw] a material weakness. [when2] So judge problems together when [ti3] they share something. [sh1] It can be the same account, like inventory. [sh2] It can be the same assertion, which is a claim that the company makes, like [sh2b] what its inventory is worth. [sh3] Or it can be the same component, or part, of internal control. One is [sh3b] monitoring: checking that the other controls still work.

## Four signs (signs)

```screen
# Four signs of __@ti1 a material weakness__
[left 38]
image boss 1:1 w=500
[right]
list numbers
- @i1 Fraud by __@i1+0.4* senior management__ ;; Of __@any any size__, __@cfo even $500__
- @i2 __@i2+0.6* Old statements restated__ ;; To correct a material error
--- @i3
# And __@ti2 two more__
[left 38]
image board-asleep 1:1 w=500
[right]
list plain
- @i3 3. A material error that __@i3b* we found__, // and the controls would have missed ;; Even if __@fxd the company corrects it__
- @i4 4. A board that __@i4+0.3* is not watching__
[full]
text @sgn These are only signs: you still ask __@sgn2 the two questions__
```

There are also four signs of [ti1] a material weakness. [i1] The first is fraud by senior management, of [any] any size. If the chief financial officer steals [cfo] $500, you can't trust what they approve. [i2] The second is old financial statements that had to be restated, to correct a material error. [i3] And [ti2] two more. The third is a material error that [i3b] we found, and the company's controls would've missed. That's true even if [fxd] the company corrects it. [i4] And the fourth is a board that isn't watching. [sgn] They're only signs, so you still ask [sgn2] the two questions. But you need a very good reason to say no.

## Who hears about it? (tell)

```screen
# The top two levels go to the board __@ti1 in writing__
table | The board | Management
- @w1 Material weakness | __@w1+0.8* In writing__ | @w2 In writing
- @w1 Significant deficiency | __@w1+1.2* In writing__ | @w2 In writing
- @w3 Others that matter | | @w3 __@w3+1.6 In writing, or just say it__
small @gov On the exam, the board is "those charged with governance"
--- @fix2
# Report it, __@fix3 even if it is not new__
[left 38]
image old-folder 1:1 w=460
[right]
list
- (v@fix2) @fix2 It was __@fix2+0.8 already fixed__ this year ;; Report it
- (v@old) @old It is __@old+1.0 left over__ from last year ;; Report it again
--- @when
# The letter is due __@ti2 by May 14__
timeline 0..84 pad=190
- @d1 2 __@d1 March 1__ ;; Report date
- @d2 16 __@d2 March 15__ ;; Report released
- @d3 76 __@d3b* May 14__ ;; Deadline
- @d3 span green 16..76 60 days
list plain
- @bst Best: __@bst+0.6 with the report__, on March 15
- @prv At the latest: __@prv+0.8* 60 days__ after the release
--- @pub
# What if the company __@pub+0.4 is public__?
table The top two levels | Private: the AICPA | Public: the PCAOB
- @pb1 Who gets them | The board // and management | __@pb1+0.6 The audit committee__ // and management
- @pb2 When | Within 60 days // after the release | __@pb2b=yellow* Before__ the report // is issued
--- @sml
# And __@sm1 the smaller ones__?
table | Private | Public, and we audit // the controls, too
- @pb3 Which ones | The ones that matter | __@pb3a All of them__
- @pb4 How | In writing, or just say it | __@pb3b* In writing__
list plain
- @ful Is the audit committee the problem? // Then write to __@ful2* the full board__
--- @let
# What does __@let+0.3 the letter__ say?
[left 38]
image letter 1:1 w=460
[right]
list ticks
- @e1 What __@e1+0.4 the levels__ mean
- @e2 What each problem __@e2+0.4 could lead to__
- @e3 That we give __@e3+0.4=yellow no opinion__ on the controls
- @e4 That it is only for __@e4+0.4 people at Grizzly Inc.__
--- @nev
# One sentence you __@ti4=yellow can never write__
list
- (x@n1) @n1 We found no significant deficiencies ;; It sounds like __@prm=yellow* a promise__ that the controls are fine
- (v@n2) @n2 We found no material weaknesses ;; You __@n2+0.6 may write this one__
```

So who has to hear about it? [w1] The top two levels go to the board, [ti1] in writing. [gov] The exam calls the board "those charged with governance." [w2] Management gets them, too, unless management is the problem. [w3] The smaller ones that matter go to management, and you can just say it. [fix2] And you report it, [fix3] even if it isn't new. If the company has already fixed it, you still report it. [old] And if you reported it last year, and it's still broken, you report it again. [when] And when is it due? [d1] Say that our report is dated March 1, [d2] and we release it on March 15. [bst] It's best to send the letter with it. [prv] But Grizzly is a private company, so we have up to [d3] 60 days after the release. That's [ti2] [d3b] May 14. Don't count from the date on the report. [pub] What if Grizzly were public? Then we'd follow the PCAOB. [pb1] The top two levels go to the audit committee and management, in writing. [pb2] But there, 60 days after is too late. They have to get them [pb2b] before the report is issued. [sml] And what about [sm1] the smaller ones? [pb3] If we audit a public company's controls, too, management gets [pb3a] all of them, [pb4] [pb3b] in writing, and we tell the audit committee that it did. [ful] And what if the audit committee is the problem, because it isn't watching? Then we write to [ful2] the full board. [let] Now, the letter. [e1] It says what the levels mean, [e2] and what each problem could lead to. [e3] It says that we give no opinion on the controls, because that isn't what we were hired for, [e4] and that it's only for people at Grizzly, so not for its bank. [nev] And there's one sentence that you [ti4] can never write. [n1] "We found no significant deficiencies." Somebody could read that as [prm] a promise that the controls are fine. [n2] But you may write that you found no material weaknesses.

## What it does to our audit (audit)

```screen
# If a control is weak, __@ti1 we do more__
[left 38]
image audit 1:1 w=500
[right]
list plain
- @lean We cannot __@lean+0.4=yellow rely on that control__, // so control risk __@crk goes up__
- @s2 __@s2* Bigger__ samples
- @s3 More work __@s3+0.3* near year-end__
- @s4 __@s4* Stronger__ evidence
--- @op1
# And __@ti2 the opinion__?
cards h=230
- @op1 ![report] The financial statements ;; If they are right, // the opinion can be __@op1b* clean__
- @op2 ![locked-files] A public company's controls ;; With one material weakness, // the opinion is __@op2b=yellow* adverse__
```

What does it do to our own audit? If nobody checks the warranty estimate, we can't [lean] rely on a control there. Control risk [crk] goes up, so [ti1] we do more. [s2] We take bigger samples, [s3] we do more of the work near year-end, [s4] and we get stronger evidence. [op1] And [ti2] the opinion? If the financial statements are right in the end, it can still be [op1b] a clean one. [op2] But sometimes we audit a public company's controls, too. Then one material weakness is enough for [op2b] an adverse opinion on the controls, even when the statements are fine.

## The whole thing on one screen (recap)

```screen
# How to rank a control problem
recap
- @r1 :ruler: How large? | Could it be __@z1* material__?
- @r2 :dices: How likely? | Is it __@z2* more than remote__?
- @r3 :eye: What counts | What __@z3* could__ get through, not only what did
- @r4 :lock: Smaller | A second control that __@z4* works__
- @r5 :combine: Bigger | Two problems in __@z5* the same account__
- @r6 :mail: Tell | The top two levels go to the board __@z6* in writing__
```

So here's how to rank a control problem. [r1] Ask how large the error could be, and if that's [z1] material. [r2] Ask how likely it is, and if that's [z2] more than remote. Two yeses make a material weakness. [r3] Look at what [z3] could get through, and not only at what did. [r4] A second control that really [z4] works makes it smaller. [r5] Another problem in [z5] the same account makes it bigger. [r6] And the top two levels go to the board, [z6] in writing.

## Where to go next (outro)

[links] So don't rank a control problem by what it cost. Rank it by what it could let through. [next] In the next video, we'll tell the client about it, in a letter that has rules of its own. [date] Sleep on this one first, if it's late.
