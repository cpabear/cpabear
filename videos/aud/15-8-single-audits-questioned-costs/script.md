---
number: 15.8
title: Single audits 2: questioned costs // and the schedule of findings
subtitle: From one odd purchase to an opinion on the program
bear: graduate
question: MCQ-AUD-01226
---

## Who paid for this laptop? (hook)

```screen
# Should taxpayers pay for this?
[left 48]
image laptop-classroom 4:3 ;; A flashy, very expensive laptop on a tiny desk in an after-school classroom, next to crayons and juice boxes
[right]
table After-school program | Cost
- @h1 One laptop | $4,100
- @h2 One that would do the job | $900
```

An after-school program needed a laptop to keep track of who shows up. [h1] It bought this one, for $4,100. [h2] One that does the job costs about $900. And federal money paid for it. The program belongs to Bruin Community Foundation, and in the last video, it came out as one of the three that we have to test. So what do we do with a laptop like that? [title] In this video, we'll go through what this program bought, put a number on what we don't like, and follow that number all the way to our reports.

## Which rules do we test? (rules)

```screen
# Test the rules that matter to this program
table The rule | What we ask
- @r1 Allowable costs | Can this grant pay for it?
- @r2 Eligibility | Do these kids qualify?
- @r3 Period of performance | Was it spent while the grant was running?
- @r4 Reporting | Were the reports right, and on time?
```

First, which rules? Every year, the government puts out a book for auditors, called the Compliance Supplement. It sorts the rules on federal money into 12 types. We don't test all 12. We test the ones that could have a direct and material effect on this program. [r1] Can this grant pay for it? [r2] Do these kids qualify? [r3] Was the money spent while the grant was running? [r4] Were the reports right, and on time? This program doesn't own any buildings, and it doesn't pass money on to anybody, so we leave those rules out.

## Controls come first (controls)

```screen
# In a single audit, we plan to test the controls
flow
- @c1 Are the controls likely to work? | @c2 Yes > Test them ;; Aim for low control risk | No
- (end) @c4 Don't test them. Report them. ;; Control risk goes to the maximum
```

Next, the controls. In an audit of financial statements, you can often skip testing them, and just test the numbers. Here, you can't. [c1] For each of those rules, [c2] we have to plan on low control risk, and then test the controls. There's one way out. If the controls probably don't work, there's no point in testing them. [c4] We report a significant deficiency or a material weakness, put control risk at the maximum, and think about testing more of the spending. That's what happens here. The program has a new manager, who approves their own purchases. Nobody else looks.

## One payment at a time (items)

```screen
# Three of these four don't hold up
table What it bought | Cost | What we find | Questioned
- @i1 Snacks | $850 | <A receipt, and it's allowed | -
- @i2 Staff holiday party | 3,400 | <The grant doesn't allow it | $3,400
- @i3 Art supplies | 1,500 | <No receipt | 1,500
- @i4 Laptop | 4,100 | <The price isn't reasonable | 4,100
- (total) (double) @i5 Questioned costs | | | $9,000
```

So we take a sample of what it spent, and go one payment at a time. Here are four of them. Everything else that we looked at was fine. [i1] Snacks. There's a receipt, and the grant allows them. That's fine. [i2] A holiday party for the staff. The grant doesn't allow that. [i3] Art supplies. Those are allowed, but nobody can find a receipt. [i4] And our laptop. It has a receipt, and a computer is allowed, but the price isn't reasonable. We question all of it, and the people who gave the grant decide how much has to come back. So there are three ways to end up in the last column. It broke a rule, there's no support for it, or it doesn't look reasonable. We call those questioned costs. [i5] In our sample, they add up to $9,000.

## Known and likely (likely)

```screen
# We know about $9,000, but it's likely $36,000
stack max=36000 Questioned costs in after school
- @k1 green 9000 $9,000 ;; Known
- (hatch) @k2 27000 $27,000 ;; If the rest is the same
- (mark) @k3 25000 $25,000
eq @k2+0.5 $9,000 × 4 | @k2+1 **= $36,000 likely**
```

But we didn't look at everything. We tested $150,000, and the program spent $600,000. [k1] So that $9,000 is from one-fourth of the money. We found it, so it's known. What about the other three-fourths? We can't just hope that it's clean. [k2] If the rest looks like our sample, there's $36,000 in all. That's likely questioned costs. [k3] Now here's the rule. If known or likely questioned costs are over $25,000, for one type of rule in a major program, they have to be reported. $9,000 isn't over. But $36,000 is. So this goes in the report. And what number do we write down? The one that we know about, $9,000.

## The schedule (schedule)

```screen
# The schedule has three parts, and ours goes in the third
[left 54]
svg h=700
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="842" height="690" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="421" y="60" text-anchor="middle" font-weight="500">Schedule of Findings and Questioned Costs</text>
<path class="gr" d="M40 90H802" />
<text data-at="s1" data-fx="fade" x="40" y="146" font-weight="500">1. Summary of the auditor's results</text>
<rect data-at="s1" data-fx="fade" x="40" y="172" width="619.2" height="7" rx="3.5" fill="var(--line)" />
<text data-at="s2" data-fx="fade" x="40" y="244" font-weight="500">2. Financial statement findings</text>
<text data-at="s2" data-fx="fade" x="40" y="288" class="ax">None</text>
<text data-at="s3" data-fx="fade" x="40" y="360" font-weight="500">3. Federal award findings and questioned costs</text>
<text data-at="s4" data-fx="fade" x="40" y="412">After-school program, federal award no. 1042</text>
<text data-at="s4" data-fx="fade" x="40" y="464">Of $150,000 tested, $9,000 was not allowed, not</text>
<text data-at="s4" data-fx="fade" x="40" y="506">supported, or not reasonable. The manager</text>
<text data-at="s4" data-fx="fade" x="40" y="548">approved their own purchases.</text>
<rect data-at="s5+0.3" data-fx="sweep" x="35.5" y="588.8" width="366.5" height="13.1" fill="var(--marker)" />
<text data-at="s5" data-fx="fade" x="40" y="600">Questioned costs: $9,000</text>
<rect data-at="s6+0.3" data-fx="sweep" x="35.5" y="640.8" width="287" height="13.1" fill="var(--marker)" />
<text data-at="s6" data-fx="fade" x="40" y="652">Repeat finding: No</text>
</g>
[right]
list
- @s4+0.5 The four parts ;; Should be, is, why, and so what
- @s5 The questioned costs
- @s6 Is it a repeat?
- @s7 What to do about it ;; And what the officials say
```

It goes on a schedule of findings and questioned costs, and that has three parts. [s1] Part one is a summary: which opinions we gave, which programs were major, and where the Type A line was. [s2] Part two is for findings about the financial statements, and we don't have any. [s3] Part three is for federal awards. That's ours. [s4] We name the program and the award. Then we tell the same four-part story as in the Yellow Book: what should be, what is, why, and so what. [s5] We add the questioned costs, [s6] and whether it's a repeat from an earlier audit. [s7] Then there's a recommendation, and what Bruin's officials say about it.

## Is it material? (material)

```screen
# Small for Bruin, but not for after school
svg h=390
<text data-at="m2" x="0" y="40">$36,000 out of all of Bruin's federal money, $20 million</text>
<g data-at="m2+0.3" data-fx="sweep"><rect x="0" y="66" width="4" height="75" fill="var(--green)" /><bar x="14" y="66" width="1666" class="gray" /></g>
<text data-at="m1" x="0" y="250">$36,000 out of the after-school program, $600,000</text>
<g data-at="m1+0.3" data-fx="sweep"><bar x="0" y="276" width="101" class="green" /><bar x="113" y="276" width="1567" class="gray" /></g>
[left 50]
note @m3 After school ;; Qualified opinion
[right]
note @m4 Health centers, meals, and the statements ;; Unmodified opinions
```

Does a problem like that change our opinion? It depends on what you hold it up against. [m2] Next to all of Bruin's federal money, $36,000 is a rounding error. [m1] But for compliance, we don't look at Bruin as a whole. We look at each major program by itself. In a $600,000 program, it's 6%. No rule sets a percentage for this, so it's our judgment. And we say that it's material, but not pervasive. [m3] So after school gets a qualified opinion. [m4] And that's as far as it goes. Health centers and meals are fine, and so are the financial statements, so all of those stay unmodified. One bad program doesn't drag the others down.

## Two opinions, two without (reports)

```screen
# Four reports, and two of them have an opinion
table The report | Does it give an opinion?
- @o1 The financial statements, and the SEFA | <Yes
- @o2 The Yellow Book report | <No, just what we found
- @o3 Compliance, for each major program | <Yes
- @o4 Internal control over compliance | <No, just what we found
```

So what does Bruin get from us in the end? Four reports. [o1] The first is on the financial statements, and it also says whether the SEFA, Bruin's list of what it spent, is fairly stated in relation to them. That's an opinion. [o2] The second is the Yellow Book report. It's on internal control and compliance for the statements, and it doesn't have an opinion. [o3] The third is on compliance for each major program, and it does. [o4] And the fourth is on the controls over that compliance. No opinion there, either. It's usually combined with the third one. If you mix them up, ask yourself two things. Is it about controls? Then there's no opinion. Is it from the Yellow Book? No opinion.

## Sending it in (filing)

```screen
# Whichever date comes first
timeline 0..3 pad=200
- @t1 0 December 31 ;; Bruin's year ends
- @t2 1 March 31 ;; It gets our reports
- @t3 span green 1..2 30 days
- @t3 2 April 30 ;; It's due
- @t4 3 September 30 ;; Nine months after year-end
text @t5 Bruin sends the package, with its own plan to fix each finding.
```

Last, it all gets sent in, and there's a deadline. [t1] Bruin's year ends on December 31. [t2] It gets our reports on March 31. [t3] It has 30 days from there, so that's April 30. [t4] Or it has nine months from the end of the year, and that's September 30. It's whichever comes first, so April 30. [t5] And Bruin does its own share of this. It writes a plan to fix each finding, and it reports on where the old ones stand. Then the whole package goes to the Federal Audit Clearinghouse.

## From a laptop to an opinion (recap)

```screen
# From one laptop to our opinion
svg h=500
<trail y="236" stops="z1 180, z2 510, z3 840, z4 1170, z5 1500" />
<g data-at="z1"><icon name="search" x="180" y="136" size="56" /><text x="180" y="312" text-anchor="middle">Test<tspan x="180" dy="46">the spending</tspan></text></g>
<g data-at="z2"><icon name="receipt-text" x="510" y="136" size="56" /><text x="510" y="312" text-anchor="middle">Known<tspan x="510" dy="46">$9,000</tspan></text></g>
<g data-at="z3"><icon name="trending-up" x="840" y="136" size="56" /><text x="840" y="312" text-anchor="middle">Likely<tspan x="840" dy="46">$36,000</tspan></text></g>
<g data-at="z4"><icon name="clipboard-list" x="1170" y="136" size="56" /><text x="1170" y="312" text-anchor="middle">Over $25,000,<tspan x="1170" dy="46">so it's a finding</tspan></text></g>
<g data-at="z5"><icon name="stamp" x="1500" y="136" size="56" /><text x="1500" y="312" text-anchor="middle">Qualified, for<tspan x="1500" dy="46">that program</tspan></text></g>
```

So here's how far one laptop can go. [z1] We test what the program spent. [z2] We add up what we know is wrong. [z3] We work out what's likely in the rest. [z4] If either one is over $25,000, it's a finding, and it goes on the schedule. [z5] And if it's material to the program, it changes the opinion on that one program.

## Your turn (question)

Now here's a county at the end of its single audit. Its auditor has already given an opinion on the financial statements, and on the SEFA. The question asks for one more thing with an opinion in it. Ask yourself those two questions about each choice. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two are about controls, and one is just a list
[left 54]
table What it's about | An opinion?
- @x1 The Yellow Book | <No
- @x2 Controls | <No
- @x3 Findings | <No
- (hl@ok+0.4) @ok Each major program | <Yes
[right]
answers
- @x1 The GAGAS report on internal control and compliance ;; It says what we found
- @x2 The report on internal control over compliance ;; Where the deficiency goes
- @x3 The schedule of findings and questioned costs ;; It lists the opinions
- @ok The report on compliance for each major program
```

[x1] The GAGAS report is the Yellow Book one. It tells you what we tested and what we found, and that's all. [x2] The report on internal control over compliance is about controls. The county's significant deficiency goes there, but there's no opinion on it. [x3] The schedule might fool you, because it lists the opinions that the auditor gave. But it doesn't give one. [ok] That leaves the report on compliance for each major program. There's a separate opinion in it for every one of them.

## The end of the series (outro)

And that's the last video in the AUD series. We started with one audit, from start to finish, and we've ended with one for public money. [links] The full chapter is free on cpabear.com, along with its practice questions, and the rest of the AUD book. [date] If there's a topic that still feels shaky, go back to its video, and then do the questions for its chapter. Good luck on the exam.
