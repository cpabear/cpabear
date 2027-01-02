---
number: 5.2
title: Debt or equity: which // plan earns more per share?
subtitle: The answer flips at one level of earnings
bear: coins
voice: Boyd
spoken: shine
---

## Two years, two answers (hook)

```screen
# A company needs money: __@ti1 two ways__ to get it
cards h=270
- @a ![banker] Borrow it ;; __@a1 Pay interest__
- @b ![shares] Sell stock ;; __@b1 Take in new owners__
--- @bk
# Bear Co. wants __@ti2 a second bakery__
[left 42]
image bakery 1:1 w=500
[right]
big @need It needs __@need2 $1,000,000__
text @which Borrow it, or sell stock?
--- @yr
# The better plan __@ti3* depends on the year__
columns h=430 $
- (legend) green Borrow
- (legend) gray Sell stock
- @g A good year | ((@g1 $1.95)) | ((@g2=black $1.80))
- @s A slow year | ((@s1=black $0.45)) | ((@s2 $0.60))
small @g Earnings per share
```

When a company needs money, it has [ti1] two main ways to get it. [a] It can borrow, [a1] and pay interest. [b] Or it can sell stock, [b1] and take in new owners. So which one is better for the owners it already has? [bk] Take Bear Co. It runs a bakery, and it wants to open [ti2] a second one. [need] That will take [need2] $1,000,000. [which] Should it borrow the money, or sell stock? [yr] We'll judge by earnings per share, which is the profit that belongs to one share. [g] In a good year, borrowing earns [g1] $1.95 a share, and selling stock earns [g2] $1.80. So, borrow. [s] But in a slow year, borrowing earns only [s1] 45 cents, and selling stock earns [s2] 60. Same company, same bakery, and [ti3] two different answers. [title] In this video, we'll see [plans] what each plan changes. [good] We'll work the good year, [slow] and the slow year, [why] and see why they come out differently. [lines solve] Then we'll find the exact place where the answer flips, [debt] try it with a company that already owes money, [rest] and see what earnings per share leaves out.

## What each plan changes (plans)

```screen
# What Bear Co. looks like __@ti0 today__
[left 42]
image owner-works-the-oven 1:1 w=500
[right]
table Before it raises the money | Bear Co.
- @n1 Shares | __@n1b 200,000__
- @n2 Debt | __@n2b None__
- @n3 Income tax rate | __@n3b 25%__
--- @chg
# One plan adds __@ti1 interest__, one adds __@ti2 shares__
table For $1,000,000 | Borrow at 8% | Sell stock at $20
- @i New interest, each year | @i1 __@i1b $80,000__ | @i2 __@i2b None__
- @s New shares | @s1 __@s1b None__ | @s2 __@s2b 50,000__
- (total) @t Shares in all | @t1 __@t1b 200,000__ | @t2 __@t2b 250,000__
--- @fr
# Think of the year's profit as __@ti3 a pie__
[left 42]
image twice-sliced-pie 1:1 w=500
[right]
list
- (x@o1) Borrow ;; Interest makes __@o1b=yellow the pie smaller__
- (x@o2) Sell stock ;; New shares cut it into __@o2b=yellow more slices__
text @q Which one costs each slice __@q2* less__?
```

In FAR, you worked out earnings per share after the shares were sold. Here, you do it before, to decide. [ti0] Start with today. [n1] Bear has [n1b] 200,000 shares. [n2] It has [n2b] no debt. [n3] And its tax rate is [n3b] 25%. [chg] Now look at what each plan changes. [i] If it borrows $1,000,000 at 8%, [i1] it pays [ti1] [i1b] $80,000 of interest every year. [i2] If it sells stock, there's [i2b] no interest. [s] But now there are more owners. [s1] Borrowing adds [s1b] no shares. [s2] Selling stock at $20 a share adds [ti2] [s2b] 50,000 of them. [t] So Bear ends up with [t1] [t1b] 200,000 shares, [t2] or with [t2b] 250,000. [fr] Either way, something works against the owners. Think of the year's profit as [ti3] a pie, with one slice for each share. [o1] If Bear borrows, the interest makes [o1b] the pie smaller. [o2] If it sells stock, the pie gets cut into [o2b] more slices. [q] So the question is, which one costs each slice [q2] less?

## The good year (good)

```screen
# The good year: __@ti1 more profit__ with stock
table | Borrow | Sell stock
- @e __@eb Operating income (EBIT)__ | @e $600,000 | @e $600,000
- @i Interest | @i1 __@i1b=yellow (80,000)__ | @i1 0
- (sum) @p Income before tax | @p $520,000 | @p $600,000
- @t Income tax, 25% | @t1 __@t1b (130,000)__ | @t2 __@t2b (150,000)__
- (total) @n Net income | @n1 __@n1b $390,000__ | @n2 __@n2b $450,000__
--- @dv
# Divide by the shares, and __@ti2* borrowing wins__
table | Borrow | Sell stock
- @m Net income | $390,000 | $450,000
- @s Shares | @s1 __@s1b 200,000__ | @s2 __@s2b 250,000__
- (total) @x Earnings per share | @x1 ((@x1b $1.95)) | @x2 ((@x2b=black $1.80))
text @z A smaller pie, and __@z2* a bigger slice__
```

Let's work the good year. [e] Bear expects $600,000 of operating income with both bakeries open. You'll see that called {EBIT|ee-bit}, [eb] which is earnings before interest and taxes. It's the same under both plans, because the ovens don't know who paid for them. [i] Take off the interest. [i1] That's [i1b] $80,000 if it borrows, and nothing if it sells stock. [p] So one plan has $520,000 left to be taxed, and the other has $600,000. [t] The tax is 25%. [t1] That's [t1b] $130,000, [t2] or [t2b] $150,000. [n] And here's net income. [n1] Borrowing gives [n1b] $390,000, [n2] and stock gives [n2b] $450,000. [ti1] So stock earns more profit, and some people stop right there and pick the wrong plan. [dv] You still have to divide. [m] [s] Borrowing splits its profit among [s1] [s1b] 200,000 shares, [s2] and the stock plan, among [s2b] 250,000. [x] So borrowing gives [x1] [x1b] $1.95 a share, [x2] against [x2b] $1.80. [ti2] Borrowing wins. [z] The pie is smaller, but [z2] each slice is bigger.

## The slow year (slow)

```screen
# The slow year: interest __@ti0 takes a big bite__
table | Borrow | Sell stock
- @e Operating income (EBIT) | @e $200,000 | @e $200,000
- @i Interest | @i __@i1=yellow (80,000)__ | @i 0
- (sum) @p Income before tax | @p $120,000 | @p $200,000
- @t Income tax, 25% | @t (30,000) | @t (50,000)
- (total) @n Net income | @n __@n1 $90,000__ | @n __@n2 $150,000__
--- @dv
# Now divide, and __@ti1* stock wins__
table | Borrow | Sell stock
- @m Net income | $90,000 | $150,000
- @s Shares | @s 200,000 | @s 250,000
- (total) @x Earnings per share | @x1 ((@x1b=black $0.45)) | @x2 ((@x2b $0.60))
text @z The interest was __@z2=yellow* the same $80,000__ in both years
```

Now the slow year. [e] Suppose that operating income is only $200,000. [i] The interest is still [i1] $80,000. In the good year, that was a small part of what Bear earned. [p] Now it [ti0] takes a big bite. [t] Take off the tax, [n] and borrowing leaves [n1] $90,000. Selling stock leaves [n2] $150,000. [dv] [m] [s] Divide by the same shares as before, [x] and borrowing gives [x1] [x1b] 45 cents, [x2] while stock gives [x2b] 60. [ti1] So this time, stock wins. [z] The bakery earned less, and the interest [z2] didn't shrink with it.

## Why the answer flips (why)

```screen
# What each $20 costs __@ti1 in the good year__
stack max=2 Borrow $20: __@d1 $1.20__ a year
- @d gray 1.2 6% ;; Interest at 8%, // after tax
stack max=2 Sell one share for $20: __@s1=yellow $1.80__ a year
- @s green 1.8 9% ;; Earnings that go // to the new share
--- @sl
# What each $20 costs __@ti2 in the slow year__
stack max=2 Borrow $20: __@e1=yellow $1.20__ a year
- @e gray 1.2 6% ;; Exactly the same
stack max=2 Sell one share for $20: __@f1 $0.60__ a year
- @f green 0.6 3% ;; Much less
--- @who
# Who shares __@ti3* the good and the bad__?
cards h=270
- @w1 ![banker] The lender ;; Gets __@w1b the same__ in any year
- @w2 ![rita] The new shareholder ;; Shares __@w2b every year__ with you
```

Why does it flip? Think about just $20 of the money. [d] If Bear borrows it at 8%, the interest saves some tax, and that brings the cost down to 6%. So it costs [d1] $1.20 a year. [s] If Bear sells one share for $20, the new owner gets a full share of the earnings. [ti1] In the good year, that's [s1] $1.80. So the new owner costs more than the lender. [sl] Now look at the slow year. [e] The lender still costs [e1] $1.20. [f] But the new owner's share of the earnings is only [f1] 60 cents. [ti2] In the slow year, the new owner is the cheap one. [who] That's the whole idea. [w1] A lender gets [w1b] the same pay, no matter how well Bear does. [w2] A new shareholder is in it with you, [w2b] every year, [ti3] good or bad.

## Where the lines cross (lines)

```screen
# The two plans are equal __@ti1* at $400,000__
chart h=620 x=0..800 y=0..3:1 $ xt="0 $0, 200 200, 400 400, 600 600, 800 800"
- @stk line gray 0,0 800,2.4 at=590,1.35 ;; Sell stock
- @deb (hl@cf) line dark 80,0 800,2.7 at=400,2.15 ;; Borrow
- @z! arrow 250,0.3 97,0.05 ;; The first $80,000 // goes to the lender
- @cross dot green 400,1.2
- @ip! note 430,0.95 ;; The indifference point
small __@ax2 Up the side:__ earnings per share. __@ax1 Along the bottom:__ operating income, in thousands
--- @two
# Which side __@ti2 are you on__?
chart h=620 x=0..800 y=0..3:1 $ xt="0 $0, 200 200, 400 400, 600 600, 800 800"
- line gray 0,0 800,2.4 at=655,1.55 ;; Sell stock
- line dark 80,0 800,2.7 at=590,2.6 ;; Borrow
- dot gray 400,1.2
- @p1 dot green 200,0.6 at=70,1.3 ;; Below it: // sell stock
- @p2 dot green 600,1.95 at=330,2.35 ;; Above it: // borrow
small Earnings per share, by operating income in thousands
--- @pk
# So which plan should Bear Co. __@ti3* pick__?
timeline 0..800
- @k0 400 $400,000 ;; __@k0b The crossing__
- @k1 200 ^ $200,000 ;; __@k1b=yellow Stock earns more__
- @k2 600 ^ $600,000 ;; __@k2b Borrowing earns more__
text @k3 Income can fall __@k3b* by a third__ before stock would be better
```

So where's the place that it flips? Let's draw it. [ax1] Along the bottom is operating income, [ax2] and up the side is earnings per share. [stk] If Bear sells stock, its line starts at zero and climbs. [deb] If Bear borrows, its line starts later, [z] because the first $80,000 all goes to the lender. But then [cf] it climbs faster, because there are fewer shares. It starts behind, [cross] and it catches up. They meet at [ti1] $400,000. [ip] That's called the indifference point. The owners earn the same either way. [two] So ask yourself [ti2] which side of it you're on. [p1] At $200,000, in the slow year, Bear is below it. There, selling stock earns more per share. [p2] At $600,000, in the good year, it's above it. There, borrowing earns more. [pk] So which plan should Bear [ti3] pick? [k0] The crossing is at [k0b] $400,000. [k2] Bear expects $600,000, so on earnings per share, [k2b] it should borrow. But it should also ask how sure it is. [k3] Operating income could fall [k3b] by a third before stock would be the better plan. [k1] If a year like the slow one is likely, [k1b] that's a good reason to sell stock.

## Find the crossing yourself (solve)

```screen
# Set the two plans __@ti1 equal__
table In thousands | Borrow | Sell stock
- @a1 Operating income, less interest | @a1b EBIT __@a1c - 80__ | @a1d EBIT
- @a5 Divided by the shares | @a5 __@a5b ÷ 200__ | @a5 __@a5c ÷ 250__
text @tx The 25% tax is on both sides, so __@tx2* it cancels__
--- @sl
# Now __@ti4 solve it__, in thousands
table What you do | What you have
- @a2 200 to 250 is 4 to 5, so cross-multiply | @a2b 5 × (EBIT - 80) = 4 × EBIT
- @a3 Multiply out | @a3b 5 EBIT - __@a3c 400__ = 4 EBIT
- (total) @a4 Take 4 EBIT from both sides | @a4b EBIT = __@a4c* 400__
--- @ck
# Check it: both plans earn __@ti2* $1.20__
table At $400,000 | Borrow | Sell stock
- @c1 Operating income (EBIT) | $400,000 | $400,000
- @c2 Interest | (80,000) | 0
- @c3 Income tax, 25% | (80,000) | (100,000)
- (total) @c4 Net income | $240,000 | $300,000
- @c5 Shares | 200,000 | 250,000
- (total) @c6 Earnings per share | @c6 ((@c7 $1.20)) | @c6 ((@c8 $1.20))
```

On the exam, you may have to find that point with no chart. So [ti1] set the two plans equal to each other. [a1] We'll work in thousands. If Bear borrows, [a1b] it's {EBIT|ee-bit}, less [a1c] 80 of interest. If it sells stock, [a1d] it's just {EBIT|ee-bit}. [a5] Divide the first one by [a5b] 200 shares, and the second by [a5c] 250. [tx] Where's the tax? It takes the same 25% from both sides, [tx2] so it cancels. [sl] Now [ti4] solve it. [a2] 200 to 250 is the same as 4 to 5, so cross-multiply, [a2b] and the numbers stay small. [a3] 5 times 80 [a3b] is [a3c] 400. [a4] Take 4 {EBIT|ee-bit} away from both sides, [a4b] and {EBIT|ee-bit} is [a4c] 400. That's $400,000. [ck] Then put it back in, to check. [c1] Start with $400,000. [c2] Take off the interest, [c3] and the tax. [c4] That leaves $240,000, or $300,000. [c5] Divide by the shares, [c6] and you get [c7] $1.20, [c8] and $1.20. [ti2] They match.

## What if it already owes money? (debt)

```screen
# Now Bear Co. has __@ti1 an old loan__
[left 42]
image loan 1:1 w=480
[right]
table Before it raises anything | Amount
- @f1 Old loan, at 8% | __@f1b $500,000__
- @f2 Interest on it, each year | ((@f2b=black $40,000))
--- @sd
# The old interest is in __@ti2* both plans__
table | Borrow | Sell stock
- @old Interest on the old loan | @old1 __@old1b $40,000__ | @old2 __@old2b $40,000__
- @new Interest on the new loan | @new __@new1 80,000__ | @new 0
- (total) @tot Interest in all | @tot __@tot1 $120,000__ | @tot __@tot2 $40,000__
--- @sv
# The lines now cross __@ti3* at $440,000__
table In thousands | Borrow | | Sell stock
- @s1 Set them equal | @s1b 5 × (EBIT - 120) | @s1c = | @s1c 4 × (EBIT - 40)
- @s2 Multiply out | @s2b 5 EBIT - 600 | @s2b = | @s2b 4 EBIT - 160
- (total) @s3 Solve | @s3b EBIT | @s3b = | @s3b __@s3c* 440__
text @s4 That is __@s4b $40,000 higher__: // it has to earn __@s5 the old interest__ first
```

Let's change one fact. [f1] Say that Bear [ti1] already has a loan of [f1b] $500,000, [f2] and it pays [f2b] $40,000 of interest on it. Which plan does that interest belong to? [sd] [old] Both of them. Bear pays that money [old1] [old1b] if it borrows more, [old2] and it pays it [old2b] if it sells stock. [ti2] So put it on both sides. [new] Only the new [new1] $80,000 belongs to one plan. [tot] That's [tot1] $120,000 of interest on one side, and [tot2] $40,000 on the other. [sv] [s1] Then it's the same steps as before. [s1b] 5 times {EBIT|ee-bit} less 120, [s1c] equals 4 times {EBIT|ee-bit} less 40. [s2] Multiply out, [s2b] and you have 600 on the left, and 160 on the right. [s3] The difference is 440, [s3b] so {EBIT|ee-bit} is [s3c] $440,000. [s4] [ti3] That's [s4b] exactly $40,000 higher than before. Bear has to earn [s5] the old interest first, whichever plan it picks.

## What earnings per share leaves out (rest)

```screen
# New shares mean __@ti1 a smaller part for you__
table Say that you own __@me 20,000 shares__ | Shares in all | Your part
- @a Today | @a 200,000 | @a __@o1 10%__
- @b After it sells 50,000 more | @b 250,000 | @b __@o2=yellow 8%__
text @dl That is called __@dl2* dilution__
--- @rk
# Interest __@ti2=yellow comes due in a bad year, too__
table Times interest earned | EBIT ÷ interest | Covered
- @r1 The good year | @r1 $600,000 ÷ $80,000 | @r1 __@r1b 7.5 times__
- @r2 The slow year | @r2 $200,000 ÷ $80,000 | @r2 __@r2b=yellow 2.5 times__
--- @rt
# The bank __@ti3 watches these__
table | Borrow | Sell stock
- @d1 Debt-to-equity | @d1 __@d2=yellow Goes up__ | @d1 __@d3 Goes down__
- @d4 Limits in a loan agreement | @d4 __@d5=yellow Less room__ | @d4 __@d6 More room__
--- @roe
# Borrowing can __@ti4* raise the return on equity__
table A year, on the $1,000,000 | After tax
- @u1 What the new bakery might earn: 9% | @u1 __@u1b $90,000__
- @u2 What the loan costs: 6% | @u2 __@u2b=yellow (60,000)__
- (total) @u3 Left for the owners, // who put in nothing more | @u3 ((@u3b $30,000))
text @u4 If the bakery earned only 4%, // __@u4b=yellow* the owners would lose by it__
--- @mo
# Two more ways to raise money
cards h=270
- @k ![piggybank] Keep the profits ;; No interest, and __@k1 no new owners__
- @v ![convertible-pod] Convertible bonds ;; __@v1 Less interest__ now, // __@v2=yellow maybe more shares__ later
```

Earnings per share isn't the whole decision. It leaves some things out. Say that you own [me] 20,000 shares. [a] Today, that's [o1] 10% of Bear. [b] If it sells 50,000 more, [ti1] your part drops to [o2] 8%. [dl] That's called [dl2] dilution. So far, that's one more reason to borrow. [rk] But interest has to be paid in [ti2] bad years, too. [r1] In the good year, Bear's {EBIT|ee-bit} covers its interest [r1b] seven and a half times. [r2] In the slow year, it's only [r2b] two and a half. [rt] The bank [ti3] watches that, and it watches the balance sheet. [d1] Borrowing makes debt-to-equity [d2] go up, and selling stock makes it [d3] go down. [d4] So if the loan agreement has limits, borrowing leaves [d5] less room, and stock gives Bear [d6] more. [roe] On the other side, borrowing can raise [ti4] the return on equity. That's the profit on each dollar that the owners have in the business. [u1] Say that the new bakery earns 9% after tax, which is [u1b] $90,000. [u2] The loan costs 6%, or [u2b] $60,000. [u3] The owners keep [u3b] $30,000 more, and they didn't put in another dollar. [u4] But if the bakery earned only 4%, that would turn around, [u4b] and they'd lose by it. [mo] There are two more ways to get the money. [k] Bear could keep its profits, and not pay them out as dividends. That adds no interest, and [k1] no new owners. [v] Or it could sell convertible bonds. They pay [v1] less interest, because investors can trade them for stock one day. [v2] If that happens, the new shares show up then.

## The steps (recap)

```screen
# Two plans, __@ti1 one equation__
recap
- @k1 :landmark: The borrowing plan | @k1b __@k1c* More interest__, same shares
- @k2 :users: The stock plan | @k2b No new interest, __@k2c* more shares__
- @k3 :equal: To find the crossing | @k3b __@k3c* Set them equal__, and the tax cancels
- @k4 :history: Old debt | @k4b Its interest goes __@k4c* in both plans__
- @k5 :trending-up: Above the crossing | @k5b __@k5c* Borrowing__ earns more per share
```

Let's put it together. [ti1] Two plans, one equation. [k1] The borrowing plan has [k1b] [k1c] more interest, and the same shares. [k2] The stock plan has [k2b] no new interest, and [k2c] more shares. [k3] To find the crossing, [k3b] [k3c] set them equal. The tax cancels, as long as it's the same rate. [k4] If there's old debt, [k4b] its interest goes [k4c] in both plans. [k5] And above the crossing, [k5b] [k5c] borrowing earns more per share.

## Where to go next (outro)

[links] So when somebody asks you which plan is better, ask them how much the company is going to earn. [next] In the next video, we'll find out how a small drop in sales can turn into a big drop in earnings, and break a promise to the bank. [date] Happy studying.
