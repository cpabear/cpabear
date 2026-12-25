---
number: 14.4
title: Apportionment: // three factors or one
subtitle: Property, payroll, sales, and a state that asks for less
bear: textbook
links: State and Local Taxation: the chapter, its practice questions, and a simulation
---

## A state that wants less (hook)

```screen
# Why would State A choose this?
cap State A's part of Kodiak's $1,000,000
columns h=400 $
- @h1 The old formula | 700000
- @h2 green The new formula | 500000
```

Kodiak Inc. makes canoes, and this year it made $1,000,000. Its factory is in State A. [h1] Under the old formula, State A would get to tax $700,000 of that. [h2] But it changed to a new one, and now it only gets to tax $500,000. The company's the same, and so is the year. The state just picked a formula that gets it less. Why would a state do that on purpose? [title] In this video, we'll build the old formula one piece at a time, and by the end, you'll see why State A gave it up.

## Things, people, customers (three)

```screen
# Where does a company do its business?
svg h=420
<g data-at="f1"><icon name="factory" x="250" y="10" size="110" /><text x="250" y="180" text-anchor="middle" font-weight="500">Property</text></g>
<g data-at="f2"><icon name="users-round" x="840" y="10" size="110" /><text x="840" y="180" text-anchor="middle" font-weight="500">Payroll</text></g>
<g data-at="f3"><icon name="shopping-cart" x="1430" y="10" size="110" /><text x="1430" y="180" text-anchor="middle" font-weight="500">Sales</text></g>
<g data-at="f4"><text x="250" y="280" text-anchor="middle">In the state</text><path d="M110 308h280" stroke="var(--text)" stroke-width="3" /><text x="250" y="366" text-anchor="middle">Everywhere</text></g>
<g data-at="f4+0.3"><text x="840" y="280" text-anchor="middle">In the state</text><path d="M700 308h280" stroke="var(--text)" stroke-width="3" /><text x="840" y="366" text-anchor="middle">Everywhere</text></g>
<g data-at="f4+0.6"><text x="1430" y="280" text-anchor="middle">In the state</text><path d="M1290 308h280" stroke="var(--text)" stroke-width="3" /><text x="1430" y="366" text-anchor="middle">Everywhere</text></g>
```

You can't really say which state a profit comes from. So the old formula looks at three things that you can count. [f1] Where are the company's things? [f2] Where are its people? [f3] And where are its customers? [f4] For each one, you make a fraction. It's the part that's in this state, over the total everywhere. Then you average the three.

## Property, at what it cost (property)

```screen
[left 42]
image canoe-warehouse 4:3 ;; A bear carrying a canoe over its head, out of a small wooden warehouse beside a lake
[right]
# Kodiak rents a warehouse in State B
list plain
- @q1 Factory in State A, at cost: $3,000,000
- @q2 Warehouse in State B, rent: $125,000
--- @q3
# A year of rent counts 8 times
table Property | State B | Everywhere
- @q4 Factory, at what it cost | - | $3,000,000
- @q5 Warehouse, 8 × $125,000 | $1,000,000 | 1,000,000
- (total) @q6 Total | $1,000,000 | $4,000,000
text @q7 $1,000,000 of $4,000,000 is ==@q7+1.2 25%==
```

Let's do it for State B. In an earlier video, Kodiak only asked for orders there, so State B couldn't tax its income. Now it has a warehouse there, so it can. [q1] Kodiak owns the factory in State A. It paid $3,000,000 for it. [q2] And it rents the warehouse in State B, for $125,000 a year. So how do you compare something that you own with something that you rent? [q3] There are two rules. [q4] What you own counts at what it cost. Don't take off any depreciation. If it buys or sells property during the year, use the average. [q5] What you rent counts at 8 times the rent for a year. That turns a year of rent into something like a price. So the warehouse counts as $1,000,000. [q6] Everywhere, it's $4,000,000. [q7] That makes State B's part 25%.

## Fill in all three (fill)

```screen
# State B's part of each one
svg h=430
<g data-at="p1"><text x="0" y="64" font-weight="500">Property</text></g>
<bar x="360" y="10" width="250" class="green" data-at="p1b" /><bar x="620" y="10" width="740" class="gray" data-at="p1" />
<text data-at="p1b" x="1500" y="64" text-anchor="end" font-weight="500">25%</text>
<g data-at="p2"><text x="0" y="204" font-weight="500">Payroll</text></g>
<bar x="360" y="150" width="150" class="green" data-at="p2b" /><bar x="520" y="150" width="840" class="gray" data-at="p2" />
<text data-at="p2b" x="1500" y="204" text-anchor="end" font-weight="500">15%</text>
<g data-at="p3"><text x="0" y="344" font-weight="500">Sales</text></g>
<bar x="360" y="290" width="500" class="green" data-at="p3b" /><bar x="870" y="290" width="490" class="gray" data-at="p3" />
<text data-at="p3b" x="1500" y="344" text-anchor="end" font-weight="500">50%</text>
eq @p4 (25 + 15 + 50) ÷ 3 | @p4b **= 30%**
```

So here are all three. [p1] We have property, [p1b] at 25%. [p2] Next is payroll. Kodiak pays its people $2,000,000 in all, and $300,000 of that goes to the ones who work in State B. [p2b] That's 15%. [p3] Last is sales. It sold $5,000,000 of canoes, and customers in State B got $2,500,000 of them. [p3b] That's 50%. Watch out for this one. It doesn't matter where the canoes were made, or which state they were shipped from. A sale of goods counts in the state where it's delivered. [p4] Add them up, and divide by 3. [p4b] State B's part is 30%, so it can tax $300,000 of the profit.

## The sale that comes back (throw)

```screen
# If State C can't tax it, the sale goes back
svg h=440
<g data-at="c1"><icon name="factory" x="110" y="60" size="100" /><text x="110" y="216" text-anchor="middle" font-weight="500">State A</text></g>
<road y="74" from="270" to="1400" data-at="c1" />
<g data-at="c1+0.8"><icon name="house" x="1560" y="60" size="100" /><text x="1560" y="216" text-anchor="middle" font-weight="500">State C</text></g>
<text data-at="c1+0.8" x="835" y="30" text-anchor="middle">$500,000 of canoes</text>
<text class="ax" data-at="c2" x="1560" y="264" text-anchor="middle">Protected</text>
<road y="148" from="1400" to="270" class="green" data-at="c3" />
<text data-at="c3" x="835" y="218" text-anchor="middle" style="fill:var(--green-text)" font-weight="500">Thrown back to State A</text>
<g data-at="c4"><text x="0" y="370">Everywhere stays at $5,000,000</text></g>
<g data-at="c5"><text x="0" y="430">Only if State A has this rule</text></g>
```

That rule leaves a gap, though. [c1] Kodiak also ships $500,000 of canoes to State C, where all it does is run ads. [c2] So it's protected there, and State C can't tax its income. If the sale counts in State C, then nobody taxes that part of the profit. [c3] So some states have a rule called throwback. The sale is thrown back to the state that it was shipped from, and it counts there. [c4] The total doesn't change, because the sale was already in it. [c5] And not every state does this, so only use it if the question tells you to.

## Now do State A (try)

```screen
# How does State A get to $700,000?
[left 66]
table State A, with throwback |
- @s1 Property | 75%
- @s2 Payroll | 85%
- @s3 Sales delivered in State A | $2,000,000
- @s4 Sales delivered in State B | $2,500,000
- @s5 Sales delivered in State C | $500,000
[right]
countdown
```

Your turn. Do the same thing for State A, under the old formula. You saw the answer at the start, $700,000. Now see if you can build it. State A does have the throwback rule. [s1] Its property is 75%, [s2] and its payroll is 85%. [s3] For sales, Kodiak delivered $2,000,000 in State A, [s4] $2,500,000 in State B, [s5] and $500,000 in State C. How do those get you to $700,000 of the profit? [stop] Stop the video here, and work it out. [pause 8]

## It all adds up (both)

```screen
# Together, they tax all of it once
table | State A | State B
- @a0 Property | 75% | 25%
- Payroll | 85% | 15%
- (hl@a1+1) @a1 Sales, with throwback | 50% | 50%
- (total) @a2 Average | @a2 70% | 30%
- @a3 Part of the $1,000,000 | $700,000 | $300,000
```

[a0] You already had property and payroll. [a1] For sales, start with the $2,000,000 in State A, and add the $500,000 that comes back from State C. That's $2,500,000 out of $5,000,000, so it's 50%. The State B sales stay in State B, because it can tax Kodiak. [a2] The average is 70%, [a3] so State A gets $700,000. Now look at State B. It gets 30%, and together that's 100%. If you forgot the throwback, State A would only get 66.7%, and more than $33,000 of profit would slip through.

## Count sales twice, or only sales (weights)

```screen
# The more sales count, the less State A gets
svg h=420
<g data-at="v1"><text x="0" y="64" font-weight="500">Equal</text><text x="1400" y="64" font-weight="500">A 70%</text><text x="1680" y="64" text-anchor="end" class="ax">B 30%</text></g>
<bar x="360" y="10" width="700" class="green" data-at="v1" /><bar x="1070" y="10" width="290" class="gray" data-at="v1" />
<g data-at="v2"><text x="0" y="204" font-weight="500">Sales twice</text><text x="1400" y="204" font-weight="500">A 65%</text><text x="1680" y="204" text-anchor="end" class="ax">B 35%</text></g>
<bar x="360" y="150" width="650" class="green" data-at="v2" /><bar x="1020" y="150" width="340" class="gray" data-at="v2" />
<g data-at="v3"><text x="0" y="344" font-weight="500">Sales only</text><text x="1400" y="344" font-weight="500">A 50%</text><text x="1680" y="344" text-anchor="end" class="ax">B 50%</text></g>
<bar x="360" y="290" width="500" class="green" data-at="v3" /><bar x="870" y="290" width="490" class="gray" data-at="v3" />
text @v5 With sales only, ==@v5+1.2 a bigger factory doesn't add to the tax==
```

That's the old formula, and most states have moved away from it. [v1] We just did this one, where each part counts the same. [v2] Some states count sales twice. So you add property, payroll, sales, and sales again, and you divide by 4. State A goes down to 65%. [v3] And a lot of states now use only the sales. State A goes down to 50%. So why would it want that? Think about it as Kodiak. Under the old formula, if it builds a second factory in State A, or hires more people there, State A taxes more of its profit. [v5] With sales only, it doesn't. So State A gives up some tax, and it hopes to get more factories and jobs.

## The rest of the return (rest)

```screen
# The formula is one step out of five
table tight Kodiak in State A |
- @j1 Federal taxable income | $990,000
- @j2 Add back state income taxes | 50,000
- @j3 Take out U.S. bond interest | (10,000)
- @j4 Take out other bond interest, not business | (30,000)
- (total) @j5 Business income | $1,000,000
- @j6 State A's 50% | $500,000
- @j7 Add the other bond interest, all of it | 30,000
- (total) (double) @j8 State A taxable income | $530,000
```

One more thing. Where does that $1,000,000 come from? [j1] You start with federal taxable income. Then you fix a few things. [j2] You add back the state income taxes that you deducted. [j3] You take out interest on U.S. bonds. [j4] And you take out anything that isn't business income. Here, that's interest on some other bonds that it holds as an investment. [j5] What's left is the business income, [j6] and that's what you use the formula on. State A only counts sales now, so it's 50%. [j7] Then, at the end, you add back anything that belongs to this one state. Kodiak's head office is in State A, so all of that interest is taxed there. [j8] State A taxes $530,000.

## All of it on one screen (recap)

```screen
# Splitting a profit between states
recap
- @r1 Property | @r1b At cost, and rent times 8
- @r2 Payroll | @r2b Where the people work
- @r3 Sales of goods | @r3b Where they are delivered
- @r4 Throwback | @r4b When that state can't tax you
- @r5 The weights | @r5b Read which formula it is
```

Here's the whole formula. [r1] For property, [r1b] use the cost, and count rent at 8 times a year. [r2] For payroll, [r2b] ask where the people work. [r3] For sales of goods, [r3b] ask where they're delivered. [r4] Throw a sale back [r4b] if that other state can't tax you, and the question gives you the rule. [r5] And check the weights, [r5b] because every state picks its own.

## Your turn (question)

Now you try one from the book. You only need one of the three factors, the one for property. Polar owns some of its property, and rents the rest. Be careful, because you won't need every line of the table. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Cost for what it owns, and 8 times the rent
[left 60]
table | State X | Everywhere
- @n1 Owned, at cost | $2,000,000 | $6,000,000
- @n2 Rent, times 8 | 800,000 | 2,000,000
- (total) @n3 Total | $2,800,000 | $8,000,000
[right]
answers
- @x1 33.3% ;; Leaves out the rent
- @x2 33.6% ;; Doesn't use the 8
- @ok 35.0%
- @x3 40.0% ;; Uses net book value
```

Start with what Polar owns, at what it cost. [n1] That's $2,000,000 in State X, out of $6,000,000. [n2] Then take 8 times the rent, and that's $800,000 out of $2,000,000. [n3] Add them up, and you get $2,800,000 out of $8,000,000. [ok] That's 35%. [x1] If you got 33.3%, you left out the rented property. [x2] 33.6% adds the rent, but only one year of it. [x3] And 40% uses net book value, after depreciation. That was the line that you didn't need.

## The end of the series (outro)

And that's the last video in the REG series. We started with who's allowed to talk to the IRS for a client, and we've ended with a whole company's tax return in another state. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you do this for a company in a few states. [date] If there's a topic that you're still not sure about, go back to its video, and then do its questions. Good luck on the exam.
