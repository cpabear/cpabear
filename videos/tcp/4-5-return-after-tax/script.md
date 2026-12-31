---
number: 4.5
title: What an investment // pays after tax
subtitle: Why 3.6% can beat 5.5%
bear: trophy
---

## The lower rate (hook)

```screen
# Why would Milo pick the lower rate?
[left 42]
image city-bond 1:1 w=430
[right]
table On $100,000 | Rate | A year
- @c Corporate bond | 5.5% | $5,500
- @m City bond | 3.6% | $3,600
```

Milo sold his company, and he wants to put $100,000 of the money in bonds. [c] A big company will pay him 5.5%. [m] A city that's building a bridge will pay him 3.6%. So that's $5,500 a year, or $3,600. And Milo picks the city. Did he make a mistake? [pause 1] [title] No. In this video, you'll see how to compare two investments by what you get to keep, and why the right answer for Milo is the wrong one for somebody else.

## The slice (slice)

```screen
# Two taxes on the same interest
[left 68]
table Milo's taxable interest | Rate
- @b His tax bracket | 37.0%
- @n Net investment income tax | 3.8%
- (total) @t Together | 40.8%
text @l He keeps ==@l2 59.2%== of it
[right]
image gift-estate-vault 1:1 w=360
--- @cut
# Tax comes off only one of them
[left 68]
columns h=410 $ stacked
- (legend) green Milo keeps
- (legend) dark Tax, at 40.8%
- @c Corporate bond | 3256 | @x 2244
- @mm City bond | @m 3600
eq 5.5% × 59.2% | @e **= 3.26% after tax**
[right]
image roth-trad-buckets 1:1 w=370
```

Start with the tax on the corporate bond. The interest is ordinary income, [b] and Milo's in the top bracket, so that's 37%. [n] His income is also high enough for the net investment income tax, and that's another 3.8%. [t] Together, it's 40.8%. [l] So out of every dollar of interest, [l2] he keeps a little over 59 cents. [cut] Now put that on the bonds. [c] The corporate bond pays $5,500, [x] and $2,244 of it goes to tax. He keeps $3,256. [e] So a bond that says 5.5% really pays him 3.26%. [mm] What about the city bond? Interest from a state or a city is generally free of federal income tax, and the 3.8% doesn't touch it, either. [m] He keeps the whole $3,600. That's $344 more, every year, from the bond with the lower rate.

## Going the other way (tey)

```screen
# A taxable bond would have to pay 6.08%
[left 66]
stack @s1 max=6.08 The corporate bond pays 5.5%
- @k1 green 3.26 3.26% ;; Milo keeps
- @x1 dark 2.24 2.24% ;; Tax
stack @s2 max=6.08 To match the city bond, it would need 6.08%
- @k2 green 3.6 3.6% ;; Milo keeps
- @x2 dark 2.48 2.48% ;; Tax
eq @dv 3.6% ÷ (1 - 40.8%) | @e **= 6.08%**
[right]
image gift 1:1 w=370
```

You can also run it the other way. What would a taxable bond have to pay, to leave him with the same 3.6%? That's called the tax-equivalent yield, and the exam loves it. [s1] The corporate bond pays 5.5%, [x1] and after the tax, [k1] he keeps 3.26%. [s2] We need a bigger bar, [k2] one where the part that he keeps is 3.6%. He only keeps 59.2% of any interest that's taxed. [dv] So you divide 3.6% by 59.2%, and [e] that's 6.08%. The corporate bond pays 5.5%, so it isn't enough. The usual mistake is to multiply, when you should divide. So check it. [x2] Take 40.8% off your answer, and you should be back at 3.6%.

## For somebody else (ada)

```screen
# The same bonds, for Ada
[left 70]
table The same two bonds | Milo | Ada
- @r Tax rate on interest | 40.8% | @r2 24%
- @c Corporate bond, after tax | $3,256 | @c2! $4,180
- @m City bond, after tax | $3,600 | @m2 $3,600
- @t Tax-equivalent yield | 6.08% | @t2! 4.74%
text @hi Tax-free interest is worth more ==@hi2 at a higher rate==
[right]
image four-envelopes 1:1 w=340
```

Now give the same two bonds to his niece. Ada also has $100,000, but [r] [r2] she's in the 24% bracket, and she doesn't owe the 3.8%. Should she copy her uncle? [pause 1.5] [c] The corporate bond loses only $1,320 to tax, [c2] so she keeps $4,180. [m] [m2] The city bond pays her the same $3,600. She'd be giving up $580 a year. [t] For her, the city bond is only as good as [t2] a taxable bond at 4.74%, and she can get 5.5%. So there's no best bond. [hi] The higher your rate, [hi2] the more that tax-free interest is worth. That's why a question always gives you the person's bracket. And read it for the 3.8%, because it's easy to miss.

## The state (state)

```screen
# The state may tax it, too
table Interest from | Federal tax | State tax
- @a A company | @a1 Yes | @a2 Yes
- @b The U.S. Treasury | @b1 Yes | @b2 No
- @c A city in his state | @c1 No | @c2 Usually no
- @d A city in another state | @d1 No | @d2 Usually ==@d3 yes==
text @amt Private activity bonds: interest ==@amt2 counts for the AMT==
```

So far, that's only federal tax. States have their own rules. [a] [a1] [a2] Interest from a company is taxed by both. [b] What about the U.S. Treasury? [b1] The federal government taxes it, [b2] but the states aren't allowed to. [c] [c1] For a city in Milo's own state, it's usually neither one. [c2] Most states don't tax their own bonds. [d] And here's where people slip. [d1] A city in another state is still free of federal tax, [d2] [d3] but most states will tax it. So municipal doesn't always mean tax-free. There's one more thing to watch for. [amt] Some city bonds are private activity bonds, [amt2] and their interest gets added back for the AMT. For somebody who pays the AMT, those aren't really tax-free.

## Stock (stock)

```screen
# Stock is taxed less, and later
[left 68]
columns h=400 $ stacked
- (legend) green Milo keeps this year
- (legend) dark Tax this year
- @i Interest | 3256 | 2244
- @d Qualified dividends | 4191 | @dt 1309
- @g Growth, not sold | 5500
text @h Growth held until death: ==@h2 no income tax, ever==
[right]
image cabin 1:1 w=370
```

What if he bought stock? Say that it earned him the same $5,500. [i] As interest, we know that $2,244 goes to tax. [d] If it came as qualified dividends, his rate is only 20%, and the 3.8% makes it 23.8%. [dt] So the tax is $1,309, and he keeps $4,191. [g] And what if it's all growth, and he doesn't sell? Then there's no tax this year at all. He'll pay when he sells, at the lower rate for long-term gains. [h] And if he never sells, the people who inherit the stock get a new basis, [h2] so nobody pays income tax on that growth. That's a big reason to own stock. But it isn't the only thing that matters.

## What can go wrong (risk)

```screen
# When rates go up, his bond is worth less
cap What Milo's $100,000 corporate bond would sell for
chart h=500 x=3.5..7.5 y=80000..120000:10000 $ xt="3.5 3.5%, 4.5 4.5%, 5.5 5.5%, 6.5 6.5%, 7.5 7.5%" right=260
- @l2 line gray 3.5,103799 4,102829 4.5,101873 5,100930 5.5,100000 6,99083 6.5,98179 7,97288 7.5,96409 ;; 2 years left
- @l line green 3.5,116633 4,112166 4.5,107913 5,103861 5.5,100000 6,96320 6.5,92811 7,89465 7.5,86272 ;; 10 years left
- @h dot dark 5.5,100000
- @u dot green 6.5,92811 at=5.98,86000 ;; $92,800
--- @names
# Give each risk its name
[left 68]
table tight What goes wrong | The risk
- @a Rates rise, and his bond is worth less | @a1 Interest rate
- @b The company can't pay | @b1 Credit
- @c Prices rise faster than his interest | @c1 Inflation
- @d He's paid back, and new bonds pay less | @d1 Reinvestment
- @e He can't sell quickly at a fair price | @e1 Liquidity
- @f The whole market falls | @f1 Market
[right]
image foreign-tax-baskets 1:1 w=360
```

A higher return usually comes with more risk, and the exam wants you to know which one. [h] Say that Milo bought the corporate bond, and it has 10 years to go. It's worth $100,000. [l] Then rates go up, and new bonds pay 6.5%. Who'd want his old one? [u] He could only sell it for about $92,800. [l2] With just 2 years to go, it would hardly move. [names] [a] [a1] That's interest rate risk, and a longer bond has more of it. Even a Treasury bond does. [b] If the company might not pay him back, [b1] that's credit risk. [c] If prices go up faster than his interest, [c1] that's inflation risk. [d] Maybe he gets paid back when rates are low, and has to buy a new bond that pays less. [d1] That's reinvestment risk. [e] If nobody will buy it quickly at a fair price, [e1] it's liquidity risk. [f] And when everything drops together, [f1] that's market risk. Stock has the most of that.

## Step by step (recap)

```screen
# Compare what you keep
[left 66]
recap
- @r1 The tax rate | @r1b Bracket, plus 3.8% if it applies
- @r2 What a taxable bond keeps | @r2b Multiply by 1 minus the rate
- @r3 What a tax-free bond is worth | @r3b Divide by 1 minus the rate
- @r4 The state | @r4b Check who issued the bond
[right]
image bond 1:1 w=360
```

So here's the routine. [r1] Get the rate, [r1b] and add the 3.8% if they owe it. [r2] To see what a taxable bond leaves, [r2b] multiply. [r3] To turn a tax-free yield into a taxable one, [r3b] divide. [r4] And if there's a state in the question, [r4b] look at who issued the bond.

## One from the book (question)

Try this one from the chapter. Morgan's a lot like Milo, with a different bracket and two other bonds. The question wants one yield turned into the other kind. Before you start, decide which rate to use, and whether to multiply or divide. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Divide by what Morgan gets to keep
[left 56]
table Morgan's interest | Rate
- @a Income tax | 35.0%
- @b Net investment income tax | 3.8%
- (total) @c Combined | 38.8%
eq 4% ÷ (1 - 0.388) | @e **= 6.54%**
[right]
answers
- @x1 5.55% ;; Multiplies
- @x2 6.15% ;; Leaves out the 3.8%
- @ok 6.54%
- @x3 10.31% ;; Divides by the tax rate
```

[a] The bracket is 35%, [b] and Morgan owes the 3.8%, [c] so it's 38.8% on taxable interest. That leaves 61.2%. [e] Divide the 4% by that, and [ok] you get 6.54%. The corporate bond pays only 6%, so Morgan should take the city's. [x1] 5.55% comes from multiplying. [x2] 6.15% forgets the net investment income tax. [x3] And 10.31% divides by the tax rate itself, not by what's left after it.

## Where to go next (outro)

So don't ask what it pays. Ask what you keep. [links] The full chapter is free on cpabear.com, along with more practice questions. [next] In the next video, there's a college bill to pay, and three different places to pay it from. Which dollar pays for what can be worth $2,500. [date] See you there.
