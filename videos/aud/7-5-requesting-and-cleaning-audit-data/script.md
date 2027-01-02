---
number: 7.5
title: Ask for the data, // then clean it
subtitle: Get all of it, fix what is wrong, and keep the row that matters
bear: watering-can
voice: Tegan
spoken: shine
links: Audit Data Analytics: the chapter, practice questions, and simulations
---

## When rows go missing (hook)

```screen
# Before you test the data, __@ti1 check the file__
[left 38]
image audit 1:1 w=500
[right]
big @c1 An auditor can test __@c1b every row__ // of a client's file
list plain
- @c2 First, make sure // that you __@c2b* have all of it__
- @c3 Then __@c3b* clean it__
--- @eng
# England, fall 2020: __@ti2 a daily count of COVID-19__
[left 38]
image lab 1:1 w=480
[right]
list plain
- @lab Labs __@lab2 sent files__ every day
- @load A program put them into __@load2 a spreadsheet__
- @old One case took several rows, // so it had room for __@full=yellow about 1,400__
small @load As reported by BBC News
--- @off
# When it was full, __@off2=yellow the rest was left off__
[left 46]
svg h=520
<g data-at="off"><path d="M0 30H600M0 70H600M0 110H600M0 150H600M0 190H600M0 230H600" stroke="var(--green)" stroke-width="18" stroke-linecap="round" fill="none" /></g>
<path data-at="off+0.6" d="M-10 282H610" stroke="var(--text)" stroke-width="4" fill="none" />
<text data-at="off+0.6" x="0" y="335" hl="off1">Full: about 65,000 rows</text>
<g data-at="off2"><path d="M0 390H600M0 430H600M0 470H600" stroke="var(--line)" stroke-width="18" stroke-linecap="round" fill="none" /></g>
[right]
note @n15 __@n15b 15,841 cases__ ;; Missing, in eight days
list plain
- @tol Everybody tested got __@tol2 their result__
- @tol1 The people they had met // were __@tol3 told late__
small @off Public Health England, // October 4, 2020; BBC News
--- @les
# The check that finds it __@les1 is simple__
cards h=300
- @les2 ![logbook] Before the load ;; __@les2b* Count the rows__
- @les3 ![desk] After the load ;; __@les3b* Count them again__
```

An auditor can test [c1] every row of a client's file, and [c1b] not only a sample. But before any test, you [ti1] check the file. [c2] First, you make sure that you [c2b] have all of it. [c3] Then you [c3b] clean it. [eng] Here's why. In the fall of 2020, England was [ti2] counting its new {COVID|Covid} cases every day. [lab] Labs [lab2] sent in files, [load] and the {BBC|B B C} reported that a program put them into [load2] a spreadsheet. [old] It was an old kind, and each case took several rows, so it only had room for [full] about 1,400 cases. [off] When it was full, at [off1] about 65,000 rows, the rest was [off2] left off. [n15] In eight days, [n15b] 15,841 cases were missing from the count. [tol] Everybody who was tested did get [tol2] their own result. [tol1] But the people they'd met were [tol3] told late. [les] The check that finds this is [les1] simple. [les2] Count the rows [les2b] before you load a file, [les3] and [les3b] count them again after. If the two numbers don't match, some rows were lost. [title] In this video, we'll [ask kinds keys] ask a company for its payroll data, [trip totals] make sure that all of it arrived, [date blank hash] clean it one row at a time, and find [real] the one row that we shouldn't clean.

## What do you ask for? (ask)

```screen
# We're auditing Koala Inc.'s __@ti1 payroll__
[left 38]
image camp-gear 1:1 w=480
[right]
big @k0 It sells tents and hiking boots
list numbers
- @t1 Was everybody __@t1b on staff__ // on the day they were paid?
- @t2 Was anybody __@t2b paid twice__?
--- @req
# Say __@ti2 exactly what you need__
doc Data request ;; Koala Inc., payroll
- @d1 __@d1b The period__ | January 1 to December 31, Year 1
- @d2 __@d2b The system and its tables__ | Payroll: payments, and employees
- @d3 __@d3b The fields__ | Check, employee, date, amount
- @d4 __@d4b* Control totals__ | The number of rows, and the dollars
- @d5 __@d5b A data dictionary__ | What each field means
```

Koala sells tents and hiking boots, and we're auditing its [ti1] payroll. [k0] We have two questions. [t1] Was everybody [t1b] on staff on the day that they were paid? [t2] And was anybody [t2b] paid twice? [req] So we ask for the data, and we say [ti2] exactly what we need. [d1] The period: [d1b] the whole year. [d2] The system it comes from, and [d2b] which tables. [d3] The fields: [d3b] check number, employee number, date, and amount. [d4] Then the [d4b] control totals: how many rows there are, and how many dollars, so that we can check what we get. [d5] And a [d5b] data dictionary, which says what each field means, and what kind of data it is.

## Numbers you can't add (kinds)

```screen
# Data comes in __@ti1 four kinds__
table A field | <Its kind | <What you can do
- @n1 Employee number | <__@n1b Nominal__: a label | <__@n2 Count__, and group
- @o1 Pay grade | <__@o1b Ordinal__: in order | <__@o2 Rank__
- @i1 Pay date | <__@i1b Interval__: even steps | <__@i2 Count the days__ between two
- @r1 Amount | <__@r1b Ratio__: a real zero | <__@r2 Any math__, averages too
--- @cnt
# Do you __@ti4 count it, or measure it__?
cards h=290
- @di ![check] __@di2* Discrete__ ;; You count it ;; 7 checks
- @co ![overtime] __@co2* Continuous__ ;; You measure it ;; 8.25 hours of work
--- @avg
# The average employee number __@av2=yellow means nothing__
[left 38]
image customer-cards 1:1 w=460
[right]
big @av1 ((@av1b 214.3))
list
- (x@av3) @av3 It is __@av3b=yellow nobody's number__
- (v@av4) @av4 A label is for __@av4b* counting and grouping__
--- @str
# Is it already __@ti3 in rows__?
buckets h=230
- @st1 ![ledger] __@st1b Structured__
  - @st1 In rows and fields
  - @st1 Payroll, sales, inventory
- @st2 ![filing-pile] __@st2b Unstructured__
  - @st2 Emails, contracts, scans
  - @st3 Take the facts __@st3b out first__
```

There are [ti1] four kinds, and the kind decides what you can do with a field. [n1] An employee number is [n1b] nominal. It's only a label, so you can [n2] count and group. [o1] A pay grade is [o1b] ordinal. Grades have an order, so you can [o2] rank them. [i1] A date is [i1b] interval. The days are evenly spaced, so you can [i2] count the days between two of them. [r1] And an amount is [r1b] ratio. It has a real zero, so you can do [r2] any math with it. [cnt] Amounts and quantities come in two more kinds. Do you [ti4] count it, or measure it? [di] The number of checks is [di2] discrete: you count it. [co] The hours that somebody worked are [co2] continuous: they can be any value, like 8 and a quarter. [avg] Say you average a few employee numbers, [av1] and you get [av1b] 214.3. That [av2] means nothing. [av3] It's [av3b] nobody's number. [av4] A label is for [av4b] counting and grouping. [str] You also ask if the data is already [ti3] in rows. [st1] Payroll is. That's [st1b] structured data. [st2] Emails, contracts, and scans are [st2b] unstructured. [st3] Somebody, or a program, has to [st3b] take the facts out first.

## One number in two tables (keys)

```screen
# Each fact is kept __@ti1 in one place__
cards h=280
- @pay ![pay-stubs] __@pay2 Payments__ ;; Check, employee number, date, amount
- @emp ![customer-cards] __@emp2 Employees__ ;; Employee number, name, date hired
text @nor This is called __@nor2* normalization__
--- @two
# The employee number __@ti2 joins them__
[left 48]
table Employees | <Name | <Hired
- @pk ((@pk1 212)) | <Ada | <March 1
- @pk 215 | <Sam | <June 15
note @pk2 __@pk3* Primary key__ ;; No other row has it
[right]
table Payments | <Employee | <Paid
- @fk 702 | <((@fk1 212)) | <12/05
- @fk 705 | <215 | <12/05
note @fk2 __@fk3* Foreign key__ ;; It points to the other table
--- @join
# So was Ada __@ti3 on staff__ that day?
timeline 0..12 pad=0
- @join year gray 0..12 Year 1
- @hr1 2 w=300 __@hr2 March 1__ ;; Hired
- @hr3 11.13 w=300 __@hr4 December 5__ ;; Paid
- @hr3 span green 2..12 On staff
text @yes __@yes1* Yes__
```

Payroll isn't one table. [pay] One has [pay2] the payments, [emp] and another has [emp2] the employees. That way, each fact is kept [ti1] in one place, and there's only one copy to fix. [nor] It's called [nor2] normalization. [two] The employee number [ti2] joins them. [pk] In the employees' table, Ada is [pk1] 212, [pk2] and no other row has that number. That's a [pk3] primary key. [fk] In the payments' table, check 702 went to [fk1] 212. Ada gets paid many times a year, so 212 can show up here again and again. [fk2] It only points to a row in the other table, so here it's a [fk3] foreign key. [join] Now we can ask if Ada was [ti3] on staff that day. [hr1] Ada was hired on [hr2] March 1, [hr3] and paid on [hr4] December 5. That's after the first day of work, [yes] so [yes1] yes. A computer can do that for every check of the year.

## Three steps where data gets lost (trip)

```screen
# ETL: __@ti1 three steps__, and three risks
cards h=250
- @e1 ![servers] __@e1b Extract__ ;; Pull it out ;; @e2 __@e2b=yellow Rows are missing__
- @tr1 ![sorter] __@tr1b Transform__ ;; Clean it, one format ;; @tr2 __@tr2b=yellow A mistake of yours__
- @l1 ![laptops] __@l1b Load__ ;; Into your software ;; @l2 __@l2b=yellow Rows are cut off__
--- @which
# Which step __@ti2 went wrong__ in England?
svg h=400
<trail y="150" stops="which 230, which+0.3 770, which+0.6 1310" />
<g data-at="which"><icon name="flask-conical" x="230" y="60" size="72" /><text x="230" y="232" text-anchor="middle">The labs' files</text></g>
<g data-at="which+0.3"><icon name="table-2" x="770" y="60" size="72" /><text x="770" y="232" text-anchor="middle" hl="wh1=yellow">Loaded in a spreadsheet</text></g>
<g data-at="which+0.6"><icon name="chart-column" x="1310" y="60" size="72" /><text x="1310" y="232" text-anchor="middle">The daily count</text></g>
<text data-at="wh2" x="770" y="330" text-anchor="middle" class="ax">It had no room for all of them</text>
```

Next, the data has to get to us. That takes [ti1] three steps, called {ETL|E T L} for short. [e1] [e1b] Extract: you pull it out of the client's system. The risk is that [e2] rows, or whole months, [e2b] are missing. [tr1] [tr1b] Transform: you clean it, and put it all in one format. The risk is that [tr2] you [tr2b] add a mistake of your own. [l1] And [l1b] load: you put it into your own software. The risk is that [l2] rows [l2b] are cut off. [which] So which step [ti2] went wrong in England? The labs had sent their files, and the files were fine. It was [wh1] the load. [wh2] The spreadsheet didn't have room for all of them, so the last rows were cut off.

## Compare the totals first (totals)

```screen
# One payday in Koala Inc.'s file: __@ti1 every row__
table tight Check | <Employee | <Date | Amount
- @f0 701 | <211 | <12/05 | $2,400
- @f0+0.15 702 | <212 | <12/05 | $3,100
- @f0+0.3 703 | <213 | <__@o2=yellow* 05/12__ | $2,800
- @f0+0.45 704 | <214 | <12/05 | $2,600
- @f0+0.6 __@o1=yellow* 704__ | <214 | <12/05 | $2,600
- @f0+0.75 705 | <215 | <12/05 | $3,300
- @f0+0.9 706 | <__@o3=yellow* Blank__ | <12/05 | $2,700
- @f0+1.05 707 | <219 | <12/05 | $3,500
--- @cmp
# Compare it with __@ti2 the control totals__
table | Koala Inc.'s system | Our file | Difference
- @c1 Rows | @c1 ((@c1b=black 7)) | @c2 ((@c2b=black 8)) | @c5 ((@c5b 1))
- @c1 Dollars | @c3 ((@c3b=black $20,400)) | @c4 ((@c4b=black $23,000)) | @c6 ((@c6b $2,600))
text @c7 Look into __@c7b* any difference__, however small
--- @dup
# One check is in the file __@ti3=yellow twice__
[left 38]
image same-card 1:1 w=460
[right]
table tight Check | <Employee | <Date | Amount
- @d1 (hl@d1b) 704 | <214 | <12/05 | $2,600
- @d1 (hl@d1c) 704 | <214 | <12/05 | $2,600
list
- (x@d3) @d2 The system has it __@d2b once__, // so __@d3=yellow the second row goes__
- (v@d4) @d4 Now __@d4b* both totals agree__
- (!) @d5 Twice in the system, too? // __@d6=yellow* Paid twice?__ Keep both rows
--- @gap
# Two __@ti4 more quick checks__
svg h=430
<g data-at="g1"><text x="0" y="50" class="ax">The check numbers, in order</text></g>
<g data-at="g1+0.2"><text x="0" y="125">701</text><text x="170" y="125">702</text><text x="340" y="125">703</text><text x="510" y="125">704</text><text x="680" y="125">705</text><text x="850" y="125">706</text><text x="1020" y="125">707</text></g>
<text data-at="g1b" x="1220" y="125" hl="g1b">No gaps</text>
<g data-at="g2"><text x="0" y="270" class="ax">The dates in the full file</text></g>
<g data-at="g2+0.2"><text x="0" y="345">Jan</text><text x="98" y="345">Feb</text><text x="196" y="345">Mar</text><text x="294" y="345">Apr</text><text x="392" y="345">May</text><text x="490" y="345">Jun</text><text x="588" y="345">Jul</text><text x="686" y="345">Aug</text><text x="784" y="345">Sep</text><text x="882" y="345">Oct</text><text x="980" y="345">Nov</text><text x="1078" y="345">Dec</text></g>
<text data-at="g2b" x="1220" y="345" hl="g2b">All 12 months</text>
```

[f0] Here's one payday from Koala's file, so that we can see [ti1] every row. Each row is one check, with its number, the employee, the date, and the amount. A few of them already look odd: [o1] a check that's in there twice, [o2] a date in May, [o3] and a blank. We'll get to all of them. [cmp] But before we clean anything, we compare the file with [ti2] the control totals. [c1] Koala's system has [c1b] 7 rows. [c2] Our file has [c2b] 8. [c3] Koala's system has [c3b] $20,400. [c4] We have [c4b] $23,000. [c5] So we have [c5b] 1 row too many, [c6] and [c6b] $2,600 too much. [c7] You look into [c7b] any difference, however small. [dup] And here it is. Check 704 is in the file [ti3] twice. [d1] It's the [d1b] same check, [d1c] the same employee, and the same amount. [d2] Koala's system has it [d2b] once, [d3] so the second row is only a copy, and it goes. [d4] Now [d4b] both totals agree. [d5] But what if Koala's system had it twice, too? Then somebody may really have been [d6] paid twice, and you'd keep both rows. [gap] Next, do two [ti4] more quick checks. [g1] The check numbers run from 701 to 707, with [g1b] no gaps. A gap could be a check that got lost, or one that somebody doesn't want us to see. [g2] And in the full file, the dates should cover [g2b] all 12 months. If the first one is in February, then a month is missing.

## Paid before the first day? (date)

```screen
# Was Kit paid __@ti1=yellow too early__?
table Check | <Employee | <Date | Amount
- @t3 703 | <213, Kit | <__@t3b=yellow 05/12__ | $2,800
timeline 0..12 pad=0
- @t3 year gray 0..12 Year 1
- @may 4.37 w=340 __@may2=yellow May 12?__ ;; Kit is paid
- @hir 9 w=300 __@hir2 October 1__ ;; Kit is hired
--- @syd
# Ask __@ti2 who typed the date__
[left 38]
image beach-shop 1:1 w=480
[right]
big @sy1 Kit works in __@sy1b Sydney__, Australia
table 05/12 means | 
- @sy0 In the United States | <May 12
- @sy2 In Australia | <__@sy3* December 5__
--- @fix
# Fix __@ti3 every date__ from that office
table Check | <In the file | <Kind of field | <Clean
- @fx0 702 | <12/05 | <Text | <December 5
- @fx1 703 | <05/12 | <Text | <__@fx1b December 5__
text @fx2 Text becomes __@fx2b* a real date__, in one format
```

[t3] Now check 703. Its date is [t3b] {05/12|zero five slash twelve}, so it looks as if Kit was paid on [may] [may2] May 12. But Kit was [hir] hired on [hir2] October 1. Was somebody paid almost five months [ti1] too early? [syd] Before you worry, ask [ti2] who typed the date. [sy1] Kit works in [sy1b] Sydney. [sy0] In the United States, the month comes first. [sy2] In Australia, the day does. So this is [sy3] December 5, the same payday as the rest. [fix] And if one date from Sydney is like that, you check [ti3] every date from that office. [fx0] In the file, every date is only text, and a computer can't tell which text comes first in time. [fx1] We turn each one [fx1b] [fx2] into [fx2b] a real date, in one format.

## The blank on check 706 (blank)

```screen
# One employee number __@ti1=yellow is missing__
[left 38]
image one-gap 1:1 w=460
[right]
table Check | <Employee | <Date | Amount
- @b1 705 | <215 | <12/05 | $3,300
- @b1 706 | <__@b2=yellow Blank__ | <12/05 | __@b3 $2,700__
- @b1 707 | <219 | <12/05 | $3,500
--- @del
# Delete the row, and __@ti2=yellow the totals are wrong__
stack max=20400 Koala Inc.'s system: 7 checks
- @de0 gray 20400 $20,400
stack max=20400 Without check 706: 6 checks
- @de1 gray 17700 ((@de1b=black $17,700))
- @de2 (hatch) 2700 $2,700
text @de3 A row that is hard to use is __@de3b* still a row__
--- @src
# Don't delete, and __@ti3=yellow don't guess__
doc Koala Inc.'s payroll system ;; Check 706
- @as0 Date | December 5
- @as0 Amount | $2,700
- (hl@as2) @as1 Employee | 216
text @as3 Look it up __@as3b* in the source__
--- @ssa
# 6.5 million blanks at __@ti4 Social Security__
[left 38]
image old-cards 1:1 w=470
[right]
note @ss1 __@ss1b 6.5 million__ ;; Aged 112 or older, // with no date of death
note @ss2 __@ss2b 35__ ;; People that old known // to be living in the world
small @ssa Social Security Administration, // Office of the Inspector General, March 2015
--- @who
# Were they __@ti5 being paid__?
svg h=480
<text data-at="ss3" x="0" y="40" hl="ss3b">Almost none were. Payments went to 266 of the numbers:</text>
<many name="user-round" count="266" across="38" x="0" y="80" size="32" step="41" green="13" data-at="ss3+0.6" />
<text data-at="ss4" x="0" y="425">13 probably right</text>
<text data-at="ss5" x="420" y="425" hl="ss5b=yellow">253 mistakes in the records</text>
text @ss6 A blank is __@ss6b* a question about the data first__
small @who The same audit, March 2015
```

[b1] On check 706, the employee number [ti1] is missing. The field is [b2] blank, so we don't know who got that [b3] $2,700. [del] You could just delete the row. [de0] But then you'd have 6 checks [de1] and [de1b] $17,700, and [ti2] your totals would be wrong. [de2] $2,700 that Koala really paid would be gone. [de3] A row that's hard to use is [de3b] still a row. [src] So don't delete it, and [ti3] don't guess. [as0] Go back to Koala's system. [as1] There, check 706 went to [as2] employee 216. [as3] You look it up [as3b] in the source. [ssa] Blanks are easy to misread. In 2015, auditors at [ti4] Social Security found [ss1] about [ss1b] 6.5 million people in its files who were 112 or older, with no date of death. [ss2] In the whole world, only [ss2b] 35 people that old were known to be living. [who] Were all of those people [ti5] being paid? No. [ss3] [ss3b] Almost none were. Payments went to 266 of the numbers. [ss4] 13 of those were probably right, [ss5] and [ss5b] 253 were mistakes in the records. [ss6] So a blank is [ss6b] a question about the data first.

## What the totals can't see (hash)

```screen
# Both totals agree, and __@ti1=yellow the file is wrong__
[left 38]
image two-names 1:1 w=460
[right]
big @h1 Say that check 702 went to Ada, // but our file says __@h1b=yellow Sam__
list ticks
- @h2 Still __@h2b 7 rows__
- @h3 Still __@h3b $20,400__
--- @ha
# Add up __@ti2 the employee numbers__
table tight Check | Koala Inc.'s system | That file
- @ha1 701 | 211 | 211
- @ha1 (hl@ha2) 702 | 212 | 215
- @ha1 703 | 213 | 213
- @ha1 704 | 214 | 214
- @ha1 705 | 215 | 215
- @ha1 706 | 216 | 216
- @ha1 707 | 219 | 219
- @ha3 (total) A hash total | ((@ha3b 1,500)) | @ha4 ((@ha4b=black 1,503))
```

So now the totals agree. Is every row right? Not always. [h1] Say that check 702 went to Ada, but our file says [h1b] Sam. [h2] It's still [h2b] 7 rows, [h3] and it's still [h3b] $20,400. Both totals agree, and [ti1] the file is wrong. [ha] So you add up something that you'd never normally add: [ti2] the employee numbers. [ha1] It's a hash total, like the one in the video on application controls. [ha3] In Koala's system, they come to [ha3b] 1,500. [ha4] In that file, they come to [ha4b] 1,503. The sum itself means nothing. But if the two sums differ, [ha2] something in that field has changed.

## The row you don't clean (real)

```screen
# The file is clean, so __@ti1 run the tests__
table tight Check | <Employee | <Paid twice? | <On staff that day?
- @r0 701 to 706 | <211 to 216 | <@r1 No | <@r2 Yes
- @r0 707 | <219 | <@r1 No | <@r3 __@r3b=yellow* Not in the employees' table__
text @r4 Koala Inc.'s system has __@r4b the same number__
--- @inv
# $3,500 went to __@ti2=yellow a number with no name__
[left 38]
image stranger-badge 1:1 w=480
[right]
list numbers
- @i1 __@i1b Ask__ who employee 219 is
- @i2 Find out __@i2b who approved__ the check
- @i3 And __@i3b whose bank account__ got the money
text @i4 A new employee, or __@i5=yellow somebody who doesn't exist__
--- @log
# Write down __@ti3 everything that you changed__
doc Changes to the payroll file ;; Koala Inc., one payday
- @lo1 Check 704 | __@lo1b One copy removed__
- @lo2 Check 703 | __@lo2b Date: December 5__
- @lo3 Check 706 | __@lo3b Employee: 216__
- @lo4 (total) 7 rows, $20,400 | __@lo4b* Agrees with the system__
```

[r0] The file is clean, so we can [ti1] run our tests. [r1] Was anybody paid twice? No, each check is there once, for a different employee. [r2] Was everybody on staff that day? For six of the checks, yes. [r3] But check 707 went to employee 219, who is [r3b] not in the employees' table. And that isn't a mistake in our file. [r4] Koala's system has [r4b] the same number. [inv] So [ti2] $3,500 went to a number with no name. This is the row that you don't clean. [i1] You [i1b] ask who employee 219 is. [i2] You find out [i2b] who approved the check, [i3] and [i3b] whose bank account got the money. [i4] It could be a new employee who isn't in the table yet. Or it could be [i5] somebody who doesn't exist. [log] Last, you write down [ti3] everything that you changed. Each change needs its reason. [lo1] On check 704, [lo1b] one copy was removed, because the system has it once. [lo2] On check 703, the date is now [lo2b] December 5, because Sydney puts the day first. [lo3] And check 706 now says [lo3b] employee 216, because that's what the system says. [lo4] And the clean file still [lo4b] agrees with the system.

## Before you trust a file (recap)

```screen
# From the request to __@ti1 the clean file__
recap
- @s1 :inbox: Ask | For __@z1* all of it__, with control totals
- @s2 :tag: Kinds | A label is for __@z2* counting, not for math__
- @s3 :scale: Totals | Rows and dollars, __@z3* before and after__
- @s4 :hash: Hash total | It sees __@z4* a changed number__
- @s5 :eraser: Clean | From __@z5* the source__, never by guessing
- @s6 :circle-question-mark: What's left | Still odd? __@z6* Look into it__
```

So here's how you get to [ti1] a clean file. [s1] Ask for [z1] all of it, with its control totals. [s2] Know what kind of data each field is. A label is for [z2] counting, and not for math. [s3] Compare the rows and the dollars [z3] before you clean, and again after. [s4] Use a hash total to see [z4] a changed number that those two would miss. [s5] Fix a date or a blank from [z5] the source, never by guessing. [s6] And if a row is still odd after all of that, [z6] look into it.

## Where to go next (outro)

[links] So clean the mistakes in the data, and then look hard at what's left. [next] In the next video, we'll put a year of sales on one chart, and four of the dots won't be where they belong. [date] Take a break first, if you need one.
