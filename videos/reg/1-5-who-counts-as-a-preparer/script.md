---
number: 1.5
title: Who counts // as a preparer
subtitle: One return, and everyone who worked on it
bear: calculator
voice: Rob
spoken: shine
links: Ethics and Responsibilities in Tax Practice: the chapter and its practice questions
---

## Returns that the lawyer never saw (hook)

```screen
# Who is a tax return __@ti1 preparer__?
cards h=270
- @a1 ![signs-report] __@a1w The one who signs__ ;; Always
- @a2 ![team] __@a2w Everyone else who helped__ ;; It depends // on __@a3* what they did__
--- @go
# A lawyer prepared returns for __@ti2 three partnerships__
[left 38]
image copied-number 1:1 w=480
[right]
list plain
- @g1 Each partner got __@g1w a slip__ from the partnership
- @g2 They copied __@g2w one number__ // onto their own return
- @g3 The IRS penalized the lawyer // for __@g3w=yellow the partners' returns__
--- @cu
# Can you prepare a return that you "__@ti3=line never saw or touched__"?
[left 38]
image courthouse 1:1 w=460
[right]
big @y1 The court said __@y1w* yes__
list plain
- @y2 The number __@y2w was the lawyer's work__
- @y3 A partner __@y3w could not easily check it__
small Goulding v. United States, // federal appeals court in Chicago, 1992
```

When you're paid to work on somebody's tax return, are you its [ti1] preparer? The answer decides which penalties can reach you. [a1] The person [a1w] who signs always is. [a2] For [a2w] everyone else, it depends on [a3] what they did. [go] Here's how far it can go. A lawyer prepared the returns of [ti2] three partnerships. [g1] Each partner got [g1w] a slip with their share, [g2] and copied [g2w] one number from it onto their own return. [g3] And the IRS penalized the lawyer for [g3w] the partners' returns. [cu] The lawyer argued that you can't prepare returns that you, quote, [ti3] "never saw or touched." [y1] In 1992, an appeals court [y1w] said you can. [y2] That one number [y2w] was the lawyer's work, [y3] and a partner [y3w] couldn't easily check it. [title] In this video, we'll take one return that a lot of people worked on. [firm size] We'll sort the people inside the firm, and a consultant, [deal] then a lawyer, [outside favor ghost] and some harder cases. And then, [missed inside] we'll work out what each one owes.

## The two people at the firm (firm)

```screen
# Judith's return, __@ti1 for 2026__
[left 46]
image client-visit 4:3 w=620 | @ju Judith | @fy Faye
[right]
big @j1 Judith owns __@j1w a bicycle shop__
list plain
- @j2 Her adjusted gross income: // ((@j2w $300,000))
- @j3 __@j3w Faye's firm__ prepares // her return
--- @fa
# Faye makes __@ti2 the final decisions__
cards h=270
- @f1 ![preparer] __@f1w Faye__, a partner ;; Reviews it all, // and signs it
- @f2 ![anton] __@f2w Anton__, on her staff ;; Prepares the whole // Schedule C
text @f3 Anton spent __@f3w twice as many hours__ on it
--- @wh
# Who is __@ti3 the signing preparer__?
table Who | Why | So
- @w1 Faye | __@w1w Responsible__ for all of it | __@w1x* Signing__
- @w2 Anton | __@w2w A large part__: $900,000 of sales | __@w2x* Nonsigning__
text @w3 The hours __@w3w=yellow do not matter__
--- @aw
# What if Faye __@ti4 is away__?
[left 40]
image magnifier 1:1 w=460
[right]
list plain
- @aw1 Another preparer __@aw1w may sign__ in her place
- @aw2 But first, they have to // __@aw2w* review the whole return__
```

[ju] Judith owns [j1] [j1w] a bicycle shop. [j2] On her return [ti1] for 2026, her adjusted gross income is [j2w] $300,000. [j3] She pays an accounting firm to prepare it, [fy] and [j3w] Faye is a partner there. [fa] [f1] [f1w] Faye reviews the whole return, makes [ti2] the final decisions, and signs it. [f2] But [f2w] Anton, on her staff, prepared all of Schedule C, the form for the shop. [f3] He spent [f3w] twice as many hours on the return as Faye did. [wh] So which of them is [ti3] the signing preparer? [w1] It's Faye, because she's [w1w] responsible for the whole return. [w1x] [w3] The hours [w3w] don't matter. [w2] Anton doesn't sign, but the shop had $900,000 of sales, so his part is [w2w] a large part of the return. That makes him a preparer too, [w2x] a nonsigning one. [aw] And what if Faye [ti4] is away when it's ready? [aw1] Then another preparer [aw1w] may sign, [aw2] but only after they [aw2w] review how the whole return was prepared.

## A consultant with one number, then two (size)

```screen
# A consultant works out __@ti1 one deduction__
[left 40]
image consultant 1:1 w=460
[right]
list plain
- @c1 The shop's __@c1w depreciation__: ((@c1x=black $50,000))
- @c2 Is that __@c2w a substantial portion__ // of the return?
--- @tt
# When is it __@ti2 too small to count__?
list numbers
- @t1 Under __@t1w* $10,000__
- @t2 Or under __@t2w* $400,000__, and also // under __@t2x* 20%__ of adjusted gross income
--- @on
# With one item, the consultant __@ti3 is safe__
eq @o1 $50,000 | @o2 ÷ $300,000 | @o3 = ((@o3w 16.7%))
stack @o4+0.2 max=60000 The limit: 20% of $300,000, or __@o4w $60,000__
- @o4+0.4 green 50000 $50,000 ;; The depreciation
- @o4+0.8 gray 10000 $10,000 ;; Room left
--- @tw
# What if there is __@ti4 a second item__?
stack @s1+0.2 max=100000 The consultant's work
- @s1 gray 50000 $50,000 ;; Depreciation
- @s2 green 20000 $20,000 ;; Retirement plan
eq @s3 $70,000 | @s4 ÷ $300,000 | @s5 = ((@s5w 23.3%))
text @s6 Over 20%, so __@s6w=yellow* no longer safe__
--- @sg
# The test does not protect __@ti5 the person who signs__
[left 40]
image tax-return 1:1 w=460
[right]
list plain
- @p1 Faye signs a student's return // with __@p1w $6,000__ of income
- @p2 She is __@p2w* still its preparer__
```

Next, [ti1] a consultant from outside the firm. [c1] The consultant worked out the shop's [c1w] depreciation, [c1x] $50,000, and nothing else. [c2] Is that [c2w] a substantial portion of the return? [tt] For somebody who doesn't sign, an item is [ti2] too small to count [t1] if it's under [t1w] $10,000. [t2] Or if it's under [t2w] $400,000, and also under [t2x] 20% of adjusted gross income. [on] [o1] So take $50,000, [o2] and divide it by $300,000. [o3] That's [o3w] 16.7%. [o4] The limit here is [o4w] $60,000, so the consultant's [ti3] safe, and isn't a preparer. [tw] Now let's add [ti4] a second item. [s1] The same consultant [s2] also worked out a $20,000 deduction for a retirement plan. You add the items together. [s3] That's $70,000, [s4] and divided by $300,000, [s5] it's [s5w] 23.3%. [s6] So the consultant's [s6w] no longer safe, and now it depends on how much of Judith's tax rests on those two numbers. [sg] But this test never protects [ti5] the one who signs. [p1] If Faye signs a student's return with [p1w] $6,000 on it, [p2] she's [p2w] still its preparer.

## Before the deal, and after it (deal)

```screen
# Judith ends __@ti1 her lease__ early
[left 40]
image lawyer 1:1 w=460
[right]
list plain
- @l1 She pays her landlord ((@l1w=black $75,000))
- @l2 That is __@l2w 25%__ of her income, // so it is not too small
- @l3 A lawyer spent __@l3w 40 hours__ // on the tax side, before she signed
--- @bf
# Does planning __@ti2 make you a preparer__?
timeline 0..100 pad=4
- @b1 60 __@b1w She signs__ ;; The deal is done
- @b2 span gray 0..60 Before: it does not count
- @b3 span green 60..100 After: __@b3w it counts__
text @b4 Before the deal, it is __@b4w* tax planning__
--- @ho
# Two answers for __@ti3 one lawyer__
table Hours afterward | Share of all the hours | A preparer?
- @h1 __@h1w 1__ | 1 of 41, or __@h1x 2.4%__ | __@h1y=yellow* No__
- @h2 __@h2w 10__ | 10 of 50, or __@h2x 20%__ | __@h2y* Yes, nonsigning__
text @h3 __@h3w Under 5%__ does not count
--- @ey
# Is a door __@ti4 a movable partition__?
logo ey
[left 40]
image door-tag 1:1 w=480
[right]
list plain
- @v5 The firm sold studies that looked for // __@v5w equipment in new buildings__
- @v6 Equipment earned __@v6w a tax credit__
- @v7 The IRS said that doors became // "__@v7w=line movable partitions-wood__"
--- @eq
# Can advice make a firm __@ti5 a preparer__?
logo ey
[left 40]
image office 1:1 w=460
[right]
list plain
- @v8 The firm: we only __@v8w give advice__
- @v9 The court: it __@v9w* can__, if the advice // leads straight to an entry
- @v0 So look at it __@v0w return by return__
small United States v. Ernst & Whinney, // federal appeals court in Atlanta, 1984
```

What about advice? Judith ended [ti1] her shop's lease early, [l1] and paid her landlord [l1w] $75,000. [l2] That's [l2w] 25% of her income, so it's too big for the test we just saw. And a lot of her tax depends on it. [l3] A lawyer from another firm spent [l3w] 40 hours on the tax side of it, before she signed. [bf] Does that make the lawyer [ti2] a preparer? [b2] Not by itself. [b1] Until [b1w] she signs, there's nothing to report. [b4] It's [b4w] tax planning. [b3] What counts is advice [b3w] after the deal, about what goes on the return. [ho] So let's look at [ti3] two endings. [h1] In the first, Judith calls with one more question, and it takes [h1w] an hour. That's 1 hour of 41, [h1x] or 2.4%. [h3] And anything [h3w] under 5% doesn't count. [h1y] So the lawyer isn't a preparer. [h2] In the second, the lawyer spends [h2w] 10 hours working out how much she can deduct this year. That's 10 hours of 50, [h2x] or 20%. [h2y] Now the lawyer's a nonsigning preparer. [ey] A big accounting firm had this fight in the 1980s. Ernst & Whinney, now part of {EY|E Y}, sold studies [v5] that looked for [v5w] equipment in new buildings, [v6] because equipment earned [v6w] a tax credit. [v7] The IRS said that [ti4] a door had become, quote, a [v7w] "movable partition." [eq] And it said that the firm was [ti5] a preparer. [v8] The firm said that it only [v8w] gave advice. [v9] In 1984, the court said that advice [v9w] can be enough, if it leads straight to an entry on a return. [v0] But you have to look at it [v0w] return by return, so it sent the case back.

## Paid for their work, but not preparers (outside)

```screen
# None of these __@ti1 is a preparer__
cards h=230
- @k1 ![typing] __@k1w A clerk__ ;; Types it in
- @k2 ![computer-box] __@k2w Software__ ;; Adds it up
- @k3 ![bookkeeper] __@k3w A bookkeeper__ ;; On her payroll
- @k4 ![estate] __@k4w An executor__ ;; For an estate
--- @ch
# One fact can __@ti2 change the answer__
table Who | A preparer, if
- @m1 The clerk | __@m1w* Decides__ what is deductible
- @m2 The bookkeeper | Is paid for __@m2w* somebody else's__ return
- @m3 The executor | Not the executor, but __@m3w* the CPA they hire__
--- @pp
# What does the payroll company __@ti3 get paid for__?
[left 40]
image pay-stubs 1:1 w=460
[right]
list plain
- @q1 It __@q1w sends in__ the shop's payroll returns: // not a preparer
- @q2 It also __@q2w tells Judith who is an employee__, // and who is a contractor: __@q2x* a preparer__
```

A lot of people get paid for work on a return, and [ti1] still aren't preparers. [k1] There's [k1w] a clerk in another office, who types in the forms. [k2] There's [k2w] the software, which does the arithmetic. Their help is mechanical. [k3] There's Judith's [k3w] bookkeeper, who's on the shop's own payroll. [k4] And there's [k4w] an executor, who does the return for an estate. [ch] But one fact can [ti2] change the answer. [m1] If the clerk [m1w] decides what's deductible, that's not typing any more. [m2] If the bookkeeper is paid to do [m2w] somebody else's return, they're a preparer of that one. [m3] The executor isn't one, but [m3w] the CPA they hire is. [pp] Or take the company that [ti3] runs the shop's payroll. [q1] If it only [q1w] sends in the payroll returns, it isn't a preparer. [q2] But if it's also paid to tell Judith [q2w] which workers are employees and which are contractors, [q2x] it's a preparer of those returns.

## A fence, and a jar of honey (favor)

```screen
# Judith does __@ti1 her neighbor's return__
cards h=300
- @n1 ![fence-swap] __@n1w They agreed__ on it first ;; He paints her fence. // __@n2* She is a preparer__
- @n3 ![honey-thanks] __@n3w Nobody agreed__ on anything ;; He brings honey. // __@n4=yellow* She is not__
```

Now Judith does a return herself, for [ti1] her neighbor. [n1] They [n1w] agree that he'll paint her fence for it. That's pay, even without money, [n2] so she's a preparer. [n3] But say they [n3w] never agreed on anything, and afterward he brings her a jar of honey. [n4] That's a thank-you, so she isn't.

## Nobody signed it (ghost)

```screen
# A tax business in San Antonio __@ti1 signed nothing__
[left 40]
image ghost-return 1:1 w=500
[right]
list plain
- @x1 ((@x1w 61)) false returns, from 2016 to 2021
- @x2 They showed __@x2w=yellow business losses__ // that were not real
- @x3 The clients __@x3w did not know__
--- @gh
# The IRS calls that __@ti2 a ghost preparer__
[left 40]
image judge 1:1 w=480
[right]
list plain
- @x4 January 2026: __@x4w 24 months__ in prison // and a $150,000 fine, for the false returns
- @x5 __@hd Hiding__ does not help: whoever is // responsible __@x5w* is the signing preparer__
- @x6 __@x6w Signed, or not__
small IRS Criminal Investigation, January 8, 2026
```

And what if nobody signs? A former IRS employee ran a tax business in San Antonio, and [ti1] signed nothing. [x1] They prepared [x1w] 61 false returns. [x2] The returns showed [x2w] business losses that weren't real, [x3] and the clients [x3w] didn't know. [gh] The IRS calls that [ti2] a ghost preparer, because it looks as if the clients did their own returns. [x4] In January 2026, the sentence was [x4w] 24 months in prison, and a $150,000 fine. That was for the false returns. [x5] But [hd] hiding doesn't change who the preparer is. If you're responsible for the whole return, [x5w] you're the signing preparer, [x6] [x6w] signed or not.

## The steps they missed (missed)

```screen
# Which steps are __@ti1 only for the signer__?
table The step | Signing | Nonsigning
- @d1 Sign, with a PTIN | @d1a Yes | @d1b __@d1w=yellow No__
- @d2 Give a copy, and keep one | @d2a Signer or firm | @d2b __@d2w=yellow No__
- @d3 Never cash the client's refund check | @d3a Yes | @d3b __@d3w* Yes__
- @d4 Enough support for each position | @d4a Yes | @d4b __@d4w* Yes__
--- @mi
# What did __@ti2 each one miss__?
table On Judith's return | The penalty
- @e1 Faye left off __@e1w her PTIN__ | ((@e1x $65))
- @e2 Her firm never gave Judith __@e2w a copy__ | ((@e2x $65))
- @e3 Anton __@e3w did not sign__ | ((@e3x=black $0))
- @e4 The lawyer cashed __@e4w Judith's refund check__ | ((@e4x* $665))
small Amounts for returns filed in 2027
--- @gc
# What would __@ti3 a ghost__ owe?
[left 40]
image ghost-return 1:1 w=480
[right]
eq @i1 4 steps | @i2 × $65 | @i3 = ((@i3w $260))
eq @i4 100 returns | @i5 × $260 | @i6 = ((@i6w $26,000))
text @i7 And that is __@i7w* before any penalty__ // for what the returns say
```

So who had to do what? Some steps are [ti1] only for the signing preparer. [d1] They sign, and put their preparer number, or {PTIN|P tin}, on it. [d1a] [d1b] A nonsigning preparer [d1w] doesn't. [d2] Somebody also has to give the client a copy, and keep a copy or a list. [d2a] When the signer works for a firm, the firm holds that duty. [d2b] Either way, a nonsigning preparer [d2w] doesn't. [d3] But nobody may cash the client's refund check, [d3a] [d3b] [d3w] signer or not. [d4] And everybody needs [d4a] [d4b] [d4w] enough support for what goes on the return. [mi] Now, what did [ti2] each one miss, on Judith's return? [e1] Faye left off [e1w] her {PTIN|P tin}, [e1x] so she owes $65. [e2] Her firm never gave Judith [e2w] a copy. [e2x] That's $65 for the firm. [e3] Anton [e3w] didn't sign, [e3x] and he owes nothing, because that isn't his job. [e4] And in the second ending, the lawyer cashed [e4w] Judith's refund check. [e4x] That's $665. A question will give you these amounts. [gc] What about [ti3] a ghost? No signature, no preparer number, no copy for the client, and no copy kept. [i1] That's four steps, [i2] at $65 each, [i3] so it's [i3w] $260 for one return. [i4] For 100 returns, [i5] [i6] it's [i6w] $26,000. [i7] And that's [i7w] before any penalty for what the returns say.

## Who answers for the mistake? (inside)

```screen
# The $75,000 deduction was __@ti1 wrong__
[left 40]
image marked-return 1:1 w=460
[right]
list plain
- @r1 It had __@r1w no support__, // and nobody disclosed it
- @r2 Faye and the lawyer // __@r2w should have known__
- @r3 The penalty: $1,000, or __@r3w* half the pay__ // for that work, if that is more
--- @fi
# In one firm, __@ti2 only one person__ answers
fork
- @v2 Did somebody else there __@v2w really decide it__? | @v1 No > The one who signed
- @v3 (end) __@v3w* That person__, instead
text @v4 Never __@v4w=yellow* both of them__
--- @pa
# So what does __@ti3 each one owe__?
table Who | Half of the pay | Owes
- @u1 Faye | @u1a Half of $1,600 is __@u1w $800__ | ((@u1x* $1,000))
- @u2 Anton | @u2a __@u2w Faye__ answers for the firm | ((@u2x=black $0))
- @u3 The lawyer | @u3a 10 hours × $500 = $5,000, // and half is __@u3w $2,500__ | ((@u3x* $2,500))
text @u4 The 40 hours before the deal __@u4w=yellow do not count__
--- @fm
# When does __@ti4 the firm__ owe a penalty, too?
cards h=230
- @f5 ![boss] __@f5w Its managers knew__ ;; Or took part
- @f6 ![no-review] __@f6w Nobody checked__ ;; It had no // review steps
- @f7 ![locked-files] __@f7w It ignored its rules__ ;; On purpose, // or recklessly
```

One last question. The $75,000 deduction turned out to be [ti1] wrong. [r1] It had [r1w] no support, and nobody disclosed it. [r2] Both Faye and the lawyer [r2w] should've known. [r3] The penalty is $1,000, or [r3w] half of the pay for that work, if that's more. [fi] But inside one firm, [ti2] only one person answers for each position. [v2] So ask whether somebody else there [v2w] was really the one who decided it. [v1] If not, it's the one who signed. [v3] If so, it's [v3w] that person instead. [v4] It's [v4w] never both. [pa] So let's work out [ti3] each one. [u1] [u1a] Faye earned $1,600 for that part, and half is [u1w] $800. [u1x] So she owes $1,000. [u2] [u2a] Anton owes nothing, because [u2w] Faye answers for the firm. [u2x] [u3] The lawyer works for another firm, so that's separate. [u3a] 10 hours at $500 is $5,000, [u3w] [u3x] and half of that is $2,500. [u4] The 40 hours before the deal [u4w] don't count here, either. [fm] Can [ti4] the firm owe one, too? Only in three cases. [f5] [f5w] Its managers took part, or knew. [f6] It had [f6w] no reasonable way to check the work. [f7] Or it had one, and [f7w] ignored it.

## Everyone on one screen (recap)

```screen
# Who is a preparer?
recap
- @y1 :pen-line: Responsible for all of it | @y1 __@z1* Signing__, signed or not
- @y2 :puzzle: Did a large part | @y2 __@z2* Nonsigning__
- @y3 :calculator: Several small items | @y3 __@z3* Add them__, then test
- @y4 :clock: Advice before the deal | @y4 __@z4=yellow* Does not count__ by itself
- @y5 :keyboard: Typing, or a thank-you gift | @y5 __@z5=yellow* Neither__
- @y6 :users: Two people in one firm | @y6 __@z6* One__ of them answers
```

Here's everyone again. [y1] If you're responsible for the whole return, you're [z1] its signing preparer, signed or not. [y2] If you did a large part of it, you're [z2] a nonsigning one. [y3] With several small items, [z3] add them up first. [y4] Advice before the deal [z4] doesn't count by itself. [y5] Typing, or a favor with a thank-you gift, is [z5] neither. [y6] And when two people in one firm worked on the same position, only [z6] one of them answers for it.

## Where to go next (outro)

So for each person, ask what they decided, and when. [links] The full chapter is free on cpabear.com, with practice questions. [next] In the next video, we'll see who can take a CPA's license away, and it isn't the IRS. [date] See you there.
