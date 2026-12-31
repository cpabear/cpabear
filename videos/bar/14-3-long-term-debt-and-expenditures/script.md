---
number: 14.3
title: Bonds, a building, and unused vacation: // expenditure or expense?
subtitle: The same three events in two sets of books
bear: journal
question: MCQ-BAR-01133
links: General and Proprietary Long-Term Liabilities: the chapter, practice questions, and a simulation
---

## $2 million, or $183,000? (hook)

```screen
# How much did Polar Point spend?
[left 50]
image new-library 1:1 w=440
[right]
table Polar Point, Year 1 | Amount
- @n1 In the fund's statement | $2,045,000
- @n2 In the city's statement | $183,000
```

A small city called Polar Point did three things this year. It sold some bonds, it bought a building for a library, and its workers saved up some vacation. [n1] Its fund statement says that all of this cost a little over $2 million. [n2] Its government-wide statement says $183,000. It's the same place, the same year, and the same three things, and both numbers are right. [title] In this video, we'll put all three into both sets of books, and see how the numbers get so far apart.

## Each set of books asks its own question (books)

```screen
# Two books, two questions
buckets h=180
- @f ![city-safety-hub] The fund ;; Expenditures
  - @f1 What did we spend from this year's money?
  - @f2 Long-term debt waits until it's ==due==
- @c ![government] The whole city ;; Expenses
  - @c1 What did we use up this year?
  - @c2 Long-term debt goes on right away
```

You met this idea in FAR, with a fire truck. A governmental fund [f] is like a checking account for the year. [f1] It asks what we spent from this year's money, and it calls that an expenditure. [c] The government-wide statements work like a business. [c1] They ask what we used up, and that's an expense. BAR takes it further, because now there's debt. [c2] The city's books record what it owes as soon as it owes it. [f2] The fund doesn't. For long-term debt, the fund waits until a payment is due. So as we go, keep asking two things. Did it take any of this year's money? And did it use anything up?

## The bonds (bonds)

```screen
# The fund has no place for the debt
table July 1, Year 1 | The fund | The city
- @b1 Face value, $2,000,000 | Other financing source | Bonds payable
- @b2 Premium, $40,000 | Other financing source | Added to the debt
- @b3 Issue costs, $30,000 | Expenditure | Expense
- @disc A discount, if there is one | Other financing **use** | Taken off the debt
--- @ent
# The fund's entry adds up to the cash
[left 66]
journal The bond sale, in the fund
- @e1 Dr Cash | 2,010,000
- @e2 Dr Expenditures: issue costs | 30,000
- @e3 Cr Other financing sources: bonds | 2,000,000
- @e4 Cr Other financing sources: premium | 40,000
[right]
image city-bond 1:1 w=380
```

On July 1, Polar Point sells $2 million of 10-year, 4% bonds. Investors like them, so they pay $40,000 extra, and the bank that sells them keeps $30,000 for its work. [b1] The city records a debt for the $2 million. The fund can't, because it doesn't report long-term debt. It got money to spend, though, so it calls that an other financing source. [b2] The $40,000 is another one. In the city's books, it's a premium, and it's added to the debt. [b3] The $30,000 is an expense for the city, and an expenditure for the fund. And that's true even though the bank kept it, and Polar Point never wrote a check. [disc] If the bonds had sold for less than face value, the discount would have a line of its own, too. The fund calls it an other financing use. [ent] So here's the fund's entry. [e1] The cash is only $2,010,000. [e2] The issue costs are on their own line, [e3] the bonds go in at face value, [e4] and the premium has a line, too. Nothing gets netted.

## The building (building)

```screen
# One year in the fund, 40 years in the city
[left 64]
cap The fund: $2,000,000, all in Year 1
blocks 40
- @fund green 1
cap The city: $50,000 a year
blocks 40 ;; Year 1 | Year 40
- @gov green 40
text @half Half of Year 1: **$25,000**
[right]
image currency-option-floor 1:1 w=400
```

On the same day, Polar Point buys the library building for $2 million. It should last 40 years. [fund] The fund spent the money, so the whole $2 million is an expenditure this year. It's called capital outlay. After that, the fund forgets about it. There's no building on its balance sheet. [gov] The city's books keep the building as an asset, and use it up a little each year. $2 million over 40 years is $50,000 a year. [half] And it had the building for half of Year 1, so depreciation is $25,000.

## The first interest payment (interest)

```screen
# December 31: only the city writes something
timeline 0..12 pad=1
- @t1 0 July 1 ;; Bonds sold
- @t2 6 ^ December 31 ;; Six months of interest
- @t3 7 January 1 ;; First payment due
- @t4 12 July 1 ;; Second payment, and principal
journal December 31, in the city's books
- @i1 Dr Interest expense | 38,000
- @i2 Dr Premium on bonds | 2,000
- @i3 Cr Interest payable | 40,000
```

Now the interest. [t1] The bonds pay twice a year, and for now, each payment is $40,000. [t3] The first one is due on January 1. [t2] At December 31, six months have gone by, so the city has to record them. [i3] It owes $40,000. [i2] It also uses up a little of the premium. That's $40,000 over 20 payments, so $2,000 each. [i1] And the expense is what's left, $38,000. What does the fund do on December 31? Nothing. The payment isn't due, so it waits a day. If Polar Point had already set the money aside, it could choose to record it in December, since it's due within a month. [t4] Next July, Polar Point also pays back $200,000 of the bonds. The fund calls that an expenditure. The city doesn't have any expense for it. It just owes less.

## The vacation nobody took (vacation)

```screen
# Has the leave come due?
stack max=90000 Vacation earned this year, and not used: $90,000
- @v2 green 15000 $15,000 ;; Owed now
- @v3 gray 75000 $75,000 ;; Owed someday
[left 50]
list ticks
- @k1 They've earned it
- @k2 It carries over
- @k3 It'll likely be used or paid
[right]
table Year 1 | Amount
- @w1 The city's expense | $90,000
- @w2 The fund's expenditure | 15,000
```

The last one is the vacation. This year, Polar Point's workers earned $90,000 of leave that they haven't used. Does the city owe it? Check three things. [k1] They've already done the work for it. [k2] It carries over to next year. [k3] And it's more likely than not that they'll use it, or get paid for it. [w1] So the city records the whole $90,000 as an expense and a liability. [v2] For the fund, look for the part that has come due. Two people retired in December, and they're owed $15,000 for their unused days. [w2] That's the fund's expenditure. [v3] The other $75,000 won't be paid from this year's money, so the fund leaves it out. Pensions and lawsuits work the same way. The city records what it owes, and the fund waits until it's due.

## Side by side (ledgers)

```screen
# Now both numbers make sense
svg h=570
<rect x="20" y="6" width="780" height="550" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="60" y="74" font-weight="500">The fund: expenditures</text>
<path d="M60 106H760" stroke="var(--text)" stroke-width="3" />
<g data-at="l1"><text x="60" y="158">Bond issue costs</text><text x="760" y="158" text-anchor="end">$30,000</text></g>
<path d="M60 182H760" stroke="var(--line)" stroke-width="2" />
<g data-at="l2"><text x="60" y="234">The building</text><text x="760" y="234" text-anchor="end">2,000,000</text></g>
<path d="M60 258H760" stroke="var(--line)" stroke-width="2" />
<g data-at="l3"><text x="60" y="310">Interest</text><text x="760" y="310" text-anchor="end">0</text></g>
<path d="M60 334H760" stroke="var(--line)" stroke-width="2" />
<g data-at="l4"><text x="60" y="386">Vacation</text><text x="760" y="386" text-anchor="end">15,000</text></g>
<path d="M60 410H760" stroke="var(--line)" stroke-width="2" />
<path d="M60 410H760" stroke="var(--text)" stroke-width="3" />
<g data-at="l5"><text x="60" y="476" font-weight="500">Total</text><text x="760" y="476" text-anchor="end" font-weight="500">$2,045,000</text></g>
<rect x="870" y="6" width="780" height="550" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="910" y="74" font-weight="500">The city: expenses</text>
<path d="M910 106H1610" stroke="var(--text)" stroke-width="3" />
<g data-at="l1"><text x="910" y="158">Bond issue costs</text><text x="1610" y="158" text-anchor="end">$30,000</text></g>
<path d="M910 182H1610" stroke="var(--line)" stroke-width="2" />
<g data-at="l2"><text x="910" y="234">Depreciation</text><text x="1610" y="234" text-anchor="end">25,000</text></g>
<path d="M910 258H1610" stroke="var(--line)" stroke-width="2" />
<g data-at="l3"><text x="910" y="310">Interest</text><text x="1610" y="310" text-anchor="end">38,000</text></g>
<path d="M910 334H1610" stroke="var(--line)" stroke-width="2" />
<g data-at="l4"><text x="910" y="386">Vacation</text><text x="1610" y="386" text-anchor="end">90,000</text></g>
<path d="M910 410H1610" stroke="var(--line)" stroke-width="2" />
<path d="M910 410H1610" stroke="var(--text)" stroke-width="3" />
<g data-at="l6"><text x="910" y="476" font-weight="500">Total</text><text x="1610" y="476" text-anchor="end" font-weight="500">$183,000</text></g>
--- @walk
# From the fund's number to the city's
[left 68]
table What changes | Amount
- @m1 Expenditures | $2,045,000
- @m2 Take out the building | (2,000,000)
- @m3 Put in depreciation | 25,000
- @m4 Add the interest that built up | 38,000
- @m5 Add the leave that isn't due | 75,000
- (total) @m6 Expenses | $183,000
[right]
image bond 1:1 w=360
```

Let's put the two books next to each other. [l1] The issue costs are the same in both. [l2] The building is $2 million in one, and $25,000 in the other. [l3] Interest is zero in the fund, and $38,000 for the city. [l4] Vacation is $15,000, and $90,000. [l5] So the fund has $2,045,000, [l6] and the city has $183,000. [walk] The exam may also give you the fund's number, and ask for the city's. [m1] Start with expenditures. [m2] Take out what you bought, [m3] and put in depreciation. [m4] Add the interest that's built up, [m5] and the leave that isn't due yet, [m6] and there's the expense. In a year when some of the bonds are paid back, you'd take the principal out, too.

## Is it due, or is it used up? (recap)

```screen
# The fund asks if it's due
recap
- @r1 Bonds are sold | @r1b Fund: a source. City: a debt
- @r2 Issue costs | @r2b A cost in both
- @r3 Something is bought | @r3b Fund: all of it. City: depreciation
- @r4 Principal is paid | @r4b Fund: an expenditure. City: less debt
- @r5 Interest, and leave | @r5b Fund: when it's due. City: as it builds up
```

So when you see one of these, first look for whose books it's in. [r1] When bonds are sold, [r1b] the fund has a financing source, and the city has a debt. [r2] Issue costs [r2b] are a cost in both. [r3] When something is bought, [r3b] the fund counts all of it now, and the city spreads it out. [r4] Paying back principal [r4b] is spending for the fund, and just less debt for the city. [r5] And interest and leave [r5b] go in the fund when they're due, and in the city's books as they build up.

## Bonds sold below face value (question)

Here's a question from the book, about a city that sells bonds to build a fire station. This time they sell for less than face value, and you're in the fund's books. You'll need two amounts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three lines explain the cash
[left 56]
table In the capital projects fund | Amount
- (hl@a1) @a1 Source: face value | $6,000,000
- @a2 Use: the 2% discount | (120,000)
- (hl@a3) @a3 Expenditure: issue costs | (50,000)
- (total) @a4 Cash received | $5,830,000
[right]
answers
- @x1 $5,830,000; $0 ;; Only the cash
- @x2 $5,880,000; $50,000 ;; Nets the discount
- @x3 $6,000,000; $0 ;; Misses the costs
- @ok $6,000,000; $50,000
```

You need the source and the expenditure. [a1] The source is the face value, all $6 million. [a2] The bonds sold at 98, so there's a discount of $120,000. That's an other financing use, and it stays on its own line. [a3] The issue costs are an expenditure of $50,000. [a4] Then check it against the cash, and it comes to $5,830,000. [ok] So the answer is $6 million, and $50,000. [x1] $5,830,000 just records the cash. [x2] $5,880,000 takes the discount off the bonds. [x3] And $6 million with zero forgets the issue costs, because the underwriter kept them. That doesn't make them disappear.

## Where to go next (outro)

So the fund wasn't hiding anything, and the city wasn't either. They were asking different questions. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you check a memo about a city's bonds. [next] In the next video, we'll look at the biggest thing that many cities owe, and it isn't bonds. It's what they've promised their retirees. [date] See you there.
