---
number: 1.2
title: Audit, review, // compilation, or preparation?
subtitle: Four services, and what each one is worth to a bank
bear: coffee
voice: Wren
spoken: shine
links: Accounting and Review Services: the chapter, practice questions, and simulations
---

## Four jobs, one balance sheet (hook)

```screen
# A CPA can do __@ti1 four different jobs__
cards h=210
- @j1 ![preparer] __@j1+0.2 Preparation__
- @j2 ![letter-desk] __@j2+0.2 Compilation__
- @j3 ![calculator-tape] __@j3+0.2 Review__
- @j4 ![audit] __@j4+0.2 Audit__
text @same All four can end in __@same2* the same balance sheet__
--- @scl
# __@scl2 Assurance__: how sure a reader can be
svg h=500
<text class="ax" x="0" y="262">Assurance</text>
<path class="gr" d="M0 290H1580" />
<text x="520" y="262" text-anchor="middle" font-weight="500" data-at="non" hl="no2">None</text>
<column x="835" y="180" width="250" height="110" class="gray" data-at="lim" />
<text x="960" y="152" text-anchor="middle" font-weight="500" data-at="lim" hl="li2">Limited</text>
<column x="1275" y="60" width="250" height="230" class="green" data-at="rea" />
<text x="1400" y="32" text-anchor="middle" font-weight="500" data-at="rea" hl="re2">Reasonable</text>
<text class="ax" x="0" y="366">On financial</text>
<text class="ax" x="0" y="420">statements</text>
<text x="520" y="366" text-anchor="middle" data-at="non">Preparation</text>
<text x="520" y="420" text-anchor="middle" data-at="non">Compilation</text>
<text x="960" y="366" text-anchor="middle" data-at="lim">Review</text>
<text x="1400" y="366" text-anchor="middle" data-at="rea">Audit</text>
--- @ms
# Microsoft got __@ti3 two kinds of reports__
logo microsoft | deloitte
[left 50]
doc Audit report ;; July 29, on the full year
- @au "In our opinion,
- @au the financial statements
- @au __@au2=line present fairly__..."
[right]
doc Review report ;; October 28, on one quarter
- @rv "...we are __@rv2=line not aware of__
- @rv any material modifications
- @rv that should be made..."
[full]
small @rv Microsoft, 2026 annual report, and Form 10-Q for September 30, 2026
```

When a company needs financial statements, a CPA can do [ti1] four different jobs. There's [j1] a preparation, [j2] a compilation, [j3] a review, [j4] and an audit. [same] And all four can end in [same2] exactly the same balance sheet. So what's different? [scl] It's [scl2] assurance, which means how sure a reader can be that the numbers are right. [non] With a preparation or a compilation, it's [no2] none. [lim] With a review, it's [li2] limited. [rea] And with an audit, it's [re2] reasonable, which is high, but still not a guarantee. [ms] You can hear the difference in what a CPA is willing to say. In 2026, Microsoft got [ti3] two kinds of reports from its auditor, Deloitte. [au] After an audit of the full year, Deloitte said that the statements [au2] "present fairly." [rv] After a review of just one quarter, it said, "we are [rv2] not aware of any material modifications that should be made." That's a much smaller promise. [title] In this video, we'll meet [who] a company that runs movie theaters, and four people who want its statements. We'll do [prep] a preparation, [comp] a compilation, [rev] a review, [aud] and an audit. Then we'll see [ind] what happens when the CPA isn't independent, [ny] how New York decides what a charity needs, and [att] what to do when it isn't about financial statements at all.

## Meet Cub Entertainment (who)

```screen
# Cub Entertainment runs __@ti1 movie theaters__
[left 38]
image cinema 1:1 w=490
[right]
big Cub Entertainment
list plain
- @c1 It has __@c1b three theaters__
- @c2 It is private, so it is __@c2b* a nonissuer__
- @c3 Its CPA is named __@c3b Nora__
--- @four
# Four people want __@ti2 its statements__
table Who | Why
- @o1 The owner | __@o1b To run__ the company
- @o2 A landlord | __@o2b To rent out__ a fourth theater
- @o3 The bank | To give __@o3b a line of credit__
- @o4 The same bank, later | To lend __@o4b $3 million__
--- @rl
# Two sets of __@ti3 AICPA standards__
buckets h=190
- @ss ![letter-desk] Preparation, compilation, review
  - @ss2 __@ss3* SSARS__: Statements on Standards // for Accounting and Review Services
  - @ss4 Only for __@ss5 nonissuers__
- @ga ![audit] Audit
  - @ga+0.4 __@ga2* GAAS__: generally accepted // auditing standards
text @sg First, both sides sign __@sg2 an engagement letter__
```

This is Cub Entertainment. [ti1] It runs movie theaters. [c1] There are [c1b] three of them, [c2] and it's a private company, so it's [c2b] a nonissuer. [c3] Its CPA is called [c3b] Nora. [four] And four people want [ti2] its statements. [o1] The owner wants them [o1b] to run the company. [o2] A landlord wants them before [o2b] renting Cub a fourth theater. [o3] The bank wants them for [o3b] a line of credit, which is money that Cub can borrow when it needs it. [o4] And two years later, the same bank wants them for [o4b] $3 million. [rl] Nora follows [ti3] the AICPA's standards. [ss] For a preparation, a compilation, or a review, [ss2] those are called [ss3] SSARS, [ss4] and they're only for [ss5] nonissuers. [ga] For an audit, it's [ga2] GAAS. [sg] And whichever one it is, both sides sign [sg2] an engagement letter first.

## A preparation, for the owner (prep)

```screen
# The owner just wants __@ti1 to see the numbers__
[left 38]
image owner-popcorn 1:1 w=490 | @ow The owner
[right]
big __@pr* A preparation__
list
- (v@p1) @p1 Nora __@p1b puts the records together__ // into statements
- (x@p2) @p2 She does not __@p2b=yellow check__ the numbers
- (x@p3) @p3 She does not __@p3b=yellow write a report__
--- @leg
# So __@ti2 every page__ has to say it
doc Cub Entertainment ;; __@sa Income statement, May__
- @pg Tickets and snacks | $146,000
- Costs | (131,000)
- (total) Net income | $15,000
- @na __@na2=line No assurance is provided on these financial statements__
text @els If the page can't say it: a disclaimer, __@els2 a compilation__, or withdraw
```

The first one is easy. [ow] Every month, Cub's owner wants [ti1] to see how the theaters are doing. That's all. So this is [pr] a preparation. [p1] Nora takes Cub's records, and [p1b] puts them together into financial statements. [p2] She doesn't [p2b] check the numbers, [p3] and she doesn't [p3b] write a report. [leg] But what if [pg] this page ends up on somebody else's desk? That person might think that a CPA had checked it. So [ti2] every page has to say it. [sa] Here's the income statement for May. [na] And at the bottom, it says, [na2] "No assurance is provided on these financial statements." [els] And if there's no way to put that on the page, Nora writes a disclaimer, [els2] or does a compilation instead, or she withdraws.

## A compilation, for the landlord (comp)

```screen
# The landlord wants __@ti1 a CPA's report__
[left 40]
image landlord 3:2 w=560
[right]
big __@co* A compilation__
list
- (v@k1) @k1 Nora __@k1b reads__ the statements, // and looks for obvious mistakes
- (x@k2) @k2 She does not __@k2b=yellow check__ the numbers
- (v@k3) @k3 She __@k3b writes a report__
--- @rnt
# A mistake that __@ti3 anybody could see__
[left 38]
image theater 1:1 w=480
[right]
table  | Rent for the year
- Theater 1 | $120,000
- Theater 2 | $96,000
- @rt Theater 3 | ((@rt2 $0))
text @rt3 Did somebody __@rt4 forget the rent__?
--- @rep
# A report is __@ti2=yellow not the same as assurance__
[left 58]
doc Nora's compilation report
- @t1 "...did __@t1b=line not audit or review__ the
- @t1 financial statements..."
- @t2 "...do not express an opinion,
- @t2 a conclusion, nor provide
- @t2 __@t2b=line any assurance__..."
[right]
text @t3 The assurance is still __@t3b=yellow* none__
```

Next, the landlord. He'd like to see [ti1] a report with a CPA's name on it. So Nora does [co] a compilation. [k1] She [k1b] reads the statements, and looks for obvious mistakes. [k2] She still doesn't [k2b] check that the numbers are true. [k3] But this time, she [k3b] writes a report. [rnt] What's an obvious mistake? It's one that [ti3] anybody could see. [rt] Theater 3 has [rt2] no rent this year. [rt3] So she asks, did somebody [rt4] forget it? [rep] Now the landlord sees her signature, and he feels better. Should he? Well, read what it says. [t1] She did [t1b] not audit these statements, or review them. [t2] And she doesn't provide [t2b] any assurance. [t3] So it's still [t3b] none. The exam likes this one. A report and assurance [ti2] are two different things.

## A review, for the bank (rev)

```screen
# The bank wants somebody __@ti1 to ask questions__
[left 38]
image banker 1:1 w=480
[right]
big __@re* A review__
list numbers
- @q1 __@q1b Ask__ the managers ;; Inquiry
- @q2 __@q2b Compare__ the numbers ;; Analytical procedures
--- @od
# One of these __@ti2 looks odd__
[left 50]
columns h=430
- @sal Tickets and snacks | 10%
- @rpr green Repairs | ((@rpr2 60%))
[right]
big Change from last year
list plain
- @sal2 Tickets and snacks: __@sal3 up 10%__
- @rpr3 Repairs: from $20,000 // to __@rpr4 $32,000__
--- @why
# So Nora __@ti3 asks the owner__
[left 46]
image leaky-question 3:2 w=640
[right]
list plain
- @pi A pipe burst, and // it cost __@pi2 $10,000__
- @wo Without it, repairs are $22,000, // up __@wo2 10%__, too
- @ok It __@ok2 makes sense__ now
--- @say
# What can she say __@ti4 at the end__?
[left 58]
doc Nora's review report
- @nw "...not aware of any
- @nw __@nw2=line material modifications__
- @nw that should be made..."
[right]
big __@li2* Limited assurance__
list
- (x@n1) @n1 She did not __@n1b=yellow test the controls__
- (x@n2) @n2 Or __@n2b=yellow write to customers__
- (x@n3) @n3 Or __@n3b=yellow count__ anything
--- @qt
# The company's own auditor __@ti5 follows other rules__
table Who does the review | Whose company | The rules
- @u1 A CPA who is not the auditor | Private | __@u1b SSARS__
- @u2 Its own auditor, for one quarter: // __@iv an interim review__ | @u3 Private | @u3 __@u3b* AICPA auditing standards__
- @u4 The same, for a public company | @u4 Public, like Microsoft | @u4 __@u4b* PCAOB standards__
```

Now the bank. For a line of credit, it doesn't need everything checked, but it wants somebody [ti1] to ask some questions. That's [re] a review, and it has two main parts. [q1] Nora [q1b] asks the managers about the numbers, which is called inquiry. [q2] And she [q2b] compares the numbers with each other, and with last year. Those are analytical procedures. [od] And something [ti2] looks odd. [sal] Tickets and snacks [sal2] went [sal3] up by 10%. [rpr] But repairs went up by [rpr2] 60%, [rpr3] from $20,000 to [rpr4] $32,000. [why] So she [ti3] asks the owner. [pi] It turns out that a pipe burst in one of the theaters, and it cost [pi2] $10,000 to fix. [wo] Take that out, and repairs are up [wo2] 10%, just like sales. [ok] Now it [ok2] makes sense. [say] So what can she say [ti4] at the end? [nw] She's not aware of any [nw2] material modifications that should be made. In plain words, she doesn't know of anything big that has to change. That's [li2] limited assurance. She asked, and she compared. But she didn't [n1] [n1b] test the controls, [n2] or [n2b] write to customers, [n3] or [n3b] count anything. [qt] Now here's a trap. [u1] Nora isn't Cub's auditor, so her review [u1b] follows SSARS. [u2] But when a company's own auditor reviews just one quarter, that's called [iv] an interim review, and it [ti5] follows other rules. [u3] For a private company, that follows [u3b] AICPA auditing standards. [u4] And for a public one, like Microsoft, it follows [u4b] PCAOB standards.

## An audit, for the big loan (aud)

```screen
# Now the loan is __@ti1 $3 million__
[left 38]
image new-theater 1:1 w=490
[right]
list plain
- @bl Cub Entertainment wants // __@bl2 to build__ a big new theater
- @nx The bank could lose a lot, // so it wants __@nx2* an audit__
--- @sh
# In an audit, Nora says: __@ti2 show me__
table In a review, she asks | In an audit, she also checks
- @a1 Why were repairs so high? | @a2 __@a2b The plumber's bill__, and the payment
- @a3 How many popcorn machines // do you have? | @a4 She goes, and __@a4b counts them__
- @a5 Do people really owe // you this money? | @a6 She __@a6b writes to them__
--- @op
# So she can __@ti3 promise more__
[left 38]
image counts-popcorn 1:1 w=490
[right]
big __@op1* An opinion__
list plain
- @op2 The statements // __@op3=line "present fairly,__ // __@op3+0.8=line in all material respects"__
- @op4 That is __@op5* reasonable assurance__
```

Now it's two years later. Cub wants [bl] [bl2] to build a big new theater, [ti1] and it needs $3 million. [nx] The bank could lose a lot this time, so it wants [nx2] an audit. What's the difference? In a review, Nora asks. [sh] In an audit, she says, [ti2] show me. [a1] Why were repairs so high? [a2] Now she looks at [a2b] the plumber's bill, and at the payment. [a3] How many popcorn machines do you have? [a4] Now she goes to the theaters, and [a4b] counts them. [a5] Do people really owe you this money? [a6] Now she [a6b] writes to them, and asks. She wants proof, and not only an answer. [op] It's a lot more work, so she can [ti3] promise a lot more. [op1] She gives an opinion. [op2] It says that the statements [op3] "present fairly, in all material respects." [op4] And that's [op5] reasonable assurance.

## When the CPA is not independent (ind)

```screen
# Nora's husband __@ti1 buys 10%__ of Cub Entertainment
[left 38]
image couple 1:1 w=440 | @hu Husband | @nr Nora
[right]
list plain
- @in1 Her family now owns // __@in2 part of the client__
- @in3 So Nora is __@in4=yellow* not independent__
- @in5 If she says the numbers are good, // __@in6 who will believe her__?
--- @can
# Which jobs can she __@ti2 still do__?
table The job | Can she do it? | Does she have to tell the reader?
- @r1 Preparation | @r1b __@r1c Yes__ | @r1d __@r1e No__
- @r2 Compilation | @r2b __@r2c Yes__ | @r2d __@r2e* Yes, in the report__
- @r3 Review | @r3b __@r3c=yellow* No__ |
- @r4 Audit | @r4b __@r4c=yellow* No__ |
--- @rs
# The compilation report __@ti3 says it in one line__
[left 58]
doc Nora's compilation report
- @rs1 "We are __@rs2=line not independent__
- @rs1 with respect to
- @rs1 Cub Entertainment."
[right]
big Can she say why?
text @al Yes: __@al2 every reason__, // or none
```

Now let's change one thing. [hu] [nr] Say that Nora's husband [ti1] buys 10% of Cub. [in1] Her family now owns [in2] part of the client, [in3] so Nora is [in4] not independent. When Cub makes money, so does she. [in5] So if she says that the numbers are good, [in6] who's going to believe her? [can] Which of the four jobs can she [ti2] still do? Start at the bottom. [r4] In an audit, she makes a big promise about the numbers, [r4b] so that's [r4c] a no. [r3] In a review, she makes a smaller one, [r3b] and that's [r3c] a no, too. [r2] In a compilation, she doesn't promise anything, [r2b] so [r2c] yes, she can. [r2d] But the reader has to [r2e] know. [r1] And a preparation? [r1b] That's [r1c] a yes, too. [r1d] And she doesn't have to tell anybody, because [r1e] there's no report to say it in. [rs] So in a compilation, the report [ti3] says it in one line. [rs1] "We are [rs2] not independent with respect to Cub Entertainment." She can also say why. [al] But then she has to give [al2] every reason, not just the ones that sound good.

## New York and its charities (ny)

```screen
# New York __@ti1 decides for its charities__
[left 38]
image street-collection 1:1 w=480
[right]
list plain
- @ny1 Many charities have to __@ny2 register__ // before they ask for money in New York
- @ny3 Each year, they send in // __@ny4 a financial report__
- @ny5 What kind? It depends // on __@ny6* their size__
--- @sz
# The bigger it is, __@ti2 the more assurance__
svg h=440
<bar x="0" y="0" width="263" class="gray" data-at="z1" />
<bar x="283" y="0" width="770" class="gray" data-at="z2" />
<bar x="1073" y="0" width="507" class="green" data-at="z3" />
<g data-at="z1"><text x="0" y="140" font-weight="500" hl="z1b">Its own report</text><text class="ax" x="0" y="192">$250,000</text><text class="ax" x="0" y="240">or less</text></g>
<g data-at="z2"><text x="283" y="140" font-weight="500" hl="z2b">A CPA's review</text><text class="ax" x="283" y="192">Up to $1 million</text></g>
<g data-at="z3"><text x="1073" y="140" font-weight="500" hl="z3b">An audit</text><text class="ax" x="1073" y="192">Over $1 million</text></g>
<g class="ax" data-at="z1"><text class="ax" x="0" y="350">Revenue and support in one year.</text><text class="ax" x="0" y="400">New York Executive Law, section 172-b</text></g>
--- @dg
# A dog shelter grows, and __@ti3 its report changes__
[left 38]
image animal-rescue 1:1 w=490
[right]
table Raised in | Amount | What it sends in
- @d1 Year 1 | $600,000 | @d2 __@d2b* A review__
- @d3 Year 2 | $1,200,000 | @d4 __@d4b* An audit__
text @ag Even after a review, the state // can still __@ag2 ask for an audit__
```

So who decides which one you need? Often it's the reader, like Cub's bank. But sometimes it's the law. [ny1] In New York, many charities have to [ny2] register with the state before they ask people for money. [ny3] Every year, they send in [ny4] a financial report. [ti1] And New York decides what kind, [ny5] by [ny6] their size. [sz] [z1] At $250,000 a year or less, a charity can send [z1b] its own report. [z2] Above that, and up to $1 million, it needs [z2b] a CPA's review. [z3] And over $1 million, it's [z3b] an audit. So the bigger the charity, [ti2] the more assurance. [dg] Let's try one. [d1] A dog shelter raises $600,000 this year. [d2] So it sends in [d2b] a review. [d3] Next year, it raises $1.2 million. [d4] [ti3] Now it needs [d4b] an audit. [ag] And even after a review, the state can still [ag2] ask for one.

## When it isn't about statements (att)

```screen
# A film studio asks __@ti1 about ticket sales__
[left 38]
image projector 1:1 w=480
[right]
big __@ap* Agreed-upon procedures__
list plain
- @f1 The studio gets __@f1b a share__ // of every ticket
- @f0 This is __@f0b=yellow not__ about the financial statements
- @f2 They agree on __@f2b the steps__: compare // ten days of tickets with the bank deposits
- @f3 Nora does them, and reports // __@f3b what she found__
--- @tb
# __@tb2* Attestation__: a subject that is not the statements
table The job | Assurance | What the reader gets
- @e1 Examination | @e1b __@e1c Reasonable__ | @e1d An opinion
- @e2 Review | @e2b __@e2c Limited__ | @e2d A conclusion
- @e3 Agreed-upon procedures | @e3b __@e3c=yellow* None__ | @e3d The findings
text @ae The AICPA's __@ae2* SSAEs__: Statements on Standards for Attestation Engagements
text @id Nora has to be __@id2* independent__ for all three
```

One last case. A film studio wants to know about [ti1] Cub's ticket sales. [f1] It gets [f1b] a share of every ticket, so it wants somebody to look. [f0] But it [f0b] isn't asking about the financial statements. [f2] So they all agree on [f2b] the steps: compare ten days of tickets with the bank deposits. [f3] Nora does exactly that, and reports [f3b] what she found. This is called [ap] agreed-upon procedures. [tb] It's one kind of [tb2] attestation, which means a CPA's report on some subject other than the financial statements. [ae] It has its own AICPA standards, [ae2] the SSAEs, and there are three kinds. [e1] An examination is like an audit, [e1b] so the assurance is [e1c] reasonable, [e1d] and there's an opinion. [e2] A review [e2b] is [e2c] limited again, [e2d] with a conclusion. [e3] And agreed-upon procedures [e3b] give [e3c] none. [e3d] You get the findings, and you decide what they mean. [id] And here, Nora has to be [id2] independent for all three, even the one with no assurance.

## Which one do you need? (recap)

```screen
# Who will read it, and __@ti1 how sure do they have to be__?
recap
- @r1 :file-text: Preparation | No assurance, and __@r1b* a line on every page__
- @r2 :pen-line: Compilation | No assurance, and __@r2b* a report__
- @r3 :message-circle-question: Review | Limited: __@r3b* she asks and compares__
- @r4 :search-check: Audit | Reasonable: __@r4b* she checks__
- @r5 :user-x: Not independent | __@r5b* Preparation or compilation__ only
- @r6 :clipboard-list: Another subject | Attestation: __@r6b independent for all three__
```

So when somebody needs statements, ask who will read them, and [ti1] how sure they have to be. [r1] A preparation gives no assurance, and there's [r1b] a line on every page. [r2] A compilation gives none, either, and there's [r2b] a report. [r3] In a review, the CPA [r3b] asks and compares, and the assurance is limited. [r4] In an audit, the CPA [r4b] checks, and it's reasonable. [r5] A CPA who isn't independent can only do [r5b] the first two. [r6] And when the subject isn't the statements, it's attestation, and the CPA has to be [r6b] independent for all three kinds.

## Where to go next (outro)

[links] So the next time you see a CPA's name on some financial statements, look for what that CPA was hired to do. [next] In the next video, we'll open up one single number, the money that customers owe a company, and find out how many ways it can be wrong. [date] See how many you can think of first.
