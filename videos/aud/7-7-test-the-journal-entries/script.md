---
number: 7.7
title: Simulation: test // the journal entries
subtitle: A year of entries, and seven that the software flagged
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## An entry made by hand (hook)

```screen
# In every audit, you __@ti1 test the journal entries__
[left 38]
image typing 1:1 w=490
[right]
big @mgr Managers can go around // __@mgr2 the controls__
text @hand And an entry made by hand // is __@hand2* an easy way to do it__
--- @co
# Interface was __@ti2=yellow 2 cents short__
logo interface
[left 38]
image carpet-tiles 1:1 w=480
[right]
table Its quarter, in October 2015 | Cents a share
- @c1 What analysts expected | 31
- @c2 The first draft | __@c2b=yellow 29__
- @c3 After __@c4 the entries by hand__ | __@c3b* 31__
small @co SEC, order against Interface, Inc., // September 28, 2020
--- @q
# What was behind __@ti3 entries like those__?
logo interface
big @q "...manual adjustments with __@q1=line nothing more__ // __@q2=line than an email or oral directive__"
small @q SEC, order against Interface, Inc., September 28, 2020
text @find These are the entries that __@find2* an auditor wants to find__
```

In every audit, you [ti1] test the journal entries, even when nothing looks wrong. Why? [mgr] Because managers can go around [mgr2] the controls. [hand] And an entry that somebody makes by hand is [hand2] an easy way to do it. [co] Take Interface, which makes carpet tiles. [c1] In October 2015, analysts expected 31 cents a share, [c2] and the first draft came in [ti2] [c2b] 2 cents short. [c3] The SEC found that a manager told the staff to find about $740,000 more, and that they [c4] made entries by hand until the quarter [c3b] came out at 31. [q] So what was behind [ti3] entries like those? The SEC found that the staff regularly made them with [q1] nothing more [q2] than an email, or somebody's word. [find] Those are the entries that [find2] an auditor wants to find. [title] In this video, we'll do that in a simulation. We'll see [view] what's on the screen, and [plan] what's normal at this company. We'll check that we've got every entry, [sales] first for sales, [accrued] and then for a liability, and decide [next] what to do when we don't. Then we'll use [dates] two dates [four] and a few other clues to pick the entries to test. And at the end, we'll see [lean] which way they all go.

## What is on the screen (view)

```screen
# The audit of __@ti1 Ashgrove Kitchenware Inc.__
[left 38]
image cookware 1:1 w=490
[right]
big @ash It makes and sells __@ash2 pots and pans__
list plain
- @yr Its year ended on __@yr2 December 31, Year 2__
- @feb It is now __@feb2 February, Year 3__
- @job The software flagged __@job2* seven entries__
--- @shot
# There are __@ti2 three exhibits__ and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,231,936,1400 ;; 2
- @cells box 1142,1243,600,174 ;; 3
[right]
list numbers
- @exh Three exhibits
- @open The email: // __@open2 what is normal__
- @cells Part 1: is the file // __@cells2 complete__?
text @pt Part 2, below: // __@pt2* judge all seven__
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

We're on the audit of [ti1] Ashgrove Kitchenware. [ash] It makes [ash2] pots and pans. [yr] Its year ended on [yr2] December 31, [feb] and now it's [feb2] February. [job] Our firm's software has read every entry from that year, and from this January, and flagged [job2] seven of them. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] You get [ti2] three exhibits: an email from your senior, a roll-forward, and the list of flagged entries. [open] The email is open here, and it tells you [open2] what's normal at Ashgrove. [cells] In part 1, you check if the file of entries is [cells2] complete. [pt] And in part 2, you [pt2] judge all seven entries.

## Read the email first (plan)

```screen
# Who posts entries __@ti1 at Ashgrove__?
cards h=270
- @w1 ![clerk] __@w1b Ortiz and Lindqvist__ ;; Entries made by hand
- @w2 ![servers] __@w2b The system__ ;; Routine entries
- @w3 ![boss] __@w3b=yellow* The CFO__ ;; Has the right, but ;; didn't use it before
small @w3 CFO: chief financial officer
--- @facts
# The email gives you __@ti2 four more facts__
table What it says | <So watch for
- @f1 The books closed on __@f1b January 14__ | <@g1 Year 2 entries __@g1b* after that__
- @f2 Suspense had __@f2b three entries__ all year | <@g2 __@g2b* Any entry__ that uses it
- @f3 The CFO's bonus depends on __@f3b income__ | <@g3 Entries that __@g3b* raise income__
- @f4 Performance materiality is __@f4b $150,000__ | <@g4 A number that __@g4b=yellow* will tempt you__
```

Start with the email, because you can't see what's strange until you know what's normal. Who posts entries [ti1] here? [w1] Two people make entries by hand, [w1b] Ortiz and Lindqvist. [w2] [w2b] The system posts the routine ones. [w3] And [w3b] the {CFO|C F O} has the right to post, but didn't use it in earlier years. [facts] There are [ti2] four more facts. [f1] Ashgrove closed its books on [f1b] January 14, [g1] so nothing should go into Year 2 [g1b] after that. [f2] An account called suspense had only [f2b] three entries all year, [g2] so [g2b] any entry that uses it is odd. [f3] The {CFO|C F O} gets a bonus that depends on [f3b] operating income, [g3] so watch for entries that [g3b] raise it. [f4] And performance materiality is [f4b] $150,000. [g4] Remember that one, because it [g4b] will tempt you.

## Is the file complete? (sales)

```screen
# First, do you have __@ti1 every entry__?
[left 38]
image hidden-page 1:1 w=490
[right]
big @hide The easiest way to hide an entry: // __@hide2=yellow leave it out of the file__
text @rf So you do __@rf2* a roll-forward__, // one account at a time
--- @cash
# Cash: the file and the ledger __@ti2 agree__
table Cash, a debit account |
- @k1 December 31, Year 1, __@k1b audited__ | $412,600
- @k2 Add the __@k2b debits__ in the file | + 9,846,250
- @k3 Subtract the __@k3b credits__ in the file | - 9,903,850
- (total) @k4 What the file says | __@k4b $355,000__
- @k5 The trial balance | __@k5b* $355,000__
--- @sls
# Sales: now __@ti3 the credits add__
[left 56]
tacct Sales revenue, from the file
- @b0 right Beginning | 0
- @b1 right Credits | 9,212,400
- @b2 left Debits | 133,400
- @b3 right (total) Ending | 9,079,000
[right]
table tight Sales |
- @t1 Trial balance | __@t1b $9,464,000__
- @t2 From the file | __@t2b 9,079,000__
- (total) @t3 Answer 1 | ((@t3b $385,000))
```

Before you test any entries, do you have [ti1] all of them? [hide] The easiest way to hide an entry is to [hide2] leave it out of the file. [rf] So you do [rf2] a roll-forward. [cash] Start with last year's ending balance, which was [k1] [k1b] audited. For cash, that's $412,600. [k2] Add [k2b] the debits in the file, [k3] and subtract [k3b] the credits. [k4] You get [k4b] $355,000. [k5] And the trial balance says [k5b] the same, so [ti2] cash agrees. [sls] Now do it for sales. Sales is a credit account, so this time [ti3] the credits add. [b0] It starts the year at zero. [b1] Add the credits, [b2] subtract the debits, [b3] and the file gets you to $9,079,000. [t1] But the trial balance says [t1b] $9,464,000. [t2] So the ledger has more in sales than [t2b] the file does, [t3] and the difference is [t3b] $385,000. That's the first answer.

## The same check for a liability (accrued)

```screen
# Accrued liabilities: __@ti1 owed, but not billed yet__
[left 38]
image delivery-truck 1:1 w=490
[right]
big @a0 In December, a truck delivers // for Ashgrove
list plain
- @a1 The bill __@a1b hasn't come__
- @a2 Ashgrove __@a2b already owes it__
- @a3 It is a credit account, // and it __@a3b* doesn't start at zero__
--- @both
# Add the credits, and __@ti2 subtract the debits__
table Accrued liabilities, a credit account |
- @d1 December 31, Year 1, audited | $286,500
- @d2 Add the __@d2b credits__ in the file | + 1,151,200
- @d3 Subtract the __@d3b debits__ in the file | - 1,097,700
- (total) @d4 What the file says | __@d4b 340,000__
- @d5 The trial balance | 354,000
- (total) @d6 Answer 2 | ((@d6b $14,000))
--- @trap
# The trap: doing it __@ti4=yellow the same way as cash__
table | A credit account | Like cash
- @x2 The credits | __@x2a add__ | __@x2b=yellow subtract__
- @x3 The debits | __@x3a subtract__ | __@x3b=yellow add__
- (total) @x6 The difference | $14,000 | __@x6b=yellow* $121,000__
text @x7 So ask first: __@x7b* which side is the account on__?
```

Next is accrued liabilities, which is what Ashgrove [ti1] owes, but hasn't been billed for yet. [a0] Say that a truck makes deliveries for it in December, [a1] and the bill [a1b] hasn't come. [a2] Ashgrove [a2b] already owes that money. [a3] It's a credit account, too, but it [a3b] doesn't start at zero. [both] [d1] It starts at $286,500. [d2] So add [d2b] the credits, [d3] [ti2] subtract [d3b] the debits, [d4] and you get [d4b] $340,000. [d5] The trial balance says $354,000, [d6] so it's off by [d6b] $14,000. [trap] Now, here's how people get this one wrong. The exhibit has cash first, and they do this account [ti4] the same way. [x2] So the credits, which should be [x2a] added, are [x2b] subtracted. [x3] And the debits, which should be [x3a] subtracted, are [x3b] added. [x6] That gives you a difference of [x6b] $121,000, which doesn't mean anything. [x7] So before you add anything up, ask [x7b] which side the account is on.

## Can you go ahead anyway? (next)

```screen
# Three reasons to go ahead, and __@ti1=yellow none of them work__
table "Go ahead, because..." | <But
- @r1 Cash agrees | <@v1 Two other accounts __@v1b don't__
- @r2 They are just two misstatements | <@v2 You haven't found __@v2b an error yet__
- @r3 $14,000 is below $150,000 | <@v3 It is only __@v3b* what is left over__
--- @left
# How can $14,000 __@ti2=yellow hide $500,000__?
stack max=514000 Say that the file is missing credits of __@l1 $514,000__
- @l1 gray 514000
stack max=514000 And that it is missing debits of __@l2 $500,000__
- @l2 gray 500000
text @l3 All you see is the difference, ((@l3b $14,000))
text @l4 The one that matters __@l4b=yellow* could be in there__
--- @ans
# So find out why, __@ti3 in both accounts__
[left 38]
image phonecall 1:1 w=480
[right]
list plain
- @n1 Ask who made the file: // did it __@n1b leave out part of the ledger__?
- @n2 Get a new file, // and __@n2b roll it forward again__
text @n3 Answer 3: resolve both differences // __@n3b* before you select entries__
```

So can you go ahead, and pick entries anyway? Here are three reasons to do that, and [ti1] none of them work. [r1] Cash agrees. [v1] Yes, but two other accounts [v1b] don't. [r2] Then could you write them both up as misstatements? [v2] No. You haven't found [v2b] an error. You only know that the file and the ledger don't match. [r3] And here's the tempting one. $14,000 is far below performance materiality. [v3] But that's only [v3b] what's left over. [left] Say that the file is missing [l1] credits of $514,000, [l2] and debits of $500,000. [l3] All that you'd see is [l3b] $14,000, with [ti2] $500,000 or more behind it on each side. [l4] And the entry that matters [l4b] could be in there. [ans] So you find out why, [ti3] in both accounts. [n1] Did the file [n1b] leave out part of the ledger? [n2] Then get a new one, [n2b] and roll it forward again. [n3] The third answer is to resolve both differences [n3b] before you select any entries.

## Every entry has two dates (dates)

```screen
# Part 2: the __@ti1 seven entries__
table tight Entry | <Dated | <Posted | <By | <What it is about | Amount
- @s1 0942 | <Aug. 31 | <Sept. 2 | <Lindqvist | <Suspense | $58,914
- @s1+0.2 1180 | <June 30 | <June 30 | <Ortiz | <Sales | 150,000
- @s1+0.4 2266 | <Nov. 14 | <Nov. 14 | <CFO | <Inventory | 46,815
- @s1+0.6 2390 | <Dec. 31 | <Dec. 31 | <System | <Depreciation | 61,277
- @s1+0.8 (hl@s5) 2417 | <Dec. 31 | <Jan. 19 | <Ortiz | <Freight | 37,940
- @s1+1 (hl@s5+0.3) 2501 | <Dec. 31 | <Jan. 22 | <Lindqvist | <Sales | 84,600
- @s1+1.2 (hl@s5+0.6) 3005 | <Jan. 6 | <Jan. 20 | <Ortiz | <Rent | 22,000
--- @two
# Each entry has __@ti2 two dates__
[left 38]
image books-close 1:1 w=480
[right]
doc Entry 2501 ;; Ashgrove Kitchenware Inc.
- @p1 Posting date | __@p1b January 22, Year 3__
- @p2 Effective date | __@p2b December 31, Year 2__
list plain
- @p3 Posting date: __@p3b the day it goes in__
- @p4 Effective date: __@p4b* the year it counts in__
--- @line
# Posted late, but __@ti3=yellow dated in Year 2__
svg h=470
<text x="430" y="32" text-anchor="middle" class="ax">December 31</text>
<path d="M430 56V376" stroke="var(--line)" stroke-width="4" />
<text x="800" y="32" text-anchor="middle" class="ax">Books closed</text>
<path d="M800 56V376" stroke="var(--line)" stroke-width="4" />
<g data-at="a1"><text x="0" y="149" font-weight="500">2417</text><text x="120" y="149">Freight</text></g>
<path data-at="a2" data-fx="draw" data-d="0.7" d="M919 136H446" stroke="var(--quiet)" stroke-width="4" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<circle data-at="a1+0.4" data-fx="fade" data-hide="1" cx="932" cy="136" r="13" fill="none" stroke="var(--text)" stroke-width="6" />
<circle data-at="a2+0.6" data-fx="fade" data-hide="1" cx="430" cy="136" r="16" fill="var(--green)" />
<text data-at="a1+0.4" data-fx="fade" data-hide="1" x="932" y="196" text-anchor="middle" class="ax">January 19</text>
<text data-at="a3" data-hide="1" data-fx="fade" x="1200" y="128" font-weight="500" hl="a3+0.3*">Select it</text><text data-at="a3" data-hide="1" data-fx="fade" x="1200" y="180" class="ax">It changes Year 2</text>
<g data-at="b1"><text x="0" y="309" font-weight="500">2501</text><text x="120" y="309">Sales</text></g>
<path data-at="b2" data-fx="draw" data-d="0.7" d="M999 296H446" stroke="var(--quiet)" stroke-width="4" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<circle data-at="b1+0.4" data-fx="fade" data-hide="1" cx="1012" cy="296" r="13" fill="none" stroke="var(--text)" stroke-width="6" />
<circle data-at="b2+0.6" data-fx="fade" data-hide="1" cx="430" cy="296" r="16" fill="var(--green)" />
<text data-at="b1+0.4" data-fx="fade" data-hide="1" x="1012" y="356" text-anchor="middle" class="ax">January 22</text>
<text data-at="b3" data-hide="1" data-fx="fade" x="1200" y="288" font-weight="500" hl="b3+0.3*">Select it</text><text data-at="b3" data-hide="1" data-fx="fade" x="1200" y="340" class="ax">It changes Year 2</text>
<circle cx="446" cy="442" r="16" fill="var(--green)" />
<text x="480" y="455">Effective date</text>
<circle cx="816" cy="442" r="13" fill="none" stroke="var(--text)" stroke-width="6" />
<text x="848" y="455">Posting date</text>
--- @rent
# Posted late, and __@ti4 dated in Year 3__
[left 38]
image warehouse 1:1 w=490
[right]
doc Entry 3005 ;; "January rent, warehouse"
- @c1 Posting date | __@c1b January 20, Year 3__
- @c2 Effective date | __@c2b January 6, Year 3__
text @c3 Leave it: // __@c3b* it isn't in the year you're auditing__
```

Now part 2. [s1] Here are [ti1] the seven entries. Let's start with [s5] the last three, because they were posted after the books were closed. [two] Every entry has [ti2] two dates. [p1] Entry {2501|twenty-five oh one} has a posting date of [p1b] January 22. [p3] That's [p3b] the day that it goes in. [p2] But its effective date is [p2b] December 31, [p4] and that's the date that decides [p4b] which year it counts in. [line] Let's look at both dates. [a1] {2417|Twenty-four seventeen} takes back a freight bill that Ashgrove had accrued. It was posted on January 19, [a2] but it's [ti3] dated December 31. [a3] It changes last year, after last year was closed, so you select it. [b1] {2501|Twenty-five oh one} adds a sale of $84,600. It was posted on January 22, [b2] and it's also dated December 31. [b3] Select it. [rent] [c1] {3005|Thirty oh five} was posted on [c1b] January 20, so the software flagged it for the same reason. [c2] But it's dated [c2b] January 6. It's the rent for January, so [ti4] it belongs to Year 3. [c3] That [c3b] isn't the year that you're auditing, so you leave it.

## Which account, how much, and who? (four)

```screen
# __@ti1 Which account__ does it use?
[left 38]
image shrug 1:1 w=490
[right]
journal Entry 0942
- @e1 Dr __@e1b=yellow Suspense__ | 58,914
- @e1+0.2 Cr Cost of goods sold | 58,914
text @e0 A place for amounts that nobody knows // __@e0b where to put yet__
text @e2 Select it: // __@e2b* an account that is seldom used__
--- @amt1
# __@ti5 How much__ is it for?
doc Entry 1180 ;; Ashgrove Kitchenware Inc.
- @e3 Debit | Accounts receivable
- @e3+0.2 Credit | Sales revenue
- @e3+0.4 Amount | __@e3b=yellow $150,000__
- @e3+0.6 Description | __@e3c=yellow (none)__
text @e4 Select it: __@e4b* a round amount with no description__
--- @who
# __@ti2 Who__ posted it?
[left 38]
image chief-types 1:1 w=490
[right]
journal Entry 2266
- @h1 Dr Inventory | 46,815
- @h1+0.2 Cr Cost of goods sold | 46,815
list
- (v@h2) @h2 "Inventory __@h2b costing correction__"
- (x@h3) @h3 It was posted by __@h3b=yellow the CFO__
text @h4 Select it: somebody who // __@h4b* doesn't normally post entries__
--- @sys
# Big, and on the last day, but __@ti3 routine__
[left 38]
image servers 1:1 w=460
[right]
journal Entry 2390
- @m1 Dr Depreciation expense | 61,277
- @m1+0.2 Cr Accumulated depreciation | 61,277
list
- (!) @big Over $50,000, on __@big2 December 31__
- (v@m2) @m2 The system posts it __@m2b every month__
text @m3 Leave it: __@m3b* a routine entry from the system__
--- @all7
# Part 2: __@ti6 five to test__, and two to leave
table Entry | <Answer | <The reason
- @u1 0942 | <Select | <__@u1b A seldom-used account__
- @u2 1180 | <Select | <__@u2b A round amount__, and no description
- @u3 2266 | <Select | <__@u3b Somebody who doesn't normally post__
- @u4 2417, 2501 | <Select | <Posted after the close, __@u4b dated in Year 2__
- @u5 2390 | <Leave | <__@u5b Routine__, from the system
- @u6 3005 | <Leave | <__@u6b Dated in Year 3__
```

For the other four, the right reason matters as much as the right answer. So first, ask [ti1] which account it is. [e1] Entry {0942|oh nine forty-two} moves $58,914 out of cost of goods sold and into [e1b] suspense. [e0] That's a place for amounts that nobody knows [e0b] where to put yet. [e2] Select it, because it's [e2b] an account that's seldom used. [amt1] Next, ask [ti5] how much. [e3] {1180|Eleven eighty} is a sale for exactly [e3b] $150,000, and [e3c] nobody wrote down why. [e4] So select it, because it's [e4b] a round amount with no description. [who] [h1] {2266|Twenty-two sixty-six} takes $46,815 out of cost of goods sold. [h2] It has [h2b] a description, and it isn't round. But [ti2] who posted it? [h3] It was [h3b] the {CFO|C F O}. [h4] So select it, because that's somebody who [h4b] doesn't normally post entries. [sys] [m1] And {2390|twenty-three ninety} is $61,277 of depreciation. [big] It was flagged because it's big, and because it was posted on [big2] December 31. [m2] But the system posts depreciation [m2b] every month, so it's [ti3] routine. [m3] You [m3b] leave it. [all7] So that's part 2, with [ti6] five to test. [u1] One uses [u1b] a strange account, [u2] one is [u2b] a round amount, [u3] one came from [u3b] somebody who doesn't normally post, [u4] and two were posted late, but [u4b] dated in Year 2. [u5] And you leave [u5b] the routine one, [u6] and the one that [u6b] belongs to Year 3.

## Which way do they go? (lean)

```screen
# All five of them __@ti1=yellow raise income__
stack max=378269 The five entries you selected: __@sum $378,269__
- @i1 gray 58914 $58,914 ;; 0942
- @i2 gray 150000 $150,000 ;; 1180
- @i3 gray 46815 $46,815 ;; 2266
- @i4 gray 37940 $37,940 ;; 2417
- @i5 gray 84600 $84,600 ;; 2501
text @way Each one raises sales, or __@way2=yellow* lowers a cost__
--- @bon
# Does that __@ti3 prove anything__?
[left 38]
image boss 1:1 w=490
[right]
big @bon1 The CFO's bonus depends on // __@bon2=yellow operating income__
list
- (x@mis) @mis It is not proof, // or __@mis2 a misstatement yet__
- (v@amt) @amt It is __@amt2* what you have to look into__
--- @take
# So __@ti2 get the support__, one entry at a time
[left 38]
image late-parcel 1:1 w=480
[right]
big @take For entry 2501, the sale posted late:
list
- (?) @z1 The order: __@z1b did a customer want it__?
- (?) @z2 The shipping papers: // did it leave __@z2b* by December 31__?
- (?) @z3 The approval: __@z3b why so late__?
```

That's every answer in the simulation, but look at the five that you selected. [i1] This one raises income. [i2] So does this one, [i3] and this one, [i4] and this one, [i5] and this one. Together, that's [sum] $378,269, and [ti1] all of it raises income. [way] Each one adds to sales, or [way2] lowers a cost. [bon] [bon1] And the {CFO|C F O} has a bonus that depends on [bon2] operating income. Does that [ti3] prove anything? No. [mis] You haven't even found [mis2] a misstatement yet. [amt] It's only [amt2] what you have to look into. [take] So for each entry, you [ti2] get the support. Take the sale that was posted late. [z1] [z1b] Did a customer order it? [z2] Did it ship [z2b] by December 31? [z3] And who approved it, and [z3b] why was it so late? If it really left in December, it could just be late paperwork.

## What to do every time (recap)

```screen
# How to test __@ti1 journal entries__
recap
- @k1 :list-checks: Complete? | __@y1* Roll each account forward__ first
- @k2 :scale: Which side? | For a credit account, __@y2* the credits add__
- @k3 :circle-help: A difference? | Find out why, __@y3* even if it is small__
- @k4 :calendar-days: Two dates | Posted after the close, __@y4* dated in the year audited__
- @k5 :user-search: The clues | An __@y5* unusual person, account, or amount__
- @k6 :trending-up: Step back | See __@y6* which way they go__, and who gains
```

So here's how to test [ti1] journal entries. [k1] First, [y1] roll the accounts forward, to see if the file is complete. [k2] For a credit account, [y2] the credits add. [k3] If there's a difference, find out why, [y3] even if it's small. [k4] Then use both dates, and look for entries that were posted after the close, [y4] but dated in the year that you're auditing. [k5] Look for [y5] an unusual person, account, or amount. [k6] And at the end, step back, and see [y6] which way they all go, and who gains.

## Where to go next (outro)

An entry that looks odd isn't proof of anything, so go and get the support. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll test a control: how you do it, when, and how often is enough. [date] See you there.
