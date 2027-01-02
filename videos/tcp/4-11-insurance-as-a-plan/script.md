---
number: 4.11
title: Insurance as a plan
subtitle: Four policies that protect income, care, and wealth
bear: hourglass
voice: Gillian
spoken: shine
links: Personal Financial Planning: the chapter, its practice questions, and a simulation
---

## Free of tax, or taxed in full? (hook)

```screen
# Is money from insurance __@ti1 taxed__?
cards h=230
- @a1 ![insurance] __@a1+0.2 You die too soon__ ;; Life insurance
- @a2 ![hospital] __@a2+0.2 You can't work__ ;; Disability insurance
- @a3 ![elder-bears] __@a3+0.2 You need daily help__ ;; Long-term care insurance
- @a4 ![gavel] __@a4+0.2 You get sued__ ;; Umbrella policy
--- @two
# Ask the same __@ti2 two questions__ every time
[left 38]
image shield 1:1 w=430
[right]
list numbers
- @b1 Can I __@b1b deduct what I pay__ for it?
- @b2 Is the money __@b2b taxed when it comes__?
```

When something goes wrong, insurance pays you. But is that money [ti1] taxed? Sometimes it's free of tax, and sometimes it's taxed in full. We'll look at four kinds, for four different risks. [a1] You could die too soon, and leave a family behind. [a2] You could get hurt, and not be able to work. [a3] You could need somebody's help every day, for years. [a4] Or somebody could sue you for more than you have. [two] For each one, we'll ask the same [ti2] two questions. [b1] Can I [b1b] deduct what I pay for it? That's called the premium. [b2] And is the money [b2b] taxed when it comes? [title] In this video, we'll start with [life] life insurance, and see what happens if you [value] take money out of it, [fast] pay for it too fast, [sale] or sell it. Then we'll cover [work] disability, [care] long-term care, [umbrella] and umbrella policies.

## Life insurance (life)

```screen
# At 48, Mina can buy __@ti1 two kinds__ of life insurance
buckets h=230
- @c1 ![calendar] __@c1+0.2 Term life__
  - @c2 It lasts __@c2b a number of years__
  - @c3 It costs less, and __@c3b it saves nothing__
- @c4 ![piggybank] __@c4+0.2 Whole life__
  - @c5 It lasts __@c5b her whole life__
  - @c6 It costs more, and __@c6b* it builds up a cash value__
--- @death
# When Mina dies, her family __@ti2 gets it all__
[left 38]
image insurance 1:1 w=460
[right]
big @d1 Her policy pays __@d1b $500,000__
list plain
- @d2 The premiums were __@d2b never deductible__
- @d3 Her family pays __@d3b* no income tax__
- @d4 If she could still change the policy, // it is in her estate __@d4b=yellow for the estate tax__
```

Mina is 48, and she has a family. She wants life insurance, and it comes [ti1] in two kinds. [c1] Term life [c2] lasts for [c2b] a number of years, say 20. [c3] It costs less, and when it's over, [c3b] there's nothing left. [c4] Whole life [c5] lasts as long [c5b] as she does. [c6] It costs more, but part of what she pays [c6b] builds up inside the policy. That's the cash value. Mina picks whole life. [death] When she dies, [d1] the policy pays her family [d1b] $500,000. [d2] She could [d2b] never deduct the premiums. [d3] But her family pays [d3b] no income tax, so [ti2] they get all of it. [d4] The estate tax is a different question. If she could still change the policy, like who gets the money, it counts [d4b] in her estate.

## Taking money out (value)

```screen
# Mina takes $48,000 __@ti1 out of her policy__
stack max=70000 The cash value: $70,000
- @e1 green 40000 __@e1b $40,000__ ;; The premiums she paid
- @e2 gray 30000 __@e2b $30,000__ ;; Growth
table She takes out $48,000 | Amount
- @e3 Her own money comes first, no tax | __@e3b $40,000__
- @e4 Then growth, as income | ((@e4b $8,000))
text @e5 An annuity is the opposite: __@e5b growth comes first__
--- @loan
# Or she __@ti2 borrows it__
[left 38]
image banker 1:1 w=450
[right]
big @f1 A loan from the policy __@f1b isn't income__
list plain
- @f2 But what if the policy ends, // and she __@f2b=yellow still owes the money__?
- @f3 Then the growth __@f3b=yellow can be taxed__
```

What if she needs money while she's alive? She can take some [ti1] out of the policy. [e1] So far, she's paid [e1b] $40,000 of premiums, and the cash value is $70,000. [e2] So [e2b] $30,000 is growth. Now she takes out $48,000. [e3] With life insurance, [e3b] her own money comes out first, with no tax. [e4] Only the last [e4b] $8,000 is income. [e5] That's the opposite of an annuity, where [e5b] the growth comes first. [loan] Or she can [ti2] borrow the money. [f1] A loan from the policy [f1b] isn't income at all. [f2] She has to be careful, though. If the policy ends, and she [f2b] still owes the money, [f3] the growth [f3b] can be taxed then.

## Paying too fast (fast)

```screen
# What if she __@ti1=yellow pays for it too fast__?
[left 38]
image piggybank 1:1 w=430
[right]
big @g1 The law tests __@g1b the first 7 years__
list plain
- @g2 How much would pay for the whole policy // __@g2b in 7 equal payments__?
- @g3 If she pays in more than that, it becomes // __@g3b=yellow* a modified endowment contract (MEC)__
- @g4 And it stays one __@g4b=yellow for good__
--- @both
# The same $48,000 is now __@ti2=yellow taxed much more__
table Mina takes out $48,000 | Normal policy | Paid too fast
- @h1 What comes out first | __@h1a Her own money__ | __@h1b=yellow The growth__
- @h2 Income | __@h2a $8,000__ | ((@h2b=black $30,000))
- @h3 Extra 10%, at age 48 | __@h3a None__ | ((@h3b=black $3,000))
- @h4 A loan | __@h4a Not taxed__ | __@h4b=yellow Taxed the same way__
- @h5 When she dies | __@h5a No income tax__ | __@h5b* No income tax__
```

That's a good deal, so some people would use life insurance just to save. They'd put in a lot of money [ti1] very fast, and take out the growth later. The law has a test for that. [g1] It looks at [g1b] the first 7 years. [g2] How much would it take to pay for the whole policy [g2b] in 7 equal payments? [g3] If she pays in more than that, the policy becomes [g3b] a modified endowment contract, or a {MEC|M E C}. [g4] And it stays one [g4b] for good. [both] Say that Mina's policy is one, and she takes out [ti2] the same $48,000. [h1] In a normal policy, [h1a] her own money comes out first. Now it's [h1b] the growth. [h2] So her income isn't [h2a] $8,000, but [h2b] all $30,000 of the growth. [h3] And there's an extra 10%, because [h3a] [h3b] she's under {59½|59 and a half}. That's $3,000. [h4] Even a loan, which usually [h4a] isn't taxed, is [h4b] taxed the same way here. [h5] One thing doesn't change. When she dies, [h5a] [h5b] her family still pays no income tax.

## Selling a policy (sale)

```screen
# A company sells Mina __@ti1 a policy on somebody else__
[left 42]
image policy-changes-hands 1:1 w=480
[right]
big @i1 The policy is on Eli's life, // and it pays __@i1b $500,000__
list plain
- @i2 Mina and Eli both own shares of Grizzly Inc.
- @i3 She buys it from the company for __@i3b $40,000__
- @i4 She pays __@i4b $20,000__ more in premiums
--- @tax
# When Eli dies, __@ti2=yellow most of it is income__
bridge h=340 $
- @j1 (start) She gets | __@j1b 500000__
- @j2 What she // paid for it | __@j2b -40000__
- @j3 Her // premiums | __@j3b -20000__
- @j4 (total) Income | ((@j4b=black 440000))
text @j5 This is __@j5b the transfer-for-value rule__
--- @safe
# Some new owners __@ti3 are safe__
list ticks
- @k1 __@k1b Eli himself__
- @k2 __@k2b A partner of Eli's__, or their partnership
- @k3 __@k3b A corporation__ where Eli is a shareholder or an officer
- @k6 Somebody who gets it __@k6b as a gift__, and pays nothing
text @k4 Another shareholder, like Mina, __@k4b=yellow isn't on the list__
text @k5 So she should __@k5b* buy a new policy__ instead
```

Now for a trap that business owners fall into. It starts when somebody [ti1] buys a policy that's already there. [i2] Mina and Eli both own shares of Grizzly Inc. [i1] The company has a policy on Eli's life, and it pays [i1b] $500,000. [i3] Mina buys it from the company for [i3b] $40,000, so that she'd have the cash to buy Eli's shares when he dies. [i4] After that, she pays [i4b] $20,000 in premiums. [tax] Then Eli dies. [j1] [j1b] $500,000 comes in. Is it free of tax? No, because she bought the policy. She can only take off [j2] [j2b] what she paid for it, [j3] and [j3b] her premiums. [j4] The other [j4b] $440,000 [ti2] is income. [j5] It's called [j5b] the transfer-for-value rule. [safe] Some new owners [ti3] are safe. If the policy goes to one of them, the money still comes with no tax. [k1] One is [k1b] Eli himself. [k2] Another is [k2b] a partner of his, or their partnership. [k3] And the last is [k3b] a corporation where he's a shareholder or an officer. [k6] And if the policy is [k6b] a gift, there's no sale, so the rule doesn't apply. [k4] But another shareholder, like Mina, [k4b] isn't on the list. [k5] She'd have been better off [k5b] buying a new policy on Eli.

## When you can't work (work)

```screen
# A disability policy __@ti1 replaces part of your pay__
text @l0 Often 50% to 70% of it, __@l0b after a waiting period__
buckets h=190
- @l1 ![doctor] __@l1+0.2 Your own job__
  - @l2 It pays if you can't do // __@l2b the job that you had__
  - @l3 It __@l3b costs more__
- @l4 ![desk] __@l4+0.2 Any job__
  - @l5 It pays only if you can't do // __@l5b=yellow any job that fits you__
  - @l6 It __@l6b costs less__
--- @who
# __@ti2 Who paid the premiums__ decides the tax
stack max=50000 Mina gets $50,000
- @m1 gray 30000 __@m1b $30,000: taxed__ ;; Grizzly Inc. paid 60% of the premiums
- @m2 green 20000 __@m2b $20,000: no tax__ ;; She paid 40%
text @m3 Her 40% came from money __@m3b* that had been taxed__
--- @trap
# What if her part __@ti3=yellow was never taxed__?
stack max=50000 Mina gets $50,000
- @n1 gray 50000 __@n1b=yellow $50,000: all taxed__ ;; It counts as if Grizzly Inc. had paid 100%
list plain
- @n2 She paid from her salary, __@n2b=yellow before tax__
- @n3 The company's plan for that is called __@n3b a cafeteria plan__
--- @better
# Pay a little tax now, and __@ti4 none later__
[left 38]
image scale 1:1 w=440
[right]
list ticks
- @n4 She pays her part __@n4b after tax__
- @n5 Grizzly Inc. adds its part __@n5b to her taxable pay__
- @n6 Then the whole $50,000 __@n6b* is free of tax__
```

What if Mina is hurt, and can't work? A disability policy [ti1] replaces part of her pay, [l0] often 50% to 70%, [l0b] after a waiting period. But read what it covers. [l1] Some policies look at your own job. [l2] They pay if you can't do [l2b] the job that you had, like a surgeon who hurts a hand. [l3] Those [l3b] cost more. [l4] Others look at any job. [l5] They pay only if you can't do [l5b] any job that fits you, [l6] so they [l6b] cost less. [who] Is the money taxed? Look at [ti2] who paid the premiums. Say that Mina gets $50,000 from a plan at work. [m1] Grizzly paid 60% of the premiums, and she wasn't taxed on that. So 60% of the money, [m1b] $30,000, is taxed now. [m2] She paid the other 40% herself, [m3] from money [m3b] that had been taxed. So [m2b] $20,000 is free. [trap] But what if her part [ti3] was never taxed? [n2] Many companies let you pay premiums from your salary [n2b] before tax. [n3] That's called [n3b] a cafeteria plan. Then her 40% counts as if the company had paid it, [n1] and [n1b] all $50,000 is taxed. [better] So it can be better to pay [ti4] a little tax now. [n4] Mina pays her part [n4b] after tax. [n5] Grizzly adds its part [n5b] to her taxable pay, so she pays some tax on that, too. [n6] And then, if she's ever hurt, [n6b] the whole $50,000 is free.

## When you need daily help (care)

```screen
# Long-term care insurance pays __@ti1 for daily help__
[left 38]
image elder-bears 1:1 w=450
[right]
big @o0 Otto is 64. One day, he may // need __@o0b help every day__
list plain
- @o1 It pays for a nursing home, or __@o1b help at home__
- @o2 Medicare __@o2b=yellow mostly doesn't pay__ for that
- @o3 The money is __@o3b mostly free of tax__, // up to a daily limit, or the real cost
--- @otto
# Otto can __@ti2 deduct some of his premiums__
table Otto is 64, and his income is $80,000 | Amount
- @p1 His premiums are $6,000, but the limit at 64 is | __@p1b $4,960__
- @p2 His other medical bills | __@p2b 3,040__
- @p3 (total) His medical expenses | __@p3b $8,000__
- @p4 7.5% of his income | __@p4b (6,000)__
- @p5 (total) What he can deduct, if he itemizes | ((@p5b $2,000))
--- @self
# What if Otto __@ti3 works for himself__?
table | He is retired | He is self-employed
- @p6 Is there a limit for his age? | __@p6a Yes__ | __@p6b Yes__
- @p7 Does he take off 7.5%? | __@p7a Yes__ | __@p7b* No__
- @p8 Does he have to itemize? | __@p8a Yes__ | __@p8b* No__
- @p9 (total) What he can deduct | ((@p9a=black $2,000)) | ((@p9b $4,960))
```

The third risk is a long one. [o0] Otto is 64, and when he's older, he may need [o0b] help every day. [o1] Long-term care insurance [ti1] pays for a nursing home, or for [o1b] help at home. [o2] Many people think that Medicare covers that, but it [o2b] mostly doesn't. [o3] The money that comes is [o3b] mostly free of tax, up to a daily limit, or up to the real cost of the care. [otto] And this time, there's [ti2] a deduction. The premiums count as a medical expense, but only up to a limit that depends on your age. [p1] Otto pays $6,000 a year. At 64, the limit for 2026 is [p1b] $4,960, so the rest doesn't count. [p2] Add [p2b] $3,040 of other medical bills, [p3] and he has [p3b] $8,000. [p4] Then take off 7.5% of his income, as with any medical expense. That's [p4b] $6,000. [p5] It leaves [p5b] $2,000, if he itemizes. [self] That's for somebody who's retired, or has a job. What if Otto [ti3] works for himself? [p6] [p6a] [p6b] The limit for his age is the same. [p7] But he doesn't [p7a] take off 7.5%, [p7b] because it's part of his own health insurance. [p8] [p8a] And he doesn't have to itemize, [p8b] either. [p9] So instead of [p9a] $2,000, he deducts [p9b] the whole $4,960.

## When somebody sues you (umbrella)

```screen
# An umbrella policy __@ti1 sits on top of the others__
stack @q0 max=1400000 Mina caused a car crash, and owes $1,400,000
- @q1 gray 300000 __@q1b $300,000__ ;; Her car insurance
- @q2 green 1100000 __@q2b $1,100,000__ ;; The umbrella policy
list plain
- @q3 It sits on her car and her home insurance, and __@q3b=yellow replaces neither__
- @q4 The premiums are personal, so they are __@q4b=yellow never deductible__
--- @gap
# What if her car insurance __@ti2=yellow is too small__?
bridge h=300 $
- @s0 (start) She // owes | __@s0b 1400000__
- @s1 Car // insurance | __@s1b -100000__
- @s3 The // umbrella | __@s3b -1100000__
- @s2 (total) She pays // herself | ((@s2b=black 200000))
list plain
- @s4 The umbrella starts only __@s4b at $300,000__, as she agreed
- @s5 So check __@s5b* the limits under the umbrella__ first
```

The last risk is a lawsuit. An umbrella policy [ti1] sits on top of the insurance that you already have. [q0] Say that Mina causes a car crash, and she owes $1,400,000. [q1] Her car insurance pays first, up to its limit of [q1b] $300,000. [q2] And the umbrella policy pays the other [q2b] $1,100,000. Without it, she'd lose her savings, and maybe part of her future pay. [q3] It sits on top of both her car and her home insurance, and it [q3b] doesn't replace either one. [q4] And the premiums are a personal expense, so they're [q4b] never deductible. [gap] There's one thing to check. The umbrella policy told Mina [s4] how much car insurance to have, and it starts only above that, [s4b] at $300,000. What if she wanted to save money, [ti2] and cut her car insurance to $100,000? [s0] She still owes [s0b] $1,400,000. [s1] The car insurance pays [s1b] $100,000. [s3] The umbrella still pays [s3b] $1,100,000. [s2] And the last [s2b] $200,000 comes out of her own pocket. [s5] So always check [s5b] the limits under the umbrella.

## All four on one screen (recap)

```screen
# __@ti1 Deduct it now__, or get it tax-free later?
table | Deduct what you pay? | Is the money taxed?
- @t1 Life insurance | __@t1b No__ | __@t1c* No, unless the policy was bought__
- @t2 Disability | __@t2b No__ | __@t2c* Only what untaxed money paid for__
- @t3 Long-term care | __@t3b* Yes, up to a limit__ | __@t3c Mostly not__
- @t4 Umbrella | __@t4b No__ | __@t4c It pays the person who sued__
--- @watch
# And four things __@ti2 to watch for__
recap
- @u1 :gauge: Paid too fast | @u1b The growth __@u1c* comes out first__
- @u2 :arrow-right-left: Sold to a co-owner | @u2b Most of the money __@u2c* is income__
- @u4 :receipt: Premiums before tax | @u4b The disability money __@u4c* is taxed__
- @u3 :umbrella: An umbrella | @u3b It __@u3c* leaves a gap__ if the others are too small
```

So let's go back to our two questions. Can you [ti1] deduct what you pay, and is the money taxed? [t1] For life insurance, [t1b] there's no deduction. The money [t1c] isn't taxed, unless somebody bought the policy. [t2] For disability insurance, there's [t2b] no deduction for what you pay. And you're taxed [t2c] only on the part that was paid for with untaxed money. [t3] Long-term care is the one [t3b] with a deduction, up to a limit, and the money is [t3c] mostly free. [t4] And for an umbrella policy, [t4b] there's none. The money [t4c] goes to the person who sued. [watch] And there are four things [ti2] to watch for. [u1] If a life insurance policy is paid for too fast, [u1b] the growth [u1c] comes out first. [u2] If it's sold to a co-owner, [u2b] most of the money [u2c] is income. [u4] If disability premiums are paid before tax, [u4b] the money [u4c] is taxed later. [u3] And if the car or home insurance is too small, [u3b] the umbrella [u3c] leaves a gap.

## Where to go next (outro)

[links] So when you look at somebody's insurance, don't stop at how much it pays. Ask who owns it, and who paid for it, and with what money. [next] In the next video, we turn to companies. Marisol puts her land into a new one, and she gets stock, some cash, and no more mortgage. We'll see how much of her gain is taxed today. [date] Keep a calculator nearby.
