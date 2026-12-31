---
number: 12.7
title: Related or not: the shares // you own without owning them
subtitle: Who counts, and how to add it up
bear: knitting
links: Related Party Transactions: the chapter, its practice questions, and a simulation
---

## Two orders to one broker (hook)

```screen
[left 44]
image phonecall 1:1 w=430
[right]
# Did he sell to a stranger?
list
- @a Sold for one of them, at a loss
- @b Bought for the other, the same stock
- @c On the Stock Exchange
note @d The Supreme Court, 1947 ;; @d2 The losses don't count
```

This is a real case. John McWilliams managed his own money, and he managed his wife's, too. [a] Several times in 1940 and 1941, he told his broker to sell a stock for one of them, [b] and to buy the same number of shares for the other, at as close to the same price as possible. [c] It all went through the Stock Exchange, so the two of them never knew who they were dealing with. Each of them sold to a stranger, didn't they? [d] The Supreme Court said that it was still a sale inside the family, only an indirect one. [d2] So they couldn't deduct the losses. Sales between spouses have a rule of their own now, but the idea still holds. [title] The law looks past the names, and asks who's really on both sides. In this video, you'll do the same thing with a company, by counting the shares that somebody owns without owning them.

## Jack says no (test)

```screen
# Is he related to the buyer?
[left 50]
table Jack's land | Amount
- @p Price, from Honey Corp. | $220,000
- @b Basis | (300,000)
- (total) @l Loss | ($80,000)
[right]
note @q More than 50% ;; @q2 Of the value of its stock
note @j Jack says 20% ;; @j2 That's only what is in his name
image family 1:1 w=280
```

Jack has some land that's gone down in value, and he sells it to a company called Honey. [p] He gets $220,000, and that's a fair price. [b] His basis is $300,000, [l] so he's lost $80,000. You know from REG that he can't deduct it if the buyer is related to him. [q] A company is related to him if he owns more than half of it, [q2] by value. So you ask him, and he says, [j] "No, I only own 20%." He isn't lying. [j2] But that's only the stock in his own name, and the law counts more than that.

## Follow the lines (lines)

```screen
# Trace every line to the company
svg h=600
<g style="font-size:44px">
<g><icon name="user-round" x="135" y="36" size="72" /><text x="135" y="160" text-anchor="middle" font-weight="500">Her husband</text></g>
<g><icon name="user-round" x="430" y="36" size="72" /><text x="430" y="160" text-anchor="middle" font-weight="500">Nell</text></g>
<g><icon name="user-round" x="700" y="36" size="72" /><text x="700" y="160" text-anchor="middle" font-weight="500">Jack</text></g>
<g><icon name="trees" x="995" y="36" size="72" /><text x="995" y="160" text-anchor="middle" font-weight="500">Orchard Partners</text></g>
<icon name="building-2" x="565" y="424" size="84" /><text x="565" y="566" text-anchor="middle" font-weight="500">Honey Corp.</text>
<path d="M175 190L473 428" stroke="var(--line)" stroke-width="3" fill="none" />
<path d="M443 190L533 396" stroke="var(--line)" stroke-width="3" fill="none" />
<path d="M688 190L597 396" stroke="var(--line)" stroke-width="3" fill="none" />
<path d="M948 190L657 428" stroke="var(--line)" stroke-width="3" fill="none" />
<path d="M754 72L939 72" stroke="var(--line)" stroke-width="3" fill="none" />
<path data-at="own" data-fx="draw" data-d="0.8" d="M688 190L597 396" stroke="var(--green)" stroke-width="5" fill="none" />
<path data-at="kid" data-fx="draw" data-d="0.8" d="M443 190L533 396" stroke="var(--green)" stroke-width="5" fill="none" />
<path data-at="half" data-fx="draw" data-d="0.8" d="M754 72L939 72" stroke="var(--green)" stroke-width="5" fill="none" />
<path data-at="forty" data-fx="draw" data-d="0.8" d="M948 190L657 428" stroke="var(--green)" stroke-width="5" fill="none" />
<g data-at="own"><text x="614" y="262" text-anchor="end">20%</text></g>
<g data-at="kid"><text x="436" y="292" text-anchor="end">15%</text></g>
<g data-at="hus"><text x="212" y="330" text-anchor="end">10%</text></g>
<g data-at="forty"><text x="878" y="330" text-anchor="start">40%</text></g>
<g data-at="half"><text x="846" y="40" text-anchor="middle">50%</text></g>
<text x="1240" y="72" font-weight="500">What Jack counts</text><path class="gr" d="M1240 102H1664" />
<g data-at="own"><text x="1240" y="166">His own</text><text x="1664" y="166" text-anchor="end">20%</text></g>
<g data-at="kid"><text x="1240" y="236">All of Nell's</text><text x="1664" y="236" text-anchor="end">15%</text></g>
<g data-at="part"><text x="1240" y="306">50% × 40%</text><text x="1664" y="306" text-anchor="end">20%</text></g>
<path d="M1240 338H1664" stroke="var(--text)" stroke-width="3" />
<g data-at="sum!"><rect x="1548" y="354" width="128" height="62" fill="var(--tint)" /><text x="1240" y="400" font-weight="500">Total</text><text x="1664" y="400" text-anchor="end" font-weight="500">55%</text></g>
<g data-at="hus"><text class="ax" x="1240" y="484">Her husband's</text><text class="ax" x="1664" y="484" text-anchor="end">0%</text></g>
<g data-at="rel"><text x="1240" y="566" font-weight="500">So Honey is related</text></g>
</g>
```

Here's everybody who owns part of Honey, except for some strangers. So trace each line down to the company. [own] Start with his own 20%. [kid] Next is family. His daughter, Nell, owns 15%, and Jack counts all of it, just as if it were his. [half] Then there's a partnership, and Jack owns half of it. [forty] It owns 40% of Honey. He doesn't count all of that. [part] He counts his share, and that's half of 40%, or 20%. So family comes over in full, and with a company or a partnership, you multiply. [hus] What about Nell's husband? He owns 10%, but he's an in-law, and Jack counts none of it. [sum] That's 55%, and it's more than half. [rel] So Honey is related to him, and he can't deduct the $80,000. As in REG, Honey can use it later, but only to shrink a gain on that land.

## One step, and then it stops (stops)

```screen
# What stops, and what goes on
svg h=560
<g style="font-size:44px">
<g data-at="s1"><icon name="user-round" x="180" y="10" size="72" /><text x="180" y="134" text-anchor="middle" font-weight="500">Her husband</text><text class="ax" x="180" y="188" text-anchor="middle">Owns 10%</text></g><g data-at="s2"><icon name="user-round" x="790" y="10" size="72" /><text x="790" y="134" text-anchor="middle" font-weight="500">Nell</text><text class="ax" x="790" y="188" text-anchor="middle">Counts his 10%</text></g><g data-at="s3"><icon name="user-round" x="1400" y="10" size="72" /><text x="1400" y="134" text-anchor="middle" font-weight="500">Jack</text><text class="ax" x="1400" y="188" text-anchor="middle">Doesn't count it</text></g>
<road y="46" from="250" to="720" data-at="s2" />
<path data-at="s3" d="M860 46H1060" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 14" fill="none" /><path data-at="s3" d="M1078 16V76" stroke="var(--text)" stroke-width="5" />
<wave y="280" data-at="e1" />
<g data-at="e1"><icon name="trees" x="180" y="356" size="72" /><text x="180" y="480" text-anchor="middle" font-weight="500">Orchard Partners</text><text class="ax" x="180" y="534" text-anchor="middle">Owns 40%</text></g><g data-at="e2"><icon name="user-round" x="790" y="356" size="72" /><text x="790" y="480" text-anchor="middle" font-weight="500">Jack</text><text class="ax" x="790" y="534" text-anchor="middle">Counts his half, 20%</text></g><g data-at="e3"><icon name="user-round" x="1400" y="356" size="72" /><text x="1400" y="480" text-anchor="middle" font-weight="500">Nell</text><text class="ax" x="1400" y="534" text-anchor="middle">Counts his 20%</text></g>
<road y="392" from="250" to="720" data-at="e2" /><road y="392" from="860" to="1330" data-at="e3" />
</g>
```

There's something odd in there. [s1] Nell's husband owns 10%. [s2] Nell counts it, because he's her husband. And Jack counts what Nell owns. So why doesn't he get the 10%? [s3] Because shares that you count through family stop with you. They move one step, and that's all. If they didn't, you could go from cousin to cousin, and everybody would own everything. [e1] Shares that come from a partnership or a company are different. [e2] The law treats Jack's half as if he really owned it. [e3] So it can move again, one step, to his family, and Nell counts it, too. When you have a chain like this, look at how the shares got to the person in the middle.

## His partner's half (partner)

```screen
# For a loss, a partner's shares count, too
[left 68]
table Jack's share of Honey Corp. | For a loss
- @a Counted so far | 55%
- @b His partner's half: 50% × 40% | @b1 20%
- (total) @t Total | @t1 75%
text @w Without Nell's shares, it would go from 40% to ==@w+3 60%==
[right]
image partnership-basis-stepup 1:1 w=360
```

When there's a loss, there's one more rule, and it's about partners. [a] So far, Jack has 55%. [b] Because he owns some of the stock himself, he also counts what his partner owns. The other half of the partnership's shares belongs to his partner, [b1] so that's another 20%. [t] [t1] It brings him to 75%. He was already over half, so nothing changed. [w] But if Nell had no shares, he'd be at 40%, and his partner's would take him to 60. And shares that come from a partner stop with you, just like family.

## When it's a gain (gain)

```screen
# The same building, with two buyers
[left 68]
table Jack's building, sold to | Stranger | Honey
- @p Price | $500,000 | $500,000
- @b Basis, after depreciation | (240,000) | (240,000)
- (total) @g Gain | $260,000 | $260,000
- @o Ordinary income | @o1 $0 | @o2 ==@o2+1 $260,000==
small @s Cost $300,000, less $60,000 of straight-line depreciation
small @ctl He controls Honey at 55%. A partner's shares don't count here
[right]
note @dep Honey's deductions ;; $500,000, over the years
image partners 1:1 w=280
```

Now for a gain. Say that Jack sells the company a building instead. [p] He gets $500,000. [b] It cost him $300,000, and he's taken $60,000 of depreciation, all of it straight-line. [g] So his gain is $260,000. [o] [o1] If a stranger bought it, none of that would be recapture, so he'd get the lower rates. [s] But look at what happens next. [dep] Honey gets to depreciate its $500,000, and that comes off ordinary income. So the family would pay a low rate now, to get big deductions later. {Section 1239|Section twelve thirty-nine} stops that. [o2] When the buyer is a company that he controls, and it can depreciate the property, all of his gain is ordinary. [ctl] Control is more than half of the stock, and you count almost the same way. Just leave out his partner's shares, so here he's at 55%.

## You try it (try)

```screen
# Which gain turns ordinary?
[left 56]
table Jack sells at a gain | To
- @a The building | Honey Corp.
- @b A field, bare land | Honey Corp.
- @c The building | Nell, to rent out
[right]
countdown Ask two questions
image depreciation-recapture-bars 1:1 w=280
--- @done
# It takes both
table Jack sells at a gain | Buyer depreciates it | Buyer is his company
- @a1 The building, to Honey | @a2 Yes | @a3 Yes
- @b1 A field, to Honey | @b2 No | @b3 Yes
- @c1 The building, to Nell | @c2 Yes | @c3 No
text @w ==@w+0.8 Only the first one== is all ordinary under Section 1239
```

Here are three sales, and each one has a gain. [a] He sells the building to Honey. [b] He sells Honey a field, with nothing on it. [c] Or he sells the building to Nell, and she's going to rent it out. Which gain turns ordinary under this rule? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The first one does. [a2] Honey can depreciate a building, [a3] and Jack controls Honey. [b1] The field [b3] goes to the same buyer, [b2] but nobody depreciates bare land, so it keeps its usual kind of gain. [c1] And Nell [c2] can depreciate the building, [c3] but she's a person. There's no company in that sale. [w] So a daughter counts when he has a loss, but by herself, she doesn't turn his gain ordinary.

## In order (recap)

```screen
# Before you say they're not related
[left 64]
list numbers
- @r1 Start with their own shares ;; What's in their name
- @r2 Add the family's ;; In full, one step. For a loss, a partner's, too
- @r3 Add their share of an entity's ;; Multiply along the line
- @r4 Look at the property ;; No loss, and a gain can turn ordinary
[right]
image two-partners 1:1 w=380
```

So before you tell a client that they're not related, [r1] start with their own shares. [r2] Add the family's, in full, but only one step. If it's a loss, add a partner's, too. [r3] Add their share of what a company or a partnership owns, and multiply along the line. [r4] If it's more than half, they can't deduct a loss. And if the company can depreciate what it bought, a gain is ordinary.

## One from the book (question)

Here's one from the chapter. It's Logan's percentage that you want, so everything has to end up with him. Draw the lines before you add. And watch how the partnership's shares get to him. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two lines come through Priya
[left 56]
table Counted by Logan | Stock
- @a His own shares | 30%
- @b Priya's own shares | 10%
- @c Kodiak: 60% × 40% | 24%
- (total) @t Total | 64%
[right]
answers
- @ok 64%
- @x1 30% ;; Only his own
- @x2 40% ;; Leaves out Kodiak
- @x3 80% ;; Counts all of Kodiak's
```

[a] Logan has 300 of the 1,000 shares, so that's 30%. [b] His wife's shares count in full, and that's 10% more. [c] Then there's Kodiak. Priya owns 60% of it, and it owns 40% of Panda, so her share is 24%. Can that go on to Logan? Yes, because it came to her from a partnership, and not from family. [t] So it's 30, plus 10, plus 24, [ok] and that's 64%. [x1] 30% stops at his own name. [x2] 40% forgets what Priya owns through Kodiak. [x3] And 80% takes all of Kodiak's shares. The rest of those belong to Priya's partners, and what she counts from a partner stops with her.

## Where to go next (outro)

So don't ask a client how much they own. Ask who else owns some. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about losses like Jack's. [next] In the next video, the family doesn't sell anything. Somebody lends money, and nobody pays any interest. It's the last one in the series. [date] See you there.
