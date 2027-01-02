---
number: 9.7
title: Rights, convertible and redeemable preferred, // and book value per share
subtitle: One company's year, and what a share is worth at the end
bear: star
voice: Boyd
spoken: shine
links: Stockholders' Equity: the chapter, practice questions, and simulations
---

## Stock that comes with a choice (hook)

```screen
# Some stock __@ti1 comes with a choice__
cards h=250
- @h1 ![option-shares] Stock rights ;; __@h1b Buy more shares__
- @h2 ![unequal-shares] Convertible preferred ;; __@h2b Trade it for common__
- @h3 ![money-back] Redeemable preferred ;; __@h3b Give it back for cash__
--- @co
# Panda Bio Inc. __@ti2 has all three__
[left 38]
image lab 1:1 w=480
[right]
big @c1 It __@c1b makes medicine__
list plain
- @c3 What is one of its common shares // worth __@c3b on its books__?
- @c4 That is its __@c4b* book value per share__
```

Some stock [ti1] comes with a choice. [h1] Stock rights let an owner [h1b] buy more shares. [h2] Convertible preferred stock lets its holder [h2b] trade it for common. [h3] And some redeemable preferred stock lets the holder [h3b] give it back for cash. [co] Panda Bio Inc. [c1] is a company that [c1b] makes medicine, and in Year 2, [ti2] it has all three. [c3] So at the end of the year, somebody asks a simple question. What's one common share worth [c3b] on its books? [c4] That's called [c4b] book value per share, and to find it, you have to know where the other pieces went. [title] In this video, we'll go through Panda's year in order. It starts with [rights] the rights that it hands out, and [warrants] why warrants are different. Then there's [convert] preferred that turns into common, and [redeem] three kinds that can be redeemed. At the end, we'll work out [claim] what the preferred holders get, [bvps] what's left for each common share, and [slips] how the answer can go wrong.

## Rights for the owners (rights)

```screen
# Panda Bio Inc. gives its owners __@ti1 stock rights__
[left 38]
image shareholders 1:1 w=500
[right]
big @a1 They own __@a1b 200,000 shares__
list plain
- @a2 One right for every share, __@a2b for free__
- @a3 10 rights and $24 buy // __@a3b* one new share__
- @a4 The stock trades at __@a4b $30__
--- @memo
# That day, it records __@ti2 only a memo__
[left 38]
image notes 1:1 w=460
[right]
list plain
- @m1 __@m1b No cash__ has come in
- @m2 It __@m2b owes nobody__ anything
- @m3 So __@m3b* no account changes__
--- @use
# Owners use __@u0 150,000__ of the rights
[left 38]
image option-shares 1:1 w=480
[right]
eq @u1 150,000 ÷ 10 | @u2 = __@u2+0.3 15,000 new shares__
eq @u3 15,000 × $24 | @u4 = ((@u4+0.3 $360,000))
--- @sell
# The entry is like __@s0 any other sale of stock__
journal Owners use their rights
- @s1 Dr __@s1b Cash__ | 360,000
- @s2 Cr __@s2b Common stock__, 15,000 × $1 par | 15,000
- @s3 Cr __@s3b* Additional paid-in capital (APIC)__ | 345,000
text @s4 The $30 market price __@s4b=yellow is not in the entry__
--- @exp
# The last __@e0 50,000 rights__ expire
[left 38]
image calendar 1:1 w=460
[right]
text @e1 They were never on the books, // so there is __@e1b nothing to take off__
table Common shares |
- @e3 At the start of Year 2 | 200,000
- @e4 Bought with rights | 15,000
- @e5 (total) Now | ((@e5b 215,000))
```

At the start of Year 2, Panda's owners have [a1] [a1b] 200,000 shares of common stock. The company wants cash for a new lab, and its own owners get to buy first. [a2] So it gives them [ti1] one stock right for each share, [a2b] for free. [a3] With 10 rights and $24, an owner can buy [a3b] one new share. [a4] That's a good deal, because the stock trades at [a4b] $30. [memo] So what does Panda record on the day that it hands them out? [m1] [m1b] No cash has come in, [m2] and the company [m2b] doesn't owe anybody anything. [m3] So [m3b] no account changes. It only writes [ti2] a memo, which is a note for its files. [use] In May, the owners use [u0] 150,000 of the rights. [u1] It takes 10 of them to buy a share, [u2] so that's 15,000 new shares. [u3] They pay $24 for each one, [u4] and Panda gets $360,000. [sell] Now there is an entry, and it's the same as for [s0] any other sale of stock. [s1] Debit [s1b] cash for $360,000. [s2] Credit [s2b] common stock for its par, 15,000 shares at $1. [s3] And the rest, $345,000, goes to [s3b] additional paid-in capital, or APIC. [s4] The $30 market price [s4b] isn't in here, because nobody paid it. [exp] In June, the other [e0] 50,000 rights expire. [e1] They were never on the books, so there's [e1b] nothing to take off. [e3] Panda started the year with 200,000 shares, [e4] the rights added 15,000, [e5] and now there are [e5b] 215,000. We'll need that count at the end.

## Warrants are different (warrants)

```screen
# Stock __@ti1 warrants__ look a lot like rights
buckets h=220
- @w1 ![notes] Stock rights
  - @w2 Given to the owners, __@w2b for free__
  - @w3 On the first day: __@w3b a memo__
- @w4 ![cash] Stock warrants
  - @w5 __@w5b Sold__, or used to pay for something
  - @w6 On the first day: __@w6b* an entry, in APIC__
--- @sold
# What if Panda Bio Inc. __@x0 sells warrants__?
journal Warrants sold for $50,000
- @x1 Dr __@x1b Cash__ | 50,000
- @x2 Cr __@x2b* APIC, stock warrants__ | 50,000
text @x3 If nobody ever uses them, the $50,000 __@x3b stays in equity__
```

Don't mix up rights with [ti1] stock warrants. Both of them let somebody buy shares at a set price. [w1] But stock rights like Panda's [w2] go to the owners [w2b] for free, [w3] so all they take is [w3b] a memo. [w4] With warrants, the company gets something back. [w5] It [w5b] sells them for cash, or uses them to pay for a service, or sells them together with a bond. [w6] So they go on the books [w6b] on the first day, in APIC. [sold] Say that Panda [x0] sells some warrants to an investor for $50,000. [x1] Debit [x1b] cash, [x2] and credit [x2b] APIC from stock warrants. [x3] And if the investor never uses them, that $50,000 [x3b] stays in equity. Panda doesn't have a gain.

## Preferred that turns into common (convert)

```screen
# __@b0 4,000 preferred__ shares become __@b1 16,000 common__
[left 38]
image unequal-shares 1:1 w=480
[right]
table Convertible preferred, sold at $56 |
- @b2 Par, 4,000 × $50 | ((@b2b=black $200,000))
- @b3 APIC, 4,000 × $6 | ((@b3b=black 24,000))
- @b4 (total) Carrying amount | ((@b4b $224,000))
--- @mv
# __@mv1 All $224,000__ moves over to common
stack max=224000 What comes off: the preferred stock
- @k1 gray 200000 $200,000 ;; __@k1b Par__
- @k2 dark 24000 $24,000 ;; __@k2b APIC__
stack max=224000 What goes on: 16,000 common shares
- @k4 green 208000 $208,000 ;; __@k4b* APIC__
- @k3 gray 16000 $16,000 ;; __@k3b Par__
--- @cj
# The entry has __@j5 no gain or loss__
journal The holders convert
- @j1 Dr __@j1b Preferred stock__ | 200,000
- @j2 Dr __@j2b APIC, preferred__ | 24,000
- @j3 Cr __@j3b Common stock__ | 16,000
- @j4 Cr __@j4b* APIC, common__ | 208,000
--- @mk
# But the common stock __@v0 trades at $30__
stack max=480000 16,000 shares at $30
- @v1 (hatch) 480000 __@v1b=yellow $480,000__ ;; Market value: not used
stack max=480000 What Panda Bio Inc. records
- @v2 green 224000 __@v2b $224,000__ ;; Carrying amount
text @v3 This is __@v3b* the book value method__
--- @cnt
# Total equity __@n0 stays the same__
[left 38]
image shareholders 1:1 w=480
[right]
table Common shares |
- @n1 After the rights | 215,000
- @n2 From the preferred stock | 16,000
- @n3 (total) Now | ((@n3b 231,000))
```

In August, some of Panda's preferred stock turns into common. Its holders turn in [b0] 4,000 shares, and each one becomes four common shares, so they get [b1] 16,000. [b2] The preferred has a par of $50, so that's [b2b] $200,000. [b3] But it was sold at $56, so there's another $6 a share in APIC, and that's [b3b] $24,000. [b4] Together, it's on the books at [b4b] $224,000. That's its carrying amount. [mv] Now [mv1] all of that moves. [k1] The preferred stock's [k1b] par comes off, [k2] and so does [k2b] its APIC, which is easy to forget. [k3] The common shares go on at [k3b] their own par, which is only $16,000, [k4] and the other $208,000 goes to [k4b] APIC. [cj] Here's the entry. [j1] Debit [j1b] preferred stock for $200,000, [j2] and debit [j2b] its APIC for $24,000. [j3] Credit [j3b] common stock for $16,000, [j4] and credit [j4b] APIC for $208,000. The two sides match, [j5] so there's no gain or loss. [mk] But remember, the common stock [v0] trades at $30. [v1] So those 16,000 shares would sell for [v1b] $480,000. [v2] Panda still records [v2b] $224,000, what the preferred was carried at. [v3] That's called [v3b] the book value method. It's all Panda's own stock, so there's nothing to gain or lose. [cnt] So total equity [n0] is the same as before, but the count isn't. [n1] There were 215,000 common shares after the rights. [n2] Add these 16,000, [n3] and now there are [n3b] 231,000.

## Three kinds that can be redeemed (redeem)

```screen
# To redeem stock is to __@ti1 buy it back for cash__
[left 38]
image money-back 1:1 w=500
[right]
table Panda Bio Inc.'s preferred | Who decides?
- @r1 Series A, $800,000 | __@r1b=yellow Nobody__: the date is set
- @r2 Series B, $400,000 | __@r2b The holders__
- @r3 Series C, $500,000 | __@r3b The company__
--- @sa
# Series A is __@y0=yellow a liability__
[left 38]
image loan 1:1 w=480
[right]
big @y1 It must be redeemed // on __@y1b June 30, Year 6__
list plain
- @y2 Panda Bio Inc. __@y2b cannot avoid paying__
- @y3 That is __@y3b=yellow* a debt__, whatever its name is
--- @sb
# Series B is __@z0 temporary equity__
[left 38]
image loan-or-investment 1:1 w=480
[right]
big @z1 The holders can ask for cash, // __@z1b any time after Year 5__
list plain
- @z2 They may __@z2b never ask__, so it is not a debt
- @z3 The company __@z3b cannot stop them__, // so it is not ordinary equity either
- @z4 This is a rule for __@z4b* SEC registrants__
--- @sc
# Series C __@q0 stays in stockholders' equity__
[left 38]
image company-buys-its-shares 1:1 w=500
[right]
big @q1 It is __@q1b callable__
list plain
- @q2 Panda Bio Inc. can buy it back, // but __@q2b nobody can make it__
- @q3 So it is __@q3b* equity__, for any company
--- @pay
# The yearly payment __@i0 follows the label__
table Paid in Year 2 | Amount | What it is
- @i1 Series A, 5% of $800,000 | $40,000 | __@i1b=yellow Interest expense__
- @i2 Series B, 7% of $400,000 | 28,000 | __@i2b A dividend__
text @i3 A dividend comes out of retained earnings, __@i3b not out of net income__
--- @bs
# Here is where __@o0 all three__ go
statement Panda Bio Inc. ;; Part of the balance sheet, December 31, Year 2 | Amount
- Liabilities:
- @o1 > __@o1b=yellow* Series A__, mandatorily redeemable | $800,000
- Temporary equity:
- @o2 > __@o2b* Series B__, redeemable by the holders | 400,000
- Stockholders' equity:
- @o3 > __@o3b* Series C__, callable | 500,000
```

Panda has three more series of preferred stock, and all of them can be redeemed. To redeem stock is [ti1] to buy it back for cash. Where each one goes depends on who decides. [r1] For Series A, [r1b] nobody does, because the date is already set. [r2] For Series B, it's [r2b] the holders. [r3] And for Series C, it's [r3b] the company. [sa] Start with Series A. [y1] Panda must redeem it on [y1b] June 30, Year 6. [y2] It [y2b] can't avoid paying, [y3] and when you can't avoid paying, that's [y3b] a debt. This stock is mandatorily redeemable, so it's [y0] a liability. [sb] With Series B, [z1] the holders can ask for their cash [z1b] any time after Year 5. [z2] They may [z2b] never ask, so it isn't a debt. [z3] But if they do, Panda [z3b] can't stop them, so it isn't ordinary equity, either. [z4] For a company that files with the SEC, [z4b] like Panda, it goes in between, in [z0] temporary equity. Any other company just keeps it in equity. [sc] Series C [q1] is [q1b] callable. [q2] That means Panda can buy it back if it wants to, but [q2b] nobody can make it. [q3] So it's [q3b] equity, and it [q0] stays there. [pay] What Panda pays each year [i0] follows the label. [i1] Series A is a liability, so its $40,000 is [i1b] interest expense. [i2] Series B isn't, so its $28,000 is [i2b] a dividend. [i3] It comes out of retained earnings, and [i3b] net income doesn't change. [bs] So here are [o0] all three on the balance sheet. [o1] [o1b] Series A is with the liabilities. [o2] [o2b] Series B is in the middle, on a line of its own. And if its holders do ask for cash, it moves up to the liabilities. [o3] [o3b] Series C is the only one in stockholders' equity.

## What the preferred holders get first (claim)

```screen
# Book value per share is __@ti1 what is left__
[left 38]
image last-slice 1:1 w=500
[right]
list numbers
- @f1 Start with __@f1b total stockholders' equity__
- @f2 Take off __@f2b the preferred holders' part__
- @f3 Divide by __@f3b common shares outstanding__
--- @fa
# This is __@g0 December 31, Year 2__
table Panda Bio Inc. |
- @g1 Total stockholders' equity | ((@g1b=black $4,780,000))
- @g2 Series C: 5,000 shares, 6%, cumulative | __@g2b $100__ par
- @g3 Price to buy one back | __@g3b $104__
- @g4 Dividends skipped | __@g4b=yellow 2 years__
--- @wk
# What do the holders of Series C __@p0 get first__?
table Series C | Amount
- @p1 __@p1b Call price__: 5,000 × $104 | $520,000
- @p2 One year's dividend: 6% × $500,000 | 30,000
- @p3 __@p3b Two skipped years__: 2 × $30,000 | __@p3c 60,000__
--- @cl
# Their part __@p0b is $580,000__
bridge h=330 $
- @p4 (start) Call price | 520000
- @p5 Skipped dividends | +60000
- @p6 (total) Their part | ((@p6b 580000))
text @p7 No call price? Use __@p7b the liquidation value__, and if there is none, __@p7c par__
```

Now we can answer the question. Book value per share is [ti1] what's left for each common share, after the preferred holders get theirs. [f1] You start with [f1b] total stockholders' equity. [f2] You take off [f2b] the part that belongs to preferred. [f3] And you divide by [f3b] the common shares outstanding. [fa] So go to [g0] December 31, Year 2. [g1] Panda's stockholders' equity is [g1b] $4,780,000. [g2] The only preferred stock in there is Series C. It's 5,000 shares, with a par of [g2b] $100. [g3] But to buy one back, Panda has to pay [g3b] $104. That's its call price. [g4] Series C is also last in line for dividends, and Panda has skipped [g4b] two years of them. It's cumulative, so those come before any dividend on common. [wk] So what do its holders [p0] get first? [p1] Use [p1b] the call price, not the par. 5,000 shares at $104 come to $520,000. [p2] A year's dividend is 6% of $500,000, which is $30,000. [p3] So [p3b] the two skipped years are [p3c] $60,000. [cl] Now put them together. [p4] The call price, [p5] and the skipped dividends, [p6] make [p6b] $580,000, [p0b] and that's their part. [p7] If a stock has no call price, use [p7b] its liquidation value, which is what its holders get if the company closes. If it doesn't have that either, use [p7c] par.

## What is left for each share (bvps)

```screen
# The rest __@ti1 belongs to common__
stack max=4780000 Total stockholders' equity: $4,780,000
- @d1 gray 580000 $580,000 ;; __@d1b Series C__
- @d2 green 4200000 ((@d2b $4,200,000)) ;; Common
--- @sh
# Count only the shares __@t0 in owners' hands__
table Common shares | December 31, Year 2
- @t1 Issued | 231,000
- @t2 Bought back by the company | __@t2b=yellow (21,000)__
- @t3 (total) Outstanding | ((@t3b 210,000))
--- @an
# One share is worth __@l0 $20 on the books__
[left 38]
image rita 1:1 w=460
[right]
eq @l1 $4,200,000 | @l2 ÷ 210,000 | @l3 = ((@l3+0.3 $20.00))
text @l4 This is Panda Bio Inc.'s __@l4b* book value per share__
--- @mp
# So why do people __@c0 pay $30__?
[left 50]
columns h=360 max=34 $
- @c1 On the books | 20
- @c2 green In the market | 30
[right]
list plain
- @c3 The books have __@c3b what it paid__
- @c4 The market looks at // __@c4b what it may earn__
- @c5 Research on a new medicine // __@c5b was an expense__
```

[d1] So $580,000 belongs to [d1b] Series C, [d2] and the other [d2b] $4,200,000 [ti1] belongs to common. [sh] Next, count the common shares. [t1] Panda has issued 231,000. [t2] But late in the year, one of its founders left, and it [t2b] bought back their 21,000 shares. Those are treasury stock now. [t3] So [t3b] 210,000 are outstanding, and [t0] those are the ones that share what's left. [an] Now divide. [l1] $4,200,000, [l2] over 210,000 shares, [l3] is $20 a share. [l4] That's [l4b] Panda's book value per share, [l0] and it's the answer to our question. [mp] But the stock trades at $30, [c0] so why would anybody pay that much? [c1] The $20 comes from the books, [c3] and they mostly have [c3b] what Panda paid for things. [c2] The $30 comes from people who buy and sell the stock, [c4] and they look at [c4b] what it may earn. Say that Panda has a new medicine. [c5] The research for it [c5b] was an expense, so most of what it's worth isn't on the books.

## How the answer can go wrong (slips)

```screen
# Three mistakes, and __@ti1=yellow three wrong answers__
table The right answer is __@k0 $20.00__ | You get | Why it is wrong
- @k2 Take off Series A's $800,000, too | @k2b __@k2b+0.2=yellow $16.19__ | @k2c It is __@k2c+0.2 a liability__
- @k3 Divide by all 231,000 issued | @k3b __@k3b+0.2=yellow $18.18__ | @k3c Some are __@k3c+0.2 treasury stock__
- @k4 Take off only Series C's par | @k4b __@k4b+0.2=yellow $20.38__ | @k4c They get __@k4c+0.2 more than par__
--- @nc
# What if Series C were __@s0 noncumulative__?
[left 38]
image worthless 1:1 w=460
[right]
text @s1 The skipped dividends __@s1b are gone for good__
eq @s2 $4,780,000 | @s2+0.4 - $520,000 | @s3 = __@s3+0.3 $4,260,000__
eq @s4 $4,260,000 ÷ 210,000 | @s5 = ((@s5+0.3 $20.29))
```

The right answer is [k0] $20, but there are [ti1] three easy ways to miss it. [k2] Say you take off Series A, too, all $800,000 of it. [k2b] You'd get $16.19. [k2c] But that stock is a liability, so it was never in stockholders' equity. Series B wasn't, either. [k3] Or you divide by all 231,000 shares that were ever issued. [k3b] Then it's $18.18, [k3c] because you've counted the treasury stock. [k4] Or you take off only the par of Series C. [k4b] That's $20.38, [k4c] but its holders get more than par. [nc] Now change one fact. What if Series C were [s0] noncumulative? [s1] Then the skipped dividends [s1b] are gone for good, and its holders get only the call price. [s2] So take $520,000 off the total, [s3] and that leaves $4,260,000 for common. [s4] Over the same 210,000 shares, [s5] that's about $20.29.

## Panda's year on one screen (recap)

```screen
# Ask __@zz where each piece goes__
recap
- @za :ticket: Rights, for free | __@ya* A memo__, and then a normal sale
- @zb :hand-coins: Warrants, sold | __@yb* In APIC__, on the first day
- @zc :refresh-cw: Converted preferred | __@yc* Carrying amount__ moves, no gain
- @zd :calendar-days: Must be redeemed | __@yd=yellow* A liability__, with interest
- @ze :hand: The holder decides | __@ye* Temporary equity__, with SEC registrants
- @zf :divide: Book value per share | Preferred first, then __@yf* shares outstanding__
```

So that was Panda's year. Each time, ask [zz] where the piece goes. [za] Free rights take only [ya] a memo, and when owners use them, it's a normal sale of stock. [zb] Warrants that are sold go [yb] in APIC on the first day. [zc] When preferred turns into common, [yc] its carrying amount moves, with no gain or loss. [zd] Stock that must be redeemed is [yd] a liability, and it pays interest. [ze] When the holders decide, it's [ye] temporary equity, if the company files with the SEC. [zf] And for book value per share, take off the preferred holders' part, and divide by [yf] the shares outstanding.

## Where to go next (outro)

[links] So when you see a new kind of stock, ask where it goes first. [next] In the next video, we'll start on revenue, with the five steps that work for every contract. [date] See you then.
