---
number: 8.5
title: Stock options // from grant to exercise
subtitle: Twelve thousand options, followed to the end
bear: rocket
voice: Boyd
spoken: shine
links: Stock Compensation: the chapter, its practice questions, and a simulation
---

## A letter from Koala (hook)

```screen
# A stock option is __@ti1 a kind of pay__
[left 38]
image option-shares 1:1 w=480
[right]
big @o1 A right to __@o1b* buy a company's shares__
list plain
- @o2 At a price that is __@o2b* fixed today__
- @o3 At some time __@o3b in the future__
- @o4 Companies give them // to __@o4b their own people__
--- @le
# Koala Inc. __@ti2 sends you a letter__
[left 36]
image letter 1:1 w=440
[right]
doc Koala Inc. ;; Your stock options, January 1, Year 1
- @a Your price for a share | ((@a1=black $20))
- @b Today's price for a share | ((@b1=black $20))
- @c You can use them after | __@c1 3 years__
- @d Your gain if you used one today | ((@d1 $0))
--- @q
# No cash was spent, but __@ti3 there is a cost__
cards h=260
- @q1 ![wallet] Cash that Koala Inc. spent ;; ((@q1b=black $0))
- @q2 ![pay-stubs] Cost that Koala Inc. will record ;; ((@q2b $60,000))
```

A stock option is [ti1] a kind of pay. [o1] It's the right to [o1b] buy a company's shares, [o2] at a price that's [o2b] fixed today, [o3] at some time [o3b] in the future. [o4] Companies give options to [o4b] the people who work for them. [le] Say that you work for Koala, and one day [ti2] it sends you a letter. [a] You'll be able to buy its shares at [a1] $20 each. [b] So you look up the stock, and it's selling for [b1] $20. Anybody can buy it at that price. [c] And you can't use your options for another [c1] three years. [d] If you could use one today, your gain would be [d1] nothing. [q] Koala didn't spend any cash on them, either. [q1] [q1b] But [ti3] there is a cost, [q2] and Koala is going to record it. It's [q2b] $60,000. [title] In this video, we'll see [value] where that number comes from, and [spread] how Koala spreads it over three years. Then we'll see [leave policy] what happens when people leave, [exercise] and what happens on the day they buy the shares. [outsider] Last, we'll give options to somebody who isn't an employee.

## The chance is worth something (value)

```screen
# __@v0 Three years from now__, you __@v9 can win but not lose__
chart h=540 x=0..40 y=0..20:10 $ xt="0 $0, 10 $10, 20 $20, 30 $30, 40 $40" right=60
- @flat gray line 0,0 20,0
- @flat2! note 8,2.6 ;; You lose nothing
- @up green line 20,0 40,20
- @th green dot 30,10 at=31.6,8 ;; $10 ahead
- @fo green dot 40,20 at=30,18.4 ;; $20 ahead
small Price of a share in three years, and your gain on each option
--- @tw
# So an option has __@v1 two values__
buckets h=220
- @iv ![scale] __@iv1* Intrinsic value__
  - @iv2 What you'd gain // __@iv2b if you used it now__
  - @iv3 $20 - $20 = __@iv3b $0__
- @fv ![currency-option-floor] __@fv1* Fair value__
  - @fv2 What __@fv2b the chance to win__ // is worth
  - @fv3 On the exam, __@fv3b it is given__
--- @co
# The cost is __@c0 the fair value of the options__
[left 62]
table Koala Inc., January 1, Year 1 | Amount
- @n Options granted to its managers | ((@n1=black 12,000))
- @f Fair value of each option | ((@f1=black $5))
- (total) @t Total cost | ((@t1 $60,000))
[right]
image award-clock 1:1 w=380
--- @on
# Koala Inc. measures it __@m0* once, on the grant date__
cards h=250
- @s1 ![share-price] The stock doubles ;; __@s1b Still $5__ an option
- @s2 ![share-drop] The stock drops to $3 ;; __@s2b Still $5__ an option
```

Look at what could happen [v0] three years from now. [flat] If the stock is at $20 or less, [flat2] you just don't use the option, and you've lost nothing. [up] But if it goes up to $30, you still pay $20, [th] so you're $10 ahead. [fo] At $40, you're $20 ahead. [v9] You can win, and you can't lose. A chance like that is worth something, even on the first day. [tw] So an option has [v1] two values. [iv] One is [iv1] the intrinsic value. [iv2] That's what you'd gain [iv2b] if you used it right now. [iv3] Here, it's $20 minus $20, [iv3b] so it's zero. [fv] The other is [fv1] the fair value, [fv2] which is what [fv2b] the chance itself is worth. [fv3] You won't have to work that out. On the exam, [fv3b] they give it to you. [co] And Koala's cost is [c0] the fair value. [n] It granted [n1] 12,000 options to its managers, [f] and each one had a fair value of [f1] $5 on that day. [t] So the total cost is [t1] $60,000. [on] Koala measures that [m0] once, on the grant date, and never again. [s1] If the stock doubles, [s1b] it's still $5 an option. [s2] If it drops to $3, [s2b] it's still $5.

## Three years of work (spread)

```screen
# Koala Inc. gets __@w0 three years of work__
timeline 0..5 pad=60
- @g 0 Grant date ;; Measure the cost
- @s span green 0..3 Service period
- @v 3 Vesting date ;; The options are earned
- @x 5 Exercise ;; They buy the shares
text @cl All on one day: __@cl1* cliff vesting__
--- @ye
# So the cost is __@y0 spread over those three years__
eq @y1 $60,000 | @y2 ÷ 3 years | @y3 = ((@y3+0.3 $20,000 a year))
columns h=330 $
- @y4 Year 1 | 20000
- @y5 Year 2 | 20000
- @y6 Year 3 | 20000
--- @ju
# What if the grant date were __@q0 July 1__?
timeline 0..4 pad=0
- @q1 year gray 0..1 Year 1
- @q1 year gray 1..2 Year 2
- @q1 year gray 2..3 Year 3
- @q1 year gray 3..4 Year 4
- @q2 span green 0.5..3.5 Service period
eq @q3 $20,000 | @q3b × 6/12 | @q4 = ((@q4+0.3 $10,000)) in Year 1
text @q5 Count __@q5b* the months of work__, not the calendar years
--- @en
# Each year gets __@e0 the same entry__
journal December 31, Year 1
- @dr Dr __@dr1 Compensation expense__ | 20,000
- @cr Cr __@cr1* APIC, stock options__ | 20,000
list plain
- @n1 __@n1b=yellow Not cash__: no money goes out
- @n2 __@n2b=yellow Not a liability__: Koala Inc. will hand over its own shares
- @n3 It is equity: APIC is __@n3b additional paid-in capital__
--- @wh
# Net income falls, but __@i0 total equity does not__
[left 62]
table What Year 1's entry does | Equity
- @i1 Retained earnings, // through the expense | ((@i1b=black (20,000)))
- @i2 APIC, stock options | ((@i2b=black 20,000))
- (total) @i3 Change in total equity | ((@i3b $0))
[right]
image scale 1:1 w=380
```

So when does Koala record the $60,000? Think about what it's getting. It gets [w0] three years of work. [g] The options are granted on January 1. [s] Then the managers have to stay for three years. That's called the service period. [v] At the end of it, they've earned the options, and we say that they vest. [cl] When all of them vest on one day, it's called [cl1] cliff vesting. [x] After that, they can use them whenever they like. That's called exercising the option. [ye] Koala gets the work during those three years, so it [y0] spreads the cost over them. [y1] $60,000, [y2] over three years, [y3] is $20,000 a year. [y4] That's Year 1, [y5] Year 2, [y6] and Year 3. [ju] Now, what if the grant date were [q0] July 1? [q1] The service period is still three years, [q2] but it starts in the middle of Year 1. [q3] So that year gets only [q3b] six months of cost, [q4] $10,000. [q5] Always count [q5b] the months of work. [en] Let's go back to January 1. The [e0] entry is the same each year. [dr] Debit [dr1] compensation expense, because the company used up a year of work. [cr] And what do you credit? [n1] It's [n1b] not cash, because no money goes out. [n2] It's [n2b] not a liability, either, because Koala will pay with its own shares. [n3] So it goes to equity, in [cr1] additional paid-in capital for stock options. [n3b] We'll call that APIC. [wh] Now look at what the entry does to equity. [i1] The expense takes retained earnings [i1b] down by $20,000. [i2] The credit brings APIC [i2b] up by $20,000. [i3] So [i0] total equity [i3b] doesn't change, but net income is lower.

## When people leave (leave)

```screen
# In Year 2, __@l0 some of the managers quit__
[left 38]
image leaving 1:1 w=480
[right]
big @l1 Their options __@l1b had not vested__
list plain
- @l2 So they __@l2b* forfeit__ 1,200 options
- @l3 That means __@l3b they lose them__
- @l4 __@l4b 10,800 options__ are left
--- @sp
# Koala Inc. takes back __@b0 only what it recorded__
svg h=490
<text class="ax" x="625.0" y="30" text-anchor="middle">Year 1: $20,000</text>
<text class="ax" x="1035.0" y="30" text-anchor="middle">Year 2</text>
<text x="0" y="166" font-weight="500" hl="y1a">10,800 options</text><text class="ax" x="0" y="214">Still here</text>
<text x="0" y="366" font-weight="500" hl="y1b">1,200 options</text><text class="ax" x="0" y="412">People who left</text>
<column x="430" y="56" width="390" height="250" class="gray" data-at="y1a" /><g data-at="y1a"><text x="625.0" y="196.0" text-anchor="middle">$18,000</text></g>
<column x="430" y="326" width="390" height="90" class="gray" data-at="y1b" /><g data-at="y1b"><text x="625.0" y="386.0" text-anchor="middle">$2,000</text></g>
<g data-at="back"><rect x="426" y="322" width="398" height="98" fill="#ffffff" /></g><bar x="430" y="326" width="390" height="90" class="hatch" data-at="back" /><g data-at="back"><text x="625.0" y="468" text-anchor="middle">Take back $2,000</text></g>
<column x="840" y="56" width="390" height="250" class="green" data-at="y2" /><g data-at="y2"><text x="1035.0" y="196.0" text-anchor="middle">$18,000</text></g>
--- @ex
# So Year 2's expense has __@x0 two parts__
[left 64]
table Koala Inc., Year 2 | Amount
- @e1 This year, for the people who stayed | ((@e1b=black $18,000))
- @e2 Year 1, for the people who left | ((@e2b=black (2,000)))
- (total) @e3 Year 2 expense | ((@e3b $16,000))
[right]
image calendar 1:1 w=380
--- @qu
# There is __@z0 a quicker way__ to the same number
text @z1 First, find what the cost should be __@z1b* so far__
eq @z2 10,800 × $5 | @z2a × 2/3 | @z2b = ((@z2b+0.3=black $36,000))
text @z3 Then take off what is __@z3b* already recorded__
eq @z4 $36,000 | @z4a - $20,000 | @z4b = ((@z4b+0.3 $16,000))
--- @al
# In the end, __@k0 only vested options cost anything__
columns h=380 $
- @k1 Year 1 | 20000
- @k2 green Year 2 | 16000
- @k3 Year 3 | 18000
eq @k4 In all, $54,000 | @k5 = __@k5+0.3 10,800 options × $5__
```

In Year 2, [l0] some of the managers quit. [l1] Their options [l1b] hadn't vested yet, [l2] so they [l2b] forfeit them. [l3] That means [l3b] they lose them, and get nothing. They had 1,200 options, [l4] so now [l4b] 10,800 are left. [sp] What about the cost that Koala has already recorded? Let's split Year 1's $20,000. [y1a] $18,000 of it was for the people who stayed, [y1b] and $2,000 was for the people who left. They never earned their options, [back] so Koala takes that $2,000 back, [b0] and no more. It never recorded the other two years for them, so there's nothing else to undo. [y2] And for the people who are still here, Year 2 costs another $18,000. [ex] So Year 2's expense has [x0] two parts. [e1] It's [e1b] $18,000 for this year, [e2] minus [e2b] $2,000 from last year, [e3] and that's [e3b] $16,000. Year 1's expense stays as it was. [qu] There's [z0] a quicker way to get there, and it always works. [z1] First, ask what the cost should be [z1b] so far. [z2] That's 10,800 options, at $5, [z2a] with two of the three years done. [z2b] It comes to $36,000. [z3] Then take off what's [z3b] already recorded. [z4] $36,000 [z4a] minus $20,000 [z4b] is $16,000. [al] In Year 3, nobody leaves. So the three years are [k1] $20,000, [k2] $16,000, [k3] and $18,000. [k4] That's $54,000 in all, [k5] and it's exactly 10,800 options at $5. [k0] Only the options that vest cost anything.

## Two ways to count people who leave (policy)

```screen
# The company picks __@p0 one of two ways__
buckets h=220
- @p1 ![lastday] __@p1b* As they occur__
  - @p2 Wait until somebody leaves, // __@p2b then take the cost back__
- @p3 ![telescope] __@p3b* Estimated up front__
  - @p4 Guess on the first day, // __@p4b and correct the guess later__
--- @gu
# Say Koala Inc. had guessed __@g0 600 options__
[left 64]
table Estimated up front, Year 1 | Amount
- @g1 Should vest: 12,000 - 600 | ((@g1b=black 11,400))
- @g2 Total cost, at $5 each | ((@g2b=black $57,000))
- (total) @g3 Year 1 expense: one third | ((@g3b $19,000))
[right]
image telescope 1:1 w=380
--- @hi
# In Year 2, __@h0 the guess was too low__
[left 64]
table Estimated up front, Year 2 | Amount
- @h1 Should vest now: 12,000 - 1,200 | ((@h1b=black 10,800))
- @h2 Cost so far: 10,800 × $5 × 2/3 | ((@h2b=black $36,000))
- @h3 Recorded in Year 1 | ((@h3b=black (19,000)))
- (total) @h4 Year 2 expense | ((@h4b $17,000))
[right]
image leaving 1:1 w=380
--- @cm
# Both ways __@m0 end in the same place__
table Expense | As they occur | Estimated up front
- @m1 Year 1 | $20,000 | @m1b $19,000
- @m2 Year 2 | 16,000 | @m2b 17,000
- @m3 Year 3 | 18,000 | @m3b 18,000
- (total) @m4 Total | ((@m4b=black $54,000)) | ((@m4c=black $54,000))
text @m5 "As they occur" means __@m5b=yellow* ignore any guess__ about who might leave
```

That was one way to count the people who leave, but [p0] a company can pick one of two. [p1] Koala counted them [p1b] as they occur. [p2] You wait until somebody leaves, [p2b] and then take the cost back. [p3] The other way is to [p3b] estimate them up front. [p4] You guess on the first day, [p4b] and correct the guess later. [gu] Let's do Koala that way. Say that it expected to lose [g0] 600 options. [g1] Then [g1b] 11,400 should vest. [g2] At $5 each, the total cost is [g2b] $57,000. [g3] Year 1 gets a third of that, [g3b] $19,000. [hi] In Year 2, the 1,200 leave, so [h0] the guess was too low. [h1] Now [h1b] 10,800 should vest. [h2] With two years done, the cost so far should be [h2b] $36,000. [h3] Koala has already recorded [h3b] $19,000, [h4] so Year 2 gets [h4b] $17,000. You don't go back and change Year 1. [cm] Put the two ways side by side. [m1] Year 1 is $20,000, [m1b] or $19,000. [m2] Year 2 is $16,000, [m2b] or $17,000. [m3] [m3b] And Year 3 is the same. [m4] Both ways [m0] end at [m4b] [m4c] $54,000. [m5] One warning. If a company counts them as they occur, and the problem still tells you that 10% will probably leave, [m5b] ignore that guess.

## The day they buy the shares (exercise)

```screen
# In Year 5, the stock is __@j0 at $35__
[left 38]
image shares 1:1 w=460
[right]
big @a1 The managers exercise all 10,800 options
text @a2 They still pay only __@a2b $20 a share__
eq @a3 10,800 × $20 | @a3b = ((@a3b+0.3 $216,000))
text @a4 Koala Inc. gets it __@a4b in cash__
--- @jo
# __@b0 Cash and options__ go in, and shares come out
journal Year 5
- @j1 Dr __@j1b Cash__ | 216,000
- @j2 Dr __@j2b* APIC, stock options__ | 54,000
- @j3 Cr __@j3b Common stock__, $1 par | 10,800
- @j4 Cr __@j4b Additional paid-in capital__ | 259,200
--- @st
# Where is __@s0=yellow the $35__?
stack max=35 One share, on the day it is bought
- @s1 gray 20 __@s1b $20__ ;; Cash paid
- @s2 green 5 __@s2b $5__ ;; Cost of // the option
- @s3 (hatch) 10 __@s3b=yellow $10__ ;; Not recorded
text @s4 __@s4b* No gain, no loss__, and no more expense
--- @xp
# What if __@x0 nobody uses the options__?
journal If all 10,800 options expire
- @x1 Dr __@x1b APIC, stock options__ | 54,000
- @x2 Cr __@x2b Additional paid-in capital__ | 54,000
list plain
- @x3 The expense __@x3b* stays__
- @x4 Koala Inc. still got __@x4b three years of work__
--- @fe
# __@f0 Forfeited and expired__ are not the same
buckets h=220
- @f1 ![leaving] __@f1a+0.2 Forfeited__
  - @f1b Lost __@f1c before__ they vest
  - @f1d The work was not done: // __@f1e* take the cost back__
- @f2 ![hourglass] __@f2a+0.2 Expired__
  - @f2b Lost __@f2c after__ they vest
  - @f2d The work was done: // __@f2e* leave the cost__
```

In Year 5, the stock is [j0] at $35, [a1] and the managers exercise all 10,800 options. [a2] They still pay only [a2b] $20 a share, [a3] and for 10,800 shares, [a3b] that's $216,000. [a4] Koala gets it [a4b] in cash. [jo] In the entry, [b0] the cash and the options go in, and shares come out. [j1] Debit [j1b] cash for what the managers paid. [j2] Debit [j2b] APIC for stock options, because those options are gone now. That's the $54,000 from the three years. [j3] Credit [j3b] common stock for the par value, $1 a share. [j4] And the rest, $259,200, goes to [j4b] ordinary additional paid-in capital. [st] So [s0] where's the $35? Look at one share. [s1] [s1b] $20 is the cash. [s2] [s2b] $5 is the cost of the option. [s3] And the last [s3b] $10 isn't recorded anywhere. The managers are happy about it, but Koala settled its cost on the first day. [s4] So there's [s4b] no gain or loss here, and no more expense. [xp] And what if the stock had stayed under $20, and [x0] nobody used the options? After some years, they'd expire. [x1] Take the $54,000 [x1b] out of stock options, [x2] and move it to [x2b] ordinary paid-in capital. [x3] But the expense [x3b] stays, [x4] because Koala still got [x4b] three years of work. [fe] So keep [f0] these two words apart. [f1] [f1a] Forfeited options are lost [f1b] [f1c] before they vest. [f1d] The people didn't finish the work, so you [f1e] take the cost back. [f2] [f2a] Expired options are lost [f2b] [f2c] after they vest. [f2d] The work was done, so you [f2e] leave the cost alone.

## When it isn't an employee (outsider)

```screen
# Koala Inc. can pay __@u0 other people with options__, too
[left 38]
image handshake 1:1 w=480
[right]
big @u1 Say it gives a supplier 3,000 options
list plain
- @u2 __@u2b* The amount__ is found the same way
- @u3 3,000 × $5 = __@u3b $15,000__
- @u4 But __@u4b* the timing__ is different
--- @tm
# Record it __@t0 as if you had paid cash__
buckets h=220
- @t1 ![delivery-truck] For a truck
  - @t2 __@t2b An asset__, on the day // that it arrives
- @t3 ![consultant] For a year of advice
  - @t4 __@t4b An expense__, as // the advice is given
```

One more thing. Koala can pay [u0] people who don't work for it with options, too. [u1] Say that it gives a supplier 3,000 of them. [u2] You find [u2b] the amount the same way, at fair value on the grant date. [u3] At $5 each, that's [u3b] $15,000. [u4] But [u4b] the timing is different, because there's no service period. [tm] Instead, you record the cost [t0] as if you'd paid cash. [t1] If the options pay for a truck, [t2] you record [t2b] an asset on the day that it arrives. [t3] If they pay for a year of advice, [t4] it's [t4b] an expense, as the advice is given.

## The whole life of an option (recap)

```screen
# The whole life of an option
recap
- @k1 :mail-open: Grant date | @k1b Measure the fair value, __@k1c* once__
- @k2 :calendar-days: Service period | @k2b __@k2c* Spread the cost__ over it
- @k3 :door-open: Somebody leaves early | @k3b Take back __@k3c* what you recorded__
- @k4 :shopping-cart: Exercise | @k4b Cash and options in, __@k4c* shares out__
- @k5 :hourglass: They expire | @k5b The expense __@k5c* stays__
```

So here's the whole life of an option. [k1] On the grant date, [k1b] measure the fair value, [k1c] once. [k2] Over the service period, [k2b] [k2c] spread that cost, and credit equity. [k3] If somebody leaves before vesting, [k3b] take back [k3c] what you recorded for them, and stop there. [k4] When people exercise their options, [k4b] the cash and the cost of the options go in, [k4c] and shares come out. [k5] And if the options expire, [k5b] the expense [k5c] stays where it is.

## Where to go next (outro)

[links] So the next time that somebody gives you options, remember that a chance has a price, even on the first day. [next] In the next video, two managers both miss their targets. One of them costs the company nothing, and the other one costs it $27,000.
