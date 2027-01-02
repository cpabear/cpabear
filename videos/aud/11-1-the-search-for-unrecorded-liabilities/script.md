---
number: 11.1
title: The search for // unrecorded liabilities
subtitle: A list of bills cannot show you what is missing from it
bear: lantern
voice: Tegan
spoken: shine
links: Auditing Payables and Expenses: the chapter, practice questions, and simulations
---

## Bills that nobody wrote down (hook)

```screen
# What did the company __@ti1 leave out__?
[left 38]
image found-bill 1:1 w=500
[right]
big Unrecorded liabilities
list plain
- @what Bills that a company // __@wh2* owed at year-end__
- @left And __@lf2=yellow* left off__ its books
text @after The auditor looks for them // __@af2* after the year is over__
--- @di
# A payment __@ti2 after the year was over__
[left 38]
image walnut-grower 1:1 w=500
[right]
big @di Diamond Foods
list plain
- @nut It sold __@nu2 walnuts, popcorn, and chips__
- @chk In August 2010, it paid its // walnut growers about __@amt* $20 million__ // that was __@am2=yellow* not on its books__
--- @when
# Which year __@ti3 does the money belong to__?
svg h=540
<g data-at="y1" data-fx="fade"><rect x="0" y="0" width="1112" height="54" style="fill:var(--track)" /><rect x="1118" y="0" width="462" height="54" style="fill:var(--track)" /><text x="24" y="38" hl="ye">The year ended July 31, 2010</text><text x="1236" y="38">The next year</text></g>
<bar data-at="fall" x="93" y="100" width="279" height="54" class="green" /><text data-at="fall" x="93" y="204" hl="fa2">The 2009 crop</text>
<g data-at="aug" data-fx="fade"><rect x="1118" y="0" width="93" height="54" style="fill:var(--ahead)" /><path class="gr" d="M1164 60V292" /></g>
<icon data-at="aug" name="banknote" x="1164" y="340" size="76" /><text data-at="aug" x="1164" y="452" text-anchor="middle" hl="au2">August 2010</text><text data-at="aug" x="1164" y="500" text-anchor="middle" hl="au1">$20 million is paid</text>
<bar data-at="next" x="1208" y="100" width="279" height="54" class="gray" /><text data-at="next" x="1208" y="204">The 2010 crop</text>
<pointer from="1226 340" to="1356 226" class="gray" data-at="adv" bend="0.25" /><text data-at="adv!" x="1300" y="346" hl="ad2">An advance</text><text data-at="adv!" x="1300" y="394" class="ax">The company said</text>
<pointer from="1096 350" to="240 240" class="green" data-at="paper" bend="0.12" /><text data-at="paper!" x="420" y="410" line="q">"Final Payment 2009 Crop"</text><text data-at="paper!" x="420" y="466" class="ax">The paper that came with it</text>
--- @some
# The SEC said it was __@ti4 the old year's cost__
[left 38]
image check 1:1 w=440
[right]
big Diamond Foods, 2010
list plain
- @some More than __@so1 $400,000__ went to growers // with __@so2=yellow* no contract__ for the next crop
- @set Settled in 2014, __@st2* without // admitting or denying__ what the SEC said
small @some SEC, complaint against Diamond Foods, Inc., // January 9, 2014
```

An unrecorded liability is [what] a bill that a company [wh2] owed at year-end, [left] and [lf2] left off its books. [after] The auditor's search for these bills comes [af2] after the year is over, because a bill that [ti1] nobody wrote down still has to be paid. [di] Here's a real case, [ti2] a payment that came after. Diamond Foods sold [nut] [nu2] walnuts, popcorn, and chips. [chk] In August 2010, it sent checks to its walnut growers, with about [amt] $20 million in them that [am2] wasn't on its books at year-end. [when] So [ti3] which year does that money belong to? [y1] The company's year had just ended, on [ye] July 31. [fall] That year's walnuts were picked in the fall of 2009, so they were [fa2] the 2009 crop. [aug] The checks, with that [au1] $20 million in them, went out [au2] in August, [next] and the next crop wasn't picked until that fall. [adv] The company said that this money was [ad2] an advance on that next crop. [paper] But the paper that came with the checks said, quote, [q] "Final Payment 2009 Crop." [some] And the SEC said that more than [so1] $400,000 went to growers with [so2] no contract for the next one. So to the SEC, it was [ti4] the old year's cost. [set] The company settled, [st2] without admitting or denying that. [title] In this video, we'll see [list] why a list of bills can't show you what's missing, [january date] which January payments belong to December, [places statement confirm] and where else a missing bill can turn up. [promise] Then we'll find what a company owes with no bill at all.

## The list agrees (list)

```screen
# Every bill on this list __@ti1 is real__
[left 54]
doc Unpaid bills at December 31 ;; Koala Inc.
- @l1 Cub Lumber | $58,000
- @l2 Kermode Hardware | 45,000
- @l3 Black Bear Paint | 17,000
- (total) @tot Total | ((@to2=black $120,000))
[right]
image chair-factory 1:1 w=400
text @koala Koala Inc. makes // __@ko2 garden chairs__
--- @real
# But the company __@ti2=yellow owes almost twice that__
stack max=230 On the list
- gray 120 $120,000
stack max=230 What Koala Inc. really owes its suppliers: __@re2 $230,000__
- @real gray 120 $120,000
- @more green 110 __@mo2 $110,000__ ;; Nothing on the list says so
--- @gain
# Why would a bill __@ti3 go missing__?
stack max=240 Profit, with every bill recorded
- @g1 gray 200 __@g1b $200,000__
stack max=240 Profit, with __@g2b=yellow $40,000 of expenses__ left out
- @g2 gray 200 $200,000
- @g3 green 40 __@g3b $40,000__ ;; Too high, with nothing made up
--- @worry
# The worry __@ti4 changes with the account__
buckets h=210
- @ar ![invoice] Receivables ;; What customers owe
  - @ar2 Is it __@ar3 really there__?
  - @ex __@ex2* Existence__
- @ap ![bills] Payables ;; What the company owes
  - @ap2 Is it __@ap3 all here__?
  - @co __@co2* Completeness__
```

[koala] Koala Inc. makes [ko2] garden chairs, and we're its auditors. This is its list of unpaid bills at December 31. [l1] Lumber, [l2] hardware, [l3] and paint. [tot] It adds up to [to2] $120,000, and that agrees with the general ledger. We check the bills, and they're [ti1] all real. [real] But Koala [ti2] really owes its suppliers [re2] $230,000. [more] The other [mo2] $110,000 isn't here, and nothing on the list will tell you that. [gain] Sometimes a bill [ti3] is only late. But look at what a missing bill does to the profit. [g1] Say that it should be [g1b] $200,000. [g2] Now leave [g2b] $40,000 of the year's expenses off the books. [g3] The profit is [g3b] $40,000 too high, and nobody had to make anything up. [worry] So the worry [ti4] changes with the account. [ar] With receivables, [ar2] you worry that something on the books [ar3] isn't really there. [ex] That's [ex2] existence. [ap] With payables, [ap2] you worry about [ap3] what isn't there. [co] That's [co2] completeness. And you can't find it by starting from the list.

## January pays for December (january)

```screen
# Start with the __@ti1* payments after year-end__
table Paid in January | Amount | On the December list?
- @p1 Cub Lumber | $58,000 | @p1b __@m1 Yes__
- @p2 Sloth Security | 36,000 | @p2+0.6 __@m2=yellow* No__
- @p3 Moon Bear Fabrics | 41,000 | @p3+0.6 __@m3=yellow* No__
- @p4 Kodiak Freight | 22,000 | @p4+0.6 __@m4=yellow* No__
- @p5 Panda Machines | 30,000 | @p5+0.6 __@m5=yellow* No__
text @fine It is __@fi2 fine to pay__ January's bill in January
--- @ask
# When did Koala Inc. __@ti2* get what it paid for__?
cards h=200
- @c1 ![night-watch] Sloth Security ;; __@c1b Guards__
- @c2 ![fabric-truck] Moon Bear Fabrics ;; __@c2b Fabric__
- @c3 ![delivery-truck] Kodiak Freight ;; __@c3b A delivery__
- @c4 ![bamboo-saw] Panda Machines ;; __@c4b A new saw__
text @pul __@rr* A receiving report__ says when it came
--- @scale
# Put each one __@ti3 on the calendar__
svg h=590
<g data-at="scale" data-fx="fade"><rect x="380" y="0" width="310" height="54" style="fill:var(--track)" /><rect x="696" y="0" width="884" height="54" style="fill:var(--track)" />
<text x="404" y="38">December</text><text x="720" y="38">January</text><text x="1014" y="38">February</text><text x="1294" y="38">March</text>
<path class="gr" d="M1000 10V44M1280 10V44" /><path d="M693 0V580" stroke="var(--text)" stroke-width="4" /></g>
<g data-at="s1"><text x="0" y="148">Sloth Security</text></g><bar data-at="s1" x="380" y="110" width="310" height="54" class="green" /><text data-at="s1" x="724" y="148" hl="s1b*">All through December</text>
<g data-at="s2"><text x="0" y="268">Moon Bear Fabrics</text></g><bar data-at="s2" x="660" y="230" width="30" height="54" class="green" /><text data-at="s2" x="724" y="268" hl="s2b">Shipped December 29,</text><text data-at="s2" x="1120" y="268" hl="s2c*">FOB shipping point</text>
<g data-at="s3"><text x="0" y="388">Kodiak Freight</text></g><bar data-at="s3" x="765" y="350" width="14" height="54" class="gray" /><text data-at="s3" x="806" y="388" hl="s3b">January 8</text>
<g data-at="s4"><text x="0" y="508">Panda Machines</text></g><bar data-at="s4" x="1416" y="470" width="14" height="54" class="gray" /><text data-at="s4" x="1388" y="508" text-anchor="end" hl="s4b">The saw comes in the middle of March</text>
--- @owed
# __@ti4* Two__ of the four were owed at December 31
table | Paid | Owed at December 31
- @o1 Sloth Security | $36,000 | @o1 $36,000
- @o2 Moon Bear Fabrics | 41,000 | @o2 41,000
- @o3 Kodiak Freight | 22,000 | @o3 0
- @o4 Panda Machines | 30,000 | @o4 0
- (total) @sum __@sum=arrow Left off the list__ | | ((@su2 $77,000))
```

So we start with [ti1] the payments that Koala made after year-end, and check each one against the December list. [p1] Cub Lumber [p1b] [m1] is there. [p2] Sloth Security [m2] isn't. [p3] Moon Bear Fabrics [m3] isn't, either. And neither are [p4] [m4] Kodiak Freight [p5] [m5] and Panda Machines. [fine] It's [fi2] fine to pay a bill in January, if it's January's bill. [ask] So the question is [ti2] when Koala got what it was paying for. [pul] We pull the invoice behind each payment, and [rr] the receiving report, which says when something came in. [c1] [c1b] Guards, [c2] [c2b] fabric for the seats, [c3] [c3b] a delivery, [c4] and [c4b] a new saw. [scale] Now put each one [ti3] on the calendar. [s1] The guards worked [s1b] all through December. [s2] The fabric [s2b] shipped on December 29, [s2c] FOB shipping point. It got here in January, but with those terms, it was Koala's as soon as it shipped. [s3] Kodiak's delivery was on [s3b] January 8. [s4] And the money for the saw is a deposit. The saw itself [s4b] comes in March. [owed] So [ti4] two of them were owed at year-end: [o1] the guards, [o2] and the fabric. [o3] Kodiak's bill belongs to January. [o4] And at year-end, Koala owed nothing for a saw that it didn't have. [sum] That leaves [su2] $77,000 that should've been on the list.

## The date on the invoice (date)

```screen
# The invoice __@ti1=yellow has a January date__
timeline 8..46 pad=0
- @inv year gray 8..31 December
- @inv year gray 31..46 January
- @inv 36 w=230 __@in2 January 5__ ;; The invoice
- @paid 43 w=230 __@pa2 January 12__ ;; The payment
- @work span green 8..31 Sloth Security's guards __@wo2* at work__
text @look Find the day that __@lo2* the work was done__, // or that __@lo3* the goods became the company's__
--- @entry
# So both bills go back to __@ti2 December__
journal December 31
- @dr Dr __@dr2 Security expense__ | 36,000
- @iv Dr __@iv2 Inventory__ | 41,000
- @cr Cr __@cr2 Accounts payable__ | 77,000
text @both The auditor __@bo2 proposes__ it, and management records it
text @pro Profit falls __@pr2* only by $36,000__, because the fabric is __@pr3 not used or sold yet__
--- @fob
# What if the fabric was sent __@ti3 FOB destination__?
[left 38]
image fabric-truck 1:1 w=500
[right]
table On the road at December 31
- @f1 FOB shipping point | __@f1b The buyer owns it__
- @f2 FOB destination | __@f2b The seller owns it__
text @f3 Then Koala Inc. would have // __@f3b=yellow* owed nothing for it__ at year-end
```

Now look at Sloth Security's invoice. [inv] It [ti1] has a January date, [in2] January 5, so somebody may tell you that it's January's bill. [work] But the guards were [wo2] at work in December, so by year-end, Koala already owed them. The invoice came later, [paid] and so did [pa2] the payment, and neither one changes that. [look] The exam likes to show you the date on the invoice. Look past it, and find the day that [lo2] the work was done, or the day that [lo3] the goods became the company's. [entry] So the auditor [both] [bo2] proposes an entry, [ti2] dated December 31. [dr] The [dr2] security expense goes up by $36,000. [iv] The fabric goes into [iv2] inventory. Nobody had counted it, because it was still on the road. That's $41,000 more. [cr] And what Koala [cr2] owes goes up by $77,000. [pro] So the profit falls [pr2] only by the $36,000 for the guards, because the fabric [pr3] hasn't been used or sold yet. [fob] Now change one fact about the fabric. Say that it was sent [ti3] FOB destination. [f1] With FOB shipping point, [f1b] the buyer owns it while it's on the road. [f2] With FOB destination, [f2b] the seller still does. [f3] So Koala would've [f3b] owed nothing for it at year-end.

## What if it isn't paid yet? (places)

```screen
# Four places where a missing bill __@ti1 can turn up__
cards h=200
- @q1 ![check] __@q1b* Payments__ ;; After year-end
- @q2 ![packages] __@q2b* Receiving reports__ ;; With no invoice
- @q3 ![mailbox] __@q3b* Unpaid invoices__ ;; And statements
- @q4 ![phonecall] __@q4b* People__ ;; Who may know
--- @how
# How long __@ti2 does the search go on__?
timeline -0.4..3.2 pad=0
- @how year gray -0.4..0 Year 1
- @how year gray 0..3.2 Year 2
- @how 0 w=300 __@ho2 December 31__ ;; Year-end
- @rep 2.5 w=360 __@re2 March 15__ ;; The auditor's report
- @go span green 0..2.4 The search
text @bigp The __@bi2* larger the payments__, the more of them the auditor checks
```

[q1] [q1b] Payments are the best place to look. But a bill that's still in a drawer [ti1] hasn't been paid yet. So there are three more places. [q2] One is [q2b] receiving reports from before year-end that never got an invoice. Something came in, and nobody recorded what it cost. [q3] Then the [q3b] unpaid invoices, and the statements from suppliers, that came in after year-end. [q4] And we ask [q4b] people, in management and in purchasing. [how] [ti2] How long does it go on? From [ho2] year-end, [go] until close to [rep] the date of [re2] our report. A bill for December's work may not be paid until February. [bigp] We can't look at every payment, so the [bi2] larger they are, the more of them we check.

## The supplier's side of it (statement)

```screen
# The supplier says __@ti1 $30,000 more__
[left 54]
doc __@vs Vendor statement__ ;; Kermode Hardware
- @i1 December 5 | __@i1b $18,000__
- @i2 December 16 | __@i2b 45,000__
- @i3 December 27 | __@i3b 12,000__
- (total) @due Owed at December 31 | ((@du2=black $75,000))
[right]
image hardware-shop 1:1 w=340
text @kl Koala Inc.'s list says // __@kl2 $45,000__
--- @sort
# Take it __@ti2 one line at a time__
table Kermode Hardware's bill | What we find | Really owed
- @j1 December 5, $18,000 | Check mailed __@j1a December 30__, // __@j1b still in the mail__ | @j1c $0
- @j2 December 16, $45,000 | __@j2b On the list__ | @j2c 45,000
- @j3 December 27, $12,000 | FOB shipping point, __@j3b=yellow* never recorded__ | @j3c 12,000
- (total) @j4 __@j4=arrow Correct balance__ | | ((@j5 $57,000))
--- @weak
# One __@ti3=yellow weak spot__
svg h=330
<trail y="190" stops="w1 220, w2 790, w3 1360" />
<icon name="store" x="220" y="96" size="62" data-at="w1" /><icon name="armchair" x="790" y="96" size="62" data-at="w2" /><icon name="search-check" x="1360" y="96" size="62" data-at="w3" />
<text x="220" y="262" text-anchor="middle" data-at="w1">Kermode Hardware</text>
<text x="790" y="262" text-anchor="middle" data-at="w2" hl="w2b=yellow*">Koala Inc.</text>
<text x="1360" y="262" text-anchor="middle" data-at="w3">The auditor</text>
```

Here's one of those statements, from Kermode Hardware. The exam calls it [vs] a vendor statement, and a vendor is just a supplier. [due] It says that Koala owes [du2] $75,000. [kl] Koala's list says [kl2] $45,000. That's [ti1] $30,000 less. [i1] There are three bills on it: [i1b] $18,000, [i2] [i2b] $45,000, [i3] and [i3b] $12,000. [sort] Take them [ti2] one at a time. [j1] Koala mailed a check for the first one on [j1a] December 30, and at year-end [j1b] it was still in the mail. [j1c] That's only timing, so there's nothing to fix. [j2] The second one [j2b] is on Koala's list. [j2c] [j3] And the third one is for goods that shipped on December 27, FOB shipping point. Koala [j3b] never recorded it, [j3c] so that's $12,000 more. [j4] So Koala owed [j5] $57,000, and neither side had it right. [weak] That's good evidence, with [ti3] one weak spot. [w1] The supplier mails the statement [w2] [w2b] to Koala, [w3] and Koala shows it to us. Somebody could change it on the way, or just not show it.

## Write to the one with no balance (confirm)

```screen
# The supplier __@ti1 can answer us directly__
[left 38]
image letter 1:1 w=460
[right]
big Confirming payables is __@nr not required__
text @helps It helps most when
list
- @h1 __@h1b Controls__ over buying are weak
- @h2 There are __@h2b no statements__ to look at
- @h3 Management may be // __@h3b=yellow holding bills back__
--- @who2
# Who gets a letter? It is __@ti2 turned around__
table | Receivables | Payables
- @v1 We worry about | __@v1b Too much__ | __@v1c Too little__
- @v2 We write to | __@v2b Big balances__ | Major suppliers, with // __@v2c* small or zero balances__ too
- @v3 The form | Often __@v3b states the balance__ | __@v3c* Leaves it blank__
--- @glue
# A purchase __@ti3 every month__, and nothing owed
[left 38]
image wood-glue 1:1 w=460
[right]
big @glue Andean Glue
list plain
- @zero The list says __@ze2=yellow $0__
- @ans Andean Glue says __@an2* $21,000__
text @src Pick names from __@sr2* everyone it bought from__, // never from __@sr3=yellow* the list of unpaid bills__
```

For stronger evidence, [ti1] the supplier can answer us directly. You [nr] don't have to confirm payables. [helps] But it helps when [h1] the [h1b] controls over buying are weak, [h2] when there are [h2b] no statements to look at, [h3] or when you think that management is [h3b] holding bills back. [who2] And who do you write to? It's [ti2] turned around from receivables. [v1] There, you worry that the number is [v1b] too high, and here, [v1c] too low. [v2] There, you pick [v2b] the big balances. Here, you write to the major suppliers, even the ones with [v2c] a small balance, or none. [v3] And a receivables letter often [v3b] states the amount. This one [v3c] leaves it blank, so the supplier has to fill it in. [glue] Here's why. Koala buys glue from Andean Glue [ti3] every month, [zero] and at year-end, its balance is [ze2] zero. So we write to it, [ans] and it says [an2] $21,000. [src] But you'd never pick that name from [sr3] the list of unpaid bills, because it isn't on it. So pick from [sr2] all the suppliers that Koala used during the year.

## What it owes with no bill at all (promise)

```screen
# Workers __@ti1 don't send a bill__
svg h=360
<g data-at="wages" data-fx="fade"><rect x="0" y="0" width="930" height="54" style="fill:var(--track)" /><rect x="936" y="0" width="644" height="54" style="fill:var(--track)" /><text x="24" y="38">December</text><text x="960" y="38">January</text></g>
<column data-at="six" x="30" y="90" width="120" height="130" class="green" /><column data-at="six+0.1" x="180" y="90" width="120" height="130" class="green" /><column data-at="six+0.2" x="330" y="90" width="120" height="130" class="green" /><column data-at="six+0.3" x="480" y="90" width="120" height="130" class="green" /><column data-at="six+0.4" x="630" y="90" width="120" height="130" class="green" /><column data-at="six+0.5" x="780" y="90" width="120" height="130" class="green" />
<column data-at="ten" x="966" y="90" width="120" height="130" class="gray" /><column data-at="ten" x="1116" y="90" width="120" height="130" class="gray" /><column data-at="ten" x="1266" y="90" width="120" height="130" class="gray" /><column data-at="ten" x="1416" y="90" width="120" height="130" class="gray" />
<text x="465" y="290" text-anchor="middle" data-at="six" hl="six2">6 days</text><text x="1251" y="290" text-anchor="middle" data-at="ten" >4 days</text>
eq @t40 __@t4b $40,000__ | @t6 __@t6b × 6/10__ | @t24 = [g:**$24,000 owed**]
text @acc __@ac2* Accrued wages__, and not accounts payable
--- @cm
# And a promise __@ti2 leaves no trace__
[left 38]
image cushion-stack 1:1 w=500
[right]
big @cm An order that it __@cm2* cannot cancel__, // and __@hdg did not hedge__
table 5,000 cushions |
- @n1 Price in the contract | ((@n1b=black $20))
- @n2 Price at December 31 | ((@n2b=black $17))
- (total) @n3 Loss, and a liability | ((@n4 $15,000))
--- @up
# If the price __@ti3 goes up instead__
cards h=230
- @u1 ![coins-down] It fell to $17 ;; __@u1b* Record the loss__
- @u2 ![coins] It rose to $23 ;; __@u2b=yellow* Record nothing__
- @u3 ![contract] It is a large order ;; __@u3b* Disclose it__ either way
text @u4 The auditor __@u4b reads contracts and minutes__, and __@u4c asks purchasing__
```

Some of what a company owes never comes with a bill. [wages] Its workers [ti1] don't send one. Koala's first payroll in January covers ten working days, and [six] [six2] six of them were in December. [ten] It came to [t40] [t4b] $40,000. [t6] So take [t6b] six tenths of it, [t24] and $24,000 was owed at year-end. [acc] That goes in a line of its own, [ac2] accrued wages, and not in accounts payable. [cm] And then there are promises, which [ti2] leave no trace in payables. Koala signed an order that it [cm2] can't cancel, [n1] for 5,000 cushions at [n1b] $20 each, and it [hdg] didn't hedge the price. They haven't come yet. But at year-end, the same cushions cost [n2] [n2b] $17. [n3] So it has already lost $3 on each one, and it records a loss and a liability now, [n4] $15,000. [up] And if the price [ti3] had gone up? [u1] A drop is [u1b] a loss. [u2] A rise is [u2b] nothing, because you don't record a gain on goods that you don't have yet. [u3] And if the order is large, [u3b] the notes tell about it either way. [u4] No bill will show you this. So the auditor [u4b] reads the contracts and the minutes, [u4c] and asks purchasing.

## What we found (total)

```screen
# From __@ti1 $120,000__ to __@ti2 $230,000__
bridge h=420 $
- @b1 (start) The list | 120000
- @b2 January payments | +77000
- @b3 The statement | +12000
- @b4 The letter | +21000
- @b5 (total) green Accounts payable | 230000
--- @trap
# And if we had only __@ti3 checked the list__?
[left 38]
image checklist 1:1 w=440
[right]
list
- (v@k1) @k1 __@k1v* Vouching__ the bills on the list // shows that __@k1b they are real__
- (x@k2) @k2 It __@k2b=yellow* never finds__ // the one that is missing
--- @debit
# Some suppliers may __@ti4 owe the company__
table On the list | Grizzly Inc. | On the balance sheet
- @d1 It owes suppliers | $480,000 | __@d1b A liability__ of $480,000
- @d2 __@d2b Suppliers owe it__ | (25,000) | __@d2c* An asset__ of $25,000
- (total) @d3 Net | $455,000 | __@d3b=yellow* Never one net number__
```

So add it up. [b1] The list said [ti1] $120,000. [b2] The January payments add $77,000, [b3] Kermode's bill adds $12,000, [b4] and Andean Glue's adds $21,000. [b5] That's [ti2] $230,000. [trap] And what if we'd only [ti3] checked the list? [k1] That's called [k1v] vouching, and it shows that [k1b] what's on the list is real. [k2] But we [k2b] never would've found the rest. [debit] And sometimes [ti4] a supplier owes the company, because it was paid twice, or paid early. Take Grizzly Inc. [d1] It [d1b] owes $480,000, [d2] and other suppliers [d2b] owe it $25,000. That's [d2c] an asset. [d3] So its balance sheet shows both numbers, and [d3b] never just the difference.

## The whole search on one screen (recap)

```screen
# How to find what isn't there
recap
- @r1 :circle-question-mark: The worry | Something is __@z1* missing__: completeness
- @r2 :banknote: Look first | Payments __@z2* after year-end__
- @r3 :calendar-check: The test | When __@z3* the work was done__, // or __@z4* the goods became its own__
- @r4 :clipboard-list: Then | Receiving reports, unpaid invoices, __@z5* and people__
- @r5 :mail: Letters | To suppliers with __@z6* a zero balance__, too
- @r6 :signature: No bill at all | __@z7* Wages__, and orders that __@z8* cannot be canceled__
```

Here's the whole search. [r1] With payables, you worry about [z1] what's missing. [r2] So start outside the list, with the payments [z2] after year-end. [r3] Ask when [z3] the work was done, or when [z4] the goods became the company's, and not when the invoice came. [r4] Then look at receiving reports, unpaid invoices, and statements, [z5] and talk to people. [r5] When you write to suppliers, include the ones with [z6] a zero balance. [r6] And look for what comes with no bill, [z7] like wages, and orders that [z8] can't be canceled.

## Where to go next (outro)

[links] So don't only ask if the bills on the list are real. Ask which ones should be there, and aren't. [next] In the next video, we'll read a loan agreement, and find the one line in it that can change a balance sheet. [date] Before then, close your eyes and list today's main points.
