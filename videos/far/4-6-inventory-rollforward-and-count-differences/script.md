---
number: 4.6
title: Inventory rollforward // and count differences
subtitle: The count is short. How much of it is really gone?
bear: checklist
question: MCQ-FAR-00935
years: as recorded
---

## A count that was too good (hook)

```screen
# Crazy Eddie counted its inventory in 1986
big @ten The count was about $10 million too high
list
- @how Somebody falsified **count sheets or inventory tickets**
- @who The former chairman admitted it, under oath
- @twice At the end of the next fiscal year, it happened again
small @who Source: SEC Litigation Release No. 15251
```

On March 2, 1986, at the end of its fiscal year, a company called Crazy Eddie counted its inventory. [ten] The count came out about $10 million too high. [how] Somebody had falsified the count sheets, or the inventory tickets. [who] Its former chairman later pleaded guilty, and admitted, under oath, to causing it. [twice] And at the end of the next fiscal year, it happened again. So why would anyone do that to a count sheet? [title] In this video, you'll see what a wrong count does to profit. Then we'll take an honest count that doesn't match the books, and trace every dollar of the difference.

## Inventory and cost share the same dollars (why)

```screen
# More inventory means less cost, and more profit
stack max=100 A true count
- @a1 gray 80 $80 ;; Cost of goods sold
- @a2 green 20 $20 ;; Ending inventory
stack max=100 An inflated count
- @b1 gray 70 $70 ;; Cost of goods sold
- @b2 green 30 $30 ;; Ending inventory
eq Beginning inventory + | @eq1 net purchases - | @eq2 cost of goods sold | @eq3 = **ending inventory**
```

Here's why it matters. Say a store had $100 of goods to sell this year. [a2] The count finds $20 on the shelves, [a1] so the other $80 must have been sold. That's cost of goods sold. [b2] Now somebody changes the count to $30. [b1] Cost of goods sold drops to $70, and profit goes up by $10. Nobody sold anything. [eq1] It's all in this one line. Beginning inventory, plus net purchases, [eq2] less cost of goods sold, [eq3] is ending inventory. Push up the last number, and cost has to come down. And this year's ending inventory is next year's beginning inventory, so next year starts out wrong, too.

## Three records of the same goods (three)

```screen
# What does Sun Bear Co. have on December 31?
cards
- @t1 :book-open: General ledger ;; $204,000
- @t2 :list: Perpetual records ;; $203,000
- @t3 :clipboard-list: Physical count ;; $190,000
text @easy The easy way: write off **$14,000** as shrinkage
text @ask Better: ask what each record **does not know yet**
```

Now for an honest count. Sun Bear Co. sells patio furniture. [t1] Its general ledger says that it has $204,000 of inventory. [t2] It also keeps perpetual records, item by item, and they add up to $203,000. [t3] On December 31, the staff counts everything in the warehouse, and gets $190,000. [easy] So the count is $14,000 short of the ledger. Somebody says it must have been stolen or broken, so call it all shrinkage, and write it off. [ask] Don't do that yet. Shrinkage isn't the difference. It's what's left of the difference after you've explained everything else. So first, ask what each record doesn't know yet.

## Fix the count first (sheet)

```screen
# First, turn the count into what Sun Bear owns
[left 56]
doc Count sheet ;; Sun Bear Co., December 31
- @s0 In the warehouse | $190,000
- @s1 Umbrellas held for Cub Co. | (5,000)
- @s2 Chairs on a truck | 7,000
- @s3 Tables at a garden shop | 8,000
- @s4 (total) Owned | $200,000
[right]
list
- @s1 On consignment **from** Cub
- @s2 Bought FOB shipping point
- @s3 On consignment **to** the shop
note @s5 No entries here ;; The books already have these three right.
```

Start with the count sheet. [s0] It says what was in the building, and that's not the same as what Sun Bear owns. We did this in video 4.1. [s1] $5,000 of umbrellas are only there on consignment, and they belong to Cub Co. Take them out. [s2] $7,000 of chairs are still on a truck, bought FOB shipping point. They're Sun Bear's, so add them. [s3] And $8,000 of tables are sitting in a garden shop, on consignment from Sun Bear. Add those, too. [s4] So Sun Bear owns $200,000. [s5] And notice, there are no journal entries yet. The books had all three of these right. It's only the count that couldn't see them.

## Then fix the books (books)

```screen
# Next, correct what the books got wrong
table | Ledger | Records
- @k0 Balance | $204,000 | $203,000
- @k1 Broken lamps, sent back to the vendor | @k1c (1,000) | @k1b Already out
- @k2 Benches, FOB destination, still on the road | (4,000) | (4,000)
- @k3 Cushions that arrived with no invoice | 3,000 | 3,000
- @k4 (total) Corrected | $202,000 | $202,000
```

Now the books. [k0] The ledger is $1,000 higher than the perpetual records, so start there. [k1] In December, Sun Bear sent some broken lamps back to the vendor. [k1b] The warehouse took them out of its records, but nobody told the ledger. The debit memo that went back with them shows that the lamps are gone, [k1c] so the ledger is the one that's wrong. [k2] The next one is wrong in both. Sun Bear recorded $4,000 of benches when the invoice came in. But they were bought FOB destination, and they were still on the road. They weren't Sun Bear's yet, so take them out. [k3] And $3,000 of cushions showed up on December 30 with no invoice. They got counted, but nobody recorded them. Put them in. [k4] Now both sets of books say $202,000.

## What is left is shrinkage (left)

```screen
# Only $2,000 is really missing
eq @g1 $202,000 on the books | @g2 - $200,000 owned | @g3 **= $2,000**
stack max=14000 Where the $14,000 came from
- @h1 gray 10000 $10,000 ;; What the count could not see
- @h2 gray 2000 $2,000 ;; Errors, net
- @h3 green 2000 $2,000 ;; Shrinkage
```

[g1] The books should say $202,000. [g2] Sun Bear owns $200,000. [g3] Nothing else explains that last $2,000, so that's the shrinkage: goods that were stolen, broken, or lost. Look at what was hiding in the $14,000. [h1] $10,000 of it was just the count, looking at the building and not at who owns what. [h2] The mistakes in the books net out to another $2,000. [h3] Only $2,000 was really gone. If Sun Bear had written off the whole $14,000, cost of goods sold would've been $12,000 too high. And nobody would've gone looking for the mistakes.

## Four entries, not one (entries)

```screen
# Each cause gets its own entry
[left 56]
tacct Inventory
- @j0 left Ledger | 204,000
- @j3 left Cushions | 3,000
- @j1 right Lamps | 1,000
- @j2 right Benches | 4,000
- @j4 right Shrinkage | 2,000
- @j5 left (total) Balance | 200,000
[right]
list plain
- @j1 Dr Accounts payable ;; For the lamps and the benches
- @j3 Cr Goods received not invoiced ;; For the cushions
- @j4 Dr Cost of goods sold ;; For the shrinkage
```

Each cause gets its own entry. [j0] The ledger starts at $204,000. [j1] The lamps went back, so credit inventory for $1,000, and debit accounts payable. Sun Bear doesn't have to pay for them. [j2] The benches come out of payables, too, $4,000. [j3] The cushions go the other way. Debit inventory for $3,000, and credit a liability, goods received not invoiced. [j4] And the shrinkage is the only one that goes to expense. Debit cost of goods sold for $2,000. [j5] That takes inventory to $200,000, exactly what Sun Bear owns.

## The rollforward (roll)

```screen
# The rollforward explains the whole year
statement Inventory | As recorded | Corrected
- @f1 Beginning balance | $180,000 | $180,000
- @f2 Purchases | 960,000 | @f2b 959,000
- @f3 Returns to vendors | (5,000) | @f3b (6,000)
- @f4 Cost of goods sold | (931,000) | (931,000)
- @f5 Shrinkage | | (2,000)
- @f6 (double) Ending balance | $204,000 | $200,000
```

With those fixed, you can roll the account forward, from January 1 to December 31. [f1] Start with last year's ending balance. [f2] Purchases were $960,000. [f2b] Take out the benches and put in the cushions, and it's $959,000. [f3] Returns to vendors [f3b] go up by the $1,000 of lamps. [f4] Cost of goods sold comes from the sales records. [f5] Then shrinkage gets a line of its own, so that anyone reading this can see it. [f6] And it ends at $200,000. Every line comes from a document. If you ever find yourself filling in a line just to make the total work, stop. That's how a mistake gets buried.

## Two things that are not shrinkage (more)

```screen
# Missing, damaged, or never recorded
table What the count finds | What to do
- @m1 Goods are missing | Dr Cost of goods sold
- @m2 Goods are there, but damaged | Write them down to NRV: a loss
- @m3 A periodic system, with no records // to compare | It is already in cost of goods sold
```

Two quick warnings before the recap. [m1] Shrinkage is for goods that are missing. [m2] If they're there, but they're damaged, that's a write-down to net realizable value, and it's a separate loss. [m3] And if a company uses a periodic system, it has no perpetual records to compare with. Whatever the count doesn't find is already in cost of goods sold, so don't record it again. You can estimate how much is missing with the gross profit method from the last video.

## The whole thing on one screen (recap)

```screen
# From three numbers to one
recap
- @r1 Fix the count | @r1b Only what you own
- @r2 Fix the books | @r2b Returns, cutoff, missing invoices
- @r3 Compare the two | @r3b What is left is shrinkage
- @r4 Make the entries | @r4b One for each cause
- @r5 Roll it forward | @r5b Every line from a document
```

Here it is on one screen, and the order matters. [r1] Fix the count, [r1b] so it has only what you own, and all of what you own. [r2] Fix the books, [r2b] for returns, cutoff, and goods with no invoice. [r3] Then compare the two, [r3b] and what's left is shrinkage. [r4] Make one entry [r4b] for each cause. [r5] And roll the balance forward, [r5b] with a document behind every line.

## Your turn (question)

Now you try one from the book. Kodiak's count doesn't match its records, and there are four reasons. For each one, ask which number is wrong. Is it the count, or is it the books? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Is the count wrong, or are the books?
table What happened | The count | The books
- @b1 Held for a supplier, and counted | @b2 Take it out | @b2 Right
- @c1 Out at a retailer, and not counted | @c2 Add it | @c2 Right
- @d1 FOB shipping point, in transit | @d2 Add it | @d2 Right
- @a1 FOB destination, in transit | @a2 Right | @a3 **Take it out**
--- @ans
# Kodiak: the goods bought FOB destination
answers
- @ok Goods bought FOB destination... ;; Not Kodiak's yet, but the books say so
- @x1 Goods bought FOB shipping point... ;; Kodiak's, and already recorded
- @x2 Goods held on consignment... ;; Fix the count, not the ledger
- @x3 Goods Kodiak placed on consignment... ;; Fix the count, not the ledger
```

An entry fixes the books, so look for the item that the books got wrong. Start with the consignments. [b1] These goods belong to a supplier, but the staff counted them. [b2] So the count is wrong, and it comes down. The books never had them. [c1] These goods are Kodiak's, and nobody counted them, because they're at a retailer. [c2] The count is wrong again, and it goes up. [d1] Next, the goods in transit, bought FOB shipping point. They're Kodiak's already, and the invoice is recorded. [d2] So the books are right, and the count has to catch up. [a1] And the last one was bought FOB destination. It's still on the road, so it isn't Kodiak's yet. [a2] The count is right to leave it out. [a3] But Kodiak recorded the invoice on December 31, so the books are too high. [ans] [ok] That's the one that needs an entry. Take it out of inventory, and out of accounts payable. [x1] The other goods in transit are in the books, right where they belong. [x2] The supplier's goods only need to come off the count sheet, [x3] and the goods at the retailer only need to go on it. If you made an entry for any of those, you'd be breaking a ledger that was right.

## Where to go next (outro)

That's the inventory rollforward, and that's the end of this unit. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll move on to the things a company buys to keep, and what belongs in their cost. [date] See you there.
