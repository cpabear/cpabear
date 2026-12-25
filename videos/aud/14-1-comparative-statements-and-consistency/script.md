---
number: 14.1
title: Two years, one report: // comparatives and consistency
subtitle: What to add when the two columns don't match
bear: books
question: MCQ-AUD-01058
---

## Did it really grow? (hook)

```screen
# Did Polar grow, or did it change the ruler?
[left 44]
image height 4:3 ;; A father marking a boy's height in pencil on a door frame, while the boy stands on a thick book and grins
[right]
columns h=430 $
- @y1 Year 1 | 500,000
- @y2 Year 2 | 620,000
```

Polar Inc. makes winter coats. [y1] Last year it earned $500,000. [y2] This year, it earned $620,000. So a banker looks at the two columns, and sees 24% growth. But Polar changed something this year. It used to charge all of its warehouse costs to expense. Now it puts some of them into inventory. That one change added $100,000. So did Polar grow, or did it only change the ruler? [title] In this video, we'll look at two years side by side, and at the three things that can come between them. Something changed, something was wrong, or somebody else did the audit. By the end, you'll know what to add to the report for each.

## Use one ruler (ruler)

```screen
# With one ruler, the growth almost disappears
[left 66]
columns h=460 $
- (legend) gray Old method
- (legend) green New method
- @o1 Year 1 | 500,000 | 600,000
- @n1 Year 2 | 520,000 | 620,000
[right]
note @retro Retrospective ;; Apply it to ==@retro+0.8 every year shown==
note @pros Prospective ;; Only from now on
```

Let's use the same ruler for both years. On the old method, Polar earned [o1] $500,000, [n1] and then $520,000. On the new one, it's $600,000, and then $620,000. Either way, it grew by $20,000, and that's all. That's why, for most changes in principle, GAAP says to go back and [retro] apply the new method to every year that's on the page. That's called retrospective. [pros] A change from now on is called prospective, and for a change in principle, it's the exception. So now the two columns agree. But Year 1 isn't the number that the banker saw last year. Somebody has to say so.

## Which changes count? (kinds)

```screen
# Two kinds of change need a paragraph
table What changed | Example at Polar | In our report
- @p A principle | Warehouse costs go into inventory | A paragraph
- @e An error, corrected | Year 1 sales were too high | A paragraph
- @s An estimate | Sewing machines last 8 years, not 5 | Nothing
- @c Where a line goes | Shipping moves to cost of sales | Usually nothing
note @trap! The depreciation method ;; Polar treats it as an estimate, but we report it as a principle
```

That's our job, if the effect is material. But not every change needs it. [p] A change in principle does. That's one good method for another good method. [e] A corrected error does, too. And watch for this one. If the old method was never allowed under GAAP, that's an error, even if somebody calls it a change in method. [s] A change in estimate needs nothing. If the machines will last longer than we thought, nobody was measuring differently. [c] And if a line just moves, in both years, that usually needs nothing, either. [trap] The strange one is a new depreciation method. The company accounts for it from now on, like an estimate. But in our report, it counts as a change in principle.

## Who says it's better? (prefer)

```screen
# Management has to say why the new method is better
[left 50]
note @vol Polar chose to change ;; Management justifies it as preferable
[right]
note @req A new standard made it change ;; The standard setter already decided
[full]
list numbers
- @t1 Is the new method allowed under GAAP?
- @t2 Did Polar account for the change correctly?
- @t3 If it was a choice, did management justify it?
- @t4 Do the notes explain it?
```

Nobody made Polar change. [vol] So management has to show that the new method is preferable, that it tells readers more than the old one did. That's their job, not ours. We don't have to like the new method better. We just decide if their reason holds up. [req] When a new standard forces the change, nobody has to justify it, since the standard setter already has. Then we check the change itself. [t1] Is the new method allowed? [t2] Was the change made correctly? [t3] Did they justify it? [t4] And do the notes explain it? If one of those is a no, and it's material, we need more than a paragraph. The opinion is qualified or adverse.

## The paragraph (para)

```screen
# It is an emphasis of matter
svg h=250
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="1680" height="236" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="em+0.4" data-fx="sweep" x="51.5" y="61.4" width="335" height="14.7" fill="var(--marker)" />
<rect data-at="pt+0.2" data-fx="sweep" x="51.5" y="125.4" width="827.1" height="14.7" fill="var(--marker)" />
<rect data-at="nm+0.4" data-fx="sweep" x="635.8" y="181.4" width="925.8" height="14.7" fill="var(--marker)" />
<text x="56" y="74" font-weight="500" style="font-size:36px">Emphasis of Matter</text>
<text x="56" y="138" style="font-size:36px">As discussed in Note 4 to the financial statements, in Year 2 the Company changed its method</text>
<text x="56" y="194" style="font-size:36px">of accounting for warehouse costs. Our opinion is not modified with respect to this matter.</text>
</g>
table tight The change was applied to | The paragraph stays
- @r1 Every year shown | Only in the year of the change
- @r2 New years only | Until all the years shown use the new method
```

If they're all yes, we add this. [em] You've seen this one before. It's an emphasis of matter, since the change is in the notes. [pt] It points to the note, [nm] and it says that the opinion isn't modified. For a public company, it's called an explanatory paragraph. How long does it stay? [r1] If Polar went back and changed every year, it's there once, in the year of the change. [r2] If it didn't go back, as with the depreciation method, the columns don't match yet. So we keep the paragraph until every year on the page uses the new method.

## The same auditor (same)

```screen
# We audited both years, so we give both opinions
table  | Year 1 | Year 2
- @w Audited by | Us | Us
- @o Our opinion | Clean, updated today | Clean
- @x If Year 1 changed | It was qualified last year | 
[full]
note @om! Then we add an other-matter paragraph ;; The old opinion, its date, and why it is different now
```

Next, look at who did the audit. [w] If it was us, both times, then one report covers both years. [o] And we don't just repeat what we said last year. We update it. We ask if anything that we learned this year changes our mind about Year 1. Usually, nothing does. [x] But say that last year's opinion was qualified, and Polar has now fixed the problem in the Year 1 statements. Now Year 1 is clean. [om] That's a different opinion from the one that readers have. So on top of the emphasis of matter for the correction, we add an other-matter paragraph, with the date and type of the old opinion, and why it changed.

## A different auditor (pred)

```screen
# Another firm audited Year 1
[left 50]
note @re Their report is issued again ;; Both reports are on the page
list
- @l1 Polar asks them, not us
- @l2 They read and compare the statements
- @l3 They get letters from Polar and from us
[right]
note @no Their report is not issued again ;; We add an ==@no+1 other-matter== paragraph
list
- @m1 Another auditor did it ;; Usually without the name
- @m2 The date and the opinion ;; And the reasons, if it was modified
```

What if another firm audited Year 1? There are two ways to go. [re] The first is that they issue their report again, beside ours. [l1] Polar has to ask for that. We don't. [l2] Before they agree, they read this year's statements, and compare them with the ones that they audited. [l3] And they get a letter from Polar, and one from us, saying if we found anything that would change Year 1. [no] The second way is that they don't issue it again. Then we have to tell readers. [m1] We say that another auditor did Year 1, but we usually don't give the name. [m2] We give the date, the type of opinion, and if it wasn't clean, the reason.

## Where the year begins (open)

```screen
# You can't trust the end if you can't trust the start
bridge h=400 $
- @b0 (start) Opening inventory | 300,000
- @b1 Purchases | +900,000
- @b2 Closing inventory | -250,000
- @b3 (total) Cost of sales | 950,000
[left 50]
note @inc Income and cash flows ;; Qualified, or a disclaimer
[right]
note @bs The Year 2 balance sheet ;; It can still be clean
```

There's one more thing about a first audit. Year 2 starts where Year 1 ended. [b0] Polar's opening inventory is $300,000, and we weren't there to count it. [b1] Add the purchases, [b2] take away what's left at the end, [b3] and you have cost of sales. If the first number is wrong, so is the last one. So we need evidence for the opening balances, and the other firm's working papers are a good place to start. [inc] If we can't get it, we can't give a clean opinion on income and cash flows. [bs] But we did count the closing inventory. So the balance sheet can still be clean.

## What would you add? (try)

```screen
# What would you add to the report?
[left 66]
table tight  | At Polar, a nonissuer, and all of them material
- @s1 1 | It adopts a new accounting standard
- @s2 2 | It expects its trucks to last longer
- @s3 3 | It corrects an error in Year 1
- @s4 4 | Another firm audited Year 1, and won't issue its report again
[right]
countdown
--- @back
# Ask what came between the two years
table  | What it is | What we add
- @a1 New standard | @b1 New principle | @c1 Emphasis of matter
- @a2 Longer life | @b2 New estimate | @c2 Nothing
- @a3 Corrected error | @b3 Old statements were wrong | @c3 Emphasis of matter
- @a4 Another firm | @b4 Not in the statements | @c4 Other matter
```

Now you try. These are all at Polar, and they're all material. [s1] It adopts a new accounting standard. [s2] It decides that its trucks will last longer. [s3] It corrects an error in Year 1. [s4] And another firm audited Year 1, and won't issue its report again. What would you add for each one? [stop] Stop the video here, and work it out. [pause 8] [back] [a1] A new standard [b1] is a new principle, [c1] so it's an emphasis of matter. [a2] The trucks [b2] are an estimate. [c2] Add nothing. [a3] The error [b3] means that the old statements were wrong. [c3] That's an emphasis of matter. [a4] And the other firm [b4] isn't in the statements at all, [c4] so it's an other matter.

## Both columns (recap)

```screen
# When two years are on the page
recap
- @k1 A new principle, or an error | Emphasis of matter
- @k2 A new estimate | Nothing
- @k3 A change by choice | Management justifies it
- @k4 A different opinion on last year | Other matter
- @k5 A different auditor last year | Other matter, or their own report
```

So here's what to do with two years. [k1] A new principle or a corrected error gets an emphasis of matter. [k2] A new estimate gets nothing. [k3] If the company chose to change, management has to justify it. [k4] If our opinion on last year is different now, that's an other matter. [k5] And if somebody else audited last year, it's an other matter, or their own report.

## Your turn (question)

Now one from the chapter. This time it's Bear Co., and it changes its inventory method. Ask yourself first if it had to change, or if it wanted to. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear chose to change
answers
- @ok Management has justified... ;; Bear chose it, so Bear explains it
- @x1 A new FASB standard... ;; That is the other kind of change
- @x2 The auditor itself... ;; We judge the reason, not the method
- @x3 Bear applies... ;; Most changes go back to earlier years
```

The word that matters is "voluntarily." [x1] So no new standard is making Bear do this. If one were, Bear wouldn't have to justify anything. [ok] Since it's a choice, management has to show that the new method is preferable. That's the answer. [x2] We don't have to prefer it ourselves. We decide if their reason holds up. [x3] And doing it only from Year 2 on would leave two rulers on one page. Bear has to go back and change the earlier years. The question also says that net income goes down. Don't let that bother you. A method doesn't have to raise income to be preferable.

## Where to go next (outro)

So find out what came between the two years, and you'll know what to add. [links] The full chapter is free on cpabear.com, along with practice questions on all of it. [next] In the next video, we'll turn the page. An annual report is mostly things that aren't financial statements, and you'll see what we have to do with each of them. [date] See you there.
