---
number: 6.3
title: Held-to-maturity bonds // and amortized cost
subtitle: Why the price along the way does not count
bear: hourglass
question: MCQ-FAR-01142
links: Investments: the chapter, practice questions, and simulations
years: as recorded
---

## A $15 billion gap (hook)

```screen
# Silicon Valley Bank, at the end of 2022
stack max=91.3 Held-to-maturity securities, on the balance sheet
- @book gray 91.3 $91.3 billion ;; Amortized cost
stack max=91.3 What they were worth
- @fair gray 76.2 $76.2 billion ;; Fair value
- @gap (hatch) 15.1 $15.1 billion
small @src Source: CFA Institute, March 13, 2023
```

At the end of 2022, Silicon Valley Bank had a large pile of debt securities on its balance sheet. [book] They were reported at $91.3 billion. [fair] But their fair value was only $76.2 billion. [gap] That's a gap of $15.1 billion, and the bank didn't have to subtract it. [src] Less than three months later, the bank had collapsed. So why were they reported that way? Because the bank had classified them as held to maturity. [title] In this video, you'll see why that label ignores the price, where the number on the balance sheet comes from, and the one kind of loss that it can't ignore.

## Why the price does not count (why)

```screen
# At maturity, both lines meet
[left 58]
chart h=590 x=0..5 y=90000..102000:4000 $ xt="0 Bought, 5 Maturity"
- @fv line gray 0,95900 0.5,94200 1,92600 1.5,92900 2,94300 2.5,95300 3,97000 3.5,99300 4,100500 4.5,100300 5,100000 at=1.5,91700 dur=3 ;; Fair value
- @ac line green 0,95900 1,96613 2,97376 3,98192 4,99065 5,100000 at=0.35,98600 dur=2.4 ;; Amortized cost
- @mat dot dark 5,100000
[right]
cap It takes two things
list
- @intent The **intent** to hold it // until it matures
- @able The **ability** to hold it // until it matures
```

Grizzly Inc. buys a bond that will pay back $100,000 in five years. [fv] Along the way, the market price goes up and down. That matters a lot if Grizzly might sell. But suppose it won't. [mat] Then on the last day, it collects $100,000, whatever the price did in between. [ac] So the balance sheet follows a steadier line, called amortized cost. It starts at what Grizzly paid, and it climbs to the $100,000 that Grizzly will collect. [intent] That only makes sense if Grizzly really does intend to hold the bond until it matures. [able] And it has to be able to. If it might need to sell for cash, the bond doesn't qualify.

## Why the bond is cheap (discount)

```screen
# The discount is interest too
table
- @f Face amount, repaid in five years | $100,000
- @s Stated rate, paid once a year | 6%
- @m Market rate, or yield | 7%
- @p (total) Price | $95,900
stack max=34100 What Grizzly earns over five years
- @c gray 30000 Cash interest, $30,000
- @d green 4100 Discount, $4,100
```

So how does it get from one number to the other? Look at the terms. [f] The face amount is $100,000. [s] The bond pays 6% a year. [m] But the market wants 7% on a bond like this. Nobody pays full price for 6% when 7% is on offer, [p] so the bond sells for less, $95,900. [c] Over five years, Grizzly collects $30,000 of cash interest. [d] And at maturity, it gets back $4,100 more than it paid. That's the discount, and it's interest too. The cash comes at the end, but Grizzly earns it over all five years.

## The first year (first)

```screen
# Interest income uses the market rate
eq @i $95,900 | @i1 × 7% | @i2 **= $6,713 earned**
eq @c $100,000 | @c1 × 6% | @c2 **= $6,000 in cash**
journal December 31, Year 1
- @j1 Dr Cash | 6,000
- @j2 Dr Investment in HTM securities | 713
- @j3 Cr Interest income | 6,713
```

Here's the first year. There are two calculations, and the exam loves to mix them up. [i] Interest income starts from what's on the books, $95,900, [i1] times the market rate, 7%. [i2] That's $6,713. [c] The cash is what the bond promises: the face amount, [c1] times the stated rate, 6%. [c2] That's $6,000. [j1] Now the entry. Debit cash for $6,000. [j3] Credit interest income for the $6,713 that Grizzly earned. [j2] The other $713 hasn't come in as cash yet, so it's added to the investment. This is called the effective interest method, and it's the same one the borrower uses on the other side.

## The schedule (schedule)

```screen
# Each year starts where the last one ended
table Year | Interest income, 7% | Cash, 6% | Added | Amortized cost
- @r0 Bought | | | | $95,900
- @r1 1 | $6,713 | $6,000 | $713 | @r1b 96,613
- @r2 2 | @r2a 6,763 | 6,000 | 763 | @r2b 97,376
- @r3 3 | 6,816 | 6,000 | 816 | 98,192
- @r4 4 | 6,873 | 6,000 | 873 | 99,065
- @r5 (hl@r5b) 5 | 6,935 | 6,000 | 935 | @r5b 100,000
- @tot (total) Total | $34,100 | $30,000 | $4,100 |
```

Let's fill in the whole schedule. [r0] Start with the price. [r1] Year 1 is the row you just did. Grizzly earned $6,713, collected $6,000, [r1b] and the investment went up by $713, to $96,613. [r2] Now Year 2, and this is where people slip. Don't start from the $95,900 again. Start from $96,613, the end of the row above. [r2a] 7% of that is $6,763. [r2b] So $763 is added, and you're at $97,376. [r3] The other rows work the same way. The cash never changes. [r4] But the income grows a little each year, because the investment does. [r5] And in Year 5, [r5b] you land on $100,000, exactly what Grizzly is about to collect. [tot] Now look at the totals. $30,000 came in as cash, and $4,100 was added along the way. There's your discount, earned one year at a time.

## When the price is above face (premium)

```screen
# A premium works the other way
[left 48]
chart h=560 x=0..5 y=94000..106000:4000 $ xt="0 Bought, 5 Maturity"
- @p line green 0,104329 1,103545 2,102722 3,101858 4,100951 5,100000 at=1.5,104900 dur=2 ;; Premium
- @d line gray 0,95900 1,96613 2,97376 3,98192 4,99065 5,100000 at=1.5,95300 dur=2 ;; Discount
[right]
table | Discount | Premium
- @t1 Income | Above cash | @t1p Below cash
- @t2 Balance | Climbs | @t2p Falls
- @t3 Ends at | Face | @t3p Face
```

What if the bond paid more than the market wanted? Then buyers would bid it up, and Grizzly would pay a premium. Everything turns around. [d] A discount climbs to face. [p] A premium comes down to it. [t1] With a discount, Grizzly earns more than the cash it collects. [t1p] With a premium, it earns less, because part of each payment is only giving back what it overpaid. [t2] So one investment goes up every year, [t2p] and the other goes down. [t3] The math is the same: what's on the books, times the market rate. [t3p] And both end at the face amount.

## The loss it cannot ignore (credit)

```screen
# Expected credit losses still count
statement Grizzly Inc. ;; December 31, Year 1
- @s1 Amortized cost | $96,613
- @s2 Allowance for credit losses | (1,200)
- @s3 (double) Investment in HTM securities | $95,413
journal
- @j1 Dr Credit loss expense | 1,200
- @j2 Cr Allowance for credit losses (HTM) | 1,200
--- @whole
# Look ahead over the bond's whole life
timeline 0..5
- @whole 0 Bought ;; The first estimate
- @upd 1 Year 1 ends ;; Estimate again
- @upd+1 5 Maturity
- @life span green 0..5 Lifetime expected credit losses
note @zero The allowance can be zero ;; For example, on U.S. Treasuries
```

So Grizzly ignores the price. But there's one kind of loss that holding on won't fix, and that's when the borrower might not pay. [s1] Say amortized cost is $96,613 at the end of Year 1, [s2] and Grizzly now expects credit losses of $1,200. [s3] It reports the bond at $95,413. [j1] The expense goes in net income, [j2] and the credit goes to an allowance. [whole] This is the same CECL model that trade receivables use. So Grizzly doesn't wait for something to go wrong. [life] It estimates the losses it expects over the bond's whole life, starting on the day it buys. [upd] Then it updates that estimate at every balance sheet date, and only the change is an expense. [zero] Sometimes the answer is zero. If the bond is a U.S. Treasury, Grizzly might not expect any losses at all.

## Breaking the promise (taint)

```screen
# One early sale can taint the rest
flow
- @sell Grizzly sells one bond early. Did the // issuer's credit get significantly worse? ;; One of a few narrow exceptions | @yes Yes > The others stay
- @no (end) The whole portfolio can be forced // into available for sale
note @move What a move like that does ;; Bonds go to fair value, and the gain or loss goes to OCI.
--- @afs
# The same bond, if it were available for sale
table December 31, Year 1 | Amount
- @fv Fair value | $98,000
- @ac Amortized cost | 96,613
- @un (total) Unrealized gain, in OCI | $1,387
stack max=2100 Up $2,100 from the price Grizzly paid
- @in gray 713 $713 ;; Interest income
- @oci green 1387 $1,387 ;; OCI
```

The whole method rests on a promise to hold. So what if Grizzly sells one of these bonds early? [sell] There are a few narrow exceptions, like when the issuer's credit gets significantly worse. [yes] Then its other bonds can stay where they are. [no] But without a good reason, that one sale raises doubts about all the others. It can taint the whole portfolio, and force it into available for sale. [move] Then the bonds go to fair value, and the difference goes to OCI. [afs] That raises a question. What if this bond had been available for sale from the start? [fv] Say it's worth $98,000 at the end of Year 1. [ac] The interest works exactly the same way, so amortized cost is still $96,613. [un] The gain in OCI is $1,387. [in] It isn't the full $2,100 above the price, because $713 of that is already in interest income. [oci] OCI gets only the rest.

## Which number goes where (recap)

```screen
# Which number does which job
table The number | Its job
- @r1 Face amount × stated rate | @r1b Cash received
- @r2 Amortized cost × market rate | @r2b Interest income
- @r3 The difference | @r3b Moves amortized cost toward face
- @r4 Expected credit losses | @r4b An allowance, through net income
- @r5 Fair value | @r5b **Not used**
```

An exam question will hand you a lot of numbers, so give each one its job. [r1] Face amount times the stated rate [r1b] is the cash. [r2] Amortized cost, at the start of the year, times the market rate [r2b] is the interest income. [r3] The difference between them [r3b] moves amortized cost toward face. Up for a discount, down for a premium. [r4] Expected credit losses [r4b] go in an allowance, through net income. [r5] And the fair value? [r5b] For held to maturity, you don't use it.

## Your turn (question)

Now you try one from the book, and there's no math in it. Panda Industries sells one of its held-to-maturity bonds three years early. Remember the promise that the whole method rests on, and look for a reason that doesn't break it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Did the bond change, or did Panda?
table Why Panda sells early | What changed | Its other bonds
- @a1 To pay for a plant | Panda needs cash | @a2 In doubt
- @b1 The price went up | Panda wants the gain | @b2 In doubt
- @c1 Other bonds pay more | Panda wants the yield | @c2 In doubt
- @d1 The issuer is in trouble | The bond itself | @d2 **Held to maturity**
--- @ans
# Panda: the issuer's credit got much worse
answers
- @ok A significant decline... ;; One of the few exceptions
- @x1 A need for cash... ;; That fits available for sale
- @x2 A drop in market interest rates... ;; Selling on the price breaks the promise
- @x3 A better yield... ;; Swapping breaks it, too
```

For each reason, ask what changed. [a1] Say that Panda sells to pay for a new plant. The bond is fine. It's Panda that needs the cash. [a2] So if it sells one bond for that, why wouldn't it sell the others? Now they're all in doubt. [b1] Next, interest rates drop, and the price goes up. Panda takes the gain. [b2] But it said that the price didn't matter. [c1] Or some other bond pays more, so Panda swaps. [c2] It could do that with any of its bonds. [d1] The last one isn't like the rest. The company that owes the money is in serious trouble. [d2] Panda did mean to hold the bond, but it's not the same bond anymore. So its other bonds stay where they are. [ans] [ok] That's the answer, a significant decline in the issuer's creditworthiness. [x1] A company that may need the cash should have called its bonds available for sale from the start. [x2] Selling because the price is up breaks the promise. [x3] And so does selling for a better yield. You could say all three of those about almost any bond, on almost any day.

## Where to go next (outro)

That's the last of the three plans for a bond. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you build a schedule like this one from a broker's confirmation. [next] In the next video, we'll turn to stock. It has no maturity date, so the price counts, and sometimes there's no price to look up. [date] See you there.
