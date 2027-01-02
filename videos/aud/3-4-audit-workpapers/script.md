---
number: 3.4
title: Workpapers: could a // stranger follow your work?
subtitle: One thin page, rebuilt line by line
bear: knitting
voice: Wren
spoken: shine
links: Engagement Documentation: the chapter, practice questions, and a simulation
---

## What workpapers are for (hook)

```screen
# Workpapers are __@ti1 the record of an audit__
[left 38]
image filing-cabinet 1:1 w=470
[right]
list plain
- @w1 What you __@w1b tested__
- @w2 What you __@w2b found__
- @w3 What you __@w3b decided__, and why
text @w4 They have to __@w4b* support the report__
--- @bl
# One team signed __@ti2=yellow blank papers__
[left 38]
image blank-sign 1:1 w=500
[right]
list plain
- @b1 The client: AmTrust, // __@b1b an insurance company__
- @b2 In December 2013, the audit was // about __@b2b=yellow 870 hours behind__
- @b3 The team was told "to load // __@b3b=line blank or placeholder documents__" // and sign them
small @b1 SEC order, Release No. 34-84419, October 12, 2018
--- @tl
# The signatures came __@ti3=yellow before the work__
timeline 0..44 pad=0
- @tl year gray 0..44 2014
- @c1 6 w=400 __@c1b February 27__ ;; Papers signed, with // no tests done
- @c2 10 ^ w=440 __@c2b March 3__ ;; The report goes out, clean
- @c3 span green 10.6..41 The missing work
text @c4 The work was saved over the blank pages, // and __@c4b=yellow the old dates stayed__
small @tl SEC order, Release No. 34-84419, October 12, 2018
```

[ti1] Workpapers are the record of an audit. They show [w1] what you [w1b] tested, [w2] what you [w2b] found, [w3] and what you [w3b] decided. [w4] The auditor's report rests on them, so they have to [w4b] support it. [bl] So what if they aren't true? [b1] In December 2013, a team at a big firm was auditing AmTrust, [b1b] an insurance company. [b2] It was about [b2b] 870 hours behind. The SEC found that it was told [b3] to load, quote, [b3b] "blank or placeholder documents," and to sign them. So people [ti2] signed blank papers. [tl] [c1] [c1b] On February 27 of 2014, two papers were signed for tests that nobody had done. [c2] On [c2b] March 3, the clean report went out. [c3] Then the team did the missing work over the next month. So the signatures came [ti3] before the work. [c4] The work was saved over the blank pages, and [c4b] the old dates stayed. [title] In this video, we'll take one thin page from an audit file, and make it good. We'll ask [thin] who reads it. Then we'll fix it line by line: [which] what we tested, [found] what we found, [sign] and who signed. Then we'll look at [calls] the hard decisions, [small] a very small audit, [keep] what you can leave out, [public] and what changes for a public company.

## Who are you writing for? (thin)

```screen
# "__@ti1=line Looked at the big ones__"
[left 38]
image file-reader 1:1 w=500 | @who From outside the firm
[right]
doc Equipment purchases ;; Grizzly Inc., Year 1
- @t1 Looked at __@t1b=yellow the big ones__.
- @t2 All __@t2b=yellow good__.
- @t3 T.C.
[full]
text @t0 Two years later, __@t0b=yellow nobody can say what it means__
--- @st
# Write for __@ti2 an experienced stranger__
list numbers
- @s1 They __@s1b know auditing__, and the client's business
- @s2 They __@s2b=yellow never worked__ on this audit
- @s3 They must understand it __@s3b* from the file alone__
--- @wo
# Who else __@ti5 opens the file__?
cards h=220
- @w1 ![checklist] The reviewers ;; __@w1b Before the report__
- @w2 ![client-visit] Next year's team ;; __@w2b To plan its audit__
- @w3 ![magnifier] Inspectors ;; __@w3b Years later__
--- @s4
# "Can't I just __@ti3=yellow explain it__?"
[left 38]
image review-talk 1:1 w=500
[right]
list
- (v@s5) @s5 Talk can __@s5b explain__ // what is in the file
- (x@s6) @s6 It can't __@s6b=yellow replace__ // what is missing
--- @un
# They have to understand __@ti4 three things__
cards h=220
- @c1 ![checklist] What you did ;; __@c1b Nature, timing, extent__
- @c2 ![magnifier] What you found ;; __@c2b Results, evidence__
- @c3 ![scale] What you decided ;; __@c3b Findings, judgments__
```

Our client is Grizzly Inc., a private company that makes canoes. Two years after its audit, somebody [who] from outside the firm opens the file, and finds this page. [t1] [ti1] "Looked at the big ones." [t2] "All good." [t3] And two initials. Which ones were [t1b] the big ones? What does [t2b] good mean? [t0] It may have been careful work, but [t0b] nobody can say. [st] So who should you write for? For [ti2] an experienced stranger. [s1] The standards describe an auditor who [s1b] knows auditing, and knows the client's kind of business, [s2] but who [s2b] never worked on this audit. [s3] That person has to understand your work [s3b] from the file alone. [wo] And who else [ti5] opens the file? [w1] The people who review your work, [w1b] before the report goes out. [w2] The team that comes back next year, [w2b] and needs a place to start. [w3] And inspectors, sometimes [w3b] years later, when you've forgotten the job. [s4] Can't you just [ti3] explain it when they ask? [s5] Yes, you can [s5b] explain what's in the file. [s6] But talk can't [s6b] replace what's missing. [un] So the file has to show [ti4] three things. [c1] What you did. The standards say its [c1b] nature, timing, and extent: what kind of test, when, and how much. [c2] What you found, with [c2b] the results and the evidence. [c3] And what you decided, on [c3b] the findings and judgments that matter.

## Which ones did you test? (which)

```screen
# First, say __@ti1 what you did__
[left 38]
image receipts 1:1 w=470
[right]
big @d0 "Looked at" becomes a test
list plain
- @d1 Which ones? // Every purchase __@d1b over $50,000__
- @d2 Against what? // __@d2b The invoice__, and __@d2c the delivery receipt__
--- @li
# Then __@ti2 list the items__
table Item | Invoice | Delivered | Amount
- @i1 Canoe mold | @n1 __@n1b 4471__ | @i1 March 9 | $180,000
- @i2 Paint booth | @n1 __@n1c 4502__ | @i2 May 20 | $140,000
- @i3 Drying oven | @n1 __@n1d 4688__ | @i3 August 3 | $75,000
- @i4 Forklift | @n1 __@n1e 4713__ | @i4 January 8, Year 2 | $55,000
text @n2 __@n2b* Identifying characteristics__: anyone can find the same four papers
--- @oth
# What do you write for __@ti3 other tests__?
table You test | So you write down
- @o1 Journal entries | __@o1b Entry number, date, and amount__
- @o2 Confirmations | __@o2b Each customer, and each balance__
text @o3 Not enough: __@o3b=yellow "Tested a sample, no exceptions"__
```

Let's fix that page. First, [ti1] say what you did. [d0] "Looked at" isn't a test. [d1] So which ones did we look at? Every purchase [d1b] over $50,000. [d2] And what did we compare them with? [d2b] The invoice, and [d2c] the receipt that the warehouse signed when each one arrived. [li] Then [ti2] list the items. [i1] A mold for making canoes, [i2] a paint booth, [i3] a drying oven, [i4] and a forklift. [n1] And look at the second column. Those are the invoice numbers: [n1b] 4471, [n1c] 4502, [n1d] 4688, [n1e] and 4713. [n2] The standards call them [n2b] identifying characteristics. They let anybody go and find the same four papers. [oth] For [ti3] other tests, it's the same idea. [o1] For journal entries, you give [o1b] the entry number, the date, and the amount. [o2] For confirmations, the letters to customers, you list [o2b] each customer and balance. [o3] So a note that says [o3b] "tested a sample, no exceptions" isn't enough. A sample of what?

## What did you find? (found)

```screen
# Now read __@ti1 the delivery dates__
timeline 0..24 pad=0
- @y1 year gray 0..12 Year 1
- @y1 year gray 12..24 Year 2
- @y1 2.26 w=300 March 9 ;; Canoe mold
- @y2 4.61 ^ w=300 May 20 ;; Paint booth
- @y3 7.06 w=300 August 3 ;; Drying oven
- @y4 12.23 ^ w=400 __@y4b=yellow* January 8__ ;; Forklift
[full]
text @y5 Grizzly Inc. put the forklift in its books __@y5b=yellow in Year 1__
--- @fk
# "All good" __@ti2=yellow was wrong__
[left 38]
image late-forklift 1:1 w=500
[right]
list plain
- @f1 What we found: // the forklift __@f1b came after year-end__
- @f2 What happened next: // Grizzly Inc. __@f2b takes out $55,000__
text @f3 A problem needs __@f3b* an ending__ in the file
```

Next, what did we find? Read [ti1] [y1] the delivery dates. The mold came in March, [y2] the paint booth in May, [y3] and the oven in August. [y4] But the forklift came on [y4b] January 8 of Year 2. [y5] And Grizzly had put it in the books [y5b] in Year 1. [fk] So "all good" [ti2] was wrong, and nobody saw it, because nobody had to write down the date. That's one good reason to do this properly. [f1] Now the page says what we found: the forklift [f1b] came after year-end, and Grizzly didn't own it before that. [f2] And it says what happened next. Grizzly [f2b] takes $55,000 out of Year 1. [f3] A problem needs [f3b] an ending in the file. If there isn't one, the next reader will ask if you ignored it.

## Who did it, and when? (sign)

```screen
# Two names, and __@ti1 two dates__
doc Equipment purchases ;; Grizzly Inc., Year 1
- @p1 Prepared by | T. Cub, __@p1b February 10, Year 2__
- @p2 Reviewed by | M. Ursa, __@p2b February 17, Year 2__
- @p3 How much was reviewed | __@p3b* All of it__
--- @full
# Now a stranger __@ti4* can follow it__
doc Equipment purchases ;; Grizzly Inc., Year 1
- @z1 Tested | __@z1b Every purchase over $50,000__: $450,000
- @z2 Compared with | Invoices __@z2b 4471, 4502, 4688, 4713__, and receipts
- @z3 Found | The forklift came late: __@z3b=yellow $55,000 comes out__
- @z4 Conclusion | __@z4b $395,000 belongs in Year 1__
- @z5 Signed, and reviewed | __@z5b T. Cub, and M. Ursa__, with the dates
--- @tr
# The date has to be __@ti2 the real one__
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @r1 On the AmTrust audit, two reviewers // signed __@r1b=yellow more than 2,000 papers__
- @r2 From __@r2b Friday to Monday__
- @r3 "...work papers they did // __@r3b=line not actually review__"
small @r1 SEC order, Release No. 34-84419, October 12, 2018
--- @out
# How did anybody __@ti3 find out__?
[left 38]
image two-forms 1:1 w=470
[right]
list plain
- @v1 One copy of the file: // the day __@v1b the report went out__
- @v2 The final file, __@v2b a month later__
- @v3 The SEC's staff __@v3b* compared the two__
```

Now sign it. A page needs two names, and [ti1] two dates. [p1] Who did the work, and [p1b] when they finished. [p2] Who reviewed it, and [p2b] when. [p3] And how much of it they reviewed. Here, it's [p3b] all of it. [full] So here's the whole page again. [z1] We tested [z1b] every purchase over $50,000, which came to $450,000. [z2] We compared them with [z2b] four invoices, and with the delivery receipts. [z3] We found a forklift that came late, so [z3b] $55,000 comes out. [z4] And the page ends with a conclusion: [z4b] $395,000 belongs in Year 1. [z5] With [z5b] two names and two dates, [ti4] a stranger can follow it. [tr] And the date has to be [ti2] the real one. Go back to the AmTrust audit. [r1] The SEC found that two reviewers signed [r1b] more than 2,000 papers [r2] between [r2b] a Friday and the next Monday, including papers that they did [r3] [r3b] not actually review. A signature says that you did the work, on that day. [out] And how did anybody [ti3] find out? [v1] The SEC's staff asked for a copy of the file as it was when [v1b] the report went out. [v2] There was also the final file, with the work that was done [v2b] over the next month. [v3] And they [v3b] compared the two.

## The hard decisions (calls)

```screen
# How long will __@ti1 the canoe mold last__?
[left 38]
image canoe-machine 1:1 w=500
[right]
columns h=420
- (legend) gray Years of use
- @m1 Grizzly Inc. | 10
- @m2 Maker's manual | 6
- @m3 Our estimate | 12
--- @me
# So we write __@ti2 a short memo__
doc Memo: useful life of the canoe mold ;; Grizzly Inc., Year 1
- @e1 Evidence that disagrees | __@e1b=yellow 6 years__, at 1,000 canoes a year
- @e2 What we did about it | It makes __@e2b 500 a year__, so 12 years
- @e3 Who we talked to | The controller, __@e3b February 12__
- @e4 Conclusion | __@e4b* 10 years is reasonable__
--- @wh
# Which matters need __@ti3 this much__?
list numbers
- @h1 __@h1b Significant risks__
- @h2 Signs that the statements __@h2b=yellow may be wrong__
- @h3 A test that was __@h3b very hard to do__
- @h4 Anything that could __@h4b change the report__
text @h5 Write __@h5b* why__, what else you considered, and who you asked
--- @de
# And if you __@ti4=yellow depart from a requirement__?
text @k0 The standards say "should": __@k0b a presumptively mandatory requirement__
svg h=280
<trail y="130" stops="k1 230, k2 790, k3 1350" />
<g data-at="k1"><icon name="skip-forward" x="230" y="46" size="50" /><text class="sm" x="230" y="194" text-anchor="middle" hl="k1b">Rare case:<tspan x="230" dy="42">ineffective here</tspan></text></g>
<g data-at="k2"><icon name="message-circle-question-mark" x="790" y="46" size="50" /><text class="sm" x="790" y="194" text-anchor="middle" hl="k2b">Write down<tspan x="790" dy="42">why</tspan></text></g>
<g data-at="k3"><icon name="target" x="1350" y="46" size="50" /><text class="sm" x="1350" y="194" text-anchor="middle" hl="k3b">And how your other test<tspan x="1350" dy="42">reached the same goal</tspan></text></g>
```

Some pages need more than a list. [m1] Grizzly says that [ti1] the canoe mold will last 10 years. [m2] But the maker's manual says 6. [m3] And our own number is 12. So do we throw the manual away? No. [me] When the evidence disagrees, we write [ti2] a short memo. [e1] The manual says [e1b] 6 years, for a company that makes 1,000 canoes a year. [e2] Grizzly makes [e2b] 500, so the mold should last about 12. Grizzly's 10 is close to that. [e3] We talked with the controller, and we write [e3b] the date. [e4] So our conclusion is that [e4b] 10 years is reasonable. [wh] Which matters need [ti3] this much? [h1] [h1b] Significant risks. [h2] Signs that the statements [h2b] may be wrong. [h3] A test that was [h3b] very hard to do. [h4] And anything that could [h4b] change the report. [h5] For each one, write [h5b] why you decided what you did, what else you considered, and who you asked. [de] And what if you [ti4] depart from a requirement? [k0] When the standards say that you "should" do something, that's [k0b] a presumptively mandatory requirement. You can depart from one only in rare cases [k1] when the step would be [k1b] ineffective here. [k2] Then the file has to justify [k2b] why, [k3] and show how your alternative test [k3b] reached the same goal.

## When you work alone (small)

```screen
# Some auditors __@ti1 work alone__
[left 38]
image solo-auditor 1:1 w=500 | @one The only auditor
[right]
big @a0 Kodiak Partners has one auditor
list
- (x@a1) @a1 No __@a1b team meeting__ to write up
- (x@a2) @a2 No __@a2b review by others__
- (v@a3) @a3 __@a3b One planning memo__ for many topics
--- @pe
# The stranger __@ti2 still has to follow__
[left 38]
image file-reader 1:1 w=500
[right]
list plain
- @z1 Another firm may come // for __@z1b a peer review__
- @z2 She can't be // __@z2b=yellow the only one who knows__
- @z3 Less paper, but // __@z3b* the same test__
```

What if there's no team? [a0] Kodiak Partners is audited by one person, and [one] [ti1] she works alone. [a1] So her file has no [a1b] team meeting to write up, [a2] and no [a2b] review by somebody else. [a3] She can also put many topics in [a3b] one planning memo, which points to the other pages. That's all fine for a small audit. [pe] But the stranger [ti2] still has to follow it. [z1] One day, another firm may come for [z1b] a peer review. [z2] If the reasons are only in her head, she's [z2b] the only one who knows. [z3] So there's less paper, and [z3b] the same test.

## What stays, and what goes (keep)

```screen
# Do you keep __@ti1=yellow everything__?
buckets h=190
- @g1 ![filing-cabinet] It stays
  - @g1a The maker's manual
  - @g1b Notes of the talk
- @g2 ![toss-drafts] It can go
  - @g2a Old drafts, __@g2x early notes__
  - @g2b Duplicates
- @g3 ![checklist] No need for it
  - @g3a A list that __@g3b repeats the file__
--- @pl
# Do we need a page that says __@ti2 "we planned"__?
[left 38]
image plan 1:1 w=460
[right]
list
- (v@q1) @q1 The audit plan __@q1b shows that we planned__
- (v@q2) @q2 The signed letter __@q2b shows the terms__
- (x@q3) @q3 One more checklist __@q3b=yellow adds nothing__
--- @two
# Which file does it __@ti3 go in__?
cards h=230
- @u1 ![three-folders] Current file ;; __@u1b This year__: tests, balances, corrections
- @u2 ![dusty-files] Permanent file ;; __@u2b Every year__: contracts, bylaws, long-term debt
```

So do you keep [ti1] everything? No. [g1] For the canoe mold, [g1a] the maker's manual stays, [g1b] and so do the notes of the talk. That's evidence. [g2] But until the file is closed, [g2a] old drafts can go, with [g2x] early notes, copies that only had typos, [g2b] and duplicates. [g3] And you don't need [g3a] a list that repeats [g3b] what the file already shows. [pl] Do you need a page that says [ti2] "we planned the audit"? No. [q1] The audit plan [q1b] shows that. [q2] And the signed engagement letter [q2b] shows the terms. [q3] So one more checklist [q3b] adds nothing. [two] And which file does it [ti3] go in? [u1] The current file is for [u1b] this year, such as our page on Grizzly's equipment. [u2] The permanent file is for what matters [u2b] every year, such as long-term contracts.

## If the client is a public company (public)

```screen
# Two major things that __@ti1 the PCAOB adds__
list numbers
- @x1 Work that is not in the file: // __@x1b=yellow prove it__, with persuasive other evidence
- @x2 One document that lists __@x2b* every significant finding__, // and points to the pages behind it
text @x3 You also get __@x3b=yellow less time__ to close the file
small @x0 Public Company Accounting Oversight Board (PCAOB)
--- @say
# "We did it, but we __@ti2=yellow didn't write it down"__
[left 38]
image worried 1:1 w=500
[right]
list
- (x@o1) @o1 "I remember it" is __@o1b=yellow not enough__ // by itself
- (v@o2) @o2 You need __@o2b something else__ that shows it
text @o3 The list of significant findings: // __@o3b* the engagement completion document__
```

Everything so far is true for any audit. But for a public company, [ti1] [x0] the PCAOB adds two major things to what goes in the file. [x1] First, say that a test isn't in the file. Then it's up to you to [x1b] prove that you did it. [x2] Second, one document has to list [x2b] every significant finding, and point to the pages behind it. [x3] You also get [x3b] less time to close the file, and that's for the next video. [say] Take the first one. "We did it, but we [ti2] didn't write it down." [o1] Saying "I remember it" [o1b] isn't enough by itself. [o2] You need [o2b] something else that shows it. [o3] And the list of significant findings has a name that the exam likes: [o3b] the engagement completion document.

## Recap (recap)

```screen
# Could __@ti1 a stranger__ follow it?
recap
- @v1 :user-search: The reader | An experienced auditor who __@v1b* wasn't there__
- @v2 :hash: The items | Numbers and dates, so anyone can __@v2b* find them__
- @v3 :pen-line: The signatures | Two names, and two __@v3b* real dates__
- @v4 :scale: Hard decisions | Write down __@v4b* why__
- @v5 :trash-2: Drafts and duplicates | They __@v5b* can go__
- @v6 :building-2: Public companies | __@v6b* Prove it__ if it isn't in the file
```

So before you close a page, ask if [ti1] a stranger could follow it. [v1] Your reader is an experienced auditor who [v1b] wasn't there. [v2] List the items by number and by date, so that anybody can [v2b] find them. [v3] Give two names, and two [v3b] real dates. [v4] For the hard decisions, write down [v4b] why. [v5] Drafts and duplicates [v5b] can go. [v6] And for a public company, if it isn't in the file, you have to [v6b] prove it.

## Send-off (outro)

[links] Write for the stranger, and you'll thank yourself next year. [next] Next time, the report is out, and a clock starts. We'll see how many days you have to close the file, and what you can still change after that.
