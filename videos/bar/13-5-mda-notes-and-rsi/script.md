---
number: 13.5
title: The rest of the annual report: // MD&A, notes, and RSI
subtitle: What comes around the statements, and who stands behind it
bear: textbook
question: MCQ-BAR-00939
links: MD&A, notes, and RSI: the three chapters and their practice questions
---

## Which pages did the auditor check? (hook)

```screen
# How many of these pages does the opinion cover?
[left 48]
image banker 1:1 w=440
[right]
table Annual report | Polar County
- @a Pages | 180
- @b Opinion | Clean
- @c Pages it covers | @d! Fewer than half
```

A banker is reading Polar County's annual report before the bank buys the county's bonds. [a] It's 180 pages long. [b] The auditor's opinion is clean, so the banker relaxes. That means every page has been audited, right? [c] It doesn't. [d] The opinion covers fewer than half of them. The county explains things on other pages, and those pages matter, but the auditor never gave an opinion on them. [title] In this video, we'll take the report apart, and find out which pages are which.

## The parts, in order (order)

```screen
# The report always runs in the same order
svg h=210
<bar x="0" y="68" width="110" class="gray" data-at="let" />
<text x="0" y="40" data-at="let" data-fx="fade" font-weight="500">Letter</text>
<bar x="124" y="68" width="90" class="gray" data-at="aud" />
<text x="124" y="190" data-at="aud" data-fx="fade" font-weight="500">Auditor's report</text>
<bar x="228" y="68" width="170" class="dark" data-at="mda" />
<text x="228" y="40" data-at="mda" data-fx="fade" font-weight="500">MD&amp;A</text>
<bar x="412" y="68" width="270" class="green" data-at="sta" />
<text x="412" y="40" data-at="sta" data-fx="fade" font-weight="500">Statements</text>
<bar x="696" y="68" width="400" class="green" data-at="not" />
<text x="696" y="190" data-at="not" data-fx="fade" font-weight="500">Notes</text>
<bar x="1110" y="68" width="170" class="dark" data-at="rsi" />
<text x="1110" y="190" data-at="rsi" data-fx="fade" font-weight="500">Other RSI</text>
<bar x="1294" y="68" width="150" class="gray" data-at="com" />
<text x="1294" y="40" data-at="com" data-fx="fade" font-weight="500">Combining statements</text>
<bar x="1458" y="68" width="222" class="gray" data-at="stat" />
<text x="1458" y="190" data-at="stat" data-fx="fade" font-weight="500">Statistics</text>
[left 50]
note @g In green ;; The basic financial statements
[right]
note @k In black ;; Required supplementary information
image eoq-order-cycle 1:1 w=290
--- @work
# The auditor does something different with each part
[left 68]
table Part | What the auditor does
- @w1 Statements and notes | Gives an opinion
- @w2 MD&A and other RSI | Limited procedures, no opinion
- @w3 Combining statements | An opinion in relation to the statements, if hired to
- @w4 Letter and statistics | Reads them
[right]
image statehouse 1:1 w=360
```

Picture the report from the side, so you can see the edges of its pages. [let] It opens with a letter from the county's managers. That's the introductory section. [aud] Next is the auditor's report. [mda] Then there's {MD&A|M D and A}, management's discussion and analysis. [sta] Then come the statements, government-wide first, and then the funds, [not] and the notes right after them. [g] Those are the basic financial statements. The notes are part of them. [rsi] After the notes, there's more required supplementary information, or {RSI|R S I}. [k] So {MD&A|M D and A} is {RSI|R S I} too. It's just the only piece that comes before the statements. [com] Then there are combining statements, with a column for each small fund, [stat] and at the very end, ten years of statistics. [work] The auditor treats each part differently. [w1] The opinion covers the statements and the notes. [w2] For {RSI|R S I}, the auditor asks some questions and makes some comparisons, but gives no opinion. [w3] Combining statements can get an opinion of their own kind, if the county hires the auditor to give one. [w4] And the auditor just reads the letter and the statistics, to see that nothing in there disagrees with the statements.

## Management explains why (mda)

```screen
# MD&A has five sections, and it says why
svg h=140
<bar x="0" y="0" width="110" class="gray" />
<bar x="124" y="0" width="90" class="gray" />
<bar x="228" y="0" width="170" class="green" />
<text x="228" y="124" font-weight="500">MD&amp;A</text>
<bar x="412" y="0" width="270" class="gray" />
<bar x="696" y="0" width="400" class="gray" />
<bar x="1110" y="0" width="170" class="gray" />
<bar x="1294" y="0" width="150" class="gray" />
<bar x="1458" y="0" width="222" class="gray" />
list numbers
- @s1 Overview ;; What each statement shows
- @s2 Financial summary ;; This year next to last year
- @s3 Detailed analyses ;; ==@why Why it changed==
- @s4 Capital assets and debt ;; The big changes
- @s5 What is already known ;; An approved tax rate, ==@guess not a forecast==
```

Start with {MD&A|M D and A}. It's written by the county's managers, for people who aren't accountants. It has exactly five sections. [s1] The first says what each statement shows. [s2] The second puts this year next to last year, in short form. [s3] The third is the heart of it. It explains the changes, for the whole government, and for each major fund. [why] And it has to say why. "Property taxes went up 5%" isn't enough. "Property taxes went up 5% because a cannery opened" is. [s4] The fourth covers big changes in capital assets and long-term debt. [s5] The last one looks ahead, but only at what's already known, like a new tax rate that the council has approved. [guess] A guess about how fast the county will grow doesn't belong there.

## The notes (notes)

```screen
# The notes are part of the statements
svg h=140
<bar x="0" y="0" width="110" class="gray" />
<bar x="124" y="0" width="90" class="gray" />
<bar x="228" y="0" width="170" class="gray" />
<bar x="412" y="0" width="270" class="gray" />
<bar x="696" y="0" width="400" class="green" />
<text x="696" y="124" font-weight="500">Notes</text>
<bar x="1110" y="0" width="170" class="gray" />
<bar x="1294" y="0" width="150" class="gray" />
<bar x="1458" y="0" width="222" class="gray" />
[left 50]
note @n1 The first note ;; Which rules and choices the county used
[right]
note @n2 The longest ones ;; Capital assets and long-term debt
image city-bond 1:1 w=290
--- @roll
# The debt note shows the year, and what comes next
[left 58]
bridge h=400 $
- @b (start) July 1 | 40
- @i Borrowed | +5
- @d Paid | -3
- @e (total) June 30 | 42
[right]
list plain
- @one Due within one year ;; $3.2 million
- @five The next five years ;; One line for each
- @more After that ;; In five-year blocks
image bond 1:1 w=290
```

Next, the notes. [n1] The first one is almost always the accounting policies. Which organizations are in the report? How soon do taxes have to come in to count? What's the smallest purchase that goes on the books as a capital asset? [n2] Then there are the long ones, on capital assets and on long-term debt. [roll] Here's the county's debt note, in millions. [b] It starts with what the county owed, $40 million. [i] It adds what was borrowed, [d] takes off what was paid, [e] and ends at $42 million. [one] Then it says how much of that is due within one year, because that's what a lender wants to know. [five] After that, it lists the payments, principal and interest. Each of the next five years gets its own line, [more] and later years go in blocks of five.

## What comes after the notes (rsi)

```screen
# After the notes come three kinds of schedules
svg h=140
<bar x="0" y="0" width="110" class="gray" />
<bar x="124" y="0" width="90" class="gray" />
<bar x="228" y="0" width="170" class="gray" />
<bar x="412" y="0" width="270" class="gray" />
<bar x="696" y="0" width="400" class="gray" />
<bar x="1110" y="0" width="170" class="green" />
<text x="1110" y="124" font-weight="500">Other RSI</text>
<bar x="1294" y="0" width="150" class="gray" />
<bar x="1458" y="0" width="222" class="gray" />
list numbers
- @r1 Budget ;; Next to what happened, ==@old always RSI==
- @r2 Pensions and retiree health care ;; Ten years of history
- @r3 Roads that are not depreciated ;; What shape they are in
--- @ten
# Ten years, built one year at a time
[left 64]
blocks 10 ;; Year 1 | Year 10
- @y1 green 3
note @om If the county leaves RSI out ;; The auditor's report says so, and ==@om2 the opinion does not change==
[right]
image city-safety-hub 1:1 w=400
```

After the notes, {RSI|R S I} picks up again, with three kinds of schedules. [r1] The first compares the budget with what really happened, for the general fund, and for major special revenue funds that have a legal budget. [old] You may have read that a county can put this with the basic statements instead. It used to have that choice, and it doesn't anymore. And if the county missed its budget by a lot, the reason goes back here, too, not in {MD&A|M D and A}. [r2] The second kind is for pensions and retiree health care. [r3] And the third is for roads that the county keeps in good shape instead of depreciating them. [ten] The pension schedules go back ten years. [y1] But a county that's just starting doesn't have to rebuild the old years. It shows the ones that it has, and adds one each year. So what if the county forgets {RSI|R S I}, and leaves it out? [om] The auditor's report says that it's missing. [om2] But the opinion on the statements stays the same.

## Where does each one go? (try)

```screen
# Sort these four into the report
[left 62]
list numbers
- Property tax rates for ten years
- Why sales taxes fell this year
- A column for each small fund
- How the county counts its taxes
[right]
countdown
image courthouse 1:1 w=290
--- @done
# Each one has one place
[left 68]
table What it is | Where it goes
- @t1 Property tax rates for ten years | Statistical section
- @t2 Why sales taxes fell this year | MD&A
- @t3 A column for each small fund | Combining statements
- (hl@t4) @t4 How the county counts its taxes | Notes
[right]
image government 1:1 w=380
```

Your turn. Here are four pieces of the report. Say where each one goes. [stop] Stop the video here, and work it out. [pause 8] [done] [t1] Ten years of tax rates go in the statistical section, at the back. Don't mix that up with the ten years of pension numbers, which are {RSI|R S I}. [t2] Why sales taxes fell is {MD&A|M D and A}. If it says why, think of {MD&A|M D and A}. [t3] A column for each small fund is in the combining statements. [t4] And how the county counts its taxes is an accounting policy, so it's in the notes. That's the only one of the four that the opinion covers.

## The parts to keep (recap)

```screen
# Who stands behind each part?
recap
- @k1 Statements and notes | @k1b Opinion
- @k2 MD&A | @k2b RSI, before the statements
- @k3 Budget, pensions, and roads | @k3b RSI, after the notes
- @k4 Combining statements | @k4b Supplementary information
- @k5 Letter and statistics | @k5b Read, not audited
```

So here's the report, one more time. [k1] The statements and the notes [k1b] get the opinion. [k2] {MD&A|M D and A} [k2b] is {RSI|R S I}, and it comes before them. [k3] The schedules on the budget, pensions, and roads [k3b] are {RSI|R S I}, too, and they come after the notes. None of that gets an opinion. [k4] Combining statements [k4b] are supplementary information, but they aren't required. [k5] And the letter and the statistics [k5b] are read, but not audited.

## Which one is basic? (question)

Here's one from the book. It lists four things from a county's annual report, and you have to find the one that's part of the basic financial statements. All four are financial, and all four sound important. That isn't the test. Picture where each one sits. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The notes are always part of the basic statements
[left 44]
table It sits | Part
- @p1 After the notes | RSI
- @p2 After RSI | Supplementary
- @p3 With the statements | ==@p4 Basic==
[right]
answers
- @ok The note describing the county's pension plan
- @x1 The budgetary comparison schedule for the general fund ;; Always RSI now
- @x2 The combining statements for nonmajor governmental funds ;; Supplementary information
- @x3 The schedule of changes in the net pension liability ;; Ten years of RSI
```

[p1] Two of these come after the notes, so they're {RSI|R S I}. [x1] The budget schedule is one. A county used to be able to call it a basic statement, and that's why it's here to tempt you. [x3] The schedule of changes in the net pension liability is the other one. It's required, but required doesn't mean basic. [p2] After those come the combining statements, [x2] and they're supplementary information. [p3] That leaves the note about the pension plan. [p4] Notes are always part of the basic statements. [ok] So that's the answer. It's the same pension plan as in the schedule. The place is what makes the difference.

## Next (outro)

[links] The three chapters are free on cpabear.com, along with their practice questions. [next] In the next video, we'll draw a line around the city itself, and decide which outside boards belong in its report. [date] See you there.
