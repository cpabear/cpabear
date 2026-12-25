---
number: 6.3
title: Inherited property
subtitle: The value at death becomes the basis, with one big exception
bear: lantern
---

## Now, or later? (hook)

```screen
[left 42]
image two-envelopes 4:3 ;; An old bear at a desk by the window, with an envelope in each hand, looking from one to the other
[right]
# When should Ruby get the shares?
table
- @c Otis paid | $20,000
- @w Worth today | $90,000
- @r Ruby will sell for | $95,000
table  | Ruby's gain
- @g If he gives them to her | @g $75,000
- @d If he leaves them to her | @d $5,000
```

Otis bought some Panda stock when he was young. [c] He paid $20,000 for it, [w] and now it's worth $90,000. He wants his granddaughter Ruby to have it. [r] And say that she plans to sell it for $95,000. [g] If he gives it to her today, she'll have a gain of $75,000. [d] If he leaves it to her when he dies, her gain is $5,000. It's the same stock, and the same price. [title] In this video, you'll see what happens to the other $70,000, and which property never gets that deal.

## A new basis at death (up)

```screen
# The $70,000 of growth is never taxed
stack @gift max=95000 A gift: she keeps his basis
- gray 20000 $20,000 ;; Basis
- @g1 green 75000 $75,000 ;; Gain
stack @left max=95000 Left to her: the value at his death
- gray 90000 $90,000 ;; Basis
- @g2 green 5000 $5,000 ;; Gain
```

You know the first one from the last video. [gift] When a gift has gone up in value, the basis comes along with it. Ruby keeps his $20,000, [g1] so she pays the tax on everything that happened since. [left] But property from somebody who died gets a new basis, and it's the fair market value on the date of death. If the shares are worth $90,000 that day, that's Ruby's basis. [g2] All that's left to tax is the $5,000 that they went up after that. So what about the $70,000 that they grew while Otis had them? He never sold, so he never paid. And Ruby starts at $90,000. Nobody pays income tax on it, ever. It's called a step-up in basis.

## It works the other way, too (down)

```screen
# A loss disappears the same way
stack @cost max=50000 Otis paid $50,000 for his Polar stock
- @now gray 30000 $30,000 ;; Worth at his death: Ruby's basis
- @gone (hatch) 20000 $20,000 ;; Nobody deducts it
table If Otis | The $20,000 loss
- @t1 Leaves the stock to Ruby | @t1a Is gone
- @t2 Gives it to her now | @t2a Stays behind, too
- @t3 Sells it himself, now | @t3a Goes on his own return
```

Now here's the part that people forget. [cost] Otis has some Polar stock, too. He paid $50,000 for it, [now] and it's down to $30,000. If he still has it when he dies, Ruby's basis is $30,000. It's a step-down. [gone] And the $20,000 that he lost is never deducted, by anybody. [t1] So if he leaves her this stock, [t1a] the loss is gone. [t2] What if he gives it to her while he's alive? [t2a] That won't save it. You saw why last time. You can't give somebody else your loss. [t3] The simple way to use it is for Otis to sell the stock himself, [t3a] and take the loss on his own return. So with property that's gone up, it can pay to hold on. With property that's gone down, it can pay to sell.

## Always long-term (hold)

```screen
# An inheritance is always long-term
timeline 0..10 pad=110
- @buy 0 March ;; Otis buys
- @die 6 June ;; Otis dies
- @sell 10 August ;; Ruby sells
- @lt span green 0..10 Only five months, and still long-term
text @any It does not matter how long **either of them** had it
```

What about the holding period? This is the easy one. [buy] Say that Otis bought one more stock in March. [die] He dies in June, [sell] and Ruby sells it in August. Put them together, and it's five months. [lt] But the gain, or the loss, is long-term. [any] Property from somebody who died is always long-term, no matter how long anybody had it. For a gift, you had to count the donor's time. Here, you don't count anything.

## A later date (alternate)

```screen
# The executor may pick a later value
timeline 0..6 pad=130
- @d0 0 $90,000 ;; He dies
- @d4 4 $84,000 ;; Ruby gets the shares
- @d6 6 $78,000 ;; Six months later
table  | Ruby's basis
- @no No election | @no $90,000
- @el Election, with the shares still in the estate | @el $78,000
- @ea Election, with the shares given to Ruby in month 4 | @ea $84,000
```

There's one thing that can change that number. [d0] The shares are worth $90,000 when Otis dies. But suppose that the market falls after that. The person who handles his estate, the executor, may be able to choose the alternative valuation date. It's only allowed if it lowers two things: the value of the whole estate, and the estate tax. And it covers everything in the estate. The executor can't pick just the assets that fell. [d6] It means that the property is valued 6 months after death. [no] So with no election, Ruby's basis is still $90,000. [el] With the election, it's $78,000. [d4] But what if she got the shares before that, in month 4? They're valued on the day that they leave the estate, [ea] so her basis is $84,000. It's whichever comes first.

## Income he never reported (ird)

```screen
# No new basis for income he never reported
stack @st max=90000 The shares: her basis is $90,000
- gray 90000 $90,000 ;; The value at his death
stack @ira max=90000 His traditional IRA: her basis is $0
- @inc green 90000 $90,000 ;; Pay that was never taxed, so all of it is income
--- @name
# It's called income in respect of a decedent
table  | Ruby reports
- @i1 A traditional IRA or 401(k) | @i1 All of it, as she takes it out
- @i2 His last paycheck, unpaid | @i2 All of it, when she gets it
- @i3 An installment note | @i3 The rest of his gain, as she collects
```

Now, the big exception. [st] The shares got a new basis. [ira] But Otis also has $90,000 in a traditional IRA. That's pay that he put away before anybody taxed it. If it got a new basis at death, nobody would ever pay tax on it. So it doesn't. [inc] Ruby takes his basis, and here, that's zero. [name] The name for this is income in respect of a decedent. It means income that Otis had coming to him, but never reported. [i1] So as Ruby takes money out of the IRA, she reports all of it, and it's ordinary income, just as it would've been for him. [i2] The same goes for a last paycheck that his employer still owed him, [i3] and for a note from an installment sale. If the estate paid estate tax on any of this, she may get a deduction for that tax. But it doesn't change what goes into her income.

## What does Ruby start with? (try)

```screen
# What is Ruby's basis in each one?
[left 60]
table tight Otis leaves her | His basis | Value at death
- @a Some land | $40,000 | $110,000
- @b Grizzly stock | 25,000 | 15,000
- @c A traditional IRA | 0 | 60,000
[right]
countdown
--- @done
# Two of them get a new basis
table Otis leaves her | Ruby's basis | Taxed, at that value
- @a1 Some land | @a1 $110,000 | @a2 $0
- @b1 Grizzly stock | @b1 15,000 | @b2 0
- @c1 A traditional IRA | @c1 0 | @c2 60,000
```

Let's try it with three things that Otis leaves her. [a] There's some land, [b] some Grizzly stock, [c] and a traditional IRA. What's Ruby's basis in each one? And if she turns all three into cash at those values, what will she be taxed on? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The land steps up to $110,000. [a2] If she sells it for that, there's no gain. [b1] The stock steps down to $15,000, [b2] and there's no loss, either. [c1] And the IRA keeps his basis of zero, [c2] so all $60,000 of it is income.

## A house with two owners (joint)

```screen
# When one spouse dies, does half step up, or all?
text @cab The cabin cost $160,000, and it's worth $400,000 when Otis dies
stack @j max=400000 Joint tenants: her basis is $280,000
- @j1 gray 80000 $80,000 ;; Half the cost
- @j2 green 200000 $200,000 ;; Half the value
stack @cp max=400000 Community property: her basis is $400,000
- @cp1 green 400000 $400,000 ;; All of the value
```

One more. Otis and his wife, Pearl, own a cabin together. [cab] It cost $160,000, and it's worth $400,000 when he dies. What's Pearl's basis now? It depends on how they owned it. [j] Say that they're joint tenants, with a right of survivorship. Then half of the cabin is in his estate, no matter who paid for it, and only that half gets a new basis. [j1] Her own half stays at half of the cost, $80,000. [j2] His half goes to half of the value, $200,000. So she's at $280,000. [cp] But in some states, such as California and Texas, a couple's property can be community property. As long as at least half of it is in his estate, [cp1] both halves get a new basis, even the half that was already hers. So she starts at $400,000.

## All of it on one screen (recap)

```screen
# A gift looks back, and death starts over
table  | A gift | An inheritance
- @r1 Basis | @r1a The donor's | @r1b The value at death
- @r2 A loss inside it | @r2a Can't be passed on | @r2b Gone for good
- @r3 Holding period | @r3a Follows the basis | @r3b Always long-term
- @r4 The exception | @r4a Sold at a loss: use the value | @r4b Income he never reported
```

The exam likes to put these two side by side, so here they are. [r1] What's the basis? [r1a] For a gift, it's usually the donor's. [r1b] For an inheritance, it's the value at death. [r2] What if there's a loss inside it? [r2a] A donor can't pass it on, [r2b] and at death, it's gone for good. [r3] The holding period [r3a] of a gift follows the basis. [r3b] An inheritance is always long-term. [r4] And each one has its exception. [r4a] A gift that went down uses the value on the day of the gift, if it's sold at a loss. [r4b] And income that was never reported gets no new basis at all.

## Your turn (question)

Now you try one from the book. Dana inherits four things from her father, and only one of them gets a new basis. For each one, ask if it's just something that he owned, or if it's income that he never reported. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three of the four are income he never reported
[left 44]
table Her father had | Unreported income?
- @a The shares | No
- @b The 401(k) | Yes
- @c The bonus | Yes
- @d The note | Part of it
[right]
answers
- @ok Shares of stock he held in a... ;; Steps up or down to the value
- @x1 The balance of his traditional... ;; She takes his basis of zero
- @x2 A year-end bonus his employer... ;; Pay that he had earned
- @x3 The unpaid balance of a note... ;; The rest of his gain
```

[a] Start with the shares. They're in a regular brokerage account, so they're just something that he owned. Even if they've gone up, that isn't income until somebody sells. [ok] So Dana's basis is what they were worth when he died. [b] The 401(k) is pay that he put away before tax. [x1] Dana takes his basis, and she reports the income as she takes the money out. [c] He'd earned the bonus, and he just hadn't been paid. [x2] It would've been income to him, so now it's income to her. [d] And the note is from land that he sold on an installment plan. He'd reported some of the gain, but not all of it. [x3] The rest is still waiting, so there's no new basis there, either.

## Where to go next (outro)

So ask when it changed hands, and then ask if there's income in there that nobody ever reported. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with property that was bought, given, and inherited. [next] In the next video, somebody sells a stock at a loss, buys it right back, and finds that the loss has moved. [date] See you there.
