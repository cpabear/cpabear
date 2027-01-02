---
number: 7.6
title: Reading // an audit data analytic
subtitle: Sixty sales on one chart, and four that stand out
bear: idea
voice: Brendon
spoken: shine
links: Audit Data Analytics: the chapter, practice questions, and simulations
---

## When something stands out (hook)

```screen
# An audit data analytic (ADA) __@ti1 can look at all of it__
[left 38]
image exhibits 1:1 w=490
[right]
big @all __@all2 Every sale__ of the year, // not only a sample
list
- (v@st) @st It shows __@st2* what stands out__
- (x@why) @why It cannot say __@why2=yellow* why__
--- @med
# Bills to Medicare for catheters __@ti2 jumped in 2023__
columns h=420
- (legend) gray Percent more than in 2022
- @m1 One kind // (more than 5,000) | 5000
- @m2 A second // kind | 163
- @m3 A third // kind | 16
small @med Centers for Medicare & Medicaid Services, final rule, September 27, 2024
--- @ask
# Is there __@as1 an ordinary reason__?
[left 38]
image catheter-desk 1:1 w=480
[right]
text @as2 It "was unable to identify // __@as2b=line a clear justification__ for the increases"
list
- (x@as3) @as2 The first two kinds: __@as3b left out__ // when it measures other providers
- (v@as4) @as4 The third kind: __@as4b left alone__
small @as2 Centers for Medicare & Medicaid Services, // final rule, September 27, 2024
```

An auditor can now look at [all] [all2] every sale of a year, and not only a sample. A test like that is an audit data analytic, or {ADA|A D A}. It [ti1] can look at all of it, [st] and show you [st2] what stands out. [why] But it can't tell you [why2] why. [med] In 2023, bills to Medicare for one kind of catheter, a thin medical tube, [ti2] went up by [m1] more than 5,000 percent, in one year. For a second kind, they went up by [m2] 163 percent, and for a third, by [m3] about 16. [ask] Before it called anything wrong, the agency looked for [as1] an ordinary reason, such as a new product. [as2] For the first two kinds, it couldn't find [as2b] a clear one. [as3] So it [as3b] left those bills out of the figures that it uses to measure other providers. [as4] The third kind, it [as4b] left alone. So when something stands out, you ask why first. [title] In this video, we'll put a year of sales on [steps chart] one chart, and find out [dots] what happened to four dots that don't belong. We'll decide [weigh zero] how bad it is. And then we'll look at [pick] other charts, [model] a regression, [ben] and the first digits of 2,000 payments.

## The five steps (steps)

```screen
# An ADA takes __@ti1 five steps__
table A step | <At Polar Inc.
- @p1 1. Plan it | <Are the sales real, __@p1b in the right year__, // and at the right amount?
- @p2 2. Get the data ready | <Sales and shipments, __@p2b cleaned__
- @p3 3. Relevant and reliable? | <Shipments come from __@p3b the warehouse__
- @p4 4. Run it | <All 60 sales, __@p4b on one chart__
- @p5 5. Evaluate it | <__@p5b* Look into__ what stands out
--- @use
# You can use one __@ti2 at any point__ in an audit
cards h=270
- @u1 ![telescope] __@u1b Find the risks__ ;; Entries at odd hours
- @u2 ![packages] __@u2b Test a control__ ;; The papers match, ;; for __@u2c every purchase__
- @u3 ![receipts] __@u3b* Test the numbers__ ;; Every sale against ;; its shipment
```

An {ADA|A D A} takes [ti1] five steps. [p1] First, you plan it. What do you want to know? Here, it's whether the sales at Polar are real, [p1b] in the right year, and at the right amount. [p2] Second, you get the data ready, and that means [p2b] cleaning it. [p3] Third, you ask if the data is relevant and reliable. Our shipments come from [p3b] the warehouse, and we've tested them. [p4] Fourth, you run it. We'll put all 60 sales [p4b] on one chart. [p5] And fifth, you evaluate it. You [p5b] look into what stands out, and you reach a conclusion. [use] You can use one [ti2] at any point in an audit. [u1] It can [u1b] find the risks, such as entries that were posted at odd hours. [u2] It can [u2b] test a control. Say that every purchase needs an order, a receiving report, and an invoice that match. You can check [u2c] all of them. [u3] And it can [u3b] test the numbers themselves, every sale against its shipment. That's what we'll do.

## Sixty sales on one chart (chart)

```screen
# Polar Inc.'s cooler costs __@ti0 $120__, and each dot is __@ti1 one sale__
svg h=548
<path class="gr" d="M166 476H905" /><text x="150" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M166 330H905" /><text x="150" y="343" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M166 184H905" /><text x="150" y="197" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M166 38H905" /><text x="150" y="51" text-anchor="end" class="ax">$60,000</text>
<text x="190" y="534" text-anchor="middle" class="ax">0</text><text x="330" y="534" text-anchor="middle" class="ax">100</text><text x="470" y="534" text-anchor="middle" class="ax">200</text><text x="610" y="534" text-anchor="middle" class="ax">300</text><text x="750" y="534" text-anchor="middle" class="ax">400</text><text x="890" y="534" text-anchor="middle" class="ax">500</text>
<g data-at="sca+0.00" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="233" cy="450" r="8" /><circle cx="239" cy="445" r="8" /><circle cx="243" cy="443" r="8" /><circle cx="246" cy="443" r="8" /><circle cx="267" cy="428" r="8" /><circle cx="271" cy="425" r="8" /><circle cx="274" cy="423" r="8" /></g>
<g data-at="sca+0.18" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="288" cy="418" r="8" /><circle cx="291" cy="413" r="8" /><circle cx="301" cy="407" r="8" /><circle cx="303" cy="408" r="8" /><circle cx="337" cy="380" r="8" /><circle cx="372" cy="365" r="8" /><circle cx="392" cy="354" r="8" /></g>
<g data-at="sca+0.36" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="394" cy="349" r="8" /><circle cx="399" cy="349" r="8" /><circle cx="404" cy="346" r="8" /><circle cx="431" cy="329" r="8" /><circle cx="442" cy="318" r="8" /><circle cx="445" cy="317" r="8" /><circle cx="466" cy="303" r="8" /></g>
<g data-at="sca+0.54" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="467" cy="309" r="8" /><circle cx="469" cy="310" r="8" /><circle cx="494" cy="291" r="8" /><circle cx="504" cy="280" r="8" /><circle cx="508" cy="273" r="8" /><circle cx="518" cy="280" r="8" /><circle cx="525" cy="275" r="8" /></g>
<g data-at="sca+0.72" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="529" cy="256" r="8" /><circle cx="543" cy="254" r="8" /><circle cx="555" cy="247" r="8" /><circle cx="561" cy="245" r="8" /><circle cx="579" cy="232" r="8" /><circle cx="596" cy="222" r="8" /><circle cx="610" cy="213" r="8" /></g>
<g data-at="sca+0.90" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="617" cy="209" r="8" /><circle cx="642" cy="188" r="8" /><circle cx="652" cy="191" r="8" /><circle cx="663" cy="183" r="8" /><circle cx="680" cy="181" r="8" /><circle cx="683" cy="168" r="8" /><circle cx="693" cy="168" r="8" /></g>
<g data-at="sca+1.08" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="701" cy="154" r="8" /><circle cx="704" cy="146" r="8" /><circle cx="716" cy="147" r="8" /><circle cx="739" cy="136" r="8" /><circle cx="751" cy="125" r="8" /><circle cx="760" cy="119" r="8" /><circle cx="761" cy="119" r="8" /></g>
<g data-at="sca+1.26" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="768" cy="116" r="8" /><circle cx="777" cy="103" r="8" /><circle cx="792" cy="99" r="8" /><circle cx="795" cy="98" r="8" /><circle cx="831" cy="77" r="8" /><circle cx="833" cy="80" r="8" /><circle cx="835" cy="72" r="8" /></g>
<g data-at="sca+1.4" data-fx="fade"><circle cx="246" cy="126" r="9" fill="var(--text)" /><circle cx="190" cy="345" r="9" fill="var(--text)" /><circle cx="750" cy="301" r="9" fill="var(--text)" /><circle cx="190" cy="213" r="9" fill="var(--text)" /></g>
<text data-at="xa" x="975" y="110" class="ax">Along the bottom</text>
<text data-at="xa+0.2" x="975" y="162">Coolers shipped,</text>
<text data-at="xa+0.2" x="975" y="212" hl="xb">from the warehouse</text>
<text data-at="ya" x="975" y="310" class="ax">Up the side</text>
<text data-at="ya+0.2" x="975" y="362">Dollars recorded,</text>
<text data-at="ya+0.2" x="975" y="412" hl="yb">from accounting</text>
--- @exp
# Know what you expect __@ti2 before you look__
svg h=548
<path class="gr" d="M166 476H905" /><text x="150" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M166 330H905" /><text x="150" y="343" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M166 184H905" /><text x="150" y="197" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M166 38H905" /><text x="150" y="51" text-anchor="end" class="ax">$60,000</text>
<text x="190" y="534" text-anchor="middle" class="ax">0</text><text x="330" y="534" text-anchor="middle" class="ax">100</text><text x="470" y="534" text-anchor="middle" class="ax">200</text><text x="610" y="534" text-anchor="middle" class="ax">300</text><text x="750" y="534" text-anchor="middle" class="ax">400</text><text x="890" y="534" text-anchor="middle" class="ax">500</text>
<path data-at="ln" data-fx="sweep" data-d="1" data-hide="1" d="M190 476L883 42" stroke="var(--green)" stroke-width="5" fill="none" />
<g fill="var(--quiet)"><circle cx="233" cy="450" r="8" /><circle cx="239" cy="445" r="8" /><circle cx="243" cy="443" r="8" /><circle cx="246" cy="443" r="8" /><circle cx="267" cy="428" r="8" /><circle cx="271" cy="425" r="8" /><circle cx="274" cy="423" r="8" /><circle cx="288" cy="418" r="8" /><circle cx="291" cy="413" r="8" /><circle cx="301" cy="407" r="8" /><circle cx="303" cy="408" r="8" /><circle cx="337" cy="380" r="8" /><circle cx="372" cy="365" r="8" /><circle cx="392" cy="354" r="8" /><circle cx="394" cy="349" r="8" /><circle cx="399" cy="349" r="8" /><circle cx="404" cy="346" r="8" /><circle cx="431" cy="329" r="8" /><circle cx="442" cy="318" r="8" /><circle cx="445" cy="317" r="8" /><circle cx="466" cy="303" r="8" /><circle cx="467" cy="309" r="8" /><circle cx="469" cy="310" r="8" /><circle cx="494" cy="291" r="8" /><circle cx="504" cy="280" r="8" /><circle cx="508" cy="273" r="8" /><circle cx="518" cy="280" r="8" /><circle cx="525" cy="275" r="8" /><circle cx="529" cy="256" r="8" /><circle cx="543" cy="254" r="8" /><circle cx="555" cy="247" r="8" /><circle cx="561" cy="245" r="8" /><circle cx="579" cy="232" r="8" /><circle cx="596" cy="222" r="8" /><circle cx="610" cy="213" r="8" /><circle cx="617" cy="209" r="8" /><circle cx="642" cy="188" r="8" /><circle cx="652" cy="191" r="8" /><circle cx="663" cy="183" r="8" /><circle cx="680" cy="181" r="8" /><circle cx="683" cy="168" r="8" /><circle cx="693" cy="168" r="8" /><circle cx="701" cy="154" r="8" /><circle cx="704" cy="146" r="8" /><circle cx="716" cy="147" r="8" /><circle cx="739" cy="136" r="8" /><circle cx="751" cy="125" r="8" /><circle cx="760" cy="119" r="8" /><circle cx="761" cy="119" r="8" /><circle cx="768" cy="116" r="8" /><circle cx="777" cy="103" r="8" /><circle cx="792" cy="99" r="8" /><circle cx="795" cy="98" r="8" /><circle cx="831" cy="77" r="8" /><circle cx="833" cy="80" r="8" /><circle cx="835" cy="72" r="8" /></g>
<circle cx="246" cy="126" r="9" fill="var(--text)" /><circle cx="190" cy="345" r="9" fill="var(--text)" /><circle cx="750" cy="301" r="9" fill="var(--text)" /><circle cx="190" cy="213" r="9" fill="var(--text)" />
<circle data-at="ex1+0.5" data-fx="fade" data-hide="1" cx="330" cy="388" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<circle data-at="ex1" data-hide="1" cx="330" cy="388" r="9" fill="var(--text)" />
<text data-at="ex1" x="975" y="110">100 coolers at $120</text>
<text data-at="ex2" x="975" y="176" ring="ex2+0.2">$12,000</text>
<text data-at="ln" x="975" y="310" hl="ln2">Every sale near this line</text>
<text data-at="two" x="975" y="390" class="ax">Two sources: the warehouse,</text>
<text data-at="two" x="975" y="440" class="ax">and accounting</text>
--- @four
# Four dots __@ti3 are not on the line__
svg h=548
<path class="gr" d="M166 476H905" /><text x="150" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M166 330H905" /><text x="150" y="343" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M166 184H905" /><text x="150" y="197" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M166 38H905" /><text x="150" y="51" text-anchor="end" class="ax">$60,000</text>
<text x="190" y="534" text-anchor="middle" class="ax">0</text><text x="330" y="534" text-anchor="middle" class="ax">100</text><text x="470" y="534" text-anchor="middle" class="ax">200</text><text x="610" y="534" text-anchor="middle" class="ax">300</text><text x="750" y="534" text-anchor="middle" class="ax">400</text><text x="890" y="534" text-anchor="middle" class="ax">500</text>
<path d="M190 476L883 42" stroke="var(--tint)" stroke-width="14" fill="none" />
<g fill="var(--quiet)"><circle cx="233" cy="450" r="8" /><circle cx="239" cy="445" r="8" /><circle cx="243" cy="443" r="8" /><circle cx="246" cy="443" r="8" /><circle cx="267" cy="428" r="8" /><circle cx="271" cy="425" r="8" /><circle cx="274" cy="423" r="8" /><circle cx="288" cy="418" r="8" /><circle cx="291" cy="413" r="8" /><circle cx="301" cy="407" r="8" /><circle cx="303" cy="408" r="8" /><circle cx="337" cy="380" r="8" /><circle cx="372" cy="365" r="8" /><circle cx="392" cy="354" r="8" /><circle cx="394" cy="349" r="8" /><circle cx="399" cy="349" r="8" /><circle cx="404" cy="346" r="8" /><circle cx="431" cy="329" r="8" /><circle cx="442" cy="318" r="8" /><circle cx="445" cy="317" r="8" /><circle cx="466" cy="303" r="8" /><circle cx="467" cy="309" r="8" /><circle cx="469" cy="310" r="8" /><circle cx="494" cy="291" r="8" /><circle cx="504" cy="280" r="8" /><circle cx="508" cy="273" r="8" /><circle cx="518" cy="280" r="8" /><circle cx="525" cy="275" r="8" /><circle cx="529" cy="256" r="8" /><circle cx="543" cy="254" r="8" /><circle cx="555" cy="247" r="8" /><circle cx="561" cy="245" r="8" /><circle cx="579" cy="232" r="8" /><circle cx="596" cy="222" r="8" /><circle cx="610" cy="213" r="8" /><circle cx="617" cy="209" r="8" /><circle cx="642" cy="188" r="8" /><circle cx="652" cy="191" r="8" /><circle cx="663" cy="183" r="8" /><circle cx="680" cy="181" r="8" /><circle cx="683" cy="168" r="8" /><circle cx="693" cy="168" r="8" /><circle cx="701" cy="154" r="8" /><circle cx="704" cy="146" r="8" /><circle cx="716" cy="147" r="8" /><circle cx="739" cy="136" r="8" /><circle cx="751" cy="125" r="8" /><circle cx="760" cy="119" r="8" /><circle cx="761" cy="119" r="8" /><circle cx="768" cy="116" r="8" /><circle cx="777" cy="103" r="8" /><circle cx="792" cy="99" r="8" /><circle cx="795" cy="98" r="8" /><circle cx="831" cy="77" r="8" /><circle cx="833" cy="80" r="8" /><circle cx="835" cy="72" r="8" /></g>
<circle cx="246" cy="126" r="9" fill="var(--text)" /><circle cx="190" cy="345" r="9" fill="var(--text)" /><circle cx="750" cy="301" r="9" fill="var(--text)" /><circle cx="190" cy="213" r="9" fill="var(--text)" />
<circle data-at="f1" data-fx="fade" data-hide="1" cx="246" cy="126" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="f1" data-hide="1" x="284" y="139" font-weight="500">1</text>
<circle data-at="f2+0.3" data-fx="fade" data-hide="1" cx="190" cy="213" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="f2+0.3" data-hide="1" x="228" y="226" font-weight="500">4</text>
<circle data-at="f2" data-fx="fade" data-hide="1" cx="190" cy="345" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="f2" data-hide="1" x="228" y="358" font-weight="500">2</text>
<circle data-at="f3" data-fx="fade" data-hide="1" cx="750" cy="301" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="f3" data-hide="1" x="788" y="314" font-weight="500">3</text>
<text data-at="f1" x="975" y="110">1: too many dollars</text>
<text data-at="f2" x="975" y="180">2 and 4: no coolers</text>
<text data-at="f3" x="975" y="250">3: too few dollars</text>
<text data-at="go" x="975" y="380" hl="go2*">Pull the papers</text>
```

Polar sells one thing, a cooler, for [ti0] $120. [sca] Here's its whole year. Each dot is [ti1] one sale. [xa] Along the bottom is how many coolers were shipped. That comes from [xb] the warehouse. [ya] Up the side is how many dollars were recorded. That comes from [yb] accounting. [exp] Now, decide what you expect [ti2] before you look for anything odd. [ex1] If the warehouse shipped 100 coolers, accounting should have [ex2] about $12,000. [ln] So every sale should be [ln2] near this line, give or take a small discount or a delivery charge. [two] And it's a good test, because the two numbers come from two different places. [four] Most of the sales are where they should be. But four of them [ti3] aren't. [f1] One has far too many dollars for its coolers. [f2] Two have dollars, and no coolers at all. [f3] And one has too few dollars. [go] The chart can't tell you what they are, so you go and [go2] pull the papers.

## What happened to these four? (dots)

```screen
# Dot 1: __@d1c=yellow ten times too much__
svg h=548
<path class="gr" d="M166 476H905" /><text x="150" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M166 330H905" /><text x="150" y="343" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M166 184H905" /><text x="150" y="197" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M166 38H905" /><text x="150" y="51" text-anchor="end" class="ax">$60,000</text>
<text x="190" y="534" text-anchor="middle" class="ax">0</text><text x="330" y="534" text-anchor="middle" class="ax">100</text><text x="470" y="534" text-anchor="middle" class="ax">200</text><text x="610" y="534" text-anchor="middle" class="ax">300</text><text x="750" y="534" text-anchor="middle" class="ax">400</text><text x="890" y="534" text-anchor="middle" class="ax">500</text>
<path d="M190 476L883 42" stroke="var(--tint)" stroke-width="14" fill="none" />
<g fill="var(--quiet)"><circle cx="233" cy="450" r="8" /><circle cx="239" cy="445" r="8" /><circle cx="243" cy="443" r="8" /><circle cx="246" cy="443" r="8" /><circle cx="267" cy="428" r="8" /><circle cx="271" cy="425" r="8" /><circle cx="274" cy="423" r="8" /><circle cx="288" cy="418" r="8" /><circle cx="291" cy="413" r="8" /><circle cx="301" cy="407" r="8" /><circle cx="303" cy="408" r="8" /><circle cx="337" cy="380" r="8" /><circle cx="372" cy="365" r="8" /><circle cx="392" cy="354" r="8" /><circle cx="394" cy="349" r="8" /><circle cx="399" cy="349" r="8" /><circle cx="404" cy="346" r="8" /><circle cx="431" cy="329" r="8" /><circle cx="442" cy="318" r="8" /><circle cx="445" cy="317" r="8" /><circle cx="466" cy="303" r="8" /><circle cx="467" cy="309" r="8" /><circle cx="469" cy="310" r="8" /><circle cx="494" cy="291" r="8" /><circle cx="504" cy="280" r="8" /><circle cx="508" cy="273" r="8" /><circle cx="518" cy="280" r="8" /><circle cx="525" cy="275" r="8" /><circle cx="529" cy="256" r="8" /><circle cx="543" cy="254" r="8" /><circle cx="555" cy="247" r="8" /><circle cx="561" cy="245" r="8" /><circle cx="579" cy="232" r="8" /><circle cx="596" cy="222" r="8" /><circle cx="610" cy="213" r="8" /><circle cx="617" cy="209" r="8" /><circle cx="642" cy="188" r="8" /><circle cx="652" cy="191" r="8" /><circle cx="663" cy="183" r="8" /><circle cx="680" cy="181" r="8" /><circle cx="683" cy="168" r="8" /><circle cx="693" cy="168" r="8" /><circle cx="701" cy="154" r="8" /><circle cx="704" cy="146" r="8" /><circle cx="716" cy="147" r="8" /><circle cx="739" cy="136" r="8" /><circle cx="751" cy="125" r="8" /><circle cx="760" cy="119" r="8" /><circle cx="761" cy="119" r="8" /><circle cx="768" cy="116" r="8" /><circle cx="777" cy="103" r="8" /><circle cx="792" cy="99" r="8" /><circle cx="795" cy="98" r="8" /><circle cx="831" cy="77" r="8" /><circle cx="833" cy="80" r="8" /><circle cx="835" cy="72" r="8" /></g>
<circle cx="246" cy="126" r="9" fill="var(--text)" /><circle cx="190" cy="345" r="9" fill="var(--text)" /><circle cx="750" cy="301" r="9" fill="var(--text)" /><circle cx="190" cy="213" r="9" fill="var(--text)" />
<circle data-at="d1a" data-fx="fade" data-hide="1" cx="246" cy="126" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="d1a" data-hide="1" x="284" y="139" font-weight="500">1</text>
<pointer from="246 160" to="246 427" class="green" data-at="d1b" bend="0.12" />
<circle data-at="d1b+0.6" data-hide="1" cx="246" cy="441" r="9" fill="var(--green)" />
<text data-at="d1" x="975" y="110" class="ax">40 coolers, recorded at</text>
<text data-at="d1a" x="975" y="176" ring="d1a+0.2=black">$48,000</text>
<text data-at="d1b" x="975" y="270" class="ax">40 coolers at $120</text>
<text data-at="d1b" x="975" y="336" ring="d1b+0.4">$4,800</text>
<text data-at="d1c" x="975" y="430" hl="d1d=yellow*">Typed with an extra zero</text>
--- @d2
# Dot 2: a sale, and __@ti2=yellow no coolers__
timeline -2..9.4 pad=0
- @d2 year gray -2..4.5 December
- @d2 year gray 4.5..9.4 January
- @d2a 1 w=330 __@d2b December 28__ ;; Recorded: $18,000
- @d2 4.5 ^ w=300 Year-end
- @d2c 7 w=330 __@d2d January 3__ ;; 150 coolers leave
text @d2e It belongs in __@d2f=yellow* next year__
--- @d3
# Dot 3: __@ti3 half the usual price__
[left 38]
image cooler-sale 1:1 w=490
[right]
big @d3a 400 coolers for $24,000: __@d3b $60 each__
list ticks
- @d3c It was __@d3d a clearance sale__
- @d3e The sales director approved it // __@d3f in writing__, before the sale
text @d3g The amount is __@d3h* right__
--- @d4
# Dot 4: __@ti4 just like dot 2__?
svg h=548
<path class="gr" d="M166 476H905" /><text x="150" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M166 330H905" /><text x="150" y="343" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M166 184H905" /><text x="150" y="197" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M166 38H905" /><text x="150" y="51" text-anchor="end" class="ax">$60,000</text>
<text x="190" y="534" text-anchor="middle" class="ax">0</text><text x="330" y="534" text-anchor="middle" class="ax">100</text><text x="470" y="534" text-anchor="middle" class="ax">200</text><text x="610" y="534" text-anchor="middle" class="ax">300</text><text x="750" y="534" text-anchor="middle" class="ax">400</text><text x="890" y="534" text-anchor="middle" class="ax">500</text>
<path d="M190 476L883 42" stroke="var(--tint)" stroke-width="14" fill="none" />
<g fill="var(--quiet)"><circle cx="233" cy="450" r="8" /><circle cx="239" cy="445" r="8" /><circle cx="243" cy="443" r="8" /><circle cx="246" cy="443" r="8" /><circle cx="267" cy="428" r="8" /><circle cx="271" cy="425" r="8" /><circle cx="274" cy="423" r="8" /><circle cx="288" cy="418" r="8" /><circle cx="291" cy="413" r="8" /><circle cx="301" cy="407" r="8" /><circle cx="303" cy="408" r="8" /><circle cx="337" cy="380" r="8" /><circle cx="372" cy="365" r="8" /><circle cx="392" cy="354" r="8" /><circle cx="394" cy="349" r="8" /><circle cx="399" cy="349" r="8" /><circle cx="404" cy="346" r="8" /><circle cx="431" cy="329" r="8" /><circle cx="442" cy="318" r="8" /><circle cx="445" cy="317" r="8" /><circle cx="466" cy="303" r="8" /><circle cx="467" cy="309" r="8" /><circle cx="469" cy="310" r="8" /><circle cx="494" cy="291" r="8" /><circle cx="504" cy="280" r="8" /><circle cx="508" cy="273" r="8" /><circle cx="518" cy="280" r="8" /><circle cx="525" cy="275" r="8" /><circle cx="529" cy="256" r="8" /><circle cx="543" cy="254" r="8" /><circle cx="555" cy="247" r="8" /><circle cx="561" cy="245" r="8" /><circle cx="579" cy="232" r="8" /><circle cx="596" cy="222" r="8" /><circle cx="610" cy="213" r="8" /><circle cx="617" cy="209" r="8" /><circle cx="642" cy="188" r="8" /><circle cx="652" cy="191" r="8" /><circle cx="663" cy="183" r="8" /><circle cx="680" cy="181" r="8" /><circle cx="683" cy="168" r="8" /><circle cx="693" cy="168" r="8" /><circle cx="701" cy="154" r="8" /><circle cx="704" cy="146" r="8" /><circle cx="716" cy="147" r="8" /><circle cx="739" cy="136" r="8" /><circle cx="751" cy="125" r="8" /><circle cx="760" cy="119" r="8" /><circle cx="761" cy="119" r="8" /><circle cx="768" cy="116" r="8" /><circle cx="777" cy="103" r="8" /><circle cx="792" cy="99" r="8" /><circle cx="795" cy="98" r="8" /><circle cx="831" cy="77" r="8" /><circle cx="833" cy="80" r="8" /><circle cx="835" cy="72" r="8" /></g>
<circle cx="246" cy="126" r="9" fill="var(--text)" /><circle cx="190" cy="345" r="9" fill="var(--text)" /><circle cx="750" cy="301" r="9" fill="var(--text)" />
<g data-at="d4a" data-fx="ink"><circle cx="190" cy="213" r="9" fill="var(--text)" /></g>
<circle data-at="d4x" data-fx="fade" data-hide="1" cx="190" cy="213" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="d4x" data-hide="1" x="228" y="226" font-weight="500">4</text>
<pointer from="266 213" to="594 213" class="green" data-at="d4d" bend="0.06" />
<circle data-at="d4d+0.6" data-hide="1" cx="610" cy="213" r="9" fill="var(--green)" />
<text data-at="d4" x="975" y="70" hl="d4+0.6">$36,000, no coolers</text>
<text data-at="d4a" x="975" y="160" class="ax">In the warehouse's records</text>
<text data-at="d4a" x="975" y="212" hl="d4b">300 coolers, in June</text>
<text data-at="d4c" x="975" y="300" class="ax">In our file</text>
<text data-at="d4c" x="975" y="352" hl="d4c+0.2=yellow">Blank</text>
<text data-at="d4d" x="975" y="430" hl="d4e*">It moves to the line</text>
```

[d1] Dot 1 is 40 coolers for [d1a] $48,000. But at $120 each, that's [d1b] $4,800. The invoice says so, too. So it's [d1c] ten times too much, because somebody typed [d1d] an extra zero. [d2] Dot 2 is $18,000, and the warehouse shipped [ti2] no coolers for it that year. [d2a] It was recorded on [d2b] December 28. [d2c] But the coolers didn't leave until [d2d] January 3, and that's when they became the customer's. [d2e] So the sale belongs in [d2f] next year. [d3] Dot 3 is at [ti3] half the usual price. [d3a] It's 400 coolers for $24,000, or [d3b] $60 each. [d3c] But it was [d3d] a clearance sale, [d3e] and the sales director approved it [d3f] in writing, before the sale. [d3g] So the amount is [d3h] right. [d4] Dot 4 is $36,000, with no coolers. It looks [d4x] [ti4] just like dot 2. [d4a] But the warehouse did ship it: [d4b] 300 coolers, in June. [d4c] In our file, that field was left blank. [d4d] Fill it in, and dot 4 [d4e] moves to the line.

## How bad is it? (weigh)

```screen
# What stands out is __@ti1 one of three things__
buckets h=230
- @s1 ![marked-return] __@s1b=yellow* A misstatement__
  - @s1c 1: The extra zero
  - @s1d 2: The wrong year
- @s2 ![cooler-sale] __@s2b Unusual, but right__
  - @s2c 3: The clearance sale
- @s3 ![lost-records] __@s3b A data problem__
  - @s3c 4: The blank field
--- @amt
# Add up __@ti2 the misstatements__
table A dot | <What is wrong | <The assertion | Sales are too high by
- @a1 1 | <An extra zero | <__@a1b Accuracy__ | $43,200
- @a2 2 | <The wrong year | <__@a2b Cutoff__ | $18,000
- @a3 (total) Together | | | ((@a3b $61,200))
--- @tol
# Is that __@ti3 too much__?
stack max=61200 The two misstatements
- @tol gray 43200 $43,200 ;; Dot 1
- @tol gray 18000 $18,000 ;; Dot 2
stack max=61200 Tolerable misstatement for sales
- @to1 gray 50000 ((@to2=black $50,000))
text @to3 More than __@to4=yellow* we can accept__
--- @more
# Could there be __@ti4 more like these__?
[left 38]
image magnifier 1:1 w=450
[right]
list
- (!) @mo1 The extra zero: check // __@mo1b what else that person entered__
- (!) @mo2 The wrong year: look at // __@mo2b* every sale in late December__
text @pc PCAOB rules: investigate __@pc1 what was flagged__, // and consider __@pc2 what was not__
```

So what stands out is [ti1] one of three things. [s1] It's [s1b] a misstatement, [s1c] like the extra zero, [s1d] and the sale in the wrong year. [s2] It's [s2b] unusual, but right, [s2c] like the clearance sale. [s3] Or it's [s3b] a problem with the data, [s3c] like the blank. [amt] Now add up [ti2] the misstatements. [a1] Dot 1 made sales $43,200 too high, and that's about [a1b] accuracy. [a2] Dot 2 made them $18,000 too high, and that's [a2b] cutoff. [a3] Together, it's [a3b] $61,200. [tol] Is that [ti3] too much? [to1] Our tolerable misstatement for sales is [to2] $50,000. That's the most that we can let go in this one account. [to3] So these two alone are more than [to4] we can accept, and we ask Polar to correct them. [more] And there could be [ti4] more. [mo1] For the extra zero, you check [mo1b] what else that person entered. [mo2] And if one sale was recorded too early, others could be, too. So you look at [mo2b] every sale in late December. [pc] For a public company, PCAOB rules say to do two things: [pc1] investigate what was flagged, and think about [pc2] what wasn't.

## What if nothing stands out? (zero)

```screen
# If all 60 dots are on the line, __@ti1 are we done__?
svg h=548
<path class="gr" d="M166 476H905" /><text x="150" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M166 330H905" /><text x="150" y="343" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M166 184H905" /><text x="150" y="197" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M166 38H905" /><text x="150" y="51" text-anchor="end" class="ax">$60,000</text>
<text x="190" y="534" text-anchor="middle" class="ax">0</text><text x="330" y="534" text-anchor="middle" class="ax">100</text><text x="470" y="534" text-anchor="middle" class="ax">200</text><text x="610" y="534" text-anchor="middle" class="ax">300</text><text x="750" y="534" text-anchor="middle" class="ax">400</text><text x="890" y="534" text-anchor="middle" class="ax">500</text>
<path d="M190 476L883 42" stroke="var(--tint)" stroke-width="14" fill="none" />
<g fill="var(--quiet)"><circle cx="233" cy="450" r="8" /><circle cx="239" cy="445" r="8" /><circle cx="243" cy="443" r="8" /><circle cx="246" cy="443" r="8" /><circle cx="267" cy="428" r="8" /><circle cx="271" cy="425" r="8" /><circle cx="274" cy="423" r="8" /><circle cx="288" cy="418" r="8" /><circle cx="291" cy="413" r="8" /><circle cx="301" cy="407" r="8" /><circle cx="303" cy="408" r="8" /><circle cx="337" cy="380" r="8" /><circle cx="372" cy="365" r="8" /><circle cx="392" cy="354" r="8" /><circle cx="394" cy="349" r="8" /><circle cx="399" cy="349" r="8" /><circle cx="404" cy="346" r="8" /><circle cx="431" cy="329" r="8" /><circle cx="442" cy="318" r="8" /><circle cx="445" cy="317" r="8" /><circle cx="466" cy="303" r="8" /><circle cx="467" cy="309" r="8" /><circle cx="469" cy="310" r="8" /><circle cx="494" cy="291" r="8" /><circle cx="504" cy="280" r="8" /><circle cx="508" cy="273" r="8" /><circle cx="518" cy="280" r="8" /><circle cx="525" cy="275" r="8" /><circle cx="529" cy="256" r="8" /><circle cx="543" cy="254" r="8" /><circle cx="555" cy="247" r="8" /><circle cx="561" cy="245" r="8" /><circle cx="579" cy="232" r="8" /><circle cx="596" cy="222" r="8" /><circle cx="610" cy="213" r="8" /><circle cx="617" cy="209" r="8" /><circle cx="642" cy="188" r="8" /><circle cx="652" cy="191" r="8" /><circle cx="663" cy="183" r="8" /><circle cx="680" cy="181" r="8" /><circle cx="683" cy="168" r="8" /><circle cx="693" cy="168" r="8" /><circle cx="701" cy="154" r="8" /><circle cx="704" cy="146" r="8" /><circle cx="716" cy="147" r="8" /><circle cx="739" cy="136" r="8" /><circle cx="751" cy="125" r="8" /><circle cx="760" cy="119" r="8" /><circle cx="761" cy="119" r="8" /><circle cx="768" cy="116" r="8" /><circle cx="777" cy="103" r="8" /><circle cx="792" cy="99" r="8" /><circle cx="795" cy="98" r="8" /><circle cx="831" cy="77" r="8" /><circle cx="833" cy="80" r="8" /><circle cx="835" cy="72" r="8" /><circle cx="246" cy="441" r="8" /><circle cx="400" cy="345" r="8" /><circle cx="750" cy="126" r="8" /></g>
<circle data-at="fk1" data-hide="1" cx="470" cy="301" r="9" fill="var(--text)" />
<circle data-at="fk2" data-fx="fade" data-hide="1" cx="470" cy="301" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<text data-at="fk" x="975" y="162">A sale that never happened</text>
<text data-at="fk1" x="975" y="230" hl="fk1+0.2">200 coolers, $24,000</text>
<text data-at="fk2" x="975" y="360" hl="fk2+0.5=yellow*">Right on the line</text>
--- @q0
# When a test finds nothing, __@ti2 ask two things__
[left 38]
image fake-receipt 1:1 w=460
[right]
list numbers
- @q1 __@q1b Could it have found__ // what we're worried about? ;; @q1c Ours couldn't: both records were fake
- @q2 __@q2b Is the data reliable__?
text @q3 No exceptions is __@q3b=yellow* not proof__ // that nothing is wrong
```

Now say that all 60 dots are on the line. [ti1] Are we done? [fk] Somebody could make up a sale of [fk1] 200 coolers at the normal price, and fake the shipping record, too. Where's that dot? It's [fk2] right on the line, with all of the real ones. [q0] So when a test finds nothing, you [ti2] ask two things. [q1] [q1b] Could it have found what you're worried about? Ours [q1c] couldn't, because it only compares two records, and both of them were fake. [q2] And [q2b] is the data reliable? [q3] Finding no exceptions [q3b] isn't proof that nothing is wrong.

## Which chart, and which question? (pick)

```screen
# Each chart __@ti1 is good at one thing__
svg h=400
<g data-at="bar"><rect x="35" y="80" width="40" height="120" rx="3" fill="var(--quiet)" /><rect x="89" y="30" width="40" height="170" rx="3" fill="var(--quiet)" /><rect x="143" y="116" width="40" height="84" rx="3" fill="var(--quiet)" /><rect x="197" y="50" width="40" height="150" rx="3" fill="var(--quiet)" /><path d="M15 201.5H265" stroke="var(--text)" stroke-width="3" />
<text x="140" y="276" text-anchor="middle" hl="barb">Bar</text><text x="140" y="326" text-anchor="middle" class="ax">Groups, or</text><text x="140" y="368" text-anchor="middle" class="ax">the budget</text></g>
<g data-at="lin"><path d="M345 170L393 140L441 152L489 96L537 108L575 44" fill="none" stroke="var(--quiet)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><path d="M335 201.5H585" stroke="var(--text)" stroke-width="3" />
<text x="460" y="276" text-anchor="middle" hl="linb">Line</text><text x="460" y="326" text-anchor="middle" class="ax">Change</text><text x="460" y="368" text-anchor="middle" class="ax">over time</text></g>
<g data-at="sct"><circle cx="674" cy="182" r="8" fill="var(--quiet)" /><circle cx="700" cy="158" r="8" fill="var(--quiet)" /><circle cx="722" cy="164" r="8" fill="var(--quiet)" /><circle cx="752" cy="130" r="8" fill="var(--quiet)" /><circle cx="776" cy="138" r="8" fill="var(--quiet)" /><circle cx="798" cy="104" r="8" fill="var(--quiet)" /><circle cx="830" cy="90" r="8" fill="var(--quiet)" /><circle cx="854" cy="76" r="8" fill="var(--quiet)" /><circle cx="884" cy="46" r="8" fill="var(--quiet)" /><circle cx="712" cy="62" r="9" fill="var(--text)" /><circle cx="712" cy="62" r="24" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M655 201.5H905" stroke="var(--text)" stroke-width="3" />
<text x="780" y="276" text-anchor="middle" hl="sctb">Scatter plot</text><text x="780" y="326" text-anchor="middle" class="ax">Two numbers,</text><text x="780" y="368" text-anchor="middle" class="ax">and what is odd</text></g>
<g data-at="his"><rect x="988" y="172" width="28" height="28" rx="3" fill="var(--quiet)" /><rect x="1020" y="122" width="28" height="78" rx="3" fill="var(--quiet)" /><rect x="1052" y="50" width="28" height="150" rx="3" fill="var(--quiet)" /><rect x="1084" y="16" width="28" height="184" rx="3" fill="var(--quiet)" /><rect x="1116" y="72" width="28" height="128" rx="3" fill="var(--quiet)" /><rect x="1148" y="138" width="28" height="62" rx="3" fill="var(--quiet)" /><rect x="1180" y="178" width="28" height="22" rx="3" fill="var(--quiet)" /><path d="M975 201.5H1225" stroke="var(--text)" stroke-width="3" />
<text x="1100" y="276" text-anchor="middle" hl="hisb">Histogram</text><text x="1100" y="326" text-anchor="middle" class="ax">How many small,</text><text x="1100" y="368" text-anchor="middle" class="ax">how many large</text></g>
<g data-at="hea"><rect x="1312" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.12" /><rect x="1355" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="1398" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="1441" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="1484" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><rect x="1312" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="1355" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.5" /><rect x="1398" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.62" /><rect x="1441" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1484" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="1312" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="1355" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.36" /><rect x="1398" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.9" /><rect x="1441" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.5" /><rect x="1484" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.18" /><rect x="1312" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><rect x="1355" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.16" /><rect x="1398" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.28" /><rect x="1441" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="1484" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><path d="M1295 201.5H1545" stroke="var(--text)" stroke-width="3" />
<text x="1420" y="276" text-anchor="middle" hl="heab">Heat map</text><text x="1420" y="326" text-anchor="middle" class="ax">Where things</text><text x="1420" y="368" text-anchor="middle" class="ax">pile up</text></g>
--- @cat
# Four kinds of analytics, __@ti2 four questions__
table A kind | <Its question | <At Polar Inc.
- @w1 __@w1b Descriptive__ | <What happened? | <__@w1c Sales for each month__
- @w2 __@w2b Diagnostic__ | <Why did it happen? | <__@w2c Why June was high__
- @w3 __@w3b Predictive__ | <What is likely? | <__@w3c Next year's bad debts__
- @w4 __@w4b Prescriptive__ | <What should we do? | <__@w4c Which customers to test__
```

We used a scatter plot, because each chart [ti1] is good at one thing. [bar] [barb] A bar chart compares groups. Or it compares this year with the budget, which is called variance analysis. [lin] [linb] A line chart shows change over time, and that's trend analysis. [sct] [sctb] A scatter plot shows how two numbers go together, and what's odd. [his] [hisb] A histogram shows how many are small, and how many are large. [hea] [heab] And a heat map shows where things pile up, like who posts entries, and at what hour. [cat] The exam also sorts analytics by [ti2] the question that they answer. [w1] What happened? That's [w1b] descriptive, like Polar's [w1c] sales for each month. [w2] Why did it happen? That's [w2b] diagnostic, like finding out [w2c] why June was high. [w3] What's likely to happen? That's [w3b] predictive, like [w3c] next year's bad debts. [w4] And what should we do about it? That's [w4b] prescriptive, like a tool that tells us [w4c] which customers to test. Most of what auditors do today is one of the first two.

## A line from three years of data (model)

```screen
# When there is no single price, use __@ti1 a regression__
[left 38]
image stadium-seats 1:1 w=490
[right]
big @cu0 Cub Entertainment sells tickets
list plain
- @cu1 Its prices __@cu1b change all the time__
- @cu2 So the software finds the line, // from __@cu2b 36 months of data__
--- @reg
# The line takes in __@ti2 all of the months__
svg h=548
<path class="gr" d="M210 476H890" /><text x="190" y="489" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M210 347H890" /><text x="190" y="360" text-anchor="end" class="ax">$1 million</text>
<path class="gr" d="M210 219H890" /><text x="190" y="232" text-anchor="end" class="ax">$2 million</text>
<path class="gr" d="M210 90H890" /><text x="190" y="103" text-anchor="end" class="ax">$3 million</text>
<text x="224" y="534" text-anchor="middle" class="ax">0</text><text x="386" y="534" text-anchor="middle" class="ax">20,000</text><text x="549" y="534" text-anchor="middle" class="ax">40,000</text><text x="712" y="534" text-anchor="middle" class="ax">60,000</text><text x="874" y="534" text-anchor="middle" class="ax">80,000</text>
<g data-at="re1+0.0" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="377" cy="351" r="9" /><circle cx="379" cy="324" r="9" /><circle cx="387" cy="356" r="9" /><circle cx="397" cy="382" r="9" /><circle cx="406" cy="315" r="9" /><circle cx="435" cy="336" r="9" /></g>
<g data-at="re1+0.2" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="441" cy="329" r="9" /><circle cx="442" cy="305" r="9" /><circle cx="476" cy="326" r="9" /><circle cx="485" cy="295" r="9" /><circle cx="492" cy="299" r="9" /><circle cx="504" cy="280" r="9" /></g>
<g data-at="re1+0.4" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="526" cy="268" r="9" /><circle cx="558" cy="266" r="9" /><circle cx="567" cy="271" r="9" /><circle cx="574" cy="244" r="9" /><circle cx="578" cy="175" r="9" /><circle cx="586" cy="200" r="9" /></g>
<g data-at="re1+0.6" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="596" cy="186" r="9" /><circle cx="600" cy="238" r="9" /><circle cx="640" cy="198" r="9" /><circle cx="660" cy="210" r="9" /><circle cx="666" cy="157" r="9" /><circle cx="683" cy="172" r="9" /></g>
<g data-at="re1+0.8" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="694" cy="129" r="9" /><circle cx="704" cy="177" r="9" /><circle cx="720" cy="143" r="9" /><circle cx="722" cy="157" r="9" /><circle cx="731" cy="134" r="9" /><circle cx="743" cy="146" r="9" /></g>
<g data-at="re1+1.0" data-fx="fade" data-hide="1" fill="var(--quiet)"><circle cx="768" cy="104" r="9" /><circle cx="769" cy="97" r="9" /><circle cx="774" cy="80" r="9" /><circle cx="792" cy="94" r="9" /><circle cx="798" cy="121" r="9" /><circle cx="804" cy="85" r="9" /></g>
<path data-at="re2" data-fx="sweep" data-d="1" data-hide="1" d="M224 457L874 45" stroke="var(--green)" stroke-width="5" fill="none" />
<text data-at="re1" x="975" y="140" class="ax">Each dot is one month:</text>
<text data-at="re1" x="975" y="190" class="ax">visitors, and ticket revenue</text>
<text data-at="re2" x="975" y="310" hl="re3">$150,000, plus</text>
<text data-at="re2" x="975" y="360" hl="re4*">$40 for each visitor</text>
<text data-at="drv" x="975" y="450" hl="drv2*">Visitors: the driver</text>
--- @thr
# Before you trust the line, __@ti3 ask three things__
table Ask | <At Cub Entertainment
- @t1 __@t1b Does it fit?__ | <R-squared is 0.94: visitors explain // __@t1c 94% of the ups and downs__
- @t2 __@t2b Is it independent?__ | <The count comes from the turnstiles, // __@t2c* not from accounting__
- @t3 __@t3b Is it reliable?__ | <We tested the controls // over __@t3c the turnstiles__
--- @dec
# December: __@ti4=yellow $900,000__ more than the line says
eq @us1 $150,000 | + | $40 × 50,000 visitors | = | @us2 ((@us2+0.3 $2,150,000))
stack max=3050000 The books: $3,050,000
- @de1 gray 2150000 $2,150,000 ;; What we expect
- @de2 green 900000 $900,000 ;; The difference
text @gc $850,000 of it is __@gc2=yellow gift cards__ that nobody has used yet: // __@gc3* a liability__, and not revenue
--- @rest
# What about __@rest2 the other $50,000__?
stack max=900000 The difference: $900,000
- @rest gray 850000 $850,000 ;; Gift cards: explained
- @rest green 50000 $50,000
stack max=900000 We look into a difference of more than
- @lim gray 150000 ((@lim+0.3=black $150,000))
text @set We set that __@set2 before we started__
text @rest3 Small enough __@rest3b* to accept__
```

At Polar, the price gave us the line. [cu0] Cub Entertainment sells tickets, [cu1] and its prices [cu1b] change all the time. [cu2] So we use [ti1] a regression. The software finds the line, from [cu2b] 36 months of data. [reg] [re1] Each dot is one month: how many people came, and what the tickets brought in. The line comes as close as it can to [ti2] all of them. [re2] It says [re3] $150,000, plus [re4] $40 for each visitor. [drv] Since the visitors explain the revenue, they're called [drv2] the driver. [thr] But before you trust a line, [ti3] ask three things. [t1] [t1b] Does it fit? R squared is 0.94, so visitors explain [t1c] 94 percent of the ups and downs. [t2] [t2b] Is it independent? The count comes from the turnstiles, and [t2c] not from accounting. If you used receivables, a fake sale would raise both, and nothing would stand out. [t3] And [t3b] is it reliable? We tested the controls over [t3c] the turnstiles. [dec] Now use it for the year that we're auditing. December had 50,000 visitors, [us1] so we expect [us2] $2,150,000. [de1] The books say $3,050,000. [de2] That's [ti4] $900,000 too much. [gc] So we ask why, and look at the papers. Cub sold $850,000 of [gc2] gift cards that month, and called it ticket revenue. Nobody has used them yet, so it isn't revenue. [gc3] It's a liability. [rest] What about [rest2] the other $50,000? Before we started, we decided to look into any difference of more than [lim] $150,000. You [set] set that [set2] first, so that nobody can move it later to make a problem go away. This one is well under that, [rest3] so it's small enough [rest3b] to accept.

## Too many eights (ben)

```screen
# __@ti1 Benford's law__: how often each first digit comes up
svg h=520
<column x="30" y="73" width="90" height="357" class="gray" data-at="bg+0.00" /><path data-at="b1" data-fx="fade" data-hide="1" d="M20 54h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="75" y="486" text-anchor="middle">1</text>
<column x="200" y="221" width="90" height="209" class="gray" data-at="bg+0.06" /><path data-at="b1+0.68" data-fx="fade" data-hide="1" d="M190 210h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="245" y="486" text-anchor="middle">2</text>
<column x="370" y="282" width="90" height="148" class="gray" data-at="bg+0.12" /><path data-at="b1+0.86" data-fx="fade" data-hide="1" d="M360 274h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="415" y="486" text-anchor="middle">3</text>
<column x="540" y="315" width="90" height="115" class="gray" data-at="bg+0.18" /><path data-at="b1+1.04" data-fx="fade" data-hide="1" d="M530 309h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="585" y="486" text-anchor="middle">4</text>
<column x="710" y="336" width="90" height="94" class="gray" data-at="bg+0.24" /><path data-at="b1+1.22" data-fx="fade" data-hide="1" d="M700 331h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="755" y="486" text-anchor="middle">5</text>
<column x="880" y="351" width="90" height="79" class="gray" data-at="bg+0.30" /><path data-at="b1+1.40" data-fx="fade" data-hide="1" d="M870 346h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="925" y="486" text-anchor="middle">6</text>
<column x="1050" y="361" width="90" height="69" class="gray" data-at="bg+0.36" /><path data-at="b1+1.58" data-fx="fade" data-hide="1" d="M1040 358h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="1095" y="486" text-anchor="middle">7</text>
<column x="1220" y="307" width="90" height="123" class="green" data-at="bg+0.42" /><path data-at="b1+1.76" data-fx="fade" data-hide="1" d="M1210 366h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="1265" y="486" text-anchor="middle">8</text>
<column x="1390" y="376" width="90" height="54" class="gray" data-at="bg+0.48" /><path data-at="b2" data-fx="fade" data-hide="1" d="M1380 373h110" stroke="var(--text)" stroke-width="6" fill="none" /><text x="1435" y="486" text-anchor="middle">9</text>
<text data-at="b1" data-hide="1" x="75" y="34" text-anchor="middle" hl="b1+0.3">30%</text><text data-at="b2" data-hide="1" x="1435" y="349" text-anchor="middle" hl="b2+0.3">5%</text>
<text data-at="b8" data-hide="1" x="1265" y="283" text-anchor="middle" ring="b8+0.2*">10%</text>
<path data-at="b1" d="M560 48h70" stroke="var(--text)" stroke-width="6" fill="none" /><text data-at="b1" x="655" y="61">What Benford's law expects</text>
<text data-at="bg" x="560" y="122" class="ax">The columns: 2,000 payments at Grizzly Inc.</text>
--- @cl
# Why so many __@ti2 eights__?
[left 38]
image fake-vendor 1:1 w=490
[right]
list plain
- @cl1 Payments of __@cl1b $10,000 or more__ // need a manager's approval
- @cl2 A clerk set up __@cl2b=yellow a fake vendor__
- @cl3 And billed __@cl3b=yellow* $8,000 to $8,999__ each time
--- @nof
# Benford's law __@ti3=yellow doesn't fit everything__
cards h=230
- @n1 ![check] __@n1b Assigned // numbers__ ;; On checks
- @n2 ![lunch-half] __@n2b A limit__ ;; On meals
- @n3 ![price-list] __@n3b Set prices__ ;; From a price list
- @n4 ![three-folders] __@n4b A small file__ ;; Under 1,000
```

One more kind of chart. In many sets of amounts, [b1] about 30 percent start with a 1, and the share falls, down to [b2] about 5 percent for a 9. That's [ti1] Benford's law. [bg] At Grizzly, an auditor looks at 2,000 vendor payments, and [b8] 10 percent of them start with an 8. That's almost twice what the law expects. [cl] Why so many [ti2] eights? [cl1] At Grizzly, a payment of [cl1b] $10,000 or more needs a manager's approval. [cl2] A clerk had set up [cl2b] a fake vendor, [cl3] and billed [cl3b] $8,000 to $8,999 each time. [nof] But Benford's law [ti3] doesn't fit everything. [n1] Not [n1b] assigned numbers, like the numbers on checks. [n2] Not [n2b] amounts with a limit, like meals with a daily cap. [n3] Not [n3b] set prices from a list. [n4] And not [n4b] a small file, where a few odd amounts can change everything.

## From the chart to the answer (recap)

```screen
# The chart shows you where, and __@ti1 you find out why__
recap
- @r1 :target: Expect | Know what you expect __@z1* before you look__
- @r2 :chart-scatter: Look | A scatter plot shows __@z2* what doesn't fit__
- @r3 :search: Find out | A misstatement, __@z3* unusual but right__, or bad data
- @r4 :sigma: Add up | Against tolerable misstatement. __@z4* Are there more?__
- @r5 :circle-dashed: Nothing? | Ask if the test __@z5* could have found it__
- @r6 :trending-up: Regression | A good fit, __@z6* independent__, and reliable
```

So the chart shows you where to look, and [ti1] you find out why. [r1] Know what you expect [z1] before you look. [r2] Use a scatter plot to see [z2] what doesn't fit. [r3] Then find out if it's a misstatement, [z3] unusual but right, or bad data. [r4] Add up the misstatements, compare them with tolerable misstatement, and ask if [z4] there are more. [r5] If nothing stands out, ask if the test [z5] could have found it. [r6] And with a regression, you want a good fit, and a driver that's [z6] independent and reliable.

## Where to go next (outro)

[links] So a dot that stands out is only a question, and the papers have the answer. [next] In the next video, we'll test a whole year of journal entries, and see which ones to pull.
