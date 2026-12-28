---
number: 1.1
title: ISO or NQSO: // two paths to the same shares
subtitle: When the tax comes, and at which rate
bear: chart
years: as recorded
---

## Two offers (hook)

```screen
[left 44]
image two-envelopes 4:3 ;; An office worker at a desk with a sealed envelope in each hand, looking from one to the other
[right]
# Which one should Dana want?
table 1,000 shares of Kodiak Corp. | A share
- @p She pays | $10
- @b Worth when she buys | $50
- @s Worth when she sells | $80
text @ask She makes $70,000. ==@tax Is the tax the same?==
```

Dana works for Kodiak Corp., and it's about to give her stock options. That's the right to buy shares later, at a price that's set now. [p] She'll pay $10 a share, for 1,000 shares. [b] On the day that she buys, they'll be worth $50, [s] and on the day that she sells, $80. [ask] So she makes $70,000. But there are two kinds of options, and Kodiak could give her either one. Same shares, same dates, same profit. [tax] Is it the same tax? [title] It isn't. In this video, we'll send those shares down both paths and see what each one costs her. And you'll see how selling too soon can ruin the better one.

## Three dates (dates)

```screen
# Her profit comes in two parts
timeline 0..32 pad=190 w=440
- @g 0 April 1, 2025 ;; Grant, at $10
- @e 18 October 1, 2026 ;; Exercise, at $50
- @s 32 December 1, 2027 ;; Sale, at $80
stack max=70 What Dana makes: $70,000
- @bar green 40 $40,000 ;; The bargain element
- @later gray 30 $30,000 ;; The gain after she buys
text @when For each part: when is it taxed, and ==@as as what==?
```

Every option has three dates. [g] The first is the grant. On April 1, 2025, Kodiak gives Dana the options. The stock is at $10 that day, so that's her price. [e] On October 1, 2026, she exercises them. That means she uses them. She pays $10, and gets a share that's worth $50. [s] And on December 1, 2027, she sells. Now look at the profit. It comes in two parts. [bar] She was already $40 a share ahead on the day that she bought. That's $40,000, and it's called the bargain element. [later] Then the stock kept going up while she owned it, and that's the other $30,000. For each part, you'll ask two questions. [when] When is it taxed? [as] And is it taxed like wages, or as a capital gain?

## The simple path (nqso)

```screen
# With an NQSO, the bargain element is wages
svg h=372
<g data-at="n1"><icon name="mail" x="400" y="10" size="46" /><text class="sm" x="400" y="104" text-anchor="middle" font-weight="500">Grant</text><text class="ax sm" x="400" y="148" text-anchor="middle">April 2025</text></g>
<g data-at="n2"><icon name="hand-coins" x="991" y="10" size="46" /><text class="sm" x="991" y="104" text-anchor="middle" font-weight="500">Exercise</text><text class="ax sm" x="991" y="148" text-anchor="middle">October 2026</text></g>
<g data-at="n3"><icon name="banknote" x="1450" y="10" size="46" /><text class="sm" x="1450" y="104" text-anchor="middle" font-weight="500">Sale</text><text class="ax sm" x="1450" y="148" text-anchor="middle">December 2027</text></g>
<text class="sm" x="0" y="243" font-weight="500">NQSO</text>
<trail y="230" stops="n1 400, n2 991, n3 1450" />
<rect data-at="w" data-fx="sweep" data-hide="1" x="847.5" y="292.2" width="287.0" height="13.6" fill="var(--marker)" />
<g data-at="n1+0.6"><text class="sm" x="400" y="304" text-anchor="middle">Nothing</text></g>
<g data-at="w"><text class="sm" x="991" y="304" text-anchor="middle">$40,000 of wages</text></g>
<text data-at="cash" class="ax sm" x="991" y="356" text-anchor="middle">Before she sells anything</text>
<g data-at="lt"><text class="sm" x="1450" y="304" text-anchor="middle">$30,000 long-term gain</text></g>
[left 50]
note @kod Kodiak deducts $40,000 ;; In the same year as her wages
[right]
note @basis Her basis is $50 a share ;; @basis Not the $10 that she paid
```

Start with the simple one. It's called a nonqualified stock option, or {NQSO|N Q S O}. [n1] At the grant, nothing happens. You usually can't tell what an option like this is worth yet, so there's nothing to tax. [n2] Then she exercises, [w] and the whole bargain element is wages. That's $40,000, with income tax and payroll tax, just like her paycheck. And think about when that is. [cash] She hasn't sold a single share, and she already owes tax. [kod] Kodiak gets something, too. It deducts the same $40,000. [basis] Next, her basis. She only paid $10 a share. But she's been taxed on the other $40, so her basis is $50. If you use $10 here, you'll tax the same $40 twice. [n3] So when she sells at $80, [lt] the gain is $30 a share, or $30,000. It's long-term, because she's had the shares for 14 months. Count from the exercise, not from the grant.

## The better path (iso)

```screen
# With an ISO, regular tax waits for the sale
svg h=600
<g><icon name="mail" x="400" y="10" size="46" /><text class="sm" x="400" y="104" text-anchor="middle" font-weight="500">Grant</text><text class="ax sm" x="400" y="148" text-anchor="middle">April 2025</text></g>
<g><icon name="hand-coins" x="991" y="10" size="46" /><text class="sm" x="991" y="104" text-anchor="middle" font-weight="500">Exercise</text><text class="ax sm" x="991" y="148" text-anchor="middle">October 2026</text></g>
<g><icon name="banknote" x="1450" y="10" size="46" /><text class="sm" x="1450" y="104" text-anchor="middle" font-weight="500">Sale</text><text class="ax sm" x="1450" y="148" text-anchor="middle">December 2027</text></g>
<text class="sm" x="0" y="243" font-weight="500">NQSO</text>
<trail y="230" stops="start 400, start 991, start 1450" />
<text class="sm" x="400" y="304" text-anchor="middle">Nothing</text>
<text class="sm" x="991" y="304" text-anchor="middle">$40,000 of wages</text>
<text class="sm" x="1450" y="304" text-anchor="middle">$30,000 long-term gain</text>
<g data-at="i0"><text class="sm" x="0" y="463" font-weight="500">ISO</text></g>
<trail y="450" stops="i1 400, i2 991, i3 1450" />
<rect data-at="mark" data-fx="sweep" data-hide="1" x="1266.6" y="514.2" width="366.8" height="13.6" fill="var(--marker)" />
<g data-at="i1"><text class="sm" x="400" y="526" text-anchor="middle">Nothing</text></g>
<g data-at="i2"><text class="sm" x="991" y="526" text-anchor="middle">No regular tax</text></g>
<text data-at="amt" class="ax sm" x="991" y="582" text-anchor="middle">But the AMT counts $40,000</text>
<g data-at="i3"><text class="sm" x="1450" y="526" text-anchor="middle">$70,000 long-term gain</text></g>
```

[i0] The second kind is an incentive stock option, or {ISO|I S O}. Same shares, same three dates. [i1] At the grant, nothing. [i2] And when she exercises, nothing again. No wages, and no regular income tax. Everything waits for the sale. Her basis is just the $10 that she paid, because nothing's been taxed yet. [i3] So the gain is $70 a share, and all $70,000 of it is long-term. [mark] The $40,000 that was wages on the first path is capital gain on this one. That's what makes an {ISO|I S O} worth having. [amt] But there's one catch, and it comes at exercise. The alternative minimum tax does count the $40,000, in the year that she buys. It's a second way to figure her tax, and she could owe more because of it. We'll work that out two videos from now.

## What each path costs (tax)

```screen
# Which path leaves Dana with more?
stack @n1 max=14100 NQSO: $14,100
- @n1 gray 9600 $9,600 ;; 24% of her wages, for 2026
- @n2 gray 4500 $4,500 ;; 15% of the gain, for 2027
stack @i1 max=14100 ISO: $10,500
- @i1 green 10500 $10,500 ;; 15% of the gain, for 2027
text @save She saves $3,600, but ==@ded+1 Kodiak loses its deduction==
```

Now put a tax on each path. Say that Dana's wages are taxed at 24%, and her long-term gains at 15%. [n1] With the {NQSO|N Q S O}, the $40,000 of wages costs her $9,600, and she owes it for 2026. [n2] A year later, the $30,000 gain costs her $4,500. That's $14,100 altogether. [i1] With the {ISO|I S O}, it's 15% of the whole $70,000, and that's $10,500. [save] So she saves $3,600. And unless the alternative minimum tax gets in the way, she doesn't pay anything until she has the money from the sale. And that's before payroll tax on the wages. So why doesn't every company do it this way? Look at it from Kodiak's side. [ded] It had a $40,000 deduction on the first path, and it has none on this one.

## Two clocks (clocks)

```screen
# An ISO has to pass two tests
timeline 0..38 pad=60 w=460
- @g 0 Grant
- @e 18 Exercise
- @one span gray row=2 0..24 More than 2 years after the grant
- @two span gray 18..30 More than 1 year
- @safe span green 30..38 Safe to sell
- @o 30 October 1, 2027 ;; Both tests are met after this
```

That better result comes with a condition. Dana can't sell too soon. And there are two tests, so think of two clocks. [g] The first one starts at the grant. [one] She has to sell more than 2 years after that, so after April 1, 2027. [e] The second one starts when she exercises. [two] She has to sell more than 1 year after that, so after October 1, 2027. [o] She has to pass both, so the later date is the one that counts. [safe] Any time after October 1, she's fine. She sold in December, so everything was long-term.

## Too soon (early)

```screen
# What if she sells on June 1, 2027?
table | Sold in December | Sold in June
- @held Held after exercise | @h1 14 months | @h2 8 months
- @r1 $40,000 bargain element | @a1 Long-term gain | @b1 Ordinary income
- @r2 $30,000 later gain | @a2 Long-term gain | @b2 Short-term gain
- (total) @t Tax | @t1 $10,500 | @t2 $16,800
--- @fall
# And if the stock drops to $30 by June?
stack max=40 The bargain element, when she exercised
- @fall gray 40 $40,000 ;; $50 - $10, on 1,000 shares
stack max=40 What she makes, if she sells at $30
- @real! green 20 $20,000 ;; $30 - $10, on 1,000 shares
text @cap! Ordinary income can't be more than **her gain**
```

But say that she can't wait, and she sells on June 1, 2027, at the same $80. The grant was more than 2 years ago, so that clock is fine. [held] But look at the other one. [h1] In December, she'd had the shares for 14 months. [h2] In June, it's only eight. That's called a disqualifying disposition. It only means that she sold too soon. [r1] So what happens to the bargain element? [a1] It was long-term gain, [b1] and now it's ordinary income, for the year of the sale. [r2] The rest [a2] is still a capital gain, [b2] but a short-term one, since she held the shares for a year or less. [t] [t1] So all $70,000 is taxed at 24%, [t2] and that's $16,800. She'd have paid $10,500 if she'd waited a few more months. [fall] Now change one thing. She still sells in June, but the stock has dropped to $30. How much is ordinary income? Is it still $40,000? [pause 1.5] No. [real] She paid $10 and she got $30, so she really made only $20 a share. The rest was gone before she sold. [cap] Her ordinary income can't be more than her gain, so it's $20,000, and there's no capital gain at all.

## Don't trust the label (label)

```screen
# Two ways that an ISO turns into an NQSO
table What to check | What the rule says
- @leave Did she leave Kodiak? | Exercise within 3 months
- @many Did too many open up in one year? | $100,000 a year, ==@trap at the grant price==
stack @s0 max=120 12,000 shares at $10: $120,000
- @iso green 100 $100,000 ;; 10,000 shares: ISO
- @over gray 20 $20,000 ;; NQSO
```

An option can be called an {ISO|I S O}, and still be taxed as an {NQSO|N Q S O}. On a return, there are two facts to check. [leave] First, does she still work there? If Dana leaves Kodiak, she has 3 months to exercise. After that, she's on the other path. If she left because of a disability, she gets a year. [many] Second, how many of them opened up at once? In any one year, only $100,000 of stock can become available to buy as {ISOs|I S O's}. [s0] Say that Dana had options on 12,000 shares instead, and all of them open up in the same year. At $10, that's $120,000 of stock. [iso] The first 10,000 shares are {ISOs|I S O's}, [over] and the last 2,000 are {NQSOs|N Q S O's}. And here's the trap. [trap] You use the $10 that the stock was worth at the grant, not the $50 that it's worth when she exercises.

## The whole thing (recap)

```screen
# Ask when, and ask what kind
table | NQSO | ISO
- @r1 At the grant | Nothing | Nothing
- @r2 At exercise | @a2 Wages | @b2 AMT adjustment only
- @r3 Her basis | @a3 Value at exercise | @b3 Price she paid
- @r4 At the sale | @a4 Capital gain on the rest | @b4 Capital gain on all of it
text @two For an ISO: more than ==@two+1.5 2 years after the grant==, and more than ==@two+3.5 1 year after exercise==
```

Here are the two paths together. [r1] At the grant, nothing happens on either one. [r2] At exercise, [a2] an {NQSO|N Q S O} gives her wages, [b2] and an {ISO|I S O} gives her only an adjustment for the alternative minimum tax. [r3] So the basis is different, too. [a3] It's the value at exercise on the first path, [b3] and just the price she paid on the second. [r4] At the sale, [a4] the first path has capital gain on the rest, [b4] and the second has it on everything. [two] But only if she waits more than 2 years after the grant, and more than 1 year after she exercises.

## One from the book (question)

Now one from the chapter. Riley has {ISOs|I S O's} on 1,000 shares of Polar. You'll get three dates and three prices, and it asks for ordinary income. Before you touch the prices, check the dates. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Riley sold one month too soon
[left 50]
table tight Riley's dates
- @d1 1 year after exercise | January 15, 2027
- @d2 Sold | February 1, 2027
- (hl@d3+0.6) @d3 2 years after the grant | March 1, 2027
text @ord Ordinary: ($50 - $20) × 1,000 = $30,000
text @cap Long-term: ($70 - $50) × 1,000 = $20,000
[right]
answers
- @ok $30,000
- @x0 $0 ;; Checks only the 1-year test
- @x2 $20,000 ;; That is the capital gain
- @x5 $50,000 ;; Makes all of it ordinary
```

Put the dates in order. Riley exercised on January 15, 2026, [d1] so the 1-year test ends on January 15, 2027. [d2] Riley sold on February 1. That one's fine. [d3] But the grant was March 1, 2025, so the 2-year test ends on March 1, 2027. Riley sold a month too soon. So the bargain element is ordinary income. [ord] The stock was at $50, and Riley paid $20. That's $30 a share, [ok] and $30,000. [cap] The other $20,000 is a capital gain, and it's long-term, because Riley had the shares for more than a year. Now the wrong answers. [x0] If you said zero, you probably checked the one year and forgot about the two. [x2] $20,000 is the capital gain, not the ordinary income. [x5] And $50,000 makes the whole profit ordinary. Only the bargain element is.

## Where to go next (outro)

So for Dana, the {ISO|I S O} is the better path, as long as she can wait. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on both kinds of options. [next] In the next video, Kodiak skips the options and just gives her the stock, and she has 30 days to make a bet on it. [date] See you there.
