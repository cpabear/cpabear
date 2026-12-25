---
number: 9.1
title: Issuing stock: cash, property, // services, and subscriptions
subtitle: Every share splits in two
bear: coins
links: Stockholders' Equity: the chapter, practice questions, and simulations
---

## Two numbers for one share (hook)

```screen
[left 46]
doc Stock certificate ;; Bear Co.
- @cert Common stock | 1 share
- @par (hl@par) Par value | $5
[right]
big @q Which number goes in the books?
list
- @twenty The $20 that the buyer paid?
- @five The $5 on the certificate?
- @both **Both of them**
```

[cert] Bear Co. sells a share of its stock for $20. [par] But look at the certificate. It has another number on it, and that one says $5. [q] So which number does Bear put in its books? [twenty] The $20 that the buyer paid? [five] Or the $5 on the certificate? [both] It uses both. They just go in different places. [title] In this video, you'll learn how to split them, whether Bear gets cash for its stock, or a building, or a lawyer's time, or only a promise to pay.

## Par, and everything else (split)

```screen
# Every share splits in two
stack max=20 One share, sold at $20
- @p gray 5 $5 ;; Par
- @a green 15 $15 ;; Additional paid-in capital (APIC)
journal Sells 10,000 shares at $20
- @dr Dr Cash | 200,000
- @cs Cr Common stock | 50,000
- @ap Cr APIC | 150,000
--- @line
# Par moves the line, not the total
table 10,000 shares at $20 | Common stock | APIC | Total
- @line Par of $5 | $50,000 | $150,000 | $200,000
- @stated Stated value of $4, no par | 40,000 | 160,000 | 200,000
- @none No par or stated value | 200,000 | 0 | 200,000
```

Take that one share. [p] $5 of it is par. Par is just a legal amount. It has nothing to do with what the stock is worth. It goes in an account called common stock. [a] The other $15 is additional paid-in capital, or APIC. [dr] Now sell 10,000 of them. Debit cash for $200,000. [cs] Credit common stock for the par, $5 times 10,000, which is $50,000. [ap] And credit APIC for the rest, $150,000. Hold on to that picture, because every kind of stock issue ends with the same split. [line] And what does par really change? Only where the line falls. [stated] Some stock has no par, but it does have a stated value. Treat that just like par. [none] And if there's no par and no stated value, there's nothing to split. It all goes to common stock. The total never changes, though. Bear received $200,000, so its equity goes up by $200,000.

## The fees come out of APIC (fees)

```screen
# The cost of selling stock comes out of APIC
stack max=200 The $200,000 that buyers paid
- @keep gray 175 $175,000 ;; Cash that Bear keeps
- @fee (hatch) 25 $25,000
[left 54]
tacct APIC
- @apic right Issued | 150,000
- @out left Fees | 25,000
- @bal right (total) Balance | 125,000
[right]
note @not Not an expense ;; A cost of raising money // from the owners
--- @rule
# Direct costs only
buckets
- @rule Out of APIC ;; Costs of selling the stock
  - @rule+0.8 Underwriters
  - @rule+1.6 Lawyers for the sale
- @audit An ordinary expense ;; A cost that comes every year
  - @audit+1 The annual audit
```

Selling stock isn't free. Say that the underwriters and the lawyers take $25,000. [fee] That part never reaches Bear, [keep] so it keeps only $175,000. You might want to call that $25,000 an expense, but it isn't one. [not] It's a cost of raising money from the owners, so it comes out of what the owners put in. [apic] APIC started at $150,000. [out] Debit it for the fees, [bal] and it ends up at $125,000. [rule] That's the rule for the direct costs of selling the stock. [audit] The exam might put the bill for the annual audit right next to them. Leave that one out. Bear needs an audit every year, with or without a stock sale, so it's an ordinary expense.

## Two kinds of stock, one price (package)

```screen
# Two kinds of stock, one price
stack max=200 What each would sell for by itself
- @c gray 120 $120,000 ;; 4,000 common at $30 (60%)
- @pf gray 80 $80,000 ;; 1,000 preferred at $80 (40%)
stack @split max=200 What Bear was paid for both: $180,000
- @split green 108 $108,000 ;; Common (60%)
- @split+0.8 gray 72 $72,000 ;; Preferred (40%)
note @inc If only the common stock has a market price ;; It gets its full $120,000. The preferred gets the $60,000 that is left.
```

Sometimes a company sells two kinds of stock together, for one price. Say Bear sells 4,000 shares of common and 1,000 shares of preferred, for $180,000 in all. How much of that belongs to each one? Look at what they'd sell for separately. [c] By now, the common trades at $30, so that's $120,000. [pf] The preferred trades at $80, so that's $80,000. Together, they'd be worth $200,000, and the common is 60% of it. [split] So give the common 60% of the $180,000, and the preferred 40%. That's the proportional method. After that, split each one into par and APIC, the same as before. [inc] And what if only the common has a market price? Then you use the incremental method. The common gets its full $120,000, and the preferred gets whatever's left, which is $60,000.

## A building for stock (property)

```screen
# Trading 5,000 shares for a building
cards
- @b :building: What Bear gets ;; An appraiser says // it is worth $140,000
- @s :trending-up: What Bear gives ;; The stock trades // at $30 a share
eq @fv 5,000 × $30 | @tot **= $150,000**
note @why Use the fair value that is more readily determinable ;; A price in an active market beats an appraiser's opinion.
--- @again
# Then the same split as before
stack max=150 The building, at $150,000
- @cs gray 25 $25,000 ;; Par
- @ap green 125 $125,000 ;; APIC
journal Issues 5,000 shares for a building
- @again Dr Building | 150,000
- @cs Cr Common stock | 25,000
- @ap Cr APIC | 125,000
```

Now take the cash away. Bear wants a building, and it pays with 5,000 shares of its stock. What does it put in the books? [b] An appraiser says that the building is worth $140,000. [s] But Bear's stock trades every day, and right now, it's at $30. [fv] 5,000 shares, at $30 each, [tot] is $150,000. So we have two answers. Which one wins? [why] The rule for property is to use the fair value of what you give, or of what you get, whichever is more readily determinable. That just means easier to find. An appraisal is one person's opinion. A price in an active market is what people really pay. So here, the stock wins. If Bear's stock didn't trade anywhere, you'd turn to the appraisal. [again] Debit the building for $150,000, and split the credit the way you always do. [cs] $5 of par, on 5,000 shares, is $25,000. [ap] And the other $125,000 is APIC.

## Stock for a lawyer's time (services)

```screen
# The bill says $14,000, but the shares say $15,000
[left 42]
doc Invoice ;; For legal services
- @bill Amount due | $14,000
- @bill+1 Payable in | 500 shares
[right]
journal Pays in stock
- @dr Dr Legal expense | 15,000
- @cs Cr Common stock | 2,500
- @ap Cr APIC | 12,500
[full]
note @rule When someone who is not an employee is paid in stock ;; Use the fair value of the shares on the grant date, not the bill.
```

Next, Bear needs to pay its lawyer. [bill] The bill is $14,000, and the lawyer agrees to take 500 shares instead. At $30 each, those shares are worth $15,000. So here are two numbers again, but this time, you don't get to choose. [rule] Paying for work with stock is a share-based payment, and that has its own rule. When someone who isn't an employee gets paid in stock, use the fair value of the shares on the grant date. [dr] So the legal expense is $15,000, and not the $14,000 on the bill. [cs] The par on 500 shares is $2,500, [ap] and the rest is APIC.

## Stock for a promise (promise)

```screen
# A promise to buy 2,000 shares at $30
timeline 0..10 pad=230
- @sign 0 Signs ;; Promises $60,000
- @half 5 Pays half ;; $30,000
- @rest 10 Pays the rest ;; $30,000, and // gets the shares
journal The day the investor signs
- @dr Dr Subscriptions receivable | 60,000
- @cs Cr Common stock subscribed | 10,000
- @ap Cr APIC | 50,000
--- @trap
# Equity rises only when the cash arrives
table Part of equity | Signs | Pays half | Pays the rest
- @one Common stock subscribed | $10,000 | @two $10,000 | @three $0
- @one Common stock | 0 | @two 0 | @three 10,000
- @one APIC | 50,000 | @two 50,000 | @three 50,000
- (hl@trap) Subscriptions receivable | @less (60,000) | @two (30,000) | @three 0
- (total) Added to equity | @zero **$0** | @two+0.8 **$30,000** | @three+1 **$60,000**
note @exc The rare exception ;; An asset, if there is substantial evidence that it will be paid soon
```

Last, what if all that Bear gets is a promise? An investor signs a contract to buy 2,000 shares at $30, and pay in installments. It's called a stock subscription. [sign] On the day of the signing, no money changes hands. [half] Later, the investor pays half, [rest] and then the other half. Only then does Bear issue the shares. [dr] On day one, debit subscriptions receivable for the full $60,000. [cs] The par goes to common stock subscribed. That account holds the place until the shares are issued. [ap] And APIC gets its $50,000 right away. [trap] Now, here's the trap. That receivable looks like an asset, but it generally isn't one. It's subtracted from equity. [one] So on day one, you add $10,000 and $50,000, [less] and you take off $60,000. [zero] That's zero. It should be, because Bear hasn't collected anything yet. [two] When half the money comes in, the receivable drops to $30,000, so equity is up by $30,000. [three] And when the rest comes in, the receivable is gone. The $10,000 moves over to common stock, and equity is up by the full $60,000. [exc] There's one exception. If there's substantial evidence that the investor will pay within a reasonably short time, it can be an asset. But public companies generally don't get that choice.

## What came in, and what to record (recap)

```screen
# What came in, and how to record it
recap
- @r1 Cash | @r1b Par to common stock, the rest to APIC
- @r2 Fees to sell the stock | @r2b Out of APIC
- @r3 Property | @r3b Whichever fair value is easier to find
- @r4 Services | @r4b The fair value of the shares
- @r5 A promise to pay | @r5b A deduction from equity until paid
```

Here's everything on one screen. [r1] For cash, [r1b] par goes to common stock, and the rest to APIC. [r2] The fees for selling the stock [r2b] come out of APIC. [r3] For property, [r3b] use the fair value that's easier to determine, yours or theirs. [r4] For services from someone who isn't an employee, [r4b] use the fair value of the shares. [r5] And for a promise to pay, [r5b] keep the receivable out of your assets, and subtract it from equity until the cash arrives.

## Your turn (question)

Now you try one from the book. Grizzly Inc. gives up some of its stock for a piece of land. You'll see a few different values for that land, and you only need one of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly Inc.: the land goes in at $360,000
[left 60]
eq @m 8,000 × $45 | @m2 **= $360,000**
journal Buys the land
- @dr Dr Land | 360,000
- @cs Cr Common stock | 80,000
- @ap Cr APIC | 280,000
[right]
answers
- @w1 $80,000 ;; Only the par value
- @w2 $300,000 ;; What the seller paid
- @w3 $340,000 ;; The appraisal
- @ok $360,000
```

Look for the fair value that's easiest to determine. The land has only an appraisal. But the stock trades actively, at $45 a share. [m] 8,000 shares, times $45, [m2] is $360,000, [ok] so that's the answer. [dr] The land goes on the books at $360,000. [cs] $10 of par on each share makes $80,000 of common stock, [ap] and the other $280,000 is APIC. Now the wrong answers. [w1] $80,000 is only the par. Par tells you how to split the credit. It doesn't tell you what the land is worth. [w2] $300,000 is what the seller paid for it. That was the seller's cost, and it isn't Grizzly's. [w3] And $340,000 is the appraisal. It's a fair guess, but a price from an active market beats it.

## Where to go next (outro)

That's issuing stock. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll look at preferred stock, and at who gets paid first when there's a dividend. [date] See you there.
