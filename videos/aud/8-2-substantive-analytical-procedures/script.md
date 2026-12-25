---
number: 8.2
title: Substantive analytical procedures: // expect a number first
subtitle: Work out what it should be, and then look
bear: calculator
strip: Fit | Data | Expect | Compare | Explain
question: MCQ-AUD-00532
links: Analytical Procedures: the chapter, practice questions, and simulations
---

## From the sidewalk (hook)

```screen
# How much rent should this building bring in?
[left 50]
image sidewalk 4:3 ;; An auditor on a sidewalk at dusk, looking up at a large apartment building with most of its windows lit, counting them with a pencil
[right]
table tight Panda Properties |
- @apt Apartments | 400
- @rent Typical rent, a month | $1,500
- @full Occupied | 95%
```

You're across the street from an apartment building. [apt] It has 400 apartments. [rent] They rent for about $1,500 a month, [full] and about 95% of them are occupied. How much rent should the owner have on the books this year? You can work that out right here on the sidewalk, and you haven't seen the books yet. That's the best time to do it. [title] In this video, you'll turn a number like that into audit evidence, and you'll find out what to do when the books don't agree with it.

## A test you can choose (what)

```screen
# One calculation, or 4,560 rent payments
cards
- @tod :files: Tests of details ;; Pick payments, and check them one by one
- @sap :calculator: An analytical procedure ;; Compare the total with your own number
--- @when
# This test is the optional one
table At this stage of the audit | Analytical procedures are
- @pl Planning | @pl Required
- (hl@mid) @mid Substantive testing | @mid Optional
- @fin Overall review, near the end | @fin Required
```

The owner is Panda Properties, and you're auditing its rent. You could do that with tests of details. [tod] There are 380 tenants, and each one paid 12 times. That's 4,560 payments you could pick from. [sap] Or you can work out what the total should be, and see if the books are close. That's a substantive analytical procedure. [when] Now, here's something that the exam likes to ask. [pl] You have to use analytical procedures when you plan the audit, [fin] and again near the end, and that's the next video. [mid] But here in the middle, as evidence about an account, they're optional. If you do use one, there are five steps.

## Does it fit? (fit)

```screen
strip 1
# Step 1: is this number predictable?
table What you are testing | A good fit? | Why
- @f1 Rent, payroll, interest | @f1 Yes | @f1 Many amounts, all alike
- @f2 A lawsuit settlement | @f2 No | @f2 It happens once
- @f3 A significant risk | @f3 Not alone | @f3 Test the details, too
strip done 1 @ok Predictable
```

Step one. Does this test even fit? [f1] It works when there are a lot of small transactions that all behave the same way, like rent, payroll, or interest. That's why it's usually better for the income statement than for the balance sheet. [f2] It doesn't work for something that happens once, like a lawsuit settlement. There's nothing to predict it from. [f3] And if there's a significant risk, it isn't enough by itself. If substantive tests are all you're doing about that risk, some of them have to be tests of details. And in the audit of a public company, that's true for every significant risk. [ok] Rent from 400 apartments? That's a great fit.

## Where did the numbers come from? (data)

```screen
strip 2
# Step 2: can you trust the ingredients?
table The number | It came from | You checked it against
- @d1 400 apartments | Panda | @d1b County property records
- @d2 $1,500 a month | The rent list | @d2b A few signed leases
- @d3 95% occupied | The leasing office | @d3b The controls over its reports
strip done 2 @okd Reliable
```

Step two. Your number is only as good as what goes into it. [d1] Panda says there are 400 apartments. [d1b] So do the county's records, and that's somebody outside the company. [d2] The $1,500 comes from Panda's rent list, [d2b] and you agreed a few of those to signed leases. [d3] And the 95% comes from the leasing office, [d3b] and you tested the controls over its reports. Now, what if that 95% came from the same person who records the rent? Then you'd be comparing the books with themselves. If they were wrong, your number would be wrong in the same way. [okd] These are fine.

## Your number (expect)

```screen
strip 3
# Step 3: work out your own number first
stack max=7200000 400 apartments × $1,500 × 12 months = $7,200,000
- @exp green 6840000 $6,840,000 ;; What you expect
- @emp (hatch) 360000 $360,000 ;; 5% empty
note @prec More detail makes a sharper number ;; By month or by building, instead of one total for the year
strip done 3 @okx $6,840,000
```

Step three. 400 apartments, at $1,500, for 12 months, is $7,200,000. But not all of them are occupied. [emp] Take off the 5% that are empty, [exp] and you expect $6,840,000. [okx] Write that down before you look at the books. If you see their number first, it's very easy to talk yourself into it. [prec] And there's a way to make this better. You could work it out for each month, or each building. A small mistake can hide in a total for the whole year. It's a lot harder to hide it in one month.

## How far is too far? (compare)

```screen
strip 4
# Step 4: set the limit, and then look
svg h=330
<path d="M0 170H1680" stroke="var(--line)" stroke-width="4" />
<g data-at="lim" data-fx="fade"><rect x="336" y="120" width="504" height="100" fill="var(--tint)" /><rect x="336" y="120" width="4" height="100" fill="var(--green)" /><rect x="836" y="120" width="4" height="100" fill="var(--green)" /></g>
<g data-at="start"><path d="M588 104V236" stroke="var(--green)" stroke-width="6" /><text x="588" y="36" text-anchor="middle" font-weight="500">You expect</text><text x="588" y="82" text-anchor="middle">$6,840,000</text></g>
<text data-at="lim" data-fx="fade" x="588" y="286" text-anchor="middle" class="ax">$60,000 either way</text>
<g data-at="rec" data-fx="fade" data-hide="1"><circle cx="1260" cy="170" r="14" fill="var(--text)" /><text x="1260" y="286" text-anchor="middle" font-weight="500">The books</text><text x="1260" y="332" text-anchor="middle">$7,000,000</text></g>
[left 50]
note @risk The higher the risk, the lower the limit ;; Start from performance materiality
[right]
note @gap! $160,000 apart ;; Too far, so find out why
strip done 4 @gap $160,000 apart
```

Step four. The books won't match you to the dollar. So how far off is too far? You decide that now, before you look. It starts with performance materiality, and with how much this test has to prove. [risk] When the risk is higher, the limit is lower, because you want better evidence. [lim] For Panda, it's $60,000 either way. Now you can look. [rec] The books say $7,000,000. [gap] That's $160,000 away from you, and it's well outside the limit. Does that mean that the books are wrong? No. It means that one of you is wrong, and you don't know which one yet.

## Look closer (month)

```screen
strip 5
# Step 5: when did the gap begin?
chart h=420 x=1..12 y=560000..600000:20000 $ xt="1 January, 7 July, 12 December" right=300
- @me line gray 1,570000 12,570000 ;; You expect
- @bk line green 1,570000 6,570000 7,596667 12,596667 ;; The books
note @ask The rents went up in July, says the manager ;; An explanation is not evidence
```

Step five. Find out why. And this is where the detail helps. [me] You expected $570,000 a month. [bk] From January to June, that's exactly what you see. Then in July, it jumps. So now you can ask a much better question. Not "why is your rent high?" but "what happened in July?" [ask] The manager has an answer. A lot of leases were renewed on July 1, and the rent went up. That sounds right. A lot of people would write that down and go to lunch. But an explanation isn't evidence. It's just what the manager said.

## Prove it (prove)

```screen
strip 5
# Check the explanation, then use it
[left 44]
doc Lease renewal ;; Apartment 5C
- Starts | July 1
- Old rent | $1,500
- (hl@new) New rent | $1,600
[right]
table tight
- @was You expected | $6,840,000
- @add 200 × $100 × 6 months | 120,000
- (total) @now You expect now | $6,960,000
- @books The books | 7,000,000
- (total) @left Still apart | [g:$40,000]
strip done 5 @okk Explained
```

So you corroborate it. You get the list of renewals. There are 200 of them. You pull a sample of those leases, [new] and each one goes up by $100 on July 1. You see the tenants paying it, too. So the manager's right, and it was your number that was out of date. [was] Fix it. [add] 200 apartments, at $100 more, for 6 months, is $120,000. [now] Now you expect $6,960,000. [books] The books say $7,000,000, [left] so you're only $40,000 apart. [okk] That's inside the limit, and you can stop there. What if the leases hadn't backed it up? Then the difference is still open. You do other work, usually tests of details, and you treat it as a possible misstatement.

## When nothing moves (quiet)

```screen
# Now check Panda's electricity
[left 62]
table tight  | Year 1 | Year 2
- @q1 Price for each kilowatt hour | 10 cents | 11 cents
- @q2 Electricity expense | $900,000 | $905,000
- @q3 Your limit | | $40,000
[right]
countdown Is this one fine?
--- @done
# It should have moved, and it did not
stack max=1000000 What you expect in Year 2
- @e1 gray 990000 $990,000
stack max=1000000 On the books
- @e2 gray 905000 $905,000
- @e3 (hatch) 85000 $85,000
note @why No change can be the warning ;; Did a bill get left out?
```

Here's one more, and it's sneaky. Panda pays for the building's electricity. [q1] The price went up by 10% this year, and the building used about the same amount of power. [q2] The expense went from $900,000 to $905,000. [q3] And you'd look into anything over $40,000. So, is this one fine? [stop] Stop the video here, and work it out. [pause 8] [done] It only moved by $5,000, so it looks fine. But what did you expect? [e1] 10% more than $900,000 is $990,000. [e2] The books are at $905,000, [e3] so they're $85,000 short. [why] Something should have happened here, and it didn't. Maybe a bill got left out. So don't just compare this year with last year. Compare it with what you know. If something should have changed, and it didn't, that's a warning, too.

## Five steps (recap)

```screen
# Expect first, and look second
recap
- @r1 Does it fit? | Many amounts that behave alike
- @r2 Can you trust the data? | Outside sources, or tested ones
- @r3 What do you expect? | More detail, sharper number
- @r4 How far is too far? | Lower when the risk is higher
- @r5 Why is it off? | Ask, and then prove it
```

So those are the five steps. [r1] Make sure that the test fits. [r2] Check the data that goes in. [r3] Work out your own number, in as much detail as you can. [r4] Set the limit before you look. [r5] And if the books are outside of it, ask why, and then get evidence for the answer. You document all of it, starting with what you expected, and how you got there.

## One from the book (question)

Here's one from the book. Bear Co. pays its sales staff a commission on every sale, and the auditor is looking at commission expense. Before you look at the choices, work out what it should be. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Expect it first
[left 42]
table tight Year 2 commissions |
- @a 5% of $10,000,000 | $500,000
- @b On the books | 402,000
- (total) @c Apart | $98,000
[right]
answers
- @ok Investigate, since flat commissions... ;; They should have gone up
- @x1 Accept the expense, since... ;; Compares only with last year
- @x2 Accept the expense once... ;; An explanation is not evidence
- @x3 Propose an adjustment... ;; First find out why
```

[a] Commissions are 5% of sales, and sales were $10,000,000, so you'd expect $500,000. [b] The books say $402,000. [c] That's $98,000 less than you'd expect. [ok] So you investigate. Sales went up by $2,000,000, and commissions just sat there. [x1] If you accepted it because it only changed by $2,000, you compared it with last year, and not with what you know. [x2] If you wanted management's explanation, that's half of it. You still have to check it. [x3] And if you went straight to an adjustment, you went too fast. You don't know yet who's wrong.

## Where to go next (outro)

So before you open the books, write down what you think they'll say. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll use ratios to find out where a company's trouble is, before you've tested a thing, and once more after you've tested it all. [date] See you there.
