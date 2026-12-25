---
number: 8.7
title: Group audits: // who does the work, // and who signs
subtitle: Three subsidiaries, three other firms, and your name on the report
bear: globe
question: MCQ-AUD-01555
links: Using the Work of Others: the chapter, practice questions, and simulations
---

## Your name, their work (hook)

```screen
# Half of this audit was done by strangers
[left 50]
image call 4:3 ;; An auditor at a desk on a video call with teams in three other cities, a world map on the wall behind
[right]
table tight Bear Co. | Share of sales
- @h1 The parent | 50%
- @h2 Bear Canada | 30%
- @h3 Bear Mexico | 8%
- @h4 Sloth Security | 12%
```

Tomorrow, you sign the audit report for Bear Co. [h1] You know the parent company well. You've been in its office for a month. But the other half of the sales comes from three subsidiaries. [h2] One's in Canada. [h3] One's in Mexico. [h4] And one's a security company that Bear just bought. You've never been to any of them. Other auditors have, and they work for other firms. So how do you know that they did a good job? And if they missed something, whose fault is it? [title] In this video, you'll learn how to run an audit with people from other firms, and the one time that you can share the responsibility.

## The whole family (who)

```screen
# One group, and four places to audit
svg h=520
<g data-at="p"><icon name="building" x="840" y="4" size="64" /><text x="840" y="118" text-anchor="middle" font-weight="500">Bear Co.</text><text x="840" y="164" text-anchor="middle" class="ax sm">Your firm</text></g>
<path data-at="c1" d="M840 190V230M280 270V230H1400V270M840 230V270" fill="none" stroke="var(--line)" stroke-width="4" />
<g data-at="c1"><icon name="warehouse" x="280" y="290" size="60" /><text x="280" y="402" text-anchor="middle" font-weight="500">Bear Canada</text></g>
<g data-at="c2"><icon name="store" x="840" y="290" size="60" /><text x="840" y="402" text-anchor="middle" font-weight="500">Bear Mexico</text></g>
<g data-at="c3"><icon name="shield-check" x="1400" y="290" size="60" /><text x="1400" y="402" text-anchor="middle" font-weight="500">Sloth Security</text></g>
<text data-at="f1" x="280" y="450" text-anchor="middle" class="ax sm">A firm in Toronto</text>
<text data-at="f2" x="840" y="450" text-anchor="middle" class="ax sm">A firm in Monterrey</text>
<text data-at="f3" x="1400" y="450" text-anchor="middle" class="ax sm">Its own auditor</text>
```

Let's go back a few months, and meet everybody. [p] Bear Co. is the parent. It isn't public, so you're under the AICPA's rules. One set of statements covers all four companies, and that's called a group. Each piece of it is a component. [c1] Canada sells boats, [c2] Mexico sells camping gear, [c3] and Sloth puts in alarms. You're the group auditor. [f1] You've asked a firm in Toronto to help with Canada, [f2] and a firm in Monterrey to help with Mexico. [f3] Sloth's different. It already had its own auditor before Bear bought it. Keep that in mind, because it'll matter at the end.

## Where do you send people? (risk)

```screen
# Start with the risk, not with the size
table Where | Share of sales | What is going on | The work
- @k1 Canada | 30% | The same as last year | @k1w Two areas
- @k2 Mexico | 8% | @k2n New system, and the controller quit | @k2w A lot
text @old "Significant component" is ==@old2 from the old rules==
```

First, what work do you need, and where? [k1] You could go by size. Canada's a lot bigger. [k2] Mexico is only 8% of sales, so why worry about it? [k2n] Well, it switched to a new system in June, and in July, its controller quit. Where do you think the mistakes are? So you ask what could be wrong in the group's statements, and where, and that's where you do the work. [k1w] In Canada, you may only need receivables and inventory. [k2w] In Mexico, you do a lot more. Size still counts, because a big number can hide a big mistake. But you start with the risk. [old] If your notes tell you to find the significant components first, they're old. [old2] That was the rule until SAS 149, which covers audits of years ending on or after December 15, 2026.

## Three small mistakes (add)

```screen
# Each one is too small to matter
stack max=1200000 Mistakes that nobody caught
- @m1 350000 $350,000 ;; Parent
- @m2 350000 $350,000 ;; Canada
- @m3 350000 $350,000 ;; Mexico
- (mark) @lim 1000000 $1,000,000
table The limits that you set | Amount
- @s1 Group materiality | $1,000,000
- @s2 Group performance materiality | 750,000
- @s3 Canada and Mexico, each | @s3v 400,000
```

Here's a problem that you only get with a group. You've decided that mistakes of $1 million would matter. [m1] Now say that there's a $350,000 mistake at the parent, and nobody catches it. That's not enough to matter. [m2] And there's one in Canada. The auditor there says, "It's small. Let it go." [m3] And there's one in Mexico. Everybody's right about their own piece. [lim] But added up, they're over the line. That's called aggregation risk. So what do you do? You give each of them a lower limit to work with. [s1] Materiality for the group is $1 million. [s2] You already work to a lower number, $750,000, to leave some room. That's performance materiality. [s3] And for each component, it has to be lower than that. [s3v] Let's say $400,000. And you set it. They don't.

## They work for you now (team)

```screen
# A component auditor is on your team
svg h=460
<g data-at="b1"><icon name="user" x="160" y="150" size="80" /><text x="160" y="288" text-anchor="middle" font-weight="500">You</text></g>
<g data-at="b1"><icon name="users" x="1520" y="150" size="80" /><text x="1520" y="288" text-anchor="middle" font-weight="500">Toronto</text></g>
<g data-at="b2" data-fx="fade"><path d="M290 130H1390M1370 116L1390 130L1370 144" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" /></g>
<text data-at="b2" x="840" y="100" text-anchor="middle">The work to do, and the limit to use</text>
<text data-at="b3" x="840" y="50" text-anchor="middle" class="ax">Related parties, and doubts about going concern</text>
<g data-at="b4" data-fx="fade"><path d="M1390 250H290M310 236L290 250L310 264" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-linejoin="round" /></g>
<text data-at="b4" x="840" y="312" text-anchor="middle">Mistakes, weak controls, and any sign of fraud</text>
<text data-at="b5" x="840" y="430" text-anchor="middle" font-weight="500">You direct it, you supervise it, and you review it</text>
```

So the people in Toronto are from another firm. [b1] But for this audit, they're on your team. They're called component auditors. [b2] You tell them what to do, and what limit to use. [b3] You tell them what you know, too, like who Bear's related parties are, or if you doubt that a company can stay in business. [b4] And they tell you what they find: mistakes, weak controls, and any sign of fraud. [b5] You direct the work, you supervise it, and you review it, the same as you would with somebody down the hall. That's why the report doesn't say a word about them. You wouldn't thank your own staff in an audit report, either. You're responsible for all of it.

## Two problems (try)

```screen
# You can only fix one of these
[left 62]
table The firm in | What you find out
- @t1 Toronto | It owns shares of Bear Co.
- @t2 Monterrey | It has never audited a store
[right]
countdown Which one?
--- @done
# You cannot supervise your way to independence
table  | Can you fix it? | What you do
- @d1 Not independent | @d1x No | @d1y Use your own people, or another firm
- @d2 New to the industry | @d2x Often | @d2y Say more, visit, and read more
```

Before they start, you check on them. Are they independent, and are they good enough? Here's what you find out. [t1] The firm in Toronto owns shares of Bear Co. [t2] The firm in Monterrey has never audited a store before. You can fix one of these. Which one? [stop] Stop the video here, and work it out. [pause 8] [done] [d1] Toronto isn't independent, [d1x] and there's nothing you can do about that. You could read every page of its work, and it would still own the shares. [d1y] So you send your own people, or you find another firm. [d2] Monterrey just needs help. [d2x] If you had serious doubts, you couldn't use it, either. But this is something that you can work with. [d2y] You give it clearer instructions, you go and visit, and you read more of its work.

## The other way (refer)

```screen
# Sloth's auditor already did its own audit
[left 58]
list ticks
- (v@q1) @q1 It audited Sloth under GAAS
- (v@q2) @q2 Anybody can read its report
- (v@q3) @q3 Sloth uses the same accounting rules
- (v@q4) @q4 The firm is independent and good at it
[right]
note @ref You may refer to its audit ;; You don't have to
```

Now, Sloth. Its auditor isn't on your team. It did a full audit of Sloth, and it already signed its own report. Do you have to do all of that again? You don't. You can say in your report that somebody else audited that part. That's called making reference, and the other firm is a referred-to auditor. But you can't do it with just anybody. [q1] It has to be an audit, under GAAS or the PCAOB's standards. A review isn't enough. [q2] The report can't be restricted, so one that's only for Sloth's bank won't do. [q3] Sloth should use the same accounting rules as the group. If it doesn't, there's more for you to check. [q4] And you still make sure that the firm's independent, and that it's competent. [ref] If all of that's true, you may make reference. You never have to.

## Two reports (report)

```screen
# The same group, and two different reports
[left 46]
doc If everybody is on your team
- We have audited the statements of Bear Co. and its subsidiaries. |
[right]
doc If you refer to Sloth's auditor
- We have audited the statements of Bear Co. and its subsidiaries. |
- (hl@a2) @a1 We did not audit Sloth Security, which is 10% of assets and 12% of revenues. |
- @a3 Other auditors did, and for Sloth, our opinion is based on their report. |
--- @clean
# It is still a clean opinion
table The report on the group | 
- @z0 Is the opinion modified? | @z0 No
- @z1 Who signs it? | @z1 You
- @z2 Do you name the other firm? | @z2 Only if it agrees, and its report is included
note @pub Issuer (PCAOB) ;; The lead auditor can refer to another firm's audit, too
```

So here's what your report could look like. On the left, everybody's on your team, and you don't mention anybody. On the right, you refer to Sloth's auditor. [a1] You say that you didn't audit Sloth. [a2] You say how big it is, so that a reader knows how much of this isn't yours. [a3] And you say that for that part, you're going by the other firm's report. This is the only time in an audit that you can divide the responsibility. You can't do it with an expert, and you can't do it with the client's internal auditors. [clean] Does it mean that something's wrong? [z0] No. It's still a clean opinion. [z1] You sign it. [z2] And you don't put the other firm's name in, unless it agrees, and you include its report. [pub] For a public company, you'd be called the lead auditor, and the PCAOB lets you refer to another firm, too.

## On your team, or not (recap)

```screen
# Which kind of auditor is it?
table  | Component auditor | Referred-to auditor
- @r1 On your team? | Yes | No
- @r2 Who tells it what to do? | You | Nobody on your team
- @r3 In your report? | Not a word | Its share of the group
- @r4 Who is responsible? | You, for all of it | It is, for its part
- @r5 Must be independent? | Yes | Yes
```

So when you see another firm, ask one thing first. [r1] Is it on your team? If it is, it's a component auditor. [r2] You tell it what to do. [r3] You leave it out of the report, [r4] and it's all on you. If it isn't, and you make reference, you say how much of the group it audited, and it's responsible for that part. [r5] And either way, it has to be independent.

## One from the book (question)

Here's one from the book. Cub Entertainment has a lot more places to worry about than Bear does. You can't go to all of them, so how do you decide? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Fourteen subsidiaries, and one starting point
[left 36]
list
- @i1 Current AICPA rules
- @i2 One set of statements
- @i3 Start with the risk
[right]
answers
- @ok By responding to the assessed... ;; Go where it could be wrong
- @x1 By first identifying significant... ;; The old rules
- @x2 By letting each component auditor... ;; You decide, not them
- @x3 By auditing every subsidiary... ;; Nobody asks for that
```

[i1] This is the current standard, [i2] and it's all about one set of statements, the group's. [i3] So you ask what could be materially wrong in those, and where. [ok] And that's how you decide on the work. [x1] Finding the significant components, and auditing each one in full, was the old way. It's a very tempting choice if you studied from an old book. [x2] The component auditors don't decide what work they do. You do, because they're on your team. [x3] And nothing says that you have to audit all 14 of them in full. Some may need very little.

## Where to go next (outro)

So you can sign for work that you didn't do yourself. You just have to run it like it's yours. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll start on sampling, and look at the four ways that a sample can fool you. [date] See you there.
