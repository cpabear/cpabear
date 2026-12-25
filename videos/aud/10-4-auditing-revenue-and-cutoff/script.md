---
number: 10.4
title: Revenue: // the risk you presume is there
subtitle: Follow the shipments across the year-end line
bear: hourglass
question: MCQ-AUD-00684
links: Fraud Risk: the chapter, practice questions, and a simulation
---

## Three days to go (hook)

```screen
# With three days left, Grizzly was short
stack max=350000 What it still had to sell
- @short 300000 $300,000
stack max=350000 What it sold in those three days
- @sold green 350000 $350,000
note @made It beat its target ;; By $50,000
```

Grizzly Inc. sells snow blowers. If it gets to $42,000,000 of revenue this year, its managers get a bonus. [short] With three days to go, it's $300,000 short. [sold] And then, in those three days, it sells $350,000. [made] So it made it, with $50,000 to spare. Maybe that was just a great week. Or maybe some of those sales belong to next year, or they aren't sales at all. [title] In this video, you'll learn why you start every audit thinking that revenue could be a fraud, how somebody would fake it, and how to test the last few days of the year.

## Start by presuming (presume)

```screen
# Presume that the risk is there
table  | Revenue recognition | Management override
- @q1 Is it a fraud risk? | @p1 You presume so | @o1 Always
- @q2 Can you rule it out? | @p2 Yes, and you document why | @o2 Never
note @why Why revenue? ;; It is big, it takes judgment, and people are under pressure to hit it
```

In most of an audit, you look for risks. With revenue, you start with one. [q1] [p1] The standards say to presume that there's a risk of fraud in how it's recognized. That goes for a private company, and for a public one. [why] Why revenue? It's usually the biggest number, it takes judgment, and somebody's usually under pressure to hit a target, like the managers at Grizzly. [q2] [p2] You can rule it out, but only if it really doesn't fit, and you write down why. Think of a company with one building, and one tenant who pays the same rent every month. [o1] Don't mix this up with management override. That's a fraud risk in every audit, [o2] and you can never rule it out. The exam likes to swap those two.

## Five ways to fake it (ways)

```screen
# Each trick needs its own test
table The trick | How you catch it
- @w1 A sale that never happened | @w1b Confirm it with the customer
- @w2 A side agreement | @w2b Confirm the terms, too
- @w3 More than customers need | @w3b Look for returns in January
- @w4 Goods on consignment | @w4b Read the dealer's agreement
- @w5 Next year's sale, this year | @w5b Test the cutoff
```

So how would somebody at Grizzly fake it? In an earlier video, we looked for clues in the numbers, like receivables that grow faster than sales. But a clue only tells you where to look. Now you need a test, and it depends on the trick. [w1] The first one is to just make up a sale. [w1b] So you write to the customer, and ask. [w2] Or the sale's real, but somebody told the customer, on the side, that it can all come back. [w2b] You won't see that in the contract. So you ask the customer to confirm the terms, and that there's no other deal. [w3] Or you push customers to take goods early, before they need them. That's called channel stuffing. [w3b] So see what comes back in January. [w4] Or you ship goods to a dealer on consignment, and call it a sale. The dealer hasn't bought anything yet. [w4b] The shipping papers look fine, so you have to read the agreement. [w5] And the last one is the easiest. You take a sale from January, and put it in December. [w5b] That's a cutoff problem, and it's the one that we'll test now.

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

You test cutoff with the papers. [ye] Look at the last few days before year-end, and the first few days after. For each sale, find two dates: when it was recorded, and when control passed to the customer. [s1] Sale 1 is FOB shipping point, so control passes when it ships. [s1a] It was recorded on December 29, [s1b] and that's the day it left. [s1r] That one's right. [s2] Sale 2 has the same terms. [s2a] It was recorded on December 30, [s2b] and it shipped on January 2. [s2r] It crosses the line, so it's too early. [s3] Sale 3 is FOB destination, so control passes when it gets there. [s3a] It was recorded and shipped on December 30. [s3b] But it was delivered on January 3. [s3r] So that's too early, too. If you only look at shipping dates, you'll miss that one.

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

What if the goods never leave? Say that a hardware chain bought 200 snow blowers, and asked Grizzly to hold on to them until its new store opens. Grizzly sends the bill, and keeps the goods. That's called bill and hold. It can be fine, but it's also an easy way to fake a sale, so all four of these have to be true. [h1] The customer wanted it this way, or there's some other real reason. [h1b] Read the letter that asks for it. [h2] The goods are set apart for that customer. [h3] They're finished, and ready to go. [h2b] [h3b] So walk over there, and look. [h4] And Grizzly can't use them, or sell them to anyone else. [h4b] That's in the contract. If one of the four is missing, it isn't revenue yet.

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
note @miss Grizzly beat its target by $50,000 ;; Fix these, and it missed
```

Your turn. Here are four more of Grizzly's sales. [t1] [t2] [t3] [t4] For each one, find the day that control passed, and compare it with the day it was recorded. How far off is this year's revenue? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The first one shipped in December, and that's when control passed. [b1] So it's right. [a2] The second one is FOB destination, and it got there in January. [b2] That's $25,000 too early. [a3] The third one shipped in January. [b3] That's another $40,000. [a4] And the last one goes the other way. It shipped on December 31, but it wasn't recorded until January. [b4] So this year is missing $12,000. [net] Altogether, revenue is $53,000 too high. [miss] And Grizzly only beat its target by $50,000. Take these out, and it missed.

## From the risk to one sale (recap)

```screen
# Start with the risk, and end with the papers
recap
- @r1 Presume the risk | Rule it out only with a reason
- @r2 Think of the trick | Each one needs its own test
- @r3 Ask the customer | The balance, and the terms
- @r4 Test the cutoff | Recorded, against control
- @r5 Question a bill and hold | All four, or no revenue
```

[r1] So presume that revenue is a fraud risk. [r2] Think about how somebody could fake it, and pick the test that would catch that. [r3] Ask the customer what it owes, and what it was promised. [r4] Test the sales around year-end, and match the date it was recorded with the date that control passed. [r5] And if the goods are still in the warehouse, check all four conditions.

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

So Grizzly had a great last week, until you checked which side of the line its sales were on. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on cutoff. [next] In the next video, we'll go into the warehouse, and watch somebody count. [date] See you there.
