---
number: 1.3
title: AMT: what is added back, // and the credit that comes back
subtitle: A second tax on shares she hasn't sold
bear: scale
---

## A line on Dana's return (hook)

```screen
# Where does this $1,200 come from?
[left 52]
doc Dana's tax for 2026 ;; Draft
- @reg Regular tax | $24,800
- (hl@amt) @amt Alternative minimum tax | 1,200
- @tot Total | $26,000
[right]
table Her Kodiak shares | 2026
- @b Bought | 1,000
- @s Sold | 0
- @c Cash from them | $0
```

This is Dana's tax return for 2026. We're back with her options, from two videos ago. She used her {ISOs|I S O's} to buy [b] 1,000 shares of Kodiak. She paid $10 a share, and they were worth $50. [s] She hasn't sold any of them, [c] so she hasn't made any money yet. [reg] And there's no regular tax on it. That's the good thing about an {ISO|I S O}. [amt] But then there's this line. It says that she owes another $1,200, for the alternative minimum tax. [tot] So where did that come from? And does she ever get it back? [title] In this video, we'll build her AMT from the top. Then we'll sell the shares, and watch what happens to that $1,200.

## A second tax (two)

```screen
# Figure the tax twice, and pay the higher one
table | Regular tax | Minimum tax
- @r1 Deductions | @a1 The usual ones | @b1 Some are added back
- @r2 Exemption | @a2 None | @b2 A large one
- @r3 Rates | @a3 10% to 37% | @b3 26% and 28%
- @r4 Long-term gains | @a4 0%, 15%, or 20% | @b4 The same
```

The REG videos left this one out, so let's start from the beginning. The alternative minimum tax, or AMT, is a second way to figure the same person's tax. You do it the regular way first. Then you do it again, with other rules. [r1] [a1] The regular tax lets you take the usual deductions. [b1] The second way adds some of those back. [r2] [a2] [b2] Then it takes off one large exemption. [r3] [a3] And in place of all those brackets, [b3] it has just two rates, 26% and 28%. [r4] [a4] [b4] Long-term gains keep their usual low rates either way. What you get from the second way is called the tentative minimum tax. If it's higher than the regular tax, you pay the difference, too. That difference is the AMT.

## Dana's second tax (build)

```screen
# Add things back, then take off the exemption
bridge h=520 $
- @ti (start) Taxable income | 134,000
- @sd gray Standard deduction | +16,100
- @iso green Her ISO | +40,000
- @amti (total) AMTI | 190,100
- @ex Exemption | -90,100
- @base (total) AMT base | 100,000
--- @calc
# The difference is the AMT
[left 68]
table Dana in 2026 | Tax
- @t1 Minimum tax: $100,000 × 26% | $26,000
- @t2 Regular tax | (24,800)
- (total) @t3 AMT | $1,200
note @big The exemption shrinks at higher incomes ;; @shr 50 cents for each dollar of AMTI over $500,000
[right]
image option-shares 1:1 w=360
```

So let's build Dana's. She's single. [ti] Start with her regular taxable income, $134,000. [sd] The AMT doesn't allow the standard deduction, so add it back. For 2026, that's $16,100. [iso] And here's the big one. When she bought the shares, she was $40 a share ahead. That's $40,000, and the AMT counts it in the year that she buys, as long as she still has the shares on December 31. [amti] Now we're at $190,100. That's called alternative minimum taxable income, or {AMTI|A M T I}. [ex] Then take off the exemption. For a single person in 2026, it's $90,100. [base] And that leaves an even $100,000. [calc] [t1] At 26%, her tentative minimum tax is $26,000. [t2] Her regular tax is $24,800, [t3] so she owes $1,200 more. Without those shares, she'd owe no AMT at all. [big] If the bargain element had been huge, it would've hurt her twice. Over $500,000 of {AMTI|A M T I}, [shr] a single person loses 50 cents of the exemption for each extra dollar.

## Which part comes back (kinds)

```screen
# Does the difference turn around later?
buckets h=180
- @def ![roth-trad-buckets] Deferral items ;; They only change the year
  - @d1 ISO stock: added now, off later
  - @d2 Depreciation: added now, off later
  - @d3 ==@d3 The AMT becomes a credit==
- @exc ![w2] Exclusion items ;; They never turn around
  - @e1 Standard deduction
  - @e2 State and local taxes
  - @e3 Private activity bond interest
```

Now, is that $1,200 gone? It depends on what caused it. [def] Some items only change when the income is taxed. They're called deferral items. [d1] Dana's stock is one. The AMT counts that $40,000 now, so it won't count it again when she sells. [d2] Depreciation is another. On some property, it's slower for the AMT, so you add the difference in the early years, and it comes off in the later ones. [d3] When items like these cause the AMT, you get it back as a credit. [exc] But others never turn around. They're called exclusion items. [e1] The AMT never allows the standard deduction, [e2] or the deduction for state and local taxes. [e3] And it counts the interest on private activity bonds, which the regular tax never does. If those cause the AMT, it's gone for good.

## How much comes back (measure)

```screen
# Work it again, with only the exclusion items
table If in 2026 she has | Her ISO | $40,000 of bond interest | Both
- @m1 AMT | $1,200 | @b1 $1,200 | @c1 $11,600
- @m2 With exclusion items only | @a2 0 | @b2 1,200 | @c2 1,200
- (total) @m3 Credit | @a3 $1,200 | @b3 $0 | @c3 $10,400
```

So how much of her AMT comes back? Work it one more time, with only the exclusion items. [m1] [m2] For Dana, that's just the standard deduction. Leave the stock out, and her base drops from $100,000 to $60,000. The minimum tax on that is $15,600, and that's well below her regular tax. [a2] So there'd be no AMT. [m3] [a3] The stock caused all of it, and all $1,200 becomes a credit. Now change the facts. She has no stock, but she has $40,000 of interest on private activity bonds. [b1] It's the same $40,000, so it's the same $1,200. [b2] But this one's an exclusion item, [b3] so there's no credit. It's the same tax, and she never sees it again. And if she has both? [c1] The AMT is $11,600. [c2] The bonds and the standard deduction would cause $1,200 of that by themselves. [c3] So the credit is the other $10,400.

## The year she sells (sale)

```screen
# The same shares have two bases
table Dana in 2027 | Regular tax | Minimum tax
- @bas Basis of a share | @ba $10 | ==@bb $50==
- @g Gain, at $80 a share | @ga $70,000 | @gb $30,000
- @t Tax on the gain, at 15% | @ta $10,500 | @tb $4,500
- @o Tax on her other income | 25,100 | 15,600
- (total) @tot Total | @tta $35,600 | @ttb $20,100
```

Back to Dana, and just the stock. On December 1, 2027, she sells all 1,000 shares at $80. [bas] [ba] For regular tax, her basis is the $10 that she paid. [bb] For the AMT, it's $50, because the AMT already counted the other $40. This is the step that people forget. [g] [ga] So her regular gain is $70,000, [gb] but her AMT gain is only $30,000. There's the turnaround. We added $40,000 in 2026, and we take $40,000 off in 2027. [t] [ta] [tb] Both gains are taxed at 15%. [o] Then say that her other income adds $25,100 of regular tax, and $15,600 of minimum tax. [tot] [tta] That's $35,600, [ttb] against $20,100. The regular tax is higher, so there's no AMT this time. And there's something else in that gap.

## The credit (credit)

```screen
# The $1,200 goes across, and comes off
svg h=640
<path d="M0 502H500" stroke="var(--text)" stroke-width="3" /><path d="M960 502H1460" stroke="var(--text)" stroke-width="3" />
<g data-at="y1"><text x="0" y="40" font-weight="500">2026</text></g>
<g data-at="y2"><text x="960" y="40" font-weight="500">2027</text></g>
<column x="0" y="221.4" width="200" height="278.6" class="gray" data-at="y1" />
<column x="300" y="221.4" width="200" height="278.6" class="gray" data-at="y1" />
<rect x="300" y="204.9" width="200" height="13.5" fill="var(--green)" data-at="amt" data-fx="fade" data-hide="1" />
<g data-at="y1"><text x="100" y="552" text-anchor="middle" font-weight="500">$24,800</text><text class="ax" x="100" y="598" text-anchor="middle">Regular tax</text></g>
<g data-at="y1"><text x="400" y="552" text-anchor="middle" font-weight="500">$26,000</text><text class="ax" x="400" y="598" text-anchor="middle">Minimum tax</text></g>
<g data-at="amt+0.3"><text x="400" y="180" text-anchor="middle" font-weight="500">$1,200 of AMT</text></g>
<arrow x="560" y="300" width="340" class="green" data-at="car" text="$1,200 credit" />
<column x="960" y="113.5" width="200" height="386.5" class="gray" data-at="y2" />
<bar x="960" y="97" width="200" height="13.5" class="hatch" data-at="off" />
<column x="1260" y="274.1" width="200" height="225.9" class="gray" data-at="y2" />
<g data-at="off+0.3"><text x="1190" y="116" font-weight="500">$1,200 comes off</text></g>
<g data-at="floor"><path d="M960 274.1H1680" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1500" y="250">No lower</text></g>
<g data-at="y2"><text x="1060" y="552" text-anchor="middle" font-weight="500">$35,600</text><text class="ax" x="1060" y="598" text-anchor="middle">Regular tax</text></g>
<g data-at="y2"><text x="1360" y="552" text-anchor="middle" font-weight="500">$20,100</text><text class="ax" x="1360" y="598" text-anchor="middle">Minimum tax</text></g>
--- @room
# The credit can only use the room there is
table tight | Dana's 2027 | With less regular tax
- Regular tax | $35,600 | @less $20,600
- Minimum tax | (20,100) | @less (20,100)
- (total) @rm Room | $15,500 | @rm2 $500
- @u Credit used | $1,200 | @u2 $500
- @cf0 Carried to 2028 | 0 | @cf $700
text @fwd It never expires, but it ==@fwd+1.5 never goes back==
```

Here are both years. [y1] In 2026, the minimum tax was higher, [amt] and the extra $1,200 was her AMT. [car] It became a credit, and it moved to the next year. [y2] In 2027, the regular tax is far above the minimum tax, so there's room. [off] All $1,200 comes off, and she pays $34,400. [floor] There's one limit. The credit can bring her down to that year's minimum tax, and not a dollar lower. [room] So the room matters. [rm] Dana had $15,500 of it, [u] and she used the whole credit, [cf0] with nothing left over. [less] But say that her regular tax had been $20,600. [rm2] That's only $500 of room, [u2] so she'd use $500, [cf] and the other $700 would keep waiting. [fwd] It never expires, but it only goes forward. And she didn't have to sell to use it. Any later year with room will do. So look at both years together. She didn't pay $1,200 more. She paid it a year sooner.

## The whole thing (recap)

```screen
# Two taxes, two years, and one credit
[left 66]
recap
- @r1 AMTI | @r1b Taxable income plus add-backs
- @r2 Minimum tax | @r2b 26% or 28%, after the exemption
- @r3 AMT | @r3b The part above the regular tax
- @r4 The credit | @r4b AMT less the exclusion items' share
- @r5 Using the credit | @r5b Down to the minimum tax only
[right]
image foreign-tax-baskets 1:1 w=360
```

So when a question brings up the AMT, go in this order. [r1] [r1b] Start with taxable income, and add things back. [r2] [r2b] Take off the exemption, and use the AMT's own rates. [r3] [r3b] Compare that with the regular tax, and the AMT is only the difference. [r4] [r4b] Take out whatever the exclusion items cause by themselves, and the rest is a credit. [r5] [r5b] And use it in any later year, down to the minimum tax. When you see an {ISO|I S O}, do that twice. Once for the year she buys, and once for the year she sells.

## One from the book (question)

Here's one from the chapter, and it's short. Alex owes AMT, and there are four things that could've caused it. Only one of them leaves Alex with a credit. For each one, ask if it ever turns around. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only depreciation turns around
[left 38]
table Equipment | For AMT
- @e Early years | Added
- @l Later years | Taken off
text @same The same total in the end
[right]
answers
- @x1 The add-back of state and local income taxes ;; Never deductible for AMT
- @x2 The add-back of the standard deduction ;; Never allowed for AMT
- @x3 Interest on private activity bonds... ;; Regular tax never taxes it
- @ok The AMT depreciation adjustment on equipment
```

Think about the equipment. [e] In the early years, the AMT allows less depreciation, so you add the difference. [l] In the later years, it allows more, and the difference comes off. [same] Over the whole life, it's the same total. Only the years are different. [ok] So that's the deferral item, and the AMT it causes becomes a credit. The other three never turn around. [x1] State and local taxes aren't deductible for the AMT this year, or any other year. [x2] The standard deduction isn't, either. [x3] And the bond interest is never taxed for regular tax, so there's no later year when the two would even out.

## Where to go next (outro)

So Dana's $1,200 wasn't lost. It was only early. [links] The full chapter is free on cpabear.com, along with practice questions on every step of this. [next] In the next video, a mother gives her bonds to her son, so that his low rate applies to the interest. We'll see how much of that really works. [date] See you there.
