---
number: 9.2
title: Preferred stock and // splitting a dividend
subtitle: Who gets paid first, and how much
bear: pie
links: Stockholders' Equity: the chapter, practice questions, and simulations
---

## Three years, one dividend (hook)

```screen
# Kodiak Corp.'s dividends
timeline 0..10 pad=230
- @y1 0 Year 1 ;; None
- @y2 5 Year 2 ;; None
- @y3 10 Year 3 ;; $150,000
table Class | Shares
- @cm Common stock | 150,000
- @pf Preferred stock | 10,000
eq @q How much goes to the common stockholders? | @ans! [g:**$30,000**]
```

[y1] Kodiak Corp. pays no dividends in Year 1, [y2] and none in Year 2. [y3] Then in Year 3, business is good, and it declares $150,000. [cm] Kodiak has 150,000 shares of common stock, [pf] and only 10,000 shares of preferred. [q] So how much of that money goes to the common stockholders? [ans] $30,000. The preferred stockholders take the rest. [title] In this video, you'll see how to split any dividend between the two, and which one word in the question can change the answer.

## First in line, with no vote (first)

```screen
# Preferred stock gives up a vote to go first
buckets
- @pf Preferred stock ;; First in line
  - @d Its dividend comes first
  - @l Paid first in a liquidation
  - @v Usually no vote
- @cm Common stock ;; Gets what is left
  - @u No set dividend
  - @w Votes
eq @c1 10,000 shares × $50 par × 8% | @c2 **= $40,000 a year**
```

Preferred stock is a trade. [pf] The people who own it are first in line. [d] They get their dividend before common does. [l] If the company is ever liquidated, they get paid first there, too. [v] In return, they usually give up their vote. [cm] The common stockholders get whatever is left. [u] That could be a lot, or it could be nothing. [w] But they're the ones who vote. So how much is the preferred dividend? It's a percentage of par. [c1] Kodiak has 10,000 preferred shares, with a par of $50, and they pay 8%. [c2] That's $40,000 a year. Investors may have paid more than $50 for those shares, and it doesn't matter. The rate always goes with par.

## The word that changes the answer (skip)

```screen
# What happens to a dividend that gets skipped?
stack @cu max=120 Cumulative: it adds up
- @cu gray 40 $40,000 ;; Year 1
- @cu+0.8 gray 40 $40,000 ;; Year 2
- @cu+1.6 gray 40 $40,000 ;; Year 3
stack @nc max=120 Noncumulative: it is lost
- @nc (hatch) 40 Lost ;; Year 1
- @nc+0.8 (hatch) 40 Lost ;; Year 2
- @nc+1.6 gray 40 $40,000 ;; Year 3
note @arr Dividends in arrears are not a liability ;; @disc Kodiak discloses them in the notes until the board declares them.
```

A company doesn't owe anyone a dividend until its board declares one. And in Year 1 and Year 2, Kodiak's board didn't. So what happens to the $40,000 for each of those years? That depends on one word. [cu] If the preferred stock is cumulative, the skipped dividends add up. They're called dividends in arrears. By Year 3, that's $120,000 that has to be paid before common gets anything. [nc] If it's noncumulative, a skipped dividend is gone for good. Only this year's $40,000 counts. [arr] Here's a favorite on the exam. At the end of Year 2, how much is Kodiak's liability for those arrears? Zero. They aren't a liability, because the board hasn't declared them. [disc] Kodiak tells its investors about them in the notes instead.

## Pour it in, from the top (pour)

```screen
# Pour in the $150,000, from the top
svg h=575
<text data-at="top" x="230" y="30" text-anchor="middle" font-weight="500">$150,000</text>
<path data-at="top" data-fx="fade" class="gr" d="M230 46V96" fill="none" style="stroke:var(--line);stroke-width:18" />
<path class="gr" data-at="one" data-fx="draw" data-d="1.2" pathLength="1000" stroke-dasharray="1000" d="M230 330V96" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M60 90V332H400V90" fill="none" style="stroke:var(--text);stroke-width:4" />
<text class="ax" data-at="one+0.8" x="230" y="226" text-anchor="middle" font-weight="500" style="fill:var(--text)">$80,000</text>
<text data-at="one" x="230" y="386" text-anchor="middle" font-weight="500">Arrears</text>
<text class="ax" data-at="one" x="230" y="432" text-anchor="middle">Years 1 and 2</text>
<path data-at="two" data-fx="fade" class="gr" d="M402 100C560 100 740 120 740 246" fill="none" style="stroke:var(--line);stroke-width:18" />
<path class="gr" data-at="two+0.4" data-fx="draw" data-d="1" pathLength="1000" stroke-dasharray="1000" d="M790 366V246" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M620 240V368H960V240" fill="none" style="stroke:var(--text);stroke-width:4" />
<text class="ax" data-at="two+0.8" x="790" y="320" text-anchor="middle" font-weight="500" style="fill:var(--text)">$40,000</text>
<text data-at="two" x="790" y="422" text-anchor="middle" font-weight="500">Preferred</text>
<text class="ax" data-at="two" x="790" y="468" text-anchor="middle">Year 3</text>
<path data-at="three" data-fx="fade" class="gr" d="M962 250C1120 250 1300 270 1300 372" fill="none" style="stroke:var(--line);stroke-width:18" />
<path class="gr" data-at="three+0.4" data-fx="draw" data-d="1" pathLength="1000" stroke-dasharray="1000" d="M1350 462V372" fill="none" style="stroke:var(--tint);stroke-width:336" />
<path d="M1180 330V464H1520V330" fill="none" style="stroke:var(--text);stroke-width:4" />
<text class="ax" data-at="three+0.8" x="1350" y="430" text-anchor="middle" font-weight="500" style="fill:var(--text)">$30,000</text>
<text data-at="three" x="1350" y="518" text-anchor="middle" font-weight="500">Common</text>
<text class="ax" data-at="three" x="1350" y="564" text-anchor="middle">Whatever is left</text>
text @non If the stock were noncumulative: preferred **$40,000**, common **$110,000**
--- @less
# Pour in only $100,000
svg h=575
<text data-at="less" x="230" y="30" text-anchor="middle" font-weight="500">$100,000</text>
<path data-at="less" data-fx="fade" class="gr" d="M230 46V96" fill="none" style="stroke:var(--line);stroke-width:18" />
<path class="gr" data-at="lone" data-fx="draw" data-d="1.2" pathLength="1000" stroke-dasharray="1000" d="M230 330V96" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M60 90V332H400V90" fill="none" style="stroke:var(--text);stroke-width:4" />
<text class="ax" data-at="lone+0.8" x="230" y="226" text-anchor="middle" font-weight="500" style="fill:var(--text)">$80,000</text>
<text x="230" y="386" text-anchor="middle" font-weight="500">Arrears</text>
<text class="ax" x="230" y="432" text-anchor="middle">Years 1 and 2</text>
<path data-at="ltwo" data-fx="fade" class="gr" d="M402 100C560 100 740 120 740 306" fill="none" style="stroke:var(--line);stroke-width:18" />
<path class="gr" data-at="ltwo+0.4" data-fx="draw" data-d="1" pathLength="1000" stroke-dasharray="1000" d="M790 366V306" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M620 240V368H960V240" fill="none" style="stroke:var(--text);stroke-width:4" />
<text class="ax" data-at="ltwo+0.8" x="790" y="349" text-anchor="middle" font-weight="500" style="fill:var(--text)">$20,000</text>
<text x="790" y="422" text-anchor="middle" font-weight="500">Preferred</text>
<text class="ax" x="790" y="468" text-anchor="middle">Year 3</text>
<path d="M1180 330V464H1520V330" fill="none" style="stroke:var(--text);stroke-width:4" />
<text class="ax" data-at="lthree" x="1350" y="430" text-anchor="middle" font-weight="500" style="fill:var(--text)">$0</text>
<text x="1350" y="518" text-anchor="middle" font-weight="500">Common</text>
<text class="ax" x="1350" y="564" text-anchor="middle">Whatever is left</text>
text @carry The other **$20,000** goes into arrears, and comes first in Year 4
```

Kodiak's preferred stock is cumulative. So now we have three buckets, and we fill them in order. [top] Pour in the $150,000. [one] The arrears go first. That's two years, at $40,000 each, so they take $80,000. [two] That leaves $70,000, and this year's preferred dividend takes $40,000 of it. [three] Only then does anything reach the common stock. It gets the last $30,000. [non] If the stock were noncumulative, there wouldn't be a first bucket. Preferred would get its $40,000 for this year, and common would get the other $110,000. [less] Now try a smaller number. Say that the board declares only $100,000. [lone] The arrears still take their $80,000. [ltwo] That leaves $20,000 for this year's preferred dividend, and it isn't enough. [lthree] So common gets nothing at all. [carry] And the $20,000 that preferred didn't get goes into arrears, so next year, it comes first.

## When preferred comes back for more (more)

```screen
# Participating stock comes back for more
stack max=240 Kodiak declares $240,000, with no arrears
- @s1 gray 40 $40,000 ;; Preferred: 8%
- @s2 gray 120 $120,000 ;; Common: the same 8%
- @s3 green 80 $80,000 ;; Shared
stack max=2000 Share it by total par
- @p1 gray 500 $500,000 ;; Preferred: 25%
- @p2 gray 1500 $1,500,000 ;; Common: 75%
--- @t1
# Both classes end up with 12% of par
table What each one gets | Preferred | Common
- @t1 Its own 8% | $40,000 | $120,000
- @t2 Its share of the $80,000 | 20,000 | 60,000
- @t3 (total) Total | $60,000 | $180,000
- @t4 Total as a percentage of par | 12% | 12%
note @np If the stock did not participate ;; Preferred stops at $40,000. Common gets the other $200,000.
```

Usually, preferred gets its set dividend, and that's the end of it. But some preferred stock is participating. It gets its own dividend, and then it comes back for more. Say that Kodiak's stock is fully participating, there are no arrears, and the board declares $240,000. [s1] Preferred goes first, as always, with its 8%. [s2] Then common gets the same rate, 8%, on its own par. Kodiak's 150,000 common shares have a par of $10, or $1,500,000 in all, so that's $120,000. [s3] There's still $80,000 left, and the two classes share it. How? By total par, and not by the number of shares. [p1] Preferred has $500,000 of the par, which is 25%. [p2] Common has the other 75%. [t1] So start with each one's own 8%. [t2] Then add their shares of the $80,000, which are $20,000 and $60,000. [t3] Preferred ends up with $60,000, and common with $180,000. [t4] Here's a quick way to check it. When there are no arrears, each of them should end up with the same percentage of par, and they do: 12%. [np] If the stock doesn't participate, and most preferred stock doesn't, preferred stops at $40,000, and common gets everything else.

## Is it even equity? (equity)

```screen
# Preferred stock is not always equity
flow
- @f1 Must it be redeemed? | @y1 Yes > Liability ;; Dividends are // interest expense
- @f2 Can the holder ask for cash? | @y2 Yes > Equity ;; Temporary equity, // for SEC registrants
- @f3 (end) Equity, if it is only callable or convertible
```

There's one more thing to check, and that's whether preferred stock is equity at all. [f1] Some of it has to be redeemed, on a set date, or on some event that's certain to come. [y1] The company can't get out of paying, so it's a liability, and the dividends are interest expense. [f2] But what if it's up to the holder? The holder can ask for cash, but might never do it. [y2] Then it's still equity. For a public company, though, it goes in a spot of its own, between the liabilities and the rest of equity. That's called temporary equity. [f3] Anything else is plain equity. If it's callable, only the company can decide to buy it back. If it's convertible, it can turn into common stock. When it does, move its carrying amount over to common, with no gain or loss.

## Splitting any dividend (recap)

```screen
# Splitting any dividend
recap
- @r1 Arrears | @r1b Every skipped year, if cumulative
- @r2 This year's preferred dividend | @r2b Rate × par, for either kind
- @r3 Common stock | @r3b Whatever is left
- @r4 Participating stock | @r4b Same rate for common, then by par
- @r5 Before the board declares it | @r5b No liability, only a note
```

Here's how to split any dividend. [r1] Start with the arrears. [r1b] If the stock is cumulative, that's every year the company skipped. [r2] Next is this year's preferred dividend, [r2b] the rate times par, and both kinds get that one. [r3] Common stock gets [r3b] whatever is left. [r4] If the preferred stock participates, [r4b] give common the same rate, and share the rest by total par. [r5] And until the board declares a dividend, [r5b] there's no liability. Arrears are only a note.

## Your turn (question)

Now you try one from the book. This time, Polar Co. has two kinds of preferred stock, and one of them is cumulative. Watch how you treat each one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar Co.: $85,000 for common
[left 60]
table Class | Arrears | Year 3 | Total
- 6% cumulative | @a1 $60,000 | @a2 $30,000 | @a2+0.8 $90,000
- 5% noncumulative | @b1 0 | @b2 25,000 | @b2+0.8 25,000
- @ok Common | | | 85,000
- @ok (total) Declared | | | $200,000
[right]
answers
- @w1 $35,000 ;; Arrears on both kinds
- @ok $85,000
- @w2 $110,000 ;; Nothing for noncumulative
- @w3 $145,000 ;; No arrears at all
```

Take the cumulative stock first. 5,000 shares, times $100 of par, times 6%, is $30,000 a year. [a1] It missed two years, so that's $60,000 of arrears, [a2] and another $30,000 for Year 3. That's $90,000. Now the noncumulative stock. 10,000 shares, times $50, times 5%, is $25,000 a year. [b1] Its skipped dividends are gone. [b2] But it still gets this year's $25,000. [ok] Polar declared $200,000, so $85,000 is left for common. Now the wrong answers. [w1] $35,000 pays arrears on the noncumulative stock, too. [w2] $110,000 gives the noncumulative stock nothing. It loses the years that were skipped, but it doesn't lose this one. [w3] And $145,000 leaves out the arrears on the cumulative stock, and those come before everything else.

## Where to go next (outro)

That's how you split a dividend. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, a company buys back its own stock, and we'll see why it can never make a profit on it. [date] See you there.
