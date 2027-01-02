---
number: 6.1
title: One risk, from SWOT // to a response
subtitle: Five answers, and what each one costs
bear: crystal-ball
voice: Reece
spoken: shine
links: Risk Management: the chapter, its practice questions, and a simulation
---

## Three people, one risk (hook)

```screen
# __@ti1* Enterprise risk management__, in three steps
cards h=250
- @a ![telescope] Find the risk ;; What could go wrong?
- @b ![scale] Rate it ;; How bad would it be?
- @c ![signpost] Respond to it ;; What will you do about it?
--- @sl
# Sloth Security is about to __@ti2 bid on a big contract__
[left 42]
image team 4:3 w=560
[right]
big @d0 It protects other // companies' computers
list plain
- @d2 The customer is __@d2b the government__
- @d1 Only __@d1b three engineers__ know it all
- @d3 Bigger rivals want the contract, too
- @d4 And they are __@d4b=yellow hiring__
--- @ph
# What if one of them gets __@ti3 a phone call__?
[left 38]
image phonecall 1:1 w=440
[right]
big @e1 Five things to do about it
list plain
- @e2 One is __@e2b the cheapest by far__
- @e3 And it __@e3b=yellow still isn't good enough__
```

[ti1] Enterprise risk management is how a company deals with the things that could go wrong. [a] It finds its risks. [b] It decides how bad each one would be. [c] And then it chooses what to do about them. [sl] Take Sloth Security. [d0] It protects other companies' computers, and it's about to [ti2] bid on a big contract. [d2] The customer is [d2b] the government. [d1] Only [d1b] three of its engineers know how everything works. [d3] Bigger companies want the same contract, [d4] and they're [d4b] hiring. [ph] So what if one of the three gets [ti3] a phone call? [e1] There are five things that Sloth can do about it. [e2] One of them is [e2b] the cheapest by far, [e3] and it [e3b] still isn't good enough. [title] In this video, we'll see [swot] where the risk came from, [limits] how much risk is too much, [map] where this one goes on a map, and [first] what to work on first. Then we'll go through [five] five ways to respond, [cost] what each one costs, and [enough] why the cheapest one fails. Last, [esg] we'll do the same with a flood.

## Where the risk came from (swot)

```screen
# A __@ti1 SWOT analysis__ sorts the facts
table  | Helps | Hurts
- @in __@in2 Internal__ ;; Inside the company | @s __@s2* Strength__ ;; Its own software | @w __@w2* Weakness__ ;; Three key engineers
- @ex __@ex2 External__ ;; The world around it | @o __@o2* Opportunity__ ;; A growing market | @t __@t2* Threat__ ;; Larger rivals move in
text @trap Ask: is this __@trap2 about the company__, or __@trap3 about the world around it__?
--- @pair
# Put __@ti2 the weakness beside the threat__
cards join=+|= h=230
- @p1 ![team] Weakness ;; Three key people
- @p2 ![boss] Threat ;; Rivals are hiring
- @p3 ![leaving] The risk ;; __@p3b* An engineer leaves__
```

Sloth starts with [ti1] a SWOT analysis. That's strengths, weaknesses, opportunities, and threats. [in] The top row is [in2] inside the company. [s] Its own software is [s2] a strength. [w] Depending on three people is [w2] a weakness. [ex] The bottom row is [ex2] outside the company. [o] A growing market is [o2] an opportunity, [t] and larger rivals moving in are [t2] a threat. [trap] The exam likes to mix up the two rows. So ask, is this [trap2] about the company itself, or [trap3] about the world around it? [pair] A list like that doesn't do much on its own. So put [ti2] the weakness beside the threat. [p1] Sloth depends on three people, [p2] and larger companies would love to hire them. [p3] Now you can name the risk. [p3b] An engineer leaves in the middle of the contract.

## How much risk is too much? (limits)

```screen
# COSO: risk is __@ti1* part of the strategy__
svg h=470
<trail y="170" stops="g 150, o 470, p 790, r 1110, i 1430" />
<g data-at="g"><icon name="landmark" x="150" y="80" size="64" /><text x="150" y="246" text-anchor="middle" class="sm">Governance<tspan x="150" dy="42">and Culture</tspan></text></g><text data-at="g" x="150" y="346" text-anchor="middle" class="sm ax">Who is in charge?</text>
<g data-at="o"><icon name="compass" x="470" y="80" size="64" /><text x="470" y="246" text-anchor="middle" class="sm">Strategy and<tspan x="470" dy="42">Objective-Setting</tspan></text></g><text data-at="o" x="470" y="346" text-anchor="middle" class="sm ax">How much risk?</text>
<g data-at="p"><icon name="gauge" x="790" y="80" size="64" class="green" /><text x="790" y="246" text-anchor="middle" class="sm" hl="p2*">Performance</text></g><text data-at="p" x="790" y="346" text-anchor="middle" class="sm ax">Find, rate, respond</text>
<g data-at="r"><icon name="refresh-cw" x="1110" y="80" size="64" /><text x="1110" y="246" text-anchor="middle" class="sm">Review and<tspan x="1110" dy="42">Revision</tspan></text></g><text data-at="r" x="1110" y="346" text-anchor="middle" class="sm ax">Does it still work?</text>
<g data-at="i"><icon name="megaphone" x="1430" y="80" size="64" /><text x="1430" y="246" text-anchor="middle" class="sm">Information,<tspan x="1430" dy="42">Communication,</tspan><tspan x="1430" dy="42">and Reporting</tspan></text></g><text data-at="i" x="1430" y="388" text-anchor="middle" class="sm ax">Who must know?</text>
small COSO: the Committee of Sponsoring Organizations of the Treadway Commission
--- @app
# The board and the managers __@ti2 each set something__
buckets h=230
- @a1 ![board] __@a1b* Risk appetite__ ;; Set by the board
  - @a2 The __@a2b kinds and the amount__ // of risk that it will take
- @t1 ![height-bar] __@t1b* Tolerance__ ;; Set by management
  - @t2 A limit that you can __@t2b measure__, // for one goal
--- @lim
# At Sloth Security, the limit is __@ti3 $500,000__ a loss
[left 36]
image safety-margin-cliff 1:1 w=450
[right]
stack max=1000000 What one loss could cost
- @n1 green 500000 __@n1b $0 to $500,000__ ;; Within the tolerance
- @n2 (hatch) 500000 __@n2b=yellow Above $500,000__ ;; Too much
```

There's a well-known framework for this, from a group called COSO. Its main point is that risk is [ti1] part of the strategy, and not something to check afterward. It has five parts. [g] First, who's in charge of risk? [o] Next, how much risk do we want? [p] Then comes [p2] performance. That's where you find a risk, rate it, and respond to it. It's the part that we're in now. [r] After that, check that it still works, [i] and tell the people who need to know. [app] There are two limits to keep apart, and [ti2] different people set them. [a1] The board sets [a1b] the risk appetite. [a2] That's the big picture: [a2b] the kinds and the amount of risk that the company is willing to take. [t1] Management sets [t1b] the tolerance. [t2] It's narrower. It's a limit that you can [t2b] measure, for one goal. [lim] At Sloth, no single loss may be more than [ti3] $500,000. [n1] Anything [n1b] up to that is within the tolerance. [n2] Anything [n2b] above it is too much. Remember that number, because we'll need it.

## Put it on the map (map)

```screen
# A __@ti1 heat map__ shows how bad a risk is
[left 66]
svg h=620 w=1040
<text class="ax" x="176" y="40" text-anchor="end">Likelihood</text>
<rect x="200" y="70" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="218" y="182">Monitor</text>
<rect x="470" y="70" width="264" height="132" fill="var(--line)" />
<text class="sm ax" x="488" y="182">Significant</text>
<rect x="740" y="70" width="264" height="132" fill="var(--ahead)" />
<text class="sm ax" x="758" y="182">Critical</text>
<rect x="200" y="208" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="218" y="320">Low</text>
<rect x="470" y="208" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="488" y="320">Monitor</text>
<rect x="740" y="208" width="264" height="132" fill="var(--line)" />
<text class="sm ax" x="758" y="320">Significant</text>
<rect x="200" y="346" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="218" y="458">Low</text>
<rect x="470" y="346" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="488" y="458">Low</text>
<rect x="740" y="346" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="758" y="458">Monitor</text>
<text class="ax" x="176" y="149" text-anchor="end">High</text>
<text class="ax" x="176" y="287" text-anchor="end">Medium</text>
<text class="ax" x="176" y="425" text-anchor="end">Low</text>
<text class="ax" x="332" y="528" text-anchor="middle">Low</text>
<text class="ax" x="602" y="528" text-anchor="middle">Medium</text>
<text class="ax" x="872" y="528" text-anchor="middle">High</text>
<text class="ax" x="602" y="590" text-anchor="middle">Impact</text>
<path data-at="l1!" data-fx="fade" d="M200 136H464" stroke="var(--green)" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14" />
<path data-at="i1!" data-fx="fade" d="M602 484V346" stroke="var(--green)" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14" />
<g data-at="dot!" data-fx="fade"><circle cx="602" cy="120" r="20" fill="var(--green)" /></g>
[right]
list plain
- @like Likelihood // __@l2b 40%__ a year: __@l1* high__
- @imp Impact // __@i2b $1,000,000__: __@i1* medium__
- @sig So it is // __@sig2* significant__
--- @bth
# You need __@ti2 both ratings__
[left 66]
svg h=620 w=1040
<text class="ax" x="176" y="40" text-anchor="end">Likelihood</text>
<rect x="200" y="70" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="218" y="182">Monitor</text>
<rect x="470" y="70" width="264" height="132" fill="var(--line)" />
<text class="sm ax" x="488" y="182">Significant</text>
<rect x="740" y="70" width="264" height="132" fill="var(--ahead)" />
<text class="sm ax" x="758" y="182">Critical</text>
<rect x="200" y="208" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="218" y="320">Low</text>
<rect x="470" y="208" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="488" y="320">Monitor</text>
<rect x="740" y="208" width="264" height="132" fill="var(--line)" />
<text class="sm ax" x="758" y="320">Significant</text>
<rect x="200" y="346" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="218" y="458">Low</text>
<rect x="470" y="346" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="488" y="458">Low</text>
<rect x="740" y="346" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="758" y="458">Monitor</text>
<text class="ax" x="176" y="149" text-anchor="end">High</text>
<text class="ax" x="176" y="287" text-anchor="end">Medium</text>
<text class="ax" x="176" y="425" text-anchor="end">Low</text>
<text class="ax" x="332" y="528" text-anchor="middle">Low</text>
<text class="ax" x="602" y="528" text-anchor="middle">Medium</text>
<text class="ax" x="872" y="528" text-anchor="middle">High</text>
<text class="ax" x="602" y="590" text-anchor="middle">Impact</text>
<circle cx="602" cy="120" r="20" fill="var(--quiet)" />
<g data-at="c1!" data-fx="fade"><circle cx="332" cy="120" r="20" fill="var(--green)" /></g>
<g data-at="q1!" data-fx="fade"><circle cx="872" cy="396" r="20" fill="var(--green)" /></g>
[right]
list plain
- @cof A printer jams ;; @c1 Often, but it __@c1b hardly matters__
- @qua An earthquake ;; @q1 Costly, but __@q1b very rare__
- @mon Both // __@mon2* Keep an eye on it__
--- @inh
# This was the risk __@ti3 before anyone did anything__
[left 38]
image storm-or-sail 1:1 w=460
[right]
list plain
- @h1 __@h1b* Inherent risk__ ;; @h2 Before the company acts
- @h3 __@h3b* Residual risk__ ;; @h4 What is left after it acts
```

So how bad is this risk? Put it on [ti1] a heat map, which rates every risk two ways. [like] First, the likelihood. How likely is it? Sloth thinks there's a [l2b] 40% chance that it loses an engineer this year. [l1] That's high. [imp] Then, the impact. How much would it hurt? About [i2b] $1,000,000, between the late work and finding somebody new. [i1] For Sloth, that's medium. A loss that could close the company would be high. [dot] So the dot goes here, [sig] and the risk is [sig2] significant. [bth] You need [ti2] both ratings. [cof] A printer jams all the time, [c1] but it [c1b] hardly matters. That's over on the left. [qua] An earthquake would cost a fortune, [q1] but here, it's [q1b] very rare. That's at the bottom. [mon] With both of those, you just [mon2] keep an eye on them. [inh] One more pair of terms. What we rated is the risk [ti3] before anyone did anything. [h1] That's called [h1b] the inherent risk. [h2] [h3] The [h3b] residual risk [h4] is what's left after the company acts. We'll get to that.

## Two risks in the same box (first)

```screen
# Two risks in one box: __@ti1 which goes first__?
[left 38]
image slow-and-fast-fuse 1:1 w=460
[right]
list plain
- @r1 Rivals __@r1b take the clients__ ;; @r2 Over about __@r2b three years__
- @r3 An __@r3b engineer leaves__ ;; @r4 In __@r4b two weeks__
--- @gr
# Same size, but __@ti2=yellow one gives you no time__
svg h=480
<path d="M100 60V410H1560" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M102 408C118 408 122 104 150 104H1560" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" data-at="fast" data-fx="draw" data-d="1.6" />
<path d="M102 408C700 390 1060 260 1560 122" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="slow" data-fx="draw" data-d="1.8" />
<text data-at="fast" x="190" y="164" font-weight="500">An engineer leaves</text>
<text data-at="slow" x="960" y="372" font-weight="500">Rivals take the clients</text>
<text x="100" y="26" class="ax">Impact on Sloth Security</text>
<text x="100" y="462" class="ax">Today</text><text x="1560" y="462" text-anchor="end" class="ax">Three years</text>
--- @cri
# COSO's __@ti3 five ways to rank__ them
table To compare | Ask
- @v1 __@v1b* Velocity__ | @v2 How __@v2b fast__ does it hit?
- @k1 __@k1b* Persistence__ | @k2 How __@k2b long__ does it last?
- @y1 __@y1b* Recovery__ | @y2 Can we __@y2b get back within our tolerance__?
- @u1 __@u1b* Adaptability__ | @u2 Can we __@u2b adjust__ to it?
- @x1 __@x1b* Complexity__ | @x2 How __@x2b wide__ does it reach?
```

Now say that Sloth has a second risk in that same box. [ti1] Which one does it work on first? [r1] Its rivals could [r1b] take its clients, too. [r2] But that would build up over about [r2b] three years. [r3] When an [r3b] engineer leaves, [r4] you get [r4b] two weeks. [gr] So look at the two over time. [slow] One loss comes slowly, and Sloth has time to react. [fast] The other hits almost at once. They're the same size, but [ti2] one gives you no time. So the engineers go first. [cri] COSO lists [ti3] five things to compare when the ratings don't settle it. [v1] We just used [v1b] velocity, [v2] which is how [v2b] fast a risk hits you. [k1] [k1b] Persistence is [k2] how [k2b] long it lasts. [y1] [y1b] Recovery is [y2] whether you can [y2b] get back within your tolerance at all. [u1] [u1b] Adaptability is [u2] whether you can [u2b] adjust to it. [x1] And [x1b] complexity is [x2] how [x2b] wide it reaches inside the company.

## Five ways to respond (five)

```screen
# Each response __@ti1 moves the risk__ its own way
[left 66]
svg h=640 w=1040
<text class="ax" x="176" y="86" text-anchor="end">Likelihood</text>
<rect x="200" y="112" width="264" height="132" fill="var(--building)" />
<rect x="470" y="112" width="264" height="132" fill="var(--line)" />
<rect x="740" y="112" width="264" height="132" fill="var(--ahead)" />
<rect x="200" y="250" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="470" y="250" width="264" height="132" fill="var(--building)" />
<rect x="740" y="250" width="264" height="132" fill="var(--line)" />
<rect x="200" y="388" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="470" y="388" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="740" y="388" width="264" height="132" fill="var(--building)" />
<text class="ax" x="176" y="191" text-anchor="end">High</text>
<text class="ax" x="176" y="329" text-anchor="end">Medium</text>
<text class="ax" x="176" y="467" text-anchor="end">Low</text>
<text class="ax" x="332" y="570" text-anchor="middle">Low</text>
<text class="ax" x="602" y="570" text-anchor="middle">Medium</text>
<text class="ax" x="872" y="570" text-anchor="middle">High</text>
<text class="ax" x="602" y="630" text-anchor="middle">Impact</text>
<circle cx="602" cy="160" r="20" fill="var(--text)" />
<text data-at="ac2!" data-fx="fade" x="602" y="226" text-anchor="middle" font-weight="500">Accept</text>
<path d="M602 130L602 58" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="av2!" data-fx="draw" data-d="0.8" /><circle data-at="av2!+0.6" data-fx="fade" cx="602" cy="30" r="17" fill="#ffffff" stroke="var(--green)" stroke-width="6" /><text data-at="av2!+0.6" data-fx="fade" x="636" y="43" font-weight="500">Avoid</text>
<path d="M632 160L842 160" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="pu2!" data-fx="draw" data-d="0.8" /><circle data-at="pu2!+0.6" data-fx="fade" cx="872" cy="160" r="20" fill="var(--green)" /><text data-at="pu2!+0.6" data-fx="fade" x="872" y="226" text-anchor="middle" font-weight="500">Pursue</text>
[right]
list plain
- @ac __@acb* Accept__: do nothing
- @av __@avb* Avoid__: don't bid
- @pu __@pub* Pursue__: bid on two
- @re Reduce: pay a bonus
- @sh Share: hire a backup
--- @two
# Two responses __@ti2 make the loss smaller__
[left 66]
svg h=640 w=1040
<text class="ax" x="176" y="86" text-anchor="end">Likelihood</text>
<rect x="200" y="112" width="264" height="132" fill="var(--building)" />
<rect x="470" y="112" width="264" height="132" fill="var(--line)" />
<rect x="740" y="112" width="264" height="132" fill="var(--ahead)" />
<rect x="200" y="250" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="470" y="250" width="264" height="132" fill="var(--building)" />
<rect x="740" y="250" width="264" height="132" fill="var(--line)" />
<rect x="200" y="388" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="470" y="388" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<rect x="740" y="388" width="264" height="132" fill="var(--building)" />
<text class="ax" x="176" y="191" text-anchor="end">High</text>
<text class="ax" x="176" y="329" text-anchor="end">Medium</text>
<text class="ax" x="176" y="467" text-anchor="end">Low</text>
<text class="ax" x="332" y="570" text-anchor="middle">Low</text>
<text class="ax" x="602" y="570" text-anchor="middle">Medium</text>
<text class="ax" x="872" y="570" text-anchor="middle">High</text>
<text class="ax" x="602" y="630" text-anchor="middle">Impact</text>
<circle cx="602" cy="160" r="20" fill="var(--text)" />
<text data-at="ac2!" data-fx="fade" x="622" y="226" font-weight="500">Accept</text>
<path d="M602 130L602 58" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="av2!" data-fx="draw" data-d="0.8" /><circle data-at="av2!+0.6" data-fx="fade" cx="602" cy="30" r="17" fill="#ffffff" stroke="var(--green)" stroke-width="6" /><text data-at="av2!+0.6" data-fx="fade" x="636" y="43" font-weight="500">Avoid</text>
<path d="M632 160L842 160" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="pu2!" data-fx="draw" data-d="0.8" /><circle data-at="pu2!+0.6" data-fx="fade" cx="872" cy="160" r="20" fill="var(--green)" /><text data-at="pu2!+0.6" data-fx="fade" x="872" y="226" text-anchor="middle" font-weight="500">Pursue</text>
<path d="M602 190L602 406" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="re2!" data-fx="draw" data-d="0.8" /><circle data-at="re2!+0.6" data-fx="fade" cx="602" cy="436" r="20" fill="var(--green)" /><text data-at="re2!+0.6" data-fx="fade" x="602" y="502" text-anchor="middle" font-weight="500">Reduce</text>
<path d="M572 160L362 160" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="sh2!" data-fx="draw" data-d="0.8" /><circle data-at="sh2!+0.6" data-fx="fade" cx="332" cy="160" r="20" fill="var(--green)" /><text data-at="sh2!+0.6" data-fx="fade" x="332" y="226" text-anchor="middle" font-weight="500">Share</text>
[right]
list plain
- @ac __@acb* Accept__: do nothing
- @av __@avb* Avoid__: don't bid
- @pu __@pub* Pursue__: bid on two
- @re __@reb* Reduce__: pay a bonus
- @sh __@shb* Share__: hire a backup
--- @shr
# Shared, but __@ti3=yellow not gone__
[left 38]
image insurance 1:1 w=460
[right]
big @z1 Three ways to share a risk
list
- @z2 Insurance
- @z3 Hedging
- @z4 Outsourcing
text @z5 Somebody else __@z5b is paid to carry it__
--- @wh
# On the exam: __@ti4 which response is it__?
table What a company does | The response
- @m1 Buys property insurance | @m1b __@m1c Share__
- @m2 Leaves a foreign market | @m2b __@m2c Avoid__
- @m3 Adds a second approval to payments | @m3b __@m3c Reduce__
- @m4 Grows faster in a risky market | @m4b __@m4c Pursue__
- @m5 Ignores small price swings | @m5b __@m5c Accept__
```

There are five ways to respond, and each one [ti1] moves the risk its own way. [ac] Sloth can [acb] accept the risk, and do nothing. [ac2] The dot stays where it is. That's fine when the risk is within your appetite. [av] It can [avb] avoid the risk, and not bid at all. [av2] Now the risk is off the map, but so is the contract. [pu] It can [pub] pursue the risk. That means taking more of it on purpose, to do better. Sloth could bid on two contracts at once, [pu2] and then losing somebody would hurt even more. [two] The other two [ti2] make the loss smaller. [re] Sloth can [reb] reduce the risk. If it pays the three of them a bonus to stay, [re2] it's less likely that one leaves. So the dot goes down. [sh] Or it can [shb] share the risk. A larger firm can promise to step in, and cover most of the loss. It's just as likely that somebody leaves, [sh2] but it costs Sloth a lot less. So the dot goes to the left. [shr] [z1] Sharing usually means [z2] insurance, [z3] hedging, [z4] or outsourcing. And it's called sharing because the risk is [ti3] not gone. [z5] Somebody else [z5b] is paid to carry it. [wh] The exam describes what a company does, and asks you [ti4] which response it is. [m1] It buys property insurance. [m1b] [m1c] That's sharing. [m2] It leaves a foreign market. [m2b] [m2c] Avoiding. [m3] It makes a second person approve every payment. [m3b] [m3c] That's reducing. [m4] It grows faster in a risky market, because its appetite allows that. [m4b] [m4c] Pursuing. [m5] And it does nothing about small price swings on office supplies. [m5b] [m5c] That's accepting.

## What each response costs (cost)

```screen
# Start with __@ti1 the expected loss__
[left 38]
image leaving 1:1 w=440
[right]
big @q0 __@q0b* Likelihood × impact__
eq @q1 40% × $1,000,000 | @q2 = ((@q2b $400,000))
text @q3 On average, that is what // it costs __@q3b to do nothing__ for a year
--- @bon
# The bonuses: __@ti2 $220,000 in all__
[left 38]
image bonus-not-yet-paid 1:1 w=440
[right]
table Reduce the risk | A year
- @b1 The bonuses | __@b1b $120,000__
- @b2 Expected loss: // __@b2b 10%__ × $1,000,000 | @b3 __@b3b 100,000__
- (total) @b4 In all | @b4 ((@b4b $220,000))
--- @bac
# The backup firm: __@ti3=yellow more than doing nothing__
[left 38]
image handshake 1:1 w=440
[right]
table Share the risk | A year
- @c1 The backup firm's fee | __@c1b $390,000__
- @c2 Expected loss: // 40% × __@c2b $100,000__ | @c3 __@c3b 40,000__
- (total) @c4 In all | @c4 ((@c4b $430,000))
--- @why
# Why does __@ti4 sharing cost so much__?
text @w4 If somebody leaves, the backup firm pays __@w4b $900,000__
stack max=390000 Its fee: __@w0 $390,000__ a year
- @w1 gray 360000 __@w1b $360,000__ ;; What it expects to pay out: __@w4c 40%__ × $900,000
- @w2 green 30000 __@w2b $30,000__ ;; Its costs and profit
text @w3 The fee buys __@w3b* a limit on the worst case__
```

So which one is worth it? Start with [ti1] the expected loss. [q0] That's the [q0b] likelihood times the impact. [q1] If Sloth does nothing, it's 40% of $1,000,000. [q2] That's [q2b] $400,000. [q3] So on average, that's what it costs [q3b] to do nothing for a year. [bon] Now try the bonuses. [b1] They cost [b1b] $120,000 a year, [b2] and the chance that somebody leaves goes down to [b2b] 10%. If it happens, it still costs $1,000,000. [b3] So the expected loss is [b3b] $100,000. [b4] Add the two, and it's [ti2] [b4b] $220,000. That's a lot better than $400,000. [bac] Now the backup firm. [c1] It charges [c1b] $390,000 a year. [c2] If somebody leaves, Sloth pays the first [c2b] $100,000, and the firm pays the rest. 40% of $100,000 [c3] is [c3b] $40,000. [c4] So in all, it's [c4b] $430,000. That's [ti3] more than doing nothing. [why] Why does [ti4] sharing cost so much? Look at [w0] that fee from the other firm's side. [w4] When somebody leaves, it pays [w4b] $900,000. [w1] There's a [w4c] 40% chance of that, so it expects to pay out [w1b] $360,000 a year. [w2] It also needs [w2b] $30,000 for its own costs and profit. Insurance works the same way. [w3] You aren't buying a lower cost. You're buying [w3b] a limit on the worst case.

## Why the cheapest one fails (enough)

```screen
# With the bonuses, __@ti1 the worst case__ is too big
stack max=1000000 The largest loss
- @f2 dark 1000000 __@f2b=yellow $1,000,000__ ;; The engineer still leaves
- (mark) @f3 500000 Limit: $500,000
text @f1 There is still __@f1b* a 10% chance__ of this
--- @wbk
# With __@f4 the backup firm__, it is not
stack max=1000000 The largest loss
- @f5 green 100000 __@f5b* $100,000__
- (mark) @f5 500000 Limit: $500,000
text @f6 But it is __@f6b=yellow the most expensive__ response
--- @bot
# What if Sloth Security __@ti2 does both__?
bridge h=430 $
- @g1 gray Bonuses | ((@g1b=black +120000))
- @g2 gray Backup firm | ((@g2b=black +110000))
- @g3 gray Expected loss: // 10% × $100,000 | ((@g3b=black +10000))
- @g4 (total) green In all | ((@g4b 240000))
--- @cmp
# The four choices, __@ti3 side by side__
table A year | Total cost | Largest loss | Within the limit?
- @j1 Accept | @j1 $400,000 | @j1 $1,000,000 | @j1b __@j1c=yellow No__
- @j2 Reduce | @j2 220,000 | @j2 1,000,000 | @j2b __@j2c=yellow No__
- @j3 Share | @j3 430,000 | @j3 100,000 | @j3b __@j3c Yes__
- @j4 Reduce and share | @j4 ((@j4b 240,000)) | @j4 100,000 | @j4c __@j4d* Yes__
--- @res
# What is left is __@ti4* the residual risk__
[left 66]
svg h=620 w=1040
<text class="ax" x="176" y="40" text-anchor="end">Likelihood</text>
<rect x="200" y="70" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="218" y="182">Monitor</text>
<rect x="470" y="70" width="264" height="132" fill="var(--line)" />
<text class="sm ax" x="488" y="182">Significant</text>
<rect x="740" y="70" width="264" height="132" fill="var(--ahead)" />
<text class="sm ax" x="758" y="182">Critical</text>
<rect x="200" y="208" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="218" y="320">Low</text>
<rect x="470" y="208" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="488" y="320">Monitor</text>
<rect x="740" y="208" width="264" height="132" fill="var(--line)" />
<text class="sm ax" x="758" y="320">Significant</text>
<rect x="200" y="346" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="218" y="458">Low</text>
<rect x="470" y="346" width="264" height="132" fill="var(--track)" fill-opacity="0.6" />
<text class="sm ax" x="488" y="458">Low</text>
<rect x="740" y="346" width="264" height="132" fill="var(--building)" />
<text class="sm ax" x="758" y="458">Monitor</text>
<text class="ax" x="176" y="149" text-anchor="end">High</text>
<text class="ax" x="176" y="287" text-anchor="end">Medium</text>
<text class="ax" x="176" y="425" text-anchor="end">Low</text>
<text class="ax" x="332" y="528" text-anchor="middle">Low</text>
<text class="ax" x="602" y="528" text-anchor="middle">Medium</text>
<text class="ax" x="872" y="528" text-anchor="middle">High</text>
<text class="ax" x="602" y="590" text-anchor="middle">Impact</text>
<circle cx="602" cy="120" r="20" fill="var(--text)" />
<path d="M574 124C430 138 352 230 335 368" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="mv!" data-fx="draw" data-d="1" /><circle data-at="mv!+0.8" data-fx="fade" cx="332" cy="396" r="20" fill="var(--green)" />
[right]
list plain
- @mv From significant // to __@mv2* low__
- @mw The largest loss ;; __@mw2 $100,000__
- @mw3 The limit ;; $500,000
```

So Sloth should pay the bonuses, right? [ti1] Look at the worst case first. [f1] With the bonuses, there's still [f1b] a 10% chance that somebody leaves, [f2] and then Sloth loses [f2b] the whole $1,000,000. [f3] But its limit is $500,000. So the cheapest response fails. [wbk] With [f4] the backup firm, [f5] the most that Sloth can lose is [f5b] $100,000. That's well within the limit. [f6] But it's also [f6b] the most expensive response. [bot] So what if it [ti2] does both? [g1] It pays [g1b] $120,000 of bonuses. [g2] Now its people are more likely to stay, so the backup firm charges a lot less, just [g2b] $110,000. [g3] The expected loss is 10% of $100,000, or [g3b] $10,000. [g4] In all, that's [g4b] $240,000. [cmp] Put the four [ti3] side by side. [j1] Accepting the risk costs $400,000, [j1b] and the largest loss is [j1c] over the limit. [j2] Reducing it costs the least, $220,000, [j2b] but it's [j2c] over the limit, too. [j3] Sharing costs the most, $430,000, [j3b] but it's [j3c] within the limit. [j4] And doing both costs only [j4b] $240,000, [j4c] and it's [j4d] within the limit. So that's the one to pick. [res] What's left now is [ti4] the residual risk. [mv] It was significant, and now it's [mv2] low. [mw] The most that Sloth can lose when somebody leaves is [mw2] $100,000, and its limit is [mw3] $500,000.

## The same steps for a flood (esg)

```screen
# __@ti1 ESG risks__ are on the exam, too
cards h=230
- @e ![windmills] __@e2* Environmental__ ;; Emissions, water, floods
- @s ![three-workers] __@s2* Social__ ;; Labor practices, data privacy
- @g ![hands] __@g2* Governance__ ;; The board, and executive pay
--- @fl
# COSO: ESG risks get __@ti2=yellow no process of their own__
[left 38]
image flooded-school 1:1 w=450
[right]
cap @y1 A river could __@y1b flood the office__
list
- @y2 Rate it on __@y2b the same map__
- @y3 Choose from __@y3b the same five responses__
- @y4 Flood insurance: __@y4b share__
- @y5 Move the computers upstairs: __@y5b reduce__
```

The exam also asks about [ti1] ESG risks. [e] That's [e2] environmental, such as emissions and floods, [s] [s2] social, such as how a company treats its workers, [g] and [g2] governance, such as who's on the board and what the executives are paid. [fl] COSO's guidance has one main point. These risks don't get [ti2] a process of their own. [y1] Say that a river could [y1b] flood Sloth's office. [y2] Put that on [y2b] the same map as the engineers. [y3] Then choose from [y3b] the same five responses. [y4] Flood insurance is [y4b] sharing. [y5] Moving the computers upstairs is [y5b] reducing. So with an ESG risk, use what you already know.

## The whole thing on one screen (recap)

```screen
# From __@ti1 a list__ to a decision
recap
- @r1 :search: Find it | @r1b A __@r1c* weakness__ meets a threat
- @r2 :grid-3x3: Rate it | @r2b __@r2c* Likelihood and impact__
- @r3 :timer: Rank it | @r3b If two tie, ask __@r3c* how fast__ each one hits
- @r4 :list-checks: Respond | @r4b __@r4c* Accept, avoid, pursue, reduce, or share__
- @r5 :scale: Compare the costs | @r5b The response, plus __@r5c* the expected loss__
- @r6 :shield-check: Check the limit | @r6b __@r6c* The largest loss__ against the tolerance
```

Here's the whole thing, from [ti1] a list to a decision. [r1] Find the risk, [r1b] where [r1c] a weakness inside the company meets a threat outside. [r2] Rate it both ways, [r2b] for [r2c] likelihood and impact. [r3] If two of them tie, [r3b] ask [r3c] how fast each one hits you. [r4] Then pick a response. [r4b] You can [r4c] accept, avoid, pursue, reduce, or share. [r5] Compare the costs. [r5b] Add what the response costs to [r5c] the loss that you still expect. [r6] And check the limit. [r6b] What's [r6c] the most that you could still lose?

## Where to go next (outro)

[links] So when something worries you, ask how likely it is, how much it would hurt, and what's the most that you could lose. [next] In the next video, we'll look at a risk that nobody can avoid. We'll find out what one point of inflation does to a company.
