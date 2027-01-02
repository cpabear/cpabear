---
number: 9.1
title: Sampling: four ways // a sample can mislead you
subtitle: Two of them cost you time, and two can cost you the audit
bear: fishing
voice: Reece
spoken: shine
links: Audit Sampling Concepts: the chapter, practice questions, and a simulation
---

## A few items speak for all (hook)

```screen
# Test a few, and learn about __@ti1 all of them__
[left 38]
image picks-few 1:1 w=500
[right]
big Audit sampling
list plain
- @less You test __@less+0.6 less than 100%__ // of the items
- @rep You pick ones that should // __@rep+1.2* look like the rest__
- @all Then you decide about __@all+1.2* all of them__
--- @med
# Medicare can't check __@ti2=yellow every claim__
[left 38]
image hospital 1:1 w=480
[right]
big Medicare ;; __@gov The U.S. government's health insurance__
list plain
- @pays It pays over __@pays+1.6 $460 billion__ a year // to doctors and hospitals
- @rnd It checked __@n37* 37,551 claims__, // picked at random
small Traditional Medicare, fiscal 2026
--- @res
# A few claims speak for __@ti3 $464 billion__
stack max=464 What Medicare paid in a year
- gray 430 The rest
- @sev green 34 __@b34 $34 billion__ ;; Improper: __@sev+0.3 about 7%__
text @imp Improper is __@imp+0.8=yellow* not the same as fraud__
small CMS, the agency that runs Medicare: // 2026 Medicare Fee-for-Service Supplemental Improper Payment Data
--- @sure
# It also says __@ti4 how far off__ it could be
timeline 6..8.6 pad=40
- @est 7.32 ^ __@est+0.2 7.32%__ ;; The estimate
- @lo 6.8 __@lo+0.2 6.8%__
- @hi 7.8 __@hi+0.2 7.8%__
- @lo span green 6.8..7.8 95% confident: it is in here
text @gap A sample is __@gap+0.8=yellow* rarely exactly like__ the whole
small CMS, 2026 Medicare Fee-for-Service Supplemental Improper Payment Data
```

Auditors don't open every invoice. They test a few, and use those to learn about [ti1] all of them. That's audit sampling. [less] You test less than 100% of the items. [rep] You pick ones that should look like the rest. [all] And then you say something about all of them. [med] Here's a big one. Medicare is [gov] the U.S. government's health insurance. [pays] It pays more than $460 billion a year to doctors and hospitals, and nobody can check [ti2] every claim. [rnd] So the government picks some at random. For 2026, it checked [n37] 37,551. [res] And from those, it said something about [ti3] the whole $464 billion. [sev] About 7% of it was improper, which is around [b34] $34 billion. [imp] That's not the same as fraud. Most of it was missing or incomplete paperwork. [sure] It also said [ti4] how far off it could be. [est] The estimate was 7.32%, and it was 95% confident that the real rate was [lo] between 6.8 [hi] and 7.8. [gap] Because a sample is rarely exactly like the whole. [title] In this video, we take [luck] one sample, and see [control balance] the four ways that it can mislead us, and [cost] which two can ruin an audit. Then we look at [other] a mistake that more testing won't fix, at [pick] how to pick the items, and at [count] what you count.

## One sample at Koala Inc. (luck)

```screen
# Dana has to approve __@ti1 every credit sale__
[left 38]
image dana-signs 1:1 w=520 | @dana Dana
[right]
big @koa Koala Inc. ;; Tents and hiking boots
list plain
- @shops Shops buy now, and __@shops+0.7 pay later__
- @dana Dana, the credit manager, // signs __@sig before anything ships__
- @ask We audit the company. // Does that __@ask2 really happen__?
--- @grid
# We pick __@ti2 20 of the 320 sales__
svg h=336
<many name="file-text" count="320" across="40" x="0" y="6" size="30" step="39" green="16 25 44 53 77 81 108 128 137 159 168 177 197 223 236 246 267 279 290 311" data-at="twen" />
table tight Is Dana's signature there? |
- @yes Sales that we look at | 20
- @yes Signed by Dana | ((@yes+0.6 20))
--- @truth
# Nobody approved __@ti3=yellow one sale in ten__
svg h=336
<many name="file-text" count="320" across="40" x="0" y="6" size="30" step="39" green="16 25 44 53 77 81 108 128 137 159 168 177 197 223 236 246 267 279 290 311" data-at="twen" />
<g data-at="n32!"><icon name="file-text" x="54" y="6" size="30" /><icon name="file-text" x="717" y="6" size="30" /><icon name="file-text" x="990" y="6" size="30" /><icon name="file-text" x="1419" y="6" size="30" /><icon name="file-text" x="54" y="45" size="30" /><icon name="file-text" x="405" y="45" size="30" /><icon name="file-text" x="795" y="45" size="30" /><icon name="file-text" x="1497" y="45" size="30" /><icon name="file-text" x="132" y="84" size="30" /><icon name="file-text" x="444" y="84" size="30" /><icon name="file-text" x="1029" y="84" size="30" /><icon name="file-text" x="1458" y="84" size="30" /><icon name="file-text" x="54" y="123" size="30" /><icon name="file-text" x="483" y="123" size="30" /><icon name="file-text" x="1107" y="123" size="30" /><icon name="file-text" x="1380" y="123" size="30" /><icon name="file-text" x="366" y="162" size="30" /><icon name="file-text" x="717" y="162" size="30" /><icon name="file-text" x="873" y="162" size="30" /><icon name="file-text" x="1185" y="162" size="30" /><icon name="file-text" x="327" y="201" size="30" /><icon name="file-text" x="483" y="201" size="30" /><icon name="file-text" x="1107" y="201" size="30" /><icon name="file-text" x="1224" y="201" size="30" /><icon name="file-text" x="249" y="240" size="30" /><icon name="file-text" x="756" y="240" size="30" /><icon name="file-text" x="1146" y="240" size="30" /><icon name="file-text" x="1458" y="240" size="30" /><icon name="file-text" x="288" y="279" size="30" /><icon name="file-text" x="756" y="279" size="30" /><icon name="file-text" x="1029" y="279" size="30" /><icon name="file-text" x="1497" y="279" size="30" /></g>
list plain
- @n32 32 of the 320 sales, in black, have no signature
- @miss Our 20, in green, __@miss+0.6=yellow* missed every one__
--- @again
# What if we __@ti4 picked 20 again__, and again?
text Out of 100 samples of 20, this many would find...
columns h=360
- @c0 green None | ((@c0b 11))
- @c1 One | 27
- @c1 Two | 29
- @c1 Three | 20
- @c1 Four | 9
- @c1 Five or more | 4
--- @sr
# This is called __@ti5* sampling risk__
stack max=320 Koala Inc.'s 320 credit sales
- @rest gray 300 300 ;; Not opened
- @part green 20 20 ;; Tested
text @dif The part that you test may give you // a __@dif2* different answer__ than the whole would
list plain
- @more Test more, and the risk __@more+0.7 goes down__
- @gone Test all 320, and __@gone+0.9 it is gone__
```

[koa] Koala sells tents and hiking boots. [shops] Some of its customers are shops that pay later. [dana] Before anything ships to them, Dana, the credit manager, [sig] has to sign off on [ti1] the sale. We're Koala's auditors, and [ask] we want to know if that [ask2] really happens. [grid] This year, it had 320 sales on credit. [ti2] We pick [twen] 20 of them at random, and look for Dana's signature. [yes] All 20 have it. So the control works, right? [truth] Well, here's what we can't see. [n32] Nobody approved 32 of those sales. That's [ti3] one in ten, too many for us to rely on it, [miss] and our 20 missed them all. [again] And that isn't so rare. Say we [ti4] could start over, with a new 20 each time. [c1] Most of the time, we'd find one, two, or three of them. [c0] But about [c0b] 11 times out of 100, we'd find none. [sr] That's called [ti5] sampling risk. [part] We tested 20, [rest] and we never opened the other 300. [dif] So the part that we tested may give us [dif2] a different answer than the whole would. [more] Test more items, and the risk goes down. [gone] Test all 320, and it's gone, but then you aren't sampling anymore.

## When you test a control (control)

```screen
# Two ways to be __@ti1 right__
svg h=560
<path class="gr" d="M0 128H1580M0 344H1580M440 0V560M1010 0V560" />
<g data-at="fact"><text x="725" y="40" text-anchor="middle" class="ax">In fact,</text><text x="725" y="88" text-anchor="middle">the control works</text><text x="1295" y="40" text-anchor="middle" class="ax">In fact,</text><text x="1295" y="88" text-anchor="middle">it does not</text></g>
<g data-at="says"><text x="0" y="226" class="ax">The sample says</text><text x="0" y="274">it works</text><text x="0" y="442" class="ax">The sample says</text><text x="0" y="490">it does not</text></g>
<g data-at="a!"><icon name="check" x="725" y="182" size="48" /><text x="725" y="278" text-anchor="middle">You are right</text></g>
<g data-at="d!"><icon name="check" x="1295" y="398" size="48" /><text x="1295" y="494" text-anchor="middle">You are right</text></g>
--- @wrong
# And two ways to be __@wrong+0.4=yellow wrong__
svg h=560
<path class="gr" d="M0 128H1580M0 344H1580M440 0V560M1010 0V560" />
<g><text x="725" y="40" text-anchor="middle" class="ax">In fact,</text><text x="725" y="88" text-anchor="middle" hl="ok">the control works</text><text x="1295" y="40" text-anchor="middle" class="ax">In fact,</text><text x="1295" y="88" text-anchor="middle" hl="kd">it does not</text></g>
<g><text x="0" y="226" class="ax">The sample says</text><text x="0" y="274" hl="kw">it works</text><text x="0" y="442" class="ax">The sample says</text><text x="0" y="490" hl="land">it does not</text></g>
<g class="ax"><text x="725" y="250" text-anchor="middle" class="ax">Right</text><text x="1295" y="466" text-anchor="middle" class="ax">Right</text></g>
<g data-at="b1!"><text x="1295" y="226" text-anchor="middle" hl="b1=yellow*">Overreliance</text></g><text data-at="b!" x="1295" y="282" text-anchor="middle" class="ax">You trust it, and it fails</text>
<g data-at="c1!"><text x="725" y="442" text-anchor="middle" hl="c1*">Underreliance</text></g><text data-at="c!" x="725" y="498" text-anchor="middle" class="ax">It works, and you don't trust it</text>
--- @names
# The exam's __@ti2 longer names__
text @cr Control risk: the control __@cr+1.2 lets a mistake through__
svg h=510
<text x="0" y="50">Overreliance</text><text data-at="too1" x="236" y="50" hl="too1+0.6*">Control risk assessed too low</text>
<path d="M190 180H1390" stroke="var(--line)" stroke-width="6" stroke-linecap="round" />
<text x="150" y="193" class="ax" text-anchor="end">Low</text><text x="1430" y="193" class="ax">High</text>
<g data-at="low"><circle cx="340" cy="180" r="17" fill="var(--green)" /><text x="340" y="132" text-anchor="middle" class="sm">You wrote this</text></g>
<g data-at="real1"><circle cx="1240" cy="180" r="17" fill="var(--text)" /><text x="1240" y="132" text-anchor="middle" class="sm">It was really here</text></g>
<text x="0" y="326">Underreliance</text><text data-at="too2" x="258" y="326" hl="too2+0.4*">Control risk assessed too high</text>
<path d="M190 456H1390" stroke="var(--line)" stroke-width="6" stroke-linecap="round" />
<text x="150" y="469" class="ax" text-anchor="end">Low</text><text x="1430" y="469" class="ax">High</text>
<g data-at="high"><circle cx="1240" cy="456" r="17" fill="var(--green)" /><text x="1240" y="408" text-anchor="middle" class="sm">You wrote this</text></g>
<g data-at="real2"><circle cx="340" cy="456" r="17" fill="var(--text)" /><text x="340" y="408" text-anchor="middle" class="sm">It was really here</text></g>
```

So let's go through what can happen. [fact] In fact, the control works, or it doesn't, and you don't get to know which. [says] Your sample tells you one or the other. [a] If it says that the control works, and it does, you're [ti1] right. [d] If it says that it fails, and it does, you're right again. [wrong] But look at Koala. The sample said that [kw] the control works, and [kd] it doesn't. [b] So we'd rely on a control that we shouldn't. That's [b1] overreliance. It can go the other way, too. The control fails now and then, but it's [ok] good enough. And by bad luck, those few [land] end up in your sample. [c] So you don't rely on it, when you could. That's [c1] underreliance. [names] The exam also uses [ti2] longer names, and they can sound backward. [cr] Control risk is the chance that the control lets a mistake through. So think of what you write down for it. [low] With overreliance, you write down low. [real1] But it's really high. [too1] So you assessed control risk too low. [high] With underreliance, you write down high, [real2] and it's really low. [too2] You assessed it too high.

## When you test a balance (balance)

```screen
# What do the shops __@ti1 still owe__?
[left 38]
image customer-cards 1:1 w=480
[right]
big @rec Koala Inc.'s receivables
list plain
- @tot The total is on the __@tot+0.6 balance sheet__
- @conf We pick some of the shops, // and __@conf+1 ask what they owe__
--- @bal
# The same four, with __@ti2 new names__
svg h=560
<path class="gr" d="M0 128H1580M0 344H1580M440 0V560M1010 0V560" />
<g data-at="fact"><text x="725" y="40" text-anchor="middle" class="ax">In fact,</text><text x="725" y="88" text-anchor="middle">the total is fair</text><text x="1295" y="40" text-anchor="middle" class="ax">In fact,</text><text x="1295" y="88" text-anchor="middle">it is materially wrong</text></g>
<g data-at="says"><text x="0" y="226" class="ax">The sample says</text><text x="0" y="274">it is fair</text><text x="0" y="442" class="ax">The sample says</text><text x="0" y="490">it is wrong</text></g>
<g data-at="says+0.5"><icon name="check" x="725" y="182" size="48" /><text x="725" y="278" text-anchor="middle">You are right</text></g>
<g data-at="says+0.5"><icon name="check" x="1295" y="398" size="48" /><text x="1295" y="494" text-anchor="middle">You are right</text></g>
<g data-at="b!"><text x="1295" y="254" text-anchor="middle" hl="b1=yellow*">Incorrect acceptance</text></g>
<g data-at="c!"><text x="725" y="470" text-anchor="middle" hl="c1*">Incorrect rejection</text></g>
--- @same
# Each name says __@ti3 what you did__
buckets h=200
- @k1 ![stamp] A control ;; You rely on it, or you don't
  - @k2 __@k2+0.2 Overreliance__
  - @k3 __@k3+0.2 Underreliance__
- @k4 ![cash] A balance ;; You accept it, or you don't
  - @k5 __@k5+0.2 Incorrect acceptance__
  - @k6 __@k6+0.2 Incorrect rejection__
```

A balance works the same way. [rec] Take Koala's receivables, [ti1] what the shops still owe. [tot] The total is on the balance sheet. [conf] So we pick some of the shops, and ask them what they owe. [bal] Again, there are four ways it can go. [fact] The total is fairly stated, or it's materially wrong. [says] And the sample says one or the other. [b] Say that the sample looks fine, and the total is wrong. We accept a balance that we shouldn't. That's [b1] incorrect acceptance. [c] Or the sample looks bad, and the total is fine. That's [c1] incorrect rejection. So they're the same four mistakes, with [ti2] new names. [same] If you mix them up, remember that each name says [ti3] what you did. [k1] You rely on a control, [k2] too much, [k3] or too little. [k4] But you don't rely on a balance. You accept it, [k5] when you shouldn't, [k6] or you reject it, when you shouldn't.

## Which two are dangerous (cost)

```screen
# When the sample looks __@ti1=yellow too good__
svg h=330
<trail y="200" stops="a1 190, a2 590, a3 990, a4 1390" />
<g data-at="a1"><icon name="shield-check" x="190" y="96" size="56" /><text x="190" y="270" text-anchor="middle">You rely on it</text></g>
<g data-at="a2"><icon name="file-text" x="590" y="96" size="56" /><text x="590" y="270" text-anchor="middle">You test less</text></g>
<g data-at="a3"><icon name="search" x="990" y="96" size="56" /><text x="990" y="270" text-anchor="middle">You miss a mistake</text></g>
<g data-at="a4"><icon name="scroll-text" x="1390" y="96" size="56" /><text x="1390" y="270" text-anchor="middle" hl="a4+0.6=yellow*">Wrong opinion</text></g>
text @noth Nothing stops you, because everything __@noth+1.2 looks fine__
big @eff __@eff2* Effectiveness__: did the audit get it right?
--- @bad
# When the sample looks __@ti2 too bad__
svg h=330
<trail y="200" stops="b1 190, b2 590, b3 990, b4 1390" />
<g data-at="b1"><icon name="shield-off" x="190" y="96" size="56" /><text x="190" y="270" text-anchor="middle">You don't rely on it</text></g>
<g data-at="b2"><icon name="files" x="590" y="96" size="56" /><text x="590" y="270" text-anchor="middle">You test more</text></g>
<g data-at="b3"><icon name="search-check" x="990" y="96" size="56" /><text x="990" y="270" text-anchor="middle">It was fine</text></g>
<g data-at="b4"><icon name="clock" x="1390" y="96" size="56" /><text x="1390" y="270" text-anchor="middle" hl="b4+0.4*">You lost time</text></g>
text @self The extra work __@self+0.8 usually fixes it__
big @effi __@effi2* Efficiency__: did it take too much work?
--- @two
# So you __@ti3 plan around these two__
[left 38]
image overtime 1:1 w=460
[right]
table tight It hurts | The risk
- @w1 __@w1+0.2* Effectiveness__ | Overreliance
- @w2 | Incorrect acceptance
- @w3 __@w3+0.2 Efficiency__ | Underreliance
- @w3+0.6 | Incorrect rejection
text @w4 You choose a sample size that keeps // __@w4+1.2* the first two low__
```

So which of these should worry you? [ti1] Say that the sample looks better than the truth. [a1] You rely on the control, [a2] so you test less. [a3] There's a mistake out there, and you miss it. [a4] And you could sign the wrong opinion. [noth] Nothing stops you, because everything looks fine. [eff] On the exam, that's a risk to [eff2] effectiveness, to whether the audit gets it right. [bad] Now say that the sample looks [ti2] worse than the truth. [b1] You don't rely on the control, [b2] so you test more. [b3] The extra work usually shows that it was fine. [b4] So you lost some time, [self] but the mistake usually fixes itself. [effi] That's a risk to [effi2] efficiency, to how much work the audit takes. [two] So when auditors [ti3] plan a sample, they plan around [w1] overreliance, [w2] and incorrect acceptance. [w3] The other two only cost time and money. [w4] But you choose the size of your sample to keep those first two low.

## When more items don't help (other)

```screen
# This time, __@ti1 the sample caught it__
[left 38]
image misses-blank 1:1 w=520
[right]
big @late One sale has __@late+0.7=yellow no signature__
list plain
- @turn It is late, and you turn the page
- @non __@non+0.5* Nonsampling risk__: you are wrong // for __@any any other reason__
--- @ex
# You can also run __@ti2=yellow the wrong test__
[left 38]
doc Bills that Koala Inc. recorded
- @l1 Canvas | __@l1+0.3 Checked__
- @l1+0.3 Tent poles | Checked
- @l1+0.6 Zippers | Checked
- @l1+0.9 Boot laces | Checked
[right]
big @out Did the company __@out+0.8 leave out a bill__?
list
- (x@nev) @nev It is __@nev+0.6=yellow not on this list__, // so you will never find it
- (v@rr) @rr Begin with the receiving reports, // which show __@rr2* what came in__
--- @cmp
# A bigger sample helps with __@ti3=yellow only one of them__
table | Sampling risk | Nonsampling risk
- @c0 It comes from | Testing __@c0+0.5 only a part__ | __@c0b Anything else__
- @c1 A bigger sample | __@c1+0.5 Lowers it__ | __@c2=yellow* Does nothing__
- @c3 What helps | More items | __@c3+0.4* Planning__, and __@c4* somebody who // checks the work__
```

There's one more way to be wrong, and it has nothing to do with luck. Say that [ti1] the sample did catch one. [late] There's a sale with no signature. [turn] But it's late, you're tired, and you turn the page. [non] That's nonsampling risk. You're wrong for [any] any reason other than the sample. [ex] Or maybe you ran [ti2] the wrong test. [out] Say you're worried that Koala left out a bill that it owes. [l1] You take the list of bills, and you check every one. [nev] You'll never find it, because it isn't on the list. [rr] You'd have to begin somewhere else. The receiving reports show [rr2] what came in, so you check that each delivery has its bill. [cmp] So keep the two apart. [c0] Sampling risk comes from testing only a part. [c0b] Nonsampling risk is anything else. [c1] A bigger sample lowers the first one, [c2] and does nothing for [ti3] the second. [c3] What helps there is good planning, and [c4] somebody who checks the work.

## How you pick the items (pick)

```screen
# First, is it __@ti1 a sample at all__?
table What you test | Is it sampling?
- @big Every sale over $50,000 | @only __@only+0.4=yellow No__, those speak only for themselves
- @wk Every entry posted on a weekend | @wk+1 No, for the same reason
- @samp 20 sales that should look like the rest | @spk __@spk+0.3* Yes__, they speak for all 320
text @lef What is left can still be sampled
--- @ways
# Four ways to __@ti2 pick the items__
svg h=600
<text x="0" y="40"><tspan>Random</tspan><tspan dx="22" class="ax">Each one has an equal chance</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="62" size="32" step="39" green="6 13 16 34" data-at="r1" />
<text x="0" y="196">Systematic</text><text x="212" y="196" class="ax">Every tenth one,</text><text x="478" y="196" class="ax" hl="r2b">after a random start</text>
<many name="file-text" count="40" across="40" x="0" y="218" size="32" step="39" green="4 14 24 34" data-at="r2" />
<text x="0" y="352"><tspan>Haphazard</tspan><tspan dx="22" class="ax">No system, and no favorites</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="374" size="32" step="39" green="9 15 27 38" data-at="r3" />
<text x="0" y="508"><tspan>Block</tspan><tspan dx="22" class="ax">One run, such as all of December</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="530" size="32" step="39" green="37 38 39 40" data-at="r4" />
--- @stat
# Statistical sampling needs __@ti3* both__
cards h=150 join=+
- @s1 :dices: __@s1+0.4* Random selection__ ;; Or systematic, with a random start ;; @hap __@hap=yellow Not haphazard, not a block__
- @s2 :calculator: __@s2+0.6* Sampling risk, measured__ ;; In numbers, such as 5%
list
- (v@ok) @ok One is missing? It is nonstatistical. // __@alw The AICPA and the PCAOB allow both__
- (x@bet) @bet Neither kind gives you __@bet+0.6=yellow better evidence__
--- @conf
# Confidence and risk __@ti4 make 100%__
stack max=100 You want to be 95% confident
- @c95 green 95 95% ;; Confidence
- @c5 gray 5 __@c5+0.3 5%__ ;; Risk
stack max=100 You want to be 90% confident
- @c90 green 90 90% ;; Confidence
- @c10 gray 10 __@c10+0.2 10%__ ;; Risk
list plain
- @whi For a control, that is the __@whi+0.8* risk of overreliance__
- @whj For a balance, it is the __@whj+0.6* risk of incorrect acceptance__
```

So how do you pick your items? First, make sure that it's [ti1] a sample at all. [big] Say you test every sale over $50,000. You chose those because they're big, so [only] they speak only for themselves. [wk] Every entry that was posted on a weekend? It's the same. [samp] A sample is different. [spk] Those 20 speak for all 320. [lef] You can do both: test the big ones, and sample the rest. [ways] There are a few ways to [ti2] pick. [r1] With random selection, each item has an equal chance. [r2] Systematic is every tenth one, say, [r2b] after a random start, as long as the list has no pattern of its own. [r3] Haphazard means that you just pick, with no system, and you try not to favor anything. [r4] And a block is one run of them. It rarely works alone, because December isn't the whole year. [stat] If a sample is called statistical, it has [ti3] two things. [s1] You picked it at random. Systematic counts too, if its start was random, [hap] but haphazard and block don't. [s2] And you measured the sampling risk. [ok] If one of them is missing, it's nonstatistical. [alw] The AICPA and the PCAOB allow both kinds, [bet] and neither one gives you better evidence. [conf] When you do measure the risk, two numbers always [ti4] make 100. [c95] If you want to be 95% confident, [c5] you accept a 5% risk. [c90] At 90%, [c10] it's 10. [whi] For a control, that's the risk of overreliance, [whj] and for a balance, it's the risk of incorrect acceptance.

## What you count (count)

```screen
# The test decides __@ti1 what you count__
buckets h=200
- @tc ![stamp] Test of controls
  - @tc2 Did Dana sign? Yes or no
  - @how __@how+0.5 How often__ does it fail?
  - @att __@att* Attribute sampling__
- @td ![cash] Test of details
  - @td2 Is the amount right?
  - @dol __@dol+0.2 How many dollars__ are wrong?
  - @var __@var* Variables sampling__
--- @dual
# One paper can do __@ti2 both jobs__
[left 50]
doc Sales order ;; Koala Inc.
- Sold to | A hiking shop
- 40 tents | __@d2+0.4 $6,000__
- Approved | __@d1+0.4 Dana__
[right]
big __@dpt* A dual-purpose test__
list plain
- @d1 Did Dana __@d1+0.4 sign it__?
- @d2 Is the __@d2+0.4 amount__ right?
- @sep Judge the two __@sep+0.6* separately__
- @lost Is the paper lost? // It __@lost2=yellow* counts as wrong in both__
```

What you count depends on [ti1] the test. [tc] In a test of controls, [tc2] each sale is a yes or a no. Dana signed it, or didn't. [how] So you ask how often it fails, and that's called [att] attribute sampling. [td] In a test of details, [td2] you check amounts. [dol] You ask how many dollars are wrong, and that's [var] variables sampling. [dual] One paper can do [ti2] both jobs. That's called [dpt] a dual-purpose test. [d1] Did Dana sign it? [d2] And is the amount right? [sep] Just judge the two separately, because you can't add a missing signature to a wrong price. [lost] And if the paper is lost, and there's no other way to check it, it [lost2] counts as wrong in both: a control that failed, and an amount that nobody can support.

## The four, in two questions (recap)

```screen
# Was it the sample, and which way __@ti1 did it look__?
recap
- @r1 :files: A sample | __@r1b* A few items__ that speak for all
- @r2 :dices: Sampling risk | Bad luck, and __@r2b* more items help__
- @r3 :shield-alert: It looked too good | __@r3b* Overreliance__, or __@r3c* incorrect acceptance__
- @r4 :clock: It looked too bad | __@r4b* Underreliance__, or __@r4c* incorrect rejection__
- @r5 :moon: Nonsampling risk | Any other reason, and __@r5b=yellow* more items don't help__
- @r6 :calculator: Statistical | __@r6b* Random__, and the __@r6c* risk is measured__
```

[r1] So a sample is [r1b] a few items that speak for all of them. [r2] Sampling risk is bad luck, and [r2b] more items make it smaller. When it misleads you, ask [ti1] which way it looked. [r3] If it looked too good, that's [r3b] overreliance for a control, or [r3c] incorrect acceptance for a balance, and the opinion can be wrong. [r4] If it looked too bad, that's [r4b] underreliance, or [r4c] incorrect rejection, and you did extra work. [r5] If you were wrong for any other reason, it's nonsampling risk, and [r5b] more items don't help. [r6] And a statistical sample is [r6b] picked at random, with [r6c] its risk measured.

## Where to go next (outro)

[links] You can do everything right, and a sample can still mislead you. So you decide how much of that risk you'll take, before you begin. [next] In the next video, we'll use that to work out how many items you have to test. [date] That's one more video behind you.
