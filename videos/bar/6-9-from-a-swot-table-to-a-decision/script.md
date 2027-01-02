---
number: 6.9
title: From a SWOT table // to a decision
subtitle: Sort the facts first, then pair them up in a TOWS matrix
bear: flag
voice: Brendon
spoken: shine
links: Risk Management: the chapter, its practice questions, and a simulation
---

## A list is not a decision (hook)

```screen
# __@t1 A SWOT analysis__ has four boxes
[left 38]
image swot-compass-board 1:1 w=480
[right]
list plain
- @s1 __@s1b* Strengths__
- @s2 __@s2b* Weaknesses__
- @s3 __@s3b* Opportunities__
- @s4 __@s4b* Threats__
--- @n0
# But __@t2=yellow a list isn't a decision__
[left 46]
flow
- @n1 Sort // __@n1b* SWOT__
- @n2 Pair // __@n2b* TOWS matrix__
- (end) @n3 Choose // __@n3b* Recommendation__
[right]
image plan-on-the-table 1:1 w=480
```

Should a company go into a new market, or stay where it is? A good place to start is [t1] a SWOT analysis. That's [s1] [s1b] strengths, [s2] [s2b] weaknesses, [s3] [s3b] opportunities, [s4] and [s4b] threats. You may have filled in those four boxes before. And then most people stop. [n0] But [t2] a list isn't a decision. It doesn't tell you what to do on Monday morning. So we'll take it further. [n1] First, you sort the facts. [n1b] That's the SWOT. [n2] Then you pair them up, in something called [n2b] the {TOWS|tows} matrix. [n3] And then you choose what to do, and you have [n3b] a recommendation. [title] In this video, we'll start with [sort] the two questions behind the four boxes, and [tricky] the facts that land in the wrong one. Then we'll follow [sloth] one company that's looking at a new market, [tows] pair up its facts, and find [moves] four moves. We'll learn to [name] name any move, and [choose] choose between them, and we'll see [write] what a good recommendation sounds like.

## Two questions, four boxes (sort)

```screen
# __@t1 Two questions__ place every fact
svg h=500
<text x="560" y="36" text-anchor="middle" class="ax" hl="a1*">It helps</text><text x="1235" y="36" text-anchor="middle" class="ax" hl="a2*">It hurts</text>
<text x="0" y="172" class="ax" hl="a3*">Inside</text><text x="0" y="382" class="ax" hl="a4*">Outside</text>
<rect x="240" y="66" width="650" height="190" fill="var(--tint)" /><rect x="900" y="66" width="670" height="190" fill="var(--track)" />
<rect x="240" y="268" width="650" height="190" fill="var(--tint)" /><rect x="900" y="268" width="670" height="190" fill="var(--track)" />
<g data-at="b1!" data-fx="fade"><picture name="medal" x="330" y="231" width="140" height="140" /><text x="430" y="150" font-weight="500">Strength</text><text x="430" y="198" class="ax">A strong brand</text></g>
<g data-at="b2!" data-fx="fade"><picture name="forgotten-tool" x="990" y="231" width="140" height="140" /><text x="1090" y="150" font-weight="500">Weakness</text><text x="1090" y="198" class="ax">Old equipment</text></g>
<g data-at="b3!" data-fx="fade"><picture name="seed-to-big-tree" x="330" y="433" width="140" height="140" /><text x="430" y="352" font-weight="500">Opportunity</text><text x="430" y="400" class="ax">A growing market</text></g>
<g data-at="b4!" data-fx="fade"><picture name="openday" x="990" y="433" width="140" height="140" /><text x="1090" y="352" font-weight="500">Threat</text><text x="1090" y="400" class="ax">A new competitor</text></g>
```

There are four boxes, but only [t1] two questions. First, does this fact [a1] help the company, [a2] or hurt it? Second, is it about something [a3] inside the company, [a4] or something outside? Let's fill them in. [b1] A strong brand is inside, and it helps. That's a strength. [b2] Old equipment is inside, too, but it hurts. That's a weakness. [b3] A growing market is outside. The company didn't make it grow, but it helps. That's an opportunity. [b4] And a new competitor is outside, and it hurts. That's a threat.

## Facts that land in the wrong box (tricky)

```screen
# __@t0 Weakness or threat?__ Ask who can __@t1 change it__
buckets h=230
- @c1 ![worried] Our engineers __@c1b are unhappy__
  - @c2 __@c2b The company__ can change that
  - @c3 __@c3b* A weakness__
- @d1 ![phonecall] Rivals __@d1b are hiring engineers__
  - @d2 __@d2b Nobody here__ can change that
  - @d3 __@d3b* A threat__
--- @pl
# __@t2=yellow A plan__ is not an opportunity
[left 38]
image telescope 1:1 w=480
[right]
table Somebody writes | It is really
- @e1 We could hire more salespeople | __@e2=yellow A plan__
- @e3 Our market is growing 12% a year | __@e4* An opportunity__
--- @bo
# One new rule can be __@t3 good or bad news__
buckets h=230
- @g1 ![padlock] You already follow it
  - @g2 Your rivals have to catch up
  - @g3 __@g3b* An opportunity__
- @h1 ![hurdles] You don't follow it yet
  - @h2 You are the one who is behind
  - @h3 __@h3b* A threat__
```

That looks easy, but some facts land in the wrong box. [t0] A weakness and a threat are both bad news, so people mix them up. Ask who can [t1] change it. [c1] Our engineers [c1b] are unhappy. [c2] Who can change that? [c2b] The company can, [c3] so it's [c3b] a weakness. [d1] Now, our rivals [d1b] are hiring engineers. [d2] [d2b] Nobody here can stop that, [d3] so it's [d3b] a threat. [pl] Here's the second mix-up. [e1] Somebody writes, we could hire more salespeople. That's [t2] [e2] a plan. It's something you might do. [e3] An opportunity is a fact about the world. Our market is growing by 12% a year. [e4] That's an opportunity, whether you do anything or not. [bo] And sometimes, the same news goes in two different boxes. Say there's [t3] a new security rule. [g1] If you already follow it, [g2] your rivals have to catch up with you, [g3] so it's [g3b] an opportunity. [h1] If you don't, [h2] you're the one who's behind, [h3] and it's [h3b] a threat.

## Sloth Security looks at a new market (sloth)

```screen
# Sloth Security wants __@t1 the government__ as a customer
[left 38]
image government 1:1 w=480
[right]
list plain
- @o1 It protects other companies' // __@o1b computers__
- @o2 Today, all of its customers // are __@o2b businesses__
- @o3 Should it bid on // __@o3b government contracts__?
--- @in
# __@t2 Inside__ Sloth Security
buckets h=210
- @p1 ![firewall-shield-wall] __@p1b* Strengths__
  - @p2 __@p2b Its own software__
  - @p3 __@p3b 95% of its customers__ stay
- @q1 ![team] __@q1b* Weaknesses__
  - @q2 It has __@q2b=yellow no government customers__
  - @q3 It depends on __@q3b=yellow three engineers__
--- @ou
# __@t3 Outside__ Sloth Security
buckets h=210
- @u1 ![trend] __@u1b* Opportunities__
  - @u2 The government spends // __@u2b 12% more every year__
  - @u3 __@u3b Few companies__ are approved to bid
- @v1 ![office] __@v1b* Threats__
  - @v2 __@v2b=yellow Large defense companies__ // are moving in
  - @v3 __@v3b=yellow The rules__ are hard to follow
```

Now let's use it. Sloth Security [o1] protects other companies' [o1b] computers. [o2] Today, all of its customers are [o2b] businesses. [o3] Should it start to bid on [o3b] contracts with [t1] the government? [in] Start [t2] inside. [p1] It has real [p1b] strengths. [p2] It wrote [p2b] its own software, [p3] and [p3b] 95% of its customers stay with it, year after year. [q1] It has [q1b] weaknesses, too. [q2] It has [q2b] no government customers, so it's never done this kind of work, [q3] and it depends on [q3b] three engineers who know how everything works. [ou] Now look [t3] outside. [u1] There are [u1b] opportunities. [u2] The government spends [u2b] 12% more on computer security every year, [u3] and [u3b] few companies are approved to do the work. [v1] But there are [v1b] threats. [v2] [v2b] Large defense companies are moving in, [v3] and [v3b] the rules are hard to follow.

## Pair them up (tows)

```screen
# The TOWS matrix: __@t1 one inside, one outside__
svg h=560
<text x="0" y="36" class="ax" hl="w0">SWOT, backward</text>
<text data-at="w3" data-fx="fade" x="600" y="36" text-anchor="middle" font-weight="500">Opportunities</text><text data-at="w4" data-fx="fade" x="1255" y="36" text-anchor="middle" font-weight="500">Threats</text>
<text data-at="w1" data-fx="fade" x="0" y="172" font-weight="500">Strengths</text><text data-at="w2" data-fx="fade" x="0" y="382" font-weight="500">Weaknesses</text>
<rect x="290" y="66" width="620" height="190" fill="var(--track)" /><rect x="920" y="66" width="650" height="190" fill="var(--track)" /><rect x="290" y="268" width="620" height="190" fill="var(--track)" /><rect x="920" y="268" width="650" height="190" fill="var(--track)" />
<rect x="290" y="66" width="620" height="190" fill="var(--tint)" data-at="x5!" data-fx="fade" />
<g data-at="x1!" data-fx="fade"><text x="330" y="150" font-weight="500" hl="x1+0.2*">SO</text><text x="330" y="206">Go after it</text></g>
<g data-at="x2!" data-fx="fade"><text x="960" y="150" font-weight="500" hl="x2+0.2*">ST</text><text x="960" y="206">Defend yourself</text></g>
<g data-at="x3!" data-fx="fade"><text x="330" y="352" font-weight="500" hl="x3+0.2*">WO</text><text x="330" y="408">Fix what is wrong</text></g>
<g data-at="x4!" data-fx="fade"><text x="960" y="352" font-weight="500" hl="x4+0.2*">WT</text><text x="960" y="408">Protect yourself</text></g>
<text data-at="x5!" data-fx="fade" x="290" y="526" hl="x5+0.3">SO: the one to hope for</text><text data-at="x6!" data-fx="fade" x="920" y="526" hl="x6+0.3">WT: the careful one</text>
```

Every fact is in its box. But Sloth still doesn't know what to do. So take [t1] one fact from inside, and one from outside, and ask what they mean together. That's the {TOWS|tows} matrix. It's [w0] SWOT, spelled backward. [w1] Strengths go on the first row, [w2] and weaknesses on the second. [w3] Opportunities go over one column, [w4] and threats over the other. Now each box is a kind of move. [x1] A strength and an opportunity: use what you're good at, and go after it. [x2] A strength and a threat: use what you're good at to defend yourself. [x3] A weakness and an opportunity: use the opening to fix what's wrong. [x4] And a weakness and a threat: that's where you could really get hurt, so protect yourself. [x5] Strength and opportunity is usually the one to hope for. [x6] Weakness and threat is the careful one.

## Four moves for Sloth Security (moves)

```screen
# SO: a strength meets __@t1 an opportunity__
cards h=230 join=+|=
- @a1 ![firewall-shield-wall] __@a1b Its own software__ ;; Strength
- @a2 ![trend] __@a2b A growing market__ ;; Opportunity
- @a3 ![contract] __@a3b* Bid on contracts__ ;; In the new market
--- @m2
# WO: an opportunity __@t2 fixes a weakness__
cards h=230 join=+|=
- @b1 ![learning-to-build] __@b1b=yellow No experience__ ;; Weakness
- @b2 ![trend] __@b2b A growing market__ ;; Opportunity
- @b3 ![handshake] __@b3b* Find a partner__ ;; Who knows the rules
--- @m3
# ST: a strength __@t3 holds off a threat__
cards h=230 join=+|=
- @d1 ![client-visit] __@d1b Loyal customers__ ;; Strength
- @d2 ![office] __@d2b=yellow Large rivals__ ;; Threat
- @d3 ![contract] __@d3b* Sign for three years__ ;; Before the rivals arrive
--- @m4
# WT: a weakness meets __@t4=yellow a threat__
cards h=230 join=+|=
- @e1 ![team] __@e1b=yellow Three engineers__ ;; Weakness
- @e2 ![leaving] __@e2b=yellow Rivals want them__ ;; Threat
- @e3 ![security-training-room] __@e3b* Train more people__ ;; Not only three
```

Let's do all four for Sloth. [a1] It has [a1b] its own software. [a2] There's [a2b] a growing market. [t1] [a3] Put them together, and the move is to [a3b] bid on government contracts. [m2] Next, a weakness with an opportunity. [b1] Sloth has [b1b] no experience with the government. [b2] But with [b2b] a market that's growing, [b3] it can [b3b] find a partner who knows the rules, and learn from them. The opportunity [t2] pays for the fix. [m3] Now a strength with a threat. [d1] Sloth has [d1b] loyal customers, [d2] and [d2b] large rivals are on their way. [d3] So it asks those customers to [d3b] sign for three years now, and that [t3] holds the rivals off. [m4] And last, a weakness with [t4] a threat. [e1] Sloth depends on [e1b] three engineers, [e2] and [e2b] the rivals would love to hire them. [e3] So it [e3b] trains more people, and nobody is the only one who knows something.

## Name any move in two steps (name)

```screen
# A new case: __@t1 Cub Bakery__
[left 38]
image bakery 1:1 w=480
[right]
table Cub Bakery | |
- @f1 Strength | __@f1b Its own delivery truck__
- @f2 Weakness | __@f2b Only one old oven__
- @f3 Opportunity | __@f3b A store wants its bread__
- @f4 Threat | __@f4b A big chain opens soon__
--- @j0
# The supermarket will __@t2 help to pay for a new oven__
table Ask | Cub Bakery's move | So it is
- @j1 What does it __@j1b use or fix__ inside? | __@j2 The old oven__ | @j3 __@j3b* W__
- @j4 What is it about, __@j4b outside__? | __@j5 The supermarket's offer__ | @j6 __@j6b* O__
- (total) @j7 The move | | __@j7b* WO__
--- @k0
# It delivers to homes now, __@t3 before the chain opens__
table Ask | Cub Bakery's move | So it is
- @k1 What does it use or fix inside? | __@k2 Its own truck__ | @k3 __@k3b* S__
- @k4 What is it about, outside? | __@k5 The big chain__ | @k6 __@k6b* T__
- (total) @k7 The move | | __@k7b* ST__
text @k8 The oven has __@k8b=yellow nothing to do with this move__
```

You can also go the other way. Somebody tells you the move, and you say which kind it is. Here's [t1] another company, Cub Bakery. [f1] Its strength is that it has [f1b] its own delivery truck. [f2] Its weakness is [f2b] one old oven. [f3] The opportunity is that [f3b] a supermarket wants to sell its bread. [f4] And the threat is [f4b] a big chain that opens nearby soon. [j0] Now, the move. The bakery agrees to bake for the supermarket, and the supermarket will [t2] help to pay for a new oven. [j1] First, what does that [j1b] use, or fix, inside the company? [j2] The old oven, [j3] so that's [j3b] a weakness. [j4] And what's it about, [j4b] outside? [j5] The supermarket's offer, [j6] so that's [j6b] an opportunity. [j7] Weakness and opportunity, or [j7b] {WO|W O}. [k0] One more. The bakery starts to deliver bread to people's homes, [t3] before the chain opens. [k1] What does it use? [k2] Its own truck, [k3] and that's [k3b] a strength. [k4] What's it about, outside? [k5] The big chain, [k6] so that's [k6b] a threat. [k7] It's [k7b] {ST|S T}. [k8] And the old oven? It has [k8b] nothing to do with this move. Only look at the two facts that the move is about.

## Which one comes first? (choose)

```screen
# What the four boxes __@t0=yellow don't tell you__
[left 38]
image analysis-review-list 1:1 w=480
[right]
list plain
- @i1 Which fact __@i1b matters most__
- @i2 Whether it is __@i2b true__: ask for evidence
- @i3 How long it will __@i3b stay true__
--- @nu
# Sloth Security can't do __@t1=yellow everything at once__
table Bid now, or find a partner first? | Alone | With a partner
- @g1 Profit, if it wins | $2,000,000 | @g2 ((@g2b=black $1,000,000))
- @g3 Chance that it wins | __@g3b 20%__ | @g4 __@g4b 60%__
- (total) @g5 Worth, on average | ((@g5b=black $400,000)) | @g6 ((@g6b $600,000))
--- @or
# First fix __@t2 what stops you__
svg h=420
<trail y="200" stops="h1 220, h2 790, h3 1360" />
<picture data-at="h1" name="security-training-room" x="220" y="130" width="190" height="190" /><picture data-at="h2" name="handshake" x="790" y="130" width="190" height="190" /><picture data-at="h3" name="contract" x="1360" y="130" width="190" height="190" />
<text data-at="h1" x="220" y="290" text-anchor="middle" font-weight="500" hl="h1b">Protect what it has</text><text data-at="h1" x="220" y="340" text-anchor="middle" class="ax">Train people, sign customers</text>
<text data-at="h2" x="790" y="290" text-anchor="middle" font-weight="500" hl="h2b">Find a partner</text><text data-at="h2" x="790" y="340" text-anchor="middle" class="ax">Learn the rules</text>
<text data-at="h3" x="1360" y="290" text-anchor="middle" font-weight="500" hl="h3b">Then bid</text><text data-at="h3" x="1360" y="340" text-anchor="middle" class="ax">Before the market fills up</text>
```

So Sloth has four good moves. But there are three things the boxes [t0] don't tell you. [i1] They don't say which fact [i1b] matters most. [i2] They don't say if it's [i2b] true, so ask where it came from. [i3] And they don't say how long it will [i3b] stay true. It's a picture of one day, so do it again every year. [nu] Now, Sloth can't do [t1] everything at once. Which move comes first? Check the numbers. [g1] Say that a contract brings a profit of $2,000,000. [g2] With a partner, Sloth keeps half of it, or [g2b] $1,000,000. That sounds worse. [g3] But alone, with no experience, it has a [g3b] 20% chance to win. [g4] With a partner, it's [g4b] 60%. [g5] Multiply, and going alone is worth [g5b] $400,000 on average. [g6] With a partner, it's [g6b] $600,000. So the weakness has to be fixed first. [or] That's true in most plans. First fix [t2] what stops you. [h1] Sloth [h1b] protects what it already has. It trains more people, and it signs its customers. It can do that today. [h2] Next, it [h2b] finds a partner. [h3] And [h3b] then it bids, before the market fills up.

## What a good recommendation sounds like (write)

```screen
# A good recommendation __@t1 points to the facts__
buckets h=200
- @y1 ![sticky-notes] Too vague
  - @y2 Sloth Security should // __@y2b=yellow grow in the government market__
- @z1 ![checklist] Much better
  - @z2 Sloth Security should __@z2b find a partner__, // because it has __@z3 no experience__, and // the market is __@z4 growing 12% a year__
text @z5 No fact from inside, or none from outside? __@z6=yellow It's only a wish__
```

Now say it out loud. [y1] Here's a weak recommendation. [y2] Sloth should [y2b] grow in the government market. Well, yes. But how, and why? [z1] Here's a better one. [z2] Sloth should [z2b] find a partner, because it has [z3] no experience with the government, and the market is [z4] growing by 12% a year. It names a move, and it [t1] points to one fact from inside and one from outside. [z5] If you can't name both of those facts, it isn't a recommendation yet. [z6] It's a wish.

## From a table to a decision (recap)

```screen
# From a table to a decision
recap
- @r1 :building-2: Inside the company | @r1b __@r1c* Strengths and weaknesses__
- @r2 :globe: Outside the company | @r2b __@r2c* Opportunities and threats__
- @r3 :circle-question-mark: Weakness or threat? | @r3b Ask __@r3c* who can change it__
- @r4 :layout-grid: The TOWS matrix | @r4b __@r4c* One fact inside, one outside__
- @r5 :list-ordered: What comes first | @r5b Fix __@r5c* what stops you__
- @r6 :message-square: The recommendation | @r6b A move, and __@r6c* the two facts behind it__
```

Let's go over it. [r1] Inside the company, you have [r1b] [r1c] strengths and weaknesses. [r2] Outside, you have [r2b] [r2c] opportunities and threats. [r3] If you can't tell a weakness from a threat, [r3b] ask [r3c] who can change it. [r4] For the {TOWS|tows} matrix, [r4b] pair [r4c] one fact from inside with one from outside. [r5] When you have several moves, [r5b] start by fixing [r5c] what stops you. [r6] And when you recommend something, [r6b] give the move, and [r6c] the two facts behind it.

## Where to go next (outro)

[links] So the next time somebody shows you four boxes, ask what they're going to do about them. [next] In the next video, we'll look at how a whole company keeps track of its risks. There's a framework for that, with five parts, and we'll follow one risk through all of them: a river that's running out of water. [date] Go get a snack first.
