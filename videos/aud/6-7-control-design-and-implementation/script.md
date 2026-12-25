---
number: 6.7
title: Good design, bad design, // or not in use?
subtitle: Five controls, and two questions about each one
bear: scale
question: MCQ-AUD-00404
links: Controls in Business Processes: the chapter, practice questions, and simulations
---

## $842,300, and nobody approved it (hook)

```screen
# Nobody approved $842,300 of these credits
stack max=1236000 Credits that Bear Co. gave its customers, January to October
- @no green 842300 $842,300 ;; No approval
- @yes 393700 $393,700 ;; Approved by a manager
stack max=1236000 Materiality
- @mat 400000 $400,000 ;; For the whole audit
```

When a customer sends something back, Bear Co. gives it a credit. That means the customer owes less. From January to October, the clerks at Bear gave out more than $1.2 million of credits. [yes] A manager approved some of them. [no] But $842,300 went out with no approval from anybody. [mat] That's more than twice what Bear's auditors call material. So how many of those clerks broke the rules? Not one. They did exactly what they were told. [title] In this video, we'll take five controls at Bear, and decide which ones are fine, which ones have a bad design, and which one nobody is using.

## Two questions, in order (two)

```screen
# Ask about the design first
flow
- @d If somebody did this perfectly, would it catch the problem? | No > @d2 Bad design
- @u Is anybody really doing it? | No > @u2 Not in use
- @ok (end) Designed and implemented
```

For every control, there are two questions, and the order matters. [d] First, say that somebody did this perfectly, every single time. Would it catch the problem? [d2] If not, it's a design deficiency. And you can stop there. There's no point in checking whether people use a control that can't work. [u] If it could work, is anybody really doing it? [u2] If not, the design's fine, but the control isn't in operation. [ok] Only when you get two yeses can you say that it's designed well, and implemented. Bear's a private company, so the standard is AU-C 315. For the controls that you identify, it wants both answers in every audit, even if you'll never rely on them.

## The five (set)

```screen
# Five controls over sales at Bear Co.
table What could go wrong | The control
- @a A customer can't pay | Credit check, on new customers
- @b A credit isn't real | Manager approves over $2,500
- @c A shipment isn't billed | Supervisor clears a daily report
- @e The books disagree | Reconciled every month
- @f Somebody makes up a sale | Controller approves manual entries
```

Here are the five. Auditors call this a risk and control matrix. It has what could go wrong, and the control that's supposed to stop it. [a] A customer can't pay, so there's a credit check. [b] A credit isn't real, so a manager approves the big ones. [c] A shipment never gets billed, so a supervisor clears a report every morning. [e] The customer accounts and the ledger don't agree, so somebody reconciles them. [f] And somebody types a fake sale right into the ledger, so the controller has to approve those first. They all sound pretty good. On paper, they always do.

## Six ways to fail on paper (ways)

```screen
# A design can fail in more than one way
table Ask | A design that fails
- @w1 Who does it cover? | Only the new customers
- @w2 How small would it catch? | Only errors over $500,000
- @w3 Is it in time? | After the goods are gone
- @w4 Who does it? | The person whose work it checks
- @w5 Is the report right? | Half the shipments aren't on it
- @w6 And then what? | It finds things, and nobody fixes them
```

So how can you tell? Once you know which risk it's for, ask these. [w1] Who does it cover? Bear's credit check only looks at new customers, and they're 6.4% of sales. [w2] How small a mistake would it catch? If a review only looks at differences over $500,000, it'll never find a $300,000 one. [w3] Is it in time? [w4] Who does it? If I check my own work, nobody's checking. [w5] Is the information any good? You can't clear a shipment that isn't on the report. [w6] And what happens when it finds something? One no is enough. The first control on our list fails on the first question.

## What a clerk can do (clerk)

```screen
# Now the credits: what can one clerk do?
[left 56]
doc Customer service clerk ;; What the system allows
- @p1 Enter an order | Yes
- @p2 Change a credit limit | Yes
- @p3 Change a billing address | Yes
- @p4 Give a credit, up to $2,500 | Yes
- (hl@p5) @p5 Who reads the change log? | Nobody
[right]
note @why Bear had a reason ;; One phone call, one answer
```

Now let's do the second one, the credits. The rule says that a manager approves anything over $2,500. So we ask to see what a clerk's login can do. [p1] It can enter an order. [p2] It can change a customer's credit limit, [p3] and the address where the bills go. [p4] And it can give a credit of up to $2,500, all by itself. [why] Bear did that for a good reason. When a customer calls, one person can fix everything. [p5] And there's a log of all those changes, so who reads it? Nobody does. [pause 1] What could somebody do with a login like that?

## A credit for a friend (scheme)

```screen
# Every step is allowed
svg h=420
<trail y="150" stops="t1 150, t2 610, t3 1070, t4 1530" />
<g data-at="t1"><icon name="phone" x="150" y="60" size="52" /><text x="150" y="222" text-anchor="middle">A friend<tspan x="150" dy="46">calls</tspan></text></g>
<g data-at="t2"><icon name="receipt-text" x="610" y="60" size="52" /><text x="610" y="222" text-anchor="middle">A credit<tspan x="610" dy="46">for $2,400</tspan></text></g>
<g data-at="t3"><icon name="mail" x="1070" y="60" size="52" /><text x="1070" y="222" text-anchor="middle">A new<tspan x="1070" dy="46">address</tspan></text></g>
<g data-at="t4"><icon name="repeat" x="1530" y="60" size="52" /><text x="1530" y="222" text-anchor="middle">And again,<tspan x="1530" dy="46">next week</tspan></text></g>
<g data-at="t4+1" data-fx="fade"><text x="840" y="390" class="ax" text-anchor="middle">Too small to need a manager, and nobody sees the statement</text></g>
```

[t1] Say that a clerk has a friend who works for one of the customers. [t2] The clerk gives that customer a credit for $2,400. Nothing came back, but the friend doesn't mind. And it's under $2,500, so no manager sees it. [t3] Then the clerk changes the billing address, so the statements go somewhere quiet. [t4] And next week, they do it again. Did the control catch it? It wasn't supposed to. That's 1,052 credits this year that nobody was ever going to look at. So could it do the job, even if everybody followed it perfectly? No. It's a bad design. It's in use every day, and that doesn't help at all.

## How do you know it's in use? (use)

```screen
# Don't just ask. See it.
cards
- @i1 :file-text: Inspect ;; The signature on a real one
- @i2 :binoculars: Observe ;; Watch somebody do it
- @i3 :repeat: Reperform ;; Do it again yourself
list
- (x@no) @no Only asking ;; Never enough by itself
- (x@jd) @jd A job description ;; Proves only the design
```

The other three all have good designs. So we go to the second question. Is anybody using them? You should ask, [no] but asking is never enough by itself. You need to see one. [i1] If the control leaves something behind, like a signature, you can inspect it. [i2] If it doesn't, you can stand there and watch. [i3] Or you can do it again yourself, and see if you get the same thing. [jd] And a job description won't do it, because that only proves that somebody wrote the control down. One real one, from this year, is enough to show that it's being used.

## Look at three of them (look)

```screen
# Three good designs. Are they in use?
table We ask to see | We find
- @c1 The unbilled report, with initials | @c2 The last initials are from August 21
- @e1 The October reconciliation | @e2 No difference, and signed on November 7
- @f1 Three manual entries from October | @f2 All three approved before they posted
```

It's November, so let's go and look. [c1] We ask for the report on unbilled shipments. [c2] The last initials on it are from August. The supervisor left, and nobody took it over. Good design, and not in use. [e1] We ask for the October reconciliation. [e2] It agrees, and the controller signed it on November 7. [f1] And we ask for the manual entries. There were three in October. [f2] The controller approved every one, before it went into the ledger. So those last two pass. But be careful what you say. We've seen one month. That's enough to say that they're in use. It isn't enough to say that they worked all year.

## The whole matrix (matrix)

```screen
# Two bad designs, one not in use, and two that pass
table The control | Good design? | In use?
- @m1 Credit check | @bad ==@bad No== | @use Yes
- @m2 Credits to customers | @bad ==@bad No== | @use Yes
- @m3 Unbilled shipments | @m3a Yes | @m3b ==@m3b No==
- @m4 Reconciliation | @both Yes | Yes
- @m5 Manual entries | @both Yes | Yes
```

So here's the whole thing. [m1] The credit check [m2] and the credits [use] are both in use every day, [bad] and neither design can do the job. [m3] The unbilled report [m3a] has a good design, [m3b] and nobody's using it. [m4] The reconciliation [m5] and the manual entries [both] get two yeses each. Does it matter which kind of no it is? It does to Bear. A bad design means that somebody has to change the rule. If it's just not in use, somebody has to go and do it.

## What the auditor does next (next)

```screen
# A no changes our work, too
[left 45]
image credits 4:3 ;; Two auditors at a table covered in stacks of returned tents and slips of paper, matching one to the other
[right]
list
- @n1 Don't rely on it ;; Control risk stays at the maximum
- @n2 Look at the credits ourselves ;; Lots of them, just under $2,500?
- @n3 Match some to goods that came back
- @n4 If it's serious, tell them in writing
```

And it changes what we do. [n1] We can't rely on a control like that, so control risk stays at the maximum, and we don't bother to test it. [n2] We take all 1,140 credits, and sort them by clerk, by customer, and by size. Are there a lot of them just under $2,500? [n3] We take some of them, and look for the goods that came back. [n4] And if the problem is serious enough, a significant deficiency or a material weakness, we tell the people in charge of the company, and we do it in writing.

## Bad design, or not in use? (try)

```screen
# Your turn: which kind of no?
table At another company | Which one?
- @q1 A clerk posts payments, and reconciles the bank | @a1! Bad design
- @q2 A daily review, last signed in May | @a2! Not in use
- @q3 The manager looks at variances over $500,000 | @a3! Bad design
countdown Materiality is $300,000
```

Now you try three. It's another company, and materiality is $300,000. [q1] A clerk posts the customers' payments, and also reconciles the bank. [q2] A manager is supposed to review the shipments every day, and the last signature is from May. [q3] And another manager looks into any variance over $500,000. For each one, is it a bad design, or is it just not in use? [stop] Stop the video here, and work it out. [pause 8] [a1] The first one's a bad design. It's the wrong person, no matter how carefully they do it. [a2] The second one isn't in use. The review was fine. It stopped. [a3] And the third one's a bad design, because a $400,000 mistake would go right by.

## Before you answer (recap)

```screen
# Two questions, two kinds of no
recap
- @r1 Could it work, if done perfectly? | No means a bad design
- @r2 Is somebody really doing it? | No means it isn't in use
- @r3 How do you know? | Inspect, observe, or do it again
- @r4 Did it work all year? | A different test
```

So, two questions. [r1] Could it work, if somebody did it perfectly? [r2] And is somebody really doing it? [r3] To find out, you ask, and then you look. [r4] And whether it worked all year is a different question, and it takes a different test.

## Your turn again (question)

Here's one from the book. A supervisor at Panda checks every truck before it leaves, and doesn't write anything down. You want to know if the control has really been implemented. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# What is there to look at?
[left 38]
table Evidence | At Panda
- @k1 An answer | Not enough
- @k2 A record | There isn't one
- @k3 A job description | Only the design
- @k4 The check itself | **Watch it**
[right]
answers
- @x1 Asking the dock supervisor... ;; Only asking
- @ok Observing the supervisor compare...
- @x2 Inspecting a sample of bills... ;; Nobody signs them
- @x3 Reading the job description... ;; Says who should do it
```

What does this control leave behind? [k1] You could ask the supervisor how it's done, [x1] but that's only asking. [k2] You could go through the bills of lading, and look for initials. [x2] There aren't any. The supervisor never signs, so a blank one tells you nothing. [k3] The job description [x3] says who's supposed to do it, not that anybody does. [k4] So what's left? The check itself. [ok] You go down to the dock, and watch the supervisor compare a real load with its bill of lading. That shows you it's in use. It doesn't show you that every truck got checked, all year.

## Where to go next (outro)

So those clerks followed the rule every time, and the rule was the problem. [links] The full chapter is free on cpabear.com, and all seven of Bear's controls are in it, along with practice questions. [next] In the next video, we'll go over to the other side, where the company buys things. Three pieces of paper have to agree before anybody gets paid. [date] See you there.
