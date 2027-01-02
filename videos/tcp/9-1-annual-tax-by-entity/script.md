---
number: 9.1
title: C corporation or pass-through: // one year's tax
subtitle: One profit, and three different tax bills
bear: pie
voice: Tegan
spoken: shine
links: Formation and Liquidation of Business Entities: the chapter, its practice questions, and a simulation
---

## The boatyard (hook)

```screen
# What kind of company should __@ti1 the boatyard be__?
[left 38]
image boat 1:1 w=480 | @ta Tara
[right]
big @yd Bear Co., __@yd1 a boatyard__
list plain
- @pr It should make __@pr1 $150,000__ a year
- @kd Its tax depends on __@kd1* the kind of company__
--- @two
# Who pays tax on the profit?
cards h=300
- @c ![office] A C corporation ;; The company pays __@cb its own tax__
- @p ![tax-return] A pass-through ;; The profit goes on __@pb the owner's return__
--- @three
# One year's tax on __@ti2 the same $150,000__
table The kind of company | Tax
- @b1 C corporation, pays the profit out | ((@b1b=black $53,778))
- @b2 Pass-through | ((@b2b=black 42,000))
- @b3 C corporation, keeps the profit | ((@b3b 31,500))
```

A company's profit can be taxed in very different ways. It depends on what kind of company it is. [ta] Take Tara. [yd] She's opening a boatyard, [yd1] called Bear Co., [pr] and she thinks it'll make [pr1] $150,000 a year. [kd] How much of that goes to tax? Well, [ti1] what kind of company [kd1] will it be? [two] There are two big groups. [c] A C corporation is the ordinary kind of corporation. [cb] It pays income tax of its own. [p] A pass-through doesn't. That's an S corporation, a partnership, or most {LLCs|L L Cs}. [pb] Its profit goes on the owner's return, and the owner pays. [three] So let's put [ti2] the same profit through each one. [b1] If Bear's a C corporation, and it pays its profit out to her, the tax is [b1b] $53,778. [b2] If it's a pass-through, it's [b2b] $42,000. [b3] And if it's a C corporation that keeps its profit, it's only [b3b] $31,500. [title] In this video, we'll see where those three numbers come from. We'll do [ccorp] the C corporation, [pass] the pass-through, [kept] and the company that keeps its money. Then we'll change [service] the kind of business, [payroll] and add the tax on Tara's own work. Last, we'll see [default] how a company gets to choose, [choose] and what else matters.

## Four rates to know (given)

```screen
# Four numbers __@ti1 decide the tax__
[left 36]
image calculator-tape 1:1 w=450
[right]
table What it's for | Rate
- @r1 A corporation's profit | ((@r1b=black 21%))
- @r2 Business profit __@r2a on Tara's return__ | ((@r2b=black 35%))
- @r3 A dividend to Tara | ((@r3b=black 18.8%))
- @r4 Her deduction for business income | ((@r4b=black 20%))
--- @dv
# Why is it __@ti2 18.8%__ on a dividend?
eq @d1 15% | @d2 + 3.8% | @d3 = ((@d3b 18.8%))
list plain
- @d1 __@d1b 15%__: her rate for dividends
- @d2 __@d2b 3.8%__: the net investment income tax
- @d4 She runs the boatyard, so her profit __@d4b* doesn't get the 3.8%__
--- @qb
# The owner can __@ti3 deduct up to 20%__
[left 36]
image qbi-wage-guardrail 1:1 w=450
[right]
big @q1 The deduction for __@q1b qualified business income__
list plain
- @q2 Only for the owner of __@q2b a pass-through__
- @q3 It was ending after 2025. Now it's __@q3b permanent__
- @q4 With a high income, it's __@q4b=yellow limited by wages and property__
- @q5 Bear Co. pays its crew enough, so __@q5b she gets it all__
```

First, we need [ti1] four numbers. [r1] A corporation pays [r1b] 21% of its profit. That one's fixed in the law. The other three are about Tara. [r2] [r2a] She's single, with a lot of rent and interest, so every dollar of business profit on her return is taxed at [r2b] 35%. [r3] A dividend to her is taxed at [r3b] 18.8%. [r4] And there's a deduction of [r4b] 20%. Let's look at those last two. [dv] Why would a dividend be taxed at [ti2] 18.8%? [d1] Dividends have their own rates, and at her income, [d1b] it's 15%. [d2] Then there's [d2b] 3.8% more. That's the net investment income tax, for people with a high income. [d3] Together, [d3b] they make 18.8%. [d4] Tara runs the boatyard herself, so her business profit [d4b] doesn't get the extra 3.8%. [qb] Now the deduction. [q1] It's the one for [q1b] qualified business income. [q2] When somebody owns [q2b] a pass-through, [ti3] they can deduct up to 20% of its profit. [q3] It was going to end after 2025, but now it's [q3b] permanent. [q4] At an income like Tara's, it's also [q4b] limited by the wages that the business pays and the property it has. [q5] Say that Bear pays its crew enough, [q5b] so she gets the full 20%.

## The C corporation (ccorp)

```screen
# First, __@ti1 the company__ pays
[left 36]
image office 1:1 w=450
[right]
table Bear Co.'s own tax | Amount
- @e1 Its profit | ((@e1b=black $150,000))
- @e2 21% of it | ((@e2b (31,500)))
- (total) @e3 What's left | ((@e3b=black $118,500))
--- @dv
# Then __@ti2 Tara__ pays
[left 36]
image cash 1:1 w=450
[right]
list plain
- @v1 Bear Co. pays her the $118,500: __@v1b a dividend__
- @v2 Bear Co. __@v2b=yellow can't deduct it__
- @v3 Tara __@v3b is taxed on it__
eq @v4 18.8% of $118,500 | @v5 = ((@v5b $22,278))
--- @al
# Two taxes on __@ti3 one profit__
stack max=150 Bear Co.'s profit: $150,000
- @s1 dark 31.5 $31,500 ;; Its own tax
- @s2 gray 22.278 $22,278 ;; Tara's tax
- @s3 green 96.222 __@s3b $96,222__ ;; She keeps it
eq @t1 $31,500 | @t2 + $22,278 | @t3 = ((@t3b* $53,778)) **of tax**
text @t4 That's __@t4b about 36%__. The 18.8% is only __@t5 on what was left__
```

Start with the C corporation. The law treats Bear as a taxpayer of its own, separate from Tara, so [ti1] Bear goes first. [e1] It made [e1b] $150,000. [e2] It pays 21% of that, [e2b] $31,500. [e3] And that leaves [e3b] $118,500. [dv] [v1] Now Bear pays all of it to Tara. When a corporation pays its profit to an owner, that's [v1b] a dividend. [v2] A dividend isn't a business expense, so [v2b] Bear can't deduct it. [v3] But [ti2] Tara [v3b] has to report it. So the same money is taxed again. [v4] 18.8% of $118,500 [v5] is [v5b] $22,278. [al] Here's [ti3] the whole profit. [s1] The first piece went to Bear's tax, [s2] and the second went to Tara's. [s3] She keeps the rest, [s3b] $96,222. [t1] So add [t2] the two taxes, [t3] and it's [t3b] $53,778. [t4] That's [t4b] about 36% of the profit. So don't just add the two rates. The second one is only [t5] on what was left after the first.

## The pass-through (pass)

```screen
# A pass-through's profit is __@ti1 taxed once__
[left 36]
image tax-return 1:1 w=450
[right]
table On Tara's own return | Amount
- @e1 The profit | ((@e1b=black $150,000))
- @e2 Less her 20% deduction | ((@e2b=black (30,000)))
- (total) @e3 Taxed | ((@e3b=black $120,000))
eq @e4 35% of $120,000 | @e5 = ((@e5b $42,000))
--- @cm
# And __@ti2 she keeps more__
stack max=150 As a C corporation that pays it out
- @k1 gray 53.778 $53,778 ;; Tax
- @k2 green 96.222 __@k2b $96,222__ ;; She keeps it
stack @k3 max=150 As a pass-through
- @k3 gray 42 $42,000 ;; Tax
- @k4 green 108 __@k4b $108,000__ ;; She keeps it
text @k5 The pass-through is __@k5b* $11,778 ahead__
--- @sp
# She's taxed __@ti3 even if she takes nothing__
[left 36]
image safe 1:1 w=450
[right]
list plain
- @w1 The $150,000 __@w1b stays in the boatyard__
- @w2 She still owes __@w2b=yellow the $42,000__
- @w3 The tax is __@w3b* on the profit__, not on the cash
- @w4 So owners take out enough __@w4b to pay the tax__
```

Now make it a pass-through. For income tax, it doesn't matter yet if it's an LLC or an S corporation. Bear itself [ti1] pays nothing. [e1] The whole [e1b] $150,000 goes on Tara's own return. [e2] She takes off her 20%, [e2b] $30,000. [e3] So she's taxed on [e3b] $120,000, [e4] and at 35%, [e5] that's [e5b] $42,000. [cm] Put it next to the C corporation. [k1] That one cost $53,778, [k2] and she kept [k2b] $96,222. [k3] This one costs $42,000, [k4] and [ti2] she keeps [k4b] $108,000. [k5] So she's [k5b] $11,778 ahead, every year. [sp] But one thing surprises a lot of owners. [w1] Say that she takes nothing out. All of the money [w1b] stays in the boatyard. [w2] She still owes [w2b] the $42,000. [w3] [ti3] She's taxed [w3b] on the profit, and not on the cash that she takes. [w4] So most owners take out at least enough [w4b] to pay the tax.

## When the profit stays in (kept)

```screen
# What if Bear Co. pays __@ti1 no dividend__?
[left 36]
image piggybank 1:1 w=450
[right]
list plain
- @a1 Only __@a1b the 21%__ is due: $31,500
- @a2 It has __@a2b $118,500__ to spend on a new dock
- @a3 This year, it's __@a3b* the lowest tax__ of the three
--- @wt
# The second tax __@ti2 is only waiting__
[left 36]
image waiting-bill 1:1 w=450
[right]
list plain
- @g1 Until Bear Co. __@g1b pays a dividend__
- @g2 Or until Tara __@g2b sells her stock__
- @g3 It pays off if the money stays in __@g3b* for a long time__
--- @ae
# And Bear Co. needs __@ti3 a reason to keep it__
cards h=300
- @h1 ![builder] A plan to build ;; __@h1b Fine:__ the business needs the money
- @h2 ![cash-chest] A pile of cash ;; __@h2b=yellow 20% more__, on what it doesn't need
text @h3 This is __@h3b the accumulated earnings tax__
```

And the third number? [a1] Say that Bear's a C corporation, but [ti1] it doesn't pay a dividend. Then there's only [a1b] the 21%. [a2] Bear has [a2b] $118,500 left, and it can spend that on a new dock. [a3] So this one wins, right? For this year, [a3b] it does. [wt] But the second tax didn't go away. [ti2] It's waiting. [g1] One day Bear [g1b] pays a dividend, [g2] or Tara [g2b] sells her stock, and the stock is worth more because of all that cash. Then she's taxed. [g3] So keeping the profit pays off [g3b] if the money stays in and grows for a long time. [ae] And Bear can't just sit on it. [ti3] It needs a business reason. [h1] If it's saving up to build something, [h1b] that's fine. [h2] But if it piles up more than the business reasonably needs, there can be [h2b] another 20% tax on the extra. [h3] That's called [h3b] the accumulated earnings tax.

## Boats or advice? (service)

```screen
# What if Tara __@ti1 gives advice__ instead?
[left 36]
image consultant 1:1 w=450
[right]
big @a1 A __@a1b specified service business__
list plain
- @a2 Consultants, doctors, lawyers, and accountants
- @a3 With a high income, there's __@a3b=yellow no 20% deduction__
- @a4 With a lower income, __@a4b they still get it__
--- @tb
# Without the deduction, it's __@ti2 almost a tie__
table Tax on $150,000 | Boatyard | Consulting
- @t1 As a C corporation, paid out | $53,778 | @x1 ((@x1b=black $53,778))
- @t2 As a pass-through, at 35% | $42,000 | @x2 ((@x2b=black 52,500))
- (total) @t3 The pass-through saves | $11,778 | @x3 ((@x3b* $1,278))
```

Now change one fact. Tara doesn't fix boats. [ti1] She gives advice to other companies. [a1] The law calls that [a1b] a specified service business. [a2] Consultants are on the list, and so are doctors, lawyers, and accountants. [a3] And when the owner's income is high enough, [a3b] they get no 20% deduction at all. [a4] Below a certain income, [a4b] they still get it, like anybody else. Tara's income is high, so for her, it's gone. [tb] What does that do? [t1] Here's the boatyard: $53,778 as a C corporation, [t2] and $42,000 as a pass-through. [t3] It saves her $11,778. [x1] As a consulting firm, the C corporation [x1b] costs the same, because it never had that deduction. [x2] But the pass-through is now taxed on the whole $150,000, and at 35%, that's [x2b] $52,500. [x3] So it still wins, but only by [x3b] $1,278. [ti2] It's almost a tie. So always check what kind of business it is.

## Tara works there, too (payroll)

```screen
# Now add __@ti1 the tax on her own work__
[left 36]
image captain-and-crew 1:1 w=450
[right]
list plain
- @a1 Social Security: __@a1b 12.4%__
- @a2 Medicare: __@a2b 2.9%__
eq @a3 12.4% + 2.9% | @a3+0.5 = ((@a3b 15.3%))
--- @lc
# In an LLC, it's on __@ti2 almost the whole profit__
stack max=150 The profit: $150,000
- @l1 gray 138.525 __@l1b $138,525__ ;; 92.35% of it is taxed
- @l1 (hatch) 11.475
eq @l2 15.3% of $138,525 | @l3 = ((@l3b* $21,194))
--- @sc
# In an S corporation, it's __@ti3 on her salary__
stack max=150 The profit: $150,000
- @s1 gray 70 __@s1b $70,000__ ;; Her salary, taxed
- @s2 green 80 __@s2b $80,000__ ;; Free of this tax
eq @s3 15.3% of $70,000 | @s4 = ((@s4b* $10,710))
--- @rs
# But the salary __@ti4 has to be reasonable__
[left 36]
image salary-or-draw 1:1 w=450
[right]
list plain
- @y1 No salary? The IRS can treat // what she takes __@y1b=yellow as wages__
- @y2 A salary gets __@y2b=yellow no 20% deduction__
- @y3 So she saves __@y3b $10,484__ here, and gives back // about __@y3c=yellow $4,900__ in income tax
```

Back to the boatyard. So far, an LLC and an S corporation have been the same. What separates them is [ti1] Tara's own work. People pay Social Security and Medicare tax on what they earn by working. [a1] That's [a1b] 12.4%, [a2] and [a2b] 2.9%, [a3] so [a3b] 15.3% in all. [lc] Say that Bear's an LLC. Tara is taxed like somebody who works for herself, and she pays this as self-employment tax. [l1] It's on 92.35% of the profit, [l1b] or $138,525, [ti2] so almost all of it. [l2] Take 15.3% of that, [l3] and it's [l3b] $21,194. [sc] Now make it an S corporation. It pays her [ti3] a salary. [s1] Say that it's [s1b] $70,000. [s2] The other [s2b] $80,000 is profit, and it's free of this tax. [s3] So it's only 15.3% of the salary, half from her and half from Bear, [s4] and that's [s4b] $10,710. [rs] So why not pay her nothing? [ti4] Because the salary has to be reasonable for her work. [y1] If it isn't, the IRS can treat the money that she takes out [y1b] as wages. [y2] And there's a cost on the other side. A salary isn't business income, so it gets [y2b] no 20% deduction. [y3] So she saves [y3b] $10,484 of this tax, but she gives back [y3c] about $4,900 in income tax. She's still ahead, but by less than it looks.

## If nobody chooses (default)

```screen
# What is it, if the owner __@ti1 files nothing__?
table Under state law, it's | For federal tax, it starts as
- @a1 An LLC with one owner | @a1b __@a1c Part of the owner__
- @a2 An LLC with two or more | @a2b __@a2c A partnership__
- @a3 A corporation | @a3b __@a3c A C corporation__
--- @ch
# An LLC can __@ti2 check a box__
[left 36]
image llc-tax-hat-swap 1:1 w=450
[right]
list plain
- @c1 __@c1b Form 8832__: taxed as a corporation
- @c2 __@c2b Form 2553__: taxed as an S corporation
- @c3 After a change, it waits __@c3b=yellow 60 months__ to change again
- @c4 A corporation __@c4b=yellow can't choose__ to be a partnership
```

How does Bear get to be one or the other? State law says what a company is. But for tax, there's [ti1] a starting point, even if nobody files a thing. [a1] An LLC with one owner [a1b] is treated [a1c] as part of that owner. So if Tara does nothing, it's all on her own return. [a2] With two or more owners, [a2b] it's [a2c] a partnership. [a3] And a corporation [a3b] is [a3c] a C corporation. [ch] But an LLC [ti2] can choose, and people call that checking the box. [c1] With [c1b] Form 8832, it's taxed as a corporation. [c2] With [c2b] Form 2553, it goes straight to being an S corporation. A corporation files that same form to become one. [c3] Once it changes, it usually has to wait [c3b] 60 months, so five years, before it changes again. [c4] And a company that state law calls a corporation [c4b] can't check the box to be a partnership.

## More than one year's tax (choose)

```screen
# First, can it __@ti1 be an S corporation__?
[left 36]
image one-hundred-seats 1:1 w=450
[right]
list plain
- @o1 __@o1b 100 owners__ at most
- @o2 No owner who is __@o2b=yellow a nonresident alien__, // a corporation, or a partnership
- @o3 Only __@o3b one class__ of stock
--- @fl
# Then ask, and __@ti2 stop at the first yes__
flow
- @q2 Will it lose money at first? | @y2 Yes > A pass-through, // and __@y2b a partnership__ if it borrows
- @q3 Does the owner work there? | @y3 Yes > An S corporation
- @q4 Will the profits stay in for years? | @y4 Yes > A C corporation
```

This year's tax isn't the only question. First, [ti1] is an S corporation even possible? [o1] It can have [o1b] 100 owners at most. [o2] None of them can be [o2b] a nonresident alien, which is a foreigner who doesn't live here, or a corporation, or a partnership. [o3] And it can have only [o3b] one class of stock. [fl] Then ask three more questions, in this order, [ti2] and stop at the first yes. [q2] Will it lose money at first? In a C corporation, the losses are stuck inside. [y2] In a pass-through, they can reach the owners. And if it's going to borrow, [y2b] a partnership is best, because its loans can let the partners deduct more. [q3] Does the owner work there? [y3] You just saw why that points to an S corporation. [q4] Will the profits stay in for years? [y4] That's when a C corporation makes sense.

## The whole thing (recap)

```screen
# Follow the profit, and __@ti1 count the taxes__
recap
- @r1 :building-2: C corporation, paid out | @r1b 21%, then __@r1c* her rate on the rest__
- @r2 :piggy-bank: C corporation, kept | @r2b 21% now, and __@r2c* the rest waits__
- @r3 :user-round: Pass-through | @r3b Her rate, __@r3c* on 80%__ of the profit
- @r4 :briefcase: A consultant with a high income | @r4b Her rate, __@r4c* on all of it__
- @r5 :hammer: She works in an S corporation | @r5b 15.3% __@r5c* on the salary__ alone
```

So follow the profit, and [ti1] count how many times it's taxed. [r1] A C corporation that pays it out [r1b] is taxed at 21%, and then the owner's taxed [r1c] on what's left. [r2] If it keeps the profit, [r2b] [r2c] the second tax waits. [r3] A pass-through is taxed once, [r3b] on the owner's return, and usually [r3c] on 80% of the profit. [r4] But for a consultant with a high income, [r4b] it's [r4c] all of it. [r5] And when the owner works there, an S corporation [r5b] pays the 15.3% only [r5c] on the salary.

## Where to go next (outro)

[links] So the next time somebody asks which company pays the least, ask them if the money's coming out. [next] In the next video, Tara puts some land into the boatyard, and there's a mortgage on it. We'll do it twice, as a corporation and as a partnership, and only one of them taxes her. [date] Rest your eyes for a minute first.
