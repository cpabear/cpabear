---
number: 12.14
title: After the report // is out
subtitle: A test nobody did, and a report used again to sell stock
bear: star
voice: Tegan
spoken: shine
links: Subsequent Events: the chapter, practice questions, and simulations
---

## Two reasons to go back (hook)

```screen
# After our __@ti0 report__, __@ti1 we stop looking__
[left 38]
image report 1:1 w=480
[right]
big @h1 No duty __@h1b* to search for new facts__
list plain
- @h2 But two things __@h2b=yellow can bring us back__
--- @tw
# __@tw0 Two reasons__ to go back
buckets h=220
- @a1 ![missing-invoice] A test that nobody did
  - @a2 The problem is __@a2b=yellow in our own work__
- @a3 ![shares] A sale of stock
  - @a4 Our report __@a4b* is used again__
```

An auditor signs [ti0] the report, and hands it over. So is the job done after the report is out? Usually, yes. We [ti1] stop looking, and [h1] we have no duty [h1b] to search for new facts. [h2] But two things [h2b] can bring us back. [tw] Here are [tw0] the two. [a1] One is a test that nobody did. [a2] There's no bad news about the company. The problem is [a2b] in our own work. [a3] The other is a sale of stock. [a4] The company wants to [a4b] use our report again, to sell shares to the public. [title] In this video, we'll start with [skip] two tests that nobody did. We'll [now] do one of them, months late, and see [ends] three ways that it can end. Then comes [public] the rule for a public company. After that, [offer] the company sells stock. We'll see [look] what we check again, what happens after [fire] a fire, and [papers] who has to sign what.

## Two tests that nobody did (skip)

```screen
# Our client is __@b0 Cub Jam Co.__
[left 38]
image jam 1:1 w=500
[right]
big @b1 It is private, so we follow // __@b1b the AICPA's standards__
list plain
- @b2 Our report is dated __@b2b March 5, Year 2__
- @b3 The company's bank __@b3b* relies on it__
- @b4 In August, a partner reads our file, // and finds __@b4b=yellow two missing tests__
--- @fk
# Do we __@fk0 have to go back__?
fork
- @q1 Is our opinion __@q1b* weaker without the test__? | @q1n No > Other work covers it
- @q2 Is anybody __@q2b* relying on our report__, or likely to? | @q2n No > We don't have to
- @q3 (end) __@q3b Do it now__, or do another test
--- @rb
# We counted __@rb0* on January 10__ instead
bridge h=400
- @n0 (start) Counted // on January 10 | ((@n0b 190000))
- @n1 Sold // since December | __@n1b +30000__
- @n2 Made // since December | __@n2b -20000__
- @n3 (total) On // December 31 | ((@n3b 200000))
--- @tt
# One test is covered, __@tt0=yellow and one isn't__
table The test | Did other work cover it? | So
- @t1 Count the jars __@t1b on December 31__ | @t2 Yes, __@t2b we worked back__ | @t3 __@t3b* Nothing more__
- @t4 Check __@t4b what a jar costs__ | @t5 __@t5b=yellow No__ | @t6 __@t6b=yellow* Go back__
```

Our client is [b0] Cub Jam Co. [b1] It's private, so we follow [b1b] the AICPA's standards. [b2] Our report on Year 1 is dated [b2b] March 5, Year 2, [b3] and Cub's bank [b3b] relies on it. [b4] In August, another partner at our firm reads the file, and finds [b4b] two tests that we planned and never did. [fk] So do we [fk0] have to go back? Ask two questions. [q1] First, is our opinion [q1b] weaker without the test? [q1n] If other work covers it, we're done. [q2] Second, is anybody [q2b] relying on our report, or likely to? [q2n] If nobody is, we don't have to go back. [q3] With two yeses, [q3b] we do the test now, or another one that tells us the same thing. [rb] Let's take the first test. Nobody counted the jars on December 31. But we did count them [rb0] on January 10. [n0] There were [n0b] 190,000. [n1] Add the [n1b] 30,000 that were sold since December, [n2] and take off the [n2b] 20,000 that were made. [n3] That's [n3b] 200,000 on December 31, just like the books. [tt] So [t1] the count is [t1b] covered, [t2] because [t2b] we worked back. [t3] And [t3b] there's nothing more to do. [t4] The second test was to check [t4b] what a jar costs to make. [t5] And [t5b] no other work covers [tt0] that one. The bank is relying on us, [t6] so we [t6b] go back.

## Do it now (now)

```screen
# It is August. __@c0 How do we test December__?
[left 38]
image receipts 1:1 w=480
[right]
list plain
- @c1 __@c1b* Bills from Year 1__ // for the fruit, sugar, and glass
- @c2 What the workers __@c2b were paid in Year 1__
- @c3 What the jars __@c3b sold for in January__
- @c4 Don't wait __@c4b=yellow for the next audit__
--- @fd
# The books __@fd0=yellow are $80,000 too high__
table 200,000 jars of jam | Each | All
- @d1 What the books say | @d1b __@d1c $3.00__ | @d1d __@d1e $600,000__
- @d2 What they really cost | @d2b __@d2c 2.60__ | @d2d __@d2e 520,000__
- @d3 (total) Too high by | @d3b $0.40 | @d3c ((@d3c+0.3 $80,000))
text @d4 Materiality is $50,000, so __@d4b=yellow* this matters__
```

It's August now. So [c0] how do we test December? The old papers are still there. [c1] We get [c1b] the bills from Year 1, for the fruit, the sugar, and the glass. [c2] We look at what the workers [c2b] were paid. [c3] And we check what the jars [c3b] sold for in January, in case they're worth less than they cost. [c4] And we do it now. We don't wait [c4b] for the next audit. [fd] So what do we find? At the end of Year 1, Cub had 200,000 jars. [d1] The books say that each one cost [d1b] [d1c] $3.00, [d1d] and that's [d1e] $600,000. [d2] But the bills say [d2b] [d2c] $2.60, [d2d] and that's [d2e] $520,000. [d3] So the jars are [d3b] [d3c] $80,000 too high. [fd0] [d4] Materiality for Cub is $50,000, so [d4b] this matters.

## Three ways it can end (ends)

```screen
# The late test __@e0 can end three ways__
table What happened | What we do
- @e1 We find __@e1b* no mistake__ | @e2 Write down the work. __@e2b* The opinion stands__
- @e3 We find __@e3b=yellow a mistake like the $80,000__ | @e4 It is now __@e4b a fact from before our report__
- @e5 We __@e5b=yellow can't do any test__ | @e6 Ask __@e6b a lawyer__ what we owe to whom
--- @fx
# We found a mistake of $80,000. __@fx0 Now what__?
list numbers
- @f1 __@f1b Talk__ to management, and to the board
- @f2 The company __@f2b* corrects its statements__, // and tells the bank
- @f3 We test the correction, // and __@f3b* write a new report__
- @f4 If it refuses, we warn its board, and then we // __@f4b=yellow stop people from relying on our old one__
```

A late test [e0] can end three ways. [e1] If we find [e1b] no mistake, [e2] we write down what we did, and [e2b] our opinion stands. [e3] If we find [e3b] a material mistake, like the $80,000, it was there before March 5. [e4] So it's [e4b] a fact from before our report, and there are rules for that. [e5] And what if we [e5b] can't do any test? Say that the old papers are gone. [e6] Then we ask [e6b] a lawyer what we have to do for the client, and for the bank. [fx] We did find $80,000. So [fx0] what happens next? [f1] We [f1b] talk to management, and to the board. [f2] Cub [f2b] corrects its statements, and tells the bank. [f3] We test the correction, and [f3b] write a new report. It has a paragraph that says what was corrected. [f4] And if Cub refuses, we warn its managers and its board, and then we [f4b] stop people from relying on our old report.

## What if it were public? (public)

```screen
# For a public company, __@g0 the rule is wider__
[left 38]
image workpaper-review-notes 1:1 w=480
[right]
big @g1 AS 2901 covers any __@g1b* engagement deficiency__
list plain
- @g2 A test that __@g2b nobody did__
- @g3 A test that was __@g3b=yellow too small__
- @g4 __@g4b Any other PCAOB rule__ that we broke
--- @sm
# We tested 10 sales, __@sm0=yellow not the 60 that we needed__
buckets h=200
- @i1 ![missing-invoice] The AICPA's rule
  - @i2 It is about __@i2b skipped tests__
- @i3 ![magnifier] The PCAOB's rule
  - @i4 Too little evidence __@i4b* counts, too__
--- @dw
# So what does __@dw0 the PCAOB ask for__?
fork
- @j1 Is it __@j1b probable that nobody relies__ on the report? | @j1n Yes > We can leave it
- @j2 Do we have __@j2b enough evidence__ for our opinion? | @j2n No > __@j2c=yellow Get it__, or stop people from relying
- @j3 (end) Fix the rest, __@j3b by how serious it is__
text @j4 And __@j4b* write down__ what we decided, and what we did
```

What if Cub were a public company? Then [g0] the PCAOB's rule is wider. [g1] It's called AS 2901, and it covers any [g1b] engagement deficiency. That's anything in our audit that wasn't done the way it should've been. [g2] It can be a test that [g2b] nobody did. [g3] It can be a test that was [g3b] too small. [g4] Or it can be [g4b] any other PCAOB rule that we broke. [sm] Here's the difference. Say that we tested 10 sales, [sm0] and we needed 60. [i1] [i2] The AICPA's rule is about [i2b] skipped tests, and we didn't skip this one. [i3] [i4] But under the PCAOB's rule, too little evidence [i4b] counts, too. [dw] So what does [dw0] the PCAOB ask for? [j1] First, is it [j1b] probable that nobody relies on our report? [j1n] Then we can leave it. But if it's in the company's latest filing, somebody usually does. [j2] Next, do we have [j2b] enough evidence for our opinion? [j2n] If not, [j2c] we get it. If we can't, we stop people from relying on our report. [j3] And we fix the rest, [j3b] by how serious it is. [j4] And either way, we [j4b] write down what we decided, and what we did.

## A report that's used again (offer)

```screen
# Cub Jam Co. wants to __@k0 sell stock to the public__
[left 38]
image stock-exchange-bell 1:1 w=500
[right]
big @k1 It files a __@k1b* registration statement__
list plain
- @k2 The law is __@k2b the Securities Act of 1933__
- @k3 Our report on Year 2 __@k3b* is in it__, // and that audit followed the PCAOB's rules
--- @tl
# The search goes on __@tl0 to May 20__
timeline 0..165 pad=0
- @m1 64 w=300 __@m1b March 5__ ;; Our report
- @m2 100 ^ w=300 __@m2b April 10__ ;; The company files
- @m3 140 w=320 __@m3b* May 20__ ;; The filing takes effect
- @m4 154 ^ w=300 __@m4b June 3__ ;; The sale closes
- @m5 span gray 0..64 The usual search
- @m6 span green 64..140 __@m6b* We search again__
--- @wy
# Why __@wy0 May 20__?
[left 38]
image law-scale 1:1 w=480
[right]
list plain
- @v1 From that day, __@v1b investors can buy__
- @v2 If our part is badly wrong that day, // they __@v2b=yellow can sue us__ under Section 11
- @v3 Our defense: we __@v3b* looked carefully__, // right up to that day
```

Now the second reason to go back. A year later, Cub wants to [k0] sell stock to the public. [k1] Cub files a [k1b] registration statement with the SEC. [k2] The law behind it is [k2b] the Securities Act of 1933. [k3] And our report on Year 2 [k3b] is in it. Because of this sale, that audit followed the PCAOB's rules. [tl] So look at the dates. [m1] [m5] We looked for new events until [m1b] March 5, the date of our report. [m2] Cub files on [m2b] April 10. [m3] The filing takes effect on [m3b] May 20. [m4] And the sale closes on [m4b] June 3. So where does our work end? [m6] We [m6b] search again, and we go on [tl0] to May 20. [wy] Why [wy0] May 20, and not one of the others? [v1] Because from that day, [v1b] investors can buy the stock. [v2] If the statements that we audited are badly wrong on that day, investors [v2b] can sue us. That's Section 11 of the law. [v3] And our defense is that we [v3b] looked carefully, right up to that day.

## What we check again (look)

```screen
# Before May 20, __@o0 we do four things__
list numbers
- @o1 __@o1b Ask__ management what has happened, // and read the minutes
- @o2 Read the __@o2b newest monthly // or quarterly statements__
- @o3 Read __@o3b the whole prospectus__, // and __@o3c* what it says about us__
- @o4 Get __@o4b a new letter__ from the officers, // __@o4c* close to May 20__
--- @nt
# And __@nt0=yellow we don't do these__
list
- (x@p1) @p1 Audit __@p1b the first quarter__
- (x@p2) @p2 Test __@p2b the sales since March__
- (x@p3) @p3 Ask customers __@p3b about December again__
--- @od
# What if __@od0 another firm__ audited Year 1?
[left 38]
image predecessor-auditor-handover 1:1 w=500
[right]
big @r1 It has __@r1b two jobs__ of its own
list plain
- @r2 Read __@r2b* the parts of the filing // that matter for its year__
- @r3 Get __@r3b* a letter from us__: did we find anything // that changes its year?
```

So what do we do before May 20? [o0] Four things. [o1] We [o1b] ask management what has happened, and we read the minutes. [o2] We read the [o2b] newest monthly or quarterly statements. [o3] We read [o3b] the whole prospectus, which is the part that investors get. And we check [o3c] what it says about us. It can't say that we prepared the statements, because management did. [o4] And we get [o4b] a new letter from Cub's officers, [o4c] close to May 20. It says whether anything has happened that changes the statements. [nt] And [nt0] we don't do these. [p1] We don't audit [p1b] the first quarter. [p2] We don't test [p2b] the sales since March. [p3] And we don't ask customers [p3b] about December again. [od] Now change one fact. Say that [od0] another firm audited Year 1, and its report is in the filing, too. [r1] That firm has [r1b] two jobs of its own. [r2] It reads [r2b] the parts that matter for its year. [r3] And it gets [r3b] a letter from us, which says whether we found anything that changes its year.

## A fire in May (fire)

```screen
# On May 12, we read the minutes: __@s0=yellow a fire__
[left 38]
image burned 1:1 w=460
[right]
big @s1 On __@s1b May 2__, a fire burned // a lot of Cub Jam Co.'s stock of jars
list plain
- @s2 Did it exist __@s2b at year-end__? No
- @s3 So __@s3b no number changes__
- @s4 But investors __@s4b* need a note__
--- @sg
# The company adds the note, __@sg0=yellow or it refuses__
buckets h=200
- @u1 ![notes] It adds the note
  - @u2 We __@u2b test it__
  - @u3 Our report __@u3b* gets a new date__ for it
- @u4 ![signing-no] It refuses
  - @u5 We may __@u5b=yellow* hold back our consent__
  - @u6 Then it __@u6b can't use our report__
```

On May 12, we read the minutes, and there was [s0] a fire. [s1] On [s1b] May 2, it burned a lot of Cub's jars. [s2] Did that exist [s2b] at the end of Year 2? No. [s3] So [s3b] no number changes. [s4] But the loss is material, so investors [s4b] need a note about it. [sg] And now it's up to Cub. [u1] Say that it adds the note. [u2] We [u2b] test it, [u3] and our report [u3b] gets a second date, for that note. [u4] But what if [sg0] it refuses? [u5] Then we may [u5b] hold back our consent, which is our permission to use the report. We'd ask a lawyer first. [u6] Without it, Cub [u6b] can't put our report in the filing.

## Who has to sign what? (papers)

```screen
# An audit report __@w0 needs our consent__
[left 38]
image signing 1:1 w=480
[right]
list plain
- @w1 It is __@w1b in writing__
- @w2 The company __@w2b files it__, as Exhibit 23
- @w3 It is needed even if the filing // only __@w3b* points to our report__
--- @rv
# And what about __@rv0 a review__?
table What we did | What we sign | Section 11?
- @x1 __@x1b An audit__ of the year | @x2 __@x2b* A consent__, Exhibit 23 | @x3 __@x3b=yellow Yes__
- @x4 __@x4b A review__ of a quarter | @x5 __@x5b* We know it is used__, Exhibit 15 | @x6 __@x6b No__
text @x0 A review is __@x0b much less work__ than an audit
--- @cf
# The bank that sells the stock __@cf0 wants a letter, too__
[left 36]
image banker 1:1 w=460
[right]
big @y1 The underwriter gets // __@y1b* a comfort letter__
list plain
- @y2 We are __@y2b independent__
- @y3 The audited statements // __@y3b follow the SEC's rules for their form__
- @y4 On a quarter that we reviewed: // __@y4b=yellow nothing came to our attention__
```

So let's look at that consent. An audit report [w0] always needs one. [w1] It's [w1b] in writing. [w2] Cub [w2b] files it with the registration statement, as Exhibit 23. [w3] And we have to give it even if the filing only [w3b] points to our report, say in an old annual report. [rv] And what about [rv0] a review? Say that we reviewed Cub's first quarter. [x0] A review is [x0b] much less work, so the law treats it differently. [x1] For [x1b] the audit, [x2] we sign [x2b] a consent, [x3] and [x3b] yes, Section 11 covers it. [x4] For [x4b] the review, [x5] there's no consent. We sign a letter that says [x5b] we know it's being used. [x6] And Section 11 [x6b] doesn't cover it. [cf] One more. The bank that sells the stock [cf0] wants a letter, too. [y1] That bank is called the underwriter, and it gets [y1b] a comfort letter. The letter doesn't go to the SEC. [y2] It says that we're [y2b] independent, [y3] and that the audited statements [y3b] follow the SEC's rules for their form. [y4] On the quarter, it only says that [y4b] nothing came to our attention.

## The whole thing on one screen (recap)

```screen
# After the report is out
recap
- @z1 :search: A skipped test | @z1b Is our opinion weaker? __@z1c* Is anybody relying on it?__
- @z2 :hourglass: Two yeses | @z2b __@z2c* Do it now__, or another test
- @z3 :landmark: Public company | @z3b Any deficiency, and __@z3c=yellow* too little evidence, too__
- @z4 :calendar: A sale of stock | @z4b Search again, __@z4c* to the day it takes effect__
- @z5 :users: The old auditor | @z5b Reads its parts, and __@z5c* gets a letter from us__
- @z6 :pen-line: To use our report | @z6b An audit __@z6c* needs our consent__
```

So here's what can happen after the report is out. [z1] When we skipped a test, [z1b] we ask if our opinion is weaker, and [z1c] if anybody is relying on it. [z2] With two yeses, [z2b] [z2c] we do it now, or we do another test. [z3] At a public company, [z3b] the rule covers any deficiency, [z3c] even too little evidence. [z4] When the company sells stock, [z4b] we search again, [z4c] to the day that the filing takes effect. [z5] An earlier auditor [z5b] reads its own parts, and [z5c] gets a letter from us. [z6] And to use our report, [z6b] the company [z6c] needs our written consent.

## Where to go next (outro)

[links] So when somebody asks about an old report, ask who is relying on it today. [next] In the next video, we'll build an auditor's report, one part at a time.
