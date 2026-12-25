---
number: 5.3
title: From a risk // to the right procedure
subtitle: Which test would find what you're worried about?
bear: idea
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
question: MCQ-AUD-00523
---

## Eighty perfect tests (hook)

```screen
# The auditor checked 80 bills, and learned nothing
[left 52]
doc Test of Panda's payables ;; The auditor's notes
- @w Owed at year-end | $1,800,000
- @a First 40 bills | All correct
- @b Next 40 bills | All correct
[right]
image drawer 4:3 ;; A cluttered desk in a furniture factory with one drawer half open, and an unopened envelope stuck at the back of it
[full]
text @c! Cedar Lumber's bill for $300,000 is not on the list
```

[w] This is the list of what Panda Industries owes at year-end. The auditor is worried that some bills were left off it. [a] So they pick 40 bills from the list, and they check every one. All correct. They're still worried, [b] so they do 40 more. All correct again. And in a drawer at the factory, there's a bill from Cedar Lumber for $300,000. [c] It isn't on the list. The auditor could've checked every single line, and they'd never have found it. [title] So how do you pick a test that can find the thing you're worried about? That's what we'll do in this video, for four different worries at Panda.

## Start with the worry (worry)

```screen
# Say what could be wrong before you pick a test
svg h=240
<trail y="124" stops="s1 240, s2 840, s3 1440" />
<g data-at="s1"><icon name="bell" x="240" y="40" size="60" /><text x="240" y="206" text-anchor="middle">What could be wrong?</text></g>
<g data-at="s2"><icon name="target" x="840" y="40" size="60" /><text x="840" y="206" text-anchor="middle">Which assertion is that?</text></g>
<g data-at="s3"><icon name="search" x="1440" y="40" size="60" /><text x="1440" y="206" text-anchor="middle">What would show it?</text></g>
[left 50]
note @c1 Bills are missing ;; Completeness
[right]
note @c2 Look where they would turn up ;; Payments made after year-end
```

What went wrong there? The auditor started with a test. You want to start with the worry. [s1] First, say in plain words what could be wrong. [s2] Then name the assertion, so you know which kind of wrong it is. [s3] And then ask yourself, if I'm right to worry, where would it show up? Let's do that for Panda. [c1] The worry is that bills are missing. That's completeness. [c2] So where does a missing bill turn up? It turns up when somebody finally pays it. So you look at the big payments that Panda makes in January and February. Was this one owed at December 31? If it was, is it on the list?

## A better test (nature)

```screen
# Four people saying yes is still just asking
[left 48]
text @q Do these customers exist?
table tight Who you ask | Answer
- @a The credit manager | Yes
- @b Her assistant | Yes
- @c The sales manager | Yes
- @d The CFO | Yes
[right]
doc Harbor Hotels ;; Sent straight to the auditor
- (hl@g) @f We owe Panda | $84,000
- @f As of | December 31
- @f Signed | L. Ortiz, Treasurer
```

The higher the risk, the more convincing your evidence has to be, and there are three ways to get there. The first is nature, which just means the kind of test. [q] Say you're worried that some of Panda's customers don't exist. Its salespeople get a bonus for every sale, so the risk is high. [a] You ask the credit manager, and she says they're all real. [b] So you ask her assistant, [c] and the sales manager, [d] and the CFO. Now you've got four people saying yes, and they all work for Panda. [f] Or you write to the customer, and the customer writes back to you. [g] That one letter is worth more than all four of them. So nature matters the most. If a test is weak, doing more of it doesn't make it strong.

## When you test (timing)

```screen
# Test early, and you still owe two months
timeline 9..15 pad=130
- @o 10 October 31 ;; You test here
- @y 12 December 31 ;; The date that counts
- @r 14 February ;; Your report
- @gap span green 10..12 Still to cover
[left 50]
note @early Early is fine ;; Low risk, and good controls
[right]
note @late At year-end ;; High risk, or weak controls
```

The second thing is timing. Busy season is busy, so you'd love to do some of this in the fall. [o] And you can. You could test an account at October 31. [y] But your report is about December 31. [gap] So there are two months that you haven't seen, and you have to cover them. You'd do some substantive work on those months, either by itself or along with tests of the controls. [r] You can't just sign in February, and hope that nothing changed. [early] So testing early works when the risk is low, the controls are good, and the balance doesn't jump around. [late] If the risk is high, you want to be there at year-end, or close to it.

## How much you test (extent)

```screen
# The higher the risk, the more you test
stack max=60 If the risk were low
- @lo gray 15 15 customers
stack max=60 At Panda, the risk is high
- @hi green 60 60 customers
text @no But 60 of the wrong test is still the wrong test
```

And the third is extent. That's how much you test. [lo] If the risk were low, you might write to 15 customers. [hi] At Panda, it's high, so you'd write to more of them, say 60. This is the one that everybody thinks of first. The risk went up, so let's take a bigger sample. [no] But remember the 80 bills. Get the test right first, and then worry about how many.

## Four worries, four answers (four)

```screen
# Fill in the row for each worry
table tight The worry | What to do | When | How much
- @p1 Payroll is off | <@p2 Estimate it from headcount | <@p3 October 31 | <@p4 One estimate
- @r1 Sales made up | <@r2 Write to customers | <@r3 December 31 | <@r4 60 of them
- @b1 Bills are missing | <@b2 Look at later payments | <@b3 Jan. and Feb. | <@b4 The big ones
- @i1 Stock isn't there | <@i2 ? | <@i3 ? | <@i4 ?
```

Let's put it together for four of Panda's accounts. [p1] Start with payroll. Could the total be off? The controls work, and the staff hardly changes, so the risk is low. [p2] You can estimate it. Take the number of people, and multiply by their average pay. [p3] You can do that early, as of October, as long as you cover the last two months, [p4] and it's one estimate. [r1] Next, the receivables. Some of those sales might be made up, and the risk is high. [r2] So you write to the customers, [r3] at year-end, [r4] and you write to 60 of them. [b1] For missing bills, [b2] you look at what got paid later, [b3] in January and February, [b4] and you check every big payment. No two rows look alike, because the worry decides the row. [i1] And there's one left. Panda's inventory. [i2] [i3] [i4] That one's yours.

## Your row (try)

```screen
# What would you do about the inventory?
[left 56]
doc Panda's warehouse ;; Notes from your visit
- @n1 On the books | $5 million
- @n2 The worry | Some of it isn't there
- @n3 Loading dock | Open all day
- @n4 Risk | High
[right]
countdown
--- @done
# Go and count it, at year-end
table  | Your answer | Why
- @a1 What to do | <Watch the count, and test it | You see it yourself
- @a2 When | <At or near December 31 | High risk
- @a3 How much | <More items | High risk
- @a4 Not this | <Check its prices | A different worry
```

[n1] Panda has $5 million of furniture on its books. [n2] The worry is that some of it isn't there. [n3] When you visited the warehouse, the door to the loading dock was open all day, and nobody was watching it. [n4] So the risk is high. What would you do, when would you do it, and how much? [stop] Stop the video here, and work it out. [pause 8] [done] The worry is whether it exists. So you go and look. [a1] You watch Panda's people count it, and you count some of it yourself. [a2] You do that at year-end, or close to it, [a3] and you test more items than you would if the risk were low. [a4] If you said that you'd check the prices against the suppliers' invoices, that's a real test. It just answers a different worry. It tells you what a chair cost, not whether the chair is there.

## When the answer surprises you (surprise)

```screen
# Payroll is $600,000 over what we expected
eq @e1 240 people | × | @e2 $4,000 a month | × | @e3 10 months | @e4 = $9,600,000
stack max=10200 What we expected
- @e4 gray 9600 $9,600,000
stack @e5 max=10200 What the books say
- @e5 gray 9600 $9,600,000
- @e6 green 600 $600,000
--- @t0
# So the risk goes up, and the plan changes
table  | The plan | Now
- @t0 Risk | Low | @u0 Higher
- @t1 What to do | <Estimate it | <@u1 Recompute some paychecks
- @t2 When | <October 31 | <@u2 Through December 31
- @t3 How much | <One estimate | <@u3 Both factories
```

So you've got a plan. Now you start, and payroll goes first. [e1] Panda has 240 people. [e2] They make about $4,000 a month, [e3] and it's been ten months. [e4] So you expect $9,600,000. [e5] The books say $10,200,000. [e6] That's $600,000 more. You ask around, and you find that one of the factories has been paying overtime twice. You didn't see that coming, and that's the point. [t0] You called this low risk, and you were wrong. [u0] So you raise it, [t1] and then you change the plan. An estimate isn't enough now, [u1] so you recompute some actual paychecks. [t2] You can't go easy on November and December, either, [u2] because the mistake may still be going on. [t3] [u3] And you look at both factories. When the evidence disagrees with the plan, the plan changes.

## When it isn't one account (whole)

```screen
# Some worries do not belong to one account
svg h=250
<text x="0" y="66">One account</text><text x="0" y="206">The whole company</text>
<bar x="552" y="26" width="120" height="56" class="gray" />
<bar x="696" y="26" width="120" height="56" class="gray" />
<bar x="984" y="26" width="120" height="56" class="gray" />
<bar x="1128" y="26" width="120" height="56" class="gray" />
<bar x="1272" y="26" width="120" height="56" class="gray" />
<bar x="1416" y="26" width="120" height="56" class="gray" />
<bar x="1560" y="26" width="120" height="56" class="gray" />
<g data-at="a" data-fx="fade"><bar x="840" y="26" width="120" height="56" class="green" /></g>
<g data-at="b" data-fx="fade"><bar x="552" y="166" width="120" height="56" class="green" /><bar x="696" y="166" width="120" height="56" class="green" /><bar x="840" y="166" width="120" height="56" class="green" /><bar x="984" y="166" width="120" height="56" class="green" /><bar x="1128" y="166" width="120" height="56" class="green" /><bar x="1272" y="166" width="120" height="56" class="green" /><bar x="1416" y="166" width="120" height="56" class="green" /><bar x="1560" y="166" width="120" height="56" class="green" /></g>
cap @a1 When it is all of them, change how you run the audit
list tight
- @b1 More experienced people, watched more closely
- @b2 More work at year-end, and in more places
- @b3 Tests that the company can't predict
```

There's one more kind of worry. [a] Everything so far was about one account, so we picked a test for it. But what if the boss doesn't care about controls? Which account is that? [b] It's all of them. That's a risk at the financial statement level, and no single test takes care of it. [a1] You change how you run the whole audit. [b1] You put more experienced people on it, and you supervise them more closely. [b2] You do more at year-end, and you go to more locations. [b3] And you add some tests that the company won't see coming.

## Before you pick a test (recap)

```screen
# Five questions, in this order
recap
- @r1 What could be wrong? | Name the assertion
- @r2 What would show it? | Nature comes first
- @r3 When? | High risk, at year-end
- @r4 How much? | High risk, more items
- @r5 Were you surprised? | Change the plan
```

So when a question gives you a risk, and four procedures, do this. [r1] Say what could be wrong, and name the assertion. [r2] Ask which test would show it. That usually gets rid of two or three choices. [r3] Then look at the timing. High risk means year-end. [r4] Then look at how much. [r5] And if what you find surprises you, go back and change the plan.

## Your turn (question)

Here's one from the book. The auditor at Grizzly Inc. is worried about two customers. All four choices are real tests of receivables, so ask which one would tell you about this worry. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The sale is real, and the money may not come
[left 38]
note @a What could be wrong? ;; They may never pay
note @b Which assertion? ;; Valuation
[right]
answers
- @ok Testing the aging and reviewing later cash receipts
- @x1 Confirming the year-end balances... ;; They owe it. Can they pay it?
- @x2 Vouching a sample of recorded sales... ;; Did the sale happen?
- @x3 Tracing a sample of shipping... ;; Is a sale missing?
```

[a] What could be wrong here? These customers may never pay. [b] That's valuation. The question is what the receivable is worth. [ok] So look at how late they are, and at whether any cash has come in since year-end. That's testing the aging, and reviewing later cash receipts. [x1] Confirming the balances is the one that gets people. A customer can write back, "Yes, we owe you that," on the day before it goes bankrupt. [x2] Vouching sales to shipping documents tells you that the sale happened. [x3] And tracing shipping documents to the journal tells you that no sales were left out. They're good tests, for other worries.

## Where to go next (outro)

So before you pick a test, ask what it would look like if you were right to worry. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you fix somebody else's plan. [next] So far, our mistakes have mostly been honest ones. In the next video, we'll meet a clerk who made up a supplier, and paid it. [date] See you there.
