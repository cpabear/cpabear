---
number: 15.4
title: Agreed-upon procedures: // findings, no conclusion
subtitle: Cross out what you think, and write down what you found
bear: lantern
question: MCQ-AUD-01857
---

## A sentence that isn't allowed (hook)

```screen
# What is wrong with this sentence?
[left 48]
image pencil 4:3 ;; A CPA leans over a printed draft report at night, pencil raised, about to cross out a line
[right]
svg h=330
<g style="font-family:'Source Serif 4',serif;font-size:36px">
<rect x="0" y="0" width="811" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="48" y="76" class="ax" style="font-size:36px">Draft report to Kodiak Bank</text>
<path class="gr" d="M48 112H763" />
<rect data-at="why" data-fx="sweep" x="272.9" y="175.4" width="361.1" height="14.8" fill="var(--marker)" />
<text x="48" y="188" style="font-size:36px">The balances appeared reasonable, except</text>
<text x="48" y="238" style="font-size:36px">for a few small differences.</text>
</g>
```

Somebody worked all week for this sentence. The balances appeared reasonable, except for a few small differences. It's polite, and it's careful, and in this report, it isn't allowed. [why] Why not? A bank is thinking about a loan, and it asked a CPA to check a few things. The CPA checked them, and then wrote down what they thought. That's the problem. Nobody asked what they thought. [title] In this video, we'll take a draft with three sentences like this one, cross them out, and write down what the CPA found.

## Who is who (who)

```screen
# The bank agrees to the steps, and we do them
svg h=600
<g data-at="bk"><icon name="landmark" x="260" y="70" size="110" /><text x="260" y="240" text-anchor="middle" font-weight="500">Kodiak Bank</text></g><text data-at="eng" x="260" y="286" text-anchor="middle" class="ax">Engaging party</text>
<g data-at="us"><icon name="briefcase" x="840" y="70" size="110" /><text x="840" y="240" text-anchor="middle" font-weight="500">Our firm</text></g>
<g data-at="pa"><icon name="factory" x="1420" y="70" size="110" /><text x="1420" y="240" text-anchor="middle" font-weight="500">Panda Industries</text></g><text data-at="res" x="1420" y="286" text-anchor="middle" class="ax">Responsible party</text>
<g data-at="eng" data-fx="fade"><path d="M260 330V396H804V330" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="532" y="456" text-anchor="middle">Agrees to the procedures</text></g>
<g data-at="ind" data-fx="fade"><path d="M876 330V396H1420V330" fill="none" stroke="var(--green)" stroke-width="4" /><text x="1148" y="456" text-anchor="middle">Has to be independent</text></g>
<text data-at="none" data-fx="fade" x="840" y="570" text-anchor="middle">No opinion, no conclusion, and no assurance</text>
```

Here's who's involved. [bk] Kodiak Bank may lend money to [pa] Panda Industries. Panda's customers owe it $240,000, and the bank wants to know if it can rely on that list. It doesn't need an audit. It has a couple of specific questions, so it hires [us] us to go and look. That's an agreed-upon procedures engagement. [eng] The bank is the engaging party. It agrees to the steps, and it acknowledges that they're right for what it needs. [res] Panda is the responsible party, because these are its receivables. [ind] So who do we have to be independent of? Only Panda. Not the bank. That one surprises people. [none] And what does the bank get from us? No opinion, no conclusion, and no assurance. It gets a list of what we did, and what we found.

## Say exactly what you'll do (steps)

```screen
# Would another CPA get the same answer?
table The bank's list | What we agree to do
- @v1 ~~@w1 Review the receivables~~ // ~~@w1+0.2 for reasonableness~~ | <@w1+0.5 Compare 30 customer balances with their invoices
- @v2 ~~@w2 Make sure the aging~~ // ~~@w2+0.2 schedule is right~~ | <@w2+0.5 Add it up, and compare the total with the ledger
```

First we have to agree on what we'll do. The bank sends us a list. [v1] Review the receivables for reasonableness. What would you do with that? You and I could both do our best, and come back with two different answers. [w1] So we rewrite it. Compare 30 customer balances with their invoices. [v2] Next, make sure that the aging schedule is right. Right how? [w2] Add it up, and compare the total with the ledger. Now anybody could do it, and they'd get what we got. So that's your test for a procedure. Would another CPA do the same thing, and end up with the same answer? Words like "review," "evaluate," and "understand" usually fail it.

## What we found (work)

```screen
# Five of the 30 balances don't match
table tight Customer | Panda's list | Invoices | Difference
- @d1 Koala Inc. | $1,240 | $1,200 | $40
- @d2 Cub Entertainment | 3,060 | 3,000 | 60
- @d3 Grizzly Inc. | 895 | 800 | 95
- @d4 Sloth Security | 2,680 | 2,500 | 180
- @d5 Polar Inc. | 9,300 | 7,000 | 2,300
```

So we do those two things, and nothing else. The aging schedule adds up, and it agrees with the ledger. Then we take the 30 balances. 25 of them match the invoices, and five don't. [d1] Koala is off by $40. [d2] Cub, by $60. [d3] Grizzly, by $95. [d4] Sloth, by $180. [d5] And Polar's balance is too high by $2,300. What does that mean for the loan? We don't say. That's for the bank to decide.

## Cross it out (rewrite)

```screen
# Cross out the judgment, and leave the fact
svg h=690
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="1680" height="680" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="48" y="62" font-weight="500">What we did</text><text x="720" y="62" font-weight="500">What we found</text>
<path class="gr" d="M48 94H1632" />
<text data-at="p1" data-fx="fade" x="48" y="156">We added up the aging schedule, and</text>
<text data-at="p1" data-fx="fade" x="48" y="198">compared the total with the ledger.</text>
<text data-at="p1" data-fx="fade" x="720" y="156" class="ax">Nothing came to our attention.</text>
<rect data-at="k1" data-fx="sweep" data-hide="1" x="716" y="146.4" width="469.1" height="4" rx="2" fill="var(--text)" />
<text data-at="n1" data-fx="fade" x="720" y="212">We found no exceptions.</text>
<path class="gr" d="M48 262H1632" />
<text data-at="p2" data-fx="fade" x="48" y="324">We compared 30 customer balances</text>
<text data-at="p2" data-fx="fade" x="48" y="366">with their invoices.</text>
<text data-at="p2" data-fx="fade" x="720" y="324" class="ax">The balances appeared reasonable, except for a few small</text>
<text data-at="p2" data-fx="fade" x="720" y="366" class="ax">differences.</text>
<rect data-at="k2" data-fx="sweep" data-hide="1" x="716" y="314.4" width="865.6" height="4" rx="2" fill="var(--text)" /><rect data-at="k2+0.1" data-fx="sweep" data-hide="1" x="716" y="356.4" width="184.1" height="4" rx="2" fill="var(--text)" />
<text data-at="n2" data-fx="fade" x="720" y="422">Five balances differed from the invoices, by $40, $60, $95,</text>
<text data-at="n2" data-fx="fade" x="720" y="464">$180, and $2,300.</text>
<path class="gr" d="M48 514H1632" />
<text data-at="p3" data-fx="fade" x="720" y="576" class="ax">In our opinion, the receivables are fairly stated.</text>
<rect data-at="k3" data-fx="sweep" data-hide="1" x="716" y="566.4" width="718.6" height="4" rx="2" fill="var(--text)" />
</g>
```

Now, that draft. [p1] For the aging schedule, it says that nothing came to our attention. [k1] Cross it out. That's how a review talks, and a review gives assurance. [n1] Just say it: we found no exceptions. [p2] For the balances, it has the sentence that we started with. [k2] "Reasonable" is an opinion. So is "small." [n2] Give the bank all five differences, to the dollar, and let it decide which ones are small. [p3] And at the bottom, somebody added that, in our opinion, the receivables are fairly stated. [k3] That's an audit opinion on the strength of 30 invoices. Cross it out, and don't put anything in its place.

## How small is too small? (limit)

```screen
# The bank can agree to a limit. We can't pick one.
table tight Difference | No limit | Agreed limit of $100
- $40 | <@all+0.2 Reported | <@two+0.1 Left out
- $60 | <@all+0.3 Reported | <@two+0.2 Left out
- $95 | <@all+0.4 Reported | <@two+0.3 Left out
- $180 | <@all+0.5 Reported | <@two+0.5 Reported
- $2,300 | <@all+0.6 Reported | <@two+0.6 Reported
text @desc The report has to describe the limit.
```

Do we really have to tell a bank about $40? [all] Yes. In an audit, materiality tells you what matters. But here, somebody else is drawing the conclusions, so we report everything that we found. There's one way around that. Before we start, the bank can agree to a limit. Say, don't tell us about anything under $100. [two] Then the report would list just two of them, $180 and $2,300. [desc] And it would have to describe the limit, so that the reader knows what might've been left out. What we can't ever do is choose the limit on our own.

## The steps can change (change)

```screen
# The bank can add a step along the way
timeline 0..3 pad=200
- @t1 0 April 3 ;; Agree on two procedures
- @t2 1 April 11 ;; The bank adds a third
- @t3 2 April 20 ;; It acknowledges all three
- @t4 3 April 24 ;; We issue the report
```

Can the steps change once we've started? They can. [t1] On April 3, we agreed on two procedures, and we're allowed to help the bank write them. [t2] A week later, it wants a third one. That's fine. [t3] The bank just has to acknowledge that all of them are appropriate for its purpose, [t4] and it has to do that before we issue the report. Do we need a written assertion from Panda, the way that we might in an examination? No. Not for this kind of job.

## The rest of the page (rest)

```screen
# The rest of the report says what it isn't
[left 52]
svg h=650
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="811" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="405" y="60" text-anchor="middle" font-weight="500">Independent Accountant's Report</text>
<path class="gr" d="M40 90H771" />
<rect data-at="a1+0.3" data-fx="sweep" x="560.5" y="180.8" width="186.3" height="13.1" fill="var(--marker)" /><rect data-at="a1+0.3" data-fx="sweep" x="210.6" y="222.8" width="302.6" height="13.1" fill="var(--marker)" />
<text data-at="a1" data-fx="fade" x="40" y="150">Kodiak Bank has agreed to and acknowledged</text>
<text data-at="a1" data-fx="fade" x="40" y="192">that the procedures performed are appropriate...</text>
<text data-at="a1" data-fx="fade" x="40" y="234">This report may not be suitable for any other</text>
<text data-at="a1" data-fx="fade" x="40" y="276">purpose.</text>
<rect data-at="a2+0.3" data-fx="sweep" x="652.4" y="374.8" width="104" height="13.1" fill="var(--marker)" /><rect data-at="a2+0.3" data-fx="sweep" x="35.5" y="416.8" width="583.3" height="13.1" fill="var(--marker)" />
<text data-at="a2" data-fx="fade" x="40" y="344">We were not engaged to and did not conduct an</text>
<text data-at="a2" data-fx="fade" x="40" y="386">examination or review... Accordingly, we do not</text>
<text data-at="a2" data-fx="fade" x="40" y="428">express such an opinion or conclusion.</text>
<rect data-at="a3+0.3" data-fx="sweep" x="35.5" y="484.8" width="628.9" height="13.1" fill="var(--marker)" />
<text data-at="a3" data-fx="fade" x="40" y="496">Had we performed additional procedures, other</text>
<text data-at="a3" data-fx="fade" x="40" y="538">matters might have come to our attention that</text>
<text data-at="a3" data-fx="fade" x="40" y="580">would have been reported to you.</text>
</g>
[right]
list
- @a1 The bank agreed to the steps ;; Other readers need to judge them
- @a2 It isn't an examination ;; And it isn't a review
- @a3 There may be more to find ;; We only did what was asked
- @use Who can read it? ;; Anybody, unless we restrict it
```

Everything else in the report tells the reader what it isn't. [a1] The bank agreed to these procedures, and they may not suit anybody else's purpose. [a2] We didn't do an examination or a review, so there's no opinion and no conclusion. [a3] And if we'd done more, we might've found more. [use] So is this report only for the bank? Not automatically. We can restrict it to certain readers if we decide that it needs that, but the rules don't make us.

## Which two can stay? (try)

```screen
# Which two are findings?
[left 62]
list numbers
- "We found no exceptions."
- "The differences were not significant."
- "Two unit costs were above the invoice price, by $1.20 and $0.85."
- "The records were generally in good order."
[right]
countdown
--- @done
# The first and the third are facts
table | Finding?
- "We found no exceptions." | <@o1 Yes
- "The differences were not significant." | <@o2 No, who says so?
- "Two unit costs were above the invoice price, by $1.20 and $0.85." | <@o3 Yes
- "The records were generally in good order." | <@o4 No, a conclusion
```

Quick check. Here are four sentences from another report, and only two of them can stay. Ask whether each one is a fact, or somebody's judgment. [stop] Stop the video, and pick two. [pause 8] [done] [o1] No exceptions is a fact. [o2] Not significant is a judgment. [o3] Two unit costs, by $1.20 and $0.85. That's as plain as it gets. [o4] And "generally in good order" is a conclusion, and a vague one.

## Who does what (recap)

```screen
# The bank decides, and we report the facts
recap
- @r1 The bank | @r1 Agrees to the steps, and to any limit
- @r2 The firm | @r2 Independent of Panda, and does only those steps
- @r3 Each step | @r3 Another CPA would get the same answer
- @r4 Each finding | @r4 A fact, however small
- @r5 The reader | @r5 Draws the conclusion
```

So here's who does what. [r1] The bank agrees to the steps, and to a limit, if there's going to be one. [r2] We're independent of Panda, and we do those steps, and only those. [r3] Each step is so clear that another CPA would get the same answer. [r4] Every finding is a fact, even when it's a small one. [r5] And the reader draws the conclusion.

## Your turn (question)

Now go back one step, from the finding to the procedure. A bank and a CPA are agreeing on what to do with a store's receivables. Four procedures are on the table. Use your test. If another CPA did this, would they come back with the same answer? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of them ends in a fact
[left 46]
table It asks for | A fact?
- @x1 "Reasonableness" | <No
- @x2 "Adequate" | <No
- @x3 "Understanding" | <No
- (hl@ok+0.4) @ok Dates that match | <Yes
[right]
answers
- @x1 Review the aged trial balance... ;; Two CPAs, two answers
- @x2 Evaluate whether... ;; That would be a conclusion
- @ok Trace 25 selected invoices' dates to their aging categories
- @x3 Obtain an understanding... ;; Nothing there to report
```

Look at the word that each one hangs on. [x1] Reasonableness. That's a judgment, and it was on our own list. [x2] Is the allowance adequate? Answering that is a conclusion, and we don't give those. [x3] An understanding of the credit policies is good to have, but it isn't a result that you can report. [ok] So it's the one that traces 25 invoice dates to their aging categories. Each date either matches or it doesn't, and any CPA who does it will get the same list.

## What's next (outro)

So write down what you found, and leave out what you think. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, somebody wants to know whether a company followed the rules. There are three ways to answer, and it all depends on who's asking. [date] See you there.
