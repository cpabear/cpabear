---
number: 13.3
title: An enterprise fund, // with four kinds of cash flow
subtitle: A water utility's year, sorted twice
bear: watering-can
question: MCQ-BAR-00904
---

## The same interest, somewhere else (hook)

```screen
# Where does the interest go?
[left 45]
image water-company 1:1 w=440
[right]
table Interest paid, $600,000 | Category
- @a By a company | Operating
- @b By a city's water utility | @c! Not operating
```

A company pays $600,000 of interest on its bonds. [a] On its cash flow statement, that's an operating activity. Now a city's water utility pays the same interest, on the same kind of bonds. [b] You'd expect the same answer, because the utility runs like a business. It sends bills, and it has customers. [c] But the answer is different. In fact, the interest goes in a category that a company doesn't even have. [title] In this video, we'll take one year of a water utility, and put it on both of its statements.

## The short list (list)

```screen
# Five kinds of things are not operating
list numbers
- @n1 Subsidies ;; Money for nothing in return
- @n2 Gifts to endowments ;; Money to keep and invest
- @n3 Financing ;; Interest on the bonds
- @n4 Selling capital assets or inventory ;; Gain on an old truck
- @n5 Investments ;; Interest that it earns
[left 50]
note @rest Everything else is operating ;; @dep Depreciation, too
[right]
note @home A fund that makes home loans ;; Its loan interest is operating
```

In FAR, you saw that a proprietary fund counts like a business, on full accrual. So Koala Bay's water utility has revenue and expenses. The first job is to sort them, operating or nonoperating. Governments used to write their own policy for this. Now there's one short list. [n1] Subsidies aren't operating. That's money that the fund gets, or gives, with nothing in return. [n2] Gifts to an endowment aren't. [n3] Financing isn't, like interest on the bonds. [n4] Selling a capital asset or inventory isn't, [n5] and neither are investments. That's the whole list. [rest] Everything else is operating, [dep] and yes, that includes depreciation. There's one exception. If one of the five is the fund's main business, then it's operating. [home] Think of a fund that makes home loans. The interest it earns is what it's there for.

## Down to operating income (income)

```screen
# The first stop is operating income
[left 68]
bridge h=440 $
- @r (start) Water bills | 9
- @p Pay | -3
- @s Supplies and power | -2.4
- @d Depreciation | -1.6
- @o (total) Operating income | 2
small @w Koala Bay Water Utility, in millions
[right]
image working-capital-pipes 1:1 w=380
```

Let's do the year. [r] Koala Bay's customers were billed $9 million. [p] Pay was $3 million, [s] supplies and power were $2.4 million, [d] and depreciation was $1.6 million. [o] So operating income is $2 million. [w] That's the part that looks like any other business.

## The new subtotal (subsidy)

```screen
# The second stop is new
statement Koala Bay Water Utility ;; In millions | Year 2
- @o Operating income | $2.0
- @t Transfer to the general fund | (0.5)
- (total) @sub ==@mark Operating income and noncapital subsidies== | 1.5
- @i Interest expense | (0.6)
- @v Investment income | 0.1
- @g State grant for a water tower | 1.2
- (total) @inc Increase in net position | $2.2
```

[o] Below operating income come the subsidies. [t] Every year, the utility sends $500,000 to the city's general fund, and gets nothing back for it. That's a transfer, and a transfer counts as a noncapital subsidy, unless it's restricted to buying capital assets. [sub] Then there's a second stop, a subtotal that GASB added not long ago: [mark] operating income and noncapital subsidies. It's $1.5 million. Why? It shows whether the utility can carry its running costs, after the help that it gets, or gives, every year. The rest of the list comes after that. [i] Interest on the bonds, [v] and interest that it earned. [g] And the state gave it $1.2 million to build a new water tower. That's a grant for capital, so it isn't up there with the noncapital subsidies. It's down here. [inc] Net position went up by $2.2 million. If you've seen older notes, with capital grants and transfers at the very bottom, that's the format this one replaced.

## Four jars for the cash (jars)

```screen
# The cash goes into four jars
svg h=520
<path d="M62 0H268Q276 0 276 8V26Q276 34 268 34H262V44C262 74 318 74 318 124V276Q318 304 290 304H40Q12 304 12 276V124C12 74 68 74 68 44V34H62Q54 34 54 26V8Q54 0 62 0Z" style="fill:var(--building)" />
<icon name="users" x="85" y="170" size="60" data-at="cu" />
<icon name="hard-hat" x="165" y="170" size="60" data-at="em" />
<icon name="package" x="245" y="170" size="60" data-at="su" />
<text x="165" y="362" text-anchor="middle" font-weight="500" data-at="op" data-fx="fade">Operating</text>
<text x="165" y="470" text-anchor="middle" data-at="nop" data-fx="fade">+$3.4</text>
<path d="M512 0H718Q726 0 726 8V26Q726 34 718 34H712V44C712 74 768 74 768 124V276Q768 304 740 304H490Q462 304 462 276V124C462 74 518 74 518 44V34H512Q504 34 504 26V8Q504 0 512 0Z" style="fill:var(--building)" />
<icon name="landmark" x="615" y="170" size="60" data-at="tr" />
<text x="615" y="362" text-anchor="middle" font-weight="500" data-at="nc" data-fx="fade">Noncapital</text>
<text x="615" y="406" text-anchor="middle" font-weight="500" data-at="nc" data-fx="fade">financing</text>
<text x="615" y="470" text-anchor="middle" data-at="tr+0.6" data-fx="fade">-$0.5</text>
<path d="M962 0H1168Q1176 0 1176 8V26Q1176 34 1168 34H1162V44C1162 74 1218 74 1218 124V276Q1218 304 1190 304H940Q912 304 912 276V124C912 74 968 74 968 44V34H962Q954 34 954 26V8Q954 0 962 0Z" style="fill:var(--building)" />
<icon name="hand-coins" x="1010" y="110" size="60" data-at="gr" />
<icon name="droplets" x="1120" y="110" size="60" data-at="tw" />
<icon name="scroll-text" x="1010" y="200" size="60" data-at="bo" />
<icon name="percent" x="1120" y="200" size="60" data-at="pi" />
<text x="1065" y="362" text-anchor="middle" font-weight="500" data-at="cp" data-fx="fade">Capital and</text>
<text x="1065" y="406" text-anchor="middle" font-weight="500" data-at="cp" data-fx="fade">related financing</text>
<text x="1065" y="470" text-anchor="middle" data-at="ncp" data-fx="fade">-$1.8</text>
<path d="M1412 0H1618Q1626 0 1626 8V26Q1626 34 1618 34H1612V44C1612 74 1668 74 1668 124V276Q1668 304 1640 304H1390Q1362 304 1362 276V124C1362 74 1418 74 1418 44V34H1412Q1404 34 1404 26V8Q1404 0 1412 0Z" style="fill:var(--building)" />
<icon name="piggy-bank" x="1515" y="170" size="60" data-at="inv" />
<text x="1515" y="362" text-anchor="middle" font-weight="500" data-at="iv" data-fx="fade">Investing</text>
<text x="1515" y="470" text-anchor="middle" data-at="inv+0.6" data-fx="fade">+$0.1</text>
```

Now take the same year in cash. A company sorts its cash flows into three categories. A proprietary fund has four, so picture four jars. [op] The first is operating. [cu] Cash from customers goes in, [em] and cash for employees [su] and suppliers comes out. [nop] It ends up with $3.4 million. [nc] The second is noncapital financing. [tr] That's the $500,000 that went to the general fund. Grants for operations would go here, too, and so would a loan that isn't for a capital asset. [cp] The third one is capital and related financing, and it's the big one. Buying pipes, pumps, and buildings goes in here, along with the money that pays for them. [gr] The state grant for the tower. [tw] The tower. [bo] The bonds that helped pay for it. [pi] And the principal, and the interest, that it pays on those bonds. [ncp] Together, $1.8 million went out. [iv] The last jar is investing, [inv] and here, it only has the $100,000 of interest that the utility earned.

## Three that move (move)

```screen
# Three items sit in a different place
table | Company | Water utility
- @m1 Interest on its bonds | Operating | Capital and related financing
- @m2 Buying a water tower | Investing | Capital and related financing
- @m3 Interest it earns | Operating | Investing
note @tip Is it about buying a capital asset, or the debt that paid for it? ;; @tip2 Then it goes with capital and related financing
```

So this is where candidates slip. They know the company's rules, and they use them here. [m1] A company puts interest that it pays in operating. The utility's bonds paid for its plant, so their interest goes in capital financing. [m2] A company calls a new tower investing. Here, it's capital financing again. [m3] And interest that you earn is operating for a company, but it's investing here. [tip] So before you pick a jar, ask one thing. Is this about buying a capital asset, or the debt that paid for it? [tip2] If it is, you know which jar. Oh, and the utility has to use the direct method. It has no choice about that.

## Your turn with the reconciliation (try)

```screen
# How much cash did operations bring in?
[left 58]
table Koala Bay Water Utility | Millions
- Increase in net position | $2.2
- Operating income | 2.0
- Depreciation | 1.6
- Receivables went up | 0.3
- Payables went up | 0.1
[right]
countdown
image bank 1:1 w=290
--- @done
# Start from operating income
[left 68]
bridge h=400 $
- @o (start) Operating income | 2
- @d Depreciation | +1.6
- @r Receivables | -0.3
- @p Payables | +0.1
- @c (total) Operating cash | 3.4
note @trap Did you get $3.6 million? ;; That starts from the increase in net position
[right]
image cash 1:1 w=380
```

The utility also has to show how its income turned into that cash. Try it. You have five numbers, and you need four of them. How much cash did operations bring in? [stop] Stop the video here, and work it out. [pause 8] [done] A company would start from net income. A proprietary fund starts from operating income. [o] So, $2 million. [d] Add depreciation, because no cash went out for it. [r] Take off $300,000, because customers owe more than they did a year ago. [p] And add $100,000, because the utility hasn't paid some of its suppliers yet. [c] That's $3.4 million, the same as in the jar. [trap] The increase in net position was the extra number. The interest and the grant are in it, and they belong in other jars.

## When no cash moves (noncash)

```screen
# No cash, no jar
[left 68]
table tight Koala Bay's cash flows | Millions
- @a Operating | $3.4
- @b Noncapital financing | (0.5)
- @c Capital and related financing | (1.8)
- @d Investing | 0.1
- (total) @e Increase in cash | $1.2
note @l A $200,000 pump truck, on a lease ;; ==@l2 A separate schedule==, because no cash moved
[right]
image coins 1:1 w=380
```

Put the four together. [a] $3.4 million in, [b] half a million out, [c] 1.8 out, [d] and 100,000 in. [e] Cash went up by $1.2 million. One more thing. [l] Say that the utility also got a pump truck this year, on a long lease. It has a new asset and a new debt, but on that day, no cash changed hands. So which jar is it? None of them. [l2] It goes in a separate schedule, for noncash activities. The four jars only hold cash.

## The rules to keep (recap)

```screen
# Two statements, two sorts
recap
- @r1 Not operating | @r1b Five kinds of items, and nothing else
- @r2 Transfers and operating grants | @r2b Noncapital subsidies
- @r3 Capital assets and their debt | @r3b Capital and related financing
- @r4 Reconciliation | @r4b Starts from operating income
- @r5 No cash moved | @r5b Separate schedule
```

Here's what to keep. [r1] The nonoperating list has [r1b] five kinds of items, and nothing else. [r2] Transfers and operating grants are [r2b] noncapital subsidies, and they get a subtotal. [r3] Cash for capital assets, or for the debt that paid for them, [r3b] is capital and related financing. [r4] The reconciliation [r4b] starts from operating income. [r5] And if no cash moved, [r5b] it goes in a separate schedule.

## A gift of water mains (question)

Here's one from the book. A developer builds some water mains and gives them to a city's water utility. You have to say where the gift shows up on the cash flow statement. Read the stem closely. One short sentence in it decides the answer. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# No cash moved, so it stays out of the statement
[left 46]
table The water mains | Amount
- @v Acquisition value | $2,000,000
- (hl@cash) @c0 Cash that moved | $0
note @inc In the operating statement ;; A capital contribution
[right]
answers
- @ok Only in a separate schedule of noncash activities
- @x1 As a capital and related financing inflow ;; The right jar, but no cash went in
- @x2 As both an inflow and an outflow of capital financing ;; Two cash flows that never happened
- @x3 As a reconciling item for operating cash flows ;; A gift of pipes was never in operating income
```

[v] The mains are worth $2 million. [c0] But the stem says that no cash changed hands, [cash] and that's the sentence that decides it. [ok] So the gift goes only in a separate schedule of noncash activities. [x1] A capital financing inflow is tempting, because that's the right jar for pipes. But nothing went into it. [x2] Showing it as money in and money out makes up two cash flows that never happened. [x3] And it can't be a reconciling item. The reconciliation starts from operating income, and this gift was never in there. [inc] It's a capital contribution, down with the nonoperating items.

## Next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation on a proprietary fund's operating statement. [next] In the next video, we'll look at money that the city holds but doesn't own. [date] See you there.
