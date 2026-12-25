---
number: 9.6
title: Partnerships 2: admission, // withdrawal, and liquidation
subtitle: Who gains and who gives when partners come and go
bear: bicycle
links: Partnership Accounting: the chapter, practice questions, and a simulation
---

## $90,000 in, $60,000 on the books (hook)

```screen
[left 46]
doc Agreement of sale ;; Half of Panda's share
- @buyer Buyer | Cub
- @price Price | $90,000
- @to (hl@to) Paid to | Panda
[right]
big @q What is Cub's // opening capital?
big @ans! $60,000
```

[buyer] Cub is joining a partnership, and [price] pays $90,000 to get in. [q] So what does Cub's capital account start with? [ans] $60,000. Cub hasn't been cheated, and nobody made a mistake. [to] The clue is in who got the money. [title] In this video, you'll follow the capital accounts as they rise and fall: when a partner joins, when a partner leaves, and when the whole partnership shuts down.

## Buying in from a partner (buy)

```screen
# Cub buys half of Panda's share
[left 50]
svg h=520 w=830
<path class="gr" d="M390 320V200" fill="none" style="stroke:var(--track);stroke-width:170" />
<path class="gr" d="M120 440V80M390 440V320" fill="none" style="stroke:color-mix(in srgb, var(--quiet) 38%, white);stroke-width:170" />
<path class="gr" data-at="half" data-fx="undraw" data-d="1" data-hide="" pathLength="1000" d="M390 320V200" fill="none" style="stroke:color-mix(in srgb, var(--quiet) 38%, white);stroke-width:170;stroke-dasharray:1000 1000" />
<path class="gr" data-at="half+0.7" data-fx="draw" data-d="1" data-hide="" pathLength="1000" stroke-dasharray="1000" d="M660 440V320" fill="none" style="stroke:var(--tint);stroke-width:170" />
<path d="M0 440H790" fill="none" class="gr" style="stroke:var(--text);stroke-width:4" />
<text x="120" y="62" text-anchor="middle" class="ax">$180,000</text>
<text x="390" y="182" text-anchor="middle" class="ax">$120,000</text>
<text data-at="half+1" data-hide="" data-fx="fade" x="390" y="394" text-anchor="middle" class="ax" style="fill:var(--text)">$60,000</text>
<text data-at="half+1.4" data-hide="" data-fx="fade" x="660" y="394" text-anchor="middle" class="ax" style="fill:var(--text)">$60,000</text>
<text x="120" y="504" text-anchor="middle" font-weight="500">Grizzly</text>
<text x="390" y="504" text-anchor="middle" font-weight="500">Panda</text>
<text x="660" y="504" text-anchor="middle" font-weight="500">Cub</text>
[right]
journal The entry
- @dr Dr Panda, capital | 60,000
- @cr Cr Cub, capital | 60,000
```

This is Den Partners. Grizzly has $180,000 of capital, and Panda has $120,000. They share profits {60:40|sixty-forty}. Cub paid the $90,000 to Panda, for half of Panda's share. That money went into Panda's own pocket, and the partnership never saw it. [half] So all that happens on the books is that half of Panda's capital, $60,000, moves over to Cub. [dr] Debit Panda, [cr] and credit Cub. Total capital is still $300,000, and it would be the same at any price. That's the first question to ask when someone joins: who got the money?

## Paying more than the share (more)

```screen
# What if Cub pays the partnership instead?
stack max=400 Total capital with Cub's $100,000: $400,000
- @tot gray 320 $320,000 ;; Grizzly and Panda, 80%
- @twenty dark 80 $80,000 ;; Cub, 20%
stack max=400 What Cub put in: $100,000
- @put dark 80 $80,000 ;; Cub's capital
- @extra green 20 $20,000 ;; Bonus
--- @entry
# The bonus goes to the old partners
[left 56]
journal Cub joins
- @entry Dr Cash | 100,000
- @e1 Cr Cub, capital | 80,000
- @e2 Cr Grizzly, capital | 12,000
- @e2 Cr Panda, capital | 8,000
[right]
columns h=430 stacked bare
- (legend) gray Capital
- (legend) green Bonus
- @e2 Grizzly // $192,000 | 180,000 | 12,000
- @e2 Panda // $128,000 | 120,000 | 8,000
- @e1 Cub // $80,000 | 80,000 | 0
```

Now, say that Cub puts $100,000 into the partnership itself, for a 20% share. [tot] Add Cub's $100,000 to the $300,000 that was there, and total capital is $400,000. [twenty] Cub's 20% of that is $80,000. [put] But Cub paid $100,000, [extra] so that's $20,000 more than Cub gets. Under the bonus method, it's a bonus to the old partners. They built the business, and Cub is paying extra to get in. [entry] Debit cash for $100,000. [e1] Credit Cub for the $80,000. [e2] And the bonus goes to Grizzly and Panda, in their profit-and-loss ratio. That's 60% and 40%, so $12,000 and $8,000. Their capital happens to be {60:40|sixty-forty} here, too, but it's the profit ratio that counts.

## Paying less than the share (less)

```screen
# If Cub pays less, the bonus goes to Cub
eq @t ($300,000 + $60,000) × 25% | @t2 **= $90,000 for Cub**
[left 56]
journal Cub joins
- @d1 Dr Cash | 60,000
- @d2 Dr Grizzly, capital | 18,000
- @d2 Dr Panda, capital | 12,000
- @d3 Cr Cub, capital | 90,000
[right]
columns h=310 stacked bare
- (legend) gray Capital
- (legend) green Bonus
- @d2 Grizzly // $162,000 | 162,000 | 0
- @d2 Panda // $108,000 | 108,000 | 0
- @d3 Cub // $90,000 | 60,000 | 30,000
```

It can go the other way, too. Say that Cub has a skill the partnership really needs, so the others let Cub in for $60,000, and give Cub a 25% share. [t] Total capital is $300,000 plus $60,000, and 25% of that [t2] is $90,000. Cub paid only $60,000, so this time, the $30,000 bonus goes to Cub, and it comes from the old partners. [d1] Debit cash for $60,000. [d2] Take 60% of the bonus from Grizzly, and 40% from Panda. [d3] And credit Cub for the full $90,000. The steps never change. Find the new total, take the new partner's percentage, and compare it with what the new partner paid.

## The goodwill method (goodwill)

```screen
# The goodwill method makes the total bigger
stack max=500 If $100,000 buys 20%, all of it is worth $500,000
- @rec gray 400 $400,000 ;; Capital with Cub's $100,000
- @gw green 100 $100,000 ;; Goodwill
eq @i $100,000 ÷ 20% | @i2 **= $500,000**
--- @cmp
# Same deal, two methods
table Capital after Cub pays $100,000 for 20% | Bonus | Goodwill
- @g Grizzly | $192,000 | @g $240,000
- @p Panda | 128,000 | @p 160,000
- @c Cub | 80,000 | @c 100,000
- @tt (total) Total | $400,000 | $500,000
note @low If Cub paid less than the share is worth ;; Start from the old partners' side: $300,000 ÷ 75% = $400,000.
```

There's a second method. Go back to Cub paying $100,000 for 20%. [i] If 20% is worth $100,000, [i2] then the whole partnership must be worth $500,000. [rec] But the books only show $400,000. [gw] The missing $100,000 is goodwill, and it belongs to the old partners, because they built it. [cmp] Compare the two. [g] The goodwill goes 60% to Grizzly, [p] and 40% to Panda. [c] And now Cub's capital is just what Cub paid. [tt] The bonus method only moves capital around, while the goodwill method adds an asset. [low] And if Cub pays less than the share is worth, start from the old partners' side. If Cub gets 25%, their $300,000 is the other 75%, so the whole thing is worth $400,000. This time, the goodwill goes to Cub. On the exam, use the method that the question names.

## Update the old values first (revalue)

```screen
# Bring old values up to date first
table The building | Amount
- @fv Worth today | $270,000
- @bk On the books | (220,000)
- @gain (total) Gain | $50,000
stack max=50 Who gets the gain?
- @gr gray 30 $30,000 ;; Grizzly, 60%
- @pa gray 20 $20,000 ;; Panda, 40%
```

Before anyone joins, the old partners often agree to update any asset whose value has changed. [fv] Say that the building is worth $270,000, [bk] and it's on the books at $220,000. [gain] That $50,000 gain happened before Cub got there, so Cub shouldn't get any of it. Write the building up first, [gr] and give the gain to Grizzly [pa] and Panda, in their profit-and-loss ratio. Then bring Cub in, using the new balances.

## When a partner leaves (leave)

```screen
# Cub leaves with $66,000
[left 56]
journal Bonus method
- @w1 Dr Cub, capital | 50,000
- @w2 Dr Grizzly, capital | 10,000
- @w3 Dr Panda, capital | 6,000
- @w1+0.8 Cr Cash | 66,000
[right]
columns h=430 stacked bare
- (legend) gray Stays
- (legend) green Paid to Cub
- @start+1 Grizzly // $200,000 | 190,000 | @w2 10,000
- @start+1 Panda // $130,000 | 124,000 | @w3 6,000
- @start+1 Cub // $50,000 | 0 | @w1 50,000
--- @gm
# The same exit, with the goodwill method
stack max=80 $16,000 is Cub's 20% of $80,000
- @share green 16 $16,000 ;; Cub
- @rest gray 40 $40,000 ;; Grizzly
- @rest+0.6 gray 24 $24,000 ;; Panda
eq @gm $16,000 ÷ 20% | @gm2 **= $80,000 of goodwill**
note @under If Cub takes less than $50,000 ;; Under the bonus method, the difference is a bonus to Grizzly and Panda.
```

A few years later, there are three partners, who share profits {50:30:20|fifty, thirty, twenty}. Now Cub wants to leave. Cub's capital is $50,000, but the partnership agrees to pay $66,000. [w1] Cub's $50,000 comes out, all of it. The other $16,000 is a bonus to Cub, so it comes from the partners who stay. Without Cub's 20%, their ratio is 50 to 30, and that's the same as 5 to 3. [w2] Grizzly gives up five-eighths, or $10,000, [w3] and Panda gives up three-eighths, or $6,000. [gm] Under the goodwill method, the extra $16,000 is Cub's 20% of goodwill that isn't on the books yet. [gm2] Divide, and that's $80,000. [share] Cub gets $16,000 of it, [rest] and the others get their shares, too. Then Cub is paid $66,000. [under] And if Cub is willing to take less than $50,000, the bonus goes the other way, to the partners who stay.

## Shutting it down (close)

```screen
# Closing takes four steps, always in this order
svg h=188
<trail y="16" stops="s1 230, s2 637, s3 1043, s4 1450" />
<g data-at="s1"><text class="sm" x="230" y="80" text-anchor="middle"><tspan font-weight="500">1. Sell</tspan><tspan class="ax" x="230" dy="42">Turn the assets</tspan><tspan class="ax" x="230" dy="42">into cash</tspan></text></g>
<g data-at="s2"><text class="sm" x="637" y="80" text-anchor="middle"><tspan font-weight="500">2. Share</tspan><tspan class="ax" x="637" dy="42">Split the gain</tspan><tspan class="ax" x="637" dy="42">or loss 50:30:20</tspan></text></g>
<g data-at="s3"><text class="sm" x="1043" y="80" text-anchor="middle"><tspan font-weight="500">3. Creditors</tspan><tspan class="ax" x="1043" dy="42">Pay what the</tspan><tspan class="ax" x="1043" dy="42">partnership owes</tspan></text></g>
<g data-at="s4"><text class="sm" x="1450" y="80" text-anchor="middle"><tspan font-weight="500">4. Partners</tspan><tspan class="ax" x="1450" dy="42">Pay out</tspan><tspan class="ax" x="1450" dy="42">what is left</tspan></text></g>
table What Den Partners has | Amount
- @a1 Cash | $20,000
- @a2 Other assets | 460,000
- @a3 Liabilities | (100,000)
- @a4 (total) Capital | $380,000
--- @sold
# The assets sell for $260,000
table Partner | Capital | Loss | Cash
- @r1 Grizzly, 50% | $200,000 | @l1 ($100,000) | @c1 $100,000
- @r1 Panda, 30% | 130,000 | @l1 (60,000) | @c1 70,000
- @r1 Cub, 20% | 50,000 | @l1 (40,000) | @c1 10,000
- @r1 (total) Total | $380,000 | @l1 ($200,000) | @c1 $180,000
note @trap The last step does not use 50:30:20 ;; The cash follows the capital balances.
```

Now say that Cub stays, and all three decide to shut the partnership down. That's a liquidation, and it has four steps, always in the same order. [s1] Sell the assets. [s2] Share the gain or loss, in the profit-and-loss ratio. [s3] Pay the creditors. [s4] And last, pay the partners. [a1] Den Partners has $20,000 of cash, [a2] $460,000 of other assets, [a3] and $100,000 of debts. [a4] That leaves $380,000 of capital. [sold] Say that the assets sell for only $260,000. [r1] Here's where the capital accounts start. [l1] The $200,000 loss is split {50:30:20|fifty, thirty, twenty}. Now count the cash. $20,000, plus $260,000, minus $100,000 for the creditors, is $180,000. [c1] And that's what the capital balances add up to, so each partner gets exactly what's left in that partner's account. [trap] The common mistake is to split the last $180,000 {50:30:20|fifty, thirty, twenty}, too. But that ratio was only for the loss. The cash follows the capital balances.

## When an account goes below zero (below)

```screen
# If the assets sell for only $170,000
svg h=560
<path class="gr" data-at="start+0.4" data-fx="fade" d="M160 350V60M720 374V200M1280 460V360" fill="none" style="stroke:var(--track);stroke-width:200" />
<text data-at="start+0.4" x="160" y="42" text-anchor="middle" class="ax">$200,000</text>
<text data-at="start+0.4" x="720" y="182" text-anchor="middle" class="ax">$130,000</text>
<text data-at="start+0.4" x="1280" y="342" text-anchor="middle" class="ax">$50,000</text>
<path class="gr" d="M160 460V350M720 460V374" fill="none" style="stroke:color-mix(in srgb, var(--quiet) 38%, white);stroke-width:200" />
<path class="gr" data-at="loss" data-fx="undraw" data-d="1.4" data-hide="" pathLength="1000" d="M160 350V60" fill="none" style="stroke:color-mix(in srgb, var(--quiet) 38%, white);stroke-width:200;stroke-dasharray:1000 1000" />
<path class="gr" data-at="loss+0.8" data-fx="undraw" data-d="1.2" data-hide="" pathLength="1000" d="M720 374V200" fill="none" style="stroke:color-mix(in srgb, var(--quiet) 38%, white);stroke-width:200;stroke-dasharray:1000 1000" />
<path class="gr" data-at="neg-1.2" data-fx="undraw" data-d="1" data-hide="" pathLength="1000" d="M1280 460V360" fill="none" style="stroke:color-mix(in srgb, var(--quiet) 38%, white);stroke-width:200;stroke-dasharray:1000 1000" />
<path class="gr" data-at="neg" data-fx="draw" data-d="0.5" data-hide="" pathLength="1000" stroke-dasharray="1000" d="M1280 460V476" fill="none" style="stroke:var(--green);stroke-width:200" />
<path d="M0 460H1560" fill="none" class="gr" style="stroke:var(--text);stroke-width:4" />
<text data-at="loss" x="280" y="350" class="ax">Loss ($145,000)</text>
<text data-at="loss+0.6" x="280" y="400" font-weight="500">Left $55,000</text>
<text data-at="loss" x="840" y="350" class="ax">Loss ($87,000)</text>
<text data-at="loss+0.6" x="840" y="400" font-weight="500">Left $43,000</text>
<text data-at="neg-0.8" x="1400" y="350" class="ax">Loss ($58,000)</text>
<text data-at="neg" x="1400" y="400" font-weight="500">Owes $8,000</text>
<text x="160" y="530" text-anchor="middle" font-weight="500">Grizzly</text>
<text x="720" y="530" text-anchor="middle" font-weight="500">Panda</text>
<text x="1280" y="530" text-anchor="middle" font-weight="500">Cub</text>
text @ask Can Cub pay the $8,000?
--- @no
# If Cub cannot pay, the others cover it, 5 to 3
table Partner | Capital left | Cub's $8,000 | Cash
- @b1 Grizzly | $55,000 | @b1 ($5,000) | @b3 $50,000
- @b2 Panda | 43,000 | @b2 (3,000) | @b3 40,000
- @no Cub | (8,000) | 8,000 | @b3 0
- @b3 (total) Total | $90,000 | $0 | $90,000
note @yes If Cub can pay ;; Cub puts in $8,000. Grizzly gets $55,000, and Panda gets $43,000.
```

What if the sale goes really badly? Say that the assets bring in only $170,000, so the loss is $290,000. [loss] Grizzly's account drops to $55,000, and Panda's to $43,000. But Cub's share of the loss is $58,000, and Cub had only $50,000. [neg] So Cub's account goes below zero, by $8,000. That's a capital deficiency, and it means that Cub owes the partnership money. [ask] Can Cub pay it? [no] If not, the others have to cover it, 5 to 3 again. [b1] Grizzly takes $5,000 of it, [b2] and Panda takes $3,000. [b3] The partnership has $90,000 left after it pays its creditors, so Grizzly gets $50,000, and Panda gets $40,000. [yes] And if Cub does pay, nobody has to cover anything.

## Rise and fall (recap)

```screen
# Which way the capital moves
recap
- @r1 Buys in from a partner | @r1b Move capital, ignore the price
- @r2 Pays more than the share | @r2b The old partners gain
- @r3 Pays less than the share | @r3b The new partner gains
- @r4 Every bonus, gain, and loss | @r4b The profit-and-loss ratio
- @r5 The final cash | @r5b The capital balances
```

Here's the whole video on one screen. [r1] If someone buys in from a partner, [r1b] move the capital over, and ignore the price. [r2] If the new partner pays the partnership more than the share is worth on the books, [r2b] the old partners gain. [r3] If it's less, [r3b] the new partner gains. [r4] Every bonus, gain, and loss [r4b] is split in the profit-and-loss ratio. [r5] But the final cash in a liquidation [r5b] goes by the capital balances.

## Your turn (question)

Now you try one from the book. Grizzly joins Bear and Polar, and they use the bonus method. Work out who gets the bonus before you move any capital. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's capital: $85,000
[left 56]
table Step | Amount
- @m1 Total: $150,000 + $50,000 | $200,000
- @m2 Grizzly's 30% | $60,000
- @m3 Grizzly put in | (50,000)
- @m4 (total) Bonus to Grizzly | $10,000
eq @m5 $90,000 - $5,000 | @ok **= $85,000**
[right]
answers
- @w1 $84,000 ;; Split by capital
- @ok $85,000
- @w2 $90,000 ;; No bonus at all
- @w3 $95,000 ;; The wrong direction
```

Start with the total. [m1] Bear and Polar have $150,000, and Grizzly adds $50,000, so that's $200,000. [m2] Grizzly's 30% is $60,000, [m3] but Grizzly put in only $50,000. [m4] So Grizzly gets a $10,000 bonus, and it comes from Bear and Polar. They share profits and losses equally, so each one gives up $5,000. [m5] Bear had $90,000, minus $5,000, [ok] and that leaves $85,000. Now the wrong answers. [w1] $84,000 splits the bonus by their capital balances, instead of the profit ratio. [w2] $90,000 leaves Bear alone, as if there weren't any bonus. [w3] And $95,000 sends the bonus the wrong way.

## Where to go next (outro)

That's a partnership, from its first partner to its last dollar. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where one partner leaves and another one joins. [next] In the next video, we'll start on revenue, and the five steps that take every contract to the income statement. [date] See you there.
