---
number: 10.7
title: Contributed land: three ways // its old gain comes back
subtitle: One deed starts two clocks
bear: flag
links: Tax Planning for Partnerships: the chapter, its practice questions, and a simulation
---

## Ten months later (hook)

```screen
[left 44]
image deed 1:1 w=430
[right]
# How can Leo owe tax on $60,000?
table Leo and Cedar Partners | Amount
- @a His basis in the land | $120,000
- @b What the land is worth | $300,000
- @c Cash back, 10 months later | $100,000
- (hl@d) @d Taxed | $60,000
```

Leo has a new project. He and two friends are building a campground, and it's called Cedar Partners. On March 1, 2026, he puts in some land. [a] His basis in it is $120,000, [b] and it's worth $300,000. There's no tax, because he's just putting property into a partnership. Ten months later, [c] Cedar pays him $100,000 in cash. That's less than his basis, so he figures that it's tax free, too. [d] But he owes tax on $60,000. [title] In this video, we'll see why. That land has some old gain in it, and there are three ways that it can come back to him.

## Two clocks (clocks)

```screen
# The old gain goes in with the land
[left 70]
table March 1, 2026 | Puts in | Gets
- @p1 Leo | Land worth $300,000 | 1/3 of Cedar
- @p2 Hank | $300,000 of cash | 1/3 of Cedar
- @p3 Mira | $300,000 of cash | 1/3 of Cedar
stack @s max=300000 Leo's land
- @s1 gray 120000 $120,000 ;; His basis
- @s2 green 180000 $180,000 ;; Old gain
small @wait Tax put off, not forgiven
[right]
image three-folders 1:1 w=340
--- @d
# The deed starts two clocks
svg h=430
<text x="0" y="40">Two years: cash that comes back to him</text>
<bar x="0" y="62" width="446" class="green" data-at="c1" />
<text x="0" y="200">Seven years: property that goes out</text>
<bar x="0" y="222" width="1560" class="gray" data-at="c2" />
<line x1="0" y1="334" x2="1560" y2="334" stroke="var(--text)" stroke-width="3" />
<line x1="2" y1="320" x2="2" y2="348" stroke="var(--text)" stroke-width="3" />
<line x1="446" y1="320" x2="446" y2="348" stroke="var(--text)" stroke-width="3" />
<line x1="1558" y1="320" x2="1558" y2="348" stroke="var(--text)" stroke-width="3" />
<text x="0" y="408" data-at="d">March 2026</text>
<text x="446" y="408" text-anchor="middle" data-at="t2">March 2028</text>
<text x="1560" y="408" text-anchor="end" data-at="t7">March 2033</text>
```

There are three partners. [p1] Leo puts in the land, [p2] Hank puts in cash, [p3] and so does Mira. They each own a third, and they share everything equally. Now look at that land. [s] [s1] $120,000 of it is Leo's own basis. [s2] The other $180,000 is gain that he hasn't been taxed on. [wait] In REG, you saw that it isn't forgiven. It goes in with the land, and it's still his. What the tax law worries about is that he'll find a way to cash out without paying. So on the day of the deed, [d] two clocks start. [c1] One runs for two years, [t2] and it watches for cash that comes back to him. [c2] The other one runs for seven years, [t7] and it watches for property that goes out. And one of the three ways has no clock at all. Let's start with that one.

## Way one: Cedar sells the land (sale)

```screen
# The old gain goes to Leo, and only Leo
table Sold for $360,000 | Leo | Hank | Mira
- @a Old gain | $180,000 | @a2 $0 | $0
- @b Gain since March 1, 2026 | 20,000 | 20,000 | 20,000
- (total) @c Total | $200,000 | $20,000 | $20,000
small @d $360,000 - $120,000 = $240,000 of gain, and ==@no not $80,000 each==
```

The first way is a sale. Say that Cedar sells the land for $360,000. [d] Its basis is still $120,000, so there's $240,000 of gain. Is that $80,000 each? [no] No. [a] The first $180,000 was there before Cedar ever owned the land, so it all goes to Leo. [a2] Hank and Mira get none of it. [b] What's left is the $60,000 since then, and they split that three ways. [c] So Leo reports $200,000, and the other two report $20,000 each. And it doesn't matter if that's next year, or in twenty years. The old gain goes to the one who brought it in.

## What if the land goes down? (down)

```screen
# Who gets the $150,000 of gain?
table Sold for $270,000 | Leo | Hank | Mira
- @a What should happen | $170,000 | @a2 ($10,000) | ($10,000)
- @b The traditional method | $150,000 | @b2 $0 | $0
- @c The remedial method | $170,000 | @c2 ($10,000) | ($10,000)
--- @l
# What if the land starts with a loss?
[left 68]
table Basis $120,000, worth $90,000 | The $30,000 loss
- @l1 Leo puts the land in | His alone, when Cedar sells
- (hl@l3) @l2 Leo sells the land, and puts in cash | @l3 His now
[right]
image ski-factory 1:1 w=360
```

Now, what if the land goes down? Cedar sells it for $270,000. That's $30,000 less than the day it went in, so each partner lost $10,000. [a] Leo should have his $180,000, less $10,000, [a2] and Hank and Mira should each have a loss. But for tax, there's just one number, a gain of $150,000. [b] Under the traditional method, you can only hand out what's really there. So Leo gets $150,000, [b2] and the others get nothing. It's called the ceiling rule. [c] Under the remedial method, Cedar makes up the difference on paper. [c2] The others get their losses, and Leo gets the extra gain. So agree on the method before anybody signs. [l] And what if Leo's land had been worth less than his basis on day one? [l1] That loss would be his alone, and he'd have to wait for Cedar to sell. [l2] So he'd usually do better to sell the land himself, to somebody who isn't related to him, [l3] and take the loss now.

## Way two: cash within two years (cash)

```screen
# Cash too soon looks like a sale
text @ds A ==@ds+0.4 disguised sale==
eq @e $100,000 | @e1 ÷ $300,000 | @e2 **= 1/3 of the land, sold**
table @tb Leo gets $100,000 of cash | In 10 months | In 26 months
- @a Cash | $100,000 | @a2 $100,000
- @b Basis he can use | (40,000) | @b2 (100,000)
- (total) @c Taxed | $60,000 | @c2 $0
small @n After 26 months, his basis in Cedar falls from $120,000 to $20,000
--- @pre
# Two years is only a presumption
[left 68]
table The payment | Is it part of a sale?
- @pre2 Agreed on day one, paid in month 26 | It still can be
- @flow His share of ordinary cash flow | Usually not
[right]
image shareholders 1:1 w=360
```

The second way is the one from the start. If a partner puts in property, and cash comes back within two years, the law presumes that it was really a sale. It's called [ds] a disguised sale. [e] Cedar paid Leo $100,000, [e1] and the land was worth $300,000, [e2] so he sold a third of it. [tb] [a] That's the price, [b] less a third of his basis, which is $40,000. [c] And that's the $60,000. The other two thirds just went in, like before. What if he'd waited? [a2] After two years, the law presumes the opposite, that it's a normal distribution. [b2] Then the cash comes out of his whole basis, [c2] and there's nothing to tax. [n] He's just left with less basis. [pre] But either way, it's only a presumption. [pre2] If they'd agreed on day one to pay him in month 26, that could still be a sale. [flow] And ordinary payments, like his share of the campground's cash flow, usually don't count.

## Way three: the land moves (moves)

```screen
# Hank gets the land, and Leo gets the tax
svg h=250
<icon name="user-round" x="110" y="56" size="110" />
<text x="110" y="222" text-anchor="middle" font-weight="500">Leo</text>
<icon name="tent-tree" x="840" y="56" size="120" />
<text x="840" y="222" text-anchor="middle" font-weight="500">Cedar</text>
<icon name="user-round" x="1570" y="56" size="110" />
<text x="1570" y="222" text-anchor="middle" font-weight="500">Hank</text>
<arrow x="240" y="22" width="470" class="gray" data-at="in" text="The land, 2026" />
<arrow x="970" y="22" width="470" class="green" data-at="out" text="The land, 2030" />
table @tb In 2030 | What happens
- @a Hank gets the land | No tax for him
- @b Leo gets nothing | @b2 He's taxed on $180,000
- @n After seven years | This rule is gone
```

The third way is about property, and the clock is seven years. There are two versions. Here's the first. In 2026, [in] Leo put in the land. [out] In 2030, Cedar gives that land to Hank. In the video on distributions, property could come out with no tax for anybody. [tb] [a] And Hank doesn't owe anything. [b] But Leo does. It's as if Cedar had sold the land for what it's worth. As long as that's still $300,000 or more, [b2] all $180,000 comes back to him. He didn't get a dollar. So before he signs, he should ask for a say in who gets the land. [n] If they wait until after March 1, 2033, this rule doesn't apply.

## Your turn with the second version (try)

```screen
[left 60]
# What is Leo's gain on the cabin?
table In 2030, Cedar still has the land | Amount
- @a The cabin, at its value | $190,000
- @b Leo's basis in Cedar | $120,000
- @c Old gain in the land | $180,000
- @e What he's taxed on | ?
small @d The smaller of: value over basis, or the old gain
[right]
countdown
image empty-lot 1:1 w=280
```

In the second version, the land stays with Cedar, and Leo gets other property. [a] Say that in 2030, Cedar gives him a cabin that it built, worth $190,000. If that were free, he'd have traded his land for a cabin with no tax. So he's taxed on [d] the smaller of two numbers. The first is how much the cabin is worth over his basis in Cedar. [b] Say that's still $120,000. [c] The second is his old gain, $180,000. [e] How much is he taxed on? [stop] Stop the video here, and work it out. [pause 8]

## The smaller one (solved)

```screen
# He's taxed on the smaller number
[left 70]
table If the cabin is worth | $190,000 | $400,000
- @a More than his basis by | $70,000 | @f $280,000
- @b Old gain in the land | $180,000 | @g $180,000
- (total) @c Taxed | $70,000 | @h $180,000
small @w $180,000 - $70,000 = $110,000 is still waiting in the land
[right]
image safe 1:1 w=340
```

[a] The cabin is worth $70,000 more than his basis. [b] His old gain is $180,000. [c] So he's taxed on $70,000. [w] The other $110,000 of old gain is still waiting in the land. What if the cabin were worth more, say $400,000? [f] Now it's $280,000 over his basis. [g] But there's only $180,000 of old gain in that land, [h] and this rule can't tax more than that. And notice the words "other property." That's what this rule is about. Keep them in mind for the question.

## Ask for the date first (recap)

```screen
# Where the old gain can come back
[left 68]
table What happens | How long to watch
- @r1 Cedar sells the land | @r1b No time limit
- @r2 Cash comes back to Leo | @r2b 2 years
- @r3 The land goes to another partner | @r3b 7 years
- @r4 Leo gets other property | @r4b 7 years
[right]
image partnership-basis-stepup 1:1 w=360
```

So write down the date of the deed. [r1] If the partnership sells the land, [r1b] the old gain goes to the one who put it in, whenever that is. [r2] If cash comes back to him [r2b] in the first two years, it looks like a sale. [r3] If the land goes to another partner, [r3b] or [r4] he gets other property while the land's still there, [r4b] it's seven years.

## One from the book (question)

Here's one from the book. It's four distributions, and only one of them is taxed. For each one, ask what moved, and who got it. [stop] Stop the video here, and pick one. [pause 8]

## The answer (answer)

```screen
# Alex gets something else, too soon
[left 48]
table The equipment, to Alex | Amount
- @a Value | $90,000
- @b His basis | (40,000)
- (total) @c Over his basis | $50,000
- @d Old gain in the land | $60,000
[right]
answers
- @x1 Bruin distributes the land back to Alex ;; His own land
- @x2 Bruin distributes $30,000 of cash to Alex ;; Less than his basis
- @x3 Bruin distributes the equipment to Dana, another partner ;; Never his property
- @ok Bruin distributes the equipment to Alex
```

It's the equipment, [ok] when it goes to Alex. The land went in during 2022, and this is 2026, so the seven years are still running. Bruin still has the land, and Alex gets other property. [a] The equipment's worth $90,000, [b] and his basis is $40,000. [c] That's $50,000 over. [d] His old gain is $60,000, so he's taxed on the smaller one, $50,000. Now the others. [x1] Getting his own land back isn't getting other property. [x2] The cash is less than his basis, and it's been more than two years. [x3] And the seven-year rule for other partners is about the land that he put in. Bruin bought that equipment, so Dana can have it.

## Where to go next (outro)

So before a client signs over a deed, tell them about the next seven years. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about one piece of land, and three things to do with it. [next] In the next video, Mira runs the campground, and Cedar wants to pay her for it. There are four ways to do that, and each one lands differently on her return. [date] See you there.
