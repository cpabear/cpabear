---
number: 10.4
title: Buying back shares: // sale or dividend
subtitle: Count the whole family's stock
bear: pie
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## A $25,000 argument (hook)

```screen
[left 44]
image shareholders 1:1 w=430
[right]
# Who was right about the $25,000?
table Davis's stock | Amount
- @a What he paid | $25,000
- @b What he got back | $25,000
- @c Taxed as a sale | @c1 $0
- @d Taxed as a dividend | @d1 $25,000
small @sc United States v. Davis, Supreme Court, 1970
```

Here's a real case. A taxpayer named Davis had some preferred stock in a company, [a] and he'd paid $25,000 for it. In 1963, the company bought it back, [b] for the same $25,000. [c] [c1] So he called it a sale, with no gain, and no tax. [d] [d1] The IRS said that it was really a dividend, and it taxed the whole amount. [sc] They went all the way to the Supreme Court, and Davis lost. His family was a big reason. [title] In this video, a father sells shares back to his own company. We'll see when that's a sale, and when it's a dividend.

## Why it matters (stakes)

```screen
# A sale lets him use his basis
[left 70]
table Leo sells 400 shares to Koala | A sale | A dividend
- @a Cash | $400,000 | @a2 $400,000
- @b Basis of those shares | (40,000) | @b2 0
- (total) @c Taxed | $360,000 | @c2 $400,000
- @d Tax at 20% | $72,000 | @d2 $80,000
text @e The unused basis ==@e+1.4 usually moves to the shares he keeps==
[right]
image milk-dividend 1:1 w=340
```

Leo runs Koala Inc., and he's ready to slow down. So he plans to sell 400 of his shares back to the company, [a] for $400,000. If that's a sale, [b] he takes off his basis, which is $40,000, [c] and he's taxed on $360,000. [d] Say that his rate is 20%, for gains and for dividends. That's $72,000. [a2] If it isn't a sale, it goes through the three layers from the video on dividends. Koala has plenty of earnings and profits, so the first layer takes it all. [b2] No basis, [c2] $400,000 of income, [d2] and $80,000 of tax. [e] The basis isn't lost. It usually moves to the shares that he still owns. And if Leo has a big capital loss from somewhere else, it can wipe out a gain. It can hardly touch a dividend.

## Leo on his own (alone)

```screen
# If only Leo's own shares counted
svg h=400
<text data-at="a" x="0" y="36" font-weight="500">Before: 1,000 shares</text>
<bar x="0" y="62" width="1000" height="62" class="green" data-at="b" />
<g data-at="b+0.4"><text x="0" y="172">Leo: 600, or 60%</text></g>
<bar x="1012" y="62" width="492" height="62" class="gray" data-at="o" />
<g data-at="o+0.4"><text class="ax" x="1012" y="172">Opal: 300</text></g>
<bar x="1516" y="62" width="164" height="62" class="gray" data-at="m" />
<g data-at="m+0.4"><text class="ax" x="1516" y="172">Mira: 100</text></g>
<text data-at="c" x="0" y="260" font-weight="500">After: 600 shares</text>
<bar x="0" y="286" width="552" height="62" class="green" data-at="d" />
<g data-at="d+0.4"><text x="0" y="396">Leo: 200, or 33.3%</text></g>
<bar x="564" y="286" width="832" height="62" class="gray" data-at="d+0.6" />
<g data-at="d+1"><text class="ax" x="564" y="396">Opal: 300</text></g>
<bar x="1408" y="286" width="272" height="62" class="gray" data-at="d+0.6" />
<g data-at="d+1"><text class="ax" x="1408" y="396">Mira: 100</text></g>
list ticks
- @t1 (v@v1) Less than 50% of the votes
- @t2 (v@v2) Less than 80% of what he had: 80% × 60% = 48%
```

So which one is it? The main test looks at how much of the company he gives up. [a] Koala has a thousand shares, all with a vote. [b] Leo has 600. [o] His daughter, Opal, has 300. [m] And Mira, who runs the finances, has 100. [c] After the buyback, there are only 600 shares left. That's easy to miss. [d] So Leo has 200 out of 600, and that's a third. To be a sale, he has to pass two parts. [t1] He has to end up with less than half of the votes, [v1] and he does. [t2] And he has to have less than 80% of the share that he had before. 80% of 60% is 48%, [v2] and he's under that, too. So that would be a sale, if his own shares were all that counted.

## His daughter's shares (family)

```screen
# The law counts Opal's shares as his
svg h=400
<text x="0" y="36" font-weight="500">Before: 1,000 shares</text>
<bar x="0" y="62" width="1000" height="62" class="green" />
<text class="ax" x="0" y="172">Leo: 600</text>
<bar x="1012" y="62" width="492" height="62" class="gray" data-out="o" />
<bar x="1012" y="62" width="492" height="62" class="green" data-at="o" />
<text class="ax" x="1012" y="172">Opal: 300</text>
<bar x="1516" y="62" width="164" height="62" class="gray" />
<text x="1680" y="36" text-anchor="end" font-weight="500" data-at="p1">90% counts as Leo's</text>
<text x="0" y="260" font-weight="500">After: 600 shares</text>
<bar x="0" y="286" width="552" height="62" class="green" />
<text class="ax" x="0" y="396">Leo: 200</text>
<bar x="564" y="286" width="832" height="62" class="gray" data-out="o" />
<bar x="564" y="286" width="832" height="62" class="green" data-at="o" />
<text class="ax" x="564" y="396">Opal: 300</text>
<bar x="1408" y="286" width="272" height="62" class="gray" />
<text x="1680" y="260" text-anchor="end" font-weight="500" data-at="p2">83.3% counts as Leo's</text>
list ticks
- @t1 (x@v1) Less than 50% of the votes
- @t2 (x@v2) Less than 80% of what he had: 80% × 90% = 72%
--- @who
# Whose shares count as Leo's?
buckets h=180
- @y ![three-folders] Counted
  - @y1 His wife
  - @y2 His children and grandchildren
  - @y3 His parents
- @n ![ski-factory] Not counted
  - @n1 His brothers and sisters
  - @n2 His grandparents
small @ent Shares held by his partnerships, corporations, and trusts can count, too
text @dv Davis's wife and children had ==@dv+0.8 750 of the 1,000 common shares==
```

But they aren't. [o] The law treats Opal's shares as if they were Leo's. So he starts with 900 out of a thousand, [p1] and that's 90%. He ends with 500 out of 600. [p2] That's 83.3%. Is it less than half? [t1] [v1] No. Is it less than 80% of what he had? [t2] That's 72%, [v2] and no. Leo sold two thirds of his stock, but to the tax law, almost nothing changed. So it's a dividend. [who] So whose shares do you count? [y] [y1] His wife, [y2] his children and grandchildren, [y3] and his parents. [n] But [n1] not his brothers and sisters, [n2] and not his grandparents. [ent] And if he's in a partnership, a corporation, or a trust that owns shares, some of those can count, too. That's what happened to Davis. [dv] His wife and children had 750 shares of the common stock, and he had the other 250. So in the law's eyes, he owned all of it before, and all of it after.

## What if she's his sister? (try)

```screen
[left 56]
# Now the 300 shares are his sister's
table Leo and Koala | Shares
- @s1 Leo has, of 1,000 | 600
- @s2 Koala buys back | 220
- @s3 His share after | ?
- @s4 Passes both parts? | ?
[right]
countdown
image empty-lot 1:1 w=280
```

You try one. Let's change the family. [s1] Now those 300 shares belong to Leo's sister. [s2] And Koala buys back only 220 of his. [s3] What share of the company does he have left? [s4] And does he pass both parts of the test? [stop] Stop the video here, and work it out. [pause 8]

## Close, but not enough (close)

```screen
# Under half, but not under 48%
table His sister's shares don't count | Buy back 220 | Buy back 240
- @a Leo's shares | 380 | @a2 360
- @b All of the shares | 780 | @b2 760
- @c His share | 48.7% | @c2 47.4%
- @d Less than 50%? | Yes | @d2 Yes
- @e Less than 48%? | No | @e2 Yes
```

His sister's shares don't count. [a] So Leo has 380 left, [b] out of 780. [c] That's 48.7%. [d] It's less than half, so the first part is fine. [e] But 80% of 60% is 48%, and he's just over it. So he misses. Now watch what happens [a2] if Koala buys 240 shares instead. [b2] It's 360 out of 760, [c2] and that's 47.4%. [d2] [e2] He passes both. So for 20 more shares, there's nothing left to argue about. So do this math before anybody signs.

## The other ways (other)

```screen
# Pass any one of these, and it's a sale
[left 68]
table The test | What it takes
- @a A big enough drop | Under 50%, and under 80% of before
- @b A meaningful drop | It depends on the facts
- @c Selling everything | No shares left, his or his family's
- @d The company shrinks | It gives up part of its business
text @dav Davis tried the second one, but ==@dn his share never went down==
[right]
image safe 1:1 w=360
```

And that test isn't the only one. [a] The big drop is the one with the numbers. [b] There's a looser one, for a drop that's meaningful. With his sister, Leo went from more than half to less than half, so he might win on that. But he can't be sure. [dav] It's the one that Davis lost on. He had a good business reason for the buyback, but the Court said that doesn't matter. The owner's share has to go down in a meaningful way, [dn] and his didn't go down at all. [c] The third way is to sell everything. [d] And the last one looks at the company, and not at Leo. Let's do those two.

## Selling all of it (leave)

```screen
# Leo can leave, and Opal can stay
[left 68]
table Koala buys all 600 of his shares | Counts as Leo's
- @a Opal still has 300 of 400 | 75%
- @b If he gives up counting hers | @b2 0%, so it's a sale
[right]
image deed 1:1 w=360
--- @mean
# He has to really leave
[left 64]
list check
- @c1 He's not an officer, a director, or an employee
- @c2 He gets no shares for 10 years
- @c3 He files an agreement with the IRS
small @l Shares moved between them in the last 10 years, to save tax, can spoil this
[right]
image camp 1:1 w=380
```

Opal is his daughter again, and this time, Leo sells all 600. But Opal still has 300 out of 400, [a] so by the family rule, he'd still own 75%. The law has a way out. [b] If he really leaves, he can ask not to count her shares. [b2] Then he's at zero, and it's a sale. [mean] But he has to mean it. [c1] He can't stay on as an officer, a director, or an employee. [c2] For ten years, he can't get any shares back, unless he inherits them. [c3] And he has to file an agreement that says so. Koala can still owe him money. [l] And look closely if shares moved between him and Opal in the last ten years. Doing that to save tax can spoil it.

## When the company shrinks (shrink)

```screen
# Koala closes one of its two businesses
[left 70]
table @tb It buys 20% of everyone's shares | Before | After
- @a Leo's shares | 600 | @a2 480
- @b All of the shares | 1,000 | @b2 800
- @c His own share | 60% | @c2 60%
list ticks
- @d1 (v@d1) It ran both businesses for at least 5 years
- @d2 (v@d2) It still runs the other one
- @d3 (v@d3) Leo is a person, not a corporation
[right]
image scorp-basis-waterfall 1:1 w=340
```

Now the last one. Say that Koala makes tents, and it also rents them out. It's done both for more than five years. This year, it sells the rental business, [tb] and it uses that money to buy back 20% of everybody's shares. [a] [b] [c] Leo had 60% of the company, [a2] [b2] [c2] and he still has 60%. So as an owner, nothing changed. But the company did. It really got smaller. It's called a partial liquidation. [d1] It ran both businesses for five years, and it didn't buy the one that it sold in a taxable deal. [d2] It's still running the other one. [d3] And Leo is a person. So for him, it's a sale. If one of the owners were a corporation, it'd have to pass one of the other tests.

## Before anybody signs (recap)

```screen
# Work it out before the buyback
[left 66]
recap
- @r1 Count | @r1b His shares, plus his family's
- @r2 Divide | @r2b By the shares that are left
- @r3 Test | @r3b Under 50%, and under 80% of before
- @r4 If it misses | @r4b Buy more, or buy it all
- @r5 If nothing works | @r5b E&P, then basis, then gain
[right]
image buy-back 1:1 w=360
```

So here's what you do. [r1] Count his shares, [r1b] and then add his family's. [r2] For the after number, [r2b] divide by what's left, and not by what there was. [r3] Then see if he's [r3b] under half, and under 80% of where he started. [r4] If he misses, [r4b] see if a bigger buyback would fix it, or if he's ready to leave. [r5] And if nothing works, the check goes through the layers. [r5b] It's a dividend as far as the company's earnings go, then basis, and then gain.

## One from the book (question)

Here's one from the book, with another father and another daughter. First, decide whose shares count. Then use only the numbers that you need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sam still has more than half
[left 56]
table With his daughter's | Before | After
- @a Sam's shares | 50 | @a2 20
- @b Pat's shares | 20 | @b2 20
- @c Out of | 100 | @c2 70
- (total) @d Counts as Sam's | 70% | @d2 57.1%
text @e E&P is only ==@e+0.8 $120,000==
[right]
answers
- @x1 $0 ;; Leaves out Pat's shares
- @x2 $105,000 ;; Takes off his basis
- @ok $120,000
- @x3 $150,000 ;; More than the E&P
```

Pat is Sam's daughter, so her shares count as his. [a] [b] [c] Before, that's 70 out of 100, [d] or 70%. [a2] [b2] [c2] After, it's 40 out of 70, [d2] and that's 57.1%. That's still more than half, so it isn't a sale. The $150,000 goes through the layers. [e] Grizzly has $120,000 of earnings and profits, [ok] so that's the dividend. The other $30,000 comes out of his basis. Now the others. [x1] Zero counts only Sam's own shares, and then it looks like a sale. [x2] $105,000 takes off his basis first, and you only do that in a sale. [x3] And $150,000 is the whole check, but a dividend can't be bigger than the {E&P|E and P}.

## Where to go next (outro)

So when a family company buys back stock, draw the family tree first. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three buyback plans in one family. [next] In the next video, Koala becomes an S corporation. It owns some land that went up in value before the change, and the old corporate tax is still waiting for it. [date] See you there.
