---
number: 1.1
title: Accounts, debits, and credits // in one picture
subtitle: Starting from nothing at all
bear: coins
voice: Gillian
spoken: shine
links: Types of Accounts: the chapter and its practice questions
---

## Two words that only mean left and right (hook)

```screen
# An account is __@ti1 a running list__
[left 38]
image ledger 1:1 w=460
[right]
list plain
- @a1 It follows one thing, // such as __@a1b cash__, or __@a1c a loan__
- @a2 A debit is an amount on __@a2b* the left__
- @a3 A credit is an amount on __@a3b* the right__
- @a4 Neither one means __@a4b=yellow good or bad__
--- @dep
# You put __@ti2 $100 in the bank__
[left 38]
image deposit 1:1 w=480
[right]
list plain
- @u1 In your own books, // cash gets __@u2 a debit__
- @u3 On the bank's statement, // your account gets __@u4 a credit__
big @u5 Who is right? __@u6* Both__
```

An account is [ti1] a running list for one thing in a business. [a1] There's an account for [a1b] cash, and there's one for [a1c] the bank loan. Whatever happens goes on those lists as debits and credits. [a2] A debit is an amount on [a2b] the left side. [a3] A credit is an amount on [a3b] the right side. [a4] And that's all they mean. Neither one is [a4b] good or bad. [dep] So why do people mix them up? Say that you put [ti2] $100 in the bank. [u1] You have more cash, and in your own books, that's [u2] a debit. [u3] Then you get the bank's statement, and it says [u4] credit. [u5] It's the same $100, so who's right? [u6] Both of you are, and soon you'll know why. [title] In this video, we'll open a small business. We'll see [money] where its money came from, [sides] which side goes up, [entries] and how to write an entry. Then we'll add [income] sales and costs, [bank] and come back to your $100. After that, there are [contra] accounts that go the other way, [close] and the end of the year. And last, [back] we'll find a missing number.

## Where the money came from (money)

```screen
# Grizzly Inc. sells __@ti1 coffee from a truck__
[left 38]
image coffeetruck 1:1 w=480
[right]
list plain
- @o1 Its owners paid __@o1b $10,000__ for stock
- @o2 A bank lent it __@o2b $6,000__
- @o3 The truck cost __@o3b $8,000__
--- @has
# What it has always equals __@ti2* where it came from__
stack max=16000 __@h3 Assets__: what it has
- @h1 gray 8000 __@h1b $8,000__ ;; Cash that is left
- @h2 gray 8000 __@h2b $8,000__ ;; The truck
stack @frm max=16000 Where it came from
- @f1 gray 6000 __@f1b $6,000__ ;; Liability: the bank's loan
- @f2 green 10000 __@f2b $10,000__ ;; Equity: the owners' part
eq @q1 __@q1b Assets__ | @q2 = __@q2b liabilities__ | @q3 + __@q3b equity__
```

This is Grizzly Inc., and it sells [ti1] coffee from a truck. [o1] To get started, its owners paid [o1b] $10,000 for stock. [o2] A bank lent it [o2b] $6,000. [o3] And then it bought the truck, for [o3b] $8,000. [has] So what does Grizzly have now? [h1] It has [h1b] $8,000 of cash left, [h2] and a truck that cost [h2b] $8,000. Things like those are called [h3] assets. [frm] And where did it all come from? [f1] [f1b] $6,000 came from the bank. Grizzly has to pay that back, so it's a liability. [f2] The other [f2b] $10,000 came from the owners, and their part is called equity. So the two bars are the same length. [q1] [q1b] Assets equal [q2] [q2b] liabilities [q3] plus [q3b] equity. That's called the accounting equation, and it's always true, because everything a business has [ti2] came from somewhere.

## Which side goes up (sides)

```screen
# Which side goes up? __@ti1 Look at the equation__
svg h=200
<g data-at="as"><text x="220" y="36" text-anchor="middle" font-weight="500">Assets</text><line x1="0" y1="62" x2="440" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="220" y1="62" x2="220" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="106" y="108" text-anchor="middle">Debit</text><text class="ax" x="334" y="108" text-anchor="middle">Credit</text></g>
<text x="106" y="164" text-anchor="middle" data-at="as1" hl="as1*">Up</text>
<text x="334" y="164" text-anchor="middle" data-at="as2">Down</text>
<g data-at="li"><text x="790" y="36" text-anchor="middle" font-weight="500">Liabilities</text><line x1="570" y1="62" x2="1010" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="790" y1="62" x2="790" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="676" y="108" text-anchor="middle">Debit</text><text class="ax" x="904" y="108" text-anchor="middle">Credit</text></g>
<text x="904" y="164" text-anchor="middle" data-at="li1" hl="li1*">Up</text>
<text x="676" y="164" text-anchor="middle" data-at="li2">Down</text>
<g data-at="qu"><text x="1360" y="36" text-anchor="middle" font-weight="500">Equity</text><line x1="1140" y1="62" x2="1580" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="1360" y1="62" x2="1360" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="1246" y="108" text-anchor="middle">Debit</text><text class="ax" x="1474" y="108" text-anchor="middle">Credit</text></g>
<text x="1474" y="164" text-anchor="middle" data-at="qu1" hl="qu1*">Up</text>
<text x="1246" y="164" text-anchor="middle" data-at="qu2">Down</text>
<text x="505" y="40" text-anchor="middle" data-at="li" style="font-size:1.3em">=</text><text x="1075" y="40" text-anchor="middle" data-at="qu" style="font-size:1.3em">+</text>
text @rul Left of the equals sign goes up __@rul1 on the left__, // and right of it goes up __@rul2 on the right__
--- @scl
# Every entry has __@ti2 equal debits and credits__
[left 38]
image scale 1:1 w=460
[right]
list plain
- @s1 A debit is __@s1b not always an increase__
- @s2 A credit is __@s2b not always a decrease__
- @s3 But the debits and credits in an entry // are __@s3b* always the same amount__
```

Now, which side goes up? [ti1] Look at the equation. [as] Assets are on its left, so they go up [as1] on the left, with a debit. [as2] They go down on the right. [li] Liabilities are on the other side of the equals sign, so they're the other way around. They go up [li1] on the right, with a credit, [li2] and down on the left. [qu] Equity is on that side, too. It goes up [qu1] on the right, [qu2] and down on the left. [rul] So left goes up [rul1] on the left, and right goes up [rul2] on the right. [scl] [s1] That means a debit [s1b] isn't always an increase. It is for cash, but not for a loan. [s2] And a credit [s2b] isn't always a decrease. [s3] But in every entry, the debits and the credits are [ti2] equal. [s3b] That's what keeps the two bars the same length.

## The first three entries (entries)

```screen
# First, __@ti1 the owners buy stock__
journal Grizzly Inc. sells stock
- @j1 Dr __@j1b Cash__ | ((@j1c 10,000))
- @j2 Cr __@j2b Common stock__ | ((@j2c 10,000))
text @j3 The debit is first, and __@j3b the credit is under it__, to the right
--- @ln
# Then __@ti2 the bank lends the money__
journal Grizzly Inc. borrows
- @l1 Dr __@l1b Cash__ | ((@l1c 6,000))
- @l2 Cr __@l2b Notes payable__ | ((@l2c 6,000))
text @l3 An asset is up, and __@l3b a liability is up__
--- @csh
# So how much __@ti4 cash is left__?
tacct Cash
- @c1 left Stock | ((@c1b 10,000))
- @c2 left Loan | ((@c2b 6,000))
- @c3 right Truck | ((@c3b=black 8,000))
- @c4 left (total) Balance | ((@c4b 8,000))
text @c5 Its __@c5b* normal balance__ is on the side where it goes up
--- @tk
# Here is the entry for __@ti3 the truck__
journal Grizzly Inc. pays cash for a truck
- @k1 Dr __@k1b Equipment__ | ((@k1c 8,000))
- @k2 Cr __@k2b Cash__ | ((@k2c 8,000))
text @k3 One asset is up, and __@k3b another asset is down__
```

Let's write down what happened. First, [ti1] the owners buy stock. [j1] Cash is an asset, and it goes up, so debit [j1b] cash for [j1c] $10,000. [j2] The owners' part goes up, too, so credit [j2b] common stock for [j2c] the same amount. [j3] The debit is written first, [j3b] and the credit goes under it, a little to the right. [ln] Then [ti2] the bank lends the money. [l1] [l1b] Cash is up again, so debit [l1c] $6,000. [l2] Grizzly also owes more than before, so credit [l2b] notes payable, [l2c] $6,000. [l3] That's [l3b] a liability going up. [csh] So how much [ti4] cash is left? [c1] In the cash account, there's [c1b] $10,000 on the left from the stock, [c2] and [c2b] $6,000 from the loan. [c3] Then Grizzly buys the truck, so [c3b] $8,000 goes out, on the right. [c4] That leaves [c4b] $8,000, on the left. [c5] The side where an account goes up is called its [c5b] normal balance. [tk] And here's the entry for [ti3] the truck. [k1] Debit [k1b] equipment for [k1c] $8,000, [k2] and credit [k2b] cash for [k2c] the same amount. [k3] One asset went up, [k3b] and another one went down. So the total didn't change, and the owners' part didn't, either.

## Sales and costs (income)

```screen
# In Year 1, the truck __@ti1 opens for business__
[left 38]
image coffee-line 1:1 w=480
[right]
list plain
- @i1 It sells __@i1b $30,000__ of coffee
- @i2 It pays __@i2b $18,000__ of costs
- @i3 What is left __@i3b* belongs to the owners__
--- @one
# This is __@ti2 the one picture__ to remember
svg h=430
<g data-at="one"><text x="220" y="36" text-anchor="middle" font-weight="500">Assets</text><line x1="0" y1="62" x2="440" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="220" y1="62" x2="220" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="106" y="108" text-anchor="middle">Debit</text><text class="ax" x="334" y="108" text-anchor="middle">Credit</text></g>
<text x="106" y="164" text-anchor="middle" data-at="one">Up</text>
<text x="334" y="164" text-anchor="middle" data-at="one">Down</text>
<g data-at="one"><text x="790" y="36" text-anchor="middle" font-weight="500">Liabilities</text><line x1="570" y1="62" x2="1010" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="790" y1="62" x2="790" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="676" y="108" text-anchor="middle">Debit</text><text class="ax" x="904" y="108" text-anchor="middle">Credit</text></g>
<text x="904" y="164" text-anchor="middle" data-at="one">Up</text>
<text x="676" y="164" text-anchor="middle" data-at="one">Down</text>
<g data-at="one"><text x="1360" y="36" text-anchor="middle" font-weight="500">Equity</text><line x1="1140" y1="62" x2="1580" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="1360" y1="62" x2="1360" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="1246" y="108" text-anchor="middle">Debit</text><text class="ax" x="1474" y="108" text-anchor="middle">Credit</text></g>
<text x="1474" y="164" text-anchor="middle" data-at="one">Up</text>
<text x="1246" y="164" text-anchor="middle" data-at="one">Down</text>
<text x="505" y="40" text-anchor="middle" data-at="one" style="font-size:1.3em">=</text><text x="1075" y="40" text-anchor="middle" data-at="one" style="font-size:1.3em">+</text>
<line data-at="rv" x1="1474" y1="190" x2="1474" y2="236" style="stroke:var(--quiet);stroke-width:3" />
<g data-at="ex"><line x1="1246" y1="190" x2="1246" y2="212" style="stroke:var(--quiet);stroke-width:3" /><line x1="1246" y1="212" x2="880" y2="212" style="stroke:var(--quiet);stroke-width:3" /><line x1="880" y1="212" x2="880" y2="236" style="stroke:var(--quiet);stroke-width:3" /></g>
<g data-at="rv"><text x="1360" y="272" text-anchor="middle" font-weight="500">Revenues, gains</text><line x1="1140" y1="298" x2="1580" y2="298" style="stroke:var(--text);stroke-width:4" /><line x1="1360" y1="298" x2="1360" y2="426" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="1246" y="344" text-anchor="middle">Debit</text><text class="ax" x="1474" y="344" text-anchor="middle">Credit</text></g>
<text x="1474" y="400" text-anchor="middle" data-at="rv1" hl="rv1*">Up</text>
<text x="1246" y="400" text-anchor="middle" data-at="rv2">Down</text>
<g data-at="ex"><text x="880" y="272" text-anchor="middle" font-weight="500">Expenses, losses</text><line x1="660" y1="298" x2="1100" y2="298" style="stroke:var(--text);stroke-width:4" /><line x1="880" y1="298" x2="880" y2="426" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="766" y="344" text-anchor="middle">Debit</text><text class="ax" x="994" y="344" text-anchor="middle">Credit</text></g>
<text x="766" y="400" text-anchor="middle" data-at="ex1" hl="ex1*">Up</text>
<text x="994" y="400" text-anchor="middle" data-at="ex2">Down</text>
--- @gl
# A gain is __@ti5 not from the main business__
buckets h=200
- @g1 ![coffee-line] Selling coffee
  - @g1b This is its business: // __@g1c revenue__
- @g2 ![old-coffeetruck] Selling the old truck
  - @g3 For more than its book value: // __@g3b* a gain__
  - @g4 For less than its book value: // __@g4b* a loss__
--- @sal
# Sales go up __@ti3 with a credit__
journal Coffee sold in Year 1
- @s1 Dr __@s1b Cash__ | ((@s1c 30,000))
- @s2 Cr __@s2b Sales revenue__ | ((@s2c 30,000))
--- @cst
# Costs go up __@ti4 with a debit__
journal Costs paid in Year 1
- @t1 Dr __@t1b Operating expenses__ | ((@t1c 18,000))
- @t2 Cr __@t2b Cash__ | ((@t2c 18,000))
```

Now the truck [ti1] opens for business. [i1] In Year 1, it sells [i1b] $30,000 of coffee, [i2] and it pays [i2b] $18,000 for milk, beans, wages, and other costs. [i3] Who gets what's left? [i3b] The owners do, so sales and costs are really about equity. [one] This is [ti2] the one picture to remember. [rv] Revenue makes the owners' part bigger, so it goes up where equity does, [rv1] on the right. [rv2] Gains are the same. [ex] Expenses make it smaller, so they go up [ex1] on the left. [ex2] That's the same for losses. [gl] What's a gain, then? [g1] Selling coffee [g1b] is what Grizzly does, so what it gets for coffee is [g1c] revenue. [g2] But suppose it sells its old truck. [ti5] That isn't its main business. [g3] If it gets more than the truck's value in its books, that's [g3b] a gain. [g4] If it gets less, that's [g4b] a loss. [sal] Now the entries. [s1] The coffee brought in cash, so debit [s1b] cash for [s1c] $30,000. [s2] And sales revenue goes up [ti3] with a credit, so credit [s2b] sales revenue [s2c] for the same amount. [cst] The costs are the other way around. [t1] Expenses go up [ti4] with a debit, so debit [t1b] operating expenses for [t1c] $18,000. [t2] That money went out, so credit [t2b] cash [t2c] for the same amount.

## Back to your $100 (bank)

```screen
# The same $100, on __@ti1 two sets of books__
buckets h=200
- @y0 ![wallet] In your books
  - @y1 Cash you have: __@y1b an asset__
  - @y2 It goes up with __@y2b* a debit__
- @b0 ![bank] In the bank's books
  - @b1 Cash it owes you: __@b1b a liability__
  - @b2 It goes up with __@b2b* a credit__
--- @stm
# Your statement comes from __@ti3* the bank's books__
[left 38]
image deposit 1:1 w=480
[right]
list plain
- @c1 The bank credits your account: // __@c1b it owes you more__
- @c2 The bank debits your account: // __@c2b=yellow it owes you less__
--- @wf
# For a bank, deposits are __@ti2 a debt__
logo wells-fargo
stack max=2150 Where Wells Fargo's __@w0 $2.15 trillion__ of assets came from
- @w1 green 1430 __@w1b $1.43 trillion__ ;; Customers' deposits
- @w2 gray 540 __@w2b $540 billion__ ;; Other liabilities
- @w3 gray 180 __@w3b $180 billion__ ;; Equity
text @w4 Its largest liability is __@w4b* its customers' money__
small Rounded, from Wells Fargo's Form 10-K for 2025
```

Now you can answer the question about your $100. There are [ti1] two sets of books. [y0] [y1] In yours, it's cash you have. That's [y1b] an asset, [y2] so it goes up with [y2b] a debit. [b0] [b1] But the bank has to give that money back whenever you ask. So in its books, it's [b1b] a liability, [b2] and it goes up with [b2b] a credit. [stm] And your statement comes from [ti3] the bank's books. [c1] So when the bank credits your account, [c1b] it owes you more. [c2] When it debits your account, [c2b] it owes you less. [wf] You can see that on a real balance sheet. At the end of 2025, Wells Fargo had assets of about [w0] $2.15 trillion. Where did it all come from? [w1] About [w1b] $1.43 trillion was deposits, [ti2] and that's money it owes. [w2] The other liabilities were about [w2b] $540 billion, [w3] and equity was about [w3b] $180 billion. [w4] So the biggest thing that Wells Fargo owes is [w4b] its customers' own money.

## Accounts that go the other way (contra)

```screen
# After a year, the truck is __@ti1 partly used up__
[left 38]
image old-coffeetruck 1:1 w=480
[right]
list plain
- @d1 It cost __@d1b $8,000__
- @d2 It should last __@d2b eight years__
- @d3 So each year uses up __@d3b* $1,000__
--- @dpe
# __@ti2=yellow Do not credit the truck__ itself
journal December 31, Year 1
- @e1 Dr __@e1b Depreciation expense__ | ((@e1c 1,000))
- @e2 Cr __@e2b* Accumulated depreciation__ | ((@e2c 1,000))
text @e3 This is __@e3b a contra account__: it has the opposite balance
--- @bsh
# Now you can see __@ti3 both numbers__
statement Grizzly Inc. ;; Balance sheet, December 31, Year 1 | Year 1
- @n1 __@n1b Equipment, at cost__ | $8,000
- @n2 __@n2b Less accumulated depreciation__ | (1,000)
- @n3 (double) __@n3b=arrow Equipment, net__ | @n3c $7,000
text @n4 The $7,000 is its __@n4b* book value__, or __@n4c* carrying amount__
--- @wfl
# Wells Fargo has __@ti5 a bigger one__
logo wells-fargo
statement Wells Fargo ;; Balance sheet, December 31, 2025 | 2025
- @w5 __@w5b Loans__ | $986 billion
- @w6 __@w6b Less allowance for loan losses__ | (14 billion)
- @w7 (double) __@w7b=arrow Net loans__ | @w7c $972 billion
text @w8 The $14 billion is what it does __@w8b=yellow not expect to collect__
small Rounded, from Wells Fargo's Form 10-K for 2025
--- @mor
# A contra account takes __@ti4 the other side__
table Contra account | It lowers | Balance
- @r1 __@r1b Allowance for credit losses__ | Receivables | @r1c __@r1c+0.3 Credit__
- @r2 __@r2b Discount on bonds payable__ | Bonds payable | @r2c __@r2c+0.3 Debit__
- @r3 __@r3b Treasury stock__ | Equity | @r3c __@r3c+0.3 Debit__
- @r4 __@r4b Sales returns and allowances__ | Sales revenue | @r4c __@r4c+0.3 Debit__
```

Some accounts go the other way on purpose. After a year, the truck is [ti1] partly used up. [d1] It cost [d1b] $8,000, [d2] and it should last [d2b] eight years. [d3] So each year uses up [d3b] $1,000 of it. [dpe] [e1] Debit [e1b] depreciation expense for [e1c] $1,000. [e2] But [ti2] don't credit the truck itself. Credit [e2b] accumulated depreciation [e2c] instead. [e3] That's called [e3b] a contra account. It stays beside another account, and it has the opposite balance. [bsh] So on the balance sheet, you can see [ti3] both numbers. [n1] The truck [n1b] cost $8,000. [n2] Under that, [n2b] the contra account takes off $1,000. [n3] That leaves [n3b] equipment, net, at [n3c] $7,000. "Net" only means after the contra account. [n4] And the $7,000 is called the truck's [n4b] book value, or its [n4c] carrying amount. [wfl] Banks have [ti5] a bigger one. [w5] At the end of 2025, people and companies owed Wells Fargo [w5b] $986 billion on their loans. [w6] A contra account, [w6b] the allowance, takes off $14 billion. [w8] That's the part it [w8b] doesn't expect to collect. [w7] [w7b] So its loans are on the balance sheet at [w7c] $972 billion. [mor] Whatever the contra account is, it takes [ti4] the other side from its partner. [r1] The [r1b] allowance lowers what customers owe, an asset, so it has [r1c] a credit balance. [r2] When a company's bonds sell for less than their face value, [r2b] the discount lowers a liability, so that's [r2c] a debit. [r3] [r3b] Treasury stock is shares that the company bought back. It lowers equity, so it's [r3c] a debit, too. [r4] And [r4b] sales returns lower revenue. That's [r4c] a debit again.

## The end of the year (close)

```screen
# Some accounts __@ti1 start over__ every year
[left 38]
image wipe-board 1:1 w=480
[right]
list plain
- @p1 Assets, liabilities, and equity // __@p1b carry on__ into next year
- @p2 Revenues, gains, expenses, and losses // go __@p2b* back to zero__
- @p3 This is __@p3b* closing the books__
--- @clo
# To empty an account, __@ti2 use the other side__
journal December 31, Year 1
- @k1 Dr __@k1b Sales revenue__ | ((@k1c 30,000))
- @k2 Cr __@k2b Operating expenses__ | ((@k2c=black 18,000))
- @k3 Cr __@k3b Depreciation expense__ | ((@k3c=black 1,000))
- @k4 Cr __@k4b* Retained earnings__ | ((@k4c 11,000))
--- @ret
# Dividends go __@ti3 straight to retained earnings__
tacct Retained earnings
- @m1 right Net income | ((@m1b 11,000))
- @m2 left Dividends | ((@m2b=black 4,000))
- @m3 right (total) Balance | ((@m3b 7,000))
text @m4 A dividend is __@m4b=yellow* not an expense__
--- @chk
# The two sides are __@ti4* still equal__
stack max=23000 Assets on December 31, Year 1: $23,000
- @x1 gray 16000 __@x1b $16,000__ ;; Cash
- @x2 gray 7000 __@x2b $7,000__ ;; Truck, net
stack max=23000 Where they came from: $23,000
- @x3 gray 6000 __@x3b $6,000__ ;; Loan
- @x4 gray 10000 __@x4b $10,000__ ;; Common stock
- @x5 green 7000 __@x5b $7,000__ ;; Retained earnings
```

At the end of the year, some accounts [ti1] start over. [p1] Assets, liabilities, and equity [p1b] carry on. [p2] But revenues and expenses only measure one year, so they go [p2b] back to zero. [p3] That's called [p3b] closing the books. [clo] To empty an account, [ti2] use the other side. [k1] [k1b] Sales revenue has a credit of $30,000, so [k1c] debit it. [k2] The expenses have debits, so credit them: [k2b] [k2c] $18,000 for the costs, [k3] [k3b] and [k3c] $1,000 for depreciation. [k4] The difference is net income, [k4c] $11,000, and it goes to [k4b] retained earnings. [ret] Now look inside [ti3] that account. [m1] [m1b] $11,000 came in from net income. [m2] The owners also took out [m2b] $4,000 of dividends. [m4] A dividend [m4b] isn't an expense, so it skips the income statement and comes off here. [m3] That leaves [m3b] $7,000. [chk] So are the two sides still equal? [x1] Grizzly has [x1b] $16,000 of cash, [x2] and the truck at [x2b] $7,000. [x3] On the other side, there's [x3b] $6,000 for the loan, [x4] [x4b] $10,000 of stock, [x5] and [x5b] $7,000 of retained earnings. It's $23,000 on both sides, so they're [ti4] still equal.

## Find the missing number (back)

```screen
# What if the truck __@ti3 had been an expense__?
columns h=300
- (legend) gray Net income for Year 1
- @f1 An asset: $1,000 // of depreciation | ((@f1b=black $11,000))
- @f2 An expense: // all $8,000 | ((@f2b $4,000))
text @f3 Year 1 looks __@f3b=yellow $7,000 too low__, and so do the assets
--- @puz
# How much did Grizzly Inc. __@ti1 earn in Year 2__?
[left 38]
image teacher 1:1 w=480
[right]
list plain
- @g1 Its assets went up by __@g1b $30,000__
- @g2 Its liabilities went up by __@g2b $10,000__
- @g3 So equity went up by __@g3b* $20,000__
text @g4 That is __@g4b=yellow not all net income__
--- @brg
# Net income is __@ti2 what fills the gap__
bridge h=360 $
- @v1 (start) Equity, // start of Year 2 | ((@v1b=black 17,000))
- @v2 New stock | ((@v2b=black +5,000))
- @v3 Dividends, // down to __@v3c $18,000__ | ((@v3b=black -4,000))
- @v5 (green) Net income | ((@v5b +19,000))
- @v4 (total) Equity, // end of Year 2 | ((@v4b=black 37,000))
text @v6 Leave out the stock, and __@v6b=yellow the owners' own money__ looks like income
```

Now turn it around. What if somebody had recorded the truck [ti3] as an expense on the day it was bought? [f1] The right net income is [f1b] $11,000, after $1,000 of depreciation. [f2] With all $8,000 of the truck in expenses, it would be only [f2b] $4,000. [f3] That's [f3b] $7,000 too low, and the assets are too low by the same amount. [puz] The exam can also hide a number and ask you to find it. How much did Grizzly [ti1] earn in Year 2? You don't get an income statement. [g1] But you know that assets went up by [g1b] $30,000, [g2] and liabilities by [g2b] $10,000. [g3] The rest has to be equity, so that went up by [g3b] $20,000. [g4] But [g4b] not all of it is net income. [brg] [v1] Equity started the year at [v1b] $17,000. [v4] It went up by $20,000, so it has to end at [v4b] $37,000. [v2] The owners bought [v2b] $5,000 of new stock, [v3] and they took [v3b] $4,000 of dividends. That only gets you to [v3c] $18,000. [v5] So the piece that [ti2] fills the gap is net income, and it's [v5b] $19,000. [v6] If you leave out the stock, you count [v6b] the owners' own money as income.

## The whole thing on one screen (recap)

```screen
# Which side does it go on?
recap
- @z1 :wallet: Assets | @z1 Up with __@zz1* a debit__
- @z2 :landmark: Liabilities and equity | @z2 Up with __@zz2* a credit__
- @z3 :coffee: Revenues and expenses | @z3 Revenue like equity, and __@zz3* expenses the other way__
- @z4 :arrow-left-right: A contra account | @z4 __@zz4* The other side__ from its partner
- @z5 :calendar: Year-end | @z5 Revenues and expenses go to __@zz5* retained earnings__
- @z6 :search: A missing number | @z6 Start with __@zz6* the equation__
```

So here's the whole thing. [z1] Assets go up with [zz1] a debit. [z2] Liabilities and equity go up with [zz2] a credit. [z3] Revenue goes up like equity, and [zz3] expenses go the other way. [z4] A contra account takes [zz4] the other side from its partner. [z5] At year-end, revenues and expenses go back to zero, and the difference goes to [zz5] retained earnings. [z6] And when a number is missing, start with [zz6] the equation.

## Where to go next (outro)

[links] That's accounts, debits, and credits. [next] In the next video, it's December 31 at a small movie theater. It has paid for things it hasn't used, and it has used things it hasn't paid for. We'll fix both, with adjusting entries.
