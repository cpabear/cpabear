---
number: 12.3
title: Two pension plans, // two sets of statements
subtitle: Whoever takes the risk decides what gets reported
bear: fishing
voice: Brendon
spoken: shine
links: Financial Statements of Employee Benefit Plans: the chapter, its practice questions, and a simulation
---

## Two people retire (hook)

```screen
# A retirement plan has __@h0* its own financial statements__
cards h=280
- @h1 ![mailbox] Defined benefit plan ;; __@h1b* A check__ every month, for life
- @h2 ![jar-tagged] Defined contribution plan ;; __@h2b* An account__ with your name on it
--- @fr
# Two friends retire __@fr1 on the same Friday__
[left 38]
image elder-bears 1:1 w=480
[right]
list plain
- @fa One worked at __@fa1b Grizzly Inc.__
- @fb The other worked at __@fb1b Koala Inc.__
--- @tw
# The next week, the market __@tw1 falls 20%__
[left 32]
image share-drop 1:1 w=400
[right]
table What they get | Before | After
- @a Grizzly Inc. pension, a month | ((@a1=black $2,000)) | @a2 ((@a2+0.5 $2,000))
- @b Koala Inc. 401(k) | ((@b1=black $500,000)) | @b2 ((@b2+0.4 $400,000))
text @lo Both plans lost money, but __@lo1* one friend felt it__
```

A retirement plan isn't just a promise. It has [h0] financial statements of its own, and what's in them depends on the kind of plan. [h1] In a defined benefit plan, you get [h1b] a check every month. That's a pension. [h2] In a defined contribution plan, you get [h2b] an account with your name on it, like a 401(k). [fr] Here's how different they are. Two friends retire [fr1] on the same Friday. [fa] One worked at [fa1b] Grizzly Inc., [fb] and the other worked at [fb1b] Koala Inc. [tw] The next week, the stock market [tw1] falls 20%. [a] The one from Grizzly gets a pension, [a1] $2,000 a month. The next check comes, [a2] and it's still $2,000. [b] The one from Koala has a 401(k), with [b1] $500,000 in it. Now [b2] it has $400,000. [lo] Both plans lost money that week, but [lo1] only one of the friends felt it. [title] In this video, we'll see [promise] what each plan promises, and [whose] whose statements these are. Then we'll look at [both] what both plans show, [only] the number that only one of them has, [where] where that number goes, [changes] why it changes, [dates] and its date. At the end, we'll sort out [sorting] which line goes with which plan, and [notes] what the notes add.

## What each plan promises (promise)

```screen
# Grizzly Inc. promises __@g0* a benefit__
[left 38]
image retired 1:1 w=460
[right]
eq @g1 2% | @g2 × 20 years | @g3 × $60,000 | @g4 = ((@g4+0.4 $24,000))
text @g5 A year, or ((@g5b $2,000)) a month, for life
text @g6 If markets fall, __@g6b* Grizzly Inc. pays in more__
--- @ko
# Koala Inc. promises __@k0* a deposit__
[left 38]
image jar-pour 1:1 w=460
[right]
eq @k1 6% | @k2 × $60,000 | @k3 = ((@k3+0.4 $3,600))
text @k4 A year, into __@k4b your own account__
text @k5 If markets fall, __@k5b* your account shrinks__
--- @ri
# So who has __@r0 the risk__?
buckets h=230
- @r1 ![mailbox] Defined benefit
  - @r1b __@r1b* The company__ has the risk
  - @r3 So the plan __@r3b* reports a promise__
- @r2 ![jar-tagged] Defined contribution
  - @r2b __@r2b* You__ have the risk
  - @r4 So there is __@r4b* no promise to report__
```

It comes down to what the company promises. Grizzly has a defined benefit plan, so it promises [g0] the benefit itself. That usually comes from a formula. [g1] Say it's 2% [g2] for each year of work, and our friend worked for 20 years, [g3] with final pay of $60,000. [g4] That's $24,000 a year, [g5] or [g5b] $2,000 a month, for life. [g6] If the investments do badly, the promise doesn't change, so [g6b] Grizzly has to pay in more. [ko] Koala only promises [k0] a deposit. [k1] Say it's 6% [k2] of the same $60,000. [k3] So Koala puts in $3,600 a year, [k4] into [k4b] your own account, and then it's done. [k5] If the investments do badly, [k5b] your account shrinks, and nobody makes it up. [ri] So who has [r0] the risk? [r1] In a defined benefit plan, [r1b] the company does. [r2] In a defined contribution plan, [r2b] you do. And you'll see that in the reports. [r3] Grizzly's plan has to [r3b] say what it's promised. [r4] Koala's plan owes you what's in your account, [r4b] and nothing else.

## Whose statements are these? (whose)

```screen
# The plan reports __@w0* on itself__
svg h=500
<g data-at="g"><building x="40" y="110" width="240" height="250" /><text x="160" y="434" text-anchor="middle" font-weight="500" hl="g1">Grizzly Inc.</text></g>
<road y="236" from="340" to="660" data-at="c" /><text data-at="c" x="500" y="176" text-anchor="middle" class="ax">Money goes in</text>
<g data-at="p"><picture name="plan-trust-building" x="830" y="370" width="290" height="290" /><text x="830" y="434" text-anchor="middle" font-weight="500" hl="p2">The plan's trust</text></g>
<road y="236" from="990" to="1240" data-at="b" /><text data-at="b" x="1115" y="176" text-anchor="middle" class="ax">Checks go out</text>
<g data-at="b"><picture name="retired" x="1400" y="370" width="270" height="270" /><text x="1400" y="434" text-anchor="middle" font-weight="500">Retirees</text></g>
--- @q
# The readers have __@q0 one question__
[left 38]
image plan-booklet-readers 1:1 w=500
[right]
big @q1 Is there enough in there __@q1+0.8 to pay me__?
text @q2 Every number in the report __@q2+0.8* helps to answer it__
```

So whose reports are these? [g] In FAR, you met pensions on [g1] the company's own statements. This is the other side. [p] A plan is usually a trust, and [p2] the trust is separate from the company. [c] Grizzly puts money in. [b] The trust invests it, and sends the checks out to people who've retired. These statements belong to the plan, so it reports [w0] on itself. [q] And the people who read them have [q0] one question. [q1] Is there enough in there to pay me? [q2] Keep that in mind, because every number in these reports helps to answer it.

## What both plans present (both)

```screen
# First: what the plan has __@s0* for benefits__
[left 60]
statement Grizzly Inc. Pension Plan ;; Net assets available for benefits | Year 2
- @s1 __@s1b Investments, at fair value__ | $8,800,000
- @s2 __@s2b Contributions receivable__ | 250,000
- @s3 __@s3b Accrued expenses__ | (50,000)
- (total) @s4 __@s4+0.4* Net assets__ | $9,000,000
[right]
image plan-investments 1:1 w=400
--- @ch
# Second: __@c0* what changed__ during the year
buckets h=220
- @c1 ![jar-pour] What came in
  - @c2 __@c2b Contributions__
  - @c3 __@c3b Earnings__ on the investments
- @c4 ![check] What went out
  - @c5 __@c5b Benefits__
  - @c6 __@c6b Expenses__ of the plan
--- @cf
# __@f0=yellow* No statement of cash flows__ is required
[left 38]
image apartments 1:1 w=460
[right]
list plain
- @f1 A plan __@f1b may add one__
- @f2 It helps when the money is in things // that are __@f2b hard to sell__
```

Every plan presents two statements, and the first one shows what it has [s0] for benefits. Its full name is the statement of net assets available for benefits, and it's a lot like a balance sheet. [s1] The investments are there, [s1b] at fair value, because that's what could really pay people. [s2] So is any contribution that Grizzly [s2b] still owes the plan. [s3] You take off [s3b] the plan's own unpaid bills. [s4] And what's left is $9,000,000. [ch] The second statement shows [c0] what changed during the year. [c1] On one side is what came in: [c2] [c2b] contributions, [c3] and [c3b] what the investments earned. [c4] On the other side is what went out: [c5] [c5b] benefits, [c6] and [c6b] the cost of running the plan. [cf] And there's something missing. Neither plan has to present [f0] a statement of cash flows. [f1] A plan [f1b] may add one, [f2] and it's a good idea if its money is in things that are [f2b] hard to sell, like buildings.

## The number only one plan has (only)

```screen
# $9,000,000: __@n0 is that enough__?
[left 38]
image promised-benefits 1:1 w=480
[right]
big @nn You can't tell yet
text @nn2 What has the plan __@nn3* promised__?
--- @ac
# __@ac1 An actuary__ measures the promise
[left 38]
image hourglass 1:1 w=440
[right]
list plain
- @n1 Take the benefits that people // have __@n1b* earned so far__
- @n2 Work out their __@n2b* value today__
- @n3 The name: __@n3b* accumulated plan benefits__
--- @st
# The plan is __@u2=yellow* $1,000,000 short__
stack max=10000000 What the plan has: $9,000,000
- @v gray 9000000 $9,000,000 ;; Net assets
- @u (hatch) 1000000 $1,000,000 ;; Short
stack max=10000000 What it has promised so far: __@vt $10,000,000__
- @v1 green 5500000 $5,500,000 ;; Already retired
- @v2 green 3700000 $3,700,000 ;; __@v2b Vested__
- @v3 green 800000 $800,000 ;; Not vested
--- @kk
# Koala Inc.'s plan has __@kk1* nothing to work out__
[left 38]
image jar-tagged 1:1 w=460
[right]
big @kk2 What is in the accounts // is __@kk3* what it owes__
```

So let's go back to the readers' question. Grizzly's plan has $9,000,000. [n0] Is that enough? [nn] You can't tell yet, [nn2] because you don't know what the plan has [nn3] promised. So a defined benefit plan needs one more number. [ac] It comes from [ac1] an actuary, somebody who measures promises that stretch over many years. [n1] They take the benefits that people have [n1b] earned so far, [n2] and work out [n2b] what those are worth today. [n3] The name for that is [n3b] accumulated plan benefits. [st] [v] Here's what Grizzly's plan has, $9,000,000. And here's what it's promised. [v1] $5,500,000 goes to people who are already retired. [v2] $3,700,000 is for people who are still waiting, but who've [v2b] vested. That means it's theirs, even if they quit. [v3] And $800,000 isn't vested yet. [vt] That's $10,000,000 in all, [u] so the plan is [u2] $1,000,000 short. We say that it's underfunded. [kk] And Koala's plan? It has [kk1] nothing to work out. [kk2] What's in the accounts [kk3] is what it owes.

## Where that number goes (where)

```screen
# Should you __@w0 subtract the promise__?
[left 38]
image scale 1:1 w=440
[right]
eq @w1 $9,000,000 | @w2 - $10,000,000
text @w3 Don't. It is __@w4=yellow* not a liability__ // on the statement of net assets
--- @ff
# Only a bill __@ff1* comes off net assets__
fork
- @f1 Is it a bill that the plan owes today? | @f1b Yes > Take it off // net assets | No
- @f2 (end) Report it __@f2b* beside net assets__
text @f3 The reader __@f3b compares the two__
--- @pl
# It goes in one of __@p0 three places__
cards h=230
- @p1 ![report] A statement ;; __@p1b* Its own__
- @p2 ![report-anatomy] A combined statement ;; __@p2b* With net assets__
- @p3 ![notes] The notes ;; __@p3b* As a schedule__
text @p4 But __@p4b* all of it__ goes in the same place
```

Here's a mistake that's easy to make. [w1] You see $9,000,000 of net assets, [w2] and $10,000,000 of promises, and you want to [w0] subtract. [w3] Don't. The promise is [w4] not a liability on that statement. [ff] Only a bill [ff1] comes off net assets. [f1] So ask if it's a bill that the plan owes today, like a fee to its bank. [f1b] If it is, take it off. But the promise is owed over many years, [f2] so you report it [f2b] beside net assets, [f3] and the reader [f3b] compares the two. [pl] The plan can pick from [p0] three places. [p1] The promised benefits can have [p1b] a statement of their own. [p2] They can go [p2b] on the same statement as the net assets. [p3] Or they can go [p3b] in the notes. [p4] What the plan can't do is split them up. [p4b] All of it goes in the same place.

## Why the promise changed (changes)

```screen
# The promise needs __@c0* its own story__
bridge h=430 $
- @s (start) January 1 | 9700000
- @e Earned | +620000
- @i Interest | +580000
- @p Paid | -900000
- @t (total) December 31 | 10000000
text @pb The same __@pb1 $900,000__ comes off net assets
--- @as
# What else could __@a0 change the promise__?
cards h=230
- @a1 ![elder-bears] A new assumption ;; Such as __@a1b* how long people live__
- @a2 ![notes-check] A change to the plan ;; Such as __@a2b* a better formula__
text @a3 If it is significant, __@a3b* it has to be shown__
```

A defined benefit plan also has to show why that number changed, and so the promise gets [c0] its own story. [s] It started the year at $9,700,000. [e] People worked for another year, so they earned $620,000 more. [i] Everybody's a year closer to being paid, so there's $580,000 of interest. [p] And $900,000 went out in checks. [t] That's how you get to $10,000,000. [pb] And notice that [pb1] the same $900,000 comes off net assets, on the other statement. [as] Two other things can [a0] change the promise. [a1] One is a new assumption. If the actuary now thinks that [a1b] people will live longer, they'll get more checks, so the promise goes up. [a2] The other one is a change to the plan itself, [a2b] like a better formula. [a3] If either one is significant, [a3b] the plan has to show what it did.

## Which date? (dates)

```screen
# Measure both __@d0* on the same day__
timeline 0..2 pad=170
- @d1 0 January 1, Year 2 ;; The promise, // measured here
- @d2 2 December 31, Year 2 ;; Net assets, // measured here
text @d3 These two __@d3b=yellow don't match__
--- @fx
# An older promise needs __@x0* older net assets__
[left 38]
image calendar 1:1 w=440
[right]
text @x1 If the promise is from __@x1b the start of the year__, add:
list ticks
- @x2 Net assets __@x2b on that date__
- @x3 The changes for __@x3b the year before__
```

There's one more thing to watch, and it's the date. The best way is to measure the promise and the net assets [d0] on the same day, at the end of the year. But an actuary's work takes time, so the plan may measure the promise [d1] at the start of the year instead. [d2] The net assets are still from the end of the year. [d3] Now the two [d3b] don't match. You'd be comparing last year's promise with this year's money. [fx] So the plan has to add something [x0] older, to go with it. [x1] If the promise is from [x1b] the start of the year, [x2] it also shows net assets [x2b] on that date, [x3] and the changes for [x3b] the year before. Then you can compare.

## Whose report is it? (sorting)

```screen
# Pension plan, 401(k), __@q0 both, or neither__?
table What you find | Ask this | Whose report?
- @t1 Loans to the members | @t1b Is there an account? | @t1c ((@t1c+0.3 The 401(k)))
- @t2 How long people live | @t2b Is there a check for life? | @t2c ((@t2c+0.3 The pension plan))
- @t3 Benefits paid | @t3b Do both pay people? | @t3c ((@t3c+0.3 Both))
- @t4 A statement of cash flows | @t4b Is it required? | @t4c ((@t4c+0.3=black Neither))
```

Now you can tell whose report a line belongs in: the pension plan's, the 401(k)'s, [q0] both, or neither. [t1] Start with loans to the members. [t1b] You can only borrow from an account with your name on it, [t1c] so that's the 401(k). [t2] The next is how long people are expected to live. [t2b] That matters if you've promised them a check for life, [t2c] so it's the pension plan. [t3] Benefits paid? [t3b] Both of them pay people, [t3c] so it's both. [t4] And a statement of cash flows? [t4b] Nobody has to give you that one, [t4c] so it's neither.

## What the notes add (notes)

```screen
# What goes __@nb0 in both__?
[left 38]
image notes 1:1 w=440
[right]
list plain
- @nb1 What the plan __@nb1b is, and how it works__
- @nb2 How its __@nb2b investments__ are measured
--- @nc
# The rest __@n0* follows the promise__
buckets h=220
- @p ![mailbox] The pension plan adds
  - @p1 The actuary's assumptions
  - @p2 How the company funds it
  - @p3 Who is paid first // if the plan ends
- @k ![jar-tagged] The 401(k) adds
  - @k1 How deposits are divided
  - @k2 How people choose investments
  - @k3 What happens to money // that people __@k3b give up__
```

Last, there are the notes. Some things go [nb0] in both: [nb1] what the plan [nb1b] is, and how it works, [nb2] and how its [nb2b] investments are measured. [nc] After that, the notes [n0] follow the promise. [p] The pension plan explains [p1] the actuary's assumptions, [p2] how the company funds it, [p3] and who gets paid first if the plan ends. [k] The 401(k) explains the accounts: [k1] how the deposits are divided, [k2] how people choose their investments, [k3] and what happens to the money that people [k3b] give up, because they left before it was theirs.

## The two plans (recap)

```screen
# Ask __@k0 who has the risk__
recap
- @k1 :building-2: Defined benefit | @k1b __@k1c* The company__ has the risk
- @k2 :user: Defined contribution | @k2b __@k2c* The employee__ has the risk
- @k3 :copy: Both plans | @k3b __@k3c* Net assets__, and the changes
- @k4 :mailbox: Only defined benefit | @k4b __@k4c* The promise__, and why it changed
- @k5 :calendar-days: The date | @k5b __@k5c* The same day__ as net assets
- @k6 :banknote-x: Cash flows | @k6b __@k6c* Not required__
```

So when you see a plan, [k0] ask who has the risk. [k1] In a defined benefit plan, [k1b] [k1c] the company does. [k2] In a defined contribution plan, [k2b] [k2c] the employee does. [k3] Both plans present [k3b] [k3c] net assets, and the changes. [k4] Only the defined benefit plan reports [k4b] [k4c] a promise, and why it changed. [k5] The best date for it is [k5b] [k5c] the same day as the net assets. [k6] And cash flows [k6b] [k6c] aren't required from either one.

## Where to go next (outro)

[links] So when you see a retirement plan, find out who'd be hurt if the market fell. That tells you what to expect in its report. [next] In the next video, we'll go inside Koala's 401(k), and follow everything that goes in and out of it for a year.
