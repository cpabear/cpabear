---
number: 1.5
title: Working abroad: what is excluded // and what is still taxed
subtitle: $132,900 comes off, but not where you'd think
bear: biplane
---

## Owen's new desk (hook)

```screen
# He left, but his tax return didn't
svg h=560
<icon name="house" x="190" y="40" size="150" />
<road y="115" from="340" to="1340" around="840" data-at="fly" />
<icon name="plane" x="840" y="55" size="120" />
<icon name="building-2" x="1490" y="40" size="150" />
<text x="190" y="270" text-anchor="middle" font-weight="500">United States</text>
<text class="ax" x="190" y="324" text-anchor="middle">Where he's a citizen</text>
<text x="1490" y="270" text-anchor="middle" font-weight="500">Country X</text>
<g data-at="pay"><text class="ax" x="1490" y="324" text-anchor="middle">Pays him $172,900</text></g>
<arrow x="90" y="430" width="1500" class="green" way="back" data-at="cit" text="All of it goes on his U.S. return" />
```

[fly] Owen has moved overseas. Grizzly Inc. has an office there, and he runs it for all of 2026. [pay] His salary is $172,900. He lives there, works there, and pays tax there. So is he finished with the IRS? He isn't. [cit] He's a U.S. citizen, and citizens are taxed on what they earn anywhere in the world. So two countries want tax on the same paycheck. The U.S. has a way to help with that. It lets him exclude most of that salary. [title] In this video, we'll see how much comes off, and why the rest is taxed at a higher rate than people expect. Then we'll look for the taxes that don't go away.

## Does he qualify? (test)

```screen
# He has to really be there
buckets h=180
- @a ![option-shares] He lives there ;; Bona fide residence
  - @a1 ==@a1 For at least one full tax year==
- @b ![roth-trad-buckets] He's there most days ;; Physical presence
  - @b1 ==@b1 330 full days in any 12 months==
note @home Either way, his tax home has to be in a foreign country ;; Roughly, that's his main place of work
```

It's called the foreign earned income exclusion. [home] First, his tax home has to be in a foreign country. So a two-week business trip won't do it. Then he has to pass one of two tests. [a] One asks if he really lives there. That's called bona fide residence, [a1] and it has to run without a break through at least one entire tax year, January to December. [b] The other just counts days. It's called physical presence. [b1] He needs 330 full days in foreign countries, out of any 12 months in a row. So he can come home for about a month, and still pass. And those 12 months don't have to match the calendar. Owen is there all year, so he's fine.

## What comes off (off)

```screen
# Only pay for work comes off
table Owen in 2026 | Received | Excluded | Taxed
- @s Salary | $172,900 | @s1 $132,900 | @s2 $40,000
- @i Bank interest | 5,000 | @i1! 0 | @i2! 5,000
note @lim $132,900 is the most for 2026 ;; It goes up each year, and it's $137,300 for 2027
```

So how much comes off? [s] He's paid $172,900. [lim] For 2026, the most that he can exclude is $132,900. [s1] He earned more than that, so he takes all of it. [s2] That leaves $40,000 of salary on his return. [i] He also has $5,000 of interest from a bank over there. It's foreign, and it's income. So does it come off, too? [pause 1] [i1] None of it. The exclusion only covers earned income, which means pay for work. Interest, dividends, and pensions aren't pay for work, [i2] so they stay on the return. The word earned is in the name, and it's an easy one to skip over in a question.

## Which rate (stack)

```screen
# The $40,000 is taxed from the top
svg h=600
<g data-at="scale"><path d="M150 480H1500M150 448.4H1500M150 351.7H1500M150 211H1500" stroke="var(--line)" stroke-width="2" /><text class="ax" x="0" y="479">10%</text><text class="ax" x="0" y="415">12%</text><text class="ax" x="0" y="296">22%</text><text class="ax" x="0" y="140">24%</text></g>
<column x="330" y="378.2" width="300" height="101.8" class="green" data-at="hope" />
<column x="960" y="141.8" width="300" height="338.2" class="gray" data-at="ex" />
<column x="960" y="40" width="300" height="98" class="green" data-at="real" />
<g data-at="ex"><text x="1300" y="330">Excluded</text></g>
<g data-at="real"><text x="1300" y="106" font-weight="500">$40,000</text></g>
<g data-at="hope"><text x="480" y="540" text-anchor="middle" font-weight="500">What people expect</text></g>
<g data-at="hopet"><text class="ax" x="480" y="590" text-anchor="middle">Tax of $4,552</text></g>
<g data-at="ex"><text x="1110" y="540" text-anchor="middle" font-weight="500">What happens</text></g>
<g data-at="realt"><text class="ax" x="1110" y="590" text-anchor="middle">Tax of $9,600</text></g>
```

Now we have $40,000 of salary to tax. To keep it simple, leave his deductions out. [scale] These are the 2026 brackets for a single person, from 10% at the bottom, up to 24%. [hope] Most people would put the $40,000 at the bottom. It's all he has left, so it fills the 10% bracket, and then goes into the 12%. [hopet] That's $4,552. But that isn't how it works. [ex] The excluded salary isn't taxed, but it still takes up the low brackets. [real] So the $40,000 sits on top of it, from $132,900 to $172,900. All of that is in the 24% bracket. [realt] The tax is $9,600, more than twice as much. This is called the stacking rule. The exclusion takes income off the return, but it doesn't give you a second trip through the low rates.

## The rent (rent)

```screen
# Some of his rent comes off, too
[left 66]
stack @r max=36000 Rent and utilities: $36,000
- @base gray 21264 $21,264 ;; The base, which doesn't count
- @h green 14736 $14,736 ;; Excluded
note @cap Housing only counts up to $39,870 for 2026 ;; @cap2 The IRS sets higher limits for some expensive cities
[right]
image w2 1:1 w=370
--- @both
# Housing first, then the $132,900
[left 68]
table Owen's salary | $172,900
- @t1 Housing exclusion | (14,736)
- @t2 Earned income exclusion | (132,900)
- (total) @t3 Still taxed, at 24% | $25,264
[right]
image pay-stubs 1:1 w=360
```

There's a second exclusion, for housing. Rent abroad can be high, so the law lets him take off part of it. [r] Owen pays $36,000 for rent and utilities. [base] The first $21,264 doesn't count. That's 16% of the maximum exclusion, and it stands for what housing would've cost him anyway. [h] The $14,736 above it comes off. [cap] There's a ceiling, too. For 2026, his costs only count up to $39,870, which is 30% of the maximum exclusion. [cap2] In some expensive cities, the IRS allows more. It covers rent, utilities, and insurance, but not the phone bill, a housekeeper, or the cost of buying a home. [both] Now put the two exclusions together. [t1] Housing is always figured first, [t2] and then the $132,900. [t3] So only $25,264 of his salary is taxed. And yes, it's still stacked on top, at 24%. If he worked for himself, the housing part would be a deduction, not an exclusion.

## Part of a year (part)

```screen
# Priya only gets part of the $132,900
timeline 0..12
- @j 0 January 1
- @o 9.63 October 20 ;; Priya arrives
- @d span green 9.63..12 73 days
table @calc! Her maximum for 2026 | Amount
- @m! Maximum for a full year | $132,900
- @f! 73 of 365 days | × 1/5
- (total) @a! The most she can exclude | $26,580
```

What if somebody's only there for part of the year? [j] Priya works with Owen. [o] She moves over on October 20, 2026, and stays for more than a year. Say that her 12 months start that day, so they run into 2027, and she passes the day count. [d] Only 73 days of 2026 are inside them. How much can she exclude for 2026? [pause 1.5] [calc] You cut the maximum down by days. [m] Take $132,900, [f] times 73 over 365. That's one fifth, [a] so it's $26,580. Be careful about which number you cut. You prorate the maximum, not her salary. Then she excludes that, or what she earned over there, whichever is less.

## What doesn't go away (stay)

```screen
# It doesn't touch self-employment tax
table If Owen worked for himself | Income tax | Self-employment tax
- @se Excluded earnings | @se1 No | ==@se2 Yes==
- @rest The rest of his earnings | Yes | Yes
note @ag A social security agreement can stop it ;; @ag2 Then he generally pays only where he lives
--- @ft
# Exclude a dollar, or take a credit for it
table A dollar of his salary | U.S. income tax | Credit for Country X's tax
- @e1 Excluded | No | @e2 No
- @k1 Not excluded | Yes | @k2 Yes
note @cr Sometimes the credit alone is better ;; @cr2 If Country X's rate is higher, it can cover all of the U.S. tax
```

Now for the part that surprises people. Say that Owen isn't an employee. He's a consultant, working for himself. [se] [se1] The exclusion takes away the income tax. [se2] But it does nothing about self-employment tax. [rest] So he'd owe that on all of his earnings, even the part he excluded. And Country X may want social security tax, too. [ag] The way out is a different one. The U.S. has social security agreements with some countries. They're called totalization agreements. [ag2] If there's one with Country X, he generally pays only there, and he attaches a certificate to his return to prove it. With no agreement, he can owe both. [ft] The other surprise is the income tax that he pays to Country X. REG taught that the foreign tax credit takes foreign tax off your U.S. tax. But he can't have it both ways. [e1] If a dollar was excluded, [e2] the foreign tax on that dollar gets no credit. [k1] If he leaves it in, [k2] it does. [cr] So sometimes he's better off without the exclusion. [cr2] If Country X's tax rate is higher than ours, the credit alone can wipe out his U.S. tax on the salary.

## The whole thing (recap)

```screen
# What does the exclusion really do?
[left 66]
recap
- @r1 Who gets it | @r1b A foreign tax home, and one test
- @r2 What comes off | @r2b Pay for work, up to the maximum
- @r3 What's left | @r3b Taxed from the top, not the bottom
- @r4 Self-employment tax | @r4b Still owed, without an agreement
- @r5 Foreign tax on that income | @r5b No credit
[right]
image foreign-tax-baskets 1:1 w=360
```

So let's put it together. [r1] [r1b] He needs a foreign tax home, and either a full year of living there, or 330 days. [r2] [r2b] Pay for work comes off, up to the maximum, and some of his housing. Interest doesn't. [r3] [r3b] What's left is taxed as if nothing had come off. [r4] [r4b] Self-employment tax is still there, unless there's an agreement. [r5] [r5b] And there's no credit for foreign tax on income that he excluded.

## One from the book (question)

This one's from the chapter, and it has no arithmetic. Avery is a self-employed consultant in another country, and takes the exclusion for 2027. You'll see four statements, and only one of them is true. Check each one against what we just did with Owen. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It's an income tax rule, and nothing more
[left 64]
answers
- @ok The excluded earnings are still subject to self-employment tax.
- @x1 The $4,000 of interest is also excluded from gross income. ;; Interest isn't pay for work
- @x2 The $22,700 of taxable earnings is taxed starting at the 10% rate. ;; It's stacked on top of the excluded $137,300
- @x3 Country X tax on the excluded earnings is eligible for the credit. ;; Not on income that was excluded
[right]
image globe 1:1 w=380
```

[ok] The one about self-employment tax is true. The exclusion only touches income tax, and the question says that there's no agreement with Country X. So nothing takes the self-employment tax away. Now the other three. [x1] The interest isn't excluded, because it isn't earned. [x2] The $22,700 is what's left after the $137,300 comes off, so that number is right. But it isn't taxed from the bottom. It's stacked on top, at the rates for income over $137,300. [x3] And there's no credit for foreign tax on earnings that were already excluded. The same dollar can't be used twice.

## Where to go next (outro)

So the exclusion is generous, but it's narrower than it sounds. [links] The full chapter is free on cpabear.com, along with practice questions, and more on the housing rules. [next] In the next video, we're back home, with a benefits form to fill in by Friday. We'll find out what an {FSA|F S A}, an HSA, and a 401(k) really save. [date] See you there.
