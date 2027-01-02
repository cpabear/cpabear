---
number: 2.20
title: Build the statement // of changes in equity
subtitle: A year of shares sold, retired, and converted
bear: pie
voice: Wren
spoken: shine
links: Statement of Changes in Stockholders' Equity: the chapter, practice questions, and a simulation
---

## Where did the new shares come from? (hook)

```screen
# The statement of changes in equity __@ti1* explains a year__
[left 50]
columns h=400 max=1600000 $
- @h1 January 1 | ((@h1b=black 848000))
- @h2 green December 31 | ((@h2b 1469000))
[right]
big @h0 Kodiak Apparel Inc., Year 2
list plain
- @h3 Shares with its owners: // __@h3b 75,000, then 114,000__
- @h4 Most of the new shares // __@h4b=yellow did not bring in any cash__
--- @qs
# Ask __@qs0 two questions__ about every event
buckets h=230
- @q1 ![sorter] Which columns change?
  - @q1b Each part of equity // has __@q1c its own column__
- @q2 ![shareholders] How many shares are there now?
  - @q2b The share count has __@q2c its own rules__
```

The statement of changes in equity [ti1] shows what happened to each part of a company's equity during the year. [h0] Take Kodiak Apparel Inc., which makes jackets. [h1] On January 1, its equity was [h1b] $848,000. [h2] By December 31, it was [h2b] $1,469,000. [h3] And its owners went from [h3b] 75,000 shares to 114,000. [h4] But here's the strange part. Most of those new shares [h4b] didn't bring in any cash. So where did they come from? [qs] To find out, take the year one event at a time, and ask [qs0] two questions. [q1] First, which columns change? [q1b] Each part of equity has [q1c] its own column. [q2] Second, how many shares are there now? [q2b] The count has [q2c] its own rules. [title] In this video, we'll start with [open] January 1. Then Kodiak will [issue] sell some shares and give some away, [treas] sell and retire its own shares, [conv] swap preferred stock and bonds for shares, and [earn] earn a profit. At the end, we'll [check] tie it all together.

## Where the year starts (open)

```screen
# Equity has __@ti1 six parts__, one for each column
table Kodiak Apparel Inc., January 1 | What it is | Amount
- @a1 Preferred stock | __@a1b Par value__ of the preferred shares | $100,000
- @a2 Common stock | Par value, __@a2b $1 a share__ | 80,000
- @a3 Additional paid-in capital (APIC) | What owners paid __@a3b above par__ | 290,000
- @a4 Retained earnings | __@a4b Profit kept__ in the company | 420,000
- @a5 Accumulated OCI (AOCI) | Gains __@a5b not yet in net income__ | 18,000
- @a6 Treasury stock | Its own shares, __@a6b bought back__ | (60,000)
- (total) @a7 Total equity | | ((@a7b $848,000))
--- @sh
# Beside the dollars, __@sh0* count the shares__
stack max=80000 Issued: 80,000 shares
- @s2 green 75000 __@s2b 75,000__ ;; Outstanding, with the owners
- @s3 gray 5000 5,000 ;; Treasury
list plain
- @s4 The 5,000 were bought back for __@s4b $12 each__
- @s5 GAAP asks for the change in __@s5b shares outstanding__, too
```

Let's start with the top row. Equity has [ti1] six parts. [a1] Preferred stock is at [a1b] par value, the amount printed on each share. [a2] Common stock is, too, at [a2b] $1 a share. [a3] Additional paid-in capital, or APIC, is what owners paid [a3b] above par. [a4] Retained earnings is the [a4b] profit that Kodiak has kept. [a5] Accumulated other comprehensive income, or AOCI, holds gains that are [a5b] not in net income yet. [a6] And treasury stock is its own shares, [a6b] bought back. That one is a minus. [a7] Together, they make [a7b] $848,000. [sh] Now, [sh0] count the shares. Kodiak has issued 80,000. [s2] The owners have [s2b] 75,000, and we call those outstanding. [s3] The other 5,000 are in the treasury, [s4] and Kodiak paid [s4b] $12 each for them. [s5] GAAP asks a company to show the change in [s5b] shares outstanding, too, not only the dollars.

## Shares sold, and shares given (issue)

```screen
# In March, it sells __@ti1 15,000 new shares__
[left 38]
image option-shares 1:1 w=480
[right]
eq @m1 15,000 x $14 | @m2 = ((@m2+0.3 $210,000))
list plain
- @m3 Par, $1 each: __@m3b $15,000__ in common stock
- @m4 The rest: __@m4b $195,000__ in APIC
- @m5 Shares outstanding: __@m5b* 90,000__
--- @sd
# In May, it gives a stock dividend, __@sd0 10% more shares__
stack max=95000 Issued: 95,000 shares
- @d1 green 90000 __@d1b 90,000 get the dividend__ ;; Outstanding
- @d2 gray 5000 __@d2b=yellow None__ ;; Treasury
eq @d3 90,000 x 10% | @d4 = ((@d4+0.3 9,000 new shares))
--- @fv
# No cash moves, so __@fv0* equity only changes columns__
[left 50]
big @f1 Out of retained earnings
text @f2 9,000 x $16 = __@f2b $144,000__
small @f3 A small one, like 10%, uses the share price
small @f4 A large one, more than about 20 to 25%, uses par
[right]
big @f5 Into two others
list plain
- @f6 Common stock, at par: __@f6b $9,000__
- @f7 APIC, the rest: __@f7b $135,000__
--- @g1
# The first two rows, __@g10 in thousands__
table tight In thousands | Preferred | Common | APIC | Retained | AOCI | Treasury | Total
- January 1 | $100 | $80 | $290 | $420 | $18 | ($60) | $848
- @g2 __@g2+0.2 Shares sold__ | | __@g2a 15__ | __@g2c 195__ | | | | ((@g2b 210))
- @g3 __@g3+0.2 Stock dividend__ | | __@g3c 9__ | __@g3d 135__ | __@g3a=yellow (144)__ | | | ((@g3b 0))
- (total) @g4 So far | $100 | $104 | $620 | $276 | $18 | ($60) | ((@g4b $1,058))
```

In March, Kodiak sells [ti1] 15,000 new shares [m1] for $14 each. [m2] That brings in $210,000. [m3] At $1 of par each, [m3b] $15,000 goes in common stock. [m4] The other [m4b] $195,000 goes in APIC. [m5] And now [m5b] 90,000 shares are outstanding. [sd] In May, it gives its owners a stock dividend of [sd0] 10% more shares. But 10% of what? [d1] Only the shares that are outstanding [d1b] get it. [d2] The treasury shares get [d2b] none. [d3] So it's 10% of 90,000, [d4] and that's 9,000 new shares. [fv] No cash comes in or goes out, so [fv0] equity only changes columns. [f1] It comes out of retained earnings. [f2] The shares sell for $16, so that's [f2b] $144,000. [f3] We use the share price because this dividend is small. [f4] One of more than about 20 to 25% would use par value. [f5] And it goes into two other columns. [f6] There's [f6b] $9,000 of par in common stock, [f7] and the other [f7b] $135,000 goes in APIC. [g1] So here are our first two rows, [g10] in thousands. [g2] Selling shares puts [g2a] 15 in common stock and [g2c] 195 in APIC, so the total goes up by [g2b] 210. [g3] The stock dividend takes [g3a] 144 out of retained earnings. It puts [g3c] 9 in one column and [g3d] 135 in the next, so it adds [g3b] nothing. [g4] So far, equity is [g4b] 1,058.

## Its own shares, sold or retired (treas)

```screen
# In July, it sells 1,000 __@ti1 treasury shares__
[left 38]
image shares 1:1 w=460
[right]
eq @r1 1,000 x $17 | @r2 - $12,000 | @r3 = ((@r3+0.3 $5,000))
list plain
- @r4 The __@r4b $12,000__ cost leaves treasury stock
- @r5 The extra $5,000 __@r5b* goes in APIC__
- @r6 It is __@r6b=yellow not a gain__ in net income
--- @lo
# What if they had sold for __@lo0=yellow only $10__?
[left 38]
image buy-back 1:1 w=480
[right]
eq @l1 $10,000 | @l2 - $12,000 | @l3 = ((@l3+0.3=black -$2,000))
list plain
- @l4 It is still __@l4b=yellow not a loss__ in net income
- @l5 First, use APIC from __@l5b earlier treasury sales__
- @l6 If there is not enough, // use __@l6b retained earnings__
--- @rt
# In August, it __@rt0 retires 2,000 more__, for good
[left 34]
image privacy-shredder-vault 1:1 w=430
[right]
table What comes off | Amount
- @t1 Common stock, $1 each | $2,000
- @t2 APIC, $9 of the $10 __@t2b they first sold for__ | 18,000
- @t3 Retained earnings, __@t3b the rest__ | 4,000
- (total) @t4 Treasury stock, __@t4b $12 each__ | ((@t4c $24,000))
--- @is
# Retiring changes the shares __@is0=yellow issued, not outstanding__
table Kodiak Apparel Inc., August | Before | After
- @i1 Shares issued | 104,000 | @i1b __@i1c 102,000__
- @i2 Less: treasury shares | (4,000) | @i2b __@i2c (2,000)__
- (total) @i3 Shares outstanding | 100,000 | @i3b ((@i3c 100,000))
text @i4 The owners __@i4b never had those 2,000__
--- @g5
# The next two rows, __@g50 in thousands__
table tight In thousands | Preferred | Common | APIC | Retained | AOCI | Treasury | Total
- So far | $100 | $104 | $620 | $276 | $18 | ($60) | $1,058
- @g6 __@g6+0.2 Sold again__ | | | __@g6a 5__ | | | __@g6c 12__ | ((@g6b 17))
- @g7 __@g7+0.2 Retired__ | | __@g7a=yellow (2)__ | __@g7c=yellow (18)__ | __@g7d=yellow (4)__ | | __@g7e 24__ | ((@g7b 0))
- (total) @g8 So far | $100 | $102 | $607 | $272 | $18 | ($24) | ((@g8b $1,075))
```

Now, remember the treasury shares. In July, Kodiak sells 1,000 of [ti1] them again, for $17 each. [r1] That brings in $17,000. [r2] They cost $12,000, [r3] so there's $5,000 extra. [r4] The cost, [r4b] $12,000, leaves treasury stock. [r5] And the extra goes [r5b] in APIC. [r6] It's [r6b] not a gain. A company never has a profit or a loss on its own shares. [lo] So what if it had sold them for [lo0] only $10 each? [l1] It would get $10,000 for shares [l2] that cost $12,000, [l3] and it would be $2,000 short. [l4] That's still [l4b] not a loss. [l5] It comes out of APIC first, if there's some from [l5b] earlier treasury sales, [l6] and then out of [l6b] retained earnings. [rt] In August, Kodiak [rt0] retires 2,000 more. That means it cancels them for good. So everything about those shares has to come off. [t1] Take off their par, $2,000. [t2] Kodiak first sold them for $10, so $9 of each one went in APIC back then. [t2b] Take off that $18,000. [t3] What's left, $4,000, [t3b] comes out of retained earnings. [t4] Because in all, we have to clear what Kodiak paid to buy them back, [t4b] $12 each, [t4c] or $24,000. [is] Now watch the share count. [i1] Shares issued go down [i1b] by 2,000, [i1c] to 102,000. [i2] But treasury shares [i2b] go down by 2,000, [i2c] too. [i3] So shares outstanding [i3b] don't change. They're [i3c] still 100,000. [is0] That's easy to get wrong. [i4] Just remember that the owners [i4b] never had those shares. [g5] Here are the next two rows, [g50] in thousands. [g6] For the shares it sold again, [g6c] 12 comes off the treasury stock, and [g6a] 5 goes in APIC. That adds [g6b] 17. [g7] For the ones it retired, take off [g7a] 2, [g7c] 18, [g7d] and 4, [g7e] and clear 24 from treasury stock. That adds [g7b] nothing. [g8] So now equity is [g8b] 1,075.

## Two swaps in October (conv)

```screen
# First, preferred shares __@ti1 become common shares__
[left 34]
image swap-partners 1:1 w=430
[right]
table 500 preferred shares become 4,000 common | Out | In
- @p1 Preferred stock, $100 each | @p1b $50,000 |
- @p2 APIC, the extra $10 each | @p2b 5,000 |
- @p3 Common stock, $1 each | | @p3b $4,000
- @p4 APIC, __@p4b the rest__ | | @p4c 51,000
- (total) @p5 Carrying amount | __@p5b $55,000__ | __@p5c $55,000__
--- @bo
# Then bonds __@bo0 become 10,000 shares__
[left 34]
image bond 1:1 w=430
[right]
eq @b1 $200,000 | @b2 - $8,000 | @b3 = ((@b3+0.3 $192,000))
small @b2b Face amount, less the discount not yet used up
list plain
- @b4 Common stock, at par: __@b4b $10,000__
- @b5 APIC, the rest: __@b5b $182,000__
- @b6 The debt is gone, and __@b6b* equity goes up__
--- @mp
# What about __@mp0 the share price__, $22?
[left 38]
image share-price 1:1 w=480
[right]
list plain
- @x1 10,000 x $22 is $220,000, // and that is __@x1b=yellow not the amount__
- @x2 The bonds always gave // __@x2b the right to convert__
- @x3 So there is __@x3b* no gain and no loss__
- @x4 No cash moves: __@x4b tell readers in a note__
--- @g9
# Only one swap __@g90* adds to equity__
table tight In thousands | Preferred | Common | APIC | Retained | AOCI | Treasury | Total
- So far | $100 | $102 | $607 | $272 | $18 | ($24) | $1,075
- @j1 __@j1+0.2 Preferred__ | __@j1a=yellow (50)__ | __@j1c 4__ | __@j1d 46__ | | | | ((@j1b 0))
- @j2 __@j2+0.2 Bonds__ | | __@j2a 10__ | __@j2c 182__ | | | | ((@j2b 192))
- (total) @j3 So far | $50 | $116 | $835 | $272 | $18 | ($24) | ((@j3b $1,267))
```

In October, there are two swaps. Some owners have preferred shares that can [ti1] turn into common shares. They trade 500 of them for 4,000 common shares. [p1] So the preferred stock goes out, [p1b] $50,000 at par. [p2] They'd paid $10 above par, so [p2b] $5,000 of APIC goes out with it. [p3] Now the common stock comes in, at its own par, [p3b] $4,000. [p4] And [p4b] the rest, [p4c] $51,000, goes back into APIC. [p5] [p5b] $55,000 goes out, and [p5c] $55,000 comes in. [bo] The second swap is different, because it starts with a debt. Bondholders turn their bonds [bo0] into 10,000 shares. [b1] The bonds have a face amount of $200,000, [b2] [b2b] less an $8,000 discount that hasn't been used up. [b3] So they're on the books at $192,000. [b4] [b4b] $10,000 of that goes in common stock, [b5] and the other [b5b] $182,000 goes in APIC. [b6] The debt is gone, and [b6b] equity goes up. [mp] But what about [mp0] the share price? [x1] At $22 each, those shares are worth $220,000. Kodiak [x1b] doesn't use that number. [x2] The bonds gave their owners [x2b] the right to convert from the start, so this is just the old deal being carried out. [x3] There's [x3b] no gain and no loss. [x4] And since no cash moves, neither swap is in the cash flow statement. Kodiak tells readers [x4b] in a note. [g9] So look at the two rows. [j1] For the preferred stock, [j1a] 50 goes out, and [j1c] 4 comes in. In APIC, 5 goes out and 51 comes in, so that's [j1d] 46. The total moves by [j1b] nothing, because it was equity before. [j2] For the bonds, there's [j2a] 10 and [j2c] 182. That adds [j2b] 192, [g90] because those were debt before. [j3] So now equity is [j3b] 1,267.

## Profit, and a cash dividend (earn)

```screen
# The year's earnings go in __@ti1 two columns__
[left 50]
big @e1 Net income: __@e1b $250,000__
image wool-and-nylon 1:1 w=280
text @e2 Goes in __@e2b retained earnings__
[right]
big @e3 Other comprehensive income: __@e3b $9,000__
image bond 1:1 w=280
text @e4 Goes in __@e4b* AOCI__
--- @cd
# In December, it declares __@cd0 a cash dividend__
[left 38]
image calendar 1:1 w=460
[right]
eq @c1 114,000 x $0.50 | @c2 = ((@c2+0.3 $57,000))
list plain
- @c3 Count the shares __@c3b outstanding that day__
- @c4 Declared __@c4b December 20, Year 2__
- @c5 Paid __@c5b=yellow January 15, Year 3__
- @c6 Equity goes down __@c6b* when it is declared__
--- @g11
# The last three rows, __@g110 in thousands__
table tight In thousands | Preferred | Common | APIC | Retained | AOCI | Treasury | Total
- So far | $50 | $116 | $835 | $272 | $18 | ($24) | $1,267
- @k1 __@k1+0.2 Net income__ | | | | __@k1b 250__ | | | 250
- @k2 __@k2+0.2 OCI__ | | | | | __@k2b 9__ | | 9
- @k3 __@k3+0.2 Cash dividend__ | | | | __@k3b=yellow (57)__ | | | (57)
- (total) @k4 December 31 | $50 | $116 | $835 | $465 | $27 | ($24) | ((@k4b $1,469))
```

Then there's what Kodiak earned, and it goes in [ti1] two columns. [e1] Net income was [e1b] $250,000, [e2] and it goes in [e2b] retained earnings. [e3] Other comprehensive income, or OCI, was [e3b] $9,000 after tax, a gain on some bonds that it hasn't sold. [e4] That goes in [e4b] AOCI. [cd] Last, in December, the board declares [cd0] a cash dividend of 50 cents a share. [c1] By now there are 114,000 shares outstanding, [c2] so it's $57,000. [c3] Always count the shares that are [c3b] outstanding that day, not in January. [c4] The board declares it on [c4b] December 20, [c5] and Kodiak pays it on [c5b] January 15. [c6] Equity goes down [c6b] when it's declared, because now Kodiak owes that money. [g11] So here are [g110] the last three rows. [k1] Net income adds [k1b] 250 to retained earnings. [k2] OCI adds [k2b] 9 to AOCI. [k3] And the dividend takes [k3b] 57 out of retained earnings. [k4] Add up every column, then add across, and we've reached December 31, at [k4b] 1,469.

## Does it all tie together? (check)

```screen
# First, follow __@ti1 the shares outstanding__
bridge h=420 min=60000
- @n1 (start) January 1 | 75000
- @n2 Sold in // March | +15000
- @n3 Stock // dividend | +9000
- @n4 Treasury // shares sold | +1000
- @n5 Two // swaps | +14000
- @n6 (total) December 31 | ((@n6b 114000))
--- @ma
# The shares __@ma0* have to match the dollars__
[left 34]
image scale 1:1 w=430
[right]
table December 31 | Shares | Dollars
- @o1 Issued, at __@o1b $1 par__ | 116,000 | ((@o1c $116,000))
- @o2 In the treasury, at __@o2b $12 each__ | 2,000 | ((@o2c $24,000))
text @o3 Common stock and treasury stock // __@o3b say the same__
--- @to
# Now, what really __@to0 raised the equity__?
bridge h=420 min=700000 $
- @u1 (start) January 1 | 848000
- @u2 Shares sold // for cash | +227000
- @u3 Bonds // converted | +192000
- @u4 Earnings, less // the dividend | +202000
- @u5 (total) December 31 | ((@u5b 1469000))
text @u6 The stock dividend, the retired shares, and the preferred swap: __@u6b=yellow* zero__
```

Before you trust it, check it. First, [ti1] follow the shares. [n1] The owners started with 75,000. [n2] Kodiak sold 15,000, [n3] gave away 9,000, [n4] and sold 1,000 from the treasury. [n5] The two swaps added 14,000. [n6] That makes [n6b] 114,000. [ma] Next, [ma0] the shares have to match the dollars. [o1] Kodiak has issued 116,000 shares, and at [o1b] $1 each, that's [o1c] $116,000. [o2] It still has 2,000 in the treasury, and at [o2b] $12 each, that's [o2c] $24,000. [o3] Look back at the last row, and both columns [o3b] say the same. [to] So let's go back to where we started. What [to0] really raised the equity? [u1] It opened at $848,000. [u2] Shares sold for cash added $227,000. [u3] The bonds added $192,000. [u4] And what Kodiak earned, less the dividend, added $202,000. [u5] That's [u5b] $1,469,000. [u6] The other three events changed the columns, and the share count, but they added [u6b] zero.

## The whole thing on one screen (recap)

```screen
# Build the statement of changes in equity
recap
- @v1 :users: Stock dividend | @v1b On the shares __@v1c* outstanding__
- @v2 :repeat: Treasury shares sold | @v2b Any extra __@v2c* goes in APIC__
- @v3 :scissors: Shares retired | @v3b Total equity __@v3c* stays the same__
- @v4 :arrow-left-right: Preferred converted | @v4b Equity to equity, __@v4c* no change__
- @v5 :landmark: Bonds converted | @v5b Adds __@v5c* what the bonds were carried at__
- @v6 :calendar: Cash dividend | @v6b On the day __@v6c* it is declared__
```

Here it is on one screen. [v1] A stock dividend [v1b] goes only to the shares that are [v1c] outstanding. [v2] When you sell treasury shares for more than they cost, [v2b] the extra [v2c] goes in APIC. [v3] Retiring shares [v3b] leaves total equity [v3c] the same. [v4] So does converting preferred stock, [v4b] because it's [v4c] equity either way. [v5] Converting bonds [v5b] adds [v5c] the amount that the bonds were carried at. [v6] And a cash dividend counts [v6b] on the day [v6c] it's declared.

## Where to go next (outro)

[links] So for each event, ask which columns change, and then count the shares. [next] In the next video, we'll read a company's notes beside its financial statements, and find the places where they don't agree. [date] Draw the grid yourself once before you go on.
