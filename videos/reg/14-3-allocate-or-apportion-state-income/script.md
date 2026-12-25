---
number: 14.3
title: Business or nonbusiness income: // apportion or allocate
subtitle: What every state shares, and what goes to one state
bear: birthday-cake
---

## Two sales (hook)

```screen
# Which state gets to tax each gain?
svg h=430
<g data-at="h1"><icon name="factory" x="300" y="20" size="130" /><text x="300" y="220" text-anchor="middle" font-weight="500">Old factory, in State B</text></g>
<g data-at="h1b"><text x="300" y="300" text-anchor="middle" style="font-size:64px" font-weight="500">$400,000</text><text class="ax" x="300" y="360" text-anchor="middle">Gain</text></g>
<g data-at="h2"><icon name="trees" x="1260" y="20" size="130" /><text x="1260" y="220" text-anchor="middle" font-weight="500">Empty land, in State C</text></g>
<g data-at="h2b"><text x="1260" y="300" text-anchor="middle" style="font-size:64px" font-weight="500">$400,000</text><text class="ax" x="1260" y="360" text-anchor="middle">Gain</text></g>
```

Panda Industries makes bikes, and this year it sold two pieces of property. [h1] The first is an old factory in State B, [h1b] and it made a gain of $400,000. [h2] The second is some empty land in State C that it had bought as an investment. [h2b] It made $400,000 on that, too. Now, State C gets to tax the whole gain on the land. So State B gets the whole gain on the factory, right? No. State B only gets a piece of it, and Panda's other states get the rest. [title] In this video, you'll see why, and how to sort any income that a company has when it works in more than one state.

## One bike, three states (why)

```screen
# Where did the profit on this bike come from?
svg h=560
<road y="75" from="190" to="750" data-at="b2" />
<road y="75" from="930" to="1480" data-at="b3" />
<g data-at="b1"><icon name="pencil-ruler" x="90" y="30" size="90" /><text x="90" y="176" text-anchor="middle" font-weight="500">Designed</text><text class="ax" x="90" y="224" text-anchor="middle">State A</text></g>
<g data-at="b2"><icon name="wrench" x="840" y="30" size="90" /><text x="840" y="176" text-anchor="middle" font-weight="500">Built</text><text class="ax" x="840" y="224" text-anchor="middle">State B</text></g>
<g data-at="b3"><icon name="bike" x="1580" y="30" size="90" class="green" /><text x="1580" y="176" text-anchor="middle" font-weight="500">Sold</text><text class="ax" x="1580" y="224" text-anchor="middle">State C</text></g>
<g data-at="b4"><text x="0" y="370" font-weight="500">All of its bike profit: $2,000,000</text></g>
<bar x="0" y="410" width="840" class="green" data-at="b5" /><bar x="850" y="410" width="415" class="green" data-at="b5+0.4" /><bar x="1275" y="410" width="405" class="green" data-at="b5+0.8" />
<g data-at="b5+0.6"><text class="ax" x="0" y="536">State A 50%</text><text class="ax" x="850" y="536">State B 25%</text><text class="ax" x="1275" y="536">State C 25%</text></g>
```

Let's start with the bikes. [b1] Panda's head office is in State A, and that's where it designs them. [b2] It builds them in State B, [b3] and it sells a lot of them in State C. So where does the profit come from? You can't say. It took all three. [b4] So you put all of the profit together, [b5] and you split it with a formula. That's called apportionment. How the formula works is the next video. For now, I'll just give you the shares: 50% for State A, and 25% each for the other two.

## One place, one state (one)

```screen
# Some income comes from just one place
[left 44]
image apartment-building 4:3 ;; A small apartment building with a bear at every window, on a quiet street, far from any factory
[right]
table | What it means
- @n1 ap==@n1+1.2 portion== | Every state gets a portion
- @n2 al==@n2+1.2 locate== | One state gets it all
```

But not everything is like the bikes. Panda also owns an apartment building in State B, as an investment. It has nothing to do with bikes. You know just where that rent comes from, and there's no reason to share it. So the whole thing goes to one state, and that's called allocation. The two words sound a lot alike, but look inside them. [n1] In apportion, there's a portion. Every state gets one. [n2] In allocate, there's locate. You find the one state where it belongs.

## Is it part of the business? (test)

```screen
# Two ways to be business income
flow
- @t1 Is it from what the company does every day? | Yes > @t1a Apportion it
- @t2 If not, was the property used in the business? | Yes > @t2a Apportion it
- @t3 (end) It is nonbusiness income, so allocate it
--- @t4
# It is about how it was used
table | What it is | So
- @t5 Gain on the factory | Used to make bikes | Apportion
- @t6 Rent, for a bike company | An investment | Allocate
- @t7 Rent, for a landlord | ==@t7+2.5 Its business== | Apportion
```

So how do you know which one it is? You ask two questions. [t1] First, is this what the company does every day? Selling bikes is, [t1a] so that's business income. [t2] If it isn't, did the income come from property that the company used in its business? [t2a] Then it's still business income. [t3] If it's no to both, it's nonbusiness income, and you allocate it. [t4] Now look at the factory. Panda doesn't sell factories every day. This might be the only one it ever sells. [t5] But it made bikes there for years, so the gain is business income, and all of the states share it. That's the trap. It doesn't matter that the sale was unusual, and it doesn't matter where the factory is. What matters is how Panda used it. [t6] It's the same with rent. For Panda, the apartments are just an investment. [t7] But if Panda were a landlord, collecting rent would be what it does every day, and all of its states would share it.

## Which one state? (where)

```screen
# Land stays put, and money goes home
svg h=520
<g data-at="w1"><icon name="building" x="110" y="20" size="90" /><text x="110" y="166" text-anchor="middle" font-weight="500">Apartments</text></g>
<g data-at="w2"><icon name="trees" x="110" y="290" size="90" /><text x="110" y="436" text-anchor="middle" font-weight="500">Empty land</text></g>
<road y="65" from="260" to="560" data-at="w1b" /><road y="335" from="260" to="560" data-at="w2b" />
<g data-at="w1b"><text x="600" y="58" font-weight="500">State B</text><text class="ax" x="600" y="104">Where it sits</text></g>
<g data-at="w2b"><text x="600" y="328" font-weight="500">State C</text><text class="ax" x="600" y="374">Where it sits</text></g>
<g data-at="w3"><icon name="scroll-text" x="1010" y="20" size="90" /><text x="1010" y="166" text-anchor="middle" font-weight="500">Bond interest</text></g>
<g data-at="w4"><icon name="chart-line" x="1010" y="290" size="90" /><text x="1010" y="436" text-anchor="middle" font-weight="500">Dividends</text></g>
<road y="65" from="1170" to="1400" data-at="w3b" /><road y="335" from="1170" to="1400" data-at="w3b+0.6" />
<g data-at="w3b"><text x="1440" y="58" font-weight="500">State A</text><text class="ax" x="1440" y="104">Head office</text></g>
<g data-at="w3b+0.6"><text x="1440" y="328" font-weight="500">State A</text><text class="ax" x="1440" y="374">Head office</text></g>
```

Once you know that something is nonbusiness, you need to find its state. Land and buildings are easy. [w1] The rent from the apartments [w1b] goes to State B, because the building's there. [w2] The gain on the empty land [w2b] goes to State C, where the land is. But you can't point to interest on a map, [w3] or [w4] dividends on stock. So those go home, to the state where the company is run from. [w3b] That's called its commercial domicile, and for Panda, it's State A. Remember, this is only for investments that aren't part of the business.

## Your turn to sort (try)

```screen
# How much does State B tax? Its share is 25%
[left 66]
table tight Panda's income |
- @y1 Bike profit | $2,000,000
- @y2 Gain on the factory in State B | $400,000
- @y3 Gain on the land in State C | $400,000
- @y4 Apartment rent in State B | $100,000
- @y5 Interest on bonds it holds to invest | $40,000
[right]
countdown
```

Now let's do the whole year. [y1] Panda has its bike profit, [y2] the gain on the factory, [y3] and the gain on the land. [y4] It has the rent from the apartments, [y5] and some interest on bonds that it holds as an investment. State B's share under the formula is 25%. Sort each line first. Is it shared, or does it go to one state? Then, how much of this does State B get to tax? [stop] Stop the video here, and work it out. [pause 8]

## State B's part (sum)

```screen
# State B gets a share, and all of the rent
table tight | Shared | A | B | C
- @z1 Bikes and factory | $2,400,000 | @z2 $1,200,000 | @z2b $600,000 | @z2c $600,000
- @z3 Apartment rent | | | $100,000 |
- @z4 Land | | | | $400,000
- @z5 Bond interest | | $40,000 | |
- (total) @z6 Taxed by each | | $1,240,000 | @z6 ==@z7 $700,000== | $1,000,000
text @z8 Altogether, $2,940,000, and every dollar is taxed once
```

Two of these are business income: [z1] the bikes, and the factory. Together, that's $2,400,000. [z2] State A's share is half, [z2b] and State B's is 25%, or $600,000. [z2c] State C's is the same. [z3] Then you allocate the rest. The rent goes to State B. [z4] The land goes to State C, [z5] and the interest goes to State A. [z6] So State B taxes $600,000 and $100,000, [z7] and that's $700,000. If you gave State B the whole gain on the factory, you'd have $1,000,000. And if you took 25% of everything, you'd have $735,000. [z8] Now add up the three states. It comes to $2,940,000, which is all of Panda's income. When every state follows the same rules, nothing gets taxed twice, and nothing gets missed.

## All of it on one screen (recap)

```screen
# Share it, or find its state
recap
- @r1 What the company does every day | @r1b Apportion
- @r2 Property it used in the business | @r2b Apportion
- @r3 Investment land and buildings | @r3b Allocate to where they are
- @r4 Investment interest and dividends | @r4b Allocate to the home state
```

Here's what to remember. [r1] Income from what the company does every day [r1b] is shared by the formula. [r2] So is a gain on property that it used in the business, [r2b] even if the sale was unusual. [r3] Rent and gains on investment real estate [r3b] go to the state where it is. [r4] And investment interest and dividends [r4b] go to the state that the company's run from.

## Your turn (question)

Now you try one from the book. Grizzly makes equipment, and it has four kinds of income. Only one of them is shared by a formula. Don't go by the name of the income. Ask where it came from. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of them comes from its customers
answers
- @ok Interest on installment sales to its customers
- @x1 Rent from an apartment building held as an investment ;; To the state where the building is
- @x2 Dividends on a stock portfolio unrelated to its business ;; To its home state
- @x3 Gain on the sale of land it held only as an investment ;; To the state where the land is
```

It's the interest on installment sales. [ok] You might've sent it to the home state, because it's interest. But this isn't from an investment. Grizzly's own customers are paying for its equipment over time, and that's a normal part of its business. [x1] The apartment building is just like Panda's. It goes to the state where the building is. [x2] The dividends don't have anything to do with the business, so they go home. [x3] And the land was only an investment, so that gain stays with the land.

## Where to go next (outro)

So before you use any formula, ask if the income is part of the business. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll build the formula, and you'll see why a state might choose one that gets it less tax. [date] See you there.
