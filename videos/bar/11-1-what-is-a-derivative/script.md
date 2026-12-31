---
number: 11.1
title: Is it a derivative?
subtitle: Four contracts, three tests, and one that hides
bear: camera
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## Four contracts in a drawer (hook)

```screen
# One of these four is a derivative
[left 42]
image contract 1:1 w=440
[right]
table Kodiak Corp. | Paid so far
- @a A copper forward, with a bank | $0
- @b 1,000 shares of Grizzly Inc. | $40,000
- @c An order for a custom press | $0
- @d An order for factory copper | $0
```

Here's what's in the contracts drawer at Kodiak Corp. [a] There's a forward with its bank, to buy copper in March. [b] There are 1,000 shares of Grizzly. [c] There's an order for a press that somebody is building just for Kodiak. [d] And there's an order for the copper that its factory will use next spring. All four have a price in them, and all four could turn out well or badly. But only one of them is accounted for as a derivative. Which one? [title] In this video, we'll hold each contract up to the same three tests. Then we'll go looking for a derivative that's hiding inside a loan.

## Where the value comes from (value)

```screen
# The forward's value follows the price of copper
[left 64]
chart h=560 x=3.7..4.3 y=-30000..30000:15000 $ xt="3.7 $3.70, 4 $4.00, 4.3 $4.30 a pound" right=240
- @line line green 3.7,-30000 4.3,30000
- @zero dot dark 4,0 at=4.02,-9000 ;; October 1
- @now dot dark 4.3,30000 at=4.332,30400 ;; December 31
[right]
list plain
- @under Underlying ;; The price of copper
- @not Notional amount ;; 100,000 pounds
image shield 1:1 w=290
```

Start with the forward. On October 1, Kodiak and its bank agree on a price for March: 100,000 pounds of copper, at $4.00 a pound. Nobody pays anything. So what's that contract worth? [zero] On the first day, nothing. $4.00 is what anybody would have agreed to. [now] But by December 31, copper for March is at $4.30. Kodiak gets to pay 30 cents less than everybody else, on 100,000 pounds. So now the contract is worth about $30,000. [line] And if copper had dropped to $3.70, it'd be the other way around, and Kodiak would owe about that much. [under] The price that it follows is called the underlying. [not] The quantity is called the notional amount. The value is derived from something else, and that's where the word comes from.

## The three tests (tests)

```screen
# A derivative passes all three tests
svg h=600
<g data-at="fw"><icon name="handshake" x="760" y="6" size="68" /><text x="760" y="126" text-anchor="middle" font-weight="500">Forward</text></g>
<g data-at="sh"><icon name="chart-line" x="1040" y="6" size="68" /><text x="1040" y="126" text-anchor="middle" font-weight="500">Shares</text></g>
<g data-at="pr"><icon name="cog" x="1320" y="6" size="68" /><text x="1320" y="126" text-anchor="middle" font-weight="500">Press</text></g>
<g data-at="cu"><icon name="factory" x="1590" y="6" size="68" /><text x="1590" y="126" text-anchor="middle" font-weight="500">Copper</text></g>
<g data-at="r1"><text x="0" y="234">Price times quantity</text></g>
<path class="gr" d="M0 272H1680" />
<g data-at="r2"><text x="0" y="336">Little or nothing paid</text></g>
<path class="gr" d="M0 374H1680" />
<g data-at="r3"><text x="0" y="438">Can settle net</text></g>
<path d="M0 476H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="fw"><text x="0" y="544" font-weight="500">A derivative?</text></g>
<g data-at="fw+0.6"><text x="760" y="234" text-anchor="middle">Yes</text><text x="760" y="336" text-anchor="middle">Yes</text><text x="760" y="438" text-anchor="middle">Yes</text></g>
<rect data-at="fwy" data-fx="sweep" x="716" y="530" width="88" height="17" fill="var(--marker)" />
<g data-at="fwy"><text x="760" y="544" text-anchor="middle" font-weight="500">Yes</text></g>
<g data-at="sh+0.6"><text x="1040" y="234" text-anchor="middle">Yes</text></g>
<g data-at="shn"><text x="1040" y="336" text-anchor="middle">No</text><text x="1040" y="544" text-anchor="middle" font-weight="500">No</text></g>
<g data-at="pr+0.6"><text x="1320" y="234" text-anchor="middle">Yes</text><text x="1320" y="336" text-anchor="middle">Yes</text></g>
<g data-at="prn"><text x="1320" y="438" text-anchor="middle">No</text><text x="1320" y="544" text-anchor="middle" font-weight="500">No</text></g>
<g data-at="cu+0.6"><text x="1590" y="234" text-anchor="middle">Yes</text><text x="1590" y="336" text-anchor="middle">Yes</text><text x="1590" y="438" text-anchor="middle">Yes</text></g>
<g data-at="cu+1.2"><text x="1590" y="544" text-anchor="middle" font-weight="500">?</text></g>
```

So here are the three tests, and a derivative has to pass all of them. [r1] One: it has an underlying and a notional amount. A price, times a quantity. [r2] Two: you pay nothing up front, or much less than the thing itself would cost. [r3] And three: it can settle net. That means Kodiak could just take its $30,000 in cash. Or, if the goods do show up, they're something that's easy to turn into cash, and copper is. [fw] So the forward has all three. [fwy] It's a derivative. [sh] What about the shares? Their value moves every day. [shn] But Kodiak paid the full $40,000 for them, so they fail the second test. FAR has its own rules for shares. [pr] The press costs nothing until June. [prn] But a custom press can't be settled in cash, and you couldn't sell one in an afternoon. It fails the third. [cu] That leaves the copper for the factory, and it passes everything.

## The same copper, for the factory (normal)

```screen
# What will Kodiak do with the copper?
[left 70]
table | Bank forward | Factory order
- @p Price in March | <$4.00 | <$4.00
- @q Pounds | <100,000 | <100,000
- @w Then what? | It settles in cash | @w2 The factory uses it
- (hl@so2) @so At fair value? | Yes | @so2 No
note @nm! Normal purchases and normal sales
[right]
image working-capital-pipes 1:1 w=360
```

So look at the two copper contracts side by side. [p] The price is the same, [q] and so are the pounds. If the first one's a derivative, why isn't the second? [w] Ask what happens in March. The bank and Kodiak will settle up in cash. [w2] But the supplier will send a truck, and the factory will use what's on it. [so] A forward with a bank goes on the balance sheet at fair value. [so2] An order for something that you'll use in the normal course of business is left out of these rules, as long as the company documents it. [nm] It's called the normal purchases and normal sales exclusion. So when a question gives you a manufacturer, a raw material, and a fixed price, check whether it's really going to use the stuff.

## Four that you will meet (kinds)

```screen
# The forward has three relatives
cards h=180
- @fo ![currency-option-floor] :handshake: Forward ;; A private promise to buy or sell
- @fu ![forecast-hedge-shield] :landmark: Futures ;; Trades on an exchange
- @op ![option-shares] :ticket: Option ;; A right, for a premium
- @sw ![city-bond] :arrow-left-right: Swap ;; Fixed interest for variable
```

You'll see four kinds of derivatives on the exam. [fo] You know the forward. It's a private promise to buy or sell later. [fu] Futures do the same job, but they're standardized, they trade on an exchange, and they're settled every day. [op] An option isn't a promise. It's a right. You pay a premium for it, and if the price goes the wrong way, you just let it go. [sw] And an interest rate swap trades one kind of interest for another, fixed for variable, on an amount that never changes hands. We'll spend a few videos on that one.

## A loan with something inside (hidden)

```screen
# This loan has gold in it
[left 58]
doc Note payable ;; Kodiak Corp., January 1, Year 1
- @n1 Borrowed | $1,000,000
- @n2 Interest | 4% a year
- (hl@n3+0.6) @n3 At maturity | More, if gold goes up
[right]
list plain
- @host Host contract ;; The loan
- @emb Embedded derivative ;; The gold
image bond 1:1 w=310
--- @ask
# Three questions decide if it comes out
flow
- @q1 Is gold closely related to a loan? | Yes > Leave it in | No
- @q2 Is the whole note at fair value? | Yes > Leave it in | No
- @q3 Would it be a derivative on its own? | No > Leave it in | Yes
- @sep (end) Separate it: bifurcate
```

Now for the one that hides. At the back of the drawer, there's a loan. [n1] Kodiak borrowed $1,000,000 on January 1, [n2] at a fixed 4%. It looks ordinary. [n3] But when the loan comes due, the lenders get something extra if the price of gold has gone up. That isn't interest. That's a bet on gold. [host] So the loan is called the host contract, [emb] and the gold is an embedded derivative. Do you have to take it out? [ask] Three questions. [q1] Is it closely related to the loan? A feature that follows interest rates usually is. Gold has nothing to do with lending. [q2] Is the whole note already carried at fair value, with the changes in earnings? If it were, the gold would be in there already, and there'd be nothing to separate. This note isn't. [q3] And would the gold piece be a derivative if it stood alone? It would. [sep] So it has to come out. The word for that is bifurcate.

## You split it (try)

```screen
# Now take the gold out of the note
[left 58]
table
- @f1 Cash from the lenders | $1,000,000
- @f2 Gold feature, January 1 | $40,000
- @f3 Gold feature, December 31 | $65,000
list numbers
- @g1 The note's first carrying amount
- @g2 What the gold does to Year 1 earnings
[right]
countdown
image cash 1:1 w=290
```

You try this one. [f1] Kodiak gets $1,000,000. [f2] On that day, the gold feature is worth $40,000 to the lenders, so to Kodiak, it's a liability. [f3] By December 31, it's worth $65,000. [g1] So what does the note itself start at? [g2] And what does the gold do to earnings in Year 1? [stop] Stop the video here, and work it out. [pause 8]

## The derivative goes first (split)

```screen
# The derivative goes first, and the loan gets the rest
[left 66]
stack max=1000000 Cash from the lenders: $1,000,000
- @host gray 960000 $960,000 ;; Note payable
- @gold green 40000 $40,000 ;; Gold
note @disc The $40,000 is a discount ;; It becomes interest expense, over the life of the note
[right]
image loan 1:1 w=380
--- @up
# Gold went up, so Kodiak has a loss
[left 66]
journal December 31, Year 1
- @dr Dr Loss on embedded derivative | 25,000
- @cr Cr Embedded derivative liability | 25,000
text @earn All of it goes to **earnings**
[right]
image coin-swap 1:1 w=380
```

Always measure the derivative first. [gold] That's $40,000, and it's a liability of its own. [host] The loan takes what's left, $960,000. [disc] Kodiak still owes the full $1,000,000 at the end. So that $40,000 is a discount on the note, and it turns into interest expense over the life of the loan. You know how that works from bonds in FAR. [up] Now the gold. By December 31, it went from $40,000 to $65,000, and Kodiak is on the losing side. [dr] That's a $25,000 loss, [cr] and a bigger liability. [earn] The loss goes right into earnings, because nobody has said that this is hedging anything.

## Change what it follows (change)

```screen
# What if the extra payment follows something else?
[left 68]
table The extra payment follows | Take it out?
- @c1 The price of gold | Yes
- @c2 Market interest rates | @c2n No, closely related
- @c3 Kodiak's own sales | @c3n No, excluded
- @c4 Kodiak's own EBITDA | @c4n No, excluded since 2027
[right]
image banker 1:1 w=380
```

Now change one line of that loan. [c1] With gold, the extra payment comes out. [c2] What if it followed market interest rates? [c2n] That's closely related to a loan, so it usually stays in. [c3] And what if it followed Kodiak's own sales? [c3n] Then it stays in, too, for a different reason. A contract on one party's own sales is excluded, so it wouldn't be a derivative, even on its own. Starting with the 2027 exam, that list is longer. [c4] A payment tied to a company's own EBITDA, say, or to a regulatory approval, [c4n] is excluded now, too, as long as the contract doesn't trade on an exchange. But a market price, like gold, never gets that pass.

## How to check any contract (recap)

```screen
# Five checks for any contract
recap
- @k1 Price times quantity? | @k1b An underlying and a notional amount
- @k2 Paid for in full? | @k2b Then it is not a derivative
- @k3 Can it settle net? | @k3b In cash, or in something like cash
- @k4 Will you use the goods? | @k4b Normal purchases are excluded
- @k5 Is there something inside? | @k5b Three questions, then bifurcate
```

So here's how to check any contract. [k1] Is there a price times a quantity? [k1b] That's the underlying and the notional amount. [k2] Did somebody pay the full price on the first day? [k2b] Then it's not a derivative, however much it moves. [k3] Can it settle net, [k3b] in cash, or in something that's easy to turn into cash? [k4] Will the company use the goods in its own business? [k4b] Then it's excluded. [k5] And look inside ordinary loans, too. [k5b] There are three questions, and then you take it out.

## One from the book (question)

Here's one from the book. Bear has four contracts, and only one of them has to be accounted for as a derivative. Take them one at a time, and look for the test that each one fails. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three of them fail a test
[left 46]
table Contract | It fails on
- @t1 Note receivable | Paid in full
- @t2 Shares | Paid in full
- @t3 Office building | Net settlement
- (hl@t4+0.8) @t4 Euro forward | Nothing
[right]
answers
- @ok A 90-day forward contract to sell euros ...
- @x1 A note receivable whose interest resets ... ;; Bear lent the whole amount
- @x2 A purchase of 10,000 shares ... ;; Their value moves, but Bear paid in full
- @x3 A contract to buy an office building ... ;; Hard to turn into cash
```

[t1] With the note receivable, Bear lent the whole amount on the first day. [x1] And interest that follows the market is closely related to a loan, so there's nothing hidden inside, either. [t2] [x2] The shares were paid for in full, too. [t3] The building is the tempting one, since nothing's been paid yet. [x3] But nobody settles a building in cash, and you can't turn one into cash quickly. [t4] That leaves the euros. There's an exchange rate, times a number of euros. Nothing's been paid, and euros are easy to sell. [ok] So it's the forward, and Bear carries it at fair value.

## Where to go next (outro)

So the next time you see a contract, don't ask if its value moves. Everything's value moves. Ask what was paid, and how it ends. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with more contracts to sort. [next] In the next video, we'll take one derivative and one gain, and you'll see that it can end up in four different places. [date] See you there.
