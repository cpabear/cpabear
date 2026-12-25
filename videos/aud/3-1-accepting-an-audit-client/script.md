---
number: 3.1
title: Should we // take this client?
subtitle: Three questions to ask before you say yes
bear: balloons
question: MCQ-AUD-00103
---

## A good offer (hook)

```screen
# A new client, a good fee, and an answer by Friday
[left 50]
image offer 4:3 ;; A cheerful tent maker leaning across a desk to shake hands, while a CPA keeps one hand on a closed folder and thinks about it
[right]
table Koala Inc., tent maker | 
- @why It needs an audit for | <Its bank
- @fee The fee | <$90,000
- @last Its last auditor | <Let go
- @when It wants an answer | <By Friday
```

The owner of Koala Inc. calls your firm. The company makes tents, [why] and its bank wants audited financial statements. [fee] The fee is $90,000. [last] She's let the last auditor go, because they were slow and expensive. [when] And she'd like your answer by Friday. You could really use the work. So do you take it? There are three questions to ask first, and one of them is a phone call that you have to make. [title] In this video, we'll ask all three about Koala, and we'll see where a firm should walk away.

## Three questions (three)

```screen
# All of this comes before you say yes
flow
- @a Are the preconditions there? | No > @a2 Decline
- @b Can we do it, and do we trust them? | No > @b2 Decline
- @c Is the last auditor's answer clean? | No > @c2 Weigh it heavily
- @d (end) Accept, and put the terms in writing
```

The easiest way to stay out of a bad audit is to stay away from a bad client. So here's the plan. [a] First, are the preconditions there? Those are the things that every audit needs before it can start. [a2] If one is missing, you say no. [b] Second, are we the right firm for this, and do we trust these people? [b2] If not, it's no again. [c] And third, what does the last auditor say? [c2] Bad news there doesn't decide it for you, but it counts for a lot. [d] You only accept after all three.

## Measured against what? (framework)

```screen
# First precondition: a framework that fits
table Whose statements? | An acceptable framework
- @biz A business | @biz2 U.S. GAAP from the FASB, or IFRS
- @gov A county | @gov2 U.S. GAAP from the GASB
- @tax A business, for its owners and its bank | @tax2 The tax basis can fit, too
note @koala Koala uses U.S. GAAP ;; So it meets this one
```

There are two preconditions. The first is an acceptable financial reporting framework. Your opinion will say that the numbers are fair. Fair by which rules? Without good ones, you have nothing to measure against. [biz] For a business, [biz2] U.S. GAAP from the FASB is fine, and so is IFRS. [gov] A county [gov2] uses the GASB's rules. Those are fine for a county, but they don't fit a tent maker. [tax] And if the statements only go to the owners and a bank that accepts them, [tax2] even the tax basis can work. [koala] Koala uses U.S. GAAP. So far, so good.

## She crosses one out (signed)

```screen
# Second precondition: management accepts its part
[left 58]
doc Management is responsible for ;; Koala Inc.
- @one The statements | Fairly presented
- @two ~~@no Internal control~~ | Kept running
- @three Access | To records and people
[right]
note @exit If one is missing, decline ;; @law Unless law or regulation requires an audit
note @more More testing will not fix it ;; @para Nor will a note in the report
```

The second one is about management. It has to acknowledge and understand three responsibilities. [one] It prepares the financial statements, and presents them fairly. [two] It runs the internal control behind them. [three] And it gives you access, to all of the information, and to anyone that you want to talk to. So you put that in front of Koala's owner, [no] and she crosses out the second one. "Controls?" she says. "That's what I'm paying you for." Can you still take the job? [exit] No. A precondition is missing, so you decline, [law] unless a law or a regulation requires the audit. [more] Can't you just test more? No. [para] And you can't explain it away in the report, either. The whole audit rests on this: management is responsible for the numbers, and you check them. So you tell her that, and this time she signs.

## Do not count the tents (limit)

```screen
# A limit this big also means no
stack max=100 Koala's total assets
- @inv green 60 60% ;; Tents we may not count
- gray 40 40% ;; Everything else
[left 50]
note @see What you can see coming ;; No evidence for most of the assets
[right]
note @no A disclaimer of opinion ;; So do not accept the audit
```

Then she says one more thing. "The warehouse is a mess, so please don't come to our inventory count." [inv] The tents are 60% of everything that Koala owns. [see] So you already know how this ends. You won't have enough evidence, and you'll have to disclaim an opinion. That means telling the bank that you can't give one. [no] When you can see that coming, and it's management's own limit, you don't accept. Again, the exception is an audit that the law requires. She thinks about it, and says that you can come and count.

## Is it right for us? (firm)

```screen
# Now ask about them, and about yourself
table Ask about | Look for | Koala
- @int Management's integrity | Sanctions, fraud, aggressive accounting | @int2 Nothing public
- @comp Competence and resources | People, expertise, and time | @comp2 Yes
- @ind Independence | Ties to the client | @ind2 None
```

So the preconditions are there. You need them, but they aren't enough. [int] Next, you ask about integrity. Has a regulator ever punished these people? Is there a known fraud, or a reputation for pushing the accounting? [int2] You look, and there's nothing public. [comp] Then, can you do the work? Do you have the people, the expertise, and the time? [comp2] You already audit two tent makers, so yes. [ind] And are you independent? [ind2] Nobody at your firm has any ties to Koala. But notice how little you know about the owner's honesty. You only know that nobody has said anything in public. So who would know?

## Call the last auditor (call)

```screen
# The new auditor calls the old one
svg h=300
<trail y="150" stops="ask 240, dial 840, write 1440" />
<g data-at="ask"><icon name="key-round" x="240" y="66" size="46" /><text class="sm" x="240" y="214" text-anchor="middle">Ask Koala to let the<tspan x="240" dy="42">last auditor talk</tspan></text></g>
<g data-at="dial"><icon name="phone" x="840" y="66" size="46" /><text class="sm" x="840" y="214" text-anchor="middle">Call the<tspan x="840" dy="42">last auditor</tspan></text></g>
<g data-at="write"><icon name="notebook-text" x="1440" y="66" size="46" /><text class="sm" x="1440" y="214" text-anchor="middle">Write down what you<tspan x="1440" dy="42">asked and heard</tspan></text></g>
[left 50]
note @refuse If Koala says no, or sets limits ;; Ask why, and weigh it heavily
[right]
note @partly If the answers are limited ;; The last auditor should say so
```

The last auditor would. The exam calls them the predecessor, and you're the successor. And you have to make this call before you accept. [ask] First, you ask Koala for permission. The last auditor can't talk about a client's business without it. [dial] Then you call. It's your job to start this. You don't wait for them. [write] And you write down what you asked, and what they said. [refuse] What if Koala won't allow it, or says to leave one subject out? Then you ask why, and you weigh that heavily. People don't often hide good news. [partly] And what if the last auditor can't tell you everything, say, because of a lawsuit? Then they should say so, and you weigh that, too.

## What they said (memo)

```screen
# The memo of the call
doc Koala Inc.: call with the last auditor
- @m1 Management's integrity | We have doubts
- @m2 (hl@h2) Disagreements | It would not correct a $400,000 error in inventory
- @m3 (hl@h3) Fraud and broken laws | We reported a suspected fraud to the board
- @m4 Internal control | Two material weaknesses
- @m5 Related parties, unusual transactions | Nothing to add
- @m6 Why it changed auditors | We would not drop the correction
--- @then
# Two reasons for the same change
table | Why Koala changed auditors
- @she The owner | Slow and expensive
- @they The last auditor | We would not drop a $400,000 correction
text @dec So the answer to Koala is ==@dec no==.
```

Koala agrees, and you make the call. There are six things to ask about. [m1] Management's integrity. They have doubts. [m2] Disagreements with management. Inventory was too high by $400,000, [h2] and she wouldn't correct it. [m3] Anything that they told the board about fraud, or about breaking the law. [h3] They reported a suspected fraud. [m4] Problems with internal control. There were two big ones. [m5] Related parties and unusual transactions. Nothing there. [m6] And last, why do they think that Koala changed auditors? [then] Put that beside what you heard on the first day. [she] The owner said that they were slow and expensive. [they] They say that it was about the $400,000. You can't be sure who's right. But a refused correction and a suspected fraud go straight to her integrity, and she didn't mention either one. [dec] So you say no, even at $90,000.

## The questions, or the papers? (papers)

```screen
# Do not mix up the call and the workpapers
table | The call | The workpapers
- @pw When | Before you accept | After you accept
- (hl@pr) @pr Required? | Yes | No
- @pa Koala's permission | Needed | Needed
- @pp What it is for | Whether to accept | Opening balances
note @own Your report never leans on their work ;; The opinion is yours alone
```

Let's say that the answers had been clean, and you took the job. Now you'd like to see the last auditor's workpapers. The exam likes to mix up these two steps. [pw] The call comes before you accept. The workpapers usually come after. [pr] The call is required. Looking at the workpapers isn't. [pa] You need the client's permission for both. [pp] The call helps you decide. The workpapers help with opening balances, and the last auditor chooses which ones you see. [own] And your report can't use their work as a reason to believe yours. Koala is a private company. For a public one, the PCAOB has you make the same call, before you accept.

## Take it or not? (try)

```screen
# Three more offers: what do you do?
[left 62]
list numbers
- @t1 A toy factory's statements follow the GASB's rules
- @t2 A client tells the last auditor not to discuss one suspected fraud
- @t3 The last auditor is suing the client over fees, and says its answer is limited
[right]
countdown
--- @done
# Only the first one is an automatic no
table The offer | What you do
- @a1 The wrong framework | @b1 Decline: a precondition is missing
- @a2 A subject is off limits | @b2 Ask why, and weigh it heavily
- @a3 A limited answer | @b3 Weigh it, then decide
```

Your turn. Here are three more offers. [t1] A toy factory uses the GASB's rules, and won't change. [t2] A client says that you can ask the last auditor about anything but one suspected fraud. [t3] And a last auditor is suing the client, and says that its answer is limited because of that. What do you do about each one? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The GASB writes rules for governments, not for factories. [b1] A precondition is missing, so you decline. [a2] In the second one, the client picked the subject that you most need to hear about. [b2] You ask why, and it weighs heavily. [a3] In the third, a fight over fees doesn't prove that the client is dishonest. [b3] So you weigh it, and then you decide.

## Before you say yes (recap)

```screen
# Before you accept an audit
recap
- @r1 The preconditions | A framework, and management's part
- @r2 The firm's own questions | Integrity, competence, independence
- @r3 The last auditor | You call before you accept
- @r4 Their workpapers | After you accept, and not required
```

So before you say yes, [r1] look for the preconditions: a framework that fits, and management that accepts its responsibilities. [r2] Then ask if you trust them, if you can do the work, and if you're independent. [r3] Then call the last auditor, with the client's permission. [r4] And leave the workpapers for later.

## One from the book (question)

Here's one from the book. Panda Industries wants to change auditors, and it's already given its permission. What does the new firm have to do before it accepts? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one has to come before you accept?
[left 46]
table When | What happens
- @c Before | Panda gives permission
- @i Before | The successor calls
- (hl@ok) @q Before | It asks why the change
- @w After | It may read the workpapers
[right]
answers
- @x1 Review the predecessor's audit documentation... ;; After, and optional
- @x2 Wait for the predecessor to initiate contact... ;; The successor calls
- @ok Ask the predecessor why Panda is changing auditors
- @x3 Obtain the predecessor's consent... ;; The client's permission is what counts
```

Put the steps in order. [c] First comes permission. It's Panda's to give, and the question says that it did. [x3] The last auditor's consent doesn't matter. Panda can hire anyone it likes. [i] Then there's the call, and the new auditor makes it. [x2] So you don't wait for the phone to ring. [q] And on that call, you ask why Panda is changing auditors. [ok] That's one of the things you have to ask, and it has to be before you accept. [w] The workpapers would help, [x1] but you look at those after you accept, and nobody requires it.

## Where to go next (outro)

So the next time somebody offers you a good fee and wants an answer by Friday, make the call first. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll say yes to a client, and we'll read the letter that both sides sign, one clause at a time. [date] See you there.
