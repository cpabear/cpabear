---
number: 10.4
title: Revenue: // the risk you presume is there
subtitle: Follow the shipments across the year-end line
bear: hourglass
question: MCQ-AUD-00684
links: Fraud Risk: the chapter, practice questions, and simulations
---

## Up five, and up seventy-five (hook)

```screen
# Sales barely moved, so why do customers owe so much?
columns h=470
- @rev gray Revenue grew | 5%
- @rec green Receivables grew | 75%
```

Polar Inc. sells snow blowers. Its revenue went from $40,000,000 to $42,000,000. [rev] That's up 5%, and nobody would look twice at that. But at year-end, what its customers owe went from $4,000,000 to $7,000,000. [rec] That's up 75%. They're the same customers, and they have the same time to pay. So why did they stop paying? Maybe they didn't. Maybe they never bought anything. [title] In this video, you'll learn why you start every audit thinking that revenue could be a fraud, how to spot it in the numbers, and how to test the last few days of the year.

## Start by presuming (presume)

```screen
# Presume that the risk is there
table  | Revenue recognition | Management override
- @q1 Is it a fraud risk? | @p1 You presume so | @o1 Always
- @q2 Can you rule it out? | @p2 Yes, and you document why | @o2 Never
note @why Why revenue? ;; It is big, it takes judgment, and people are under pressure to hit it
```

In most of an audit, you look for risks. With revenue, you start with one. [q1] [p1] The standards say to presume that there's a risk of fraud in how it's recognized. That goes for a private company, and for a public one. [why] Why revenue? It's usually the biggest number, it takes judgment, and somebody's under pressure to hit a target. [q2] [p2] You can rule it out, but only if it really doesn't fit, and you write down why. Think of a company with one building, and one tenant who pays the same rent every month. [o1] Don't mix this up with management override. That's a fraud risk in every audit, [o2] and you can never rule it out. The exam likes to swap those two.

## Two numbers that move together (days)

```screen
# If sales are real, customers pay at the usual speed
table Polar | Last year | This year
- @d1 Receivables | $4,000,000 | $7,000,000
- @d2 ÷ Revenue | $40,000,000 | $42,000,000
- @d3 × Days in the year | 365 | 365
- (total) @d4 Days to collect | 36.5 | @d5 [g:60.8]
```

So let's go back to Polar. Fake sales have a problem. Nobody ever pays for them. So they pile up in receivables. [d1] [d2] Take what customers owe, and divide by revenue. [d3] Multiply by 365 days. [d4] Last year, it took Polar about 36 days to collect. [d5] This year, it takes about 61. That's called days sales outstanding. It doesn't prove anything. But Polar's customers and its terms are the same as before, so something needs explaining. You'd confirm balances with customers, and you'd ask about the terms, too, because a side deal won't show up in the books.

## Look month by month (months)

```screen
# A big December, and then the goods come back
columns h=440
- (legend) gray Sales, in millions
- (legend) green Returns, in millions
- @m1 October | $3.2 | $0.1
- @m2 November | $3.3 | $0.1
- @m3 December | $6.2 | $0.1
- @m4 January | $3.1 | @m5 $1.5
```

Next, look at it by month, and don't stop at December. [m1] [m2] October and November look the same. [m3] Then December nearly doubles. That could be real. It's snow blower season. [m4] But look at January. [m5] $1,500,000 of it came back. Maybe somebody told the customers, take these now, and you can send them back later. That's a side agreement. If Polar's accountants had known about it, some of those sales wouldn't have been revenue at all. There's one more check like this. Could Polar even have had that many to sell? If it can only make or buy 9,000 in a year, and it says that it sold 12,000, you've got a question to ask.

## Which side of the line? (cutoff)

```screen
# Two dates should be on the same side of the line
svg h=520
<circle cx="14" cy="24" r="13" fill="var(--text)" /><text x="42" y="36">Recorded</text><circle cx="290" cy="24" r="13" fill="var(--green)" /><text x="318" y="36">Control passes</text>
<g data-at="ye" data-fx="fade"><path d="M1085 62V446" stroke="var(--text)" stroke-width="4" /><text x="1085" y="36" text-anchor="middle" font-weight="500">Year-end</text></g>
<path d="M530 446H1660" stroke="var(--line)" stroke-width="3" />
<path d="M560 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="560" y="502" text-anchor="middle">Dec 28</text>
<path d="M710 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="710" y="502" text-anchor="middle">29</text>
<path d="M860 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="860" y="502" text-anchor="middle">30</text>
<path d="M1010 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="1010" y="502" text-anchor="middle">31</text>
<path d="M1160 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="1160" y="502" text-anchor="middle">Jan 1</text>
<path d="M1310 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="1310" y="502" text-anchor="middle">2</text>
<path d="M1460 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="1460" y="502" text-anchor="middle">3</text>
<path d="M1610 438V454" stroke="var(--quiet)" stroke-width="3" /><text class="ax sm" x="1610" y="502" text-anchor="middle">4</text>
<g data-at="s1"><text x="0" y="128" font-weight="500">Sale 1</text><text class="ax" x="0" y="172">FOB shipping point</text></g>
<circle data-at="s1b" data-fx="fade" cx="710" cy="132" r="24" fill="none" stroke="var(--green)" stroke-width="9" />
<circle data-at="s1a" data-fx="fade" cx="710" cy="132" r="13" fill="var(--text)" />
<text data-at="s1r" data-fx="fade" x="752" y="145" font-weight="500">Right</text>
<g data-at="s2"><text x="0" y="248" font-weight="500">Sale 2</text><text class="ax" x="0" y="292">FOB shipping point</text></g>
<path data-at="s2b" data-fx="fade" d="M880 252H1290" stroke="var(--quiet)" stroke-width="4" />
<circle data-at="s2b" data-fx="fade" cx="1310" cy="252" r="15" fill="var(--green)" />
<circle data-at="s2a" data-fx="fade" cx="860" cy="252" r="15" fill="var(--text)" />
<text data-at="s2r" data-fx="fade" x="1352" y="265" font-weight="500">Too early</text>
<g data-at="s3"><text x="0" y="368" font-weight="500">Sale 3</text><text class="ax" x="0" y="412">FOB destination</text></g>
<path data-at="s3b" data-fx="fade" d="M880 372H1440" stroke="var(--quiet)" stroke-width="4" />
<circle data-at="s3b" data-fx="fade" cx="1460" cy="372" r="15" fill="var(--green)" />
<circle data-at="s3a" data-fx="fade" cx="860" cy="372" r="15" fill="var(--text)" />
<text data-at="s3r" data-fx="fade" x="1502" y="385" font-weight="500">Too early</text>
```

Now for the oldest trick there is. Take a sale from January, and put it in December. That's called a cutoff problem, and you test it with the papers. [ye] Look at the last few days before year-end, and the first few days after. For each sale, find two dates: when it was recorded, and when control passed to the customer. [s1] Sale 1 is FOB shipping point, so control passes when it ships. [s1a] It was recorded on December 29, [s1b] and that's the day it left. [s1r] That one's right. [s2] Sale 2 has the same terms. [s2a] It was recorded on December 30, [s2b] and it shipped on January 2. [s2r] It crosses the line, so it's too early. [s3] Sale 3 is FOB destination, so control passes when it gets there. [s3a] It was recorded and shipped on December 30. [s3b] But it was delivered on January 3. [s3r] So that's too early, too. If you only look at shipping dates, you'll miss that one.

## Sold, but still here (hold)

```screen
# Bill and hold: all four have to be true
[left 40]
image crates 4:3 ;; An auditor in a warehouse, reading the customer's name on a tag that hangs from a crated snow blower
[right]
table It must be true | What you look at
- @h1 The customer asked for it | @h1b Its letter
- @h2 It is set apart | @h2b The goods
- @h3 It is ready to go | @h3b The goods
- @h4 Nobody else can have it | @h4b The contract
```

What if the goods never leave? Say that a hardware chain bought 200 snow blowers, and asked Polar to hold on to them until its new store opens. Polar sends the bill, and keeps the goods. That's called bill and hold. It can be fine, but it's also an easy way to fake a sale, so all four of these have to be true. [h1] The customer wanted it this way, or there's some other real reason. [h1b] Read the letter that asks for it. [h2] The goods are set apart for that customer. [h3] They're finished, and ready to go. [h2b] [h3b] So walk over there, and look. [h4] And Polar can't use them, or sell them to anyone else. [h4b] That's in the contract. If one of the four is missing, it isn't revenue yet.

## Which year? (try)

```screen
# How far off is this year's revenue?
table Amount | FOB | Shipped | Delivered | Recorded
- @t1 $18,000 | Shipping | Dec 30 | Jan 2 | Dec 30
- @t2 25,000 | Destination | Dec 30 | Jan 2 | Dec 30
- @t3 40,000 | Shipping | Jan 2 | Jan 5 | Dec 31
- @t4 12,000 | Shipping | Dec 31 | Jan 3 | Jan 2
countdown Four sales
--- @done
# Two are too early, and one is too late
table Amount | Control passes | Recorded | This year's revenue is
- @a1 $18,000 | December | December | @b1 Right
- @a2 25,000 | January | December | @b2 $25,000 too high
- @a3 40,000 | January | December | @b3 $40,000 too high
- @a4 12,000 | December | January | @b4 $12,000 too low
- (total) @net Altogether | | | [g:$53,000 too high]
```

Your turn. Here are four more of Polar's sales. [t1] [t2] [t3] [t4] For each one, find the day that control passed, and compare it with the day it was recorded. How far off is this year's revenue? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The first one shipped in December, and that's when control passed. [b1] So it's right. [a2] The second one is FOB destination, and it got there in January. [b2] That's $25,000 too early. [a3] The third one shipped in January. [b3] That's another $40,000. [a4] And the last one goes the other way. It shipped on December 31, but it wasn't recorded until January. [b4] So this year is missing $12,000. [net] Altogether, revenue is $53,000 too high. Don't expect every mistake to go the same way.

## From the big picture to one sale (recap)

```screen
# Start wide, and end with one piece of paper
recap
- @r1 Presume the risk | Rule it out only with a reason
- @r2 Compare it with receivables | Days sales outstanding
- @r3 Look at December and January | Sales, and then returns
- @r4 Test the cutoff | Recorded, against control
- @r5 Question a bill and hold | All four, or no revenue
```

[r1] So presume that revenue is a fraud risk. [r2] See if receivables are growing faster than sales. [r3] Look at December and January next to each other. [r4] Test the sales around year-end, and match the date it was recorded with the date that control passed. [r5] And if the goods are still in the warehouse, check all four conditions.

## One from the book (question)

Here's one from the book. Panda has four bill-and-hold sales, and only one of them can be revenue this year. Go down the four conditions, and see which sales break one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One broken condition is enough
[left 42]
table It must be | Broken by
- @c1 Asked for | @c1b The quota
- @c2 Ready | @c2b Awaiting assembly
- @c3 Set apart | @c3b Other orders
[right]
answers
- @ok Units the customer asked Panda to hold, finished... ;; Nothing is broken
- @x1 Units the customer asked Panda to hold, still... ;; Not ready to go
- @x2 Units held at the request... ;; The customer never asked
- @x3 Units the customer asked Panda to hold, used... ;; Panda can still sell them
```

Look for what's broken in each one. [c1] Did the customer ask for it? [c1b] [x2] In one of them, it was Panda's own sales manager, trying to make a quota. That's not a real reason, so it's out. [c2] Is it ready to go? [c2b] [x1] One of them is still waiting to be put together, so it isn't. [c3] Is it set apart? [c3b] [x3] Panda uses one of them to fill other orders. If anyone can get those units, they don't belong to this customer yet. [ok] That leaves the units that the customer asked for, finished and set aside. Nothing's broken, so that's revenue in Year 1. And you'd still want to see the letter, and see the goods.

## Where to go next (outro)

So Polar's sales went up by 5%, and the real story was in what customers hadn't paid. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on cutoff. [next] In the next video, we'll go into the warehouse, and watch somebody count. [date] See you there.
