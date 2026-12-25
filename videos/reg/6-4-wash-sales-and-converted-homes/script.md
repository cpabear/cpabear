---
number: 6.4
title: Wash sales and homes // turned into rentals
subtitle: Two losses that cannot go where you'd expect
bear: camera
---

## A loss that goes nowhere (hook)

```screen
# Can Nell deduct a $4,000 loss?
table 100 shares of Koala Inc. | Amount
- @b Bought two years ago | $9,000
- @s Sold on December 15 | $5,000
- @r Bought back on January 5 | $5,400
list plain
- @q She has the same 100 shares again
- @n! **No loss this year**
```

It's December, and Nell wants a deduction. [b] Two years ago, she paid $9,000 for 100 shares of Koala Inc. [s] They're down, so she sells them on December 15 for $5,000. That's a $4,000 loss. [r] Three weeks later, she buys 100 shares right back. [q] So now she has the same 100 shares as before, and a nice loss for her tax return. Does it work? [n] It doesn't. She can't deduct any of it this year. [title] In this video, you'll see where that loss goes. Then we'll follow Nell's house, which has a loss of its own that she can't take.

## Thirty days each way (window)

```screen
# The window runs 30 days each way
timeline 0..60 pad=130
- @s 30 December 15 ;; Sold at a loss
- @b 51 ^ January 5 ;; Bought back
- @from 0 November 15
- @to 60 January 14
- @from span green 0..60 A purchase in here makes it a wash sale
text @year The end of the year does not matter
--- @scope
# It only catches losses on securities
table  | Wash sale?
- @same A loss on stock, bonds, or other securities | @same Yes
- @opt A loss, when she buys an option on the stock | @opt Yes
- @gain A sale at a gain | @gain No
- @btc Bitcoin, sold at a loss | @btc No
```

Think about what really changed. [s] Nell sold on December 15, [b] and by January 5, she was right back where she started. She never really let go of Koala. So the law calls it a wash sale, and it doesn't allow the loss. [from] The test is a window. It goes back 30 days before the sale, [to] and 30 days after it. If she buys the same stock anywhere in there, or anything that's substantially identical, it's a wash sale. So buying first doesn't help her. [year] And it doesn't care about the end of the year, either. [scope] So what does it cover? [same] Stocks, bonds, and other securities. [opt] An option to buy the same stock counts, too, just like the stock. But another company's stock usually doesn't. [gain] But it's only for losses. If she'd sold at a gain, she'd owe the tax, no matter what she bought. [btc] And under the law today, it doesn't reach Bitcoin, because that isn't a security.

## Where the loss goes (carry)

```screen
# The loss moves into the new shares
stack @new max=9400 Basis of the new shares: $9,400
- @p gray 5400 $5,400 ;; What she paid for them
- @l green 4000 $4,000 ;; The loss she couldn't take
text @hold Her two years come along, too
--- @june
# She gets it back when she sells for good
[left 50]
table On her returns | Gain
- @t1 The December sale | $0
- @t2 June: $10,000 - $9,400 | 600
- (total) @t3 Taxed | $600
[right]
table In her bank account | Amount
- @c1 She paid, both times | ($14,400)
- @c2 She got, both times | 15,000
- (total) @c3 Kept | $600
```

So where does the loss go? [new] It goes into the new shares. [p] Nell paid $5,400 for them. [l] Add the $4,000 that she couldn't deduct, and her basis is $9,400. [hold] The holding period moves over, too. Her two years with the old shares count, so the new ones are long-term from the first day. [june] Now watch what that does. In June, Koala goes up, and she sells the shares for $10,000. This time, she doesn't buy them back. [t1] On her tax returns, the sale in December gave her nothing. [t2] In June, it's $10,000 less $9,400, [t3] so she's taxed on $600. Is that fair? Check it against her bank account. [c1] She paid out $9,000, and then $5,400. [c2] She got $5,000, and then $10,000. [c3] She's ahead by $600. So the loss was never gone. It just had to wait until she was really out.

## If she buys back fewer (partial)

```screen
# Only the shares she replaced are caught
stack @loss max=4000 The $4,000 loss: $40 a share
- @w (hatch) 1000 $1,000 ;; 25 bought back
- @ok green 3000 $3,000 ;; 75 not replaced: she deducts this
table The 25 new shares | Basis
- @c 25 shares at $54 | $1,350
- @d The loss on 25 shares | 1,000
- (total) @t Basis | $2,350
```

What if she only buys back some of them? Say that she sells all 100, but in January, she buys just 25. Go share by share. [loss] She lost $4,000 on 100 shares, so that's $40 a share. [w] She replaced 25 of them, so the loss on those 25 isn't allowed. That's $1,000. [ok] She really did let go of the other 75, so she deducts $3,000 this year. [c] The 25 new shares cost her $1,350. [d] Add their $1,000, [t] and her basis is $2,350.

## The one that's gone for good (ira)

```screen
# It matters who buys them back
table If the buyer is | This year | Later
- @a Nell | @a No loss | @a It's in her new shares
- @b Her IRA | @b No loss | @b! **It's gone for good**
```

Could somebody else buy them for her? If her husband does it, it's still a wash sale. And if her IRA does it, that's even worse. [a] When Nell buys the shares in her own account, the loss waits in their basis. [b] But the IRS has ruled that when her IRA buys them, the loss isn't added to anything. She doesn't get it now, and she won't get it later. So that's the one to watch for.

## A house that lost value (home)

```screen
[left 44]
image house-keys 4:3 ;; A bear with a suitcase on the porch of a small house, handing the keys to a young family of bears moving in
[right]
# Nell's home becomes a rental
table The house, without the land | Amount
- @c What she paid | $280,000
- @v Worth when she moves out | $220,000
- @f Lost while she lived there | $60,000
--- @dep
# She depreciates the lower number
eq @e1 ==$220,000== ÷ 27.5 years | @e2 **= $8,000 a year**
note @why Not the $280,000 that she paid ;; That would let her deduct what she lost while she lived there
```

Now, the house. [c] Nell paid $280,000 for it, not counting the land. She lives there for years, and then she moves away, and she rents it out. [v] By then, it's worth only $220,000. [f] So it lost $60,000 while it was her home. That's a personal loss, and you can't deduct a personal loss. Once the house is a rental, though, she gets depreciation, and she can deduct a loss when she sells. So the law has to keep that $60,000 out. [dep] It does it with the basis. For depreciation, she uses the lower of what she paid, or what it was worth on the day that it became a rental. [e1] That's $220,000. A rental house goes over 27.5 years, [e2] so a full year is $8,000. [why] If she used what she paid, she'd be deducting that $60,000 a little at a time.

## You try the sale (try)

```screen
# What is Nell's loss?
[left 60]
table tight The house, without the land | Amount
- @c What she paid | $280,000
- @v Worth when she rented it out | $220,000
- @d Depreciation since then | $20,000
- @s Sold for | $190,000
[right]
countdown
```

And then she sells it. See if you can do this one. [c] She paid $280,000. [v] It was worth $220,000 when she rented it out. [d] Since then, she's claimed $20,000 of depreciation. [s] Now it's sold, for $190,000. What's her loss? Remember what the law is trying to keep out. [stop] Stop the video here, and work it out. [pause 8]

## The same line as a gift (line)

```screen
# One basis for a loss, and one for a gain
timeline 170..290 pad=60
- @sold 190 ^ $190,000
- @lo 200 $200,000
- @hi 260 $260,000
- @lo span dark 170..200 Loss
- @mid span gray 200..260 Nothing
- @hi span green 260..290 Gain
table  | For a loss | For a gain
- @st Start with | @st1 $220,000 | @st2 $280,000
- @dp Depreciation | @dp1 (20,000) | @dp2 (20,000)
- (total) @ba Basis | @ba1 $200,000 | @ba2 $260,000
```

For a loss, [st] start with the lower number again. [st1] That's $220,000. [dp] Then take off the depreciation, [dp1] because she's already deducted that. [ba] Her basis for a loss [ba1] is $200,000. [sold] She sold for $190,000, so her loss is $10,000. If you got $70,000, you started with what she paid, and you let the personal loss back in. But suppose that the house goes up instead. [st2] For a gain, you start with what she paid, [dp2] and take off the same depreciation. [ba2] That's $260,000. So now there are two numbers, and you've seen this line before. It's the one that we drew for a gift. [lo] Under $200,000, there's a loss. [hi] Over $260,000, there's a gain. [mid] And in between, there's nothing to report.

## Two losses, side by side (recap)

```screen
# Ask what the law is keeping out
recap
- @r1 A wash sale | @r1b Loss goes into the new shares
- @r2 Only some bought back | @r2b Split the loss, share by share
- @r3 Bought back by an IRA | @r3b The loss is gone
- @r4 Home to rental: depreciation | @r4b Lower of basis or value
- @r5 Home to rental: a loss | @r5b Lower number, less depreciation
```

So here's what to remember. [r1] In a wash sale, [r1b] the loss goes into the new shares, along with the holding period. [r2] If she buys back fewer shares, [r2b] split the loss, share by share. [r3] If her IRA buys them, [r3b] the loss is gone. [r4] When a home becomes a rental, [r4b] depreciate the lower of her basis or the value on that day. [r5] Use that same number for a loss, [r5b] less the depreciation. For a gain, start with what she paid.

## Your turn (question)

Now here's one from the book. Sarah sells 100 shares at a loss in December, and she buys some of them back in January. You need two numbers: the loss that she can deduct, and her basis in the new shares. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sixty shares are caught, and forty are free
[left 50]
table tight The $3,000 loss | At $30 each
- @a 60 bought back: not allowed | $1,800
- @b The other 40: allowed | $1,200
table tight The 60 new shares | Basis
- @c What she paid | $2,700
- @d The loss she couldn't take | 1,800
- (total) @e Basis | $4,500
[right]
answers
- @x1 $0; $5,700 ;; Throws out the whole loss
- @ok $1,200; $4,500
- @x2 $1,800; $3,900 ;; Mixes up the two parts
- @x3 $3,000; $2,700 ;; Stops at year-end
```

January 8 is only 19 days after the sale, so it's inside the window, even though it's a new year. Sarah lost $3,000 on 100 shares, so that's $30 a share. [a] It's $1,800 on the 60 shares that she bought back, [b] and $1,200 on the other 40, so that's what she deducts. [c] The new shares cost her $2,700. [d] Add the $1,800 that she couldn't take, [e] and her basis [ok] is $4,500. [x1] A loss of $0 would be right if she'd bought back all 100. [x2] $1,800 has the two parts backward. [x3] And $3,000 only works if the new year saves her. It doesn't.

## Where to go next (outro)

So when a loss disappears, ask where it went. Sometimes it's waiting in the basis, and sometimes it was never hers to deduct. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with nothing but wash sales. [next] In the next video, somebody buys a whole business for one price, and we have to find out what's in it. [date] See you there.
