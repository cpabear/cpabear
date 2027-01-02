---
number: 4.10
title: Annuities, rollovers, // and early withdrawals
subtitle: Getting money out of retirement accounts without extra tax
bear: piggy
voice: Brendon
spoken: shine
links: Personal Financial Planning: the chapter, its practice questions, and a simulation
---

## The check that came up short (hook)

```screen
# Where did ((@ti1=black $16,000)) of Ben's money go?
[left 38]
image worried 1:1 w=450 | @mi Ben
[right]
big @a1 He left a job with // __@a1b $80,000__ in its 401(k)
list plain
- @a2 He wants it __@a2b in an IRA__
- @a3 The check says ((@a3b $64,000))
- @a4 The rest __@a4b=yellow went to the IRS__
--- @two
# When money comes out, ask __@ti2 two questions__
[left 38]
image early-door-with-exceptions 1:1 w=440
[right]
list numbers
- @q1 How much of it __@q1b is income__?
- @q2 Is there __@q2b=yellow an extra 10%__ for taking it early?
```

[mi] Ben just left his job, and [a1] there's [a1b] $80,000 in his old 401(k). [a2] He wants to move it [a2b] to an IRA, so he asks the plan to pay him. [a3] The check comes, and it says [a3b] $64,000. [ti1] So where did the other $16,000 go? [a4] [a4b] To the IRS, because he moved the money the wrong way. [two] Whenever money comes out of a retirement account, there are [ti2] two questions. [q1] How much of it [q1b] is income? [q2] And is there [q2b] an extra 10%, because it came out early? [title] In this video, we'll move Ben's money [move] the right way, and see [oneper] why you can't do it too often. Then we'll look at [early] the extra 10%, [who] who gets out of it, [trap] and a trap at age 55. After that, we'll turn to annuities: [annuity] the monthly payments, [cash] and what happens if you cash one in.

## Two ways to move the money (move)

```screen
# The money can move __@ti1 in two ways__
buckets h=230
- @b1 ![bank] __@b1+0.2 Straight to the IRA__
  - @b2 Nothing is __@b2b held back__
  - @b3 It is called __@b3b* a direct rollover__
- @b4 ![check] __@b4+0.2 To Ben first__
  - @b5 The plan must hold back __@b5b=yellow 20%__
  - @b6 He has __@b6b=yellow 60 days__ to put it in an IRA
--- @short
# Ben still has to put in __@ti2 all $80,000__
stack max=80000 His 401(k): $80,000
- @c1 green 64000 __@c1b $64,000__ ;; The check to Ben
- @c2 gray 16000 __@c2b=yellow $16,000__ ;; Sent to the IRS
list plain
- @c3 For the tax, __@c3b all of it was paid to him__
- @c4 So he needs __@c4b $16,000 from somewhere else__
--- @three
# Ben is 51. What he puts in __@ti3 decides the tax__
table He puts in | Income | Extra 10%
- @d1 __@d1a $64,000__, the check | ((@d1b $16,000)) | ((@d1c=black $1,600))
- @d2 __@d2a $70,000__, with some savings | ((@d2b $10,000)) | ((@d2c=black $1,000))
- @d3 __@d3a $80,000__, with $16,000 of savings | ((@d3b $0)) | $0
text @d4 The $16,000 isn't lost: __@d4b it counts as tax that he already paid__
--- @better
# So let the plan __@ti4 send it straight there__
[left 42]
image retirement-rollover-pipe 1:1 w=480
[right]
big @e1 From the old account // __@e1b right into the new one__
list plain
- @e2 No 20%, and __@e2b no 60 days__ to worry about
- @e3 He needs __@e3b no other money__
```

There are [ti1] two ways to move the money. [b1] The plan can send it straight to the IRA. [b2] Then nothing is [b2b] held back, and there's no tax. [b3] That's called [b3b] a direct rollover. [b4] Or the plan can pay Ben first. [b5] Then it has to hold back [b5b] 20% for the IRS. [b6] And he has [b6b] 60 days to put the money in an IRA. [short] That's what Ben did. [c1] He got [c1b] $64,000, [c2] and [c2b] $16,000 went to the IRS. [c3] But for the tax, [c3b] all $80,000 was paid to him. So that's how much [ti2] has to go into the IRA. [c4] And that means he has to find [c4b] $16,000 somewhere else. [three] Ben is 51. Let's see [ti3] what happens with three different amounts. [d1] If he puts in [d1a] only the check, the other [d1b] $16,000 is income. He's also too young to take it, so there's an extra 10%, [d1c] $1,600. [d2] If he adds some savings, and puts in [d2a] $70,000, then [d2b] $10,000 is income, and the extra is [d2c] $1,000. [d3] And if he puts in [d3a] the whole $80,000, [d3b] nothing is taxed. [d4] The $16,000 isn't lost, either. [d4b] It counts as tax that he's already paid, so he may get it back with his return. [better] But it's a lot easier to have the plan [ti4] send it straight there. [e1] The money goes from the old account [e1b] right into the new one. [e2] There's no 20%, [e2b] and no deadline. [e3] And he doesn't need [e3b] any other money.

## Only one a year, between IRAs (oneper)

```screen
# From IRA to IRA, __@ti1=yellow only one every 12 months__
timeline 0..18 pad=100
- @f1 3 w=400 March ;; __@f1b The first one__: fine
- @f2 10 w=400 October ;; __@f2b=yellow Too soon__
- @f3 15 w=400 March ;; __@f3b He can do it again__
- @f4 span green 3..15 12 months
list plain
- @f5 The money is __@f5b paid to him__, and he puts it in an IRA in 60 days
- @f6 All of his IRAs __@f6b=yellow count as one__
--- @free
# These moves __@ti2 don't count__
[left 38]
image open-gate 1:1 w=430
[right]
list ticks
- @g1 Straight from __@g1b one IRA to another__
- @g2 From __@g2b a 401(k)__ to an IRA
- @g3 From a traditional IRA __@g3b to a Roth IRA__
```

The 60 days also work between two IRAs. [f5] The money is [f5b] paid to you, and within 60 days, you put it in another one. But you can do that [ti1] only once every 12 months. [f1] Say that Ben does it [f1b] in March. That's fine. [f2] In October, he does it again. That's [f2b] too soon, so the second one is income, and it can't stay in the IRA. [f4] He has to wait 12 months, [f3] until [f3b] the next March. [f6] And using a different IRA doesn't help, because all of his IRAs [f6b] count as one. [free] But some moves [ti2] don't count, and he can make as many as he likes. [g1] Money that goes straight from [g1b] one IRA to another doesn't count, because it's never paid to him. [g2] Money that comes from [g2b] a 401(k) doesn't, either. [g3] And neither does a move [g3b] from a traditional IRA to a Roth.

## The extra 10% (early)

```screen
# Taking it early can mean __@ti1=yellow two bills__
buckets h=210
- @h1 ![receipts] __@h1+0.2 The income tax__
  - @h2 On whatever __@h2b wasn't taxed before__
  - @h3 __@h3b Nothing cancels this one__
- @h4 ![hourglass] __@h4+0.2 The extra 10%__
  - @h7 It is called __@h7b the 10% additional tax__
  - @h5 Only __@h5b before age 59½__
  - @h6 __@h6b* An exception can cancel it__
--- @uses
# Ben takes __@ti2 $35,000__ out of his IRA at 51
table What he pays for | Income | Extra 10%
- @i1 His daughter's college | $12,000 | __@i1b None__
- @i2 His first home | 10,000 | __@i2b None__
- @i3 A used car | 13,000 | ((@i3b=black $1,300))
- @i4 (total) Total | ((@i4b $35,000)) | ((@i4c=black $1,300))
text @i5 An exception covers __@i5b only the money that is used for it__
```

Now let's look at taking money out early, and keeping it. That can mean [ti1] two bills. [h1] One is the income tax, [h2] on whatever [h2b] hasn't been taxed before. [h3] And [h3b] nothing cancels that one. [h4] The other is the extra 10%, [h7] or as the law calls it, [h7b] the 10% additional tax. [h5] You only pay it [h5b] before age {59½|59 and a half}, [h6] and if you have a good enough reason, [h6b] an exception cancels it. [uses] Here's an example. At 51, Ben takes [ti2] $35,000 out of a traditional IRA, and none of it was ever taxed. [i1] $12,000 pays for his daughter's college. That's an exception, so there's [i1b] no extra 10%. [i2] $10,000 goes to buy his first home. That's [i2b] an exception, too. [i3] The last $13,000 buys a used car. There's no exception for a car, so the extra is [i3b] $1,300. [i4] All [i4b] $35,000 is still income, and on top of that, he pays [i4c] the $1,300. [i5] So an exception covers [i5b] only the money that's used for it.

## Who gets out of it (who)

```screen
# Some exceptions work for __@ti1 both kinds of account__
cards h=230
- @j1 ![medicine] __@j1+0.2 Death or disability__
- @j2 ![hospital] __@j2+0.2 Big medical bills__
- @j3 ![childcare] __@j3+0.2 A new child__ ;; Up to $5,000
- @j4 ![calendar] __@j4+0.2 Equal payments__ ;; For years
--- @only
# Others work for __@ti2=yellow only one of them__
buckets h=230
- @k1 ![piggybank] __@k1+0.2 Only an IRA__
  - @k2 __@k2b College__
  - @k3 A first home, __@k3b up to $10,000 in a lifetime__
  - @k4 __@k4b Health insurance__ while out of work
- @k5 ![office] __@k5+0.2 Only a 401(k)__
  - @k6 __@k6b* Leaving the job at 55 or later__
  - @k7 A share for an ex-spouse, // __@k7b by court order__
--- @med
# Medical bills: only __@ti3 the part above 7.5%__
table Ben's income is $80,000 | Amount
- @l1 Medical bills that he paid himself | $11,000
- @l2 7.5% of his income | __@l2b (6,000)__
- @l3 (total) Free of the extra 10% | ((@l3b $5,000))
text @l4 He gets it even if he __@l4b doesn't itemize__
--- @equal
# Equal payments: once he starts, __@ti4=yellow he has to go on__
[left 38]
image calendar 1:1 w=440
[right]
big @m1 About the same amount every year, // based on __@m1b how long he may live__
list plain
- @m0 The law says __@m0b substantially equal periodic payments__
- @m2 For at least 5 years, __@m2b and until 59½__
- @m3 If he stops too soon, the 10% // __@m3b=yellow comes back for every year__
```

So who gets out of the extra 10%? Some exceptions work for [ti1] an IRA and a 401(k) alike. [j1] Death, or a serious disability. [j2] Big medical bills. [j3] A new child, by birth or adoption, up to $5,000. [j4] And equal payments that go on for years. [only] Others work for [ti2] only one of them, and the exam likes to mix them up. [k1] With an IRA, there's an exception [k2] for [k2b] college costs. [k3] There's one for a first home, [k3b] up to $10,000 in your whole life. [k4] And there's one for [k4b] health insurance while you're out of work. [k5] With a 401(k), there's one [k6] for [k6b] leaving the job at 55 or later. [k7] And there's one for money that [k7b] a court gives to an ex-husband or ex-wife. [med] Two of these need some numbers. Medical bills count [ti3] only above 7.5% of your adjusted gross income. [l1] Say that Ben paid $11,000 in bills, and his income is $80,000. [l2] Take off 7.5% of that, which is [l2b] $6,000. [l3] So [l3b] $5,000 is free of the extra 10%, [l4] even if [l4b] he doesn't itemize. [equal] And what about equal payments? [m1] Ben takes out about the same amount every year, based on [m1b] how long he's expected to live. [m0] The law calls these [m0b] substantially equal periodic payments. [m2] And [ti4] he has to go on for at least 5 years, [m2b] and until he's {59½|59 and a half}. [m3] If he stops too soon, the extra 10% [m3b] comes back for all of those years.

## The trap at 55 (trap)

```screen
# Owen needs $40,000 __@ti1 at age 56__
buckets h=230
- @n1 ![office] __@n1+0.2 Leave it in the 401(k)__
  - @n2 He left that job __@n2b at 55 or later__
  - @n3 The extra 10%: ((@n3b $0))
- @n4 ![piggybank] __@n4+0.2 Roll it to an IRA first__
  - @n5 An IRA __@n5b=yellow has no such rule__
  - @n6 The extra 10%: ((@n6b=black $4,000))
--- @rule
# When does leaving at 55 __@ti2 save you the 10%__?
[left 38]
image leaving 1:1 w=450
[right]
list plain
- @o1 You leave __@o1b in the year you turn 55__, or later
- @o2 The money is in __@o2b the plan of that job__
- @o3 A SEP and a SIMPLE IRA __@o3b=yellow are IRAs__, // so this rule never helps them
```

That rule for leaving at 55 hides a trap. Owen leaves his job [ti1] at 56, and he needs $40,000 now. [n1] If he leaves the money in the 401(k), and takes the $40,000 from there, [n2] he left that job [n2b] at 55 or later, [n3] so the extra is [n3b] zero. [n4] But say that he rolls it all to an IRA first, because somebody told him that's the safe thing to do. [n5] An IRA [n5b] has no rule like that. [n6] Now the same $40,000 costs him [n6b] $4,000 more. [rule] So when does leaving at 55 [ti2] save you the 10%? [o1] You have to leave [o1b] in the year that you turn 55, or later. [o2] The money has to be in [o2b] the plan of the job that you left. [o3] And a {SEP|sep} and a {SIMPLE|simple} IRA [o3b] are IRAs, so it never helps them.

## Nora's monthly payments (annuity)

```screen
# An annuity pays you back __@ti1 over the years__
[left 38]
image retired 1:1 w=450 | @mn Nora
[right]
big @p1 Nora is 75. She paid an insurance // company __@p1b $90,000__
list plain
- @p2 That money had __@p2b been taxed already__
- @p3 She gets __@p3b $1,000 a month__ for life
--- @ratio
# How much of each payment __@ti2 is her own money__?
stack max=150000 What she is expected to get: $150,000
- @s1 green 90000 __@s1b $90,000__ ;; What she paid
- @s2 gray 60000 __@s2b $60,000__ ;; Growth
text @s3 At 75, an IRS table gives her 12½ more years: __@s3b 150 payments__
eq @s4 $90,000 ÷ $150,000 | @s5 = ((@s5+0.3 60%))
text @s6 This is __@s6b* the exclusion ratio__
--- @split
# So every payment __@ti3 is split__
stack max=1000 One payment of $1,000
- @t1 green 600 __@t1b $600__ ;; Her own money: no tax
- @t2 gray 400 __@t2b $400__ ;; Income
list plain
- @t3 In a year, that is __@t3b $7,200 free, and $4,800 of income__
- @t4 After 150 payments, she has __@t4b all $90,000 back__
- @t5 From then on, __@t5b=yellow the whole $1,000 is income__
- @t6 If she dies sooner, the rest __@t6b is deducted on her last return__
```

Now for annuities. You pay an insurance company, and it pays you back [ti1] over the years, often for life. [mn] Nora has one. [p1] She's 75, and she paid [p1b] $90,000 for it. [p2] She bought it outside any retirement plan, with money that had [p2b] been taxed already. That's called a nonqualified annuity. [p3] It pays her [p3b] $1,000 a month for the rest of her life. [ratio] Part of each payment [ti2] is her own money coming back, and that part isn't taxed again. So how much is it? [s3] At 75, an IRS table expects 12 and a half more years. That's [s3b] 150 payments, or $150,000. [s1] She paid [s1b] $90,000 of it, [s2] and [s2b] $60,000 is growth. [s4] Divide $90,000 by $150,000, [s5] and it's 60%. [s6] That's called [s6b] the exclusion ratio. [split] So every $1,000 [ti3] is split. [t1] [t1b] $600 is her own, with no tax, [t2] and [t2b] $400 is income. [t3] In a full year, [t3b] $7,200 is free, and $4,800 is income. [t4] After 150 payments, she's had [t4b] all $90,000 back. [t5] If she lives longer, the payments go on, but [t5b] the whole $1,000 is income. [t6] And if she dies sooner, the part that she never got back [t6b] is deducted on her last tax return.

## Cashing an annuity in (cash)

```screen
# Before the payments start, __@ti1=yellow growth comes out first__
stack max=75000 Ben's annuity is worth $75,000
- @u1 green 25000 __@u1b $25,000__ ;; Growth
- @u2 gray 50000 __@u2b $50,000__ ;; What he paid
table He takes out $30,000 | Amount
- @u3 Income | ((@u3b $25,000))
- @u4 His own money, no tax | __@u4b 5,000__
- @u5 Extra 10%, at age 51 | ((@u5b=black $2,500))
--- @order
# So whose money __@ti2 comes out first__?
[left 38]
image which-jar-first 1:1 w=450
[right]
table The account | What comes out first
- @v1 An annuity, cashed in | __@v1b=yellow The growth__
- @v2 A Roth IRA | __@v2b* Your own money__
- @v3 A 529 plan | __@v3b A share of each__
--- @inside
# An annuity inside an IRA __@ti3=yellow adds little__
[left 38]
image safe 1:1 w=430
[right]
big @w1 An IRA __@w1b already puts the tax off__
list plain
- @w2 The annuity adds __@w2b=yellow insurance charges__
- @w3 And there may be a fee __@w3b=yellow for leaving early__
```

What if you don't wait for the payments? Ben has an annuity, too. [u2] He paid [u2b] $50,000 for it, and it's worth $75,000, [u1] so [u1b] $25,000 is growth. He takes out $30,000. With an annuity, [ti1] the growth comes out first. [u3] So [u3b] $25,000 is income, [u4] and only [u4b] $5,000 is his own money. [u5] He's 51, so there's an extra 10% of the $25,000, which is [u5b] $2,500. [order] That's a good thing to compare. Whose money [ti2] comes out first? [v1] When you cash in an annuity, it's [v1b] the growth. [v2] In a Roth IRA, it's [v2b] your own money. [v3] And from a 529 plan for college, you get [v3b] a share of each. [inside] One last thing. Somebody may want to sell you an annuity [ti3] inside your IRA. [w1] But an IRA [w1b] already puts the tax off. [w2] So the annuity mostly adds [w2b] insurance charges, [w3] and maybe a fee [w3b] if you leave it early.

## The whole thing on one screen (recap)

```screen
# Getting money out __@ti1 without extra tax__
recap
- @r1 :arrow-right: Leaving a job | @r1b __@r1c* Send it straight__, or 20% is held back
- @r2 :calendar: From IRA to IRA | @r2b Paid to you: __@r2c* once every 12 months__
- @r3 :hourglass: Before 59½ | @r3b __@r3c* An extra 10%__, unless there is an exception
- @r4 :door-open: Leaving at 55 | @r4b __@r4c* Only the 401(k)__, never an IRA
- @r5 :wallet: Annuity payments | @r5b __@r5c* Split__, until your own money is back
- @r6 :banknote: Annuity cashed in | @r6b __@r6c* Growth first__
```

Here's how to get money out [ti1] without extra tax. [r1] When you leave a job, [r1b] have the plan [r1c] send it straight to the IRA, or 20% is held back. [r2] Between IRAs, [r2b] if the money is paid to you first, [r2c] it's once every 12 months. [r3] Before {59½|59 and a half}, [r3b] there's [r3c] an extra 10%, unless you have an exception. [r4] Leaving at 55 [r4b] saves you only [r4c] in the 401(k). [r5] An annuity's payments [r5b] are [r5c] split, until you have your own money back. [r6] And if you cash it in, [r6b] the [r6c] growth comes out first.

## Where to go next (outro)

[links] So when somebody wants to move a retirement account, ask how old they are, and where the check is going. [next] In the next video, we'll look at four kinds of insurance. We'll see when the money from a policy is free of tax, and how people lose that. [date] Nice work getting through this one.
