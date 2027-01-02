---
number: 6.14
title: Build a risk // and control matrix
subtitle: What could go wrong, and what stops it?
bear: chart
voice: Brendon
spoken: shine
links: Risk and Control Matrices: the chapter, practice questions, and simulations
---

## What the matrix is for (hook)

```screen
# Each row starts with __@ti1 what could go wrong__
table | One row, for buying goods
- @r1 What could go wrong? | We pay for goods that __@r1+1.9=yellow* never came__
- @r2 Which assertion? | __@r2+0.6 Occurrence__: it __@r2b really happened__
- @r3 What stops it? | The order, the receipt, and the bill __@r3+0.6* have to agree__
- @r4 What kind of control? | __@r4+1.0 Automated__, before we pay
- @r5 What proof is there? | __@r5+0.8 The setting__ in the system
--- @two
# It tells the auditor __@ti2 two things__
buckets h=200
- @w1 ![checklist] __@w1+0.3* Which controls__ to test
- @w2 ![open-gate] Where __@w2+0.2=yellow* nothing__ stops the mistake
```

A risk and control matrix is a table. Each row starts with something that [ti1] could go wrong. [r1] Say a company buys goods, and it pays for some that never came. [r2] The row says which assertion that hurts. An assertion is something that the books claim, [r2b] here that the purchase really happened. [r3] It says what stops the mistake: the order, the receipt, and the bill have to agree. [r4] It says what kind of control that is. This one's automated, and it works before we pay. [r5] And it says what proof the control leaves behind. When the matrix is done, [two] it tells you [ti2] two things: [w1] which controls you should test, [w2] and where there's nothing to stop the mistake. [title] In this video, we'll build one, a row at a time. We'll turn [risks] assertions into risks, [first count] find the controls, and [words] describe them well enough to test. We'll see what to do with [rest] an empty box, and with [seven] a control that only seems to fit. Then [whole public] we'll choose which rows to test.

## Meet Kodiak Corp. (yard)

```screen
# It __@ti1 rents out__ diggers and loaders
[left 44]
image rental-yard 16:9 w=640
[right]
big Kodiak Corp.
list plain
- @y1 It is __@y1+0.4 a private company__
- @y2 We are __@y2+0.2 its auditors__
- @y3 160 machines, __@y3+1.2 $9.6 million__
--- @four
# Would __@ti2 four missing machines__ matter?
stack max=240 Four machines, at about $60,000 each
- @m1 green 240 ((@m1+1.8 $240,000))
stack max=240 Materiality
- @m2 gray 200 ((@m2=black $200,000))
text @m3 __@m3=yellow* Yes__: they would be a material misstatement
--- @proc
# One process, __@ti3 from start to end__
cards h=230
- @p1 ![invoice] It __@p1+0.4 buys__ a machine
- @p2 ![excavator] It __@p2+0.2 rents it out__, // and looks after it
- @p3 ![handshake] It __@p3+0.6 sells it__, // or scraps it
```

Our client is Kodiak. It [ti1] rents out diggers, loaders, and other building machines. [y1] It's a private company, [y2] and we're its auditors. [y3] It has 160 machines, on the books for $9.6 million. [four] That's about $60,000 each. So what if [ti2] four of them were missing? [m1] That would be $240,000. [m2] And materiality is $200,000. [m3] So yes, it would matter. We'll build a matrix [proc] for one process, [ti3] from start to end. [p1] Kodiak buys a machine. [p2] It rents it out, and looks after it. [p3] And one day, it sells it or scraps it.

## Turn each assertion around (risks)

```screen
# Say __@ti1 the opposite__ of the assertion
table The books say | So what could go wrong?
- @a1 The machines __@a1+0.5 are there__ | @b1 1. It was recorded, and __@b1+1.2=yellow* it never came__
- | @b2 2. It's gone, and __@b2+0.5=yellow* still on the books__
- @a3 They are __@a3+0.4 all on the books__ | @b3 3. It's here, and __@b3+0.4=yellow* not on the books__
--- @oth
# Three more, for __@ti2 the amounts__
cards h=230
- @c4 ![truck-repair] 4. __@c4+0.4 A repair__ goes in // as a machine ;; Classification
- @c5 ![calendar] 5. The machine has // __@c5+0.6 the wrong life__ ;; Accuracy, and valuation
- @c6 ![idle-digger] 6. It __@c6+1.4 isn't worth__ // what the books say ;; Valuation
--- @bad
# "Nobody approves it" __@ti3=yellow isn't a risk__
[left 38]
image empty-spot 1:1 w=500
[right]
list
- (x@d1) @d1 "Nobody approves it // when a machine is sold" ;; That is __@d2=yellow* a missing control__
- (v@d3) @d3 "A machine leaves, // and __@d3+0.8* stays on the books"__ ;; That is __@d4* what could go wrong__
```

Start with the first column, what could go wrong. There's an easy way to fill it in. Take an assertion, and [ti1] say the opposite. [a1] The books say that the machines are there. That's existence, and it can fail in two ways. [b1] One: a machine was recorded, and it never came. [b2] Two: it's gone, and it's still on the books. So that's two rows. [a3] The books also say that they're all recorded, which is completeness. [b3] So, three: a machine is here, and it's not on the books. [oth] Then there are [ti2] the amounts. [c4] Four: a repair is recorded as a machine, or the other way around. That's classification. [c5] Five: the machine has the wrong life, so its depreciation is wrong. That's accuracy, and valuation. [c6] And six: it's on the books for more than it's worth to Kodiak. That's valuation, too. [bad] Here's a common mistake. People write, [d1] "nobody approves it when a machine is sold." That [ti3] isn't a risk. [d2] It's a missing control. [d3] What could go wrong is that a machine leaves, and stays on the books. [d4] Write it that way, and you may find a better control than an approval.

## Rows one and two (first)

```screen
# Row one: __@ti1 it never came__
[left 38]
image tag-on 1:1 w=500
[right]
big @e0 The system adds a machine only with
list plain
- @e1 __@e1+0.2* An approved order__
- @e2 The number of __@e2+0.6* the tag__ that it // gets when it comes
text @e3 __@e3+0.5* Automated__, and __@e4* preventive__
--- @stp
# A step in the process __@ti2=yellow isn't always a control__
buckets h=190
- @f1 ![typing] "A clerk types in // each purchase"
  - @f1+1.2 (x) It __@f2=yellow stops nothing__
- @f3 ![servers] "The system refuses it // without an approved order"
  - @f3+1.4 (v) It __@f4 stops a mistake__
--- @frm
# Row two: __@ti3 it's gone__
[left 52]
doc A machine is leaving ;; Kodiak Corp.
- @g1 Tag number | 114
- @g2 Why | __@g2+0.6 Sold__
- @g3 Signed by | __@g3+0.3* The yard manager__
[right]
note @g4 It is manual ;; Somebody has to // __@g4+0.8=yellow* remember it__
note @g5 It is the yard manager's ;; Would someone who took // a machine __@g6=yellow* fill it out__?
```

Now, what stops each one? Row one is [ti1] a machine that never came. [e0] At Kodiak, the system adds a machine to its list only if there's [e1] an approved order, [e2] and the number of a tag. Somebody puts the tag on when the machine comes. [e3] It's automated, because the system does it. [e4] And it's preventive, because it stops the mistake before it happens. [stp] Be careful here. A step in the process [ti2] isn't always a control. [f1] "A clerk types in each purchase" is just how the work gets done. [f2] It doesn't stop anything. [f3] "The system refuses it without an approved order" does. [f4] That one's a control. [frm] Row two is a machine that's [ti3] gone. [g1] Before it leaves, [g2] say because it was sold, [g3] the yard manager fills out a form, and accounting takes it off the list. [g4] That's manual, so somebody has to remember it. [g5] And it's filled out by the person who has the machines. Would somebody who took one [g6] fill out the form?

## One control for three rows (count)

```screen
# Twice a year, they __@ti1 count the machines__
[left 38]
image tag-check 1:1 w=500
[right]
list plain
- @h1 The office manager __@h1+0.6* counts__
- @h2 Not the yard manager, and // __@h2+1.2 not whoever keeps the list__
- @h3 __@h3+0.4* Detective__: it finds a mistake // after it happens
--- @dir
# The count goes __@ti2 both ways__
svg h=590
<picture name="plan" x="170" y="400" width="230" height="230" />
<text x="170" y="460" text-anchor="middle" font-weight="500">The list</text><text x="170" y="512" text-anchor="middle" class="sm" style="fill:var(--quiet)">Fixed asset register</text>
<picture name="excavator" x="1390" y="400" width="260" height="260" />
<text x="1390" y="460" text-anchor="middle" font-weight="500">The machines</text>
<arrow x="350" y="60" width="850" class="green" data-at="j1" text="Is it there?" />
<text x="374" y="206" data-at="j2" hl="j2+0.5*">Rows one and two: existence</text>
<arrow x="350" y="290" width="850" class="gray" way="back" data-at="j3" text="Is it on the list?" />
<text x="400" y="436" data-at="j4" hl="j4+0.3*">Row three: completeness</text>
--- @jun
# In June, it found __@ti3 two mistakes__
doc The June count ;; Kodiak Corp., Year 2
- @k1 A loader, on the list | __@k1+1.2=yellow* Not there__
- @k2 | Sold in April, with __@k2+0.8 no form__
- @k3 A $4,000 trailer | __@k3+1.1=yellow* Not on the list__
- @k4 | Recorded as __@k4+0.4 a repair__
--- @sof
# That's __@ti4 three rows__ filled in
table What could go wrong? | Assertion | What stops it, or finds it?
- @so0 1. It never came | Existence | @so1 __@so1+0.3 The system__, and __@so3* the count__
- @so0 2. It's gone | Existence | @so2 __@so2+0.2 The form__, and __@so3+0.4* the count__
- @so0 3. It isn't on the list | Completeness | @so3 __@so3+0.8* The count__
```

But there's a second control over row two. Every June and December, Kodiak [ti1] counts its machines. [h1] The office manager does it, [h2] and she doesn't run the yard, or keep the list. [h3] It's a detective control, because it finds a mistake after it happens. [dir] And look, it goes [ti2] both ways. [j1] She takes the list, and looks for each machine. [j2] That finds the ones that are gone, and the ones that never came. So it works for row one, too. [j3] Then she takes each machine, and looks for it on the list. [j4] That finds the ones that nobody recorded, in row three. [jun] In June, it found [ti3] two mistakes. [k1] A loader was on the list, and it wasn't there. [k2] It was sold in April, and nobody filled out the form. [k3] And a small trailer, for $4,000, wasn't on the list. [k4] It was recorded as a repair. [sof] So that's [ti4] three rows [so0] filled in. [so1] For a machine that never came, we have the system. [so2] For one that's gone, we have the form. Both of those try to stop a mistake. [so3] And in all three rows, the count finds what gets past them.

## Write what really happens (words)

```screen
# Could you __@ti1 test this__?
text @n0 "Equipment is __@n0+1.0=yellow counted regularly__."
table tight Say this | For the count
- @n1 Who? | __@n1+0.3 The office manager__
- @n2 What? | Finds each machine __@n2+0.8 by its tag__, both ways
- @n3 How often? | __@n3+0.8 June and December__
- @n4 And if something is wrong? | The controller __@n4+1.0 has it corrected__
- @n5 What's left behind? | __@n5+0.8* Signed count sheets__
--- @man
# The manual says __@ti2=yellow every three months__
[left 38]
image notes 1:1 w=460
[right]
table Month | Count sheet
- @q2 Last December | __@q2 Signed__
- @q3 March | __@q3=yellow None__
- @q1 June | __@q1 Signed__
- @q3 September | __@q3+0.9=yellow None__
text @q4 Write __@q4+0.6* what happens__: twice a year
```

Now, how do you write that in the box? [n0] "Equipment is counted regularly." Could you [ti1] test that? You couldn't. So say [n1] who does it: the office manager. [n2] Say what she does. She finds each machine by its tag, both ways. [n3] Say how often: in June and December. [n4] Say what happens when something's wrong. The controller has it corrected. [n5] And say what she leaves behind: signed count sheets. [man] And one more thing. Kodiak's policy manual says that they count [ti2] every three months. But when we ask for the sheets, there's one from [q2] last December and one from [q1] June. [q3] There's nothing for March or September. [q4] So don't copy the manual. Write what really happens: twice a year.

## Three more rows (rest)

```screen
# Row four: __@ti1 someone reads a list__
[left 38]
image truck-repair 1:1 w=500
[right]
list plain
- @s1 Every month, the system lists // purchases and repairs __@s1+2.0* over $5,000__
- @s2 The assistant controller looks // for any in __@s2+0.9 the wrong account__
- @s3 The $4,000 trailer // __@s3+0.6=yellow* wasn't on it__
--- @lif
# Row five: __@ti2 the system does it__
[left 52]
doc Lives by type of machine ;; Kodiak Corp.
- @t1 Diggers | __@t1+1.0 10 years__
- @t1+0.2 Loaders | 8 years
- @t1+0.4 Trailers | 12 years
[right]
note @t2 Who can change it? ;; __@t2+0.4* Only the controller__
note @t3 Then, every month ;; The system works out // __@t3+0.7 the depreciation__
--- @emp
# Row six is __@ti3=yellow empty__
[left 38]
image idle-digger 1:1 w=500
[right]
big @u1 Control: __@u1+0.6=yellow* none__
list plain
- @u2 The count shows that it's there, // not __@u2+3.4=yellow what it's worth__
- @u3 So it's __@u3+1.3* a deficiency in design__
- @u4 Control risk is __@u4+0.5* at the maximum__
- @u5 We ask which machines // __@u5+1.6 nobody rents__
```

Row four is a repair recorded as a machine. [s1] Every month, the system makes a list of all the purchases and repairs over $5,000, and [ti1] someone reads it. [s2] She looks for any that are in the wrong account. So it's manual, and it's only as good as the list. [s3] That $4,000 trailer was too small to be on it. [lif] Row five is the wrong life, and here [ti2] the system does the work. [t1] It takes each life from a table, such as 10 years for a digger, [t2] and only the controller can change that table. [t3] Then it works out the depreciation every month. [emp] Row six is a machine that isn't worth what the books say. And that box is [ti3] empty. [u1] So write "none." [u2] It's tempting to put the count there. But a count shows that a digger exists, not what it's worth. [u3] A missing control is a finding: a deficiency in design. [u4] Control risk is at the maximum, [u5] and we do our own work, such as asking which machines nobody rents.

## It only seems to fit (seven)

```screen
# Which row does __@ti1 this control__ go in?
doc The list and the ledger, every month ;; Kodiak Corp.
- @v1 The list of machines | $9,600,000
- @v2 The general ledger | $9,600,000
- @v3 Difference | __@v3+0.4 $0__
- @v4 Reviewed and signed by | __@v4+0.3* The controller__
--- @stl
# What if __@ti2 somebody steals a digger__?
[left 38]
image empty-spot 1:1 w=500
[right]
table Is it still there? |
- @x1 In the yard | __@x1+0.4=yellow* No__
- @x2 On the list | __@x2+0.4 Yes__
- @x3 In the ledger | __@x3+0.4 Yes__
text @x4 They agree, and they are __@x4+0.9=yellow* both wrong__
--- @cha
# So it gets __@ti3 a row of its own__
svg h=500
<g data-at="z1"><picture name="excavator" x="170" y="290" width="240" height="240" /><text x="170" y="350" text-anchor="middle">Machines</text></g>
<g data-at="z1"><picture name="plan" x="790" y="290" width="210" height="210" /><text x="790" y="350" text-anchor="middle">The list</text></g>
<g data-at="z2"><picture name="ledger" x="1410" y="290" width="230" height="230" /><text x="1410" y="350" text-anchor="middle">The ledger</text></g>
<arrow x="310" y="140" width="350" class="green" data-at="z1" text="The count" />
<arrow x="920" y="140" width="350" class="green" data-at="z2" text="Comparison" />
<text x="0" y="470" data-at="z3" hl="z3+1.0">You need both to get to the balance sheet</text>
```

Then the controller shows us one more. Every month, an accountant compares [v1] the list of machines [v2] with the general ledger. [v3] The difference is zero, [v4] and the controller reviews it and signs. So [ti1] which row does it go in? Many people put it with existence. But [stl] what if [ti2] somebody steals a digger, and nobody notices? [x1] It's not in the yard. [x2] But it's still on the list, [x3] and it's still in the ledger. [x4] So the two agree, and they're both wrong. This control isn't for any of our six rows. [cha] It gets [ti3] a row of its own: the list and the ledger don't agree. And that row matters. [z1] The count takes you from the machines to the list. [z2] This one takes you from the list to the ledger. [z3] You need both to say anything about the balance sheet.

## Which rows do we test? (whole)

```screen
# The whole thing: __@ti1 seven rows__
table tight What could go wrong? | Assertion | Control
- @aa1 1. It never came | Existence | The system, __@cn1* the count__
- (hl@rd) @aa2 2. It's gone | Existence | The form, __@cn1+0.3* the count__
- @aa3 3. It isn't on the list | Completeness | __@cn1+0.6* The count__
- @aa4 4. A repair, or a machine? | Classification | The list over $5,000
- @aa5 5. The wrong life | Accuracy, valuation | The table of lives
- @aa6 6. It isn't worth that | Valuation | __@aa6=yellow* None__
- @aa7 7. The list isn't the ledger | Completeness, accuracy | The comparison
--- @pk
# We test __@ti2 what we plan to rely on__
cards h=220
- @bb1 ![tag-check] __@bb1+0.1* The count__ ;; It is direct, and it's // good for __@bb2 three rows__
- @bb3 ![ledger] __@bb3+0.9* The comparison__ ;; The count stops // __@bb4+0.6 at the list__
- @bb5 ![servers] __@bb5+0.2* The table of lives__ ;; With good general IT controls, // maybe __@bb6 one test__
--- @no
# And we __@ti4=yellow leave three out__
cards h=210
- @bb7 ![form] The form ;; It's __@bb8+0.2 redundant__
- @bb9 ![machine-setup] The system's check // on new machines
- @bb11 ![invoice] The list // over $5,000
text @bb10 There are few big ones, so we __@bb12* check them ourselves__
--- @hw
# How do we __@ti3 test the count__?
[left 44]
image rental-yard 16:9 w=640
[right]
list plain
- @cc1 __@cc1+0.2* Watch__ the next one, in December
- @cc2 __@cc2+0.2* Look again__ for some of the machines
- @cc3 See that June's two mistakes // __@cc3+1.2* were corrected__
```

So here's the matrix, with all [ti1] seven rows. [aa1] A machine that never came, [aa2] one that's gone, [aa3] and one that nobody recorded. [aa4] The wrong account, [aa5] the wrong life, [aa6] and a value that nothing checks. [aa7] And a list that has to agree with the ledger. [rd] Read one of them across. In row two, a machine is gone. That's existence, and the form and the count cover it. [cn1] Now look down the last column. The count is in three of the seven. [pk] So which controls do we test? Kodiak is a private company, so we test [ti2] the ones that we plan to rely on. [bb1] The count, yes. It's direct, and [bb2] it covers three rows. If we had to find every machine ourselves, it would take us much longer. [bb3] Then we need the comparison, too, [bb4] because the count stops at the list. [bb5] The table of lives is automated. If the general {IT|I T} controls work, [bb6] one test may be enough. [no] And we [ti4] leave three out. [bb7] The count covers the same risk as the form, [bb8] so the form is redundant. [bb9] We also skip the system's check on new machines, [bb11] and the list over $5,000. [bb10] There aren't many big purchases or repairs, [bb12] so we can check those ourselves. [hw] So [ti3] how do you test a count? [cc1] Watch the next one, in December. [cc2] Look for some of the machines again yourself. [cc3] And read June's sheets, to see that both mistakes were corrected.

## If it were a public company (public)

```screen
# Then we can't __@ti1 choose as freely__
table | Private | Public
- @dd1 Test what? | What we __@dd1+1.0 rely on__ | What our __@dd2* conclusion__ rests on, // for __@dd3* each relevant assertion__
- @dd4 The list over $5,000 | No | __@dd4+1.0* Yes__
- @dd5 The form | No | __@dd5+0.4 No__
- @dd6 The empty row | More work | Maybe __@dd6+1.3=yellow* a material weakness__
small @dd2 Public: PCAOB standards
--- @ev
# And riskier controls __@ti2 need more proof__
buckets h=200
- @ee1 ![tag-check] The count: __@ee1+0.3* more__
  - @ee2 A __@ee2+0.2 $9.6 million__ balance
  - @ee3 __@ee3+0.2 People__ do it
  - @ee4 It found __@ee4+0.3 two mistakes__
- @ee5 ![servers] The table of lives: __@ee5+0.5* less__
  - @ee6 __@ee6+0.2 The system__ does it
  - @ee7 __@ee7+0.6 The same way__ each time
```

What if Kodiak were a public company, and we gave an opinion on its controls, too? Then we [ti1] couldn't choose as freely. [dd1] We'd have to test [dd2] every control that our conclusion rests on, [dd3] for each relevant assertion. [dd4] So the list over $5,000 gets tested, because it's the only control over classification. [dd5] We'd still skip the form. [dd6] And the empty row could be a material weakness. [ev] Then, [ti2] the riskier a control is, the more proof you need that it works. [ee1] The count needs more. [ee2] It covers $9.6 million, [ee3] people do it, [ee4] and it just found two mistakes. [ee5] The table of lives needs less. [ee6] The system does it, [ee7] and it works the same way every time.

## Recap (recap)

```screen
# __@ti1 A row at a time__
recap
- @rr1 :circle-alert: What could go wrong | Say __@rz1* the opposite__ of the assertion
- @rr2 :shield-check: The control | It has to __@rz2* stop or find__ something
- @rr3 :eye: How you write it | __@rz3* What happens__, not the manual
- @rr4 :square-dashed: An empty box | Write __@rz4* "none"__: it's a finding
- @rr5 :equal: Two records that agree | They can __@rz5* both be wrong__
- @rr6 :list-checks: What to test | Direct, and in __@rz6* the most rows__
```

So that's how you build one, [ti1] a row at a time. [rr1] For what could go wrong, say [rz1] the opposite of the assertion. [rr2] A control has to [rz2] stop or find something. [rr3] Write [rz3] what really happens. [rr4] An empty box is a finding, so [rz4] write "none." [rr5] Two records that agree can [rz5] both be wrong. [rr6] And when you choose what to test, look for direct controls that [rz6] cover the most rows.

## Send-off (outro)

[links] So the next time that you see a control, ask which row it goes in. [next] In the next video, a client tells us how it takes orders and gets paid, and we decide which of its seven controls we can count on.
