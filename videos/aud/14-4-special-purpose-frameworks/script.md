---
number: 14.4
title: Cash basis, tax basis, and other // special-purpose frameworks
subtitle: Five sets of rules that aren't GAAP, and what each adds to the report
bear: coins
question: MCQ-AUD-01823
---

## Two right answers (hook)

```screen
# How much did it earn in its first year?
[left 46]
image shoebox 4:3 ;; A small consulting office with a shoebox full of cash and receipts on the desk, and a tall pile of unpaid bills just behind it that nobody is looking at
[right]
table tight Sloth Bear Advisors | Cash basis | GAAP
- @r Revenue | $800,000 | @g $950,000
- @e Expenses | 620,000 | @g 660,000
- (total) @p Profit | ==@own $180,000== | @g $290,000
```

Sloth Bear Advisors is a small consulting firm, and this was its first year. [r] It collected $800,000 from its clients. [e] It paid out $620,000. [p] So it says that it made $180,000. But clients still owe it $150,000, and it hasn't paid $40,000 of its bills. [g] Count those, as GAAP does, and it made $290,000. That's $110,000 more. [own] The owner wants us to audit the first number, not the second. Can we give a clean opinion on $180,000? [title] Yes, we can. In this video, you'll learn why, and what the report has to tell the reader. There are five sets of rules like this one, and by the end, you'll fill in a table for all of them.

## Five frameworks (five)

```screen
# Five frameworks that are not GAAP
table Framework | Where the rules come from | Who uses it
- @f1 Cash basis | Money in, and money out | Small firms
- @f2 Tax basis | The income tax return | Partnerships
- @f3 Regulatory basis | A regulator | Insurance companies
- @f4 Contractual basis | An agreement, such as a loan | Borrowers
- @f5 Other basis | A definite set of logical rules | Not many
```

GAAP is made for everybody. But sometimes, the reader needs something else. A set of rules like that is called a special-purpose framework, and there are five. [f1] The cash basis is what Sloth Bear uses. Many firms modify it a little, and record a few more things, like equipment and long-term debt. [f2] The tax basis uses the same rules as the tax return. [f3] With a regulatory basis, a government agency sets the rules. Insurance companies report that way to their states. [f4] With a contractual basis, the rules are in an agreement, like a bank loan. [f5] And the last one is any other definite, logical set of rules that covers everything material. You won't see it often.

## Wrong by which rules? (ruler)

```screen
# A misstatement is measured by the framework's own rules
[left 50]
note @a No receivables on the page ;; Right, because the cash basis has none
note @b One receivable on the page ;; ==@b+0.8 Wrong==, because it isn't cash
[right]
table tight Our audit | The same?
- @s1 Planning and evidence | Yes
- @s2 Materiality | Yes
- @s3 What counts as wrong | No
```

So how can $180,000 be right? Because we measure it with the cash basis. [a] Sloth Bear leaves out the $150,000 that its clients owe. Under GAAP, that would be a big misstatement. On the cash basis, it's correct. Receivables aren't in the rules. [b] And it works the other way, too. If Sloth Bear put one unpaid invoice into its revenue, that would be the mistake. [s1] We still plan the audit and get the evidence, [s2] and we still use materiality. [s3] What changes is what counts as wrong. And if something material is wrong by those rules, the opinion can still be qualified, or adverse.

## What it can't be called (titles)

```screen
# The statements have to say what they are
table Not this | But something like this
- @t1 ~~Balance sheet~~ | Assets and liabilities arising from cash transactions
- @t2 ~~Income statement~~ | Revenues collected and expenses paid
[left 50]
note @n1 Note 1 describes the basis ;; And how it differs from GAAP
[right]
note @n2 The amounts aren't needed ;; Nobody has to work out the $110,000
```

But a reader could still be fooled. If the page says "income statement," anyone would think it's GAAP. So the first thing we check is the names. [t1] It isn't a balance sheet. It's a statement of assets and liabilities arising from cash transactions. [t2] And it isn't an income statement. It's a statement of revenues collected and expenses paid. [n1] Then Note 1 has to describe the cash basis, and how it's different from GAAP. [n2] But only in words. Sloth Bear doesn't have to tell anyone that the difference is $110,000. And if it has something that GAAP statements would have, like a loan, it needs the same kind of note about it.

## Three changes (report)

```screen
# The report tells the reader, too
[left 44]
svg h=660
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="o1+1.6" data-fx="sweep" x="327.3" y="260.8" width="216.9" height="13.1" fill="var(--marker)" />
<rect data-at="o1+2" data-fx="sweep" x="35.5" y="304.8" width="177.4" height="13.1" fill="var(--marker)" />
<rect data-at="o2+2.6" data-fx="sweep" x="35.5" y="376.8" width="306.3" height="13.1" fill="var(--marker)" />
<rect data-at="o2+7" data-fx="sweep" x="562.3" y="464.8" width="110.5" height="13.1" fill="var(--marker)" />
<rect data-at="o2+7.4" data-fx="sweep" x="35.5" y="508.8" width="377.9" height="13.1" fill="var(--marker)" />
<rect data-at="o3+2.6" data-fx="sweep" x="191.6" y="552.8" width="203.0" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500" style="font-size:32px">Opinion</text>
<text x="40" y="228" style="font-size:32px">...present fairly, in all material respects...</text>
<text x="40" y="272" style="font-size:32px">in accordance with the cash basis of</text>
<text x="40" y="316" style="font-size:32px">accounting described in Note 1.</text>
<text x="40" y="388" font-weight="500" style="font-size:32px">Basis of Accounting</text>
<text x="40" y="432" style="font-size:32px">We draw attention to Note 1, which</text>
<text x="40" y="476" style="font-size:32px">describes the basis of accounting... a basis</text>
<text x="40" y="520" style="font-size:32px">of accounting other than [GAAP]. Our</text>
<text x="40" y="564" style="font-size:32px">opinion is not modified with respect</text>
<text x="40" y="608" style="font-size:32px">to this matter.</text>
</g>
[right]
note @o1 The opinion ;; Names the cash basis, not GAAP
note @o2 One more section ;; Not GAAP, and see Note 1
note @o3 The opinion is still clean ;; It is an emphasis of matter
note @o4 Management ;; Decides that the framework is acceptable
```

Now our report. [o1] The opinion is that the statements are presented fairly, in accordance with the cash basis, as described in Note 1. It doesn't say GAAP. [o2] Then, after the usual Basis for Opinion, we add a section called Basis of Accounting. It says that the statements are on the cash basis, that Note 1 describes it, and that it isn't GAAP. [o3] That's an emphasis of matter, since it points to a note. So it also says that our opinion isn't modified. We have to write this one. It isn't our choice. [o4] There's a small change farther down, as well. Sloth Bear's management picked this framework, so the report says that it's responsible for deciding that it's acceptable.

## Who can read it? (alert)

```screen
# Two of the five were written for only a few readers
[left 50]
note @c1 The rules are in a contract ;; Kodiak and its bank know them
note @c2 The rules are a regulator's ;; The insurer and the state know them
[right]
note @al! Restriction on Use ;; "...intended ==@al+4 solely== for..." and it names the readers
[full]
text @why Anyone can look up the tax rules. Nobody else has Kodiak's loan agreement.
```

For two of the five, that isn't enough. [c1] Say that Kodiak Corp. has a loan, and the agreement has its own rules for income. Kodiak knows those rules, and so does the bank. If a supplier picks up the statements, they could get everything wrong. [c2] A regulator's rules are like that, too. So the report says what these statements were prepared for. [al] And we add an other-matter paragraph, called Restriction on Use. It names who the report is for, and says that nobody else should use it. [why] Cash basis and tax basis reports don't need it, since those rules weren't written for just one or two readers. Now, we don't have to stop Kodiak from passing a copy around. We just have to say who it was written for.

## When everyone will read it (general)

```screen
# If a regulator's statements go to everyone, give two opinions
[left 50]
table tight Grizzly Mutual, for the state only
- @g1 One opinion, on the state's rules
- @g2 A Basis of Accounting section
- @g3 A Restriction on Use
[right]
table tight Grizzly Mutual, for the public
- @h1 An adverse opinion on GAAP
- @h2 A clean opinion on the state's rules
- @h3 Neither of the two extra sections
```

There's one more case, and the exam likes it. Grizzly Mutual is an insurance company. [g1] It sends its statements to the state, and to nobody else. So there's one opinion, on the state's rules, [g2] with the extra section, [g3] and the restriction. Now say that it gives the same statements to the public. We can't tell the public that they shouldn't read it. [h1] So we give an opinion on GAAP, and that's usually adverse, because these rules aren't GAAP. [h2] And we give a second one on the state's rules, and that one can be clean. [h3] The two extra sections go away. The report already explains the basis when it says why the first opinion is adverse.

## Fill in the table (try)

```screen
# What does each report add?
[left 66]
table tight  | Which extra sections does it need?
- @s1 1 | A dentist's statements, on the tax basis
- @s2 2 | A borrower's statements, under its loan agreement
- @s3 3 | An insurer's statements, for the state only
- @s4 4 | The same insurer's statements, for the public
[right]
countdown
--- @back
# Only the contract and the regulator restrict it
table Framework | Basis of Accounting | Restriction on Use
- @a0 Cash, tax, or other | @a0 Yes | @a0 No
- @a2 Contractual | @a2 Yes | @a2 Yes
- @a3 Regulatory, for the regulator | @a3 Yes | @a3 Yes
- @a4 Regulatory, for the public | @a4 No | @a4 No
note @gaap! And for the last one ;; Add an opinion on GAAP
```

Now you fill in the table. For each of these, does the report need a Basis of Accounting section, a Restriction on Use, both, or neither? [s1] A dentist's statements, on the tax basis. [s2] A borrower's, under a loan agreement. [s3] An insurance company's, for the state only. [s4] And the same company's, for the public. [stop] Stop the video here, and work it out. [pause 8] [back] [a0] The dentist needs the section, but no restriction. It's the same for the cash basis, and the other basis. [a2] The borrower needs both. [a3] The insurance company needs both, too, if only the state will read it. [a4] And when the public will read it, it needs neither one. [gaap] It gets a second opinion instead, on GAAP.

## Not everything that isn't U.S. GAAP (not)

```screen
# Two names that are easy to mix up
table  | Made for | Basis of Accounting section?
- @i0 U.S. GAAP | Everybody | No
- @i1 IFRS | Everybody | @j1 No
- @i2 FRF for SMEs | Small private companies | @j2 Yes
note @j3 FRF for SMEs is from the AICPA ;; But it goes in the "other" group, so there's no restriction
```

Two names to watch for. [i0] U.S. GAAP is made for everybody, so it doesn't need any of this. [i1] But {IFRS|I F R S} is made for everybody, too. So it isn't special-purpose, even though it isn't U.S. GAAP. [j1] It gets an ordinary report that names {IFRS|I F R S}, with no extra section. [i2] The other one has a long name, the Financial Reporting Framework for Small and Medium-Sized Entities. It's for small private companies that don't want all of GAAP. [j2] That makes it special-purpose, so it does get the extra section. [j3] It comes from the AICPA, so it sounds official, but it goes in the "other" group.

## What to remember (recap)

```screen
# When it isn't GAAP
recap
- @k1 Can the opinion be clean? | Yes, by the framework's own rules
- @k2 What do the titles say? | Not "balance sheet"
- @k3 What do we add? | A Basis of Accounting section
- @k4 When do we restrict it? | A contract or a regulator
- @k5 If the public gets a regulator's? | Two opinions
```

So here's what to remember when it isn't GAAP. [k1] The opinion can be clean, because we use the framework's own rules. [k2] The titles have to say what it is. [k3] We add a section that says it's not GAAP. [k4] We restrict it when the rules come from a contract or a regulator. [k5] And if a regulator's statements go to the public, give two opinions.

## Your turn (question)

Now one from the practice set. Honey Entertainment uses the income tax basis, and the question is about one section of the report. Think about what kind of paragraph it is. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The section says what the basis is
answers
- @ok The income tax basis... ;; This, and where to find the note
- @x1 The report is intended... ;; That's for a contract or a regulator
- @x2 Tax-basis net income... ;; Nobody has to measure the difference
- @x3 The opinion is modified... ;; It says that the opinion is not modified
```

[ok] The section has one job, and that's to tell the reader that this isn't GAAP. So that's the answer. [x1] "Intended solely" is the restriction. It would be in a section of its own, and a tax basis report doesn't have one, since anybody can look up the tax rules. [x2] An amount isn't needed. Like Sloth Bear, Honey only has to describe the differences in words. [x3] And the last one gets it backward. This is an emphasis of matter, so it says that the opinion is not modified.

## Where to go next (outro)

So a clean opinion doesn't always mean GAAP. Read which rules it names. [links] The full chapter is free on cpabear.com, along with practice questions on all of it. [next] So far, nearly every report has given some assurance. In the next video, we'll prepare and compile statements, and give none at all. Sometimes we don't even write a report. [date] See you there.
