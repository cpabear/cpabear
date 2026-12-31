---
number: 10.2
title: Simulation: a service team // in another state
subtitle: Eight people move, and a new state can tax the company
bear: globe
strip: Who can tax | Today | With the team | The cost
links: This simulation, more like it, and the chapter
---

## One small move (hook)

```screen
# Will Ardent's state income tax change?
[left 66]
doc Email from the CFO ;; November 30, 2026
- @t Move from State M to State P | 8 technicians
- @p Their payroll | $600,000
- @s Total sales | No change
- @s2 Total payroll | No change
text @q Does it go up, go down, or stay the same?
[right]
image three-folders 1:1 w=360
```

This email is from Corinne Abara. She's the CFO of Ardent Valve, a company that makes valves for industry. [t] She's thinking about moving eight of her technicians from State M to State P, where they'd install and repair valves for customers. [p] Together, they earn $600,000. [s] And that's all that changes. The company's sales stay the same, [s2] and so does its total payroll. [q] So what happens to its state income taxes? Do they go up, go down, or stay the same? [title] In this simulation, we'll find out which states can tax Ardent today. Then we'll move the team, and see what that one decision costs.

## What is on the screen (view)

```screen
# Four exhibits, and three parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@p1) box 2010,230,936,1154 ;; 1
- @p1 (until@p2) box 1032,1106,802,310 ;; 2
- @p2 (until@dir) box 170,1436,1110,62 ;; 3
- @dir box 226,1554,1366,60 ;; 3
[right]
list numbers
- @exh Exhibits ;; This one is the email
- @p1 Part 1 ;; Pick from a list
- @p2 Parts 2 and 3 ;; Enter the amounts
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. The link is below the video. [exh] There are four exhibits along the top. [open] Here's the email, open beside the task. [p1] Part 1 asks which taxes Ardent has to pay, and why. You pick from a list. [p2] Keep scrolling, and you get to parts 2 and 3, where you enter the amounts. Part 2 is the way things are today, and part 3 is with the team in State P. [dir] Read the directions, too. One of the cells wants a percentage, with two decimal places.

## What each exhibit is for (plan)

```screen
# Read the email first
[left 68]
table Exhibit | What it gives you
- @e1 Email from the CFO | What Ardent does in each state
- @e2 State Tax Summary | Rates, formulas, and two notes
- @e3 Apportionment Data | More lines than you need
- @e4 Income Summary | What to share, and what not to share
[right]
image ski-factory 1:1 w=360
```

There's a lot here, so start with what each one is for. [e1] Read the email first. It tells you what Ardent's people do in each state, and that's what part 1 turns on. [e2] The tax summary has a rate and a formula for each state. It also has two notes under the table, and you'll need them both. [e3] The apportionment data gives you the sales, the payroll, and the property, and some of those lines are there to tempt you. [e4] The income summary splits the income into what gets shared by a formula, and what doesn't.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image shareholders 1:1 w=280
```

Now try it yourself. [go] Open it from the link below, [time] and give yourself about 18 minutes. [no] Fill in every cell before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Who can tax the income today? (nexus)

```screen
strip 1
# It depends on what Ardent does there
svg h=500
<g data-at="n"><icon name="warehouse" x="42" y="4" size="84" /><icon name="users-round" x="186" y="4" size="84" /><text x="0" y="168" font-weight="500">State N</text><text class="ax" x="0" y="226">A warehouse and equipment</text><text class="ax" x="0" y="276">12 employees</text></g>
<g data-at="na!"><text x="0" y="382" font-weight="500">It can tax the income</text><text class="ax" x="0" y="440">Physical presence beyond solicitation</text></g>
<g data-at="p"><icon name="briefcase" x="942" y="4" size="84" /><text x="900" y="168" font-weight="500">State P</text><text class="ax" x="900" y="226">$6,000,000 of sales</text></g>
<text data-at="pv" class="ax" x="900" y="276">Two salespeople who ask for orders</text>
<g data-at="pa!"><text x="900" y="382" font-weight="500">It can't tax the income</text><text class="ax" x="900" y="440">Protected by P.L. 86-272</text></g>
```

Welcome back. In REG, you saw that a state needs a connection before it can tax a company, and that's nexus. You also saw a federal law, Public Law {86-272|eighty-six, two seventy-two}, that can block an income tax. [n] So take State N. Ardent owns equipment there, it leases a warehouse, and 12 people work there. That's a lot more than asking for orders, [na] so State N can tax the income. [p] Now State P. Ardent sells $6,000,000 there, and that's way over the state's line of $500,000. If you stop at the state's own rule, you'd say yes. But what does Ardent do in State P? [pv] Two salespeople visit, and ask for orders. The orders get approved in State M, and shipped from State M. [pa] That's exactly what the federal law protects, and it beats the state's rule. So today, there's no income tax in State P.

## Two more taxes in State P (door)

```screen
strip 1
# The federal law blocks only an income tax
table State P | What matters | Can it tax Ardent?
- @a Income tax, today | Only asks for orders | No
- @g Gross receipts tax, today | $6,000,000 of sales | @g2! Yes
- @t Income tax, with the team | They install and repair | @t2! Yes
strip done 1 @t2+1 N now, P later
```

State P comes up two more times. [a] [g] It also has a gross receipts tax. That isn't a tax on income, so the federal law doesn't help. [g2] The sales are over $500,000, so Ardent is subject to it. It pays that one either way, so it won't matter to our answer. [t] And what if the technicians move there? They'd be installing valves and fixing them, and that isn't asking for orders. [t2] So the protection is gone, and State P can tax the income. Hold on to that. The whole decision turns on this one line.

## State M today (statem)

```screen
strip 2
# State M gets State P's sales back
[left 68]
stack max=20 Where the $20,000,000 of valves went
- @a green 6 $6,000,000 ;; State M
- @b green 6 $6,000,000 ;; State P, thrown back
- @c gray 8 $8,000,000 ;; State N
table @tb State M today | Amount
- @m1 60% of $5,000,000 | $3,000,000
- @m2 Dividends | 200,000
- (total) @m3 Enter | @m3b! $3,200,000
[right]
image empty-lot 1:1 w=360
```

Part 2 is the way things are today. Start with State M. It only counts sales, so ask where the valves went. [a] $6,000,000 went to customers in State M. [c] $8,000,000 went to State N. [b] And $6,000,000 went to State P, but State P can't tax Ardent. So look at note 2. State M has a throwback rule. A sale into a state that can't tax you comes back to State M. That makes $12,000,000 out of $20,000,000, or 60%. [tb] [m1] And 60% of the business income is $3,000,000. Then there's the income that doesn't get shared. [m2] The dividends go to the state that the company is run from, and that's State M. The rent goes to the state where the building is, so leave it out here. [m3] [m3b] Enter $3,200,000. If you had $1,700,000, you missed the throwback.

## State N's property (property)

```screen
strip 2
# What it cost, and 8 times the rent
[left 70]
table Property | State N | Everywhere
- @o Owned, at original cost | $1,000,000 | $10,000,000
- @r Rent of $250,000, times 8 | 2,000,000 | 2,000,000
- (total) @s Total | $3,000,000 | $12,000,000
text @no Leave out ==@x1 net book value==, and ==@x2 the investment building==
[right]
image safe 1:1 w=340
```

State N is more work, because it averages three things. Let's do property by itself first. [o] What Ardent owns counts at what it cost. That's $1,000,000, out of $10,000,000. [r] What it rents counts at eight times the yearly rent, so the warehouse is $2,000,000. [s] That's $3,000,000 out of $12,000,000, and it's 25%. [no] Two of the lines in that exhibit shouldn't be in here. [x1] One is net book value. [x2] The other is the office building in State N. It's an investment, and Ardent doesn't use it in the business. So its rent isn't shared by the formula, and the building isn't in the formula, either.

## State N's average (average)

```screen
strip 2
# State N's share is the average of three
table State N | Its part | Everywhere | Share
- @s Sales | $8,000,000 | $20,000,000 | @s1! 40%
- @w Payroll | 1,000,000 | 4,000,000 | @w1! 25%
- @p Property | 3,000,000 | 12,000,000 | @p1! 25%
- (total) @v Average | | | @v1! 30%
--- @inc
strip 2
# Today's bill is $332,000
table Today | State M | State N
- @i1 Share of the business income | $3,000,000 | $1,500,000
- @i2 Dividends, or rent | 200,000 | 300,000
- (total) @i3 Taxable income | $3,200,000 | $1,800,000
- @i4 Its rate | 7% | 6%
- @i5 Its tax | $224,000 | $108,000
strip done 2 @i5+1.5 $332,000
```

Now put the three together. [s] [s1] Sales are 40%. [w] [w1] Payroll is 25%. [p] [p1] Property is 25%, the one that we just did. [v] Add them up, and divide by 3. [v1] It's 30%, so enter 30.00. [inc] [i1] 30% of the business income is $1,500,000. [i2] Then add the rent, all $300,000 of it, because the building is in State N. [i3] So enter $1,800,000. The simulation doesn't ask for today's tax, but you'll need it in a minute, so do it now. [i4] Multiply by the rates. [i5] State M gets $224,000, and State N gets $108,000. Altogether, that's $332,000.

## Now the team moves (after)

```screen
strip 3
# Now three states share the sales
stack max=20 The same $20,000,000 of valves
- @a gray 6 $6,000,000 ;; State M
- @c gray 8 $8,000,000 ;; State N
- @b green 6 $6,000,000 ;; State P, and it stays there
table @tb With the team | State M | State N | State P
- @i1 Taxable income | @m1! $1,700,000 | @n1! $1,800,000 | @p1! $1,500,000
- @i2 Tax | @m2! $119,000 | @n2! $108,000 | @p2! $135,000
strip done 3 @sum $362,000
```

Now part 3, with the team in State P. The sales are the same as before. [a] [c] But look at the last piece. [b] State P can tax Ardent now, so there's nothing to throw back. Those sales stay in State P. [tb] [i1] So State M goes down to 30%. That's $1,500,000, plus the dividends, [m1] so $1,700,000. [i2] [m2] Its tax is $119,000. [p1] State P only counts sales, too, so it also gets 30%, or $1,500,000. [p2] At 9%, that's $135,000. What about State N? Its sales, its payroll, and its property didn't change, and neither did the totals. [n1] [n2] So it's still $108,000. [sum] That's $362,000 in all.

## What the move costs (cost)

```screen
strip 4
# The same income moved from 7% to 9%
stack max=362 Today: $332,000
- @m gray 224 $224,000 ;; State M
- @n gray 108 $108,000 ;; State N
stack max=362 With the team: $362,000
- @m2 gray 119 $119,000 ;; State M
- @n2 gray 108 $108,000 ;; State N
- @p2 green 135 $135,000 ;; State P
eq @e1 $1,500,000 | @e2 × (9% - 7%) | @e3! **= $30,000 more**
strip done 4 @e3 $30,000
--- @wh
strip 4
# Change one fact: State P's rate is 4%
[left 70]
table The same $1,500,000 | Rate | Tax
- @w1 In State M, by throwback | 7% | $105,000
- @w2 In State P | 4% | @w3! 60,000
- (total) @w4 The move would save | | @w5! $45,000
[right]
image deed 1:1 w=340
```

So here's the answer for Corinne. [m] [n] Today, Ardent pays $332,000. [m2] [n2] With the team in State P, State M's part goes down by $105,000. [p2] But State P's new tax is $135,000. So the last cell is 30,000, and it's an increase, so there's no minus sign. And you can check it another way. [e1] It's the same $1,500,000 of income that moved. State M was taxing it at 7%, because of the throwback. [e2] Now State P taxes it at 9%. [e3] That's two points more, or $30,000. [wh] Now change one fact. What if State P's rate were 4%? [w1] State M was getting $105,000 on that income. [w2] What would State P get? [pause 1.5] [w3] Only $60,000. [w4] [w5] So the same move would save $45,000, and Corinne would be right to like it.

## What to take with you (recap)

```screen
# The $600,000 of payroll never mattered
table | State M | State N | State P
- @k What it counts | Only sales | @k2 Sales, payroll, property | @k3 Only sales
- @l The team works there | Until it moves | @l2 No | @l3 After it moves
--- @list
# For any plan that crosses a state line
[left 66]
recap
- @r1 Look at what they do there | @r1b Asking is protected, fixing isn't
- @r2 Look at the kind of tax | @r2b The law blocks only an income tax
- @r3 Follow every sale | @r3b If nobody can tax it, think throwback
- @r4 Pull out the investments | @r4b Each goes to one state
- @r5 Compare the rates | @r5b Here, from 7% to 9%
[right]
image camp 1:1 w=360
```

Did you notice what we never used? The $600,000 of payroll. [k] [k3] State M and State P only count sales. [k2] State N does count payroll, [l] [l2] [l3] but the team never worked there, and the total didn't change. So it isn't in any of these numbers. What mattered was the kind of work. [list] Here's what to take to the next one. [r1] Look at what the people do in the state. [r1b] Asking for orders is protected, and fixing valves isn't. [r2] Look at the kind of tax, [r2b] because the federal law only blocks an income tax. [r3] Follow every sale to where it lands. [r3b] If it lands where nobody can tax it, look for a throwback rule. [r4] Pull out the investments. [r4b] That income goes to one state, and it doesn't get shared. [r5] And at the end, compare the rates, [r5b] because that's what decides if the plan pays.

## Where to go next (outro)

That's one move, three states, and a bill that went up by $30,000. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, a company makes most of its money at the end of the year, but the IRS wants a payment in April. We'll work out how small that payment can be. [date] See you there.
