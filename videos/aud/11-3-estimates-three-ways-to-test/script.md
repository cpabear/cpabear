---
number: 11.3
title: Accounting estimates 1: // three ways to test a guess
subtitle: Wait and see, check the work, or make your own
bear: crystal-ball
strip: What happened next | Management's work | Our own number
links: Auditing Accounting Estimates: the chapter, practice questions, and simulations
---

## It hasn't happened yet (hook)

```screen
# 2,000 heaters are going to break
[left 50]
image repairs 4:3 ;; A repair worker at a bench with the back off a small electric heater, and a long shelf of new heaters behind, all still in their boxes
[right]
doc Warranty reserve ;; Bear Co., December 31
- @sold Under warranty | 100,000
- @break (hl@fine) Will come back | 2,000
- @cost Cost of each repair | $250
- (total) @res Reserve | $500,000
```

Bear Co. sells electric heaters. [sold] It has 100,000 of them out there under a one-year warranty. [break] It says that 2,000 of those are going to come back, [cost] that each one will cost $250 to fix, [res] and that adds up to a reserve of $500,000. Now, hold on. [fine] Those 2,000 heaters are working right now. Nobody knows which ones will break. So how do you audit that? There's no invoice. There's nobody to confirm it with. [title] It's a guess, and an audit can still test it. There are three ways to do that, and in this video, we'll use all three on the same number.

## Some guesses are harder (risk)

```screen
# How much of a guess is it?
table | Heater warranty | Private company shares
- @un Can you measure it? | <Years of claims to go on | <No market price
- @co Is it complicated? | <One line of math | <A long model
- @ju Is it judgment? | <Two numbers | <Almost all of it
- (total) @ri Inherent risk | [q:Lower] | Higher
```

How worried should we be? That depends on the guess. Compare Bear's warranty with something harder, like some shares in a private company. [un] Can anyone really measure it? Bear has years of claims to go on. The private company has no market price at all. [co] Is it complicated? The warranty is one line of math. The other one takes a long model. [ju] And how much of it is somebody's judgment? For the warranty, it's two numbers. For the shares, it's almost everything. [ri] So the shares have more inherent risk, and we'd do more work on it. It's also where management has the most room to lean on the number.

## Look back first (back)

```screen
# How good were Bear's old guesses?
columns h=400 $
- (legend) gray Reserve
- (legend) green What it really cost
- @y1 Year 1 | 430,000 | 445,000
- @y2 Year 2 | 460,000 | 450,000
- @y3 Year 3 | 480,000 | 490,000
note @lean Too low, too high, too low ;; That is close, and it does not lean one way.
```

So before we look at this year, we look at the old ones. This is called a retrospective review. We take the reserves from the last few years, and see how they turned out. [y1] In Year 1, Bear's guess was a little low. [y2] In Year 2, it was a little high. [y3] In Year 3, a little low again. We're not trying to catch anybody out. They couldn't have known. But we want to know two things. Is Bear any good at this? [lean] And does it always miss in the same direction? It doesn't, and it's never off by much. That's a good sign. If it did lean one way, we'd have a different problem, and that's the next video.

## See what happened next (events)

```screen
strip 1
# Two months later, some of them have come back
timeline 0..7
- @ye 0 December 31
- @feb 4 February 28
- @rep 6 Our report
- @win span green 0..6 Things we can still find out
table tight | Claims | Cost
- @nor A fifth of 2,000 | 400 | $100,000
- @now What came in | 410 | $102,500
note @pace All of them would cost about $512,500 ;; Five times what came in by the end of February
```

Here's the first way. Wait, and see what happens. [ye] The balance sheet is at December 31, [rep] but we don't sign our report until March. [win] Whatever happens in between, we get to see. [feb] By the end of February, some of those heaters have come back. Bear's records show that in past years, about a fifth of the claims had come in by then. [nor] So if 2,000 is right, we'd expect about 400. [now] There are 410, and Bear paid $102,500 to fix them. [pace] If that's a fifth of them, the whole thing should cost around $512,500. That's close to Bear's $500,000. And those 410 claims aren't anybody's guess. They really happened.

## It won't always work (limits)

```screen
strip 1
# Would the next two months tell you?
[left 66]
table At December 31 | By the end of February
- @q1 Old goods, at $8 | <Sold in January for $9
- @q2 A five-year warranty | <Two months of claims
- @q3 Shares, at fair value | <The price is lower
[right]
countdown
--- @done
strip 1
# It has to be about December 31
table | Does it help? | Why?
- @a1 Old goods | [g:Yes] | <Shows what they could sell for
- @a2 A five-year warranty | Not much | <Most claims are years away
- @a3 Shares, at fair value | No | <A new price, for a new day
```

That's a great way to test an estimate, when you can use it. But you can't always. Try these three. [q1] A company marked some old goods down to $8 at year-end, and they sell for $9 in January. [q2] Another one has a five-year warranty, and we've seen two months of claims. [q3] And the last one owns some shares that it carries at fair value, and in February, the price falls. Which of these tell you something about the estimate at December 31? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The old goods, yes. The January price shows that they were worth at least $8. [a2] The five-year warranty, not much. Nearly all of those claims are still to come. [a3] And the shares, no. Fair value is the price on that day. If it falls in February, that's because of something new.

## Check their work (theirs)

```screen
strip 2
# Take the guess apart, and test each piece
svg h=470
<g style="font-size:72px;font-weight:500"><text data-at="n1" x="190" y="62" text-anchor="middle">100,000</text><text data-at="n2" x="620" y="62" text-anchor="middle">2%</text><text data-at="n3" x="1010" y="62" text-anchor="middle">$250</text><text data-at="n4" x="1470" y="62" text-anchor="middle">$500,000</text></g>
<text class="ax" style="font-size:52px" x="430" y="56" text-anchor="middle">×</text><text class="ax" style="font-size:52px" x="800" y="56" text-anchor="middle">×</text><text class="ax" style="font-size:52px" x="1210" y="56" text-anchor="middle">=</text>
<text data-at="n1" x="190" y="122" text-anchor="middle">heaters</text><text data-at="n2" x="620" y="122" text-anchor="middle">will come back</text><text data-at="n3" x="1010" y="122" text-anchor="middle">to fix each one</text><text data-at="n4" x="1470" y="122" text-anchor="middle">reserve</text>
<g data-at="t1"><path d="M10 160V176H370V160" fill="none" stroke="var(--text)" stroke-width="3" /><text x="190" y="232" text-anchor="middle" font-weight="500">Data</text><text class="ax" x="190" y="280" text-anchor="middle">Sales and shipping</text><text class="ax" x="190" y="324" text-anchor="middle">records</text></g>
<g data-at="as"><path d="M480 160V176H1150V160" fill="none" stroke="var(--green)" stroke-width="3" /><text x="815" y="232" text-anchor="middle" font-weight="500">Assumptions</text><text class="ax" x="815" y="280" text-anchor="middle">What are they based on?</text></g>
<g data-at="t4"><path d="M1290 160V176H1650V160" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1470" y="232" text-anchor="middle" font-weight="500">Math</text><text class="ax" x="1470" y="280" text-anchor="middle">Do it again</text></g>
<g data-at="t3"><path d="M10 366V382H1650V366" fill="none" stroke="var(--text)" stroke-width="3" /><text x="830" y="440" text-anchor="middle"><tspan font-weight="500">Method:</tspan><tspan class="ax" dx="12">Does GAAP allow it? Is it the one that Bear used last year?</tspan></text></g>
```

The second way is to test how management got there. Take the reserve apart. [n1] It's 100,000 heaters, [n2] times 2%, [n3] times $250, [n4] and that's $500,000. Each piece gets a different test. [t1] The number of heaters is data. It's a fact, and we can check it against the sales and shipping records. But the 2% and the $250 are different. Nobody can look those up. [as] Those are assumptions, and we ask what they're based on. [t3] Then there's the method. Is it one that GAAP allows, and is it the same one that Bear used last year? [t4] And last, we do the math again, to see that Bear followed its own method.

## Is 2% a good number? (rate)

```screen
strip 2
# Bear looked at three years of claims
svg h=406
<column data-at="c1" x="90" y="83" width="260" height="243" class="gray" /><text data-at="c1" x="220" y="60" text-anchor="middle" font-weight="500">1.9%</text><text data-at="c1" x="220" y="382" text-anchor="middle">Year 1</text>
<column data-at="c2" x="505" y="57" width="260" height="269" class="gray" /><text data-at="c2" x="635" y="34" text-anchor="middle" font-weight="500">2.1%</text><text data-at="c2" x="635" y="382" text-anchor="middle">Year 2</text>
<column data-at="c3" x="920" y="70" width="260" height="256" class="gray" /><text data-at="c3" x="1050" y="47" text-anchor="middle" font-weight="500">2.0%</text><text data-at="c3" x="1050" y="382" text-anchor="middle">Year 3</text>
<column data-at="c4" x="1330" y="70" width="260" height="256" class="green" /><text data-at="c4" x="1460" y="47" text-anchor="middle" font-weight="500">2.0%</text><text data-at="c4" x="1460" y="382" text-anchor="middle">Bear's guess</text>
<path d="M0 326H1680" stroke="var(--text)" stroke-width="3" />
note @same But is it still the same heater? ;; Old claims only help if this year is like the last ones.
```

The hard part is the assumptions, so let's stay on the 2%. Bear says that it comes from the last three years, so we count the claims in the records ourselves. [c1] 1.9%. [c2] 2.1%. [c3] 2.0%. [c4] So 2% looks fair. [pause 1] But there's one more question to ask. [same] Is this the same heater? If Bear changed the design this year, or found a cheaper supplier for a part, then three years of old claims don't tell you much about the new one. We ask, and we look at the purchases. It's the same heater, with the same parts. And the $250 agrees with what Bear has been paying for repairs.

## Make our own (ours)

```screen
strip 3
# We work out a range of our own
table | Low | High
- @k1 Heaters that come back | 2,000 | 2,000
- @k2 Cost of each repair | $240 | $265
- (total) @k3 Our range | $480,000 | $530,000
note @wide Keep the range narrow enough to be useful ;; From $100,000 to $2 million, any guess would pass.
```

The third way is to come up with our own number, and then compare. It can be a single amount, or it can be a range. We don't have to build a whole new model. We can use Bear's, and put in assumptions that we found for ourselves. [k1] Say that we agree with the 2,000 heaters. [k2] But we get our own prices from other repair shops, and they run from $240 to $265. [k3] So our range goes from $480,000 to $530,000. [wide] Everything in that range has to be backed up by evidence. If you say that it's somewhere between $100,000 and $2 million, you'll never be wrong, and you'll never find anything.

## They all point to the same place (together)

```screen
strip done 3
# Three tests, and they agree
svg h=400
<defs><linearGradient id="rng" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="var(--tint)" /><stop offset="1" stop-color="var(--tint)" stop-opacity="0.45" /></linearGradient></defs>
<g data-at="w3"><rect x="470" y="150" width="925" height="100" fill="url(#rng)" /><path d="M470 150V250M1395 150V250" stroke="var(--green)" stroke-width="3" /><text x="470" y="306" text-anchor="middle">$480,000</text><text x="1395" y="306" text-anchor="middle">$530,000</text><text class="ax" x="932" y="370" text-anchor="middle">Our own range</text></g>
<path d="M60 250H1620" stroke="var(--text)" stroke-width="3" />
<g data-at="w2"><path d="M840 130V250" stroke="var(--text)" stroke-width="3" /><circle cx="840" cy="250" r="11" fill="var(--text)" /><text x="820" y="50" text-anchor="end" font-weight="500">$500,000</text><text class="ax" x="820" y="98" text-anchor="end">Bear's reserve</text></g>
<g data-at="w1"><path d="M1071 130V250" stroke="var(--quiet)" stroke-width="3" /><circle cx="1071" cy="250" r="11" fill="var(--quiet)" /><text x="1091" y="50" font-weight="500">$512,500</text><text class="ax" x="1091" y="98">Where the claims are heading</text></g>
note @enough One way can be enough ;; A riskier estimate often needs more than one.
```

Now put them together. [w2] Bear says $500,000, and when we tested how it got there, the parts held up. [w1] The claims since year-end are heading for about $512,500. [w3] And our own range goes from $480,000 to $530,000, with Bear's number inside it. So we say that the estimate is reasonable. We don't say that it's right, because nobody can know that yet. [enough] You don't always need all three, either. When there's a lot of risk, you'd often use more than one. And you'll see the same three ways in the AICPA's standards and the PCAOB's.

## Before you answer (recap)

```screen
# Three ways to test a guess
recap
- @r1 What happened next | Does it tell you about year-end?
- @r2 Management's work | Data, method, and assumptions
- @r3 Our own number | A point, or a narrow range
```

[r1] You can look at what happened after year-end, if it tells you something about year-end. [r2] You can test management's work, and that has three parts. The data is the facts that went in. The method is how they were used. And the assumptions are the parts that somebody had to guess. [r3] Or you can come up with your own number.

## One from the book (question)

Here's one from the book. Sloth Security uses a model for its allowance for credit losses, and the auditor is testing how management got to the number. All four of these are real tests. But the question only wants the one that tests an assumption. So look for the part of the model that somebody had to guess. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The forecast is the guess
[left 40]
table In Sloth's model | It is
- @m1 Aged receivables | Data
- @m2 Loss rates, adjusted | Method
- @m3 Unemployment forecast | ==@m3+0.6 Assumption==
[right]
answers
- @ok Comparing the unemployment... ;; Tests the guess against something outside
- @x1 Agreeing the aged receivables... ;; Tests the data
- @x2 Checking that the model's approach... ;; Tests the method
- @x3 Recalculating the allowance... ;; Tests the math, with the same guess in it
```

Take Sloth's model apart, the way we did with the heaters. [m1] The aged receivables are data. [m2] Taking the old loss rates and adjusting them is the method. [m3] And the unemployment forecast is the guess. [ok] So you compare that forecast with forecasts from outside the company. [x1] Agreeing the receivables to the ledger is a good test, but it's a test of the data. [x2] Asking if GAAP allows the approach is a test of the method. [x3] And if you recalculate with management's own inputs, you'll get management's own answer. The forecast could be way off, and the math would still work.

## Where to go next (outro)

So even a guess can be tested. See what happened, check the work, or make your own. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you decide how risky some estimates are. [next] In the next video, the numbers won't agree. We'll see what to do when an estimate falls outside our range, and when every guess leans the same way. [date] See you there.
