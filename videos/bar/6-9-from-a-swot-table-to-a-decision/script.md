---
number: 6.9
title: From a SWOT table // to a decision
subtitle: Sorting internal and external factors, then acting with the TOWS matrix
bear: flag
voice: Rob
spoken: shine
---

## Why a SWOT list alone is not a strategy (hook)

```screen
# A SWOT list describes the room; __@ti1 TOWS picks the door__
[left 40]
image swot-compass-board 1:1 w=480
[right]
big @one SWOT sorts the facts // on __@one2* two dimensions__
list plain
- @d1 __@d1a* Internal__ vs. __@d1b* external__
- @d2 __@d2a* Favorable__ vs. __@d2b* unfavorable__
- @d3 Then __@d3a* TOWS__ pairs them // into four strategic moves
--- @far
# Where FAR stops, and __@ti2 BAR looks ahead__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Reports what the company // already earned and owns
- @b1 ![dashboard-inspector] BAR
  - @b2 Evaluates __@b3* strategic choices__ // using SWOT and TOWS
```

Nearly every business student has seen a SWOT grid before: strengths, weaknesses, opportunities, and threats. On the exam, simply listing four boxes is only step one. [ti1] A SWOT list describes the room; the {TOWS|tows} matrix picks the door you walk through. [one] SWOT sorts a company's facts on [one2] two clean dimensions: [d1] [d1a] internal versus [d1b] external, [d2] and [d2a] favorable versus [d2b] unfavorable. [d3] Then [d3a] {TOWS|tows} pairs one internal factor with one external factor to produce a concrete strategic decision. [far] In FAR, [f1] [f2] you report the financial history already in the books. [b1] In [ti2] BAR, [b2] you sit with management and evaluate [b3] strategic choices before the company commits its capital. [title] In this video, we'll nail down [sort] the four SWOT quadrants and the exam's favorite sorting trap, map [sloth] Sloth Security's facts ahead of a government expansion, turn that grid into [tows] four {TOWS|tows} strategies, test [panda] how to name a strategy cell at Panda Industries, and see [action] how to turn strategy into a grounded recommendation.

## Sorting facts on two dimensions (sort)

```screen
# Two questions place __@ti1 every single fact__
svg h=560
<path class="gr" d="M320 280H1560M940 10V520" />
<text x="0" y="130" font-weight="500">Internal</text><text x="0" y="174" class="ax">Inside the firm</text>
<text x="0" y="400" font-weight="500">External</text><text x="0" y="444" class="ax">In the market</text>
<text x="630" y="556" text-anchor="middle" font-weight="500">Favorable</text>
<text x="1250" y="556" text-anchor="middle" font-weight="500">Unfavorable</text>
<g data-at="s1"><circle cx="380" cy="110" r="14" fill="var(--green)" /><text x="412" y="122" font-weight="500">Strengths</text><text x="412" y="168" class="ax">Brand, patents, low costs</text></g>
<g data-at="s2"><circle cx="1000" cy="110" r="14" fill="var(--quiet)" /><text x="1032" y="122" font-weight="500">Weaknesses</text><text x="1032" y="168" class="ax">High turnover, aging gear</text></g>
<g data-at="s3"><circle cx="380" cy="380" r="14" fill="var(--green)" /><text x="412" y="392" font-weight="500">Opportunities</text><text x="412" y="438" class="ax">Growing market, new tech</text></g>
<g data-at="s4"><circle cx="1000" cy="380" r="14" fill="var(--quiet)" /><text x="1032" y="392" font-weight="500">Threats</text><text x="1032" y="438" class="ax">New rivals, downturns</text></g>
--- @trap
# Panda Industries: __@ti2 weakness or threat__?
[left 40]
image warehouse 1:1 w=450
[right]
list ticks
- (v@ok) __@ok2* Warehouse turnover:__ // inside Panda Industries (Weakness)
- (x@no1) __@no1a=yellow Industry recession:__ // economy outside (Threat)
- (x@no2) __@no2a=yellow Rival's lower prices:__ // competitor outside (Threat)
- (x@no3) __@no3a=yellow Proposed tariffs:__ // government outside (Threat)
--- @why
# The quick test: __@ti3 who controls it__?
flow
- @q1 Does the condition arise // inside the company itself? | No > External (Opportunity or Threat)
- @q2 Does it help the company // reach its goal? | No > __@q2a* Weakness__ (internal, unfavorable)
- (end) @q3 __@q3a* Strength__ (internal, favorable)
```

Before you build a strategy, get every fact into the right quadrant. [ti1] Two questions place every single item: does it live inside the company or outside in the environment, and does it help or hurt? [s1] Inside and helpful is a strength: a trusted brand, proprietary technology, or low-cost production. [s2] Inside and harmful is a weakness: high employee turnover, aging equipment, or a narrow product line. [s3] Outside and helpful is an opportunity: a fast-growing market, favorable regulation, or emerging technology. [s4] Outside and harmful is a threat: new competitors, a recession, or changing customer preferences. [trap] Here's the exam's favorite sorting trap at Panda Industries, which is deciding whether to expand into Canada. All four facts are unfavorable, so the only test is [ti2] weakness or threat. [no1] [no1a] A recession reducing industry demand comes from the broader economy: threat. [no2] [no2a] A competitor launching lower-priced products comes from a rival: threat. [no3] [no3a] Proposed tariffs on imported materials come from government policy: threat. [ok] Only [ok2] high turnover among Panda's own warehouse staff sits inside the company. That alone is the weakness. [why] Whenever you hesitate on a fact, ask [ti3] who controls it. [q1] If the condition sits outside management's direct control, it's external: an opportunity or a threat. [q2] If it sits inside the firm and works against it, it's a [q2a] weakness. [q3] Inside and helpful is a [q3a] strength.

## Sloth Security's SWOT before a big move (sloth)

```screen
# Sloth Security eyes __@ti1 government contracts__
[left 44]
doc Strategy brief ;; Sloth Security
- @o1 Business | Mid-size cybersecurity firm
- @o2 Current focus | Commercial clients (95% retention)
- @o3 Proposal | Expand into __@o3a* federal contracts__
[right]
image office 1:1 w=440
--- @int
# Inside Sloth Security: __@ti2 strengths and weaknesses__
buckets h=190
- @s1 ![team] __@s1a* Strengths__ (internal)
  - @s2 Experienced engineering team
  - @s3 __@s3a* 95% client retention__
  - @s4 __@s4a* Proprietary__ threat software
- @w1 ![hourglass] __@w1a* Weaknesses__ (internal)
  - @w2 Little __@w2a=yellow federal procurement__ // experience
  - @w3 Small sales team
  - @w4 Reliance on __@w4a=yellow three key engineers__
--- @ext
# Outside Sloth Security: __@ti3 opportunities and threats__
buckets h=190
- @p1 ![trend] __@p1a* Opportunities__ (external)
  - @p2 Federal cyber spending // growing __@p2a* 12% a year__
  - @p3 Few rivals hold required // __@p3a* federal authorizations__
- @t1 ![shield] __@t1a* Threats__ (external)
  - @t2 __@t2a=yellow Large defense contractors__ // entering cybersecurity
  - @t3 Complex federal // __@t3a=yellow compliance rules__
```

Now walk through one full company from start to finish. [o1] Sloth Security is a mid-size cybersecurity firm [o2] with a loyal commercial base. [o3] Leadership is asking whether to expand into [ti1] [o3a] federal government contracts, and the board wants a clear recommendation rather than a laundry list. [int] First, examine what sits [ti2] inside Sloth Security. [s1] Its [s1a] strengths give it a real edge: [s2] an experienced engineering team, [s3] a [s3a] 95% commercial client retention rate, [s4] and [s4a] proprietary threat-detection software that rivals cannot easily copy. [w1] Its [w1a] weaknesses are just as sharp: [w2] almost no experience with [w2a] government procurement, [w3] a small sales team, [w4] and heavy dependence on [w4a] three key engineers. [ext] Next, scan the market [ti3] outside Sloth Security. [p1] Its [p1a] opportunities look strong: [p2] federal cybersecurity spending is projected to grow [p2a] 12% a year, [p3] and very few competitors hold the required [p3a] federal security authorizations. [t1] Its [t1a] threats are serious too: [t2] [t2a] huge defense contractors are pushing into cybersecurity, [t3] and [t3a] complex federal compliance rules can trip up newcomers. Every fact sits cleanly in its quadrant, yet management still hasn't decided what to do.

## From SWOT to strategy: the TOWS matrix (tows)

```screen
# TOWS turns a SWOT list into __@ti1 four kinds of strategy__
table | Opportunities (O) | Threats (T)
- @r1 Strengths (S) | __@so* SO:__ use strengths to // pursue opportunities | __@st* ST:__ use strengths to // counter threats
- @r2 Weaknesses (W) | __@wo* WO:__ use opportunities to // overcome weaknesses | __@wt* WT:__ limit weaknesses // and avoid threats
note @n1 Offensive to defensive ;; __@so2* SO__ leads with growth; __@wt2=yellow* WT__ protects against exposure
--- @so_wo
# Growth and catch-up moves at __@ti2 Sloth Security__
buckets h=190
- @a1 ![swot-compass-board] __@a1a* Strength-Opportunity__
  - @a2 Bid with __@a2a* proprietary software__
  - @a3 Target growing federal market // with __@a3a* few authorized rivals__
- @b1 ![handshake] __@b1a* Weakness-Opportunity__
  - @b2 __@b2a* Partner__ with a seasoned // federal contractor
  - @b3 Use the 12% market growth // to close the __@b3a* procurement gap__
--- @st_wt
# Defensive moves at __@ti3 Sloth Security__
buckets h=190
- @c1 ![contract] __@c1a* Strength-Threat__
  - @c2 Use __@c2a* 95% client retention__
  - @c3 Lock commercial clients into // __@c3a* multiyear deals__ before // defense giants arrive
- @d1 ![team] __@d1a* Weakness-Threat__
  - @d2 __@d2a* Cross-train__ engineering staff
  - @d3 Cut reliance on three engineers // before __@d3a=yellow giants poach them__
```

That's where the {TOWS|tows} matrix takes over, SWOT spelled backward. [r1] [r2] Put internal strengths and weaknesses down the side and external opportunities and threats across the top, and each intersection builds [ti1] one of four strategies. [so] Strength-opportunity uses what you do well to capture a favorable market shift. [st] Strength-threat uses an internal strength to push back against an external threat. [wo] Weakness-opportunity uses a market opening to fix an internal gap. [wt] Weakness-threat is defensive: shrinking a weakness while steering clear of a threat. [n1] Usually [so2] S-O is the most attractive growth play, while [wt2] W-T protects the company where a gap meets a danger. [so_wo] Watch how cleanly those four cells write [ti2] Sloth Security's playbook. [a1] For [a1a] S-O: [a2] bid on federal contracts with its [a2a] proprietary threat software [a3] in a growing space where [a3a] few rivals hold authorizations. [b1] For [b1a] W-O: [b2] [b2a] partner with an experienced federal contractor, [b3] letting the growing market fund and build the [b3a] procurement know-how Sloth lacks. [st_wt] Now look at the [ti3] defensive cells. [c1] For [c1a] S-T: [c2] lean on [c2a] 95% client retention [c3] to sign commercial customers onto [c3a] multiyear contracts before large defense contractors arrive. [d1] For [d1a] W-T: [d2] [d2a] cross-train engineers immediately [d3] so defense giants cannot cripple Sloth by [d3a] hiring away three key people.

## Naming the TOWS cell on exam day (panda)

```screen
# Name any __@ti1 TOWS strategy__ in two quick steps
flow
- @q1 Which internal SWOT factor // does the move use? ;; Strength (S) or Weakness (W) | S or W > First letter
- @q2 Which external SWOT factor // does it address? ;; Opportunity (O) or Threat (T) | O or T > Second letter
- (end) @q3 Combine the pair: __@q3a* SO, WO, ST, or WT__
--- @case
# Worked check: __@ti2 Panda Industries__ matches price cuts
[left 40]
image scale 1:1 w=450
[right]
big @p1 Action: match rival's deep price cuts
list plain
- @p2 Internal SWOT factor used: // __@p2a* industry-low costs__ (Strength)
- @p3 External SWOT factor faced: // __@p3a* rival's price cuts__ (Threat)
- @p4 Cell: __@p4a* Strength-Threat (ST)__
--- @dist
# Ignore __@ti3 unused SWOT factors__ in the stem
[left 40]
image magnifier 1:1 w=450
[right]
big @u1 What else did Panda Industries list?
list plain
- @u2 Strong brand (unused)
- @u3 Small Canadian network (unused)
- @u4 Growing online sales (unused)
- @u5 Only the factors __@u5a* this move relies on__ // name the TOWS cell
```

On the exam, a multiple-choice question or simulation often describes one strategic action and asks which [ti1] {TOWS|tows} cell it represents. Never guess from vague wording; run two checks in order. [q1] First, identify the internal SWOT factor the move actually uses: strength gives S, weakness gives W. [q2] Second, identify the external SWOT factor it responds to: opportunity gives O, threat gives T. [q3] Put the two letters together and you have [q3a] the exact cell. [case] Try it on [ti2] Panda Industries. Its SWOT analysis lists industry-low production costs, a strong brand, a small distribution network in Canada, growing online sales, and a large competitor's deep price cuts. [p1] Panda decides to match those price cuts, relying on its low costs to stay profitable. [p2] The internal factor it relies on is [p2a] industry-low production costs, a strength. [p3] The external factor it counters is [p3a] the rival's price cuts, a threat. [p4] Strength paired with threat makes this a [p4a] strength-threat, or {ST|S T}, strategy. [dist] And watch the distractor trap: [ti3] ignore unused SWOT factors sitting in the stem. [u1] Panda's table also mentioned [u2] a strong brand, [u3] a small Canadian network, [u4] and growing online sales. [u5] None of those drove the price-matching call. Only the internal and external factors [u5a] this specific move uses determine the {TOWS|tows} cell.

## Turning strategy into action (action)

```screen
# What makes a __@ti1 recommendation__ strong
cards h=190
- @k1 ![magnifier] __@k1+0.2* Tied to facts__ ;; Cites exact S, W, O, T // from the exhibit
- @k2 ![calendar] __@k2+0.2* Sequenced cleanly__ ;; Fixes blocking gaps // before expanding
- @k3 ![calculator-tape] __@k3+0.2* Financially sound__ ;; Checks cash, margins, // and covenants
--- @sloth2
# Sloth Security's __@ti2 three-step sequence__
svg h=300
<trail y="150" stops="a1 220, a2 790, a3 1360" />
<g data-at="a1"><icon name="shield-check" x="220" y="64" size="50" class="green" /><text x="220" y="218" text-anchor="middle" class="sm" font-weight="500">1. Protect base<tspan x="220" dy="42">(ST and WT)</tspan></text></g>
<g data-at="a2"><icon name="handshake" x="790" y="64" size="50" /><text x="790" y="218" text-anchor="middle" class="sm">2. Close gap<tspan x="790" dy="42">(WO partner)</tspan></text></g>
<g data-at="a3"><icon name="rocket" x="1360" y="64" size="50" /><text x="1360" y="218" text-anchor="middle" class="sm">3. Bid and grow<tspan x="1360" dy="42">(SO software)</tspan></text></g>
```

One last skill matters for analysis questions and simulations: turning a four-box table into [ti1] a recommendation that actually earns full credit. Look for three qualities. [k1] First, tie every action directly to specific facts in the exhibit, naming the strength, weakness, opportunity, or threat behind it rather than offering generic advice. [k2] Second, sequence the moves logically: if a weakness blocks the company from seizing an opportunity, close that gap before committing full resources. [k3] Third, check the numbers alongside the strategy: confirm that cash flow, profit margins, and loan covenants can support the move. [sloth2] See how that puts [ti2] Sloth Security's plan in order. [a1] Step one: protect the commercial base with multiyear contracts and cross-train engineers immediately, before defense contractors move in. [a2] Step two: hire procurement specialists or partner with an experienced federal contractor to clear the compliance hurdle. [a3] Step three: bid on growing federal contracts with its proprietary software while few rivals hold security authorizations. Now the SWOT table has actually produced a decision.

## The whole thing on one screen (recap)

```screen
# From a SWOT table to a TOWS decision
recap
- @r1 :layout-grid: SWOT axes | S and W sit __@r1a* inside__; O and T sit outside
- @r2 :alert-triangle: Bad-news trap | Turnover is a __@r2a* weakness__; tariffs are threats
- @r3 :compass: SO move | Use a __@r3a* strength__ to capture an opportunity
- @r4 :wrench: WO move | Use an opportunity to __@r4a* fix a weakness__
- @r5 :shield: ST move | Use a strength to __@r5a* counter a threat__
- @r6 :lock: WT move | __@r6a* Defensive__: shrink a weakness, avoid a threat
```

Here's the whole thing on one screen. [r1] Sort every SWOT fact along two axes: strengths and weaknesses live [r1a] inside the firm, while opportunities and threats live outside in the market. [r2] When all four choices look negative, check the source: internal turnover is a [r2a] weakness, while recessions, rivals, and tariffs are threats. [r3] In a {TOWS|tows} matrix, S-O pairs a [r3a] strength with an opportunity for growth. [r4] W-O uses an opportunity to [r4a] overcome a weakness. [r5] S-T uses a strength to [r5a] push back against a threat. [r6] And W-T is [r6a] defensive, reducing exposure where a weakness meets a threat.

## Where to go next (outro)

Whenever a case hands you a company's profile, sort the facts into SWOT first, then pair one inside factor with one outside factor to see which move actually fits. [links] The full risk management chapter is free on cpabear.com, with practice questions on SWOT and TOWS. [next] In the next video, we'll walk through the five components of the COSO ERM framework and see how ESG and climate risks fit right inside it. [date] See you there.
