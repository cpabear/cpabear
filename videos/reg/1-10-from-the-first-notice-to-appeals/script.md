---
number: 1.10
title: From the first notice // to Appeals
subtitle: Which IRS letter it is, how long you have, and when interest starts
bear: hourglass
voice: Brendon
spoken: shine
links: Federal Tax Procedures: the chapter and its practice questions
---

## Not every letter is an audit (hook)

```screen
# A letter from the IRS __@ti1 is not always an audit__
[left 38]
image mailbox 1:1 w=460
[right]
list plain
- @h1 It may say that you made // __@h1w a simple mistake__
- @h2 It may __@h2w ask for more tax__
- @h3 Each kind has __@h3w* its own deadline__
--- @mi
# In 2021, millions of letters __@ti2=yellow left out the deadline__
[left 38]
image envelope 1:1 w=460
[right]
big @m1 The letter: __@m1w we changed your tax__
list plain
- @m2 People had __@m2w 60 days__ to object
- @m3 About __@m3w 6.5 million letters__ did not say so
- @m4 Now, the law says that __@m4w* they have to__
small National Taxpayer Advocate, 2022 Purple Book
```

A letter from the IRS [ti1] isn't always about an audit. [h1] Some letters just say that you made [h1w] a simple mistake. [h2] Others [h2w] ask for more tax. [h3] And each kind comes with [h3w] its own deadline. [mi] In 2021, a lot of people [ti2] never heard about theirs. [m1] The IRS wrote to them and said, in short, [m1w] we changed your tax. [m2] By law, they had [m2w] 60 days to object. [m3] But about [m3w] six and a half million of those letters didn't say so. [m4] Congress has changed the law since then, [m4w] so now the letter has to tell you. [title] In this video, we'll follow Sam, and open his letters one by one. We'll see [match] what the IRS already knows about him, [math] one box that he left empty, [thirty] a letter after an audit, and [appeals] what IRS Appeals can do that an agent can't. He can [agree] sign, or he can [ninety] wait for the next letter. And then there's [underpay refund] interest, both ways.

## What the IRS already knows (match)

```screen
# Sam __@ti1 designs bicycles__
[left 40]
image bike-design 1:1 w=500
[right]
big @s1 He works __@s1w for himself__
list plain
- @s2 Two bicycle makers pay him every month
- @s3 In 2026, he also did __@s3w three small jobs__
--- @jo
# What did __@ti2 the small jobs__ pay?
table Who paid him | How much
- @j1 Bear Co. | __@j1w $1,500__
- @j2 Polar Inc. | __@j2w $6,500__
- @j3 A few cyclists, with a payment app | __@j3w $700__
--- @fo
# Who tells the IRS __@ti3 about a payment__?
buckets h=210
- @f1 ![office] A business
  - @f2 Sends Form 1099-NEC
  - @f3 If it pays you __@f3w $2,000 or more__
  - @f4 In 2027, $2,100
- @f5 ![card] A payment app
  - @f6 Sends Form 1099-K
  - @f7 If you get __@f7w over $20,000__
  - @f8 In __@f8w over 200 payments__
--- @se
# The IRS sees $6,500. __@ti4 Sam owes tax on all of it.__
stack max=8700 The three jobs: __@t4 $8,700__
- @t1 green 6500 __@t1w $6,500__ ;; The IRS gets a form
- @t2 gray 2200 __@t2w $2,200__ ;; No form
text @t5 No form __@t5w=yellow does not mean no tax__
```

This is Sam, and he [ti1] designs bicycles. [s1] He works [s1w] for himself. [s2] Two bicycle makers pay him every month, [s3] and in 2026, he also did [s3w] three small jobs. [jo] Here's what [ti2] those paid. [j1] Bear paid him [j1w] $1,500. [j2] Polar paid him [j2w] $6,500. [j3] And a few cyclists sent him [j3w] $700 with a payment app. [fo] The IRS has computers that check his return against the forms that other people send in. So who [ti3] sends in a form? [f1] A business does, [f2] on Form {1099-NEC|ten ninety-nine N E C}, [f3] if it pays you [f3w] $2,000 or more. [f4] For payments in 2027, it's $2,100. [f5] A payment app sends one, too, [f6] Form {1099-K|ten ninety-nine K}, [f7] but only if you get [f7w] over $20,000, [f8] in [f8w] over 200 payments. [se] So for these three jobs, [t1] the IRS sees [t1w] the $6,500 from Polar. [t2] It doesn't get a form for [t2w] the other $2,200. [t4] But [ti4] Sam owes tax on all $8,700. [t5] No form [t5w] doesn't mean no tax.

## One empty box (math)

```screen
# His daughter Nina __@ti1 is in college__
[left 38]
image student 1:1 w=460 | @ni Nina
[right]
list plain
- @n1 He claims an education credit: __@n1w $2,500__
- @n2 But he leaves __@n2w=yellow one box empty__
- @n3 It is for her __@n3w Social Security number__
--- @no
# The first letter is a __@ti2 math error notice__
[left 46]
doc Math error notice ;; May 3, 2027
- @d1 Your education credit | __@d1w $0__
- @d2 You owe | __@d2w $2,500__
[right]
big @d3 There is __@d3w no audit__
text @d4 He owes the tax __@d4w* right away__
--- @li
# It only works for __@ti3 plain mistakes__
cards h=210
- @l1 ![receipts] __@l1w Bad math__ ;; The numbers // do not add up
- @l2 ![form] __@l2w A number is missing__ ;; Like Nina's, // for a credit
- @l3 ![checklist] __@l3w New deductions__ ;; For seniors, tips, // and overtime
--- @si
# Sam has __@ti4 60 days__, until July 2
[left 40]
image thirty-day-election 1:1 w=500
[right]
big @a1 He asks the IRS to __@a1w* abate the tax__
list plain
- @a2 Abate means __@a2w take it off__
- @a3 If he asks in time, __@a3w the IRS has to do it__
--- @fk
# What if the IRS __@ti5 still wants the $2,500__?
fork
- @q1 Did Sam ask by July 2? | @q1n No > __@q1w=yellow The tax stays, with no Tax Court__
- @q2 Does the IRS still want the tax? | @q2n No > It is over
- @q3 (end) It has to send __@q3w a 90-day letter__
```

In May, the first letter comes. [ni] Sam has a daughter, Nina, who's [ti1] in college. [n1] On his return, he claimed an education credit of [n1w] $2,500 for her. [n2] But he left [n2w] one box empty, [n3] the one for her [n3w] Social Security number. [no] So what he gets is called [ti2] a math error notice. [d1] The IRS takes [d1w] the credit away, [d2] and wants [d2w] the $2,500. [d3] There's [d3w] no audit. [d4] It just fixes his return, and [d4w] he owes the tax right away. [li] It can't do that with everything, only with [ti3] plain mistakes that are on a list in the law. [l1] One is [l1w] bad math. [l2] Another is [l2w] a missing or wrong number for a credit, like Nina's. [l3] And it's the same for [l3w] some new deductions: for seniors, for tips, and for overtime pay. [si] So what can Sam do? He has [ti4] 60 days, until July 2. [a1] He asks the IRS to [a1w] abate the tax, [a2] which means [a2w] to take it off. [a3] If he asks in time, [a3w] the IRS has to do that. [fk] Is it over then? [ti5] Not always. [q1] If Sam doesn't ask in time, [q1n] [q1w] the tax stays, and he can't go to Tax Court. [q2] If he does ask, [q2n] the IRS may let it go. [q3] But if it still wants the tax, it has to take the long way, and [q3w] send him a 90-day letter, which lets him go to court.

## After an audit (thirty)

```screen
# Then an agent __@ti1 visits Sam's studio__
[left 38]
image audit 1:1 w=480
[right]
big @g1 The agent looks at __@g1w his return for 2025__
list plain
- @g2 And says that he owes __@g2w $24,000 more__
--- @le
# So he gets __@ti2 a 30-day letter__
[left 46]
doc The 30-day letter ;; To Sam
- @e1 Sent on | __@e1w June 1, 2027__
- @e2 The agent wants | __@e2w $24,000__
- @e3 Answer by | __@e3w* July 1__ (30 days)
[right]
big @e4 __@e4w It is not a bill__
text @e5 The IRS chose to add this step. // __@e5w The law does not require it.__
--- @ch
# Sam has __@ti3 three choices__
[left 38]
image discipline-choice 1:1 w=480
[right]
list numbers
- @c1 __@c1w Agree__, and sign a form
- @c2 __@c2w Go to IRS Appeals__
- @c3 __@c3w Do nothing__ ;; @c4 Then the next letter comes
```

The second letter is about something bigger. An agent [ti1] came to Sam's studio, [g1] and went through [g1w] his return for 2025. [g2] And the agent says that he owes [g2w] $24,000 more. [le] So now he gets [ti2] a 30-day letter. [e1] It's sent on [e1w] June 1, [e2] and it says what the agent wants, [e2w] the $24,000. [e3] Sam has [e3w] 30 days to ask for a meeting with IRS Appeals. [e4] Don't mix this one up with a bill. [e4w] It isn't one. [e5] And it's a step that the IRS added by itself. [e5w] The law doesn't require it. [ch] So Sam has [ti3] three choices. [c1] He can [c1w] agree, and sign a form. [c2] He can [c2w] go to Appeals. [c3] Or he can [c3w] do nothing, [c4] and then the next letter comes. Let's look at each one, starting with Appeals.

## What Appeals can do (appeals)

```screen
# Appeals __@ti1 did not do the audit__
[left 42]
image appeals-table 1:1 w=520
[right]
big @p1 The Independent Office of Appeals
list plain
- @p2 Part of the IRS, but __@p2w separate from the agents__
- @p3 A talk at a table, with __@p3w no judge__
- @p4 Sam can __@p4w bring his CPA__
--- @wh
# Why would Appeals __@ti2 take less__ than the agent?
buckets h=210
- @w1 ![audit] The agent
  - @w2 Follows the rule // __@w2w as the IRS reads it__
- @w3 ![courthouse] Appeals
  - @w4 Asks who would __@w4w win in court__
  - @w5 The __@w5w* hazards of litigation__
--- @ha
# Say that the IRS would win __@ti3 about half the time__
stack max=24000 The agent wanted $24,000
- @v1 green 12000 __@v1w $12,000__ ;; Sam might pay this
- @v2 gray 12000 __@v2w $12,000__ ;; The IRS might drop this
text @v3 The agent __@v3w=yellow cannot make that deal__. Appeals can.
```

Say that Sam thinks the agent is wrong. Then he asks for Appeals, [ti1] and somebody new looks at his case. [p1] Its full name is the Independent Office of Appeals. [p2] It's part of the IRS, but it's [p2w] separate from the people who do the audits. [p3] It's a talk at a table, with [p3w] no judge, [p4] and Sam can [p4w] bring his CPA. [wh] So why would Appeals ever [ti2] take less than the agent wants? [w1] Because the agent [w2] has to follow the rule [w2w] the way that the IRS reads it. [w3] But Appeals [w4] asks one more question. If this went to court, [w4w] who would win? [w5] That risk of losing has a name: [w5w] the hazards of litigation. [ha] Say that Appeals thinks the IRS would win [ti3] about half the time. [v1] Then Sam might settle for [v1w] $12,000, [v2] and the IRS might [v2w] drop the other half. [v3] The agent [v3w] can't make a deal like that, but Appeals can.

## What if he signs? (agree)

```screen
# If Sam agrees, __@ti1 he signs Form 870__
[left 46]
doc Form 870 ;; A waiver
- @b1 From | Sam
- @b2 He agrees to | __@b2w $24,000__
- @b3 He files it on | __@b3w June 15__
[right]
big @b4 It is __@b4w* a waiver__
text @b5 He gives up his right // __@b5w to get the 90-day letter first__
--- @th
# Signing it does __@ti2 three things__
cards h=210
- @k1 ![stamp] __@k1w Assessed now__ ;; It is officially // his debt
- @k2 ![courthouse] __@k2w=yellow No Tax Court__ ;; For this tax
- @k3 ![calendar] __@k3w A limit on interest__ ;; If the IRS is slow
--- @pa
# The IRS has __@ti3 30 days__ to send the bill
timeline 0..80 pad=70 h=430
- @u1 0 w=300 June 15 ;; __@u1w Sam files // Form 870__
- @u2 30 w=300 July 15 ;; __@u2w The 30 days // are over__
- @u3 68 w=300 August 22 ;; __@u3w The bill // is made__
- @u4 span green 30..68 __@u4w* No interest__
text @u5 If the bill is made by July 15, __@u5w=yellow there is no break at all__
```

Now say that Sam thinks the agent is right. Then [ti1] he signs Form {870|eight seventy}. [b1] It's from Sam, [b2] he agrees to [b2w] the $24,000, [b3] and he files it on [b3w] June 15. [b4] The form is [b4w] a waiver, which means that he gives up a right. [b5] Here, it's his right [b5w] to get a 90-day letter before the IRS can assess the tax. [th] So signing it [ti2] does three things. [k1] The IRS can [k1w] assess the tax now, which makes it officially his debt. [k2] Sam [k2w] can't take that tax to Tax Court any more. [k3] And third, it puts [k3w] a limit on his interest, if the IRS is slow. [pa] Here's how that works. [u1] Sam [u1w] files the form on June 15. The IRS has [ti3] 30 days to send him a bill, [u2] and [u2w] they end on July 15. [u3] But the IRS only [u3w] makes the bill on August 22. [u4] So there's [u4w] no interest from July 15 to August 22. [u5] And if the bill is made in time? [u5w] Then there's no break at all.

## What if nobody agrees? (ninety)

```screen
# With no deal, __@ti1 the 90-day letter__ comes
[left 46]
doc Notice of deficiency ;; To Sam
- @y1 Mailed on | __@y1w August 3__
- @y2 Tax still owed | __@y2w $24,000__
- @y3 Go to court by | __@y3w* November 1__ (90 days)
[right]
big @y4 __@y4w* The law requires this one__
text @y5 Without it, the IRS __@y5w cannot assess // the $24,000__
--- @al
# What if you __@ti2 do nothing__?
table The letter | You have | If you do nothing
- @o1 Math error notice | __@o1w 60 days__ | __@o1x=yellow You owe the tax__
- @o2 30-day letter | __@o2w 30 days__ | __@o2x* The next letter comes__
- @o3 90-day letter | __@o3w 90 days__ | __@o3x=yellow You owe the tax__
```

And if Sam and the IRS can't agree, not even at Appeals, [ti1] the 90-day letter comes. Its real name is a notice of deficiency. [y1] It's mailed on [y1w] August 3, [y2] and it's for [y2w] the same $24,000. [y3] Sam has 90 days to go to Tax Court, [y3w] until November 1, and the IRS can't give him more time. [y4] And [y4w] the law does require this one. [y5] If he didn't sign a waiver, the IRS [y5w] can't assess the tax without it. [al] So put the three letters together, and ask what happens if you [ti2] do nothing. [o1] With a math error notice, you have [o1w] 60 days, [o1x] and then you owe the tax. [o2] With a 30-day letter, you have [o2w] 30, [o2x] but then you just get the next letter. [o3] And with a 90-day letter, you have [o3w] 90, [o3x] and then you owe the tax.

## When you owe interest (underpay)

```screen
# For 2026, __@ti1 Sam's tax is $40,000__
stack max=40000 When he paid it
- @x1 green 38000 __@x1w $38,000__ ;; By April 15, 2027
- @x2 gray 2000 __@x2w $2,000__ ;; On October 1, with his return
text @x3 He asked for __@x3w more time to file__
--- @te
# More time to file __@ti2=yellow is not more time to pay__
timeline pad=70 3..10.5 h=430
- @z1 3.5 w=300 April 15 ;; __@z1w The tax is due__
- @z2 9 w=300 October 1 ;; __@z2w Sam pays // the last $2,000__
- @z3 span gray 3.5..9.5 He has until October 15 to file
- @z4 span green row=2 3.5..9 __@z4w* Interest on the $2,000__
--- @bo
# Does he owe __@ti3 a penalty, too__?
buckets h=200
- @i1 ![calendar] Penalty for paying late
  - @i2 __@i2w* None__
  - @i3 He paid __@i3w at least 90%__ by April 15, // and the rest with his return
- @i4 ![coins] Interest
  - @i5 __@i5w=yellow* Yes__
  - @i6 A good reason __@i6w never helps__
--- @ra
# Interest is __@ti4 the price of using money__
[left 36]
image coins 1:1 w=440
[right]
list plain
- @r1 A federal short-term rate, __@r1w plus 3 points__
- @r2 The rate can change __@r2w every quarter__
- @r3 Interest is compounded __@r3w every day__
- @r4 The IRS can drop it if its own worker // __@r4w caused an unreasonable delay__
```

Interest has a clock of its own, so let's see when it starts. Take Sam's next return, for 2026. [ti1] His tax is $40,000. [x1] By April 15, he's paid [x1w] $38,000 of it. [x2] He files on October 1, and pays [x2w] the last $2,000 then. [x3] That's fine, because he had asked for [x3w] more time to file. [te] But more time to file [ti2] isn't more time to pay. [z1] The tax [z1w] was due on April 15. [z3] The extension let him file until October 15, [z2] and he [z2w] paid on October 1. [z4] So he owes [z4w] interest on the $2,000, from April 15 to October 1. [bo] Does he owe [ti3] a penalty for paying late, too? [i1] [i2] In his case, [i2w] no. [i3] He'd paid [i3w] at least 90% by April 15, and the rest with his return, so the IRS assumes that he had a good reason. [i4] [i5] But he does [i5w] owe interest, [i6] because with interest, a good reason [i6w] never helps. [ra] That's because interest isn't a punishment. It's [ti4] the price of using somebody else's money. [r1] The rate is a federal short-term rate [r1w] plus three percentage points. [r2] It can change [r2w] every quarter, [r3] and interest is compounded [r3w] every day. [r4] The IRS can drop it, but only in rare cases, such as when one of its own workers [r4w] caused an unreasonable delay.

## When the IRS owes you interest (refund)

```screen
# On a refund, the IRS gets __@ti1 45 days for free__
[left 36]
image calendar 1:1 w=440
[right]
big @v1 No interest, if it pays you __@v1w in 45 days__
list plain
- @v2 Counted from __@v2w the due date__
- @v3 Or from __@v3w* the day that you file__, // if that is later
--- @gr
# Grizzly Inc. asks for $30,000 __@ti2 on October 1__
timeline pad=70 3..11.5 h=430
- @w1 3.5 w=300 April 15 ;; __@w1w The return // is due__
- @w2 9 w=300 October 1 ;; __@w2w Grizzly Inc. // files it__
- @w3 10.5 ^ w=300 November 15 ;; __@w3w The last day // for free__
- @w4 span green 9..10.5 __@w4w* 45 days__
--- @ca
# So does __@ti3 the IRS pay interest__?
table The $30,000 refund comes on | Interest?
- @a1 November 10 | __@a1w No__
- @a2 December 6 | __@a2w* Yes, back to April 15__
text @a3 Miss the 45 days, and __@a3w=yellow the free days are gone__
```

It works the other way, too. If you paid too much, the IRS may owe you interest. But first, it gets [ti1] 45 days for free. [v1] If it pays your refund [v1w] in that time, there's no interest. [v2] The 45 days start on [v2w] the day when the return was due, [v3] or [v3w] on the day that you file it, if that's later. [gr] Take Grizzly, a corporation. [w1] Its return [w1w] was due on April 15, but it had an extension. [w2] So it files [ti2] on October 1, [w2w] and asks for a refund of $30,000. [w4] That's the later date, so [w4w] the 45 days start there, [w3] and [w3w] they end on November 15. [ca] So does [ti3] the IRS pay any interest? [a1] If the refund comes on November 10, [a1w] no. That's inside the 45 days. [a2] But if it comes on December 6, [a2w] it does, and the interest goes all the way back to April 15. [a3] Once the 45 days are missed, [a3w] the free days are gone.

## The letters and the clocks (recap)

```screen
# Find out __@ti1 which letter it is__
recap
- @r1 :file-text: No form came | @r1 The income is __@y1* still taxable__
- @r2 :calculator: Math error notice | @r2 __@y2* 60 days__ to ask for an abatement
- @r3 :mail: 30-day letter | @r3 Appeals can __@y3* settle for less__
- @r4 :pen-line: Form 870 | @r4 You give up __@y4* Tax Court__
- @r5 :landmark: 90-day letter | @r5 __@y5* The law requires it__
- @r6 :clock: Interest | @r6 __@y6* Tax:__ from the due date // __@y7* Refund:__ 45 free days
```

So when an IRS letter comes, [ti1] find out which one it is. [r1] If nobody sent in a form, the income is [y1] still taxable. [r2] With a math error notice, you have [y2] 60 days to ask the IRS to abate the tax. [r3] A 30-day letter can take you to Appeals, which can [y3] settle for less, because of the hazards of litigation. [r4] If you sign Form {870|eight seventy}, you give up [y4] Tax Court. [r5] The 90-day letter is the one that [y5] the law requires. [r6] And interest on tax [y6] runs from the first due date, while on a refund, [y7] the IRS gets 45 days for free.

## Where to go next (outro)

[links] So open the letter, see which one it is, and write its last day on your calendar. [next] In the next video, the talking is over. We'll choose a court, and see whose decisions it has to follow. [date] See you then.
