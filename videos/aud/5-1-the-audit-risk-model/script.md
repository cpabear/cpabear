---
number: 5.1
title: The audit risk model, // with numbers
subtitle: How much can you afford to miss?
bear: fishing
question: MCQ-AUD-00239
---

## How many boxes? (hook)

```screen
# You will not check everything, so how much is enough?
[left 50]
image boxes 4:3 ;; An auditor with a clipboard in a warehouse aisle, looking up at hundreds of identical boxes, with one small box open at their feet
[right]
table tight Polar Inc. |
- @inv The account | Inventory
- @ar Chance of being wrong | 4%
- @work Work that it takes | ?
```

Every auditor signs a report knowing that it might be wrong. [inv] Say you're auditing Polar's inventory. You can't check everything. So there's always some chance that there's a big mistake in there, and your report says that everything's fine. [ar] Let's say the most you'll accept is a 4% chance of that. [work] How much work does that take? How many of these boxes do you open? [title] There's a formula for it. In this video, we'll work it out with real numbers, and then we'll do it again, after Polar's controls let us down.

## Three things have to go wrong (chain)

```screen
# A wrong report needs three things to go wrong
svg h=400
<trail y="164" stops="c1 190, c2 640, c3 1090, c4 1520" />
<g data-at="c1"><icon name="pencil" x="190" y="66" size="60" /><text x="190" y="236" text-anchor="middle" font-weight="500">Inherent risk</text><text class="ax" x="190" y="284" text-anchor="middle">A mistake<tspan x="190" dy="44">gets in</tspan></text></g>
<g data-at="c2"><icon name="shield-check" x="640" y="66" size="60" /><text x="640" y="236" text-anchor="middle" font-weight="500">Control risk</text><text class="ax" x="640" y="284" text-anchor="middle">The controls<tspan x="640" dy="44">miss it</tspan></text></g>
<g data-at="c3"><icon name="search" x="1090" y="66" size="60" /><text x="1090" y="236" text-anchor="middle" font-weight="500">Detection risk</text><text class="ax" x="1090" y="284" text-anchor="middle">You<tspan x="1090" dy="44">miss it</tspan></text></g>
<g data-at="c4"><icon name="stamp" x="1520" y="66" size="60" /><text x="1520" y="236" text-anchor="middle" font-weight="500">Audit risk</text><text class="ax" x="1520" y="284" text-anchor="middle">The report<tspan x="1520" dy="44">is wrong</tspan></text></g>
text @eq Audit risk = inherent risk × control risk × detection risk
```

For a wrong report to go out, three things have to go wrong, one after another. [c1] First, a big mistake has to get into Polar's inventory number. How likely is that, before you even think about controls? That's called inherent risk. [c2] Next, Polar's own controls have to miss it. That's control risk. [c3] And then you have to miss it, too. That's detection risk. [c4] If all three happen, the wrong number goes out with your report on top of it. The chance of that is audit risk. [eq] And since all three have to happen, you multiply them.

## One hundred companies like Polar (hundred)

```screen
# Out of 100 companies just like Polar
bridge h=540
- @ir (start) Inherent risk: // 80% | 80
- @cr Polar's controls // catch half | -40
- @rmm (total) Reach // the auditor | 40
- @dr The auditor // catches | -36
- @ar (total) green Audit risk: // 4% | 4
```

Percentages are hard to picture, so let's count something. Imagine 100 companies that are all just like Polar. [ir] You've decided that inherent risk is 80%. So if nobody checked anything, 80 of them would end up with a big mistake in inventory. [cr] Now their controls get to work. You put control risk at 50%, so the controls catch half of those mistakes, and they miss the other half. [rmm] That leaves 40, and they're sitting there before you've opened one box. [dr] Now it's your turn. You catch 36 of them, [ar] and 4 get past you. That's 4 out of 100, and it's the 4% that we said we'd accept.

## Whose risk is it? (whose)

```screen
# Two of them are Polar's, and one is yours
table  | Whose is it? | What you do
- @i Inherent risk | @i1 Polar's | @as Assess it
- @c Control risk | @c1 Polar's | @as Assess it
- (hl@set) @d Detection risk | @d1 Yours | @set Set it
note @rmm Inherent risk × control risk = RMM ;; The risk of material misstatement, before the audit starts
```

Now look at whose risks these are. [i] Inherent risk [i1] is Polar's. [c] So is control risk. [c1] They'd both be there if nobody ever audited the company. [rmm] Multiply those two, and you get the risk of material misstatement. It's the chance that the number's wrong before you walk in the door. For Polar, that's 40%. [as] And all you can do about it is assess it. You look at each one on its own, first inherent risk, and then control risk. [d] But detection risk [d1] is yours. [set] It's the only one that you get to set, and you set it with the work that you do. So if a choice on the exam says that the auditor lowers inherent risk, it's wrong.

## Work it backward (solve)

```screen
# 40 mistakes reach you, and you can miss 4
stack max=40
- @catch gray 36 36 ;; You have to catch
- @miss green 4 4 ;; You can miss
text @form Audit risk ÷ (inherent risk × control risk) = detection risk
eq @n1 4% | ÷ | (80% × 50%) | @res! = 10%
```

On the exam, detection risk is usually the one that's missing, and you have to find it. So go back to our 100 companies. [catch] 40 mistakes get to you, and you have to catch most of them. [miss] But you can afford to miss 4. So what's your detection risk? [pause 1.5] It's 4 out of 40, or 10%. And that's the whole formula. [form] Take audit risk, and divide it by the risk of material misstatement. [n1] Here, that's 4%, divided by 80% times 50%, [res] and it comes to the same 10%. If you ever forget which way it goes, just count the mistakes.

## The controls let us down (fail)

```screen
# Then you test the controls
[left 50]
doc Count sheet ;; Aisle 12, December 31
- @f1 Item | Desk lamps
- @f2 First count | 240
- @f3 First counter | R. Moss
- (hl@blank) @f4 Second count | Blank
- (hl@blank) @f5 Second counter | Blank
[right]
table  | Plan | Now
- @c Control risk | 50% | @c1 100%
- @r RMM | 40% | @r1 80%
- @d Detection risk | 10% | @d1 ?
```

But that 50% was only a plan. You can't put control risk below 100% unless you test the controls. At Polar, two people are supposed to count every shelf. [f1] So you pull a count sheet. [f2] Here's the first count, [f3] and here's who did it. [f4] And the second count? [blank] There isn't one. [f5] You pull more sheets, and most of them look like this. So the control was there on paper, and people weren't doing it. [c] Now you can't rely on it, [c1] and control risk goes to the maximum, 100%. [r] What does that do to the risk of material misstatement? [r1] It goes from 40% to 80%. When the controls can't help you, it's the same as inherent risk. [d] So what happens [d1] to detection risk?

## The same 4%, a harder audit (again)

```screen
# Now all 80 of them reach you
bridge h=420
- @ir (start) Inherent risk: // 80% | 80
- @rmm (total) Reach // the auditor | 80
- @dr The auditor // has to catch | -76
- @ar (total) green Audit risk: // still 4% | 4
eq @div 4% ÷ (80% × 100%) | @res! = 5%
```

Let's count again. [ir] There are 80 mistakes. The controls don't catch any of them, [rmm] so this time, all 80 get to you. [ar] And you still can't miss more than 4. The 4% didn't move. That's your limit, whatever Polar does. [dr] So now you have to catch 76. [div] What's detection risk? [pause 1.5] It's 4 out of 80, [res] and that's 5%. A minute ago, it was 10%.

## Opposite directions (opposite)

```screen
# When their risk goes up, yours has to come down
columns h=400
- (legend) gray Risk of material misstatement
- (legend) green Detection risk
- @plan As planned | 40% | 10%
- @fail After the controls failed | 80% | 5%
text @low Low detection risk means lots of detecting
```

This is what most questions are really about. [plan] When the risk of material misstatement was 40%, you could live with a detection risk of 10%. [fail] When it doubled to 80%, yours had to be cut in half. They always move in opposite directions. And how do you get from 10% to 5%? You do more work, and better work, closer to year-end. [low] Now, here's where people slip. A question may leave out the numbers, and just say that detection risk is low. Low sounds easy. It isn't. Low detection risk means lots of detecting.

## Try the receivables (try)

```screen
# What is detection risk for the receivables?
[left 56]
table tight Polar's receivables |
- @t1 Audit risk | 3%
- @t2 Inherent risk | 60%
- @t3 Controls | They look good
- @t4 Tests of controls | None planned
[right]
countdown
--- @done
# No tests of controls means 100%
table  | How | Risk
- @w1 Control risk | <Not tested, so the maximum | 100%
- @w2 RMM | <60% × 100% | 60%
- (hl@w3+0.6) @w3 Detection risk | <3% ÷ 60% | 5%
```

Try one yourself. This is Polar's receivables. [t1] You'll accept an audit risk of 3%, [t2] and inherent risk is 60%. [t3] You've walked through the process, and the controls look good. [t4] But testing them would take longer than just doing more work on the balance, so you won't. What's detection risk? [stop] Stop the video here, and work it out. [pause 8] [done] The question never gave you control risk, but it told you what you need. [w1] You aren't testing the controls, so it's 100%. It doesn't matter how good they look. [w2] So the risk of material misstatement is the same as inherent risk, 60%. [w3] And 3% divided by 60% is 5%.

## Five things to remember (recap)

```screen
# Find their risk, and then divide
recap
- @r1 RMM | Inherent × control
- @r2 Detection risk | Audit risk ÷ RMM
- @r3 Controls that you do not test | Control risk is 100%
- @r4 Their risk goes up | Detection risk goes down
- @r5 Never zero | Control risk and detection risk
```

So here's how to do any of these. [r1] First, find their risk. Multiply inherent risk by control risk. [r2] Then divide audit risk by that, and you've got detection risk. [r3] If you don't test the controls, or you test them and they don't work, control risk is 100%. [r4] When their risk goes up, detection risk has to go down. [r5] And neither control risk nor detection risk is ever zero. Even good controls miss things, and so do good auditors.

## Your turn (question)

Here's one from the book. It's inventory again, but this time it's Bear Co.'s. There are five numbers in it, and you won't need all of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two of the five numbers don't matter
[left 56]
table  | How | Risk
- @a RMM | <50% × 40% | 20%
- @b Detection risk | <5% ÷ 20% | 25%
note @no Not in the formula ;; The $2,000,000 and the $60,000
[right]
answers
- @x1 1.0% ;; Multiplies all three
- @x2 10.0% ;; Leaves out control risk
- @x3 12.5% ;; Leaves out inherent risk
- @ok 25.0%
```

[a] Bear's risk of material misstatement is 50% times 40%, or 20%. [b] Then 5% divided by 20% is 25%. [ok] So the auditor can miss 1 mistake in 4, and still be inside the limit. [no] The inventory balance and performance materiality aren't in the formula. They're only there to see if you'll use them. [x1] If you got 1%, you multiplied all three risks. [x2] 10% divides by inherent risk alone, [x3] and 12.5% divides by control risk alone. You need both.

## Where to go next (outro)

So the next time you see this formula, count the mistakes. How many get to you, and how many can you miss? [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] We just took that 80% as given. In the next video, we'll look at where a number like that comes from, and we'll place five accounts on a scale from low to high. [date] See you there.
