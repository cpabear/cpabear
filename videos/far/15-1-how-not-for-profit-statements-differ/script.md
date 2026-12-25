---
number: 15.1
title: How not-for-profit // statements differ
subtitle: The same accounting, with different questions
bear: books
links: Not-for-Profit Accounting: the chapter, practice questions, and simulations
---

## Can it make payroll? (hook)

```screen
[left 48]
doc Bear Haven ;; December 31
- @bal Cash in the bank | $90,000
- @pay Friday's payroll | $40,000
[right]
big @q Can it make payroll?
[full]
stack max=90000 The $90,000 in the bank
- @cat gray 65000 $65,000 ;; A donor's gift for a new cat wing
- @free green 25000 $25,000
text @free+0.6 Only $25,000 is free for everything else
```

Bear Haven is an animal shelter. [bal] It has $90,000 in the bank, [pay] and Friday's payroll is $40,000. [q] So can it make payroll? [cat] Well, $65,000 of that money came from a donor, for a new cat wing. [free] That leaves $25,000 for everything else. So no, not with what it has today. [title] A not-for-profit's statements are built to show you things like that. In this video, you'll see how they differ from a business's, and which parts are exactly the same.

## No owners, so different questions (readers)

```screen
# No owners, so different questions
buckets
- @biz A business ;; Owned by its stockholders
  - @b1 How much did it earn?
- @nfp A not-for-profit ;; Read by donors, grantors, creditors, and members
  - @n1 What does it have?
  - @n2 What have donors restricted?
  - @n3 How much goes to its mission?
note @same What stays the same ;; GAAP from the FASB, and the accrual basis
```

Start with who's reading. [biz] A business belongs to its stockholders, [b1] and what they mostly want to know is how much it earned. [nfp] A not-for-profit has no owners, and it isn't trying to make a profit. Its readers are donors, grantors, creditors, and members. [n1] They want to know what it has, [n2] what donors have restricted, [n3] and how much of its spending goes to its mission. [same] A lot stays the same, though. A private charity still follows the FASB's rules, mainly {Topic 958|Topic nine fifty-eight}, and it uses the accrual basis, just like a business.

## Four statements become three (names)

```screen
# Four statements become three
svg h=640
<g data-at="biz"><text x="0" y="82" style="font-weight: 500">Business</text></g>
<g data-at="b1"><path d="M368 2h74l30 30v106h-104z" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M388 58h64M388 84h64M388 110h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="420" y="184" text-anchor="middle">Balance sheet</text></g>
<g data-at="b2"><path d="M728 2h74l30 30v106h-104z" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M748 58h64M748 84h64M748 110h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="780" y="184" text-anchor="middle">Income</text><text x="780" y="228" text-anchor="middle">statement</text></g>
<g data-at="b3"><path d="M1088 2h74l30 30v106h-104z" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M1108 58h64M1108 84h64M1108 110h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="1140" y="184" text-anchor="middle">Stockholders'</text><text x="1140" y="228" text-anchor="middle">equity</text></g>
<g data-at="b4"><path d="M1448 2h74l30 30v106h-104z" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M1468 58h64M1468 84h64M1468 110h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="1500" y="184" text-anchor="middle">Cash flows</text></g>
<g data-at="nfp"><text x="0" y="482" style="font-weight: 500">Not-for-</text><text x="0" y="526" style="font-weight: 500">profit</text></g>
<g data-at="n1"><path d="M420 250V384" fill="none" style="stroke:var(--line);stroke-width:4" /><path d="M368 402h74l30 30v106h-104z" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M388 458h64M388 484h64M388 510h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="420" y="584" text-anchor="middle">Statement of</text><text x="420" y="628" text-anchor="middle">financial position</text></g>
<g data-at="n2"><path d="M780 250C780 330 960 310 960 384M1140 250C1140 330 960 310 960 384" fill="none" style="stroke:var(--line);stroke-width:4" /></g><g data-at="n2b"><path d="M908 402h74l30 30v106h-104z" fill="var(--tint)" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M928 458h64M928 484h64M928 510h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="960" y="584" text-anchor="middle">Statement of</text><text x="960" y="628" text-anchor="middle">activities</text></g>
<g data-at="n3"><path d="M1500 250V384" fill="none" style="stroke:var(--line);stroke-width:4" /><path d="M1448 402h74l30 30v106h-104z" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><path d="M1468 458h64M1468 484h64M1468 510h40" fill="none" style="stroke:var(--quiet);stroke-width:4;stroke-linecap:round" /><text x="1500" y="584" text-anchor="middle">Statement of</text><text x="1500" y="628" text-anchor="middle">cash flows</text></g>
```

[biz] A business prepares four statements. [b1] A balance sheet, [b2] an income statement, [b3] a statement of stockholders' equity, [b4] and a statement of cash flows. [nfp] A not-for-profit prepares three. [n1] The balance sheet is called the statement of financial position. [n2] The next two become one. With no stockholders, there's no statement of stockholders' equity. [n2b] So the statement of activities does both jobs. It reports revenues and expenses, and it explains the change in what's left over. [n3] And the statement of cash flows keeps its name.

## Same top, different bottom (equity)

```screen
# Net assets take the place of equity
[left 48]
table Kodiak Kennels Inc. |
- @top Total assets | $400,000
- @liab Total liabilities | $100,000
- @b1 Common stock | 120,000
- @b1 Retained earnings | 180,000
- @b2 (total) Total equity | $300,000
[right]
table Bear Haven |
- @top Total assets | $400,000
- @liab Total liabilities | $100,000
- @n1 Without donor restrictions | 235,000
- @n2 ==@n2 With donor restrictions== | 65,000
- @n3 (total) Total net assets | $300,000
```

Let's put the shelter next to a kennel that's in it for profit. To keep it simple, both have the same totals. [top] $400,000 of assets, [liab] and $100,000 of liabilities. [b1] The kennel splits the rest by where it came from. Stockholders put in $120,000, and the business kept $180,000 of its earnings. [b2] That's $300,000 of equity. Nobody owns the shelter, so it doesn't have equity. It has net assets. [n1] And it splits those by what donors have said. $235,000 has no donor restrictions, [n2] and $65,000 does. There's the cat wing. [n3] So where a business reports total equity, a not-for-profit reports total net assets, in two classes.

## Only a donor can restrict (classes)

```screen
# Only a donor's limit counts as a restriction
tree
- @net Net assets
  - @wo Without donor // restrictions
    - @un Undesignated
    - @bd Board-designated ;; The board can // change its mind
  - @wi With donor // restrictions
    - @pt Purpose or time ;; How or when // to use it
    - @pe Perpetual ;; Keep the gift, // spend the return
--- @sort
# Which class is it?
table | Donor restrictions?
- @s1 A gift to pay for next year's vet care | @a1! **With**
- @s2 A gift to keep and invest forever | @a2! **With**
- @s3 Cash the board sets aside for a new van | @a3! **Without**
```

There are two classes, [net] and one word decides between them: donor. [wi] Net assets with donor restrictions come in two kinds. [pt] The donor can say how to use the money, or when. [pe] Or the donor can make it perpetual, as in an endowment. The shelter keeps the gift itself, and spends only the return. [wo] Everything else is without donor restrictions. [un] Most of it is just undesignated. [bd] But the board can set some aside for a purpose, and that's called board-designated. It stays in this class, because the board can change its mind at any time. A donor's restriction isn't up to the board. [sort] Try three what-ifs. [s1] A donor gives $10,000 for next year's vet care. [pause 1.5] [a1] With donor restrictions. [s2] Another donor gives $50,000, and the shelter has to keep it and invest it forever. [a2] That's with, too. [s3] And the board votes to set aside $20,000 for a new van. [pause 1.5] [a3] Without. The exam loves that one. It doesn't matter how formal the vote was. The board isn't a donor.

## The notes answer the payroll question (liquidity)

```screen
# The notes answer the payroll question
table Bear Haven, December 31 |
- @c1 Cash | $90,000
- @c2 Less: restricted for the cat wing | (65,000)
- @c3 (total) (hl@c3) Available for general expenditures // within one year | $25,000
list plain
- @l1 **The numbers:** the financial assets it can use within a year
- @l2 **The words:** how it manages its cash to pay its bills
```

Remember payroll? The statement of financial position doesn't quite answer that by itself. So every not-for-profit has a note about its liquidity. [c1] The shelter starts with its $90,000 of cash, [c2] takes out the $65,000 for the cat wing, [c3] and shows that $25,000 is available for its general spending over the next year. [l1] Those are the numbers. [l2] In the same note, it explains in words how it manages its cash to pay its bills.

## The bottom line has a new name (activities)

```screen
# The bottom line is the change in net assets
statement Bear Haven ;; Statement of activities, Year 1 | Without donor // restrictions | With donor // restrictions | Total
- @r1 Contributions | $300,000 | $65,000 | $365,000
- @r2 Adoption fees | 90,000 | | 90,000
- @ex Expenses | (370,000) | | (370,000)
- @ch (double) (hl@spoken) Change in net assets | $20,000 | $65,000 | $85,000
note @oci No other comprehensive income ;; Unrealized gains and losses on investments go right here, too.
```

Now the statement of activities. An income statement ends with net income. This one ends with the change in net assets, and it usually has a column for each class. [r1] Contributions go in both columns. $300,000 came with no strings, and $65,000 is for the cat wing. [r2] Adoption fees go in the first column. [ex] And so do the expenses, all of them, always. [ch] At the bottom, net assets went up by $20,000 without restrictions, and by $65,000 with them. The shelter is $85,000 better off, [spoken] but most of that is already spoken for. [oci] One thing you won't find is other comprehensive income. A not-for-profit doesn't have any. Unrealized gains and losses on its investments go in the statement of activities.

## Every expense, two ways (expenses)

```screen
# Every expense gets sorted two ways
table | Program | Management // and general | Fundraising | Total
- @nat Salaries | @f1 $170,000 | @f2 $40,000 | @f3 $20,000 | @tot $230,000
- @nat Food and supplies | @f1 80,000 | @f2 5,000 | @f3 5,000 | @tot 90,000
- @nat Depreciation | @f1 30,000 | @f2 15,000 | @f3 5,000 | @tot 50,000
- (total) @tot Total | @tot $280,000 | @tot $60,000 | @tot $30,000 | @tot $370,000
--- @where
# Both views together, in any one of three places
cards
- @p1 :file-text: On the face ;; The statement of // activities itself
- @p2 :files: On its own ;; A statement of // functional expenses
- @p3 :notebook-text: In the notes ;; A table is enough
```

The last difference is about expenses. A not-for-profit has to analyze its expenses in two ways at once. [nat] Down the side is their nature, what kind of cost it was: salaries, supplies, depreciation. Across the top is their function, what the money was for. [f1] Program services are the mission itself. Here, that's caring for animals. [f2] Management and general keeps the place running. [f3] And fundraising brings in the money. [tot] It's the same $370,000 either way. [where] The rule is that both views have to be together in one location, and the shelter gets to pick which. [p1] It can go on the face of the statement of activities, [p2] in a separate statement of functional expenses, [p3] or in the notes. Every not-for-profit has to do this, not just some of them.

## Side by side (recap)

```screen
# Side by side
table | Business | Not-for-profit
- @r1 Statements | Four | @r1n Three
- @r2 What is left over | Equity | @r2n Net assets, in two classes
- @r3 Bottom line | Net income | @r3n Change in net assets
- @r4 Unrealized gains | Some go to OCI | @r4n Statement of activities
text @r5 Every not-for-profit also shows its expenses **by function and by nature**, together
```

Here they are, side by side. [r1] A business has four statements, [r1n] and a not-for-profit has three. [r2] Equity becomes [r2n] net assets, with donor restrictions and without. [r3] Net income becomes [r3n] the change in net assets. [r4] A business puts some unrealized gains in OCI. [r4n] A not-for-profit puts them in the statement of activities. [r5] And every not-for-profit shows its expenses both ways, by function and by nature, in one location.

## Your turn (question)

Now you try one from the book. Bruin Community Foundation already reports its expenses by function, on the face of its statement of activities. What else does it have to report? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Both views, in any one location
[left 42]
table What Bruin needs | Done?
- @f1 Expenses by function | @f1y Yes
- @f2 Expenses by nature | @f2n **No**
- @f3 Both, in one location | @f3n **No**
[right]
answers
- @ok An analysis by function and nature, in...
- @x1 Nothing, because only voluntary health... ;; The old rule
- @x2 A separate statement of functional expenses... ;; Only one of the three places
- @x3 Natural classes in place of the functional... ;; It needs both, not one or the other
```

[f1] Bruin has the function side already. [f1y] That's done. [f2] What's missing is the nature side: [f2n] salaries, rent, depreciation. [f3] And the two have to be shown together, [f3n] in one location. [ok] So it needs an analysis by function and nature, and a separate statement or the notes will do. Now the wrong answers. [x1] Nothing, because only voluntary health and welfare entities do this. That was the old rule. Now it's every not-for-profit. [x2] A separate statement is allowed, but it isn't required. Watch for the word must. [x3] And nature doesn't replace function. Bruin has to show both.

## Where to go next (outro)

That's how the statements differ. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, three letters arrive at a museum, each one offers $100,000, and only some of it is revenue. [date] See you there.
