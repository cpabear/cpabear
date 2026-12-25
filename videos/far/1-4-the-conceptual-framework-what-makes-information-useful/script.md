---
number: 1.4
title: The conceptual framework: // what makes information useful
subtitle: Relevant, faithful, and never padded
bear: lantern
links: Conceptual Framework: the chapter and its practice questions
---

## Just to be safe (hook)

```screen
# Is it good to be careful?
doc Bear Co. ;; What customers owe that Bear won't collect
- @best Best estimate | $40,000
- @safe What the controller wants to record | $60,000
text @q "Let's put more, just to be safe."
```

Bear Co. sells kayaks to shops, and some of those shops won't pay. [best] Bear's best estimate of what it won't collect is $40,000. But its controller says, [q] let's put more, just to be safe, [safe] and records $60,000. It sounds careful. It even sounds honest. So why does it make Bear's statements worse? [title] In this video, you'll learn what makes financial information useful, and you'll see why padding a number makes it less so.

## The ideas behind the rules (what)

```screen
# The framework comes before the rules
table left | The Codification | The conceptual framework
- @r1 What it holds | The rules | The ideas behind the rules
- @r2 Who uses it | Companies | The FASB, to write the rules
- @r3 Is it GAAP? | @r3y **Yes** | @r3n **No**
--- @gap
# What if no rule covers it?
flow
- @g1 Does a rule cover this transaction? | Yes > Follow the rule
- @g2 Does a rule cover a similar one? | Yes > Start from that rule
- @g3 (end) Then look elsewhere, such as in the framework
```

The FASB writes accounting rules, and it keeps them all in one place, called the Codification. [r1] But where do the rules come from? Behind them is a set of ideas, the conceptual framework. You could call it the constitution of financial reporting. [r2] The FASB uses it to write new rules, and to keep them pointing in the same direction. [r3] Now, a favorite exam question: [r3y] is it GAAP? The Codification is. [r3n] The framework isn't. [gap] So what does a company do with something new, that no rule covers? [g1] First, it looks for a rule on that transaction. [g2] If there isn't one, it looks for a rule on something similar. [g3] Only then can it look elsewhere, and the framework is one of those places. It can help you think. But even then, it doesn't become GAAP.

## Useful to whom (who)

```screen
# The statements are for people who fund the company
buckets
- @in Written for
  - @in1 Investors
  - @in2 Lenders
  - @in2 Other creditors
- @out Not written for
  - @o1 Managers
  - @o2 Regulators
  - @o3 The public
--- @value
# They don't tell you what a company is worth
stack @eq max=5 Equity on Bear's balance sheet
- @eq gray 2 $2 million
stack @mk max=5 What investors pay for all of its shares
- @mk gray 2 $2 million
- @gap2 green 3 $3 million ;; Not an error
```

The framework starts with a question. Who is this information for? [in] It's for people who are deciding whether to put money into the company: [in1] investors, [in2] lenders, and other creditors, both the ones it has now and the ones it might have later. [out] Other people can read it too, [o1] such as managers, [o2] regulators, [o3] and the public. But it isn't written for them, and they turn up as wrong answers on the exam. There's also something that the statements don't try to do. [value] They don't tell you what the company is worth. [eq] Bear's balance sheet might show equity of $2 million, [mk] while investors would pay five million for all of its shares. [gap2] That gap isn't an error. Many assets are recorded at what they cost, and a good reputation isn't recorded at all. The statements help people estimate the value. They don't report it.

## The two that it must have (must)

```screen
# Useful information has to be both of these
tree
- @top Useful information
  - @rel Relevance ;; It can change a decision
    - @pr Predictive // value
    - @co Confirmatory // value
    - @ma Materiality
  - @fa Faithful representation ;; It shows what is there
    - @cp Complete
    - @ne Neutral
    - @fr Free from // error
--- @both
# One without the other isn't enough
table | Relevant | Faithful | Useful?
- @b1 The exact cost of Bear's paper clips | No | Yes | @b1n **No**
- @b2 A slanted estimate of its losses | Yes | No | @b2n **No**
- @b3 Its best estimate of its losses | Yes | Yes | @b3y [g:Yes]
```

So what makes information useful to those people? [top] There are two qualities that it has to have, and they're called fundamental. [rel] First, it has to be relevant. That means it could change somebody's decision. [pr] It might help them predict what comes next, [co] or confirm whether their last prediction was right, or both. [ma] And it has to be material, which means big enough to matter for this company. There's no set percentage. What's huge for a small shop may be nothing for a giant one. [fa] Second, it has to be a faithful representation. It shows what's really there. [cp] It's complete, so nothing important is left out. [ne] It's neutral, so nobody has slanted it. [fr] And it's free from error. That doesn't mean exact. An estimate can be free from error, as long as you call it an estimate, and you work it out properly. [both] Information needs both. [b1] You could report the cost of Bear's paper clips to the penny. [b1n] It's faithful, and nobody cares. [b2] A slanted estimate of its losses is about something that matters, [b2n] but you can't trust it. [b3] Bear's best estimate is relevant and faithful, [b3y] so it's useful.

## Why padding is a problem (padding)

```screen
# Padding moves income to a later year
columns h=360 $ max=140000
- (legend) gray Best estimate
- (legend) green Padded
- @y1 Year 1 income | 100000 | 80000
- @y2 Year 2 income | 100000 | 120000
note @bias Conservatism ;; Leaning low on purpose. It isn't in the framework.
--- @some
# A few single rules do lean low
table left The rule for | Bad news | Good news
- @e1 Inventory | Written down below cost | Never written up above cost
- @e2 Contingencies | A probable loss is recorded | A gain usually has to wait
small @e3 The FASB chose these, one at a time. They aren't a general permission.
```

Now back to the controller, who wanted $60,000 in place of 40. Say that Bear really earns $100,000 a year. [y1] The extra $20,000 of expense pulls Year 1 down to $80,000. Then the customers pay, just as Bear expected, and the extra turns out not to be needed. [y2] It comes back as income in Year 2, which now shows $120,000. Nothing changed at Bear, but it looks as if income grew by half. [bias] The old name for this habit is conservatism: when in doubt, pick the lower number. You may still see it in older books. But a slant toward bad news is still a slant, so it isn't neutral, and it isn't in the framework. [some] Be careful with one thing, though. A few single rules do lean that way. [e1] Inventory gets written down below its cost, and never written up above it. [e2] And a lawsuit that you'll probably lose gets recorded, if you can estimate the loss, while one that you'll probably win usually has to wait. [e3] The FASB chose those one at a time. They don't give a company permission to lean everywhere else.

## The four that make it better (better)

```screen
# Four more qualities make it better
svg h=290
<g data-at="c1"><g transform="translate(0 0)"><rect x="4" y="44" width="38" height="56" rx="4" style="fill:var(--line);stroke:var(--text);stroke-width:4" /><rect x="58" y="10" width="38" height="90" rx="4" style="fill:var(--line);stroke:var(--text);stroke-width:4" /></g><text x="0" y="172" font-weight="600">Comparability</text><text class="ax" x="0" y="220">With other companies,</text><text class="ax" x="0" y="266">and other years</text></g>
<g data-at="c2"><g transform="translate(437 0)"><circle cx="34" cy="55" r="32" style="fill:var(--line);stroke:var(--text);stroke-width:4" /><circle cx="76" cy="55" r="32" style="fill:none;stroke:var(--text);stroke-width:4;stroke-linejoin:round;stroke-linecap:round" /></g><text x="437" y="172" font-weight="600">Verifiability</text><text class="ax" x="437" y="220">Independent experts</text><text class="ax" x="437" y="266">could mostly agree</text></g>
<g data-at="c3"><g transform="translate(874 0)"><circle cx="50" cy="54" r="46" style="fill:var(--line);stroke:var(--text);stroke-width:4" /><path d="M50 26V54L70 66" style="fill:none;stroke:var(--text);stroke-width:4;stroke-linejoin:round;stroke-linecap:round" /></g><text x="874" y="172" font-weight="600">Timeliness</text><text class="ax" x="874" y="220">It comes before</text><text class="ax" x="874" y="266">the decision</text></g>
<g data-at="c4"><g transform="translate(1311 0)"><rect x="10" y="6" width="76" height="96" rx="8" style="fill:var(--line);stroke:var(--text);stroke-width:4" /><path d="M28 36H68M28 56H68M28 76H52" style="fill:none;stroke:var(--text);stroke-width:4;stroke-linejoin:round;stroke-linecap:round" /></g><text x="1311" y="172" font-weight="600">Understandability</text><text class="ax" x="1311" y="220">Clear and concise</text></g>
note @only Enhancing, not required ;; They can't rescue a number that isn't relevant and faithful.
--- @cons
# Consistent isn't the same as comparable
table left Inventory method | Year 1 | Year 2 | Year 3 |
- @k1 Bear Co. | FIFO | FIFO | FIFO | @k1c Consistent
- @k2 Grizzly Inc. | Average | Average | Average | @k2c Consistent
text @k3 But the two companies are ==@k3+0.8 harder to compare==.
small @cost Cost is a limit on all of this: the benefit should justify it.
```

Relevant and faithful are the two that information must have. Four more make good information better, and they're called enhancing. [c1] Comparable: you can set it beside another company, or another year. [c2] Verifiable: experts who don't know each other could look at it, and mostly agree. [c3] Timely: it gets there while it can still change the decision. [c4] And understandable: it's clear, and it doesn't waste words. [only] But none of these can rescue a number that isn't relevant and faithful. Watch out for a word that sounds like comparable. [cons] It's consistent. [k1] Bear uses FIFO for its inventory every single year. [k1c] That's consistent. [k2] Grizzly uses weighted average every year. [k2c] That's consistent, too. [k3] But when you put the two side by side, they're harder to compare. Comparability is the goal. Consistency is one way to help you get there. And one more thing sits on top of all this: [cost] cost. The benefit of a piece of information should justify what it takes to provide it. That's a limit on reporting, and not one of the qualities.

## Name the quality (quiz)

```screen
# Which quality is it?
table left What happens | Quality
- @q1 A note leaves out a big lawsuit | @a1! Not **complete**
- @q2 Two outside experts get nearly the same number | @a2! **Verifiable**
- @q3 The statements come out a year late | @a3! Not **timely**
- @q4 Actual losses show that last year's guess was close | @a4! **Confirmatory value**
```

Try to name the quality before I do. [q1] A note to the statements leaves out a big lawsuit. [pause 1.5] [a1] It isn't complete, so it isn't faithful. [q2] Two outside experts each work out an estimate, and they get nearly the same number. [pause 1] [a2] It's verifiable. [q3] The statements come out a year late. [pause 1] [a3] They aren't timely. [q4] And this year's actual losses show a lender that its guess last year was close. [pause 1] [a4] That's confirmatory value, which is part of being relevant.

## The whole thing on one screen (recap)

```screen
# What makes information useful
recap
- @r1 For whom? | @r1 Investors, lenders, other creditors
- @r2 It has to be relevant | @r2 Predictive, confirmatory, material
- @r3 It has to be faithful | @r3 Complete, neutral, free from error
- @r4 It's better if it is | @r4 Comparable, verifiable, // timely, understandable
- @r5 The limit | @r5 Worth its cost
```

Here's the framework on one screen. [r1] It's for the people who fund the company. [r2] The information has to be relevant, [r3] and it has to be faithful: complete, neutral, and free from error. [r4] Four more qualities make it better. [r5] And it has to be worth its cost. The framework guides the rules, but it isn't GAAP.

## Your turn (question)

Now you try one from the book. Kodiak Corp. has several acceptable estimates to choose from, and it has its own way of choosing. What's wrong with that? Be exact, because two of the answers come from the same branch of the tree. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The choice is slanted
[left 44]
table Is this the problem? |
- @t1 The estimate doesn't matter | @t1n No
- @t2 It's worked out or labeled wrong | @t2n No
- @t3 No expert would agree with it | @t3n No
- @t4 It's picked to reach a target | @t4y [g:Yes]
[right]
answers
- @ok Neutrality... ;; Picking to get a result is bias
- @w1 Predictive value... ;; It is still the right kind of information
- @w2 Freedom from error... ;; Each one is acceptable, and labeled honestly
- @w3 Verifiability... ;; It fails something more basic first
```

Go through what could be wrong. [t1] Does a warranty liability matter to investors? It does, [t1n] so relevance isn't the problem. [t2] Is the estimate wrong, or mislabeled? No. [t2n] Every one of them is acceptable, and the notes say that it's an estimate. [t3] Could independent experts support it? [t3n] They probably could. [t4] So look at how Kodiak picks. It takes whichever one reaches the bonus target. [t4y] That's bias, and information with bias in it isn't [ok] neutral. [w1] Predictive value is about the kind of information. [w2] Freedom from error is the close one. It's on the same branch, but there's no error here. There's a slant. [w3] And verifiability only makes good information better. This fails one of the two that it has to have.

## Where to go next (outro)

That's what makes information useful. [links] The full chapter is free on cpabear.com, along with practice questions, and it goes on to the elements and to measurement. [next] In the next video, we'll open two real income statements, from Apple and from Costco, and read them side by side. [date] See you there.
