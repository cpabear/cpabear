---
number: 15.5
title: Reporting on compliance: // three settings
subtitle: One question, and three reports that answer it
bear: questions
question: MCQ-AUD-01238
---

## Three calls in one morning (hook)

```screen
# Three calls, and the same question
[left 46]
image phones 4:3 ;; A receptionist at a small accounting firm with a phone at each ear while a third one rings on the desk
[right]
table Who is calling | About
- @c1 A bank | Bear's loan
- @c2 A state agency | Sloth's contract
- @c3 A federal agency | Grizzly's grants
```

Honeycomb and Hollow gets three calls in one morning. [c1] The first is from a bank that lends to Bear Co. [c2] The second is from a state agency that has a contract with Sloth Security. [c3] And the third is from a federal agency that gives grants to Grizzly Foundation. They all ask the same thing. Did they follow our rules? And they'll get three different answers, from three different kinds of report. Why? [title] In this video, we'll return all three calls. By the end, you'll be able to pick the right report by asking who wants to know.

## Side effect or whole job (point)

```screen
# Is compliance a side effect, or the whole job?
svg h=590
<text x="0" y="40" font-weight="500">Bear Co.'s bank</text>
<g data-at="inc" data-fx="sweep"><bar x="0" y="72" width="1290" class="gray" /></g><g data-at="inc+0.7" data-fx="sweep"><bar x="1308" y="72" width="372" class="green" /></g>
<text data-at="inc" x="0" y="196" class="ax">The audit of its statements</text><text data-at="inc+0.7" x="1308" y="196">Covenants</text>
<text x="0" y="356" font-weight="500">Sloth's contract, and Grizzly's grants</text>
<g data-at="pri" data-fx="sweep"><bar x="0" y="388" width="1680" class="green" /></g>
<text data-at="pri" x="0" y="512">Did they follow the rules?</text>
```

Before we call anyone back, ask one thing. Is compliance just a side effect of some other job, or is it the whole job? [inc] Bear's bank is easy. We already audit Bear's financial statements, and some of the covenants come right out of those numbers. So we can say something about them without doing anything extra. Compliance there is incidental. [pri] The other two callers want us to go and look at the rules themselves. That's the principal objective, so we have to plan tests that are aimed right at it. The more work we do, the more we can say.

## The bank (bank)

```screen
# Bear's covenant comes straight from the audit
stack max=7 Bear Co.'s net worth, audited
- @nw green 6.2 $6.2 million
- (mark) @min 5 The loan requires $5 million
[left 50]
note @cn1 Unmodified or qualified opinion ;; Nothing after an adverse opinion or a disclaimer
[right]
note @cn2 Only accounting covenants ;; Not whether Bear carries insurance
```

Let's call the bank. Bear's loan says that its net worth can't fall below [min] $5 million. [nw] The statements that we just audited show $6.2 million. So the bank would like us to say that Bear is keeping its promise. We can, if two things are true. [cn1] First, our opinion on the statements was unmodified, or qualified. If it was adverse, or we disclaimed one, we don't have anything to lean on. [cn2] And second, the covenant is about accounting, and we audited that number. If the loan also says that Bear has to carry insurance, we can't comment on that. Nothing in the audit was looking for it.

## What the bank reads (nothing)

```screen
# The bank gets negative assurance
[left 54]
svg h=560
<g style="font-family:'Source Serif 4',serif;font-size:34px">
<rect x="0" y="0" width="842" height="550" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="48" y="70" class="ax" style="font-size:34px">Honeycomb &amp; Hollow LLP</text>
<path class="gr" d="M48 104H794" />
<rect data-at="n1+0.3" data-fx="sweep" x="78.6" y="162.1" width="485.9" height="13.9" fill="var(--marker)" /><rect data-at="n2" data-fx="sweep" x="311.1" y="258.1" width="382" height="13.9" fill="var(--marker)" /><rect data-at="n2" data-fx="sweep" x="43.2" y="306.1" width="319.2" height="13.9" fill="var(--marker)" />
<text data-at="n1" data-fx="fade" x="48" y="174" style="font-size:34px">... nothing came to our attention that caused</text>
<text data-at="n1" data-fx="fade" x="48" y="222" style="font-size:34px">us to believe that Bear Co. failed to comply</text>
<text data-at="n1" data-fx="fade" x="48" y="270" style="font-size:34px">with the terms... insofar as they relate to</text>
<text data-at="n1" data-fx="fade" x="48" y="318" style="font-size:34px">accounting matters.</text>
<rect data-at="n3+0.3" data-fx="sweep" x="425.5" y="388.1" width="364.6" height="13.9" fill="var(--marker)" />
<text data-at="n3" data-fx="fade" x="48" y="400" style="font-size:34px">However, our audit was not directed primarily</text>
<text data-at="n3" data-fx="fade" x="48" y="448" style="font-size:34px">toward obtaining knowledge of such</text>
<text data-at="n3" data-fx="fade" x="48" y="496" style="font-size:34px">noncompliance...</text>
</g>
[right]
list
- @n1 Negative assurance ;; It isn't an opinion
- @n2 Accounting terms only
- @n3 We weren't looking for it
- @res Restricted use ;; Bear, and its bank
```

Here's what the bank gets. [n1] Nothing came to our attention that made us think that Bear broke the terms. You've heard that voice before. It's negative assurance, and it isn't an opinion. [n2] It only goes as far as the accounting terms. [n3] And it admits that the audit wasn't mainly about compliance. [res] The report is only for Bear and its bank, so its use is restricted. It can be a separate report, or a paragraph in our audit report.

## If Bear breaks it (broken)

```screen
# Now something did come to our attention
stack max=7 Bear Co.'s net worth, audited
- @low gray 4.6 $4.6 million
- (mark) @min 5 The loan requires $5 million
[left 50]
note @say In the bank's report ;; We describe the violation
[right]
note @cur In Bear's statements ;; The whole loan is current, unless the bank waives it
```

What if Bear's net worth had been [low] $4.6 million? It needs [min] five. Now we can't say that nothing came to our attention, because something did. [say] So the report describes it. And we've got a second problem, back in the audit. The bank can now ask for all of its money. [cur] So Bear has to show the whole loan as a current liability, unless the bank waives its right to call it for more than a year from the balance sheet date. A friendly letter that says "we don't plan to call it" isn't a waiver.

## The state agency (sloth)

```screen
# Sloth's contract gets an examination
svg h=500
<trail y="236" stops="s1 210, s2 630, s3 1050, s4 1470" />
<g data-at="s1"><icon name="user" x="210" y="136" size="56" /><text x="210" y="312" text-anchor="middle">Sloth accepts<tspan x="210" dy="46">responsibility</tspan></text></g>
<g data-at="s2"><icon name="signature" x="630" y="136" size="56" /><text x="630" y="312" text-anchor="middle">It asserts that<tspan x="630" dy="46">it complied</tspan></text></g>
<g data-at="s3"><icon name="search-check" x="1050" y="136" size="56" /><text x="1050" y="312" text-anchor="middle">We test<tspan x="1050" dy="46">compliance</tspan></text></g>
<g data-at="s4"><icon name="stamp" x="1470" y="136" size="56" /><text x="1470" y="312" text-anchor="middle">We give<tspan x="1470" dy="46">an opinion</tspan></text></g>
```

Second call. The agency's contract has rules on how Sloth has to protect its data, and it wants an answer that it can rely on. That's the whole job, so it's an attestation engagement. [s1] Sloth's management has to accept responsibility for following the rules. [s2] We ask for a written assertion that it did. If management won't give us one, we'd ordinarily withdraw. [s3] Then we test compliance itself, [s4] and give an opinion. In our opinion, Sloth complied, in all material respects. If the agency only wanted certain things checked, we could do agreed-upon procedures instead, and list what we found. But there's one thing that we can't do. You know this from two videos ago. Nobody can review compliance.

## When they didn't comply (modified)

```screen
# The opinion bends the way an audit opinion does
table What we find at Sloth | Our opinion
- @m1 A few small slips | Unmodified
- @m2 One material failure | Qualified: "except for..."
- @m3 Failures all through the contract | Adverse: "did not comply"
- @m4 The records are gone | Qualified, or a disclaimer
```

And if Sloth didn't follow all of the rules? You already know how this goes. [m1] Small slips that don't matter leave the opinion alone. [m2] Something material, but not pervasive, gets an "except for." [m3] If it's all through the contract, it's adverse: Sloth did not comply. [m4] And if we can't get the evidence, we qualify the opinion, or we disclaim one. In a case with a material failure, we report on Sloth's compliance directly, and not on its assertion.

## The federal agency (grizzly)

```screen
# Grizzly gets one opinion for each major program
tree
- @g1 Grizzly Foundation ;; Spent $3 million of federal grants
  - @g2 Workforce training ;; No material problems
    - @g2o Unmodified
  - @g3 Research ;; $180,000 of questioned costs
    - @g3o Qualified
```

Third call. [g1] Grizzly Foundation is a nonprofit, and it spent $3 million of federal grants. At that level, the government itself requires an audit of compliance. It's called a single audit, and the last two videos of this series are about it. For now, here's what makes it different. We don't give one opinion on Grizzly. We give one for each major program, and each program has its own materiality. [g2] The workforce grant had no material problems, [g2o] so it's unmodified. [g3] For the research grant, Grizzly had to pay part of the cost itself. It fell short, and that left $180,000 in question, which is material to that program. [g3o] So that one's qualified. And it doesn't touch the other one.

## Who is asking? (recap)

```screen
# Start with who is asking, and why
flow
- @f1 Is it a covenant that the audit covers? | @f1y Yes > Negative assurance ;; From the statements' auditor | No
- @f2 Does a government audit rule require it? | @f2y Yes > An opinion on each major program | No
- (end) @f3 An attestation engagement ;; @f3b An opinion, or a list of findings, but never a review
```

So here's how to pick. [f1] Is it an accounting covenant, and are we the ones who audit the statements? [f1y] Then it's negative assurance, along with the audit. [f2] If not, does a government audit requirement call for it, like a single audit does? [f2y] Then it's an opinion on each major program. [f3] Everything else is an attestation engagement. [f3b] That's an examination, with an opinion, or agreed-upon procedures, with findings. And never a review.

## Your turn (question)

Now here's a fourth call. Kodiak Corp. has to prove something to a state insurance department. Three facts in this question do all the work: what the department wants, who audits the statements, and whether there's any government money. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Each fact crosses out a report
[left 47]
table The question says | So it isn't
- @x1 Another firm audits it | <Part of our audit
- @x2 No government awards | <A program audit
- @x3 It wants an opinion | <A review
[right]
answers
- @ok An attestation examination of Kodiak's compliance
- @x1 A compliance report given with a financial statement audit ;; Claims handling isn't accounting, either
- @x2 A compliance audit of government programs ;; Kodiak doesn't run any
- @x3 An attestation review of Kodiak's compliance ;; Compliance can't be reviewed
```

Let each fact cross something out. [x1] Another firm audits Kodiak, so this can't come along with our audit. And how it handles insurance claims isn't an accounting covenant anyway. [x2] There aren't any government awards, so it isn't a program audit. [x3] The department wants an opinion. A review only gives limited assurance, and nobody can review compliance in the first place. [ok] So it's an examination. Compliance is the whole job, and the answer is an opinion.

## What's next (outro)

So when somebody asks if a company followed the rules, find out who's asking. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll open the Yellow Book, and see what the government adds when the money is public. [date] See you there.
