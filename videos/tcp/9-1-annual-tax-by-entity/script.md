---
number: 9.1
title: C corporation or pass-through: // one year's tax
subtitle: One profit, and three different tax bills
bear: pie
links: Formation and Liquidation of Business Entities: the chapter, its practice questions, and a simulation
---

## The boatyard (hook)

```screen
[left 44]
image boat 1:1 w=430
[right]
# What will the tax be on Tara's boatyard?
table One year's tax on $150,000 | Tax
- @c1 C corporation, pays it out | $53,778
- @p Pass-through | 42,000
- @c2 C corporation, keeps it | 31,500
```

Tara is opening a boatyard, and she'll call it Bear Co. She thinks that it'll make a profit of $150,000 a year. What will the tax be? Well, what kind of company is it? [c1] If it's a C corporation, and it pays its profit out to her, the tax is $53,778. [p] If it's a pass-through, like an LLC or an S corporation, it's $42,000. [c2] And if it's a C corporation that keeps its profit, it's $31,500. [title] It's the same boats and the same customers. In this video, we'll find out where those three numbers come from, and why the smallest one isn't always the best one.

## What you are given (given)

```screen
# Four numbers to look for in the question
[left 68]
table tight What it is for | Rate
- @r1 A corporation's profit | 21%
- @r2 Business profit on Tara's own return | 35%
- @r3 A dividend to Tara | 18.8%
- @r4 Her deduction for business income | 20%
small @wg The crew's wages are high enough for the full 20%
small @no Leaves out payroll and self-employment tax for now
[right]
image milk-dividend 1:1 w=360
```

In REG, we taxed each kind of company by itself. Now we'll put them side by side, and you need four numbers. [r1] A corporation pays 21%. That one's fixed in the law, so know it. [r2] Tara's own rates are given to you. She's single, with a lot of interest and rent, so every dollar of business profit on her return is taxed at 35%. [r3] A dividend costs her 18.8%. That's 15%, plus the 3.8% tax on net investment income. She runs the boatyard herself, so the 3.8% doesn't touch her business profit. [r4] And the owner of a pass-through can deduct up to 20% of the business income. That deduction was going to end after 2025, but now it's permanent. [wg] At Tara's income, it's also limited by the wages that the business pays. Say that Bear pays its crew enough, so she gets the full 20%. [no] And for now, we're leaving out the taxes on her own work.

## The C corporation (ccorp)

```screen
# A C corporation's profit is taxed twice
[left 68]
stack max=150 Bear's profit: $150,000
- @s1 dark 31.5 $31,500 ;; Bear's tax
- @s2 green 22.278 $22,278 ;; Tara's tax
- @s3 gray 96.222 $96,222 ;; She keeps
table tight | Tax
- @t1 Bear: 21% of $150,000 | $31,500
- @d Tara: 18.8% of $118,500 | @t2 22,278
- (total) @t3 Total | $53,778
[right]
image land-deal 1:1 w=360
```

Start with the C corporation. It's a taxpayer of its own. [s1] [t1] So Bear pays 21% of its $150,000, and that's $31,500. [d] That leaves $118,500, and Bear pays all of it to Tara as a dividend. That doesn't lower Bear's tax, because a dividend isn't deductible. [s2] [t2] And now Tara's taxed on it, too, at 18.8%. That's another $22,278. [s3] She keeps $96,222. Don't just add the two rates, because the second one is only on what's left after the first. [t3] Add the two taxes, and you get $53,778.

## The pass-through (pass)

```screen
# A pass-through's profit is taxed once
[left 66]
stack max=150 Bear's profit: $150,000
- @s1 green 42 $42,000 ;; Tara's tax
- @s2 gray 108 $108,000 ;; She keeps
cap @t1 On Tara's own return
eq @t1 $150,000 | @t2 - $30,000 | @t3 **= $120,000** | @t4 taxed at 35%
text @w She owes it ==@w+1 even if she takes nothing out==
[right]
image open-gate 1:1 w=370
```

Now make it a pass-through. For this tax, it doesn't matter if it's an LLC or an S corporation. Bear itself pays nothing. [t1] The $150,000 goes onto Tara's own return. [t2] She takes off 20%, and that's $30,000. [t3] So she's taxed on $120,000, [s1] [t4] and at 35%, that's $42,000. [s2] She keeps $108,000. Compare that with the C corporation, and she's $11,778 ahead, every year. But here's the surprise. [w] She owes that $42,000 even if she leaves every dollar in the boatyard. She's taxed on the profit, and not on the cash that she takes.

## What if nothing comes out? (kept)

```screen
# With no dividend, the second tax waits
svg h=560
<path d="M0 426H1680" stroke="var(--text)" stroke-width="3" />
<column x="0" y="20" width="170" height="84" class="dark" data-at="a1" /><text class="sm" data-at="a1+0.3" x="202" y="74">$31,500 Bear's tax</text>
<column x="0" y="110" width="170" height="59" class="green" data-at="a2" /><text class="sm" data-at="a2+0.3" x="202" y="152">$22,278 Tara's tax</text>
<column x="0" y="175" width="170" height="251" class="gray" data-at="a3" /><text class="ax sm" data-at="a3+0.3" x="202" y="313">$96,222 left</text>
<text x="0" y="486" font-weight="500" data-at="a1">C corporation</text><text class="ax sm" x="0" y="534" data-at="a1">Pays it out</text>
<column x="590" y="20" width="170" height="112" class="green" data-at="b1" /><text class="sm" data-at="b1+0.3" x="792" y="88">$42,000 Tara's tax</text>
<column x="590" y="138" width="170" height="288" class="gray" data-at="b2" /><text class="ax sm" data-at="b2+0.3" x="792" y="294">$108,000 left</text>
<text x="590" y="486" font-weight="500" data-at="b1">Pass-through</text><text class="ax sm" x="590" y="534" data-at="b1">Paid out or not</text>
<column x="1180" y="20" width="170" height="84" class="dark" data-at="c1" /><text class="sm" data-at="c1+0.3" x="1382" y="74">$31,500 Bear's tax</text>
<column x="1180" y="110" width="170" height="316" class="gray" data-at="c2" /><text class="ax sm" data-at="c2+0.3" x="1382" y="280">$118,500 left</text><text class="sm" data-at="g!" x="1382" y="334">$22,278 tax, later</text>
<text x="1180" y="486" font-weight="500" data-at="c1">C corporation</text><text class="ax sm" x="1180" y="534" data-at="c1">Keeps it</text>
text @w The C corporation needs ==@w+1.5 a business reason to keep it==
```

Now look at all three. [a1] The C corporation that pays a dividend [a2] has two layers of tax. [a3] [b1] The pass-through [b2] has one. [c1] And what if Bear stays a C corporation, but it doesn't pay a dividend? Then there's just the 21%, [c2] and Bear has $118,500 to spend on a new dock. So this one wins, right? This year, it does. But that green layer didn't go away. [g] It's waiting for the day that Bear pays a dividend, or Tara sells her stock. The C corporation only comes out ahead if the money stays in for a long time. [w] And Bear can't just sit on it. If it piles up more than the business reasonably needs, there's another 20% tax, called the accumulated earnings tax.

## Boats or advice? (service)

```screen
# Without the 20% deduction, it is nearly a tie
table | Boatyard | Consulting firm
- @t1 The 20% deduction | $30,000 | @x0 None
- @t1 Taxed on Tara's return | $120,000 | @x1 $150,000
- @t2 Tax as a pass-through | $42,000 | @x2 $52,500
- @t3 Tax as a C corporation, paid out | $53,778 | @x3 $53,778
- (hl@x4) @t4 The pass-through saves | $11,778 | @x4 $1,278
```

[t1] Here's the boatyard again, [t2] with the tax as a pass-through, [t3] and as a C corporation that pays its profit out. [t4] She saves $11,778. Now change one fact. Tara doesn't fix boats. She gives advice. A consulting firm is a specified service business, like a law firm or a doctor's office. [x0] And when the owner's income is high enough, there's no 20% deduction at all. Tara's is that high. [x1] So she's taxed on the whole $150,000, [x2] and that's $52,500. [x3] The C corporation doesn't change, because it never had that deduction. [x4] So the pass-through still wins, but only by $1,278. That's why a question tells you what kind of business it is.

## Tara works there, too (payroll)

```screen
# An S corporation's payroll tax stops at the salary
[left 66]
stack max=150 LLC with no election: $21,194
- @l1 green 138.525 $138,525 ;; 92.35% of the profit, taxed at 15.3%
- @l1 gray 11.475
stack max=150 S corporation: $10,710
- @s1 green 70 $70,000 ;; Her salary, taxed at 15.3%
- @s2 gray 80 $80,000 ;; Not taxed at 15.3%
text @why The salary has to be ==@why+1 reasonable for her work==
[right]
image section-351-control 1:1 w=370
```

Back to the boatyard. So far, an LLC and an S corporation have been the same. What separates them is Tara's own work. If it's an LLC, and she never makes an election, she pays self-employment tax. [l1] She's under the Social Security wage base, so that's 15.3% of nearly the whole profit, or $21,194. In an S corporation, she's paid a salary. [s1] Say that it's $70,000. The 15.3% goes on that, half from her and half from Bear, so it's $10,710. [s2] The rest of the profit never gets that tax. So why not pay herself nothing? [why] Because the salary has to be reasonable. If it isn't, the IRS can treat her distributions as wages. And some of what she saves goes back as income tax, since a salary doesn't get the 20% deduction.

## Before you pick one (choose)

```screen
# Stop at the first clear yes
flow
- @q1 Is an owner a nonresident alien? | @y1 Yes > No S corporation
- @q2 Will it lose money at first? | @y2 Yes > A pass-through
- @q3 Does the owner work there? | @y3 Yes > An S corporation
- @q4 Will profits stay in for years? | @y4 Yes > A C corporation
--- @law
# Four more things to ask the owner
[left 68]
table Is there going to be | Why it matters
- @m0 A split that is not by ownership | Only a partnership is that flexible
- @m1 A sale in 3 to 5 years | Only C corporation stock has an exclusion
- @m2 A lot of equipment to buy | A pass-through's owner gets the deduction
- @m3 A lot of state income tax | A pass-through can elect to pay it
[right]
image gift-estate-vault 1:1 w=360
```

And the lowest tax isn't the only question. Ask these in order. [q1] Is one of the owners a nonresident alien, or a corporation, or a partnership? [y1] Then it can't be an S corporation, which also stops at 100 owners and one class of stock. [q2] Will it lose money at first? In a C corporation, the losses are stuck inside. [y2] In a pass-through, they reach the owners. And if it's going to borrow, pick a partnership, because its loans add to the partners' basis. [q3] Do the owners work there? [y3] You just saw why that points to an S corporation. [q4] Will the profits stay in for years? [y4] That's the C corporation. [law] Then look ahead. [m0] If the owners want to split the profit some special way, that takes a partnership. [m1] If she'll sell in 3 to 5 years, only a C corporation's stock can qualify for the {Section 1202|Section twelve oh two} exclusion. [m2] If she's buying a lot of equipment, a pass-through sends that big deduction to her. [m3] And a C corporation deducts all of its state income tax. An owner has a limit, but most states let a pass-through pay the tax itself, and deduct it.

## The whole thing (recap)

```screen
# Follow the profit, and count the taxes
[left 66]
recap
- @r1 C corporation, paid out | @r1b 21%, then her dividend rate on the rest
- @r2 C corporation, kept | @r2b 21% now, and the rest later
- @r3 Pass-through | @r3b Her own rate, on 80% of the profit
- @r4 High-income consultant | @r4b Her own rate, on all of it
- @r5 Owner works in an S corporation | @r5b 15.3% on the salary alone
[right]
image buy-back 1:1 w=360
```

Here it is on one screen. [r1] A C corporation that pays its profit out is taxed at 21%, [r1b] and then the owner's taxed on what's left. [r2] If it keeps the profit, [r2b] the second tax waits. [r3] A pass-through is taxed once, [r3b] on 80% of the profit, [r4] unless it's a service business and the owner's income is high. [r4b] Then it's all of it. [r5] And when the owner works there, [r5b] an S corporation can cut the payroll tax.

## One from the book (question)

Here's one from the chapter. This owner is Pat, and her rates aren't Tara's. It's a little long, so start at the end, and see which kind of company it is, and what it does with its profit. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Pat's profit is taxed twice
[left 54]
table Pat's C corporation | Tax
- @a1 21% of $300,000 | $63,000
- @a2 23.8% of $237,000 | 56,406
- (total) @a3 Total | $119,406
[right]
answers
- @x5 $56,406 ;; Only Pat's tax
- @x6 $63,000 ;; Only the corporation's tax
- @x8 $88,800 ;; A pass-through's tax
- @ok $119,406
```

It's a C corporation, and it pays everything out. So you need both layers. [a1] The corporation pays 21% of $300,000, and that's $63,000. $237,000 is left, and it all goes to Pat. [a2] She pays 23.8% on that, which is $56,406. [a3] [ok] Add them up, and it's $119,406. Now the wrong answers. [x5] $56,406 is the second tax without the first. [x6] $63,000 is the first without the second, and that's right only if the corporation keeps its profit. [x8] And $88,800 is what Pat would pay with a pass-through. The question gives you the 20% deduction, but a C corporation doesn't get one.

## Where to go next (outro)

So the next time somebody asks which company pays the least, ask them if the money's coming out. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, Tara puts some land into the boatyard, and there's a mortgage on it. We'll do it twice, as a corporation and as a partnership, and only one of them taxes her. [date] See you there.
