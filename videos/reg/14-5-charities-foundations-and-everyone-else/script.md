---
number: 14.5
title: Charities, foundations, // and everyone else
subtitle: What a giver can deduct, and what each group still owes
bear: globe
voice: Gillian
spoken: shine
links: Tax-Exempt Organizations: the chapter, its practice questions, and a simulation
---

## One gift, two deductions (hook)

```screen
# A gift of __@h0 $200,000__, and __@ti1 two deductions__
cards h=300
- @h1 ![many-small-givers] To a public charity ;; He deducts __@h1b* $197,500__
- @h2 ![family-foundation-board] To his family's foundation ;; He deducts __@h2b=yellow* $147,500__
--- @tx
# Exempt does not mean __@ti2=yellow no tax at all__
[left 38]
image bills 1:1 w=470
[right]
list plain
- @k1 A private foundation: // __@k1b 1.39%__ of its investment income
- @k2 A civic league that backs // a candidate: __@k2b 21%__
- @k3 A charity with a side business: // __@k3b 21%__ of the profit
```

When you give to an exempt organization, the kind of organization matters. Say that Marcus has [h0] $200,000 of cash to give. [h1] If it goes to a public charity, he can deduct [h1b] $197,500 this year. [h2] If it goes to his own family's foundation, he can deduct only [h2b] $147,500. It's the same money, and [ti1] two different deductions. [tx] The groups have their own side to this. They're called exempt, but that [ti2] doesn't mean no tax at all. [k1] A private foundation pays [k1b] 1.39% of its investment income. [k2] A civic league can owe [k2b] 21% if it backs a candidate, [k3] and a charity can owe [k3b] 21% of the profit from a side business. [title] In this video, we'll start with the giver. [gift] First comes cash, [stock] then stock, [fund] and then a special kind of account. After that, we'll see what [pays] a foundation owes, [civic] what a civic league owes, [side] and how a side business is taxed. [large] And we'll finish with two taxes on very large groups.

## A gift of cash (gift)

```screen
# Marcus gives __@ti1 $200,000 of cash__ in 2026
[left 38]
image donation-jar 1:1 w=470
[right]
big His adjusted gross income, // or AGI, is __@a1 $500,000__
list plain
- @a2 Two rules decide his deduction
- @a3 __@a3b A limit__, for a large gift
- @a4 __@a4b A floor__, for every gift
--- @lim
# The limit depends on __@ti2 who gets it__
table Cash gift to | Limit | For Marcus
- @b1 A public charity | __@b1b* 60% of AGI__ | __@b1c $300,000__
- @b2 A private foundation // that makes grants | __@b2b=yellow* 30% of AGI__ | __@b2c=yellow $150,000__
text @b3 Only __@b3b the foundation's limit__ is less than $200,000
--- @flo
# The floor is __@ti3=yellow 0.5% of AGI__
eq @c1 $500,000 × 0.5% | @c2 = ((@c2b $2,500))
list plain
- @c3 The first $2,500 of his gifts __@c3b=yellow does not count__
- @c4 It is new for __@c4b 2026__, for people who itemize
--- @pub
# To a public charity: __@ti4* $197,500__
eq @d1 $200,000 - $2,500 | @d2 = ((@d2b $197,500))
list plain
- @d3 The gift is __@d3b under the limit__ of $300,000
- @d4 The $2,500 __@d4b=yellow is lost__. He cannot use it later.
--- @fnd
# To his foundation: __@ti5=yellow* $147,500__
stack max=200000 His gift of $200,000, with a limit of $150,000
- @e1 green 147500 __@e1b $147,500__ ;; $150,000 - $2,500
- @e2 gray 52500 __@e2b $52,500__ ;; Carried forward
list plain
- @e3 He can use the rest in the __@e3b next 5 years__
- @e4 __@e4b The $2,500 floor__ is in there, // so it is __@e4c* not lost__
```

Let's start with the cash. In 2026, [ti1] Marcus gives $200,000, and he itemizes his deductions. His adjusted gross income, or AGI, is [a1] $500,000. [a2] Two rules decide how much he can deduct. [a3] There's [a3b] a limit, which matters for a large gift, [a4] and there's [a4b] a floor, which matters for every gift. [lim] The limit depends on [ti2] who gets it. [b1] For a public charity, he can deduct cash up to [b1b] 60% of his AGI. That's [b1c] $300,000. [b2] For a private foundation that makes grants, it's only [b2b] 30%, [b2c] or $150,000. [b3] His gift is $200,000, so only [b3b] the foundation's limit gets in his way. [flo] Next is the floor. It's [ti3] half a percent of his AGI. [c1] Half a percent of $500,000 [c2] is [c2b] $2,500. [c3] So the first $2,500 of his gifts [c3b] doesn't count. [c4] This is a new rule for [c4b] 2026. [pub] So what can he deduct? If the cash goes to a public charity, [d3] it's [d3b] under the limit. [d1] Just take off the floor, [d2] and he deducts [d2b] [ti4] $197,500. [d4] The $2,500 [d4b] is lost. He can't use it later. [fnd] If it goes to his foundation, the gift is over the limit, so start from $150,000. [e1] Take off the floor, and he deducts [e1b] [ti5] $147,500. [e2] The other [e2b] $52,500 carries forward, [e3] and he can use it in [e3b] the next five years. [e4] Now look at what's in that amount. It has [e4b] the $2,500 floor in it. Because this gift was over the limit, he [e4c] doesn't lose the floor.

## A gift of stock (stock)

```screen
# What if he gives __@ti1 stock__ instead?
[left 38]
image shares 1:1 w=470
[right]
big Shares in a company // that is __@f0 not publicly traded__
list plain
- @f1 He paid __@f1b $30,000__. That is his basis.
- @f2 Now they are worth __@f2b $120,000__
- @f3 He has held them for __@f3b six years__
--- @cmp
# His foundation counts __@ti2=yellow only the basis__
columns h=370 $
- (legend) green The amount that counts, before the floor
- @g1 To his // foundation | ((@g1b=black 30000))
- @g2 To a // public charity | ((@g2b* 120000))
--- @low
# Property has __@ti3 lower limits__, too
table Stock or land | Limit | What counts
- @i1 To a public charity | __@i1b 30% of AGI__ | __@i1c* Its value__
- @i2 To a foundation like his | __@i2b 20% of AGI__ | __@i2c=yellow* Usually its basis__
text @i3 Publicly traded stock: __@i3b its value__, for both
```

What if Marcus gives [ti1] stock instead? Say that he has shares in a small company that's [f0] not publicly traded. [f1] He paid [f1b] $30,000 for them, and that's his basis. [f2] Now they're worth [f2b] $120,000, [f3] and he's had them for [f3b] six years. [cmp] [g1] If he gives them to his foundation, [ti2] only his basis counts, [g1b] $30,000. [g2] If he gives them to a public charity, the full value counts, [g2b] $120,000. That's four times as much, for the same shares. [low] When it's stock or land that you've held for more than a year, there are [ti3] lower limits, too. [i1] To a public charity, it's [i1b] 30% of AGI, [i1c] at its value. [i2] To a foundation like his, it's [i2b] 20%, [i2c] usually at the basis. [i3] There's one exception. If the stock is publicly traded, it counts [i3b] at its full value, even at the foundation.

## An account at a charity (fund)

```screen
# A __@ti1 donor-advised fund__ gets the higher limit
[left 38]
image locked-fund 1:1 w=470
[right]
big An account for Marcus, // inside __@j0 a public charity__
list plain
- @j1 He puts the money in, // and __@j1b the charity owns it__
- @j2 He can __@j2b=yellow only advise__ on the grants
- @j3 He gets __@j3b* the higher limits__
--- @when
# He deducts it __@ti2 when he gives__
timeline pad=0 0..36
- @m0 year gray 0..12 2026
- @m0 year gray 12..24 2027
- @m0 year gray 24..36 2028
- @m1 6 w=400 $200,000 into the fund ;; __@m1b* Deducted in 2026__
- @m2 18 w=330 $50,000 in grants ;; __@m2b No deduction__
- @m3 30 w=330 $150,000 in grants ;; __@m3b No deduction__
--- @els
# What if the gift goes __@ti3 somewhere else__?
table The gift | Deductible?
- @q1 To a lodge, for its scholarships | __@q1b* Yes__
- @q2 To the same lodge, for its dinner | __@q2b=yellow* No__
- @q3 Straight to a charity in another country | __@q3b=yellow* Generally no__
```

So can Marcus get the higher limit, and still have a say in where the money goes? Yes, with [ti1] a donor-advised fund. That's an account for him, inside [j0] a public charity. [j1] He puts the money in, and from then on, [j1b] the charity owns it. [j2] He can [j2b] only advise on the grants. The charity has the last word. [j3] And because it's a public charity, he gets [j3b] the higher limits. [when] So when does he deduct it? [m0] [m1] Say that he puts in the $200,000 in 2026. He deducts it [ti2] when he gives, [m1b] so that's 2026. [m2] In 2027, the fund sends $50,000 to some schools, and he gets [m2b] no deduction for that. [m3] The other $150,000 goes out in 2028, and there's [m3b] no deduction then, either. [els] What about a gift that goes [ti3] somewhere else? Take a fraternal lodge. [q1] If the money is for its scholarships, [q1b] it's deductible. [q2] If it's for the members' annual dinner, [q2b] it isn't. [q3] And a gift that goes straight to a charity in another country [q3b] generally isn't, either.

## What a foundation owes (pays)

```screen
# One family __@ti1 makes every decision__
[left 38]
image family-foundation-board 1:1 w=500
[right]
big The Bear Family Foundation
list plain
- @n1 Marcus gives the money, and // his family decides __@n1b who gets it__
- @n2 So there are __@n2b* extra rules__, // and a tax behind each one
--- @nii
# It pays tax on its __@ti2* net investment income__
table Bear Family Foundation | This year
- @o1 Interest and dividends | $80,000
- @o2 Gains on its investments | 50,000
- @o3 The cost of managing them | (30,000)
- (total) @o4 Net investment income | __@o4b* $100,000__
--- @owe
# The tax is __@ti3 1.39%__ of that
eq @p1 $100,000 × 1.39% | @p2 = ((@p2b $1,390))
list ticks
- (x@p3) @p3 Marcus's gifts __@p3b are not income here__
- (x@p4) @p4 Grants to schools __@p4b do not reduce it__
- (x@p5) @p5 A public charity __@p5b does not pay it__
--- @out
# It has to pay out __@ti4* about 5%__ a year
[left 38]
image foundation-grant 1:1 w=480
[right]
big It has __@r0 $3,000,000__ invested
eq @r1 $3,000,000 × 5% | @r1a = ((@r1b $150,000))
list plain
- @r2 It pays this out, mostly as __@r2b grants__
- @r3 The rest __@r3b can stay invested__
--- @no
# Four things that __@ti5=yellow it may not do__
table Called | For example
- @s1 __@s1b Self-dealing__ | @s1c Buying a building from Marcus
- @s2 __@s2b Excess business holdings__ | @s2c Owning too much of one company
- @s3 __@s3b Jeopardizing investments__ | @s3c One very risky deal
- @s4 __@s4b Taxable expenditures__ | @s4c Lobbying, or a campaign
--- @dir
# A public charity has __@ti6 one big rule on pay__
[left 38]
image overpaid-director 1:1 w=480
[right]
big The director gets __@t0 $400,000__
list plain
- @t1 Fair pay for the job is __@t1b $250,000__
- @t2 The director pays a tax on __@t2b=yellow the extra__, // and has to __@t2c pay it back__
- @t3 The charity __@t3b* can stay exempt__
```

Now let's look at the other side, starting with the Bear Family Foundation. [n1] Marcus gives the money, and his family decides [n1b] who gets it. One family [ti1] makes every decision. [n2] So the law has [n2b] extra rules for private foundations, and there's a tax behind each one. [nii] First, every year, it pays tax on its [ti2] net investment income. [o1] This year, it got $80,000 of interest and dividends. [o2] It had $50,000 of gains on its investments, [o3] and it paid $30,000 to have them managed. [o4] So its net investment income is [o4b] $100,000. [owe] The tax is [ti3] 1.39%. [p1] So on $100,000, [p2] it's [p2b] $1,390. [p3] Marcus's gifts [p3b] aren't part of that income, [p4] and the grants that it makes to schools [p4b] don't reduce it. [p5] A public charity [p5b] doesn't pay this tax at all. [out] Second, the foundation can't just keep the money. Each year, it has to pay out [ti4] about 5% of its investments. Say that it has [r0] $3 million invested. [r1] 5% of that [r1a] is [r1b] $150,000. [r2] Most of it goes out as [r2b] grants, to schools and other charities. [r3] The rest [r3b] can stay invested. [no] And there are [ti5] four things that it may not do. [s1] It may not do business with its insiders. [s1c] So it can't buy a building from Marcus, even at a fair price. That's [s1b] self-dealing. [s2] [s2c] It may not own too much of one company. Those are [s2b] excess business holdings. [s3] [s3c] It may not risk its money on one wild deal. That's [s3b] a jeopardizing investment. [s4] [s4c] And it may not pay for lobbying, or for a campaign. Those are [s4b] taxable expenditures. [dir] A public charity doesn't have those four, but it has [ti6] one big rule on pay. Say that a charity pays its director [t0] $400,000, [t1] and fair pay for that job is [t1b] $250,000. [t2] The director owes a tax on [t2b] the extra, and has to [t2c] pay it back. [t3] That's called an intermediate sanction, because the charity itself [t3b] can stay exempt.

## When a civic league backs a candidate (civic)

```screen
# A civic league __@ti1 can back a candidate__
[left 38]
image campaign-stage 1:1 w=470
[right]
big But not as __@u0=yellow its main activity__
list plain
- @u1 The Maple Civic League buys // ads for a candidate: __@u1b $30,000__
- @u2 Its net investment income: __@u2b $12,000__
--- @les
# It pays tax on __@ti2* the smaller one__
stack max=30000 Ads for the candidate
- @v1 gray 30000 $30,000
stack max=30000 Net investment income
- @v2 green 12000 __@v2b $12,000__
--- @tax
# The tax is __@ti3* $2,520__
[left 38]
image civic-league 1:1 w=480
[right]
eq @v3 $12,000 × 21% | @v4 = ((@v4b $2,520))
list plain
- @v5 Lobbying for a law __@v5b does not count__
- @v6 The league __@v6b can stay exempt__
```

A charity can never back a candidate. A civic league [ti1] can, and so can a union or a business league, [u0] as long as that isn't its main activity. But it can cost some tax. [u1] Say that the Maple Civic League spends [u1b] $30,000 on ads for a candidate. [u2] It also has [u2b] $12,000 of net investment income. [les] It pays tax on [ti2] the smaller one. [v1] The ads were $30,000, [v2] and the investment income was only [v2b] $12,000. [tax] [v3] So take 21% of $12,000, [v4] and the tax is [v4b] [ti3] $2,520. [v5] If it spends money on lobbying for a law, that [v5b] doesn't count here. [v6] And the league [v6b] can stay exempt.

## When a charity runs a side business (side)

```screen
# A side business is taxed if it is __@ti1=yellow unrelated__
[left 38]
image cafe 1:1 w=470
[right]
big An animal rescue opens a cafe
list ticks
- (v@w1) @w1 It is __@w1b a business__
- (v@w2) @w2 It runs __@w2b regularly__, all year
- (v@w3) @w3 It has __@w3b nothing to do with animals__
text @w4 Unrelated business income tax: __@w4b* UBIT__
--- @cal
# Tax the profit, __@ti2 less $1,000__
bridge h=370 $
- (start) @y1 Cafe sales | ((@y1b=black 60000))
- @y2 Its costs | -39000
- @y3 Specific // deduction | ((@y3b=black -1000))
- (total) @y4 Taxed | ((@y4b 20000))
eq @y5 $20,000 × 21% | @y6 = ((@y6b* $4,200))
--- @frm
# It goes on __@ti3* Form 990-T__
[left 38]
image tax-return 1:1 w=470
[right]
list plain
- @z1 The rescue files it if the cafe // takes in __@z1b $1,000 or more__
- @z2 That is __@z2b before any costs__
--- @exc
# Some side income __@ti4 is not taxed__
cards h=210
- @aa ![food-volunteers] Volunteers ;; Nearly all // are unpaid
- @ab ![donation] Donated goods ;; Such as // a thrift shop
- @ac ![hospital] Convenience ;; Such as // a hospital's cafe
- @ad ![coins] Investments ;; Interest, dividends, // and most rent
--- @dbt
# What if it __@ti5=yellow borrowed the money__?
[left 38]
image mortgaged-office-of-charity 1:1 w=490
[right]
big The rescue rents out an office
list plain
- @ae Usually, that rent is __@ae2 not taxed__
- @af But it took out a loan to buy the office
- @ag So __@ag2=yellow* part of the rent is taxed__
```

Now, back to the charity. Say that an animal rescue opens a cafe. [w1] It's [w1b] a business, [w2] it runs [w2b] regularly, all year, [w3] and it has [w3b] nothing to do with animals. So it's [ti1] unrelated, and the rescue has to pay tax on it. [w4] That's unrelated business income tax, or [w4b] {UBIT|U B I T}. [cal] How much? [y1] Start with the sales, [y1b] $60,000. [y2] Take off the cafe's costs, $39,000. [y3] Then take off [ti2] [y3b] $1,000 more, which is called the specific deduction. [y4] That leaves [y4b] $20,000, [y5] and at 21%, [y6] the tax is [y6b] $4,200. [frm] It goes on [ti3] Form 990-T. [z1] The rescue has to file one if the cafe takes in [z1b] $1,000 or more, [z2] and that's [z2b] before any costs. [exc] But some side income [ti4] isn't taxed. [aa] It isn't if volunteers do nearly all the work, [ab] or if the goods were donated, as in a thrift shop. [ac] It isn't if the business is there for the convenience of the group's own people, like a hospital's cafe. [ad] And income from investments isn't, such as interest, dividends, and most rent. [dbt] There's a catch with the rent, though. What if the rescue [ti5] borrowed the money? Say that it rents out an office. [ae] Usually, that rent [ae2] isn't taxed. [af] But it took out a loan to buy the office, [ag] so [ag2] part of the rent is taxed.

## Two taxes on very large groups (large)

```screen
# A tax on pay over __@ti1 $1,000,000__
[left 38]
image boss 1:1 w=470
[right]
big A charity pays one employee // __@b9 $1,400,000__ in a year
eq @ba $400,000 × 21% | @bb = ((@bb2* $84,000))
list plain
- @bc Since 2026, it covers __@bc2 any employee__
- @bd Pay for __@bd2=yellow medical care__ does not count
--- @col
# A tax on __@ti2 a rich college__
[left 38]
image university 1:1 w=480
[right]
big A private college, // with money invested
list plain
- @be It has __@be2* 3,000 or more__ students // who pay tuition
- @bf It has at least __@bf2* $500,000__ for each student
- @bg It pays __@bg2 1.4%, 4%, or 8%__ // of its net investment income
```

Last, here are two taxes on very large groups. The first is on pay over [ti1] $1 million. Say that a charity pays one employee [b9] $1,400,000. [ba] The part over $1 million is $400,000. The charity pays 21% of that, [bb] [bb2] $84,000. [bc] Since 2026, this covers [bc2] any employee, and not only the highest paid. [bd] But it leaves out pay for [bd2] medical care, such as a surgeon's. [col] The second is on [ti2] a rich private college. [be] It has to have [be2] 3,000 or more students who pay tuition, [bf] and at least [bf2] $500,000 invested for each student. [bg] Then it pays [bg2] 1.4%, 4%, or 8% of its net investment income.

## All of it on one screen (recap)

```screen
# What you deduct, and __@ti1 what they still owe__
recap
- @ca :banknote: Cash gift | @ca2 __@ca3* 60% of AGI__, or __@ca4=yellow* 30%__ to a foundation
- @cb :chart-line: Stock or land | @cb2 __@cb3* Its value__, or usually __@cb4=yellow* its basis__
- @cc :piggy-bank: Donor-advised fund | @cc2 Deducted __@cc3* when you give__
- @cd :landmark: Private foundation | @cd2 __@cd3* 1.39%__ tax, and __@cd4* about 5%__ paid out
- @ce :megaphone: Civic league | @ce2 21% of __@ce3* the smaller one__
- @cf :store: Side business | @cf2 21% on __@cf3 Form 990-T__
```

Here it all is. [ca] A cash gift [ca2] is limited to [ca3] 60% of AGI, [ca4] or 30% if it goes to a foundation like Marcus's. [cb] Stock or land counts [cb2] at [cb3] its value, [cb4] or usually at its basis if it goes to a foundation. [cc] You deduct a gift to a donor-advised fund [cc2] [cc3] when you give it. [ti1] Then there's what the groups owe. [cd] A private foundation pays [cd2] [cd3] 1.39% of its net investment income, and pays out [cd4] about 5% a year. [ce] A civic league that backs a candidate [ce2] pays 21% of [ce3] the smaller amount. [cf] And a side business [cf2] is taxed at 21%, on [cf3] Form 990-T.

## Where to go next (outro)

[links] So whenever you see one of these groups, think about both sides: what the giver can deduct, and what the group still owes. [next] In the next video, we'll go back to the states, for the last time in REG. A company can be split into a factory in one state and a seller in another, where there's no income tax. We'll see how the first state can still tax a share of all of it.
