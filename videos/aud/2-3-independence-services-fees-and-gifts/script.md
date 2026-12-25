---
number: 2.3
title: Independence 2: // extra services, fees, // gifts, and lawsuits
subtitle: Six messages from one client
bear: birthday-cake
question: MCQ-AUD-00018
---

## Six messages (hook)

```screen
# Which of these can Maya say yes to?
[left 58]
doc From Ben, CFO of Panda ;; To Maya, audit partner
- @m1 "Could you keep our books?"
- @m2 "Could you sign our checks this summer?"
- @m3 "What is our new brand worth?"
- @m4 "Last year's bill will have to wait."
- @m5 "The bicycle is for Eli."
- (hl@m6+0.3) @m6 "We're going to sue you."
[right]
image bicycle 4:3 ;; A shiny new bicycle with a big bow, parked beside a young auditor's desk, and the audit partner standing over it with her arms folded
```

Maya runs the audit of Panda Industries, a private company. She likes the client. But its CFO is Ben, and Ben keeps asking for things. [m1] Could you keep our books this year? [m2] Could you sign our checks this summer? [m3] What do you think our new brand is worth? [m4] Oh, and last year's bill will have to wait. [m5] The bicycle is for Eli, on your team. [m6] And then, in March, there's one that isn't a favor. We're going to sue you. [title] In this video, we'll answer all six, and you'll see where the line is on each of them.

## Keep our books (books)

```screen
# The firm can do the work, if Panda decides
svg h=440
<trail y="208" stops="p1 210, p2 630, p3 1050, p4 1470" />
<g data-at="p1"><icon name="pencil" x="210" y="100" size="60" /><text x="210" y="286" text-anchor="middle" font-weight="500">Suggest an entry</text><text x="210" y="334" text-anchor="middle" class="ax">The firm</text></g>
<g data-at="p2"><icon name="stamp" x="630" y="100" size="60" /><text x="630" y="286" text-anchor="middle" font-weight="500">Approve it</text><text x="630" y="334" text-anchor="middle" style="fill:var(--green-text)">Panda</text></g>
<g data-at="p3"><icon name="notebook-text" x="1050" y="100" size="60" /><text x="1050" y="286" text-anchor="middle" font-weight="500">Post it</text><text x="1050" y="334" text-anchor="middle" class="ax">The firm</text></g>
<g data-at="p4"><icon name="signature" x="1470" y="100" size="60" /><text x="1470" y="286" text-anchor="middle" font-weight="500">Answer for it</text><text x="1470" y="334" text-anchor="middle" style="fill:var(--green-text)">Panda</text></g>
--- @set
# What makes the books all right
list ticks
- @l1 Panda makes the management decisions
- @l2 Somebody at Panda has the skill to oversee the work
- @l3 Panda takes responsibility for the results
- @l4 All of it is in writing
- (x@chk+0.4) @chk Signing Panda's checks is management's job
```

Keeping the books is a nonattest service, which means that it isn't an audit or a review. A firm can do a lot of those for a private client. What matters is who decides. [p1] The firm can suggest a journal entry. [p2] But somebody at Panda has to approve it. [p3] Then the firm can post it. [p4] And Panda answers for its own books. So the firm does the work, and Panda makes the decisions. [set] Before any of that starts, a few things have to be true. [l1] Panda agrees to make the management decisions. [l2] It picks somebody to oversee the work, a person with the skill, knowledge, or experience to do it. [l3] And Panda takes responsibility for how it turns out. [l4] The firm should put all of that in writing first. So the books are a yes. And the checks? [chk] That's a no. If you sign the checks, you decide where Panda's money goes. That's management's job, even if it's only for the summer.

## What is our brand worth? (value)

```screen
# Who checks the number?
svg h=400
<trail y="188" stops="fall 420, win 1260" />
<g data-at="fall"><icon name="scale" x="420" y="80" size="60" /><text x="420" y="266" text-anchor="middle" font-weight="500">In the fall</text><text x="420" y="314" text-anchor="middle" class="ax">The firm picks the number</text></g>
<g data-at="win"><icon name="search-check" x="1260" y="80" size="60" /><text x="1260" y="266" text-anchor="middle" font-weight="500">In the winter</text><text x="1260" y="314" text-anchor="middle" class="ax">The firm audits the number</text></g>
--- @two
# Two tests, and it takes both to fail
table Panda wants a value for | Material? | Lots of judgment? | Independence
- @v1 A brand that it bought | @v1a Yes | @v1b Yes | @v1c Impaired
- @v2 A small trademark | @v2a No | @v2b Yes | @v2c Not impaired
- @v3 Its pension liability | @v3a Yes | @v3b No | @v3c Not impaired
```

Now, the brand. Panda bought another company, and it needs a value for that company's brand. Here's the trouble. [fall] If the firm comes up with the number in the fall, [win] it has to audit its own number in the winter. That's self-review, and nobody likes to find their own mistakes. [two] So the Code has a rule with two tests. Is the result material to the statements? And does it take a lot of judgment to get there? If it's yes to both, independence is impaired, and a safeguard won't help. [v1] So take the brand. [v1a] It's material, [v1b] and two experts could come up with very different numbers. [v1c] That's a no. [v2] What about a small trademark? [v2b] It takes just as much judgment, [v2a] but it isn't material, [v2c] so it's allowed. [v3] And then there's the pension, which surprises people. [v3a] The liability is huge. [v3b] But actuaries use established methods, and they come out close to each other. [v3c] So the firm can do that one, as long as Panda still makes the decisions.

## The bill will have to wait (bill)

```screen
# Unpaid when the Year 2 report goes out
[left 66]
table tight The work | Was done in | Fee
- @w1 Year 1 audit | Feb., Year 2 | $40,000
- @w2 Year 1 tax return | Sept., Year 2 | $9,000
- @w3 Year 2, early work | Dec., Year 2 | $15,000
text @date The report is dated ==March 15, Year 3==
[right]
countdown What is over a year old?
--- @done
# Count back one year from the report
timeline 0..15.4 pad=90
- @k1 1.5 ^ February ;; $40,000
- @k2 8.5 ^ September ;; $9,000
- @k3 11.5 ^ December ;; $15,000
- @back 2.5 March 15 ;; One year before
- @rep 14.5 March 15 ;; The report
- @old span green 0..2.5 Too old
- @new span gray 2.5..14.5 Less than a year old
note @fix What brings the threat down ;; Payment, a payment schedule, or a review by somebody new to Panda
```

Message number four. If a client doesn't pay for a long time, it starts to look like you've lent it money. So the Code looks at two things on the day that the new report goes out. Are the unpaid fees significant to the firm? And were they for work done more than a year before? If it's both, the threat isn't at an acceptable level. Panda has three unpaid bills, and they're all significant. [w1] There's last year's audit, [w2] a tax return, [w3] and some early work on this year's audit. [date] The new report is dated March 15, Year 3. Which of them are too old? [stop] Stop the video here, and work it out. [pause 8] [done] [rep] Start at the report, [back] and go back one year, to March 15, Year 2. [old] Anything before that is too old. [k1] That's the audit work from February, so it's $40,000. [new] [k2] The tax return [k3] and the early work are less than a year old. You'd use judgment on those. And notice that you go by when the work was done, not when the bill was sent. [fix] So Ben can pay enough before the report goes out. Or they can agree on a payment schedule, or have the work reviewed by somebody who hasn't served Panda.

## The bicycle (gift)

```screen
# A gift is not the same as a night out
buckets
- @g :gift: A gift ;; The bicycle for Eli
  - @g1 Fine only if it's ==@g2 clearly insignificant==
  - @g3 To Eli, not to Panda
- @e :ticket: Entertainment ;; Dinner after the inventory count
  - @e1 Fine if it's ==@e1+0.6 reasonable==
  - @e2 Look at the cost, how often, and why
```

Then there's the bicycle. [g] Eli's on the audit team, and this is a gift. [g1] A gift is all right only if its value is clearly insignificant, [g2] and that means trivial. A pen, or an umbrella with Panda's name on it. [g3] And you measure it by what it means to the person who gets it. A new bicycle isn't trivial to Eli, so it goes back. [e] But say that Ben takes the team to dinner after the inventory count. That's entertainment, and the test is gentler. [e1] Is it reasonable? [e2] You look at what it is, what it costs, how often it happens, what the occasion is, and whether somebody from the client is there, too. One dinner after a long day is fine.

## We're going to sue you (sue)

```screen
# Who is suing, and over what?
flow
- @s1 Are they on opposite sides? | No > @s1b Not impaired by itself
- @s2 Is it about the audit? | No > @s2b Ordinarily fine if it's small
- @s3 Is it filed, or probable? | No > @s3b Not yet
- @s4 (end) Independence is impaired
```

And now the last one. Ben says that he's going to sue. Does that end it? [s1] First, are you on opposite sides? Sometimes the shareholders sue the company and its auditor together. [s1b] Then you're on the same side, and that doesn't impair independence by itself. [s2] Second, what's it about? If it's a small fight over the bill for some tax work, [s2b] that's ordinarily fine. If it's about the audit, keep going. [s3] Third, has it been filed? If it hasn't, does the firm think that it probably will be? [s3b] If not, there's no lawsuit to worry about yet. But Ben says that the audit was careless, and he's hired a law firm. The firm believes him. [s4] So independence is impaired, before anybody has filed anything. And it works the other way, too. If the firm sues Panda's management for fraud, it isn't independent anymore.

## Maya's answers (recap)

```screen
# Six messages, and six answers
table Ben said | Maya's answer
- @r1 Keep our books | @r1b Yes, if Panda makes the decisions
- @r2 Sign our checks | @r2b No
- @r3 Value our new brand | @r3b No: material, with a lot of judgment
- @r4 The bill will have to wait | @r4b Not past the report
- @r5 A bicycle for Eli | @r5b No, but dinner is fine
- @r6 We're going to sue you | @r6b Then we can't be your auditor
```

So here's what Maya writes back. [r1] The books? [r1b] Yes, if Panda makes the decisions. [r2] The checks? [r2b] No. [r3] The brand? [r3b] No, because it's material, and it takes a lot of judgment. [r4] The old bill? [r4b] Deal with it before the report. [r5] The bicycle? [r5b] No, thank you, but dinner was nice. [r6] And if you're really going to sue over the audit, [r6b] then we can't be your auditor.

## One from the book (question)

Here's one from the book. The firm keeps the books for its audit client, Kodiak. Kodiak's controller knows accounting, and oversees the work, so all of that is fine. Then the firm does one more thing. For each choice, ask who's making the decision. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who makes the decision?
[left 44]
table The firm | Who decides
- @b Suggests entries | The controller
- @c Recommends controls | Kodiak
- @d Posts entries | The controller
- (hl@ok) @a Approves payments | @a2 The firm
[right]
answers
- @ok Approving vendor invoices for payment... ;; That is management's job
- @x1 Proposing standard adjusting entries... ;; The controller approves them
- @x2 Recommending improvements... ;; Kodiak can say no
- @x3 Posting journal entries... ;; They are already approved
```

[b] When the firm suggests an adjusting entry, the controller still approves it. [x1] So that one's fine. [c] When it recommends better controls, that's advice, and Kodiak can take it or leave it. [x2] That's fine, too. [d] And posting an entry that the controller has already approved [x3] is just bookkeeping. [a] But look at the invoices. The controller's on vacation, and the firm approves the payments. [a2] Now the firm is making the decision, [ok] and that impairs its independence. It's only for a little while, and it's meant as a favor, but that doesn't change anything.

## Where to go next (outro)

So when a client asks for something, don't ask how big the favor is. Ask whose job it is. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, a client fires its accountant, and wants all of its papers back. It also hasn't paid. [date] See you there.
