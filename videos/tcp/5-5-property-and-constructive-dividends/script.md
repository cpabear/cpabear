---
number: 5.5
title: Property to a shareholder, // and the dividend // nobody declared
subtitle: No check, and still a dividend
bear: guest
voice: Tegan
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Just put it in my name (hook)

```screen
# Can it be a dividend __@a1 without a check__?
[left 38]
image deed 1:1 w=450
[right]
table A deed | Lot 12, by the river
- @lot What it is | __@lot1 An empty lot__
- @ow Morgan's stock | __@ow1 The whole company__
- @f From | __@f1 Grizzly Inc.__
- @t To | __@t1 Morgan__
- @p Price | __@p1=yellow None__
--- @c
# It costs the two of them __@c1=yellow $24,000__ in tax
cards h=270
- @s1 ![land-with-old-price] A sale ;; By __@s1b the company__
- @s2 ![owner] A dividend ;; For __@s2b the owner__
```

A company can pay a dividend [a1] without writing a check. It can hand its owner some property instead. Here's how that goes. Grizzly owns [lot] [lot1] an empty lot by the river. It isn't using it, and Morgan would love to build a house there. [ow] She owns [ow1] the whole company, so she says, just put it in my name. [f] So Grizzly signs a deed, [f1] from the company [t] [t1] to Morgan. [p] She doesn't pay for it. [p1] No money moves at all, and nobody calls it a dividend. [c] It costs the two of them [c1] $24,000 in tax. Why? Because the tax law sees [s1] a sale in there, [s1b] by the company, [s2] and a dividend, too, [s2b] for the owner. [title] In this video, we'll find them both, [land] first for the lot, [loan] and then for a lot with a loan on it. We'll look at [machine] property that lost value. [hidden] And then we'll look for dividends in some places where nobody would think to look.

## One lot, two taxes (land)

```screen
# It is as if __@ti1 two things__ happened
[left 38]
image empty-lot 1:1 w=450
[right]
text @n0 Cost: __@n01 $40,000__. Worth now: __@n02 $90,000__
list numbers
- @n1 Grizzly Inc. __@n1b sells the lot__
- @n2 It hands Morgan __@n2b the money__
--- @a0
# First, the company has __@ti2 a sale__
[left 36]
image land-with-old-price 1:1 w=430
[right]
table As if Grizzly Inc. sold it | Amount
- @a What the lot is worth | ((@a1=black $90,000))
- @b What it cost the company | ((@b1=black (40,000)))
- (total) @g Gain | ((@g1 $50,000))
- @gt Tax at 21% | @gt2 ((@gt3 $10,500))
--- @d0
# Second, Morgan has __@ti3 a dividend__
[left 36]
image owner 1:1 w=420
[right]
table As if she got the money | Amount
- @d Her dividend | @d1 ((@d2 $90,000))
- @dt Tax at 15% | @dt1 ((@dt2 $13,500))
text @en As long as there is __@en1 enough E&P__
small @ly If not: her stock basis, and __@ly1 then a gain__
--- @bs
# Now it is her lot, and her basis is __@ti4 $90,000__
stack max=90
- @k1 gray 40 __@k1b $40,000__ ;; What the company // paid for it
- @k2 green 50 __@k2b $50,000__ ;; The company's gain
text @nv Tax the company now, or __@nv1=yellow never__
```

[n0] The lot cost Grizzly [n01] $40,000 years ago, and now it's worth [n02] $90,000. When it goes to Morgan, the law treats it as if [ti1] two things happened. [n1] First, it's as if Grizzly [n1b] sold the lot for what it's worth. [n2] And second, it's as if it handed [n2b] the money to Morgan. [a0] So let's do the company first. [ti2] If it's a sale, there's a price. [a] The lot is worth [a1] $90,000. [b] Take off the [b1] $40,000 that it cost, [g] and that's a [g1] $50,000 gain. [gt] A corporation's rate is 21%, [gt2] so it owes [gt3] $10,500. [d0] Now [ti3] Morgan. [d] How big is her dividend? [d1] It's [d2] $90,000. That's what the lot is worth today, and not what Grizzly paid for it. [dt] Say that her rate on dividends is 15%, and leave out the tax on investment income. [dt1] She owes [dt2] $13,500. [en] That's if the company has [en1] enough {E&P|E and P}, and here it has plenty. E&P is short for earnings and profits. [ly] If it ran out, she'd go on to her basis in the stock, [ly1] and then to a gain, as she would with a check. [bs] And what's her basis in the lot? It's [ti4] $90,000, its full value. Now you can see why Grizzly has to pay. [k1] The company only paid [k1b] $40,000 for the lot. [k2] The other [k2b] $50,000 is a gain that went out the door. [nv] If Grizzly didn't pay tax on it today, the company [nv1] never would.

## If there's a loan on it (loan)

```screen
# What if there is __@ti1 a loan on the lot__?
[left 34]
image mortgage-comes-along 1:1 w=410
[right]
table Morgan takes over the loan | Amount
- @v What the lot is worth | $90,000
- @l The loan | ((@l1=black (30,000)))
- (total) @d Her dividend | ((@d1 $60,000))
text @g The company's gain is __@g1 still $50,000__
--- @b
# Her basis __@ti2* doesn't go down__
stack max=90 What the lot costs her: __@b1 $90,000__
- @b2 green 60 __@b2b $60,000__ ;; The dividend
- @b3 gray 30 __@b3b $30,000__ ;; The loan that she // still has to pay
--- @x
# What if the loan is __@ti3=yellow more than the lot is worth__?
stack max=110 What the lot is worth
- gray 90 $90,000
stack @x1 max=110 The loan
- @x1 green 110 __@x1b $110,000__
eq @x2 __@x2b $110,000__ | @x3 - $40,000 | @x4 **= __@x4b $70,000__ gain**
```

What if there's [ti1] a loan on the lot? Say that Grizzly owes $30,000 on it, and Morgan takes over the loan. [g] For Grizzly, nothing changes. The lot is still worth $90,000, so the gain is [g1] still $50,000. But Morgan got a lot that comes with a debt. [v] She starts with the $90,000, [l] and takes off [l1] the loan. [d] So she's only [d1] $60,000 better off, and that's her dividend. [b] What about her basis? A lot of people take off the loan here, too. [ti2] Don't. [b2] She has a dividend [b2b] of $60,000. [b3] And she's going to pay [b3b] that $30,000 to the bank, so it's part of what the lot costs her. Put them together, [b1] and it's $90,000, the same as before. [x] And there's one loan that does change Grizzly's side. What if it's [ti3] more than the lot is worth? [x1] Say that the company owes [x1b] $110,000. Then you use [x2] [x2b] the loan in place of the value. [x3] Take off the $40,000, [x4] and the gain is [x4b] $70,000.

## The old machine (machine)

```screen
# Now take something that __@ti1=yellow lost value__
[left 36]
image factory-machine 1:1 w=430
[right]
table Grizzly Inc.'s old machine | Amount
- @a What it's worth | ((@a1=black $30,000))
- @b The company's basis | ((@b1=black (70,000)))
- (total) @ls A loss | ((@ls1 ($40,000)))
--- @plans
# There are __@ti2 two ways__ to get her the $30,000
cards h=270
- @p1 ![factory-machine] Hand it over ;; __@p1b She gets the machine__
- @p2 ![cash] Sell it first ;; __@p2b She gets the cash__
--- @cmp
# Only one of them __@ti3 saves any tax__
table | Hand it over | Sell it first
- @m Morgan's dividend | @m1 __@m1b $30,000__ | @m2 __@m2b $30,000__
- @c The loss that is deducted | @c1 ((@c1b=black $0)) | @c2 ((@c2b $40,000))
- @s Tax that it saves, at 21% | @s1 0 | @s2 ((@s2b $8,400))
--- @one
# The rule works __@ti4* in only one direction__
table The property | The company
- @u Went up | @u1 __@u2 Is taxed on a gain__
- @w Went down | @w1 __@w2=yellow Has no loss__
text @z Sell it first, to someone __@z1* not related__
```

Now go the other way. Grizzly has an old machine, and it's [ti1] lost value. [a] It's only worth [a1] $30,000, [b] and its basis is [b1] $70,000. [ls] So there's a loss of [ls1] $40,000 in it. Morgan wants to get that $30,000 out of the company, [plans] and there are [ti2] two ways to do it. [p1] Grizzly could hand her [p1b] the machine. [p2] Or it could sell the machine to somebody else, and give her [p2b] the cash. Which one is better? [cmp] [m] Morgan won't see a difference. [m1] The machine is worth [m1b] $30,000, [m2] and so is [m2b] the cash. She has the same dividend. But look at Grizzly. [c] If it hands over the machine, [c1] it can't deduct [c1b] any of the loss. And nobody else can, either, because her basis is only $30,000. That loss just disappears. [c2] If it sells the machine first, it has a real loss of [c2b] $40,000. [s] [s1] And if the company has other income, [ti3] that loss [s2] saves it [s2b] $8,400. [one] So the rule works [ti4] in only one direction. [u] When property went up, [u1] the company has [u2] a gain. [w] When it went down, [w1] there's [w2] no loss. [z] So if something has lost value, sell it first, and to somebody [z1] who isn't related to the company.

## What it does to E&P (ep)

```screen
# The lot changes the company's __@ti1 E&P__, too
bridge h=390 min=100000 $
- @e0 (start) Before | ((@e0b=black 200000))
- @e1 The gain | ((@e1b 50000))
- @e2 The tax // on it | ((@e2b=black -10500))
- @e3 The lot | ((@e3b=black -90000))
- @e4 (total) After | ((@e4b 149500))
small The bars start at $100,000
--- @off
# How much __@ti2 comes off__ E&P?
table What the owner gets | What comes off
- @o1 Something that went up | @o1a __@o1b What it's worth__
- @o2 With a loan that she takes over | @o2a What it's worth, __@o2b less the loan__
- @o3 Something that went down | @o3a __@o3b* The company's basis__
text @o4 For the machine: __@o4b $70,000__, not __@o4c=yellow $30,000__
```

What does all this do to the company's [ti1] {E&P|E and P}? Go back to the lot, with no loan. [e0] Say that Grizzly had [e0b] $200,000 before this. [e1] The gain is real income, so add [e1b] the $50,000. [e2] The tax on it [e2b] comes off. [e3] And then the lot itself goes out, [e3b] at its full value, $90,000. [e4] That leaves [e4b] $149,500. [off] So how much [ti2] comes off for the property? [o1] If it went up, [o1a] it's [o1b] what it's worth. [o2] If the owner takes over a loan, [o2a] it's the value [o2b] less the loan. [o3] And if it went down, [o3a] you use [o3b] the company's basis. [o4] For that machine, it would be [o4b] $70,000, [o4c] and not $30,000.

## Dividends in disguise (hidden)

```screen
# What about dividends that __@ti1 nobody declared__?
[left 36]
image magnifier 1:1 w=430
[right]
list plain
- @q1 They're called __@q1b constructive dividends__
- @q2 What did the owner __@q2b* get__?
- @q3 What did the owner __@q3b* pay__ for it?
--- @sal
# Is __@ti2 all of this salary__ for the job?
stack max=140 Morgan's salary: __@sl $140,000__
- @s1 gray 100 __@s1b $100,000__ ;; What the job is worth
- @s2 green 40 __@s2b $40,000__ ;; A dividend
text @s3 She gets it __@s3b* because she is the owner__
--- @three
# What else did she get __@ti3 that year__?
cards h=250
- @t ![cheap-truck] A truck ;; Worth __@t0 $25,000__ // She paid __@t1 $10,000__ // Dividend: __@t2 $15,000__
- @u ![boat] The company boat ;; __@u0 All summer__ // She paid nothing // Dividend: __@u2 $6,000__
- @w ![wedding] A wedding ;; __@w0 The company paid__ // She paid nothing // Dividend: __@w2 $9,000__
--- @sum
# Nobody called it a dividend, and it's __@ti4 $70,000__
bridge h=400 $
- @k1 (start) Salary | ((@k1b=black 40000))
- @k2 Truck | 15000
- @k2+0.6 Boat | 6000
- @k2+1.2 Wedding | 9000
- @k3 (total) In all | ((@k3b 70000))
--- @rent
# It can be __@ti5 in the rent__, too
[left 34]
image warehouse 1:1 w=420
[right]
table Morgan's own warehouse | One month
- @r1 What the company pays her | ((@r1b=black $2,500))
- @r2 What anybody else would pay | ((@r2b=black (2,000)))
- (total) @r3 Too much | ((@r3b=black $500))
- @r4 In a year | ((@r4b $6,000))
text @r5 Or too much __@r5b* interest on her loan__
--- @lay
# It all goes __@ti6 through the same three layers__
[left 36]
image jar-pour 1:1 w=430
[right]
list numbers
- @y1 The company's E&P ;; __@y1b A dividend__
- @y2 Her basis in the stock ;; __@y2b Not taxed now__
- @y3 The rest ;; __@y3b A gain__
text @y4 With no E&P, __@y4b=yellow none of it is a dividend__
```

Now, what about the dividends that [ti1] nobody declared? [q1] They're called [q1b] constructive dividends. To find one, you always ask the same two things. [q2] What did the owner [q2b] get? [q3] And what did the owner [q3b] pay for it? Here's what else happened at Grizzly that year. [sal] It paid Morgan [ti2] a salary of [sl] $140,000 to run the company. [s1] But somebody else would do that job for [s1b] $100,000. That part is real pay. [s2] The other [s2b] $40,000 has nothing to do with the job. [s3] She got it because [s3b] she owns the place, so it's a dividend. [three] [ti3] What else? [t] Grizzly sold her a truck that's [t0] worth $25,000, [t1] for $10,000. The difference is [t2] $15,000. [u] It let her use the company boat [u0] all summer. What counts is what that would rent for, and it's [u2] $6,000. [w] And [w0] it paid for her daughter's wedding, and called it travel. That's [w2] $9,000. [sum] Now add them up. [k1] There's [k1b] $40,000 of the salary, [k2] and then the truck, the boat, and the wedding. [k3] That comes to [k3b] [ti4] $70,000 of dividends, and nobody ever used the word. [rent] And it can be [ti5] in the rent, too. Say that Morgan owns a warehouse, and the company rents it from her. [r1] It pays her [r1b] $2,500 a month. [r2] Anybody else would pay [r2b] $2,000. [r3] So [r3b] $500 a month is too much, [r4] and in a year, that's another dividend, for [r4b] $6,000. [r5] It's the same with [r5b] interest, if she lends money to the company, and the rate is too high. [lay] And from here on, a dividend in disguise is taxed like any check. It goes [ti6] through the same three layers. [y1] As far as the company's {E&P|E and P} goes, [y1b] it's a dividend. [y2] After that, it comes out of her basis in the stock, [y2b] and she doesn't pay tax on that part now. [y3] And whatever's left [y3b] is a gain. [y4] So if Grizzly had no {E&P|E and P} at all, [y4b] none of this would be a dividend.

## Who pays for it (cost)

```screen
# So why call it __@wy something else__?
cards h=270
- @pa ![pay-stubs] Pay ;; The company __@pa1 deducts it__
- @dv ![coins] A dividend ;; __@dv1=yellow No deduction__
--- @los
# The company loses __@ti1 the deduction__
[left 34]
image tax-return 1:1 w=400
[right]
table | Deducted | Allowed
- @a Salary | ((@a0=black $140,000)) | @a1 ((@a1b $100,000))
- @b Wedding, as travel | ((@b0=black 9,000)) | @b1 ((@b1b=black 0))
- (total) @t Total | $149,000 | $100,000
eq @q __@q1 $49,000__ × 21% | @q3 **= __@q3b $10,290__ of tax**
--- @odd
# And __@ti2 Morgan__ may owe less
stack max=14 Tax on the $40,000 as pay, at 35%
- @o1 gray 14 __@o1b $14,000__
stack @o2 max=14 As a dividend, at 15%
- @o2 green 6 __@o2b $6,000__
text @o3 It is __@o3b* the company__ that loses
```

So why would a company call it [wy] something else? Because [pa] pay [pa1] is deductible, [dv] and a dividend [dv1] isn't. [los] So when these turn into dividends, the company loses [ti1] the deduction. [a] Grizzly deducted [a0] the whole salary, [a1] and it can only keep [a1b] $100,000 of that. [b] It deducted [b0] the wedding, [b1] and it can't keep [b1b] any of it. [t] So it loses [q] [q1] $49,000 of deductions. At 21%, [q3] that's [q3b] $10,290 more tax. [odd] And here's the odd part. On the salary, [ti2] Morgan may owe less than before. Say that her rate on pay is 35%. [o1] On $40,000, that's [o1b] $14,000. [o2] As a dividend, it's taxed at 15%, [o2b] and that's only $6,000. [o3] It's [o3b] the company that loses. That's why it has to be able to show what the job is really worth.

## The whole thing (recap)

```screen
# __@ti1 Two sides__ to every one of these
recap
- @r1 :trending-up: It went up | @r1b __@r1c* The company__ has a gain
- @r2 :trending-down: It went down | @r2b No loss, so __@r2c* sell it first__
- @r3 :user-round: The owner | @r3b A dividend for __@r3c* what it's worth__
- @r4 :landmark: A loan comes along | @r4b A smaller dividend, __@r4c* the same basis__
- @r5 :scale: E&P | @r5b Up by the gain, __@r5c* down by the value__
- @r6 :hand-coins: Too much for the owner | @r6b A dividend, and __@r6c* no deduction__
```

Every one of these has [ti1] two sides, so work them both. [r1] When the property went up, [r1b] [r1c] the company has a gain. [r2] When it went down, [r2b] there's no loss, so [r2c] sell it first. [r3] Either way, the owner has a dividend [r3b] for [r3c] what it's worth, as far as the {E&P|E and P} goes. [r4] If a loan comes with it, [r4b] the dividend is smaller, but [r4c] the basis isn't. [r5] The {E&P|E and P} [r5b] goes up by the gain, and [r5c] down by the value. [r6] And when the owner gets more than a stranger would, [r6b] the extra is a dividend, and there's [r6c] no deduction for it.

## Where to go next (outro)

[links] So before anybody puts it in the owner's name, look at what it's worth, and what it cost. [next] In the next video, money goes back and forth between a company and its owner, and they call it a loan. We'll see when the tax law believes them, and what happens when nobody pays it back. [date] Bye for now.
