---
number: 6.5
title: The equity method
subtitle: One account, and everything that moves it
bear: piggy
question: MCQ-FAR-00071
links: Investments: the chapter, practice questions, and simulations
---

## Which one is income? (hook)

```screen
# Panda owns 30% of Sloth Security
table This year | Cash to Panda | Panda's income
- @a (hl@ai) Sloth earns $200,000 | $0 | @ai! $60,000
- @b Sloth pays a dividend | $15,000 | @bi! $0
big @q Which one is income?
```

Panda Industries owns 30% of Sloth Security. This year, two things happen. [a] Sloth earns $200,000, and Panda gets no cash from it at all. [b] Then Sloth pays a dividend, and Panda gets a check for $15,000. [q] So which one is Panda's income? It feels like it should be the check. But it's the other one. [ai] Panda reports $60,000 of income when it gets no cash, [bi] and nothing when it gets the check. [title] That's the equity method. In this video, we'll follow one account, Panda's investment in Sloth, and you'll see everything that makes it go up or down.

## Think of a savings account (idea)

```screen
# It works like a savings account
table | A savings account | Panda's investment | Income?
- @s1 It goes up | The bank adds interest | @inv Sloth earns money | @i1 **Yes**
- @s2 It goes down | You take some out | @i2 Sloth pays a dividend | @i2 **No**
text @inf 20% to 50% of the stock is presumed to give significant influence
text @same You already counted the money when it was earned
```

Why does it work that way? Think about a savings account. [s1] When the bank adds interest, that's your income, even if you leave it there. [s2] When you take some out, you have more cash and a smaller balance, but you haven't earned anything new. [inv] Panda's investment works the same way. It owns 30% of Sloth, [inf] and from 20% to 50%, we presume that a company has significant influence. So the rule treats Panda's share of the earnings as if Panda had earned it. [i1] When Sloth earns money, that share is income, and the investment grows. [i2] When Sloth pays a dividend, Panda is only taking some of it out. [same] It counted that money when Sloth earned it, so it can't count it again.

## The two entries (entries)

```screen
# Earnings go in, and dividends come out
journal Sloth earns $200,000
- @a1 Dr Investment in Sloth Security | 60,000
- @a2 Cr Equity in earnings of investee | 60,000
journal Sloth pays $50,000 of dividends
- @b1 Dr Cash | 15,000
- @b2 Cr Investment in Sloth Security | 15,000
--- @acct
# So far, the account is up $45,000
[left 62]
tacct Investment in Sloth Security
- @cost left Cost | 600,000
- @up left Earnings | 60,000
- @down right Dividends | 15,000
- @bal left (total) Balance | 645,000
[right]
cap @no What is not in there
list
- @fv Today's stock price
- @di Any dividend income
```

Here are the two entries. Sloth earns $200,000, and 30% of that is $60,000. [a1] Debit the investment, [a2] and credit equity in earnings, which is income. When Sloth pays $50,000 of dividends, Panda's share is $15,000. [b1] Debit cash, [b2] and credit the investment. No income. [acct] Now put them in the account. [cost] Panda paid $600,000 for its stock. [up] Add its share of the earnings, [down] take off its share of the dividends, [bal] and the balance is $645,000. [no] Look at what's missing. [fv] There's no stock price. Sloth's shares can go up or down, and this account doesn't care. [di] And there's no dividend income. If a question mentions a dividend, it may be there to see if you'll add it to income.

## What Panda paid for (excess)

```screen
# Panda paid $150,000 over book value
stack max=600000 What Panda paid: $600,000
- @bk gray 450000 $450,000 ;; 30% of Sloth's book value
- @ov dark 150000 $150,000 ;; The excess
stack @bd max=150000 What the excess is for
- @bd2 green 60000 $60,000 ;; Building: 30% of $200,000
- @gw dark 90000 $90,000 ;; Goodwill: the rest
```

Now for the part that separates an easy question from a hard one. Why did Panda pay $600,000? [bk] Sloth's net assets are $1,500,000 on its own books, and 30% of that is only $450,000. [ov] So Panda paid $150,000 more than book value. [bd] Some of that is for Sloth's building, which is worth $200,000 more than the books say. [bd2] Panda bought 30% of that, so $60,000 of the price is for the building. [gw] And the last $90,000 is goodwill. None of this gets an account of its own. It all sits inside the one investment account.

## The extra cost wears out (wear)

```screen
# The building's extra cost wears out
eq @w1 $60,000 | @w2 ÷ 10 years | @w3 **= $6,000 a year**
[left 62]
tacct Investment in Sloth Security
- @t1 left Cost | 600,000
- @t1 left Earnings | 60,000
- @t1 right Dividends | 15,000
- @t2 right **Building** | **6,000**
- @t3 left (total) Balance | 639,000
[right]
cap @inc Equity in earnings
list plain
- @inc $60,000, Panda's share
- @inc2 - $6,000, the building
- @inc3 **= $54,000 of income**
[full]
text @trap Do not divide the full $200,000. Panda paid for only 30% of it.
--- @which
# Which parts of the extra cost get expensed?
table Paid extra for | It reduces Panda's income
- @x1 Building or equipment | Over its remaining life
- @x2 Inventory | When it is sold
- @x3 Land | Never
- @x4 Goodwill | Never
note @other Goodwill is not tested by itself ;; Panda checks the whole investment for a drop that is not temporary.
```

[w1] The building has ten years left, so that extra $60,000 has to wear out over ten years. [w2] Divide it, [w3] and you get $6,000 a year. Sloth won't record that. Its own depreciation is based on its own books. So Panda has to do it, and it takes the $6,000 off its share of the earnings. [t1] In the account, [t2] that's one more credit, [t3] and the balance is $639,000. [inc] In income, the $60,000 share [inc2] drops by $6,000, [inc3] to $54,000. [trap] The usual mistake is to divide the full $200,000 by ten. Panda only paid for 30% of it. [which] Not everything in the price wears out. [x1] A building or equipment does, over its remaining life. [x2] The extra cost of inventory is expensed when Sloth sells it, usually in the first year. [x3] Land doesn't wear out, [x4] and Panda doesn't amortize the goodwill either. [other] It doesn't even test that goodwill by itself. It checks the whole investment, for a drop in value that isn't temporary.

## Losses (loss)

```screen
# The account stops at zero
table | Panda's share | It records | Investment
- @l0 Before | | | $60,000
- @l1 Sloth loses $300,000 | ($90,000) | @l1b ($60,000) | @l1b 0
- @l2 Sloth earns $200,000 | 60,000 | @l2b 30,000 | @l2b 30,000
note @ex Unless Panda is on the hook ;; It keeps going if it guaranteed Sloth's debts, or promised more support.
```

What if Sloth starts losing money? Panda records its share of the loss, and the account goes down. But there's a floor. [l0] Say that after some bad years, the account is down to $60,000. [l1] Then Sloth loses $300,000. Panda's share is $90,000, [l1b] but it records only $60,000, and stops at zero. The other $30,000 isn't forgotten. Panda keeps track of it. [l2] The next year, Sloth earns $200,000, and Panda's share is $60,000. [l2b] The first $30,000 covers the loss that Panda skipped, so it records only the other $30,000. [ex] There's one exception. If Panda guaranteed Sloth's obligations, or promised it more support, it can still lose more, so it doesn't stop at zero.

## Three more things (more)

```screen
# Three more things that change the share
table What happens at Sloth | What Panda does
- @m1 Preferred stock: $20,000 a year, // cumulative | @m1b Takes 30% of $180,000 // instead of $200,000
- @m2 OCI: a $10,000 gain | @m2b Puts its $3,000 share // in its own OCI
- @m3 It still holds goods from Panda, // with $10,000 of Panda's profit in them | @m3b Takes $3,000 off // its income, for now
```

Three more things come up on the exam, and they're all quick. [m1] First, preferred stock. If it's cumulative, those holders come first, whether or not the dividend is declared. [m1b] So take their $20,000 off Sloth's net income before you take 30%. [m2] Second, OCI. If Sloth has a $10,000 gain in OCI, [m2b] Panda's $3,000 share goes in Panda's OCI, not in its earnings. The account goes up either way. [m3] Third, sales between the two. Say that Sloth bought goods from Panda, and it still has some, with $10,000 of Panda's profit in them. In a way, Panda made part of that profit by selling to itself. [m3b] So it takes 30% of it, $3,000, back out of its income, until Sloth sells the goods. It works the same if Sloth is the seller.

## Growing into it (grow)

```screen
# When the stake grows, only the future changes
timeline 0..10 pad=280
- @g0 0 15% ;; Shares at fair value, // $300,000
- @g1 5 25% ;; Pays $200,000 for // another 10%
- @g0 span gray 0..5 Fair value
- @g2 span green 5..10 Equity method
eq @s1 $300,000 | @s2 + $200,000 | @s3 **= $500,000 to start**
text @s4 Nothing before that day is restated
```

One last question. What if a company grows into the equity method? [g0] Say that Bear Co. has 15% of a company, at a fair value of $300,000. [g1] Then it pays $200,000 for another 10%, and now it has significant influence. [g2] From that day on, it uses the equity method. [s1] It starts from what's on the books, $300,000, [s2] adds what it just paid, [s3] and begins at $500,000. [s4] It doesn't go back and change earlier years. The old gains are already in net income.

## The whole account (recap)

```screen
# Everything that moves the account
[left 50]
cap @up Up
list plain
- @u1 The price paid
- @u2 A share of net income
- @u3 A share of OCI gains
[right]
cap @down Down
list plain
- @d1 A share of dividends
- @d2 A share of losses, to zero
- @d3 The extra cost, as it wears out
- @d4 Profit still in inventory
[full]
note @inc Not in income ;; The price, OCI, and dividends
```

Here's the whole account on one screen. [up] What makes it go up? [u1] The price you paid, [u2] your share of net income, [u3] and your share of any gains in OCI. [down] What makes it go down? [d1] Dividends. [d2] Losses, until you hit zero. [d3] The extra cost, as it wears out. [d4] And your share of profit on goods that are still in inventory. [inc] Now, which of those reach your income? Not the price, not OCI, and not dividends. Everything else does.

## Your turn (question)

Now try one from the book. Grizzly Inc. owns 25% of Kodiak, and four things happen at Kodiak in Year 2. You want two amounts, one for net income and one for OCI. For each fact, ask which of the two it goes in, if it goes in either one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Where does each fact go?
table Kodiak, Year 2 | Grizzly's 25% | Net income | OCI
- @a1 Net income, $400,000 | @a2 $100,000 | @a3 $100,000 |
- @b1 Gain in OCI, $80,000 | @b2 20,000 | | @b3 $20,000
- @c1 Dividends, $100,000 | @c2 25,000 | @c3 No | @c3 No
- @d1 Fair value of the stake | @d2 Not used | @d3 No | @d3 No
- @e1 (total) Grizzly reports | | $100,000 | $20,000
--- @ans
# Grizzly: $100,000 in income, $20,000 in OCI
[left 56]
tacct Investment in Kodiak
- @a3 left Income | 100,000
- @b3 left OCI | 20,000
- @x1 right Dividends | 25,000
- @x1 left (total) Increase | 95,000
[right]
answers
- @x1 $75,000; $20,000 ;; Subtracts the dividends
- @x2 $100,000; $0 ;; Leaves out the OCI
- @ok $100,000; $20,000
- @x3 $120,000; $0 ;; Puts the OCI in net income
```

Take the facts one at a time. [a1] Kodiak earned $400,000. [a2] Grizzly's 25% of that is $100,000, [a3] and it's income. [b1] Kodiak also has an $80,000 gain in OCI. [b2] Grizzly's share is $20,000, [b3] and it goes in Grizzly's own OCI. [c1] Kodiak paid $100,000 of dividends, [c2] and $25,000 of that came to Grizzly. [c3] But that's just taking money out of the account. It isn't income, and it isn't OCI. [d1] And the fair value of the stake, $1.5 million, [d2] isn't used at all. [d3] The equity method doesn't follow the stock price. [e1] So Grizzly reports $100,000 and $20,000. [ans] Now the wrong answers. [x1] $75,000 takes the dividends off the income. They come off the investment instead. [x2] The second one has the income right, but it leaves out Grizzly's share of the OCI. [ok] The third one is the answer. [x3] And $120,000 adds the two shares together, and puts them both in net income. The total is right for the investment account, before the dividends. But a gain in Kodiak's OCI stays in OCI when it gets to Grizzly.

## Where to go next (outro)

That's the equity method, and it leaves one stop on our map: control. That one gets its own videos, later in the series. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where somebody has drafted this account, and you find the mistakes. [next] In the next video, we'll move on to things you can own but can't touch, like patents and trademarks. [date] See you there.
