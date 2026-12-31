---
number: 3.3
title: Netting passive activities, // and the rental that // turns against you
subtitle: Which loss waits, and why your own rent cannot help it
bear: knitting
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## A clever plan (hook)

```screen
[left 42]
image own-mirror 1:1 w=430
[right]
# Can Vince's rent soak up his losses?
table Vince's plan for 2026 | Amount
- @w Passive losses stuck this year | $70,000
- @r Rent from his own shop, net | $50,000
- @l Losses still stuck, he hopes | $20,000
```

Vince has a plan, and at first, it sounds pretty smart. [w] He has $70,000 of passive losses, and nothing to use them against. He also runs a print shop, and he owns the building that it's in. So why not have the shop pay him rent? The shop deducts it. [r] He ends up with $50,000 of rental income, and rental income is passive. [l] So it should soak up $50,000 of those losses. It's such a good plan that there's a rule written just to stop it. [title] In this video, we'll find out where the $70,000 comes from, and which of his investments it belongs to. Then we'll see what the law does to the rent. And at the end, there's a rental that does get some help.

## Three investments (net)

```screen
# They all go into one pile, and $70,000 is left
svg h=560
<path d="M0 180H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="a"><column x="60" y="72" width="270" height="108" class="green" /><text x="195" y="52" text-anchor="middle" font-weight="500">$30,000</text><text class="ax" x="195" y="232" text-anchor="middle">Car wash</text></g>
<text class="ax" x="195" y="278" text-anchor="middle" data-at="cw">Covered</text>
<g data-at="b"><rect x="490" y="182" width="270" height="216" fill="var(--track)" /><rect x="490" y="398" width="270" height="5" fill="var(--quiet)" /><text class="ax" x="625" y="150" text-anchor="middle">Storage units</text><text x="625" y="456" text-anchor="middle" font-weight="500">-$60,000</text></g>
<g data-at="c"><rect x="920" y="182" width="270" height="144" fill="var(--track)" /><rect x="920" y="326" width="270" height="5" fill="var(--quiet)" /><text class="ax" x="1055" y="150" text-anchor="middle">Brewery</text><text x="1055" y="384" text-anchor="middle" font-weight="500">-$40,000</text></g>
<g data-at="n!"><rect x="1350" y="182" width="270" height="252" fill="var(--tint)" /><rect x="1350" y="434" width="270" height="5" fill="var(--green)" /><text x="1485" y="150" text-anchor="middle" font-weight="500">All together</text><text x="1485" y="492" text-anchor="middle" font-weight="500">-$70,000</text></g>
```

Vince put money into three businesses that other people run. In REG, you learned that losses like these can come off only passive income. So how do you do that when there are three of them? You put them all in one pile. [a] In 2026, his share of the car wash is $30,000 of income. [b] He's a limited partner in some storage units, and his share there is a $60,000 loss. [c] His share of the brewery is a $40,000 loss. All of them are passive, and both losses got past basis and at risk. [n] Add them up, and he's $70,000 below zero. [cw] So the car wash's income isn't taxed this year, because the losses cover it. And the other $70,000 waits. It can't touch what he earns at the print shop, because he works there.

## Whose loss is it? (split)

```screen
# Each loss gets its share of the help
svg h=520
<g data-at="s1"><text x="0" y="36" font-weight="500">Storage units: 60% of the losses</text></g>
<bar x="0" y="62" width="450" class="gray" data-at="s1" />
<bar x="462" y="62" width="1050" class="gray" data-at="s1" />
<bar x="0" y="62" width="450" class="green" data-at="s2!" />
<g data-at="s2+0.4"><text x="0" y="190" font-weight="500">$18,000</text><text class="ax" x="0" y="234">Covered</text></g>
<g data-at="s3"><text x="466" y="190" font-weight="500">$42,000</text><text class="ax" x="466" y="234">Waits</text></g>
<g data-at="s1+0.6"><text x="0" y="318" font-weight="500">Brewery: 40% of the losses</text></g>
<bar x="0" y="344" width="299" class="gray" data-at="s1+0.6" />
<bar x="311" y="344" width="697" class="gray" data-at="s1+0.6" />
<bar x="0" y="344" width="299" class="green" data-at="s4!" />
<g data-at="s4+0.4"><text x="0" y="472" font-weight="500">$12,000</text><text class="ax" x="0" y="516">Covered</text></g>
<g data-at="s4+0.8"><text x="315" y="472" font-weight="500">$28,000</text><text class="ax" x="315" y="516">Waits</text></g>
<g data-at="s5"><text x="1680" y="472" text-anchor="end" font-weight="500">60% × $70,000 = $42,000</text><text class="ax" x="1680" y="516" text-anchor="end">The faster way</text></g>
```

But which loss is waiting? Is it the storage units, or the brewery? It matters, because one day he'll sell one of them, and only that one's losses come free. So the law splits it for you. [s1] The storage units made $60,000 of the $100,000 in losses. That's 60%, so they get 60% of the car wash's income. [s2] $18,000 is covered, [s3] and $42,000 waits. [s4] The brewery gets the other 40%. $12,000 is covered, and $28,000 waits. The car wash gets nothing, because it didn't lose anything. There's a faster way, too. [s5] Just take 60% of the $70,000, and you get the same $42,000. Next year, both of these go back into the pile, along with whatever happens that year.

## The rent (rent)

```screen
# The rent never gets into the pile
svg h=560
<g data-at="g1"><icon name="printer" x="180" y="150" size="90" /><text x="180" y="306" text-anchor="middle" font-weight="500">The print shop</text></g>
<text class="ax" x="180" y="352" text-anchor="middle" data-at="gw">He works there full time</text>
<arrow x="400" y="154" width="400" text="Rent" data-at="g2" />
<g data-at="g2+0.6"><icon name="user-round" x="1000" y="150" size="90" /><text x="1000" y="306" text-anchor="middle" font-weight="500">Vince</text><text class="ax" x="1000" y="352" text-anchor="middle">He owns the building</text></g>
<g data-at="gset"><path d="M1000 122C1000 10 180 10 180 122" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 14" /><text x="590" y="92" text-anchor="middle" font-weight="500">He sets the rent</text></g>
<g data-at="g3!"><path d="M1000 390V460" stroke="var(--text)" stroke-width="4" /><rect data-fx="sweep" x="846" y="506" width="308" height="16" fill="var(--marker)" /><text x="1000" y="519" text-anchor="middle" font-weight="500">$50,000, not passive</text></g>
--- @sum
# So all $70,000 still waits
table Passive in 2026 | Vince's plan | The law
- @t1 Car wash | $30,000 | $30,000
- @t2 Rent from his own shop | 50,000 | 0
- @t3 Storage units | (60,000) | (60,000)
- @t4 Brewery | (40,000) | (40,000)
- (total) @t5 Losses that wait | ($20,000) | ($70,000)
```

Now, back to the plan. [g1] The shop pays rent, [g2] and Vince gets it. It's the same person on both sides. [gset] He sets the rent, so he could make as much passive income as he liked, whenever he had a loss to use. So the law looks at who's renting. If you rent property to a business, [gw] and you materially participate in that business, then your net income from the rent [g3] isn't passive. It's called the self-rental rule. It doesn't matter if the shop is a partnership, or a corporation, or just him. [sum] So let's see what that does. [t1] The car wash is still in the pile. [t2] In his plan, the rent was, too. By law, it isn't. [t3] The storage units [t4] and the brewery don't change. [t5] So he doesn't get down to $20,000. All $70,000 is still waiting, and the rent is income that none of it can touch.

## It only cuts one way (oneway)

```screen
# Only income from his own shop is different
[left 70]
table Who rents the building | The year | It is
- @o1 His own shop | Makes $50,000 | @p1 Not passive
- @o2 His own shop | Loses $10,000 | @p2 Passive
- @o3 A dentist | Makes $50,000 | @p3 Passive
[right]
image loss-four-hurdles 1:1 w=340
```

Let's change the facts, and see how far this goes. [o1] His own shop rents the building, and he makes money. [p1] That's not passive. [o2] What if it loses $10,000, after the repairs? You'd expect that to turn around, too. It doesn't. [p2] A loss is still an ordinary rental loss, so it's passive, and it goes into the pile. He loses both ways. [o3] Now a dentist rents the building, for the same money. Vince doesn't work for the dentist, so there's no self-rental. [p3] It's passive income, and it covers $50,000 of his losses. So before you call any rent passive, look at the tenant, and ask what the owner does there.

## Net first, then the allowance (try)

```screen
# How much of the loss comes off her salary?
[left 64]
table Carmen, who is single, in 2026 | Amount
- @f1 Loss on a house she rents out | $40,000
- @f2 Passive income from a partnership | $12,000
- @f3 Modified adjusted gross income | $114,000
[right]
countdown
image hurdles 1:1 w=280
--- @work
# The $12,000 comes off the loss, not the allowance
[left 48]
table Her loss | Amount
- @w1 The house | $40,000
- @w2 Covered by passive income | (12,000)
- (total) @w3 Left over | $28,000
- @w7 Comes off her salary | (18,000)
- (total) @w8 It waits | $10,000
[right]
table Her allowance | Amount
- @w4 The most it can be | $25,000
- @w5 Half of the $14,000 over $100,000 | (7,000)
- (total) @w6 Her allowance | $18,000
```

I said that there's a rental that gets some help. It's the $25,000 allowance from REG, for a rental that you help to manage. Now there's a pile, too, so which one comes first? [f1] Carmen owns the garden center, and she also rents out a house, where she picks the tenants, and she sets the rent. It loses $40,000. [f2] She has $12,000 of passive income from a partnership. [f3] And her modified adjusted gross income is $114,000. How much of the loss can she use against her salary? [stop] Stop the video here, and work it out. [pause 8] [work] The pile comes first. [w1] There's the $40,000, [w2] and the $12,000 covers part of it. [w3] So $28,000 is left. Only then do you look at the allowance. [w4] It's $25,000 at most, [w5] and it shrinks by half of whatever she has over $100,000. [w6] That leaves $18,000. [w7] So $18,000 comes off her salary, [w8] and $10,000 waits. If you got $6,000, you took the passive income off the allowance. It comes off the loss.

## Who gets it (who)

```screen
# Three kinds of owners get no allowance
[left 64]
list plain
- @n1 (x) A limited partner ;; Even with a large share
- @n2 (x) Anybody who owns less than 10%
- @n3 (x) Anybody at $150,000 or more ;; Of modified adjusted gross income
[right]
image partnership-basis-stepup 1:1 w=380
```

And some people get no allowance at all. [n1] A limited partner doesn't, even with a big share. So Vince can't use it for the storage units. [n2] Somebody who owns less than 10% doesn't, however much they help. [n3] And by $150,000 of income, it's gone for everybody.

## Four steps (recap)

```screen
# Net the pile, then split what is left
[left 66]
recap
- @r1 Look at the tenant | @r1b Rent from your own business stays out
- @r2 Net everything passive | @r2b Income covers losses
- @r3 Use the allowance, if there is one | @r3b On what is left
- @r4 Split the rest | @r4b By the size of each loss
[right]
image loss-inside 1:1 w=360
```

So here's the order. [r1] First, look at who's renting. [r1b] Net rent from your own business stays out of the pile. [r2] Then net everything that's passive. [r2b] The income covers the losses. [r3] If there's a rental that the owner helps to manage, use the allowance, [r3b] on what's left. [r4] And split the rest among the losses, [r4b] by their size. Never give a share to an activity that made money.

## One from the book (question)

Here's one from the chapter. Kerry has three activities, and only one of them made money. It asks for the part that belongs to Activity B. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# B made three quarters of the losses
[left 58]
table Kerry's activities | Amount
- @a1 Losses from B and C | $60,000
- @a2 Income from A | (20,000)
- (total) @a3 Losses that wait | $40,000
- @a4 B's share, $45,000 of the $60,000 | 75%
- @a5 Waiting for B | $30,000
[right]
answers
- @ok $30,000
- @x1 $25,000 ;; Gives B all of A's income
- @x2 $40,000 ;; Gives B the whole net loss
- @x3 $45,000 ;; Never nets anything
```

[a1] B and C lost $60,000 between them, [a2] and A's income covers $20,000 of it. [a3] So $40,000 waits. [a4] B lost $45,000 of the $60,000, and that's 75%. [a5] So B's part is 75% of $40,000, [ok] which is $30,000. Now the wrong answers. [x1] $25,000 uses all of A's income on B, and leaves nothing for C. [x2] $40,000 puts the whole net loss on B. [x3] And $45,000 is just B's loss, with nothing covered at all.

## Where to go next (outro)

So the next time a rental looks like an easy way out, ask who the tenant is. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about one owner's rentals, and the allowance. [next] In the next video, somebody has already done all of this for you, and they've done some of it wrong. We'll check a return through all four limits, and see what's left at the end. [date] See you there.
