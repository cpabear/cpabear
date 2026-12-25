---
number: 13.5
title: Lending to your own // S corporation: debt basis
subtitle: Who does the company owe?
bear: piggy
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Two ways to get $20,000 (hook)

```screen
# Which loan helps Ruby with her taxes?
svg h=520
<g data-at="a1"><icon name="landmark" x="100" y="32" size="76" /><text x="100" y="164" text-anchor="middle" font-weight="500">Bank</text></g>
<road y="70" from="190" to="1490" data-at="a2" />
<g data-at="a2"><icon name="building-2" x="1580" y="32" size="76" /><text x="1580" y="164" text-anchor="middle" font-weight="500">Koala</text></g>
<g data-at="a3"><text class="ax" x="840" y="164" text-anchor="middle">Ruby guarantees the loan</text></g>
<g data-at="b1"><icon name="landmark" x="100" y="312" size="76" /><text x="100" y="444" text-anchor="middle" font-weight="500">Bank</text></g>
<road y="350" from="190" to="1490" around="840" data-at="b1+0.4" />
<g data-at="b2"><icon name="user-round" x="840" y="312" size="76" /><text x="840" y="444" text-anchor="middle" font-weight="500">Ruby</text></g>
<g data-at="b3"><icon name="building-2" x="1580" y="312" size="76" /><text x="1580" y="444" text-anchor="middle" font-weight="500">Koala</text></g>
text @same She pays either way, if Koala can't
```

Koala Inc. needs $20,000 for a new climbing wall. It's an S corporation, and by now, Ruby owns all of it. There are two ways to do this. [a1] The bank can lend the money [a2] to Koala. [a3] But it wants Ruby to sign a guarantee, so if Koala can't pay, she will. [b1] Or the bank can lend the money [b2] to Ruby, [b3] and she lends it to Koala. [same] It's the same bank, the same $20,000, and if things go badly, Ruby pays either way. But next year, Koala is going to lose money. One of these loans will let Ruby deduct more of that loss, and the other one won't help her at all. Which one? [title] In this video, you'll see why, and what happens when Koala pays her back.

## Who does it owe? (owe)

```screen
# Debt basis is what the company owes to you
table tight A loan to Koala | Koala owes | Her basis
- @l1 From the bank, with her guarantee | The bank | @l1b $0
- @l2 From her savings | Ruby | @l2b $20,000
- @l3 From her, with money she borrowed | Ruby | @l3b $20,000
- @l4 From her brother | Her brother | @l4b $0
- (hl@l5b+0.5) @l5 She pays $5,000 on the guarantee | Ruby | @l5b $5,000
note @part A partner is different ;; A share of the partnership's debts counts, with no loan at all
```

An owner of an S corporation can have two kinds of basis. One is stock basis. The other is debt basis, and there's one question to ask. Who does the company owe? [l1] In the first loan, Koala owes the bank. Ruby has made a promise, but she hasn't lent anybody anything. [l1b] So she gets nothing. [l2] If she lends $20,000 of her savings, Koala owes her, [l2b] and that's her debt basis. [l3] If she borrows the money first, it's the same. She owes the bank, but Koala owes her. [l3b] So the second loan is the one that helps. [l4] If it comes from her brother, [l4b] that doesn't count. It isn't hers. [l5] And what if Koala stops paying, and she has to pay $5,000 on that guarantee? Now Koala owes her the $5,000, [l5b] and that part counts. [part] Be careful here, because a partnership works the other way. A partner's share of the partnership's debts goes into basis, even with no loan and no guarantee.

## Two tanks (tanks)

```screen
# A loss empties stock first, and income fills the loan first
svg h=520
<g data-at="n0"><text x="0" y="36" font-weight="500">To start</text>
<rect x="0" y="70" width="190" height="300" rx="6" fill="var(--track)" /><rect x="215" y="70" width="190" height="300" rx="6" fill="var(--track)" />
<text class="ax" x="0" y="420">Stock</text><text class="ax" x="215" y="420">Loan</text></g>
<g data-at="n1" data-fx="fade"><rect x="0" y="220" width="190" height="150" rx="6" fill="var(--tint)" /><path d="M0 220h190" stroke="var(--green)" stroke-width="5" /><text x="0" y="468" font-weight="500">$10,000</text></g>
<g data-at="n2" data-fx="fade"><rect x="215" y="70" width="190" height="300" rx="6" fill="var(--tint)" /><path d="M215 70h190" stroke="var(--green)" stroke-width="5" /><text x="215" y="468" font-weight="500">$20,000</text></g>
<g data-at="m0"><text x="600" y="36" font-weight="500">$15,000 loss</text>
<rect x="600" y="70" width="190" height="300" rx="6" fill="var(--track)" /><rect x="815" y="70" width="190" height="300" rx="6" fill="var(--track)" />
<text class="ax" x="600" y="420">Stock</text><text class="ax" x="815" y="420">Loan</text></g>
<g data-at="m1"><text x="600" y="468" font-weight="500">$0</text></g>
<g data-at="m2" data-fx="fade"><rect x="815" y="145" width="190" height="225" rx="6" fill="var(--tint)" /><path d="M815 145h190" stroke="var(--green)" stroke-width="5" /><text x="815" y="468" font-weight="500">$15,000</text></g>
<g data-at="p0"><text x="1200" y="36" font-weight="500">$12,000 of income</text>
<rect x="1200" y="70" width="190" height="300" rx="6" fill="var(--track)" /><rect x="1415" y="70" width="190" height="300" rx="6" fill="var(--track)" />
<text class="ax" x="1200" y="420">Stock</text><text class="ax" x="1415" y="420">Loan</text></g>
<g data-at="p1" data-fx="fade"><rect x="1415" y="70" width="190" height="300" rx="6" fill="var(--tint)" /><path d="M1415 70h190" stroke="var(--green)" stroke-width="5" /><text x="1415" y="468" font-weight="500">$20,000</text></g>
<g data-at="p2" data-fx="fade"><rect x="1200" y="265" width="190" height="105" rx="6" fill="var(--tint)" /><path d="M1200 265h190" stroke="var(--green)" stroke-width="5" /><text x="1200" y="468" font-weight="500">$7,000</text></g>
```

So Ruby borrows the money herself, and lends it to Koala, with a written note. Think of her basis as two tanks. [n0] One is for her stock, and one is for the loan. [n1] She has $10,000 in the stock tank, [n2] and the loan is full, at $20,000. [m0] Then Koala loses $15,000. The loss drains the stock first. [m1] That's $10,000, and it's empty. [m2] The other $5,000 comes out of the loan, and leaves $15,000. She had enough basis, so she can deduct all $15,000, as long as it gets past the other limits on losses. [p0] The next year, Koala makes $12,000. Now it runs in reverse. The loan fills first, [p1] but only back up to the $20,000 that she lent. That takes $5,000. [p2] The other $7,000 goes to her stock.

## When both tanks run out (out)

```screen
# Her guarantee does not cover the rest
stack @big max=38000 What if the first loss had been $38,000?
- @g1 gray 10000 $10,000 ;; Uses her stock basis
- @g2 gray 20000 $20,000 ;; Uses her debt basis
- @g3 (hatch) 8000 $8,000 ;; Waits
note @g4 She also guaranteed Koala's $50,000 bank loan ;; It adds $0
```

What if that first loss had been bigger? [big] Say that it's $38,000. [g1] It takes the $10,000 of stock, [g2] and all $20,000 of the loan. So she deducts $30,000. [g3] The last $8,000 has to wait. It carries forward, with no time limit, until she has basis again. [g4] And suppose that she'd also signed a guarantee, for $50,000. The exam loves to put that number in front of you. It doesn't help.

## Koala pays some of it back (try)

```screen
# How much of this is a gain?
[left 60]
table Ruby's loan | Amount
- @t1 She lent | $20,000
- @t2 Her basis, after the loss | $15,000
- @t3 Koala's income the next year | $0
- @t4 Koala pays back | $8,000
[right]
countdown
```

Let's go back to the $15,000 loss, but change what happens next. [t1] Ruby lent $20,000. [t2] After the loss, her basis in that loan is $15,000. [t3] This time, Koala breaks even the next year, so there's no income to fill it back up. [t4] And Koala pays back $8,000. You'd think that getting your own money back is never taxed. But remember, she already deducted $5,000 of this loan. So is any of the $8,000 a gain, and how much? [stop] Stop the video here, and work it out. [pause 8]

## A quarter of every dollar (work)

```screen
# A quarter of the loan was already deducted
stack @loan max=20000 The whole loan: $20,000
- @w1 gray 15000 $15,000 ;; Her basis
- @w2 green 5000 $5,000 ;; Deducted already, 25%
stack @pay max=20000 The payment: $8,000
- @w3 gray 6000 $6,000 ;; Her basis back
- @w4 green 2000 $2,000 ;; Gain
--- @wrong
# Three ways to miss it
table If you got | You probably
- @x1 $0 | Took all of her basis back first
- @x2 $6,000 | Used the basis part, not the gain part
- @x3 $8,000 | Forgot that she still has basis
```

[loan] Look at the whole loan. [w1] $15,000 is still her basis. [w2] $5,000, a quarter of it, is what she already deducted. So a quarter of every dollar that comes back is a gain. [pay] Koala pays $8,000. [w3] $6,000 is her own basis coming back, and it isn't taxed. [w4] $2,000 is a gain. Her basis goes down by $6,000, to $9,000, and Koala still owes her $12,000. If you check, a quarter of that is still a gain. [wrong] If you got something else, look here. [x1] Zero means that you gave her the basis back first. It seems fair, since $8,000 is less than $15,000. But it comes back a piece at a time, with every payment. [x2] $6,000 has the fraction upside down. [x3] And $8,000 would be right only if she had no basis left.

## A note, or a handshake (note)

```screen
# The paper decides what kind of gain
svg h=520
<g data-at="p1" data-fx="fade"><rect x="0" y="0" width="770" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g>
<g data-at="p2" data-fx="fade"><rect x="910" y="0" width="770" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g>
<g style="font-family:'Source Serif 4',serif">
<g data-at="p1"><text x="48" y="80" font-weight="500">Promissory note</text><path class="gr" d="M48 116H722" /><text x="48" y="190">Koala Inc. will pay Ruby</text><text x="722" y="190" text-anchor="end" font-weight="500">$20,000</text><text class="ax" x="48" y="284">Signed</text><text x="190" y="284" font-style="italic">Ruby, for Koala Inc.</text></g>
<g data-at="p2"><text x="958" y="80" font-weight="500">Bank transfer</text><path class="gr" d="M958 116H1632" /><text x="958" y="190">From Ruby to Koala Inc.</text><text x="1632" y="190" text-anchor="end" font-weight="500">$20,000</text><text class="ax" x="958" y="284">Memo</text><text x="1100" y="284" font-style="italic">None</text></g>
</g>
<g data-at="p1b"><text x="0" y="444" font-weight="500">Capital gain</text><text class="ax" x="0" y="492">There is a written note</text></g>
<g data-at="p2b"><text x="910" y="444" font-weight="500">Ordinary income</text><text class="ax" x="910" y="492">It is an open account</text></g>
```

There's one more question. What kind of gain is it? That depends on the paper. [p1] Ruby's loan has a written note, [p1b] so her gain is a capital gain. [p2] But lots of owners just move money over when the company needs it, and nobody writes a note. That's called an open account. [p2b] The gain is the same amount, but it's ordinary income. So look for the words written note, or open account. If a question tells you which, it's telling you for a reason.

## All of it on one screen (recap)

```screen
# Lending to your own S corporation
recap
- @r1 Who does the company owe? | @r1b Only you count
- @r2 A loss | @r2b Stock first, then the loan
- @r3 Income after that | @r3b The loan first, then stock
- @r4 Paid back with basis missing | @r4b Part of each dollar is a gain
```

Let's put it together. [r1] Ask who the company owes. [r1b] It has to be you, and a guarantee isn't enough. [r2] A loss uses up the stock first, [r2b] and then the loan, and what's left has to wait. [r3] Later income goes back in reverse. [r3b] It fills the loan first. [r4] And if you're paid back before it's full, [r4b] part of every dollar is a gain. It's capital with a note, and ordinary without one.

## Your turn (question)

Now you try one from the book. Nora has put money into her company, Kodiak, over the years. Some of her basis in it is gone, and Kodiak pays her back half. There are two things to get right, the amount and the kind. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 60% of what she lent is gone
[left 48]
table Nora's advances
- @a Lent | $10,000
- @b Basis left | 4,000
- @c Deducted already | 6,000
- @d Paid back | 5,000
- (total) @e 60% of $5,000 | $3,000
[right]
answers
- @x1 $1,000 of ordinary income ;; Takes the basis back first
- @x2 $2,000 of ordinary income ;; Uses the 40%, not the 60%
- @x3 $3,000 of capital gain ;; Needs a written note
- @ok $3,000 of ordinary income
```

[a] Nora lent $10,000, [b] and she has $4,000 of basis left. [c] So $6,000 is gone, and that's 60%. [d] Kodiak pays back $5,000, [e] and 60% of that is $3,000. [ok] There's no written note, so it's ordinary income. Those two together make the answer. [x1] $1,000 gives her the whole $4,000 of basis back first. [x2] $2,000 has the fraction upside down. It's the part that isn't a gain. [x3] And $3,000 of capital gain has the right amount. But the question says open account, with no written note, so it's the wrong kind.

## Where to go next (outro)

So when you see a loan, ask who the company owes. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on stock and debt basis together. [next] In the next video, we'll meet a company that used to be a C corporation. When it pays out cash, there can be a dividend hiding inside. [date] See you there.
