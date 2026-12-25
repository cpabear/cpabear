---
number: 1.4
title: Skepticism: the shipment // that did not add up
subtitle: Why the easy answer feels so good
bear: camera
links: Professional Skepticism and Professional Judgment: the chapter, practice questions, and a simulation
question: MCQ-AUD-00037
---

## Three papers for one sale (hook)

```screen
# Do these three tell the same story?
svg h=430
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<g data-at="p1" data-fx="fade"><rect x="0" y="0" width="530" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="36" y="62" font-weight="500">Invoice</text><text x="36" y="106" class="ax">Polar to Kodiak</text><path class="gr" d="M36 136H494" /></g>
<g data-at="p1" data-fx="fade"><text x="36" y="206">Heaters</text><text x="494" y="206" text-anchor="end">120</text></g>
<g data-at="p1" data-fx="fade"><text x="36" y="286">Price</text><text x="494" y="286" text-anchor="end">$84,000</text></g>
<g data-at="p1" data-fx="fade"><text x="36" y="366">Date</text><text x="494" y="366" text-anchor="end">December 30</text></g>
<g data-at="p2" data-fx="fade"><rect x="575" y="0" width="530" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="611" y="62" font-weight="500">Shipping record</text><text x="611" y="106" class="ax">Polar's warehouse</text><path class="gr" d="M611 136H1069" /></g>
<g data-at="p2" data-fx="fade"><text x="611" y="206">Heaters</text><text x="1069" y="206" text-anchor="end">120</text></g>
<g data-at="p2" data-fx="fade"><text x="611" y="286">Weight</text><text x="1069" y="286" text-anchor="end">4,800 pounds</text></g>
<g data-at="p2" data-fx="fade"><text x="611" y="366">Left</text><text x="1069" y="366" text-anchor="end">December 30</text></g>
<g data-at="p3" data-fx="fade"><rect x="1150" y="0" width="530" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1186" y="62" font-weight="500">Freight bill</text><text x="1186" y="106" class="ax">The trucking company</text><path class="gr" d="M1186 136H1644" /></g>
<g data-at="p3" data-fx="fade"><text x="1186" y="206">Goods</text><text x="1644" y="206" text-anchor="end">Heaters</text></g>
<g data-at="p3" data-fx="fade"><text x="1186" y="286">Weight</text><text x="1644" y="286" text-anchor="end">1,600 pounds</text></g>
<g data-at="p3" data-fx="fade"><text x="1186" y="366">Picked up</text><text x="1644" y="366" text-anchor="end">January 4</text></g>
</g>
note @one One heater weighs 40 pounds ;; @look Take a good look at all three
```

You're auditing Polar Inc., a private company that makes heaters. Its year ends on December 31, and you've picked one of its last sales. [p1] Here's the invoice. Polar sold 120 heaters to Kodiak, for $84,000. [p2] Here's what Polar's warehouse wrote down when they left. [p3] And here's the bill from the trucking company that picked them up. [one] One heater weighs 40 pounds. [look] So, do these three tell the same story? Two of them do. The easy thing is to say that two out of three is good enough, and move on. [title] In this video, we'll see what the third one is trying to tell us, and why so many people would have moved on.

## Two things don't fit (gaps)

```screen
# The weight and the date don't agree
svg h=430
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<g data-at="start" data-fx="fade"><rect x="0" y="0" width="530" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="36" y="62" font-weight="500">Invoice</text><text x="36" y="106" class="ax">Polar to Kodiak</text><path class="gr" d="M36 136H494" /></g>
<g data-at="start" data-fx="fade"><text x="36" y="206">Heaters</text><text x="494" y="206" text-anchor="end">120</text></g>
<g data-at="start" data-fx="fade"><text x="36" y="286">Price</text><text x="494" y="286" text-anchor="end">$84,000</text></g>
<g data-at="start" data-fx="fade"><text x="36" y="366">Date</text><text x="494" y="366" text-anchor="end">December 30</text></g>
<g data-at="start" data-fx="fade"><rect x="575" y="0" width="530" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="611" y="62" font-weight="500">Shipping record</text><text x="611" y="106" class="ax">Polar's warehouse</text><path class="gr" d="M611 136H1069" /></g>
<g data-at="start" data-fx="fade"><text x="611" y="206">Heaters</text><text x="1069" y="206" text-anchor="end">120</text></g>
<rect data-at="w" data-fx="sweep" x="869.9" y="274.8" width="201.6" height="13.1" fill="var(--marker)" />
<g data-at="start" data-fx="fade"><text x="611" y="286">Weight</text><text x="1069" y="286" text-anchor="end">4,800 pounds</text></g>
<rect data-at="d" data-fx="sweep" x="870.2" y="354.8" width="201.3" height="13.1" fill="var(--marker)" />
<g data-at="start" data-fx="fade"><text x="611" y="366">Left</text><text x="1069" y="366" text-anchor="end">December 30</text></g>
<g data-at="start" data-fx="fade"><rect x="1150" y="0" width="530" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1186" y="62" font-weight="500">Freight bill</text><text x="1186" y="106" class="ax">The trucking company</text><path class="gr" d="M1186 136H1644" /></g>
<g data-at="start" data-fx="fade"><text x="1186" y="206">Goods</text><text x="1644" y="206" text-anchor="end">Heaters</text></g>
<rect data-at="w" data-fx="sweep" x="1444.9" y="274.8" width="201.6" height="13.1" fill="var(--marker)" />
<g data-at="start" data-fx="fade"><text x="1186" y="286">Weight</text><text x="1644" y="286" text-anchor="end">1,600 pounds</text></g>
<rect data-at="d" data-fx="sweep" x="1498.0" y="354.8" width="148.5" height="13.1" fill="var(--marker)" />
<g data-at="start" data-fx="fade"><text x="1186" y="366">Picked up</text><text x="1644" y="366" text-anchor="end">January 4</text></g>
</g>
[left 50]
note @w2 1,600 pounds ;; That is 40 heaters, not 120
[right]
note @d2 January 4 ;; That is next year
```

Start with the weight. [w] Polar says 4,800 pounds, and the trucking company says 1,600. [w2] At 40 pounds each, that's only 40 heaters. So where are the other 80? [d] Now the date. Polar says that they left on December 30. The driver picked them up on January 4. [d2] Does that matter? We read the contract, and it says that the heaters become Kodiak's when the truck picks them up. So if the trucking company is right, there was no sale in Year 2 at all. And look at who wrote each paper. Polar wrote the first two. The third one came from outside, from somebody who gets paid by the pound.

## Neither honest nor dishonest (attitude)

```screen
# Skepticism is in the middle
svg h=330
<path d="M210 90H1470" fill="none" stroke="var(--line)" stroke-width="4" stroke-linecap="round" />
<g data-at="left"><circle cx="210" cy="90" r="14" fill="var(--text)" /><text x="210" y="172" text-anchor="middle" font-weight="500">Trust everything</text><text x="210" y="226" text-anchor="middle" class="ax">The driver got it wrong</text></g>
<g data-at="right"><circle cx="1470" cy="90" r="14" fill="var(--text)" /><text x="1470" y="172" text-anchor="middle" font-weight="500">Doubt everything</text><text x="1470" y="226" text-anchor="middle" class="ax">Polar is lying</text></g>
<g data-at="mid"><circle cx="840" cy="90" r="20" fill="var(--green)" /><text x="840" y="172" text-anchor="middle" font-weight="500">Let the evidence decide</text><text x="840" y="226" text-anchor="middle" class="ax">We don't know yet</text></g>
note @law Every audit, from start to finish ;; AU-C 200 for nonissuers, and AS 1000 for issuers
```

So what do we make of it? [left] You could say, Polar's an honest company, so the driver must have made a mistake. [right] Or you could say, they're lying, and now you don't believe a thing that they tell you. Both of those feel like answers. But you've decided before you know anything. [mid] Professional skepticism is in the middle. You don't assume that management is dishonest, and you don't assume that it's honest. You ask questions, you notice what doesn't fit, and you let the evidence decide. [law] And that's required in every audit, all the way through. You don't wait until something smells bad. It's AU-C 200 for a private company like Polar, and AS 1000 for a public one.

## He has an explanation (excuse)

```screen
# The first explanation is not evidence
[left 48]
image manager 4:3 ;; A relaxed sales manager in a warehouse doorway waves away a sheet of paper, while an auditor keeps holding it and looks at the boxes behind him
[right]
note @say The sales manager says ;; "That trucker always gets it wrong."
note @may It could be true ;; @back So what would back it up?
countdown Name two papers that Polar didn't write
```

So we ask. Polar's sales manager laughs, [say] and says, "Oh, that trucker always gets it wrong." He's friendly, and he sounds sure. And you know what? [may] It could be true. But right now, all we have is somebody telling us so. [back] What would back it up? You need something that Polar didn't write. [stop] So stop the video, and think of two places where you could look. [pause 8]

## Look where Polar can't write (next)

```screen
# Three more places say the same thing
table Where we look | What it says
- @a1 The driver's pickup slip | @b1 40 heaters, on January 4
- @a2 Kodiak's receiving report | @b2 40 heaters, on January 6
- @a3 Our own notes from the count | @b3 120 heaters, by the door on December 31
--- @c0
# There was no sale in Year 2
columns h=300 $
- @c1 Year 2, on the books | 84,000
- @c2 Year 2, really | 0
- @c3 green Year 3, really | 28,000
[left 50]
note @why2 Was it on purpose? ;; We do not know yet
[right]
note @mis It is wrong either way ;; @more So look for more like it
```

Here's where we'd look. [a1] The driver has a slip that somebody signed at pickup. [b1] It says 40 heaters, on January 4. [a2] Kodiak writes down what comes in the door. [b2] It got 40 heaters, on January 6. [a3] And we were in Polar's warehouse on December 31, for the inventory count. [b3] Our own notes say that there were 120 heaters by the door, marked as sold. So the trucker had it right. [c0] What does that do to sales? [c1] Polar recorded $84,000 in Year 2. [c2] It should have been zero. [c3] And even in January, it only shipped 40 heaters, at $700 each. That's $28,000. [why2] Did somebody do this on purpose? Maybe a clerk typed in the whole order too early. Maybe somebody needed one more sale before the year was over. We don't know yet. [mis] But it's a misstatement either way, [more] and we have to ask if there are more like it.

## Why it's so easy to miss (bias)

```screen
# Every easy answer has a bias behind it
table The easy answer | The bias
- @q1 "Two of the three agree." | @n1 Confirmation
- @q2 "Sales are close to last year's." | @n2 Anchoring
- @q3 "The fraud in the news was about cash." | @n3 Availability
- @q4 "I've known this client for five years." | @n4 Overconfidence
- @q5 "The software matched it." | @n5 Automation
```

So why would a smart person let this go? Because every easy answer sounds like a good reason. [q1] "Two of the three agree." [n1] That's confirmation bias. You see what fits what you already think, and you explain away the rest. [q2] "Sales are close to last year's." [n2] That's anchoring. You started from last year's number, and you never got far from it. [q3] "The big fraud in the news was about cash." [n3] That's availability. You look for the thing that you just heard about. [q4] "I've known this client for five years." [n4] That's overconfidence. Those five years don't tell you what happened last week. [q5] And "the software matched it." [n5] That's automation bias. The software compared the invoice with Polar's own record, and nobody asked about the third paper.

## You can't just try harder (guard)

```screen
# Do not try harder: change how you work
cards
- @g1 :users: Talk it over ;; Someone sees what you missed
- @g2 :scale: Switch sides ;; One person argues against you
- @g3 :target: Decide first ;; What would change your mind?
- @g4 :search-check: Ask an outsider ;; Nothing to defend
--- @doc
# Write down what did not agree
[left 56]
doc Workpaper: sale to Kodiak ;; Polar Inc., December 31, Year 2
- @d1 Did not agree | Freight bill
- @d2 We checked | Three more places
- @d3 We found | Not a Year 2 sale
- (hl@d5) @d4 Sales too high by | $84,000
[right]
note @why Not only the answer ;; Also what pointed the other way
```

Now, here's something that surprises people. Telling yourself to be less biased doesn't work. You have to change how you do the work. [g1] Talk it over as a team, so somebody else can see what you missed. [g2] Ask one person to argue the other side. [g3] Decide what would change your mind before you look. [g4] And when it's a hard one, ask somebody outside the team. They have nothing to defend. [doc] And then, write it down. [d1] We say what didn't agree, [d2] where we looked, [d3] and what we found. [d4] Polar's sales are too high [d5] by $84,000. [why] If something important points away from your conclusion, the file has to show how you dealt with it. If you leave out the freight bill, the next person who reads the file will never know that there was a question.

## When the papers disagree (recap)

```screen
# When the papers disagree
recap
- @r1 Before you start | @r1 Assume neither honest nor dishonest
- @r2 Something doesn't fit | @r2 Stop, and ask why
- @r3 Somebody explains it | @r3 Find what backs it up
- @r4 You feel sure | @r4 Look for what says you're wrong
- @r5 You have an answer | @r5 Write down what didn't agree
```

So here's what to do. [r1] Before you start, don't assume that management is honest, and don't assume that it isn't. [r2] When something doesn't fit, stop and ask why. [r3] When somebody has an explanation, find something that backs it up. [r4] When you feel sure, go and look for what would prove you wrong. [r5] And when you have your answer, write down what didn't agree with it.

## One from the book (question)

Here's one from the book. Panda has had eight good audits in a row, and its managers have always been honest with you. So what attitude should you bring to this year's audit? Read each choice, and ask if it has already made up its mind. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Eight good years don't decide this one
answers
- @x1 Rely on them, given management's honesty in prior audits ;; Too much trust
- @x2 Assume management may be dishonest and doubt every statement ;; Too much doubt
- @ok Assume neither honesty nor dishonesty; let evidence decide
- @x3 Apply skepticism only once a fraud risk factor is identified ;; Too late
```

[ok] The right one is in the middle. You assume neither one, and you let the evidence decide. [x1] Relying on them because they were honest before is the trap, since it sounds so reasonable. What you know about Panda can help you plan. But it isn't evidence for this year. [x2] Doubting every statement goes too far the other way. You'd never finish, and you'd still have made up your mind before you looked. [x3] And if you wait for a fraud risk factor, you've waited too long. You need skepticism to notice it in the first place.

## Where to go next (outro)

So the next time that two out of three agree, go and look at the third one. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you fix a memo that trusts management too much. [next] In the next video, your client hires a new CFO, and he's your husband's brother. We'll look at the seven threats to independence, and what to do about them. [date] See you there.
