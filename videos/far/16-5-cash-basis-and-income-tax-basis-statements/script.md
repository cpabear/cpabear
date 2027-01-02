---
number: 16.5
title: Cash basis and // income tax basis statements
subtitle: When full GAAP is more than you need
bear: scale
voice: Boyd
spoken: shine
links: Modified Cash Basis: the chapter, practice questions, and a simulation
---

## Who has to use GAAP? (hook)

```screen
# Does every business __@ti1 have to follow GAAP__?
buckets h=200
- @p1 ![shares] Its stock trades in public
  - @p1b Yes, with __@p1c* very few exceptions__
- @p2 ![theater] A small private business
  - @p2b Often, __@p2c* it does not__
small @p0 GAAP: generally accepted accounting principles
--- @p3
# Its owners and its bank may want __@p3b something simpler__
[left 38]
image report 1:1 w=440
[right]
list plain
- @p3c The cash basis, or // __@p3d the numbers on its tax return__
- @p4 What do the statements __@p4b look like__?
- @p4c What are they __@p4d called__?
```

Does every business [ti1] have to follow [p0] GAAP? [p1] If its stock trades in public, [p1b] yes, with [p1c] very few exceptions. [p2] But a small private business? [p2b] Often, [p2c] it doesn't. [p3] If its owners and its bank are happy with [p3b] something simpler, it can use [p3c] the cash basis, or [p3d] the numbers on its tax return. You need to know [p4] what those statements [p4b] look like, [p4c] and what they're [p4d] called. [title] In this video, we'll do the books of a small movie theater. [choice] What can it choose from? [cash modified support] We'll do its first year on the cash basis, and then we'll fix what cash gets wrong. [titles notes] We'll see what its statements are called, and what comes with them. [real] We'll look at a real one. [tax timing] And then we'll follow the tax return instead.

## What can it choose from? (choice)

```screen
# Cub Entertainment runs __@ti1 a small movie theater__
[left 38]
image cub-owners 1:1 w=480
[right]
list plain
- @c1 Two friends __@c1b own it__
- @c2 One bank __@c2b lent it money__
- @c3 Who else reads its statements? // __@c3b* Nobody__
--- @fw
# A special purpose framework is __@ti2* a basis other than GAAP__
cards h=190
- @f1 ![cash] __@f1b* Cash__ ;; Or modified cash
- @f2 ![tax-return] __@f2b* Income tax__ ;; The tax return's rules
- @f3 ![insurance] __@f3b Regulatory__ ;; Rules for insurers
- @f4 ![contract] __@f4b Contractual__ ;; A loan agreement
small @f5 An older name for most of them: __@f5b other comprehensive bases of accounting__ (OCBOA)
```

This is Cub Entertainment, and it runs [ti1] a small movie theater. [c1] Two friends [c1b] own it, [c2] and one bank [c2b] lent it money. [c3] Who else reads its statements? [c3b] Nobody. So full GAAP may cost more than it's worth. [fw] What it can use instead is called a special purpose framework. That just means [ti2] a basis other than GAAP. [f1] There's [f1b] the cash basis, or a modified version of it. [f2] There's [f2b] the income tax basis, which follows the tax return. [f3] There are the rules of [f3b] a regulator, like the state that watches over an insurance company. [f4] And there are rules that are written into [f4b] a contract. [f5] You may also see an older name, [f5b] other comprehensive bases of accounting.

## Year 1, on the cash basis (cash)

```screen
# Year 1: __@ti1 follow the cash__
[left 38]
image new-speakers 1:1 w=480
[right]
table Cub Entertainment, Year 1 | Cash
- @a1 Collected from customers | $180,000
- @a2 Wages and rent | (120,000)
- @a3 Borrowed from the bank | 30,000
- @a4 A new sound system | (50,000)
- (total) @a5 Receipts over disbursements | ((@a5b $40,000))
--- @bad
# What does cash __@ti2=yellow get wrong__?
buckets h=200
- @b1 ![loan] The loan
  - @b1a It __@b1b=yellow looks like revenue__
  - @b1c The theater has to __@b1d pay it back__
- @b2 ![projector] The equipment
  - @b2a It is __@b2b=yellow all in Year 1__
  - @b2c The theater will use it __@b2d for years__
```

Let's do Cub's first year. On the pure cash basis, you just [ti1] follow the cash. [a1] Customers paid $180,000. [a2] Wages and rent took 120,000. [a3] The bank lent it 30,000. [a4] And it bought a new sound system for 50,000. [a5] So more came in than went out, by [a5b] $40,000. It's simple, and nobody can argue with it. [bad] But what does it [ti2] get wrong? [b1] Look at the loan. [b1a] It [b1b] looks like revenue, [b1c] and Cub has to [b1d] pay it back. [b2] And the sound system? [b2a] The whole cost is [b2b] in Year 1, [b2c] though the theater will use it [b2d] for years.

## Fix what cash gets wrong (modified)

```screen
# The __@ti4 modified cash basis__ __@ti1* spreads the cost__
stack @s0 max=50 Cash basis: the expense
- @s1 gray 50 __@s1b=black $50,000__ ;; Year 1
stack @m0 max=50 Modified cash basis: the expense
- @m1 green 10 __@m1b* $10,000__ ;; Year 1
- @m2 green 10 $10,000 ;; Year 2
- @m3 green 10 $10,000 ;; Year 3
- @m4 green 10 $10,000 ;; Year 4
- @m5 green 10 $10,000 ;; Year 5
--- @cmp
# Two changes, and Year 1 __@ti2 makes more sense__
table Cub Entertainment, Year 1 | Cash basis | Modified
- @t1 Collected from customers | $180,000 | $180,000
- @t2 Wages and rent | (120,000) | (120,000)
- @t3 Bank loan | 30,000 | __@t3b* 0__
- @t4 Sound system | (50,000) | __@t4b* (10,000)__
- (total) @t5 Excess | __@t5c=black $40,000__ | ((@t5b $50,000))
--- @bs
# Where did __@ti3 the loan and the speakers__ go?
[left 36]
image ledger 1:1 w=420
text @k0 In the bank on January 1: // __@k0b $20,000__
[right]
statement Cub Entertainment ;; Modified cash basis | December 31, // Year 1
- @k1 Cash | $60,000
- @k2 Sound system, net | __@k2b* 40,000__
- (total) @k3 Total assets | $100,000
- @k4 Bank loan | __@k4b* $30,000__
- @k5 Owners' equity | 70,000
- (total) @k6 Liabilities and equity | $100,000
```

The [ti4] modified cash basis starts with cash, and fixes the worst of that. Take the sound system. [s0] On the cash basis, Year 1 gets [s1] the whole [s1b] $50,000. [m0] Now treat it the way GAAP does, and [ti1] spread the cost over its five years. [m1] That's [m1b] $10,000 in Year 1, [m2] and the same in Year 2, [m3] Year 3, [m4] Year 4, [m5] and Year 5. [cmp] So here's Year 1 [ti2] again. [t1] The customers' money [t2] and the wages and rent stay as they are. [t3] The loan [t3b] isn't revenue anymore. [t4] The sound system costs [t4b] 10,000. [t5] And the answer goes from [t5c] $40,000 [t5b] to $50,000. [bs] And where did [ti3] the loan and the speakers go? They're here. [k0] Cub began the year with [k0b] $20,000 in the bank, so it ends with [k1] $60,000. [k2] The sound system is an asset, [k2b] $40,000 after depreciation. [k3] That's $100,000 in all. [k4] The loan is [k4b] a liability, [k5] and the rest is the owners' equity. [k6] It balances.

## Which changes are allowed? (support)

```screen
# A change needs __@ti1* substantial support__
[left 38]
image magnifier 1:1 w=440
[right]
big @g1 Would GAAP __@g1b* do it, too__?
list plain
- @g2 Yes: you __@g2b may make the change__
- @g3 No: you __@g3b=yellow may not__
- @g4 Then use the same ones __@g4b every year__
--- @ex
# Would GAAP __@ti2 do it, too__?
buckets h=170
- @y0 ![stamp] Yes
  - @y1 Record a loan as __@y1b a liability__
  - @y2 Hold inventory __@y2b until it is sold__
  - @y3 Accrue __@y3b income taxes__
- @n0 ![signing-no] No
  - @n1 Spread __@n1b=yellow office salaries__ over years
  - @n2 Write equipment __@n2b=yellow up to an appraisal__
  - @n3 Count revenue __@n3b=yellow at the order__
```

So can Cub change whatever it likes? No. Each change needs [ti1] substantial support. That sounds hard, but you only have to ask one question. [g1] Would GAAP [g1b] do it, too? [g2] If it would, you [g2b] may make the change. [g3] If it wouldn't, [g3b] you may not. [g4] And once you pick a change, [g4b] use it every year. [ex] Let's [ti2] try it. [y0] These are fine. [y1] A loan is [y1b] a liability. [y2] Popcorn in the storeroom is inventory [y2b] until it's sold. [y3] And you may accrue [y3b] income taxes. [n0] But these aren't. [n1] You can't spread [n1b] office salaries over five years. [n2] You can't write the projector [n2b] up to its appraised value. [n3] And you can't count revenue [n3b] when somebody only places an order. GAAP wouldn't do any of those.

## What are the statements called? (titles)

```screen
# The numbers are right. __@ti1=yellow What is wrong__?
doc Cub Entertainment ;; Year 1
- @d0 ~~@d0b Income statement~~
- @d1 Revenue | $180,000
- @d2 Expenses | 130,000
- @d3 Excess | $50,000
text @d4 "Income statement" __@d4b* tells the reader: this is GAAP__
--- @bt
# Not a "balance sheet": __@ti2 name the basis__
table Basis | Its title
- @u1 Cash | __@u1b* Statement of assets and liabilities // arising from cash transactions__
- @u2 Modified cash | Statement of assets, liabilities, and // equity __@u2b* (modified cash basis)__
- @u3 Income tax | Statement of assets, liabilities, and // equity __@u3b* (income tax basis)__
--- @it
# And not an "income statement"
table Basis | Its title
- @v1 Cash | __@v1b* Statement of cash receipts // and disbursements__
- @v2 Modified cash | Statement of revenues and expenses // __@v2b* (modified cash basis)__
- @v3 Income tax | Statement of revenues and expenses // __@v3b* (income tax basis)__
```

Now Cub's accountant prints the page. [d0] Look at it. [d1] The revenue is right, [d2] the expenses are right, [d3] and the total is right. So [ti1] what's wrong? [d0b] The title. [d4] A plain title like "Income statement" [d4b] tells the reader that this is GAAP, and it isn't. [bt] So the title has to [ti2] say which basis you used. Take the balance sheet. On the pure cash basis, [u1] it's a statement of assets and liabilities [u1b] arising from cash transactions. [u2] On the modified cash basis, it's assets, liabilities, and equity, [u2b] with the basis in the title. [u3] And the tax basis [u3b] does the same. [it] The other statement works the same way. [v1] For cash, it's [v1b] cash receipts and disbursements. [v2] For modified cash, it's revenues and expenses, [v2b] and again, you name the basis. [v3] And so does [v3b] the tax basis. So with these bases, a plain GAAP title is always wrong.

## What has to come with them? (notes)

```screen
# What does the theater __@ti1 have to give the bank__?
[left 38]
image notes 1:1 w=440
[right]
list ticks
- @q1 __@q1b Both statements__
- @q2 What changed __@q2b in equity__
- @q3 A note that __@q3b* describes the basis__, // and how it differs from GAAP
- @q4 For the things that GAAP has too, // __@q4b notes like GAAP's__
--- @nn
# What can the theater __@ti2* leave out__?
buckets h=200
- @w1 ![cash] The cash flows
  - @w1b __@w1c* No statement of cash flows__
- @w2 ![calculator-tape] The dollar difference
  - @w2b __@w2c* Describe__ the differences
  - @w2d You don't have to __@w2e measure them__
```

What does Cub [ti1] have to give the bank? [q1] It needs [q1b] both of those statements. [q2] It has to explain what changed [q2b] in equity, in a statement or in a note. [q3] It needs a note that [q3b] describes the basis, and says how it differs from GAAP. [q4] And for something that GAAP has too, like a bank loan, the notes should be [q4b] like GAAP's. [nn] And two things are easier than you may think. What can it [ti2] leave out? [w1] There's [w1b] [w1c] no statement of cash flows. [w2] And in that note, [w2b] you [w2c] describe how the basis differs from GAAP, [w2d] but you don't have to [w2e] measure it. Nobody has to work out what GAAP profit would have been.

## A real one, and an exception (real)

```screen
# A trust that owns __@ti1 oil and gas royalties__
[left 38]
image oil-pump 1:1 w=460
[right]
table Sabine Royalty Trust, 2025 |
- @r1 Royalty income | $77 million
- @r2 To pass on to its investors | $73 million
small @r0 Rounded, from Sabine Royalty Trust's Form 10-K // for 2025, financial statements and Note 2
--- @rd
# Its statements __@ti2* don't sound like GAAP__
doc Sabine Royalty Trust ;; Annual report for 2025
- @o1 Statements of Assets, Liabilities // and __@o1b Trust Corpus__
- @o2 Statements of __@o2b Distributable Income__
- @o3 Note 2: __@o3b=line modified cash basis of accounting__
text @o6 No statement __@o6b* of cash flows__
--- @rw
# When does __@ti4 a royalty count__?
cards h=230
- @o4 ![oilfield] The oil comes up ;; Nothing yet
- @o5 ![mailbox] The money arrives ;; __@o5b* Royalty income__
--- @re
# It is __@ti3=yellow* a rare exception__
[left 38]
image ticker 1:1 w=440
[right]
list plain
- @e0 It trades on the __@e0b New York Stock Exchange__
- @e1 U.S. public companies __@e1b must use GAAP__
- @e2 The SEC lets __@e2b royalty trusts__ // use this basis
- @e3 Most users are __@e3b* small private businesses__
```

Here's a real one. Sabine Royalty Trust [ti1] owns oil and gas royalties. It collects the money, and passes it on to its investors. [r0] In 2025, [r1] about $77 million came in, [r2] and about $73 million of it was theirs. [rd] Look at [ti2] what its statements are called. [o1] It has assets, liabilities, and [o1b] trust corpus. Corpus is just its word for equity. [o2] Instead of net income, it has [o2b] distributable income. [o3] And Note 2 says that it's on the [o3b] "modified cash basis of accounting." [o6] And there's no statement [o6b] of cash flows. [rw] So when does it [ti4] count a royalty? [o4] Not when the oil comes out of the ground. [o5] It waits until the money arrives, [o5b] and that's its income. [re] But here's the strange part. [e0] This trust trades on [e0b] the New York Stock Exchange. So please remember that it's [ti3] a rare exception. [e1] Public companies in the U.S. [e1b] have to use GAAP. [e2] The SEC lets [e2b] royalty trusts use this basis instead. [e3] Most of the time, you'll see it at [e3b] a small private business, like Cub.

## Or follow the tax return (tax)

```screen
# The bank may want __@ti6 the tax return's numbers__
[left 38]
image tax-return 1:1 w=480
[right]
big @x0 The income tax basis
list plain
- @ti1 Follow __@x0b* whatever the return does__
--- @x9
# What is different __@ti7 from GAAP__?
table | GAAP | Income tax basis
- @x1 Depreciation | Useful life | __@x1b* Tax methods and lives__
- @x2 Credit losses | Expected losses | __@x2b* When written off__
- @x3 Warranties | When sold | __@x3b* When paid__
- @x4 Deferred taxes | Yes | __@x4b=yellow* None__
--- @me
# Which __@ti5* tax method__ does the return use?
buckets h=200
- @x5 ![cash] The cash method
  - @x5b It looks a lot like __@x5c modified cash__
- @x6 ![bills] The accrual method
  - @x6b It looks __@x6c more like GAAP__
--- @cr
# Year 2: some customers __@ti2 may never pay__
[left 38]
image party-row 1:1 w=480
[right]
table Year 2 | GAAP | On the return
- @h1 Depreciation | $10,000 | ((@h1b=black $25,000))
- @h2 Credit losses | $6,000 | ((@h2b=black $2,000))
--- @br
# From GAAP __@ti3 to the income tax basis__
bridge h=430 max=110 $
- @i1 (start) GAAP // pretax income | 90
- @i2 More // depreciation | -15
- @i3 Smaller // credit losses | +4
- @i4 (total) Income // tax basis | ((@i4b 79))
small In thousands of dollars
--- @st
# What __@ti4* still gets reported__?
[left 38]
image city-bond 1:1 w=440
[right]
list plain
- @j1 $1,000 of interest // on a city's bond: __@j1b* leave it in__
- @j2 A fine that is not deductible: // __@j2b* leave it in__
- @j3 The tax on this year's return: // __@j3b still an expense__
```

What if the bank only wants to see [ti6] the same numbers as the tax return? [x0] Then Cub can use the income tax basis. [ti1] You follow [x0b] whatever the return does. [x9] So what's different [ti7] from GAAP? [x1] Depreciation uses [x1b] the tax methods and lives. [x2] There's no allowance for credit losses. You count a loss [x2b] when you write off the account. [x3] A warranty counts [x3b] when you pay for the repair. [x4] Deferred taxes come from a gap between the books and the return. Here, there's no gap, so there are [x4b] none. [me] A return can use one of [ti5] two methods. [x5] On the cash method, the statements [x5b] look a lot [x5c] like modified cash. [x6] On the accrual method, [x6b] they look [x6c] more like GAAP. Say that Cub uses that one. [cr] Now let's try it with Year 2. Offices rent the theater for parties, and get a bill, and [ti2] some of them may never pay it. [h1] Depreciation is $10,000 under GAAP, and [h1b] $25,000 on the return. [h2] Credit losses are $6,000 under GAAP, but only [h2b] $2,000 was written off. [br] So start with [i1] GAAP pretax income, $90,000. [i2] There's 15,000 more depreciation, so [ti3] take it off. [i3] And there's 4,000 less in credit losses, so put it back. [i4] That's [i4b] $79,000. [st] And some things [ti4] still get reported, even though they never change the tax. [j1] Cub earned $1,000 of tax-free interest on a city's bond. [j1b] Leave it in. [j2] The same goes for a fine that it can't deduct. [j2b] Leave it in. The statements have to show everything that happened. [j3] And if Cub pays income tax, the tax on this year's return is [j3b] still an expense. It's only the deferred part that goes away.

## Rent comes early, a lawsuit late (timing)

```screen
# __@ti5 In December__, a neighbor __@ti1 pays rent early__
[left 38]
image parking-lot 1:1 w=440
[right]
table $6,000, for January to June | Year 2 | Year 3
- @l1 GAAP | $0 | $6,000
- @l2 Income tax basis | __@l2b* $6,000__ | $0
text @l3 Advance rent counts // __@l3b* when the cash comes in__
--- @law
# And a guest __@ti2 slips on popcorn__
[left 38]
image popcorn-slip 1:1 w=480
[right]
table A probable loss of $10,000 | Year 2 | Year 3
- @z1 GAAP | $10,000 | $0
- @z2 Income tax basis | $0 | __@z2b* $10,000__
text @z3 The loss counts // __@z3b* when it is paid__
--- @all
# Both make Year 2 __@ti3 higher on the tax basis__
bridge h=430 max=110 $
- @m6 (start) So far | 79
- @m7 Rent, counted // early | +6
- @m8 Lawsuit, counted // late | +10
- @m9 (total) Income // tax basis | ((@m9b 95))
small In thousands of dollars
--- @tu
# In Year 3, both of them __@ti4 turn around__
table Income tax basis, compared with GAAP | Year 2 | Year 3 | Both years
- @w5 Rent | +$6,000 | -$6,000 | $0
- @w6 Lawsuit | +$10,000 | -$10,000 | $0
- (total) @w7 Difference | ((@w8=black +$16,000)) | ((@w9=black -$16,000)) | __@w7b* $0__
```

Two more differences are only about timing. [ti5] In December of Year 2, the office next door [ti1] pays Cub early: $6,000, to use its parking lot from January to June. [l1] Under GAAP, none of that is revenue yet. It's all earned in Year 3. [l2] But on the tax basis, it's [l2b] revenue now. [l3] Advance rent counts [l3b] when the cash comes in, even if you use the accrual method. [law] A lawsuit goes the other way. [ti2] A guest slips on some popcorn, and sues. Cub will probably lose $10,000. [z1] GAAP records that loss in Year 2, because it's probable and Cub can estimate it. [z2] The tax basis [z2b] waits until Year 3. [z3] It counts the loss [z3b] when Cub pays it, and it uses the amount that Cub really paid. [all] So what does that do to [ti3] Year 2? [m6] We were at $79,000. [m7] Add the 6,000 of rent, [m8] and add back the 10,000 that GAAP took off. [m9] That makes [m9b] $95,000. [tu] And in Year 3, both of them [ti4] turn around. [w5] Now GAAP counts the $6,000 of rent, [w6] and the tax basis takes the $10,000 for the lawsuit. [w7] So Year 2 was [w8] $16,000 higher on the tax basis, and Year 3 is [w9] $16,000 lower. Over the two years, there's [w7b] no difference at all. It's only a question of when.

## The whole thing on one screen (recap)

```screen
# Pick a basis, and say which one
recap
- @l4 :banknote: Cash basis | __@l4b* Only cash__ in and cash out
- @l5 :wrench: Modified cash | A change is fine __@l5b* if GAAP would do it__
- @l6 :receipt: Income tax basis | __@l6b* Follow the return__, with no deferred taxes
- @l7 :heading: Titles | __@l7b=yellow* Never the plain GAAP ones__
- @l8 :file-text: The note | __@l8b* Describe__ the differences in words
- @l9 :calendar: Timing | Rent __@l9b* when received__, a lawsuit __@l9c* when paid__
```

Here's the whole thing. [l4] The cash basis is [l4b] only cash in and cash out. [l5] The modified cash basis may change that, [l5b] if GAAP would do the same. [l6] The income tax basis [l6b] follows the return, and it has no deferred taxes. [l7] The titles are [l7b] never the plain GAAP ones. [l8] The note has to [l8b] describe the differences, but it doesn't have to measure them. [l9] And on the tax basis, rent counts [l9b] when it's received, and a lawsuit [l9c] when it's paid.

## Where to go next (outro)

[links] So a small business can keep its statements simple, as long as it tells the reader what they are. [next] In the next video, we'll use ratios to ask two questions about a company: can it pay its bills, and how fast does its cash come back? [date] Have a pencil and some paper ready.
