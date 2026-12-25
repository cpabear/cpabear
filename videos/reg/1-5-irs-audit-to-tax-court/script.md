---
number: 1.5
title: From audit to court
subtitle: Two letters, two deadlines, and three courts
bear: balloons
question: MCQ-REG-00051
---

## Two letters (hook)

```screen
# Which letter can Koala afford to miss?
[left 50]
doc A letter in March ;; From the IRS
- We propose more tax: | $63,000
- You may appeal within | @a 30 days
[right]
doc A letter in August ;; From the IRS
- You owe more tax: | $63,000
- Petition a court within | @b 90 days
[full]
text @m Nobody at Koala answered ==@m2 either one==.
```

Koala Inc. got two letters from the IRS last year. They're about the same thing, which is $63,000 of tax. One came in March, [a] and it gave Koala 30 days. The other came in August, [b] and it gave Koala 90 days. [m] Somebody put them both in a drawer, [m2] and nobody answered either one. Now, missing the first letter cost Koala a meeting. But missing the second one cost it something that it can't get back. [title] In this video, we'll follow one tax return from the first visit to the last court, and you'll see what each letter gives you, and what you lose if you let it go.

## The visit (exam)

```screen
# There are three kinds of audit
cards
- @c :mail: By mail ;; One item, such as a donation
- @o :landmark: At an IRS office ;; A few issues, and you bring the records
- @f :briefcase: At your place ;; An agent goes through the books
note @boat What the agent found at Koala ;; $300,000 for a boat: not a business expense
```

Let's go back to the start. The IRS picks returns in a few ways. Sometimes a computer score says that one looks unusual. Sometimes a W-2 or a 1099 doesn't match. And sometimes it's just random. Then there are three ways to look at it. [c] The smallest one is by mail, about one item. [o] The next is at an IRS office, and you bring your records. [f] And the biggest one is a field audit, where a revenue agent comes to you and goes through the books. That's what Koala got. [boat] And the agent found a $300,000 deduction for a boat. Koala says that it's for meeting customers. The agent says that it's for fishing. At a 21% rate, that deduction is worth $63,000 of tax.

## The first letter (thirty)

```screen
# The 30-day letter offers you a meeting
svg h=290
<trail y="124" stops="e 170, t 617, a 1063, n 1510" />
<g data-at="e"><icon name="search" x="170" y="40" size="46" /><text class="sm" x="170" y="188" text-anchor="middle"><tspan font-weight="500">Audit</tspan></text></g>
<g data-at="t"><icon name="mail" x="617" y="40" size="46" /><text class="sm" x="617" y="188" text-anchor="middle"><tspan font-weight="500">30-day letter</tspan><tspan class="ax" x="617" dy="42">What the agent</tspan><tspan class="ax" x="617" dy="42">wants to change</tspan></text></g>
<g data-at="a"><icon name="handshake" x="1063" y="40" size="46" /><text class="sm" x="1063" y="188" text-anchor="middle"><tspan font-weight="500">Appeals</tspan><tspan class="ax" x="1063" dy="42">A meeting,</tspan><tspan class="ax" x="1063" dy="42">if you ask</tspan></text></g>
<g data-at="n"><icon name="alarm-clock" x="1510" y="40" size="46" /><text class="sm" x="1510" y="188" text-anchor="middle"><tspan font-weight="500">90-day letter</tspan><tspan class="ax" x="1510" dy="42">If nobody</tspan><tspan class="ax" x="1510" dy="42">agreed</tspan></text></g>
note @s Appeals can settle ;; It thinks about who would win in court
```

[e] The audit's over, and Koala doesn't agree. So what happens? [t] The IRS sends the 30-day letter. It says what the agent wants to change, and it gives you 30 days to ask for Appeals. [a] Appeals is a separate office inside the IRS. It's an informal meeting, and there's no judge. [s] And Appeals can do something that the agent can't. It can think about who'd win in court. If the IRS might lose on the boat, Appeals might settle for half. A lot of cases end right there. But what if you don't settle? Or what if you never answer, like Koala? [n] Either way, you go to the same place. You get the second letter. So missing the first one costs you a good chance to settle, but it doesn't end anything.

## The second letter (ninety)

```screen
# The 90-day letter has a deadline that won't move
timeline 0..160 pad=90
- @z 0 Letter mailed
- @d 90 Day 90 ;; Last day to petition
- @w 150 Day 150 ;; If it was sent abroad
- @p span green 0..90 Petition, and don't pay yet
- @late span gray 90..160 Pay first
table tight On day 91 | 
- @a1 Can the IRS bill Koala, and collect? | @a2! Yes
- @b1 Can the IRS give it more time? | @b2! No
- (hl@c3) @c1 Can Koala still go to court? | @c2! Only if it pays first
```

The second letter is the 90-day letter. Its real name is a statutory notice of deficiency, and it's not just a courtesy. The IRS has to send one before it can add more income tax to your bill. [z] From the day it's mailed, [d] you have 90 days to file a petition with the Tax Court. [w] It's 150 if the letter's addressed to somebody outside the United States. [p] If you file in time, you can fight the whole thing without paying the tax first. Koala didn't. So now it's day 91. [late] What can happen? [a1] The IRS can put the $63,000 on Koala's bill, and [a2] start to collect it. [b1] Can Koala call, and ask for another week? [b2] No. The IRS isn't allowed to extend it. [c1] Is it all over, then? [c2] Not quite. Koala can still go to court, but it has to pay the $63,000 first, and then sue to get it back. [c3] That's what was in the drawer.

## Two roads (fork)

```screen
# Pay first, or petition?
tree
- @n The 90-day letter
  - @p Petition ;; Don't pay yet
    - @tc Tax Court ;; No jury
  - @f Pay ;; Then claim a refund, and sue
    - @dc District Court ;; A jury, if you want one
    - @cf Court of Federal Claims ;; No jury
text @who Three courts, and ==@only only one jury==
```

So this letter is where the road splits. [n] [p] If you petition, you don't pay yet, [tc] and there's one place to go. That's the Tax Court. Its judges do nothing but tax, and there's no jury. [f] If you pay, you ask the IRS for a refund, and you sue if it says no, or if six months go by without an answer. After it says no, you have two years to sue. [dc] You can sue in the District Court, the ordinary federal court near you. [cf] Or you can sue in the Court of Federal Claims, in Washington, D.C. [who] So how do you choose? Ask two questions. Can you pay first? If you can't, it's the Tax Court. And do you want a jury? [only] Only the District Court has one, and you can only get there by paying.

## Which court? (pick)

```screen
# Which court would you pick for each of them?
table | What they need | Court
- @a Ava, $45,000 | @a1 Can't pay first | @a2! Tax Court
- @p Polar Inc., $400,000 | @p1 Wants a jury | @p2! District Court
- @k Kai, $18,000 | @k1 Wants it quick and simple | @k2! Tax Court, small case
note @s Small cases ;; $50,000 or less for a year, informal, and no appeal
```

Try three of them. [a] The IRS says that Ava owes $45,000, [a1] and she doesn't have it. Where does she go? [pause 1.5] [a2] The Tax Court. It's the only one that'll hear her before she pays. [p] Polar has the money, and it's sure that ordinary people would see things its way. [p1] It wants a jury. [pause 1.5] [p2] So it pays, and it sues in the District Court. [k] And Kai only has $18,000 at stake. [k1] He wants to walk in, tell his story, and go home. [pause 1.5] [k2] That's the Tax Court again, but as a small case. [s] It's for $50,000 or less for a year, and it's informal. There's a catch, though. If he loses, he can't appeal.

## If you lose (appeal)

```screen
# After the trial, where does an appeal go?
table You lost in | You appeal to
- @t The Tax Court | @t1 The court of appeals for your region
- @d The District Court | @d1 The same one
- (hl@c2) @c The Court of Federal Claims | @c1 The Federal Circuit
note @s The Supreme Court? ;; Only if it agrees to take the case, and it rarely does
```

And what if you lose a regular case? Then you can appeal, and where you go depends on where you were. [t] From the Tax Court, [t1] it's the court of appeals for the part of the country that you live in. [d] From the District Court, [d1] it's the same one. [c] But the Court of Federal Claims has its own. [c1] Those appeals go to the Federal Circuit, no matter where you live. [c2] That's the one to remember, because it's the odd one. [s] After that, there's only the Supreme Court. You can ask it to take your case, but it almost never takes one about tax.

## Before you answer (recap)

```screen
# From the first letter to the last court
recap
- @r1 30-day letter | @r1b Ask for Appeals
- @r2 90-day letter | @r2b Petition, or you have to pay first
- @r3 Tax Court | @r3b No payment first, no jury
- @r4 District Court | @r4b Pay first, and you can have a jury
- @r5 Court of Federal Claims | @r5b Pay first, no jury
```

Here's the whole road. [r1] The 30-day letter [r1b] is your chance to go to Appeals. [r2] The 90-day letter [r2b] is your chance to go to court without paying first, and once it's gone, it's gone. [r3] The Tax Court [r3b] doesn't make you pay, but it has no jury. [r4] The District Court [r4b] has the jury, but you pay first. [r5] And in the Court of Federal Claims, [r5b] you pay first, and there's still no jury.

## One from the book (question)

Here's one from the book. The company has its letter, and it knows what kind of trial it wants. So start with that, and then ask what it'll cost to get it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Follow the jury
[left 46]
table Court | Jury? | Pay first?
- @t Tax | @t1 No | No
- @c Claims | @c1 No | Yes
- (hl@ok) @d District | @d1 Yes | @d2 Yes
[right]
answers
- @ok U.S. District Court, after... ;; The only one with a jury
- @x1 U.S. Tax Court, without... ;; Nothing to pay first, but no jury
- @x2 U.S. Court of Federal Claims... ;; Pays first, and still no jury
- @x3 U.S. Tax Court, under its... ;; $80,000 is too much, and no jury
```

Panda wants a jury. So go down the list, and look for one. [t] The Tax Court? [t1] No jury. [c] The Court of Federal Claims? [c1] No. [d] The District Court? [d1] Yes. [d2] And the price is that Panda has to pay the $80,000 first, and then sue to get it back. [ok] So that's the answer. [x1] If you picked the Tax Court, you were probably thinking of the money. It's true that Panda wouldn't have to pay first, but it'd get a judge. [x2] In the Court of Federal Claims, Panda would pay first, and get a judge anyway. [x3] And the small case has two problems. The limit is $50,000, and there's no jury there, either.

## Where to go next (outro)

So don't put the second letter in a drawer. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on answering a 30-day letter. [next] In the next video, a letter comes about a tax return from years ago, and we'll find out if the IRS waited too long. [date] See you there.
