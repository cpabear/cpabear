---
number: 8.2
title: Interest and dividends
subtitle: Six amounts, and what each one really is
bear: watering-can
---

## Six envelopes (hook)

```screen
[left 40]
image envelopes 4:3 ;; A bear in nurse's scrubs, opening a pile of envelopes at a kitchen table
[right]
# Is all of this taxed?
table
- @a Interest from her bank | $1,200
- @b Interest on Treasury notes | $600
- @c Interest from her city | $500
- @d Interest on a Kodiak bond | $2,400
- @e Dividends on two stocks | $1,100
- @f "Dividends" from her credit union | $200
```

Priya's a nurse, and she saves a little every month. In February, six envelopes come in the mail. [a] Interest from her bank. [b] Interest on some Treasury notes, [c] and on a bond from the city that she lives in. [d] Interest from Kodiak, a company she lent money to. [e] Dividends on two stocks, [f] and dividends from her credit union. That's $6,000. She could just copy it all onto her return. But one of these isn't taxed. One's too high. And one isn't what it says it is. [title] In this video, we'll open them one at a time, and send each amount to its own line.

## Who borrowed her money? (who)

```screen
# Ask who borrowed the money
cards
- @bank :landmark: A bank or a company ;; Taxed
- @us :flag: The U.S. government ;; Taxed
- @city :building: A state or a city ;; Not taxed
note @flip At the state level, it runs the other way ;; Treasury interest is exempt from **state** income tax
note @pab Some city bonds pay for private projects ;; Tax exempt if the project qualifies, but it can count for the AMT
```

Start with the interest. When you earn interest, somebody borrowed your money, so ask who it was. [bank] If it was a bank, or a company, the interest is taxed. [us] If it was the U.S. government, it's still taxed. That surprises people. [city] But if it was a state, or a city, the federal return leaves it out. [flip] So why do people think that Treasury interest is tax free? Because their state doesn't tax it. Each government leaves the other one's interest alone. The exam gives you both, so read which return it's asking about. [pab] And some city bonds help to pay for a private project. If the project qualifies, that interest is left out, too, but it can come back for the alternative minimum tax.

## The first three forms (first)

```screen
# The city's interest gets a line of its own
[left 46]
doc Forms 1099-INT
- @a Blackbear Bank | 1,200
- @b U.S. Treasury | 600
- @c Her city | 500
[right]
doc Form 1040 ;; Priya, 2026
- @c2 2a. Tax-exempt interest | 500
- @b2 2b. Taxable interest | 1,800
- @dv 3a. Qualified dividends |
- @dv 3b. Ordinary dividends |
[full]
text @why Line 2a is not income, but it still counts for some things
```

So let's put the first three on her return. [a] The bank's interest is taxed, [b] and so is the Treasury's. [b2] Together, that's $1,800, on line 2b. [c] The city's $500 isn't taxed, so you'd think that you could throw that form away. You can't. [c2] It goes on line 2a. [why] Nothing on that line is added to her income. But the government still wants to see it, because it counts for other things later on. You'll see one of them in the next video. [dv] The next two lines are for dividends, and we'll get there.

## A bond in the middle (bond)

```screen
# The first two months belong to the seller
timeline 0..12 pad=110
- @jan 0 January 1
- @buy 2 March 1 ;; Priya buys it
- @jun 6 June 30 ;; $1,200
- @dec 12 December 31 ;; $1,200
- @sel span gray 0..2 $400
- @hers span green 2..12 Priya earns $2,000
table Priya's interest from Kodiak | Amount
- @t1 On Kodiak's form | $2,400
- @t2 What she paid the seller | (400)
- (total) @t3 On her return | $2,000
```

Next is the Kodiak bond, and this is the one that's too high. It's a $40,000 bond, and it pays 6%, so that's $200 a month. [jan] The interest builds up every day, [jun] but Kodiak only pays it twice a year. [buy] Priya bought the bond on March 1. By then, two months of interest had built up, [sel] and that belonged to the person who sold it to her. So she paid $40,000 for the bond, plus $400 for the interest. [dec] Then Kodiak sent her both payments, because it doesn't care who owned the bond in January. [t1] So its form says $2,400, and she lists all of it. [t2] Then she takes off the $400, because that was just her own money, coming back. [hers] [t3] So she reports $2,000. That's 10 months, at $200 a month.

## Where the $400 goes (where)

```screen
# Nobody adds the $400 to the bond
table | The seller | Priya
- @r1 Interest income | @s1 $400 | @p1 $2,000
- @r2 The price of the bond | @s2 $40,000 | @p2 $40,000
eq @chk $400 + $2,000 | @chk2 **= $2,400** paid by Kodiak
note @trap The $400 is not part of her basis ;; It already came off her interest
```

And the other side has to match. [r1] The seller reports [s1] $400 of interest, for January and February. [p1] Priya reports $2,000. [chk] Put those together, [chk2] and you've got everything that Kodiak paid. [r2] For the bond itself, [s2] the seller got $40,000. The $400 isn't part of the sale. [p2] And Priya's basis is $40,000. [trap] Here's the trap. A question will offer you $40,400, because that's the check that she wrote. But she already took the $400 off her interest, so she can't use it twice.

## Dev's bond (try)

```screen
# What does Dev report, and what is his basis?
[left 60]
table tight
- @a Dev buys a bond on May 1 for | $20,000
- @b Interest he pays the seller | $400
- @c Interest he gets on June 30 | $600
- @d Interest he gets on December 31 | $600
- @e Worth at the end of the year | $20,500
[right]
countdown
--- @done
# Dev reports $800
table Dev's bond | Amount
- @w1 Interest he received | $1,200
- @w2 Paid to the seller | (400)
- (total) @w3 Interest income | $800
text @w4 His basis is **$20,000**, whatever the bond is worth now
```

Your turn. Priya's brother, Dev, likes the idea, and he buys a bond of his own. [a] He pays $20,000 for it on May 1, [b] and $400 for the interest that's built up. [c] He gets $600 in June, [d] and $600 in December. [e] At the end of the year, it's worth $20,500. How much interest does he report, and what's his basis? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] He received $1,200. [w2] Take off the $400, [w3] and he reports $800. [w4] His basis is $20,000. The $20,500 doesn't matter, because he hasn't sold it.

## Dividends with a lower rate (div)

```screen
# Did she own the stock long enough?
text @rate A **qualified** dividend is taxed at 0%, 15%, or 20%
timeline -60..60 pad=60
- @ex 0 Ex-dividend date
- @win span row=2 gray -60..60 The 121 days around it
- @pol span row=1 green -15..25 Polar: 40 days
table The stock | She owned it | The dividend
- @g Grizzly | 3 years | @g2 $800, qualified
- @p Polar | 40 days | @p2 $300, not qualified
```

Now the dividends. A qualified dividend gets the same low rates as a long-term gain. [rate] That's 0%, 15%, or 20%. But you have to earn it, by really owning the stock, and not just showing up for the check. Here's the test. [ex] Every dividend has an ex-dividend date, which decides who gets paid. [win] Take the 121 days around that date. She has to own the stock for more than 60 of them. [g] She's had Grizzly for three years, [g2] so its $800 is qualified. [pol] She bought Polar 15 days before the date, and sold it 25 days after. [p] That's 40 days, [p2] so its $300 is taxed at ordinary rates. The company matters, too. It has to be a U.S. corporation, or a foreign one that qualifies.

## A dividend that isn't one (cu)

```screen
# This one is interest, whatever they call it
[left 46]
doc Lakeside Credit Union
- @a Share account, 2026
- (hl@b) @a "Dividends" | 200
[right]
doc Form 1040 ;; Priya, 2026
- 2a. Tax-exempt interest | 500
- @c 2b. Taxable interest | 4,000
- @d 3a. Qualified dividends | 800
- @e 3b. Ordinary dividends | 1,100
[full]
eq @f Line 2b: | @f1 $1,800 bank and Treasury | @f2 + $2,000 Kodiak | @f3 + $200 credit union
```

One envelope left. [a] Her credit union paid her $200, and it says dividends, [b] right there on the paper. But she doesn't own stock in it. She has an account there. When a credit union pays you on your account, that's interest, no matter what it's called. The same goes for a savings and loan. So now we can finish the return. [c] [f] Line 2b has [f1] the $1,800 from before, [f2] $2,000 from Kodiak, [f3] and $200 from the credit union. That's $4,000. [e] Line 3b has all of her dividends, $1,100. [d] And line 3a has the $800 that's qualified. It's already in the $1,100, so don't add the two together.

## From $6,000 to $5,100 (all)

```screen
# Priya is taxed on $5,100
stack @a max=6000 In the mail: $6,000
- @s1 gray 4300 $4,300 ;; Ordinary rates
- @s2 green 800 $800 ;; Low rates
- @b (hatch) 900 $900 ;; Not taxed
eq @a1 $6,000 | @b1 - $500 from her city | @c - $400 to the seller | @d **= $5,100**
```

So what happened to [a] [a1] her $6,000? [b] [b1] Take out the $500 from the city, because it isn't taxed. [c] Take out the $400 of interest that belonged to the seller. [d] That leaves $5,100 of income, and it isn't all taxed the same way. [s1] $4,300 of it is taxed at ordinary rates, along with her pay. [s2] Only the Grizzly dividend gets the low ones.

## Five questions to ask (recap)

```screen
# Read the form, and then ask
recap
- @r1 Who borrowed the money? | @r1b A state or a city: not taxed
- @r2 Is it Treasury interest? | @r2b Taxed, but not by the state
- @r3 Bought between payments? | @r3b Take off the seller's interest
- @r4 How long did she own the stock? | @r4b More than 60 days: qualified
- @r5 From a credit union? | @r5b Interest
```

Here's what to ask. [r1] Who borrowed the money? If it's a state or a city, [r1b] the interest isn't taxed. [r2] If it's the Treasury, [r2b] it is, on the federal return. [r3] Was a bond bought between two payments? [r3b] Then take off the interest that the buyer paid to the seller. [r4] For a dividend, how long did she own the stock? [r4b] It takes more than 60 days. [r5] And if it's from a credit union, [r5b] it's interest.

## Your turn (question)

Now you try one from the book. Omar gets interest from five places. For each one, ask who borrowed the money. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three of the five are taxed
[left 54]
table Omar's interest | Amount | Taxed
- @a Kodiak Bank | $1,500 | @a1 $1,500
- @b U.S. Treasury | 2,000 | @b1 2,000
- @c His state | 3,000 | @c1 0
- @d A city | 800 | @d1 0
- @e Panda Industries | 1,000 | @e1 1,000
- (total) @f Total | $8,300 | $4,500
[right]
answers
- @ok $4,500
- @x1 $2,500 ;; Leaves out the Treasury
- @x2 $5,300 ;; Adds the city's bonds
- @x3 $8,300 ;; Taxes everything
```

[a] [a1] A bank is taxed. [b] [b1] The Treasury is taxed, because this is his federal return. [c] [c1] His state isn't. [d] The city's bonds are for private projects, but they're still tax exempt, [d1] so that's zero. [e] [e1] And Panda's a company, so that's taxed. [f] The total is [ok] $4,500. [x1] $2,500 leaves out the Treasury interest, and that's the rule for a state return. [x2] $5,300 adds the $800 from the city. It can count for the alternative minimum tax, but not here. [x3] And $8,300 taxes all of it.

## Where to go next (outro)

So before you copy a number from a form, ask what it really is. [links] The full chapter is free on cpabear.com, along with practice questions on everything here. [next] In the next video, a music teacher retires, and money comes in from five places. And that tax-free interest from the city turns up again, in a place you wouldn't expect. [date] See you there.
