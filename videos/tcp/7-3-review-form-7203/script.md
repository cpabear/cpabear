---
number: 7.3
title: Review a shareholder's // Form 7203
subtitle: Every number is real, and the answer is wrong
bear: checklist
strip: The order | The lot | The fine | The loans
links: Review Exercise: Basis Schedules, and a simulation like this one
---

## A form that adds up (hook)

```screen
# Which of these numbers are wrong?
[left]
doc Draft, Part I ;; Seth's stock basis
- @a1 January 1 | $0
- Cash he put in | 20,000
- Gain on a lot | 15,000
- Loss | (35,000)
- Left for distributions | $0
- @a5 Distributions, all gain | $15,000
[right]
doc Draft, Part II ;; Seth's debt basis
- @b1 Note from Bruin | $30,000
- @b2 Bank loan, guaranteed | 40,000
- Loss | (15,000)
- @b4 December 31 | $55,000
```

This is on your desk this morning. Seth owns all of Bruin Corp., an S corporation, and somebody on your staff has worked out his basis for the year. [a1] There's his stock basis. [a5] Here's a gain on what Bruin paid out to him. [b1] And here's his debt basis, from a note [b2] and a bank loan. Bruin lost $50,000 this year, and this draft lets Seth deduct all of it. [b4] And it all adds up. Every number on it was copied from a real piece of paper. But the loss is off by $37,000. [title] In this video, you're the reviewer. We'll go back to those papers, and find five mistakes.

## Three checks (plan)

```screen
# Three checks for any basis schedule
[left 40]
image desk 1:1 w=430
[right]
list numbers
- @p1 Does each line match its paper?
- @p2 Are the lines in the right order?
- @p3 Does it start where last year ended?
--- @who
# This form belongs to the shareholder
[left 68]
table Attach it in a year when the owner | Seth, 2026
- @w1 Claims a loss from the company | @y1 Yes
- @w2 Gets a distribution that is not a dividend | @y2 Yes
- @w3 Sells any of the stock | No
- @w4 Is paid back on a loan to the company | @y4 No
[right]
image milk-dividend 1:1 w=360
```

In REG, we built a stock basis and a debt basis from nothing. Now somebody else built them, so you need a way to check. [p1] First, does each line match its paper? [p2] Second, are the lines in the right order? [p3] And third, does the year start where last year ended? That's the one that people forget. [who] This is Form 7203, and it belongs to the shareholder. Bruin doesn't file it, and Bruin doesn't track his basis for him. Seth attaches it to his own return in any year when he does one of these four things. [w1] He claims a loss from the company, [y1] and this year he does. [w2] He gets a distribution that isn't a dividend, [y2] and he did. [w3] He sells some of his stock. [w4] Or Bruin pays him back on a loan. [y4] In other years, he still has to keep track.

## The order (order)

```screen
strip 1
# Distributions come before losses
[left]
cap The draft's order
list numbers
- @d1 Income
- @d2 ==@bad Loss==
- @d3 Distributions
[right]
cap The form's order
list numbers
- @f1! Income
- @f2! Distributions
- @f3! Expenses that nobody can deduct
- @f4! Losses
[full]
text @room That leaves $35,000 of basis for the distributions
```

Start with the order, because it changes everything under it. The draft does [d1] income, [d2] then the loss, [d3] then distributions. So what's wrong with that? [pause 3] [bad] The loss is too early. [f1] Income goes first. [f2] Then distributions. [f3] Then expenses that nobody can deduct, like a fine. [f4] And losses go last. It's a good order for Seth. In the draft, the loss used up all of his basis, so the money that came out looked like a gain. Put the distributions first, [room] and there's $35,000 of basis waiting for them. So that gain may not be real. And Bruin has always been an S corporation, so there are no old earnings that could make this a dividend.

## The lot (lot)

```screen
strip done 1 @lot First, distributions
# A lot leaves at what it is worth
[left]
doc Bruin's statement ;; What Seth received
- @s1 Cash | $5,000
- @s2 (hl@s2b) A lot, value | $25,000
- @s3 The lot, Bruin's basis | $10,000
- @why Bruin's gain | $15,000
[right]
table Distributions | Draft | Corrected
- @t1 Cash | $5,000 | $5,000
- @t2 The lot | 10,000 | @t2b! 25,000
- (total) @t3 Total | $15,000 | @t3b! ==@t3b+0.5 $30,000==
```

[lot] Next, what did Seth receive? The draft says $15,000. So pull the statement that came with his K-1. [s1] He got $5,000 in cash, [s2] and he got a lot that Bruin used to own. The lot's worth $25,000, [s3] and Bruin's basis in it was $10,000. [t1] [t2] The draft used the $10,000. [s2b] For an S corporation, it's the value that comes off. [t2b] And you can see why. When the lot left, [why] Bruin had a gain of $15,000, and that gain has already gone up into Seth's basis. If you take only $10,000 back out, he keeps basis for land that he's already got. [t3] So distributions are [t3b] $30,000, and they still fit under $35,000. That means the gain on the draft is gone.

## The fine (fine)

```screen
strip done 2 @fine $30,000
# The fine still uses up basis
[left 68]
table Stock basis, in the right order | Amount
- @u1 $0 from last year, plus cash he put in | $20,000
- @u2 Gain on the lot | 15,000
- @u3 Distributions | (30,000)
- (hl@u4b) @u4! Fine paid to the city | (2,000)
- (total) @u5! Left for the loss | $3,000
text @dn Start from the K-1, and look for what is missing
[right]
image scorp-basis-waterfall 1:1 w=360
```

[fine] Now build it again, in the right order. [u1] Last year's form ended at zero, so the start is right. Then Seth put in $20,000 of cash, and the bank has a record of it. [u2] Add the $15,000 gain. [u3] Take out the $30,000. There's $5,000 left for the loss, right? Look at the K-1 once more. In box 16, there's a $2,000 fine from the city, and it isn't on the draft anywhere. [u4] Maybe somebody thought that it doesn't matter, because nobody can deduct a fine. [u4b] But the money's gone, so the basis goes, too. [u5] That leaves $3,000. An item that's missing is harder to see than one that's wrong. So don't just check the draft against the K-1. [dn] Go down the K-1, and check it against the draft.

## His own note (note)

```screen
strip done 3 @loans ($2,000)
# Does Seth have $30,000 of debt basis?
[left 66]
stack max=30 The note: Bruin owes Seth $30,000
- @full gray 30 $30,000 ;; What the draft starts with
[right]
image basis-two-way-tanks 1:1 w=370
--- @n0
# Last year's loss already used most of the note
[left 66]
stack max=30 The note: Bruin owes Seth $30,000
- @n1! (hatch) 20 $20,000 ;; Used by last year's loss
- @n2! green 10 $10,000 ;; Debt basis on January 1
note @n3 Two papers for one loan ;; The note says what Bruin owes. Last year's Form 7203 says what basis is left.
[right]
image shareholders 1:1 w=370
```

[loans] Now go to the loans. Two years ago, Seth lent Bruin $30,000 of his own money, and there's a written note. [full] The draft starts with all $30,000, because that's what the note says. So why is that wrong? [pause 3] That's the third check. [n0] Look at how last year ended. [n1] Last year's loss was bigger than his stock basis, so it used $20,000 of his debt basis, too. [n2] He has $10,000 left. Bruin still owes him the full $30,000. That didn't change. [n3] So you need two papers for this one line. If you start again at $30,000, he deducts the same $20,000 twice.

## The bank's loan (bank)

```screen
strip 4
# Who does Bruin owe?
svg h=390
<g data-at="k1" data-fx="fade"><icon name="landmark" x="150" y="66" size="84" /><text x="150" y="230" text-anchor="middle" font-weight="500">Bank</text></g>
<g data-at="k1" data-fx="fade"><icon name="factory" x="840" y="66" size="84" /><text x="840" y="230" text-anchor="middle" font-weight="500">Bruin Corp.</text></g>
<g data-at="k3" data-fx="fade"><icon name="user" x="1530" y="66" size="84" /><text x="1530" y="230" text-anchor="middle" font-weight="500">Seth</text></g>
<road y="108" from="250" to="740" around="495" data-at="k2" />
<g data-at="k2+0.4" data-fx="fade"><icon name="banknote" x="495" y="76" size="64" /></g><g data-at="k2+0.4"><text x="495" y="230" text-anchor="middle" style="font-size:36px;fill:var(--quiet)">$40,000 loan</text></g>
<road y="108" from="1430" to="940" around="1185" data-at="k4" class="green" />
<g data-at="k4+0.4" data-fx="fade"><icon name="banknote" x="1185" y="76" size="64" /></g><g data-at="k4+0.4"><text x="1185" y="230" text-anchor="middle" style="font-size:36px;fill:var(--quiet)">$30,000 loan</text></g>
<g data-at="k5"><text x="495" y="326" text-anchor="middle">No basis for Seth</text></g>
<g data-at="k6"><text x="1185" y="326" text-anchor="middle" font-weight="500">Debt basis</text></g>
text @k7 A guarantee counts only when he pays the bank
```

One more line. The draft has another $40,000 of debt basis, from a bank loan. [k1] So read the loan agreement, and ask one question. Who does Bruin owe? [k2] The bank lent the money to Bruin, so Bruin owes the bank. [k3] Seth only signed a guarantee. [k4] The note's different. There, he handed over his own money, and Bruin owes him. [k5] So the bank's loan gives him nothing, [k6] and the note's the only one that counts. [k7] If Bruin stopped paying, and Seth had to pay the bank, he'd get basis for what he paid. That hasn't happened, so take out the whole $40,000.

## Put it back together (fixed)

```screen
strip done 4 @fix $10,000
# How much of the $50,000 loss is his this year?
[left 66]
eq @l1! $3,000 of stock | @l2! + $10,000 of debt | @l2b! **= $13,000**
stack max=50 Bruin's loss, $50,000
- @l2b! green 13 $13,000 ;; Allowed by basis
- @l3! (hatch) 37 $37,000 ;; No basis left, so it waits
[right]
image partnership-basis-stepup 1:1 w=370
--- @ret
# What changes on Seth's return
[left 70]
table 2026 | Draft | Corrected
- @r1 Loss allowed by basis | $50,000 | @r1b! $13,000
- @r2 Gain on distributions | 15,000 | @r2b! 0
- @r3 Loss carried to 2027 | 0 | @r3b! 37,000
- @r4 Debt basis, December 31 | 55,000 | @r4b! ==@r4b+0.5 0==
[right]
image one-van 1:1 w=340
--- @r5
# Leave this in the file for next year
[left 66]
stack max=30 The note on December 31: Bruin owes Seth $30,000
- @r5 (hatch) 30 $30,000 ;; No basis left in it
text @r6 If Bruin pays him now, ==@r6+2 every dollar is a gain==
[right]
image mailbox 1:1 w=370
```

[fix] So how much of the loss does Seth get? [l1] $3,000 against his stock, [l2] and $10,000 against the note. [l2b] That's $13,000. [l3] The other $37,000 waits until he has basis again. [ret] A review isn't done until you've followed it to the tax return. [r1] The loss goes from $50,000 [r1b] to $13,000, and it still has to get past the at-risk and passive rules. [r2] The gain on his distributions [r2b] goes away. [r3] There's a carryforward [r3b] that the draft never had. [r4] And his debt basis ends the year [r4b] at zero. Nothing's left of that $55,000. [r5] So leave a note in the file. Bruin still owes him $30,000, and he has no basis in it. [r6] If Bruin pays him back before new income restores that basis, every dollar's a gain.

## The whole review (recap)

```screen
# What a reviewer asks
[left 66]
recap
- @q1 Are distributions before the loss? | @q1b The loss comes after them
- @q2 Is property at its value? | @q2b Not at the company's basis
- @q3 Is every K-1 item here? | @q3b Even the ones nobody can deduct
- @q4 Is last year's ending the start? | @q4b For stock, and for each loan
- @q5 Who does the company owe? | @q5b Only the owner's own loan counts
[right]
image farmland 1:1 w=360
```

So here are your five questions. [q1] Are the distributions in front of the loss? [q1b] The loss comes after them. [q2] Is the property at its value, [q2b] and not at the company's basis? [q3] Is every item on the K-1 here, [q3b] even the ones that nobody can deduct? [q4] Does it start where last year ended? [q4b] Check the stock, and check each loan. [q5] And who does the company owe? [q5b] Only a loan from the owner counts.

## One from the book (question)

Now one from the book. There's no math in it at all. A reviewer is matching each line of a Form 7203 to a piece of paper, and most of them can come from the K-1. One of them can't. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A K-1 cannot prove debt basis
[left 54]
table On the K-1 | Box
- @a1 Tax-exempt interest | 16, code A
- @a2 Nondeductible expenses | 16, code C
- @a3 Distributions | 16, code D
text @a4 For the loan, ==@a4+1 see the note==
[right]
answers
- @x1 Tax-exempt interest that ...
- @x2 Nondeductible expenses that ...
- @x3 Nondividend distributions that ...
- @ok Debt basis from the loan Kim made to Cub
```

A K-1 reports what the company passed through to its owner. [a1] [x1] So tax-exempt interest is on there. It's in box 16. [a2] [x2] Nondeductible expenses are right next to it. [a3] [x3] And so are the distributions. But a loan isn't a share of anything. It's a deal between Kim and the company. The most that a K-1 can tell you is what the company owes her, and not how much basis she has left. [ok] The line that needs another paper is her debt basis. [a4] You'd want the note, something from her bank to show that the money was hers, and last year's form.

## Where to go next (outro)

Seth's draft added up, and it was still wrong in five places. [links] There's a simulation on cpabear.com where you review a draft just like this one, over two years, and the company pays back part of the note. It's free, and so are the chapter and its practice questions. [next] In the next video, we'll go back to partnerships. A partner takes home some cash and a piece of land, and she may not owe any tax at all. [date] See you there.
