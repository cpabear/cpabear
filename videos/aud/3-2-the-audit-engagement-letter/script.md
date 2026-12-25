---
number: 3.2
title: The engagement letter, // clause by clause
subtitle: What you promised, and what you didn't
bear: journal
question: MCQ-AUD-00939
---

## You were supposed to catch that (hook)

```screen
# Who is right?
[left 50]
image drawer 4:3 ;; A shop owner on the phone, upset, standing over an open and empty cash drawer
[right]
note @gone Stolen by a cashier ;; $60,000
note @says The CEO of Bear Co. ;; "We paid you to catch that."
note @where The answer ;; In a letter that she signed
```

It's May, and the phone rings. It's the CEO of Bear Co. You finished its audit two months ago, and the report was clean. [gone] Now she's found out that a cashier stole $60,000 last year. [says] "We paid you to catch that," she says. Did they? Is she right? [where] The answer is in a letter that she signed last September, before you did any work at all. [title] In this video, we'll read that letter one clause at a time, and by the end you'll know what she was promised. Then we'll see what happens when a client wants to change the deal halfway through.

## Before the work (when)

```screen
# The letter comes before the work
timeline 0..12 pad=170
- @sent 0 w=300 September 15 ;; We send it
- @back 0.5 ^ w=320 September 22 ;; The CEO signs
- @work 3.6 w=320 November 3 ;; Fieldwork starts
- @count 7.4 w=300 December 31 ;; Year-end
- @rep 12 w=300 March 6 ;; The report
[left 50]
note @from From our firm ;; Honeycomb & Hollow LLP
[right]
note @to To the client ;; Bear's audit committee
```

First, look at the dates. [sent] The letter goes out on September 15, [back] and Bear's CEO signs a copy a week later. [work] The work doesn't start until November. [count] So both sides agree on the job, in writing, [rep] before anybody does any of it. [from] It comes from the auditor, on the auditor's letterhead. [to] It goes to management, or to the people in charge of governance. Here, that's Bear's audit committee. Bear is a private company, so these are the AICPA's rules. They say that six things have to be in this letter. Let's find them.

## What you are buying (objective)

```screen
# 1. The objective and scope
doc The objective and scope of the audit
- The objectives of our audit are to obtain ==@rea reasonable assurance== about whether the financial statements as a whole are free from ==@mat material misstatement==...
[left 50]
note @rea2 Reasonable ;; High, but not a guarantee
[right]
note @mat2 Material ;; Not every mistake or theft
```

The first one is the objective and scope. In other words, what is Bear buying? It's buying an opinion on its financial statements. And look at how carefully this is worded. [rea] We'll get reasonable assurance. [rea2] That's a high level, but the letter says that it isn't a guarantee. [mat] And we're looking for material misstatements, [mat2] the ones that are big enough to matter to somebody who reads the statements as a whole. So nobody promised to find every mistake, or every cashier with a hand in the drawer.

## What we do, and what we cannot do (limits)

```screen
# 2 and 3. Our part, and its limits
doc The responsibilities of the auditor
- @gaas We will conduct our audit in accordance with GAAS.
- @risk ...an ==@un unavoidable risk== that some material misstatements may not be detected exists, even though the audit is ==@pro properly planned and performed==...
note @call So was the CEO right? ;; No. She signed this sentence, too.
```

The second one is the auditor's responsibilities. [gaas] We'll follow GAAS, and use our judgment, and stay skeptical. We'll study internal control, but only to plan our tests, and not to give an opinion on it. [risk] And the third one is the sentence that you need when the phone rings. It's called the inherent limitations. [un] There's an unavoidable risk that we'll miss something, even something material, [pro] and even when we do everything right. Why? Because people who steal also hide it, and sometimes they help each other lie. [call] So was the CEO right? If the audit was done properly, no. A $60,000 theft can slip past a good audit, and she agreed to that in September. This is why the letter can never say, "We will detect any fraud."

## What management does (mgmt)

```screen
# 4 and 5. Management's part, and the framework
doc The responsibilities of management
- @fs Financial statements, fairly presented in accordance with ==@fw U.S. GAAP==
- @ic Internal control relevant to those statements
- @acc Access to information, and to people
- @rep Written representations at the end of the audit
```

The fourth one is management's side. You've seen these before, since they're the same three things that management had to accept before we took the job. [fs] It's responsible for the financial statements, [ic] for the internal control behind them, [acc] and for giving us access to information and to people. Now they're in writing. [rep] And the letter tells them that we'll ask for some of this again, in writing, when the audit ends. [fw] The fifth one is hiding inside the first line. Do you see it? It's the framework. The letter has to say which rules the statements will follow, and for Bear, that's U.S. GAAP.

## What you will get (report)

```screen
# 6. The report we expect to write
doc Reporting
- @wr We will issue a written report upon completion of our audit...
- @may ==@may2 Circumstances may arise== in which our report may differ from its expected form and content...
note @no Never promise a clean opinion ;; You have not done the audit yet
```

And the sixth one is the report. [wr] The letter describes the report that we expect to write, [may] and then it takes a step back. [may2] Circumstances may arise in which our report is different. Clients don't love that sentence. They'll ask if you could just say that the opinion will be clean, because the bank wants to hear it. [no] You can't. It's September, and you haven't tested anything yet. So the letter says what you expect, and it leaves the door open.

## Everything else (optional)

```screen
# The rest of the letter is optional
buckets
- @req It must say
  - Objective and scope
  - Our responsibilities
  - The inherent limitations
  - Management's responsibilities
  - The framework
  - The expected report
- @opt It may also say
  - @fee ==@trap The fee==: $185,000
  - @dates The dates of the work
  - @spec Plans to use a specialist
  - @pred Arrangements with the last auditor
```

[req] So those are the six. [opt] But Bear's letter has more in it. [fee] It says that the fee is $185,000, billed every month. [dates] It says when fieldwork starts, and when we'll watch the inventory count. [spec] Some letters say that we'll use a specialist, [pred] or what we've arranged with the last auditor. All of that is useful, and you'd want most of it in there. But none of it is required. That surprises people, because the fee is the first thing that a client looks for. So on the exam, when a question asks what the letter must include, the fee [trap] is a trap.

## Do you send it again? (again)

```screen
# Does the client get a new letter every year?
table | Year 1 | Year 2 | Year 3 | Year 4
- @biz Bear Co., private | @b1 :mail: Letter | @b2 :bell: Reminder | @b3 :bell: Reminder | @b4 :mail: Letter
- @pub A public company | @p1 :mail: Letter | @p2 :mail: Letter | @p3 :mail: Letter | @p4 :mail: Letter
[left 50]
note @why Year 4 at Bear ;; The board replaced the CEO
[right]
note @who Public company ;; To the audit committee, every year
```

Next September, do you send it again? [biz] For a private company like Bear, not always. [b1] You have a letter from Year 1. [b2] Each year, you ask if anything has changed. If not, you remind management of the terms, out loud or in writing, and you write down that you did. [b3] Then, in Year 4, [why] Bear's board replaces the CEO. The new one never agreed to any of this, [b4] so you send a new letter. You'd do the same after a big change in the owners, the business, or the framework, or if management seems confused about what an audit is. [pub] A public company is different. [p1] [p2] The PCAOB's rule is a letter [p3] [p4] every year, [who] and it goes to the audit committee, even if nothing has changed.

## Can we make it a review? (change)

```screen
# February: "Can you make this a review instead?"
[left 62]
table tight | Bear's reason
- @t1 1 | <The bank now accepts reviewed statements
- @t2 2 | <A review is what we thought we asked for
- @t3 3 | <We don't like what you found in revenue
- @t4 4 | <You may not confirm our receivables
[right]
countdown Which reasons are good ones?
--- @done
# Is the reason about the need, or about the result?
table Bear's reason | Change it?
- @a1 The bank now accepts reviewed statements | @b1 Yes
- @a2 A review is what we thought we asked for | @b2 Yes
- @a3 We don't like what you found in revenue | @b3 No
- @a4 You may not confirm our receivables | @b4 No
```

Now it's February, and the audit is half done. Bear's CFO asks you to turn it into a review, which is less work and gives less assurance. Can you? Only if there's reasonable justification. Here are four reasons that the CFO might give you. [t1] The bank now accepts reviewed statements. [t2] A review is what we thought we'd asked for. [t3] We don't like what you found in revenue. [t4] And, you may not confirm our receivables. Which ones are good enough? [stop] Stop the video here, and work it out. [pause 8] [done] Ask what's behind each one. [a1] If the bank doesn't need an audit anymore, [b1] that's a real change in what Bear needs. [a2] And if there was an honest misunderstanding, [b2] that's fine, too. [a3] But if you found a problem, [b3] Bear is trying to get away from the answer. [a4] And if it won't let you do your tests, [b4] a review would hide that from the bank. So you say no to both.

## If you agree, and if you don't (then)

```screen
# What happens after yes, and after no
buckets
- @yes You agree
  - @y1 Put the new terms in writing
  - @y2 The report ==@y3 never mentions== the audit
- @no You refuse
  - @n1 If they stop the audit, withdraw
  - @n2 Tell those charged with governance
  - @n3 Ask if anyone else must know
```

[yes] If you agree, [y1] you put the new terms in writing. [y2] And the review report says nothing about the audit. [y3] Not that there was one, not the tests that you did, and not why it ended. That sounds like hiding something. But if a reader hears that you confirmed receivables, they may think that a review gives them more than it does. [no] And if you refuse, the audit goes on. [n1] What if the client won't let it? Then you withdraw, if the law allows it. [n2] You explain what happened to those charged with governance, [n3] and you find out if you have to tell anybody else.

## Six things, and one test (recap)

```screen
# What the exam wants you to know
recap
- @r1 The letter must have | Six things, and the fee is not one
- @r2 It never promises | To catch all fraud, or a clean opinion
- @r3 A new letter every year? | Public company: yes // Private: if something changed
- @r4 A change to less work | Only for a good reason
```

So here's what to remember. [r1] The letter has to have six things in it, and the fee isn't one of them. [r2] It never promises to catch every fraud, and it never promises a clean opinion. [r3] A public company's audit committee gets a letter every year. A private company gets a new one when something important has changed. [r4] And if a client wants less than an audit, ask why.

## One from the book (question)

Here's one from the book. Polar's chief financial officer wants the letter to be as short as possible. So what can't you cut? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Is it one of the six?
[left 46]
table Term | Must stay?
- @f The fee | No
- @d The dates | No
- @s The specialist | No
- (hl@ok) @r The expected report | Yes
[right]
answers
- @x1 The audit fee and how it will be billed ;; Useful, but optional
- @x2 The dates of interim fieldwork... ;; Optional
- @x3 The planned use of a valuation specialist ;; Optional
- @ok The expected form and content of the auditor's report
```

Hold each one up against the six. [f] The fee and the billing [x1] are in nearly every letter, but nobody requires them. [d] The dates of the work [x2] are optional, too. [s] And so is a plan to use a valuation specialist. [x3] You could cut all three, and the letter would still do its job. [r] But the expected form and content of the report [ok] is one of the six. It has to be there, along with the sentence that says that the report may turn out to be different.

## Where to go next (outro)

So when a client says, "We paid you to catch that," you know where to look. [links] The chapter is free on cpabear.com, along with a full sample letter and practice questions. [next] In the next video, we'll open a simulation, and fix a draft of a letter like this one that nobody should sign. [date] See you there.
