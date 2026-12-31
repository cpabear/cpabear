---
number: 13.4
title: Money the city holds // for someone else
subtitle: Four purses, and whose they are
bear: piggy
question: MCQ-BAR-00919
---

## $60 million, and almost none to spend (hook)

```screen
# Why can the city spend so little of it?
[left 48]
image locked-fund 1:1 w=440
[right]
table Panda City | Millions
- @a In its accounts | $60
- @b Free for the city to use | $8
```

Panda City has $60 million in its bank and investment accounts. [a] So when the mayor asks for $20 million to fix the streets, it sounds easy. [b] But the treasurer says that the city can only use $8 million. The rest hasn't been spent, and it isn't being saved for something. So what is it? [title] It's other people's money, and in this video, we'll see whose it is, and how the city reports it.

## Four purses (purses)

```screen
# City hall carries four purses that are not its own
svg h=530
<building x="0" y="0" width="1680" height="330" />
<icon name="handbag" x="210" y="222" size="96" data-at="p" />
<icon name="handbag" x="630" y="222" size="96" data-at="i" />
<icon name="handbag" x="1050" y="222" size="96" data-at="e" />
<icon name="handbag" x="1470" y="222" size="96" data-at="c" />
<text x="210" y="390" text-anchor="middle" font-weight="500" data-at="p2" data-fx="fade">Pension trust</text>
<text class="ax" x="210" y="438" text-anchor="middle" data-at="p" data-fx="fade">Retired workers</text>
<text x="210" y="486" text-anchor="middle" data-at="p" data-fx="fade">$40 million</text>
<text x="630" y="390" text-anchor="middle" font-weight="500" data-at="i2" data-fx="fade">Investment trust</text>
<text class="ax" x="630" y="438" text-anchor="middle" data-at="i" data-fx="fade">School districts</text>
<text x="630" y="486" text-anchor="middle" data-at="i" data-fx="fade">$9 million</text>
<text x="1050" y="390" text-anchor="middle" font-weight="500" data-at="e2" data-fx="fade">Private-purpose trust</text>
<text class="ax" x="1050" y="438" text-anchor="middle" data-at="e" data-fx="fade">Owners not found yet</text>
<text x="1050" y="486" text-anchor="middle" data-at="e" data-fx="fade">$2 million</text>
<text x="1470" y="390" text-anchor="middle" font-weight="500" data-at="c2" data-fx="fade">Custodial</text>
<text class="ax" x="1470" y="438" text-anchor="middle" data-at="c" data-fx="fade">Hospital district</text>
<text x="1470" y="486" text-anchor="middle" data-at="c" data-fx="fade">$1 million</text>
```

Think of city hall with four purses inside. The city carries them, but what's in them isn't the city's. [p] The biggest one is $40 million, and it belongs to retired workers, and to the ones who'll retire later. [p2] It's held in a trust, so it's a pension trust fund. [i] The next one is $9 million. Panda City runs an investment pool, and some school districts keep their money in it, too. [i2] Their part goes in an investment trust fund. The city's own part doesn't. [e] Then there's $2 million of old bank accounts and checks that nobody ever claimed. The city holds it in trust until the owners show up. [e2] That's a private-purpose trust fund. [c] And the last $1 million is property tax that the city collected for the hospital district. There's no trust around it, [c2] so it goes in a custodial fund. That's $52 million. You met these funds in FAR. Now you need the test behind them, and the statements they get.

## Whose money is it? (test)

```screen
# Three questions before it goes in a purse
flow
- @q1 Does the city control it? | @n1 No > Not on its books
- @q2 Is it the city's tax, grant, or gift? | @n2 Yes > The city's own funds
- @q3 Is it really for someone else? | @n3 No > The city's own funds
- (end) @f Fiduciary
--- @pen
# For a pension, the trust decides
[left 68]
table Money for retired workers | Fund
- @p1 In a trust that the city cannot take back | Pension trust fund
- @p2 Set aside, with no trust | The city's own funds
[right]
image working-capital-pipes 1:1 w=380
```

So how do you know that money belongs in a purse? [q1] First, does the city control it? That means it holds the money, or can say how it's used. [n1] If it doesn't, there's nothing to report. [q2] Next, where did it come from? [n2] If it's the city's own taxes or fees, or a grant or a gift to the city, then it's the city's money. There's one exception, and we'll get to it. [q3] And who is it for? It can be in a trust, where the city isn't one of the people who benefit. Or, with no trust, it can be for outsiders, as long as the city stays out of it. [n3] If the city picks who gets it, or watches how it's spent, or adds money of its own, it's the city's program. [f] If the money makes it past all three, it's fiduciary. [pen] Pensions have a shorter test. [p1] The money has to be in a real trust, one that the city can't take back, and that its creditors can't reach. [p2] Without that, it stays in the city's own funds, even if everybody calls it retirement money.

## A gift, and a grant (gift)

```screen
# A gift to the city is the city's money
[left 50]
doc A letter to Panda City
- @g1 Gift | $500,000
- @g2 Purpose | Free swim lessons
- (hl@g3) @g3 May be spent | Earnings only
[right]
list plain
- @o In older books ;; ~~Private-purpose trust fund~~
- @w Now, if only earnings may be spent ;; Permanent fund
- @s If the gift itself may be spent ;; Special revenue fund
image cash 1:1 w=310
--- @grant
# A grant to pass on can go either way
cap State grant for a library district
table | Only passes it on | Gets involved
- @k1 What the city does | Forwards the cash | Picks, monitors, or matches
- @k2 Fund | Custodial | Special revenue
- @k3 Reported as | Additions and deductions | Revenue and expenditures
```

The second question is where candidates get caught. [g1] Say that a resident gives the city $500,000, [g2] for free swim lessons. [g3] It has to stay invested, and only the earnings can be spent. It sounds like a trust for the kids. [o] In fact, older books used a gift like this as their example of a private-purpose trust. But the rules changed. It was a gift to the city, so it's the city's own money. [w] Only the earnings can be spent, so it's a permanent fund. [s] If the gift itself could be spent, it'd be a special revenue fund. [grant] Now that exception. Say that the state sends a grant that's really for a library district. [k1] If the city just forwards the cash, [k2] it's a custodial fund. But if the city chooses who gets it, or checks up on them, or puts in matching money, it's the city's grant. That's usually a special revenue fund, [k3] with revenue and expenditures of its own.

## What the statements say (words)

```screen
# Additions and deductions, not revenue and expense
bridge h=400 $
- @s (start) July 1 | 36
- @c Contributions | +3
- @i Investment income | +2.6
- @b Benefits | -1.4
- @a Running the plan | -0.2
- @e (total) June 30 | 40
note @m Fees to investment managers ;; @m2 They come off investment income, and are not a deduction
```

Every fiduciary fund gets two statements. One shows what's in the purse on the last day. The other shows how it changed, and it has its own words, because this was never the city's revenue or the city's expense. Here's the pension trust, in millions. [s] It started the year with $36 million. [c] Contributions came in, from the city and from its workers. [i] The investments earned $2.6 million. Those two are additions. [b] Then the plan paid benefits, [a] and the staff who run it. Those two are deductions. [e] It ended at $40 million, and that has to match the first statement. Now a small trap. [m] The plan also paid the managers who invest its money. [m2] That fee isn't a deduction. It comes off investment income, so the $2.6 million is already after fees.

## The hospital district's million (cust)

```screen
# Is the last million a liability?
stack max=14 Taxes collected for the hospital district, $14 million
- @p gray 13 $13 million ;; Paid to the district
- @l green 1 $1 million ;; Still here
[left 50]
note @y Payable now ;; A liability
[right]
note @n Not payable yet ;; Net position, restricted for the district
image city-safety-hub 1:1 w=310
--- @out
# The purses stay out of the big statements
[left 70]
table In the accounts | Fund statements | Government-wide
- @o1 The city's own $8 million | Yes | Yes
- @o2 The four purses, $52 million | Yes | ==@o3 No==
[right]
image government 1:1 w=360
```

The custodial fund has the same two statements. [p] The city collected $14 million for the hospital district, and it's paid $13 million of that. [l] There's $1 million left in the purse. What is it? [y] If the district has a right to it now, then it's a liability. [n] If it isn't payable yet, then it's net position, restricted for the district. Before the rules changed, this fund never had any net position. It was called an agency fund, and everything in it was a liability. [out] And here's the point that the exam likes best. [o1] The city's own money is in the fund statements, and in the government-wide statements. [o2] The purses are only in the fund statements. [o3] They're never in the government-wide ones, because the city can't use that money for anything it does.

## Your turn (try)

```screen
# Which one is fiduciary?
[left 62]
list numbers
- State grant for shelters that the city picks
- Taxes collected for the county
- Money for retiree health care, with no trust
[right]
countdown
image bank 1:1 w=290
--- @done
# Only the taxes belong to someone else
[left 68]
table What it is | Fund
- @t1 Grant for shelters that the city picks | The city's own fund
- (hl@t2) @t2 Taxes collected for the county | Custodial fund
- @t3 Retiree money with no trust | The city's own fund
[right]
image coins 1:1 w=380
```

Try three quick ones. Which of these is fiduciary? [stop] Stop the video here, and work it out. [pause 8] [done] [t1] The first one isn't. The city picks the shelters, so it's involved, and the grant is its own. [t2] The second one is. The taxes were always the county's. [t3] And the third one isn't. There's no trust, so the city could still change its mind and use it.

## The rules to keep (recap)

```screen
# Before you call it fiduciary
recap
- @r1 A gift or grant to the city | @r1b The city's own fund
- @r2 A grant that it only passes on | @r2b Custodial fund
- @r3 Held in a trust for others | @r3b One of three trust funds
- @r4 Money in, money out | @r4b Additions and deductions
- @r5 Government-wide statements | @r5b Never there
```

Here's what to keep. [r1] A gift or a grant to the city [r1b] goes in the city's own funds. [r2] A grant that it only passes on [r2b] goes in a custodial fund. [r3] If it's held in a trust for others, [r3b] it's in one of the three trust funds. [r4] What comes in and goes out [r4b] are additions and deductions. [r5] And in the government-wide statements, [r5b] you'll never see any of it.

## Money for scholarships (question)

Here's one from the book. Some residents give money to a city for scholarships, and you have to pick the fund. The choices include two fiduciary funds and two of the city's own. So start with where the money came from. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A gift, and only the earnings may be spent
[left 50]
list numbers
- @a It was a gift to the city
- @b City staff choose who gets it
- @c Only the earnings may be spent
[right]
answers
- @ok Permanent fund
- @x1 Private-purpose trust fund ;; The answer in older books
- @x2 Custodial fund ;; Staff choose the recipients
- @x3 Special revenue fund ;; If the gifts could be spent
```

[a] The money was a gift to the city. That settles most of it. It isn't fiduciary, [x1] so the private-purpose trust is out, even though older books say so. [x2] A custodial fund is out for the same reason. [b] And on top of that, city staff choose who gets the money. That leaves the city's own funds. [x3] A special revenue fund would fit if the gifts themselves could be spent. [c] But here, only the earnings can be. [ok] So it's a permanent fund.

## Next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation on fiduciary funds. [next] In the next video, we'll go through the rest of the annual report, and see which parts the auditor gives an opinion on. [date] See you there.
