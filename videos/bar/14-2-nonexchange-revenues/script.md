---
number: 14.2
title: Taxes and grants: // when is it revenue?
subtitle: Four checks, and only one of them counts today
bear: hourglass
question: MCQ-BAR-01196
links: Nonexchange Revenue Transactions: the chapter, practice questions, and a simulation
---

## Four checks in one week (hook)

```screen
# Which check is revenue this year?
[left 56]
table Checks in the last week of December | Amount
- @c1 Sales tax on November's sales | $90,000
- @c2 Property tax for next year | 60,000
- @c3 An advance on a job training grant | 50,000
- @c4 State aid that can't be spent until next year | 40,000
[right]
image four-envelopes 1:1 w=440
```

It's the last week of December, and four checks arrive at city hall in Panda Bay. [c1] The first is sales tax that the stores collected in November. [c2] The second is from a homeowner who's paying next year's property tax early. [c3] The third is an advance on a grant for job training. [c4] And the last one is aid from the state, to be spent next year. All four have cleared the bank. But only one of them is revenue this year. [title] In this video, you'll learn how a government tells which is which, and what it does with the other three.

## Nobody's buying anything (kinds)

```screen
# Start with what the money is for
table What it is | Examples | When it's revenue
- @d Tax on a deal between other people | Sales, income, fuel | When the deal happens
- @i A charge on people or property | Property tax | The year it's levied for
- @g Money from a government or a donor | Grants, gifts | When every requirement is met
small @names Derived tax revenues, imposed nonexchange revenues, and mandated or voluntary aid
```

When a city sells water, the customer pays, and gets water. That's an ordinary sale. But when you pay your property tax, you don't get anything back that's worth the same amount. So there's no sale to point to, and you need another way to decide when it's revenue. It depends on what kind of money it is. [d] If the tax falls on a deal between other people, like a store and a shopper, it's revenue when that deal happens. [i] If it's a charge on people or their property, look at the year it's levied for. A court fine is a little different. That's revenue once the city has a legal right to it. [g] And if another government or a donor is giving the money, it's revenue when every requirement has been met. [names] The standard has a name for each kind, and the choices on the exam will use those names.

## One tax bill, two amounts (calendar)

```screen
# The fund stops counting after 60 days
svg h=676
<rect x="800" y="0" width="300" height="228" fill="var(--track)" />
<path d="M0 229.5H1640" stroke="var(--text)" stroke-width="3" />
<text x="350" y="276" class="ax" text-anchor="middle">Year 1</text><text x="950" y="276" class="ax" text-anchor="middle">60 days</text><text x="1360" y="276" class="ax" text-anchor="middle">Later</text>
<column x="200" y="14" width="300" height="214" class="gray" data-at="y1" />
<g data-at="y1" data-fx="fade"><text x="524" y="44" font-weight="500">$600,000</text><text x="524" y="86" class="ax">collected</text></g>
<column x="850" y="185.2" width="200" height="42.8" class="gray" data-at="y2" />
<g data-at="y2" data-fx="fade"><text x="950" y="163" text-anchor="middle" font-weight="500">$120,000</text></g>
<column x="1260" y="205.173" width="200" height="22.8267" class="gray" data-at="y3" />
<g data-at="y3" data-fx="fade"><text x="1360" y="183" text-anchor="middle" font-weight="500">$64,000</text></g>
<bar x="0" y="342" width="1640" class="green" data-at="gov" />
<bar x="0" y="536" width="1100" class="gray" data-at="fund" />
<g data-at="gov" data-fx="fade"><text x="0" y="468" font-weight="500">The city counts it all: $784,000</text></g>
<g data-at="fund" data-fx="fade"><text x="0" y="662" font-weight="500">The fund stops here: $720,000</text></g>
```

In FAR, you saw a property tax counted in two ways. Let's do that again, one step at a time. Panda Bay sends out $800,000 of property tax bills for Year 1, and it expects that $16,000 will never be paid. [y1] It collects $600,000 during the year. [y2] It gets another $120,000 in January and February. [y3] And the last $64,000 comes in later than that. The tax was levied for Year 1. [gov] So for the city as a whole, all $784,000 is revenue of Year 1. It doesn't matter when the checks come. [fund] The General Fund has to pass one more test. The money has to come soon enough to pay this year's bills. For property tax, that means within 60 days of year-end. So the fund counts only $720,000.

## Where does the other $64,000 go? (entry)

```screen
# The bills go out, and it's already net
[left 66]
journal The tax bills go out
- @j1 Dr Property taxes receivable | 800,000
- @j2 Cr Allowance for uncollectible taxes | 16,000
- @j3 Cr Property tax revenue | 784,000
[right]
image working-capital-pipes 1:1 w=380
--- @late
# The fund moves the late money out
[left 66]
journal December 31, in the fund only
- @k1 Dr Property tax revenue | 64,000
- @k2 Cr Deferred inflow: unavailable revenue | 64,000
eq @e1 $800,000 | @e2 - $16,000 | @e3 - $64,000 | @k3 **= $720,000**
[right]
image cash 1:1 w=380
```

Here's how that looks in the entries. [j1] When the bills go out, debit the receivable for all $800,000. [j2] Put the $16,000 in an allowance. [j3] The rest is revenue, and it's already net. There's no bad debt expense here. [late] At year-end, [k1] the fund takes the late $64,000 back out of revenue, [k2] and puts it in a deferred inflow. It's called unavailable revenue. The homeowners still owe it, so the receivable stays. When the money comes in next year, the fund moves it into revenue then. If you want the fund's number in a hurry, [e1] take the bills, [e2] subtract what won't be paid, [e3] and subtract what comes in too late. [k3] Here, that's $720,000.

## Sales tax follows the sale (sales)

```screen
# It counts when the shopper buys
timeline 0..12
- @s1 2 ^ December ;; Shoppers buy $3,000,000
- @s2 6 January 20 ;; Stores send the city $60,000
- @s3 10 April ;; What if it came here?
table 2% tax on December's sales | The city | The fund
- @t1 Sent in January | $60,000 | $60,000
- @t2 Sent in April, after the window | $60,000 | $0
```

Sales tax belongs to the sale. [s1] In December, shoppers in Panda Bay buy $3 million of things, and the tax is 2 percent. [s2] The stores send in the $60,000 on January 20. Which year is it? [t1] It's December's year, because that's when people did the buying. And it came soon enough, so the fund counts it, too. [s3] Now, suppose the stores couldn't send it until April. [t2] The city would still count it in December's year. The fund wouldn't, so it would go to a deferred inflow, just like the late property tax. Income tax works the same way. It's revenue when people earn the income, less whatever the city expects to refund.

## A grant that pays you back (grant)

```screen
# You earn it by spending it
[left 66]
text @rule The job training grant pays back **costs that qualify**
text @lia Until then, the $50,000 advance is a **liability**
stack max=120000 Year 2 costs, and Year 2 revenue: $120,000
- @adv gray 50000 $50,000 ;; Covered by the advance
- @rec green 70000 $70,000 ;; The government owes it
[right]
image city-safety-hub 1:1 w=380
--- @ent
# Revenue follows the spending
[left 66]
journal Year 2, after $120,000 of classes
- @g1 Dr Unearned revenue | 50,000
- @g2 Dr Grant receivable | 70,000
- @g3 Cr Grant revenue | 120,000
[right]
image coins 1:1 w=380
```

Now let's look at that grant. The federal government will pay Panda Bay back for what it spends on job training, [rule] as long as the costs qualify. So the city has to spend before the money is its own. In December, it got a $50,000 advance, and it hadn't trained anybody yet. If it never does, it has to send that back. [lia] So the advance is a liability, called unearned revenue. In Year 2, the city spends $120,000 on classes. Now the requirement is met, for exactly that much. [adv] $50,000 of it uses up the advance, [rec] and the government owes the city the other $70,000. [ent] In the entry, [g1] the liability goes away, [g2] the receivable goes on, [g3] and revenue is $120,000. It follows the spending, and not the checks.

## A rule about what it's for (purpose)

```screen
# A purpose doesn't hold up the revenue
buckets h=180
- @q ![contract] Holds up the revenue
  - @q1 The city has to qualify
  - @q2 The year has to come
  - @q3 The city has to spend first
  - @q4 A donor's condition has to be met
- @p ![gov-sbitas-cloud-bridge] Doesn't hold it up
  - @p1 It can only be used for ==roads==
  - @p2 Show it as **restricted**
```

People often get stuck on the next part. Which strings on a grant [q] hold up the revenue? [q1] The city might have to be the right kind of city, say, one with fewer than 50,000 people. [q2] The money might be for a certain year. [q3] The city might have to spend its own money first, as we just saw. [q4] Or a donor might say, I'll give a million dollars once you raise half a million. Until those are met, you wait. [p] But suppose that a grant can only be used [p1] to fix roads, and there's nothing else to do. That's just a rule about what it's for. So it's revenue right now, even if nobody has fixed a road yet. [p2] You show the rule by reporting the money as restricted.

## Back to the four checks (early)

```screen
# If it's too soon, what are you waiting for?
flow
- @f1 Has it met its rule? | Yes > Revenue
- @f2 Is time all that's missing? | Yes > Deferred inflow
- @f3 (end) Record a liability
--- @back
# One is revenue, and three have to wait
[left 70]
table The check | What's missing | What it is
- @b1 Sales tax, November | Nothing | @b1 **Revenue**
- @b2 Property tax, next year | Only time | @b2 Deferred inflow
- @b3 Training advance | The spending | @b3 Liability
- @b4 State aid, next year | Only time | @b4 Deferred inflow
[right]
image government 1:1 w=360
```

So what do you do with cash that comes too early? [f1] First, see if it has met its own rule. If it has, it's revenue. [f2] If it hasn't, ask what you're waiting for. If you only need time to pass, it's a deferred inflow. [f3] If somebody still has to do something, it's a liability. [back] Let's go back to the four checks. [b1] The shoppers bought those things in November, so the sales tax is revenue. [b2] The homeowner's check only has to wait for January, so it's a deferred inflow. [b3] The training advance has to be earned, so it's a liability. [b4] And the state aid is waiting for next year, and nothing else. That's a deferred inflow.

## Three questions, in order (recap)

```screen
# Name it, time it, then check the fund
recap
- @r1 A tax on somebody's deal | @r1b When the deal happens
- @r2 A property tax | @r2b The year it's levied for
- @r3 A grant or a gift | @r3b When every requirement is met
- @r4 In a governmental fund | @r4b It has to be available, too
- @r5 Cash that's early | @r5b Only time: deferred inflow. Otherwise: liability
```

So here's the order to work in. Name the money first. [r1] A tax on somebody's deal [r1b] counts when the deal happens. [r2] A property tax [r2b] counts in the year it's levied for. [r3] A grant or a gift [r3b] counts when every requirement is met. [r4] If you're in a governmental fund, [r4b] the money has to be available, too. [r5] And when cash comes early, ask what's missing. [r5b] If it's only time, it's a deferred inflow, and if it's anything else, it's a liability.

## A tax on hotel rooms (question)

Now you try one, from the book. This time the tax is on hotel rooms, and the question wants two things: the name of the tax, and when it's revenue. Watch for which statements it's asking about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The guest's stay is the deal
[left 48]
list numbers
- @w1 Who makes the deal? ;; @w1b A hotel and its guest
- @w2 So what kind of tax is it? ;; @w2b A derived tax
- @w3 When does the deal happen? ;; @w3b During the ==stay==
[right]
answers
- @ok Derived tax revenue; when the guests' hotel stays occur
- @x1 Derived tax revenue; when the hotels remit ... ;; That's only the cash
- @x2 Imposed nonexchange revenue; when the tax rate is adopted ;; No one has stayed yet
- @x3 Imposed nonexchange revenue; in the period ... ;; The property tax rule
```

Start with the deal. [w1] The tax falls on a room, [w1b] and that's between a hotel and its guest. [w2] So it's a tax on somebody else's deal, [w2b] and the name for that is a derived tax. [w3] The deal happens [w3b] when the guest stays. [ok] So it's derived tax revenue, when the stays occur. [x1] When the hotels send the money in, that's only the cash. [x2] The day the city sets the rate, nobody has slept anywhere, so there's nothing to count. [x3] And the period that it's levied for is the rule for property tax. By the way, these are government-wide statements, so you don't have to ask if the money came soon enough.

## Where to go next (outro)

Cash in the bank doesn't make it revenue. For every check, ask what it's for, and what still has to happen. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a county's taxes and grants. [next] In the next video, a small city sells bonds, puts up a building, and lets its workers save their vacation. We'll follow all three through two sets of books. [date] See you there.
