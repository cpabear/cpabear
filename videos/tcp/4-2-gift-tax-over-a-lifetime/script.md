---
number: 4.2
title: The gift tax: // adding up a lifetime
subtitle: Why the same gift can be free, or cost $608,000
bear: bicycle
---

## Two gifts, one tax bill (hook)

```screen
# The same gift, and only one of them pays
[left 42]
image four-envelopes 1:1 w=430
[right]
table In 2027 | Rosa | Milo
- @g Taxable gifts | $3,000,000 | $3,000,000
- @t Gift tax | @r $0 | @m **$608,000**
```

Rosa and her brother Milo each give away a lot of money in 2027. [g] After the exclusions and deductions, each of them has $3 million of taxable gifts. It's the same amount, in the same year, under the same law. [t] [r] Rosa owes nothing. [m] Milo owes $608,000. [title] That's because the gift tax doesn't start over on January 1. It remembers. In this video, we'll add up Milo's gifts over the years, find the point where the tax starts, and see what's left for the estate tax.

## A total that never resets (line)

```screen
# Milo's total crosses the line in 2027
svg h=612
<path d="M0 502H1680" stroke="var(--text)" stroke-width="3" />
<column x="60" y="276" width="260" height="224" class="gray" data-at="a" />
<column x="560" y="276" width="260" height="224" class="gray" data-at="b" />
<column x="560" y="108" width="260" height="164" class="dark" data-at="b" />
<column x="1060" y="108" width="260" height="392" class="gray" data-at="c" />
<column x="1060" y="67" width="260" height="37" class="dark" data-at="c" />
<column x="1060" y="24" width="260" height="39" class="green" data-at="over" />
<g data-at="l1"><path d="M480 80H980" stroke="var(--text)" stroke-width="4" stroke-dasharray="16 12" /><text x="690" y="50" text-anchor="middle" font-weight="500">$15,000,000</text></g>
<g data-at="l2"><path d="M980 67H1680" stroke="var(--text)" stroke-width="4" stroke-dasharray="16 12" /><text x="1356" y="129" font-weight="500">$15,480,000</text><text class="ax" x="1356" y="175">Line for 2027</text></g>
<text data-at="over+0.4" x="1356" y="34" font-weight="500">$1,520,000 over</text>
<g data-at="a"><text x="190" y="558" text-anchor="middle" font-weight="500">2025</text><text class="ax" x="190" y="606" text-anchor="middle">$8,000,000</text></g>
<g data-at="b"><text x="690" y="558" text-anchor="middle" font-weight="500">2026</text><text class="ax" x="690" y="606" text-anchor="middle">$14,000,000</text></g>
<g data-at="c"><text x="1190" y="558" text-anchor="middle" font-weight="500">2027</text><text class="ax" x="1190" y="606" text-anchor="middle">$17,000,000</text></g>
```

The last video showed what counts as a taxable gift for one year. Now we put the years together. Milo sold his company, and he started giving the money away. [a] In 2025, he made $8 million of taxable gifts. [b] In 2026, it was $6 million more, so his total was $14 million. [l1] There's a line that he can go up to without paying. It's called the basic exclusion amount, and for 2026, it was $15 million. So he was still under it. [c] In 2027, he gives another $3 million, and that takes him to $17 million. [l2] The line went up a little, to $15,480,000. [over] But he's gone past it, by $1,520,000. That's the part that gets taxed. Rosa has given only $51,000 before this year, so she's nowhere near it.

## The credit (credit)

```screen
# The credit is the tax on the first $15,480,000
chart h=500 x=0..18 y=0..8000000:4000000 $ xt="0 First gift, 8 2025, 14 2026, 17 2027" right=330
- @cr hline gray 6137800 at=0.8,7070000 ;; Credit for 2027: $6,137,800
- @tax line dark 0,0 1,345800 14,5545800 17,6745800
- @d1 dot dark 14,5545800
- @d0 dot gray 15.48,6137800
- @d2 dot green 17,6745800 ;; $608,000 over
text @rate The rates start at 18%, and reach ==@top 40% after the first $1,000,000==
```

On a tax return, though, the line isn't an exclusion. It's a credit. Here's how that works. [tax] There's a tax on every taxable gift, even the very first one. For a while, a credit pays it. [rate] The rates start at 18%, [top] and once your lifetime total passes $1 million, you're at 40% for good. So Milo's tax has been adding up since 2025. [cr] Against that, he gets the unified credit. It's just the tax on the exclusion amount. For 2027, [d0] the tax on $15,480,000 is $6,137,800, so that's the credit. [d1] In 2026, his tax was still under his credit, so he paid nothing. [d2] In 2027, it's over. An exam question may give you the exclusion or the credit. They're two ways to say the same thing.

## Line by line (work)

```screen
# The tax on all of it, less what came before
[left 68]
table Milo in 2027 | Tax
- @w1 On all gifts so far, $17,000,000 | $6,745,800
- @w2 On the earlier gifts, $14,000,000 | (5,545,800)
- (total) @w3 On the 2027 gifts | $1,200,000
- @w4a Credit: $6,137,800, less $5,545,800 used | @w4 (592,000)
- (total) @w5 Gift tax due | $608,000
[right]
image gift-estate-vault 1:1 w=360
```

So here's the real computation, in order. [w1] Take the tax on every taxable gift of his life, all $17 million. That's $6,745,800. [w2] Then take off the tax on the earlier gifts. [w3] What's left is the tax on this year's gifts, and it's $1,200,000. That's 40% of $3 million, because he was already in the top bracket when the year began. [w4a] Now the credit. He gets the credit for 2027, but it covers his whole life, too. His earlier gifts have already used $5,545,800 of it. [w4] So only $592,000 is left. [w5] He owes $608,000.

## The shortcut (short)

```screen
# The shortcut gets there faster
table If Milo's 2027 gifts are | $3,000,000 | $1,000,000
- @s0 Lifetime total | $17,000,000 | @q0 $15,000,000
- @s1 Covered by the line for 2027 | (15,480,000) | @q1! (15,000,000)
- (total) @s2 Over the line | $1,520,000 | @q1! $0
- @s3 Tax at 40% | **$608,000** | @q1! 0
note @new A higher line is new room ;; @new2 $480,000 more in 2027, even for somebody who had used it all
```

There's a faster way, and it's fine for most questions. [s0] Take his lifetime total, [s1] and subtract this year's exclusion amount. [s2] He's $1,520,000 over. [s3] Then take 40% of that, and it's the same $608,000. Now change one fact. What if he'd given only $1 million in 2027? [q0] That would put him at $15 million. [pause 1.5] [q1] He's under the line for 2027, so he wouldn't pay a dollar. [new] And look at what happens when the line goes up. It rose by $480,000 from 2026 to 2027. [new2] So somebody who'd used all $15 million in 2026 could give another $480,000 in 2027, and still not pay.

## At death (death)

```screen
# Rosa's gifts come back at her death
[left 66]
stack max=17.5 If Rosa dies in 2027
- @e gray 13 $13,000,000 ;; Taxable estate
- @l green 3.051 $3,051,000 ;; Lifetime gifts
- (mark) @m 15.48 $15,480,000
eq @x $16,051,000 | - $15,480,000 | @x2 **= $571,000 over**
[right]
image gift 1:1 w=370
--- @port
# Gil can leave Rosa the part he didn't use
[left 66]
stack max=25.48 Rosa's exclusion, if Gil dies first
- @own gray 15.48 $15,480,000 ;; Her own, for 2027
- @du green 10 $10,000,000 ;; What Gil didn't use
text @el His estate has to ==@el2 file a return on time==, and elect it
[right]
image roth-trad-buckets 1:1 w=370
```

So did Rosa get away with it? Not completely. The estate tax uses the same line. Say that she dies later in 2027, [e] with a taxable estate of $13 million. That's under $15,480,000. [l] But the taxable gifts that she made in her lifetime get added back, all $3,051,000. [m] [x] Now she's at $16,051,000, [x2] and that's $571,000 over. At 40%, it's $228,400 of estate tax. So a gift doesn't get around the line. It uses it up early. [port] But a married couple has two of them. Suppose that Gil had died first, that year, and his gifts and his estate had used only $5,480,000. [own] Then Rosa would have her own exclusion, [du] and the $10 million that he left unused. [el] It isn't automatic, though. [el2] His estate has to file an estate tax return on time, and elect to pass it on.

## Pay it now, or pay it later (now)

```screen
# Past the line, a gift can cost less than an estate
[left 66]
stack @kk max=2.8 Milo keeps $2,800,000 until he dies
- @k1 gray 1.68 $1,680,000 ;; Ada gets
- @k2 dark 1.12 $1,120,000 ;; Estate tax: 40% of $2,800,000
stack max=2.8 Milo gives Ada $2,000,000 now
- @n1 green 2 $2,000,000 ;; Ada gets ==@ah $320,000 more==
- @n2 dark 0.8 $800,000 ;; Gift tax: 40% of $2,000,000
note @yr If he dies within 3 years ;; @yr2 The $800,000 goes back into his estate, and the saving is gone
[right]
image family-papers 1:1 w=370
```

Now back to Milo. He's past the line, so anything more is taxed at 40%, now or when he dies. Does it matter which? [kk] Say that he has $2,800,000 left for his niece, Ada, beyond what his annual exclusions cover. If he keeps it, the estate tax is 40% of the whole thing. [k2] That's $1,120,000, [k1] and Ada gets the rest. The tax is even charged on the money that pays the tax. [n1] Or he gives her $2 million now, [n2] and pays $800,000 of gift tax out of his own pocket. That's 40% of only what she gets. He's used the same $2,800,000, and [ah] she's $320,000 ahead. But he has to live a while. [yr] If he dies within 3 years of the gift, [yr2] that $800,000 of gift tax is added back to his estate, and taxed. Then the saving is gone.

## The whole thing (recap)

```screen
# Add up a lifetime, then find the line
[left 66]
recap
- @r1 Taxable gifts | @r1b Every year so far, added together
- @r2 The line | @r2b This year's exclusion amount
- @r3 Above the line | @r3b Taxed at 40%
- @r4 At death | @r4b Add the lifetime gifts to the estate
- @r5 Tax on a gift | @r5b Charged only on what they receive
[right]
image cabin 1:1 w=360
```

So here's what to do with one of these. [r1] [r1b] Add up every taxable gift, from all of the years. [r2] [r2b] Compare it with the exclusion amount for the year that you're in. [r3] [r3b] Only the part above it is taxed, at 40%. [r4] [r4b] When somebody dies, their lifetime gifts go on top of the estate. [r5] [r5b] And a gift tax is charged only on what the other person gets. An estate tax is charged on everything.

## One from the book (question)

Here's one from the chapter. Dana makes gifts in two years, and the exclusion amount goes up in between. The question asks about the second year. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Dana goes $520,000 past the 2027 line
[left 54]
table Dana's gifts | Amount
- @a1 2026 | $12,000,000
- @a2 2027 | 4,000,000
- @a3 Exclusion for 2027 | (15,480,000)
- (total) @a4 Over the line | $520,000
- @a5 Tax at 40% | $208,000
[right]
answers
- @x0 $0 ;; Looks at 2027 alone
- @ok $208,000
- @x4 $400,000 ;; Uses the 2026 line
- @x16 $1,600,000 ;; Forgets the credit
```

Add up the lifetime. [a1] $12 million, [a2] and $4 million, makes $16 million. [a3] Take off the exclusion for 2027, $15,480,000. [a4] Dana's over by $520,000, [a5] and 40% of that [ok] is $208,000. Now the wrong ones. [x0] Zero compares only the $4 million with the line, as if every year started fresh. [x4] $400,000 uses the $15 million from 2026, so it misses the new room. [x16] And $1,600,000 taxes the whole $4 million. That's the tax before the credit, and there was still some credit left.

## Where to go next (outro)

So before you tax a gift, ask what came before it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that corrects a draft Form 709. [next] So far, a gift has just been an amount. In the next video, Rosa has to choose what to give, and one property saves a lot more than another one that's worth the same. [date] See you there.
