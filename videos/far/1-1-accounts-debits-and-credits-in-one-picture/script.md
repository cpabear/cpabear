---
number: 1.1
title: Accounts, debits, and credits // in one picture
subtitle: Starting from nothing at all
bear: coins
links: Types of Accounts: the chapter and its practice questions
---

## Is it a debit or a credit? (hook)

```screen
# Which one is right?
[left]
doc Your bank statement ;; This month
- @bank $100 deposit | Credit
[right]
doc An accounting book ;; Page 1
- @book $100 more cash | Debit
```

You put $100 in the bank. [bank] Your bank statement calls that a credit. Then you open an accounting book, [book] and it says that when your cash goes up, that's a debit. So which one is right? They both are, and by the end you'll be able to say why. [title] In this video, you'll build one picture that holds every kind of account there is, and tells you which side is which.

## What it has, and where that came from (equation)

```screen
# Everything a company has came from somewhere
stack @own max=16 Where the money came from
- @loan gray 6 $6,000 ;; The bank
- @own gray 10 $10,000 ;; The owners
stack @has max=16 What Grizzly has now
- @has gray 8 $8,000 ;; Cash
- @truck gray 8 $8,000 ;; Truck
eq @n1 **Assets** | @n2 = **Liabilities** | @n3 + **Equity**
```

Let's start a company. Grizzly Inc. is going to sell coffee from a truck, and it needs money first. [own] The owners put in $10,000, and they get stock in the company for it. [loan] A bank lends it another $6,000. Then Grizzly spends $8,000 on a truck. So what does it have now? [has] $8,000 of cash, [truck] and a truck that cost $8,000. Those two bars are the same length, and they always will be, because everything that a company has came from somewhere. Accountants have names for these. [n1] What the company has is its assets. [n2] What it owes to others is its liabilities. [n3] And what's left for the owners is equity. Assets equal liabilities plus equity. This is called the accounting equation.

## Two sides (sides)

```screen
# Debit is the left side, and credit is the right
svg h=330
<rect data-at="a" data-hide="1" x="4" y="74" width="232" height="236" style="fill:var(--tint)" />
<g><text x="240" y="46" text-anchor="middle" font-weight="600">Assets</text><line x1="0" y1="70" x2="480" y2="70" style="stroke:var(--text);stroke-width:4" /><line x1="240" y1="70" x2="240" y2="310" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="dc"><text x="120" y="116" text-anchor="middle" class="ax">Debit</text><text x="360" y="116" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="a" data-hide="1"><text x="120" y="170" text-anchor="middle" font-weight="600">Up</text><text x="360" y="170" text-anchor="middle">Down</text></g>
<rect data-at="l" data-hide="1" x="844" y="74" width="232" height="236" style="fill:var(--tint)" />
<g><text x="840" y="46" text-anchor="middle" font-weight="600">Liabilities</text><line x1="600" y1="70" x2="1080" y2="70" style="stroke:var(--text);stroke-width:4" /><line x1="840" y1="70" x2="840" y2="310" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="dc"><text x="720" y="116" text-anchor="middle" class="ax">Debit</text><text x="960" y="116" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="l" data-hide="1"><text x="960" y="170" text-anchor="middle" font-weight="600">Up</text><text x="720" y="170" text-anchor="middle">Down</text></g>
<rect data-at="e" data-hide="1" x="1444" y="74" width="232" height="236" style="fill:var(--tint)" />
<g><text x="1440" y="46" text-anchor="middle" font-weight="600">Equity</text><line x1="1200" y1="70" x2="1680" y2="70" style="stroke:var(--text);stroke-width:4" /><line x1="1440" y1="70" x2="1440" y2="310" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="dc"><text x="1320" y="116" text-anchor="middle" class="ax">Debit</text><text x="1560" y="116" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="e" data-hide="1"><text x="1560" y="170" text-anchor="middle" font-weight="600">Up</text><text x="1320" y="170" text-anchor="middle">Down</text></g>
<text x="540" y="64" text-anchor="middle" style="font-size:60px">=</text>
<text x="1140" y="64" text-anchor="middle" style="font-size:60px">+</text>
text @rule Assets are on the left of the equation, so they go up on the left.
--- @bank
# Now read the bank statement again
table left Whose books? | What your $100 is | It goes up with a
- @you Yours | Cash you have: an asset | **Debit**
- @they The bank's | Money it owes you: a liability | **Credit**
```

Now, a company keeps a separate record for each thing it tracks, like cash, or the bank loan. Each record is an account, and it's drawn as a big letter T, so that it has two sides. [dc] The left side is called debit. The right side is called credit. That's all the words mean: left, and right. Debit doesn't mean bad, and credit doesn't mean good. So which side makes an account go up? Look at where it sits in the equation. [a] Assets are on the left, so they go up on the left, with a debit. They go down on the right. [l] Liabilities are on the right side of the equation, so they go up on the right, with a credit. [e] And so does equity. [rule] The side that makes an account go up is called its normal balance. [bank] So let's go back to your $100. [you] In your books, it's cash that you have. That's an asset, so it goes up with a debit. [they] But in the bank's books, it's money that the bank owes to you. That's a liability, and it goes up with a credit. Your bank statement is written from the bank's side.

## Writing it down (entries)

```screen
# Every entry has two sides that match
[left 56]
journal Stock issued
- @s1 Dr Cash | 10,000
- @s2 Cr Common stock | 10,000
journal Bank loan
- @b1 Dr Cash | 6,000
- @b2 Cr Notes payable | 6,000
[right]
text @eqs The ==@eqs+0.6 debits equal the credits==, // every time.
--- @tk
# Cash goes down on the right
[left]
journal Truck
- @t1 Dr Equipment | 8,000
- @t2 Cr Cash | 8,000
[right]
tacct Cash
- @cash left Stock | 10,000
- @cash left Loan | 6,000
- @out right Truck | 8,000
- @bal left (total) Balance | 8,000
```

Now you can write down what happened. When the owners buy the stock, [s1] cash goes up. It's an asset, so debit cash for $10,000. [s2] Equity goes up too, so credit common stock. When the bank lends the money, [b1] debit cash for $6,000. [b2] A liability goes up, so credit notes payable. These are called journal entries. The debit comes first, with the credit under it and to the right. [eqs] And in every one, the debits equal the credits. That's what keeps the two bars the same length. [tk] And then the truck. [t1] Equipment is an asset, and it goes up: debit $8,000. [t2] Cash goes down, and an asset goes down on the right: credit cash. [cash] So here's the cash account so far. $16,000 came in on the left. [out] $8,000 went out on the right. [bal] And $8,000 is left.

## Earning and spending (income)

```screen
# Revenue and expenses live inside equity
svg h=600
<rect data-at="open" data-hide="1" x="4" y="70" width="232" height="126" style="fill:var(--tint)" />
<g><text x="240" y="42" text-anchor="middle" font-weight="600">Assets</text><line x1="0" y1="66" x2="480" y2="66" style="stroke:var(--text);stroke-width:4" /><line x1="240" y1="66" x2="240" y2="196" style="stroke:var(--text);stroke-width:4" /></g>
<g><text x="120" y="112" text-anchor="middle" class="ax">Debit</text><text x="360" y="112" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="open" data-hide="1"><text x="120" y="166" text-anchor="middle" font-weight="600">Up</text><text x="360" y="166" text-anchor="middle">Down</text></g>
<rect data-at="open" data-hide="1" x="844" y="70" width="232" height="126" style="fill:var(--tint)" />
<g><text x="840" y="42" text-anchor="middle" font-weight="600">Liabilities</text><line x1="600" y1="66" x2="1080" y2="66" style="stroke:var(--text);stroke-width:4" /><line x1="840" y1="66" x2="840" y2="196" style="stroke:var(--text);stroke-width:4" /></g>
<g><text x="720" y="112" text-anchor="middle" class="ax">Debit</text><text x="960" y="112" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="open" data-hide="1"><text x="960" y="166" text-anchor="middle" font-weight="600">Up</text><text x="720" y="166" text-anchor="middle">Down</text></g>
<rect data-at="open" data-hide="1" x="1444" y="70" width="232" height="126" style="fill:var(--tint)" />
<g><text x="1440" y="42" text-anchor="middle" font-weight="600">Equity</text><line x1="1200" y1="66" x2="1680" y2="66" style="stroke:var(--text);stroke-width:4" /><line x1="1440" y1="66" x2="1440" y2="196" style="stroke:var(--text);stroke-width:4" /></g>
<g><text x="1320" y="112" text-anchor="middle" class="ax">Debit</text><text x="1560" y="112" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="open" data-hide="1"><text x="1560" y="166" text-anchor="middle" font-weight="600">Up</text><text x="1320" y="166" text-anchor="middle">Down</text></g>
<text x="540" y="60" text-anchor="middle" style="font-size:60px">=</text>
<text x="1140" y="60" text-anchor="middle" style="font-size:60px">+</text>
<g data-at="rev"><line x1="1560" y1="196" x2="1560" y2="262" style="stroke:var(--quiet);stroke-width:3" /></g><g data-at="exp"><line x1="1320" y1="196" x2="1320" y2="230" style="stroke:var(--quiet);stroke-width:3" /><line x1="1320" y1="230" x2="990" y2="230" style="stroke:var(--quiet);stroke-width:3" /><line x1="990" y1="230" x2="990" y2="262" style="stroke:var(--quiet);stroke-width:3" /></g>
<rect data-at="revu" data-hide="1" x="1474" y="344" width="202" height="126" style="fill:var(--tint)" />
<g data-at="rev"><text x="1470" y="316" text-anchor="middle" font-weight="600">Revenues</text><line x1="1260" y1="340" x2="1680" y2="340" style="stroke:var(--text);stroke-width:4" /><line x1="1470" y1="340" x2="1470" y2="470" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="rev"><text x="1365" y="386" text-anchor="middle" class="ax">Debit</text><text x="1575" y="386" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="revu" data-hide="1"><text x="1575" y="440" text-anchor="middle" font-weight="600">Up</text><text x="1365" y="440" text-anchor="middle">Down</text></g>
<rect data-at="expu" data-hide="1" x="784" y="344" width="202" height="126" style="fill:var(--tint)" />
<g data-at="exp"><text x="990" y="316" text-anchor="middle" font-weight="600">Expenses</text><line x1="780" y1="340" x2="1200" y2="340" style="stroke:var(--text);stroke-width:4" /><line x1="990" y1="340" x2="990" y2="470" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="exp"><text x="885" y="386" text-anchor="middle" class="ax">Debit</text><text x="1095" y="386" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="expu" data-hide="1"><text x="885" y="440" text-anchor="middle" font-weight="600">Up</text><text x="1095" y="440" text-anchor="middle">Down</text></g>
<text data-at="sale" x="0" y="340" font-weight="600">$3,000 of coffee sold</text>
<text data-at="cup" x="0" y="386" class="ax">Cash up: debit</text>
<text data-at="revu" x="0" y="432" class="ax">Revenue up: credit</text>
<text data-at="paid" x="0" y="500" font-weight="600">$1,800 of costs paid</text>
<text data-at="expu" x="0" y="546" class="ax">Expenses up: debit</text>
<text data-at="cdn" x="0" y="592" class="ax">Cash down: credit</text>
<g data-at="gl"><text x="1470" y="526" text-anchor="middle" class="ax">Gains go here too</text><text x="990" y="526" text-anchor="middle" class="ax">Losses go here too</text></g>
--- @close
# Income accounts start over every year
table left Kind | Accounts | At year-end
- @perm Permanent | Assets, liabilities, equity | Carry on
- @temp Temporary | Revenues, expenses, gains, losses | Back to zero
small @re The difference, net income, moves into an equity account called retained earnings.
```

[open] Now Grizzly opens for business, [sale] and sells $3,000 of coffee. [cup] Its cash goes up, so there's a debit. What gets the credit? Nobody lent it this money, and the owners didn't put it in. Grizzly earned it, so it belongs to the owners. Equity goes up. But Grizzly wants to see how much it earned, so this kind of equity gets an account of its own. [rev] It's called revenue. [revu] Equity goes up on the right, so revenue does too. Now the other direction. [paid] Grizzly pays $1,800 for milk, beans, and wages, [exp] which are its expenses. That leaves less for the owners. Equity goes down on the left, [expu] so an expense goes up on the left, with a debit. [cdn] And cash goes down, with a credit. This is the one that trips people up. An expense takes a debit because it makes equity smaller. [gl] Gains and losses work the same way. They're for things outside the main business, such as selling the truck. [close] There's one more difference. [perm] Assets, liabilities, and equity carry on from year to year. [temp] But revenues, expenses, gains, and losses measure one year, so at the end of it, they go back to zero. [re] Revenues and gains, less expenses and losses, are the company's net income, and that moves into an equity account called retained earnings.

## Accounts that go the other way (contra)

```screen
# Some accounts are there to subtract
[left 50]
table The truck, one year later |
- @cost Equipment | $8,000
- @ad ==@ad Accumulated depreciation== | (1,000)
- @net (double) On the balance sheet | $7,000
[right]
text @why A contra account goes up on the opposite side from the account it reduces.
--- @three
# It takes the opposite side
table left Contra account | What it reduces | It goes up with a
- @c1 Accumulated depreciation | An asset | **Credit**
- @c2 Discount on bonds payable | A liability | **Debit**
- @c3 Treasury stock | Equity | **Debit**
```

There's one last kind of account. [cost] Grizzly's truck cost $8,000. After a year of driving, say that $1,000 of that has been used up. Grizzly could just lower the $8,000, but then you'd never know what the truck cost. [ad] So it puts the $1,000 in a separate account, called accumulated depreciation. [net] The balance sheet shows one less the other. [why] That's a contra account. Its job is to reduce another account, so it goes up on the opposite side. [three] There are three to know now. [c1] Accumulated depreciation reduces an asset, so it goes up with a credit. [c2] A discount on bonds payable, which you'll meet later in the series, reduces a liability, so it goes up with a debit. [c3] And treasury stock is a company's own stock that it has bought back. It reduces equity, so it's a debit too.

## Say the side (quiz)

```screen
# Which side makes each one go up?
table left Account | It goes up with a | Because
- @q1 Wages payable | @a1! **Credit** | @a1! It's a liability
- @q2 Rent expense | @a2! **Debit** | @a2! It's an expense
- @q3 Gain on selling the truck | @a3! **Credit** | @a3! It's like a revenue
- @q4 Dividends | @a4! **Debit** | @a4! It lowers equity
note @dealer DEALER ;; Dividends, expenses, assets: debit. Liabilities, equity, revenues: credit.
```

Try to say the side before I do. [q1] Wages payable. [pause 1.5] [a1] That's money owed to employees, a liability, so credit. [q2] Rent expense. [pause 1] [a2] Debit. [q3] A gain on the sale of the truck. [pause 1] [a3] Credit, like a revenue. [q4] And a dividend, which is cash paid out to the owners. [pause 1] [a4] It lowers equity, so debit. [dealer] There's a word that helps: {DEALER|dealer}. Dividends, expenses, and assets go up with a debit. Liabilities, equity, and revenues go up with a credit.

## Why equity moved (change)

```screen
# Equity moves for two reasons: owners and income
eq @as $30,000 | @li - $12,000 | @ch = **$18,000**
bridge h=440 $ min=0
- @st (start) Stock issued | 5,000
- @dv Dividends | -4,000
- @ni Net income | +17,000
- @ch (total) Change in equity | 18,000
```

Now let's use the picture to solve a problem. In its second year, [as] Grizzly's assets go up by $30,000, [li] and its liabilities go up by $12,000. What was its net income? Start with the equation. Equity went up by the difference, [ch] $18,000. But that isn't net income yet, because owners change equity too. [st] This year they bought $5,000 of new stock. That made equity bigger, and Grizzly didn't earn it. [dv] And they took out $4,000 of dividends. That made equity smaller, and it wasn't an expense. Net income is whatever explains the rest. So take the $18,000, subtract what the owners put in, add back what they took out, [ni] and net income was $17,000. If Grizzly had bought back some of its own stock, that would be money going out to owners too. You'd add it back, just like the dividends.

## The whole picture (recap)

```screen
# Here is the whole picture
svg h=565
<rect data-at="a" data-hide="1" x="4" y="70" width="232" height="222" style="fill:var(--tint)" />
<g data-at="a"><text x="240" y="42" text-anchor="middle" font-weight="600">Assets</text><line x1="0" y1="66" x2="480" y2="66" style="stroke:var(--text);stroke-width:4" /><line x1="240" y1="66" x2="240" y2="292" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="a"><text x="120" y="112" text-anchor="middle" class="ax">Debit</text><text x="360" y="112" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="a" data-hide="1"><text x="120" y="166" text-anchor="middle" font-weight="600">Up</text><text x="360" y="166" text-anchor="middle">Down</text></g>
<g data-at="c" data-hide="1"><text x="360" y="226" text-anchor="middle" class="ax">Accumulated</text><text x="360" y="268" text-anchor="middle" class="ax">depreciation</text></g>
<rect data-at="l" data-hide="1" x="844" y="70" width="232" height="222" style="fill:var(--tint)" />
<g data-at="l"><text x="840" y="42" text-anchor="middle" font-weight="600">Liabilities</text><line x1="600" y1="66" x2="1080" y2="66" style="stroke:var(--text);stroke-width:4" /><line x1="840" y1="66" x2="840" y2="292" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="l"><text x="720" y="112" text-anchor="middle" class="ax">Debit</text><text x="960" y="112" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="l" data-hide="1"><text x="960" y="166" text-anchor="middle" font-weight="600">Up</text><text x="720" y="166" text-anchor="middle">Down</text></g>
<g data-at="c" data-hide="1"><text x="720" y="226" text-anchor="middle" class="ax">Discount</text><text x="720" y="268" text-anchor="middle" class="ax">on bonds</text></g>
<rect data-at="l" data-hide="1" x="1444" y="70" width="232" height="222" style="fill:var(--tint)" />
<g data-at="l"><text x="1440" y="42" text-anchor="middle" font-weight="600">Equity</text><line x1="1200" y1="66" x2="1680" y2="66" style="stroke:var(--text);stroke-width:4" /><line x1="1440" y1="66" x2="1440" y2="292" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="l"><text x="1320" y="112" text-anchor="middle" class="ax">Debit</text><text x="1560" y="112" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="l" data-hide="1"><text x="1560" y="166" text-anchor="middle" font-weight="600">Up</text><text x="1320" y="166" text-anchor="middle">Down</text></g>
<g data-at="c" data-hide="1"><text x="1320" y="226" text-anchor="middle" class="ax">Treasury</text><text x="1320" y="268" text-anchor="middle" class="ax">stock</text></g>
<text x="540" y="60" text-anchor="middle" style="font-size:60px" data-at="l">=</text>
<text x="1140" y="60" text-anchor="middle" style="font-size:60px" data-at="l">+</text>
<g data-at="r"><line x1="1560" y1="292" x2="1560" y2="350" style="stroke:var(--quiet);stroke-width:3" /></g><g data-at="x"><line x1="1320" y1="292" x2="1320" y2="322" style="stroke:var(--quiet);stroke-width:3" /><line x1="1320" y1="322" x2="990" y2="322" style="stroke:var(--quiet);stroke-width:3" /><line x1="990" y1="322" x2="990" y2="350" style="stroke:var(--quiet);stroke-width:3" /></g>
<rect data-at="r" data-hide="1" x="1474" y="434" width="202" height="126" style="fill:var(--tint)" />
<g data-at="r"><text x="1470" y="406" text-anchor="middle" font-weight="600">Revenues, gains</text><line x1="1260" y1="430" x2="1680" y2="430" style="stroke:var(--text);stroke-width:4" /><line x1="1470" y1="430" x2="1470" y2="560" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="r"><text x="1365" y="476" text-anchor="middle" class="ax">Debit</text><text x="1575" y="476" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="r" data-hide="1"><text x="1575" y="530" text-anchor="middle" font-weight="600">Up</text><text x="1365" y="530" text-anchor="middle">Down</text></g>
<rect data-at="x" data-hide="1" x="784" y="434" width="202" height="126" style="fill:var(--tint)" />
<g data-at="x"><text x="990" y="406" text-anchor="middle" font-weight="600">Expenses, losses</text><line x1="780" y1="430" x2="1200" y2="430" style="stroke:var(--text);stroke-width:4" /><line x1="990" y1="430" x2="990" y2="560" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="x"><text x="885" y="476" text-anchor="middle" class="ax">Debit</text><text x="1095" y="476" text-anchor="middle" class="ax">Credit</text></g>
<g data-at="x" data-hide="1"><text x="885" y="530" text-anchor="middle" font-weight="600">Up</text><text x="1095" y="530" text-anchor="middle">Down</text></g>
```

And here's the picture, all in one place. [a] Assets are on the left, and they go up on the left, with a debit. [l] Liabilities and equity are on the right, and they go up on the right, with a credit. [r] Revenues and gains make equity bigger, so they're credits. [x] Expenses and losses make it smaller, so they're debits. [c] And contra accounts sit on the down side of the account that they reduce.

## Your turn (question)

Now you try one from the book. Polar Co. gives you the change in its assets and its liabilities, and three things that happened with its owners. Your job is to find its net income. It also says that Polar has no other comprehensive income. That's a topic for a later video, and here it means there's nothing extra to take out. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar: $100,000
[left 52]
table
- @s1 Assets went up | $150,000
- @s2 Liabilities went up | (40,000)
- @s3 (total) Equity went up | $110,000
- @s4 Stock issued | (50,000)
- @s5 Treasury stock bought | 15,000
- @s6 Dividends | 25,000
- @s7 (double) Net income | $100,000
[right]
answers
- @ok $100,000
- @w1 $110,000 ;; The change in equity, owners included
- @w2 $140,000 ;; Leaves out the liabilities
- @w3 $200,000 ;; Adds the stock instead of subtracting it
```

Start with the equation. [s1] Assets went up by $150,000, [s2] and liabilities by $40,000, [s3] so equity went up by $110,000. Now take out what the owners did. [s4] They put in $50,000 for stock, so subtract it. [s5] Polar paid $15,000 to buy back its own stock, so add that. [s6] And add the $25,000 of dividends. [s7] That leaves [ok] $100,000 of net income. [w1] $110,000 is the change in equity, but it stops too soon. The owners are still in there. [w2] $140,000 starts with assets, and forgets that liabilities went up. [w3] And $200,000 adds the new stock, as if Polar had earned it.

## Where to go next (outro)

That's the one picture. Whenever an entry confuses you, come back to it. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll look at what to do when cash moves in one year, and the work happens in another. [date] See you there.
