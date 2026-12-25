---
number: 5.6
title: The client broke a law. // Now what?
subtitle: Who do you tell, and when?
bear: reg
links: Compliance with Laws and Regulations: the chapter, practice questions, and a simulation
question: MCQ-AUD-00276
---

## The letter in the file (hook)

```screen
# You were not supposed to see this
[left 54]
doc State Water Board ;; To Polar Inc., October 14
- @a About | Waste water
- @b Where | Otter River
- @b When | June to September
- (hl@c) @c Penalty | To be decided
[right]
image river 4:3 ;; A pipe behind a small fish cannery pours cloudy water into a clean river, with the plant and its chimney in the background
```

You're going through a folder at Polar Inc., and a letter falls out. [a] It's from the state water board. [b] It says that Polar's cannery dumped waste water into a river all summer, [c] and there'll be a penalty. Nobody at Polar mentioned it. So what do you do now? Do you call the state? Do you quit? Do you put the letter back, because you're an accountant, and not a police officer? [title] There's a right order for this. In this video, we'll work out what kind of law it is, what it does to the numbers, and who has to be told.

## Two kinds of laws (kinds)

```screen
# Does the law tell you how much to record?
table  | Yes: direct effect | No: other laws
- @t It tells Polar | <@t1 How much to record | <@t2 How to run the business
- @e Such as | <@e1 Pension rules | <@e2 Pollution rules
- @j Your job | <@j1 Test it like any number | <@j2 Ask, and read the letters
text @n Noncompliance (AICPA) and illegal acts (PCAOB) are sorted the same way
```

First, what kind of law is it? There are only two kinds, and there's one question that sorts them. [t] Does the law tell the company how much to record, or what it has to disclose? [t1] Some do. [e] [e1] Pension rules are like that. So are the terms of a government contract, because they decide how much revenue you get. Those laws have a direct effect on the statements. [t2] Other laws only tell a company how to run its business. [e2] Don't dump this in the river. Don't open without a license. If nobody breaks them, they never touch the numbers at all. [j] And your job isn't the same for both. [j1] If the law sets a number, you test that number like any other. [j2] For the rest, you ask management and the board if they're following the law, and you read the letters from the regulators. That's how you found this one. [n] The AICPA calls all of this noncompliance, and the PCAOB calls it illegal acts, but they sort the laws the same way.

## The trap (trap)

```screen
# A bigger fine does not change the kind of law
stack max=5000000 A small fine for pollution
- @s gray 50000 $50,000
stack max=5000000 A huge fine for pollution
- @b gray 5000000 $5,000,000
[left 50]
note @w Both are other laws ;; The law never set the amount
[right]
note @m Who has to follow it? ;; Polar's management
```

Here's where people slip. [s] A pollution fine of $50,000 feels like an "other law." [b] But make it $5 million, and it feels like it has a direct effect. It's a lot of money, and it's right there in the statements. [w] It doesn't work that way. You sort the law, and not the fine. A pollution law tells you what you can't put in the river. It never tells you how much to record. So it's an other law, whatever the fine is. [m] And following the law is management's job. You aren't a lawyer, and nobody expects you to catch everything. But once you've seen the letter, you can't unsee it.

## Five things to do (steps)

```screen
# Once you suspect something, do these in order
svg h=250
<trail y="124" stops="s1 150, s2 495, s3 840, s4 1185, s5 1530" />
<g data-at="s1"><icon name="search" x="150" y="40" size="60" /><text x="150" y="206" text-anchor="middle">Understand it</text></g>
<g data-at="s2"><icon name="coins" x="495" y="40" size="60" /><text x="495" y="206" text-anchor="middle">Work out the cost</text></g>
<g data-at="s3"><icon name="users" x="840" y="40" size="60" /><text x="840" y="206" text-anchor="middle">Talk about it</text></g>
<g data-at="s4"><icon name="scale" x="1185" y="40" size="60" /><text x="1185" y="206" text-anchor="middle">Rethink the audit</text></g>
<g data-at="s5"><icon name="pencil" x="1530" y="40" size="60" /><text x="1530" y="206" text-anchor="middle">Write it down</text></g>
note @q They never mentioned the letter ;; So can you still trust what they tell you?
```

So here's the order. [s1] First, find out what happened. What did Polar dump, how much, and who knew about it? [s2] Next, what could it cost? Think about fines, damages, and anything that has to go in the notes. [s3] Then talk to management, and the board if you need to. You might suggest that they call a lawyer. [s4] After that, you rethink the audit. [q] They had this letter, and they didn't tell you. So you have to ask what else they haven't told you, and whether you can rely on their word. If management was in on it, you'd even think about leaving. [s5] And you write all of it down.

## What Polar should record (fine)

```screen
# How much should Polar record?
[left 56]
table tight What Polar's lawyers say |
- @f1 Will there be a fine? | Probably
- @f2 The least it could be | $200,000
- @f3 The most it could be | $500,000
- @f4 Best guess in between | None
- @f5 Polar has recorded | $0
[right]
countdown
--- @done
# Record the least, and tell them about the rest
stack The fine
- @a1 green 200000 $200,000 ;; Record it now
- @a2 gray 300000 $300,000 ;; Say so in the notes
table What happens | Your opinion
- @o1 Records and discloses it | <Unmodified
- @o2 Refuses, and it is material | <Qualified or adverse
- @o3 You can't get the evidence | <Qualified or a disclaimer
```

Let's do the cost. [f1] Polar's lawyers say that a fine is probable. [f2] It'll be at least $200,000, [f3] and it could be as much as $500,000. [f4] No number in between looks any better than another. [f5] Polar hasn't recorded anything. How much should it record? [stop] Stop the video here, and work it out. [pause 8] [done] If a loss is probable, and there's a range, and nothing in the range is a better guess, you record the low end. [a1] So it's $200,000. [a2] And the notes say that it could be $300,000 more. [o1] If Polar does that, your opinion can still be clean. The client broke the law, and the statements are right about it. [o2] If Polar won't fix it, and it's material, the opinion is qualified or adverse. [o3] And if you can't get the evidence, it's qualified, or you disclaim.

## Who has to know (inside)

```screen
# Go up until you are past the people involved
flow
- @i1 Clearly inconsequential? | Yes > No need to report it
- @i2 Is someone at the top involved? | No > Tell the board
- @i3 (end) Go one level above them, such as the audit committee
```

Now, who do you tell? Start inside the company. [i1] Unless it's clearly inconsequential, which just means that it doesn't matter, [i2] you tell the people who oversee management. That's usually the board. And if you think that somebody did it on purpose, and it's material, you tell them as soon as you can. [i3] But what if somebody at the top is in on it? Then you go one level above them, like the audit committee. If there's nobody higher, you think about getting a lawyer of your own.

## Outside the company (outside)

```screen
# Outside, the usual answer is nobody
table Who is asking? | What you do
- @x1 The newspaper | <Say nothing
- @x2 The next auditor | <Answer, if the client agrees
- @x3 A court, with a subpoena | <You may have to answer
- @x4 A government audit | <Its rules may make you report
```

So do you call the state about that river? Ordinarily, no. What you learn in an audit is confidential. [x1] You don't tell a reporter, and you don't tell the neighbors. But there are exceptions. [x2] If a new auditor takes over and asks you, you answer, as long as the client gives permission. [x3] If there's a subpoena, you may have to. [x4] And audits done under government rules can make you report it to somebody outside, like the agency that gave the grant. There's one more exception, and it has a clock on it.

## If Polar were public (clock)

```screen
# For an issuer, Section 10A starts a clock
timeline 0..3 pad=210
- @k1 0 Before Monday ;; Nobody fixes it
- @k2 1 Monday ;; You tell the board
- @k3 2 Tuesday ;; The board tells the SEC
- @k4 3 Wednesday ;; If not, you do
- @k3 span green 1..2 One business day
note @k0 When does it start? ;; It is material, they won't act, and it would change your report or make you resign
```

Say that Polar were a public company. Now there's a law called Section 10A. [k1] You've told management and the audit committee, and nobody's fixed it, not even the board. [k0] It's material, and if they don't act, you'll have to change your report, or resign. [k2] So on Monday, you report it to the full board. [k3] The board has one business day to tell the {SEC|S E C}, and to send you a copy. That's Tuesday. [k4] If Tuesday ends, and you don't have your copy, then on Wednesday, you send your report to the {SEC|S E C} yourself. You can resign, too. But that doesn't get you out of sending it.

## From the letter to the report (recap)

```screen
# From the letter to the last phone call
recap
- @r1 The kind of law | Does it set an amount?
- @r2 What it costs | Record it, disclose it, or both
- @r3 Inside | Go above whoever did it
- @r4 Outside | Usually no one
- @r5 An issuer | Section 10A, one day at a time
```

So when a letter falls out of a folder, [r1] ask what kind of law it is. [r2] Work out what it does to the numbers. [r3] Tell the people above whoever did it. [r4] Outside the company, it's usually no one. [r5] But for a public company, the clock can start.

## Your turn (question)

Here's one from the book. The auditor of Kodiak Corp. has four laws to think about, and only one of them has a direct effect. So ask the same question about each one. Does it tell you how much to record? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of them sets a number
[left 40]
note @a How much to record? ;; Income tax does
note @b How to run things? ;; The other three
[right]
answers
- @ok Federal income tax law
- @x1 Workplace safety rules for its factories ;; How to run a factory
- @x2 Data privacy rules for its customer records ;; How to look after records
- @x3 Anti-bribery provisions of the FCPA ;; How to win business
```

[a] Only one of these tells Kodiak how much to record. [ok] The tax law does. It's how you work out income tax expense, and what the company owes. So you test it like any other number. [b] The other three tell Kodiak how to behave. [x1] The safety rules are about running a factory. [x2] The privacy rules are about looking after people's information. [x3] And the {FCPA|F C P A} says that you can't bribe a foreign official. Breaking any of them could cost a fortune. That still doesn't make them direct.

## Where to go next (outro)

So you don't have to be a police officer. You just can't put the letter back. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on laws and regulations. [next] That's the end of this unit. Next, we'll look at the thing that's supposed to stop all of this, which is internal control. We'll take it apart in one small company. [date] See you there.
