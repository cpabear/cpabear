---
number: 12.13
title: Fix a draft // representation letter
subtitle: The date, the signers, the missing lines, and a refusal
bear: hub
voice: Reece
spoken: shine
links: Written Representations: the chapter, practice questions, and a simulation
---

## A letter that isn't ready (hook)

```screen
# Management __@ti1 signs a letter__ to us
[left 38]
image letter 1:1 w=480
[right]
big The __@h1* representation letter__
list plain
- @h2 It says __@h2b what management told us__
- @h3 If it is wrong, __@h3b=yellow* our report waits__
--- @nf
# We need it, but __@nf0=yellow it is never enough__
buckets h=230
- @k1 ![letter-desk] The letter
  - @k1+0.4 __@k1b "We have 500 boxes."__
- @k2 ![watched-count] Our work
  - @k3 We __@k3b* still count them__
```

Before we sign our report, management [ti1] signs a letter to us. It's called [h1] the representation letter. [h2] It puts in writing [h2b] what management told us during the audit. [h3] And if the letter is wrong, [h3b] our report has to wait. So let's fix one. [nf] But first, remember what it's for. We need it on every audit, and [nf0] it's never enough by itself. [k1] Say that it says, [k1b] "We have 500 boxes." [k2] That doesn't replace our work. [k3] We [k3b] still count them. [title] In this video, we'll read [draft] the whole draft, and go down it line by line. We'll fix [top] the top, then [who] the years and the signers. We'll check [four] the four lines about management's own job, [fraud] the lines about fraud, and [numbers] the ones about the numbers. And then, what if they [late] sign late, or [refuse] won't sign?

## The draft (draft)

```screen
# Our client is __@a0 Kodiak Shoe Co.__
[left 38]
image sneakers 1:1 w=500
[right]
big @a1 It makes __@a1b sneakers__
list plain
- @a2 It is private, so we follow // __@a2b the AICPA's standards__
- @a3 Our report covers __@a3b* Year 1 and Year 2__
- @a4 It is dated __@a4b* March 8, Year 3__
- @a5 Usually, __@a5b we write the letter__, // and management signs it
--- @dr
# Here is __@dr0 the draft__, and __@b6b=yellow every line has a mistake__
doc On our letterhead ;; To the board of Kodiak Shoe Co.
- @b1 __@b1b=line December 31, Year 2__
- @b2 We are responsible for the __@b2b=line Year 2__ statements.
- @b3 We gave you all __@b3b=line material__ records.
- @b4 We know of no __@b4b=line material__ fraud by managers.
- @b5 Signed: __@b5b=line the controller__

```

Our client is [a0] Kodiak Shoe Co. [a1] It makes [a1b] sneakers. [a2] It's a private company, so we follow [a2b] the AICPA's standards. [a3] Our report covers [a3b] two years, Year 1 and Year 2, [a4] and it's dated [a4b] March 8, Year 3. [a5] Usually, [a5b] we write the letter, and management signs it. A new person on our team wrote this one. [dr] So here's [dr0] the draft. It's on our letterhead, and it's written to Kodiak's board. [b1] The date is [b1b] December 31. [b2] It says that management is responsible for [b2b] the Year 2 statements. [b3] "We gave you all [b3b] material records." [b4] "We know of no [b4b] material fraud by managers." [b5] And it's signed by [b5b] the controller. It looks fine, doesn't it? But [b6b] every line has a mistake. So let's start at the top.

## Fix the top (top)

```screen
# __@c0 Whose letter__ is it?
buckets h=210
- @c1 ![envelope] The draft
  - @c2 On __@c2b=yellow our__ letterhead
  - @c3 To __@c3b=yellow the board__
- @c4 ![letter] Fixed
  - @c5 On __@c5b* Kodiak Shoe Co.'s__ letterhead
  - @c6 To __@c6b* us, the auditors__
--- @dt
# A letter from December __@dt0=yellow misses all of this__
timeline 0..80 pad=8
- @e1 0 w=300 __@e1b December 31__ ;; The draft's date
- @e2 20 ^ w=300 __@e2b January 20__ ;; A customer fails
- @e3 45 ^ w=300 __@e3b February 14__ ;; Somebody sues
- @e4 67 w=300 __@e4b* March 8__ ;; Our report
text @e5 The letter gets __@e5b* the same date as our report__
```

So [c0] whose letter is it? [c1] The draft is [c2] on [c2b] our letterhead, [c3] and it goes to [c3b] the board. But we only wrote the words. Management is the one who's saying them. [c4] So it goes [c5] on [c5b] Kodiak's letterhead, [c6] and it's written to [c6b] us. [dt] Next, the date. [e1] The draft says [e1b] December 31, because that's the end of the year. [e4] But we look for new events until [e4b] our report, on March 8. [e2] Say that [e2b] a customer fails in January. [e3] Or [e3b] somebody sues Kodiak in February. [dt0] A letter from December says nothing about either one. [e5] So it gets [e5b] the same date as our report. And that's the same at a public company.

## Fix the years and the signers (who)

```screen
# The new finance chief __@f0 was not there__ in Year 1
timeline 0..24 pad=0
- @f1 year gray 0..12 Year 1
- @f1 year gray 12..24 Year 2
- @f2 15 w=380 __@f2b April, Year 2__ ;; The finance chief starts
- @f3 span green 0..24 __@f3b* The letter covers both__
text @f4 Today's managers answer for __@f4b* every year in our report__
--- @sg
# So __@sg0 who signs__?
table Who | Do they sign? | Why
- @g1 The controller, alone | @g1b __@g1c=yellow* No__ | @g1d Keeps the books, // but __@g1e isn't in charge__
- @g2 The CEO and the CFO | @g2b __@g2c* Yes__ | @g2d They are __@g2e responsible__ // for the statements
- @g3 The company's lawyer | @g3b __@g3c=yellow* No__ | @g3d Writes __@g3e a letter of their own__
--- @bk
# May they __@bk0 soften it__?
[left 38]
image letter-desk 1:1 w=480
[right]
list
- (v@i1) @i1 __@i1b* "To the best of our // knowledge and belief"__
- (v@i2) @i2 After they __@i2b ask the people who know__
- (x@i3) @i3 But they can't use those words // to __@i3b=yellow leave a line out__
```

Now, which years? [f1] The draft only says Year 2. But our report covers both, so the letter does, too. [f2] And here's a problem. Kodiak's finance chief only started in [f2b] April of Year 2, [f0] and wasn't there in Year 1. Can they leave it out? [f3] No, [f3b] the letter covers both. [f4] Today's managers answer for [f4b] every year in our report, so they read the old files, and ask the people who were there. [sg] And [sg0] who signs? [g1] The controller alone? [g1b] [g1c] No. [g1d] A controller keeps the books, [g1e] but isn't in charge. [g2] We normally want the chief executive, or CEO, and the chief financial officer, or CFO. [g2b] [g2c] Yes, [g2d] because they're [g2e] responsible for the statements, and they know what's in them. [g3] And the lawyer? [g3b] [g3c] No. [g3d] Lawyers write [g3e] a letter of their own. [bk] May they [bk0] soften it a little? [i1] They can write [i1b] "to the best of our knowledge and belief." [i2] That's fine, after they [i2b] ask the people who know. [i3] But they can't use those words to [i3b] leave a line out.

## Four lines about management's job (four)

```screen
# Four lines are __@j0 in every letter__
table The line | In the draft?
- @j1 1. The statements are __@j1b our job__ | @j1c Yes
- @j2 2. So is __@j2b internal control__ | @j2c __@j2d=yellow* Missing__
- @j3 3. You got __@j3b all the records__, and could ask anybody | @j3c __@j3d=yellow* Only "material" records__
- @j4 4. __@j4b Every transaction__ is recorded | @j4c __@j4d=yellow* Missing__
--- @mr
# Why not just the __@mr0=yellow material records__?
[left 38]
image filing-cabinet 1:1 w=480
[right]
list plain
- @m1 Then __@m1b=yellow they decide__ what we see
- @m2 A paper that looks small // could __@m2b lead to a big mistake__
- @m3 So the line says __@m3b* all records__
```

Next, there are four lines [j0] in every letter. They're about management's own job. [j1] One, the statements are [j1b] our job. [j1c] The draft has that. [j2] Two, so is [j2b] internal control, which is how the company stops mistakes, or finds them. [j2c] [j2d] That's missing. [j3] Three, we gave you [j3b] all the records, and you could ask anybody you wanted. [j3c] The draft says [j3d] only the material ones. [j4] And four, [j4b] every transaction is recorded. [j4c] [j4d] That's missing, too. So two lines go in, and one gets fixed. [mr] But why not just [mr0] the material records? That means the ones that are big enough to matter. [m1] Well, then [m1b] they decide what we get to see. [m2] And a paper that looks small [m2b] could lead us to a big mistake. [m3] So cross the word out. It's [m3b] all records.

## The lines about fraud (fraud)

```screen
# "No material fraud by managers" __@n0=yellow isn't enough__
table Fraud by | What the letter has to say
- @n1 __@n1b Managers__ | @n1c __@n1d* Any fraud at all__
- @n2 People with __@n2b key roles in internal control__ | @n2c __@n2d* Any fraud at all__
- @n3 __@n3b Anybody else__ | @n3c Fraud that __@n3d could be material__
text @n4 A manager who took $800 __@n4b=yellow can also change the books__
--- @al
# And there was __@al0 a phone call__
[left 38]
image phonecall 1:1 w=460
[right]
big @o1 "Somebody in the warehouse // __@o1b=yellow is stealing shoes__."
list plain
- @o2 Nobody knows __@o2b if it is true__
- @o3 The letter says that they __@o3b* told us anyway__
--- @lw
# The draft forgot __@lw0 three more lines__
list numbers
- @p1 Controls against fraud __@p1b* are management's job__
- @p2 They told us __@p2b* how they see the risk__ of fraud
- @p3 They told us about __@p3b* any law__ that the company // broke, or may have broken
```

Now the line about fraud. "We know of no material fraud by managers" [n0] isn't enough. Look at who it's about. [n1] If it's [n1b] managers, [n1c] it's [n1d] any fraud at all. [n2] It's the same for people with [n2b] key roles in internal control. [n2c] [n2d] [n3] For [n3b] anybody else, [n3c] it's fraud that [n3d] could be material. Why so strict? [n4] Say that a manager took $800. It's a small amount. But that manager [n4b] can also change the books. [al] And there was [al0] a phone call. In May, a former employee called Kodiak. [o1] "Somebody in the warehouse [o1b] is stealing shoes." [o2] Nobody knows [o2b] if it's true. [o3] But the letter says that management [o3b] told us about things like that, even when it's only a claim. [lw] The draft also forgot [lw0] three more lines. [p1] One, controls against fraud [p1b] are management's job. [p2] Two, they told us [p2b] how they see the risk of fraud. [p3] And three, they told us about [p3b] any law that the company broke, or may have broken, if it could change the statements.

## The lines about the numbers (numbers)

```screen
# The letter needs __@q0 five lines about the numbers__
table The line | What it says
- @q1 __@q1b Errors that nobody fixed__ | @q1c They are immaterial, and __@q1d here is the list__
- @q2 __@q2b Lawsuits and claims__ | @q2c We __@q2d told you about all of them__
- @q3 __@q3b Estimates__ | @q3c Our methods and data __@q3d are right__
- @q4 __@q4b Related parties__ | @q4c We told you __@q4d who they are__
- @q5 __@q5b Events after year-end__ | @q5c They are __@q5d in the statements__
--- @wd
# Here, the word __@wd0* "material" is fine__
[left 38]
image scale 1:1 w=460
[right]
list plain
- @r1 These lines are __@r1b about amounts__
- @r2 We first __@r2b agree on // what "material" means__
--- @pl
# This audit needs __@pl0 one more line__
[left 38]
image loan 1:1 w=480
[right]
big @s1 Kodiak Shoe Co. will __@s1b replace // a $2,000,000 loan__ with a longer one
list plain
- @s2 A plan is __@s2b in somebody's head__
- @s3 So we __@s3b* ask for a line about it__
- @s4 And we check that __@s4b it really can__
--- @lc
# One lawsuit, __@lc0=yellow or two__?
[left 48]
doc Representation letter ;; Kodiak Shoe Co.
- @t1 Lawsuits | __@t1b=line One__
[right]
doc The lawyer's letter ;; To the auditors
- @t2 Lawsuits | __@t2b=line Two__
--- @fw
# So we __@fw0 find out why__
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @u1 An honest mistake? // __@u1b* Fix the statements, and the letter__
- @u2 Not honest? __@u2b=yellow What else is wrong__?
```

[q0] The numbers need five lines. The draft has none of them. [q1] First, [q1b] errors that nobody fixed. [q1c] Management says that they're immaterial, [q1d] and the list is attached. [q2] Next, [q2b] lawsuits and claims. [q2c] They [q2d] told us about all of them. [q3] [q3b] Estimates, like the cost of future returns. [q3c] Their methods and data [q3d] are right. [q4] [q4b] Related parties, like a company that the CEO's family owns. [q4c] They told us [q4d] who they are. [q5] And [q5b] events after year-end. [q5c] The ones that matter are [q5d] in the statements. [wd] And here, the word [wd0] "material" is fine, [r1] because these lines are [r1b] about amounts. [r2] First, though, we [r2b] agree with Kodiak on what it means. [pl] This audit needs [pl0] one more line. [s1] Kodiak says that it'll [s1b] replace a $2,000,000 loan with a longer one. [s2] But a plan is [s2b] in somebody's head. [s3] So we [s3b] ask for a line about it, [s4] and we check that [s4b] it really can. [lc] And what if a line is wrong? [t1] The letter says that there's [t1b] one lawsuit. [t2] Kodiak's lawyer says [t2b] two. [lc0] Which one is it? We don't just believe the letter, and we don't quit, either. [fw] We [fw0] find out why. [u1] If it's an honest mistake, they [u1b] fix the statements, if they have to, and the letter. [u2] If it isn't, we ask [u2b] what else they told us that's wrong.

## What if they sign late? (late)

```screen
# The __@v0 fixed letter__ has __@v6b* all the missing lines__
doc On Kodiak Shoe Co.'s letterhead ;; To the auditors
- @v1 __@v1b=line March 8, Year 3__
- @v2 The __@v2b=line Year 1 and Year 2__ statements are our job.
- @v3 We gave you __@v3b=line all records__.
- @v4 We told you about __@v4b=line any fraud__ by managers.
- @v5 Signed: __@v5b=line the CEO and the CFO__

--- @lt
# They agree to it __@lt0=yellow four days late__
timeline 59..80 pad=0
- @w1 64 w=300 __@w1b March 8__ ;; Our work is done
- @w2 74 w=340 __@w2b* March 12__ ;; The letter, and // now our report
- @w3 span green 64..74 __@w3b Look for new events__
text @w4 Our report __@w4b=yellow* can't be dated before the letter__, // because __@w5 the letter is evidence__
```

So here's [v0] the fixed letter. [v1] It's dated [v1b] March 8. [v2] It covers [v2b] both years. [v3] They gave us [v3b] all the records, and not only some. [v4] It's about [v4b] any fraud by managers. [v5] It's signed by [v5b] the CEO and the CFO. And it has [v6b] all the lines that were missing, from internal control to the loan. [lt] But what if it's [lt0] late? [w1] We finished our work on [w1b] March 8. But they argue about one line, and only sign on [w2] [w2b] March 12. [w4] Our report [w4b] can't have an earlier date than the letter, because [w5] the letter is part of our evidence. So the report moves to March 12, too. [w3] And for those four days, we [w3b] look for new events again.

## What if they won't sign? (refuse)

```screen
# The CFO __@x0=yellow refuses one line__
[left 38]
image signing-no 1:1 w=480
[right]
list numbers
- @x1 __@x1b Ask why__
- @x2 Can we still __@x2b trust them__, // and what they told us?
- @x3 Decide __@x3b* what it does to our opinion__
--- @op
# It depends on __@op0 which line__ is missing
table A private company refuses | Our opinion
- @y1 One of the four lines __@y1b about its own job__ | @y1c __@y1d=yellow* Disclaim, or withdraw__
- @y2 __@y2b Another line__, like the one about the loan | @y2c __@y2d Qualified__, or a __@y2e disclaimer__
--- @nq
# "We tested it all, __@nq0 and found nothing__"
[left 38]
image audit 1:1 w=460
[right]
big @z1 The CFO won't say that // __@z1b every transaction is recorded__
list
- (x@z2) @z2 __@z2b=yellow Clean__
- (x@z3) @z3 __@z3b=yellow Qualified__: clean, except for one thing
- (v@z4) @z4 __@z4b* Disclaim, or withdraw__
--- @pc
# And __@pc0 a public company__?
table A public company refuses | Our opinion
- @aa1 Any line __@aa1b about the statements__ | @aa1c __@aa1d=yellow* Never clean__. Usually, we disclaim or withdraw
- @aa2 Any line __@aa2b about internal control__ | @aa2c __@aa2d=yellow* Disclaim, or withdraw__
```

And what if [x0] the CFO refuses one line? [x1] First, we [x1b] ask why. [x2] Then we ask if we can still [x2b] trust them, and what they told us before. [x3] And then, we decide [x3b] what it does to our opinion. [op] That depends on [op0] which line is missing. [y1] If it's one of the four lines [y1b] about management's own job, [y1c] we [y1d] disclaim, which means that we give no opinion. Or we withdraw, and leave the audit. [y2] If it's [y2b] another line, like the one about the loan, we ask how important it is. [y2c] The opinion is [y2d] qualified, or it's [y2e] a disclaimer. [nq] Now a harder one. [z1] The CFO won't say that [z1b] every transaction is recorded. But we tested it all, [nq0] and found nothing wrong. [z2] Can it be [z2b] clean? No. [z3] Can it be [z3b] qualified? That means clean, except for one thing. But everything rests on this line, so that doesn't work, either. [z4] We [z4b] disclaim or withdraw. [pc] And [pc0] a public company? [aa1] If it refuses any line [aa1b] about the statements, [aa1c] the opinion is [aa1d] never clean. Usually, we disclaim or withdraw. Sometimes, it can be qualified. [aa2] And if we audit its internal control, and it refuses a line [aa2b] about that, [aa2c] we can only [aa2d] disclaim or withdraw.

## The whole thing on one screen (recap)

```screen
# How to fix a representation letter
recap
- @ab1 :mail: The top | @ab1b __@ab1c* Their__ letterhead, __@ab1d* to us__
- @ab2 :calendar: The date | @ab2b __@ab2c* The same__ as our report
- @ab3 :pen-line: The signers | @ab3b The CEO and the CFO, for __@ab3c* every year__
- @ab4 :list-checks: The four lines | @ab4b __@ab4c=yellow* Refused?__ Disclaim, or withdraw
- @ab5 :search: The word "material" | @ab5b Fine for amounts, __@ab5c=yellow* not for managers' fraud__
- @ab6 :scale: Our evidence | @ab6b The letter __@ab6c* never replaces it__
```

So here's how to fix a letter. [ab1] At the top, [ab1b] it's on [ab1c] their letterhead, and it's written [ab1d] to us. [ab2] The date [ab2b] is [ab2c] the same as our report's. [ab3] The signers [ab3b] are the CEO and the CFO, and they cover [ab3c] every year in our report. [ab4] The four lines about management's job are always there, [ab4b] and at a private company, [ab4c] if one is refused, we disclaim or withdraw. [ab5] The word "material" [ab5b] is fine for amounts, [ab5c] but not for fraud by managers, or for the records. [ab6] And the letter [ab6b] supports our evidence, but it [ab6c] never replaces it.

## Where to go next (outro)

[links] So read every line of the letter before you send it, and read it again when it comes back. [next] In the next video, our report is already out. Then we find a test that nobody did, and the company wants to use our report again, to sell stock.
