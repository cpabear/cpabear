---
number: 7.4
title: Loss and // gain contingencies
subtitle: Accrue it, disclose it, or leave it out
bear: scale
voice: Rob
spoken: shine
links: Contingencies: the chapter and its practice questions
---

## Nobody knows how it will end (hook)

```screen
# A lawsuit can __@ti1 cost a lot, or nothing__
[left 38]
image courthouse 1:1 w=480
[right]
big @co A __@co2* contingency__
list plain
- @h1 Something __@h1b has already happened__
- @h2 What it costs __@h2b depends on what comes next__
text @h3 Does it go __@h3b on the books now__?
--- @mm
# At the end of 2021, 3M __@ti2 had recorded nothing__
logo 3m
[left 38]
image ear-plugs 1:1 w=460
[right]
big @m1 Claims that its earplugs __@m1b were defective__
list plain
- @m4 __@m4b About 240,000 claims__ on a list // at the court
- @m5 Some trials __@m5b already lost__
text @m6 On the balance sheet: __@m6b* nothing__
--- @mq
# 3M said why __@mq2 in its notes__
logo 3m
[left 38]
image filing-pile 1:1 w=480
[right]
text @m2 "No liability has been recorded for these // matters because the Company believes // that any such liability is __@m3=line not probable__ // __@m3b=line and reasonably estimable__ at this time."
small From 3M's Form 10-K for 2021
--- @ch
# Then it recorded __@ti3 billions__
logo 3m
columns h=390 $
- @c1 End of // 2021 | 0
- @c2 2nd quarter // of 2022 | 1.2
- @c3 3rd quarter // of 2023 | ((@c3b 4.2))
text @c4 August 2023: 3M settles for __@c4b $6 billion__
small Charges in billions, from 3M's Form 10-K for 2023
```

When somebody sues a company, it may [ti1] cost a lot, or nothing at all. Nobody knows yet. [co] That's called a [co2] contingency. [h1] Something has [h1b] already happened, [h2] and what it costs [h2b] depends on what comes next. [h3] So does it go [h3b] on the books now? [mm] Look at 3M. It had sold earplugs to the military, [m1] and it faced claims that they [m1b] were defective. At the end of 2021, there were [m4] [m4b] about 240,000 claims on a list at the court, [m5] and 3M had [m5b] already lost some trials. [m6] And how much [ti2] had it recorded on its balance sheet for them? [m6b] Nothing. [mq] [mq2] In its notes, [m2] it said that a liability was [m3] "not probable [m3b] and reasonably estimable at this time." [ch] [c1] That was 2021. [c2] In 2022, it recorded a charge of [ti3] $1.2 billion. [c3] And in 2023, it recorded another [c3b] $4.2 billion, [c4] because it settled for [c4b] $6 billion, to be paid over several years. [title] In this video, we'll see [what] what a contingency is, [tests] the two tests that decide, and [range] which number to record. Then we'll look at [notes] what goes in the notes, [after] news that comes after year-end, and [gains] why good news has to wait. At the end, we'll preview [special] three special cases coming up next.

## What counts as a contingency (what)

```screen
# A guest __@ti1 gets hurt__ at Cub Entertainment
[left 40]
image hurt-guest 1:1 w=520
[right]
big @a1 November, Year 1: __@a1b an accident on a ride__
list plain
- @a2 The guest sues for __@a2b $2,000,000__
- @a3 The trial is in __@a3b Year 3__
--- @tw
# It has two parts: __@ti2 the past and the future__
timeline 0..10
- @p1 1 w=400 November, Year 1 ;; __@p1b* The accident__
- @p2 9 w=400 Year 3 ;; __@p2b* The verdict__
- @p3 span green 1..9 __@p3b Nobody knows how it ends__
--- @nt
# These two are __@ti3=yellow not contingencies__
buckets h=210
- @n1 ![bills] December's electric bill
  - @n1a Cub Entertainment __@n1b already owes it__
  - @n1c An ordinary __@n1d accrued liability__
- @n2 ![rainy-park] A bad season next year
  - @n2a __@n2b=yellow Nothing has happened__ yet
  - @n2c __@n2d Not recorded, and not disclosed__
```

Cub Entertainment runs amusement parks. [a1] In November of Year 1, there's [a1b] an accident on a ride, and a guest [ti1] gets hurt. [a2] The guest sues for [a2b] $2,000,000, [a3] and the trial is in [a3b] Year 3. [tw] That's a contingency, because it has [ti2] both parts. [p1] The event is in the past: [p1b] the accident. [p3] The result is [p3b] uncertain, [p2] until something else happens: [p2b] the verdict. [nt] Now here are two that [ti3] aren't. [n1] The December electric bill hasn't come yet, so Cub has to estimate it. [n1a] But it used the power, so it [n1b] already owes the money. [n1c] That's an ordinary [n1d] accrued liability. [n2] And next year's season may be a bad one. [n2a] But [n2b] nothing has happened yet. That's a risk of being in business, [n2c] so Cub [n2d] doesn't record it, and doesn't disclose it.

## Two tests for a loss (tests)

```screen
# First, __@ti1 how likely is the loss__?
table The word | What it means
- @w1 __@w1b* Probable__ | It is likely to happen
- @w2 __@w2b* Reasonably possible__ | More than slight, and less than likely
- @w3 __@w3b* Remote__ | Only a slight chance
text @w4 The standard gives __@w5=yellow no percentage__
--- @gr
# Second, __@ti2 can you estimate it__?
svg h=590
<rect data-at="c1" data-fx="fade" x="406" y="76" width="588" height="163" rx="8" fill="var(--tint)" />
<g data-at="gr" data-fx="fade">
<text x="700" y="44" text-anchor="middle" font-weight="500">Can be estimated</text><text x="1290" y="44" text-anchor="middle" font-weight="500">Cannot be estimated</text>
<path class="gr" d="M0 70H1580M0 245H1580M0 420H1580M400 0V560M1000 0V420" fill="none" />
<text x="0" y="166" font-weight="500">Probable</text>
<text x="0" y="341" font-weight="500">Reasonably possible</text>
<text x="0" y="516" font-weight="500">Remote</text></g>
<text data-at="c1" hl="c1b" x="700" y="150" text-anchor="middle" font-weight="500">Accrue it</text>
<text data-at="c1c" x="700" y="198" text-anchor="middle">Debit a loss, credit a liability</text>
<text data-at="c2" hl="c2b" x="1290" y="150" text-anchor="middle" font-weight="500">Disclose it</text>
<text data-at="c2c" x="1290" y="198" text-anchor="middle">Say there is no estimate</text>
<text data-at="c3" hl="c3b" x="700" y="325" text-anchor="middle" font-weight="500">Disclose it</text>
<text data-at="c3c" x="700" y="373" text-anchor="middle">Give the amount or the range</text>
<text data-at="c3" x="1290" y="325" text-anchor="middle" font-weight="500">Disclose it</text>
<text data-at="c3c" x="1290" y="373" text-anchor="middle">Say there is no estimate</text>
<text data-at="c5" hl="c5b" x="990" y="500" text-anchor="middle" font-weight="500">Usually nothing</text>
<text data-at="c6" x="990" y="548" text-anchor="middle">Except a guarantee of someone else's debt</text>
--- @th
# Do not mix up __@ti3* probable__ with other GAAP words
table The word | Meaning | Where it applies
- @p1 __@p1b* Probable__ | Likely to occur | @p1c Contingencies, held for sale
- @p2 __@p2b More likely // than not__ | @p2c __@p2d Over 50%__ | Deferred tax allowances
- @p3 __@p3b Reasonably // certain__ | @p3c High likelihood | Lease options
text @p4 Over 50% alone is __@p4b=yellow not enough__ to accrue a lawsuit
```

So how do you decide? Ask two questions. The first is [ti1] how likely the loss is, and there are three words for it. [w1] [w1b] Probable means that it's likely to happen. [w3] [w3b] Remote is the other end, only a slight chance. [w2] And [w2b] reasonably possible is everything in between. [w4] The standard gives [w5] no percentage, so don't look for 50%. [gr] The second question is whether [ti2] you can estimate the loss. [c1] If it's probable, and you can estimate it, [c1b] accrue it. [c1c] Debit a loss, and credit a liability. It's the only box where you record anything. [c2] If it's probable, but there's no way to estimate it, [c2b] disclose it, [c2c] and say so. [c3] If it's reasonably possible, [c3b] disclose it, [c3c] with an amount or a range if you have one. [c5] And if it's remote, you usually do [c5b] nothing. [c6] There's one exception, a guarantee of somebody else's debt, and we'll cover that in the video on commitments, guarantees, and warranties. [th] Watch out for one common trap: don't mix up [ti3] probable with other GAAP words. [p1] [p1b] Probable means likely to occur, [p1c] and it governs contingencies and held-for-sale assets. [p2] [p2b] More likely than not is a lower bar, [p2c] [p2d] over 50%, used for deferred tax valuation allowances. [p3] And [p3b] reasonably certain is a [p3c] high bar used for lease options. [p4] So just being over 50% is [p4b] not enough to accrue a lawsuit.

## Which number to record (range)

```screen
# The lawyer __@ti1 gives a range__
[left 38]
image lawyer 1:1 w=480 | @lw Lawyer
[right]
big @lw A loss is __@lw2* probable__
list plain
- @l1 The least: __@l1b $150,000__
- @l2 The most: __@l2b $450,000__
- @l3 No amount is __@l3b a better estimate__
--- @rg
# With no best estimate, __@ti2* record the low end__
timeline 100..500 pad=60
- @lo 150 w=360 $150,000 ;; __@lo2* Record this__
- @mi 300 w=360 $300,000 ;; __@mi2=yellow Not the middle__
- @hi 450 w=360 $450,000
- @mo span gray 150..450 Disclose: __@mo2 up to $300,000 more__
--- @jj
# The rest goes __@ti3 in the notes__
journal December 31, Year 1
- @j1 Dr __@j1b Litigation loss__ | 150,000
- @j2 Cr __@j2b Litigation liability__ | 150,000
text @j3 The guest's $2,000,000 is __@j4=yellow* not an estimate__
--- @be
# Listen for __@ti4* a best estimate__
table What the lawyer says | Record | Disclose
- @b1 $150,000 to $450,000 | $150,000 | Up to $300,000 more
- @b2 The same, and __@b2b $250,000 // is the most likely__ | ((@b2c $250,000)) | __@b2d Up to $200,000 more__
- @b3 Probable, and // __@b3b too early to estimate__ | ((@b3c=black $0)) | __@b3d The case, and that // there is no estimate__
--- @ms
# Microsoft __@ti5 uses both places__
logo microsoft
stack max=953 June 30, 2026
- @k1 green 553 __@k1b $553 million__ ;; On the books
- @k2 (hatch) 400 __@k2b About $400 million__ ;; In the notes
text @k3 "...approximately $400 million in aggregate // __@k3b=line beyond recorded amounts__ are __@k4=line reasonably possible."__
small From Microsoft's Form 10-K for fiscal 2026
```

Back to Cub. [lw] Its lawyer says that a loss is [lw2] probable, and [ti1] gives a range. [l1] It could be as little as [l1b] $150,000, [l2] or as much as [l2b] $450,000, [l3] and no amount in there is [l3b] a better estimate than another. So which one do you record? [rg] [lo] The [ti2] low end, which is [lo2] $150,000. [mi] It's [mi2] not the middle, because nobody said that $300,000 is likely. [hi] [mo] The rest gets disclosed: the loss could be [mo2] up to $300,000 more. [jj] So [j1] debit [j1b] litigation loss, [j2] and credit [j2b] litigation liability, for $150,000. [ti3] The notes have the rest. [j3] And the $2,000,000? That's only what the guest wants. It's [j4] not an estimate. [be] So listen to what the lawyer says. [b1] With no best amount, take the low end. [b2] But if [b2b] $250,000 is the most likely, that's [ti4] a best estimate, so [b2c] record that, [b2d] and disclose up to $200,000 more. [b3] And if it's [b3b] too early to estimate anything, [b3c] record nothing, [b3d] and disclose the case. [ms] Microsoft [ti5] does both at once. [k1] At the end of June 2026, it had [k1b] $553 million on its books for legal matters. [k2] And in the notes, it said that about [k2b] $400 million more, [k3] [k3b] beyond that, was [k4] reasonably possible.

## What goes in the notes, and what stays out (notes)

```screen
# What the note __@ti1 must tell readers__
[left 38]
image notes 1:1 w=480
[right]
list plain
- @n1 The __@n1b nature__ of the claim
- @n2 The amount accrued, or // __@n2b the range of possible loss__
- @n3 Say if an estimate __@n3b cannot be made__
- @n4 Label it __@n4b* estimated liability__, // __@n4c=yellow not "reserve"__
--- @br
# A board cannot accrue __@ti2=yellow a general business risk__
[left 38]
image board 1:1 w=480
[right]
big @b1 Say the board worries about // __@b1b a recession next year__
list plain
- @b2 Accrue a loss or liability? // __@b2b=yellow* Never__
- @b3 What it can do: __@b3b* appropriate // retained earnings__ inside equity
- @b4 Later losses still go // __@b4b to the income statement__
```

Now, what goes in the notes, and what stays out? When a loss is accrued or reasonably possible, the note [ti1] has to tell readers the key facts. [n1] Describe the [n1b] nature of the claim. [n2] Give the amount accrued when needed, and [n2b] any range of possible loss above it, or for an unaccrued claim. [n3] If no estimate [n3b] can be made, say so plainly. [n4] And give the accrual a clear name like [n4b] estimated litigation liability, [n4c] not a "reserve." [br] That word causes a big mistake. [b1] Suppose Cub's board worries about [b1b] a recession next year and wants to set aside $1,000,000. That's a [ti2] general business risk, not a contingency, because nothing has happened yet. [b2] Can Cub accrue a loss or liability? [b2b] Never. [b3] All the board can do is [b3b] appropriate retained earnings inside equity to show its concern. [b4] And if losses do happen next year, they still go [b4b] straight to the income statement, never against that equity account.

## News after year-end (after)

```screen
# The books stay open __@ti1* until the statements are issued__
timeline 0..9
- @t1 1 w=300 November ;; __@t1b The accident__
- @t2 2.6 ^ w=300 __@t2b December 31__ ;; Year-end
- @t3 4.6 w=320 February 10 ;; __@t3b Settled: $220,000__
- @t4 6.4 ^ w=320 March 1 ;; __@t4b Issued__
- @t6 span green 2.6..6.4 __@t6b Use what you learn__
--- @tb
# Settled early, or __@ti2* settled late__
table The case is settled for $220,000 | Year 1 | Year 2
- @r1 __@r1b In February__, before they are issued | ((@r1c $220,000)) | $0
- @r2 __@r2b In August__, after they are issued | $150,000 | ((@r2c $70,000))
text @r4 The $70,000 is __@r4b a change in estimate__, not an error
--- @r3
# What about __@r3b a new accident in January__?
[left 38]
image coaster 1:1 w=500
[right]
big @r5 It happened __@r5b after year-end__
list plain
- @r3a Year 1 records __@r3c=yellow* nothing__
- @r6 Disclose it only if leaving it out // __@r6b would mislead people__
```

Year 1 ends, but the statements don't go out right away. [t2] After [t2b] December 31, [t4] Cub works on them until March 1, when they're [t4b] issued. [t6] Until then, it [t6b] uses anything it learns [t1] about [t1b] the accident, [ti1] because that happened before year-end. [t3] So say that the case [t3b] settles on February 10, for $220,000. [tb] [r1] Settling [r1b] in February gives you the best estimate there is, so Year 1 gets [r1c] the whole $220,000. [r2] But if it settles [r2b] in August, the statements are already out. [ti2] That's too late for Year 1, so it stays at $150,000, and the [r2c] $70,000 of extra loss goes in Year 2. [r4] It's [r4b] a change in estimate, and not an error. [r3] And what about [r3b] a new accident, in January? [r5] That happened [r5b] after year-end, [r3a] so Year 1 records [r3c] nothing. [r6] Cub discloses it only if leaving it out [r6b] would mislead people. So don't look at when the claim came in. Look at when the event happened.

## Good news has to wait (gains)

```screen
# Cub Entertainment sues, and __@ti1 it will probably win__
[left 40]
image ride-builder 1:1 w=500
[right]
big @v1 It wants __@v1b $300,000__ from // the company that built the ride
list plain
- @v2 A __@v2b* gain contingency__
- @v3 Recorded now: __@v3b=yellow nothing__
--- @gt
# A gain waits until __@ti2* it is realized__
timeline 0..10
- @x1 1 w=400 December, Year 1 ;; __@x1b Probable__
- @x2 4.8 w=420 Year 2 ;; __@x2b=yellow A jury agrees__, // and there is an appeal
- @x3 8.5 w=360 Year 3 ;; __@x3b* The judgment is final__
- @x4 span gray 1..8.5 A note, __@x4b at most__
--- @ma
# A jury told Apple __@ti3 to pay $634 million__
logo apple
[left 38]
image jury 3:2 w=560
[right]
big @z1 November 2025: a verdict for // __@z1b Masimo__, in a patent case
list plain
- @z2 In its 2025 income statement: // __@z2b* you won't find a gain from it__
- @z4 July 2026: final judgment, // and __@z4b=yellow both sides appealed__
- @z3 Policy: recognize when // "__@z3b=line realized or realizable"__
small From Masimo's Form 10-K for 2025 and Danaher's Form 10-Q for the second quarter of 2026
--- @lg
# A loss goes back, and __@ti4* a gain does not__
table Settled in February of Year 2 | Year 1 | Year 2
- @f1 Cub Entertainment __@f1b pays__ $220,000 | ((@f1c $220,000)) | $0
- @f2 Cub Entertainment __@f2b receives__ $300,000 | $0 | ((@f2c $300,000))
--- @ip
# Insurance above a loss is __@ti5* a gain contingency__
[left 36]
image warehouse-adjuster 1:1 w=440
[right]
stack max=650000 Fire destroys a $400,000 warehouse
- @p1 gray 400000 __@p1b $400,000__ ;; Year 1: receivable, up to the loss
- @p2 green 250000 __@p2b $250,000__ ;; Year 2: gain, when settled
--- @bi
# Lost-profit insurance __@ti6* waits in full__
[left 38]
image check 1:1 w=460
[right]
big @p3 Business interruption // coverage for __@p3b lost profits__
list plain
- @p4 Lost profits were __@p4b never recorded as a loss__
- @p5 The whole payout __@p5b=yellow* waits until settled__
```

So what about a gain? Cub sues the company that built the ride. [v1] It wants [v1b] $300,000, and the lawyer says it'll [ti1] probably win. [v2] That's a [v2b] gain contingency, [v3] and Cub records [v3b] nothing. A loss goes on the books when it's probable and you can estimate it. [gt] But a gain waits until [ti2] it's realized. [x1] In Year 1, it's only [x1b] probable. [x2] In Year 2, [x2b] a jury agrees, but the other side appeals, so it's still not certain. [x4] All that time, there's a note [x4b] at most. [x3] In Year 3, the appeal is over, [x3b] the judgment is final, and that's when Cub records it. [ma] In November 2025, a jury told [ti3] Apple to pay $634 million to [z1] [z1b] Masimo, for infringing a patent. [z2] [z2b] You won't find a gain from it in Masimo's income statement for that year. [z4] In July 2026, the court entered final judgment, and [z4b] both sides appealed. [z3] Masimo's notes say a gain is recognized when it's [z3b] "realized or realizable." [lg] And one last difference. [f1] If Cub settles a case in February and [f1b] pays, the loss [f1c] goes back to Year 1. [f2] If it settles one in February and [f2b] gets paid, the gain [ti4] doesn't go back. It's [f2c] in Year 2. [ip] Insurance can also create [ti5] a gain contingency. Suppose a fire destroys a warehouse carried at $400,000, and replacement-cost insurance will pay $650,000 when settled in February of Year 2. [p1] If recovery is probable at year-end, the receivable stops at the loss, [p1b] $400,000. [p2] The extra [p2b] $250,000 is a gain contingency, so it waits for Year 2 when the claim settles. [bi] [p3] Business interruption insurance for [p3b] lost profits [ti6] waits in full. [p4] Because unearned profits were [p4b] never recorded as a loss, [p5] the whole payout [p5b] waits until the claim is settled.

## Three special cases up next (special)

```screen
# Three special cases __@ti1 need their own rules__
cards h=220
- @s1 ![dump-drums] __@s1b Environmental // cleanups__ ;; Shared sites and // what costs go in
- @s2 ![shield] __@s2b Insurance // recoveries__ ;; Kept separate // on the balance sheet
- @s3 ![letter] __@s3b Unasserted // claims__ ;; When nobody has // sued yet
text @s4 All three build on today's rules, and we cover them __@s4b in full next__
```

Three common contingency situations [ti1] build on these rules and add extra steps of their own. [s1] [s1b] Environmental cleanups often involve several companies at one site and specific rules on which costs count. [s2] [s2b] Insurance recoveries have a probability test of their own and stay separate from the liability on the balance sheet. [s3] And [s3b] unasserted claims add a threshold question when nobody has sued yet. [s4] We'll work through all three [s4b] in full in the next video.

## The whole thing on one screen (recap)

```screen
# Losses early, __@ti1* gains late__
recap
- @o1 :circle-check: Probable and estimable | @o1b __@o1c* Accrue it__
- @o2 :file-text: One of the two is missing | @o2b __@o2c* Disclose it__, unless remote
- @o3 :move-horizontal: Only a range | @o3b Best estimate, or __@o3c* the low end__
- @o4 :calendar: News about an old event | @o4b __@o4c* Use it__ until the issue date
- @o5 :triangle-alert: General business risks | @o5b __@o5c=yellow* Never accrue__; equity appropriation at most
- @o6 :trophy: A gain | @o6b __@o6c=yellow* Wait__ until it is realized
```

Here's the whole thing. [o1] If a loss is probable, and you can estimate it, [o1b] [o1c] accrue it. [o2] If one of those is missing, [o2b] you [o2c] disclose it, unless it's remote. [o3] If all you have is a range, record [o3b] the best estimate, or [o3c] the low end if there isn't one. [o4] If you get news about something that happened before year-end, [o4b] [o4c] use it, until the statements are issued. [o5] For general business risks, [o5b] [o5c] never accrue a reserve, because a board can only appropriate retained earnings inside equity. [o6] And a gain [o6b] [o6c] has to wait. So [ti1] losses go on early, and gains go on late.

## Where to go next (outro)

When you see a lawsuit, don't start with what somebody is asking for. Start with what already happened, and how likely the loss is. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll look at cleanup costs, the insurance that may pay for them, and claims that nobody has made yet. [date] See you there.
