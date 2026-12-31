---
number: 2.7
title: IRA money in December: // required withdrawals, // gifts, and conversions
subtitle: Three moves, and only one order that works
bear: sitting-cross-legged
---

## Three things to do (hook)

```screen
# Walt has three things to do by December 31
[left 42]
image bank 1:1 w=430
[right]
table His list | Amount
- @a Move to a Roth | $25,000
- @b Take out, by law | $20,000
- @c Give to the shelter | $5,000
```

Walt calls his IRA company on December 10, and he's got a list. [a] He wants to move $25,000 into a Roth. [b] He has to take out $20,000, because he's 75, and the law makes him. [c] And he wants to give $5,000 to the animal shelter. So he starts at the top, and he says, "Let's do the Roth." And he's already made a mistake. [title] All three of these are good ideas. But there's only one order that works, and in this video, you'll see why. Then we'll look at somebody who makes too much money to put any in a Roth, and how she does it anyway.

## Where the $20,000 comes from (rmd)

```screen
# The IRS says how much has to come out
[left 68]
eq @a $492,000 in the IRA last December 31 | @b ÷ 24.6 | @c **= $20,000**
table Born | Withdrawals start the year you turn
- @d 1951 to 1959 | 73
- @e 1960 or later | 75
text @p Miss it, and the penalty is ==@p+2 25% of what you missed==
[right]
image roth-trad-buckets 1:1 w=360
--- @f
# The first one can wait, but then you get two
timeline 0..14 h=420
- @g 0.6 w=420 December 2026 ;; You turn 73 this year
- @h 4 ^ w=420 April 1, 2027 ;; First one is due
- @i 12.6 w=420 December 31, 2027 ;; Second one is due
- @j span green 1..13 Two withdrawals land in 2027
```

Start with the $20,000. It's called a required minimum distribution, or an RMD. [a] You take what was in the IRA at the end of last year, [b] and you divide it by a number from an IRS table. At Walt's age, that's 24.6. [c] So it's $20,000. [d] If you were born from 1951 through 1959, these start at 73. [e] If you were born later than that, they start at 75. It's due by December 31, every year. [p] If you miss it, there's a penalty of 25% of what you didn't take out, or 10% if you fix it in time. [f] There's one exception, and it's for your very first one. [g] Say you turn 73 this year. [h] You can wait until April 1. [i] But the second one's still due that December. [j] So now you've got two of them in one year, and that could push you into a higher bracket. Walt's had his first one already, so he can't wait.

## The first dollars out (first)

```screen
# The first $20,000 out is the RMD
[left 66]
stack max=25000 He asks for $25,000 to go to the Roth
- @a gray 20000 $20,000 ;; His RMD, and it can't go in a Roth
- @b green 5000 $5,000 ;; Converts
stack max=25000 The $20,000 that he has to take out
- @c green 5000 $5,000 ;; To the shelter
- @d gray 15000 $15,000 ;; To Walt
text @e If he takes all $20,000 himself first, the gift comes too late
[right]
image ira-shares 1:1 w=370
```

So why can't he start with the Roth? Because the first dollars that come out of an IRA each year count as the RMD. And you can't put an RMD in a Roth. [a] So he asks for $25,000 to go over, but the first $20,000 is his RMD, and that has to come out to him. [b] He only converts $5,000. Now think about the gift. If his IRA sends the $5,000 [c] straight to the shelter, that counts as part of his $20,000. [d] So he only has to take $15,000 himself. [e] But if he takes the whole $20,000 first, then the RMD's all used up. He can still give, but it's another $5,000 on top.

## So here's the order (order)

```screen
# The gift, then the rest, then the Roth
svg h=640
<text class="ax" x="65" y="40" text-anchor="middle">S</text>
<text class="ax" x="195" y="40" text-anchor="middle">M</text>
<text class="ax" x="325" y="40" text-anchor="middle">T</text>
<text class="ax" x="455" y="40" text-anchor="middle">W</text>
<text class="ax" x="585" y="40" text-anchor="middle">T</text>
<text class="ax" x="715" y="40" text-anchor="middle">F</text>
<text class="ax" x="845" y="40" text-anchor="middle">S</text>
<path d="M0 66H910" stroke="var(--text)" stroke-width="3" />
<circle data-at="g" cx="585" cy="217" r="42" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<circle data-at="r" cx="325" cy="313" r="42" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<circle data-at="c" cx="585" cy="313" r="42" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<circle data-at="l" cx="585" cy="505" r="42" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="325" y="134" text-anchor="middle" class="ax">1</text>
<text x="455" y="134" text-anchor="middle" class="ax">2</text>
<text x="585" y="134" text-anchor="middle" class="ax">3</text>
<text x="715" y="134" text-anchor="middle" class="ax">4</text>
<text x="845" y="134" text-anchor="middle" class="ax">5</text>
<text x="65" y="230" text-anchor="middle" class="ax">6</text>
<text x="195" y="230" text-anchor="middle" class="ax">7</text>
<text x="325" y="230" text-anchor="middle" class="ax">8</text>
<text x="455" y="230" text-anchor="middle" class="ax">9</text>
<text x="585" y="230" text-anchor="middle" data-at="g">10</text>
<text x="715" y="230" text-anchor="middle" class="ax">11</text>
<text x="845" y="230" text-anchor="middle" class="ax">12</text>
<text x="65" y="326" text-anchor="middle" class="ax">13</text>
<text x="195" y="326" text-anchor="middle" class="ax">14</text>
<text x="325" y="326" text-anchor="middle" data-at="r">15</text>
<text x="455" y="326" text-anchor="middle" class="ax">16</text>
<text x="585" y="326" text-anchor="middle" data-at="c">17</text>
<text x="715" y="326" text-anchor="middle" class="ax">18</text>
<text x="845" y="326" text-anchor="middle" class="ax">19</text>
<text x="65" y="422" text-anchor="middle" class="ax">20</text>
<text x="195" y="422" text-anchor="middle" class="ax">21</text>
<text x="325" y="422" text-anchor="middle" class="ax">22</text>
<text x="455" y="422" text-anchor="middle" class="ax">23</text>
<text x="585" y="422" text-anchor="middle" class="ax">24</text>
<text x="715" y="422" text-anchor="middle" class="ax">25</text>
<text x="845" y="422" text-anchor="middle" class="ax">26</text>
<text x="65" y="518" text-anchor="middle" class="ax">27</text>
<text x="195" y="518" text-anchor="middle" class="ax">28</text>
<text x="325" y="518" text-anchor="middle" class="ax">29</text>
<text x="455" y="518" text-anchor="middle" class="ax">30</text>
<text x="585" y="518" text-anchor="middle" data-at="l">31</text>
<g data-at="g"><text class="ax" x="1010" y="150">1</text><text x="1070" y="150" font-weight="500">The gift, on the 10th</text><text class="ax" x="1070" y="200">$5,000, straight to the shelter</text></g>
<g data-at="r"><text class="ax" x="1010" y="290">2</text><text x="1070" y="290" font-weight="500">The rest, on the 15th</text><text class="ax" x="1070" y="340">$15,000, in cash</text></g>
<g data-at="c"><text class="ax" x="1010" y="430">3</text><text x="1070" y="430" font-weight="500">The Roth, on the 17th</text><text class="ax" x="1070" y="480">$25,000, and all of it converts</text></g>
<g data-at="l"><text x="1070" y="570" font-weight="500">December 31</text><text class="ax" x="1070" y="620">The last day for all three</text></g>
```

So here's his December, in the right order. [g] First, the gift. $5,000 goes straight to the shelter. [r] Second, he takes the other $15,000 of his RMD in cash. That's all $20,000, so he's done with that part. [c] Third, the Roth. Now nothing's in the way, so the whole $25,000 converts. [l] And all three of them have to be done by December 31. You can put money in an IRA until April, but you can't do any of these in April. So don't call on the 30th.

## Why not write a check? (check)

```screen
# The same $5,000, given two ways
table Added to their taxable income | He writes a check | The IRA sends it
- @a RMD that they're taxed on | $20,000 | @a2 $15,000
- @b Deduction, without itemizing | (2,000) | @b2 0
- @c Senior deductions they lose | 2,400 | @c2 1,800
- (total) @t Total | $20,400 | @t2 $16,800
small @as Joint return, both over 65, standard deduction, and $150,000 of AGI before the IRA
text @s At 22%, that saves ==@s+1.5 $792==
--- @q
# What makes it a qualified charitable distribution
[left 68]
table It has to be | So this fails
- @q1 Made at 70½ or later | A gift at 69
- @q2 Sent by the IRA, to the charity | Cash first, and then a check
- @q3 For a public charity | A donor-advised fund
- @q4 Left off the deductions | Deducting it, too
[right]
image retired 1:1 w=360
```

But why bother? Couldn't he just take the $20,000, and write the shelter a check? Let's see what that costs. [as] He and his wife file jointly, they're both over 65, and say this time they don't itemize. They'd have $150,000 of AGI without the IRA. [a] If he writes a check, they're taxed on the whole $20,000. [b] They can deduct $2,000 of the gift without itemizing. [c] But remember, their senior deductions start to shrink at $150,000, and that costs them $2,400 more. [t] So $20,400 gets added. Now let the IRA send it. [a2] They're only taxed on $15,000. [b2] There's no deduction, [c2] and they lose less of the other ones. [t2] It's $16,800. [s] At 22%, that's $792 less tax, on the same gift. [q] The name for this is a qualified charitable distribution, and it's strict. [q1] He has to be at least 70 and a half on that day. [q2] The money goes from the IRA to the charity, and never through his account. [q3] It has to be a public charity. So the donor-advised fund that Arlo used doesn't work here. [q4] And he can't deduct it, too.

## What the Roth costs him (cost)

```screen
# You can't undo a conversion, so price it first
[left 68]
table Moving $25,000 to a Roth | Tax
- @a $25,000 at 22% | $5,500
- @b $3,000 of senior deduction lost, at 22% | 660
- (total) @c Tax this year | $6,160
eq @d $6,160 ÷ $25,000 | @e **= 24.6%**
text @f The best years are ==@f+0.8 the low ones==, after work and before RMDs
[right]
image piggybank 1:1 w=360
```

Now the third move. Once you convert, you can't change your mind, so price it first. It's ordinary income, [a] and at 22%, that's $5,500. [b] But it raises their AGI, too. So their two senior deductions shrink by another $3,000, and that's $660. [c] It's $6,160, [d] and that's [e] almost 25%, and not 22. Is it worth it? It is, if he'd pay more than that later. [f] But the best time for this is a low year, after you've retired. Remember Joan? Her best time was before her Social Security started. Now, a conversion would pull her benefits in, too.

## Too much income for a Roth (back)

```screen
# Her traditional IRAs count as one
stack max=35000 All of Ines's traditional IRAs: $35,000
- @a green 7000 $7,000 ;; Already taxed, 20%
- @b gray 28000 $28,000 ;; Never taxed, 80%
text @p She can't pick which dollars she converts
--- @m
# Get the old IRA out before December 31
table She converts $7,000 | Old IRA stays | Old IRA goes to the 401(k)
- @c In her other IRAs on December 31 | $28,000 | @c2 $0
- @d Not taxed | $1,400 | @d2 $7,000
- @e Taxed | $5,600 | @e2 ==@e2+0.4 $0==
```

And then there's Ines. She and her husband make $530,000, and that's too much to put money straight into a Roth. So she goes in through the back door. [a] She puts $7,000 into a traditional IRA. She can't deduct it, so she's already paid tax on that money. A week later, she converts it. So there's no tax, right? Well, [b] she's got another IRA, with $28,000 from an old job, and nobody's ever paid tax on that. The IRS looks at both of them as one IRA. So only 20% of it has been taxed, [p] and she doesn't get to say which dollars she's converting. [m] So look at the $7,000 that she's converting. [c] With the old IRA still there, [d] 20% of it isn't taxed, [e] and the other $5,600 is. But they measure this on December 31. So before then, [c2] she rolls the old IRA into her 401(k) at work, if the plan takes it. A 401(k) doesn't count. [d2] Now the only money left was already taxed, [e2] and she owes nothing.

## The December order (recap)

```screen
# Ask what has to come out first
[left 66]
recap
- @r1 The gift | @r1b Straight from the IRA, and it counts
- @r2 The rest of the RMD | @r2b Before any conversion
- @r3 The Roth | @r3b Taxed this year, with no undo
- @r4 Other traditional IRAs | @r4b They all count, on December 31
[right]
image gift-estate-vault 1:1 w=360
```

So here's the order. [r1] The gift goes first, [r1b] straight from the IRA, so it counts. [r2] Then he takes the rest of the RMD, [r2b] before he converts anything. [r3] Then the Roth, [r3b] and he can't undo that one. [r4] And if somebody puts money in just to convert it, look for other traditional IRAs, [r4b] because on December 31, they all count.

## One from the book (question)

Here's Frankie, who wants to do two of these three things. Look at the year that Frankie was born, because one of the choices depends on it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The RMD comes out before the conversion
[left 42]
table Frankie | 
- @b Born | 1952
- @b2 Turned 73 | 2025
- @b3 First RMD | For 2025
- @b4 This RMD is due | Dec. 31, 2026
[right]
answers
- @ok Take the $20,000 RMD first...
- @x1 Convert the $50,000 first... ;; Only $30,000 would convert
- @x2 Convert $70,000... ;; An RMD can't convert
- @x3 Convert the $50,000 now... ;; April 1 was for 2025
```

[ok] The $20,000 comes out first, and then Frankie converts $50,000. [x1] If Frankie converts first, the first $20,000 is the RMD, so only $30,000 of it really converts. [x2] And you can't send all $70,000 over together, because the RMD still can't go. [x3] The last one's the date. [b] Frankie was born in 1952, [b2] and turned 73 in 2025. [b3] So last year's was the first one, and that's the only one that could wait. [b4] This one's due on December 31.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions. [next] So Walt just added $6,160 to his tax, and three of this year's four payment dates are gone. Is it too late to avoid a penalty? In the next video, we'll find out. [date] See you there.
