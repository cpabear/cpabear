---
number: 10.1
title: The five steps of revenue
subtitle: With one contract
bear: far
strip: Contract | Obligations | Price | Allocate | Recognize
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## The free phone (hook)

```screen
[left 46]
image store 16:10 ;; A customer walks out of a phone store, happy, with a new phone
note Free phone ;; @ad 2 years of service, $75 a month
[right]
big @customer Revenue on day one?
list plain
- @opt1 ~~@none $0~~
- @opt2 ~~@none+0.1 $75~~
- @opt3 ~~@none+0.2 $1,800~~
big @answer! [g:$720]
```

Here's an ad you've probably seen. [ad] Free phone, when you sign up for two years of service at $75 a month. [customer] A customer signs up, and walks out of the store with the phone. How much revenue does the company record that day? [opt1] Nothing, because the phone was free? [opt2] $75, for the first month? [opt3] Or $1,800, for the whole deal? [none] It's none of those. [answer] It's $720. [title] In the next few minutes, you'll see where that number comes from, and you'll be able to do the same with other contracts on the exam.

## The model (model)

```screen
# ASC 606, Revenue from Contracts with Customers
[left 46]
image handover 4:3 ;; A clerk hands a phone across the counter, and the customer takes it
[right]
text @core Record revenue when the customer gets ==@control control== of what you promised, in the ==@amount amount== you expect to be entitled to in return.
--- @s1-2.5
# Five steps, in order
list numbers
- @s1 Identify the contract ;; The deal with the customer
- @s2 Identify the performance obligations ;; The separate promises
- @s3 Determine the transaction price ;; What you expect to be entitled to
- @s4 Allocate the price ;; A share for each promise
- @s5 Recognize revenue ;; As you keep each promise
small @seller Our example: Polar Co. and the free phone
```

The rules are in ASC 606, and they come down to one idea. [core] Record revenue when the customer gets [control] control of what you promised, in the [amount] amount you expect to be entitled to in return. To apply that idea, you take five steps, in order. [s1] Identify the contract. [s2] Identify the performance obligations, which are just the separate promises. [s3] Determine the transaction price. [s4] Allocate that price to the promises. [s5] And recognize revenue as you keep each promise. [seller] We'll take all five with one company, Polar Co., and one contract: the phone deal.

## Step 1: Identify the contract (step1)

```screen
strip 1
strip done 1 @pass Passes all 5 tests
# Is there a contract?
[left 38]
doc Polar Co. ;; Service agreement
- @doc Phone | $0 today
- @doc Service | 24 months
- @doc Price | $75 a month
small @liab Until a deal passes, cash received is a ==@liab+1 liability==, not revenue
[right]
list tight
- (v@t1) @t1 Both sides approved it and are committed
- (v@t2) @t2 You can tell what each side has a right to
- (v@t3) @t3 You can tell how and when the customer pays
- (v@t4) @t4 It has commercial substance
- (v@t5) @t5 ==@trap Collection is probable==
note @trap Watch the last test on the exam ;; If collection is not probable, there is no contract yet.
```

Step one. Is there a contract? [doc] Not every agreement counts. It has to pass five tests. [t1] Both sides have approved it, and they're committed to it. A signature works, but so does a verbal yes. [t2] You can tell what each side has a right to. [t3] You can tell how and when the customer will pay. [t4] The deal has commercial substance, which means it changes the company's future cash flows. [t5] And it's probable that the company will collect substantially all of the money it's entitled to. [pass] Our customer signed, the terms are clear, and their credit is good. So we have a contract. [trap] Watch that last test on the exam. If collection isn't probable, there's no contract yet. [liab] Any cash that comes in is recorded as a liability, not revenue. It stays there until the deal passes the tests, or until the cash is nonrefundable and the company has nothing left to do.

## Step 2: Identify the performance obligations (step2)

```screen
strip 2
strip done 2 @two Phone and service
# What did Polar promise?
table Is it distinct? | :smartphone: Phone | :radio-tower: Service
- @d1 Useful on its own? ;; Or with things that are easy to get | **Yes** ;; Works on any network | **Yes** ;; Works with a phone they have
- @d2 Separate in this contract? ;; Not combined into one new thing | **Yes** | **Yes**
eq @two 2 | performance obligations
note @warranty gray The one-year warranty in the box is not a promise of its own ;; It only says the phone works as described. Accrue its cost.
```

Step two. What did Polar promise? It's one contract, but look at what's inside: a phone, and two years of service. Is that one promise, or two? A promise stands on its own when it's distinct, and that takes two things. [d1] First, the customer can benefit from it on its own, or with other things that are easy to get. This phone works on any network, so yes. And the service works with a phone the customer already has, so yes again. [d2] Second, it's separate within this contract. Polar isn't combining the phone and the service into one new thing, and neither one changes the other. [two] So Polar has two performance obligations: the phone, and the service. [warranty] What about the one-year warranty in the box? It only promises that the phone works as described. That isn't a separate promise. It's a cost, and Polar accrues it.

## Step 3: Determine the transaction price (step3)

```screen
strip 3
strip done 3 @total $1,800
# What is the price?
blocks 24 pace=0.08 ;; Month 1 | Month 12 | Month 24
- @months dark 24
eq @months $75 × 24 months | @total **= $1,800**
list tight
- (x@free) @free "Free phone" ;; The customer pays $1,800 for everything
- (x@tax) @tax Sales tax ;; Collected for the state, so it is not part of the price
- @interest We assume that any interest in the price is too small to matter
- @later Bonuses, rebates, and refunds are in video 10.3
```

Step three. What's the price? [months] The customer will pay $75 a month, for 24 months. [total] That's $1,800, and it's the transaction price for the whole contract. [free] Notice that the word "free" changes nothing. The customer isn't paying zero for the phone. They're paying $1,800 for everything. [tax] If the bill also shows sales tax, leave it out. Polar only collects it for the state. [interest] And because the customer pays over two years, we'll assume that any interest built into the price is too small to matter. [later] Bonuses, rebates, and refunds can make this step harder, so they get a video of their own.

## Step 4: Allocate the price (step4)

```screen
strip 4
strip done 4 @check $720 and $1,080
# Which promise gets the discount?
stack max=2000 Sold separately, $2,000
- @ssp1 gray 800 $800 ;; Phone
- @ssp2 gray 1200 $1,200 ;; Service, $50 × 24
stack @discount max=2000 This contract, $1,800 after a $200 discount
- @a1 gray 720 $720 ;; Phone, 90% of $800
- @a2 gray 1080 $1,080 ;; Service, 90% of $1,200
- @discount green 200 $200
eq @share $1,800 ÷ $2,000 | **= 90%** |   @check [q:$720 + $1,080 = $1,800]
--- @exception
# One exception
buckets
- @exception There is evidence ;; that the discount belongs to only some of the promises
  - @exception+3 Give it to those alone
- @without There is no such evidence ;; as with Polar's contract
  - @without+1.5 Spread it across all of them
```

Step four is where the free phone gets its number. Ask what each promise would sell for on its own. That's its standalone selling price. [ssp1] Polar sells the same phone by itself for $800. [ssp2] It sells the service by itself for $50 a month, or $1,200 for two years. Bought separately, that's $2,000. [discount] But this customer pays $1,800. So there's a $200 discount, and the question is, which promise gets it? [share] Both do, in proportion. $1,800 is 90% of $2,000, so each promise gets 90% of its own price. [a1] The phone gets $720. [a2] The service gets $1,080. [check] Add them up, and you're back to $1,800. Always check that. [exception] There's one exception. If you have evidence that the whole discount belongs to only some of the promises, give it to those. [without] Without that evidence, spread it across all of them.

## Step 5: Recognize revenue (step5)

```screen
strip 5
strip done 5 @gap Day one, then monthly
# When does the customer get control?
buckets
- @phone The phone: $720 ;; At a point in time
  - image phone-day-one 2:1 ;; The customer opens the box and holds up the phone
  - @phone+1.5 All of it on day one
- @service The service: $1,080 ;; Over time
  - image phone-in-use 2:1 ;; The customer on a call outdoors, with a cell tower behind
  - @month $1,080 ÷ 24 months = **$45 a month**
--- @chart
# Revenue and cash end in the same place
chart h=640 x=0..24 y=0..1800:600 $ xt="0 Day one, 12 Month 12, 24 Month 24" right=360
- @gap area gray 0,720 24,1800 24,1800 0,0 at=1,690 ;; The gap
- @chart line green 0,0 0,720 24,1800 dur=3 at=1.5,1560 ;; Revenue: $720, // then $45 a month
- @cash line dark 0,0 24,1800 dur=3 at=14.5,760 ;; Cash: $75 a month
```

Step five. When does Polar record it? Revenue follows control, so ask when the customer gets control of each promise. [phone] They get control of the phone all at once, when they walk out of the store. That's a point in time, so all $720 is revenue on day one. [service] The service is different. The customer uses it up as Polar provides it, so Polar keeps that promise over time. [month] $1,080 over 24 months is $45 of revenue every month. [chart] Now put the two together. $720 on day one, then $45 a month, until all $1,800 is recorded. [cash] Compare that with the cash, which comes in evenly, at $75 a month. Revenue and cash end in the same place, but they take different paths. [gap] And that gap in the middle has to sit somewhere on the balance sheet.

## The entries (entries)

```screen
# From the first day to the last month
[left 50]
journal Day one
- @asset Dr Contract asset | 720
- @revenue Cr Revenue | 720
small @asset Not a receivable: Polar still owes the service
[right]
journal Each month
- @each Dr Cash | 75
- @earned Cr Service revenue | 45
- @paydown Cr Contract asset | 30
small @cogs On day one, the phone's cost also moves to cost of goods sold
--- @run
# The contract asset runs down to zero
chart h=600 x=0..24 y=0..720:360 $ xt="0 Day one, 12 Month 12, 24 Month 24"
- line green 0,720 24,0 dur=3.4 at=10,500 ;; Contract asset: down $30 a month
- @zero dot green 24,0
```

So let's post it. On day one, Polar has earned $720, but it can't bill for it yet. It gets paid only if it goes on to provide the service. [asset] So the debit isn't accounts receivable. It's a contract asset, for $720. [revenue] And the credit is revenue. [cogs] As with any sale, the phone also moves from inventory to cost of goods sold. [each] Then comes each month. The customer pays $75. [earned] $45 of that is this month's service revenue. [paydown] The other $30 brings down the contract asset. [run] Do that 24 times. $30 a month for 24 months is $720, [zero] and the contract asset is gone.

## The whole thing on one screen (recap)

```screen
# Five steps, one contract
recap
- @r1 Identify the contract | @r1 Passed all 5 tests
- @r2 Identify the performance obligations | @r2 The phone and the service
- @r3 Determine the transaction price | @r3 $1,800
- @r4 Allocate the price | @r4 $720 and $1,080
- @r5 Recognize revenue | @r5 Day one, then month by month
small @facts The steps stay the same. Only the ==@facts+1 facts== change.
```

Here's the whole thing on one screen. [r1] One contract, which passed all five tests. [r2] Two promises. [r3] A price of $1,800. [r4] Split $720 and $1,080. [r5] And revenue on day one for the phone, and month by month for the service. [facts] The steps stay the same on every question. Only the facts change.

## Your turn (question)

Now you try one. This question is from the book. Panda Industries sells a machine, installs it, and maintains it for two years. The question is how much revenue belongs in Year 1. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda Industries: $82,125 in Year 1
[left 56]
table | On its own | Share of $90,000 | Year 1
- @given Machine | $80,000 | @alloc $72,000 | @s5 $72,000
- @given Installation | 10,000 | @alloc 9,000 | @s5 9,000
- @given Maintenance | 10,000 | @alloc 9,000 | @maint 1,125
- (double) Total | @s4 $100,000 | @alloc $90,000 | @sum $82,125
blocks @maint 24 ;; October 1 | 3 of 24 months in Year 1 | 24 months
- @maint+1 green 3
[right]
answers
- @w1 $81,000 ;; Leaves out three months of maintenance
- @w2 $81,250 ;; Takes the whole discount off the machine
- @sum $82,125
- @w3 $91,250 ;; Skips step 4
```

Let's work it. [given] The contract, the three promises, and the $90,000 price are all given, so steps one to three are done for you. [s4] Step four. The standalone prices add up to $100,000, so each promise gets 90% of its own price. [alloc] That's $72,000 for the machine, $9,000 for the installation, and $9,000 for the maintenance. [s5] Step five. The machine and the installation are finished on October 1, so all of that is Year 1 revenue. [maint] The maintenance runs for 24 months, and only three of them fall in Year 1: October, November, and December. Three twenty-fourths of $9,000 is $1,125. [sum] Add the three amounts, and you get $82,125. Each wrong answer comes from missing one part of that. [w1] $81,000 leaves out the three months of maintenance. [w2] $81,250 takes the whole discount off the machine. [w3] And $91,250 skips step four. It's more than the customer is paying, so it can't be right.

## Where to go next (outro)

That's the five-step model. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll slow down on steps one and two: what happens when a contract changes, and how to tell when a bundle is really one promise. [date] See you there.
