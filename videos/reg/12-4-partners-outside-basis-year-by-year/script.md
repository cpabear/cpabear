---
number: 12.4
title: A partner's outside basis, // year by year
subtitle: How much a partner can take out, or write off
bear: biplane
links: General Partnership: the chapter, its practice questions, and a simulation
---

## How far can $20,000 go? (hook)

```screen
[left 44]
image kayaks 4:3 ;; A bear on a riverbank, pulling one kayak out of a row of bright kayaks, with a small rental hut behind
[right]
# Can $20,000 cover all of this?
table Ruby, after two years |
- @a Cash she put in | $20,000
- @b Cash she took out | $25,000
- @c Losses she deducted | $36,000
```

Ruby owns part of Bruin Partners, which runs kayak tours. [a] She put in $20,000, and that's all the cash she ever put in. [b] Over two years, she took out $25,000, and she didn't pay any tax on those checks. [c] And she deducted $36,000 of losses. She didn't do anything wrong. So how can $20,000 cover all of that? [title] The answer's a number called outside basis, and Ruby has to keep track of it herself. In this video, you'll do that for her, one year at a time.

## What goes in, and what comes out (base)

```screen
# Basis goes up, comes down, and stops at zero
table | What moves her basis
- @b **B**eginning | Where last year ended
- @a **A**dd | Money in, all of her income, more debt
- @s **S**ubtract | Money out, losses and expenses, less debt
- @e **E**nding | Never below ==zero==
```

Think of outside basis as Ruby's own running balance. It's the money that she's put at stake, or already paid tax on, and hasn't taken back. The letters are B, A, S, E. [b] Begin where last year ended. [a] Add what goes in: what she contributes, all of her income, and any increase in her share of the partnership's debt. [s] Subtract what comes out: distributions, losses and expenses, and any decrease in her share of the debt. [e] And where it ends is never below zero. Two of these surprise people. The income includes tax-exempt interest, even though nobody taxes it. And the expenses include the ones that nobody can deduct.

## The first year (first)

```screen
# 2026: Ruby ends at $40,000
bridge h=470 $
- @a (start) Cash in | 20,000
- @b Share of debt | +10,000
- @c Income | +25,000
- @d Tax-exempt | +1,000
- @e Cash out | -15,000
- @f Nondeductible | -1,000
- @g (total) Ending | 40,000
```

So here's 2026. [a] Ruby puts in $20,000. [b] Bruin borrows from a bank, and her share of that loan is $10,000. Ruby's a general partner. If Bruin can't pay the bank, that part falls on her, so it counts as if she'd put it in herself. [c] Her K-1 shows $25,000 of income. She pays tax on that, whether or not she sees the cash, so it goes in. [d] There's $1,000 of tax-exempt interest. It has to go in. If it didn't, she'd pay tax on it later, as extra gain, when she sells. [e] Then she takes out $15,000 of cash. That isn't income, because she's got more than enough basis. It just brings the balance down. [f] And her share of the nondeductible expenses is $1,000. The money's gone, so it comes off, even though she can't deduct it. [g] She ends the year at $40,000.

## The year that goes too far (second)

```screen
# 2027: a loss that is bigger than her basis
[left 52]
table tight | 2027
- @a Beginning basis | $40,000
- @b Her share of debt goes up | 6,000
- @c Cash out | (10,000)
- (total) @d Basis before the loss | $36,000
- @l Her share of the loss | $50,000
[right]
svg w=760 h=600
<g data-at="d" data-fx="fade"><column x="70" y="56" width="230" height="360" class="gray" /><text x="185" y="36" text-anchor="middle" font-weight="500">$36,000</text></g>
<path d="M0 420H760" stroke="currentColor" stroke-width="3" /><text x="760" y="402" text-anchor="end" class="ax">Zero</text>
<g data-at="z" data-fx="fade"><column x="420" y="56" width="230" height="360" class="green" /><text x="535" y="36" text-anchor="middle" font-weight="500">Deducted</text></g>
<g data-at="w" data-fx="fade"><column x="420" y="424" width="230" height="140" class="gray" /></g>
<g data-at="sus"><text x="390" y="506" text-anchor="end" font-weight="500">$14,000 waits</text></g>
```

Now 2027. [a] She begins at $40,000. [b] Bruin borrows more, and her share of the debt goes from $10,000 to $16,000. Add only the increase, because the first $10,000 is already in there. [c] She takes out $10,000. [d] That leaves $36,000. [l] And then comes the bad news. It rained all summer, and her share of the loss is $50,000. Notice the order. Money that comes in goes first, then distributions, and a loss always goes last. [z] So the loss can use whatever's left, down to zero. She deducts $36,000. [w] The other $14,000 would push her below the line, and basis can't go there. [sus] So it waits. It's suspended, and it carries forward for as long as it takes.

## Your turn at the third year (try)

```screen
# Where does Ruby end in 2028?
[left 60]
table 2028 |
- @a Beginning basis | $0
- @b Loss still waiting | $14,000
- @c Her share of income | $30,000
- @d Her share of debt | $16,000 to $8,000
- @e Cash out | $5,000
[right]
countdown
```

In 2028, the sun comes out. [a] Ruby begins at zero, [b] with $14,000 of loss still waiting. [c] Her share of the income is $30,000. [d] Bruin pays back part of its loans, so her share of the debt drops from $16,000 to $8,000. [e] And she takes out $5,000 of cash. How much of the old loss can she deduct this year, and what's her basis at the end? [stop] Stop the video here, and work it out. [pause 8]

## All three years (worked)

```screen
# The old loss fits, with $3,000 left
table tight | 2026 | 2027 | 2028
- Beginning | $0 | $40,000 | @a $0
- Contribution | 20,000 | |
- Income, taxed or not | 26,000 | | @b 30,000
- Debt, up or down | 10,000 | 6,000 | @c (8,000)
- Cash out | (15,000) | (10,000) | @d (5,000)
- Nondeductible | (1,000) | |
- (total) Before losses | $40,000 | $36,000 | @e $17,000
- Loss deducted | | (36,000) | @f (14,000)
- (total) Ending | $40,000 | $0 | @g ==$3,000==
```

Here are all three years, side by side. [a] She begins 2028 at zero. [b] The $30,000 of income goes in first. [c] Her share of the debt went down by $8,000, and that's the same as if Bruin had handed her $8,000 of cash. So take it off. [d] Take off the $5,000 that she really got. [e] That leaves $17,000, before any loss. [f] The old loss is only $14,000, so all of it fits, and she can finally deduct it. [g] She ends at $3,000. If you got $17,000, you left the old loss waiting. And if you got $19,000, you added the $8,000 of debt, when her share was going down.

## Change one thing (whatif)

```screen
# Two ways that 2028 could go wrong
table | She takes out $30,000 | She sells in January
- @a Basis | @a1 $30,000 | @a2 $0
- @b Cash, real and deemed | @b1 $38,000 |
- @c Gain | @c1 ==$8,000== |
- @d The $14,000 loss | @d1 Still waiting | @d2 ==Lost for good==
```

Now change one thing. Say that she takes out $30,000 in 2028, instead of $5,000. [a] After her income, [a1] her basis is $30,000. [b] The cash is $30,000, plus the $8,000 of debt that went away. [b1] That's $38,000. She can't go below zero, [c] so the last $8,000 is a gain, [c1] as if she'd sold part of her interest. [d] And with nothing left, [d1] the old loss keeps waiting. Or say that she gives up after the rain, and sells her interest in January, [a2] when her basis is still zero. Then the $14,000 has nowhere to go. [d2] It's gone, and she never gets to deduct it. So a suspended loss waits for basis, but only while you're still a partner.

## The whole thing on one screen (recap)

```screen
# One year of outside basis, in order
recap
- @r1 First, add | @r1b Contributions, and all income
- @r2 Her share of debt goes up | @r2b Add only the increase
- @r3 Her share of debt goes down | @r3b Treat it as cash paid out
- @r4 Cash above basis | @r4b Gain
- @r5 A loss goes last | @r5b Down to zero, and the rest waits
- @r6 If she sells first | @r6b The waiting loss is gone
```

So here's one year, in order. [r1] First, add [r1b] what she puts in, and all of her income, even the tax-exempt kind. [r2] If her share of the debt goes up, [r2b] add only the increase. That's special to a partnership, by the way. In an S corporation, the company's bank loans don't count. [r3] If her share goes down, [r3b] treat it as cash that she took out. [r4] When the cash comes to more than her basis, [r4b] the extra is a gain. [r5] A loss goes last, [r5b] down to zero, and the rest waits. [r6] And if she sells before she has more basis, [r6b] the waiting loss is gone. One more thing. Basis is only the first hurdle for a loss. After that come the at-risk rules, and the passive loss rules.

## Your turn (question)

Now you try one from the book. Jamie is a partner in Grizzly Partners, and you have her basis on January 1, and what her K-1 shows for the year. Look closely at how they give you the debt. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Jamie adds only the new debt
[left 56]
table tight Jamie's outside basis |
- @a Beginning, with $10,000 of debt | $40,000
- @b Ordinary income | 28,000
- @c Tax-exempt interest | 2,000
- @d Debt, from $10,000 to $16,000 | 6,000
- @e Cash out | (30,000)
- @f Nondeductible | (1,000)
- (total) @g Ending | $45,000
[right]
answers
- @x1 $39,000 ;; Leaves out the new debt
- @x2 $43,000 ;; Leaves out the tax-exempt interest
- @ok $45,000
- @x3 $55,000 ;; Adds all $16,000 of debt
```

[a] Jamie begins at $40,000, and that already includes $10,000 of debt. [b] Add her income, [c] and the tax-exempt interest. [d] Her share of the debt went from $10,000 to $16,000, so add $6,000. [e] Take off the cash, [f] and the nondeductible expenses. [g] That's $45,000. [ok] [x1] $39,000 leaves out the new debt. [x2] $43,000 leaves out the tax-exempt interest, probably because nobody taxes it. [x3] And $55,000 adds the whole $16,000, so it counts the first $10,000 twice.

## Where to go next (outro)

So that's how $20,000 goes a long way. Ruby paid tax on her income, and she took on debt, and both of them gave her basis to use. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] In the next video, we'll look at limited partners. Two partners share the same loans and the same loss, and one of them can't deduct it, even with plenty of basis. [date] See you there.
