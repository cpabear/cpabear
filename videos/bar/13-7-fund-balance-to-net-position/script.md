---
number: 13.7
title: From fund balance // to net position
subtitle: One county, ten adjustments
bear: scale
question: MCQ-BAR-01043
years: as recorded
---

## Up $5.9 billion, or down $196.1 billion? (hook)

```screen
# One city, one day, and two answers
[left 50]
image budget-office 4:3 ;; A city budget director at a tall office window, a thick annual report open in both hands, with bridges and rooftops outside
[right]
cap New York City, June 30, 2025
table
- @a Fund balances | $5.9 billion
- @b Net position | -$196.1 billion
- (total) @c Apart by about | $202 billion
```

New York City's annual report for June 30, 2025, has two numbers in it that don't seem to belong together. [a] The city's governmental funds had fund balances of $5.9 billion. [b] And its governmental activities had a net position of negative $196.1 billion. It's the same city, on the same day, in the same report. [c] The two are about $202 billion apart, and nobody made a mistake. In fact, the report has a page that explains every dollar of it. [title] In this video, we'll build that page for a smaller place, one bar at a time.

## What the funds leave out (why)

```screen
# Fund balance is only what can be spent soon
buckets
- @f In the funds
  - @f1 Cash
  - @f2 Taxes that come in soon
  - @f3 Bills that are due
- @g Left out
  - @g1 Buildings and roads
  - @g2 Bonds
  - @g3 Promises to workers
note @r1 Add what the county owns, and the funds leave out ;; ==@r2 Subtract what it owes, and the funds leave out==
```

In FAR, you saw that a government keeps two sets of statements. [f] The governmental funds show what it can spend soon. [f1] So they count cash, [f2] taxes that are about to come in, [f3] and bills that are due. The government-wide statements show everything. [g] And that brings in a lot that the funds leave out, [g1] like buildings and roads, [g2] bonds, [g3] and what's been promised to workers. Most governments don't keep two sets of books, though. They keep the funds all year, and then they convert the totals at the end. [r1] So the whole job is this. If the county owns something that the funds leave out, add it. [r2] If it owes something that they leave out, subtract it.

## What the county owns (own)

```screen
# Add the roads at what is left of their cost
[left 46]
table Capital assets | Millions
- @c1 Cost | $85
- @c2 Accumulated depreciation | (32)
- (total) @c3 Net | $53
[right]
bridge h=420 $
- @s (start) Fund balances | 12.4
- @cap green Capital assets | +53
- @so (total) So far | 65.4
[full]
text @gone In the funds, a road is **spending**, and then it is gone
```

Here's Grizzly County, on June 30. [s] Its governmental funds have $12.4 million of fund balance. Now, what does the county own that isn't in there? Its roads, its buildings, its trucks. [gone] A fund counted those as expenditures when they were bought, and after that, they're gone from its books. You can't pay next month's bills with a road. But the county still owns them. [c1] They cost $85 million. [c2] They've been depreciated by $32 million, [c3] so what's left is $53 million. [cap] Add that, and not the $85 million. [so] So far, we're at $65.4 million.

## What the county borrowed (debt)

```screen
# The funds got the cash, but they do not show the debt
bridge h=430 $
- @s (start) So far | 65.4
- @b Bonds payable | -28
- @p Bond premium | -1.2
- @i Accrued interest | -0.54
- @so (total) So far | 35.66
note @pay When it repays principal ;; @pay2 Fund balance goes down, and net position stays the same
```

[s] Next, what did it borrow? When Grizzly sold its bonds, the funds took in the cash, and fund balance went up. But you won't find the debt anywhere in the funds. So take it out here. [b] $28 million of bonds. [p] The bonds sold for more than their face amount, and $1.2 million of that premium is left. It's part of the debt, so it comes out, too. [i] Then there's interest. A fund records interest when it's due. But some of it has built up since the last payment, $540,000, and the county owes that already. [so] Now we're down to $35.66 million. [pay] And think about what happens when the county pays back some principal. The fund spends cash, [pay2] so fund balance goes down. But the county has less cash and less debt, so its net position doesn't move. Remember that one.

## What it owes its workers (people)

```screen
# The bill for today's work comes later
bridge h=430 $
- @s (start) So far | 35.66
- @l Unused leave | -1.85
- @n Net pension liability | -8.4
- @o Pension outflows | +2.1
- @d Pension inflows | -3.6
- @so (total) So far | 23.91
[left 50]
note @o2 Deferred outflows ;; Costs not counted yet, so add
[right]
note @d2 Deferred inflows ;; Gains not counted yet, so subtract
```

[s] The county also owes the people who work for it. [l] They've earned vacation and sick days that they haven't used. That's $1.85 million of compensated absences. [n] And they've earned pensions. The plan is short by $8.4 million, and that's the net pension liability. The funds don't show either one, because nobody has to be paid yet. Pensions come with two more lines, and people mix them up. [o] Deferred outflows, $2.1 million. [o2] Those are pension costs that haven't reached expense yet. They sit next to the assets, so add them. [d] Deferred inflows, $3.6 million. [d2] Those are gains that haven't been counted yet. They sit next to the liabilities, so subtract them. [so] That leaves $23.91 million.

## Taxes that come in too late (taxes)

```screen
# Add the taxes that are earned but come in late
timeline 0..6 pad=170
- @y 0 June 30 ;; Year-end
- @soon span green 0..2.6 Soon enough for the funds
- @late 4.8 Months later ;; $860,000 comes in
[left 50]
note @t1 In the funds ;; A deferred inflow
[right]
note @t1b Government-wide ;; Revenue, ==@t1c so add $860,000==
--- @early
# If both sets agree, there is no line
table Property taxes | In the funds | Government-wide
- @e1 This year's, paid late | Deferred inflow | Revenue
- @t2 Next year's, paid early | Deferred inflow | Deferred inflow
note @t2b Only the first one is a reconciling item ;; Ask if the two sets disagree
```

Two more, and both of them add. The first one is property taxes. [y] At year-end, some of this year's taxes haven't been paid. [soon] The funds count them as revenue only if the money comes in soon enough to pay this year's bills. [late] Grizzly has $860,000 that won't. [t1] So the funds hold it back as a deferred inflow. [t1b] The government-wide statements don't care when the cash arrives. The county earned it, so it's revenue. [t1c] Add $860,000. [early] But watch out. [e1] That's one kind of deferred inflow, and there's another. [t2] Say that some people pay next year's taxes early. That isn't revenue yet in either set. [t2b] It's the same on both sides, so it doesn't get a line. Before you add a deferred inflow, ask if the two sets really disagree.

## The county garage (garage)

```screen
# The garage works for the county, so bring it in
[left 50]
image garage 4:3 ;; A mechanic in a county garage under a raised police car, with a snowplow waiting at the open door
[right]
list plain
- @w0 The garage sends each department a bill ;; It is an internal service fund
- @w1 Police cars, park trucks, snowplows ;; All governmental activities
--- @last
# Two small bars, and we are there
bridge h=440 $
- @s (start) So far | 23.91
- @t Late property taxes | +0.86
- @g Garage's net position | +1.23
- @e (total) Net position | 26
```

The last one is easy to miss. Say that Grizzly has a garage that fixes the trucks for every department, [w0] and it sends them a bill. That's an internal service fund. Its statements are with the proprietary funds, so none of it is in the $12.4 million that we started with. But who does it work for? [w1] The police, the parks, the roads. Those are governmental activities, so that's where it goes. [last] So let's finish the bridge. [s] We were at $23.91 million. [t] Add the late taxes, $860,000. [g] Then add the garage's whole net position, $1.23 million. [e] And we're there. The county's net position is $26 million.

## All ten at once (full)

```screen
# From $12.4 million to $26 million
svg h=580
<g data-at="s" data-fx="fade"><rect x="18" y="396.8" width="104" height="73.2" fill="var(--line)" /><rect x="18" y="396.8" width="104" height="5" fill="var(--text)" /><text class="sm" x="70" y="382.8" text-anchor="middle">$12.4</text></g>
<g data-at="own" data-fx="fade"><rect x="158" y="84.1" width="104" height="312.7" fill="var(--tint)" /><rect x="158" y="84.1" width="104" height="5" fill="var(--green)" /><text class="sm" x="210" y="70.1" text-anchor="middle">+53</text></g>
<g data-at="debt" data-fx="fade"><rect x="298" y="84.1" width="104" height="165.2" fill="var(--track)" /><rect x="298" y="244.3" width="104" height="5" fill="var(--quiet)" /><text class="sm" x="350" y="70.1" text-anchor="middle">-28</text></g>
<g data-at="debt+0.35" data-fx="fade"><rect x="438" y="249.3" width="104" height="7.1" fill="var(--track)" /><rect x="438" y="251.4" width="104" height="5" fill="var(--quiet)" /><text class="sm" x="490" y="235.3" text-anchor="middle">-1.2</text></g>
<g data-at="debt+0.70" data-fx="fade"><rect x="578" y="256.4" width="104" height="6.0" fill="var(--track)" /><rect x="578" y="257.4" width="104" height="5" fill="var(--quiet)" /><text class="sm" x="630" y="242.4" text-anchor="middle">-0.54</text></g>
<g data-at="ppl" data-fx="fade"><rect x="718" y="259.6" width="104" height="10.9" fill="var(--track)" /><rect x="718" y="265.5" width="104" height="5" fill="var(--quiet)" /><text class="sm" x="770" y="245.6" text-anchor="middle">-1.85</text></g>
<g data-at="ppl+0.35" data-fx="fade"><rect x="858" y="270.5" width="104" height="49.6" fill="var(--track)" /><rect x="858" y="315.1" width="104" height="5" fill="var(--quiet)" /><text class="sm" x="910" y="256.5" text-anchor="middle">-8.4</text></g>
<g data-at="ppl+0.70" data-fx="fade"><rect x="998" y="307.7" width="104" height="12.4" fill="var(--tint)" /><rect x="998" y="307.7" width="104" height="5" fill="var(--green)" /><text class="sm" x="1050" y="293.7" text-anchor="middle">+2.1</text></g>
<g data-at="ppl+1.05" data-fx="fade"><rect x="1138" y="307.7" width="104" height="21.2" fill="var(--track)" /><rect x="1138" y="323.9" width="104" height="5" fill="var(--quiet)" /><text class="sm" x="1190" y="293.7" text-anchor="middle">-3.6</text></g>
<g data-at="two" data-fx="fade"><rect x="1278" y="323.9" width="104" height="6.0" fill="var(--tint)" /><rect x="1278" y="323.9" width="104" height="5" fill="var(--green)" /><text class="sm" x="1330" y="309.9" text-anchor="middle">+0.86</text></g>
<g data-at="two+0.35" data-fx="fade"><rect x="1418" y="316.6" width="104" height="7.3" fill="var(--tint)" /><rect x="1418" y="316.6" width="104" height="5" fill="var(--green)" /><text class="sm" x="1470" y="302.6" text-anchor="middle">+1.23</text></g>
<g data-at="net" data-fx="fade"><rect x="1558" y="316.6" width="104" height="153.4" fill="var(--line)" /><rect x="1558" y="316.6" width="104" height="5" fill="var(--text)" /><text class="sm" x="1610" y="302.6" text-anchor="middle">$26</text></g>
<path d="M0 471H1680" stroke="var(--text)" stroke-width="3" />
<path data-at="debt" data-fx="fade" d="M298 492H682" stroke="var(--line)" stroke-width="4" />
<path data-at="ppl" data-fx="fade" d="M718 492H1242" stroke="var(--line)" stroke-width="4" />
<path data-at="two" data-fx="fade" d="M1278 492H1522" stroke="var(--line)" stroke-width="4" />
<g data-at="s" data-fx="fade"><text class="sm" x="70" y="538" text-anchor="middle" font-weight="500">Fund</text><text class="sm" x="70" y="580" text-anchor="middle" font-weight="500">balances</text></g>
<g data-at="own" data-fx="fade"><text class="sm" x="210" y="538" text-anchor="middle">Owns</text></g>
<g data-at="debt" data-fx="fade"><text class="sm" x="490" y="538" text-anchor="middle">Borrowed</text></g>
<g data-at="ppl" data-fx="fade"><text class="sm" x="980" y="538" text-anchor="middle">Owes its workers</text></g>
<g data-at="two" data-fx="fade"><text class="sm" x="1400" y="538" text-anchor="middle">Two more</text></g>
<g data-at="net" data-fx="fade"><text class="sm" x="1610" y="538" text-anchor="middle" font-weight="500">Net</text><text class="sm" x="1610" y="580" text-anchor="middle" font-weight="500">position</text></g>
--- @ny
# New York's page works the same way
table tight New York City, June 30, 2025 | Billions
- @n0 Fund balances | $5.9
- @n1 Capital assets | 88.9
- @n2 Bonds and notes | (121.0)
- @n3 Net OPEB liability | (96.4)
- @n4 Net pension liability | (27.1)
- @n5 Thirteen other lines | (46.4)
- (total) @n6 Net position | -$196.1
```

Here's the whole thing. [s] You start with fund balances. [own] You add what the county owns. [debt] You take away what it borrowed, [ppl] and what it owes its workers. [two] You add the late taxes and the garage. [net] And you end at net position. [ny] Now you can read New York's page. [n0] It starts at $5.9 billion. [n1] The city adds $88.9 billion of capital assets. [n2] It takes away $121 billion of bonds and notes, [n3] $96.4 billion for retiree health care, [n4] and $27.1 billion for pensions. [n5] There are thirteen other lines, [n6] and they bring it to negative $196.1 billion. The funds weren't hiding any of this. They were answering a different question.

## The steps to keep (recap)

```screen
# From the funds to net position
recap
- @k1 Capital assets | @k1b Add, net of depreciation
- @k2 Bonds, premium, accrued interest | @k2b Subtract
- @k3 Leave and pensions | @k3b Subtract, but add deferred outflows
- @k4 Earned taxes that come in late | @k4b Add
- @k5 Internal service funds | @k5b Add their net position
```

Here's the list to keep. [k1] Capital assets: [k1b] add them, net of depreciation. [k2] Bonds, any premium, and accrued interest: [k2b] subtract. [k3] Leave and pensions: [k3b] subtract those too, but add the deferred outflows. [k4] Taxes that are earned but come in late: [k4b] add. [k5] And internal service funds: [k5b] add their net position.

## One that moves only one side (question)

Here's one from the book. It's about the year, and not just the last day of it. For each choice, ask two things. What does it do to fund balance? And what does it do to net position? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask what each one does to both
[left 54]
table | Fund balance | Net position
- @a Principal | Down | ==@a2 Same==
- @b Proceeds | Up | Same
- @c Salaries | Down | Down
- @d Depreciation | Same | Down
[right]
answers
- @ok Principal repaid on general obligation bonds
- @x1 Proceeds of general obligation bonds issued in the year
- @x2 Salaries paid to police officers during the year
- @x3 Depreciation of the city's fire trucks for the year
```

You're looking for something that lowers fund balance and leaves net position alone. [a] When the city repays principal, the fund spends cash, so fund balance goes down. [a2] But the debt goes down by the same amount, so net position doesn't change. [ok] That's the answer. [b] Bond proceeds are the same idea, backward. [x1] They raise fund balance. [c] Salaries are a cost in both sets, [x2] so they lower both. [d] And depreciation is the opposite of what we want. The funds never record it, [x3] so it lowers net position and leaves fund balance alone.

## Where to go next (outro)

So the next time you see two numbers that far apart, don't ask which one is right. Ask what the first one left out. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on a city's net position. [next] In the next video, we'll do the other reconciliation, the one for the whole year, in a full simulation. [date] See you there.
