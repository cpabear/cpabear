---
number: 2.4
title: Bunching: // two years of deductions in one
subtitle: The same gifts, on a different date
bear: jumping-for-joy
---

## A check every December (hook)

```screen
# What does he get for $8,000?
[left 42]
image firehouse 1:1 w=430
[right]
table What he deducts | With it | Without
- @i Itemized | $15,150 | $8,000
- @s Standard | $16,100 | $16,100
- @t The larger | $16,100 | @t2 $16,100
```

Every December, Arlo writes an $8,000 check to his volunteer fire company. It's a charity, and the money's a real gift. So how much does it take off his tax? Let's look. [i] If he itemizes, with that gift, he has $15,150 of deductions. [s] But the standard deduction is $16,100, and he gets that for free. So he takes the bigger one. [t] That's $16,100 with the gift, [t2] and $16,100 without it. His deduction didn't move. [title] Now, he could give the same money, to the same firehouse, and take more than $1,200 off his tax. All he has to change is the date. In this video, we'll see how.

## Just under the line (line)

```screen
# Each year, he stops just short of the line
svg h=570
<g transform="translate(0 -90)">
<path d="M0 560H1120" stroke="var(--text)" stroke-width="3" />
<column x="40" y="400" width="220" height="160" class="gray" data-at="sa" /><column x="40" y="257" width="220" height="139" class="green" data-at="g" />
<column x="640" y="400" width="220" height="160" class="gray" data-at="y2" /><column x="640" y="257" width="220" height="139" class="green" data-at="y2" />
<g data-at="sa"><text x="284" y="470">$8,000</text><text class="ax" x="284" y="516">State and local tax</text></g>
<g data-at="g"><text x="284" y="330">$7,150</text><text class="ax" x="284" y="376">Gift, less $850</text></g>
<g data-at="y2"><text x="884" y="470">$8,000</text><text x="884" y="330">$7,150</text></g>
<g data-at="ln"><path d="M0 238H1120" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="0" y="206">Standard deduction: $16,100</text></g><text class="ax" x="640" y="206" data-at="y3!">Say it's the same in 2027</text>
<text class="ax" x="150" y="612" text-anchor="middle">2026</text><text class="ax" x="750" y="612" text-anchor="middle">2027</text>
<g data-at="fl"><text x="1240" y="300" font-weight="500">The 0.5% floor</text><text class="ax" x="1240" y="352">0.5% of $170,000</text><text class="ax" x="1240" y="400">= $850</text></g>
</g>
```

REG showed you both kinds of deduction, and you take whichever one is larger. So here's Arlo's year. He's single, and his AGI is $170,000. [sa] He pays $8,000 of state and local taxes. [g] Then there's his gift. But it's not the whole $8,000. [fl] Starting in 2026, when you itemize, the first half of 1% of your AGI doesn't count. For Arlo, that's $850. So $7,150 of his gift is left. [ln] And here's the standard deduction. He's just under it. [y2] And next year, he does the same thing. [y3] The standard deduction goes up a little, but let's keep it at $16,100 so that it's easy to follow. He's just under it again. That's what you're looking for in a question: somebody who's close to the line, every year, and never gets over it.

## A little for everyone (little)

```screen
# There is a small deduction if you don't itemize
[left 68]
text @l On top of the standard deduction: up to $1,000, or $2,000 joint
table What Arlo gives | Counts?
- @a Cash, right to a charity | Yes
- @b Clothes, or shares | No
- @c Cash to a donor-advised fund | No
eq @d 2 years × | @e ($16,100 + $1,000) | @f **= $34,200**
[right]
image charitable-floor-lanes 1:1 w=360
```

Now, I left one thing out. There's a newer rule, and it also starts in 2026. If you don't itemize, you can still deduct a little for charity, on top of the standard deduction. [l] It's up to $1,000, or $2,000 on a joint return. But it's picky. [a] It has to be cash, and it has to go right to a public charity, like the fire company. [b] It can't be clothes, or shares of stock. [c] And it can't go to a donor-advised fund. We'll see what that is in a minute. So Arlo gets this one. [d] If he keeps giving the way he does now, [e] he deducts $17,100 each year. [f] Over two years, that's $34,200. That's the number to beat.

## Both gifts in one year (bunch)

```screen
# Put both gifts in 2026
svg h=660
<path d="M0 560H1120" stroke="var(--text)" stroke-width="3" />
<column x="40" y="400" width="220" height="160" class="gray" /><column x="40" y="257" width="220" height="139" class="gray" />
<column x="40" y="97" width="220" height="156" class="green" data-at="mv" />
<text x="284" y="500">$8,000 tax</text><text x="284" y="340">$7,150 gift</text>
<g data-at="mv"><text x="284" y="170">$8,000 more</text></g>
<g data-at="tp!"><text x="150" y="68" text-anchor="middle" font-weight="500">$23,150</text></g>
<column x="640" y="400" width="220" height="160" class="gray" /><bar x="640" y="257" width="220" height="139" class="hatch" data-at="mv+0.4" />
<g data-at="mv+0.4"><text class="ax" x="884" y="340">No gift</text></g>
<text x="884" y="500">$8,000 tax</text>
<g data-at="st!"><text x="640" y="206" font-weight="500">Takes $16,100</text></g>
<path d="M0 238H1120" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" />
<text class="ax" x="150" y="612" text-anchor="middle">2026</text><text class="ax" x="750" y="612" text-anchor="middle">2027</text>
<g data-at="o1"><text x="1240" y="300" font-weight="500">2026: itemize</text></g>
<g data-at="o2"><text x="1240" y="370" font-weight="500">2027: standard</text></g>
--- @tb
# What the date is worth
[left 70]
table Arlo's deductions | Gives each year | Bunches
- @tb 2026 | $17,100 | $23,150
- @tc 2027 | 17,100 | 16,100
- (total) @td Two years | $34,200 | $39,250
eq @m $5,050 more | @n × 24% | @o **= $1,212 less tax**
[right]
image schedule-1a-deductions 1:1 w=340
```

So let's move the date. [mv] Next December's $8,000, he gives this December, too. Now look at 2026. He's already lost the $850, so the second gift counts in full. [tp] That's $23,150, and he's way over the line. [o1] So this year, he itemizes. What about next year? He doesn't give anything, so he only has his taxes. [st] But he doesn't need any more than that. [o2] He just takes the standard deduction. [tb] Now add them up. He gets $23,150 this year. [tc] Next year, it's $16,100, and he can't have the extra $1,000, because he didn't give anything that year. [td] That's $39,250. [m] So that's $5,050 more than before. [n] He's in the 24% bracket both years, [o] and that takes $1,212 off his tax. He gave the same money.

## A fund in the middle (fund)

```screen
# He deducts it now, and it goes out over time
svg h=600
<icon name="user" x="90" y="190" size="110" /><text x="90" y="360" text-anchor="middle" font-weight="500">Arlo</text>
<arrow x="190" y="204" width="410" class="green" data-at="in" text="$16,000 in 2026" size="36" />
<g data-at="fd"><icon name="landmark" x="800" y="190" size="110" /><text x="800" y="360" text-anchor="middle" font-weight="500">Donor-advised fund</text><text class="ax" x="800" y="408" text-anchor="middle">A public charity</text></g>
<arrow x="1010" y="130" width="390" class="gray" data-at="g1" text="$8,000 in 2026" size="36" />
<arrow x="1010" y="278" width="390" class="gray" data-at="g2" text="$8,000 in 2027" size="36" />
<g data-at="g1"><icon name="flame" x="1566" y="190" size="110" /><text x="1566" y="360" text-anchor="middle" font-weight="500">Fire company</text></g>
<g data-at="dd"><text x="190" y="500" font-weight="500">He deducts this, once</text></g>
<g data-at="nd"><text x="1010" y="500" font-weight="500">He can't deduct these</text></g><g data-at="tk"><text class="ax" x="1010" y="552">And no pledges or tickets</text></g>
```

But there's a problem with that. The fire company counts on his check every year. If he gives them two at once, and nothing next December, they've got to plan around it. That's what a donor-advised fund is for. [fd] The fund is run by a public charity. [in] He puts the whole $16,000 in this year, [dd] and he deducts it this year, just as if he'd given it to the fire company. [g1] Then he tells the fund to send them $8,000 now, [g2] and $8,000 next December. [nd] He can't deduct those, because he already did. [tk] And the fund can't pay for things that he owes, or that he gets something for. So it can't pay a pledge that he's already made, and it can't buy his ticket to the dinner.

## The same idea, with medical bills (medical)

```screen
# Medical bills have a line, too
[left 70]
stack max=17000 Walt and his wife, in 2026
- @a gray 11000 $11,000 ;; Already paid
- @h green 6000 $6,000 ;; Hearing aids
- (mark) @f 12750 The floor: $12,750
table Hearing aids bought in | December | January
- @d 2026 deduction | $4,250 | @j $0
- @d2 2027 deduction | 0 | @j2 0
text @cc A charge on December 31 counts, but ==@cp not paying ahead for 2027's care==
[right]
image roth-trad-buckets 1:1 w=340
```

You can do the same thing with medical bills. They only count if you itemize, and only the part that's over 7.5% of your AGI. Walt and his wife itemize, and their AGI is $170,000. [f] So their line is at $12,750. [a] They've paid $11,000 this year, and that's all under the line, so it gets them nothing. Now Walt needs hearing aids, for $6,000. [h] If he buys them in December, they're over the line, [d] and they can deduct $4,250. [d2] And what if he waits until January? [j] This year, they get nothing. [j2] And next year, they expect $4,000 of other bills, so with the hearing aids, that's only $10,000. They'd get nothing then, either. [cc] He can put it on a credit card on December 31, and that counts. [cp] But he can't pay now for something that they'll do next year.

## When it works (recap)

```screen
# When to put two years into one
[left 64]
list numbers
- @a Find the line ;; The standard deduction, or 7.5% of AGI
- @b See if they stop just short of it ;; If they're far over it, or far under, this does little
- @c Move what they can choose ;; Gifts and elective care, not the mortgage
- @d Count both years ;; One year will look worse
[right]
image ira-shares 1:1 w=380
```

So when do you use this? [a] First, find the line. For gifts, it's the standard deduction. For medical bills, it's 7.5% of AGI. [b] It works for people who stop just short of it. If somebody's way over every year, their gifts already count. [c] Then move the things that they can choose, like gifts and elective care. [d] And always add up both years, because the second one will look worse.

## One from the book (question)

This question's about a couple who don't itemize. They gave three gifts, and they didn't all go to the same kind of place. Go through them one at a time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One gift out of three counts
[left 56]
table Morgan and Pat, on a joint return | Amount
- @s Standard deduction | $32,200
- @f $3,000 to a donor-advised fund | 0
- @c $1,500 of cash to their church | 1,500
- @g $400 of clothing | 0
- (total) @t Total | $33,700
[right]
answers
- @x0 $32,200 ;; The rule before 2026
- @ok $33,700
- @x4 $34,100 ;; Counts the clothing
- @x2 $34,200 ;; Counts the fund
```

[s] They start with the standard deduction, $32,200. Now the gifts. [f] $3,000 went to a donor-advised fund, and that doesn't count for people who don't itemize. [c] The $1,500 went to their church, in cash, so it does. [g] And the clothing isn't cash. [t] [ok] So it's $33,700. [x0] If you left it at $32,200, that was the rule before 2026. [x4] $34,100 counts the clothes. [x2] And $34,200 counts the fund. That would get them to the most that they could have, which is $2,000. They put their money in the fund in the wrong year. It should go in when they itemize.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] So now you know when to give. In the next video, we'll look at what to give. Arlo wrote a check, and if he owns any stock, that might have been a mistake. [date] See you there.
