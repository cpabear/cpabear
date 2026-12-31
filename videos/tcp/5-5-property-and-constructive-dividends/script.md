---
number: 5.5
title: Property to a shareholder, // and the dividend // nobody declared
subtitle: No check, and still a dividend
bear: guest
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Just put it in my name (hook)

```screen
[left 44]
image empty-lot 1:1 w=430
[right]
# What does it cost to change one name?
doc Deed ;; Lot 12, by the river
- @f From | Grizzly Inc.
- @t To | Morgan
- @p Price | None
text @c! Tax: ==@c+0.6 $24,000==
```

Grizzly owns an empty lot by the river. It isn't using it, and Morgan would love to build a house there. She owns the whole company, so she says, just put it in my name. [f] So Grizzly signs a deed, [t] from the company to Morgan. [p] She doesn't pay for it. No money moves at all, and nobody calls it a dividend. [c] It costs the two of them $24,000 in tax. [title] Why? Because the tax law sees a sale in there, and a dividend, too. In this video, we'll find them both. Then we'll look for dividends in some places where nobody would think to look.

## One lot, two taxes (land)

```screen
# One lot changes hands, and it's taxed twice
svg h=150
<icon name="building-2" x="390" y="10" size="72" /><text x="390" y="132" text-anchor="middle" font-weight="500">Grizzly Inc.</text>
<road y="46" from="490" to="1190" around="840" data-at="go" />
<icon name="land-plot" x="840" y="10" size="72" /><text x="840" y="132" text-anchor="middle">Worth $90,000</text>
<icon name="user" x="1290" y="10" size="72" /><text x="1290" y="132" text-anchor="middle" font-weight="500">Morgan</text>
[left]
table As if Grizzly sold it |
- @a What it's worth | $90,000
- @b What it cost Grizzly | (40,000)
- (total) @g Gain | $50,000
- @gt Tax at 21% | @gt2 $10,500
[right]
table As if she got the money |
- @d Dividend | @d2 $90,000
- @dt Tax at 15% | @dt2 $13,500
- @bs Her basis in the lot | @bs2 $90,000
```

The lot cost Grizzly $40,000 years ago, and now it's worth $90,000. [go] When it goes to Morgan, the law treats it as if two things happened. [a] First, it's as if Grizzly sold the lot for what it's worth. [b] Take off the $40,000, [g] and that's a $50,000 gain. [gt] A corporation's rate is 21%, [gt2] so it owes $10,500. Second, it's as if Grizzly handed the money to Morgan. [d] In the last video, Grizzly's E&P ran out. This time, it has plenty, so she has a dividend for all of it. [d2] That's $90,000, what the lot's worth, and not what Grizzly paid. [dt] Say that her rate on dividends is still 15%, and leave out the tax on investment income. [dt2] She owes $13,500. [bs] And her basis in the lot [bs2] is $90,000. That's why Grizzly has to pay now. If it didn't, that $50,000 would never be taxed to the company at all.

## If there's a loan on it (loan)

```screen
# A loan changes her side first
[left 70]
table The same lot | No loan | $30,000 loan
- @g Grizzly's gain | $50,000 | @g2 $50,000
- @d Morgan's dividend | $90,000 | @d2 ==$60,000==
- @b Her basis in the lot | $90,000 | @b2 $90,000
eq @x $110,000 loan | @x2 - $40,000 basis | @x3 **= $70,000 gain**
[right]
image milk-dividend 1:1 w=340
```

What if there's a loan on the lot? Say that Grizzly owes $30,000 on it, and Morgan takes over the loan. [g] For Grizzly, [g2] nothing changes. The lot is still worth $90,000, so the gain is still $50,000. [d] But Morgan got a lot that comes with a debt. So she's only $60,000 better off, [d2] and that's her dividend. [b] What about her basis? A lot of people take off the loan here, too. [b2] Don't. She's going to pay that $30,000 to the bank, so it's part of what the lot costs her. It's $90,000. [x] And there's one loan that does change Grizzly's side. If it owed $110,000, that's more than the lot is worth. [x2] Then you use the loan in place of the value, [x3] and the gain is $70,000.

## The old machine (try)

```screen
[left 56]
# What if the property has lost value?
table Grizzly's old machine | Amount
- @a Its basis | $70,000
- @b What it's worth | 30,000
list
- @p1 Plan 1: give Morgan the machine
- @p2 Plan 2: sell it, and give her the cash
[right]
countdown Which one saves tax?
image section-351-control 1:1 w=280
```

Now try the other direction. Grizzly has an old machine. [a] Its basis is $70,000, [b] and it's only worth $30,000. Morgan wants to get that $30,000 out of the company, and there are two ways to do it. [p1] Grizzly could give her the machine. [p2] Or it could sell the machine to somebody else, and give her the cash. Grizzly has other income this year, so it could use a loss. Which plan saves tax, and how much? [stop] Stop the video here, and work it out. [pause 8]

## Sell it first (solved)

```screen
# A loss is lost if you hand the property over
table | Give the machine | Sell it first
- @a Morgan's dividend | @a1 $30,000 | @a2 $30,000
- @b Grizzly's loss | @b1 $0 | @b2 ($40,000)
- @c Tax that it saves, at 21% | @c1 $0 | @c2 ==@c2+0.6 $8,400==
note @w Property that went up is taxed, and property that went down isn't deducted ;; @w2 So sell the losers first
```

[a] Morgan doesn't see any difference. [a1] The machine is worth $30,000, [a2] and so is the cash. She has the same dividend. But look at Grizzly. [b] If it gives her the machine, the company [b1] can't deduct the loss. And nobody else can, either, because her basis is only $30,000. That $40,000 just disappears. [b2] If it sells the machine first, it has a real loss of $40,000. [c] [c1] [c2] At 21%, that saves $8,400. [w] So the rule only works in one direction. When property has gone up, it's as if the company sold it. When it's gone down, it isn't. [w2] If something has lost value, sell it first, and to somebody who isn't related to the company.

## Dividends in disguise (hidden)

```screen
# Nobody said "dividend" here, either
stack max=140 Morgan's salary: $140,000
- @s1 gray 100 $100,000 ;; What the job is worth
- @s2 green 40 $40,000 ;; A dividend
table Also that year | Worth | She paid | Dividend
- @t A pickup truck | $25,000 | $10,000 | @t2! $15,000
- @u The boat, all summer | 6,000 | 0 | @u2! 6,000
- @v Her daughter's wedding | 9,000 | 0 | @v2! 9,000
- (total) @w Total | $40,000 | $10,000 | @w2! $30,000
```

Now, what about the dividends that nobody declared? They're called constructive dividends. Here's what else happened at Grizzly that year. It paid Morgan a salary of $140,000 to run the company. [s1] But somebody else would do that job for $100,000. That part is real pay. [s2] The other $40,000 has nothing to do with the job. She got it because she owns the place, so it's a dividend. [t] Grizzly sold her a pickup truck that's worth $25,000, for $10,000. [u] It let her use the company boat all summer, and that would rent for $6,000. [v] And it paid $9,000 for her daughter's wedding, and called it travel. How much of each one is a dividend? [pause 2] It's always the same question. What did she get, and what did she pay for it? [t2] That's $15,000 on the truck, [u2] $6,000 for the boat, [v2] and all $9,000 of the wedding. [w] [w2] With the salary, that comes to $70,000.

## Who pays for it (cost)

```screen
# The company loses the deduction
[left 70]
table | Grizzly deducted | It's allowed
- @a Salary | $140,000 | @a1 $100,000
- @b Wedding, as travel | 9,000 | @b1 0
- (total) @t Total | $149,000 | $100,000
eq @q $49,000 | @q2 × 21% | @q3 **= $10,290 more tax**
small @odd On that $40,000 of salary, Morgan's own tax may go down
[right]
image equal-shares 1:1 w=340
```

So why would a company call it something else? Because pay is deductible, and a dividend isn't. [a] Grizzly deducted the whole salary, [a1] and it can only keep $100,000 of that. [b] It deducted the wedding, [b1] and it can't keep any of it. [t] [q] So it loses $49,000 of deductions, [q2] and at 21%, [q3] that's $10,290 more tax. And here's the odd part. [odd] On the salary, Morgan may owe less than before. Her pay is taxed at her regular rate, and a dividend is taxed at 15%. It's the company that loses.

## The whole thing (recap)

```screen
# Two sides to every one of these
table | The company | The owner
- @a Property that went up | @a1 Taxed on the gain | @a2 Dividend at its value
- @b Property that went down | @b1 No loss | @b2 Dividend at its value
- @c A loan comes with it | @c1 Value is at least the loan | @c2 Dividend, less the loan
- @d Too much for the owner | @d1 No deduction | @d2 Dividend for the extra
```

Every one of these has two sides, so work them both. [a] When the property has gone up, [a1] the company has a gain, [a2] and the owner has a dividend for what it's worth, as far as the E&P goes. [b] When it's gone down, [b1] the company gets no loss, [b2] and the dividend is still what it's worth. [c] If a loan comes with it, [c1] the company never counts the value as less than the loan, [c2] and the owner's dividend is what's left after the loan. [d] And when the owner gets more than a stranger would, [d1] there's no deduction for the extra, [d2] and it's a dividend.

## One from the book (question)

Here's one from the practice set. Bear Co. hands over two lots at once. One has gone up, and one has gone down, so be careful how you put them together. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Take the two parcels one at a time
[left 56]
table | Parcel 1 | Parcel 2
- @a Worth | $200,000 | $100,000
- @b Basis | (120,000) | (160,000)
- (total) @c Bear's gain | @c1 $80,000 | @c2 No loss
- @d Alex's dividend | @d1 $200,000 | @d2 $100,000
[right]
answers
- @x1 $0; $300,000 ;; Leaves out Bear's gain
- @x2 $20,000; $300,000 ;; Nets the loss
- @x3 $80,000; $280,000 ;; Uses the basis
- @ok $80,000; $300,000
```

[a] [b] [c] Take the lots one at a time. [c1] The first one has gone up by $80,000, and Bear is taxed on that. [c2] The second one has gone down by $60,000, and Bear can't use that at all. [d] For Alex, you add up what the land is worth. [d1] $200,000, [d2] and $100,000. [ok] So it's $80,000 for Bear, and $300,000 for Alex. Now the wrong answers. [x1] Zero says that Bear isn't taxed, because it didn't sell anything. It's treated as if it did. [x2] $20,000 takes the loss on one lot off the gain on the other. [x3] And $280,000 is what the land cost Bear, not what Alex got. Bear should have sold that second lot, and given Alex the cash.

## Where to go next (outro)

So before anybody puts it in the owner's name, look at what it's worth, and what it cost. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, money goes back and forth between a company and its owner, and they call it a loan. We'll see when the tax law believes them, and what happens when nobody pays it back. [date] See you there.
