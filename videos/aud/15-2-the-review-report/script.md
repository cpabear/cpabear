---
number: 15.2
title: The review report: // not aware of any changes
subtitle: What a CPA does to earn that odd sentence
bear: aud
question: MCQ-AUD-01161
---

## An odd sentence (hook)

```screen
# Did somebody just say that the numbers are right?
[left 48]
image banker 4:3 ;; A banker at a desk holds a one-page report close to their face, one eyebrow up, reading the last line again
[right]
svg h=430
<g style="font-family:'Source Serif 4',serif;font-size:36px">
<rect x="0" y="0" width="811" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="48" y="76" font-weight="500" style="font-size:36px">Accountant's Conclusion</text>
<rect data-at="q2" data-fx="sweep" x="520.6" y="137.4" width="218.3" height="14.8" fill="var(--marker)" /><rect data-at="q2" data-fx="sweep" x="43" y="187.4" width="466.3" height="14.8" fill="var(--marker)" />
<text data-at="q1" data-fx="fade" x="48" y="150" style="font-size:36px">Based on our review, we are not aware of</text>
<text data-at="q1" data-fx="fade" x="48" y="200" style="font-size:36px">any material modifications that should be</text>
<text data-at="q1" data-fx="fade" x="48" y="250" style="font-size:36px">made to the accompanying financial</text>
<text data-at="q1" data-fx="fade" x="48" y="300" style="font-size:36px">statements in order for them to be in</text>
<text data-at="q1" data-fx="fade" x="48" y="350" style="font-size:36px">accordance with accounting principles...</text>
</g>
```

Grizzly Inc. sells camping gear, and it wants a bigger loan. The bank doesn't ask for an audit. It asks for a review. A few weeks later, the banker opens the report, turns to the end, and finds this. [q1] We are [q2] not aware of any material modifications that should be made. They read it twice. Did somebody just say that the numbers are right? Or only that they didn't notice anything wrong? [title] In this video, you'll see what a CPA does to earn that odd sentence, and how to tell a review report from an audit report at a glance.

## Asking and comparing (ask)

```screen
# A review looks for what doesn't fit
table Grizzly Inc. | Year 1 | Year 2 | Change
- @sal Sales | $2,000,000 | $2,100,000 | +5%
- (hl@odd) @rec Receivables | 200,000 | 280,000 | +40%
[left 50]
note @why Why? ;; @ans One big store is behind on its payments
[right]
note @more Is the allowance big enough? ;; @fix No, so Grizzly raises it
```

So what did the firm do for the bank? Mostly two things. It compared, and it asked. Let's watch it do both. [sal] Grizzly's sales went up by 5%. So you'd expect the money that its customers owe to go up by about the same. [rec] But receivables went up by 40%. [odd] That doesn't fit. In an audit, you might write to the customers. In a review, you go and talk to management. [why] Why did this go up so much? [ans] The controller says that one big store is behind on its payments. So you ask the next question. [more] Then is the allowance big enough? [fix] It isn't, and Grizzly raises it before the statements go out. So a review can find a real problem. It just finds it by asking.

## What nobody did (less)

```screen
# It is much less work than an audit
table | Review | Audit
- @a1 Ask management | <Yes | <Yes
- @a2 Run analytical procedures | <Yes | <Yes
- @n1 Confirm balances | <No | <Yes
- @n2 Observe the inventory | <No | <Yes
- @n3 Understand internal control | <No | <Yes
- @n4 Assess the risk of fraud | <No | <Yes
```

Now look at everything that the firm didn't do. [a1] It asked management questions, [a2] and it ran analytical procedures. That's what we just saw, and an audit has those, too. [n1] But nobody wrote to Grizzly's customers. [n2] Nobody went to the warehouse to watch the tents being counted. [n3] The firm didn't get an understanding of internal control, [n4] and it didn't assess the risk of fraud. It does ask whether management knows of any. But asking isn't the same as testing. So when a question describes a review, and somebody's out confirming balances, that's an audit step in the wrong place.

## Two reports (pair)

```screen
# The review's answer comes last
svg h=700
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="790" height="690" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="890" y="0" width="790" height="690" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="ti" data-fx="sweep" x="77.7" y="48.8" width="203.4" height="13.1" fill="var(--marker)" />
<text x="395" y="60" text-anchor="middle" font-weight="500">Independent Accountant's Review Report</text>
<path class="gr" d="M40 90H750" />
<rect data-at="sc+0.3" data-fx="sweep" x="68.7" y="134.8" width="605" height="13.1" fill="var(--marker)" />
<text data-at="sc" data-fx="fade" x="40" y="146">... substantially less in scope than an audit...</text>
<rect data-at="sc" data-fx="fade" x="40" y="174" width="710" height="7" rx="3.5" fill="var(--line)" /><rect data-at="sc" data-fx="fade" x="40" y="192" width="610.6" height="7" rx="3.5" fill="var(--line)" />
<text data-at="mg" data-fx="fade" x="40" y="264" font-weight="500">Management's Responsibility for the</text>
<text data-at="mg" data-fx="fade" x="40" y="306" font-weight="500">Financial Statements</text>
<rect data-at="mg" data-fx="fade" x="40" y="334" width="710" height="7" rx="3.5" fill="var(--line)" /><rect data-at="mg" data-fx="fade" x="40" y="352" width="610.6" height="7" rx="3.5" fill="var(--line)" />
<text data-at="ar" data-fx="fade" x="40" y="424" font-weight="500">Accountant's Responsibility</text>
<rect data-at="ar" data-fx="fade" x="40" y="452" width="710" height="7" rx="3.5" fill="var(--line)" /><rect data-at="ar" data-fx="fade" x="40" y="470" width="610.6" height="7" rx="3.5" fill="var(--line)" />
<rect data-at="last+0.3" data-fx="sweep" x="35.5" y="530.8" width="382.1" height="13.1" fill="var(--marker)" />
<text data-at="last" data-fx="fade" x="40" y="542" font-weight="500">Accountant's Conclusion</text>
<rect data-at="last" data-fx="fade" x="40" y="570" width="710" height="7" rx="3.5" fill="var(--ahead)" /><rect data-at="last" data-fx="fade" x="40" y="588" width="610.6" height="7" rx="3.5" fill="var(--ahead)" />
<rect data-at="ti" data-fx="sweep" x="1056" y="48.8" width="203.4" height="13.1" fill="var(--marker)" />
<text x="1285" y="60" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<path class="gr" d="M930 90H1640" />
<rect data-at="last-1.3" data-fx="sweep" x="925.5" y="134.8" width="132.7" height="13.1" fill="var(--marker)" />
<text data-at="last-1.6" data-fx="fade" x="930" y="146" font-weight="500">Opinion</text>
<rect data-at="last-1.6" data-fx="fade" x="930" y="174" width="710" height="7" rx="3.5" fill="var(--ahead)" /><rect data-at="last-1.6" data-fx="fade" x="930" y="192" width="610.6" height="7" rx="3.5" fill="var(--ahead)" />
<text data-at="mg" data-fx="fade" x="930" y="264" font-weight="500">Basis for Opinion</text>
<rect data-at="mg" data-fx="fade" x="930" y="292" width="710" height="7" rx="3.5" fill="var(--line)" /><rect data-at="mg" data-fx="fade" x="930" y="310" width="610.6" height="7" rx="3.5" fill="var(--line)" />
<text data-at="mg" data-fx="fade" x="930" y="382" font-weight="500">Responsibilities of Management for the</text>
<text data-at="mg" data-fx="fade" x="930" y="424" font-weight="500">Financial Statements</text>
<rect data-at="mg" data-fx="fade" x="930" y="452" width="710" height="7" rx="3.5" fill="var(--line)" /><rect data-at="mg" data-fx="fade" x="930" y="470" width="610.6" height="7" rx="3.5" fill="var(--line)" />
<text data-at="ar" data-fx="fade" x="930" y="542" font-weight="500">Auditor's Responsibilities for the Audit of</text>
<text data-at="ar" data-fx="fade" x="930" y="584" font-weight="500">the Financial Statements</text>
<rect data-at="ar" data-fx="fade" x="930" y="612" width="710" height="7" rx="3.5" fill="var(--line)" /><rect data-at="ar" data-fx="fade" x="930" y="630" width="610.6" height="7" rx="3.5" fill="var(--line)" />
</g>
```

Here's Grizzly's review report, and next to it, the kind of report that it would get from an audit. [ti] Start with the titles. Both of them have to say "independent," because the firm has to be independent to do either one. That's a big step up from a compilation. [sc] Then the review report tells the reader what a review is: mostly analytical procedures and questions, and substantially less in scope than an audit. So it doesn't give an opinion, and it says that out loud. [mg] Both reports say that the statements belong to management, [ar] and both say what the firm is responsible for. But look at where the answer is. An audit report opens with it. [last] A review report puts it at the very end.

## The two answers (words)

```screen
# One says what we think, and one says what we noticed
svg h=390
<g style="font-family:'Source Serif 4',serif;font-size:36px">
<rect x="0" y="0" width="790" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="890" y="0" width="790" height="380" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="40" y="70" font-weight="500" style="font-size:36px">The review</text>
<path class="gr" d="M40 102H750" />
<rect data-at="rv+0.3" data-fx="sweep" x="450.2" y="153.4" width="280.7" height="14.8" fill="var(--marker)" /><rect data-at="rv+0.3" data-fx="sweep" x="35" y="203.4" width="466.3" height="14.8" fill="var(--marker)" />
<text data-at="rv" data-fx="fade" x="40" y="166" style="font-size:36px">Based on our review, we are not aware of</text>
<text data-at="rv" data-fx="fade" x="40" y="216" style="font-size:36px">any material modifications that should be</text>
<text data-at="rv" data-fx="fade" x="40" y="266" style="font-size:36px">made to the accompanying financial</text>
<text data-at="rv" data-fx="fade" x="40" y="316" style="font-size:36px">statements...</text>
<text x="930" y="70" font-weight="500" style="font-size:36px">The audit</text>
<path class="gr" d="M930 102H1640" />
<rect data-at="op+0.3" data-fx="sweep" x="1276.4" y="203.4" width="338.9" height="14.8" fill="var(--marker)" /><rect data-at="op+0.3" data-fx="sweep" x="925" y="253.4" width="302.2" height="14.8" fill="var(--marker)" />
<text data-at="op" data-fx="fade" x="930" y="166" style="font-size:36px">In our opinion, the accompanying</text>
<text data-at="op" data-fx="fade" x="930" y="216" style="font-size:36px">financial statements present fairly, in all</text>
<text data-at="op" data-fx="fade" x="930" y="266" style="font-size:36px">material respects, the financial position</text>
<text data-at="op" data-fx="fade" x="930" y="316" style="font-size:36px">of Grizzly Inc...</text>
</g>
[left 50]
note @lim Limited assurance ;; Nothing stood out
[right]
note @rea Reasonable assurance ;; We tested, and here is what we found
```

Now read the two answers. [op] The audit says, in our opinion, the statements present fairly. That's a positive statement about the numbers. [rea] The firm has tested them, and it's telling you what it thinks. [rv] The review says, we are not aware of any material modifications that should be made. A modification is just a change. So in plain words, we don't know of any big change that these statements need. That's a statement about us, and what we noticed. [lim] We didn't do enough work to tell you that the numbers are right. We did enough to tell you that nothing stood out. That's limited assurance, and people also call it negative assurance. So the banker has the answer. It was the second one.

## The date (date)

```screen
# The report and the letter have the same date
timeline 0..3 pad=190
- @ye 0 December 31 ;; Year-end
- @pr 1 February 24 ;; Procedures done, and one question open
- @an 2 March 3 ;; Question answered, and letter signed
- @bk 3 March 10 ;; The bank gets the report
[left 50]
note @rl The representation letter ;; Management signs what it told us
[right]
note @dt Report dated ;; March 3
```

What date goes on it? [ye] Grizzly's year ended on December 31. [pr] By February 24, the firm has finished its procedures, but it's still waiting to hear about that big store. [an] It gets the answer on March 3. The same day, management signs a representation letter. [rl] Most of the evidence in a review is something that somebody said, and the letter puts it in writing, for every year in the report. [dt] So the report is dated March 3, too. That's when the firm finally has the evidence that it needs, and the date can't be any earlier. [bk] The bank doesn't get the report until March 10, and that doesn't change anything.

## When it goes wrong (wrong)

```screen
# A review never ends in a disclaimer
flow
- @f1 Could we finish the review? | @f1n No > No report at all | Yes
- @f2 Is something materially wrong? | @f2n No > Not aware of any changes | Yes
- @f3 Is it pervasive? | @f3n No > Qualified conclusion | Yes
- (end) @f4 Adverse conclusion
```

That was an easy one. What if it doesn't go so well? Ask three questions. [f1] First, could you finish? Say that the controller won't answer you, or that management won't sign the letter. In an audit, you might disclaim an opinion. A review doesn't have a disclaimer. [f1n] If you can't finish, you don't issue a report at all. The exam loves this one. [f2] Second, is something materially wrong, and management won't fix it? [f2n] If not, you've already seen the report. [f3] If there is, how far does it spread? [f3n] Material, but not pervasive, is a qualified conclusion. [f4] Material and pervasive is an adverse one: the statements are not in accordance with GAAP. And if even that wouldn't be enough to warn the reader, the firm withdraws.

## Except for (except)

```screen
# A qualified conclusion says "except for"
[left 54]
svg h=650
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="842" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="421" y="58" text-anchor="middle" font-weight="500">Independent Accountant's Review Report</text>
<path class="gr" d="M40 88H802" />
<rect x="40" y="124" width="762" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="142" width="655.3" height="7" rx="3.5" fill="var(--line)" />
<text data-at="bs" data-fx="fade" x="40" y="214" font-weight="500">Basis for Qualified Conclusion</text>
<text data-at="bs" data-fx="fade" x="40" y="264">...inventory cost consist of material, labor, and</text>
<text data-at="bs" data-fx="fade" x="40" y="306">overhead... is stated... at material and labor cost</text>
<text data-at="bs" data-fx="fade" x="40" y="348">only...</text>
<text data-at="qc" data-fx="fade" x="40" y="418" font-weight="500">Qualified Conclusion</text>
<rect data-at="ex" data-fx="sweep" x="353.8" y="456.8" width="397.2" height="13.1" fill="var(--marker)" /><rect data-at="ex" data-fx="sweep" x="35.5" y="498.8" width="265.9" height="13.1" fill="var(--marker)" />
<text data-at="qc" data-fx="fade" x="40" y="468">Based on our review, except for the effect of the</text>
<text data-at="qc" data-fx="fade" x="40" y="510">matter described in the Basis for Qualified</text>
<text data-at="qc" data-fx="fade" x="40" y="552">Conclusion paragraph, we are not aware of any</text>
<text data-at="qc" data-fx="fade" x="40" y="594">material modifications...</text>
</g>
[right]
table Grizzly's tents | In the cost?
- @m1 Material | <Yes
- @m2 Labor | <Yes
- @m3 Overhead | <Left out
```

Let's see one. Grizzly makes some of its own tents. [m1] It counts the material [m2] and the labor in their cost, [m3] but it leaves out the overhead. GAAP says that overhead belongs in there. Grizzly won't change it, and the firm decides that it's material, but not pervasive. [bs] So the report gets a new section, right before the conclusion, that says what's wrong. [qc] And the conclusion has a new name, [ex] and a few new words. Except for the effect of the matter described. It's the same move as a qualified opinion in an audit. The rest of the sentence stays just as it was.

## The whole review (recap)

```screen
# From the first question to the last sentence
recap
- @r1 The work | @r1 Ask, and compare
- @r2 The firm | @r2 Has to be independent
- @r3 Management | @r3 Signs a letter with the report's date
- @r4 The conclusion | @r4 "Not aware of," at the very end
- @r5 Can't finish? | @r5 No report
```

So here's the whole thing. [r1] In a review, you ask and you compare. [r2] The firm has to be independent, [r3] and management signs a letter that has the same date as the report. [r4] The conclusion comes last, and it says that you're not aware of anything that needs to change. [r5] And if you can't finish, there isn't any report.

## Your turn (question)

Now one from the book. Birch and Burrow has finished its review of Polar Inc. It didn't find any problems, and the letter is signed. Which sentence goes in the report? As you read each choice, ask yourself what kind of report you'd find it in. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Match the sentence to the engagement
[left 47]
table The sentence | Its report
- @x1 "Present fairly" | <Audit
- @x2 "Do not express..." | <Compilation
- @x3 "Not independent" | <Compilation
- (hl@ok+0.4) @ok "Not aware of" | <Review
[right]
answers
- @x1 The statements present fairly... ;; Positive, so it's an audit opinion
- @x2 We do not express... ;; A review does have a conclusion
- @ok We are not aware of any material modifications that should be made
- @x3 We were not required... ;; A review requires independence
```

Take them one at a time. [x1] "Present fairly" is positive. That's an audit opinion, and a review didn't do the work for it. [x2] No opinion, no conclusion, no assurance? You know that one. It's a compilation. A review does have a conclusion. [x3] And not being independent is something that you'd only read in a compilation report. A firm that isn't independent can't do a review at all. [ok] So it's the one that says, we're not aware of any material modifications.

## What's next (outro)

So the next time that you see "not aware of," you'll know what you're reading, and how much work is behind it. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll leave financial statements behind. A CPA can report on almost anything, as long as there's something to measure it against. [date] See you there.
