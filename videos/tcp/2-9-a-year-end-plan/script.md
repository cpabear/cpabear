---
number: 2.9
title: A year-end plan for one couple: // three options compared
subtitle: Why the savings don't add up, and how to price them
bear: star
voice: Gillian
spoken: shine
---

## Where did $869 go? (hook)

```screen
# A year-end plan: __@ti1 what to do before December 31__
[left 42]
image couple-at-the-advisers 1:1 w=520
[right]
big @m Mabel and Ned have __@m1+0.3 three ideas__
list numbers
- @a Give __@a1 two years of gifts__ now
- @b Sell their land __@b1 in January__
- @c Sell a fund __@c1 that is down__
--- @sv
# Three savings that __@ti2=yellow do not add up__
stack max=11032 Added up: __@d1 $11,032__
- @s1 gray 1960 __@s1b $1,960__ ;; Gifts
- @s2 gray 5290 __@s2b $5,290__ ;; The land
- @s3 gray 3782 __@s3b $3,782__ ;; The fund
stack @e max=11032 All three together: __@e1 $10,163__
- @e2 green 10163 What they really save
- @e3 (hatch) 869 __@e4=yellow* $869__
```

A year-end plan is a list of things that you do [ti1] before December 31, to pay less tax. [m] Mabel and Ned have a CPA, and she's found [m1] three ideas for them. [a] They could give [a1] two years of gifts to charity at once. [b] They're selling some land, and they could wait and close [b1] in January. [c] And they could sell a mutual fund [c1] that's down. [sv] She runs each idea by itself. [s1] The gifts save [s1b] $1,960. [s2] The land saves [s2b] $5,290. [s3] And the fund saves [s3b] $3,782. Add them up, and it's [d1] $11,032. [e] But when she runs all three together, [e2] they save [e1] $10,163. [ti2] Nobody made a mistake. So [e3] where did the other [e4] $869 go? [title] In this video, we'll build their plan from the start, and we'll find it. First, [income] a draft of both years, [base] and the tax if they do nothing. Then the three ideas: [gifts] the gifts, [land] the land, [loss] and the fund. Then [all] all three at once, [choose] and what could go wrong.

## Two years, side by side (income)

```screen
# A projection is __@ti1 a draft of the return__
[left 40]
image draft-from-pay-stubs 1:1 w=500
[right]
list plain
- @p1 Made __@p1b while there is time to change it__
- @p2 For __@p2b* two years__, since most moves // push something into the next one
--- @nu
# Next year, __@ti2 they make much less__
table If they don't change anything | 2026 | 2027
- @w Wages, then a pension for Ned | __@w1 $220,000__ | __@w2 $100,000__
- @i Interest | 10,000 | @i2 10,000
- @g Gain on the land, held 9 years | __@g1 50,000__ | @g2 0
- (total) @t Adjusted gross income (AGI) | ((@t1 $280,000)) | ((@t2 $110,000))
--- @src
# Mark __@ti3=yellow* every guess__
cards h=230
- @s1 ![pay-stubs] It happened ;; __@s1b On a pay stub__, // or a statement
- @s2 ![calendar] It is scheduled ;; The land closes // __@s2b on December 28__
- @s3 ![control-panel] It is a guess ;; __@s3b=yellow Next year's interest__
```

Everything starts with a projection. That's [ti1] a draft of the return, [p1] and you make it [p1b] while there's still time to change it. [p2] You do [p2b] two years, because most of these moves just push something into next year. [nu] So here's 2026. [w] They made [w1] $220,000 at work, [i] plus $10,000 of interest, [g] and they'll have [g1] a $50,000 gain on the land. [t] So their adjusted gross income, their {AGI|A G I}, is [t1] $280,000. Now look at 2027. Ned retires on December 31, [w2] so between Mabel's job and his pension, it's $100,000. [i2] The interest is about the same, [g2] there's no land, [t2] and they're down to $110,000. [ti2] That's a big drop, and it's what makes this plan work. [src] So where does she get all of that? [s1] Some of it already happened, so it's [s1b] on a pay stub, or a statement. [s2] Some of it's scheduled, like the closing [s2b] on December 28. [s3] And some of it's a guess, like [s3b] next year's interest. [ti3] Put a mark next to every guess, because those are the numbers that could move.

## What they pay if they do nothing (base)

```screen
# This year, __@ti1 they itemize__
table Deductions in 2026 | Amount
- @a State tax | $17,000
- @b Mortgage interest | 9,000
- @c Gifts to charity | 10,000
- @fl First 0.5% of AGI, which doesn't count | __@fl2=yellow (1,400)__
- (total) @t Itemized deductions | ((@t1 $34,600))
--- @nxt
# Next year, __@ti4 the standard deduction is better__
[left 38]
image charity-soup-table 1:1 w=450
[right]
table Deductions in 2027 | Amount
- @s2 Standard deduction | __@s3 $33,200__
- @c2 Gifts that anybody can take | __@c3 2,000__
- (total) @t2 Total | ((@t3 $35,200))
--- @ni
# They are $30,000 __@ti5=yellow over the line__
stack max=280000 Their AGI in 2026: $280,000
- @i1 gray 250000 __@i2 $250,000__ ;; No extra tax on a joint return
- @i3 green 30000 __@i4 $30,000__ ;; Over
text @i5 3.8% × $30,000 = __@i6* $1,140__ on their investments
--- @tax
# The worksheet, __@ti2 if they do nothing__
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $32,412 | __@o2 $8,464__ | $40,876
- @l Gain on the land, at 15% | __@l1 7,500__ | 0 | 7,500
- @n The 3.8% tax on investments | __@n1 1,140__ | 0 | 1,140
- (total) @tt Total | $41,052 | $8,464 | ((@tt1 $49,516))
--- @nx
# What does __@ti3 the next dollar__ cost?
columns h=370 %
- @x1 In 2026: 22%, // plus the 3.8% tax | ((@x1b=black 25.8%))
- @x2 green In 2027 | ((@x2b 12%))
text @x3 So: __@x4 deductions in 2026__, and __@x5 income in 2027__
```

Now their deductions. This year, [ti1] they itemize. [a] There's $17,000 of state tax, [b] and $9,000 of mortgage interest. [c] They give $10,000 to charity every year, [fl] but the first half a percent of their AGI doesn't count, and that's [fl2] $1,400. [t] So in all, it's [t1] $34,600. [nxt] Next year, there's less to itemize, so [ti4] they take the standard deduction. [s2] That's [s3] $33,200. [c2] And even if you don't itemize, you can deduct some gifts of cash. On a joint return, it's [c3] $2,000. [t2] So that's [t3] $35,200. [ni] There's one more thing to check, and that's the 3.8% tax on investments. [i1] On a joint return, it starts at [i2] $250,000. [i3] They're [ti5] [i4] $30,000 over, [i5] so they pay [i6] $1,140. [tax] So here's the tax. This is the worksheet, and [ti2] she'll fill it in again for every idea. [o] Their ordinary income costs them $32,412 this year, and [o2] $8,464 next year. [l] The tax on the land is [l1] $7,500. [n] The 3.8% tax is [n1] $1,140. [tt] For both years, it comes to [tt1] $49,516. That's the number to beat. [nx] So what does [ti3] one more dollar of income cost them? [x1] In 2026, it's taxed at 22%, and it brings in more of the 3.8% tax, so that's [x1b] 25.8%. [x2] In 2027, it's only [x2b] 12%. [x3] So they want [x4] deductions in 2026, and [x5] income in 2027.

## Idea one: two years of gifts (gifts)

```screen
# Idea one: __@ti1 two years of gifts, in one__
[left 42]
image two-gifts-in-one-year 1:1 w=500
[right]
big @f1 __@f1+0.3* A donor-advised fund__
list plain
- @f2 They put in __@f2b $20,000 this December__
- @f3 They deduct it __@f3b now__
- @f4 The fund sends it to charities __@f4b over two years__
--- @ch
# What does __@ti3 the bigger gift__ change?
table Deductions | Change in tax
- @v1 In 2026: $10,000 more, at 22% | __@v2 ($2,200)__
- @v3 In 2027: $2,000 less, at 12% | __@v4=yellow 240__
- (total) @v5 For both years | ((@v6 ($1,960)))
--- @wk
# Fill in __@ti2 the worksheet again__
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | __@o1 $30,212__ | __@o2=yellow $8,704__ | $38,916
- @l Gain on the land | 7,500 | 0 | 7,500
- @l The 3.8% tax | 1,140 | 0 | 1,140
- (total) @t Total | $38,852 | $8,704 | ((@t1=black $47,556))
eq @s $49,516 - $47,556 = ((@s1 $1,960)) saved
```

Idea one is the gifts. They give $10,000 every year, [ti1] so they'd give two years' worth now. [f1] They'd use a donor-advised fund. It's an account at a charity. [f2] They put in [f2b] $20,000 this December, [f3] and they deduct it [f3b] now. [f4] Then the fund can send it to the charities that they like, [f4b] over two years. [ch] So what does [ti3] the bigger gift change? [v1] This year, they have $10,000 more to deduct. At 22%, that saves [v2] $2,200. [v3] But next year, they don't give anything, so they lose that $2,000 deduction. At 12%, it costs them [v4] $240. [v5] So they save [v6] $1,960. [wk] Now [ti2] fill in the worksheet again. [o] The first line goes down [o1] this year, and up a little [o2] next year. [l] Nothing else moves. [t] For both years, it's [t1] $47,556. [s] Take that away from $49,516, and there's the same [s1] $1,960.

## Idea two: close in January (land)

```screen
# Idea two: __@ti1 one week later, another tax year__
timeline 0..10 pad=90
- @d1 2.5 December 28
- @d2 7.5 January 4
- @y1 span gray 0..5 On the 2026 return
- @y2 span green 5..10 On the 2027 return
text @d3 They pay the tax in the year that __@d3b* the sale closes__
--- @room
# In 2027, __@ti2 more than half of the gain is taxed at 0%__
[left 64]
stack max=102100 The 0% rate stops at __@z1 $102,100__
- @u gray 74800 __@u1 $74,800__ ;; Their other income
- @v green 27300 __@v1 $27,300__ ;; Room at 0%
text @x The other $22,700 of the gain: __@x1 15%__
[right]
image land-leaves-the-fence 1:1 w=430
--- @go
# The land costs less, and __@ti3 the 3.8% tax is gone__
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $32,357 | $8,464 | $40,821
- @l Gain on the land | __@l1 0__ | __@l2 3,405__ | 3,405
- @n The 3.8% tax | __@n1 0__ | 0 | 0
- (total) @t Total | $32,357 | $11,869 | ((@t1=black $44,226))
eq @s $49,516 - $44,226 = ((@s1 $5,290)) saved
```

Idea two is the land. [d1] The sale closes on December 28, [y1] so the gain goes on the 2026 return. [d2] If they close on January 4, [y2] it goes on the 2027 return. [ti1] It's only one week, [d3] but the tax goes with the year that [d3b] the sale closes. And in 2027, their income's a lot lower. [room] So how much of the gain can be taxed at 0%? [z1] The 0% rate goes up to $102,100 of taxable income. [u] Their other income uses up [u1] $74,800 of that. [v] So there's room for [v1] $27,300 of the gain, and [ti2] that part isn't taxed at all. [x] The other $22,700 is taxed [x1] at 15%. [go] Now the worksheet. [o] The top line barely moves. [l] This year, there's [l1] no tax on the land, and next year, it's [l2] $3,405. That's less than half of what it was. [n] And without that gain, they're under $250,000 this year, so [n1] the 3.8% tax is gone, [ti3] too. [t] It's [t1] $44,226 for both years, [s] and they save [s1] $5,290.

## Idea three: sell the loser (loss)

```screen
# Idea three: __@ti1 sell the fund that is down__
[left 40]
image coin-swap 1:1 w=480
[right]
list plain
- @f1 Sell it, and take __@f1b a $20,000 loss__
- @f2 Buy __@f2b* a different fund__, // so it is not a wash sale
--- @cut
# The loss __@ti2 comes off the gain__
stack max=50000 The gain on the land, if it closes in December: $50,000
- @k1 (hatch) 20000 __@k1b $20,000__ ;; Cancelled by the loss
- @k2 gray 30000 __@k2b $30,000__ ;; Still taxed
text @k3 15% × $20,000 = __@k4* $3,000 less tax__
--- @wk
# Two lines __@ti3 go down__
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $32,390 | $8,464 | $40,854
- @l Gain on the land | __@l1 4,500__ | 0 | 4,500
- @n The 3.8% tax | __@n1 380__ | 0 | 380
- (total) @t Total | $37,270 | $8,464 | ((@t1=black $45,734))
eq @s $49,516 - $45,734 = ((@s1 $3,782)) saved
```

Idea three is the mutual fund. It's [ti1] down $20,000, and they've had it for years. [f1] They sell it, and take [f1b] the loss. [f2] Then they buy [f2b] a different fund, so it's not a wash sale. For this one, the land closes in December, like it was going to. [cut] So [ti2] the loss comes off the gain. [k1] It cancels [k1b] $20,000 of it, [k2] and they're only taxed on [k2b] $30,000. [k3] They pay 15% on a gain like this, so that's [k4] $3,000 less, right there. [wk] Back to the worksheet, and [ti3] two lines go down. [l] The tax on the land is [l1] $4,500. [n] And now they're only $10,000 over the line, so the 3.8% tax drops to [n1] $380. [o] The top line moves by a few dollars, because less of their gifts is cut off when their AGI goes down. [t] So it's [t1] $45,734, [s] and they save [s1] $3,782.

## All three at once (all)

```screen
# Don't add up the savings. __@ti1* Run it again__
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $29,494 | $8,704 | __@o1 $38,198__
- @l Gain on the land, after the loss | 0 | 1,155 | __@l1 1,155__
- @n The 3.8% tax | 0 | 0 | __@n1 0__
- (total) @t Total | $29,494 | $9,859 | ((@t1=black $39,353))
eq @s $49,516 - $39,353 = ((@s1 $10,163)) saved
--- @wt
# This year, there is __@ti4=yellow no gain to cancel__
stack max=20000 What happens to the $20,000 loss
- @q1 green 3000 __@q1b $3,000__ ;; Now
- @q2 gray 17000 __@q2b $17,000__ ;; Waits for 2027, and the land
--- @why
# Next to idea two, __@ti2 the loss is worth less__
table What the $20,000 loss saves | By itself | With idea two
- @w1 Tax on the land | $3,000 | __@x1 $2,550__
- @w2 Tax on their other income | 22 | __@x2 663__
- @w3 The 3.8% tax | 760 | __@x3=yellow 0__
- (total) @w4 Total | $3,782 | ((@x4=black $3,213))
text @y1 That is __@y1b=yellow $569 less__
--- @gf
# And the gifts __@ti3 push some gain out of the 0% room__
cap @g0 In 2027, they lose __@g0b=yellow a $2,000 deduction__
stack max=27300 The room at 0% in 2027: $27,300
- @g1 green 25300 __@g1b $25,300__ ;; Still at 0%
- @g2 (hatch) 2000 __@g2b $2,000__ ;; Now at 15%
text @g3 $2,000 × 15% = __@g3b=yellow $300 less__
eq @y2 $569 + $300 = ((@y3 $869))
```

So what if they do all three? [ti1] You don't add up the savings. You run the worksheet again, with everything in it. [o] It's [o1] $38,198 on their ordinary income, [l] [l1] $1,155 on the land, [n] and [n1] no 3.8% tax at all. [t] That's [t1] $39,353, [s] so they save [s1] $10,163. [wt] So where did the $869 go? Start with the loss. The land closes in January now, so this year, there's [ti4] no gain for the loss to cancel. [q1] They can only take [q1b] $3,000 of it off their other income. [q2] The other [q2b] $17,000 waits for 2027, when the land is sold. [why] So look at what the loss saves. By itself, it saved them [w1] $3,000 on the land, [w2] $22 on their other income, [w3] and $760 of the 3.8% tax. [w4] That's the $3,782. Now [ti2] put it next to idea two. [x1] It saves $2,550 on the land, [x2] and $663 on their other income. [x3] And the 3.8% tax? Idea two already got rid of it, and you can't save the same tax twice. [x4] So now the loss is worth $3,213, [y1] and that's [y1b] $569 less. [gf] The rest is from the gifts. [g0] They gave up [g0b] a $2,000 deduction in 2027, so more of their other income is taxed, and [ti3] it takes up some of the room at 0%. [g1] That leaves [g1b] $25,300 of the room at 0%, [g2] and [g2b] $2,000 of the gain gets taxed at 15%. [g3] That's [g3b] $300 more. [y2] Put the two together, and [y3] there's your $869.

## Before they say yes (choose)

```screen
# All three together is __@ti1 the lowest__
columns h=390 $ lines=2
- @c0 gray Do // nothing | 49516
- @c1 gray Two years // of gifts | 47556
- @c2 gray Close in // January | 44226
- @c3 gray Sell // the fund | 45734
- @c4 green All // three | ((@c5 39353))
--- @wr
# What if __@ti2=yellow one guess is wrong__?
[left 36]
image control-panel 1:1 w=420
[right]
table Closing in January saves | Amount
- @h1 If Ned retires | $5,290
- @h2 If he works one more year, // for $50,000 more | ((@h3=black $1,195))
text @h4 Then __@h5=yellow* the room at 0% is full__
--- @risk
# The biggest saving __@ti3 isn't always the plan__
cards h=230
- @k1 ![locked-fund] Two years of gifts ;; No way to // __@k1b=yellow take it back__
- @k2 ![farm-sold-in-december] Close in January ;; The buyer // __@k2b=yellow could walk away__
- @k3 ![coin-swap] Sell the fund ;; No buying it back // __@k3b=yellow for 30 days__
```

So put them side by side, with the tax for both years. [c0] It's $49,516 if they do nothing. [c1] Here's the gifts, [c2] the land, [c3] and the fund. [c4] And [ti1] all three together is the lowest, [c5] at $39,353. [wr] But some of these numbers were guesses. So [ti2] change a guess, and run it again. [h1] Closing in January saves $5,290, if Ned retires. [h2] What if he works one more year, and they make $50,000 more in 2027? [h4] Then [h5] the room at 0% is full, and closing in January only saves [h3] $1,195. So if a plan only works when one guess is right, tell them that. [risk] And a plan is [ti3] more than the tax. [k1] If they put $20,000 in that fund, they [k1b] can't take it back, and Ned's about to retire. [k2] If they move the closing, the buyer [k2b] could walk away. Is that worth $5,290? That's up to them. [k3] And if they buy the same mutual fund back [k3b] within 30 days, the loss doesn't count.

## How to build the plan (recap)

```screen
# Five steps to __@ti1 a year-end plan__
recap
- @r1 :calendar-days: Project both years | @r1b And __@r1c* mark the guesses__
- @r2 :circle-dollar-sign: Price the next dollar | @r2b __@r2c* In each year__
- @r3 :file-text: Run one idea at a time | @r3b Both years, __@r3c* every line__
- @r4 :layers: Run them together | @r4b __@r4c* Never add up the savings__
- @r5 :circle-help: Ask what could go wrong | @r5b __@r5c* Then let them pick__
```

So here's how you build [ti1] a year-end plan. [r1] Project both years, [r1b] and [r1c] mark the guesses. [r2] Find out what the next dollar costs [r2b] [r2c] in each one. [r3] Try one idea at a time, [r3b] and fill in [r3c] every line, for both years. [r4] Then run them together, [r4b] and [r4c] don't just add up the savings. [r5] And ask what could go wrong, [r5b] before they [r5c] pick one.

## Where to go next (outro)

[links] That's how you put a whole year-end plan together. [next] One of their ideas was a big gift of cash. But what if you give stock, or a painting, or land with a mortgage on it? You can't always deduct what it's worth. We'll see how much counts in the next video. [date] Enjoy the rest of your day.
