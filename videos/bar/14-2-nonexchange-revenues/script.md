---
number: 14.2
title: Taxes and grants: // when is it revenue?
subtitle: Four checks, and only one of them counts today
bear: hourglass
voice: Boyd
spoken: shine
links: Nonexchange Revenue Transactions: the chapter, practice questions, and a simulation
---

## Four checks in one week (hook)

```screen
# __@ti1* Nonexchange revenue__: money without a sale
cards h=240
- @a ![property-tax-lineup] Taxes
- @b ![foundation-grant] Grants
- @c ![library-gift] Gifts
text @d Nobody gets __@d2 something of equal value__ back
--- @four
# __@ti2 Four checks__ arrive in the last week of December
[left 34]
image four-envelopes 1:1 w=420
[right]
table What it is | Amount
- @c1 Sales tax, November's sales | ((@c1b $90,000))
- @c2 Property tax, next year's | ((@c2b 60,000))
- @c3 Advance on a training grant | ((@c3b 50,000))
- @c4 State aid to spend next year | ((@c4b 40,000))
text @one Only __@one2* one is revenue__ this year
```

Most of a city's money doesn't come from selling anything. [a] It comes from taxes, [b] from grants, [c] and from gifts. [d] The people who pay it don't get [d2] something of equal value back, so it's called [ti1] nonexchange revenue. The hard part is the timing. When is it revenue? [four] Say that [ti2] four checks arrive at city hall in Panda Bay, in the last week of December. [c1] The first is [c1b] $90,000 of sales tax that the stores collected in November. [c2] The second is [c2b] $60,000, from homeowners who are paying next year's property tax early. [c3] The third is a [c3b] $50,000 advance on a grant for job training. [c4] And the last is [c4b] $40,000 from the state, to spend next year. [one] All four have cleared the bank. But only [one2] one of them is revenue this year. [title] In this video, we'll name [kinds] the four kinds of this money. Then we'll time [property] a property tax, [entry] put it in the books, and do [sales] a sales tax. After that, we'll earn [grant] a grant, and see [purpose] which rules hold up the revenue, and [gifts] what happens with gifts. Last, we'll [early] go back to those four checks.

## Four kinds of money (kinds)

```screen
# What's the difference?
buckets h=230
- @w ![water-company] The city sells water
  - @w1 Equal value both ways: // __@w2 an exchange__
- @p ![early-taxpayer] Somebody pays a tax
  - @p1 No equal value back: // __@p2* nonexchange__
--- @cls
# The __@ti2 four classes__: first, taxes and fines
table Class | Where it comes from
- @d1 __@d1b* Derived tax__ | @d2 A __@d2b deal between other people__
- @i1 __@i1b* Imposed__ | @i2 A __@i2b charge__ on people or property
--- @cls2
# Two more classes are __@ti4 grants and gifts__
cards h=270
- @m1 ![government] __@m1b* Government-mandated__ ;; The city __@m2b has to run // the program__
- @v1 ![donation-jar] __@v1b* Voluntary__ ;; __@v2b Nobody is forced__ // to give the money
--- @wn
# Each one has __@ti3 its own moment__
cards h=230
- @x1 ![sales-tax-at-till] Tax on a deal ;; When the __@x1b* deal happens__
- @x2 ![house] Property tax ;; The __@x2b* year it's levied for__
- @x3 ![foundation-grant] Grant or gift ;; When every // __@x3b* requirement is met__
```

First, why is this money different? [w] When the city sells water, [w1] the customer gets water that's worth what they paid. That's [w2] an exchange. [p] When somebody pays a tax, [p1] they don't get that much back in services. So that's [p2] nonexchange. [cls] Nonexchange money comes in [ti2] four classes, and two of them are taxes and fines. [d1] The first is [d1b] derived tax revenues. Derived means that it comes from something else. [d2] Here, it comes from [d2b] a deal between other people. A shopper buys from a store, and the city gets a part of it. Income tax works that way, too. [i1] The second is [i1b] imposed revenues. [i2] The city [i2b] charges people or property, as it does with a property tax or a fine. [cls2] The other two are [ti4] grants and gifts. [m1] The third class is [m1b] government-mandated. The state says that the city [m2b] has to run a program, and sends money for it. [v1] And the last is [v1b] voluntary. A city applies for a grant, or somebody gives it a gift, and [v2b] nobody is forced to. [wn] Each one turns into revenue at [ti3] its own moment. [x1] A tax on a deal counts [x1b] when the deal happens. [x2] A property tax counts in [x2b] the year that it's levied for. Levied just means charged. [x3] And a grant or a gift counts when [x3b] every requirement is met, mandated or not.

## Property tax, and the 60 days (property)

```screen
# Panda Bay sends out __@ti1 Year 1's tax bills__
[left 36]
image property-tax-lineup 1:1 w=450
[right]
table Year 1 property tax | Amount
- @bl The bills | ((@blb $800,000))
- @un Will never be paid | ((@unb (16,000)))
- (total) @net The city will get | ((@netb $784,000))
--- @col
# When does __@ti2 the money come__?
svg h=520
<path d="M0 400H1540" stroke="var(--text)" stroke-width="3" />
<text x="350" y="456" class="ax" text-anchor="middle">Year 1</text><text x="950" y="456" class="ax" text-anchor="middle">January and February</text><text x="1310" y="456" class="ax" text-anchor="middle">Later</text>
<column x="200" y="40" width="300" height="360" class="gray" data-at="y1" />
<g data-at="y1" data-fx="fade"><text x="524" y="76" font-weight="500" hl="y1b">$600,000</text></g>
<column x="850" y="328" width="200" height="72" class="gray" data-at="y2" />
<g data-at="y2" data-fx="fade"><text x="950" y="304" text-anchor="middle" font-weight="500" hl="y2b">$120,000</text></g>
<column x="1210" y="361.6" width="200" height="38.4" class="gray" data-at="y3" />
<g data-at="y3" data-fx="fade"><text x="1310" y="338" text-anchor="middle" font-weight="500" hl="y3b">$64,000</text></g>
--- @two
# The fund __@ti3 stops counting after 60 days__
stack max=784000 The city as a whole: __@gov2* $784,000__
- @gov green 784000 All of it ;; It was levied for Year 1
stack max=784000 The General Fund: __@fund2* $720,000__
- @fund gray 720000 Only what is __@av available__ ;; The money came within __@d60 60 days__
```

Let's take the property tax. Panda Bay sends out [ti1] its tax bills for Year 1. [bl] They add up to [blb] $800,000, [un] and the city expects that [unb] $16,000 will never be paid. [net] So it will get [netb] $784,000. [col] Now look at [ti2] when the money comes. [y1] The city collects [y1b] $600,000 during the year. [y2] It gets another [y2b] $120,000 in January and February. [y3] And the last [y3b] $64,000 comes in later than that. [two] For the [gov] city as a whole, it doesn't matter when the checks come. The tax was levied for Year 1, so [gov2] all $784,000 is revenue of Year 1. [fund] The General Fund has one more test. The money has to be [av] available, which means that it comes soon enough to pay this year's bills. For property tax, that's within [d60] 60 days after year-end. [ti3] After that, the fund stops counting, so it has only [fund2] $720,000.

## The same tax in the books (entry)

```screen
# The bills go out, and __@ti1* revenue is already net__
[left 34]
image house 1:1 w=400
[right]
journal The tax bills go out
- @j1 Dr Property taxes receivable | ((@j1b 800,000))
- @j2 Cr Allowance for uncollectible taxes | ((@j2b 16,000))
- @j3 Cr Property tax revenue | ((@j3b 784,000))
text @bd There is __@bd2=yellow no bad debt expense__
--- @late
# The fund __@ti2 moves the late money out__
[left 34]
image calendar 1:1 w=400
[right]
journal December 31, in the fund only
- @k1 Dr Property tax revenue | ((@k1b 64,000))
- @k2 Cr __@k2b* Deferred inflow__ | 64,000
text @k3 When the money comes, // it moves __@k3b back into revenue__
--- @lien
# A receivable can come __@ti3 before the revenue__
timeline 0..24 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- @l1 10 w=420 November 1 ;; __@l1b* The lien date__: a receivable
- @l3 18 w=420 The tax is for Year 2 ;; __@l3b* Revenue__
text @l2 Until Year 2, the other side is __@l2b a deferred inflow__
```

Here's how that looks in the books. [j1] When the bills go out, debit the receivable for all [j1b] $800,000. [j2] Put [j2b] $16,000 in an allowance. [j3] The other [j3b] $784,000 is revenue, so [ti1] it's already net. [bd] That's why there's [bd2] no bad debt expense. [late] At year-end, the fund has to [ti2] move the late money out. [k1] It takes the [k1b] $64,000 out of revenue, [k2] and puts it in [k2b] a deferred inflow, called unavailable revenue. The homeowners still owe it, so the receivable stays. [k3] When the money comes in next year, the fund moves it [k3b] back into revenue. [lien] Sometimes, a city has a receivable [ti3] before it has the revenue. Say that it charges its Year 2 tax early, [l1] and on November 1 of Year 1, the law gives it a claim on the houses. That's called [l1b] the lien date, and it's when the city records the receivable. [l3] But the tax is for Year 2, so the [l3b] revenue waits for Year 2. [l2] Until then, the other side of the entry is [l2b] a deferred inflow.

## Sales tax follows the sale (sales)

```screen
# It counts when __@ti1* the shopper buys__
[left 36]
image sales-tax-at-till 1:1 w=420
[right]
table December's sales tax | Amount
- @s1 What people bought | ((@s1b $3,000,000))
- @s2 The tax rate | ((@s2b 2%))
- (total) @s3 The tax | ((@s3b $60,000))
--- @tim
# When do __@ti2 the stores send it__?
timeline 0..12
- @t0 1.5 w=340 December ;; People buy
- @t1 6 w=340 January 20 ;; Soon enough
- @t2 10.5 w=340 April ;; Too late for the fund
table $60,000 of tax on December's sales | The city | The fund
- @t3 Sent in January | ((@t3b $60,000)) | ((@t3c $60,000))
- @t4 Sent in April | ((@t4b $60,000)) | ((@t4c=black $0))
--- @inc
# Income tax counts when __@ti3* people earn the income__
[left 34]
image income-tax-withheld 1:1 w=400
[right]
list plain
- @n1 Tax on December's pay, sent in January ;; __@n1b December's year__
- @n2 Refunds that the city expects to pay ;; __@n2b=yellow Not revenue__
- @n3 Tax that is paid before the income ;; __@n3b A liability__
```

Sales tax belongs to the sale, so it counts when [ti1] the shopper buys. [s1] In December, people in Panda Bay buy [s1b] $3 million of things, [s2] and the tax is [s2b] 2%. [s3] That's [s3b] $60,000. [tim] When do [ti2] the stores send it in? [t0] People buy in December, [t1] and the stores pay the city on January 20. [t3] For the city as a whole, it's [t3b] December's year, because that's when people did the buying. It also came soon enough, so [t3c] the fund counts it, too. [t2] Now suppose that the stores can't send it until April. [t4] The city [t4b] still counts it in December's year. But the fund [t4c] can't, so there it's a deferred inflow, just like the late property tax. [inc] Income tax works the same way. It counts when [ti3] people earn the income. [n1] So tax on December's pay that comes in January [n1b] belongs to December's year. [n2] If the city expects to refund some of it, that part [n2b] isn't revenue. [n3] And if somebody pays before they earn the income, it's [n3b] a liability for now.

## A grant that pays you back (grant)

```screen
# __@ti1 You earn it__ by spending it
[left 36]
image teacher 1:1 w=420
[right]
list plain
- @rule The job training grant // pays back __@rule2* costs that qualify__
- @adv0 December's advance: __@adv1 $50,000__
- @lia Not earned yet: // __@lia2=yellow* a liability__, unearned revenue
--- @yr2
# In Year 2, the city __@ti2 spends $120,000__ on classes
stack max=120000 What pays for the classes
- @adv gray 50000 __@advb $50,000__ ;; The advance
- @rec green 70000 __@recb $70,000__ ;; The government still owes it
--- @ent
# Revenue __@ti3* follows the spending__
journal Year 2, after the classes
- @g1 Dr __@g1b Unearned revenue__ | 50,000
- @g2 Dr __@g2b Grant receivable__ | 70,000
- @g3 Cr Grant revenue | ((@g3b 120,000))
text @fnd In the fund, if the $70,000 comes too late: // __@fnd2* a deferred inflow__ until it's available
```

Now let's look at the grant. Here, [ti1] you earn the money by spending it. [rule] The federal government will pay Panda Bay back for job training, as long as [rule2] the costs qualify. [adv0] In December, the city got an advance of [adv1] $50,000, but it hadn't trained anybody yet. If it never does, it has to send that back. [lia] So for now, the advance is [lia2] a liability, called unearned revenue. [yr2] In Year 2, the city [ti2] spends $120,000 on classes. Now it has met the requirement, for exactly that much. [adv] [advb] $50,000 of it uses up the advance, [rec] and the government still owes the city the other [recb] $70,000. [ent] In the entry, [g1] the [g1b] liability goes away, [g2] a [g2b] receivable goes on, [g3] and revenue is [g3b] $120,000. It [ti3] follows the spending, and not the checks. [fnd] What about the fund? If that $70,000 comes too late to be available, the fund puts it in [fnd2] a deferred inflow, as it did with the late taxes.

## Which rules hold up the revenue? (purpose)

```screen
# __@ti1* Eligibility requirements__ hold it up
table The rule | Such as
- @q1 The right kind of city | @q1b Over __@q1c 50,000 people__
- @q2 The right year | @q2b Money __@q2c for next year__
- @q3 Spend first | @q3b The __@q3c training grant__
- @q4 A condition | @q4b Raise __@q4c $500,000__, and a donor gives __@q4d $1,000,000__
--- @oth
# The giver follows __@ti2 the same rules__
[left 42]
image grant-hand-to-hand 1:1 w=480
[right]
big @o1 When every requirement is met
list plain
- @o2 The city has __@o2b* revenue__
- @o3 The giver has __@o3b* an expense__
--- @pur
# A purpose __@ti3=yellow* doesn't hold it up__
[left 38]
image pavement-crew 1:1 w=460
[right]
big @p1 This grant is only for roads
list plain
- @p2 It's __@p2b revenue right now__
- @p3 It's reported as __@p3b* restricted__
```

Having to spend first is one kind of [ti1] eligibility requirement. That's a rule that the city has to meet before the money is its own, and there are four kinds. [q1] The city may have to be the right kind of city. [q1b] Say, it needs more than [q1c] 50,000 people. [q2] It may have to wait for the right year, [q2b] like money that's [q2c] for next year. [q3] It may have to spend first, [q3b] as it did with [q3c] the training grant. [q4] Or there's a condition. [q4b] A donor says, raise [q4c] $500,000, and I'll give you [q4d] $1 million. Until every one is met, the city waits. [oth] The giver follows [ti2] the same rules, from the other side. [o1] When every requirement is met, [o2] the city has [o2b] revenue, [o3] and a government that gives the money has [o3b] an expense. [pur] But people often get stuck on a purpose. [p1] Suppose that a grant can only be used to fix roads, and there's no other rule. That just says what the money is for, so it [ti3] doesn't hold up anything. [p2] The grant is [p2b] revenue right now, even if nobody has fixed a road yet. [p3] The city just reports the money as [p3b] restricted.

## Land, and money to keep forever (gifts)

```screen
# A developer gives the city __@ti1 land for a park__
[left 36]
image empty-lot 1:1 w=450
[right]
list plain
- @l1 Recorded at __@l1b* acquisition value__ ;; What it would cost to buy it that day
- @l2 The city as a whole: __@l2b revenue__
- @l3 The General Fund: __@l3b=yellow nothing__
--- @en
# An __@ti2* endowment__ is a gift to keep
[left 38]
image endowment-gift 1:1 w=460
[right]
big @e1 The city __@e1b keeps the gift__, // and spends __@e1c what it earns__
list plain
- @e2 Revenue __@e2b as soon as it comes__
- @e3 Reported as __@e3b restricted__
```

Gifts can have a twist. Say that a developer gives Panda Bay [ti1] land for a park. [l1] The city records it at [l1b] acquisition value, which is what it would cost to buy land like that on that day. [l2] For the city as a whole, the same amount is [l2b] revenue. [l3] But the General Fund [l3b] records nothing, because it can't pay a bill with land. [en] Then there's [ti2] an endowment. [e1] Somebody gives the library money that it has to [e1b] keep forever, and it may spend only [e1c] what the money earns. You might think that holds up the revenue, but it doesn't. [e2] The gift is revenue [e2b] as soon as it comes, [e3] and it's [e3b] restricted.

## Back to the four checks (early)

```screen
# When cash is early, __@ti1 what's missing__?
fork
- @f1 Has it met its own rule? | @f1b Yes > Revenue
- @f2 Is time the only thing missing? | @f2b Yes > Deferred inflow
- @f3 (end) Something still has to happen: a liability
--- @back
# __@ti2 One is revenue__, and three have to wait
table The check | What's missing? | What it is
- @b1 Sales tax, November's | Nothing | @b1b __@b1c* Revenue__
- @b2 Property tax, next year's | @b2a Only time | @b2b __@b2c Deferred inflow__
- @b3 Training advance | @b3a The spending | @b3b __@b3c=yellow Liability__
- @b4 State aid, next year's | @b4a Only time | @b4b __@b4c Deferred inflow__
```

So what do you do with cash that comes early? Ask [ti1] what's missing. [f1] First, has it met its own rule? [f1b] If it has, it's revenue. [f2] If not, is time the only thing missing? [f2b] Then it's a deferred inflow. [f3] And if something still has to happen, it's a liability. [back] Now we can sort Panda Bay's four checks. [b1] People bought those things in November, so [b1b] the sales tax is [b1c] revenue. [b2] The homeowners' money [b2a] only has to wait for next year, so [b2b] it's [b2c] a deferred inflow. [b3] The training advance [b3a] has to be earned, [b3b] so it's [b3c] a liability. [b4] And the state aid [b4a] is waiting for next year, and nothing else. [b4b] That's [b4c] a deferred inflow. So [ti2] one is revenue, and three have to wait.

## Name it, time it, check the fund (recap)

```screen
# __@ti1 Name it__, __@ti2 time it__, then __@ti3 check the fund__
recap
- @r1 :receipt: A tax on a deal | @r1b When __@r1c* the deal happens__
- @r2 :house: A property tax | @r2b The __@r2c* year it's levied for__
- @r3 :handshake: A grant or a gift | @r3b When __@r3c* every requirement is met__
- @r4 :landmark: In a governmental fund | @r4b It has to be __@r4c* available__, too
- @r5 :hourglass: Cash that's early | @r5b Only time: __@r5c* deferred inflow__ // Anything else: __@r5d* liability__
```

So here's the order to work in. [ti1] Name the money, [ti2] time it, and then [ti3] check the fund. [r1] A tax on a deal [r1b] counts when [r1c] the deal happens. [r2] A property tax [r2b] counts in [r2c] the year that it's levied for. [r3] A grant or a gift [r3b] counts when [r3c] every requirement is met. [r4] In a governmental fund, [r4b] the money has to be [r4c] available, too. [r5] And when cash is early, ask what's missing. [r5b] If it's only time, it's [r5c] a deferred inflow. If it's anything else, it's [r5d] a liability.

## Where to go next (outro)

[links] Cash in the bank doesn't make it revenue. For every check, ask what it's for, and what still has to happen. [next] In the next video, a small city sells bonds, puts up a building, and lets its workers save their vacation. We'll follow all three through two sets of books. [date] Go get a snack first.
