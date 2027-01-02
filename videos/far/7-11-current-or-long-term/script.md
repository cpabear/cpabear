---
number: 7.11
title: Current or long-term?
subtitle: Refinancing, covenants, demand notes, and what is due this year
bear: lantern
voice: Reece
spoken: shine
strip: Yearly payments | Refinancing | Covenant | Demand note
links: Current Liabilities: the chapter, practice questions, and simulations
---

## When does it have to pay? (hook)

```screen
# A balance sheet sorts debts by __@ti1 when they are due__
buckets h=230
- @c1 ![calendar] __@c1b* Current__
  - @c1c Due __@c1d within one year__
- @c2 ![loan] __@c2b* Long-term__, or __@c2e noncurrent__
  - @c2c Due __@c2d later than that__
text @c3 If the operating cycle is longer than a year, __@c3b use the cycle__
--- @wy
# One big debt can __@wy0 change the picture__
[left 38]
image bank 1:1 w=460
[right]
list plain
- @y1 A bank asks if a company can pay __@y1b this year's bills__
- @y2 So it compares current assets with __@y2b current liabilities__
- @y3 Move one debt, and the answer __@y3b=yellow can change__
--- @su
# The due date __@su0=yellow does not always decide__
buckets h=230
- @u1 ![note-swap] __@u1b Due next month__
  - @u1c It can still be __@u1d* long-term__
- @u2 ![call-loan] __@u2b Due in five years__
  - @u2c It can still be __@u2d=yellow current__
```

When does a company have to pay its debts? A balance sheet [ti1] sorts them by that question. [c1] [c1b] Current debt is due [c1c] [c1d] within one year. [c2] [c2b] Long-term debt, also called [c2e] noncurrent, is due [c2c] [c2d] later than that. [c3] A few businesses take longer than a year to turn what they buy back into cash. That's the operating cycle, and they [c3b] use it in place of the year. [wy] Why does this matter? [y1] A bank wants to know if a company can pay [y1b] this year's bills. [y2] So it compares current assets with [y2b] current liabilities. [y3] Move [wy0] one big debt from one group to the other, and the answer [y3b] can change. [su] And here's the surprise. The due date [su0] doesn't always decide. [u1] A debt that's due [u1b] next month [u1c] can be [u1d] long-term, [u2] and one that's due [u2b] in five years [u2c] can be [u2d] current. [title] In this video, we'll sort one company's [five] five debts. We'll take [portion] the part that's due this year, [refi] a note that gets replaced, [agree] and one with only a bank's promise behind it. Then comes [covenant] a loan with a broken rule, [demand] and one that can be called any day. Last, we'll see [sheet] the balance sheet.

## Five debts to sort (five)

```screen
# Kodiak Hotels Corp. __@a0 runs mountain hotels__
[left 38]
image mountain-hotel 1:1 w=500
[right]
list plain
- @a1 Its year ended on __@a1b December 31, Year 2__
- @a2 Its statements go out on __@a2b* March 15, Year 3__
- @a3 What happens in between __@a3b can still matter__
--- @li
# It owes $2,200,000, __@li0 in five pieces__
table The debt | Amount | Due
- @d1 Term loan | $400,000 | @d1b __@d1b+0.2 Four yearly payments__
- @d2 Bank note | 500,000 | @d2b __@d2b+0.2 February 20, Year 3__
- @d3 Second note | 400,000 | @d3b __@d3b+0.2 April 1, Year 3__
- @d4 Mortgage | 600,000 | @d4b __@d4b+0.2 Year 7__
- @d5 Demand note | 300,000 | @d5b __@d5b+0.2 Any day__
```

Kodiak Hotels [a0] runs hotels in the mountains. [a1] Its year ended on [a1b] December 31, Year 2. [a2] Its statements go out on [a2b] March 15, Year 3. [a3] Keep that date in mind, because what happens in between [a3b] can still matter. [li] It owes $2,200,000, [li0] in five pieces. [d1] There's a term loan of $400,000, [d1b] with one payment a year for four years. [d2] There's a bank note of $500,000, [d2b] due in February, [d3] and a second note of $400,000, [d3b] due in April. [d4] There's a mortgage of $600,000, [d4b] due in Year 7. [d5] And there's a demand note of $300,000, [d5b] which the lender can ask for on any day.

## The part that is due this year (portion)

```screen
strip 1
# The term loan goes __@p0 in two places__
stack max=400000 Term loan: $400,000
- @p1 green 100000 __@p1b* $100,000__ ;; Due June 30, Year 3: // current
- @p2 gray 300000 __@p2b $300,000__ ;; Due in Years 4, 5, and 6: // long-term
text @p3 The first part is called __@p3b* the current portion of long-term debt__
--- @in
# Interest has __@in0 a line of its own__
eq @i1 $400,000 | @i2 × 8% | @i2b × 6/12 | @i3 = ((@i3+0.3 $16,000))
list plain
- @i4 The last payment was on June 30, so six months are owed
- @i5 It is __@i5b* interest payable__, a current liability
- @i6 It is __@i6b=yellow not__ part of the current portion
--- @eq
strip done 1 @e4 $100,000
# Some payments __@eq0 have interest inside__
stack max=30000 One payment next year: $30,000
- @e1 green 24000 __@e1b* $24,000__ ;; Principal: current today
- @e2 (hatch) 6000 __@e2b $6,000__ ;; Interest for next year
text @e3 Next year's interest __@e3b=yellow is not owed yet__
```

Start with the term loan, which goes [p0] in two places. [p1] The $100,000 that's due next June [p1b] is current. [p2] The other three payments come later, so [p2b] $300,000 is long-term. [p3] On the balance sheet, the first part is called [p3b] the current portion of long-term debt. [in] The loan also has interest, and that gets [in0] a line of its own. [i1] Take $400,000, [i2] at 8%, [i2b] for half a year. [i4] It's half a year because Kodiak last paid on June 30. [i3] That's $16,000. [i5] It's current, too, but it goes in [i5b] interest payable, [i6] and [i6b] not in the current portion of the debt. [eq] What about a loan where every payment is the same, with [eq0] the interest inside? Say that next year's payment is $30,000. [e1] If [e1b] $24,000 of it pays back principal, only that is the current portion. [e2] The other [e2b] $6,000 is next year's interest, [e3] and the company [e3b] doesn't owe that yet. [e4] So for Kodiak's term loan, the current portion is just $100,000.

## Replaced before the statements go out (refi)

```screen
strip 2
# A short-term note can __@r0* move to long-term__
[left 38]
image note-swap 1:1 w=470
[right]
big @r1 If the company will __@r1b refinance__ it
list plain
- @r2 __@r2b* Intent__: it really means to do that
- @r3 __@r3b* Ability__: it shows that it can
- @r4 Both __@r4b before the statements go out__
--- @tl
# Kodiak Hotels Corp. __@tl0 borrows first, and then pays__
timeline pad=0 0..4
- @t1 0.4 w=360 __@t1b December 31__ ;; It owes $500,000
- @t2 1.5 ^ w=360 __@t2b February 10__ ;; It sells five-year bonds: __@t2c $300,000__
- @t3 2.3 w=420 __@t3b February 20__ ;; It pays the note, with __@t3c $200,000__ of its own
- @t4 3.6 ^ w=360 __@t4b March 15__ ;; The statements go out
--- @sp
# Only the part that __@sp0 the bonds replaced__ can move
stack max=500000 The bank note: $500,000
- @s1 gray 300000 __@s1b* $300,000__ ;; Paid with the bonds: long-term
- @s2 green 200000 __@s2b $200,000__ ;; Paid with cash: current
--- @wr
# What if it __@wr0=yellow pays first__?
stack max=500000 It pays with cash on February 20, and borrows on February 25
- @w1 green 500000 __@w1b=yellow $500,000__ ;; All of it is current
text @w2 Current assets paid the note, __@w2b and the bonds replaced nothing__
```

Next, the bank note. It's due in February, so it looks current. But a short-term debt [r0] can move to long-term [r1] if the company will [r1b] refinance it. That means paying it with new long-term debt. [r2] It needs [r2b] the intent, so it really means to do that. [r3] And it needs [r3b] the ability, so it shows that it can. [r4] And it has to show both [r4b] before the statements go out. [tl] Here's what Kodiak did. [t1] On [t1b] December 31, it owed $500,000. [t2] On [t2b] February 10, it sold five-year bonds for [t2c] $300,000. [t3] On [t3b] February 20, [tl0] it paid the note, with that money and [t3c] $200,000 of its own cash. [t4] And all of that was before [t4b] March 15. [sp] So how much moves? Only the part that [sp0] the bonds replaced. [s1] That's [s1b] $300,000, and it's long-term. [s2] The [s2b] $200,000 that came from cash is still current. [wr] Now turn the two dates around. What if Kodiak [wr0] pays the whole note from cash, and sells the bonds five days later? [w1] Then all [w1b] $500,000 is current. [w2] Cash paid the note, [w2b] so the bonds didn't replace anything.

## With only a bank's promise (agree)

```screen
strip 2
# The second note has __@g0 nothing new to pay it yet__
[left 38]
image contract 1:1 w=460
[right]
list plain
- @g1 $400,000, due __@g1b April 1, Year 3__
- @g2 In February, a bank signs __@g2b a three-year credit line__
- @g3 Kodiak Hotels Corp. __@g3b has not used it__ by March 15
- @g4 A signed agreement can also __@g4b* show the ability__
--- @te
# The agreement has to __@te0 pass three tests__
cards h=230
- @h1 ![calendar] __@h1b It lasts__ ;; __@h1c More than one year__
- @h2 ![contract] __@h2b It holds__ ;; The bank can cancel only // for __@h2c a broken rule__
- @h3 ![banker] __@h3b It is real__ ;; No rule is broken, // __@h3c and it has the money__
--- @lo
# Count only on __@lo0* the lowest amount__
text @k0 The line is for __@k0b 80% of the receivables__, and those go up and down
table April to December, Year 3 | Receivables | It can borrow
- @k1 Highest | $500,000 | $400,000
- @k2 Lowest | @k2b $350,000 | @k2c ((@k2d $280,000))
--- @sq
strip done 2 @m3 $320,000
# So $280,000 __@sq0 moves to long-term__
stack max=400000 The second note: $400,000
- @m1 gray 280000 __@m1b* $280,000__ ;; The line can pay this: long-term
- @m2 green 120000 __@m2b $120,000__ ;; The rest: current
text @m3 Current, from both notes: $200,000 + $120,000 = __@m3b $320,000__
```

The second note is different, because there's [g0] nothing new to pay it with yet. [g1] It's $400,000, and it's due on [g1b] April 1. [g2] In February, a bank signs [g2b] a three-year credit line, so Kodiak can borrow when it needs to. [g3] By March 15, it [g3b] hasn't used it. [g4] But a signed agreement can also [g4b] show the ability to refinance, [te] if it passes [te0] three tests. [h1] First, [h1b] it lasts [h1c] more than one year from the balance sheet date. [h2] Second, [h2b] it holds. The bank can't cancel it just because it has a bad feeling. It can cancel only if Kodiak [h2c] breaks a rule that anybody can measure. [h3] Third, [h3b] it's real. Kodiak hasn't broken any of its rules, and the bank [h3c] has the money to lend. This one passes. [lo] So does the whole $400,000 move? [k0] Not here. The line is for [k0b] 80% of Kodiak's receivables, and those go up and down. [k1] At their highest, it could borrow $400,000. [k2] But at their lowest, they'll be [k2b] $350,000, [k2c] and 80% of that is [k2d] $280,000. [lo0] You can count only on the lowest amount. [sq] So $280,000 [sq0] moves. [m1] [m1b] That part is long-term, [m2] and the other [m2b] $120,000 is current. [m3] With the $200,000 from the first note, that's [m3b] $320,000 of current debt.

## When the company breaks a rule (covenant)

```screen
strip 3
# A covenant is __@v0 a rule in the loan__
[left 38]
image bank-loan-on-the-building 1:1 w=480
[right]
list plain
- @v1 The mortgage: __@v1b $600,000__, due in Year 7
- @v2 The rule: keep __@v2b $250,000__ in the bank
- @v3 On December 31, it had __@v3b=yellow $210,000__
- @v4 Now the lender can ask for __@v4b all of it__
- @v5 So all $600,000 would be __@v5b=yellow current__
--- @ou
# There are __@ou0 two ways out__
buckets h=230
- @x1 ![letter] __@x1b* A waiver__
  - @x1c The lender gives up its right
  - @x1d For __@x1e more than one year__ from December 31
- @x2 ![hourglass] __@x2b* A grace period__
  - @x2c The loan gives time to fix it
  - @x2d And it will __@x2e probably be fixed__
--- @en
strip done 3 @n4 None
# Look at __@en0 when the waiver ends__
timeline pad=0 0..16
- @n1 0 w=340 __@n1b December 31, Year 2__ ;; The balance sheet
- @n2 9 w=340 October 1, Year 3 ;; __@n2b=yellow Too short: current__
- @n3 12 ^ w=340 __@n3b December 31, Year 3__ ;; One year later
- @n4 15 w=340 March 31, Year 4 ;; __@n4b* Long enough: long-term__
--- @nx
# Will it __@nx0 keep the rule__ next year?
buckets h=230
- @j1 ![piggybank] It probably __@j1b* will__
  - @j1c With the waiver: __@j1d* long-term__
- @j2 ![short-month-loan] It probably __@j2b=yellow won't__
  - @j2c Even with the waiver: __@j2d=yellow current__
--- @la
# What if it broke the rule __@la0 in February__?
[left 38]
image weigh-dates 1:1 w=460
[right]
list plain
- @o1 On December 31, it __@o1b had not broken anything__
- @o2 So the mortgage __@o2b* stays long-term__
- @o3 And __@o3b a note__ tells readers what happened
```

Now the mortgage. It's due in Year 7, so it looks long-term. But it has a covenant, which is [v0] a rule in the loan. [v1] Kodiak owes [v1b] $600,000, [v2] and it promised to keep [v2b] $250,000 in the bank. [v3] On December 31, it had only [v3b] $210,000. [v4] Now the lender can ask for [v4b] all of the money, right away. [v5] And if it can do that, the whole loan [v5b] is current, even if Kodiak never missed a payment. [ou] There are [ou0] two ways out. [x1] One is [x1b] a waiver. [x1c] The lender gives up its right to ask for the money, before the statements go out, [x1d] and for [x1e] more than one year from the balance sheet date. [x2] The other is [x2b] a grace period. [x2c] The loan gives Kodiak time to fix the problem, [x2d] and it [x2e] probably will. [en] Kodiak got a waiver. So look at [en0] when it ends. [n1] Count from [n1b] December 31, Year 2. [n2] If it ended on October 1, that's [n2b] too short, and the loan would be current. [n3] It has to go past [n3b] December 31, Year 3. [n4] Kodiak's runs until March 31, Year 4, so it's [n4b] long enough, and that looks good for the mortgage. [nx] But there's one more check. The lender will measure Kodiak's cash again every quarter. Will Kodiak [nx0] keep the rule next year? [j1] If it probably [j1b] will, [j1c] the waiver is enough, and the mortgage is [j1d] long-term. That's Kodiak. [j2] But if it probably [j2b] won't, [j2c] then the loan is [j2d] current, even with the waiver. [la] And what if it had broken the rule [la0] in February instead? [o1] On December 31, it [o1b] hadn't broken anything. [o2] So the mortgage [o2b] stays long-term, [o3] and [o3b] a note tells readers what happened.

## Any day the lender likes (demand)

```screen
strip 4
strip done 4 @l4 $300,000
# A demand note __@q0=yellow is always current__
[left 38]
image call-loan 1:1 w=480
[right]
list plain
- @q1 The lender can ask for the __@q1b $300,000__ on any day
- @q2 It says that it __@q2b won't ask this year__
- @q3 But Kodiak Hotels Corp. __@q3b=yellow could not say no__
- @l4 So all $300,000 is __@l4b=yellow current__
--- @sb
# A __@l00* subjective acceleration clause__ is softer
text @l0 The lender can ask for the money after a __@l0b "material adverse change"__, __@l0c in its opinion__
table Will the lender use it? | The debt | A note?
- @l1 Remote | @l1b Long-term | @l1c No
- @l2 Reasonably possible | @l2b Long-term | @l2c __@l2d* Yes__
- @l3 Probable | @l3b __@l3c=yellow Current__ | @l3d __@l3e* Yes__
```

The last one is the demand note, and it's the easiest. A demand note [q0] is always current. [q1] The lender can ask for the [q1b] $300,000 on any day. [q2] It even says that it [q2b] won't ask this year. [q3] That doesn't change anything, because if it did ask, Kodiak [q3b] couldn't say no. [l4] So all $300,000 is [l4b] current. [sb] Don't mix that up with a softer clause that many long-term loans have. [l00] It's called a subjective acceleration clause. [l0] The lender can ask for the money after [l0b] a material adverse change, which means that, [l0c] in its opinion, things got much worse for the company. Here, you ask how likely the lender is to use it. [l1] If the chance is remote, [l1b] the debt stays long-term, [l1c] and you don't even need a note. [l2] If it's reasonably possible, [l2b] it stays long-term, [l2c] but [l2d] a note explains the clause. [l3] And if it's probable, [l3b] the debt [l3c] is current, [l3d] [l3e] with a note.

## Where each part lands (sheet)

```screen
strip off
# Current debt __@b0 comes to $720,000__
statement Kodiak Hotels Corp. ;; December 31, Year 2 | Current | Long-term
- @b1 Term loan | $100,000 | @b1b $300,000
- @b2 Bank note | 200,000 | @b2b 300,000
- @b3 Second note | 120,000 | @b3b 280,000
- @b4 Mortgage | @b4a - | @b4b 600,000
- @b5 Demand note | 300,000 | @b5b -
- @b6 (double) Total debt | ((@b6b $720,000)) | @b6c ((@b6d=black $1,480,000))
--- @cu
# What if the waiver had been __@cu0=yellow too short__?
columns h=340 $
- (legend) @cu gray Current assets
- (legend) @cu green Current liabilities
- @f1 With the long waiver | 1120000 | ((@f1b=black 800000))
- @f2 With the short one | 1120000 | ((@f2b 1400000))
text @f3 The current ratio goes from __@f3b 1.4__ to __@f3c=yellow 0.8__, and the debt __@f3d is the same__
```

Here's [b0] where each part lands. [b1] The term loan has $100,000 in current, [b1b] and $300,000 in long-term. [b2] The bank note has $200,000, [b2b] and $300,000. [b3] The second note has $120,000, [b3b] and $280,000. [b4] The mortgage [b4a] [b4b] is all long-term, [b5] and the demand note is all current. [b5b] [b6] So the current debt is [b6b] $720,000, [b6c] and the long-term debt is [b6d] $1,480,000. [cu] Now see what that waiver was worth. What if it had been [cu0] too short? Kodiak has current assets of $1,120,000. [f1] With its interest and its other bills, its current liabilities are [f1b] $800,000. [f2] With the short waiver, the mortgage jumps into that group, and they're [f2b] $1,400,000. [f3] The current ratio, which is one divided by the other, falls from [f3b] 1.4 [f3c] to 0.8. Kodiak owes [f3d] exactly the same amount, but now it looks as if it can't pay this year's bills.

## On one screen (recap)

```screen
# Current or long-term?
recap
- @re1 :calendar: Yearly payments | @re1b __@re1c* Next year's principal__ is current
- @re2 :arrow-left-right: Refinancing | @re2b Show that you can, __@re2c* before the statements go out__
- @re3 :handshake: A credit line | @re3b Count on __@re3c* the lowest amount__
- @re4 :shield-alert: A broken covenant | @re4b Current, without __@re4c* a waiver of more than a year__
- @re5 :bell-ring: A demand note | @re5b __@re5c=yellow* Always current__
```

Here it all is on one screen. [re1] With yearly payments, [re1b] [re1c] next year's principal is current. [re2] If you refinance a short-term debt, [re2b] show that you can [re2c] before the statements go out. [re3] With a credit line that goes up and down, [re3b] count on [re3c] the lowest amount. [re4] A broken covenant [re4b] makes the whole loan current, unless there's a grace period, or [re4c] a waiver of more than a year. [re5] And a demand note [re5b] is [re5c] always current.

## Where to go next (outro)

[links] So for each debt, ask who decides when it's paid, and what was signed before the statements went out. [next] In the next video, we'll start on long-term debt with the tool that it all needs: present value. [date] Bring your calculator.
