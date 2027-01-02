---
number: 11.8
title: Related parties // that nobody mentioned
subtitle: Where to look, and what to do after finding one
bear: calculator
voice: Tegan
spoken: shine
links: Auditing Related Parties: the chapter, practice questions, and simulations
---

## The names that are not on the list (hook)

```screen
# A related party __@ti1 can influence a company__
cards h=230
- @own ![owner] __@own+0.3 An owner__
- @fam ![family] __@fam+0.3 The boss's family__
- @ctl ![office] __@ctl+0.3 A company // that they control__
text @mis What if __@mis2=yellow* nobody tells the auditor__?
--- @ref
# Refco was owed __@ti2* about $430 million__
[left 38]
image related-party-hidden-string 1:1 w=500
[right]
big @rd0 Refco was a broker
list plain
- @rd1 It was owed __@rd1+0.6 by another company__
- @rd2 And its own CEO // __@rd2+0.8* controlled that company__
small @rd1 Refco, press release, October 11, 2005
--- @mv
# So why had __@ti3 nobody seen it__?
timeline 0..12 pad=0
- @mv year gray 0..6 One year
- @mv year gray 6..12 The next year
- @mv 6 w=300 __@m2+0.4 Year-end__
- @m1 span gray 0..4.4 The CEO's company owes it
- @m2 span green 4.6..7.4 __@m2+1.6* Somebody else__
- @m3 span gray 7.6..12 The CEO's company again
text @m4 In 2008, the CEO __@m4+0.8 pleaded guilty__
small @m1 SEC, Litigation Release No. 20460, February 2008
```

A [ti1] related party is somebody who can influence a company. [own] It could be an owner, [fam] or somebody in the boss's family, [ctl] or another company that they control. If a company does an important deal with one, its notes have to say so. [mis] But what if it never tells us, [mis2] the auditors? [ref] In October 2005, [rd0] a broker called Refco said that it had been owed [ti2] about $430 million [rd1] by another company. [rd2] And its own CEO controlled that company. [mv] So why had [ti3] nobody seen it? [m1] For most of the year, the CEO's company owed that money. [m2] Just before year-end, short-term loans moved the debt to somebody else. [m3] And a few days later, it went back. [m4] In 2008, the CEO pleaded guilty. [title] In this video, we'll [ask] ask one company for its list, [hunt] look in seven other places, and [owner] find a name that isn't on it. We'll [fee] read a strange bill, [boss] watch how the boss decides things, and [respond] see what an auditor has to do next. Then we'll look at [told] what goes in writing, [report] what happens to the opinion, and [public] what's different at a public company.

## We ask first (ask)

```screen
# Grizzly Properties Inc. __@ti1 runs office buildings__
[left 38]
image office 1:1 w=500
[right]
list plain
- @npb It is __@npb+0.3 not a public company__
- @nc Nora Chen is the CEO, // and she __@nc2 owns 65%__ of it
text @mat Materiality is __@mat2* $300,000__
--- @tm
# First, __@ti2 our own team talks__
[left 38]
image audit-team-brainstorm 1:1 w=500
[right]
list plain
- @tm1 How could somebody here __@tm1+1.0 hide a deal__?
- @tm2 And __@tm2+0.3* who could do it__?
--- @q
# Then we ask for __@ti3 three things__
cards h=210
- @q1 ![checklist] __@q1+0.2 The names__ ;; Who is related, // and how?
- @q2 ![handshake] __@q2+0.2 The deals__ ;; What did they do // this year?
- @q3 ![stamp] __@q3+0.2* The controls__ ;; Who has to // approve them?
--- @an
# Her list has __@ti4=yellow only one name__
[left 38]
image warehouse 1:1 w=480
[right]
big @an2 Her sister's warehouse company
list
- (x@an3) @an3 We can't just __@an3+0.4=yellow take her word__ for it
- (v@an4) @an4 The name that matters may be // __@an4+1.6* the one that she left out__
```

[ti1] Grizzly Properties runs office buildings. [npb] It isn't a public company. [nc] Nora Chen is the CEO, and she [nc2] owns 65% of it. [mat] Our materiality is [mat2] $300,000, so a bigger mistake could matter to a reader. [tm] Before we ask her anything, [ti2] our own team sits down and talks. [tm1] How could somebody here hide a deal? [tm2] And who could do it? [q] Then we ask Nora and her staff for [ti3] three things. [q1] Who are the related parties? [q2] What deals did they do with the company this year? [q3] And who has to approve those deals? [an] Nora gives us a list, with [ti4] one name on it. [an2] It's a warehouse company that her sister owns. [an3] But we can't just take her word for it. [an4] The name that matters may be the one that she left out.

## Seven other places (hunt)

```screen
# Where else __@ti1 could a name turn up__?
cards h=200
- @p1 ![board] __@p1+0.2 The minutes__ ;; What did // the board approve?
- @p2 ![contract] __@p2+0.2 Contracts__ ;; A promise for // somebody else
- @p3 ![letter] __@p3+0.2 Answers__ ;; From the bank // and the lawyer
- @p4 ![filing-cabinet] __@p4+0.2* Old files__ ;; Ours, or the // last auditor's
--- @more
# Three more show __@ti2 who owns what__
table Where we look | What it shows
- @q1 __@q1b Conflict-of-interest forms__ | The officers' other businesses
- @q2 __@q2+0.4 Tax and ownership records__ | Who owns which company
- @q3 __@q3b* A proxy statement__ // (public companies) | Big owners, and their deals
--- @bank
# The bank's letter has __@ti3 a name that we don't know__
[left 60]
doc First Valley Bank ;; About Grizzly Properties Inc., December 31
- @b1 Bank account | $840,000
- @b2 Loan | $2,200,000
- @b3 Guarantee for // __@b3c Cedar Crest LLC__ | ((@b3b $900,000))
[right]
image letter 1:1 w=400
--- @gu
# What is __@ti4 a guarantee__?
cards h=210
- @g1 ![bank] First Valley Bank ;; Lends $900,000
- @g2 ![dark-office] Cedar Crest LLC ;; Borrows it
- @g3 ![office] Grizzly Properties Inc. ;; Pays, __@g3b* if it doesn't__
text @gn Nora's list __@gn+0.8=yellow* doesn't have Cedar Crest LLC__
```

So [ti1] where else could a name turn up? [p1] The minutes show which deals the board approved, and with whom. [p2] Contracts and loans may have a promise that the company made for somebody else. [p3] The bank and the lawyer answer our letters, and they may mention a name. [p4] And old files have the names from last year. If another auditor did that audit, we ask them. [more] Three more places show [ti2] who owns what. [q1] Officers fill out [q1b] conflict-of-interest forms, which ask about their other businesses. [q2] Tax returns and ownership records show who owns which company. [q3] And a public company sends its shareholders [q3b] a proxy statement before they vote. It lists the big owners, and their deals with the company. [bank] At Grizzly, we find it in [ti3] the bank's letter. [b1] The bank account is right, [b2] and so is the loan. [b3] But then there's a guarantee, [b3b] for $900,000, for a company called [b3c] Cedar Crest. [gu] What's [ti4] a guarantee? [g1] The bank lent $900,000 [g2] to Cedar Crest. [g3] And Grizzly promised to pay [g3b] if Cedar Crest doesn't. [gn] And that name isn't on Nora's list.

## Who is Cedar Crest? (owner)

```screen
# Who __@ti1 owns Cedar Crest LLC__?
[left 50]
doc State record ;; Cedar Crest LLC
- @s1 Business | Advice
- @s2 Owner | __@s2b* David Chen__
[right]
doc Nora Chen's form ;; From last year
- @f1 Married to | __@f1b* David Chen__
- @f2 Family businesses | __@f2b=yellow* None__
--- @map
# So is it __@ti2 a related party__?
[left 38]
image wedding 1:1 w=460
[right]
table Who counts | Here
- @c1 More than 10% of the votes | @c1b __@c1b+0.2 Nora, with 65%__
- @c2 Their close family | @c2b __@c2b+0.2 David, her spouse__
- @c3 A company that they control | @c3b __@c3b+0.2* Cedar Crest LLC__
text @c4 It is a related party, and __@c4b=yellow* nobody told us__
```

So [ti1] who owns Cedar Crest? [s1] The state has a record of it, [s2] and the owner is [s2b] David Chen. [f1] Now look at the form that Nora filled out last year. [f1b] She's married to David Chen. [f2] And where it asks about family businesses, [f2b] she wrote "none". [map] So does it [ti2] count? [c1] Somebody with more than 10% of the votes is a related party, [c1b] and Nora has 65%. [c2] So is their close family, [c2b] like her spouse. [c3] And so is a company that any of them control. [c3b] That's Cedar Crest. [c4] It's a related party, and [c4b] nobody told us.

## A bill at the end of December (fee)

```screen
# Is there __@ti1 anything else__?
[left 58]
doc Bill from Cedar Crest LLC ;; To Grizzly Properties Inc.
- @u1 Date | __@u1+0.5 December 28__
- @u2 For | Advice
- @u3 Amount | ((@u3b $480,000))
- @u4 Approved by | __@u4b=yellow* Only Nora Chen__
[right]
image consultant 1:1 w=420
--- @mkt
# Would anybody else __@ti2 pay that much__?
stack max=480000 The bill: $480,000
- @k1 gray 240000 ((@k1b=black $240,000)) ;; What others charge
- @k2 green 240000 ((@k2b $240,000)) ;; Nobody can explain it
text @sig This is __@sig2 a significant unusual transaction__
text @pur So what was __@pur2* its business purpose__?
--- @paid
# What is __@ti3 in the statements__?
journal
- @j1 Dr Fees for advice | 480,000
- @j2 Cr Cash | 360,000
- @j3 Cr Owed to Cedar Crest LLC | 120,000
text @j4 We test __@j4+0.3* the fee, and what is still owed__
--- @sgn
# Four things should __@ti4 make you look twice__
list numbers
- @w1 __@w1+0.3 A strange date, or size__ ;; A big deal in the last week
- @w2 __@w2+0.3 A strange price__ ;; Or a loan with no interest
- @w3 __@w3+0.3 No real business__ ;; A company that seems to do nothing
- @w4 __@w4+0.3* Something shared__ ;; An address, an owner, or an officer
```

If there's one deal, [ti1] there may be more. So we search everything that Grizzly paid, and we find a bill from Cedar Crest. [u1] It's dated December 28, [u2] and it's for advice. [u3] It comes to [u3b] $480,000, [u4] and [u4b] only Nora approved it. [mkt] Would anybody else [ti2] pay that much? [k1] Other advisers would charge about [k1b] $240,000. [k2] So nobody can explain the other [k2b] $240,000. [sig] The standards call this [sig2] a significant unusual transaction. Its size, its timing, or its terms aren't normal for this company. [pur] So we ask about [pur2] its business purpose. What did Grizzly need it for? [paid] And what's [ti3] in the statements? [j1] The whole fee is an expense, $480,000. [j2] Grizzly paid $360,000 before year-end, [j3] so it still owed $120,000 on December 31. [j4] We test both. [sgn] In any audit, four things should [ti4] make you look twice. [w1] A strange date, or size, like a big deal in the last week. [w2] A strange price, or a loan with no interest. [w3] A company that seems to do nothing. [w4] And somebody who shares an address, an owner, or an officer with your client.

## How the boss decides (boss)

```screen
# Does Nora have __@ti1 dominant influence__?
[left 38]
image crown 1:1 w=440
[right]
list
- (x@o1) @o1 Owning 65% __@o1+1.2=yellow is not enough__ to say so
- (v@o2) @o2 Look at __@o2+0.4* how decisions are made__
--- @four
# There are __@ti2 four signs__
table The sign | At Grizzly Properties Inc.
- @d1 She says no, and that's the end of it | @d1b __@d1b+0.4 The CFO's loan, in June__
- @d2 Big deals wait for her last word | @d2b __@d2b+0.1 Always__
- @d3 The board hardly talks about them | @d3b __@d3b+0.4 Five minutes, for a budget__
- @d4 Nobody checks the family's deals | @d4b __@d4b+0.4* The bill for advice__
--- @mean
# Has she __@ti3 done something wrong__?
[left 38]
image open-gate 1:1 w=480
[right]
list plain
- @n1 Many owners __@n1+0.3 run an honest company__
- @n2 But here, __@n2+0.5=yellow nobody can stop her__
- @n3 That is __@n3+0.3 a fraud risk factor__
- @n4 So look harder at // __@n4+0.6* the deals that she started__
```

Only Nora approved that bill. So does she have what the standards call [ti1] dominant influence? [o1] She owns 65%, but that isn't enough to say so. [o2] You have to look at how decisions are made. [four] There are [ti2] four signs. [d1] Does she say no, and that's the end of it? [d1b] In June, the CFO wanted a new loan, and she stopped it. [d2] Do big deals wait for her last word? [d2b] Always. [d3] Does the board hardly talk about what she wants? [d3b] It passed her whole budget in five minutes. [d4] And do her family's deals go through with nobody checking? [d4b] That bill did. [mean] That doesn't mean that she's [ti3] done something wrong. [n1] Many owners run an honest company. [n2] But here, nobody can stop her if she isn't honest. [n3] That's a fraud risk factor, something that makes fraud more likely. [n4] So we look harder at the deals that she started.

## What we have to do next (respond)

```screen
# Nobody told us, so there are __@ti1 five things to do__
list numbers
- @e1 __@e1+0.4 Tell our whole team__ ;; Right away
- @e2 __@e2+0.9 Get every deal__ ;; Not just these two
- @e3 __@e3+0.4 Ask what failed__ ;; Why did the controls miss it?
- @e4 __@e4+0.4 Test each deal__ ;; The fee, and the guarantee
- @e5 __@e5+0.4* Look again__ ;; For any other names
--- @tst
# So how do we __@ti2 test the guarantee__?
table We ask | We look at
- @t1 What did it promise? | @t1b __@t1b+0.2 The agreement__
- @t2 Who approved it? | @t2b __@t2b+0.2 The minutes__
- @t3 Is that the whole deal? | @t3b __@t3b+0.2 A letter from the bank__
- @t4 Can Cedar Crest LLC pay its loan? | @t4b __@t4b+0.4* Its financial statements__
text @t5 If it can't, the company could lose up to __@t5b=yellow* $900,000__
--- @int
# Did Nora leave it out __@ti3=yellow on purpose__?
[left 38]
image key-not-handed-over 1:1 w=480
[right]
list
- (v@i1) @i1 Think about __@i1+0.4=yellow fraud__
- (v@i2) @i2 Go back over __@i2+0.5* everything else // that she told us__
- (x@i3) @i3 Don't quit, or change the opinion, // __@i3+1.6* before you have the facts__
```

Cedar Crest is related, and nobody told us. So there are [ti1] five things to do. [e1] We tell our whole team, right away, because somebody may have seen that name already. [e2] We ask for every deal with Cedar Crest, not just these two. [e3] We ask why Grizzly's own controls missed it. [e4] We test each deal. [e5] And we look again, for any other names. [tst] So how do we [ti2] test the guarantee? [t1] What did Grizzly promise? [t1b] We read the agreement. [t2] Who approved it? [t2b] We read the minutes. [t3] Is that the whole deal? [t3b] We can ask the bank. [t4] And can Cedar Crest pay its loan? [t4b] For that, we need its own financial statements. [t5] If it can't, Grizzly could lose up to [t5b] $900,000. [int] Did Nora leave it out [ti3] on purpose? [i1] If it looks that way, we have to think about fraud. [i2] And we go back over everything else that she told us. [i3] But we don't quit, and we don't change our opinion, before we have the facts.

## What goes in writing (told)

```screen
# At the end, management __@ti1 signs a letter__
[left 38]
image signs-report 1:1 w=500
[right]
list
- (v@l1) @l1 We told you about __@l1+0.8 every related party__
- (v@l2) @l2 And about __@l2+0.3 every deal__ with them
- (v@l3) @l3 The statements __@l3+0.8* have them right__
text @l4 It does __@l4+0.4=yellow not replace__ our tests
--- @note
# What does __@ti2 the note__ have to say?
[left 62]
doc Note 12: Related parties ;; Grizzly Properties Inc.
- @n1 Who | __@n1+1.6 The CEO's spouse's company__
- @n2 Fee for advice | __@n2+0.8 $480,000__
- @n3 Still owed | __@n3+0.5 $120,000__
- @n4 Guarantee | __@n4+0.5* $900,000__
[right]
image notes 1:1 w=400
--- @arm
# Nora __@ti3=yellow adds a line__
[left 52]
doc One more line ;; For note 12
- @a1 ~~@cut What anybody would pay~~
[right]
big @a2 __@a2+0.3 An arm's-length claim__
list plain
- @a3 Only if the company // __@a3+1.2 can prove it__
- @a4 Others charge ((@a4b=black $240,000))
```

At the end of the audit, [ti1] management signs a letter to us. [l1] It says that they told us about every related party, [l2] and every deal with them, [l3] and that the statements have them right. [l4] But it doesn't replace our tests. [note] What does [ti2] the note have to say? [n1] First, how they're related. Cedar Crest belongs to the CEO's spouse. [n2] Then the fee, $480,000, [n3] and what's still owed, $120,000. [n4] And the guarantee, $900,000. [arm] Then Nora [ti3] adds a line. [a1] It says that the fee is what anybody would pay. [a2] That's called an arm's-length claim. [a3] The accounting rules allow it only if the company can prove it. [a4] And others charge [a4b] $240,000. So that line [cut] has to come out.

## Wrong, or missing? (report)

```screen
# Two problems that are __@ti1 easy to mix up__
buckets h=220
- @g ![notes] She leaves the line in
  - @g1 We know that the note __@g1+0.7 is wrong__
  - @g2 That is __@g2+0.3 a misstatement__
- @m ![scope-limitation-locked-door] She won't show us the contract
  - @m1 We __@m1+0.3=yellow can't tell__ if it is wrong
  - @m2 That is __@m2+0.3* a scope limitation__
--- @grid
# How far __@ti2 could it reach__?
table | It is wrong | We can't tell
- @r1 Material, but in one place | @r1b __@r1b+0.3 Qualified__ | @r1c __@r1c+0.1 Qualified__
- @r2 Pervasive: all through the statements | @r2b __@r2b+0.3=yellow Adverse__ | @r2c __@r2c+0.5=yellow* Disclaimer__
text @r3 She is the one who said no, // so we __@r3+0.8* tell the board__, too
--- @ok
# And if the note __@ti3 is right__?
[left 38]
image report 1:1 w=480
[right]
list
- (v@k1) @k1 The opinion is __@k1+0.3 unmodified__, // however big the deals are
- (v@k2) @k2 We may add __@k2+0.4* an emphasis-of-matter // paragraph__ that points to the note
- (x@k3) @k3 It __@k3+0.6=yellow can't fix__ a wrong note
```

So what happens to our opinion? There are two problems that are [ti1] easy to mix up. [g] Say that Nora leaves the line in. [g1] We know that the note is wrong. [g2] That's a misstatement. [m] Or say that she won't show us the contract with Cedar Crest, and we can't get the evidence in another way. [m1] Now we can't tell if something's wrong. [m2] That's a scope limitation. [grid] Next, [ti2] how far could it reach? [r1] If it's material, but it stays in one place, [r1b] the opinion is qualified [r1c] both times. [r2] If it's pervasive, which means that it runs all through the statements, [r2b] it's adverse when we know they're wrong, [r2c] and a disclaimer when we can't tell. [r3] And if Nora said no to us, we tell the board, too. [ok] What if the note [ti3] is right? [k1] Then it's unmodified, however big the deals are. [k2] We may add an emphasis-of-matter paragraph, which points readers to the note. [k3] But it can't fix a note that's wrong.

## If the company is public (public)

```screen
# Whose rules __@ti1 do we follow__?
table The company | The rules
- @pu1 Grizzly Properties Inc. // Not public | @pu1b __@pu1b+0.2 The AICPA's__
- @pu2 A public company | @pu2b __@pu2b+0.2* The PCAOB's__
text @pu3 They add __@pu3+0.3* two things__
--- @ex
# One: how are __@ti2 the executives paid__?
[left 38]
image contract 1:1 w=480
[right]
list
- (v@x1) @x1 A bonus that __@x1+0.6 depends on profit__
- (v@x2) @x2 __@x2+0.4* Loans__, and other favors
- (x@x3) @x3 We don't say if the pay __@x3+0.8=yellow is too high__
--- @ac
# Two: what do we tell __@ti3 the audit committee__?
[left 38]
image board 1:1 w=500
[right]
list numbers
- @y1 How well the company __@y1+0.6 finds // and discloses__ its related parties
- @y2 Any name __@y2+0.5 that nobody told us__
- @y3 Any __@y3+0.3* significant unusual transaction__
```

Last, whose rules [ti1] do we follow? [pu1] Grizzly isn't public, so we followed [pu1b] the AICPA's. [pu2] For a public company, [pu2b] it's the PCAOB's, [pu3] and they add two things. [ex] One, we learn how [ti2] the executives are paid. [x1] A bonus that depends on profit is a reason to push the profit up. [x2] We look for loans, too, and other favors. [x3] But we don't say if the pay is too high. [ac] Two, we report to [ti3] the audit committee, the directors who oversee the audit. [y1] We tell them how well the company finds and discloses its related parties. [y2] We tell them about any name that nobody told us, [y3] and about any significant unusual transaction.

## The whole thing on one screen (recap)

```screen
# Ask, look, and then __@ti1* look again__
recap
- @r1 :message-circle-question: Ask | The names, the deals, and __@z1* who approves them__
- @r2 :search: Look | In __@z2* seven other places__
- @r3 :receipt: A strange deal | What was __@z3* its business purpose__?
- @r4 :crown: One boss | Look at __@z4* how decisions are made__
- @r5 :files: A hidden name | Tell the team, and get __@z5* every deal__
- @r6 :file-warning: The opinion | Is it __@z6* wrong, or missing__?
```

So ask, look, and then [ti1] look again. [r1] Ask for the names, the deals, and [z1] who approves them. [r2] Then look in [z2] the other places, like the bank's letter. [r3] When a deal is strange, ask for [z3] its business purpose. [r4] When there's one boss, look at [z4] how decisions are made. [r5] When you find a name that nobody told you, tell your team, and get [z5] every deal. [r6] And for the opinion, ask if something is [z6] wrong, or if it's missing.

## Where to go next (outro)

[links] When a name turns up that nobody mentioned, don't stop at the name. [next] In the next video, we'll audit payroll, from the hiring file to what's still owed at year-end, and look for people who get paid and don't exist.
