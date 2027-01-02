---
number: 5.2
title: Inherent risk: // place it on the spectrum
subtitle: How easily could this number be wrong?
bear: painting
voice: Tegan
spoken: shine
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## What inherent risk is (hook)

```screen
# Some numbers are __@ti1 easier to get wrong__
[left 38]
image calculator-tape 1:1 w=460
[right]
big Inherent risk
list plain
- @how How easily a number // could be __@b1* wrong, by enough to matter__
- @bef __@bef+0.4* Before__ you think about // the company's controls
--- @scale
# Put each number __@ti2 on a scale__
svg h=440
<bar x="0" y="226" width="1580" height="48" class="gray" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g data-at="lo"><picture name="cash" x="190" y="212" width="225" height="210" /><text x="190" y="336" text-anchor="middle" hl="lo+0.3">Hard to get wrong</text></g>
<g data-at="hi"><picture name="vague" x="1390" y="212" width="225" height="210" /><text x="1390" y="336" text-anchor="middle" hl="hi+0.3">Easy to get wrong</text></g>
<text x="790" y="140" text-anchor="middle" data-at="work" hl="work+0.5">More risk, more audit work</text>
--- @nv
# __@ask Which one__ is easier to get wrong?
logo nvidia
cards h=170
- @cash ![bank] Cash ;; __@cash+0.3 $10.6 billion__ ;; @bk __@bk A bank can tell you__
- @inv ![chip] Inventory ;; __@inv+0.3 $21.4 billion__ ;; @chip It depends on // __@chip+0.8* what people will buy__
text @siz It is __@siz+0.3 not only about size__
small NVIDIA's balance sheet, January 25, 2026
```

Inherent risk is [ti1] how easily [how] a number in the statements could be [b1] wrong, by enough to matter, [bef] before you think about the company's controls. [scale] You put each number [ti2] on a scale, [lo] from hard to get wrong, [hi] to easy to get wrong. And the higher it sits, [work] the more work it gets. [nv] Here are two numbers from NVIDIA's balance sheet, in January 2026. It had [cash] $10.6 billion of cash, [inv] and $21.4 billion of inventory. [ask] Which one is easier to get wrong? [bk] A bank can tell you about the cash. [chip] But what the inventory is worth depends on what people will still want to buy, and nobody can look that up. So [siz] it isn't only about which number is bigger. [title] In this video, we'll see [before] what counts and what doesn't, [factors] the five things that make a number harder to get right, and we'll put [low huge war] five accounts of one company on the scale. [nvidia] You'll place NVIDIA yourself. Then we'll see [sig work] what happens at the top, and [stand] how to check that you didn't miss one.

## Before any controls (before)

```screen
# One company, __@ti1 one number__ at a time
[left 38]
image bike-shop 1:1 w=480
[right]
big Koala Inc.
list plain
- @sells It sells __@sells+0.3 electric bikes__
- @priv It is __@priv+0.3 not a public company__
- @mat A mistake of __@mat1* $1 million__ matters
--- @three
# __@q1 "Three people__ check that number"
[left 38]
image team 5:4 w=500
[right]
table tight That is a control |
- @irn Inherent risk | __@no=yellow* Does not count__
- @crn Control risk | Can help, __@crt* if we test it__
text @alone Look at the number __@alone+0.4 by itself__
--- @sp
# The AICPA's __@ti2 spectrum of inherent risk__
svg h=440
<bar x="0" y="226" width="1580" height="48" class="gray" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g data-at="lik"><icon name="dices" x="500" y="66" size="72" /><text x="500" y="176" text-anchor="middle" hl="lik+0.4">How likely is a mistake?</text></g>
<g data-at="big"><icon name="maximize-2" x="1080" y="66" size="72" /><text x="1080" y="176" text-anchor="middle" hl="big+0.4">How big could it be?</text></g>
<text x="790" y="336" text-anchor="middle" data-at="tog" hl="tog+0.3">Both questions, together</text>
```

Koala Inc. [sells] sells electric bikes, and we're its auditors. [priv] It isn't a public company. And in this audit, a mistake of [mat] about [mat1] $1 million is big enough to matter. We'll take [ti1] one number at a time. [three] The CFO points at one of them, and says that [q1] three people check it every month. So is its inherent risk low? [irn] No, that [no] doesn't count here, because it's a control. [crn] It can help with control risk, [crt] if we test it. [alone] For inherent risk, you look at the number by itself, as if nobody checked it. [sp] The AICPA calls the scale the [ti2] spectrum of inherent risk. To find a place on it, you ask two questions. [lik] How likely is a mistake? [big] And if there is one, how big could it be? [tog] You answer them together.

## Five things to look for (factors)

```screen
# __@ti1 Five things__ make a mistake more likely
cards h=145
- @f1 ![puzzles] __@f1+0.1* Complexity__ ;; __@x1 A derivative__
- @f2 ![signpost] __@f2+0.1* Subjectivity__ ;; __@x2 A fair value__
- @f3 ![system-setup] __@f3+0.1* Change__ ;; __@x3 A new system__
- @f4 ![vague] __@f4+0.1* Uncertainty__ ;; __@x4 A lawsuit__
- @f5 ![laptop-thief] __@f5+0.1* Bias or fraud__ ;; __@x5 A bonus, a theft__
```

How do you know if a mistake is likely? There are [ti1] five things to look for, called the inherent risk factors. [f1] Complexity: is the number hard to work out, like [x1] the value of a derivative? [f2] Subjectivity: does somebody have to use judgment, like [x2] for a fair value? [f3] Change: is something new this year, like [x3] a system, an accounting rule, or a company that they bought? [f4] Uncertainty: is it something that nobody can know yet, like [x4] how a lawsuit will end? [f5] And bias or fraud: does somebody gain from a wrong number? [x5] That could be a bonus that depends on profit, or something that's easy to steal.

## Two at the low end, one in the middle (low)

```screen
# Insurance: __@ti1 one bill__
[left 57]
doc Insurance bill ;; Koala Inc.
- @l1 Prepaid insurance (for Year 3) |
- @l2 Premium, paid in full | ((@l3 $1,200,000))
[right]
list plain
- @n1 __@n1+0.2 Nothing new__
- @n2 __@n2+0.2 Nothing to guess__
--- @pay
# Payroll is __@ti2 a lot bigger__
cap Koala Inc.'s payroll, in millions
columns h=300 $
- @p1 First quarter | 3.5
- @p2 Second | 3.5
- @p3 Third | 3.5
- @p4 Fourth | 3.5
text @year __@fourt $14 million__ a year, and __@same* the same all year__
text @pch A mistake is probably __@pch+0.4* in one paycheck__
--- @two
# A big number can sit __@ti3* at the low end__
svg h=440
<bar x="0" y="226" width="1580" height="48" class="gray" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g data-at="si!" data-fx="fade"><picture name="insurance" x="125" y="212" width="225" height="210" /><text x="125" y="336" text-anchor="middle" hl="si+0.6">Insurance</text></g>
<g data-at="spy!" data-fx="fade"><picture name="pay-stubs" x="375" y="212" width="225" height="210" /><text x="375" y="336" text-anchor="middle" hl="spy+0.6">Payroll</text></g>
--- @spare
# Spare batteries: __@ti4 easy to steal__
[left 38]
image battery-shelf 1:1 w=500
[right]
eq @cnt 3,000 × $800 | @amt = __@amt+0.3 $2.4 million__
list
- (v@v1) @v1 Easy __@v1+0.2 to count__
- (v@v2) @v2 Easy __@v2+0.2 to price__
- (x@v3) @v3 __@v3+0.2=yellow* Easy to steal and sell__
text @gone In the books, but __@gone+0.6 not on the shelf__
--- @mid
# So they go __@ti5 in the middle__
svg h=440
<bar x="0" y="226" width="1580" height="48" class="gray" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g><picture name="insurance" x="125" y="212" width="225" height="210" /><text x="125" y="336" text-anchor="middle">Insurance</text></g>
<g><picture name="pay-stubs" x="375" y="212" width="225" height="210" /><text x="375" y="336" text-anchor="middle">Payroll</text></g>
<g data-at="sb!" data-fx="fade"><picture name="battery-shelf" x="760" y="212" width="225" height="210" /><text x="760" y="336" text-anchor="middle" hl="sb+0.6">Batteries</text></g>
<text x="790" y="414" text-anchor="middle" data-at="jd" hl="jd+0.4">A judgment you can explain</text>
```

Let's place some. [l1] Koala paid for next year's insurance, [l2] and it cost [l3] $1.2 million. There's [ti1] one policy and one bill. [n1] Nothing is new, [n2] and nobody has to guess. [pay] Payroll is [ti2] a lot bigger. [year] It's [fourt] $14 million a year. But it's the [same] same people [p1] with the same pay, [p2] quarter [p3] after [p4] quarter. If there's a mistake, [pch] it's probably in one paycheck, and not in all $14 million. [two] So the [si] insurance goes near the low end, [spy] and so does payroll. [ti3] A big number isn't always a risky one. [spare] Next, the spare batteries in Koala's shops. [cnt] There are 3,000 of them, at $800 each, [amt] so that's $2.4 million. [v1] They're easy to count, [v2] and easy to price. [v3] But one fits in a backpack, and somebody could [ti4] steal it and sell it the same day. [gone] Then it's in the books, and it's not on the shelf. [mid] So [sb] we'd put these around [ti5] the middle. Somebody else might go a little higher, and that's fine. It's a judgment, and [jd] what matters is that you can say why.

## Not likely, but very big (huge)

```screen
# One sale, __@ti1 one day before__ year-end
[left 38]
image city-bikes 1:1 w=500
[right]
table tight Bikes for a city |
- @s1 Price | __@s2 $6 million__
- @s3 Delivered | __@s4 December 30__
- @lk How likely is a mistake? | __@nv2 Not very__
text @wr The worry: a sale __@wr+0.6=yellow in the wrong year__
--- @bg
# But look at __@ti2 the size__
stack max=6 The city sale
- @six green 6 __@six+0.3 $6 million__ ;; If it is in the wrong year
stack max=6 What matters in this audit
- @mt gray 1 __@mt+0.3 $1 million__
text @tm __@tm+0.2* Six times__ what matters
--- @sc
# Not likely, but __@ti3* very big__
svg h=440
<bar x="0" y="226" width="1580" height="48" class="gray" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g><picture name="insurance" x="125" y="212" width="225" height="210" /><text x="125" y="336" text-anchor="middle">Insurance</text></g>
<g><picture name="pay-stubs" x="375" y="212" width="225" height="210" /><text x="375" y="336" text-anchor="middle">Payroll</text></g>
<g><picture name="battery-shelf" x="760" y="212" width="225" height="210" /><text x="760" y="336" text-anchor="middle">Batteries</text></g>
<g data-at="up!" data-fx="fade"><picture name="city-bikes" x="1185" y="212" width="225" height="210" /><text x="1185" y="336" text-anchor="middle" hl="up+0.6">City sale</text></g>
<text x="790" y="414" text-anchor="middle" data-at="both" hl="both+0.4">It does not have to be both</text>
```

Here's one that people get wrong. Koala sells bikes to a city, [s1] for [s2] $6 million. [s3] The bikes are delivered on [s4] December 30, [ti1] one day before the end of the year. [wr] So the worry is that the sale is in the wrong year. [lk] Is that likely? [nv2] Not very. The terms are standard, and Koala has done this before. [bg] But look at [ti2] the size. [six] If this sale is wrong, it's wrong by $6 million. [mt] In this audit, $1 million matters. [tm] So that's six times as much. [sc] And that takes it [up] up here, close to the top. A mistake [both] doesn't have to be likely and big. If it isn't very likely, but it would be [ti3] very big, that can be enough.

## The $2 million guess (war)

```screen
# A battery __@ti1 nobody has used__ for long
[left 38]
image battery-bike 1:1 w=480
[right]
big A new battery, with a new warranty
list plain
- @fix Koala Inc. will __@fix+0.4 fix it for free__
- @est It expects that to cost __@est2* $2 million__
--- @when
# What does it __@ti2 really know__?
timeline -6..62
- @m4 4 w=300 __@m4+0.4 4 months__ ;; On sale so far
- @m60 span green 0..60 __@m60+0.4 The warranty__
- @m60 60 w=300 __@m60+1.2 5 years__ ;; The coverage ends
text @unk Nobody knows __@unk+0.6=yellow how many will fail__
--- @cnt4
# Four factors, __@ti3 all pushing up__
table What we found | The factor
- @w1 The battery is new | __@w1+0.5* Change__
- @w2 It has only 4 months of history | __@w2+0.6* Uncertainty__
- @w3 The engineers have to use judgment | __@w3+0.6* Subjectivity__
- @w4 __@w4+0.9 Bonuses depend on profit__ | __@w5=yellow* Bias__
--- @top
# The smaller number goes __@ti4* at the top__
svg h=440
<bar x="0" y="226" width="1580" height="48" class="gray" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g><picture name="insurance" x="125" y="212" width="225" height="210" /><text x="125" y="336" text-anchor="middle">Insurance</text></g>
<g><picture name="pay-stubs" x="375" y="212" width="225" height="210" /><text x="375" y="336" text-anchor="middle">Payroll</text></g>
<g><picture name="battery-shelf" x="760" y="212" width="225" height="210" /><text x="760" y="336" text-anchor="middle">Batteries</text></g>
<g><picture name="city-bikes" x="1185" y="212" width="225" height="210" /><text x="1185" y="336" text-anchor="middle">City sale</text></g>
<g data-at="sw!" data-fx="fade"><picture name="battery-time" x="1455" y="212" width="225" height="210" /><text x="1455" y="336" text-anchor="middle" hl="sw+0.6">Warranty</text></g>
<text x="800" y="414" text-anchor="end" data-at="s2m" hl="s2m+0.4">$2 million sits above</text>
<text x="812" y="414" data-at="s14" hl="s14+0.3">$14 million</text>
```

Now the last one. Koala has a new battery, with a new warranty. [fix] If it breaks, Koala fixes it for free, [est] and it expects that to cost [est2] $2 million. That's a small number, next to payroll. But [ti1] nobody has used this battery for long. [when] So what does Koala [ti2] really know? [m4] It's been selling the battery for four months. [m60] And the warranty lasts five years. [unk] Nobody knows how many will fail by then. [cnt4] So count the factors. [w1] The battery is new, and that's change. [w2] There's very little history, and that's uncertainty. [w3] So Koala's engineers have to use judgment, and that's subjectivity. [w4] And its managers get a bonus on profit, so a low estimate is good for them. [w5] That's bias. We have four factors, and they're [ti3] all pushing the same way. [top] So where does the warranty go? [sw] Right up here, [ti4] at the top. [s2m] It's only $2 million, and it sits above everything else, [s14] even payroll, at $14 million.

## Where would you put this one? (nvidia)

```screen
# Now __@ti1 you place one__
logo nvidia
[left 38]
image graphics-card 1:1 w=460
[right]
big $21.4 billion of inventory
list plain
- @dem If demand falls, it is __@dem+0.6 worth less__
- @fut How much? It __@fut+0.6 depends on the future__
- @as Managers __@as+0.3 choose the assumptions__
- @tech The technology __@tech+0.4 keeps changing__
--- @pwc
# What __@ti2 its auditor__ wrote
logo nvidia | pwc
text @q "...__@q1=line significant auditor judgment__, // __@q2=line subjectivity, and effort__..."
small @q PwC's audit report on NVIDIA's financial statements, Form 10-K for fiscal 2026
text @link The report does not say "inherent risk": __@link+0.8 we make that link__
text @fac The factors that we see: // __@y1* uncertainty__, __@y2* subjectivity__, and __@y3* change__
```

Now [ti1] you place one. NVIDIA had $21.4 billion of inventory. [dem] If demand falls, some of it is worth less than it cost, and NVIDIA has to write it down. How much? [fut] That depends on the future. [as] Its managers choose the assumptions. [tech] And the technology keeps changing. So where would you put it? [pwc] Here's what [ti2] its auditor, PwC, wrote. [q] Checking those write-downs took, quote, [q1] "significant auditor judgment, [q2] subjectivity, and effort." [link] The report never says "inherent risk," so that link is ours. But you know the factors now, and [fac] these are the ones that we see: [y1] uncertainty, [y2] subjectivity, and [y3] change.

## What happens at the top (sig)

```screen
# Close to the upper end: __@ti1* a significant risk__
svg h=440
<bar x="0" y="226" width="1045" height="48" class="gray" /><bar x="1063" y="226" width="517" height="48" class="green" data-at="zone" data-fx="sweep" />
<text class="ax" x="0" y="414">Lower</text><text class="ax" x="1580" y="414" text-anchor="end">Higher</text>
<g><picture name="insurance" x="125" y="212" width="225" height="210" /><text x="125" y="336" text-anchor="middle">Insurance</text></g>
<g><picture name="pay-stubs" x="375" y="212" width="225" height="210" /><text x="375" y="336" text-anchor="middle">Payroll</text></g>
<g><picture name="battery-shelf" x="760" y="212" width="225" height="210" /><text x="760" y="336" text-anchor="middle">Batteries</text></g>
<g><picture name="city-bikes" x="1185" y="212" width="225" height="210" /><text x="1185" y="336" text-anchor="middle" hl="zc">City sale</text></g>
<g><picture name="battery-time" x="1455" y="212" width="225" height="210" /><text x="1455" y="336" text-anchor="middle" hl="zw">Warranty</text></g>
--- @pc
# Two sets of rules, __@ti2 two definitions__
buckets
- @ai __@ai+0.2 AICPA__ ;; Koala Inc.'s audit
  - @ai2 __@ai2* Close to the upper end__ // of the spectrum
- @pc2 __@pc2+0.2 PCAOB__ ;; A public company's audit
  - @spc It needs __@spc+0.3* special // audit consideration__
text @bo For both, __@bo+0.5* every fraud risk__ is significant, // __@mdl+0.8 even from the middle__ of the scale
--- @rule
# Some are significant __@ti3 wherever they sit__
cards h=190
- @r1 ![covered-eyes] __@r1+0.3* Override__ ;; By management
- @r2 ![bike-buyer] __@r2+0.3* Revenue__ ;; The presumed // fraud risk
- @r3 ![handshake] __@r3c* Related parties__ ;; Deals __@r3b outside // normal business__ // (AICPA rules)
text @tr Look for these __@tr+0.5 before the biggest number__
```

So what happens [zone] at this end? When inherent risk is close to the upper end, it's called [ti1] a significant risk. For Koala, that's [zc] the city sale, [zw] and the warranty. [pc] The two sets of rules [ti2] define it differently. [ai] The AICPA uses [ai2] the spectrum. [pc2] For a public company, the PCAOB says it in fewer words: [spc] a risk that needs special audit consideration. [bo] And for both, every fraud risk is a significant risk, [mdl] even one from the middle of the scale, like a theft of batteries that's big enough to matter. [rule] So some of them are significant [ti3] wherever you'd put them on the scale. [r1] Management could override the controls, and that's a risk in every company. [r2] There's the fraud risk that you presume in revenue. [r3] And in an AICPA audit, like Koala's, so is a significant deal with [r3c] a related party, [r3b] outside the normal course of business. On the exam, [tr] look for one of those before you look for the biggest number.

## A significant risk gets more work (work)

```screen
# __@ti1 Three things__ to do
[left 38]
image checklist 1:1 w=460
[right]
list numbers
- @c1 Look at its controls: // __@c1b* designed well, and in place__?
- @c2 Do tests that are // __@c2b* aimed at that risk__
- @c3 Rely on a control? // Test it __@c3b* this year__
--- @td
# When do you need __@ti2 tests of details__?
table Your answer to the risk | AICPA | PCAOB
- @k1 Substantive procedures alone | ((@a1 Yes)) | ((@p5 Yes))
- @k2 Tests of controls, too | __@a2=yellow Not always__ | ((@p6 Yes))
text @det Look at the items: __@det+0.6 delivery papers, repair bills__
```

A significant risk means more work, and there are [ti1] three things to do. [c1] First, look at the controls over it, even if you don't plan to rely on them. Are they [c1b] designed well, and in place? [c2] Second, do substantive procedures, which test the numbers themselves, and [c2b] aim them at that one risk. A general test of the account isn't enough. [c3] And if you do rely on a control here, test it [c3b] this year. Last year's test doesn't count. [td] Then there are [ti2] tests of details, [det] where you look at the items themselves, like the delivery papers for the city's bikes, or the repair bills. [k1] If your whole answer is substantive procedures, [a1] both sets of rules [p5] want them. [k2] If you test the controls too, the AICPA [a2] doesn't always ask for them. But the PCAOB [p6] does, every time.

## Did you leave one out? (stand)

```screen
# Two terms that __@ti1 sound the same__
buckets h=190
- @t1 ![notes] A significant __@t1b* account__
  - @t1c A __@t1c+0.3 reasonable possibility__ // of a material mistake
- @t2 ![clear] A significant __@t2b* risk__
  - @t2c Close to the upper end, // or __@t2c+0.9 a rule says so__
--- @who
# Ask __@ti2 outside management__, and each other
cards h=200
- @i1 ![lawyer] __@i1+0.2 Its lawyer__ ;; Warranties, // lawsuits
- @i2 ![phonecall] __@i2+0.2 Sales__ ;; Deals with // customers
- @i3 ![system-setup] __@i3+0.2 IT__ ;; __@i3b New systems__
- @i4 ![board talk] __@i4+0.2 Our own team__ ;; What each // of us knows
--- @back
# Then __@ti3* stand back__
[left 57]
doc Material, but not on our list ;; Koala Inc., Year 2 audit
- @d1 Prepaid insurance | $1.2 million
- @d2 Customer deposits | __@d2b $1.3 million__
[right]
note @d1b Insurance ;; __@d1b+0.4 Still fine__
note @new Deposits ;; __@new+0.4=yellow* A new system in October__
note @add Now on the list ;; So it gets __@add2* substantive work__
```

One more pair of words, and they [ti1] sound the same. [t1] An account is significant when there's a [t1c] reasonable possibility of a material mistake in it. [t1b] That's true of many accounts. [t2] A significant [t2b] risk is [t2c] up at the top. [who] So how do you make sure that you didn't miss an account? Ask people [ti2] outside management. [i1] The company's lawyer knows about warranties and lawsuits. [i2] Sales knows about deals with customers. [i3] And at Koala, IT tells us that customer deposits moved to [i3b] a new system in October. [i4] Your own team talks, too, before the work starts. [back] Then [ti3] stand back. Look at every material number that you left off your list, and ask if that's still right. [d1] [d1b] Insurance is still fine. [d2] But customer deposits are [d2b] $1.3 million, [new] and they have that new system. That's change. [add] So now it's on the list, and every significant account gets [add2] some substantive work, however low the risk looks.

## The whole thing on one screen (recap)

```screen
# From a number to its place on the scale
recap
- @r1 :shield-off: Controls | __@z1* Leave them out__ for now
- @r2 :scan-search: Two questions | How likely, and how big: // __@z2* very big can be enough__
- @r3 :list-checks: Five factors | __@z3* Complexity, subjectivity, change, // uncertainty, bias or fraud__
- @r4 :arrow-up-to-line: Close to the top | __@z4* A significant risk__, and more work
- @r5 :gavel: Fraud and override | Significant __@z5* wherever they sit__
- @r6 :eye: At the end | __@z6* Stand back__, and look at what you left off
```

So here's how you place a number. [r1] Leave the controls [z1] out of it. [r2] Ask how likely a mistake is, and how big it could be, and remember that a very big one [z2] can be enough. [r3] Look for the factors: [z3] complexity, subjectivity, change, uncertainty, and bias or fraud. [r4] Close to the upper end, it's [z4] a significant risk, and it gets more work. [r5] Fraud risks, like management override, are significant [z5] wherever they sit. [r6] And at the end, [z6] stand back, and look at what you left off.

## Where to go next (outro)

[links] So the risky number isn't always the biggest one. Often, it's the one that somebody had to guess. [next] Now you know where the risks are. In the next video, we choose a test that fits each one.
