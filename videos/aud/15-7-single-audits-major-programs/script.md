---
number: 15.7
title: Single audits 1: // pick the major programs
subtitle: Eight programs, four steps, and the three that get tested
bear: calculator
question: MCQ-AUD-01218
---

## Eight programs, one audit (hook)

```screen
# Eight programs, and one audit
[left 48]
image waiting-room 4:3 ;; Eight auditors with briefcases squeeze into the tiny waiting room of a community center, with only one chair
[right]
note @h1 Eight programs ;; Paid for by eight federal agencies
note @h2 One audit ;; For all of them at once
```

[h1] Bruin Community Foundation runs a food program, some health clinics, a library, and five other things, and eight different federal agencies pay for them. Suppose that every one of those agencies sent its own auditors. Bruin wouldn't get anything else done. [h2] So there's a law, the Single Audit Act, and it says that one audit has to serve them all. But one audit can't test everything in eight programs. So which ones do you test? You don't get to pick your favorites. [title] In this video, we'll take Bruin's eight programs through four steps, and come out with the ones that we have to test.

## Do you need one at all? (trigger)

```screen
# Only the money that was spent counts
[left 52]
svg h=600
<rect x="0" y="470" width="820" height="3" fill="var(--text)" />
<g data-at="c1" data-fx="fade"><column x="30" y="62" width="200" height="408" class="gray" /></g><text data-at="c1" x="130" y="34" text-anchor="middle">$2,400,000</text><text data-at="c1" x="130" y="526" text-anchor="middle">Awarded</text>
<g data-at="c2" data-fx="fade"><column x="310" y="249" width="200" height="221" class="gray" /></g><text data-at="c2" x="410" y="221" text-anchor="middle">$1,300,000</text><text data-at="c2" x="410" y="526" text-anchor="middle">Received</text>
<g data-at="c3" data-fx="fade"><column x="590" y="317" width="200" height="153" class="green" /></g><text data-at="c3" x="690" y="289" text-anchor="middle" font-weight="500">$900,000</text><text data-at="c3" x="690" y="526" text-anchor="middle" font-weight="500">Spent</text>
[right]
note @c4 $1,000,000 or more ;; Federal money spent in the year
note @c5 Who it covers ;; Governments, colleges, and nonprofits, but not businesses
```

First, who needs a single audit at all? Forget Bruin for a second, and take a small nonprofit, Cub Community Kitchen. [c1] It was awarded a federal grant of $2.4 million. [c2] So far, $1.3 million has come in. [c3] And this year, it spent $900,000. [c4] The rule is $1,000,000 or more of federal money, and it only looks at what you spent. So the kitchen doesn't need one this year. Next year, it might. [c5] It's for states, cities, tribes, colleges, and nonprofits, and not for a business that's out to make a profit. And it doesn't matter if the money came through your state first. If you ran the program, it's federal money that you spent.

## What Bruin spent (list)

```screen
# Bruin lists what it spent
table tight Program | Federal money spent
- @p1 Early childhood | $6,000,000
- @p1+0.3 Health centers | 4,000,000
- @p1+0.6 Meals | 3,500,000
- @p1+0.9 Housing | 2,800,000
- @p1+1.2 Job training | 2,000,000
- @p1+1.5 Energy bills | 900,000
- @p1+1.8 After school | 600,000
- @p1+2.1 Library | 200,000
- (total) (double) @p2 Total | $20,000,000
```

Back to Bruin. [p1] Here's what it spent on each program this year. Bruin makes this list, not us. It's the schedule of expenditures of federal awards, or SEFA, and we audit it along with the financial statements. [p2] The total is $20 million, so it needs a single audit. Now let's start cutting.

## Step 1: big or small (types)

```screen
# Step 1: which programs are big?
svg h=620
<path d="M0 461.5H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="start+0.20" data-fx="fade"><column x="10" y="76" width="130" height="384" class="gray" /></g>
<text x="75" y="510" text-anchor="middle">Early<tspan x="75" dy="42">childhood</tspan></text><text x="75" y="600" text-anchor="middle" class="ax">$6.0M</text>
<g data-at="start+0.35" data-fx="fade"><column x="220" y="204" width="130" height="256" class="gray" /></g>
<text x="285" y="510" text-anchor="middle">Health<tspan x="285" dy="42">centers</tspan></text><text x="285" y="600" text-anchor="middle" class="ax">$4.0M</text>
<g data-at="start+0.50" data-fx="fade"><column x="430" y="236" width="130" height="224" class="gray" /></g>
<text x="495" y="510" text-anchor="middle">Meals</text><text x="495" y="600" text-anchor="middle" class="ax">$3.5M</text>
<g data-at="start+0.65" data-fx="fade"><column x="640" y="281" width="130" height="179" class="gray" /></g>
<text x="705" y="510" text-anchor="middle">Housing</text><text x="705" y="600" text-anchor="middle" class="ax">$2.8M</text>
<g data-at="start+0.80" data-fx="fade"><column x="850" y="332" width="130" height="128" class="gray" /></g>
<text x="915" y="510" text-anchor="middle">Job<tspan x="915" dy="42">training</tspan></text><text x="915" y="600" text-anchor="middle" class="ax">$2.0M</text>
<g data-at="start+0.95" data-fx="fade"><column x="1060" y="402" width="130" height="58" class="gray" /></g>
<text x="1125" y="510" text-anchor="middle">Energy<tspan x="1125" dy="42">bills</tspan></text><text x="1125" y="600" text-anchor="middle" class="ax">$0.9M</text>
<g data-at="start+1.10" data-fx="fade"><column x="1270" y="422" width="130" height="38" class="gray" /></g>
<text x="1335" y="510" text-anchor="middle">After<tspan x="1335" dy="42">school</tspan></text><text x="1335" y="600" text-anchor="middle" class="ax">$0.6M</text>
<g data-at="start+1.25" data-fx="fade"><column x="1480" y="447" width="130" height="13" class="gray" /></g>
<text x="1545" y="510" text-anchor="middle">Library</text><text x="1545" y="600" text-anchor="middle" class="ax">$0.2M</text>
<path data-at="ln" data-fx="sweep" d="M0 396H1680" fill="none" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 10" />
<text data-at="ln" x="1680" y="376" text-anchor="end" font-weight="500">$1 million</text>
<text data-at="ta" x="560" y="110" font-weight="500">Type A</text><text data-at="ta" x="560" y="156" class="ax">Five programs over the line</text>
<text data-at="tb" x="1680" y="270" text-anchor="end" font-weight="500">Type B</text><text data-at="tb" x="1680" y="316" text-anchor="end" class="ax">Everything else</text>
```

Step one is to split the big programs from the small ones. [ln] For Bruin, the line is at $1 million. [ta] Five programs are over it. Those are called Type A. [tb] The other three are Type B. That's all that the letters mean: over the line, or not. But the line isn't at $1 million for everybody. It moves up as the total does.

## Where the line goes (line)

```screen
# The line is flat, then it climbs, then it's flat
chart h=560 x=0..140 y=0..4:1 $ xt="1 , 34 $34, 100 $100"
- @f1 line green 1,1 34,1 at=4,1.45 ;; $1 million
- @f2 line green 34,1 100,3 at=42,2.6 ;; 3% of the total
- @f3 line green 100,3 140,3 at=104,3.45 ;; $3 million
- @f4 dot dark 50,1.5 at=54,1.2 ;; $50 million: 3% is $1.5 million
small Across: all of the federal money spent, in millions. Up: the Type A line, in millions.
```

So what's the line for a bigger group? [f1] Up to $34 million in total, it's flat, at $1 million. [f2] From there to $100 million, it's 3% of the total. [f4] So if a county spends $50 million, its line is 3% of that, or $1.5 million. [f3] And past $100 million, it goes flat again, at $3 million, all the way to $1 billion. Look at how the pieces meet. 3% of $100 million is $3 million. After a billion, it does the same thing over again, with 0.3%. Now, what goes in on the bottom? It's the total, for all of the programs. It isn't the size of the biggest one.

## Step 2: the big ones we can skip (low)

```screen
# Step 2: which big programs are low risk?
table Type A program | Tested lately? | Clean last year? | Low risk?
- @q1 Early childhood | <Yes | <Yes | <Yes
- (hl@q3) @q2 Health centers | <Yes | <No, qualified opinion | <No
- @q4 Meals | <Yes | <Yes | <Yes
- @q4+0.3 Housing | <Yes | <Yes | <Yes
- @q4+0.6 Job training | <Yes | <Yes | <Yes
```

We don't have to test every big program every year. In step two, we look for the ones that are low risk. There are two tests. First, was it tested as a major program in at least one of the last two years? And second, was it clean last year? That means no material weakness, no modified opinion, and no questioned costs over 5% of what it spent. [q1] Early childhood passes both. [q2] Health centers had a qualified opinion last year. [q3] So that one isn't low risk, and we have to test it. [q4] The other three pass. That leaves four big programs with low risk, and one without. Hold on to that four.

## Step 3: a small one with a problem (small)

```screen
# Step 3: is there trouble in a small one?
[left 50]
svg h=600
<path d="M0 475.5H790" stroke="var(--text)" stroke-width="3" />
<g data-at="b1" data-fx="fade"><column x="20" y="60" width="180" height="414" class="gray" /></g><text data-at="b1" x="110" y="524" text-anchor="middle">Energy bills</text><text data-at="b1" x="110" y="568" text-anchor="middle" class="ax">$900,000</text>
<g data-at="b1+0.3" data-fx="fade"><column x="290" y="198" width="180" height="276" class="green" /></g><text data-at="b1+0.3" x="380" y="524" text-anchor="middle">After school</text><text data-at="b1+0.3" x="380" y="568" text-anchor="middle" class="ax">$600,000</text>
<g data-at="b1+0.6" data-fx="fade"><column x="560" y="382" width="180" height="92" class="gray" /></g><text data-at="b1+0.6" x="650" y="524" text-anchor="middle">Library</text><text data-at="b1+0.6" x="650" y="568" text-anchor="middle" class="ax">$200,000</text>
<path data-at="b2" data-fx="sweep" d="M0 359H790" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" />
<text data-at="b2" x="790" y="336" text-anchor="end">$250,000</text>
[right]
list
- @b2 Skip the smallest ;; At or under 25% of the line
- @b3 Look for trouble ;; Findings, and a new manager
- @b4 Don't look forever ;; One is enough, a fourth of our four
```

In step three, we look at the small ones. A small program can still be a mess. [b1] We've got three. [b2] We only look at the ones over 25% of our line, so that's $250,000. The library's too small, and we leave it alone. [b3] Between the other two, after school worries us. It had findings last year, and somebody new is running it. That's a high-risk Type B, so it's in. [b4] And we don't have to keep hunting. Remember the four? We never need more high-risk small programs than one-fourth of the low-risk big ones. One-fourth of four is one. We've got our one.

## Step 4: is it enough? (cover)

```screen
# Step 4: have we covered 40% of the money?
stack max=20 Our first two programs
- @m1 green 4.6 $4.6 million ;; 23%
- @m1+0.4 gray 15.4 Everything else
- (mark) @m2 8 40%, or $8 million
svg h=240
<text data-at="m3" x="0" y="32" font-weight="500" style="font-size:46px">With meals added</text>
<g data-at="m3" data-fx="sweep"><bar x="0" y="72" width="366" class="green" /></g><text data-at="m3" x="0" y="196" font-weight="500">$4.6 million</text>
<g data-at="m3+0.4" data-fx="sweep"><bar x="396" y="72" width="288" class="green" /></g><text data-at="m3+0.4" x="396" y="196" font-weight="500">$3.5 million</text><text data-at="m3+0.4" x="396" y="240" class="ax">Now it's 40.5%</text>
<g data-at="m3+0.8" data-fx="sweep"><bar x="714" y="72" width="966" class="gray" /></g><text data-at="m3+0.8" x="714" y="196" font-weight="500">Everything else</text>
<g data-at="m4" data-fx="fade"><path d="M673 58V162" fill="none" stroke="var(--text)" stroke-width="5" stroke-dasharray="10 5" /><text x="673" y="44" text-anchor="middle" font-weight="500">40%</text></g>
```

So here's what we have to test. [m1] Health centers and after school come to $4.6 million. That's 23% of Bruin's $20 million. [m2] Is that enough? Normally, the major programs have to cover at least 40% of all of the federal money that was spent. Here, that's $8 million. We're short. So we add programs until we get there, even ones with low risk. [m3] We add meals, at $3.5 million, [m4] and that takes us to $8.1 million, or 40.5%. That'll do it. So Bruin has three major programs, and those three get tested.

## When 20% is enough (half)

```screen
# Two good years cut it to 20%
[left 60]
list ticks
- @g1 Single audits every year, on time
- @g2 Clean opinions on the statements and the SEFA
- @g3 No material weakness, and no going concern doubt
- @g4 No serious trouble in any Type A program
[right]
note @g5 A low-risk auditee ;; 20% of $20 million is $4 million, and two programs cover it
```

There's a break for groups that keep out of trouble. It's called being a low-risk auditee, and you have to earn it in each of the last two years. [g1] You had your single audits, and you filed them on time. [g2] Your opinions were clean. [g3] There wasn't a material weakness, or any doubt that you'd stay in business. [g4] And none of your Type A programs had serious trouble. Bruin doesn't get this, because of that qualified opinion at the health centers. [g5] If it did, it'd only have to cover 20%. That's $4 million, and our first two programs would've been enough. Notice what it changes, though. It changes how much we cover. It doesn't move the Type A line at all.

## The four steps (recap)

```screen
# Bruin's programs, one step at a time
table tight Program | Type | Risk | Major?
- @z1 Early childhood | <@z1 A | <@z2 Low | <@z4 No
- @z1 (hl@z2+0.4) Health centers | <@z1 A | <@z2 High | <@z4 Yes
- @z1 Meals | <@z1 A | <@z2 Low | <@z4 Yes, for coverage
- @z1 Housing | <@z1 A | <@z2 Low | <@z4 No
- @z1 Job training | <@z1 A | <@z2 Low | <@z4 No
- @z1 Energy bills | <@z1 B | <@z3 Not high | <@z4 No
- @z1 After school | <@z1 B | <@z3 High | <@z4 Yes
- @z1 Library | <@z1 B | <@z3 Too small | <@z4 No
```

So that's the whole thing. [z1] Step one, find the line, and split the programs into Type A and Type B. [z2] Step two, check which of the big ones are low risk. [z3] Step three, look for a small one that isn't. [z4] And step four, check the coverage, and add programs until you've got 40%, or 20% if the auditee is low risk.

## Your turn (question)

Now here's a university with a lot more money than Bruin. You're only being asked about step one, so where does the line go? Watch for facts that belong to another step. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# $60 million is on the 3% part of the line
[left 47]
chart h=440 x=0..140 y=0..4:1 $ xt="1 , 60 $60, 100 $100"
- @ln line green 1,1 34,1 100,3 140,3
- (hl) @ok dot dark 60,1.8 at=66,1.5 ;; $1.8 million
[right]
answers
- @x1 $180,000 ;; 0.3% is for over $1 billion
- @x2 $1,000,000 ;; Only up to $34 million
- @ok $1,800,000
- @x3 $3,000,000 ;; Over $100 million
```

[ln] Here's the line again. Polar University spent $60 million in total. [x1] $180,000 uses 0.3%, and that rate is for groups that spend more than a billion. [x2] $1,000,000 is the flat part at the start, and it stops at $34 million. [x3] And $3,000,000 is the flat part after $100 million. [ok] At $60 million, we're on the climb, so it's 3% of the total. That's $1,800,000. And the two extra facts? Being a low-risk auditee changes the coverage. And the biggest program doesn't change anything here.

## What's next (outro)

So find the line, look for risk, and then check that you've covered enough. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll open up one of Bruin's three programs, and test what it spent, one payment at a time. [date] See you there.
