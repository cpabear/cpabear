---
number: 12.1
title: Putting property // into a partnership
subtitle: Two numbers for basis, and neither one is the value
bear: watering-can
links: General Partnership: the chapter, its practice questions, and a simulation
---

## A deed for half of a business (hook)

```screen
[left 44]
image field-deed 4:3 ;; Two bears shaking hands beside an empty field with a wooden fence, one of them holding out a rolled-up deed
[right]
# Does Hazel owe tax on $70,000?
table
- @a Hazel paid | $50,000
- @b The land is worth | $120,000
- @c She gets | Half of Cub
```

Hazel and Felix are opening a garden center together, and they call it Cub Partners. Felix puts in cash. Hazel puts in a piece of land. [a] She paid $50,000 for it, [b] and now it's worth $120,000. [c] She signs the deed over to the partnership, and she gets half of the business. So she just traded something that cost her $50,000 for something worth $120,000. Does she owe tax on the difference? [title] Not today. But that $70,000 doesn't go away. In this video, you'll see where it waits, and what happens when the land comes with a mortgage.

## No sale, so no gain yet (swap)

```screen
# Property goes in, and nobody is taxed
stack max=120000 Hazel's land, worth $120,000
- @p gray 50000 $50,000 ;; What she paid
- @g green 70000 $70,000 ;; Gain that nobody has taxed
buckets
- @h Hazel ;; No gain or loss
- @c Cub Partners ;; No gain or loss
text @off The tax is ==put off==, not forgiven
```

Look at what's inside that land. [p] $50,000 of it is what Hazel paid. [g] The other $70,000 is gain, and she's never paid tax on it. If she sold the land, she'd pay now. But she hasn't sold it. She moved it out of her own name, and into a business that she owns half of. So when you put cash or property into a partnership, in exchange for an interest in it, [h] you generally don't have a gain or a loss. [c] And neither does the partnership. [off] The tax is put off, though. It isn't forgiven. So the tax law needs a way to remember that $70,000, and the way it remembers is basis.

## One deed, two numbers (bases)

```screen
# One deed sets two numbers
svg h=430
<g data-at="deed" data-fx="fade"><rect x="650" y="10" width="380" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="686" y="80" font-weight="500">Deed</text><path class="gr" d="M686 112H994" /><text x="686" y="176">From</text><text x="994" y="176" text-anchor="end">Hazel</text><text x="686" y="234">To</text><text x="994" y="234" text-anchor="end">Cub</text><text x="686" y="292">Her basis</text><text x="994" y="292" text-anchor="end">$50,000</text></g></g>
<road y="222" from="630" to="530" data-at="out" />
<road y="222" from="1050" to="1150" data-at="in" />
<g data-at="out"><text x="260" y="50" text-anchor="middle" font-weight="500">Hazel's interest</text><path d="M0 80H520M260 80V270" fill="none" stroke="currentColor" stroke-width="3" /><text x="0" y="142">Land</text><text x="234" y="142" text-anchor="end">50,000</text></g>
<g data-at="in"><text x="1420" y="50" text-anchor="middle" font-weight="500">Cub's land</text><path d="M1160 80H1680M1420 80V270" fill="none" stroke="currentColor" stroke-width="3" /><text x="1160" y="142">Land</text><text x="1394" y="142" text-anchor="end">50,000</text></g>
<g data-at="outn"><rect x="124" y="312" width="272" height="60" style="fill:var(--tint)" /><text x="260" y="354" text-anchor="middle">Outside basis</text></g>
<g data-at="inn"><rect x="1296" y="312" width="248" height="60" style="fill:var(--tint)" /><text x="1420" y="354" text-anchor="middle">Inside basis</text></g>
--- @why
# Both of them keep the gain for later
table If it sells for $120,000 | Basis | Gain
- @s1 Hazel's interest | $50,000 | $70,000
- @s2 Cub's land | $50,000 | $70,000
timeline 2019..2026 pad=100
- @buy 2019 2019 ;; Hazel buys the land
- @give 2024 2024 ;; It goes to Cub
- @hold span green 2019..2026 Cub's holding period
```

[deed] Follow the deed, because it sets two numbers. [out] The first one is Hazel's. She used to own land, and now she owns a piece of a partnership. Her basis in that piece starts at $50,000, the same as her basis in the land. [outn] That's called her outside basis. [in] The second one is Cub's. The partnership owns the land now, and it takes over Hazel's basis, so that's $50,000, too. [inn] That's the inside basis. [why] Notice that nobody wrote down $120,000. If they had, the gain would be gone for good. This way, it's still there. [s1] If Hazel sells her interest for what it's worth, she has a gain of $70,000. [s2] And if Cub sells the land, the $70,000 is in there, too, and the tax on it is still Hazel's. One more thing comes with the deed. [buy] Hazel bought the land in 2019, [give] and it goes to Cub in 2024. [hold] But Cub gets her holding period along with her basis, so its time starts in 2019.

## Now the land has a mortgage (debt)

```screen
# Cub takes the mortgage, and Felix takes half
stack max=40000 The mortgage on Hazel's land: $40,000
- @h gray 20000 $20,000 ;; Still Hazel's share
- @f green 20000 $20,000 ;; Now Felix's share
buckets
- @up Your debt goes up ;; Like cash that you put in
- @down Your debt goes down ;; Like cash that you took out
text @two Subtract the **whole mortgage**, then add back **her share**
```

Now change one fact. The land comes with a $40,000 mortgage, and Cub takes it over. Felix puts in $80,000 of cash, so the two of them are still even. Who owes the $40,000 now? Cub does. [h] But Hazel owns half of Cub, so half of the debt is still hers. [f] The other half just moved to Felix. And in a partnership, the tax law treats debt like cash. [up] If your debt goes up, it's as if you put in cash, so your basis goes up. [down] If your debt goes down, it's as if the partnership handed you cash, and your basis goes down. So with a mortgage, there are two steps. [two] Hazel gets rid of all $40,000, and then she takes back her share.

## Find three numbers (try)

```screen
# Find each partner's basis, and the land's
[left 62]
table
- @a Hazel's basis in the land | $50,000
- @b Mortgage that Cub takes over | $40,000
- @c Felix's cash | $80,000
- @d Each partner's share of Cub's debt | Half
[right]
countdown Find all three
```

So let's see if you can do it. [a] Hazel's basis in the land is $50,000, [b] and Cub takes over a $40,000 mortgage. [c] Felix puts in $80,000 of cash. [d] They share Cub's debt evenly, and Cub doesn't owe anything else. What's Hazel's outside basis? What's Felix's? And what's Cub's basis in the land? [stop] Stop the video here, and work it out. [pause 8]

## The three numbers (worked)

```screen
# The mortgage changes her basis, and not the land's
[left 60]
tacct Hazel's outside basis
- @l left Land | 50,000
- @m right Mortgage | 40,000
- @s left Her share | 20,000
- @t left (total) Balance | 30,000
[right]
tacct Cub's land
- @i left Land | 50,000
[full]
text @fx Felix: $80,000 + $20,000 = $100,000
--- @wrong
# Three ways to miss Hazel's basis
table If you got | You probably
- @x1 $10,000 | Left out her share of Cub's debt
- @x2 $50,000 | Left out the mortgage
- @x3 $100,000 | Started at the land's value
```

Start with Hazel. [l] Her land goes in at her basis, $50,000. [m] She gets rid of the mortgage, so take away all $40,000. [s] Then give her back her half of Cub's debt, $20,000. [t] That leaves her with $30,000. [fx] Felix put in $80,000, and he picked up $20,000 of debt, so he's at $100,000. [i] And the land? It's still $50,000. The mortgage changes what Hazel has in the partnership. It doesn't change what the land cost. [wrong] Now, if you missed Hazel's, look here. [x1] $10,000 takes away the mortgage, and forgets that half of it is still hers. [x2] $50,000 forgets about the mortgage. [x3] And $100,000 starts at the value of the land. The value never starts a basis here, and the exam always gives it to you.

## When the mortgage is too big (toobig)

```screen
# Basis stops at zero, and the rest is gain
stack @big max=55000 With a $110,000 mortgage, $55,000 moves to Felix
- @u gray 50000 $50,000 ;; Uses up all of Hazel's basis
- @g green 5000 $5,000 ;; Gain
table | After the contribution
- @z Hazel's outside basis | $0
- @gn Hazel's gain | $5,000
- @ld Cub's basis in the land | $50,000
```

So is a contribution ever taxed? It can be. Say that Hazel had borrowed [big] $110,000 against that land, and they still share Cub's debt evenly. Half of it stays hers, and the other half, $55,000, moves to Felix. That's $55,000 of cash, as far as the tax law is concerned. [u] The first $50,000 of it uses up her basis. And basis can't go below zero. [g] So the last $5,000 is a gain, and she pays tax on it now. [z] Her outside basis is zero, [gn] with a gain of $5,000. [ld] Cub still takes the land at $50,000. So don't compare the whole mortgage with her basis. Compare only the part that she really got rid of.

## Work is not property (services)

```screen
# A capital interest for work is income
table | Puts in | Gets | Income today
- @ha Hazel | Land | 45% | None
- @fe Felix | Cash | 45% | None
- @mi Milo | His work | @mg 10%, worth $16,000 | ==@tax $16,000==
note @pr If it's only a profits interest ;; A share of future profits generally isn't taxed when he gets it
```

Here's another way to owe tax on the first day. Go back to the smaller mortgage. [ha] Hazel puts in land, [fe] and Felix puts in cash. [mi] Now say that they bring in Milo, too. He doesn't have land or cash. He's putting in his work, and for that, [mg] he gets 10% of everything in Cub, worth $16,000, and it's fully vested. That's called a capital interest. The rule we've been using is for property, and work isn't property. He's being paid. [tax] So he has $16,000 of ordinary income, just as if Cub had written him a check. [pr] Read the facts, though. If all he gets is a share of future profits, that's a profits interest, and it generally isn't taxed when he gets it.

## The whole thing on one screen (recap)

```screen
# When a partner puts something in
recap
- @r1 Cash or property for an interest | @r1b Generally no gain or loss
- @r2 The partnership's basis | @r2b The partner's basis, and her years
- @r3 Her outside basis starts with | @r3b Cash, plus basis in the property
- @r4 Her debt that it takes over | @r4b Subtract all of it
- @r5 Everything that it owes now | @r5b Add her share
- @r6 A capital interest for work | @r6b Ordinary income
```

Here's all of it. [r1] Put in cash or property for an interest, [r1b] and there's generally no gain or loss. [r2] The partnership takes [r2b] the partner's basis in the property, and her holding period. [r3] Her own outside basis starts with [r3b] her cash, and her basis in the property. Never the value. [r4] If the partnership takes over her debt, [r4b] subtract all of it. [r5] Then look at everything that the partnership owes, once she's in, [r5b] and add her share. [r6] And a capital interest in exchange for work [r6b] is ordinary income.

## Your turn (question)

Now you try one from the book. Dana joins Panda Partners, and she brings land with a mortgage on it. This time, the partnership already owes money to a bank, so be careful when you work out her share of the debt. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Dana shares both of Panda's debts
[left 56]
table Dana's outside basis |
- @a Her basis in the land | $40,000
- @b Mortgage that Panda takes over | (30,000)
- @c A third of $75,000 | 25,000
- (total) @d Basis | $35,000
[right]
answers
- @ok $35,000
- @x1 $20,000 ;; Leaves out the bank loan
- @x2 $65,000 ;; Never takes away the mortgage
- @x3 $75,000 ;; Starts at the land's value
```

[a] Start with her basis in the land, $40,000. [b] Panda takes over her mortgage, so subtract $30,000. Now, what does Panda owe? It had a bank loan of $45,000, and it just added the mortgage. That's $75,000, [c] and a third of it is $25,000. [d] Add that, [ok] and she's at $35,000. [x1] $20,000 gives her a third of the mortgage, but nothing for the bank loan. She's a partner in all of it now. [x2] $65,000 adds her share, and forgets to take away the mortgage that she got rid of. [x3] And $75,000 starts from what the land is worth.

## Where to go next (outro)

So the deed sets two numbers, and the gain waits inside both of them. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on putting property into a partnership. [next] In the next video, Cub Partners has a good year, and it files a tax return that says it owes nothing. We'll sort out what goes where. [date] See you there.
