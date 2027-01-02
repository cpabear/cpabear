---
number: 13.10
title: The government-wide statements // from trial balances
subtitle: From what the funds know to what the whole county owns and owes
bear: journal
voice: Brendon
spoken: shine
links: Government-Wide Financial Statements: the chapter and its practice questions
---

## What the funds leave out (hook)

```screen
# A county's funds don't __@ti1 tell the whole story__
[left 38]
image whole-city-model 1:1 w=500
[right]
list plain
- @a Roads and buildings ;; __@a1=yellow Not in the funds__
- @b Bonds to pay back ;; __@b1=yellow Not in the funds__
- @c These funds look only at __@c1* money to spend soon__
--- @two
# The whole county gets __@ti2 two statements__
buckets h=230
- @x ![calculator-tape] __@x1 Statement of activities__
  - @x2 What each service __@x3* cost__
- @y ![city-net-worth] __@y1 Statement of net position__
  - @y2 What the county owns, what it owes, and __@y3* what is left__
```

A county keeps most of its money in its governmental funds. Look at [ti1] their books, and you'd think that the county owns almost nothing. [a] Its roads and buildings [a1] aren't there. [b] The bonds that it has to pay back [b1] aren't there, either. [c] That's because these funds only look at [c1] money that they can spend soon. [two] So the county also makes [ti2] two statements for the whole government, and they show everything. [x] One is [x1] the statement of activities. [x2] It shows what each service [x3] cost. [y] The other is [y1] the statement of net position. [y2] It shows what the county owns, what it owes, and [y3] what's left. [title] In this video, we'll make both of them. We'll start with [tb] what the funds know. Then we'll make [assets] two changes for assets, and [debt] three for debt. After that, we'll add up [cost] the cost of the year, and build [act] the first statement and [pos] the second. And at the end, [more] some smaller changes, and [shop] the county's own garage.

## What the funds know (tb)

```screen
# What Bear County's funds __@ti1 spent__
table This year | Amount
- @a __@a1 General government__: the offices | ((@a2=black $3,500,000))
- @b __@b1 Public safety__: police and fire | ((@b2=black 5,000,000))
- @c __@c1 Capital outlay__: new roads and buildings | ((@c2=black 8,000,000))
- @d __@d1 Principal__ paid on bonds | ((@d2=black 2,000,000))
- @e __@e1 Interest__ paid on bonds | ((@e2=black 900,000))
- (total) @t Total expenditures | ((@t1 $19,400,000))
--- @in
# What __@ti2 came in__
table This year | Amount
- @f __@f1 Property taxes__ | ((@f2=black $14,000,000))
- @g __@g1 Fees__ that people paid | ((@g2=black 1,800,000))
- @h __@h1 Grants__ for police and fire | ((@h2=black 4,200,000))
- @i __@i1 New bonds__ sold | ((@i2=black 5,000,000))
--- @gap
# What the list __@ti3=yellow doesn't say__
[left 38]
image statement-detective 1:1 w=480
[right]
list plain
- @k1 At the start of the year, the county had:
- @k2 Roads and buildings ;; __@k3 $40,000,000__
- @k4 Bonds to pay back ;; __@k5 $20,000,000__
--- @ws
# The changes go on __@ti4 a worksheet__
[left 38]
image bookkeeper 1:1 w=480
[right]
list plain
- @w1 Start with __@w2 the funds' list__
- @w3 Make the changes __@w4* next to it__
- @w5 The funds' own books: __@w6=yellow no change__
```

This is Bear County. Here's [ti1] what its funds spent this year. [a] [a1] General government is the county's offices, [a2] $3.5 million. [b] [b1] Public safety is police and fire, [b2] $5 million. [c] [c1] Capital outlay is money for new roads and buildings, [c2] $8 million. [d] And the county has bonds, so it paid back [d1] some of the principal, [d2] $2 million, [e] and it paid [e1] interest, [e2] $900,000. [t] That's [t1] $19.4 million. [in] Now, what [ti2] came in? [f] [f1] Property taxes, [f2] $14 million. [g] [g1] Fees that people paid, [g2] $1.8 million. [h] [h1] Grants for the police and fire departments, [h2] $4.2 million. [i] And cash from [i1] new bonds, [i2] $5 million. [gap] Some things you [ti3] can't see in this list. [k1] When the year started, the county already had [k2] roads and buildings, worth [k3] $40 million on its records. [k4] And it already owed [k5] $20 million on its bonds. [ws] So we need to make changes, and we make them on [ti4] a worksheet. [w1] You start with [w2] the funds' list, [w3] and put the changes [w4] next to it. [w5] The funds' own books [w6] never change.

## Two changes for assets (assets)

```screen
# __@tn1 One__: a new road is __@ti1=yellow not a cost yet__
[left 34]
image new-bridge 1:1 w=440
[right]
journal Worksheet
- @j1 Dr __@j1b Capital assets__ | ((@j1c=black 8,000,000))
- @j2 Cr __@j2b Expenditures: capital outlay__ | ((@j2c=black 8,000,000))
text @j3 The county __@j4* still has it__, so it is an asset
--- @dep
# __@tn2 Two__: count __@ti2 this year's wear__
[left 34]
image road-condition-check 1:1 w=440
[right]
journal Worksheet
- @d1 Dr __@d1b Depreciation expense__ | ((@d1c=black 3,200,000))
- @d2 Cr __@d2b Accumulated depreciation__ | ((@d2c=black 3,200,000))
--- @sha
# Each service gets __@ti3 its share__
cards h=300
- @d3 ![statehouse] __@d3b General government__ ;; __@d4 $1,200,000__
- @d5 ![fire-station] __@d5b Public safety__ ;; __@d6 $2,000,000__
```

Change number [tn1] one. The funds say that $8 million was spent on roads and buildings. For the whole county, that's [ti1] not a cost yet. [j1] On the worksheet, we debit [j1b] capital assets, [j1c] [j2] and credit [j2b] the expenditure, [j2c] for $8 million. Why? [j3] Because the county [j4] still has the roads, and it will use them for years. [dep] Change number [tn2] two. Roads and buildings wear out, and the funds never count that. So we add [ti2] this year's part, depreciation. [d1] Debit [d1b] depreciation expense, [d1c] [d2] and credit [d2b] accumulated depreciation, [d2c] for $3.2 million. [sha] Then we ask who uses them, because each service gets [ti3] its share. [d3] [d3b] General government gets [d4] $1.2 million, for its offices. [d5] And [d5b] public safety gets [d6] $2 million, for its stations.

## Three changes for debt (debt)

```screen
# __@tn3 Three__: new bonds are __@ti1=yellow money to pay back__
[left 34]
image bond-sale 1:1 w=440
[right]
journal Worksheet
- @a1 Dr __@a1b Bond proceeds__ | ((@a1c=black 5,000,000))
- @a2 Cr __@a2b Bonds payable__ | ((@a2c=black 5,000,000))
text @a3 In the funds, it was __@a4 an other financing source__
--- @pay
# __@tn4 Four__: paying back is __@ti2=yellow not a cost__
[left 34]
image payback-hole 1:1 w=440
[right]
journal Worksheet
- @b1 Dr __@b1b Bonds payable__ | ((@b1c=black 2,000,000))
- @b2 Cr __@b2b Expenditures: principal__ | ((@b2c=black 2,000,000))
text @b3 The county just __@b4* owes less__
--- @int
# __@tn5 Five__: count the interest __@ti3 up to the last day__
[left 34]
image hourglass 1:1 w=440
[right]
journal Worksheet
- @c1 Dr __@c1b Interest expense__ | ((@c1c=black 150,000))
- @c2 Cr __@c2b Accrued interest payable__ | ((@c2c=black 150,000))
text @c3 The funds count it only __@c4=yellow when it is due__
```

Now the debt. Change number [tn3] three. The county got $5 million for its new bonds. That's [ti1] money that it has to pay back. [a1] So debit [a1b] the bond proceeds, [a1c] [a2] and credit [a2b] bonds payable, [a2c] for $5 million. [a3] The funds had called it [a4] an other financing source. Now it's a debt. [pay] Number [tn4] four goes the other way. The county paid back $2 million of old bonds. That's [ti2] not a cost. [b1] Debit [b1b] bonds payable, [b1c] [b2] and credit [b2b] the expenditure for principal, [b2c] $2 million. [b3] The county just [b4] owes less now. [int] Number [tn5] five is interest. Every day adds a little more, so we count it [ti3] up to the last day. [c1] Debit [c1b] interest expense, [c1c] [c2] and credit [c2b] accrued interest payable, [c2c] for $150,000. [c3] The funds don't have this one, because they count interest only [c4] when it's due.

## What the year really cost (cost)

```screen
# From what was spent to __@ti1 what it cost__
bridge h=450 $
- @a (start) Spent | ((@a1=black 19400000))
- @b New roads, // buildings | ((@b1=black -8000000))
- @c Principal | ((@c1=black -2000000))
- @d Depreciation | ((@d1=black +3200000))
- @e More // interest | ((@e1=black +150000))
- @f (total) Cost | ((@f1 12750000))
text @g The new bonds are not here. That money __@g1 came in__. This is about __@g2 what went out__
```

Put those changes together, and you get [ti1] the cost of the year. [a] The funds spent [a1] $19.4 million. [b] Take out [b1] $8 million for the new roads and buildings, because they're assets. [c] Take out [c1] $2 million of principal, because that only made the debt smaller. [d] Then add [d1] $3.2 million of depreciation, [e] and [e1] $150,000 of interest. [f] So the year really cost [f1] $12,750,000. [g] The new bonds aren't in this picture, by the way. That money [g1] came in, and here, we're looking at [g2] what went out.

## The statement of activities (act)

```screen
# First, __@ti1 who pays__ for each service?
cards h=230
- @a ![program-fees-swimming-pool] __@a1 Charges for services__ ;; The people who use it
- @b ![grant-hand-to-hand] __@b1 Grants__ ;; Operating or capital
- @c ![property-tax-lineup] __@c1 Taxes__ ;; The rest
text @d The first two are __@d1* program revenues__. Taxes are __@d2* general revenues__
--- @net
# Each service shows its __@ti2 net cost__
table Service | Cost | Fees and grants | Net cost
- @n1 __@n1a General government__ | ((@n1b=black $4,700,000)) | ((@n1c=black $1,800,000)) | ((@n1d=black $2,900,000))
- @n2 __@n2a Public safety__ | ((@n2b=black 7,000,000)) | ((@n2c=black 4,200,000)) | ((@n2d=black 2,800,000))
- @n3 __@n3a Interest__ | ((@n3b=black 1,050,000)) | | ((@n3d=black 1,050,000))
- (total) @n4 Total | $12,750,000 | $6,000,000 | ((@n4d $6,750,000))
--- @st
# Then taxes __@ti3 pay for the rest__
statement Bear County ;; Statement of Activities, the last lines | The year
- @s1 Net expense of all services | ((@s1b=black $(6,750,000)))
- @s2 General revenues: property taxes | ((@s2b=black 14,000,000))
- (total) @s3 Change in net position | ((@s3b $7,250,000))
```

Now we can build the statement of activities. It starts with a simple question. [ti1] Who pays for each service? [a] Some of it is paid by [a1] the people who use it. Those are charges for services. [b] Some of it comes from [b1] grants. An operating grant helps to run the service, and a capital grant helps to build something for it. [c] And [c1] taxes pay for the rest. [d] Fees and grants are called [d1] program revenues. Taxes are [d2] general revenues. [net] So for each service, you take the cost, and subtract its fees and grants. [n1] [n1a] General government cost $3.5 million, plus $1.2 million of depreciation. That's [n1b] $4.7 million. People paid [n1c] $1.8 million in fees, so its [ti2] net cost is [n1d] $2.9 million. [n2] [n2a] Public safety cost [n2b] $7 million, with its depreciation. Grants paid for [n2c] $4.2 million, and that leaves [n2d] $2.8 million. [n3] [n3a] Interest has a line of its own, [n3b] with no fees or grants, [n3d] $1,050,000. [n4] So the services have a net cost of [n4d] $6,750,000. [st] [s1] The statement calls that [s1b] net expense, and it's what the services didn't pay for on their own. [s2] Then come [ti3] the taxes, [s2b] $14 million. [s3] They paid for all of it, and more. What's left is the change in net position, [s3b] $7,250,000.

## The statement of net position (pos)

```screen
# What was the county worth __@ti1 at the start__?
bridge h=520 $
- @a (start) Fund // balance | ((@a1=black 2800000))
- @b Roads, // buildings | ((@b1=black +40000000))
- @c Bonds | ((@c1=black -20000000))
- @d (total) Net position | ((@d1 22800000))
--- @own
# What does it __@ti2 own, and owe__, at the end?
table The last day | Amount
- @e __@e1 Cash, and taxes receivable__ | ((@e2=black $8,400,000))
- @f __@f1 Roads and buildings__: 40 + 8 - 3.2 million | ((@f2=black 44,800,000))
- @g __@g1 Bonds__: 20 + 5 - 2 million | ((@g2=black (23,000,000)))
- @h __@h1 Interest__ not paid yet | ((@h2=black (150,000)))
- (total) @i Net position | ((@i1 $30,050,000))
--- @tie
# The two statements have to __@ti3 meet__
[left 38]
image convert-the-funds 1:1 w=480
[right]
table From the statement of activities | Amount
- @m1 Net position, at the start | ((@m1b=black $22,800,000))
- @m2 Change for the year | ((@m2b=black 7,250,000))
- (total) @m3 Net position, at the end | ((@m3b $30,050,000))
--- @parts
# Net position comes in __@ti4 three parts__
table Part | Amount
- @p1 __@p1a Net investment in capital assets__: 44.8 - 23.0 million | ((@p1b=black $21,800,000))
- @p2 __@p2a Restricted__: tied up by law, or by somebody outside | ((@p2b=black 0))
- @p3 __@p3a Unrestricted__: all the rest | ((@p3b=black 8,250,000))
- (total) @p4 Total net position | ((@p4b $30,050,000))
```

For the second statement, we need [ti1] net position at the start of the year. [a] The funds had a fund balance of [a1] $2.8 million. [b] Add the [b1] $40 million of roads and buildings, [c] take away [c1] $20 million of bonds, [d] and you get [d1] $22.8 million. [own] Now [ti2] the end of the year. [e] Here's [e1] the cash, and the taxes that people still owe, [e2] $8.4 million. [f] [f1] Roads and buildings started at 40. Add the 8, and take away 3.2 for wear. It's [f2] $44.8 million. [g] [g1] Bonds started at 20. Add the new 5, and take away the 2 that was paid back. [g2] $23 million. [h] And there's [h1] the interest, [h2] $150,000. [i] So net position is [i1] $30,050,000. [tie] Now check it against the other statement. [m1] It started at [m1b] $22.8 million, [m2] and the year added [m2b] $7,250,000. [m3] That's [m3b] $30,050,000, so the two statements [ti3] meet. [parts] One last step. Net position is shown in [ti4] three parts. [p1] [p1a] Net investment in capital assets is the roads and buildings, minus the bonds that paid for them, [p1b] $21.8 million. [p2] [p2a] Restricted is money that a law, or somebody outside, ties up. [p2b] There's none here. [p3] And [p3a] unrestricted is all the rest, [p3b] $8,250,000. [p4] [p4b]

## Four smaller changes (more)

```screen
# Four more changes that __@ti1 you may need__
table What | On the worksheet
- @a __@a1 Late property taxes__ | @a2 __@a3 Count them now__, not when the cash comes
- @b __@b1 Unused vacation__ | @b2 Add __@b3 what was earned__, not only what was paid
- @c __@c1 Pensions__ | @c2 Use __@c3 the year's expense__, not the cash put in
- @d __@d1 A bond premium__ | @d2 __@d3 Interest goes down__ a little each year
--- @way
# Late taxes can go __@ti2=yellow the other way__
[left 38]
image early-taxpayer 1:1 w=480
[right]
table Late property taxes | Amount
- @e At the end of last year | ((@e1=black $310,000))
- @f At the end of this year | ((@f1=black 170,000))
- (total) @g Take away from revenue | ((@g1 $140,000))
text @h The county __@h1 already counted it__ last year
```

Bear County was simple. In other counties, there are [ti1] four more changes that you may need. [a] [a1] Late property taxes. The funds wait for the cash, [a2] but here, you [a3] count them now. [b] [b1] Unused vacation. [b2] Count [b3] what the workers earned, and not only what they were paid. [c] [c1] Pensions. [c2] Use [c3] the year's pension expense, and not the cash that the county put in. [d] And [d1] a bond premium. That's when a bond sells for more than its face amount. [d2] It makes [d3] the interest a little lower each year. [way] Be careful with the late taxes, because they can go [ti2] the other way. [e] Say that [e1] $310,000 was late at the end of last year, [f] and only [f1] $170,000 is late this year. The funds just got old money, and called it revenue. [h] But the whole county [h1] already counted it last year. [g] So you take away the difference, [g1] $140,000.

## The county's own garage (shop)

```screen
# A garage that works __@ti1 for the county__
[left 38]
image truck-repair 1:1 w=480
[right]
list plain
- @a It fixes the police cars, and __@a1 sends a bill__
- @b Its name: __@b1* an internal service fund__
- @c It goes with __@c1* governmental activities__, not with __@c2=yellow the county's businesses__
--- @dbl
# Don't count the same repair __@ti2=yellow twice__
buckets h=230
- @q ![bills] __@q1 Once as a bill__
  - @q2 What __@q3 the police paid__ the garage
- @r ![tool-cabinet] __@r1 Once as a cost__
  - @r2 What __@r3 the garage paid__ for the repair
--- @steps
# So there are __@ti5 three steps__
[left 38]
image refile 1:1 w=440
[right]
list numbers
- @d Add __@d1 what the garage has, and owes__
- @e Take out __@e1 the bills__ inside the county
- @f Give back __@f1 the garage's profit__
--- @num
# Polar County's garage charged __@ti3=yellow too much__
table Polar County's garage | Amount
- @g Billed to the police | ((@g1=black $400,000))
- @h Billed to the parks | ((@h1=black 100,000))
- @i What the repairs really cost | ((@i1=black (450,000)))
- (total) @j Profit | ((@j1 $50,000))
--- @back
# So each one __@ti4 gets its share back__
table Who | Share of the bills | Gets back
- @k __@k1 Police__ | ((@k2=black 80%)) | ((@k3 $40,000))
- @l __@l1 Parks__ | ((@l2=black 20%)) | ((@l3 $10,000))
text @m The police cost ((@m1=black $3,000,000)) in the funds. Now it is ((@m2 $2,960,000))
text @n If the garage __@n1=yellow lost money__, add the loss to their costs
```

One more thing. Many counties have a garage that works [ti1] only for the county. [a] It fixes the police cars, and [a1] sends the police department a bill. [b] That's called [b1] an internal service fund. [c] It mostly helps the departments, so it goes with [c1] governmental activities, and not with [c2] the businesses that a county runs, like a water company. [dbl] But if you just add it in, the same repair counts [ti2] twice. [q] It's there [q1] once as a bill, [q2] [q3] when the police paid the garage. [r] And it's there [r1] once as a cost, [r2] [r3] when the garage paid for the repair. [steps] So there are [ti5] three steps. [d] Add [d1] what the garage has, and what it owes. [e] Take out [e1] the bills inside the county. [f] And give back [f1] the garage's profit. [num] Here's how that last one works. [g] Polar County's garage billed the police [g1] $400,000, [h] and the parks [h1] $100,000. [i] But the repairs really cost [i1] $450,000. [j] So it charged [j1] $50,000 [ti3] too much. [back] Now [ti4] give it back, by who paid the bills. [k] [k1] The police had [k2] 80% of the bills, so they get [k3] $40,000. [l] [l1] The parks had [l2] 20%, so they get [l3] $10,000. [m] Say the police cost [m1] $3 million in the funds. For the whole county, it's [m2] $2,960,000. [n] And if the garage [n1] lost money, it charged too little, so you add the loss to their costs.

## What to keep (recap)

```screen
# From the funds to __@ti1 the whole county__
recap
- @r1 :building-2: New roads and buildings | @r1b __@r1c* An asset__, and then depreciation
- @r2 :landmark: Bonds | @r2b __@r2c* A debt__ when sold, and smaller when paid
- @r3 :clock: Interest | @r3b __@r3c* Up to the last day__
- @r4 :table: Statement of activities | @r4b __@r4c* Net cost first__, and then taxes
- @r5 :truck: The county's garage | @r5b __@r5c* Take out the bills__, and share the profit
```

Here's how you get to [ti1] the whole county. [r1] New roads and buildings are [r1b] [r1c] an asset, and then you count depreciation. [r2] Bonds are [r2b] [r2c] a debt when they're sold, and a smaller debt when they're paid. [r3] Interest counts [r3b] [r3c] up to the last day. [r4] The statement of activities shows [r4b] [r4c] the net cost of each service first, and then taxes. [r5] And for the county's own garage, [r5b] [r5c] take out the bills, and share the profit.

## Where to go next (outro)

[links] So the funds tell you what a county can spend. These two statements tell you what it costs to run, and what it's worth. [next] In the next video, we'll open a city's budget, and see how it stops a purchase before it happens. [date] Thanks for studying with us.
