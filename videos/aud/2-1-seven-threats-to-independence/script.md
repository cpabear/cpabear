---
number: 2.1
title: The seven threats // and what to do about them
subtitle: What to do when there is no rule for it
bear: sitting-cross-legged
links: Code of Professional Conduct: the chapter, practice questions, and a simulation
question: MCQ-AUD-01259
---

## The new CFO is family (hook)

```screen
# Can Maya still run this audit?
svg h=500
<path data-at="start+0.4" data-fx="fade" d="M240 162H520M700 162H980M1160 162H1440" fill="none" stroke="var(--line)" stroke-width="4" />
<g data-at="maya"><icon name="user" x="150" y="118" size="88" /><text x="150" y="276" text-anchor="middle" font-weight="500">Maya</text><text x="150" y="324" text-anchor="middle" class="ax">Runs the audit</text></g>
<text data-at="tom" class="sm ax" x="380" y="136" text-anchor="middle">Married</text>
<g data-at="tom"><icon name="user" x="610" y="118" size="88" /><text x="610" y="276" text-anchor="middle" font-weight="500">Tom</text><text x="610" y="324" text-anchor="middle" class="ax">Her husband</text></g>
<text data-at="tom+0.5" class="sm ax" x="840" y="136" text-anchor="middle">Brothers</text>
<g data-at="dan"><icon name="user" x="1070" y="118" size="88" /><text x="1070" y="276" text-anchor="middle" font-weight="500">Dan</text><text x="1070" y="324" text-anchor="middle" class="ax">The new CFO</text></g>
<g data-at="bear"><icon name="building" x="1530" y="118" size="88" /><text x="1530" y="276" text-anchor="middle" font-weight="500">Bear Co.</text><text x="1530" y="324" text-anchor="middle" class="ax">The client</text></g>
```

[maya] This is Maya. She runs the audit [bear] of Bear Co., and she's done it for years. Last month, Bear hired a new CFO. [dan] His name is Dan, and he's in charge of the numbers that Maya has to judge. [tom] And Dan is her husband's brother. The two families spend every summer together. So can Maya still run this audit? You could look for a rule about brothers-in-law, but there isn't one. [title] In this video, you'll learn what an auditor does when there's no rule, and you'll meet the seven threats that the exam wants you to know by name.

## Look for a rule first (rule)

```screen
# First, is there a rule for it?
table If Maya's audit client | Is there a rule?
- @own Is partly owned by her husband | @own2 Yes: not allowed
- @job Makes her husband its CFO | @job2 Yes: not allowed
- (hl@none) @dan Makes his brother its CFO | @none No rule
note @cure A safeguard cannot save what a rule forbids
```

Always start with the rules. Bear isn't a public company, so for Maya, that's the AICPA's Code of Professional Conduct. [own] Say that Tom owned a few shares of Bear. [own2] There's a rule for that. Her husband's shares count as hers, and even one is too many. [job] Say that Tom were the CFO. [job2] There's a rule for that, too. [cure] And when a rule says no, that's the end of it. You can't fix it with an extra review. [dan] But Dan is her husband's brother, and the Code's family rules don't reach that far. [none] So there's no rule. That doesn't mean there's no problem. It means that you have to work it out.

## Four steps (steps)

```screen
# With no rule, use the conceptual framework
svg h=470
<trail y="238" stops="s1 210, s2 630, s3 1050, s4 1470" />
<g data-at="s1"><icon name="search" x="210" y="130" size="60" /><text x="210" y="316" text-anchor="middle" font-weight="500">Name it</text><text x="210" y="364" text-anchor="middle" class="ax">What is the threat?</text></g>
<g data-at="s2"><icon name="scale" x="630" y="130" size="60" /><text x="630" y="316" text-anchor="middle" font-weight="500">Weigh it</text><text x="630" y="364" text-anchor="middle" class="ax">Is it acceptable?</text></g>
<g data-at="s3"><icon name="shield-check" x="1050" y="130" size="60" /><text x="1050" y="316" text-anchor="middle" font-weight="500">Fix it</text><text x="1050" y="364" text-anchor="middle" class="ax">Is there a safeguard?</text></g>
<g data-at="s4"><icon name="undo-2" x="1470" y="130" size="60" /><text x="1470" y="316" text-anchor="middle" font-weight="500">Or say no</text><text x="1470" y="364" text-anchor="middle" class="ax">If nothing works</text></g>
```

The Code calls this the conceptual framework, and it's four steps. [s1] First, name the threat. That's whatever could pull on Maya's judgment. [s2] Second, weigh it. Is it small enough to live with? [s3] If it isn't, look for a safeguard, which is anything that takes the threat away, or makes it smaller. [s4] And if nothing works, you say no to the job, or you stop. The first step is where the seven names come in.

## Three ways to get too close (close)

```screen
# Three of them: you get too close
cards
- @fam :handshake: Familiarity ;; A long or close relationship
- @adv :megaphone: Advocacy ;; Taking the client's side
- @man :signature: Management participation ;; Doing their job for them
```

Three of the seven are about getting too close to the client. [fam] Familiarity is Maya's problem. It's a long or close relationship, and it makes you want to believe people. [adv] Advocacy is when you take the client's side in front of others. Say that the firm helps to sell Bear's shares to investors. Now you're cheering for the company that you're supposed to judge. [man] And management participation is when you start to do management's job for them. You hire their staff, or you approve their payments.

## Four ways to get pulled (pulled)

```screen
# The other four: something pulls on you
cards
- @self :coins: Self-interest ;; Something to gain
- @rev :repeat: Self-review ;; Checking your own work
- @und :crown: Undue influence ;; Pressure from the client
- @opp :gavel: Adverse interest ;; On opposite sides
```

In the other four, something is pulling on you. [self] Self-interest is money. You own stock in the client, or it pays a big share of all your fees. [rev] Self-review is when you'd be checking your own work. The firm prepared the depreciation schedules last spring, and now it has to audit them. Who wants to find a mistake there? [und] Undue influence is pressure. The CEO says, accept our accounting, or we'll find another auditor. [opp] And adverse interest is when you're on opposite sides, like a firm and a client that are suing each other.

## Name the threat (try)

```screen
# Which threat is it?
[left 60]
list numbers
- @t1 Bear sues the firm
- @t2 Bear sues a supplier, and the firm testifies for it
- @t3 The firm builds Bear's inventory system, then audits the inventory
[right]
countdown Name all three
--- @done
# Ask whose side you are on
table What happened | The threat
- @a1 Bear sues the firm | @a1b Adverse interest
- @a2 The firm testifies for Bear | @a2b Advocacy
- @a3 The firm audits a system that it built | @a3b Self-review
note @wit There is a rule for expert witnesses ;; No safeguard lets you be Bear's witness and its auditor
```

Your turn. Here are three things that could happen with Bear, and each one is a different threat. [t1] In the first, Bear sues the firm. [t2] In the second, Bear sues a supplier, and somebody from the firm testifies for Bear as an expert. [t3] In the third, the firm builds Bear a new inventory system. [stop] Stop the video here, and work it out. [pause 8] [done] The first two both have a lawsuit in them, so ask whose side you're on. [a1] When Bear sues the firm, you're against each other. [a1b] That's adverse interest. [a2] When you testify for Bear, you're on its side. [a2b] That's advocacy. [a3] And if you audit a system that you built, [a3b] that's self-review. But don't stop at the name. [wit] Go back and ask if there's a rule, because for an expert witness, there is. Apart from one narrow case, no safeguard is good enough.

## Weigh it, then fix it (weigh)

```screen
# A safeguard has to bring it under the line
svg h=590
<path d="M0 510H1680" stroke="var(--text)" stroke-width="3" />
<column x="60" y="406" width="230" height="102" class="gray" data-at="f1" data-fx="up" />
<column x="60" y="298" width="230" height="102" class="gray" data-at="f2" data-fx="up" />
<column x="60" y="130" width="230" height="162" class="dark" data-at="f3" data-fx="up" />
<text data-at="f1" x="326" y="470">Dan is family, by marriage</text>
<text data-at="f2" x="326" y="362">The families are close</text>
<text data-at="f3" x="326" y="178">Dan answers for the numbers</text>
<column x="1040" y="440" width="230" height="68" class="green" data-at="new" data-fx="up" />
<text data-at="new" x="1306" y="488">No ties to Dan</text>
<g data-at="sg"><icon name="shield-check" x="1155" y="330" size="64" /><text x="1218" y="374">A safeguard</text></g>
<path data-at="line" data-fx="fade" d="M0 246H1680" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="16 12" />
<text data-at="line" x="1680" y="160" text-anchor="end">An acceptable level</text>
<text data-at="out" x="1680" y="206" text-anchor="end" class="ax">To a reasonable outsider</text>
<text x="175" y="566" text-anchor="middle" font-weight="500">Maya leads</text>
<text data-at="new" x="1155" y="566" text-anchor="middle" font-weight="500">New partner</text>
```

Back to Maya. The threat is familiarity. So how big is it? [line] There's a line called an acceptable level, and here's how you find it. [out] Imagine a reasonable person from outside, who knows all the facts. Would they likely say that Maya can still be fair? [f1] Well, Dan is family, by marriage. [f2] The two families are close. [f3] And he doesn't drive a truck for Bear. He answers for the statements that she's judging. That's over the line. So the firm needs [sg] a safeguard. Some of them come from the profession or the law, some from the client, and some from the firm, like having another partner review the work. This time, the firm goes further. [new] It puts a different partner in charge, somebody with no ties to Dan. Now it's under the line, and the firm can go on with the audit.

## The whole decision (recap)

```screen
# The order matters
flow
- @q1 Is there a rule for it? | Yes > @q1b Follow the rule
- @q2 Is the threat acceptable? | Yes > @q2b Go ahead
- @q3 Can a safeguard fix it? | Yes > @q3b Use it, and go ahead
- @q4 (end) Say no, or stop
```

Here's the whole decision, and the order matters. [q1] Is there a rule for it? [q1b] Then follow the rule, and don't look for a way around it. [q2] If there isn't, name the threat and weigh it. Is it at an acceptable level? [q2b] Then go ahead. [q3] If not, can a safeguard get it there? [q3b] Then use it. [q4] And if nothing gets it there, say no to the job, or stop. For an audit client, that means your independence is impaired. That's the Code's word for broken.

## One from the book (question)

Here's one from the practice set. The client is Grizzly, and it isn't a public company. There are four situations. All of them are threats, but you're looking for one kind, management participation. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who should be deciding this?
[left 44]
table The decision | Belongs to
- @a Which customers to write off | @a2 Management
- @b Is what is left stated fairly? | @b2 The auditor
[right]
answers
- @x1 A firm partner writes to Grizzly's lenders... ;; Advocacy
- @x2 The engagement partner has led the audit... ;; Familiarity
- @ok The audit senior decides which... ;; A decision for management
- @x3 Grizzly's CEO says the firm will lose... ;; Undue influence
```

Look for the one where the auditor makes a decision that belongs to the company. [a] Which customers do we give up on, and write off? [a2] That's for management to decide. [b] The auditor comes in later, and asks if the balance that's left is fair. [b2] So when the audit senior picks the balances to write off, [ok] that's management participation. [x1] Writing to the lenders to ask for more credit is taking the client's side, so it's advocacy. [x2] Fifteen years and a weekly golf game is familiarity. [x3] And when the CEO says that you'll lose the tax work, that's pressure, so it's undue influence.

## Where to go next (outro)

So the next time there's no rule, don't stop there. Name the threat, and see if you can get it under the line. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on threats and safeguards. [next] In the next video, there are rules, and lots of them. We'll walk through a firm, person by person, and find out whose stock can end an audit. [date] See you there.
