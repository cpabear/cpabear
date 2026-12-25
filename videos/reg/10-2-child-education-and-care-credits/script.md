---
number: 10.2
title: Child, education, // and care credits
subtitle: What stops at zero, and what comes back
bear: graduate
---

## More credits than tax (hook)

```screen
[left 44]
image kitchen-table 4:3 ;; Two parent bears at a kitchen table with tax papers, a small cub doing homework beside them, and grown twins in college sweatshirts leaning on their chairs
[right]
# How much do they get back?
table 2026 | Amount
- @a Tax before credits | $4,400
- @b Credits | $9,250
- @c The difference | $4,850
text @ask Will they get a check for ==@ask+0.8 $4,850==?
```

Hazel and Cole have three kids, and they've just worked out their tax for 2026. [a] It's $4,400. [b] But they have credits, too. For the children, for college, and for after-school care, they come to $9,250. [c] That's $4,850 more than the tax. [ask] So is a check for $4,850 on the way? [title] No. There's a check, but it's smaller than that. In this video, we'll find each credit, and you'll see which ones can come back to you, and which ones stop at zero.

## Two kinds of credit (kinds)

```screen
# What happens when the credit is bigger than the tax?
svg h=590
<g data-at="n"><text x="0" y="34" font-weight="500">Nonrefundable</text></g>
<g data-at="tax" data-fx="fade"><column x="0" y="90" width="190" height="260" class="gray" /></g>
<g data-at="tax"><text x="95" y="406" text-anchor="middle">Tax</text><text x="95" y="452" text-anchor="middle" class="ax">$1,000</text></g>
<g data-at="c1" data-fx="fade"><column x="216" y="90" width="190" height="260" class="gray" /></g>
<g data-at="c1"><text x="438" y="232">Credit: $1,500</text></g>
<g data-at="lost" data-fx="fade"><column x="216" y="358" width="190" height="130" class="gray" /></g>
<g data-at="lost"><text x="438" y="436" class="ax">$500 is lost</text></g>
<path d="M0 354H640" stroke="var(--text)" stroke-width="4" /><text x="662" y="367">Zero</text>
<g data-at="r"><text x="930" y="34" font-weight="500">Refundable</text></g>
<g data-at="r" data-fx="fade"><column x="930" y="90" width="190" height="260" class="gray" /></g>
<g data-at="r"><text x="1025" y="406" text-anchor="middle">Tax</text><text x="1025" y="452" text-anchor="middle" class="ax">$1,000</text></g>
<g data-at="r+0.5" data-fx="fade"><column x="1146" y="90" width="190" height="260" class="gray" /></g>
<g data-at="r+0.5"><text x="1368" y="232">Credit: $1,500</text></g>
<g data-at="back" data-fx="fade"><column x="1146" y="358" width="190" height="130" class="green" /></g>
<g data-at="back"><text x="1368" y="436">$500 comes back</text></g>
<path d="M930 354H1570" stroke="var(--text)" stroke-width="4" /><text x="1592" y="367">Zero</text>
```

A credit isn't like a deduction. A deduction lowers your income. A credit comes straight off your tax, dollar for dollar. And there are two kinds. [tax] Say that your tax is $1,000, [c1] and your credit is $1,500. [n] If it's nonrefundable, it takes your tax down to zero, and that's where it stops. [lost] The other $500 is lost. [r] If it's refundable, it keeps going. [back] The $500 comes back to you, just as if you'd paid it in. You'd get it even if you didn't owe any tax to start with. And some credits are part one, and part the other.

## A credit for each child (child)

```screen
# How old is the child on December 31?
table | Age | Credit | Can come back
- @o Toby | 9 | @o2 $2,200 | @part ==Up to $1,700==
- @t Ada, in college | 19 | @t2 500 | @no Nothing
- @t+0.3 Jude, in college | 19 | @t2+0.2 500 | @no+0.2 Nothing
- (total) @tot Total | | $3,200 |
text @earn The refund is at most 15% of earned income over $2,500
--- @high
# A high income shrinks it, one step at a time
text @inc Joint income of $403,200 is $3,200 over the $400,000 line
blocks 4 ;; $1,000 | $1,000 | $1,000 | $200
- @s1 gray 3
- @s4 green 1
eq @cut 4 × $50 | **= $200 less credit**
text @oth For anybody who does not file a joint return, the line is $200,000
```

Start with the children. [o] The child tax credit is for a child who's under 17 at the end of the year. Toby's 9, [o2] so he brings $2,200. He needs a Social Security number, and so does one of his parents. [t] The twins, Ada and Jude, are 19. They're too old for that one. But they're still dependents, [t2] so each of them brings the credit for other dependents, which is $500. [tot] That's $3,200 in all. [part] Toby's credit is one that's split. Up to $1,700 of it can come back. [earn] That depends on your pay, and Hazel and Cole earn plenty. [no] The $500 credits never come back. [high] What if they made a lot more? Then the credits shrink, and the exam likes the way that it's counted. [inc] On a joint return, the line is at $400,000. Say that their income is $403,200. [s1] For each $1,000 over the line, [s4] or part of $1,000, they lose $50. So that last $200 counts as a whole step. [cut] That's four steps, and $200. [oth] For everybody else, the line is $200,000.

## Care, so that they can work (care)

```screen
# Which of these count as care?
table What they pay for | Does it count?
- @y1 Toby's after-school program | @y1a! Yes
- @y2 A day camp in July | @y1a+0.4! Yes
- @y3 His grandmother, who is not a dependent | @y3a! Yes
- @n1 A camp where he sleeps over | @n1a! No
- @n2 Private school, third grade | @n2a! No
- @n3 His sister Ada, who is their dependent | @n3a! No
--- @rate
# The rate follows their income
chart h=400 left=110 x=0..240 y=20..50:15 % xt="0 $0, 73 $73, 150 $150, 206 $206"
- @line line gray 0,50 15,50 43,35 150,35 206,20 240,20
- @them at=80,44 dot green 73,35 ;; Hazel and Cole: 35%
eq @cap $3,000 limit × 35% | @cr **= $1,050 credit**
small @small Joint income in 2026, in thousands. For two or more children, the limit is $6,000.
```

Next is the child and dependent care credit. It's for care that lets both of them work, for a child who's under 13, or for a spouse or dependent who's disabled. The twins are out, but Toby counts. [y1] His after-school program [y1a] is care. [y2] So is a day camp. [y3] Can they pay his grandmother? [y3a] Yes, as long as she isn't their dependent. [n1] But a camp where he sleeps over [n1a] doesn't count. [n2] School isn't care, either, [n2a] once a child is in kindergarten. [n3] And Ada? She'd be great at it, [n3a] but you can't count what you pay your own dependent. [rate] Now, the amount. They paid more than $3,000, [cap] but for one child, $3,000 is the limit. [line] Then you need a rate. It starts at 50% for the lowest incomes, and it ends at 20%. In between, there's a long flat part, at 35%. [them] That's where Hazel and Cole are, with adjusted gross income of $73,000. [cr] So the credit is $1,050. [small] And it's nonrefundable. It got bigger in 2026, but it still stops at zero.

## Two credits for college (college)

```screen
# The bigger credit is for the first four years
stack max=4000 Tuition for one twin: $4,000
- @f green 2000 First $2,000 ;; Credit for 100%
- @s gray 2000 Next $2,000 ;; Credit for 25%
eq @ad $2,000 + $500 | **= $2,500 for each twin**
small @nob Not for room and board, or what a tax-free scholarship paid
text @fo For both: $5,000, and ==@fo+0.8 40% of it can come back==
--- @two
# How the two college credits differ
table | American opportunity | Lifetime learning
- @who Limit | $2,500 for each student | $2,000 for the whole return
- @yr Years | The first four | Any year
- @cl Classes | At least half time, for a degree | Even one, for job skills
- (hl@ref+0.6) @ref Can come back | 40% | Nothing
small @ph Both phase out from $160,000 to $180,000 of joint income
```

Now college. The twins are in their first year, so they get the better credit, the American opportunity credit. [f] It covers all of the first $2,000 that you pay for tuition and books, [s] and 25% of the next $2,000. [ad] So $4,000 of tuition brings $2,500, and that's the most you can get for one student. [nob] Room and board don't count, and neither does anything that a tax-free scholarship paid for. [fo] For two students, it's $5,000. And 40% of that, $2,000, can come back. [two] There's a second credit, called lifetime learning. [who] It has one limit for the whole return, no matter how many students there are. It's 20% of up to $10,000. [yr] [cl] But it's good for any year, and even for one class to help you in your job. [ref] And it's nonrefundable. You can't take both for the same student, [ph] and both of them fade away between $160,000 and $180,000 of joint income.

## Put it all together (try)

```screen
# How big is their refund from credits?
[left 64]
table | Credit | Can come back
- @a Care | $1,050 | Nothing
- @b College | 5,000 | $2,000
- @c Children | 3,200 | Up to $1,700
- (total) @d Total | $9,250 |
text @e Tax before credits: $4,400
[right]
countdown
```

You have everything you need now. [a] Here's the care credit, [b] the two college credits, [c] and the credits for the children. [d] That's the $9,250, [e] against $4,400 of tax. Use up the ones that can't come back first, and, as the form does, take the credits for the children last. And leave out whatever was withheld from their pay. [stop] Stop the video here, and work it out. [pause 8]

## Down to zero, and then below it (below)

```screen
# Only two of the credits go below zero
svg h=724
<g data-at="w0" data-fx="fade"><column x="0" y="50" width="200" height="290" class="gray" /></g>
<g data-at="w0"><text x="100" y="32" text-anchor="middle">$4,400</text><text x="100" y="712" text-anchor="middle">Tax</text></g>
<g data-at="w1" data-fx="fade"><column x="280" y="50" width="200" height="69" class="gray" /></g>
<g data-at="w1"><text x="380" y="32" text-anchor="middle">-$1,050</text><text x="380" y="712" text-anchor="middle">Care</text></g>
<g data-at="w2" data-fx="fade"><column x="560" y="119" width="200" height="198" class="gray" /></g>
<g data-at="w2"><text x="660" y="101" text-anchor="middle">-$3,000</text><text x="660" y="712" text-anchor="middle">College</text></g>
<g data-at="w3" data-fx="fade"><column x="840" y="317" width="200" height="23" class="gray" /></g>
<g data-at="w3"><text x="940" y="299" text-anchor="middle">-$350</text><text x="940" y="712" text-anchor="middle">Children</text></g>
<path data-at="z" d="M0 344H1600" stroke="var(--text)" stroke-width="4" /><text data-at="z" x="1622" y="357">$0</text>
<g data-at="g1" data-fx="fade"><column x="1120" y="348" width="200" height="112" class="green" /></g>
<g data-at="g1"><text x="1220" y="506" text-anchor="middle">$1,700</text><text x="1220" y="712" text-anchor="middle">Children</text></g>
<g data-at="g2" data-fx="fade"><column x="1400" y="460" width="200" height="132" class="green" /></g>
<g data-at="g2"><text x="1500" y="638" text-anchor="middle">$2,000</text><text x="1500" y="712" text-anchor="middle">College</text></g>
--- @where
# What happened to the $9,250?
stack max=9250 Credits: $9,250
- @k1 gray 4400 $4,400 ;; Paid the tax
- @k2 green 3700 $3,700 ;; Comes back
- @k3 (hatch) 1150 $1,150 ;; Lost
table One change | New credit | Refund
- @m Cole takes a class for $3,000 | $600 | @m2 Still $3,700
```

[w0] Start at the top, with $4,400 of tax. [w1] The care credit takes off $1,050. [w2] For college, split it first. The part that can't come back is $3,000, and that goes next. Now there's just $350 of tax left. [w3] So the credits for the children use $350, [z] and the tax is zero. From here on down, only a refundable credit counts. [g1] They have $2,850 of credits for the children left over, but only $1,700 of that can come back. [g2] Then there's the $2,000 for college. [where] So here's your answer. [k1] $4,400 of the credits paid their tax. [k2] $3,700 comes back to them. [k3] And $1,150 is lost. Now change one fact. [m] Cole takes an evening class for work, and it costs $3,000. That's a lifetime learning credit of $600. How much bigger is their refund? [m2] Not one dollar. There's no tax left for it to work on.

## Sort the credits (sort)

```screen
# How much of it can come back?
buckets
- @all All of it ;; Even with no tax
  - @e Earned income credit ;; @e2 Not with much investment income
- @some Part of it ;; Split it first
  - @p1 Child tax credit ;; Up to $1,700 a child
  - @p2 American opportunity ;; 40%
  - @p3 Adoption ;; Up to $5,120
- @none None of it ;; It stops at zero
  - @q1 Other dependents
  - @q2 Child and dependent care
  - @q3 Lifetime learning
```

So sort every credit by what can come back. [all] For some, it's all of it. [e] The big one is the earned income credit, for people who work and don't make very much. Hazel and Cole make too much for it. And watch for [e2] investment income. Over a limit, the whole credit is gone. [some] Then there are the ones you split. [p1] The child tax credit, [p2] the American opportunity credit, [p3] and the adoption credit. For adoption, up to $5,120 can come back in 2026, and the rest can wait for you. It carries forward for five years. [none] And these stop at zero. [q1] The one for other dependents, [q2] the one for care, [q3] and lifetime learning.

## The order to work in (recap)

```screen
# From the tax to the refund
recap
- @r1 Work out each credit | @r1b Age, limit, and income
- @r2 Split the mixed ones | @r2b 40% for college
- @r3 Use the nonrefundable part first | @r3b Down to zero
- @r4 Let the rest of it go | @r4b Unless it carries forward
- @r5 Then add the refundable part | @r5b It comes back
```

Here's the order. [r1] Work out each credit, [r1b] with its own age, limit, and income line. [r2] Split the ones that can partly come back, [r2b] like the 40% for college. [r3] Use the nonrefundable part first, [r3b] until the tax is zero. [r4] Whatever's left of it is gone, [r4b] unless that credit carries forward. [r5] And then the refundable part [r5b] comes back.

## Your turn (question)

Here's one from the book. Pia doesn't owe any tax at all, and she has four credits to choose from. Find the one that can still get her a refund. [stop] Stop the video here, and think it through. [pause 8]

## The answer (answer)

```screen
# Pia is already at zero
[left 52]
table Pia's credit | Can come back
- @a Other dependents | $0
- @b Child and dependent care | $0
- @c Lifetime learning | $0
- @d Adoption, at most | $5,120
[right]
answers
- @x1 The credit for other dependents ;; Stops at zero
- @x2 The child and dependent care credit ;; A higher rate, but still stops at zero
- @x3 The lifetime learning credit ;; Not the college credit that splits
- @ok The adoption credit ;; Part of it is refundable
```

Pia's tax is zero before you even start. So a credit that stops at zero can't do anything for her. [a] The $500 for other dependents is one of those. [x1] It's out. [b] The care credit is the one that got bigger in 2026, and that's why it's there to tempt you. [x2] But a higher rate doesn't make it refundable. [c] Lifetime learning is a college credit, [x3] but it's not the one with the 40%. That's the American opportunity credit. [d] And that leaves adoption. [ok] Up to $5,120 of it comes back in 2026, even with no tax, and the rest carries forward.

## Where to go next (outro)

So before you count on a credit, ask where it stops. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on one family's credits. [next] In the next video, somebody works for herself, and she pays two different taxes on the same profit. We'll fill in her Schedule C, line by line. [date] See you there.
