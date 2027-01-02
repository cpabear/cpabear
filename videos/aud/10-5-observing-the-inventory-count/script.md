---
number: 10.5
title: The inventory count: // watch, test, and tie it out
subtitle: Every test count starts in one of two places
bear: lantern
voice: Tegan
spoken: shine
links: Auditing Inventory and Cost of Sales: the chapter, practice questions, and simulations
---

## Somebody has to go and look (hook)

```screen
# How do you audit __@ti1* inventory__?
[left 38]
image watched-count 1:1 w=500
[right]
big @mg The company __@mg+0.3 counts its goods__
list plain
- @ob The auditor __@ob+0.4* observes__ the count
- @tc And makes some __@tc+0.5* test counts__
--- @mck
# In 1938, nobody __@ti2=yellow had gone to look__
[left 38]
image drugstore 1:1 w=480
[right]
big @mck0 McKesson & Robbins sold drugs and chemicals
list plain
- @m20 About __@m20b=yellow $20 million__ of its inventory // and receivables __@m20c=yellow did not exist__
- @mno Its auditor had not __@mn1 seen the goods__, // or __@mn2 written to the customers__
- @both After that, auditors had to do __@both+0.9* both__
small PCAOB, speech on the history of auditing, // November 8, 2007
```

How do you audit [ti1] inventory? [mg] The company counts its goods. [ob] The auditor observes the count, [tc] and makes some test counts. It sounds obvious, but auditors didn't always do it. [mck] [mck0] McKesson and Robbins was a company that sold drugs and chemicals. In 1938, it came out that [m20] about [m20b] $20 million of its inventory and receivables [m20c] didn't exist. And nobody [ti2] had gone to look. [mno] Its auditor [mn1] hadn't seen the goods, [mn2] or written to the customers. In those days, no rule said that it had to. [both] After that case, auditors had to do both. [title] In this video, we'll count with a company that sells camping gear. We'll see [who] who does what, [two] where each test starts, and [off] what to do when the numbers don't agree. We'll see [keep] why you guard your own numbers, [after] and how you check the final list. And what if [early] the count is early, [cant] or you can't be there at all?

## They count, and we watch (who)

```screen
# Kodiak Partners sells __@ti1 camping gear__
[left 38]
image gear-shop 1:1 w=500
[right]
big @kod Our client: Kodiak Partners
list plain
- @mat Its inventory is __@mat+0.5 material__
- @dec It counts on __@dec+0.5 December 31__
- @att So we __@att+0.3* have to attend__
--- @jobs
# Who does __@ti2 which job__?
table | Kodiak Partners | The auditor
- @j1 Before | @j1a Writes __@j1a+0.5 the instructions__ | @j1b __@j1b+0.4 Reads__ them first
- @j2 During | @j2a Counts __@j2a+0.5* everything__ | @j2b Watches, and __@j2c* tests some__
- @j3 After | @j3a Adds up __@j3a+0.4 the list__ | @j3b Checks it __@j3b+0.5 against the tests__
--- @plan
# What do __@ti3 good instructions__ say?
[left 58]
doc Count instructions ;; Kodiak Partners, December 31
- @i1 Tags | __@i1+0.4 Numbered__ in advance
- @i2 People | In __@i2+0.5 teams of two__
- @i3 Old or damaged gear | __@i3+0.9 Set aside__
- @i4 Trucks, in and out | __@i4+0.4* Stopped__
[right]
note @why Why stop the trucks? ;; A box that moves can be __@why+0.9=yellow counted twice__, or __@why+1.9=yellow not at all__
--- @as
# What do you learn __@ti4 by being there__?
cards h=250
- @ex ![tent-count] Existence ;; Are the tents __@ex+0.3* there__?
- @co ![torn-tent] Condition ;; Are any of them __@co2* torn__?
text @own It doesn't prove __@own+0.4=yellow who owns them__
small @why2 We attend under AICPA standards (private companies) and PCAOB standards (public companies)
```

Our client is [kod] Kodiak Partners, which sells [ti1] camping gear. [mat] Its inventory is material, [dec] and it counts everything on December 31. [att] So we have to be there. But [jobs] [ti2] who does which job? [j1] Before the count, [j1a] Kodiak writes the instructions, [j1b] and we read them. [j2] On the day, [j2a] Kodiak counts everything. [j2b] We watch, to see that people follow those instructions, [j2c] and we test some of it. [j3] After that, [j3a] Kodiak adds up its list, [j3b] and we check it against our tests. [plan] So [ti3] what should those instructions say? [i1] The tags are numbered in advance, so if one goes missing, we'll know. [i2] People count in teams of two: one of them counts, and the other writes it down. [i3] Old or damaged gear gets set aside, so that somebody can ask what it's still worth. [i4] And no trucks come or go during the count. [why] That's because a box that moves can be counted twice, or not at all. [as] So why do we have to go? [why2] The auditing standards say so, for private and public companies alike, because just [ti4] by being there, we learn two things. [ex] One is existence: the tents are there. [co] The other is condition. Are any of them [co2] torn? [own] But seeing them doesn't prove who owns them. That's a separate question.

## Where does the test start? (two)

```screen
# Two tests, and __@ti1 both agree__
[left 50]
doc Count sheet ;; Kodiak Partners, aisle 14
- @s1 Tents | __@s1+0.7 48__
- @s2 Lanterns | __@s2+0.6 75__
[right]
list ticks
- @s1c __@s1c+0.4 48 tents__ on the shelf
- @s2c __@s2c+0.4 75 lanterns__ on the shelf
--- @turn
# Now __@ti2=yellow turn around__
[left 38]
image untagged-packs 1:1 w=490
[right]
big @pk 60 backpacks, on a pallet
list
- (x@nt) @nt __@nt+0.5=yellow No tags__ on them
text @nev Our two tests would __@nev+0.8=yellow* never have found them__
--- @fs
# Start __@ti3 on the floor__
svg h=500 w=1680
<rect x="1040" y="4" width="636" height="480" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="fs"><text style="font-size:1.14em" x="0" y="66" font-weight="500" hl="f0*">On the floor</text><text style="font-size:1.14em" x="1088" y="66" font-weight="500">Count sheet</text><path class="gr" d="M1088 98H1628" /></g>
<g data-at="fs"><icon name="tent" x="28" y="135" size="52" /><text style="font-size:1.14em" x="84" y="174">Tents</text><text style="font-size:1.14em" x="480" y="174" text-anchor="end">48</text><text style="font-size:1.14em" x="1088" y="174">Tents</text><text style="font-size:1.14em" x="1628" y="174" text-anchor="end">48</text></g>
<g data-at="fs"><icon name="lamp" x="28" y="231" size="52" /><text style="font-size:1.14em" x="84" y="270">Lanterns</text><text style="font-size:1.14em" x="480" y="270" text-anchor="end">75</text><text style="font-size:1.14em" x="1088" y="270">Lanterns</text><text style="font-size:1.14em" x="1628" y="270" text-anchor="end">75</text></g>
<g data-at="f1"><icon name="backpack" x="28" y="349" size="52" /><text style="font-size:1.14em" x="84" y="388" hl="f1+0.3">Backpacks</text><text style="font-size:1.14em" x="480" y="388" text-anchor="end">60</text></g>
<text data-at="f3" data-hide="1" data-fx="fade" style="font-size:1.14em" x="1088" y="388" hl="f3+0.3=yellow*">Not on the sheet</text>
<arrow data-at="f2" x="530" y="341" height="70" width="460" class="green" text="Is it recorded?" />
text @f4 From the floor to the sheet tests __@f5* completeness__
--- @sf
# Now start __@ti4 with the sheet__
svg h=500 w=1680
<rect x="1040" y="4" width="636" height="480" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="sf"><text style="font-size:1.14em" x="0" y="66" font-weight="500">On the floor</text><text style="font-size:1.14em" x="1088" y="66" font-weight="500" hl="g0*">Count sheet</text><path class="gr" d="M1088 98H1628" /></g>
<g data-at="sf"><icon name="tent" x="28" y="135" size="52" /><text style="font-size:1.14em" x="84" y="174">Tents</text><text style="font-size:1.14em" x="480" y="174" text-anchor="end">48</text><text style="font-size:1.14em" x="1088" y="174">Tents</text><text style="font-size:1.14em" x="1628" y="174" text-anchor="end">48</text></g>
<g data-at="sf"><icon name="lamp" x="28" y="231" size="52" /><text style="font-size:1.14em" x="84" y="270">Lanterns</text><text style="font-size:1.14em" x="480" y="270" text-anchor="end">75</text><text style="font-size:1.14em" x="1088" y="270">Lanterns</text><text style="font-size:1.14em" x="1628" y="270" text-anchor="end">75</text></g>
<g data-at="g1"><text style="font-size:1.14em" x="1088" y="388" hl="g1+0.8">Compasses</text><text style="font-size:1.14em" x="1628" y="388" text-anchor="end">200</text></g>
<text data-at="g3" data-hide="1" data-fx="fade" style="font-size:1.14em" x="84" y="388" hl="g3+0.3=yellow*">An empty shelf</text>
<arrow data-at="g2" x="530" y="341" height="70" width="460" class="gray" way="back" text="Is it there?" />
text @g4 From the sheet to the floor tests __@g5* existence__
--- @money
# Each mistake __@ti5 moves the total__
[left 48]
image untagged-packs 1:1 w=280
big @m1 60 backpacks, at $55
text @m1b Inventory is __@m1b+0.3=yellow $3,300 too low__
text @p2 Left out? __@p2b* Start on the floor__
[right]
image empty-shelf 1:1 w=280
big @m2 200 compasses, at $12
text @m2b Inventory is __@m2b+0.3=yellow $2,400 too high__
text @p1 Not there? __@p1b* Start with the sheet__
```

Now the count starts, and we make some tests. We pick two lines from the count sheet. [s1] It says 48 tents. We walk over to the shelf, [s1c] and there are 48. [s2] It says 75 lanterns, [s2c] and there are 75. So [ti1] both of them agree. [turn] Now [ti2] turn around. [pk] There are 60 backpacks on a pallet, [nt] and nobody tagged them. [nev] Our two tests would never have found them, because they only looked for what's on the sheet. [fs] So this time, [ti3] start [f0] on the floor. [f1] Pick the backpacks, count them, [f2] and look for them on the sheet. [f3] They aren't there. [f4] Going from the floor to the sheet tests [f5] completeness: was anything left out? [sf] Now go the other way, and start [ti4] with [g0] the sheet. [g1] It says 200 compasses. [g2] We go and look, [g3] and the shelf is empty. [g4] Going from the sheet to the floor tests [g5] existence: is it really there? [money] And each mistake [ti5] moves the total. [m1] The backpacks cost $55 each. Without them, inventory is [m1b] $3,300 too low. [m2] The compasses, at $12 each, make it [m2b] $2,400 too high. So which way would you go? Ask what you're worried about. [p2] If something may be left out, [p2b] start on the floor. [p1] If something may not be there, [p1b] start with the sheet.

## The tag says 130, and you count 118 (off)

```screen
# When a test __@ti1=yellow doesn't agree__
[left 48]
doc Tag 0214 ;; Kodiak Partners, aisle 9
- @t1 Camp stoves | ((@t1+0.9=black 130))
- @t2 You count | ((@t2+0.5 118))
[right]
list numbers
- @t3 __@t3+0.3 Count again__, together
- @t4 __@t4+0.4* Fix the tag__
--- @many
# How often __@ti2 does it happen__?
svg h=520 w=1680
<g data-at="a1"><many name="tag" count="40" across="20" x="0" y="8" size="46" step="68" green="0" data-at="a1" /></g>
<g data-at="a1+0.50" data-fx="pop" data-hide="1"><circle cx="1111" cy="31" r="26" fill="var(--text)" /><path d="M1102 22L1120 40M1120 22L1102 40" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a1"><text x="0" y="200" hl="a1b">One bad tag out of 40: fix it, and go on</text></g>
<g data-at="a2"><many name="tag" count="40" across="20" x="0" y="290" size="46" step="68" green="0" data-at="a2" /></g>
<g data-at="a2+0.50" data-fx="pop" data-hide="1"><circle cx="159" cy="313" r="26" fill="var(--text)" /><path d="M150 304L168 322M168 304L150 322" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+0.65" data-fx="pop" data-hide="1"><circle cx="499" cy="313" r="26" fill="var(--text)" /><path d="M490 304L508 322M508 304L490 322" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+0.80" data-fx="pop" data-hide="1"><circle cx="567" cy="313" r="26" fill="var(--text)" /><path d="M558 304L576 322M576 304L558 322" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+0.95" data-fx="pop" data-hide="1"><circle cx="975" cy="313" r="26" fill="var(--text)" /><path d="M966 304L984 322M984 304L966 322" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+1.10" data-fx="pop" data-hide="1"><circle cx="91" cy="381" r="26" fill="var(--text)" /><path d="M82 372L100 390M100 372L82 390" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+1.25" data-fx="pop" data-hide="1"><circle cx="363" cy="381" r="26" fill="var(--text)" /><path d="M354 372L372 390M372 372L354 390" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+1.40" data-fx="pop" data-hide="1"><circle cx="703" cy="381" r="26" fill="var(--text)" /><path d="M694 372L712 390M712 372L694 390" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+1.55" data-fx="pop" data-hide="1"><circle cx="839" cy="381" r="26" fill="var(--text)" /><path d="M830 372L848 390M848 372L830 390" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2+1.70" data-fx="pop" data-hide="1"><circle cx="1179" cy="381" r="26" fill="var(--text)" /><path d="M1170 372L1188 390M1188 372L1170 390" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="a2"><text x="0" y="482" hl="a2b=yellow*">Nine out of 40: the count itself may be no good</text></g>
text @a2c So we may ask Kodiak Partners to __@a2d* count that area again__
--- @eyes
# What else do you __@ti3 write down__?
cards h=260
- @e1 ![dusty-boxes] Covered in dust ;; They count, but __@e1b* will they sell__?
- @e2 ![tagged-tents] A supplier's tents, here to be sold ;; Keep them __@e2b* out__
--- @last
# And __@ti4 the last truck__, in and out
[left 38]
image truck 1:1 w=470
[right]
big @last Two numbers for January
list plain
- @l1 The last __@l1+0.3* receiving report__
- @l2 The last __@l2+0.3* shipping document__
text @l3 They show __@l3+0.9 which year__ each truck belongs in
```

What if a test [ti1] doesn't agree? [t1] This tag says 130 camp stoves, [t2] and you count 118. [t3] Count them again, with Kodiak's people. [t4] If you were right, make sure that they fix the tag. [many] And watch [ti2] how often it happens. [a1] Is it one bad tag out of 40? [a1b] Things like that happen. We fix it, and go on. [a2] But if it's nine out of 40, [a2b] the count itself may be no good, [a2c] and we may ask Kodiak [a2d] to count that whole area again. [eyes] As you walk around, [ti3] write down what you see. [e1] These boxes are covered in dust. They're here, so they count, [e1b] but will anybody ever buy them? [e2] And these tents belong to a supplier, who left them here to be sold. [e2b] They stay out of the count. [last] And write down two numbers from [ti4] the last trucks before the count: [l1] the last receiving report, [l2] and the last shipping document. [l3] In January, they'll show which year each truck belongs in.

## Guard your own numbers (keep)

```screen
# At MiniScribe, the count __@ti1=yellow came up short__
[left 38]
image disk-drive 1:1 w=480
[right]
big @ms It made disk drives, in Colorado
list plain
- @jan The count in __@jan+0.3 January 1987__ // was __@jan2=yellow millions of dollars__ short
--- @brk
# So somebody changed __@ti2=yellow the auditors' count__
[left 38]
image open-trunk 1:1 w=490
[right]
text @brk "...__@bq1=line broke into the auditors' work trunks__ // at Miniscribe after business hours // and __@bq2=line altered the test count__"
small @brk U.S. Court of Appeals, Tenth Circuit, // 102 F.3d 1043, 1996
--- @bri
# That December, it bought __@ti3=yellow 26,000 bricks__
[left 38]
image brick-pallet 1:1 w=490
[right]
list plain
- @b1 It __@b1+0.2 wrapped them__, on pallets
- @b2 They weighed __@b2+0.8=yellow about as much__ // as pallets of disk drives
- @b3 And it put them __@b3+0.5 on trailers__
--- @road
# Would you have seen them __@ti4 at the count__?
svg h=440 w=1680
<building x="0" y="20" width="560" height="280" data-at="road" />
<g data-at="road"><icon name="hard-drive" x="110" y="190" size="80" /><icon name="hard-drive" x="225" y="190" size="80" /><icon name="hard-drive" x="340" y="190" size="80" /><icon name="hard-drive" x="455" y="190" size="80" /></g>
<g data-at="road"><text x="280" y="372" text-anchor="middle" font-weight="500" hl="rd1">The plant</text></g><g data-at="rd1"><text x="280" y="428" text-anchor="middle" class="ax">Where the auditor watches</text></g>
<road y="230" from="620" to="1530" around="1075" data-at="rd2" />
<g data-at="rd2" data-fx="left"><icon name="truck" x="1075" y="188" size="84" /></g>
<g data-at="rd2"><text x="1075" y="140" text-anchor="middle" hl="rd3=yellow*">About $4 million</text><text x="1075" y="372" text-anchor="middle" font-weight="500" hl="rd4">On its way to customers</text></g><g data-at="rd4"><text x="1075" y="428" text-anchor="middle" class="ax">Or so the books said</text></g>
<g data-at="rd2"><icon name="store" x="1610" y="188" size="84" /></g>
--- @less
# So what do __@ti5 we do__?
[left 38]
image closed-case 1:1 w=490
[right]
list numbers
- @le1 __@le1+0.2* Keep__ our test counts with us
- @le2 __@le2+0.2* Open__ some of the boxes
- @le3 Ask what is __@le3+0.7* not on this floor__
```

You also have to guard your own numbers. In the 1980s, [ms] a company called MiniScribe made disk drives, in Colorado. [jan] In January 1987, its count [ti1] came up short, [jan2] by millions of dollars. [brk] A court found that people there, quote, [bq1] "broke into the auditors' work trunks at MiniScribe after business hours and [bq2] altered the test count." So [ti2] the auditors' own numbers were wrong. [bri] That December, it was short again. This time, it bought [ti3] 26,000 bricks. [b1] It wrapped them on pallets [b2] that weighed about as much as pallets of disk drives, [b3] and put them on trailers. [road] So, would you have seen them [ti4] at the count? No. [rd1] An auditor watches at the plant. [rd2] In the books, these were [rd3] about $4 million of goods [rd4] already on their way to customers. [less] So [ti5] what do we do? [le1] We keep our test counts with us. [le2] We open some of the boxes. [le3] And we ask what isn't on this floor. That one gets the whole next video.

## After the count: check the list (after)

```screen
# Is every tag __@ti1 accounted for__?
table Kodiak Partners' tags | How many
- @g1 Used | 462
- @g2 Voided | 3
- @g3 Never used | 35
- (total) @g4 Handed out | ((@g4+0.4 500))
text @g5 Nobody __@g5+0.3 added a tag__, and __@g6* nobody lost one__
--- @tie
# Is __@ti2 your count__ on the final list?
[left 48]
doc Our test counts ;; In the auditor's own file
- @h1 Tents | 48
- @h2 Lanterns | ((@h2+0.7 75))
- @h3 Camp stoves | 118
[right]
doc Final list ;; Kodiak Partners
- @h1 Tents | __@h1+0.6 48__
- @h2 Lanterns | __@h2b=yellow* 95__
- @h3 Camp stoves | __@h3+0.6 118__
--- @math
# Then __@ti3 multiply__, and __@ti3b add__
table tight On the list | Count | Cost | Total
- @k1 Lanterns | 75 | $24 | __@k1b* $1,800__
- @k2 Lanterns, before we fixed it | __@k2+0.4=yellow 95__ | 24 | __@k2b=yellow 2,280__
text @k3 One wrong count made it __@k3+0.3=yellow $480 too high__
--- @perp
# Last, compare it with __@ti4 the books__
[left 38]
image sleeping-bags 1:1 w=480
[right]
big @perp Sleeping bags
columns h=300 w=620
- @o1 gray In the books | 90
- @o1b green Counted | 62
text @o2 What happened to __@o2+0.4=yellow the other 28__?
```

The count is over, and everybody goes home. But a list can change after you leave. So start with [ti1] the tags. [g1] 462 were used, [g2] three were voided, [g3] and 35 came back. [g4] That's 500, which is what Kodiak handed out. [g5] So nobody added a tag, [g6] and nobody lost one. [tie] Next, look for [ti2] your own test counts on the final list. That's called tying it out. [h1] 48 tents. Good. [h2] You counted 75 lanterns, [h2b] and the list says 95. That's why you kept your own copy. [h3] The stoves are right. [math] Then [ti3] multiply, [ti3b] and add. [k1] 75 lanterns at $24 are [k1b] $1,800. [k2] With 95, it was [k2b] $2,280, [k3] so one wrong count made it $480 too high. [perp] Last, if Kodiak keeps perpetual records, compare them with [ti4] the count. [o1] The books say 90 sleeping bags, [o1b] and there are 62. [o2] We look into a gap like that, and into how Kodiak corrects it.

## What if they count early? (early)

```screen
# Two months __@ti1 between two dates__
timeline 0..12
- @btw span green 2..10 Goods __@in come in__, and goods __@go go out__
- @o 2 w=360 October 31 ;; The count: $900,000
- @d 10 w=360 December 31 ;; The balance sheet
text @al The count alone __@al2=yellow can't prove__ December's inventory
--- @roll
# __@ti2* Roll the count forward__
bridge h=440 $
- @c1 (start) Counted, // October 31 | 900000
- @c2 Goods // received | +400000
- @c3 Cost of // goods sold | -450000
- @c4 (total) green What we expect, // December 31 | 850000
text @c3b Sales of $750,000, × 60% = __@c3c $450,000__
--- @diff
# The books say __@ti3=yellow $60,000 more__
stack max=910000 Kodiak Partners' inventory, December 31
- @x1 gray 850000 $850,000 ;; What we expect
stack max=910000
- @x2 gray 850000 $910,000 ;; What the books say
- @x3 dark 60000 __@x3+0.3=yellow $60,000__ ;; Why?
text @x4 Sold, and __@x4b=yellow never taken off the records__? // Or a delivery, put in __@x5=yellow* the wrong month__?
--- @ok
# When is an early count __@ti4 all right__?
[left 38]
image calendar 1:1 w=460
[right]
list ticks
- @z1 The controls __@z1+0.4 work well__
- @z2 The gap is __@z2+0.4 short__
- @z3 We test __@z3+0.4* what moved__ in between
- @z4 And the __@z4+0.3* cutoff at both ends__
--- @cyc
# Some companies count __@ti5 all year__
[left 38]
image logbook 1:1 w=460
[right]
big @cyc A few items at a time
list ticks
- @y1 They need good __@y1+0.5* perpetual records__
- @y2 We observe __@y2+0.4 some of the counts__
- @y3 And test __@y3+0.4 the whole program__
```

What if Kodiak counts early? [o] It counts on October 31, and finds $900,000 of inventory. [d] But the balance sheet is for December 31. There are two months [ti1] between the two dates, [btw] and goods [in] come in, and goods [go] go out. [al] So the count alone [al2] can't prove December's inventory. [roll] We [ti2] roll the count forward. [c1] Start with $900,000. [c2] Add $400,000 of goods received. [c3] Then take off what was sold. [c3b] Sales were $750,000, and Kodiak's goods cost 60% of the price, so that's [c3c] $450,000. [c4] We expect $850,000. [diff] [x1] But [x2] the books say $910,000. [x3] That's [ti3] $60,000 more, and we have to find out why. [x4] Maybe something was sold, and [x4b] never taken off the inventory records. Or a delivery went in [x5] the wrong month. [ok] So [ti4] when is an early count all right? [z1] When the controls over receiving, shipping, and the records work well, [z2] and the gap is short. [z3] We still test what moved in between, [z4] and the cutoff at both ends. [cyc] And some companies count [ti5] all year, a few items at a time. [y1] If their perpetual records are good, [y2] we can observe some of those counts, [y3] and test how the whole program works.

## When you can't be there (cant)

```screen
# What if __@ti1 you're stuck__ that day?
[left 38]
image waiting-suitcase 1:1 w=490
[right]
list numbers
- @s2 Count some of it __@s2+0.6* on another day__, // or watch it counted
- @s3 Test __@s3+0.2* what moved__ in between
--- @imp
# When is it __@ti2 impracticable__ to go?
[left 38]
image dump-drums 1:1 w=470
[right]
list
- (v@p1) @p1 The place __@p1+0.5 is not safe__ for us
- (v@p2) @p2 We were hired __@p2+0.6 after year-end__
- (x@p3) @p3 It's __@p3+0.2=yellow far away__
- (x@p4) @p4 It __@p4+0.3=yellow costs too much__
--- @st
# Even then, we need __@ti3 other evidence__
stairs
- @u1 Is it // impracticable? | @u1+1.0 No > Attend
- @u2 Can other work // prove it? | @u3 No > A __@u3+1.6=yellow modified__ opinion
- @u2b (end) Use it instead
--- @back
# Hired in February? __@ti5* Roll it back__
bridge h=440 $
- @w1 (start) Counted, // February 28 | 800000
- @w2 Sold since // then, at cost | +300000
- @w3 Received // since then | -250000
- @w4 (total) green There on // December 31 | 850000
text @w5 Or find goods bought before year-end, // and __@w6* sold after it__
--- @first
# In __@ti4 the first audit__, who saw __@v1 last year's count__?
[left 34]
image old-folder 1:1 w=460
[right]
text @v0 No other evidence, not even __@v0b the old auditor's papers__
table The statement | Our opinion
- @v2 The balance sheet | __@v2+1.0* Clean__
- @v3 Income and cash flows | __@v4* Qualified__
small @v4 When the effect may be material, __@v5 but not pervasive__
```

And what if you can't be there? Say that [ti1] you're stuck, because the trains have stopped. [s2] Then count some of it on another day, or watch it being counted, [s3] and test what moved in between. [imp] We can only skip a count if going is [ti2] impracticable, and the rule is strict. [p1] A place that isn't safe for us counts. [p2] So does being hired after the year is over. [p3] But "it's far away" doesn't, [p4] and "it costs too much" doesn't. [st] Even then, we need [ti3] other evidence. [u1] So first, is it impracticable? If it is, [u2] can other work prove the inventory? [u2b] Then we use that. [u3] If nothing is enough, that's a limit on our work, and we modify the opinion. [back] So what could we do? Say that Kodiak hired us in February. [w1] We watch a count on February 28, and it comes to $800,000. Now [ti5] roll it back. [w2] Add back the $300,000 of goods that were sold since then, [w3] and take off the $250,000 that came in. [w4] So $850,000 was there on December 31. [w5] Or we look at the papers for goods that were bought before year-end, and [w6] sold after it. [first] The exam also asks about [ti4] a first audit. Nobody from our firm saw [v1] last year's count. Say that we can't get enough evidence about it [v0] any other way, not even from [v0b] the old auditor's papers. This year's count was fine, [v2] so the balance sheet can still get a clean opinion. [v3] But last year's inventory went into this year's cost of goods sold, and so into this year's income. [v4] So that opinion is qualified, if the effect may be material, [v5] but not pervasive. That means that it doesn't reach most of the statements.

## Recap (recap)

```screen
# Watch it, __@ti1 test it__, and tie it out
recap
- @r1 :eye: The count | The company counts. We __@r1b* observe, and test__
- @r2 :clipboard-list: From the sheet to the floor | __@r2b* Existence__: is it there?
- @r3 :backpack: From the floor to the sheet | __@r3b* Completeness__: was it left out?
- @r4 :briefcase: Our own test counts | __@r4b* Keep them__, and find them on the final list
- @r5 :calendar-range: An early count | __@r5b* Roll it forward__, and test the gap
- @r6 :circle-question-mark: Can't be there | Another day, or __@r6b* other evidence__
```

So let's put it together: watch it, [ti1] test it, and tie it out. [r1] The company counts, and we [r1b] observe and test. [r2] From the sheet to the floor tests [r2b] existence. [r3] From the floor to the sheet tests [r3b] completeness. [r4] We [r4b] keep our own test counts, and find them on the final list. [r5] If the count is early, we [r5b] roll it forward, and test the months in between. [r6] And if we can't be there, we go on another day, or we get [r6b] other evidence.

## Send-off (outro)

[links] Two tests agreed, and 60 backpacks were still missing. So at every count, turn around. [next] In the next video, we'll look for the inventory that you can't see: in a warehouse, in somebody else's shop, and on the road. [date] Keep a calculator nearby.
