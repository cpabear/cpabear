---
number: 1.7
title: From audit to court
subtitle: What happens when the IRS says that you owe more
bear: balloons
voice: Rob
spoken: shine
links: Federal Tax Procedures: the chapter, practice questions, and a simulation
---

## The IRS says you owe more (hook)

```screen
# The IRS wants more tax. __@ti1 You can disagree.__
[left 38]
image letter 1:1 w=460
[right]
big @stp __@stp2* A path, with a deadline // at each step__
list plain
- @stp3 Miss one, and __@stp4=yellow you lose a choice__
--- @ko
# In 2015, the IRS wanted __@ti2 $3.3 billion__ from Coca-Cola
logo coca-cola
timeline 2014.6..2027 pad=90 h=430
- @ko 2015.7 w=330 2015 ;; __@k1 The IRS sends // a notice__
- @k2 2020.5 w=330 2020 ;; __@k2w The court mostly // agrees with it__
- @k3 2024.6 w=330 2024 ;; __@k3w Coca-Cola // appeals__
- @k4 span green 2015.7..2026.5 __@k5* Still in court in June 2026__
small Coca-Cola, quarterly report (Form 10-Q), October 2026
```

When the IRS says that you owe more tax, [ti1] you don't have to agree. [stp] There's [stp2] a path that you can follow, with a deadline at each step. [stp3] And if you miss a deadline, [stp4] you lose one of your choices. [ko] In 2015, the IRS sent Coca-Cola [k1] a notice. It said that the company owed about [ti2] $3.3 billion more, for three years of tax. Coca-Cola didn't agree, so it went to court, without paying first. [k2] In 2020, that court [k2w] mostly agreed with the IRS. [k3] In 2024, [k3w] Coca-Cola appealed. [k4] And in June 2026, almost eleven years after that notice, [k5] it was still in court. [title] In this video, we'll follow a smaller case down the same path. First, [pick] how the IRS picks a return. Then [math] a shortcut that it can take, [thirty ninety] two letters, and [courts] three courts. We'll [choose] choose a court for three taxpayers, and see [interest] what all that time costs.

## How the IRS picks a return (pick)

```screen
# A return gets picked in __@ti1 one of four ways__
cards h=200
- @p1 ![laptop] __@p1w A score__ ;; High: a mistake // is likely
- @p2 ![w2] __@p2w Matching__ ;; A form and the // return differ
- @p3 ![partners] __@p3w Partners__ ;; One is being // audited already
- @p4 ![vague] __@p4w Chance__ ;; Picked // at random
text @p5 The score: __@p5w DIF__, or Discriminant Function System
--- @kin
# Then __@ti2 there are three kinds__ of audit
table | Where it happens | What it looks at
- @c1 Correspondence | __@c1w By mail__ | One item, like a donation
- @c2 Office | __@c2w At an IRS office__ | A few issues
- @c3 Field | __@c3w* At your home or business__ | __@c4* The most__
--- @kla
# An agent comes to __@ti3 Koala Inc.__
[left 42]
image boat-visit 1:1 w=520
[right]
big @k1 It makes __@k1w chairs__
list plain
- @k2 It deducted __@k2w $300,000 for a boat__
- @k3 The agent says that the boat is __@k3w=yellow for fun__
--- @bil
# So the IRS wants __@ti4 $63,000 more__
[left 34]
image boat 1:1 w=400
[right]
eq @b1 $300,000 | @b2 × 21% | @b3 = ((@b4 $63,000))
list plain
- @b5 That is only what __@b6 the agent proposes__
- @b7 Koala Inc. does __@b8=yellow not owe it yet__
```

The IRS can't look at every return, so it picks some, in [ti1] one of four ways. [p1] A computer gives each return [p1w] a score, and a high one means that a mistake is likely. [p5] That's called [p5w] the {DIF|diff} score. [p2] The IRS also does [p2w] matching. Say that a bank sent it a form that shows interest, and your return doesn't. [p3] Or it's already auditing [p3w] somebody close to you, like your business partner. [p4] And a few returns are picked [p4w] at random. [kin] Then [ti2] there are three kinds of audit. [c1] A correspondence audit is [c1w] by mail, about one item. [c2] For an office audit, you take your records [c2w] to the IRS. [c3] And for a field audit, an agent comes to [c3w] your home or your business, [c4] and looks at the most. [kla] That's what happens to [ti3] Koala. [k1] Koala makes [k1w] chairs, [k2] and it deducted [k2w] $300,000 for a boat. The agent looks at the boat, and at the fishing rods on it, [k3] and says that it's [k3w] for fun, not for business. [bil] So the IRS wants [ti4] more tax. [b1] It's $300,000, [b2] times 21%, [b3] which is [b4] $63,000. [b5] But so far, that's only [b6] what the agent proposes. [b7] Koala doesn't [b8] owe it yet.

## When the IRS skips the audit (math)

```screen
# Omar types __@ti1 one wrong digit__
[left 42]
image one-digit 1:1 w=520 | @om Omar
[right]
big @o1 In his son's __@o1w Social Security number__
list plain
- @o2 He claims a child tax credit of __@o2w $2,200__
- @o3 The IRS takes __@o3w it all back__
--- @not
# A math error notice __@ti2 comes with no audit__
svg h=430
<trail y="268" stops="n1 200, n2 610, n3 1020, n4 1410" />
<g data-at="n1"><picture name="tax-return" x="200" y="220" width="220" height="200" /><text x="200" y="350" text-anchor="middle" hl="n1w">A plain mistake</text><text class="ax" x="200" y="400" text-anchor="middle">Math, or a number</text></g>
<g data-at="n2"><picture name="stamp" x="610" y="220" width="220" height="200" /><text x="610" y="350" text-anchor="middle" hl="n2w">Assessed at once</text><text class="ax" x="610" y="400" text-anchor="middle">He owes it now</text></g>
<g data-at="n3"><picture name="calendar" x="1020" y="220" width="220" height="200" /><text x="1020" y="350" text-anchor="middle" hl="n3w">60 days</text><text class="ax" x="1020" y="400" text-anchor="middle">To ask the IRS</text></g>
<g data-at="n4"><picture name="mailbox" x="1410" y="220" width="200" height="200" /><text x="1410" y="350" text-anchor="middle" hl="n4w">The usual path</text><text class="ax" x="1410" y="400" text-anchor="middle">Letters, then court</text></g>
--- @omr
# What should __@ti3 Omar do__?
list
- (x@a1) @a1 Go to __@a1w=yellow Tax Court__ ;; Not yet: this notice does not open that door
- (x@a2) @a2 Wait for __@a2w=yellow another letter__ ;; None will come
- (v@a3) @a3 Ask the IRS to __@a3w* take the tax off, within 60 days__
```

Sometimes, the IRS doesn't need an audit. [om] This is Omar, and he makes [ti1] one small mistake. [o1] He types one wrong digit in [o1w] his son's Social Security number. [o2] On that return, he claims a child tax credit of [o2w] $2,200. [o3] So the IRS takes [o3w] all of it back. [not] It sends him a math error notice, [ti2] with no audit at all. [n1] It can do that for [n1w] a plain mistake: bad math, or a wrong number like Omar's. [n2] The tax is [n2w] assessed right away, which means that he owes it now. [n3] But he has [n3w] 60 days to ask the IRS to take it off. [n4] If he asks in time, the IRS has to follow [n4w] the usual path, with the letters that we'll see next. [omr] So what should [ti3] Omar do? [a1] He can't go to [a1w] Tax Court yet. This isn't the notice that lets him do that. [a2] And if he waits for [a2w] another letter, none will come. [a3] So he should [a3w] ask the IRS to take the tax off, within 60 days.

## The 30-day letter (thirty)

```screen
# The first letter __@ti1 makes an offer__
[left 46]
doc The 30-day letter ;; To Koala Inc.
- @t1 The agent wants | __@t1w $63,000__
- @t2 Talk to | __@t2w* IRS Appeals__
- @t3 You have | __@t3w 30 days__
[right]
big @t4 __@t4w It is not a bill__
list plain
- @t5 It is a step that __@t5w the IRS chose to add__, // and no law asks for it
--- @apl
# Appeals __@ti2 is not the agent's office__
[left 42]
image appeals-talk 1:1 w=520
[right]
big @ap1 The Independent Office of Appeals
list plain
- @ap2 __@ap2w No judge__, and no courtroom
- @ap3 It asks how likely the IRS is // __@ap3w* to win in court__
- @ap4 So it can __@ap4w settle for less__
--- @mic
# In 2023, __@ti3 Microsoft chose Appeals__
logo microsoft
table | What happened
- @m1 The IRS wanted | __@m1w $28.9 billion__ of tax, for 2004 to 2013
- @m2 Microsoft said | Appeals // "__@m2w=line will take several years to complete__"
- @m3 Three years later | __@m3w* It was still there__
small Microsoft, October 2023, and quarterly report for September 30, 2026
--- @kig
# Koala Inc. __@ti4=yellow does nothing__
[left 42]
image unread 1:1 w=520
[right]
big @kg1 Does it owe the $63,000 now?
list plain
- @kg2 __@kg2w Not yet__
- @kg3 But the chance to talk first // __@kg3w=yellow has passed__
```

Koala's case doesn't go that fast. In March, it gets a letter that [ti1] makes an offer. [t1] The agent wants [t1w] $63,000. [t2] If Koala doesn't agree, it can go to [t2w] IRS Appeals, [t3] and it has [t3w] 30 days to ask. [t4] So this [t4w] isn't a bill. [t5] It's a step that [t5w] the IRS added by itself, and no law asks for it. [apl] What's Appeals? It's part of the IRS, but it's [ti2] separate from the people who do the audits. [ap1] It's called the Independent Office of Appeals. [ap2] You sit down and talk, with [ap2w] no judge, and no courtroom. [ap3] Appeals asks how likely the IRS is to [ap3w] win in court. [ap4] If that isn't certain, it can [ap4w] settle for less. [mic] That can take a while. In 2023, the IRS told [ti3] Microsoft [m1] that it wanted another [m1w] $28.9 billion of tax, for ten years of returns. [m2] Microsoft said that it would go to Appeals, and that this, quote, [m2w] "will take several years to complete." [m3] Three years later, it was [m3w] still there. [kig] And Koala? It never opens the letter, and it [ti4] does nothing. [kg1] Does it owe the $63,000 now? [kg2] [kg2w] Not yet. [kg3] But it's lost the chance to [kg3w] talk to Appeals before the next letter.

## The 90-day letter (ninety)

```screen
# The second letter __@ti1 is required by law__
[left 46]
doc Notice of deficiency ;; To Koala Inc.
- @d1 Tax still owed | __@d1w $63,000__
- @d2 To go to Tax Court | __@d2w* 90 days__
[right]
big @d3 Also called the __@d3w 90-day letter__
list plain
- @d4 Without it, the IRS __@d4w cannot assess__ // more income tax
--- @day
# The 90 days __@ti2 start on August 4__
timeline 0..100 pad=60 h=430
- @y1 0 w=330 August 4 ;; __@y1w The IRS mails // the notice__
- @y2 88 w=330 November 2 ;; __@y2w=yellow The last day // to ask the court__
- @y3 span green 0..88 __@y3w* 90 days__
text @y4 It is 150 days if the notice is addressed // __@y4w outside the United States__
--- @lat
# The lawyer comes __@ti3 a week late__
[left 42]
image too-late 1:1 w=520
[right]
big @l1 __@l1w=yellow The door is closed__
list plain
- @l2 The IRS __@l2w cannot give more time__
- @l3 Now it __@l3w assesses the $63,000__, // and it can collect
--- @two
# Keep __@ti4 the two letters__ apart
table | The 30-day letter | The 90-day letter
- @w1 Does the law ask for it? | __@w1a No__ | __@w1b* Yes__
- @w2 Where can you go? | __@w2a* IRS Appeals__ | __@w2b* Tax Court__
- @w3 If you do nothing | __@w3a The next letter comes__ | __@w3b=yellow* You owe the tax__
```

In August, a second letter comes, and this one is [ti1] required by law. It's a notice of deficiency. [d1] A deficiency is [d1w] the tax that the IRS says you still owe. [d2] It gives Koala [d2w] 90 days to go to Tax Court, [d3] so people call it [d3w] the 90-day letter. [d4] And without it, the IRS [d4w] can't assess more income tax after an audit. [day] The clock starts [ti2] on August 4, [y1] when [y1w] the IRS mails it. [y3] Koala has [y3w] 90 days, [y2] so [y2w] the last day is November 2. [y4] It would be 150 days if the notice was addressed to somebody [y4w] outside the United States. [lat] Koala's lawyer gets to the Tax Court [ti3] a week late, [l1] and [l1w] the door is closed. [l2] The IRS [l2w] can't give Koala more time. [l3] It [l3w] assesses the $63,000, and it can start to collect. [two] So keep [ti4] the two letters apart. [w1] The law [w1a] doesn't ask for the first one, [w1b] but it does ask for the second. [w2] The first can take you to [w2a] Appeals, and the second to [w2b] Tax Court. [w3] If you ignore the first one, [w3a] the next letter comes. But if you ignore the second, [w3b] you owe the tax.

## Three courts (courts)

```screen
# Only one court lets you __@ti1 go before you pay__
[left 44]
image three-courts-fork 3:2 w=620
[right]
cap @r1 __@r1w* Go first, pay later__
list plain
- @r2 __@r2w Tax Court__
- @r3 Within the 90 days
cap @r4 __@r4w* Pay first, then sue for a refund__
list plain
- @r5 __@r5w District Court__
- @r6 __@r6w Court of Federal Claims__
--- @who
# And only one court __@ti2 has a jury__
[left 40]
image jury 4:3 w=560
[right]
table | Who decides
- @j1 Tax Court | __@j1w A judge who knows tax__
- @j2 District Court | __@j2w* A judge, or a jury__
- @j3 Federal Claims | __@j3w A judge__
--- @sue
# Koala Inc. can still __@ti3 pay, and sue for a refund__
svg h=450
<trail y="268" stops="s1 170, s2 590, s3 1010, s4 1400" />
<g data-at="s1"><picture name="check" x="170" y="220" width="220" height="200" /><text x="170" y="350" text-anchor="middle" hl="s1w">Pay the $63,000</text></g>
<g data-at="s2"><picture name="form" x="590" y="220" width="220" height="200" /><text x="590" y="350" text-anchor="middle" hl="s2w">Claim a refund</text></g>
<g data-at="s3"><picture name="hourglass" x="1010" y="220" width="220" height="200" /><text x="1010" y="350" text-anchor="middle" hl="s3w">Wait for a no</text><text class="ax" x="1010" y="400" text-anchor="middle" hl="s3x">Or for 6 months</text></g>
<g data-at="s4"><picture name="courthouse" x="1400" y="220" width="220" height="200" /><text x="1400" y="350" text-anchor="middle" hl="s4w">Sue</text><text class="ax" x="1400" y="400" text-anchor="middle" hl="s4x">Within 2 years</text></g>
--- @app
# If you lose, you __@ti4 can appeal__
table | The appeal goes to
- @q1 Tax Court | The Court of Appeals __@q1w for your circuit__
- @q2 District Court | The Court of Appeals __@q1w for your circuit__
- @q3 Federal Claims | __@q3w* The Federal Circuit__
text @q4 The Supreme Court __@q4w picks very few tax cases__
```

Is that the end for Koala? No, because there are three courts, and [ti1] only one lets you go before you pay. [r1] [r1w] If you don't want to pay first, [r2] you go to [r2w] Tax Court, [r3] and you do it within the 90 days. [r4] Or [r4w] you pay the tax first, and then you sue the government for a refund. [r5] For that, you go to [r5w] a U.S. District Court, [r6] or to [r6w] the Court of Federal Claims, in Washington. [who] And only one court [ti2] has a jury. [j1] In Tax Court, [j1w] a judge decides, and tax is all that this judge does. [j2] In District Court, [j2w] you can ask for a jury. [j3] And in Federal Claims, [j3w] it's a judge again. [sue] So Koala still has a way to [ti3] sue. [s1] First, it [s1w] pays the $63,000. [s2] Then it [s2w] asks the IRS for a refund. [s3] It waits until the IRS [s3w] says no, [s3x] or until six months have passed. [s4] And then it can [s4w] sue, [s4x] within two years after the IRS mails its no. [app] And if you lose, you [ti4] can appeal. [q1] From Tax Court [q2] or District Court, your case goes to the Court of Appeals [q1w] for your circuit, which is the part of the country where you live. [q3] From Federal Claims, it goes to [q3w] the Federal Circuit. [q4] The Supreme Court [q4w] takes very few tax cases.

## Which court would you pick? (choose)

```screen
# __@ti1 Three taxpayers__ have to choose
cards h=250
- @i1 ![worried] Iris ;; Owes $45,000, and // __@i1w cannot pay it__
- @i2 ![factory] Polar Inc. ;; Can pay $400,000, // and __@i2w wants a jury__
- @i3 ![painter] Otto ;; Owes $18,000, and // __@i3w wants it simple__
--- @ans
# __@ti2 What each one wants__ points to a court
table | What matters | The court
- @x1 Iris | __@x1w Cannot pay first__ | __@x1a* Tax Court__
- @x2 Polar Inc. | __@x2w Wants a jury__ | __@x2a* District Court__
- @x3 Otto | __@x3w $50,000 or less__ | __@x3a* A small tax case, // in Tax Court__
--- @sml
# A small tax case __@ti3 has a catch__
[left 38]
image judge 1:1 w=470
[right]
list
- (v@z1) @z1 It is __@z1w informal__
- (v@z2) @z2 You __@z2w do not pay first__
- (x@z3) @z3 You __@z3w=yellow* can never appeal__
```

Now let's pick a court for [ti1] three taxpayers. [i1] Iris got a notice for $45,000, and [i1w] she can't pay it. [i2] Polar has $400,000 at stake. It has the money, and it thinks that [i2w] a jury would be on its side. [i3] And Otto, a painter, got a notice for $18,000, and [i3w] he'd like to keep it simple. [ans] Look at [ti2] what each one wants. [x1] Iris [x1w] can't pay first, [x1a] so it's Tax Court. [x2] Polar [x2w] wants a jury, [x2a] so it pays, and goes to District Court. [x3] And Otto's tax is [x3w] $50,000 or less for the year. [x3a] So he can ask for a small tax case, which is a part of Tax Court. [sml] That has [ti3] a catch. [z1] It's [z1w] informal, [z2] and he [z2w] doesn't pay first. [z3] But if Otto loses, he [z3w] can't appeal.

## Interest never waits (interest)

```screen
# Interest starts on __@ti1 the first due date__
timeline pad=0 0..36 h=430
- @v0 year gray 0..12 2024
- @v0 year gray 12..24 2025
- @v0 year gray 24..36 2026
- @v1 3.5 w=330 April 15 ;; __@v1w The return was due__
- @v2 9.5 w=300 October 15 ;; __@v2w It was filed__
- @v3 34 w=300 November ;; __@v3w The tax is paid__
- @v4 span green 3.5..34 __@v4w* Interest on the $63,000__
text @v5 Filing later, with an extension, __@v5w=yellow does not stop it__
--- @rat
# It is __@ti2 not a penalty__
[left 38]
image coins 1:1 w=450
[right]
list
- @u1 The rate __@u1w can change every quarter__
- @u2 Interest is added __@u2w every day__
- (x@u3) @u3 A good reason __@u3w=yellow* does not excuse it__
- @u4 The IRS drops it only // for __@u4w its own mistakes__, and rarely
--- @cok
# For Coca-Cola, it __@ti3 more than doubled the bill__
logo coca-cola
stack @cok max=6 What it paid in 2024: __@g5 about $6 billion__
- @g1 green 2.7 __@g1w $2.7 billion__ ;; The tax, for 2007 to 2009
- @g2 gray 3.3 __@g2w Interest__
text @g3 It paid before it appealed, __@g4* so the interest would stop__
small Coca-Cola, quarterly report (Form 10-Q), October 2026
--- @rfd
# Sometimes, __@ti4 the IRS pays the interest__
timeline 0..100 pad=60 h=430
- @h1 0 w=330 March 1 ;; __@h1w You file, and // ask for a refund__
- @h2 45 w=300 April 15 ;; __@h2w The return // is due__
- @h3 90 w=330 May 30 ;; __@h3w The last day // without interest__
- @h4 span green 45..90 __@h4w* 45 days__
text @h5 It counts from the due date, or from the day you file, __@h5w if that is later__
```

And all this time, something else is growing. Interest starts on [ti1] the first due date, and it runs until you pay. [v0] Koala's return was for 2023. [v1] It [v1w] was due on April 15, 2024. [v2] Koala had an extension, and [v2w] filed in October. [v3] And say that it [v3w] pays in November 2026. [v4] It owes [v4w] interest for all of that time. [v5] The extension [v5w] doesn't change that. [rat] Interest is [ti2] not a penalty. [u1] The rate [u1w] can change every quarter, [u2] and interest is added [u2w] every day, on top of the interest from before. [u3] With a penalty, a good reason can help you. With interest, [u3w] it can't. [u4] The IRS can drop it in a few rare cases, such as [u4w] a long delay that was its own fault. [cok] Go back to Coca-Cola. In 2024, [g1] the tax was set at [g1w] $2.7 billion. [g2] But some of it was from 2007, so [g2w] the interest was even more than the tax. [g5] In all, it was about $6 billion, [ti3] more than double. [g3] Coca-Cola paid it before it appealed, [g4] so that the interest would stop. [rfd] Sometimes, it's [ti4] the IRS that pays the interest, on a refund. But it gets some time first. [h1] Say that [h1w] you file on March 1, and ask for a refund. [h2] The return [h2w] is due on April 15. [h4] The IRS has [h4w] 45 days from then, [h3] so if it pays you by [h3w] May 30, there's no interest. [h5] And if you file after April 15, the 45 days start [h5w] on the day you file.

## The whole path on one screen (recap)

```screen
# Know the letter, and you know the next step
recap
- @r1 :calculator: A math error notice | @r1 Ask within __@y1* 60 days__
- @r2 :mail: The 30-day letter | @r2 __@y2* IRS Appeals__
- @r3 :file-text: The 90-day letter | @r3 __@y3* Tax Court__, or you owe it
- @r4 :wallet: Tax Court | @r4 __@y4* You do not pay first__
- @r5 :users: District Court | @r5 Pay first, and __@y5* you can get a jury__
- @r6 :clock: Interest | @r6 Runs from __@y6* the first due date__
```

Here's the whole path. [r1] For a math error notice, ask the IRS to take the tax off within [y1] 60 days. [r2] The 30-day letter can take you to [y2] IRS Appeals. [r3] The 90-day letter can take you to [y3] Tax Court, and if you miss it, you owe the tax. [r4] Tax Court is the only one where [y4] you don't pay first. [r5] District Court is the only one [y5] with a jury. [r6] And interest runs from [y6] the first due date, whatever you do.

## Where to go next (outro)

So when you read a question about the IRS and a letter, find out which letter it is, and count the days. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a client who gets a 30-day letter. [next] In the next video, the deadline is on the other side: how long the IRS has to come back for more tax. [date] See you there.
