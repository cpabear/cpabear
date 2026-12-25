---
number: 7.5
title: Commitments, guarantees, // warranties, and premiums
subtitle: Four promises, and which ones are liabilities
bear: star
strip: Commitment | Guarantee | Warranty | Premium
question: MCQ-FAR-01206
---

## Four promises (hook)

```screen
# Polar Co. made four promises in Year 1
cards
- @c :factory: Commitment ;; Buy a machine // for $800,000
- @g :handshake: Guarantee ;; Back a loan of // $600,000
- @w :wrench: Warranty ;; Fix any kettle // that breaks
- @p :gift: Premium ;; A free mug // for 4 labels
big @ask Which ones are on the balance sheet?
```

Polar Co. makes kettles and sells tea, and in Year 1 it made four promises. [c] It signed a contract to buy a machine for $800,000. [g] It promised to pay a supplier's loan, if the supplier can't. [w] It promised to fix any kettle that breaks. [p] And it's giving away a mug to anyone who sends in four labels from its tea. [ask] Which of those promises are on the balance sheet? Here's the odd part. The machine is the biggest one, and the most certain, and it isn't there. The loan will probably never cost Polar a cent, and it is. [title] In this video, you'll find out why, and you'll learn how to put a number on each one.

## The commitment (commit)

```screen
strip 1
strip done 1 @note $700,000 in the notes
# No machine yet, so nothing is owed
[left 54]
doc Purchase contract ;; Signed December 1, Year 1
- @price Price | $800,000
- @dep Paid at signing | 100,000
- @left (total) (hl@note) Left to pay | $700,000
- Delivery | June, Year 2
[right]
list
- @not **No liability** until it arrives
- @note Disclose what is **left to pay**
- @top A take-or-pay contract gets a note, too
--- @exc
# The exception: the goods lose value first
stack max=60 A firm order for copper: $60,000
- @mkt gray 52 $52,000 ;; What the copper is worth now
- @loss green 8 $8,000 ;; Loss
journal December 31, Year 1
- @dr Dr Loss on purchase commitment | 8,000
- @cr Cr Liability on purchase commitment | 8,000
```

Start with the machine. A commitment is a promise to do something later. The machine comes in June, and Polar pays for it then. [not] Until then, the machine isn't Polar's, and the rest of the price isn't owed. So there's no liability to record. [price] But an $800,000 deal is a big thing to leave out, so Polar discloses it. How much? [dep] It paid $100,000 when it signed, and that's on the books already. [left] So the note shows what's left to pay, [note] $700,000, not the price. [top] You'll see the same idea in a take-or-pay contract, where the buyer has to pay for a minimum amount, whether it takes the goods or not. [exc] There is one exception. Polar also has a firm order for copper at $60,000, and it can't cancel. [mkt] By December, the price has dropped, and that copper is worth $52,000. [loss] Polar is stuck paying $8,000 too much, and it has no firm sales that would cover it. That loss has already happened. [dr] So debit the loss now, [cr] and credit a liability, before a single pound arrives. And if the price had gone up? Record nothing. It only works for losses.

## The guarantee (guarantee)

```screen
strip 2
strip done 2 @f0 $18,000 liability
# A guarantee is two promises in one
timeline 0..3 pad=150
- @open 0 Day one ;; Polar backs a // $600,000 loan
- @open 3 Year 3 ;; The loan is due
- @pay span gray 0..3 Pay, but only if the supplier does not
- @ready span row=2 green 0..3 Stand ready to pay, the whole time
list
- @f0 Standing ready goes on the books at **fair value**
- @fee Here, that is the fee Polar charged: **$18,000**
--- @cols
# The liability fades, but the note stays
[left 50]
columns h=400 $ bare
- @cols Day one // $18,000 | 18000
- @y1 Year 1 // $12,000 | 12000
- @y2 Year 2 // $6,000 | 6000
- @y3 Year 3 // $0 | 0
[right]
list
- @inc $6,000 a year goes to income
- @max The note: **$600,000 maximum**
- @rem It is there **even if paying is remote**
- @par Its own subsidiary: only a note
```

Now the guarantee. [open] A supplier borrows $600,000 for three years, [pay] and Polar promises the bank that it'll pay if the supplier doesn't. The supplier is in great shape, so that'll probably never happen. So why record a liability? Because there's a second promise in there. [ready] For three years, Polar has to stand ready to pay. That one's certain, and it starts on day one. [f0] So it goes on the books right away, at its fair value. [fee] Polar isn't related to the supplier, and it charged a fee of $18,000, so that fee is the fair value. Debit cash, and credit a guarantee liability. With no fee, Polar would have to estimate it. The chance of having to pay is accounted for separately, under the credit loss rules, because it's a loan. [cols] Then time goes by. [y1] Every year that nothing happens, Polar is released from some of the risk, [y2] so the liability comes down, [y3] until it's gone. [inc] The $6,000 a year goes to income. [max] The note is a different number. It shows the most Polar could ever have to pay, $600,000. [rem] And Polar has to disclose that even if the chance is remote. [par] There's one exception to recording it, and it's for companies in the same family. When a parent guarantees its own subsidiary's debt, or the other way around, it's disclosed, but there's no liability.

## Two kinds of warranty (kinds)

```screen
strip 3
# First, ask what the warranty is for
buckets
- @as It works the way it should
  - @as1 An **assurance-type** warranty
  - @as2 Comes with the kettle
  - @as3 Expense the cost **when you sell**
- @sv It does something extra
  - @sv1 A **service-type** warranty
  - @sv2 Sold on its own, or adds a service
  - @sv3 Earn the **revenue** over the coverage
--- @t
strip done 3 @bal2 $10,000 liability
# Two years in the warranty account
tacct Warranty liability
- @acc1 right Year 1: 10,000 × 4% × $25 | 10,000
- @paid1 left Year 1 repairs | 3,000
- @bal1 right (total) End of Year 1 | 7,000
- @acc2 right Year 2: 12,000 × 4% × $25 | 12,000
- @paid2 left Year 2 repairs | 9,000
- @bal2 right (total) End of Year 2 | 10,000
text @exp The expense goes in the year of the **sale**, not the repair
```

Third, the warranty. There are two kinds, so sort them first. [as] If it only promises that the kettle works the way it should, [as1] it's an assurance-type warranty. [as2] That's the one that comes in the box. [as3] Polar estimates the cost, and expenses it when it sells the kettle. [sv] If it does more than that, [sv2] or the customer buys it separately, [sv1] it's a service-type warranty. [sv3] Then it's revenue. Polar defers it, and earns it over the time it covers. Polar's is the first kind. [t] Watch the liability over two years. In Year 1, Polar sells 10,000 kettles. [acc1] About 4% will break, and each repair costs $25. That's $10,000. Debit warranty expense, and credit the liability, [exp] in the year of the sale. [paid1] During the year, it spends $3,000 on repairs. That isn't an expense again. It comes out of the liability, [bal1] and leaves $7,000. In Year 2, it sells 12,000, [acc2] and that adds $12,000. [paid2] Repairs cost $9,000, some on old kettles and some on new ones. It doesn't matter which. They all come out of the same account. [bal2] That leaves $10,000 at the end of Year 2. So what's Year 2's expense? [pause 1.5] $12,000. Not the $9,000 that Polar spent.

## The free mug (premium)

```screen
strip 4
strip done 4 @owe $6,000 liability
# Count the mugs, not the labels
eq @lab 50,000 labels sold | @pct × 40% sent in | @lab2 **= 20,000**
eq @div 20,000 ÷ 4 per mug | @mug **= 5,000 mugs**
eq @cost 5,000 × $3 each | @costb **= $15,000**
--- @some
# Some of the mugs are still owed
stack max=15 Premium expense, Year 1: $15,000
- @sent gray 9 3,000 mugs: $9,000 ;; Already sent
- @owe green 6 2,000 mugs: $6,000 ;; Still owed
journal December 31, Year 1
- @dr Dr Premium expense | 6,000
- @cr Cr Estimated premium liability | 6,000
text @warn If a question defers revenue instead, follow its method.
```

Last, the free mug. Polar sold the tea in Year 1, so the cost of the mugs belongs in Year 1 too, even the ones it hasn't sent yet. [lab] It sold 50,000 packs, with one label on each. [pct] From past offers, it expects people to send in 40% of them. [lab2] That's 20,000 labels. [div] Now the step everybody forgets. It takes four labels to get one mug. [mug] So that's 5,000 mugs, [cost] at $3 each, [costb] and the expense is $15,000. [some] By the end of the year, [sent] Polar has already sent 3,000 mugs, and expensed them. [owe] The other 2,000 are still owed. [dr] So debit premium expense for the last $6,000, [cr] and credit a liability. One warning. Under the revenue standard, an offer like this is often treated as part of the sale instead, [warn] with some of the revenue deferred. So follow the method that the question describes.

## Which ones are liabilities? (recap)

```screen
# Four promises, sorted
table Promise | On the balance sheet | Remember
- @r1 Commitment | @r1b Nothing, unless there is a loss | @r1c Disclose what is left to pay
- @r2 Guarantee | @r2b Fair value of standing ready | @r2c Disclose the maximum
- @r3 Warranty | @r3b Repairs still expected | @r3c Expense it at the sale
- @r4 Premium | @r4b Prizes still owed | @r4c Divide by labels per prize
```

Let's put the four side by side. [r1] A commitment [r1b] isn't on the balance sheet, unless the goods have lost value. [r1c] Disclose what's left to pay. [r2] A guarantee [r2b] goes on at the fair value of standing ready, [r2c] and the maximum is always in the notes. [r3] A warranty liability [r3b] is the repairs you expect, less the repairs you've paid for, [r3c] and the expense goes in the year of the sale. [r4] And a premium liability [r4b] is the prizes you still owe. [r4c] Just remember to divide. If you want one idea behind it all, ask what's already happened. A sale has happened. A promise to stand ready has started. A machine that comes in June hasn't.

## Your turn (question)

Now you try one from the book. Kodiak Corp. has four promises to buy raw materials, and only one of them belongs on this year's income statement. For each one, ask whether Kodiak can get out of it, and what the materials are worth now. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Stuck, and paying more than market
[left 52]
table fit Contract | Stuck with it? | Price is... | Loss?
- @a First | @a1 No | Above market | @a2 No
- @b Second | Yes | @b1 Below market | @b2 No
- @c Third | Yes | @c1 At market | @c2 No
- @d (hl@ok) Fourth | @d1 Yes | @d2 Above market | @ok Yes
[right]
answers
- @x1 A purchase order that Kodiak may cancel... ;; It can walk away
- @x2 A noncancelable contract priced below... ;; A good deal, not a loss
- @x3 A noncancelable contract priced at... ;; The price has not fallen yet
- @ok A noncancelable contract priced above...
```

A commitment puts a loss on the books when two things are true. Kodiak is stuck with it, and the price is higher than the market. [a] Take the first one. The price is above the market, [a1] but Kodiak can cancel. [x1] [a2] It'll just walk away, so there's no loss. [b] It's stuck with the second one, [b1] but the price is below the market. [x2] [b2] That's a good deal, and you don't record a gain on it. [c] The third [c1] is right at the market today. [x3] Kodiak thinks that prices will fall next year, but they haven't yet. [c2] So there's no loss this year. [d] And the fourth one? [d1] Kodiak can't cancel, [d2] and the price is above the market. No customer has agreed to a price that would cover it, either. [ok] So Kodiak records the loss now, just like Polar did with its copper.

## Where to go next (outro)

Four promises, and each one goes on the books when something has actually happened. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with ranges, guarantees, and purchase obligations in it. [next] In the next video, a vendor says that you owe more than your books do, and you'll track down every dollar of the difference. [date] See you there.
