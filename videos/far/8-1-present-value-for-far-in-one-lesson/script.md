---
number: 8.1
title: Present value for FAR, // in one lesson
subtitle: What a promise to pay is worth today
bear: hourglass
voice: Tegan
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter and practice questions
---

## What present value is (hook)

```screen
# Present value: what future money __@ti1 is worth today__
[left 38]
image coin-jar 1:1 w=500
[right]
big Present value (PV)
list plain
- @bor A company borrows, and pays // __@bor+0.8 over several years__
- @bs PV is the amount // __@bs2* on its balance sheet__
--- @pb
# One Powerball prize, __@same two amounts__
logo powerball
[left 38]
image lottery-balls 1:1 w=480
[right]
big A ticket sold in Arkansas
list plain
- @yrs __@big1 $1.8 billion__, in 30 payments // over __@thirty 29 years__
- @or Or __@now $835 million__, right now
small Powerball's news release, December 25, 2025. Before taxes.
--- @less
# Most of that money __@late* comes later__
logo powerball
stack max=1.817 All 30 payments, added up
- @less gray 1.817 __@tot=black $1.8 billion__ ;; Over 29 years
stack max=1.817 One payment today
- @half green 0.835 __@half2 $835 million__ ;; Less than half
```

Present value is what a future payment [ti1] is worth today. [bor] When a company borrows, and pays the money back over several years, [bs] present value is the amount that goes [bs2] on its balance sheet. [pb] A lottery shows how big the difference can be. In December 2025, a ticket sold in Arkansas won a Powerball jackpot of [big1] $1.8 billion. [yrs] That money comes in 30 payments, over [thirty] 29 years. [or] Or the winner could take [now] $835 million, right now. It's one prize, with [same] two amounts. [less] All the payments add up to [tot] $1.8 billion. [half] But in one sum today, they're worth [half2] less than half of that, because most of the money [late] comes later. [title] In this video, we'll compare [offers] two offers for the same land, by bringing [back] each payment back to today. Then we'll take [short] a shortcut, see [proof] what the answer means, and put it [books] on the books. We'll see why [due] the first payment matters, [wait] what a long wait does, [rate] which rate to use, and [where] where this comes up.

## Two offers for the same land (offers)

```screen
# __@ti1 Kodiak Corp.__ runs campgrounds
[left 38]
image forest-lot 1:1 w=500
[right]
big @lot It is selling // __@lot+0.5 a piece of forest__
text @buy It has two offers
--- @o1
# Which offer is __@q better__?
[left 50]
image two-buyers 4:3 w=640 | @o1 First | @o2 Second
[right]
big @o1 __@o1b $250,000__ today
big @o2 __@o2b $100,000 a year__, // for three years
text @o3 That is __@o3b $300,000__ in all, // but __@q2=yellow* at different times__
--- @one
# Money today can __@earn2* earn a return__
[left 38]
image coin-sprout 1:1 w=470
[right]
big @one $100,000, __@yr a year from now__
list plain
- @ten Say money earns __@ten2 10% a year__
- @fw Today: __@fw1 $90,909__
- @fw2 In a year: __@fw3 $100,000__
--- @bk
# So go __@bk2 backward__
stack max=100000 $100,000 a year from now
- @pv gray 90909 __@pv2 $90,909__ ;; Its present value
- @int green 9091 __@int2 $9,091__ ;; Interest
eq @dv $100,000 ÷ 1.10 = $90,909
text @disc __@disc2* Discounting__ takes out the interest that nobody has earned yet
```

[ti1] Kodiak Corp. runs campgrounds, and it's selling [lot] a piece of forest that it doesn't need. [buy] It has two offers. [o1] The first buyer will pay [o1b] $250,000 today. [o2] The second will pay [o2b] $100,000 at the end of each year, for three years. [o3] That's [o3b] $300,000. So is the second offer [q] better? You can't tell yet, because the money comes [q2] at different times. [one] Start with just one payment, $100,000, [yr] a year from now. Money that you have today can [earn2] earn a return. [ten] Say that it earns [ten2] 10% a year. [fw] Then [fw1] $90,909 today [fw2] will be [fw3] $100,000 in a year. [bk] So to bring a payment back to today, go [bk2] backward. [dv] Divide $100,000 by 1.10, [pv] and you get [pv2] $90,909. That's its present value. [int] The other [int2] $9,091 is interest, and nobody has earned it yet. [disc] Taking that interest out is called [disc2] discounting.

## Bring each payment back (back)

```screen
# Bring __@ti1 all three payments__ back to today
svg h=620
<g data-at="start+0.4" data-fx="fade">
<path d="M70 310H1500" stroke="var(--text)" stroke-width="4" />
<path d="M190 297V323M600 297V323M1010 297V323M1420 297V323" stroke="var(--text)" stroke-width="4" />
<text x="190" y="372" text-anchor="middle" font-weight="500">Today</text><text x="600" y="372" text-anchor="middle" font-weight="500">Year 1</text><text x="1010" y="372" text-anchor="middle" font-weight="500">Year 2</text><text x="1420" y="372" text-anchor="middle" font-weight="500">Year 3</text>
<text x="600" y="276" text-anchor="middle">$100,000</text><text x="1010" y="276" text-anchor="middle">$100,000</text><text x="1420" y="276" text-anchor="middle">$100,000</text>
</g>
<g data-at="y1"><path d="M600 222C600 110 240 110 240 268" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M226 250L240 272L254 250" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text x="600" y="432" text-anchor="middle" hl="y1b">÷ 1.10 once</text></g>
<g data-at="y2"><path d="M1010 222C1010 55 190 55 190 268" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M176 250L190 272L204 250" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text x="1010" y="432" text-anchor="middle" hl="y2b">÷ 1.10 twice</text></g>
<g data-at="y3"><path d="M1420 222C1420 -40 140 -40 140 268" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M126 250L140 272L154 250" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text x="1420" y="432" text-anchor="middle" hl="y3b">÷ 1.10 three times</text></g>
<text data-at="n1" x="290" y="446" text-anchor="end" hl="n1">$90,909</text>
<text data-at="n2" x="290" y="508" text-anchor="end" hl="n2">$82,645</text>
<text data-at="n3" x="290" y="570" text-anchor="end" hl="n3">$75,131</text>
--- @less
# The same payment is __@less2* worth less, the later it comes__
columns h=400 $
- @less Paid in Year 1 | ((@lx1 90909))
- @less+0.5 Paid in Year 2 | 82645
- @less+1 Paid in Year 3 | ((@lx3=black 75131))
small @less What each $100,000 is worth today
--- @sum
# The cash offer is __@win2 worth a little more__
stack max=300000 The second offer
- @sum gray 248685 __@sum2 $248,685__ ;; Worth today
- @sum (hatch) 51315 __@big2 $51,315__ ;; Interest, not earned yet
stack max=300000 The first offer
- @cmp green 250000 __@cmp2 $250,000__ ;; All of it today
```

Now do the same for [ti1] all three payments. [y1] The first is one year away, so divide by 1.10 [y1b] once. [n1] $90,909. [y2] The second is two years away. Divide [y2b] twice, and it's worth [n2] $82,645. [y3] And the third, [y3b] three times. [n3] $75,131. [less] Look at them side by side. Each payment is the same $100,000. But today, the first is worth [lx1] about $91,000, and the last is worth only [lx3] about $75,000. A payment is [less2] worth less, the later it comes. [sum] Add them up, and the second offer is worth [sum2] $248,685 today. [cmp] The first offer was [cmp2] $250,000. So the cash is [win2] worth a little more. The second offer only looked bigger, because its total had [big2] $51,315 of interest in it.

## The shortcut for equal payments (short)

```screen
# The exam __@ti1 gives you the factors__
table Paid in | __@fb Present value of $1__, at 10% | __@mx $100,000__ is worth
- @f1 Year 1 | ((@g1 0.909091)) | @mx+0.6 $90,909
- @f2 Year 2 | ((@g2 0.826446)) | @mx+1 $82,645
- @f3 Year 3 | ((@g3 0.751315)) | @mx+1.4 $75,131
--- @ann
# Equal payments, equally spaced: __@ann2* an annuity__
[left 40]
image first-payment 4:3 w=560
[right]
big @add Add up the three factors
text @add2 __@add2+0.4 2.486852__ is the annuity factor
eq @mul $100,000 × 2.486852
eq @mul3 = ((@mul3+0.3 $248,685))
--- @trap
# Multiply it by __@one1* one payment__
table What you multiply | × 2.486852 |
- @t1 All three: __@t1b=yellow $300,000__ | $746,056 | __@t1c=yellow Three times too big__
- @t2 One payment: __@t2b $100,000__ | ((@t2c $248,685)) | The present value
--- @pb
# Are the payments __@pb2 really equal__?
logo powerball
[left 38]
image lottery-balls 1:1 w=460
[right]
text @pq "__@pq+0.2=line one immediate payment__ // __@pq2=line followed by 29 annual payments__ // __@pq3=line that increase by 5-percent each year__"
text @pn No plain annuity factor // __@pn2=yellow* fits this one__
small Powerball's news release, December 25, 2025
```

You won't do all that dividing on the exam, because it [ti1] gives you the factors. Each one is [fb] the present value of $1. [f1] For one year at 10%, it's [g1] about 0.91. [f2] For two years, it's [g2] about 0.83, [f3] and for three, [g3] about 0.75. Then multiply each one by [mx] the $100,000 payment, and you get the same three answers. [ann] But these payments are equal, and they're equally spaced. That makes them [ann2] an annuity, and there's a shortcut. [add] Add up the three factors, [add2] and you get the annuity factor, about 2.49. [mul] Multiply it by one payment, [mul3] and there's the $248,685 again. [trap] Be careful here. It's [one1] one payment. [t1] If you use [t1b] the whole $300,000, [t1c] your answer is three times too big, [t2] because [t2b] the factor already has all three payments [t2c] in it. [pb] And check that the payments are [pb2] really equal. The Powerball jackpot is, quote, [pq] "one immediate payment [pq2] followed by 29 annual payments [pq3] that increase by 5-percent each year." [pn] So a plain annuity factor [pn2] doesn't fit it.

## What that number means (proof)

```screen
# At 10%, $248,685 is __@ti1 enough for all three payments__
chart h=560 x=0..3 y=0..300000:100000 $ xt="0 Today, 1 Year 1, 2 Year 2, 3 Year 3" right=190
- @put (ring@put2) dot dark 0,248685 at=0.03,206000 ;; $248,685
- @a1 line dark 0,248685 1,273554 dur=1.6
- @a1! note 0.12,290000 ;; Earns $24,869
- @b1 line green 1,273554 1,173554 dur=0.8
- @b1! arrow 1.32,262000 1.02,235000 ;; $100,000 out
- @l1 (hl@l1) dot dark 1,173554 at=0.72,140000 ;; $173,554
- @a2 line dark 1,173554 2,190909 dur=1.4
- @b2 line green 2,190909 2,90909 dur=0.8
- @b2! arrow 2.32,182000 2.02,152000 ;; $100,000 out
- @l2 (hl@l2) dot dark 2,90909 at=1.72,58000 ;; $90,909
- @a3 line dark 2,90909 3,100000 dur=1.4
- @b3 line green 3,100000 3,0 dur=0.8
- @l4 (hl@l4) dot dark 3,0 at=3.05,32000 ;; $0
--- @deal
# At 10%, these are __@deal2* worth the same__
buckets h=210
- @d1 ![cash] __@d1+0.3 $248,685__ today
  - @d1 Put it in, and it grows
- @d2 ![first-payment] __@d2+0.3 $100,000 a year__
  - @d2 For three years
```

What does that number mean? [put] Put [put2] $248,685 in an account that earns 10% a year. [a1] In the first year, it earns about $25,000. [b1] Then take out the first $100,000, [l1] and $173,554 is left. [a2] That earns interest, too. [b2] Take out the second payment, [l2] and you have $90,909. [a3] By the end of Year 3, that grows to exactly $100,000. [b3] Take it out, [l4] and nothing's left. So the $248,685 was [ti1] just enough to make all three payments. [deal] That's what present value means. For anyone who can earn 10%, [d1] $248,685 today, [d2] and $100,000 a year for three years, are [deal2] worth the same.

## Where it lands on the books (books)

```screen
# Now Kodiak Corp. __@ti1 borrows__
[left 38]
image cabin-build 1:1 w=500
[right]
big @cab It needs __@cab+0.3 new cabins__
list plain
- @bo It borrows __@bo2 $248,685__ at 10%
- @prom It promises to pay // __@prom2 $100,000 a year__ for three years
--- @owe
# What does it __@owe2 owe on day one__?
stack max=300000 Everything that Kodiak Corp. promised to pay
- @yes green 248685 __@yes2* $248,685__ ;; Note payable
- @rest gray 51315 __@rest2 $51,315__ ;; __@rest3 Interest for later years__
text @no Not __@no2=yellow the whole $300,000__
--- @j0
# The liability starts __@ti3* at present value__
journal Kodiak Corp. borrows from the bank
- @j1 Dr __@j1+0.3 Cash__ | 248,685
- @j2 Cr __@j2+0.3 Notes payable__ | 248,685
text @j3 The $51,315 of interest __@j4=yellow is not in this entry__
--- @ie
# The rest is __@ti4 interest expense__, year by year
columns h=400 $
- @e1 Year 1 | ((@e1+0.4 24869))
- @e2 Year 2 | ((@e2+0.4 17355))
- @e3 Year 3 | ((@e3+0.4 9091))
text @why2 Each year: 10% of __@why3* what it still owes__
```

Now turn it around, and let Kodiak [ti1] borrow. [cab] It needs new cabins, [bo] so it borrows [bo2] $248,685 from a bank at 10%. [prom] It promises to pay [prom2] $100,000 at the end of each year, for three years. [owe] So what does it [owe2] owe on the first day? [no] Not [no2] $300,000. [yes] It owes [yes2] $248,685. [rest] The other [rest2] $51,315 is [rest3] interest for years that haven't happened yet. [j0] So here's the entry on the day it borrows. [j1] Debit cash for the $248,685 that came in, [j2] and credit notes payable for the same amount. The liability starts [ti3] at present value. [j3] The $51,315 of interest [j4] isn't in this entry at all. [ie] The rest becomes [ti4] interest expense, year by year. [e1] $24,869 in Year 1, [e2] $17,355 in Year 2, [e3] and $9,091 in Year 3. [why2] It goes down because it's 10% of [why3] what Kodiak still owes, and Kodiak owes less each year.

## When does the first payment come? (due)

```screen
# The second buyer __@ti1 changes one thing__
[left 38]
image phonecall 1:1 w=500 | @cl The second buyer
[right]
big @now The first $100,000 // comes __@now2* today__
text @sm Still __@sm2 three payments__, a year apart
--- @tl1
# At the end of each year, or __@du2 at the start__?
cap @tl1 __@ord2* Ordinary annuity__: at the end
timeline @tl1 0..3 pad=140 w=240
- @tl1 0 ^ Today
- @tl1+0.3 1 ^ Year 1 ;; $100,000
- @tl1+0.5 2 ^ Year 2 ;; $100,000
- @tl1+0.7 3 ^ Year 3 ;; $100,000
cap @tl2 __@du3* Annuity due__: at the start
timeline @tl2 0..3 pad=140 w=240
- @tl2 0 ^ Today ;; $100,000
- @tl2+0.2 1 ^ Year 1 ;; $100,000
- @tl2+0.4 2 ^ Year 2 ;; $100,000
- @tl2+0.6 3 ^ Year 3
--- @cmp
# Paid a year sooner, it is __@win* worth more__
table Three payments of $100,000 | Factor at 10% | Worth today
- @f1 __@f1+0.3 Ordinary annuity__ | 2.486852 | ((@f1c=black $248,685))
- @f2 __@f2+0.3 Annuity due__ | @f2b 2.735537 | @f2b ((@v2 $273,554))
- @csh The first offer, in cash | | ((@csh+0.3=black $250,000))
text @mult No factor for an annuity due? __@mult2 2.486852 × 1.10__
--- @rule
# First, find __@rule2* the date of the first payment__
[left 48]
image first-payment 4:3 w=620
[right]
list plain
- @rent __@rent+0.2 Rent__: often // __@rent2 at the start__
- @bond __@bond+0.2 Bond interest__: // __@bond2 at the end__
```

Back to the forest. The second buyer [cl] calls, and [ti1] changes one thing. [now] The first $100,000 will come [now2] today, and the others a year apart. [sm] It's still [sm2] three payments of $100,000. Does it matter? [tl1] The offer that you worked out paid at the end of each year. That's [ord2] an ordinary annuity. [tl2] The new one pays [du2] at the start of each year: the first payment today, and the last one in two years. That's [du3] an annuity due. Every payment comes a year sooner. [cmp] So it's worth more. [f1] The ordinary annuity was worth [f1c] $248,685. [f2] For the annuity due, [f2b] the factor is about 2.74, and the offer is worth [v2] $273,554. Now it's [win] worth more than the first offer, [csh] the $250,000 in cash. [mult] If you're given only the ordinary factor, [mult2] multiply it by 1.10, for the extra year. [rule] So before you pick a factor, find [rule2] the date of the first payment. [rent] Rent is often due [rent2] at the start. [bond] Interest on a bond is paid [bond2] at the end of each period.

## A longer wait, or a higher rate (wait)

```screen
# __@lw A longer wait__, or __@hr a higher rate__, makes it smaller
chart h=520 x=0..10 y=0..100000:25000 $ xt="0 Today, 5 In 5 years, 10 In 10 years" right=230
- @c5 line gray 0,100000 1,95238 2,90703 3,86384 4,82270 5,78353 6,74622 7,71068 8,67684 9,64461 10,61391 dur=1.6 ;; At 5%
- @c10 line green 0,100000 1,90909 2,82645 3,75131 4,68301 5,62092 6,56447 7,51316 8,46651 9,42410 10,38554 dur=1.6 ;; At 10%
- @c5c! arrow 7.4,92000 9.9,63500 ;; $61,391
- @c10c! arrow 7.2,22000 9.9,36500 ;; $38,554
small @c5 What $100,000 is worth today, by when it is paid
--- @oh
# $700 million, but __@ti2 mostly later__
logo los-angeles-dodgers
[left 38]
image glove-safe 1:1 w=480
[right]
big @oh Shohei Ohtani's contract, 2023
list plain
- @o700 __@o700+0.3 $700 million__ for ten years
- @two __@two+0.4 $2 million a year__ while playing
- @d680 __@d680+0.5 $680 million__ later, // with __@noi=yellow no interest__
small MLB.com, December 12, 2023, and the Associated Press, December 16, 2023
--- @yrs
# Each big payment comes __@ten* ten years after the season__
logo los-angeles-dodgers
svg h=470
<g data-at="early"><column x="0" y="350" width="58" height="10" class="gray" /><column x="72" y="350" width="58" height="10" class="gray" /><column x="144" y="350" width="58" height="10" class="gray" /><column x="216" y="350" width="58" height="10" class="gray" /><column x="288" y="350" width="58" height="10" class="gray" /><column x="360" y="350" width="58" height="10" class="gray" /><column x="432" y="350" width="58" height="10" class="gray" /><column x="504" y="350" width="58" height="10" class="gray" /><column x="576" y="350" width="58" height="10" class="gray" /><column x="648" y="350" width="58" height="10" class="gray" /><text x="0" y="316" hl="early2">$2 million a year</text><text class="ax" x="0" y="420">2024 to 2033</text></g>
<g data-at="late"><column x="760" y="20" width="58" height="340" class="green" /><column x="832" y="20" width="58" height="340" class="green" /><column x="904" y="20" width="58" height="340" class="green" /><column x="976" y="20" width="58" height="340" class="green" /><column x="1048" y="20" width="58" height="340" class="green" /><column x="1120" y="20" width="58" height="340" class="green" /><column x="1192" y="20" width="58" height="340" class="green" /><column x="1264" y="20" width="58" height="340" class="green" /><column x="1336" y="20" width="58" height="340" class="green" /><column x="1408" y="20" width="58" height="340" class="green" /><text x="760" y="420" hl="late2">$68 million a year, 2034 to 2043</text></g>
--- @mlb
# What is it __@ti3 worth today__?
logo los-angeles-dodgers
text @mlb Major League Baseball's answer:
text @q "__@q+0.2=line present-day value of roughly $460 million__"
text @tax For __@tax2 the league's payroll tax__, // not from __@fs=yellow a financial statement__
small MLB.com, December 12, 2023
```

Two things make a present value smaller. One is [lw] a longer wait, and the other is [hr] a higher rate. Take $100,000 again. [c5] At 5%, if it's ten years away, it's worth [c5c] about $61,000. [c10] At 10%, it's worth only [c10c] about $39,000. [oh] A famous contract shows what waiting does. In 2023, the baseball player Shohei Ohtani signed with the Dodgers for [o700] $700 million. [two] But the team pays only $2 million a year while Ohtani plays. [d680] The other $680 million comes [ti2] later, with [noi] no interest. [yrs] Look at the years. [early] For the first ten, it's [early2] $2 million a year. [late] For the next ten, it's [late2] $68 million a year. So each big payment comes [ten] ten years after the season it's for. [mlb] What's that [ti3] worth today? Major League Baseball gave, quote, [q] "present-day value of roughly $460 million." [tax] That's the league's own figure, for [tax2] its payroll tax. It's not from [fs] a financial statement. But it's the same idea.

## Which rate to use (rate)

```screen
# Two rates, and __@ti1 only one of them discounts__
buckets h=200
- @st ![contract] __@st+0.2 Stated rate__
  - @st2 Written __@st2+0.2 on the debt__
  - @st3 Sets __@st3b* the payments__
- @mk ![bank] __@mk+0.2 Market rate__
  - @mk2 What lenders want // for __@mk2b the same risk__
  - @mk3 __@mk3b* Discounts__ the payments
text @when Use the market rate on __@when2 the day the debt is issued__
--- @ex
# A $100,000 note for three years, at __@ex8 a stated 8%__
table If the market rate is | __@exf $100,000__ at the end | __@exi $8,000__ a year | Worth today
- @m8 __@m8+0.2 8%__ | $79,383 | $20,617 | ((@m8b $100,000))
- @m10 __@m10+0.2 10%__ | $75,131 | $19,895 | ((@m10b $95,026))
- @m6 __@m6+0.2 6%__ | $83,962 | $21,384 | ((@m6b $105,346))
text @rem The payments stay the same, and __@rem2* the present value moves__
--- @semi
# Match the rate to __@semi2 the payments__
table 8% a year, for five years | The rate | Periods
- @s1 Paid __@s1+0.2 once a year__ | 8% | 5
- @s2 Paid __@s2+0.2 twice a year__ | ((@s4 4%)) | ((@s10 10))
```

A loan or a bond can have two rates, and [ti1] only one of them discounts the payments. [st] The stated rate is [st2] written on the debt, [st3] and it tells you [st3b] how big the interest payments are. [mk] The market rate is [mk2] what lenders want for [mk2b] the same risk. [mk3] That's the one that [mk3b] discounts them. [when] For debt, use the market rate on [when2] the day it's issued. [ex] Here's a note for three years that pays [ex8] 8%. So it pays [exi] $8,000 of interest each year, and [exf] $100,000 at the end. You discount both of those at the market rate, and add them. [m8] If the market rate is 8%, too, the note is worth [m8b] exactly its $100,000. [m10] If lenders want 10%, it's worth less, [m10b] $95,026. [m6] And at 6%, it's worth more, [m6b] $105,346. [rem] The note pays the same in all three. [rem2] Only its value today is different. [semi] One more thing. The rate has to match [semi2] the payments. [s1] Take 8% for five years. If interest is paid once a year, use 8%, for five periods. [s2] If interest is paid twice a year, use [s4] 4%, for [s10] ten periods.

## Where you will use it in FAR (where)

```screen
# __@ti1 One amount__, or __@ti2 equal payments__
buckets h=200
- @one ![cash] One amount
  - @w1 A note with __@w1+0.4 no interest__
  - @w2 __@w2+0.4 An asset retirement obligation__
  - @w2b Taking an asset down __@w2c years from now__
- @eq ![four-envelopes] Equal payments
  - @w3 __@w3+0.2 A car loan__
  - @w4 __@w4+0.2 Rent__ on a lease
--- @w5
# A bond is __@w5b* both__
[left 38]
image bond 1:1 w=480
[right]
list plain
- @fa __@fa+0.2 The face value__: // one amount, at the end
- @cp __@cp+0.2 The interest__: // an annuity
- @ad Value each part, // and __@ad2* add them__
```

You'll use this again and again, and it always comes down to [ti1] one amount, [ti2] equal payments, or both. [one] [w1] A note that pays no interest is one amount, at the end. [w2] So is an asset retirement obligation. [w2b] That's the cost of taking an asset down at the end of its life, such as an oil platform, [w2c] many years from now. [eq] [w3] A car loan is equal payments. [w4] So is the rent on a lease, as long as it doesn't change. [w5] And a bond is [w5b] both. [fa] The face value is one amount, at the end, [cp] and the interest is an annuity. [ad] Find the present value of each part, and [ad2] add them.

## The whole thing on one screen (recap)

```screen
# Bring every payment __@ti1 back to today__
recap
- @r1 :banknote: One amount | @r1b __@z1* Present value of $1__
- @r2 :calendar-days: Equal, at the end | @r2b __@z2* Ordinary annuity__
- @r3 :calendar-clock: Equal, at the start | @r3b __@z3* Annuity due__
- @r4 :percent: The rate | @r4b __@z4* The market rate__, for one period
- @r5 :hourglass: Later, or a higher rate | @r5b __@z5* A smaller__ present value
- @r6 :landmark: On the books | @r6b __@z6* A liability at present value__
```

Here it is on one screen: bring every payment [ti1] back to today. [r1] For one amount, [r1b] use the [z1] present value of $1. [r2] For equal payments at the end of each period, [r2b] use the factor for [z2] an ordinary annuity. [r3] If they come at the start, [r3b] it's [z3] an annuity due. [r4] The rate is [r4b] [z4] the market rate, for one period. [r5] A later payment, or a higher rate, [r5b] means [z5] a smaller present value. [r6] And long-term debt goes on the books [r6b] [z6] at present value, with the interest added as time passes.

## Where to go next (outro)

[links] So the next time somebody promises you money later, ask what it's worth today. [next] In the next video, we'll put present value to work on notes payable, starting with a truck that seems to come with no interest.
