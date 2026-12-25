---
number: 11.4
title: Accounting estimates 2: // outside the range, // and always the same way
subtitle: Measure the ones that miss, then look at which way they lean
bear: piggy
links: Auditing Accounting Estimates: the chapter, practice questions, and simulations
---

## Only fifty cents (hook)

```screen
# A friend who is always a little short
[left 50]
image lunch 4:3 ;; Two friends at a small cafe table with an empty lunch plate each, one of them sliding a few coins across and the other one counting them
[right]
table Splitting lunch | Your friend
- @w1 Week 1 | $0.50 short
- @w2 Week 2 | $0.40 short
- @w3 Week 3 | $0.60 short
- @w4 Week 4 | $0.50 short
```

You and a friend have lunch every week, and you split the bill. It never divides evenly, so your friend just puts down something close. [w1] The first week, it's 50 cents short. That's nothing. You wouldn't even bring it up. [w2] The next week, it's 40 cents. [w3] Then 60. [w4] Then 50 again. And at some point, you start to wonder. Nobody's bad enough at math to be wrong in the same direction every single time. [title] In this video, we'll look at the estimates of a company that does the same thing. But first, we'll start with an easier one, where the number is just plain wrong.

## Below the range (below)

```screen
# Polar's allowance is outside our range
svg h=250
<path d="M60 150H1620" stroke="var(--text)" stroke-width="3" />
<g data-at="rng"><path d="M660 122H1380" stroke="var(--tint)" stroke-width="54" /><path d="M660 95V150M1380 95V150" stroke="var(--green)" stroke-width="3" /><text x="660" y="206" text-anchor="middle">$200,000</text><text x="1380" y="206" text-anchor="middle">$260,000</text><text x="1020" y="60" text-anchor="middle" font-weight="500">Our range</text></g>
<g data-at="pol"><path d="M420 95V150" stroke="var(--text)" stroke-width="3" /><circle cx="420" cy="150" r="11" fill="var(--text)" /><text x="420" y="60" text-anchor="middle" font-weight="500">Polar's allowance</text><text x="420" y="206" text-anchor="middle">$180,000</text></g>
<text data-at="near" data-hide="1" data-fx="fade" x="540" y="130" text-anchor="middle" font-weight="500">$20,000</text>
table tight Three ways to measure it | How far off?
- @d3 To the far end | $80,000
- @d2 To the middle | 50,000
- @d1 (hl@near) To the nearest end | 20,000
```

We're auditing Polar Inc. It has an allowance for credit losses, for the customers who won't pay. [pol] Polar says $180,000. [rng] We did our own work, and our evidence says that it should be somewhere from $200,000 to $260,000. So Polar's number is outside our range, and that makes it a misstatement. But how big is it? [d3] You could measure to the far end, and say $80,000. [d2] You could go to the middle. That feels fair, doesn't it? [d1] Or you could go to the nearest end. [near] It's the nearest end. We just said that $200,000 would be reasonable. If Polar had written down $200,000, we would've been fine with it. So we can't say that it's off by any more than that. The allowance is short by at least $20,000, and that goes on our list of misstatements, as a judgmental one.

## One number, or a range (point)

```screen
# One supported amount has no edge
svg h=250
<path d="M60 150H1620" stroke="var(--text)" stroke-width="3" />
<g data-at="po"><path d="M1020 95V150" stroke="var(--green)" stroke-width="4" /><circle cx="1020" cy="150" r="13" fill="var(--green)" /><text x="1020" y="60" text-anchor="middle" font-weight="500">What our evidence supports</text><text x="1020" y="206" text-anchor="middle">$230,000</text></g>
<path d="M420 95V150" stroke="var(--text)" stroke-width="3" /><circle cx="420" cy="150" r="11" fill="var(--text)" /><text x="420" y="60" text-anchor="middle" font-weight="500">Polar's allowance</text><text x="420" y="206" text-anchor="middle">$180,000</text>
<text data-at="all" data-hide="1" data-fx="fade" x="720" y="130" text-anchor="middle" font-weight="500">$50,000</text>
table tight What the auditor has | Measure
- @ra A range | <To the nearest end
- @one One supported amount | <All the way to it
```

But that's because we had a range. [po] Sometimes, the evidence points to one amount. Say that it's $230,000. Now there's no edge to stop at, [all] and the whole difference is a misstatement. That's $50,000. So when you get one of these on the exam, look for this first. What does the auditor have? [ra] If it's a range, you measure to the nearest end. [one] If it's a single amount, you go all the way to it.

## Too much is wrong, too (over)

```screen
# Is this one wrong, and by how much?
[left 62]
table Kermode's warranty reserve |
- @k1 On the books | $500,000
- @k2 The low end of our range | 420,000
- The high end of our range | 470,000
[right]
countdown
--- @done
# Too much in a reserve is still wrong
svg h=240
<path d="M60 150H1620" stroke="var(--text)" stroke-width="3" />
<path d="M400 122H1000" stroke="var(--tint)" stroke-width="54" /><path d="M400 95V150M1000 95V150" stroke="var(--green)" stroke-width="3" /><text x="400" y="206" text-anchor="middle">$420,000</text><text x="1000" y="206" text-anchor="middle">$470,000</text><text x="700" y="60" text-anchor="middle" font-weight="500">Our range</text>
<path d="M1360 95V150" stroke="var(--text)" stroke-width="3" /><circle cx="1360" cy="150" r="11" fill="var(--text)" /><text x="1360" y="60" text-anchor="middle" font-weight="500">Kermode's reserve</text><text x="1360" y="206" text-anchor="middle">$500,000</text>
<text data-at="ans" data-hide="1" data-fx="fade" x="1180" y="130" text-anchor="middle" font-weight="500">$30,000</text>
note @safe Playing it safe? ;; Kermode could use the extra to lift a bad year.
```

Now try one yourself. [k1] Kermode Corp. has a warranty reserve of $500,000. [k2] Our range goes from $420,000 to $470,000. Is there a misstatement, and if there is, how much is it? [stop] Stop the video here, and work it out. [pause 8] [done] Kermode is above the range this time, so the nearest end is the top. [ans] It's overstated by at least $30,000. Did you think that this one was fine, because it's better to be safe? [safe] A lot of people do. But the numbers are supposed to be right, not careful. And an extra $30,000 in a reserve doesn't just sit there. Somebody can use it.

## Money for a bad year (smooth)

```screen
# The same profit, three years in a row
columns h=390 $
- (legend) gray What it earned
- (legend) green What it reported
- @y1 Year 1 | 150,000 | 110,000
- @y2 Year 2 | 100,000 | 110,000
- @y3 Year 3 | 80,000 | 110,000
note @even Three years add up to $330,000 either way ;; Only the timing changed, and it hid a decline.
```

Here's how. [y1] In Year 1, a company earns $150,000. That's a good year. So it puts an extra $40,000 into its reserves, and reports $110,000. [y2] In Year 2, it earns less, so it takes $10,000 back out. [y3] And in Year 3, it takes out the other $30,000. Look at the green columns. It's the same profit every year. [even] The total hasn't changed. But the business was shrinking the whole time, and the people who read those statements would never know it. When profit is that smooth, look at the reserves.

## Four numbers, all inside (four)

```screen
# Every one of these is inside our range
svg h=540
<g data-at="lean" data-hide="1" data-fx="fade"><path d="M640 21H684" stroke="var(--green)" stroke-width="8" /><text class="sm" x="700" y="32">The end that helps income</text></g>
<g data-at="al"><text x="0" y="146" font-weight="500">Allowance</text><text class="ax" x="616" y="146" text-anchor="end">$200,000</text><text class="ax" x="1424" y="146">$260,000</text><path d="M640 134H1400" stroke="var(--line)" stroke-width="26" /><text x="640" y="100" font-weight="500">$200,000</text></g>
<path data-at="lean+0.0" data-hide="1" d="M640 110V158" stroke="var(--green)" stroke-width="8" />
<circle data-at="al" cx="640" cy="134" r="13" fill="var(--text)" />
<g data-at="wa"><text x="0" y="268" font-weight="500">Warranty reserve</text><text class="ax" x="616" y="268" text-anchor="end">$300,000</text><text class="ax" x="1424" y="268">$380,000</text><path d="M640 256H1400" stroke="var(--line)" stroke-width="26" /><text x="735" y="222" text-anchor="middle" font-weight="500">$310,000</text></g>
<path data-at="lean+0.2" data-hide="1" d="M640 232V280" stroke="var(--green)" stroke-width="8" />
<circle data-at="wa" cx="735" cy="256" r="13" fill="var(--text)" />
<g data-at="ob"><text x="0" y="390" font-weight="500">Inventory reserve</text><text class="ax" x="616" y="390" text-anchor="end">$140,000</text><text class="ax" x="1424" y="390">$200,000</text><path d="M640 378H1400" stroke="var(--line)" stroke-width="26" /><text x="703" y="344" text-anchor="middle" font-weight="500">$145,000</text></g>
<path data-at="lean+0.4" data-hide="1" d="M640 354V402" stroke="var(--green)" stroke-width="8" />
<circle data-at="ob" cx="703" cy="378" r="13" fill="var(--text)" />
<g data-at="in"><text x="0" y="512" font-weight="500">Investment</text><text class="ax" x="616" y="512" text-anchor="end">$700,000</text><text class="ax" x="1424" y="512">$800,000</text><path d="M640 500H1400" stroke="var(--line)" stroke-width="26" /><text x="1324" y="466" text-anchor="middle" font-weight="500">$790,000</text></g>
<path data-at="lean+0.6" data-hide="1" d="M1400 476V524" stroke="var(--green)" stroke-width="8" />
<circle data-at="in" cx="1324" cy="500" r="13" fill="var(--text)" />
```

Back to Polar. It agrees to fix the allowance, [al] and moves it up to $200,000. That's inside our range now, at the very bottom of it. Then we test three more. [wa] The warranty reserve is $310,000. That's inside. [ob] The reserve for old inventory is $145,000. Inside. [in] And there's an investment that Polar carries at $790,000. That's inside, too. So there's nothing to put on our list. [pause 1] But look at where they are. [lean] A smaller reserve means a smaller expense, so for the first three, the low end gives you more income. For an investment, it's the high end. And Polar is close to that end, all four times. It's your friend at lunch.

## So what do we do? (bias)

```screen
# Two questions, not just one
flow
- @f1 Is each one inside its range? | No > @no1 Record the difference
- @f2 Do they all lean the same way? | No > @no2 Each one stands alone
- @f3 (end) Look at the effect of all of them together
note @fr Is it on purpose? ;; Then we have to consider fraud.
```

That's called management bias. Now, be careful here, because it's easy to do too much, or too little. [f1] Each estimate is inside its range. [no1] If one weren't, we'd record the difference. But since they all are, none of them is misstated on its own, and we don't write up the distance to the middle. [f2] But we can't just accept all four and go home, because they do all lean the same way. [no2] If they were scattered, we'd leave it there. [f3] So we step back, and look at what all of them do to the financial statements together. Four small pushes can add up to something material. We also ask if our risk assessment still makes sense. [fr] Is it fraud? A pattern doesn't prove that. But if it looks like Polar is doing it on purpose, then we have to consider it.

## Other ways to lean (signs)

```screen
# Bias shows up in other ways, too
table What you see | Like this
- @g1 A change with no reason | <A machine's life goes from 5 years to 8
- @g2 Two stories at once | <Sales grow in one model, and shrink in another
- @g3 Just enough | <An estimate moves, and Polar meets its target
```

Leaning to one side isn't the only sign. [g1] Polar changes how long it expects a machine to last, from 5 years to 8, and nothing about the machine has changed. Why now? [g2] Or two of its own models don't agree. Sales go up in one of them, and down in the other. [g3] Or an estimate moves at the end of the year, by just enough for Polar to hit its target. Any one of these could have a good reason. So we ask for it, and we check it.

## The minutes say something else (minutes)

```screen
# The minutes contradict the model
[left 50]
doc Impairment model ;; The west factory
- @m1 This year's sales | $4,000,000
- @m2 (hl@m2+0.5) Growth, every year | 10%
[right]
doc Board minutes ;; The west factory, December 14
- @b1 Largest customer | Leaving
- @b2 (hl@b2+0.5) Share of its sales | 30%
[full]
note @fix Get it settled before accepting the number ;; Ask Polar to change the model, then test the new one.
```

And sometimes, what you need to know isn't in the estimate at all. [m1] Polar has a model that says one of its factories isn't impaired. [m2] It counts on sales growing 10% a year. Then we read the minutes of the board meeting. [b1] The factory's largest customer is leaving in March, [b2] and that customer is 30% of its sales. So how is it going to grow? [pause 1] We can't pick the one we like, and we can't just take management's word for it. [fix] We have to settle it. Usually, that means asking Polar to change the model, and then testing the new one.

## Before you answer (recap)

```screen
# One at a time, then all at once
recap
- @r1 Outside a range | Misstated, to the nearest end
- @r2 Away from a supported amount | Misstated, by the whole difference
- @r3 Inside, but always one way | A sign of bias: look at them together
- @r4 Something says otherwise | Settle it first
```

[r1] If an estimate is outside our range, it's misstated by at least the distance to the nearest end. [r2] If our evidence supports one amount, it's the whole difference. [r3] If they're all inside, but they all lean the same way, look at them together. [r4] And if something else says that an assumption is wrong, settle that before you accept the number.

## One from the book (question)

Here's one from the book, and it's close to what we just did. Panda has three estimates. All of them are inside the auditor's range, and all of them are at the end that gives it more income. The question is what the auditor should do. Watch out for the choices that do too much, and the ones that do too little. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Not wrong alone, but maybe wrong together
[left 38]
table Panda's estimates |
- @a Each one alone | Reasonable
- @b All together | ==@b+0.6 Maybe not==
[right]
answers
- @ok Assess the combined effect... ;; Small pushes can add up
- @x1 Accept all three... ;; Misses the pattern
- @x2 Record each one's distance... ;; Inside the range, nothing is misstated
- @x3 Conclude that the bias is fraud... ;; A pattern is a sign, not proof
```

[a] Each one is inside the range, so on its own, it's fine. [b] But they all help income, so together, they might not be. [ok] So the auditor looks at the combined effect on the statements as a whole. [x1] If you accept all three because each one is in the range, you've missed the pattern. That's doing too little. [x2] If you record the distance to the middle, you're calling something a misstatement when you've already said that it's reasonable. [x3] And if you call it fraud and walk away, you've gone much too far. Bias is a reason to look harder. It isn't proof.

## Where to go next (outro)

So check each guess, and then step back and look at them all. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you test an allowance with a range of your own. [next] In the next video, we'll read a letter from a lawyer. It sounds like good news, and it doesn't tell you anything. [date] See you there.
