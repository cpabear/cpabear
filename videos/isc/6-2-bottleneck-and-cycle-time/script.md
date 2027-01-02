---
number: 6.2
title: Find the step that // holds up the rest
subtitle: Where the time goes, and where help would count
bear: hourglass
spoken: shine
---

## Two new people, three jobs (hook)

```screen
# __@bn* A bottleneck__ is the slowest step in a process
[left 42]
image funnel 1:1 w=480
[right]
big Everything else __@wt waits for it__
list plain
- (v@wh) Find it, and you know // where __@wh2 help would count__
- (x@ws) And where it would be __@ws2=yellow wasted__
--- @gz
# At __@gz2 Grizzly Inc.__, every invoice goes through three groups
cards h=250
- @t1 ![invoice-keying-clerk] __@t1b One types it in__
- @t2 ![robot-matches-invoices] __@t2b One matches it__ ;; To the order
- @t3 ![stamp] __@t3b One approves it__
--- @img
# All three want help, and there is money for __@two two people__
[left 46]
image team 4:3 w=620
[right]
big @gets __@gets2 Who gets them?__
--- @odd
# It takes five days to do __@m12b 12 minutes of work__
[left 42]
image waiting-bill 4:3 w=560
[right]
table One invoice | Time
- @d5 From start to finish | ((@d5b 5 days))
- @m12 Real work | ((@m12+0.6 12 minutes))
text @rest Where does __@rest2 the rest of the week__ go?
```

[bn] A bottleneck is the slowest step in a process. It's the one that everything else [wt] has to wait for. So if you want to improve a process, you look for it first. [wh] Find it, and you know where [wh2] help would count, [ws] and where it would be [ws2] wasted. [pause 0.8] [gz] At [gz2] Grizzly Inc., every invoice goes through three groups of people. [t1] One [t1b] types it in, [t2] one [t2b] matches it to the order, and [t3] one [t3b] approves it. [img] All three are busy, all three want help, and Grizzly has the money to hire [two] two people. [gets] [gets2] Who gets them? [odd] And there's something strange here. [d5] It takes [d5b] five working days for an invoice to get through. [m12] But if you add up all the work that anybody does on it, it's [m12b] 12 minutes. [rest] So where does [rest2] the rest of the week go? [title] In this video, you'll learn how to [cap] find the step that holds up the rest, how to [cycle] measure the waiting, and which steps you should [value] never cut.

## The lowest one wins (cap)

```screen
# One person can do __@f15 15 an hour__
[left 42]
image invoice-keying-clerk 1:1 w=480
[right]
table One person, one hour |
- @f60 An hour | 60 minutes
- @f4 Each invoice takes | ((@f4b 4 minutes))
- (total) @f15 Invoices in an hour | ((@f15+0.6 15))
--- @c0
# __@capb* Capacity__ is how many a step can handle in an hour
svg h=580 w=1680
<g data-at="c1" data-fx="fade"><column x="215" y="80" width="230" height="360" class="gray" /></g>
<g data-at="c1" data-fx="fade"><text x="330" y="58" text-anchor="middle" font-weight="500" ring="c1b">120</text></g>
<g data-at="c1" data-fx="fade"><text x="330" y="500" text-anchor="middle" font-weight="500">Type</text><text x="330" y="552" text-anchor="middle" class="ax">8 people</text></g>
<g data-at="c2" data-fx="fade"><column x="725" y="170" width="230" height="270" class="gray" /></g>
<g data-at="c2" data-fx="fade"><text x="840" y="148" text-anchor="middle" font-weight="500" ring="c2b">90</text></g>
<g data-at="c2" data-fx="fade"><text x="840" y="500" text-anchor="middle" font-weight="500">Match</text><text x="840" y="552" text-anchor="middle" class="ax">6 people</text></g>
<g data-at="c3" data-fx="fade"><column x="1235" y="260" width="230" height="180" class="gray" /></g>
<g data-at="c3" data-fx="fade"><text x="1350" y="238" text-anchor="middle" font-weight="500" ring="c3b">60</text></g>
<g data-at="c3" data-fx="fade"><text x="1350" y="500" text-anchor="middle" font-weight="500">Approve</text><text x="1350" y="552" text-anchor="middle" class="ax">4 people</text></g>
--- @how
# The whole process can handle __@l60* 60 an hour__
svg h=580 w=1680
<g><column x="215" y="80" width="230" height="360" class="gray" /></g>
<g><text x="330" y="58" text-anchor="middle" font-weight="500">120</text></g>
<g><text x="330" y="500" text-anchor="middle" font-weight="500">Type</text><text x="330" y="552" text-anchor="middle" class="ax">8 people</text></g>
<g><column x="725" y="170" width="230" height="270" class="gray" /></g>
<g><text x="840" y="148" text-anchor="middle" font-weight="500">90</text></g>
<g><text x="840" y="500" text-anchor="middle" font-weight="500">Match</text><text x="840" y="552" text-anchor="middle" class="ax">6 people</text></g>
<g><column x="1235" y="260" width="230" height="180" class="gray" /></g>
<g><text x="1350" y="238" text-anchor="middle" font-weight="500">60</text></g>
<g><text x="1350" y="500" text-anchor="middle" font-weight="500">Approve</text><text x="1350" y="552" text-anchor="middle" class="ax">4 people</text></g>
<g data-at="low" data-fx="fade" data-hide="1"><column x="215" y="260" width="230" height="180" class="green" /></g>
<g data-at="low" data-fx="fade" data-hide="1"><column x="725" y="260" width="230" height="180" class="green" /></g>
<g data-at="low" data-fx="fade" data-hide="1"><column x="1235" y="260" width="230" height="180" class="green" /></g>
<g data-at="low" data-fx="fade"><path d="M170 260H1510" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 12" /></g>
<g data-at="neck!" data-fx="fade"><text x="1350" y="140" text-anchor="middle" font-weight="500" hl="neck2">The bottleneck</text></g>
--- @spot
# How do you __@sp spot it__ on a flowchart?
svg h=440 w=1680
<g data-at="many" data-fx="fade"><path d="M40 110L394 110M383 99L394 110L383 121" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="many" data-fx="fade"><path d="M40 170L394 170M383 159L394 170L383 181" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="many" data-fx="fade"><path d="M40 230L394 230M383 219L394 230L383 241" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="many" data-fx="fade"><path d="M40 290L394 290M383 279L394 290L383 301" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="many" data-fx="fade"><rect x="400" y="80" width="300" height="240" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="550" y="212" text-anchor="middle" font-weight="500">Approve</text></g>
<g data-at="many" data-fx="fade"><text x="390" y="400" text-anchor="middle" hl="many2">Many arrows, one box</text></g>
<g data-at="batch" data-fx="fade"><picture name="invoice" x="1010" y="320" width="230" height="230" /></g>
<g data-at="batch" data-fx="fade"><path d="M1140 200L1280 200M1269 189L1280 200L1269 211" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1290" y="80" width="300" height="240" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1440" y="190" text-anchor="middle">Once a day,</text><text x="1440" y="236" text-anchor="middle">all of them</text></g>
<g data-at="batch" data-fx="fade"><text x="1270" y="400" text-anchor="middle" hl="batch2">Work sits until a batch is done</text></g>
```

In the last video, we drew a process like this one. Now let's put numbers on it. [f60] Everybody at Grizzly takes [f4] [f4b] 4 minutes for each invoice, so one person can do [f15] 15 an hour. [c0] [c1] Eight people type, so typing can handle [c1b] 120 an hour. That's called its [capb] capacity. [c2] Six people match, so that's [c2b] 90. [c3] And four people approve, so that's [c3b] 60. [how] So how many can Grizzly get through in an hour? It isn't 120, and it isn't the average. [low] It's [l60] 60. It doesn't matter how fast the first two are. Every invoice still has to get through the last one. [neck] That step's called [neck2] the bottleneck. [spot] On a flowchart, it's often easy to [sp] spot: [many] a lot of arrows [many2] run into one box, or [batch] work sits there until somebody does [batch2] a whole batch.

## Help in the wrong place (wrong)

```screen
# What if __@mt matching__ gets the new people?
svg h=580 w=1680
<g><column x="215" y="80" width="230" height="360" class="gray" /></g>
<g><text x="330" y="58" text-anchor="middle" font-weight="500">120</text></g>
<g><text x="330" y="500" text-anchor="middle" font-weight="500">Type</text><text x="330" y="552" text-anchor="middle" class="ax">8 people</text></g>
<g><column x="725" y="170" width="230" height="270" class="gray" /></g>
<g><text x="840" y="500" text-anchor="middle" font-weight="500">Match</text><text x="840" y="552" text-anchor="middle" class="ax" hl="mt2">8 people</text></g>
<g data-at="fair" data-fx="fade"><column x="725" y="80" width="230" height="90" class="green" /></g>
<g data-at="fair" data-fx="fade"><text x="840" y="58" text-anchor="middle" font-weight="500">120</text></g>
<g><column x="1235" y="260" width="230" height="180" class="gray" /></g>
<g><text x="1350" y="238" text-anchor="middle" font-weight="500">60</text></g>
<g><text x="1350" y="500" text-anchor="middle" font-weight="500">Approve</text><text x="1350" y="552" text-anchor="middle" class="ax">4 people</text></g>
--- @p0
# By noon, the line is __@tw* twice as long__
svg h=470 w=1680
<g data-at="p1" data-fx="fade"><text x="0" y="40" font-weight="500">Before</text><text x="300" y="40" class="ax" hl="p1a">Matching does 90 an hour</text><text x="780" y="40" class="ax" hl="p1c">Approval does 60</text></g>
<many name="file-text" count="12" across="24" x="5" y="70" size="46" step="55" data-at="p1b" />
<g data-at="p1b" data-fx="fade"><text x="1580" y="112" text-anchor="end" font-weight="500" ring="p1b+0.5">120 waiting</text></g>
<g data-at="p2" data-fx="fade"><text x="0" y="270" font-weight="500">With help</text><text x="300" y="270" class="ax" hl="p2a">Matching does 120 an hour</text><text x="780" y="270" class="ax">Approval does 60</text></g>
<many name="file-text" count="24" across="24" x="5" y="300" size="46" step="55" data-at="p2b" />
<g data-at="p2b" data-fx="fade"><text x="1580" y="342" text-anchor="end" font-weight="500" ring="p2b+0.5">240 waiting</text></g>
<g data-at="ten" data-fx="fade"><icon name="file-text" x="28" y="412" size="46" /><text x="66" y="453" class="ax" hl="ten2">= 10 invoices</text></g>
--- @same
# And just as many get approved: __@s240 240__
[left 62]
table By noon | Before | With help
- @wa Waiting for approval | 120 | 240
- @ap2 Approved | 240 | ((@s240+0.3 240))
text @bot Help that isn't at the bottleneck // __@bot2=yellow* doesn't get more work out__
[right]
image filing-pile 1:1 w=400
```

So say that Grizzly gives both of the new people to [mt] matching. [mt2] Matching has a lot to do, and [fair] it sounds fair. What happens? [p0] Take one busy morning, four hours long. [p1] Before, matching finished [p1a] 90 an hour, and approval finished [p1c] 60. [p1b] So by noon, 120 invoices were waiting to be approved. [ten] Each one of these [ten2] is ten. [p2] Now matching does [p2a] 120 an hour. [p2b] And by noon, 240 are waiting. The line for approval got [tw] twice as long. [same] And [ap2] how many got approved? [s240] 240, the same as before. Grizzly paid for two people, [wa] and all it bought was a bigger pile in front of approval. You'll see that on the exam. [bot] Adding people anywhere except the bottleneck [bot2] doesn't get more work out.

## Help in the right place (right)

```screen
# Help approval, and the process does __@up2* 90 an hour__
svg h=580 w=1680
<g><column x="215" y="80" width="230" height="360" class="gray" /></g>
<g><text x="330" y="58" text-anchor="middle" font-weight="500">120</text></g>
<g><text x="330" y="500" text-anchor="middle" font-weight="500">Type</text><text x="330" y="552" text-anchor="middle" class="ax">8 people</text></g>
<g><column x="725" y="170" width="230" height="270" class="gray" /></g>
<g><text x="840" y="148" text-anchor="middle" font-weight="500">90</text></g>
<g><text x="840" y="500" text-anchor="middle" font-weight="500">Match</text><text x="840" y="552" text-anchor="middle" class="ax">6 people</text></g>
<g><column x="1235" y="260" width="230" height="180" class="gray" /></g>
<g><text x="1350" y="500" text-anchor="middle" font-weight="500">Approve</text><text x="1350" y="552" text-anchor="middle" class="ax" hl="six">6 people</text></g>
<g data-at="add" data-fx="fade" data-hide="1"><column x="1235" y="170" width="230" height="90" class="gray" /></g>
<g data-at="add" data-fx="fade"><text x="1350" y="148" text-anchor="middle" font-weight="500" ring="add2">90</text></g>
<g data-at="up" data-fx="fade" data-hide="1"><column x="215" y="170" width="230" height="270" class="green" /></g>
<g data-at="up" data-fx="fade" data-hide="1"><column x="725" y="170" width="230" height="270" class="green" /></g>
<g data-at="up" data-fx="fade" data-hide="1"><column x="1235" y="170" width="230" height="270" class="green" /></g>
<g data-at="up" data-fx="fade"><path d="M170 170H1510" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 12" /></g>
--- @more
# Two more on approval? __@st* Still 90__
svg h=580 w=1680
<g><column x="215" y="80" width="230" height="360" class="gray" /></g>
<g><text x="330" y="58" text-anchor="middle" font-weight="500">120</text></g>
<g><text x="330" y="500" text-anchor="middle" font-weight="500">Type</text><text x="330" y="552" text-anchor="middle" class="ax">8 people</text></g>
<g><column x="725" y="170" width="230" height="270" class="gray" /></g>
<g><text x="840" y="148" text-anchor="middle" font-weight="500">90</text></g>
<g><text x="840" y="500" text-anchor="middle" font-weight="500">Match</text><text x="840" y="552" text-anchor="middle" class="ax">6 people</text></g>
<g><column x="1235" y="170" width="230" height="270" class="gray" /></g>
<g><text x="1350" y="500" text-anchor="middle" font-weight="500">Approve</text><text x="1350" y="552" text-anchor="middle" class="ax" hl="m2">8 people</text></g>
<g data-at="m3" data-fx="fade" data-hide="1"><column x="1235" y="80" width="230" height="90" class="gray" /></g>
<g data-at="m3" data-fx="fade"><text x="1350" y="58" text-anchor="middle" font-weight="500" ring="m3+0.5">120</text></g>
<g data-at="neck2" data-fx="fade" data-hide="1"><column x="215" y="170" width="230" height="270" class="green" /></g>
<g data-at="neck2" data-fx="fade" data-hide="1"><column x="725" y="170" width="230" height="270" class="green" /></g>
<g data-at="neck2" data-fx="fade" data-hide="1"><column x="1235" y="170" width="230" height="270" class="green" /></g>
<g data-at="neck2" data-fx="fade"><path d="M170 170H1510" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 12" /></g>
<g data-at="nb!" data-fx="fade"><text x="840" y="64" text-anchor="middle" font-weight="500" hl="nb2">The next bottleneck</text></g>
--- @far
# So don't ask just __@twoq one question__
[left 42]
image three-gates 4:3 w=560
[right]
big @a1 Where is it __@a1b stuck today__?
big @a2 How far would you get // before it's __@a2b* stuck again__?
--- @ways
# Hiring is __@nt not the only way__ to help a bottleneck
[left 42]
image flip-phone 1:1 w=440
[right]
list plain
- @h1 __@h1b A rule__: the system approves // the small, simple invoices
- @h2 __@h2b A phone__: approve from anywhere
- @h3 __@h3b* Less work__ for the slowest step
```

So the help goes to approval. With [six] six people there, that step can [add] handle [add2] 90 an hour. [up] And now Grizzly gets through [up2] 90. That's half again as many, for the same two people. [more] So what if it hires [m2] two more, and puts them on approval too? [m3] Approval could handle 120. How many get through now? [pause 1.5] [neck2] [st] Still 90, because matching can only do 90. You fixed one bottleneck, and [nb] the next slowest step [nb2] took over. [far] So you don't [twoq] just ask [a1] where it's [a1b] stuck today. You ask [a2] how far you'd get before it's [a2b] stuck somewhere else. [pause 0.8] [ways] And hiring [nt] isn't the only way to help a bottleneck. [h1] Grizzly could set [h1b] a rule in its system, so that small invoices that match are approved without waiting for anybody. [h2] Or the approvers could do it on [h2b] a phone, instead of waiting until they're back at a desk. [h3] Either way, the slowest step has [h3b] less to do.

## Another company, four steps (try)

```screen
# Koala Inc. ships orders in __@fr four steps__
svg h=520 w=1680
<g data-at="k1" data-fx="fade"><column x="145" y="90" width="230" height="350" class="gray" /></g>
<g data-at="k1" data-fx="fade"><text x="260" y="68" text-anchor="middle" font-weight="500" ring="k1b">50</text></g>
<g data-at="k1" data-fx="fade"><text x="260" y="500" text-anchor="middle">Enter it</text></g>
<g data-at="k2" data-fx="fade"><column x="525" y="300" width="230" height="140" class="gray" /></g>
<g data-at="k2" data-fx="fade"><text x="640" y="278" text-anchor="middle" font-weight="500" ring="k2b">20</text></g>
<g data-at="k2" data-fx="fade"><text x="640" y="500" text-anchor="middle">Check credit</text></g>
<g data-at="k3" data-fx="fade"><column x="905" y="195" width="230" height="245" class="gray" /></g>
<g data-at="k3" data-fx="fade"><text x="1020" y="173" text-anchor="middle" font-weight="500" ring="k3b">35</text></g>
<g data-at="k3" data-fx="fade"><text x="1020" y="500" text-anchor="middle">Pick the goods</text></g>
<g data-at="k4" data-fx="fade"><column x="1285" y="125" width="230" height="315" class="gray" /></g>
<g data-at="k4" data-fx="fade"><text x="1400" y="103" text-anchor="middle" font-weight="500" ring="k4b">45</text></g>
<g data-at="k4" data-fx="fade"><text x="1400" y="500" text-anchor="middle">Ship it</text></g>
text @hm __@hm2 How many an hour__ now, and with __@dbl twice the credit checkers__?
--- @done
# Twice the credit checks: 20 becomes __@f35* 35__, not 40
svg h=520 w=1680
<g><column x="145" y="90" width="230" height="350" class="gray" /></g>
<g><text x="260" y="68" text-anchor="middle" font-weight="500">50</text></g>
<g><text x="260" y="500" text-anchor="middle">Enter it</text></g>
<g><column x="525" y="300" width="230" height="140" class="gray" /></g>
<g><text x="640" y="278" text-anchor="middle" font-weight="500">20</text></g>
<g><text x="640" y="500" text-anchor="middle">Check credit</text></g>
<g><column x="905" y="195" width="230" height="245" class="gray" /></g>
<g><text x="1020" y="173" text-anchor="middle" font-weight="500">35</text></g>
<g><text x="1020" y="500" text-anchor="middle">Pick the goods</text></g>
<g><column x="1285" y="125" width="230" height="315" class="gray" /></g>
<g><text x="1400" y="103" text-anchor="middle" font-weight="500">45</text></g>
<g><text x="1400" y="500" text-anchor="middle">Ship it</text></g>
<g data-at="a1" data-fx="fade" data-hide="1"><column x="525" y="300" width="230" height="140" class="green" /></g>
<g data-at="a1!" data-fx="fade"><text x="640" y="552" text-anchor="middle" hl="a1b">The bottleneck</text></g>
<g data-at="a2" data-fx="fade" data-hide="1"><rect x="524" y="100" width="232" height="200" fill="#ffffff" /><column x="525" y="160" width="230" height="140" class="gray" /><text x="640" y="138" text-anchor="middle" font-weight="500" ring="a2+0.5">40</text></g>
<g data-at="a4" data-fx="fade" data-hide="1"><column x="145" y="195" width="230" height="245" class="green" /></g>
<g data-at="a4" data-fx="fade" data-hide="1"><column x="525" y="195" width="230" height="245" class="green" /></g>
<g data-at="a4" data-fx="fade" data-hide="1"><column x="905" y="195" width="230" height="245" class="green" /></g>
<g data-at="a4" data-fx="fade" data-hide="1"><column x="1285" y="195" width="230" height="245" class="green" /></g>
<g data-at="a4" data-fx="fade"><path d="M100 195H1560" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 12" /></g>
<g data-at="a3" data-fx="fade"><text x="1020" y="552" text-anchor="middle" hl="a3b">The next bottleneck</text></g>
```

Let's try that with another company. Koala Inc. ships orders in [fr] four steps. [k1] It can enter [k1b] 50 an hour, [k2] check the credit on [k2b] 20, [k3] pick the goods for [k3b] 35, [k4] and ship [k4b] 45. [hm] [hm2] How many orders can it get out in an hour? And if it [dbl] doubles the people who check credit, how many then? [pause 1.5] [done] [a1] Today, it's 20. Checking credit is [a1b] the bottleneck. [a2] Double that, and credit can handle 40. [a3] But picking can still only do [a3b] 35. [a4] So the whole process goes from 20 to [f35] 35, not to 40.

## Five days, 12 minutes (cycle)

```screen
# Almost all of the five days is __@gry* waiting__
svg h=330 w=1680
<g data-at="wk" data-fx="fade"><rect x="0" y="70" width="320" height="120" fill="var(--building)" /><text x="0" y="44" class="ax">Day 1</text><rect x="340" y="70" width="320" height="120" fill="var(--building)" /><text x="340" y="44" class="ax">Day 2</text><rect x="680" y="70" width="320" height="120" fill="var(--building)" /><text x="680" y="44" class="ax">Day 3</text><rect x="1020" y="70" width="320" height="120" fill="var(--building)" /><text x="1020" y="44" class="ax">Day 4</text><rect x="1360" y="70" width="320" height="120" fill="var(--building)" /><text x="1360" y="44" class="ax">Day 5</text></g>
<g data-at="w1" data-fx="fade"><rect x="40" y="60" width="3" height="140" fill="var(--green)" /><text x="41" y="256" font-weight="500">Typed</text><text x="41" y="302" class="ax" hl="w1+0.8">4 minutes</text></g>
<g data-at="w2" data-fx="fade"><rect x="820" y="60" width="3" height="140" fill="var(--green)" /><text x="821" y="256" text-anchor="middle" font-weight="500">Matched</text><text x="821" y="302" text-anchor="middle" class="ax" hl="w2+1">4 minutes</text></g>
<g data-at="w3" data-fx="fade"><rect x="1677" y="60" width="3" height="140" fill="var(--green)" /><text x="1680" y="256" text-anchor="end" font-weight="500">Approved</text><text x="1680" y="302" text-anchor="end" class="ax" hl="w3+1.5">4 minutes</text></g>
text @see You can hardly see __@see2 the work__
--- @ct0
# Work, next to __@ct the whole time__
table One invoice |
- @t1 __@t1b* Cycle time__ ;; From start to finish | ((@t1n 2,400 minutes))
- @t2 __@t2b* Touch time__ ;; While somebody is working on it | ((@t2n 12 minutes))
- (total) @e1 __@e3* Cycle time efficiency__ ;; 12 ÷ 2,400 | ((@e2 0.5%))
```

Now, the other question. Why does one invoice take a week? [wk] Here are its five days, eight hours each, drawn to scale. [w1] Somebody typed it in. That took 4 minutes. [w2] Two days later, somebody matched it. That's 4 more. [w3] And at the end of the last day, somebody approved it, and that took 4. [see] You can hardly [see2] see them. Everything in gray is [gry] waiting. [ct0] [t1] The [ct] whole thing, from start to finish, is the [t1b] cycle time, and it's [t1n] 2,400 minutes. [t2] The part where somebody's working on it is the [t2b] touch time, and that's [t2n] 12. [e1] Divide one by the other, and you get [e2] half of 1 percent. That's called [e3] cycle time efficiency, and in office work it's often tiny.

## Faster work, or less waiting? (faster)

```screen
# Working __@tf twice as fast__ saves six minutes
stack max=2400 One invoice, today
- @b1 gray 2400 ((@b1+0.5=black 2,400 minutes))
stack @b2 max=2400 Everybody works twice as fast, so __@b2d 12 minutes become 6__
- @b2+0.4 gray 2394 ((@b2c 2,394 minutes))
--- @b3
# Two days __@less* less waiting__ saves two whole days
stack max=2400 One invoice, today
- gray 2400 2,400 minutes
stack max=2400 The work stays the same, and two days of waiting go
- @b3+0.6 green 1440 ((@b3n 1,440 minutes)) ;; __@b4 Three days__
- @b3+1 (hatch) 960 960 minutes ;; Gone
--- @btw
# Look at what happens __@bt* between the boxes__
svg h=330 w=1680
<rect x="40" y="70" width="300" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="190" y="158" text-anchor="middle">Type</text>
<rect x="690" y="70" width="300" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="158" text-anchor="middle">Match</text>
<rect x="1340" y="70" width="300" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1490" y="158" text-anchor="middle">Approve</text>
<g data-at="bt2" data-fx="fade"><path d="M344 145L684 145M673 134L684 145L673 156" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M994 145L1334 145M1323 134L1334 145L1323 156" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="bt2" data-fx="fade"><text x="514" y="290" text-anchor="middle">Two days</text><text x="1164" y="290" text-anchor="middle">More than two days</text></g>
```

So what would you change? [b1] Here's the week as it is. [b2] Say that everybody learns to work [tf] twice as fast. The [b2d] 12 minutes become 6, and the week gets shorter [b2c] by 6 minutes. Nobody would notice. [b3] Now leave the work alone, and take out [less] two days of waiting. Maybe the approvers can do it on a phone, and don't have to get back to a desk first. That's [b3n] 1,440 minutes, [b4] or three days. [btw] So when you read a process, don't just look at the boxes. [bt2] Look at what happens [bt] between them.

## Which steps can you cut? (value)

```screen
# __@who Who__ is __@stp each step__ for?
cards h=270
- @cu ![demanding-customer] __@cu2 The customer__ ;; Who gets the work
- @bu ![office] __@bu2 The business__ ;; Grizzly Inc. itself
- @no ![empty-warehouse] __@no2=yellow Nobody__
--- @s0
# Sort the steps by __@srt who needs them__
svg h=600 w=1680
<g data-at="kv" data-fx="fade"><text x="0" y="82" font-weight="500" hl="kv+0.4*">Value-adding</text><text x="0" y="130" class="ax">What it's all for</text></g>
<g data-at="kb" data-fx="fade"><text x="0" y="286" font-weight="500" hl="kb+0.4*">Business value-adding</text><text x="0" y="334" class="ax">Grizzly Inc. needs it</text></g>
<g data-at="kn" data-fx="fade"><text x="0" y="490" font-weight="500" hl="kn+0.4*">Non-value-adding</text><text x="0" y="538" class="ax">Nobody needs it</text></g>
<path class="gr" d="M0 198H1680" /><path class="gr" d="M0 402H1680" />
<g data-at="s1" data-fx="fade"><icon name="keyboard" x="640" y="434" size="72" /><text x="640" y="556" text-anchor="middle" hl="s1b">Type</text></g>
<g data-at="s2" data-fx="fade"><icon name="hourglass" x="828" y="434" size="72" /><text x="828" y="556" text-anchor="middle">Wait</text></g>
<g data-at="s3" data-fx="fade"><icon name="scale" x="1016" y="230" size="72" /><text x="1016" y="352" text-anchor="middle" hl="s3b">Match</text></g>
<g data-at="s2" data-fx="fade"><icon name="hourglass" x="1204" y="434" size="72" /><text x="1204" y="556" text-anchor="middle">Wait</text></g>
<g data-at="s4" data-fx="fade"><icon name="stamp" x="1392" y="230" size="72" /><text x="1392" y="352" text-anchor="middle">Approve</text></g>
<g data-at="s5" data-fx="fade"><icon name="banknote" x="1580" y="26" size="72" /><text x="1580" y="148" text-anchor="middle" hl="s5b">Pay</text></g>
--- @act
# What do you do with each kind?
table  | <What you do with it
- @v3 Non-value-adding | <__@v3b* Get rid of it__
- @v1 Value-adding | <__@v1b* Keep it__, and make it faster
- @v2 Business value-adding | <__@v2b=yellow This is where people go wrong__
--- @trap
# A control looks like waste, and __@isn=yellow it isn't__
[left 42]
image safety-net-below 1:1 w=480
[right]
big @cutm Cut the match, // and you take on __@risk=yellow a big risk__
big @auto Let __@auto2 the system__ do it
text @keep Make it cheaper, but __@keep2* keep it__
```

And what about [stp] the steps themselves? Could you just drop some? To decide, [who] ask who each one is for: [cu] [cu2] the customer of the process, [bu] [bu2] the business, [no] or [no2] nobody. [s0] [s1] Somebody types the invoice in. But the vendor already sent that data in a file. It has to be recorded, but [s1b] nobody needs it typed again. [s2] Then it waits, twice. Nobody needs that either. [kn] Those are non-value-adding. [s3] The match is different. The vendor doesn't care about it, but Grizzly does, [s3b] because it stops Grizzly from paying for goods that never came. [s4] It's the same with the approval. [kb] Those are called business value-adding. They don't do anything for the customer, but the business [srt] needs them to stay in control. [s5] And paying the right vendor the right amount, on time, [s5b] is what the whole process is for. [kv] That's value-adding, the kind of work that the customer would pay for.

[act] So [v3] you [v3b] get rid of the ones that nobody needs. [v1] You [v1b] keep the ones it's all for, and make them faster. [v2] And the ones in the middle? [v2b] This is where people go wrong. [trap] A control takes time, and the customer never sees it, so it [isn] looks like waste. [cutm] If you cut the match, you save a few minutes, and take on [risk] a big risk. [auto] So let [auto2] the system do it, [keep] and make it cheaper. But [keep2] keep it.

## Five more things to look for (look)

```screen
# Data that somebody __@tw1 types twice__? __@once Enter it once__
svg h=420 w=1680
<g data-at="fi" data-fx="fade"><picture name="envelope" x="170" y="240" width="220" height="220" /><text x="170" y="290" text-anchor="middle">It came as a file</text></g>
<g data-at="ty" data-fx="fade"><path d="M310 130L470 130M459 119L470 130L459 141" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><picture name="invoice-keying-clerk" x="610" y="240" width="220" height="220" /><text x="610" y="290" text-anchor="middle">And is typed again</text></g>
<g data-at="du" data-fx="fade"><picture name="invoice" x="1005" y="240" width="210" height="210" /><text x="1005" y="290" text-anchor="middle">One invoice</text></g>
<g data-at="dup" data-fx="fade"><text x="1480" y="290" text-anchor="middle" font-weight="500" hl="dup*">Duplicate entry</text></g>
<g data-at="rk" data-fx="fade"><text x="390" y="372" text-anchor="middle" font-weight="500" hl="rk*">Re-keying</text></g>
<g data-at="du1" data-fx="fade"><path d="M1140 110L1230 110L1230 60L1330 60M1319 49L1330 60L1319 71" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1350" y="75" hl="du1+0.3">The system</text></g>
<g data-at="du2" data-fx="fade"><path d="M1140 110L1230 110L1230 190L1330 190M1319 179L1330 190L1319 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1350" y="205">And a spreadsheet</text></g>
--- @rep
# A report that __@nr=yellow nobody reads__
svg h=400 w=1680
<g data-at="rep" data-fx="fade"><rect x="60" y="70" width="360" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="240" y="158" text-anchor="middle">Make the report</text></g>
<g data-at="rep2" data-fx="fade"><path d="M424 145L640 145M629 134L640 145L629 156" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M650 90H840V198C792.5 174 707.0 224 650 200Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="noa" data-fx="fade"><path d="M880 145H1090" stroke="var(--road)" stroke-width="4" stroke-dasharray="14 12" /><text x="1120" y="160" font-weight="500" hl="noa">No arrow out</text></g>
<g data-at="stp!" data-fx="fade"><text x="60" y="350" font-weight="500" hl="stp">So stop making it</text></g>
--- @mis
# Money that goes out with __@na=yellow no approval__
svg h=400 w=1680
<g data-at="mis" data-fx="fade"><rect x="60" y="70" width="300" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="210" y="158" text-anchor="middle">Match</text></g>
<g data-at="mis" data-fx="fade"><path d="M364 145L600 145M589 134L600 145L589 156" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="610" y="70" width="310" height="150" rx="22" fill="#ffffff" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" /><path d="M924 145L1160 145M1149 134L1160 145L1149 156" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1170" y="70" width="300" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1320" y="158" text-anchor="middle">Pay</text></g>
<g data-at="adc" data-fx="fade"><rect x="610" y="70" width="310" height="150" rx="22" fill="#ffffff" stroke="var(--green)" stroke-width="5" /><text x="765" y="158" text-anchor="middle" font-weight="500">Approve</text></g>
<g data-at="adc" data-fx="fade"><text x="60" y="350" font-weight="500" hl="adc+0.6">Add the control</text></g>
--- @sin
# A step that __@on=yellow only one person__ can do
[left 42]
image unused-vacation 1:1 w=480
[right]
big @si If they're away, everything stops
text @sp1 A __@sp2* single point of failure__
list plain
- (v@te) __@te2 Teach__ a second person
- (v@wr) __@wr2 Write down__ the steps
--- @own
# A file that everybody uses, and __@ow=yellow nobody owns__
[left 42]
image dusty-files 1:1 w=480
[right]
big @wc Who checks the changes?
list plain
- (v@gv) __@gv2 Give it an owner__
- (v@mv) Or __@mv2 move it__ into the system
```

There are five more things to look for, and you can see most of them on the drawing. [fi] First, data that somebody types [tw1] twice. Maybe it came as a file, and [ty] somebody types it in again. That's called [rk] re-keying. Or maybe [du] one invoice goes into [du1] the system, [du2] and into a spreadsheet, too. That's [dup] duplicate entry. Each time, a mistake can get in. So enter it [once] once. [rep] Second, a report that [nr] nobody reads. [rep2] Somebody makes it every week, [noa] and no arrow comes out of it. [stp] So stop making it. [mis] Third, a control that's missing. Here, the money goes out with [na] no approval. [adc] So add one before the payment. [sin] Fourth, a step that [on] only one person knows how to do. [si] If they're on vacation, everything stops. [sp1] That's called [sp2] a single point of failure. [te] So [te2] teach a second person, and [wr] [wr2] write down the steps. [own] And fifth, a file that everybody uses, and [ow] nobody owns. [wc] So nobody checks who changed it. [gv] [gv2] Give it an owner, [mv] or [mv2] move it into the system.

## What to remember (recap)

```screen
# Before you hire anybody, __@ask ask these__
recap
- @r1 :gauge: How much gets through? | __@r1b* What the slowest step can do__
- @r2 :user-plus: Where does help count? | __@r2b* At the bottleneck__
- @r3 :arrow-right: And after that? | __@r3b* Find the next one__
- @r4 :hourglass: Why does it take so long? | __@r4b* The waiting__, not the work
- @r5 :scissors: What can you cut? | __@r5b* The waste__, never a control
```

So before Grizzly hires anybody, here's what to [ask] ask. [r1] How much gets through? [r1b] Only what the slowest step can handle. [r2] Where does help count? [r2b] At the bottleneck. [r3] And after you fix it, [r3b] find the next one. [r4] Why does it take so long? It's nearly always [r4b] the waiting. [r5] And what can you cut? [r5b] The waste. Never a control, just because it looks slow.

## Where to go next (outro)

[links] So the new people go to approval, and the next thing to fix is the waiting. [next] Now, back at Polar, the manual says that every invoice gets matched. In the next video, we'll sit down beside a clerk, and see what really happens.
