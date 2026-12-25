---
number: 12.7
title: How bad is // this control problem?
subtitle: Deficiency, significant deficiency, or material weakness
bear: watering-can
question: MCQ-AUD-01787
links: Misstatements and Internal Control Deficiencies: the chapter, practice questions, and simulations
---

## Which one is worse? (hook)

```screen
# One of these cost money, and one cost nothing
[left 50]
image buyer 4:3 ;; A purchasing manager alone at a computer in a bike shop office, approving a payment, an open and empty cash box on the desk behind
[right]
note @cash Petty cash was stolen ;; It cost $1,500
note @ven One person adds and pays vendors ;; It cost nothing, so far
```

Grizzly Inc. sells mountain bikes, and we've found two problems with its controls. [cash] Somebody left the petty cash box open, and $1,500 was stolen. [ven] And in the purchasing office, one person can add a new vendor to the system, and then pay it. We checked, and nothing bad has happened there. So which one is worse? If you go by what it cost, it's the cash box. But we're going to write to Grizzly's board about the other one. [title] In this video, you'll learn the two questions that rank a control problem, what can move it up or down, and who has to hear about it.

## Three levels (levels)

```screen
# There are three levels, and they build up
table Level | What it means
- @d Deficiency | A control is missing, or it does not work
- @s Significant deficiency | The board should know about it
- @m Material weakness | More than a remote chance of a material error
[left 50]
note @des Wrong design ;; Nobody was asked to check
[right]
note @op Wrong operation ;; Somebody was asked, and never did
```

Start at the bottom. [d] A deficiency means that a control doesn't stop mistakes, or catch them in time. [des] Sometimes, that's the design. The control was never there, or it couldn't have worked. [op] And sometimes it's the operation. The control is fine on paper, but nobody does it, or the wrong person does. [m] At the top, there's a material weakness. That means there's a reasonable possibility that a material misstatement gets through, and nobody stops it in time. Reasonable possibility sounds like a lot, but it only means more than remote. [s] And in the middle is the significant deficiency. It isn't as bad as a material weakness, but it's important enough that the board should know.

## Two questions (try)

```screen
# How likely, and how large?
[left 72]
table tight Problem at Grizzly | At risk
- @t1 The petty cash box is left open | $1,500
- @t2 One person adds and pays vendors | $2,400,000
- @t3 Nobody checks the warranty estimate | $600,000
- @t4 One rare kind of lease has no review | $900,000
small @mat Materiality is $200,000
[right]
countdown Find the worst ones
--- @map
# Both answers have to be yes
svg h=640
<rect x="720" y="20" width="920" height="250" fill="var(--tint)" fill-opacity="0.45" data-at="mw" data-fx="fade" />
<text data-at="mw" x="1610" y="66" text-anchor="end" font-weight="500" fill="var(--green-text)">Material weakness</text>
<path d="M250 20V560H1640" fill="none" stroke="var(--text)" stroke-width="3" />
<path data-at="big" data-fx="sweep" d="M250 270H1640" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
<path data-at="odds" d="M720 20V560" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
<text x="225" y="50" text-anchor="end" class="ax">Large</text><text data-at="big" x="225" y="283" text-anchor="end">$200,000</text><text x="225" y="560" text-anchor="end" class="ax">Small</text>
<text x="250" y="612" class="ax">Remote</text><text data-at="odds" x="720" y="612" text-anchor="middle">More than remote</text><text x="1640" y="612" text-anchor="end" class="ax">Likely</text>
<g data-at="p1"><circle cx="1360" cy="510" r="16" fill="var(--quiet)" /><text x="1330" y="522" text-anchor="end">Petty cash</text></g>
<g data-at="p2"><circle cx="1360" cy="120" r="16" fill="var(--green)" /><text x="1330" y="132" text-anchor="end">Vendors</text></g>
<g data-at="p3"><circle cx="1130" cy="214" r="16" fill="var(--green)" /><text x="1100" y="226" text-anchor="end">Warranty</text></g>
<g data-at="p4"><circle cx="380" cy="170" r="16" fill="var(--quiet)" /><text x="410" y="182">Leases</text></g>
small Left to right is our judgment, not a measurement
```

So how do you decide? You ask two questions. How likely is it that an error gets through? And how large could that error be? Here are four problems at Grizzly. [t1] The petty cash. [t2] The vendors. Grizzly paid them $2,400,000 this year. [t3] The warranty estimate, which nobody checks. [t4] And a kind of lease that Grizzly signs about once in ten years. If it comes up, there's no review for it. [mat] Materiality is $200,000. Which of these are material weaknesses? [stop] Stop the video here, and work it out. [pause 8] [map] Let's draw it. From left to right is how likely it is. Nobody can measure that, so it's our judgment. And from bottom to top is how large it could be. [big] This is where it becomes material. [odds] And this is where it's more than remote. [mw] A material weakness needs both, so it's up here, in this corner. [p1] The cash box is likely, but it can never be large. [p4] The lease could be large, but the chance is remote. [p2] The vendors are both, [p3] and so is the warranty. The other two are still deficiencies. They just aren't in the corner.

## What could happen (exposed)

```screen
# Measure what is exposed, not what you found
svg h=290
<g data-at="f"><bar x="0" y="20" width="9" lines="1" class="green" /><text x="40" y="62" font-weight="500">$3,000</text><text x="180" y="62" class="ax">The error we found</text></g>
<bar x="0" y="150" width="1680" class="gray" data-at="e" />
<g data-at="e+0.6"><text x="0" y="274" font-weight="500">$600,000</text><text x="190" y="274" class="ax">The whole estimate, which nobody checks</text></g>
[left 50]
note @no Not this ;; "We only found $3,000"
[right]
note @yes But this ;; "What could get through?"
```

Here's the mistake that people make. [f] In that warranty estimate, we found one error, for $3,000. [no] So somebody says, "It's only $3,000. That's a small problem." But that's just the error that we happened to see. [e] The whole estimate is $600,000, and nobody checks any of it. [yes] So we ask what could get through next time, not what got through this time. And that's why the vendors are up there, too, with no error at all. An estimate like this one is more likely to go wrong, because it depends on judgment. And payments are more likely to go wrong, because cash is easy to steal.

## A second lock (move)

```screen
# Another control can move the dot
svg h=590
<rect x="720" y="20" width="920" height="220" fill="var(--tint)" fill-opacity="0.45" />
<text x="1610" y="66" text-anchor="end" font-weight="500" fill="var(--green-text)">Material weakness</text>
<path d="M250 20V500H1640" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M250 240H1640M720 20V500" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
<text x="225" y="50" text-anchor="end" class="ax">Large</text><text x="225" y="253" text-anchor="end">$200,000</text><text x="225" y="500" text-anchor="end" class="ax">Small</text>
<text x="250" y="552" class="ax">Remote</text><text x="720" y="552" text-anchor="middle">More than remote</text><text x="1640" y="552" text-anchor="end" class="ax">Likely</text>
<circle cx="1360" cy="150" r="16" fill="var(--quiet)" /><text x="1390" y="162">Vendors</text>
<arrow x="660" y="108" width="670" class="green" way="back" data-at="go" />
<g data-at="land"><circle cx="490" cy="150" r="16" fill="var(--green)" /><text x="490" y="112" text-anchor="middle" font-weight="500">After her review</text></g>
text @still Not a material weakness, but still a **significant deficiency**
```

Now go back to the vendors, and add one fact. Every month, the controller looks at each new vendor, and at every payment over $5,000, and she calls about anything strange. That's a compensating control. It's a second lock on the same door. [go] It doesn't change how much money goes through. But it makes it a lot less likely that something big gets past everybody, [land] so we move the dot to the left, out of the corner. Test that review first, though. It only counts if she really does it. [still] So is it over? No. One person still does both jobs, and the board should know. We call it a significant deficiency. The warranty has no second lock, so it stays where it is.

## Two small holes (combine)

```screen
# Two small holes can make one big one
cards join=+
- @c1 :tag: Old prices stay in the system ;; Alone, a deficiency
- @c2 :clipboard-list: Nobody checks prices after the count ;; Alone, a deficiency
note @both Together: a material weakness ;; Nothing is left to catch a wrong price in the inventory
```

It can go the other way, too. Look at the inventory. [c1] When a price changes, the old one can stay in the system. By itself, that's a deficiency, because somebody could still catch it. [c2] And after the count, nobody checks the prices. By itself, that's a deficiency, too, because the prices might be right. [both] But put the two together. Now a wrong price goes in, and nothing's left to catch it, and Grizzly's inventory is large. So when two problems touch the same account, judge them together. They can be a material weakness, even if neither one is.

## Four warning signs (signs)

```screen
# Four signs point to a material weakness
list numbers
- @i1 Fraud by senior management, of any size
- @i2 Old statements restated for a material error
- @i3 A material error that we found, and the controls missed
- @i4 A board that is not watching
--- @tell
# Who has to hear about it?
table | Who | How
- @w1 The top two levels | The board and management | In writing
- @w2 Other deficiencies | Management | In writing, or out loud
note @when Grizzly is not public ;; No later than 60 days after the report is released
```

And there are four signs that point straight at a material weakness. [i1] Fraud by senior management, and the amount doesn't matter. [i2] Last year's statements had to be restated for a material error. [i3] We found a material error, and the controls would've missed it. That's true even if it gets corrected. [i4] Or the board isn't doing its job. We still finish the analysis, but these are hard to explain away. [tell] So who do we tell? [w1] The top two levels go to the board, in writing, even if they've been fixed by now. Management gets it in writing, too, unless management is the problem. [w2] If a smaller one deserves management's attention, we tell them, and we can just say it. [when] For a company like Grizzly, the letter goes out within 60 days after we release the report. For a public company, it's before the report is issued. And if we audit a public company's controls, one material weakness means an adverse opinion on them. One more trap: we never write that we found no significant deficiencies. We weren't looking for all of them.

## The whole thing (recap)

```screen
# How to rank any control problem
recap
- @r1 How likely, and how large? | A material weakness needs both
- @r2 What do you measure? | What could get through
- @r3 What moves it down? | Another control that works
- @r4 What moves it up? | A second problem in the same place
- @r5 Who hears about it? | The board, in writing
```

So here's how to rank any control problem. [r1] Ask how likely it is, and how large it could be. A material weakness needs both. [r2] Measure what could get through, not what you found. [r3] Another control that really works can move it down. [r4] A second problem in the same account can move it up. [r5] And the top two levels go to the board, in writing.

## One from the book (question)

Here's one from the book. The client is Polar Inc., and the choices have three different amounts in them. Be careful, because the amounts don't put them in order. Think about the four signs. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The smallest amount is the worst sign
[left 42]
table What happened | Amount
- @x1 Theft by a clerk | $40,000
- @x2 An error we found | $90,000
- @ok Fraud by the CFO | [g:$15,000]
- @x3 Missed approvals | None
[right]
answers
- @x1 A $40,000 theft... ;; Polar's controls caught it
- @x2 A $90,000 misstatement... ;; Below $350,000
- @ok A $15,000 fraud...
- @x3 Missed second approvals... ;; Another control would catch it
```

[x1] The clerk stole $40,000. But a clerk isn't senior management, and Polar's own controls caught it. That's a control doing its job. [x2] The $90,000 error is closer. We found it, and the controls didn't, which sounds like one of the four signs. But that sign is a material error, and materiality here is $350,000. [ok] Then there's the chief financial officer, and only $15,000. It's the smallest amount on the list, and it's the answer. This is the person who can tell everybody else to skip a control. If they'll do it for $15,000, you can't rely on much of anything. [x3] And the missed approvals have a second lock. A supervisor looks at a report every month, and would catch it.

## Where to go next (outro)

So don't rank a control problem by what it cost. Rank it by what it could let through. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] That's the last of the audit work. Next, we take everything we've found, and build the auditor's report, one section at a time. [date] See you there.
