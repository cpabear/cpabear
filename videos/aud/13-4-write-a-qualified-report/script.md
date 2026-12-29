---
number: 13.4
title: Simulation: // write a qualified report
subtitle: Work out the effects, and then fix the draft
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## What a qualified report says (hook)

```screen
# What is __@ti1 a qualified report__?
[left 38]
image one-crack 1:1 w=480
[right]
text @fair The statements are fair, // __@fair+1* except for one thing__
list numbers
- @j1 Work out __@j1a how big__ it is
- @j2 Say it in __@j2a exactly the right words__
--- @ca
# In California, it was mostly __@ca2 missing evidence__
[left 38]
image statehouse 1:1 w=480
[right]
note @ca The State of California ;; Year ended June 30, 2024
note @mi What was missing? ;; Support for // __@mi2* unemployment benefits__
small @ca California State Auditor, // report 2024-001.1, September 2025
--- @one
# One problem, and __@ti2 three kinds of opinion__
table California's statements | The auditor's opinion
- @f1 The unemployment fund | __@f1a=yellow* None__: a disclaimer
- @f2 The larger group that it is part of | __@f2a* Qualified__
- @f3 Everything else | Unmodified
text @why How much of the statements __@why2 does the problem reach__?
small California State Auditor, report 2024-001.1, September 2025
```

A qualified report [ti1] says that the financial statements are fair, [fair] except for one thing. So writing one takes two steps. [j1] You work out [j1a] how big that one thing is, and then [j2] you say it in [j2a] exactly the right words. [ca] California got a report like that. For the year through June 2024, the problem was mostly [ca2] missing evidence, [mi] for the [mi2] unemployment benefits that the state had paid. [one] So the State Auditor's report had [ti2] three kinds of opinion: [f1] [f1a] none on the unemployment fund, [f2] a [f2a] qualified opinion on the larger group that the fund is part of, [f3] and clean opinions on the rest. [why] The question is always how much of the statements [why2] the problem reaches. [title] In this video, we'll work a whole simulation. We'll look at [view] what's on the screen, [memo] read the memo, [asset] fix the balance sheet, [income] then income, [check] and check the numbers. After that, we'll fix [opinion] the opinion, [basis] the basis under it, [amounts] and the sentence with the dollars, [drop] and take out one paragraph. [other] At the end, we'll look at other reasons to qualify.

## What is on the screen (view)

```screen
# Thornbury Medical Devices, Inc.
[left 38]
image analyzer 1:1 w=480
[right]
text @bl It makes machines // that __@bl2 test blood__
text @no It is __@no2 not a public company__
text @cr We work for its auditor, // Calloway Reyes LLP
--- @shot
# There is __@ti1 one exhibit__, and __@cells+0.2 a table__
[left 68]
shot exam-view.png
- @mem (until@cells) box 2008,228,940,1404 ;; 1
- @cells box 1254,1149,398,516 ;; 2
[right]
list numbers
- @mem The memo ;; It opens beside the task
- @cells Part 1 ;; __@cells+1 Six amounts__
- @rep Part 2 ;; __@rep+1 Farther down__
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @six
# Part 2: __@ti2 six pieces of a draft report__
cards h=260
- @c1 ![pen-change] __@c1a* Revise it__ ;; Pick from a list
- @c2 ![report] __@c2a* Keep it__ ;; Some pieces are right
- @c3 ![strike-line] __@c3a* Delete it__ ;; Some do not belong
```

The company is Thornbury Medical Devices. [bl] It makes machines that [bl2] test blood in a lab, [no] and it's [no2] not a public company. [cr] We work for its auditor, Calloway Reyes. [shot] Here's the simulation, in our practice exam view. [mem] There's [ti1] only one exhibit, a memo, and it opens beside the task. [cells] Part 1 is a table with six amounts to fill in. [rep] Part 2 is farther down on the page. [six] It's a draft of our report, with [ti2] six pieces underlined. For each one, [c1] you can [c1a] pick a revision from a list, [c2] you can [c2a] keep the words as they are, [c3] or you can [c3a] delete them.

## Read the memo first (memo)

```screen
# Read __@ti1 the whole memo__ first
[left 60]
doc Memo ;; __@an The next blood analyzer__
- @c1 Costs capitalized, Year 1 | __@c1a $800,000__
- @c2 Costs capitalized, Year 2 | __@c2a 1,200,000__
- @am Years to amortize each | 4
- @tx Deferred tax liability | 25%
[right]
note @am Amortization ;; It starts __@am2 the year after__
note @tx Tax ;; 25% of __@tx2 what is left__ // in the account
--- @eq
# This one is __@eq2 really an asset__
[left 38]
image lab 1:1 w=480
[right]
big @eq $300,000
text @eq Test equipment for the lab
note @oth Other projects can use it ;; So __@oth2* leave it alone__
--- @rd
# Can __@ti2 the other costs__ be an asset?
[left 38]
image prototype 1:1 w=480
[right]
list plain
- @k1 (x@r1) Engineers' salaries
- @k2 (x@r1+0.3) Prototypes
- @k3 (x@r1+0.6) Testing
note @r1 Research and development ;; Under U.S. GAAP, an expense __@r2* when incurred__
text @pr "Commercially promising" __@pr2=yellow does not change that__
```

Read [ti1] the whole memo before you fill in anything. Thornbury is developing [an] its next blood analyzer, and it put the costs on its balance sheet: [c1] [c1a] $800,000 in Year 1, [c2] and [c2a] $1,200,000 in Year 2. [am] It spreads each year's costs over four years, starting [am2] the year after. [tx] Its tax return deducts the costs right away, so it also has a deferred tax liability: 25% of [tx2] what's left in the account. [eq] The memo also has $300,000 of test equipment for the lab. [oth] Other projects can use that, too, so it [eq2] really is an asset, and [oth2] you can leave it alone. [rd] What about [ti2] the other costs? [k1] They're engineers' salaries, [k2] prototypes, [k3] and testing. [r1] That's all research and development, and under GAAP, it's an expense [r2] when you incur it. [pr] Management says that the analyzer is commercially promising, but that [pr2] doesn't change the rule.

## Fix the balance sheet (asset)

```screen
# How much of it __@ti1 has to go__?
bridge h=480 $
- @b0 (start) Year 1 costs | 800,000
- @b1 Year 2 costs | +1,200,000
- @b2 Amortization | -200,000
- @b3 (total) The account | ((@b3a 1,800,000))
--- @split
# Two more numbers __@ti2 go with it__
stack max=1800 Capitalized development costs: $1,800,000
- @dt green 450 $450,000 ;; Deferred tax liability, __@dt2 25%__
- @se gray 1350 $1,350,000 ;; __@se2 Stockholders' equity__, the rest
eq $1,800,000 | @a1 - $450,000 | @a2 = __@a3* $1,350,000__
--- @half
# __@ti3 Three of the six__ are done
[left 60]
table Part 1 | Too high by
- @h1 Capitalized development costs | $1,800,000
- @h2 Deferred tax liability | 450,000
- Income before taxes | 
- Income tax expense | 
- Net income | 
- @h3 Stockholders' equity | 1,350,000
[right]
note @nx Next ;; __@nx2 Year 2 income__
```

So start with the balance sheet at the end of Year 2. [b0] Take the $800,000 from Year 1, [b1] and add the $1,200,000 from Year 2. [b2] Then take away the amortization for Year 2, which is a quarter of the $800,000. [b3] That leaves [b3a] $1,800,000 in the account. How much of that [ti1] has to go? All of it. That's the first of our six cells. [split] And when an asset goes, [ti2] something on the other side of the balance sheet goes with it. [dt] The deferred tax liability is [dt2] 25% of the account, so that's $450,000. [se] The rest is sitting in [se2] stockholders' equity. [a1] So take the $450,000 away, [a2] and equity is too high by [a3] $1,350,000. [half] That's [ti3] three of the six cells: [h1] the account, [h2] the deferred tax liability, [h3] and equity. [nx] The other three are all [nx2] Year 2 income.

## Then fix income (income)

```screen
# Income is __@ti1 for Year 2 only__
[left 34]
image books-close 1:1 w=430
[right]
table Year 2 expense | Amount
- @g Under U.S. GAAP | __@g2 $1,200,000__
- @e Already on the books | __@e2=yellow 200,000__
- (total) @d Still missing | ((@d2 $1,000,000))
--- @p
# Now take __@ti2 the tax__ out
[left 46]
table Too high by | Amount
- @p1 Income before taxes | $1,000,000
- @t Income tax expense, 25% | __@t2 250,000__
- (total) @n Net income | __@n2* $750,000__
[right]
note @trap $1,200,000 is __@tr2=yellow the trap__ ;; It forgets the amortization
```

For income, we look [ti1] at Year 2 only. [g] Under GAAP, the whole $1,200,000 is an expense in Year 2. So is income too high by [g2] $1,200,000? Not quite. [e] Thornbury already took some expense, [e2] the $200,000 of amortization, and that wouldn't be there at all. [d] So the expense that's still missing is [d2] $1 million. [p] [p1] That's how much income before taxes is too high. [t] Then [ti2] the tax on it, at 25%, is too high by [t2] $250,000, [n] and net income is too high by [n2] $750,000. [trap] If you put $1,200,000 for income before taxes, that's [tr2] the trap: you forgot the amortization.

## Check it before part 2 (check)

```screen
# Equity holds __@ti1 both years' mistakes__
bridge h=470 $
- @y1 (start) Year 1 net income | 600,000
- @y2 Year 2 net income | +750,000
- @tot (total) Equity | ((@tot2 1,350,000))
text @y0 Year 1: $800,000, less 25% tax
--- @all
# Part 1 is __@ti2 done__
[left 56]
table Too high by | Amount
- @s1 Capitalized development costs | $1,800,000
- @s2 Deferred tax liability | 450,000
- @s3 Income before taxes | 1,000,000
- @s4 Income tax expense | 250,000
- @s5 Net income | 750,000
- @s6 Stockholders' equity | 1,350,000
[right]
note @five Hold on to them ;; __@five2 Five of these six__ // go in the report
```

Before part 2, check your numbers in another way. The Year 1 statements aren't in this report, but equity still holds [ti1] both years' mistakes. [y0] In Year 1, there was no amortization yet, so income was too high by the whole $800,000. [y1] After tax, that's $600,000. [y2] Add the $750,000 from Year 2, [tot] and you get [tot2] $1,350,000, the same number that we have for equity. [all] So part 1 is [ti2] done. [s1] The account is $1,800,000, [s2] the deferred tax liability is $450,000, [s3] income before taxes is $1 million, [s4] the tax is $250,000, [s5] net income is $750,000, [s6] and equity is $1,350,000. [five] Hold on to them, because [five2] five of these six go in the report.

## Fix the opinion (opinion)

```screen
# Which opinion __@ti1 is it__?
table  | Material only | Material and pervasive
- @w1 The numbers __@w2* are wrong__ | __@qq* Qualified__ | __@ad Adverse__
- @w3 Evidence is missing | Qualified | Disclaimer
--- @far
# How far __@far2 does it reach__?
cards h=360
- @far ![one-crack] __@one1 One place__ in the statements ;; Material only
- @many ![many-cracks] __@many2=yellow A large part__ of the statements ;; Material and pervasive
--- @st
# The problem is __@st2 one asset__
stack max=21400
- @st gray 21400 $21,400,000 ;; The company's total assets
stack max=21400
- @st1 green 1800 $1,800,000 ;; This asset
text @mt Over materiality of $250,000: __@mt2* material__
text @np One asset, and the accounts that go with it: __@np2* not pervasive__
--- @hd
# The heading __@ti2=yellow is wrong__
[left 38]
image pen-change 1:1 w=460
[right]
note @hd The draft says ;; ~~@hx Adverse Opinion~~
note @hx We change it to ;; __@hx2* Qualified Opinion__
--- @po
# Do we __@tp know the effects__?
[left 60]
doc Qualified Opinion
- @po In our opinion, __@po2=yellow except for the possible__
- @po __@po2+0.4=yellow effects of the matter__ described in
- @po the Basis for Qualified Opinion
- @po section of our report, the...
[right]
note @po3 "Possible" ;; We could not get the evidence, // so __@po4=yellow we do not know__
note @kn But we do ;; We just __@kn2* worked them out__
--- @fx
# Three ways to __@ti3 start the sentence__
table "In our opinion, ..." | It means
- @fx1 "...except for the __@fx2=line effects__ of..." | __@fx3* We know them.__ Qualified
- @fy1 "...except for the __@fy2=line possible__ effects of..." | Evidence is missing. Qualified
- @sg "...because of the __@sg2=line significance__ of..." | Pervasive. __@sg3=yellow Adverse__
```

Now the report. Which opinion [ti1] is it? [w1] Here, the numbers [w2] are wrong, [w3] and no evidence is missing, so it's [qq] qualified or [ad] adverse. [far] Which one depends on [far2] how far it reaches. Is it in [one1] one place, [many] or does it reach [many2] a large part of the statements? [st] Thornbury has total assets of $21,400,000, [st1] and [st2] this asset is $1,800,000 of that. [mt] That's well over materiality of $250,000, so it's [mt2] material. [np] But it's one asset, and the accounts that go with it, so our partner decided that it's [np2] not pervasive. Our opinion is qualified. [hd] Now look at the draft. The heading [ti2] is wrong. [hx] It says adverse opinion, so we change it to [hx2] qualified opinion. [po] Under it, the draft says that the statements are fair, [po2] except for the possible effects of the matter. [po3] We'd write "possible" if we couldn't get the evidence, and [po4] we didn't know the effects. [kn] But [tp] we do know them. We just [kn2] worked them out. [fx] So there are three ways to [ti3] start this sentence. [fx1] The answer is [fx2] except for the effects, because [fx3] we know what they are. [fy1] Except for the [fy2] possible effects is for missing evidence. [sg] And because of [sg2] the significance of the matter is how you'd start [sg3] an adverse opinion.

## Explain why, in the basis (basis)

```screen
# The basis __@ti1 explains the problem__
[left 60]
doc Basis for Qualified Opinion
- @g1 ...Accounting principles generally
- @g1 accepted in the United States of
- @g1 America require that research and
- @g1 development costs be __@g2=line charged to__
- @g1 __@g2+0.4=line expense when incurred.__
[right]
note @g3 Is it true? ;; Yes
note @g4 Does the reader need it? ;; Yes, so we __@g5* keep it__
--- @e1
# The next sentence __@ti2=yellow gives no numbers__
[left 60]
doc Basis for Qualified Opinion
- @e1 ...Management __@e2=yellow has not determined__
- @e1 __@e2+0.4=yellow the effects__ of this departure,
- @e1 and accordingly __@e3=yellow* we have not__
- @e1 __@e3+0.4=yellow* quantified them.__
[right]
note @e4 But we worked them out ;; So the report __@e5* has to give them__
note @im The only exception ;; It is __@im2 impracticable__, // and the report says so
```

After the opinion comes the basis. That's where the report [ti1] explains the problem. [g1] The first underlined sentence says what GAAP requires: research and development costs are [g2] charged to expense when incurred. [g3] That's true, [g4] and the reader needs it to see what's wrong. So we [g5] keep it, just as it is. [e1] The next sentence [ti2] gives no numbers. It says that management [e2] hasn't determined the effects, so [e3] we haven't quantified them. [e4] But we just did. When an amount is wrong, the report [e5] has to say by how much, even if management never worked it out. [im] The only exception is when that's [im2] impracticable, and then the report has to say so.

## The sentence with the dollars (amounts)

```screen
# The right choice __@ti4 has room for the dollars__
[left 60]
doc Basis for Qualified Opinion
- @if If these costs had been __@if2=line expensed as__
- @if __@if2+0.4=line incurred,__ [five accounts]... would
- @if have been __@if3=line decreased by__ $[amount],
- @if $[amount], $[amount], $[amount], and
- @if $[amount], respectively...
[right]
note @bl Five blanks ;; They are for amounts // __@bl2* from part 1__
--- @tab
# Five names, and __@ti1 five amounts__
table In the sentence, in this order | Decreased by
- @o1 Capitalized development costs | $1,800,000
- @o2 The deferred tax liability | 450,000
- @o3 Income tax expense | 250,000
- @o4 Net income | 750,000
- @o5 Stockholders' equity | 1,350,000
--- @res
# Keep them __@ti2 in the same order__
[left 38]
image notes-check 1:1 w=460
[right]
note @res "Respectively" ;; The first amount goes with __@res2* the first name__
note @out Income before taxes ;; It was in part 1, and it is __@out2=yellow not in this sentence__
--- @bel
# One more word __@ti3 in the basis__
[left 60]
doc Basis for Qualified Opinion
- @bel ...We believe that the audit evidence
- @bel we have obtained is sufficient and
- @bel appropriate to provide a basis for our
- @bel __@bel2=line qualified__ audit opinion.
[right]
note @enough Our evidence __@enough2* is enough__ ;; What is wrong is the accounting
```

So the right choice is the one that [ti4] has room for the dollars. [if] It says, if these costs had been [if2] expensed as incurred, five accounts would have been [if3] decreased by, and then it has [bl] five blanks. They're for amounts [bl2] from part 1. [tab] So we fill in [ti1] five amounts. [o1] The account itself, $1,800,000. [o2] The deferred tax liability, $450,000. [o3] Income tax expense, $250,000. [o4] Net income, $750,000. [o5] And stockholders' equity, $1,350,000. [res] The sentence ends with the word respectively, so keep them [ti2] in the same order. The first amount goes with [res2] the first name. [out] Income before taxes was in part 1, but it's [out2] not in this sentence. [bel] The last sentence [ti3] in the basis needs one more word. We believe that we have enough evidence for our [bel2] qualified audit opinion. [enough] And that's true. Our evidence [enough2] is enough. It's the accounting that's wrong.

## The paragraph that has to go (drop)

```screen
# This paragraph __@ti1=yellow contradicts the opinion__
[left 60]
doc Emphasis of Matter
- @em We draw attention to __@em2=line Note 5,__ which
- @em describes the Company's policy of
- @em capitalizing development costs. Our
- @em opinion is __@nm=yellow not modified__ with respect
- @em to this matter.
[right]
note @why1 But it is modified ;; For __@why2* this same matter__
--- @use
# Where does __@ti2 the reader find out__?
[left 38]
image strike-line 1:1 w=460
[right]
table The company reported it | We put it in
- @u1 The right way | An emphasis of matter
- @u2 The wrong way | __@u2a* The basis__
text @del So we __@del2=yellow* delete the paragraph__
```

The last piece is a whole paragraph. [em] It's called an emphasis of matter. It points to [em2] Note 5, where the company describes how it capitalizes these costs, and it says that our opinion is [nm] not modified because of it. [why1] But it is modified, for [why2] this same matter. So the paragraph [ti1] contradicts the opinion. [use] Where should [ti2] the reader find out? [u1] If the company reported something the right way, and it's very important, that can go in an emphasis of matter. [u2] If it's reported the wrong way, it goes in [u2a] the basis, and it's there already. A note about a mistake doesn't fix the mistake. [del] So we [del2] delete the whole paragraph, and part 2 is done.

## Other reasons to qualify (other)

```screen
# A different problem needs __@ti1 a different basis__
table What went wrong | What the basis gives
- @o1 An amount is wrong | __@o1a* The effects__, in dollars
- @o2 A disclosure is left out | __@o2a* The disclosure itself__, if practicable
- @o3 Evidence is missing | __@o3a* The reasons__ we could not get it
text @ot Another problem that would change the opinion? // We __@ot2 describe that one, too__
--- @tl
# Tell the board __@ti2 before we issue it__
[left 42]
image board 1:1 w=500
[right]
note @gv Those charged with governance ;; Often the board
list numbers
- @t1 __@t1a What is wrong__
- @t2 __@t2a The words__ that we plan to use
text @nv They __@nv2=yellow cannot veto__ our report
text @fix They can get management // to __@fix2* correct the statements__
```

What if the problem is something else? Then [ti1] the basis is different, too. [o1] For a wrong amount, it gives [o1a] the effects, in dollars. [o2] For a disclosure that's left out, it says what's missing, and if it's practicable, it gives [o2a] the disclosure itself. [o3] For missing evidence, it gives [o3a] the reasons that we couldn't get it. [ot] And if we know about another problem that would change the opinion, we [ot2] describe that one, too. [tl] There's one more step [ti2] before we issue the report. We tell [gv] those charged with governance, often the board, [t1] [t1a] what's wrong, [t2] and [t2a] the words that we plan to use. [nv] They [nv2] can't veto our report. [fix] But they can get management to [fix2] correct the statements, and then there's nothing left to qualify.

## The whole simulation (recap)

```screen
# From __@ti1 a memo to a report__
recap
- @r1 :file-text: Read the memo | What is wrong, and __@z1* how far it reaches__
- @r2 :scale: The balance sheet | __@z2* The whole account__, its tax, and equity
- @r3 :calendar: Income | __@z3* One year__, less what is on the books
- @r4 :pen-line: The opinion | Except for __@z4* the effects__
- @r5 :list: The basis | What GAAP requires, and __@z5* the dollars__
- @r6 :trash-2: Emphasis of matter | __@z6=yellow* Never__ for the same problem
```

So that's how you get from [ti1] a memo to a report. [r1] Read the whole memo: what's wrong, and [z1] how far it reaches. [r2] On the balance sheet, take out [z2] the whole account, its tax, and the rest from equity. [r3] For income, take [z3] one year, less what's already on the books. [r4] The opinion says except for [z4] the effects, because we know them. [r5] The basis says what GAAP requires, and it gives [z5] the dollars. [r6] And an emphasis paragraph is [z6] never for the same problem.

## Where to go next (outro)

Now the heading, the opinion, and the basis all tell the reader the same thing. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll see where an emphasis paragraph does belong, and how it's different from an other-matter paragraph. [date] See you there.
