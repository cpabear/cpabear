---
number: 15.1
title: How not-for-profit // statements differ
subtitle: The same accounting, with different questions
bear: books
voice: Boyd
spoken: shine
links: Not-for-Profit Accounting: the chapter, practice questions, and simulations
---

## No owners, and gifts with a tag (hook)

```screen
# A __@h1 not-for-profit__ __@h6 has no owners__
cards h=260
- @h2 ![animal-rescue] __@h2+0.1 Charities__
- @h3 ![painting] __@h3+0.1 Museums__
- @h4 ![university] __@h4+0.2 Private // colleges__
- @h5 ![hospital] __@h5+0.3 Many // hospitals__
--- @h7
# But it has __@h8* donors__
[left 40]
image street-collection 1:1 w=500
[right]
big @h7 A donor can say // __@h9* what the gift is for__
text @h10 "This is __@h10b=line only for the cats__."
--- @j0
# Think of its money as __@ti2 two jars__
buckets h=250
- @j1 ![jar-plain] __@j1+0.4 No tag__
  - @j2 Spend it on __@j2b* anything it does__
- @j3 ![jar-tagged] __@j3+0.9 A donor's tag__
  - @j4 Spend it only on __@j4b* what the tag says__
--- @w0
# The nonprofit behind Wikipedia __@ti3 has both__
logo wikipedia
stack max=329 What it had left, after what it owed: __@w0b $329 million__
- @w1 gray 326 __@w1b $326 million__ ;; Without donor restrictions
- @w2 green 3 __@w2b $3 million__ ;; With donor restrictions
text @w3 This is not called equity. It is __@w3b* net assets__.
small June 30, 2026, rounded, from the Wikimedia Foundation's audited financial statements
```

This video is about the financial statements of [h1] not-for-profits. That's [h2] charities, [h3] museums, [h4] private colleges, and [h5] many hospitals. Their statements look different from a company's, for two reasons. [h6] They have no owners. [h7] And much of their money comes from [h8] donors, who can say [h9] what a gift is for. [h10] One of them might say, this is [h10b] only for the cats. [j0] So think of [ti2] two jars. [j1] One has no tag. The charity can use that money for [j2] [j2b] anything it does. [j3] The other has a donor's tag tied to it. [j4] That money is only for [j4b] what the tag says. [w0] The nonprofit behind Wikipedia [ti3] has both. In June 2026, it had [w0b] $329 million left, after what it owed. [w1] Almost all of that, [w1b] $326 million, had no tag. [w2] The other [w2b] $3 million did. [w3] And it doesn't call the total equity. It's called [w3b] net assets. [title] In this video, we'll see [readers] who reads these statements, [names] what they're called, and [equity] what's different at the bottom. Then, [classes] who can tie a tag, [liquidity] whether a shelter can pay its staff, [activities gains] and where the year's results go. We'll end with [expenses] expenses, which get sorted twice.

## Who reads them, and what stays the same (readers)

```screen
# Other readers, and __@ti1 other questions__
buckets h=190
- @a1 ![shareholders] A business
  - @a2 __@a2b How much did it earn?__
- @a3 ![foundation-grant] A not-for-profit
  - @a4 What does it __@a4b have__?
  - @a5 What have donors __@a5b restricted__?
  - @a6 How much goes to __@a6b its mission__?
--- @s0
# Most of what you know __@ti2 still works__
[left 38]
image ledger 1:1 w=480
[right]
list plain
- @s2 GAAP from __@s2b the FASB__, the Financial // Accounting Standards Board
- @s5 Its own rules: mainly __@s5b Topic 958__
- @s3 The __@s3b* accrual basis__
- @s4 The same three kinds of __@s4b cash flows__
--- @g0
# First, ask __@ti3 who runs it__
buckets h=200
- @g1 ![hospital] A private hospital
  - @g1b Rules from __@g1c* the FASB__
- @g2 ![government] A county's hospital
  - @g2b Rules from __@g2c* the GASB__, // the Governmental Accounting // Standards Board
text @g3 The exam says __@g3b "nongovernmental, not-for-profit"__
```

Start with who's reading. [a1] A business belongs to its stockholders, and what they mostly want to know is [a2] [a2b] how much it earned. [a3] A not-for-profit's readers are its donors, its members, and its creditors, the people that it owes money to. They have [ti1] other questions. [a4] What does it [a4b] have? [a5] What have donors [a5b] restricted? [a6] And how much of its spending goes to [a6b] its mission? [s0] But if you know a business's statements, most of that [ti2] still works here. [s2] A private not-for-profit follows GAAP from [s2b] the FASB, [s5] and its own rules are mainly in [s5b] Topic 958. [s3] It uses the [s3b] accrual basis. [s4] And its [s4b] cash flows are still operating, investing, and financing. [g0] One thing to check first is [ti3] who runs it. [g1] A private, not-for-profit hospital [g1b] follows [g1c] the FASB. [g2] A hospital that the county runs [g2b] follows [g2c] the GASB, which writes the rules for governments. [g3] So when the exam says [g3b] nongovernmental, not-for-profit, it's telling you which rules to use.

## Four statements become three (names)

```screen
# Four statements __@ti1 become three__
svg h=640
<g data-at="biz"><text x="0" y="88" font-weight="500">Business</text></g>
<g data-at="b1"><picture name="report" x="420" y="150" width="150" height="150" /><text x="420" y="206" text-anchor="middle" hl="b1+0.2">Balance sheet</text></g>
<g data-at="b2"><picture name="report" x="780" y="150" width="150" height="150" /><text x="780" y="206" text-anchor="middle" hl="b2+0.2">Income</text><text x="780" y="252" text-anchor="middle">statement</text></g>
<g data-at="b3"><picture name="report" x="1100" y="150" width="150" height="150" /><text x="1100" y="206" text-anchor="middle" hl="b3+0.4">Stockholders'</text><text x="1100" y="252" text-anchor="middle">equity</text></g>
<g data-at="b4"><picture name="report" x="1440" y="150" width="150" height="150" /><text x="1440" y="206" text-anchor="middle" hl="b4+0.6">Cash flows</text></g>
<g data-at="nfp"><text x="0" y="470" font-weight="500">Not-for-</text><text x="0" y="516" font-weight="500">profit</text></g>
<g data-at="n1"><picture name="report" x="420" y="534" width="150" height="150" /><text x="420" y="588" text-anchor="middle" hl="n1b*">Financial position</text></g>
<g data-at="n2"><picture name="report" x="940" y="534" width="150" height="150" /><text x="940" y="588" text-anchor="middle" hl="n2b*">Activities</text></g>
<g data-at="n3"><picture name="report" x="1440" y="534" width="150" height="150" /><text x="1440" y="588" text-anchor="middle" hl="n3b">Cash flows</text></g>
--- @d0
# One statement __@ti2 does two jobs__
[left 38]
image report 1:1 w=440
[right]
big @d1 The statement of activities
list plain
- @d2 The year's __@d2b revenues and expenses__
- @d3 And the change in __@d3b* net assets__
text @d4 No stock, and no dividends: __@d4b nothing else to explain__
```

[biz] A business prepares four statements. [b1] The balance sheet, [b2] the income statement, [b3] the statement of stockholders' equity, [b4] and the statement of cash flows. [nfp] A not-for-profit prepares [ti1] three. [n1] The balance sheet is called the statement of [n1b] financial position. [n2] The next two become one, the statement of [n2b] activities. [n3] And the statement of [n3b] cash flows keeps its name. [d0] Why does one statement [ti2] do two jobs? [d1] [d2] It reports the year's [d2b] revenues and expenses, like an income statement. [d3] And it explains the change in [d3b] net assets, which a business does in its statement of equity. [d4] Nobody buys shares in a charity, or gets a dividend from it, so there's [d4b] nothing else to explain.

## Same top, different bottom (equity)

```screen
# Two places that __@ti1 take care of dogs__
cards h=260
- @k1 ![dog] __@k1b Kodiak Kennels Inc.__ ;; A business with stockholders
- @k2 ![animal-rescue] __@k2b Bear Haven__ ;; A shelter that nobody owns
text @k3 To keep it simple, both have __@k3b the same totals__
--- @top
# Net assets __@ti2 take the place of equity__
[left 48]
table Kodiak Kennels Inc. |
- @top Total assets | ((@top+0.5=black $400,000))
- @liab Total liabilities | 100,000
- @b1 Common stock | 120,000
- @b1b Retained earnings | 180,000
- @b2 (total) Total equity | ((@b2+0.6 $300,000))
[right]
table Bear Haven |
- @top Total assets | $400,000
- @liab Total liabilities | 100,000
- @n1 Without donor restrictions | ((@n1+0.4 235,000))
- @n2 With donor restrictions | ((@n2+0.4 65,000))
- @n3 (total) __@n3b* Total net assets__ | $300,000
--- @c0
# Net assets are __@ti3=yellow* not a pile of cash__
bridge h=400 $
- @c1 (start) Cash | ((@c1+0.3 90,000))
- @c2 Building, van, // and equipment | ((@c2+0.6 +310,000))
- @c3 What the // shelter owes | ((@c3+0.6 -100,000))
- @c4 (total) Net assets | ((@c4+0.6 300,000))
```

Now put two of them side by side. [k1] [k1b] Kodiak Kennels is a business. People pay it to look after their dogs. [k2] [k2b] Bear Haven is an animal shelter. It takes in [ti1] dogs that nobody wants. [k3] To keep it simple, both have [k3b] the same totals. [top] $400,000 of assets, [liab] and $100,000 of liabilities. The rest is where they part. [b1] The kennel shows where it came from. Stockholders put in $120,000, [b1b] and the business kept $180,000 of what it earned. [b2] That's $300,000 of equity. The shelter has no stockholders, so it shows the tags. [n1] $235,000 has no donor restrictions, [n2] and $65,000 does. That's a gift for a new cat wing. [n3] Together, they're [n3b] total net assets, and they [ti2] take the place of equity. [c0] Just don't read that as [ti3] a pile of cash. [c1] The shelter has $90,000 in the bank. [c2] It also has a building, a van, and equipment, for $310,000. [c3] Take away the $100,000 that it owes, [c4] and there's your $300,000.

## Only a donor can tie a tag (classes)

```screen
# There are __@ti1 only two classes__
buckets h=210
- @wo ![jar-plain] __@wob* Without donor restrictions__
  - @un __@unb Undesignated__
  - @bd __@bdb Board-designated__
- @wi ![jar-tagged] __@wib* With donor restrictions__
  - @pt For __@ptb a purpose, or a time__
  - @pe Kept __@peb forever__
--- @e0
# Some gifts are __@ti2 kept forever__
[left 38]
image coin-sprout 1:1 w=460
[right]
big @e1 A perpetual gift: __@e1b* an endowment__
list plain
- @e2 Keep __@e2b the gift itself__
- @e3 Spend only __@e3b what it earns__
--- @v0
# The board's __@nt note__ __@ti3 can come off__
[left 38]
image jar-note 1:1 w=480
[right]
big @v1 The board sets aside __@v1b $20,000__ // for a new van
list plain
- @v2 It can __@v2b change its mind__ at any time
- @v3 So the money stays // __@v3b=yellow* without donor restrictions__
--- @q0
# Did a donor say it, __@ti4 or did the board__?
table | Donor restrictions?
- @q1 A gift for __@q1b next year's vet care__ | @a1! __@a1+0.2 With__
- @q2 A gift to __@q2b invest and never spend__ | @a2! __@a2+0.2 With__
- @q3 Money that __@q3b the board__ saves for ten years | @a3! __@a3+0.2=yellow Without__
--- @r0
# Two real ones, and __@ti5 two different mixes__
logo wikipedia | @r2 american-heart-association
stack max=100 The nonprofit behind Wikipedia
- @r1 gray 99 99% ;; Without donor restrictions
- @r1 green 1 __@r1b 1%__ ;; With
stack max=100 American Heart Association
- @r2 gray 43 43% ;; Without
- @r2 green 57 __@r2b* 57%__ ;; __@r3 With donor restrictions__
small Our percentages, from the net assets in their audited statements of June 30, 2026
```

There are [ti1] only two classes. [wo] Net assets [wob] without donor restrictions, [wi] and [wib] with them. [un] In the first jar, most of the money is just [unb] undesignated. [bd] But some of it can be [bdb] board-designated. We'll come back to that. [pt] In the other jar, a donor's tag can name [ptb] a purpose or a time, such as vet care next year. [pe] Or it can say to keep the gift [peb] forever. [e0] [ti2] That one is [e1] called [e1b] an endowment. [e2] The shelter keeps [e2b] the gift itself, [e3] and spends only [e3b] what it earns. [v0] Now, back to the board. Say that it votes [v1] to set aside [v1b] $20,000 for a new van. That's [nt] a note on the jar, and not a tag, because the board [ti3] can take it off. [v2] It can [v2b] change its mind at any time. [v3] So the money stays [v3b] without donor restrictions, however formal the vote was. [q0] Ask who said it: [ti4] a donor, or the board? [q1] A gift for [q1b] next year's vet care. [a1] A donor said so: with. [q2] A gift to [q2b] invest and never spend. [a2] With. [q3] Money that [q3b] the board wants to save for ten years. [a3] Without. The board isn't a donor. [r0] And [ti5] the mix can be anything. [r1] For the nonprofit behind Wikipedia, only [r1b] 1% has a donor's tag. [r2] For the American Heart Association, it's more than half, [r2b] 57%. So more than half of what it has can only be used [r3] the way that its donors said.

## Can the shelter make payroll? (liquidity)

```screen
# Friday is __@ti1 payday__
[left 40]
image payday-jars 1:1 w=520
[right]
big @p1 Cash in the bank: __@p1b $90,000__
list plain
- @p2 Friday's payroll: __@p2b $40,000__
- @p3 The gift for __@p3c the cat wing__: __@p3b $65,000__
--- @s0
# Not with __@ti2 what it can use__
stack max=90000 Cash in the bank
- @s1 green 25000 __@s1b $25,000__ ;; For anything
- @s2 gray 65000 $65,000 ;; __@s2b Only for the cat wing__
stack max=90000 Friday's payroll
- @s3 dark 40000 __@s3b $40,000__
--- @n0
# So there is __@ti3 a note about liquidity__
[left 50]
doc Bear Haven ;; Note 2: Liquidity
- @n1 Cash | $90,000
- @n2 Restricted for the cat wing | (65,000)
- @n3 (hl@n3b) Available within one year | $25,000
[right]
list plain
- @n4 __@n4b* The numbers:__ what it can use // for its general spending // within a year
- @n5 __@n5b* The words:__ how it manages // its cash __@n5c to pay its bills__
```

So here's a question for the shelter. [p1] It has [p1b] $90,000 in the bank. [p2] [ti1] Friday is payday, and that takes [p2b] $40,000. Can it pay everyone? [p3] Well, [p3b] $65,000 of that cash has a donor's tag on it, for [p3c] the cat wing. [s0] [s2] Take that out, because it's [s2b] only for the cats. [s1] That leaves [s1b] $25,000 for everything else, [s3] and payroll is [s3b] $40,000. So no, [ti2] not with what it can use today. [n0] The statement of financial position doesn't say that by itself. So a not-for-profit adds [ti3] a note about its liquidity, which means how easily it can pay its bills. [n1] It starts with the cash, [n2] takes out what donors have tied up, [n3] and shows what's [n3b] available within one year. [n4] Those are [n4b] the numbers. [n5] The note also needs [n5b] the words: how the shelter manages its cash, [n5c] so that the bills get paid.

## The bottom line has a new name (activities)

```screen
# The bottom line has __@ti5 a new name__
cards h=270
- @i1 ![report] An income statement ;; ends with __@i1b=line net income__
- @i2 ![report] A statement of activities ;; ends with __@i2b* the change in net assets__
--- @col
# Each jar gets __@ti1 a column__
table Bear Haven, Year 1 | Without donor // restrictions | With donor // restrictions | Total
- @r1 Contributions | ((@r1b $300,000)) | @r1c ((@r1c+0.6 $65,000)) | @r1c $365,000
- @r2 Adoption fees | ((@r2b 90,000)) | | 90,000
- @ex Expenses | ((@exb=black (370,000))) | | (370,000)
- @ch (total) __@chb* Change in net assets__ | $20,000 | @ch2 $65,000 | @ch3 $85,000
--- @mt
# The two statements __@ti4 have to meet__
bridge h=420 $
- @bg (start) January 1 | 215,000
- @mv Change in // net assets | ((@mv+0.6 +85,000))
- @en (total) December 31 | ((@en+0.6 300,000))
text @en2 The __@en3 statement of financial position__ says __@en2b* the same $300,000__
--- @t0
# One day, __@ti2 the tag comes off__
svg h=540
<picture name="jar-tagged" x="230" y="340" width="330" height="330" />
<road y="200" from="430" to="1150" around="790" data-at="t2" class="green" />
<picture name="cat-wing" x="790" y="340" width="330" height="330" data-at="t1" />
<picture name="jar-plain" x="1350" y="340" width="330" height="330" />
<text x="230" y="410" text-anchor="middle" hl="t0b">With donor</text><text x="230" y="458" text-anchor="middle">restrictions</text><text class="ax" x="230" y="510" text-anchor="middle">$65,000</text>
<g data-at="t1"><text x="790" y="410" text-anchor="middle" hl="t1b">The cat wing opens</text></g>
<text x="1350" y="410" text-anchor="middle" hl="t2b">Without donor</text><text x="1350" y="458" text-anchor="middle">restrictions</text><text class="ax" x="1350" y="510" text-anchor="middle" data-at="t2">$65,000</text>
```

Now for the year's results. [i1] An income statement ends with [i1b] net income. [i2] A statement of activities ends with [i2b] [ti5] the change in net assets. [col] It has [ti1] a column for each jar. [r1] Gifts with no tag were [r1b] $300,000, [r1c] and the cat wing gift goes in the second column. [r2] People who adopt a pet pay a fee, and that goes [r2b] in the first. [ex] The expenses go [exb] in the first column, too, always. [ch] So at the bottom, [chb] the net assets went up by $20,000 without restrictions, [ch2] and by $65,000 with them. [ch3] That's $85,000 in all. [mt] [bg] The shelter began the year with $215,000 of net assets. [mv] Add the $85,000, [en] and it ends with $300,000. [en2] That's [en2b] the same $300,000 we saw on its [en3] statement of financial position. The two statements [ti4] have to meet there. [t0] That $65,000 stays [t0b] in the second jar for now. [t1] But when [t1b] the cat wing opens, [ti2] the tag comes off. [t2] The amount moves to [t2b] the first jar. We'll see more of that in the next video.

## A gain with nowhere to wait (gains)

```screen
# A bond goes up, and __@ti1 nobody sells it__
[left 34]
image bond 1:1 w=440
[right]
stack max=55000 Bought for
- @o0 gray 50000 $50,000
stack max=55000 Worth on December 31
- @oa gray 50000 $50,000
- @oa green 5000 __@oa+0.5 $5,000__ ;; Gain
--- @ow
# Where does __@ti2 the gain__ go?
buckets h=200
- @o1 ![dog] Kodiak Kennels Inc.
  - @o1b If it is __@o1c "available for sale"__: // __@o2b other comprehensive income__
- @o3 ![animal-rescue] Bear Haven
  - @o4 Its __@o4b* statement of activities__
text @o5 A not-for-profit has __@o5b=yellow* no other comprehensive income__
```

A company's statements have one line that's missing here. [o0] Say that you buy a bond for $50,000. [oa] By December 31, it's worth $5,000 more, but [ti1] nobody has sold it. [ow] Where does [ti2] that gain go? [o1] Say that the kennel owns it, [o1b] and puts it in the class called [o1c] available for sale. Then the gain stays out of net income, and waits in [o2b] other comprehensive income. [o3] If the shelter owns it, there's nowhere to wait. [o5] A not-for-profit has [o5b] no other comprehensive income. [o4] So the gain goes right into the [o4b] statement of activities, whether the bond is sold or not.

## Every expense, sorted twice (expenses)

```screen
# Each expense gets __@ti1 two labels__
table | What kind of cost? | What was it for?
- @x1 The vet's pay | __@x1b Salaries__ | @x1c __@x1c+0.2 Caring for animals__
- @x2 The bookkeeper's pay | @x2b Salaries | @x2c __@x2c+0.2 Running the office__
- @x3 Stamps for letters // that ask for gifts | @x3b Postage | @x3c __@x3c+0.2 Raising money__
- @x4 (total) The name for it | @x4b __@x4c* Nature__ | @x5 __@x5b* Function__
--- @f0
# Function has __@ti2 three groups__
cards h=220
- @f1 ![animal-rescue] __@f1b* Program services__ ;; The mission itself
- @f2 ![preparer] __@f2b* Management // and general__ ;; Running the place
- @f3 ![postbox] __@f3b* Fundraising__ ;; Asking for money
--- @l0
# Show both together, __@ti3 in one place__
cards h=200
- @l1 ![report] __@l1b On the statement // of activities__
- @l2 ![two-forms] __@l2b On a statement // of its own__ ;; A statement of // functional expenses
- @l3 ![notes] __@l3b In the notes__
text @l4 The rule is for __@l4b* every not-for-profit__, not only __@l4c=yellow health and welfare charities__
```

The last difference is in the expenses. Each one gets [ti1] two labels. [x1] Take the vet's pay. What kind of cost is it? [x1b] Salaries. [x1c] What was it for? Caring for animals. [x2] The bookkeeper's pay is [x2b] a salary, too, [x2c] but it's for running the office. [x3] And stamps for letters that ask for gifts? [x3b] That's postage, [x3c] for raising money. [x4] The kind of cost is called [x4b] its [x4c] nature. [x5] What it was for is [x5b] its function. [f0] Function has [ti2] three groups. [f1] [f1b] Program services are the mission itself, such as caring for the animals. [f2] [f2b] Management and general keeps the place running. [f3] And [f3b] fundraising asks for the money. [l0] A not-for-profit has to show both labels together, [ti3] in one place, and it can choose which. [l1] [l1b] On the statement of activities, [l2] [l2b] on a separate statement, [l3] [l3b] or in the notes. [l4] That's the rule for [l4b] every not-for-profit. An older rule covered only [l4c] health and welfare charities, so don't let an answer tell you that.

## Side by side (recap)

```screen
# From a business to a not-for-profit
recap
- @z1 :files: Four statements | @z1b __@z1c* Three__
- @z2 :scale: Equity | @z2b __@z2c* Net assets__, in two classes
- @z3 :tag: A restriction | @z3b Only __@z3c* a donor__ can make one
- @z4 :chart-column: Net income | @z4b __@z4c* Change in net assets__
- @z5 :trending-up: Unrealized gains | @z5b The __@z5c* statement of activities__
- @z6 :receipt: Expenses | @z6b By __@z6c* function and nature__, together
```

Let's put it side by side. [z1] Four statements [z1b] become [z1c] three. [z2] Equity becomes [z2b] [z2c] net assets, in two classes. [z3] And for a restriction, [z3b] it takes [z3c] a donor. The board can't make one. [z4] Net income becomes [z4b] the [z4c] change in net assets. [z5] Unrealized gains and losses [z5b] go right in the [z5c] statement of activities. [z6] And every expense is shown [z6b] by [z6c] function and nature, together.

## Where to go next (outro)

[links] So when you meet one of these statements, look for the tags first. [next] In the next video, three gifts of $100,000 reach a children's museum, and only some of it is revenue this year. [date] Rest your eyes for a minute first.
