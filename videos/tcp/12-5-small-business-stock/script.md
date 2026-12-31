---
number: 12.5
title: Small business stock // that fails, or soars
subtitle: Two rules that start on the day you buy
bear: rocket
links: Gains and Losses on Asset Disposition: the chapter, its practice questions, and a simulation
---

## Two endings (hook)

```screen
[left 44]
image qsbs-exclusion-shield 1:1 w=430
[right]
# What will the tax be?
table His Grizzly Inc. stock | $90,000
- @f If it fails, he gets | $0
- @f2 Off his salary that year | ==@f2+1.2 $53,000==
- @s If it soars, he sells for | $2,490,000
- @s2 Tax on the gain | ==@s2+1.2 Can be $0==
```

Pete's friend has started a company that makes camping stoves. It's called Grizzly, and Pete puts in $90,000. Small companies like this usually go one of two ways. [f] Maybe it fails, and he loses everything. [f2] Then more than half of that could come off his salary, in one year. [s] Or maybe it takes off, and he sells for almost two and a half million. [s2] Then he might not owe any tax on the gain. Those are two of the best deals in the tax law, but he can miss them both on the day that he buys. [title] In this video, you'll see what the stock needs on the first day, and then we'll follow Pete to both endings.

## The certificate (first)

```screen
# One certificate, two endings
svg h=520
<rect x="0" y="0" width="760" height="500" rx="10" fill="none" stroke="var(--line)" stroke-width="3" />
<rect x="18" y="18" width="724" height="464" rx="4" fill="none" stroke="var(--line)" stroke-width="1.5" />
<text x="380" y="92" text-anchor="middle" font-weight="500" style="font-size:44px">Grizzly Inc.</text>
<text class="ax" x="380" y="140" text-anchor="middle">Common stock</text>
<path class="gr" d="M70 172H690" />
<g data-at="c1"><text class="ax" x="70" y="236">Issued to</text><text x="290" y="236" font-weight="500">Pete</text></g>
<g data-at="c2"><text class="ax" x="70" y="300">Issued on</text><text x="290" y="300" font-weight="500">October 10, 2025</text></g>
<g data-at="c3"><text class="ax" x="70" y="364">Paid with</text><text x="290" y="364" font-weight="500">$90,000 in cash</text></g>
<icon name="stamp" x="630" y="410" size="60" />
<road y="130" from="830" to="1330" data-at="soar" />
<g data-at="soar"><icon name="trending-up" x="1440" y="94" size="72" /><text x="1440" y="214" text-anchor="middle" font-weight="500">It soars</text><text class="ax" x="1440" y="258" text-anchor="middle">Section 1202</text></g>
<road y="380" from="830" to="1330" data-at="fail" />
<g data-at="fail"><icon name="trending-down" x="1440" y="344" size="72" /><text x="1440" y="464" text-anchor="middle" font-weight="500">It fails</text><text class="ax" x="1440" y="508" text-anchor="middle">Section 1244</text></g>
--- @both
# What each rule asks for
table | It fails, Section 1244 | It soars, Section 1202
- @a1 Company | @a2 Domestic, C or S | @a3 Domestic, C only
- @b1 How he got it | @b2 From the company | @b3 From the company
- @c1b What he paid with | @c2b Money or property | @c3b Those, or services
- @d1 Size limit | @d2 $1,000,000 raised from stock | @d3 $75,000,000 of assets
- @e1 Business | @e2 Mostly active receipts | @e3 80% of assets in active use
small @ix The $75,000,000 is for stock issued after July 4, 2025, and it's indexed after 2026
```

Here's what he gets for his money. [c1] It's new stock, and the company issued it to Pete himself. [c2] He got it on October 10, 2025, [c3] and he paid cash. All three of those are going to matter. [soar] If the company soars, the rule he wants is Section 1202. [fail] And if it fails, it's Section 1244. [both] They ask for a lot of the same things. [a1] Both want an American company. [a2] For a loss, it can be a C corporation or an S corporation. [a3] For a gain, it has to be a C. [b1] Both want him to be the first owner. [b2] [b3] If he buys the very same shares from another investor, he gets neither one. [c1b] He can pay with money or property. [c2b] [c3b] Stock that he gets for his work is fine for the gain, but not for the loss. [d1] Both want a small company, [d2] but a million dollars is very small, [d3] and 75 million isn't. [ix] [e1] And both want a real business. [e2] The first looks at where the money comes from, and rent and dividends don't help. [e3] The second leaves out most service firms, like a law firm or a doctor's office. Grizzly makes stoves, and it passes everything.

## If it fails (fails)

```screen
# When is there a loss?
table Pete's stock is | Loss without a sale | When
- @w1 Completely worthless | All $90,000 | The last day of that year
- @w2 Worth less than he paid | None | Not until he sells
--- @split
# Section 1244 makes $50,000 of it ordinary
stack max=90 Pete's loss: $90,000
- @o green 50 $50,000 ;; Ordinary, because of Section 1244
- @k gray 40 $40,000 ;; Capital
table That year, with no capital gains | Any other stock | His stock
- @r1 Ordinary loss | $0 | $50,000
- @r2 Capital loss | 3,000 | 3,000
- (total) @r3 Deducted right away | $3,000 | $53,000
--- @near
# Two years have two limits
table He sells for $10,000, and loses $80,000 | Ordinary | Capital
- @s1 All of it in December | $50,000 | $30,000
- @s2 Half in December, half in January | $80,000 | $0
small @s3 Pete is single, and the limit is $50,000 a year. On a joint return, it's $100,000
```

Let's take the bad ending first. Grizzly shuts down, and the stock is worth nothing. He doesn't have to find a buyer. [w1] Once stock is completely worthless, the law treats it as sold for nothing on the last day of that year. [w2] But if it's only down, even by a lot, he has to wait until he sells. [split] [o] Pete's single, so $50,000 of his loss is ordinary, [k] and the rest is a capital loss. [r1] With any other stock, none of it would be ordinary. [r2] He'd get $3,000 a year, and wait. [r3] This way, he gets $53,000 at once. [near] Now back up a few months. Grizzly's in trouble, but it isn't dead yet, and somebody offers Pete $10,000 for his shares. So he'd lose $80,000. [s1] If he sells them all in December, he's over the limit, and $30,000 is capital. [s2] But if he sells half in December, and half in January, he loses $40,000 in each year, and all of it is ordinary. [s3] It's a limit for each year, so use two of them.

## If it soars (soars)

```screen
# The longer he waits, the less is taxed
[left 68]
columns h=400 max=115
- @y0 Under 3 years | 0%
- @y3 3 years | 50%
- @y4 4 years | 75%
- (green) @y5 5 years or more | 100%
small @cap Share of the gain left out of income, for stock acquired after July 4, 2025
[right]
image depreciation-recapture-bars 1:1 w=370
--- @sell
# One more year can save up to $168,000 in income tax
table Pete sells for $2,490,000 | After 4 years | After 5 years
- @g Gain, over his $90,000 basis | $2,400,000 | $2,400,000
- @x Left out | (1,800,000) | (2,400,000)
- (total) @t Taxed | $600,000 | $0
- @tx Tax at up to 28%, before the 3.8% tax | $168,000 | ==@tx+2 $0==
small @lim The most he can leave out is $15,000,000, indexed after 2026, or 10 times his basis if that's more
```

Now the good ending. Everybody wants a stove, and a bigger company offers to buy Pete out. How much is taxed depends on how long he's held the stock. [cap] [y0] Before three years, he gets nothing. [y3] At three years, half of the gain is left out of his income. [y4] At four, it's 75%. [y5] And at five, it's all of it. [sell] Say that he sells for $2,490,000. [g] His gain is $2,400,000. [x] If he's held it for four years, he leaves out $1,800,000. [t] The other $600,000 is taxed, [tx] and the rate on it can be as high as 28%. So that's up to $168,000, and there's the 3.8% tax on investment income, too. If he can wait one more year, it's zero. [lim] There's a cap for each company, but it's $15,000,000, and he's nowhere near it.

## Who gets more? (older)

```screen
# They sell on the same day. What does each leave out?
timeline 2025..2030 pad=60
- @l 2025.51 July 4, 2025 ;; The rule changes
- @n span gray 2025.42..2029.95 Nell, from June 2025
- @p span row=2 gray 2025.78..2029.95 Pete, from October 2025
- @s 2029.95 December 2029 ;; Both sell
[right 40]
countdown Each gain is $2,400,000
--- @done
# The date she bought it decides
table Stock acquired | By July 4, 2025 | After July 4, 2025
- @w1 Held for | More than 5 years | 3, 4, or 5 years
- @w2 Left out | 100%, or less if very old | 50%, 75%, or 100%
- @w3 Cap, for each company | $10,000,000 | $15,000,000
- @w4 Assets, at most | $50,000,000 | $75,000,000
- @w5 Left out here | @w5 Nell: ==@w5+1.4 $0== | @w6 Pete: $1,800,000
small @w7 100% for stock acquired after September 27, 2010. Either cap can be 10 times the basis, if that's more
```

Now look at this. [n] Nell bought the same stock as Pete, but she got in first, in June of 2025. [p] Pete bought his in October. [l] In between, on July 4, the rule changed. [s] In December 2029, they both sell, and each has a gain of $2,400,000. How much can each one leave out? [stop] Stop the video here, and work it out. [pause 8] [done] Pete has had his for more than four years, so he leaves out 75%. Nell has had hers even longer, and she leaves out nothing. [w1] For stock from before the change, there are no steps. You need more than five years, or you get zero. [w2] After that, she'd leave out all of it. [w3] The older cap is lower, too, [w4] and so is the limit on the company's assets. [w5] So she's six months early, [w6] and it costs her a lot. [w7] When you see small business stock on the exam, look for the date first.

## Selling too soon (roll)

```screen
# He can sell early, and put off the gain
[left 68]
table Pete sells after 2 years | Amount
- @a Sale price | $1,090,000
- @b New small business stock, within 60 days | (1,000,000)
- (total) @c Gain taxed now | $90,000
- @d Gain put off | $910,000
- @e Basis of the new stock | ==@e+1.8 $90,000==
[right]
image shares 1:1 w=360
```

What if the offer comes too early? [a] Say that after only two years, Pete can sell for $1,090,000. That's a gain of a million, and he can't leave out any of it. But he can put it off. He has to have held the stock for more than six months, [b] and buy other stock of the same kind within 60 days. [c] He spends a million, so he's only taxed on the $90,000 that he kept. [d] The other $910,000 comes off the basis of the new stock, [e] so that's $90,000. And his two years come with him, toward the five.

## The short version (recap)

```screen
# Four things to look for
[left 64]
list numbers
- @r1 Did they get it from the company? ;; If not, neither rule applies
- @r2 Is there a loss? ;; Up to $50,000 a year is ordinary
- @r3 Is there a gain? ;; Count the years
- @r4 When did they get it? ;; The rule changed on July 4, 2025
[right]
image obbba-cost-recovery-flow 1:1 w=380
```

So when you see stock in a small company, [r1] ask if they got it from the company itself. [r2] If there's a loss, up to $50,000 a year is ordinary, or $100,000 on a joint return. [r3] If there's a gain, count the years. [r4] And check the date they got it, because that tells you which rule to use. And if the owner of the stock is a corporation, it can't use either rule.

## One from the book (question)

Here's one from the chapter, and it's a loss. Read the first sentence slowly. It has two facts that matter, and one's a date. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two dates, and one other shareholder
[left 50]
table Her shares | The facts
- @b Bought | September 2026
- @w Worthless | April 2027
- @d Counts as sold | The end of 2027
- @s Seller | A shareholder
text @s2 So Section 1244 ==@s2+1 can't help==
[right]
answers
- @ok A long-term capital loss for 2027
- @x1 A short-term capital loss for 2027 ;; Stops the clock in April
- @x2 An ordinary loss for 2027 ;; She isn't the first owner
- @x3 No deductible loss until she sells ;; It counts as sold
```

[b] Morgan bought the stock in September 2026. [w] It was worthless by the next April, so that looks like seven months. [d] But the law treats it as sold on the last day of 2027. That's more than a year, so it's long-term. [s] And who did she buy it from? Another shareholder. [s2] So she isn't the first owner, and Section 1244 is out. [ok] That makes it a long-term capital loss for 2027. [x1] If you picked short-term, you stopped the clock in April. [x2] Ordinary could be right if she'd bought new stock from Honey. [x3] And she doesn't have to wait for a sale. Worthless stock counts as one.

## Where to go next (outro)

So with small company stock, start with the day that they got it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about stock like this on a joint return. [next] In the next video, we'll check a whole year of sales, and find the one that nobody wrote down. [date] See you there.
