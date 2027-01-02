---
number: 10.3
title: Investments: // test a price nobody quotes
subtitle: From a price that you can look up to a price from a model
bear: crystal-ball
voice: Wren
spoken: shine
links: Auditing Cash and Investments: the chapter, practice questions, and simulations
---

## The price that somebody typed in (hook)

```screen
# What if __@ti1 nobody quotes a price__?
[left 38]
image no-price 1:1 w=490
[right]
list
- (v@h1) @h1 Shares on an exchange: // __@h1b look it up__
- (?) @h2 A swap, or a private company: // __@h2b=yellow* somebody has to work it out__
--- @iq
# This fund's prices __@ti2=yellow weren't independent__
[left 38]
image turns-dial 1:1 w=490
[right]
big @iq The Infinity Q fund owned swaps // that nobody quotes a price for
text @i1 What it said: a pricing service // values them __@i1b independently__
text @i2 What the SEC found: its manager's // investment chief put in __@i2b=yellow* wrong numbers__
small @i2 SEC, order against EisnerAmper LLP, March 6, 2026
--- @res
# And the auditor __@ti3 said it was fine__
table The Infinity Q fund |
- @r1 October 2020 | __@r1b A clean report__
- @r2 February 2021 | It stops paying investors out
- @r3 It was overvalued by | __@r3b=yellow hundreds of millions of dollars__
text @r4 In 2026, the SEC sanctioned the audit firm, // which settled __@r5b without admitting or denying it__
small @res SEC, order against EisnerAmper LLP, March 6, 2026
```

How do you audit an investment when [ti1] nobody quotes a price for it? [h1] For shares on an exchange, you can [h1b] look it up. [h2] But for a swap, or a private company, somebody [h2b] has to work it out. [iq] The Infinity Q fund owned swaps like that. [i1] It told its investors, and its auditor, that a pricing service valued them [i1b] independently. [i2] But the SEC found that [ti2] they weren't independent at all. The manager's own investment chief had been putting [i2b] wrong numbers into the service's model. [res] [r1] In October 2020, the auditor gave the fund [r1b] a clean report. [ti3] [r2] Four months later, it stopped paying its investors out. [r3] It had been overvalued by [r3b] hundreds of millions of dollars. [r4] In 2026, the SEC sanctioned the audit firm, which settled [r5b] without admitting or denying it. [title] In this video, we'll audit three investments. First, we'll ask [exists] if they're really there, and [plans] if the price even counts. Then we'll put them into [levels] three levels. We'll look up [one] an easy price, check [two] a price that somebody sells, and take apart [three] one that comes from a model. We'll see what happens when you [rate] change one number. And at the end, we'll see [after] what you can learn by waiting.

## First, is it really there? (exists)

```screen
# Polar Inc. has __@ti1 three investments__
[left 38]
image soup-pot 1:1 w=490
[right]
big @p0 Polar Inc. makes __@p0b soup__
table At December 31 |
- @p1 10,000 shares, on an exchange | $480,000
- @p2 1,000 corporate bonds | 1,020,000
- @p3 10% of Fern Farms (private) | __@p3b=yellow 2,000,000__
--- @ask
# Ask __@ti2 whoever holds them__
table | <Ask | <About what
- @a1 The shares and the bonds | <__@a1b The broker__ | <@a2 What, how many, and // are any of them __@a2b pledged__?
- @a3 The 10% of Fern Farms | <__@a3b Fern Farms__ | <The same
- @a4 A certificate in a safe | <Nobody: __@a4b* go and look__ | <@a5 On the day // that you __@a5b count the cash__
--- @md
# Is existence __@ti3 worth asking about__?
stack max=2500 From Madoff's firm: one fund's statement, January 31, 2005
- @md1 gray 2500 $2.5 billion of shares
stack max=2500 In the firm's account at the depository, that same day
- @md2 green 18 Less than $18 million
big @q "__@q1=line A simple inquiry__ to one of several third parties // could have immediately revealed the fact..."
small @md SEC Office of Inspector General, Report OIG-509, August 31, 2009
```

[p0] Polar Inc. makes [p0b] soup, and it has [ti1] three investments. [p1] It owns 10,000 shares of a listed company, [p2] 1,000 corporate bonds, [p3] and 10% of Fern Farms, a private company that grows its tomatoes. That one's in the books for [p3b] $2,000,000. [ask] Before you ask what they're worth, ask if they're there. So you confirm them with [ti2] whoever holds them. [a1] For the shares and the bonds, that's [a1b] the broker. [a2] Ask what it holds, how many, and if any are [a2b] pledged to a lender. [a3] For the 10%, ask [a3b] Fern Farms. [a4] And if Polar keeps a certificate in its own safe, [a4b] go and look, [a5] on the day that you [a5b] count the cash, so that nothing can stand in for something else. [md] Is that [ti3] worth the trouble? Bernard Madoff's firm sent out statements for shares that it had never bought. [md1] In January 2005, one fund's statement showed about $2.5 billion of them. [md2] That same day, the firm's account at the depository, where shares are kept, had less than $18 million. [q] The SEC's own examiners missed it, and its inspector general said that [q1] "a simple inquiry" outside the firm could have shown it.

## Does the price even count? (plans)

```screen
# Does the price __@ti1 even count__?
[left 38]
image bond 1:1 w=460
[right]
big @b0 Will Polar Inc. keep its bonds // until __@b0b they are paid back__?
list plain
- @b1 Yes: __@b1b held to maturity__, // in the books at __@b1c amortized cost__
- @b2 No: in the books at __@b2b* fair value__
--- @intent
# Don't just __@ti2 take its word for it__
[left 38]
image board 1:1 w=490
[right]
big @c0 To use cost, it has to __@c0a want to__ hold them, // and __@c0b be able to__
list
- (v@c1) @c1 Read __@c1b the minutes__ of its // investment committee
- (v@c2) @c2 Look at __@c2b what it sold before__
- (v@c3) @c3 Get the answer __@c3b* in writing__
--- @drop
# What if its bonds __@ti3=yellow lose value__?
table Bonds that it may sell one day | <The loss goes into
- @d1 It will sell them now, or has to | <__@d1b Earnings__, all of it
- @d2 It can wait: the cash it won't get back | <__@d2b Earnings__
- @d3 It can wait: the rest of the drop | <__@d3b* Other comprehensive income__
text @d4 So look for __@d4b a plan to sell__, or a need for cash
--- @equity
# What if it owned __@ti4 30% of Fern Farms__?
[left 38]
image stake 1:1 w=480
[right]
big @g1 Then it could __@g1b influence Fern Farms__
list plain
- @g2 In the books: __@g2b its share of the earnings__, // by the equity method
- @g3 Your evidence: __@g3b* audited financial statements__ // of Fern Farms, and the auditor's report
```

Next, ask if the price [ti1] even counts. [b0] Say that Polar means to keep its bonds until [b0b] the borrower pays them back. [b1] Then they're [b1b] held to maturity, and they stay in the books at [b1c] amortized cost. That's what Polar paid, adjusted a little each year. [b2] If it may sell them, they're there at [b2b] fair value, and that's Polar's plan. [intent] But [ti2] don't just ask. [c0] To use cost, Polar has to [c0a] want to hold them, and [c0b] be able to. [c1] So read [c1b] the minutes of the meetings where it decides what to buy and sell. [c2] Look at [c2b] what it did with other bonds. [c3] And get its answer [c3b] in writing. [drop] What if the bonds [ti3] fall below what Polar paid? [d1] If it's going to sell them, or has to, the whole drop goes into [d1b] earnings. [d2] If it can wait, only the cash that it doesn't expect to get back goes into [d2b] earnings. [d3] The rest goes into [d3b] other comprehensive income. [d4] So here, too, you look for [d4b] a plan to sell. [equity] And what if Polar owned [ti4] 30% of Fern Farms? [g1] Then it could usually [g1b] influence how Fern is run. [g2] So it would book [g2b] its share of Fern's earnings, by the equity method. [g3] And your evidence wouldn't be a price. It'd be Fern's [g3b] audited financial statements, and the auditor's report on them.

## Three levels of price (levels)

```screen
# Now ask __@ti1 where the price comes from__
[left 38]
image investment-fair-value-tiers 4:3 w=500
[right]
list plain
- @s1 Level 1 ;; Quoted prices for __@s1b the identical // item__ in an active market
- @s2 Level 2 ;; __@s2b Other observable inputs__
- @s3 Level 3 ;; __@s4* Unobservable inputs__: // management's own estimates
--- @sort
# Polar Inc. has __@ti2 one of each__
cards h=250
- @c1 ![share-price] __@c1b Level 1__ ;; The shares: ;; an exchange
- @c2 ![bond] __@c2b Level 2__ ;; The bonds: ;; similar bonds
- @c3 ![tomatoes] __@c3b=yellow Level 3__ ;; Fern Farms: ;; only a model
--- @more
# One guess __@ti4=yellow can decide the level__
table What the price is made from | Level
- @o1 Treasury notes: dealers quote them all day | __@o1b 1__
- @o2 A swap: from interest rates in the market | __@o2b 2__
- @o3 The same swap, plus one important guess | __@o3b=yellow 3__
text @o4 The weakest input that matters // __@o4b* sets the level for all of it__
--- @risk
# A higher level means __@ti3 more judgment__
table | <Somebody's judgment | <What the auditor does
- @k1 Level 1 | <Almost none | <__@k1b Look it up__
- @k2 Level 2 | <Some | <Ask __@k2b how it was made__
- @k3 Level 3 | <A lot | <Test __@k3b* the model__
```

Now for the price. The first question is [ti1] where it comes from. [s1] Is [s1b] this same thing quoted in an active market? If it is, that's level 1. [s2] If it isn't, is the price made from things that [s2b] you can observe, like trades of something similar, or interest rates? Then it's level 2. [s3] And if somebody had to make their own estimate of what goes in, it's level 3. [s4] Those are called unobservable inputs. [sort] Polar has [ti2] one of each. [c1] The listed shares are [c1b] level 1. [c2] The bonds are priced from trades of similar bonds, so they're [c2b] level 2. [c3] And for Fern Farms, there's only a model, so it's [c3b] level 3. [more] Some aren't as easy to place. [o1] Dealers quote Treasury notes all day, in an active market, so they're [o1b] level 1, too. [o2] A simple swap may be priced from market interest rates, and that's [o2b] level 2. [o3] But if somebody adds [ti4] one important guess, the whole price is [o3b] level 3. [o4] The weakest input that matters [o4b] sets the level for all of it. [risk] Why do the levels matter? Because a higher level takes [ti3] more judgment, and that's where the risk is. [k1] For level 1, you can [k1b] look it up. [k2] For level 2, you ask [k2b] how the price was made. [k3] And for level 3, you test [k3b] the model.

## Level 1: look it up (one)

```screen
# The shares take __@ti1 one minute__
[left 38]
image share-price 1:1 w=480
[right]
eq 10,000 × $48 | @e1 = $480,000
list
- (v@e2) @e2 Get the price from __@e2b an outside source__
- (v@e3) @e3 Do __@e3b the multiplication__ yourself
--- @day
# Right source, but is it __@ti2=yellow the right day__?
chart h=520 x=0..8 y=44..54:2 $ xt="0 December 31, 8 January 8"
- @d1 line dark 0,48 2,48.4 5,50.2 6,50 7,50.8 8,51
- @d1 (ring@d1b) dot green 0,48 at=0.25,46.9 ;; $48
- @d2 (hl@d2b=yellow) dot dark 8,51 at=7.4,52.8 ;; $51
text @d2c That is __@d2c=yellow $30,000 too much__. Use __@d3b* the measurement date__
```

So let's start with the easy one. [ti1] It takes about a minute. [e1] 10,000 shares at $48 is $480,000. [e2] Get the closing price from [e2b] an outside source, and not from Polar. [e3] And do [e3b] the multiplication yourself. [day] But check [ti2] the day. [d1] The shares closed at [d1b] $48 on December 31. [d2] If somebody printed the price on January 8, it'd say [d2b] $51, and that's [d2c] $30,000 too much. It's a real price, from a good source, for the wrong day. You always want the price on [d3b] the measurement date.

## Level 2: a price that somebody sells (two)

```screen
# A pricing service __@ti1 sells prices__
[left 38]
image price-list 1:1 w=470
[right]
big @f0 Polar Inc. buys its bond prices. // So ask about __@f0b the service__:
list
- (?) @f1 Does it __@f1b know bonds like these__?
- (?) @f2 Is its method a __@f2b fair value method__?
- (?) @f3 Can Polar Inc. __@f3b=yellow* influence the price__?
--- @base
# What is the price __@ti2 based on__?
table The price comes from | <As evidence
- @g1 Trades of this same bond, // in an active market | <__@g1b Strongest__
- @g2 Trades of similar bonds | <__@g2b Weaker__: how did it choose them?
- @g3 No recent trades | <__@g3b=yellow Ask more__: what went into the price?
--- @comp
# Then __@ti3 compare it with a second one__
table 1,000 bonds | Each | In total
- @m1 The pricing service | $1,020 | $1,020,000
- @m2 A second source | 1,018 | 1,018,000
- (total) @m3 Difference | $2 | __@m3b $2,000__
text @m4 Close enough: __@m4b* two sources agree__
--- @quote
# What if it is __@ti4 a broker's quote__?
[left 38]
image consultant 1:1 w=490
[right]
list
- (?) @b1 Is it for __@b1b the right day__?
- (?) @b2 Is it __@b2b* binding__, with no disclaimers?
- (?) @b3 Is the broker __@b3b independent__ // of the company?
text @b4 If it is __@b4b=yellow only indicative__, // look for another source
--- @adj
# What if management __@ti5=yellow changes the price__?
table One share of another company | Price
- @n1 The pricing service says | $40
- @n2 "That is old," says management. It uses | __@n2b=yellow $46__
list
- (?) @n3 Why did they change it?
- (?) @n4 Would __@n4b* market participants__ do the same?
- (?) @n5 Do their changes __@n5b=yellow always go up__?
```

The bonds are harder. Polar gets its price from a pricing service, which [ti1] sells prices to a lot of companies. [f0] So you ask about [f0b] the service. [f1] Does it [f1b] know bonds like these? [f2] Is its method [f2b] a fair value method? [f3] And can Polar [f3b] influence the price? At Infinity Q, somebody could. [base] Then ask what the price is [ti2] based on. [g1] Trades of the same bond are [g1b] the strongest evidence. [g2] Trades of similar bonds are [g2b] weaker, so ask how it chose them. [g3] And if nothing's traded lately, [g3b] ask more: how was the price worked out, and from what? [comp] Then [ti3] get a second price. [m1] The service says $1,020 a bond, [m2] and another source says $1,018. [m3] On 1,000 bonds, that's a difference of [m3b] $2,000, [m4] so [m4b] the two agree. [quote] You may also get [ti4] a broker's quote. [b1] Is it for [b1b] the right day? [b2] Is it [b2b] binding, so that the broker would really have to trade at that price, with no small print that takes it back? [b3] And is the broker [b3b] independent, or does the company own it? [b4] If the quote's [b4b] only indicative, look for another source. [adj] And sometimes, management [ti5] changes the price. [n1] Say that the service has $40 for a share, [n2] and management says that's old, and uses [n2b] $46. [n3] Ask why. [n4] Would [n4b] market participants, the other buyers and sellers, do the same? [n5] And look at all of their changes. If they [n5b] always go up, that tells you something.

## Level 3: a price from a model (three)

```screen
# For Fern Farms, there is __@ti1 only a spreadsheet__
[left 38]
image tomatoes 1:1 w=480
[right]
table The 10% of Fern Farms |
- @t1 Cash a year, every year | __@t1b $200,000__
- @t2 Divided by the discount rate | __@t2b 10%__
- (total) @t3 Its value | ((@t3b=black $2,000,000))
text @t4 The math is right. // __@t4b=yellow* Are the numbers?__
--- @parts
# So __@ti2 open the model__
[left 38]
image open-machine 1:1 w=490
[right]
list numbers
- @u1 The method: does it __@u1b fit this investment__?
- @u2 The data: __@u2b compare it with documents__
- @u3 The assumptions: __@u3b* are they reasonable__?
text @u5 Too hard to judge? Bring in // __@u5b a valuation specialist__
--- @terms
# What if __@ti5=yellow nobody checks the data__?
[left 38]
image contract 1:1 w=480
[right]
big @g8 Infinity Q's swaps had term sheets: // __@g8b the deal, in writing__
text @g9 The SEC found that the auditor // __@g9b=yellow* didn't compare the model with them__
small @g9 SEC, order against EisnerAmper LLP, March 6, 2026
--- @assume
# Two assumptions __@ti4 carry this price__
table Fern Farms | <The question | <Where to look
- @u6 $200,000 a year | <Is it __@u6b likely__? | <@u6c Its budgets, and its history
- @u7 A rate of 10% | <Would __@u7b buyers__ use it? | <@u7c Similar companies
--- @cash
# The $200,000 __@ti3 holds up__
text @cash Polar Inc.'s cash from its 10% of Fern Farms
columns h=350 $
- @w1 Three years ago | 188000
- @w2 Two years ago | 205000
- @w3 Last year | 198000
- @w4 green The model | 200000
text @w5 But for companies like Fern Farms, // the rate is __@w5b=yellow* closer to 12.5%__
```

And now, the one that nobody quotes. For Fern Farms, all that Polar has is [ti1] a spreadsheet. [t1] It says that this stake brings in [t1b] $200,000 a year, every year. [t2] If the cash is the same forever, you can divide it by a discount rate, and Polar uses [t2b] 10%. [t3] So that's [t3b] $2,000,000. [t4] The math is right. But are [t4b] the numbers? [parts] So you [ti2] open the model. [u1] Does the method [u1b] fit this investment? [u2] Is the data right? [u2b] Compare it with documents. [u3] And [u3b] are the assumptions reasonable? [u5] If that's too hard to judge, bring in [u5b] a valuation specialist. [terms] Does anybody [ti5] skip the data? [g8] Infinity Q's swaps had term sheets, with [g8b] the deal in writing. [g9] And the SEC found that the auditor [g9b] didn't compare the model with them. [assume] Here, two assumptions [ti4] carry the whole price. [u6] Is $200,000 a year [u6b] likely? [u6c] Look at Fern's budgets, and at its history. [u7] And would [u7b] a buyer use 10%? [u7c] Look at similar companies. [cash] [w1] So here's what this stake really earned [w2] in the last [w3] three years, [w4] next to the model. [ti3] $200,000 holds up. [w5] But for companies like Fern, investors want [w5b] closer to 12.5%.

## Change one number (rate)

```screen
# What does __@ti1 one small change__ do?
chart h=560 x=7..14 y=0..3000000:1000000 $ xt="8 8%, 10 10%, 12.5 12.5%"
- @v1 line gray 7,2857143 7.5,2666667 8,2500000 8.5,2352941 9,2222222 9.5,2105263 10,2000000 10.5,1904762 11,1818182 11.5,1739130 12,1666667 12.5,1600000 13,1538462 13.5,1481481 14,1428571
- @v1 (ring@v1b) dot dark 10,2000000 at=10.2,2270000 ;; $2,000,000
- @v2 (ring@v2b) dot green 12.5,1600000 at=11.2,1330000 ;; $1,600,000
- @v3 (hl@v3b=yellow) dot dark 8,2500000 at=8.2,2760000 ;; $2,500,000
text @v2c At 12.5%, __@v2c $400,000 is gone__, and __@v4b* the cash is the same__
--- @sens
# Work on the one that __@ti3 moves it most__
stack max=400000 With the lowest cash of the three years
- @q1 gray 120000 $120,000 less
stack max=400000 With the rate that buyers want
- @q2 green 400000 $400,000 less
text @q3 Fern Farms: test __@q3b* the discount rate__ hardest
--- @bias
# Which way does __@ti2 every choice__ push?
[left 38]
image tilted-scale 1:1 w=480
[right]
table Polar Inc.'s choice | <Value goes
- @x1 A low discount rate | <__@x1b=yellow up__
- @x2 A lot of future cash | <__@x2b=yellow up__
- @x3 A changed price | <__@x3b=yellow up__
text @x4 One is a choice. All of them // together are __@x4b=yellow* a sign of bias__
```

So does that matter? Watch what [ti1] one small change does. [v1] At Polar's 10%, the stake is worth [v1b] $2,000,000. [v2] At 12.5%, it's worth [v2b] $1,600,000. That's [v2c] $400,000 gone. [v3] And if somebody had picked 8%, it'd be [v3b] $2,500,000. And [v4b] the cash is the same in all three. [sens] So ask which assumption [ti3] moves the number most. [q1] If you use the lowest cash of the three years, the stake loses $120,000. [q2] If you use the rate that buyers want, it loses $400,000. [q3] So [q3b] the discount rate is where you spend your time. [bias] Then step back, and ask which way [ti2] every choice pushes. [x1] A low discount rate makes the value go [x1b] up. [x2] So does [x2b] a lot of cash in the future, [x3] and so does [x3b] a change to an outside price. [x4] Each one may have a good reason. But if they all go the same way, that's [x4b] a sign of bias.

## What you can learn by waiting (after)

```screen
# There are __@ti1 three ways to test__ an estimate
list numbers
- @z1 Test __@z1b how management did it__
- @z2 Make __@z2b your own estimate__, and compare
- @z3 Wait, and see __@z3b* what happens after year-end__
small @z4 AICPA auditing standards (GAAS) for a private company, and PCAOB standards for a public one
--- @jan
# A sale in January __@ti2 tells you something__
[left 38]
image handshake 1:1 w=490
[right]
big @y1 A farm like Fern Farms is sold, // at a price that __@y1b fits 12.5%__
table The 10% of Fern Farms |
- @y2 In the books | $2,000,000
- @y3 What the evidence says | 1,600,000
- (total) @y4 Ask Polar Inc. to correct | ((@y4b $400,000))
--- @feb
# A fall in February __@ti3=yellow doesn't__
[left 38]
image share-drop 1:1 w=480
[right]
list
- (x@o1) @o1 It doesn't change __@o1b=yellow December's price__
- (?) @o2 It may need __@o2b a disclosure__
text @o3 You judge the value on that day. // You don't __@o3b* predict what comes next__
--- @notes
# Last, __@ti4 read the notes__
table What the notes must show | <Level 1 | <Level 2 | <Level 3
- @f1 The level | <Yes | <Yes | <Yes
- @f2 How it was valued, and from what | < | <__@f2b Yes__ | <__@f2c Yes__
- @f3 What changed during the year | < | < | <__@f3b* Yes__
list plain
- @f4 Public company: __@f4b everything__, from opening to closing balance
- @f5 Others: __@f5b purchases, issues, and transfers__ in or out
```

So far, we've used the first of [ti1] three ways to test an estimate. [z1] You test [z1b] how management did it. [z2] You can also make [z2b] your own estimate, and compare. [z3] And you can wait, and see [z3b] what happens after year-end. [z4] It's the same three for a private company and for a public one. [jan] So let's wait. [y1] In January, a farm a lot like Fern is sold, and the price [y1b] fits a rate of 12.5%. That [ti2] tells you something about December, because it's what buyers were really paying. [y2] The books say $2,000,000. [y3] The evidence says $1,600,000. [y4] So you ask Polar to correct [y4b] $400,000. [feb] Then in February, the whole market falls. Is December's price wrong now? [ti3] No. [o1] That came later, so it doesn't change [o1b] December's price. [o2] If it's big enough, Polar may have to add [o2b] a disclosure. [o3] But you judge what it was worth on that day, and you don't have to [o3b] predict what comes next. [notes] Last, [ti4] read the notes. [f1] They give the level of each class of investments. [f2] For [f2b] levels 2 [f2c] and 3, they say how it was valued, and from what. [f3] And for [f3b] level 3, they show what changed during the year. [f4] A public company shows [f4b] all of it, from the opening balance to the closing one. [f5] Others only show [f5b] what they bought or issued, and what moved into or out of level 3.

## Match the work to the price (recap)

```screen
# The harder to look up, __@ti1 the more you test__
recap
- @j1 :search-check: First | Confirm __@l1* that it is there__
- @j2 :monitor: Level 1 | Look it up, for __@l2* the right day__
- @j3 :tags: Level 2 | Ask __@l3* how the price was made__, and compare
- @j4 :sliders-horizontal: Level 3 | Test __@l4* what went into the model__
- @j5 :trending-up: Bias | Which way does __@l5* every choice__ push?
- @j6 :hourglass: Later | A sale can help you. __@l6* A market fall doesn't count__
```

So [ti1] the harder a price is to look up, the more you test it. [j1] First, confirm [l1] that the investment is there. [j2] For level 1, look up the price, for [l2] the right day. [j3] For level 2, ask [l3] how the price was made, and compare it with a second one. [j4] For level 3, test [l4] what went into the model: the method, the data, and the assumptions. [j5] Look at which way [l5] every choice pushes. [j6] And after year-end, a sale of something similar can help you, but [l6] a market fall doesn't change December.

## Where to go next (outro)

[links] When nobody quotes a price, you don't have to guess, and you don't have to take somebody's word for it. You can open the model. [next] In the next video, we'll audit revenue, and there, you start by assuming that there's a risk of fraud. [date] Thanks for watching.
