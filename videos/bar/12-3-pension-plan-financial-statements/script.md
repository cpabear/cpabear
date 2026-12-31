---
number: 12.3
title: Two pension plans, // two sets of statements
subtitle: Whoever takes the risk decides what gets reported
bear: fishing
links: Financial Statements of Employee Benefit Plans: the chapter, its practice questions, and a simulation
---

## Two people retire (hook)

```screen
# The market falls 20% right after they retire
[left 42]
image pension-nest-egg 1:1 w=440
[right]
table | Before | After
- @a Pension, a month | $2,000 | @a2 $2,000
- (hl@b2+0.6) @b 401(k) account | $500,000 | @b2 $400,000
```

Two friends retire on the same Friday. One worked at Grizzly, and the other worked at Koala. The next week, the stock market falls 20%. [a] The one from Grizzly gets a pension, $2,000 a month. The check comes, [a2] and it's still $2,000. [b] The one from Koala has a 401(k), and it had $500,000 in it. Now [b2] it has $400,000. Both companies had a retirement plan. Both plans lost money that week. But only one of the friends felt it. [title] In this video, you'll see why the two plans work so differently, and why one of them has to report a number that the other one doesn't even have.

## What each plan promises (promise)

```screen
# One promises a check, and one promises a deposit
buckets h=180
- @g ![retired] Grizzly: defined benefit
  - @g1 Promises $2,000 a month, later
  - @g2 If markets fall, Grizzly pays in more
  - @g3 **The plan reports that promise**
- @k ![report] Koala: defined contribution
  - @k1 Promises 6% of pay, now
  - @k2 If markets fall, the account shrinks
  - @k3 **The plan has no promise to report**
```

It comes down to the promise. [g] Grizzly has a defined benefit plan. [g1] It promises a benefit, so much a month, and that usually comes from a formula with your pay and your years on the job. [g2] If the investments do badly, the promise doesn't change. So Grizzly has to put in more. Grizzly has the risk. [k] Koala has a defined contribution plan. A 401(k) is one of those. [k1] It promises a deposit, like 6% of your pay, into an account with your name on it. After that, Koala's done. [k2] If the investments do badly, your account is smaller, and nobody makes it up. You have the risk. That difference is going to show up in the reports. [g3] Only Grizzly's plan has to say what it's promised. [k3] Koala's plan owes you what's in your account, and nothing else.

## Whose statements are these? (whose)

```screen
# The plan reports on itself
svg h=470
<building x="90" y="110" width="240" height="250" /><text x="210" y="424" text-anchor="middle" font-weight="500">Grizzly Inc.</text>
<road y="236" from="400" to="860" data-at="c" /><text data-at="c" x="630" y="176" text-anchor="middle" class="ax">Contributions</text>
<g data-at="p"><icon name="piggy-bank" x="990" y="160" size="150" /><text x="990" y="424" text-anchor="middle" font-weight="500">The plan's trust</text></g>
<road y="236" from="1120" to="1440" data-at="b" /><text data-at="b" x="1280" y="176" text-anchor="middle" class="ax">Benefits</text>
<g data-at="b"><icon name="users" x="1540" y="176" size="120" /><text x="1540" y="424" text-anchor="middle" font-weight="500">Retirees</text></g>
```

In FAR, you met pensions from the company's side, on its own statements. This is the other side. [p] A plan is usually a trust, and it's separate from the company. [c] The company puts money in. [b] The trust invests it, and pays the people who've retired. And the trust has financial statements of its own. The people who read them have one question: is there enough in there to pay me?

## What both plans present (both)

```screen
# Both plans show net assets, and what changed them
[left 54]
statement Grizzly pension plan ;; Net assets available for benefits | Year 2
- @s1 Investments, at fair value | $8,800,000
- @s2 Contributions receivable | 250,000
- @s3 Accrued expenses | (50,000)
- (total) @s4 Net assets | $9,000,000
[right]
list plain
- @c1 Then, the changes ;; For the whole year
- @c2 What came in ;; Contributions and earnings
- @c3 What went out ;; Benefits and expenses
image cash 1:1 w=290
```

Every plan presents two statements, and Koala's do the same thing as Grizzly's. The first one is the statement of net assets available for benefits. It works like a balance sheet. [s1] The investments are there, at fair value. [s2] So is any contribution that the company owes the plan. [s3] You take off what the plan owes, like its own bills. [s4] Grizzly's plan has $9,000,000 left for benefits. [c1] The second one is the statement of changes in net assets. [c2] It shows what came in, [c3] and what went out. There's no statement of cash flows. A plan can add one, and it's a good idea if its money is in things that are hard to sell, like real estate. But neither plan has to.

## The number only one plan has (only)

```screen
# Only Grizzly's plan has a promise to measure
[left 66]
stack max=10000000 What the plan has
- @n gray 9000000 $9,000,000 ;; Net assets
- @u (hatch) 1000000 $1,000,000 ;; Short
stack max=10000000 What it has promised so far
- @v1 green 5500000 $5,500,000 ;; Already retired
- @v2 green 3700000 $3,700,000 ;; Vested
- @v3 green 800000 $800,000 ;; Not vested
[right]
image budget-blueprint-desk 1:1 w=380
```

Now go back to that question. Is there enough? [n] For Grizzly's plan, $9,000,000 doesn't tell you, until you know what's been promised. So a defined benefit plan needs one more number. An actuary takes all the benefits that people have earned so far, and works out what they're worth today. It's called the actuarial present value of accumulated plan benefits. [v1] Part of it goes to people who are already retired. [v2] Part of it belongs to people who aren't being paid yet, but who've vested, so it's theirs even if they quit. [v3] And part of it isn't vested yet. It's $10,000,000 in all. [u] So the plan is $1,000,000 short. We say that it's underfunded. And Koala's plan? There's nothing to work out.

## Where that number goes (where)

```screen
# The promise is not a liability on the first statement
flow
- @f1 Is it owed today, like a bill? | Yes > Take it off net assets | No
- @f2 (end) Report it next to net assets
list plain
- @w1 Three places it can go ;; Its own statement, a combined one, or the notes
- @w2 One rule ;; All of it in one place
```

Here's a mistake that's easy to make. You see $9,000,000 of net assets, and $10,000,000 of promises, and you want to subtract. Don't. [f1] Only things like unpaid bills come off net assets. [f2] The promised benefits are reported beside it, and the reader compares the two. [w1] The plan can give them a statement of their own, or combine them with the net asset statements, or put them in the notes. [w2] It just can't split them up. All of it goes in one place.

## Why the promise changed (changes)

```screen
# The promise needs its own story
[left 68]
bridge h=430 $
- @s (start) January 1 | 9700000
- @e Earned | +620000
- @i Interest | +580000
- @p Paid | -900000
- @t (total) December 31 | 10000000
small @m Changes to the plan, or to the assumptions, get lines of their own.
[right]
image city-bond 1:1 w=380
```

The plan also has to show why that number changed. [s] The promises started the year at $9,700,000. [e] People worked another year, so they earned more. [i] Everybody's a year closer to being paid, so there's interest. [p] And $900,000 went out in checks. That's the same $900,000 that comes off net assets, on the other statement. [t] That's how you get to $10,000,000. [m] And if Grizzly had changed the plan, or if the actuary had changed an assumption, like how long people live, a reader would want to know. So if it's significant, it has to be shown.

## Which date? (dates)

```screen
# An older number needs older statements beside it
timeline 0..2 pad=170
- @d1 span green 0..1 Changes for Year 1, too
- @d1 0 January 1, Year 1
- @d2 1 December 31, Year 1 ;; Benefits measured here
- @d3 2 December 31, Year 2 ;; Better
text @d4 Then show net assets **at that date**
```

There's one more thing about the date. [d3] It's better to measure the benefits at the end of the year, on the same day as the net assets. [d2] But an actuary's work takes time, so the plan's allowed to use the beginning of the year. Then you've got a new problem. You'd be comparing last year's promises with this year's money. [d4] So the plan would also have to show net assets at that earlier date, [d1] and the changes for the year before. That way, the two always match.

## Your turn: whose report is it? (try)

```screen
# Pension plan, 401(k), both, or neither?
[left 62]
list numbers
- @t1 Notes receivable from participants
- @t2 How long people are expected to live
- @t3 Benefits paid
- @t4 A required statement of cash flows
[right]
countdown
image coins 1:1 w=290
--- @done
# The promise sorts most of them for you
[left 68]
table What you find | Whose report?
- @a1 Notes receivable from participants | The 401(k)
- @a2 How long people are expected to live | The pension plan
- @a3 Benefits paid | Both
- @a4 A required statement of cash flows | Neither
[right]
image working-capital-pipes 1:1 w=380
```

Try sorting a few. Where would you expect to find each of these: in the pension plan's report, in the 401(k)'s, in both, or in neither one? [t1] Notes receivable from the participants. [t2] How long people are expected to live. [t3] Benefits paid. [t4] And a statement of cash flows that's required. [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The notes are loans that people took from their own accounts. You need an account for that, so it's the 401(k). [a2] How long people live matters if you've promised them a check for life. That's the pension plan. [a3] Both plans pay benefits. [a4] And neither one has to give you cash flows.

## What the notes add (notes)

```screen
# The notes follow the promise, too
buckets h=180
- @p ![plan] The pension plan adds
  - @p1 The actuary's assumptions
  - @p2 How Grizzly funds it
  - @p3 Who is paid first if it ends
- @k ![exhibits] The 401(k) adds
  - @k1 How deposits are divided up
  - @k2 How people choose investments
  - @k3 What happens to forfeited money
```

The notes work the same way. Both plans describe themselves, and how they measure their investments. Then they split up. [p] The pension plan explains [p1] the assumptions, [p2] the funding, [p3] and who gets paid first if the plan ends, along with what the government's insurance would cover. [k] The 401(k) explains the accounts: [k1] how the deposits are divided, [k2] how you choose your investments, [k3] and what happens to money that people give up when they leave too soon.

## The two plans (recap)

```screen
# Who has the risk?
recap
- @k1 Defined benefit | @k1b The company does
- @k2 Defined contribution | @k2b The employee does
- @k3 Both plans | @k3b Net assets, and the changes
- @k4 Only a defined benefit plan | @k4b Benefits promised, and the changes
- @k5 Cash flows | @k5b Not required
```

So ask who has the risk. [k1] In a defined benefit plan, [k1b] it's the company. [k2] In a defined contribution plan, [k2b] it's the employee. [k3] Both plans present [k3b] net assets, and the changes. [k4] Only the defined benefit plan has a promise to measure, [k4b] so only it reports the accumulated benefits, and why they changed. [k5] And nobody has to [k5b] present cash flows.

## One from the book (question)

Here's one from the book. Bear has a pension, and Polar has a 401(k). You're looking for the one thing that only Bear's plan has to report. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only Bear's plan made a promise
[left 40]
table Who reports it?
- @t1 Net assets | Both plans
- @t2 Pension cost | Bear Co.
- @t3 Each account | Neither plan
- (hl@t4+0.8) @t4 Benefits | Bear's plan
[right]
answers
- @x1 A statement of net assets ... ;; Every plan has one
- @x2 The sponsor's net periodic ... ;; The company's, not the plan's
- @x3 A schedule of each participant's ... ;; Not in either one
- @ok The actuarial present value ...
```

[t1] [x1] Every plan has a statement of net assets, so that doesn't set Bear's apart. [t2] [x2] The pension cost is the tempting one, because only a company with a pension has it. But look at who reports it. That's Bear, in its own statements. The plan doesn't. [t3] [x3] Nobody publishes each person's balance, not even the 401(k). [t4] That leaves the benefits that people have earned. [ok] Bear's plan promised them, so Bear's plan has to say what they're worth.

## Where to go next (outro)

So when you see a retirement plan, find out who'd be hurt if the market fell. That tells you what to expect in its report. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you build a pension plan's statements. [next] In the next video, we'll go inside Koala's 401(k), and follow everything that goes in and out of it for a year. [date] See you there.
