---
number: 7.8
title: Review a partner's // basis schedule
subtitle: Two numbers on a K-1 can tell you if it is wrong
bear: lantern
links: Review Exercise: Basis Schedules, a simulation, and practice questions
---

## Two papers about one partner (hook)

```screen
# Do these two papers agree?
[left]
doc Schedule K-1 ;; Birch Partners, for Faye, 2026
- @h1 Ordinary income | $20,000
- @k2 Item K1, her share of the debt | $45,000
- @k3 Item L, her capital | $27,000
[right]
doc Draft basis schedule ;; Faye, 2026
- @h2 January 1 | $110,000
- This year's changes | (3,000)
- (hl@k1) @k1 December 31 | $107,000
```

Faye is one of four equal partners in Birch Partners, the tree farm. There are two papers about her on your desk. [h1] One is her Schedule K-1, and Birch prepared it. [h2] The other one is a draft of her basis, and somebody on your staff prepared that. [k1] The draft says that she ends 2026 with a basis of $107,000. You don't know yet if that's right. [k2] But there's one number here, [k3] and another one here, and together they can tell you in about ten seconds. [title] In this video, we'll use that test, find four mistakes, and see when the test is supposed to fail.

## The ten-second test (test)

```screen
# Capital plus debt should be her basis
[left 70]
table Faye, 2026 | January 1 | December 31
- @t1 Her capital, item L | $50,000 | @u1 $27,000
- @t2 Her share of the debt, item K1 | 60,000 | @u2 45,000
- (total) @t3 Her basis should be | $110,000 | @u3! $72,000
- @t4 The draft says | $110,000 | @u4! $107,000
text @t5! The draft is ==@t5+0.6 $35,000 too high==
[right]
image scorp-basis-waterfall 1:1 w=340
```

In REG, we built a partner's basis from what she puts in, her share of the income, and her share of the debt. On the K-1, the first two are in item L, and the debt's in item K1. So add them up. [t1] On January 1, she had $50,000 of capital, [t2] and $60,000 of debt. [t3] That's $110,000, [t4] and the draft says the same thing, so last year's fine. Now do December 31. [u1] $27,000, [u2] and $45,000. [pause 2] [u3] That's $72,000. [u4] The draft has $107,000. [t5] So it's $35,000 too high, and whatever went wrong is in this year's lines.

## Draw the lines (match)

```screen
# Draw a line from every K-1 item to the draft
svg h=540
<text x="0" y="40" font-weight="500">Faye's K-1</text><text x="1060" y="40" font-weight="500">The draft</text>
<path d="M0 66H620M1060 66H1680" stroke="var(--text)" stroke-width="2" />
<g data-at="m1"><text x="0" y="124">Box 1, income</text><text x="620" y="124" text-anchor="end">$20,000</text><text x="1060" y="124">Income</text><text x="1680" y="124" text-anchor="end">$20,000</text></g>
<g data-at="n1!" data-fx="fade"><path d="M660 110H1020" stroke="var(--text)" stroke-width="3" fill="none" /></g>
<g data-at="m2"><text x="0" y="204">Box 19, cash</text><text x="620" y="204" text-anchor="end">$25,000</text><text x="1060" y="204">Cash</text><text x="1680" y="204" text-anchor="end">(25,000)</text></g>
<g data-at="n2!" data-fx="fade"><path d="M660 190H1020" stroke="var(--text)" stroke-width="3" fill="none" /></g>
<g data-at="m3"><text x="0" y="284">Box 4a, her pay</text><text x="620" y="284" text-anchor="end">$18,000</text><text x="1060" y="284">Her pay</text><text x="1680" y="284" text-anchor="end">18,000</text></g>
<g data-at="n3!" data-fx="fade"><path d="M660 270H1020" stroke="var(--text)" stroke-width="3" fill="none" /></g>
<g data-at="m4"><text x="0" y="364">Box 19, a lot</text><text x="620" y="364" text-anchor="end">$10,000</text><text x="1060" y="364">A lot</text><text x="1680" y="364" text-anchor="end">(16,000)</text></g>
<g data-at="n4!" data-fx="fade"><path d="M660 350H1020" stroke="var(--green)" stroke-width="5" stroke-dasharray="14 12" fill="none" /></g>
<g data-at="m5"><text x="0" y="444">Box 13, charity</text><text x="620" y="444" text-anchor="end">$8,000</text></g>
<g data-at="n5!" data-fx="fade"><path d="M660 430H1020" stroke="var(--green)" stroke-width="5" stroke-dasharray="14 12" fill="none" /><text class="ax" x="1060" y="444">Nothing</text></g>
<g data-at="m6"><text x="0" y="524">Box 19, less debt</text><text x="620" y="524" text-anchor="end">$15,000</text></g>
<g data-at="n6!" data-fx="fade"><path d="M660 510H1020" stroke="var(--green)" stroke-width="5" stroke-dasharray="14 12" fill="none" /><text class="ax" x="1060" y="524">Nothing</text></g>
```

Here's how to find it. Take every item on the K-1, and draw a line to the draft. [m1] Her share of the income [n1] agrees. [m2] So does [n2] the cash. [m3] Birch pays her $18,000 to run the office, [n3] and that's on both sides, too. Keep an eye on that one. [m4] She got a small lot, [n4] but it's $10,000 here, and it's $16,000 there. [m5] Her share of a gift to charity is $8,000, [n5] and there's nothing across from it. [m6] And her share of the debt went down by $15,000. [n6] There's nothing there, either. So three lines don't work. But there are four mistakes.

## Her pay (pay)

```screen
# Her pay came out before anybody got a share
[left 68]
table Birch's income | Amount
- @p1 Before Faye's pay | $98,000
- @p2 Faye's pay | (18,000)
- (total) @p3 Shared by the four partners | $80,000
- @p4 Faye's quarter, in box 1 | $20,000
text @p5 Her pay is income on her return, but ==@p6 it is not in her basis==
[right]
image partnership-basis-stepup 1:1 w=360
```

The fourth one is the line that agreed. The $18,000 is a guaranteed payment. [p1] Birch made $98,000 before it paid her. [p2] It paid her $18,000 for her work, and it deducted that. [p3] So there was $80,000 to share, [p4] and her quarter of it is the $20,000 in box 1. Her pay's already been through there once. [p5] It's income on her tax return, and she'll owe tax on it, [p6] but it doesn't change her basis. The cash that she got for it doesn't, either. So take the $18,000 out. Two numbers can agree, and the line can still be wrong.

## The lot (lot)

```screen
# What did Faye take home?
[left 40]
image forest-lot 1:1 w=430
[right]
doc Birch's statement ;; Faye, 2026
- @o1 Cash | $25,000
- @o2 A lot, value | $16,000
- @o3 The lot, Birch's basis | $10,000
--- @l1
# The lot leaves at Birch's basis
[left 66]
stack max=16 A lot that is worth $16,000
- @l1 green 10 $10,000 ;; Birch's basis comes off hers
- @l2 (hatch) 6 $6,000 ;; Gain that nobody has reported yet
eq @l3! $16,000 - $10,000 | @l4! **= $6,000 too much**
text @l5 This mistake made her basis too low
[right]
image basis-two-way-tanks 1:1 w=370
```

Now the lot. [o1] Each partner got $25,000 in cash this year, [o2] and a small lot. Birch bought them years ago. Hers is worth $16,000, and the draft took all of that off. [o3] But Birch's basis was only $10,000. [l1] That's what comes off of hers. Why? [pause 2] [l2] The other $6,000 is a gain, and a partnership doesn't report a gain when it hands property to a partner. So that $6,000 never went into her basis, and it can't come out. [l3] The draft took off [l4] $6,000 too much. [l5] Notice that this mistake goes the other way. It makes her basis too low, so it's been hiding part of the other three.

## The debt (debt)

```screen
# Birch paid down its loan
[left 66]
stack max=240 January 1: Birch owes $240,000
- @d1 green 60 $60,000 ;; Faye
- @d1 gray 180 $180,000 ;; The other three
stack max=240 December 31: Birch owes $180,000
- @d2 green 45 $45,000 ;; Faye
- @d2 gray 135 $135,000 ;; The other three
text @d3 Her share fell by $15,000, and the tax law ==@d3+3 treats that as cash to her==
[right]
image one-van 1:1 w=370
--- @ch
# The gift is on a line of its own
[left 66]
doc Schedule K-1 ;; Birch Partners, for Faye, 2026
- Box 1, ordinary income | $20,000
- (hl@ch2) Box 13, gift to charity | $8,000
- Box 19, code D, less debt | $15,000
text @ch3 Her basis needs ==@ch3+0.6 more than box 1==
[right]
image gift-estate-vault 1:1 w=360
```

The next one is easy to miss, because nobody sent her any money. [d1] In January, Birch owed the bank $240,000, and her quarter was $60,000. [d2] Birch paid the loan down to $180,000, and now her quarter's $45,000. [d3] When a partner's share of the debt goes down, the tax law treats it like cash that she received. So her basis goes down by $15,000. On the K-1, it's in box 19, code D. [ch] And don't forget the gift to charity. [ch2] It isn't in box 1. It's on a line of its own, so it's easy to skip. But the money's gone, and her basis goes down by $8,000. [ch3] So don't stop at box 1.

## All four (fix)

```screen
# Four fixes explain all of the $35,000
bridge h=370 $
- @b0 (start) The draft | 107,000
- @b1 Her pay | -18,000
- @b2 The lot | +6,000
- @b3 Charity | -8,000
- @b4 Less debt | -15,000
- @b5 (total) Her basis | 72,000
text @b6 And she has no gain, because her $130,000 of basis is ==@b7 more than $40,000==
```

So put them together. [b0] The draft was at $107,000. [b1] Take out her pay, $18,000. [b2] Put back $6,000 for the lot. [b3] Take off $8,000 for the gift, [b4] and $15,000 for the debt. [b5] That's $72,000, and it's the number that we got from the K-1. You're done when the fixes explain the whole difference. If you'd stopped with $5,000 left over, there would still be something wrong. [b6] And there's no gain for Faye this year. She had $130,000 of basis with this year's income in it. [b7] The cash and the drop in the debt are only $40,000.

## Is the K-1 right? (kind)

```screen
# Read the loan, because the K-1 can be wrong
[left 68]
table Who would have to pay the bank? | Whose basis it is in
- @c1 No partner | Shared like profit
- @c2 Only one partner, who guaranteed it | All that partner's
- @c3 Nobody, but a partner is the lender | All the lender's
text @c4 A new loan can move the shares, even for the same amount
[right]
image partners 1:1 w=360
```

Now what if the K-1's wrong? The test won't catch that, so go one step further, and read the loan. [c1] At Birch, no partner has to pay if the farm fails, so they share the debt the way they share profit. [c2] If one partner guaranteed the loan, and she can't get that back from the others, it's all hers. [c3] And if a partner lent Birch the money, and nobody else has to pay it, it's all in the lender's basis. [c4] So when a loan's replaced with a different kind, the shares can move, even if Birch owes the same amount.

## When the test should fail (fail)

```screen
# Cole bought in, so his numbers do not match
[left 68]
table Cole, on the day he buys | Amount
- @f1 Item L, which was Faye's capital | $20,000
- @f2 Item K1, his share of the debt | 60,000
- (total) @f3 The test says | $80,000
- @f4 His real basis | ==@f4+0.6 $200,000==
[right]
image mailbox 1:1 w=360
--- @neg
# Capital can go below zero, and basis cannot
[left 70]
table A partner with no debt | Capital | Basis
- @n1 Before | $30,000 | $30,000
- @n2 Her share of a loss | (50,000) | @n2b (30,000)
- (total) @n3 After | ($20,000) | @n3b ==@n3b+0.6 $0==
text @n4 Taking out more than her basis does the same thing
[right]
image two-partners 1:1 w=340
```

Sometimes, the test fails, and nothing's wrong. Remember Cole, who bought 20% of Den Partners? [f1] His item L starts with Faye's old capital, $20,000. [f2] His share of the debt is $60,000. [f3] The test says $80,000, [f4] and his real basis is $200,000, because that's what he paid. So a partner who bought in or inherited won't match. [neg] The second reason is a big loss. [n1] Say that a partner has $30,000 of both, [n2] and her share of a loss is $50,000. Capital takes the whole loss. [n2b] Her basis takes only $30,000, and the rest waits. [n3] So capital ends below zero, [n3b] and basis stops there. [n4] And the third reason works the same way, when she takes out more than her basis. If it isn't one of those three, it's probably a mistake.

## The whole review (recap)

```screen
# How to review a partner's basis
[left 66]
recap
- @r1 Test it | @r1b Item L plus item K1
- @r2 Match every line | @r2b From the K-1 to the draft
- @r3 Question what agrees | @r3b Her pay is not basis
- @r4 Add up the fixes | @r4b They explain all of it
- @r5 Know when it can fail | @r5b Bought in, big loss, or big payout
[right]
image desk 1:1 w=360
```

So that's the review. [r1] Test it. [r1b] Item L plus item K1. [r2] Then match every line, [r2b] and go from the K-1 to the draft. [r3] Question the ones that agree, [r3b] because her pay isn't basis. [r4] Add up your fixes, [r4b] until they explain the whole difference. [r5] And know when it can fail, [r5b] for somebody who bought in, had a big loss, or took out a lot.

## One from the book (question)

Now one from the book, and it covers this whole unit. There are four pieces of land. Two of them go in, and two of them come out. Some belong to an S corporation, and some to a partnership. Only one of these entries is right. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which number goes with the land?
[left 47]
table Land | In | Out
- @a1 Partnership | Basis | @a2! Basis
- S corporation | Basis | @a2b! ==@ok Value==
text @a3 Only the S corporation has a gain
[right]
answers
- @ok Stock basis reduced by the FMV of ...
- @x1 Outside basis reduced by the FMV of ...
- @x2 Stock basis increased by the FMV of ...
- @x3 Outside basis increased by the FMV of ...
```

Start with the land that goes in. [a1] For both kinds of company, it goes in at the owner's basis, not the value. [x2] [x3] So the last two are out. Now the land that comes out. [a2] A partnership uses its own basis, like Birch did with Faye's lot, and it can't be more than the partner's basis. [x1] So the second one's wrong, too. [a2b] That leaves the S corporation. [a3] It has to report the gain when the land leaves, and that gain goes up into the owner's stock basis first. [ok] So the whole value comes back off.

## Where to go next (outro)

That's the end of unit 7. [links] There's a simulation on cpabear.com where a partner puts in a storage yard, shares a bank loan, and has a big loss in the first year. You work out how much of it his basis lets him use. It's free, and so are the chapter and its practice questions. [next] In the next video, we'll start on trusts. We'll meet everybody who's in one, and find out which of them gets the tax bill. [date] See you there.
