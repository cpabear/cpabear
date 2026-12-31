---
number: 3.3
title: Overhead variances: // spending, efficiency, // and volume
subtitle: One of the three has nothing to do with spending
bear: coffee
question: MCQ-BAR-00142
---

## $580 is missing (hook)

```screen
# Where did $580 of overhead go?
[left 50]
image empty-warehouse 1:1 w=440
[right]
table Overhead, last week | Total
- @sp Spent | $2,080
- @in Put into crates | $1,500
- (total) @gap Left over | $580
```

Panda Industries is still making bamboo crates. [sp] Last week, it spent $2,080 on overhead: glue, power, the rent on the workshop, and the supervisor's pay. [in] But its accounting system only put $1,500 of that into the crates. [gap] So $580 is left over, or underapplied, and somebody has to explain it. Here's the odd part. $400 of that has nothing to do with what anybody spent. You could cut every bill in the building, and it would still be there. [title] In this video, we'll walk from what Panda spent to what it put into the crates, one step at a time, and give each step its name.

## A rate for overhead (rate)

```screen
# Fixed overhead gets a rate, too
[left 70]
table  | Variable overhead | Fixed overhead
- @b In the budget | @b1 $10 an hour | @b2 $1,400 a week
- @h Planned labor hours | | @h2 70
- (hl@r2) @r Rate per labor hour | @r1 $10 | @r2 $20
eq @a Put into crates: | @a1 50 hours × $30 | @a2 **= $1,500**
[right]
image budget-blueprint-desk 1:1 w=360
```

In the last video, we did materials and labor. Overhead is different, because you can't see it in a crate. So Panda puts it there with a rate. It goes by labor hours, and each crate should take half an hour. [b] Variable overhead, like glue and power, [b1] should run $10 for each labor hour, [r1] so that's its rate. Fixed overhead, like the rent, [b2] is $1,400 a week, however many hours people work. So how do you turn a lump sum into a rate? [h] You divide it by a plan. Panda planned to make 140 crates, [h2] and that's 70 hours. [r] So $1,400 over 70 [r2] is $20 an hour. That 70 is called the denominator level, and we'll need it again. [a] What really got made? 100 crates. At half an hour each, they're allowed 50 hours. [a1] 50 hours, at $10 plus $20, [a2] is $1,500. That's what went into the crates. In job costing, we used the hours that people really worked. With standard costs, you use the hours that the crates were allowed.

## Three counts of hours (hours)

```screen
# Three numbers of hours, and you need them all
columns h=440
- @p gray Planned | 70
- @w gray Worked | 60
- @al green Allowed | 50
[left 50]
note @g1 10 hours too long ;; Worked against allowed
[right]
note @g2 20 hours never needed ;; Planned against allowed
```

Before we go on, look at the hours, because most mistakes with overhead are really mistakes with hours. There are three of them. [p] 70 is what Panda planned, for 140 crates. [w] 60 is what the crew worked. [al] And 50 is what the 100 crates were allowed. That's the one that puts overhead into crates. Now look at the two gaps. [g1] The crew took 10 hours longer than it should have. [g2] And Panda made 40 crates fewer than it planned, so 20 of the planned hours were never needed. Each of those gaps is going to be a variance.

## Variable overhead is like labor (var)

```screen
# Variable overhead: the same two strips
svg h=580
<g data-at="r" data-fx="fade"><rect x="100" y="150" width="960" height="360" fill="var(--track)" /><rect x="100" y="150" width="960" height="5" fill="var(--quiet)" /></g>
<g data-at="e" data-fx="fade"><rect x="1063" y="150" width="189" height="360" fill="var(--tint)" /><rect x="1063" y="150" width="189" height="5" fill="var(--green)" /></g>
<g data-at="s" data-fx="fade"><rect x="100" y="125" width="1152" height="22" fill="var(--line)" /><rect x="100" y="125" width="1152" height="5" fill="var(--text)" /></g>
<path d="M86 512H1394" stroke="var(--text)" stroke-width="3" />
<text x="70" y="176" text-anchor="end">$10</text>
<text x="1066" y="564" text-anchor="end">50 hours</text>
<text data-at="e" data-fx="fade" x="1252" y="564" text-anchor="middle">60 hours</text>
<g data-at="e1" data-fx="fade"><text x="1292" y="312" font-weight="500">Efficiency variance</text><text x="1292" y="358" class="ax">10 × $10 = $100 U</text></g>
<text data-at="s1" data-fx="fade" x="100" y="92"><tspan font-weight="500">Spending variance</tspan><tspan dx="14" class="ax">$630 - $600 = $30 U</tspan></text>
text @m Don't blame the glue: ==@m2 the extra hours did it==
```

Variable overhead is the easy half, because it's the same rectangle that we drew for labor. [r] 50 hours, at $10, is $500. That's what it should've cost. [e] The crew worked 60 hours. So there's a strip on the side, 10 extra hours, at $10. [e1] $100, and it's the efficiency variance. [s] And what did Panda really spend on variable overhead? $630. At $10 an hour, 60 hours should've cost $600. [s1] So the other $30 is the strip on top, the spending variance. Now, be careful with that word, efficiency. You'd think it means that somebody wasted glue. It doesn't. [m] The budget just assumes that every labor hour drags $10 of overhead along with it. [m2] So when the crew takes 10 hours too long, this variance shows up, too. It's the shadow of the labor efficiency variance. If somebody really did waste glue, you'd find it in the spending variance.

## Fixed overhead asks two questions (fix)

```screen
# Fixed overhead: two different questions
table Fixed overhead | Compare | Variance
- @q1 Did we spend more than planned? | @q1a $1,450 with $1,400 | @q1b $50 U
- @q2 Did we make as much as planned? | @q2a $1,400 with $1,000 | @q2b $400 U
stack @st max=1400 The $1,400 budget, at $20 an hour
- @in gray 1000 $1,000 ;; Went into 100 crates
- @no (hatch) 400 $400 ;; Was meant for 40 more
```

Fixed overhead can't have a strip on the side. The rent is the rent, and nobody uses it faster by working slowly. So it gets two different questions. [q1] First, did Panda spend more than it planned? [q1a] It planned $1,400, and it spent $1,450. [q1b] So the spending variance is $50, unfavorable. [q2] Second, did it make as much as it planned? [st] Here's the $1,400 budget. The rate was set so that 140 crates would use up all of it. [in] But only 100 crates showed up. At 50 hours and $20, they took $1,000 with them. [no] The other $400 was meant for 40 crates that never got made. [q2a] So it's the budget, less what went into crates, [q2b] and that's $400, unfavorable. It's called the production volume variance. Nobody spent it. It's the cost of a workshop that was bigger than the week. And if Panda makes more than it planned, it turns favorable, and nobody saved anything then, either.

## From spent to applied (four)

```screen
# From what it spent to what it put into crates
svg h=640
<g data-at="a"><column x="20" y="90" width="230" height="416" class="gray" /><text x="135" y="68" text-anchor="middle" font-weight="500">$2,080</text><text x="135" y="562" text-anchor="middle">Actual</text></g>
<g data-at="b"><column x="490" y="106" width="230" height="400" class="gray" /><text x="605" y="84" text-anchor="middle" font-weight="500">$2,000</text><text x="605" y="562" text-anchor="middle">Budget at</text><text x="605" y="608" text-anchor="middle">60 hours</text></g>
<g data-at="c"><column x="960" y="126" width="230" height="380" class="gray" /><text x="1075" y="104" text-anchor="middle" font-weight="500">$1,900</text><text x="1075" y="562" text-anchor="middle">Budget at</text><text x="1075" y="608" text-anchor="middle">50 hours</text></g>
<g data-at="d"><column x="1430" y="206" width="230" height="300" class="gray" /><text x="1545" y="184" text-anchor="middle" font-weight="500">$1,500</text><text x="1545" y="562" text-anchor="middle">Applied</text></g>
<path d="M10 506H1670" stroke="var(--text)" stroke-width="3" />
<g data-at="v1" data-fx="fade"><text x="370" y="300" text-anchor="middle" font-weight="500">Spending</text><text x="370" y="346" text-anchor="middle" class="ax">$80 U</text></g>
<g data-at="v2" data-fx="fade"><text x="840" y="300" text-anchor="middle" font-weight="500">Efficiency</text><text x="840" y="346" text-anchor="middle" class="ax">$100 U</text></g>
<g data-at="v3" data-fx="fade"><rect x="1241" y="287.4" width="138" height="14.8" fill="var(--marker)" /><text x="1310" y="300" text-anchor="middle" font-weight="500">Volume</text><text x="1310" y="346" text-anchor="middle">$400 U</text></g>
```

Now put all of it together, and walk from one end to the other. [a] Panda spent $2,080. That's $630 of variable, and $1,450 of fixed. [b] What should it cost for the 60 hours that people worked? $1,400 of fixed, plus 60 times $10. $2,000. [v1] So the first step is spending, $80. [c] Next, what should it cost for the 50 hours that were allowed? $1,400, plus 50 times $10. $1,900. [v2] The second step is efficiency, $100. [d] And last, what did the crates take with them? $1,500. [v3] The third step is volume, $400. 80, and 100, and 400, and there's your $580. Did you notice that the fixed part stayed at $1,400 in both budgets? A budget holds the lump sum still. It only turns into a rate at the very last step.

## Four-way, three-way, two-way (ways)

```screen
# The same $580, cut three ways
svg h=590
<g data-at="w4"><text x="0" y="82" font-weight="500">Four-way</text>
<path d="M320 40H660M700 40H1010M1050 40H1340" stroke="var(--quiet)" stroke-width="5" /><path d="M1380 40H1680" stroke="var(--green)" stroke-width="5" />
<text x="320" y="90">$30 U</text><text x="320" y="134" class="ax">Variable spending</text><text x="700" y="90">$50 U</text><text x="700" y="134" class="ax">Fixed spending</text><text x="1050" y="90">$100 U</text><text x="1050" y="134" class="ax">Efficiency</text><text x="1380" y="90">$400 U</text><text x="1380" y="134" class="ax">Volume</text></g>
<g data-at="w3"><text x="0" y="292" font-weight="500">Three-way</text>
<path d="M320 250H1010M1050 250H1340" stroke="var(--quiet)" stroke-width="5" /><path d="M1380 250H1680" stroke="var(--green)" stroke-width="5" />
<text x="320" y="300">$80 U</text><text x="320" y="344" class="ax">Spending</text><text x="1050" y="300">$100 U</text><text x="1050" y="344" class="ax">Efficiency</text><text x="1380" y="300">$400 U</text><text x="1380" y="344" class="ax">Volume</text></g>
<g data-at="w2"><text x="0" y="502" font-weight="500">Two-way</text>
<path d="M320 460H1340" stroke="var(--quiet)" stroke-width="5" /><path d="M1380 460H1680" stroke="var(--green)" stroke-width="5" />
<text x="320" y="510">$180 U</text><text x="320" y="554" class="ax">Budget, or controllable</text><text x="1380" y="510">$400 U</text><text x="1380" y="554" class="ax">Volume</text></g>
```

A question may ask for two-way, three-way, or four-way analysis. It sounds like three new topics. It's the same $580, cut into more pieces or fewer. [w4] Four-way keeps everything apart. Variable spending, $30. Fixed spending, $50. Efficiency, $100. And volume, $400. [w3] Three-way puts the two spending variances together. [w2] And two-way puts everything except volume into one number, $180. That's the budget variance. It's also called the controllable variance, because it's the part that the people in the workshop can do something about. Look down the right side. The volume variance is the same in all three. So if you find that one first, you can always get to the rest.

## Your turn: a busy week (try)

```screen
# Now Panda makes more than it planned
[left 56]
table tight Panda, this week |
- @t1 Crates made | 150
- @t2 Hours allowed for each | 0.5
- @t3 Hours worked | 78
- @t4 Fixed overhead, budget | $1,400
- @t5 Fixed overhead rate | $20 an hour
[right]
countdown Find the volume variance
image trend 1:1 w=290
--- @go
# Favorable, and nobody saved a dollar
[left 68]
table Fixed overhead, this week | Total
- @g1 Budget | $1,400
- @g2 Applied: 75 hours allowed × $20 | $1,500
- (total) @g3 Volume variance | $100 F
note @g4 78 hours worked doesn't matter here ;; Overhead goes in with the hours allowed
[right]
image plan 1:1 w=380
```

Here's one for you. This week, it's busy. [t1] Panda makes 150 crates. [t2] Each one is still allowed half an hour, [t3] and the crew works 78 hours. [t4] The budget is still $1,400 of fixed overhead, [t5] at $20 an hour. What's the volume variance, and which way does it go? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] Start with the budget, $1,400. [g2] 150 crates are allowed 75 hours, and at $20, they take $1,500 with them. [g3] That's $100 more than the budget, so it's favorable. Panda used more of the workshop than it planned. But the rent didn't go down. [g4] And if you used the 78 hours, that's the trap. Overhead goes into crates with the hours they're allowed, not the hours that people worked.

## The way to work it (recap)

```screen
# Four totals, three steps
recap
- @r1 Actual | @r1b What was spent
- @r2 Budget at hours worked | @r2b The step to here is spending
- @r3 Budget at hours allowed | @r3b The step to here is efficiency
- @r4 Applied: hours allowed × rate | @r4b The step to here is volume
- @r5 Fixed overhead | @r5b Spending and volume only
```

So here's how to work any of these. Write down four totals. [r1] The actual overhead, [r1b] what was really spent. [r2] The budget for the hours worked. [r2b] The step to there is spending. [r3] The budget for the hours allowed. [r3b] That step is efficiency. [r4] And the hours allowed, times the full rate. [r4b] That step is volume. [r5] And remember that fixed overhead [r5b] never has an efficiency variance.

## What does the $1,600 mean? (question)

Here's one from the book, about Polar. It gives you the number, and it asks you what the number means. Don't go by the name of the variance. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It counts labor hours, not supplies
[left 50]
eq @a 200 hours × $8 | @b **= $1,600**
note @c The strip on the side ;; Extra hours, at the standard rate
[right]
answers
- @x1 Higher prices paid... ;; The spending variance
- @x2 Supplies and power wasted... ;; Spending again
- @ok Overhead assumed to be driven...
- @x3 Fixed overhead left unabsorbed... ;; The volume variance
```

How did Polar get $1,600? [a] The crews worked 200 hours too many, and the rate is $8. [b] That's all there is to it. [c] It's the strip on the side, and it's made of labor hours. So the answer is the one that says so: [ok] overhead that's assumed to be driven by the extra labor hours. [x1] Higher prices for supplies and electricity would be the strip on top, the spending variance. [x2] And so would supplies wasted in each hour. That one's the tempting choice, because it sounds like efficiency. But this variance never looks at how much was used in an hour. [x3] And fixed overhead that wasn't absorbed is the volume variance. This one is variable.

## Where to go next (outro)

So when somebody shows you overhead that's left over, ask how much was spent, and how much was just an empty workshop. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll change the recipe. Somebody swaps an expensive ingredient for a cheap one, and we'll find out if it saved anything. [date] See you there.
