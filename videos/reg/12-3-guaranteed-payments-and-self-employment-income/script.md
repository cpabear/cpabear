---
number: 12.3
title: Guaranteed payments // and self-employment income
subtitle: Paid first, whatever the year looks like
bear: coffee
voice: Brendon
spoken: shine
links: General Partnership: the chapter, its practice questions, and a simulation
---

## Pay for somebody who isn't an employee (hook)

```screen
# A partner's pay has __@ti1 a name of its own__
cards h=300
- @em ![pay-stubs] An employee ;; __@em1 A salary__
- @gp ![partners] A partner ;; __@gp1* A guaranteed payment__
--- @gs
# __@gs+0.4 Goldman Sachs__ was a partnership
logo goldman-sachs
timeline pad=0 1997.5..2001 h=360
- @gs1 year green 1997.5..1999.35 A partnership
- @corp year gray 1999.35..2001 A corporation
- @corp 1999.35 w=480 __@corp+0.6 May 7, 1999__ ;; It sells 51 million shares
text @aft From then on, the same people's pay __@aftm was an expense__
--- @qt
# Before that, their pay was __@ti2=yellow not an expense__
logo goldman-sachs
[left 38]
image cash 1:1 w=450
[right]
big @q1 "accounted for as // __@q2=line distributions__ of partners' capital // rather than as // __@q3=line compensation expense__"
list plain
- @con These were __@con+0.6=yellow not guaranteed payments__
- @con2 They came out of __@con2m the profit__
small Goldman Sachs, Form S-1, 1999
```

Some partners work in the business, and they get paid for it. [em] An employee would get [em1] a salary. But a partner isn't an employee. [gp] So this pay has [ti1] a name of its own, [gp1] a guaranteed payment. To see why that matters, look at some partners who had none. [gs] Goldman Sachs [gs1] was a partnership, until May 1999. [corp] Then it became a corporation, and sold 51 million shares. [aft] From then on, what it paid the same people [aftm] was an expense, like any salary. [qt] But before that, they were limited partners, who shared in the profits for their work. And on its books, what it paid them [ti2] wasn't an expense. [q1] It was, quote, "accounted for as [q2] distributions of partners' capital rather than as [q3] compensation expense." [con] So these weren't guaranteed payments. [con2] They came out of [con2m] the profit. A guaranteed payment is set before anybody looks at the profit. [title] In this video, we'll see [pay] what makes a payment guaranteed. We'll split [good] a good year, and [poor] a poor one, and compare pay with [three] two other amounts. Then comes self-employment tax: [who] who owes it, [work] how to work it out, and [norm] what changes for a limited partner. And we'll finish with [health] health insurance.

## What makes it guaranteed (pay)

```screen
# Two partners, and __@ti1 a maple forest__
[left 40]
image syrup-partners 1:1 w=540 | @he Heidi | @no Norman
[right]
big @bb Black Bear Maple LP
list plain
- @lp LP means __@lp+0.1 a limited partnership__
- @mk It makes __@mk+0.2 maple syrup__
- @eq They split the profit __@eqm equally__
--- @no1
# Norman is __@no2 a limited partner__
[left 38]
image hammock 1:1 w=500
[right]
big @no3 He put in money
list plain
- @no4 He lives __@no4m a long way away__
- @no5 He does __@no5m=yellow none of the work__
--- @run
# Heidi is paid __@ti2 $60,000 a year__
[left 38]
image sap-buckets 1:1 w=500
[right]
big @he2 She is __@he2+0.3 the general partner__
list plain
- @wk It is for __@wk+0.4 her work__
- @wk1 In a good year, __@wk2+0.2 and in a poor one__
- @wk3 Nobody __@wk3+0.2* looks at the profit__ first
--- @tst
# Is the payment __@ti3 guaranteed__?
table Paid to a partner | Guaranteed?
- @t1 $60,000 a year __@t1+1.4 for work__ | @t1a! __@t1a+0.1 Yes__
- @t2 $6,000 a year __@t2+0.8 for the use of money__ | @t2a! __@t2am Yes__
- @t3 __@t3+0.2=yellow Half of the profit__ | @t3a! __@t3a+0.1=yellow No__: it is a share
```

Here are two partners, and [ti1] a forest of maple trees. [he] Heidi [no] and Norman own [bb] Black Bear Maple, [lp] a limited partnership. [mk] It makes maple syrup, [eq] and they split the profit [eqm] equally. [no1] Norman is [no2] a limited partner. [no3] He put in money. [no4] But he lives [no4m] a long way away, [no5] and he does [no5m] none of the work. [run] Heidi is [he2] the general partner, and she's out there every day with the buckets. So before any split, she's paid [ti2] $60,000 a year. [wk] It's for her work, [wk1] and she gets it in a good year, [wk2] and in a poor one. [wk3] Nobody looks at the profit first. [tst] And that's how you can tell [ti3] if a payment is guaranteed. [t1] A set amount for a partner's work? [t1a] Yes. [t2] A set amount for the use of a partner's money? [t2a] That's a [t2am] yes, too. [t3] Half of the profit? [t3a] No, that's a share.

## A good year (good)

```screen
# 2026 is __@ti1 a good year__
[left 38]
image syrup-stand 1:1 w=500
[right]
table Black Bear Maple LP | 2026
- @a1 Profit before Heidi's pay | ((@a1+0.7=black $160,000))
- @a2 Her guaranteed payment | ((@a2+0.8=black (60,000)))
- (total) @a3 Ordinary business income | ((@a3+0.6 $100,000))
--- @sp
# Her pay comes first, __@ti2 and then the split__
stack max=110000 Heidi reports __@h3* $110,000__
- @h1 green 60000 __@h1m $60,000__ ;; Pay
- @h2 gray 50000 __@h2m $50,000__ ;; Half of $100,000
stack max=110000 Norman reports __@n2* $50,000__
- @n1 gray 50000 __@n1m $50,000__ ;; Half of $100,000
--- @wo
# What if she had __@ti3 no pay__?
table | Heidi | Norman | Together
- @w1 No pay, just a split | ((@w1m=black $80,000)) | $80,000 | $160,000
- @w2 Pay first, then a split | ((@w2m $110,000)) | ((@w2n $50,000)) | $160,000
text @w3 The total is the same, but __@w3b* $30,000 moves__ to Heidi
--- @dec
# Her check for December __@ti4=yellow comes in January__
table Heidi's $5,000 for December 2026 | Year
- @v1 The partnership deducts it | @v1b __@v1b+0.1 2026__
- @v2 Heidi gets the check | @v2b __@v2b+0.1=yellow 2027__
- (total) @v3 Heidi reports it | @v3b ((@v3b+0.2 2026))
text @v4 She goes by __@v4b* the partnership's year__, not by the check
```

2026 is [ti1] a good year. [a1] Black Bear makes $160,000, before it pays Heidi. [a2] Her $60,000 comes off, because the partnership deducts a guaranteed payment like any other cost. [a3] That leaves $100,000 of ordinary business income. [sp] So her pay comes first, [ti2] and then the split. [h1] Heidi reports the [h1m] $60,000, [h2] and half of what's left, which is [h2m] $50,000. [h3] That's $110,000, and all of it is ordinary income. [n1] Norman reports his half, [n1m] $50,000, [n2] and that's all he has. [wo] Now, what if she had [ti3] no pay? [w1] They'd just split the $160,000, and report [w1m] $80,000 each. [w2] With pay, it's [w2m] $110,000 and [w2n] $50,000. [w3] The total is the same both ways. But [w3b] $30,000 moves from Norman to Heidi. In a way, he pays for half of her pay. [dec] Now, the last check of the year. Heidi earns $5,000 a month, and the one for December [ti4] comes in January. [v1] Black Bear deducts that $5,000 [v1b] in 2026, when she did the work. [v2] She gets the check [v2b] in 2027. [v3] But she reports it [v3b] in 2026. [v4] A partner reports a guaranteed payment for the partnership's year [v4b] that deducts it, and not by the date on the check.

## A poor year (poor)

```screen
# 2027 is __@ti1=yellow a poor one__
[left 38]
image empty-bucket 1:1 w=500
[right]
table Black Bear Maple LP | 2027
- @a1 Profit before Heidi's pay | ((@a1m=black $40,000))
- @a2 Her guaranteed payment | ((@a2m=black (60,000)))
- (total) @a3 Ordinary business loss | ((@a3m=black ($20,000)))
--- @two
# One business, __@ti2 two very different years__
svg h=590
<path d="M0 440H1480" stroke="var(--line)" stroke-width="4" fill="none" />
<g data-at="h1" data-fx="fade"><column x="120" y="140" width="240" height="296" class="green" /></g><g data-at="h1"><text x="240" y="112" text-anchor="middle" ring="h1+0.9">$60,000</text><text x="390" y="300" class="ax">Heidi's pay</text></g>
<g data-at="h2" data-fx="fade"><column x="120" y="444" width="240" height="50" class="gray" /></g><g data-at="h2"><text x="390" y="484">-$10,000</text><text x="590" y="484" class="ax">Half of the loss</text></g>
<g data-at="n1" data-fx="fade"><column x="980" y="444" width="240" height="50" class="gray" /></g><g data-at="n1"><text x="1250" y="484" ring="n1m=black">-$10,000</text></g>
<g data-at="h3!"><text x="120" y="574" font-weight="500" hl="h3+0.6">Heidi reports $50,000</text></g>
<g data-at="n2"><text x="980" y="574" font-weight="500" hl="n2+0.4=yellow">Norman reports a loss</text></g>
--- @tr
# Two wrong numbers __@ti3=yellow for Heidi__
table For Heidi | What it does
- @x1 __@x1+0.1=yellow $20,000__ | It splits the $40,000, __@x1b as if pay were a distribution__
- @x2 __@x2m=yellow $60,000__ | It leaves out __@x2b her half of the loss__
- @x3 __@x3+0.1* $50,000__ | Her pay, less half of the loss
```

2027 is [ti1] a poor one. The spring comes too early, and the sap stops. [a1] Black Bear makes only [a1m] $40,000. [a2] But it still owes Heidi [a2m] $60,000, [a3] and that turns the profit into a [a3m] $20,000 loss. [two] So here's one business, with [ti2] two very different years. [h1] Heidi reports her $60,000, because it's income to her even when the business has none. [h2] She also takes half of the loss, $10,000. [h3] So she reports $50,000. [n1] Norman takes the other [n1m] $10,000 of the loss, [n2] and that's his whole year. We'll assume that nothing limits those losses. [tr] Two wrong numbers [ti3] for Heidi are easy to get. [x1] $20,000 is half of the $40,000, [x1b] as if her pay were just cash coming out of the profit. [x2] And [x2m] $60,000 leaves out [x2b] her half of the loss. [x3] The right one is $50,000.

## Pay, a share, and cash (three)

```screen
# Heidi has __@ti1 three numbers__ in 2026
cards h=280
- @p0 ![pay-stubs] $60,000 ;; __@p0+0.3 Her pay__
- @s0 ![coins] $50,000 ;; __@s0+0.4 Her share__
- @c0 ![wallet] $25,000 ;; __@c0+1.2 Cash taken out__
--- @rul
# Each one has __@ti3 its own rules__
table | Pay | Share of profit | Cash taken out
- @r1 The partnership deducts it | @p1 __@p1+0.1* Yes__ | @s1 No | @c1 No
- @r2 It is income to her | @p2 __@p2+0.1 Yes__ | @s2 __@s2+0.1 Yes__ | @c2 __@c2m=yellow Generally not__
- @r3 Her basis | @p3 __@p3+0.1* No change__ | @s3 Goes up | @c3 Goes down
- @r4 Qualified business income, // for the __@r4b 20% deduction__ | @p4 __@p4+0.1=yellow* No__ | @s4 Yes | No
--- @bas
# Her basis __@ti2 skips the pay__
bridge h=400 $
- @b1 (start) Start of 2026 | 80000
- @b2 green Share of profit | ((@b2+1 +50000))
- @b3 Cash taken out | ((@b3+0.6=black -25000))
- @b4 (total) End of 2026 | ((@b4m 105000))
text @b5 The $60,000 is __@b5m* not in it__, either way
```

In 2026, Heidi has [ti1] three numbers. [p0] There's her pay. [s0] There's her share of the profit. [c0] And she also took out $25,000 of cash, as a distribution. [rul] Each one has [ti3] its own rules. [r1] Black Bear deducts [p1] the pay, [s1] but not the profit, [c1] and not the cash. [r2] For Heidi, [p2] the pay [s2] and the share are both income. [c2] The cash [c2m] generally isn't, because it's profit that she's already taxed on. [r3] Now her basis, which is what she has in the partnership, for tax. [p3] The pay doesn't change it. [s3] The share brings it up, [c3] and the cash brings it down. [r4] And partners can deduct [r4b] up to 20% of their qualified business income. [s4] The share counts for that. [p4] The pay doesn't. [bas] The basis is where people make mistakes. [b1] Say that she starts the year with $80,000. [b2] Add her share of the profit, [b3] take away the cash, [b4] and she ends with [b4m] $105,000. [b5] The $60,000 [b5m] isn't in there. Her basis [ti2] skips the pay.

## Who owes the other tax (who)

```screen
# Nobody __@ti1 withholds__ for a partner
buckets h=200
- @e1 ![pay-stubs] An employee
  - @e2 Pays __@e2+0.4 half of the payroll tax__
  - @e3 The employer __@e3m pays the other half__
- @g1 ![partners] A partner
  - @g2 Pays __@g2m* both halves__
  - @g3 It is called __@g3+0.5 self-employment tax__
--- @pw
# __@pw+0.3 Pay for work__ counts, for any partner
[left 38]
image contract 1:1 w=460
[right]
table Pay for work | Counts?
- @f4 The general partner | __@f4+0.3* Yes__
- @f5 A limited partner | __@f5+0.3* Yes__
--- @fk
# Does __@ti2 a partner's share__ count?
fork
- @f1 Does it come from the business itself? | @f1n No > Does not count
- @f2 Is this the general partner? | @f2n No > Generally does not count
- @f3 (end) It is self-employment income
--- @out
# Three things __@ti3 stay out__, even for Heidi
cards h=280
- @o1 ![cabin] __@o1+0.1 Rent__ ;; From real estate
- @o2 ![bank] __@o2+0.1 Interest, dividends__ ;; From investments
- @o3 ![truck] __@o3+0.1 Gains__ ;; __@o3b=yellow Even recapture__
```

Income tax isn't the only tax here. [e1] An employee [e2] pays half of the Social Security and Medicare tax, [e3] and the employer [e3m] pays the other half. [g1] But [ti1] nobody withholds these taxes for a partner. [g2] So a partner pays [g2m] both halves, [g3] and that's self-employment tax. [pw] Pay for work is always part of it, whoever does the work. [f4] It counts for a general partner, such as Heidi, [f5] and it counts for a limited partner, too. [fk] But what about [ti2] a partner's share of the profit? [f1] First, does it come from the business itself? [f1n] If it doesn't, it's out. [f2] Second, is this the general partner? [f2n] If it's a limited partner, the share generally doesn't count, because an investor isn't working. [f3] Two times yes, and it's self-employment income. [out] So what isn't the business itself? [ti3] Three things stay out, even for Heidi. [o1] Rent from real estate, such as a cabin in the woods, unless it's run like a hotel. [o2] Interest and dividends. [o3] And gains on property, such as an old truck. [o3b] That includes any recapture that's inside the total on page 1.

## Work it out for both (work)

```screen
# 2026, __@ti1 side by side__
table Self-employment income | Heidi, general | Norman, limited
- @a1 Pay for work | @a1h ((@a1h+0.5 $60,000)) | @a1n $0
- @a2 Share of profit | @a2h ((@a2h+0.4 50,000)) | @a2n __@a2n+0.4=yellow Not counted__
- (total) @a3 Self-employment income | @a3! ((@a3+0.6 $110,000)) | @a3n! ((@a3n+0.3=black $0))
--- @why
# The tax is on __@ti2 92.35%__ of it
stack max=110000 $110,000 × 92.35% = __@a5* $101,585__
- @w1 green 101585 $101,585 ;; 92.35%
- @w2 (hatch) 8415 7.65%
text @w3 The 7.65% stands in for __@w3m an employer's half__
text @w4 An employee pays __@w4m no payroll tax__ on that half
--- @los
# In 2027, __@ti3 the loss counts, too__
[left 38]
image empty-bucket 1:1 w=500
[right]
table Heidi in 2027 | Amount
- @l1 Pay for work | ((@l1+0.5=black $60,000))
- @l2 Half of the loss | ((@l2+0.5=black (10,000)))
- (total) @l3 Self-employment income | ((@l3+0.3 $50,000))
- @l4 At 92.35% | ((@l4m* $46,175))
```

So let's work it out for 2026, [ti1] side by side. [a1] Pay for work: [a1h] Heidi has $60,000, [a1n] and Norman has nothing. [a2] The share of the profit: [a2h] Heidi's $50,000 counts. [a2n] Norman's doesn't, because he's a limited partner. [a3] So she has $110,000 of self-employment income, [a3n] and he has none, even though they own the same half. [why] There's one more step. Multiply hers by [ti2] 92.35%, [w1] and she pays the tax on [a5] $101,585. Why not on all of it? [w2] [w3] Because the other 7.65% stands in for [w3m] an employer's half. [w4] An employee pays [w4m] no payroll tax on that half, so Heidi doesn't, either. [los] And in 2027, [ti3] her loss counts, too. [l1] She has $60,000 of pay, [l2] less $10,000, her half of the loss. [l3] That's $50,000, [l4] and at 92.35%, it's [l4m] $46,175.

## When the limited partner gets paid (norm)

```screen
# Norman __@ti1 paints a new label__
[left 38]
image label-painter 1:1 w=500
[right]
big @p1 He is paid __@p1m $4,000__
list plain
- @p2 It is __@p2+0.2 for work__ that he did
- @p3 So it is __@p3+0.4* self-employment income__
- @p4 He is still __@p4m a limited partner__
--- @mon
# And he leaves __@ti2 extra money__ in
[left 38]
image syrup-pan 1:1 w=500
[right]
big @m1 He is paid __@m1m $6,000__ a year
list plain
- @m2 It is for __@m2m the use of his money__
- @m3 It is __@m3m ordinary income__
- @m4 For him, __@m4b=yellow* not self-employment income__
--- @nam
# A limited partner __@ti3=yellow in name only__
[left 38]
image gavel 1:1 w=450
[right]
big @c1 He plays __@c1m a big part in running it__
list plain
- @c2 Three courts: he is __@c2a=yellow not a limited partner__ // for this tax, so __@c2b his share can count__
- @c3 On the exam: a limited partner // is __@c3m* an investor__, unless the facts // say otherwise
```

But a limited partner can be paid, too. Say that Norman [ti1] paints a new label for the bottles. [p1] He's paid [p1m] $4,000. [p2] That's for work that he really did, [p3] so it's self-employment income, [p4] even though he's [p4m] a limited partner. [mon] And say that he leaves [ti2] some extra money in the business, for a bigger pan. [m1] For that, he's paid [m1m] $6,000 a year. [m2] It's set in advance, and it's for [m2m] the use of his money, so it's a guaranteed payment. [m3] Black Bear deducts it, and it's [m3m] ordinary income to him. [m4] But a limited partner owes self-employment tax only on pay for work. So for Norman, this [m4b] isn't self-employment income. [nam] Now, what about a limited partner [ti3] in name only? [c1] Say that Norman moves in, and plays [c1m] a big part in running the place. [c2] The Tax Court and two federal appeals courts have said that a partner like that [c2a] isn't really a limited partner for this tax, so [c2b] his share can count. [c3] On the exam, a limited partner is just [c3m] an investor, unless the facts say otherwise.

## Heidi's health insurance (health)

```screen
# The partnership pays for __@ti1 her health insurance__
[left 38]
image doctor 1:1 w=480
[right]
big @i0 Black Bear Maple LP pays __@i0+0.8 $10,000__
list plain
- @i1 For an employee: __@i1m tax-free__
- @i2 Heidi is __@i2+0.3=yellow not an employee__
- @i3 So it is one more __@i3m* guaranteed payment__
--- @ded
# She deducts it for __@ti2 one tax, not both__
table Heidi's own return | Income tax | Self-employment tax
- @d1 The premiums, as pay | ((@d1+0.6=black $10,000)) | ((@d1+0.9=black $10,000))
- @d2 Her deduction | @d2a ((@d2a+0.2=black (10,000))) | @d2b __@d2b+0.2=yellow None__
- (total) @d3 Still taxed | @d3a ((@d3a+0.2 $0)) | @d3b ((@d3bm $10,000))
--- @lim
# The deduction has __@ti3 two limits__
[left 38]
image insurance 1:1 w=480
[right]
big @l1 Up to __@l1m what she earns__ // from the partnership
list plain
- @l2 Not for a month when // __@l2m=yellow* an employer's plan__ is open to her, // at another job or __@l3m her spouse's__
```

One last kind of pay is easy to miss. [ti1] Say that Black Bear pays for Heidi's health insurance, because of the work that she does. [i0] That's $10,000. [i1] For an employee, it's a [i1m] tax-free benefit. [i2] But Heidi isn't an employee. [i3] So the premiums are one more [i3m] guaranteed payment. [ded] Black Bear deducts them, [d1] and she has $10,000 more of income, for both taxes. [d2] Then she can usually deduct the premiums on her own return, as self-employed health insurance. [ti2] That works for one tax, and not for both. [d2a] It comes off her income, [d2b] but not off her self-employment income. [d3] So for income tax, [d3a] there's nothing left. And for self-employment tax, [d3b] she still has [d3bm] $10,000 more. [lim] The deduction has [ti3] two limits. [l1] It can't be more than [l1m] what she earns from Black Bear. [l2] And it's not for any month when she could join [l2m] a plan that an employer helps to pay for, through another job, or through [l3m] her spouse's.

## The whole thing on one screen (recap)

```screen
# When __@ti1 a partner gets paid__
recap
- @r1 :hand-coins: The payment | Set __@r1b* before anybody looks at the profit__
- @r2 :store: The partnership | Deducts it, and __@r2b* splits what is left__
- @r3 :user: The partner | Has income, __@r3b* even in a loss year__
- @r4 :hard-hat: General partner | Pays on __@r4b* pay, and on the share__
- @r5 :sofa: Limited partner | Generally pays __@r5b* only on pay for work__
- @r6 :heart-pulse: Health insurance | One more __@r6b* guaranteed payment__
```

So here's what happens when [ti1] a partner gets paid. [r1] A guaranteed payment is set [r1b] before anybody looks at the profit. [r2] The partnership deducts it, [r2b] and the partners split what's left, even if it's a loss. [r3] The partner who's paid has income, [r3b] even in a loss year. [r4] A general partner owes self-employment tax [r4b] on pay for work, and on a share of the business income. [r5] A limited partner generally owes it [r5b] only on pay for work. [r6] And health insurance for a partner is [r6b] one more guaranteed payment.

## Where to go next (outro)

[links] So when a partner gets a check, ask what it's for, before you ask how much. [next] In the next video, we'll follow one partner's basis for four years, with a loss that's too big for it, and later, too much cash. [date] If you have time for one more, make it that one.
