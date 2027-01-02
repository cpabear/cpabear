---
number: 3.1
title: Should we // take this client?
subtitle: Three questions to ask before you say yes
bear: balloons
voice: Brendon
spoken: shine
links: Engagement Acceptance and Terms: the chapter, practice questions, and a simulation
---

## Choosing a client (hook)

```screen
# Before an audit, a firm __@ti1 chooses its client__
[left 38]
image handshake 1:1 w=500
[right]
big __@acc* Engagement acceptance__
list plain
- @yes Do we __@yes+0.4 take__ this new client?
- @kee Do we __@kee+0.5 keep__ one that we have?
- @bad The best way to avoid a bad audit // is to __@bad2 avoid a bad client__
--- @sm
# Super Micro's auditor __@ti2 did not finish__
logo supermicro | @ey1 ey
[left 38]
image servers 1:1 w=470
[right]
big @sm It makes computer servers
list plain
- @ey1 In 2023, it hired // __@ey1+0.8 the audit firm EY__
- @ey2 In October 2024, in the middle // of its first audit, EY __@ey3=yellow resigned__
--- @why
# EY said it could not __@ti3 rely on__ what it was told
logo ey
[left 38]
image closed-case 1:1 w=470
[right]
text @qu "...no longer be able to rely on // __@man=line management's__ and __@man+0.8=line the Audit Committee's__ // representations..."
small @qu EY's letter, in Super Micro's Form 8-K, October 30, 2024
--- @dis
# Super Micro __@ti4 disagreed__
logo supermicro
[left 38]
image board 1:1 w=470
[right]
big @sc A special committee of its board reported
text @sc2 "__@nof=line no evidence of fraud or misconduct__ // on the part of management // or the Board of Directors"
small @sc2 Press release of December 2, 2024
--- @tim
# It filed __@tim2=yellow eight months__ after the year ended
logo supermicro
timeline -1..9.4 pad=0
- @tim year gray -1..6 2024
- @tim year gray 6..9.4 2025
- @ye 0 w=300 __@ye+0.4 June 30__ ;; The year ends
- @rsg 3.8 ^ w=300 __@rsg+0.4 October 24__ ;; EY resigns
- @nau 4.57 w=340 __@nau+0.4 November 18__ ;; A new auditor
- @bdo 7.85 ^ w=420 __@bdo2 February 25__ ;; Annual report filed
--- @les
# When an auditor __@les1 can't rely on__ management
[left 38]
image leaving 1:1 w=500
[right]
list
- (x@les2) @les2 It does not __@les2+0.4=yellow just test more__
- (v@lea) @lea It __@lea+0.3* leaves__
```

Before it does any work, an audit firm [ti1] chooses its client. That's called [acc] engagement acceptance. [yes] Do we take a new client? [kee] And do we keep one that we have? [bad] Because the best way to avoid a bad audit is to [bad2] avoid a bad client. [sm] The question can even come back in the middle of an audit. Super Micro makes computer servers. [ey1] In 2023, it hired {EY|E Y}. [ey2] In October 2024, with [ti2] the first audit not finished, {EY|E Y} [ey3] resigned. [why] Auditors have to [ti3] rely on what management tells them. [qu] And {EY|E Y} wrote that it could, quote, "no longer be able to rely on [man] management's and the Audit Committee's representations." Representations are what they tell you. [dis] Super Micro [ti4] disagreed. [sc] That December, a special committee of its board said that it had found [sc2] [nof] no evidence of fraud or misconduct. [tim] But look at the dates. [ye] The year ended on June 30. [rsg] The auditor left in October, [nau] and a new one started in November. [bdo] So the annual report was filed in February, [bdo2] [tim2] eight months after the year ended. [les] Whoever was right, notice what an auditor does when it [les1] can't rely on management. [les2] It doesn't just test more. [lea] It leaves. [title] In this video, a tent maker wants an audit, and we'll ask three questions. [fit signed count] Can this audit be done? [firm] Is it right for our firm? [call memo] What does the last auditor say? Then we'll look at [papers] prior files and leaving a client.

## A tent maker wants an audit (koala)

```screen
# Koala Inc. wants __@ti1 an answer by Friday__
[left 38]
image tent-owner 1:1 w=500 | @own The owner
[right]
big @k0 We are __@k0b Honeycomb & Hollow LLP__
list plain
- @bk Koala Inc. makes tents, and its bank // wants __@bk+0.6 audited statements__
- @aic It is __@aicb not a public company__
- @old It let its last auditor go: // "__@old2=line slow and expensive__"
small @aic2 So we follow the AICPA (American Institute of CPAs)
--- @three
# Ask __@ti2 three questions__ first
fork
- @q1 Can this audit __@q1+0.5 be done at all__? | @x1 No > __@x1+0.6=yellow Decline__
- @q2 Is it __@q2+0.4 right for our firm__? | @x2 No > __@x2+0.6=yellow Decline__
- @q3 Does __@q3+0.6 the last auditor__ give a good answer? | @x3 No > Weigh it __@x3b* heavily__
- @ok (end) Accept, and put the terms in writing
```

Now let's do it ourselves, with a client that we made up. [k0] We work for [k0b] Honeycomb & Hollow, an audit firm. [bk] Koala makes tents, and its bank wants to see audited statements. [aic] It's [aicb] not a public company, [aic2] so our rules come from the AICPA. [own] The owner says that she let the last auditor go, [old] because they were [old2] slow and expensive. And she wants [ti1] an answer by Friday. [three] Don't hurry. First, ask [ti2] three questions. [q1] Can this audit be done at all? [x1] If not, say no. [q2] Is it right for our firm? [x2] If not, say no. [q3] And what does the last auditor say? [x3] A bad answer isn't an automatic no, but you weigh it [x3b] heavily. [ok] You accept only after all three.

## A framework that fits (fit)

```screen
# Two things have to be __@ti1* there first__
cards h=270
- @p1 ![law-books] An acceptable __@p1+0.6 framework__ ;; Rules for the statements
- @p2 ![contract] Management // __@p2+0.6 accepts its part__ ;; Three responsibilities
text @pc These are __@pc+0.4* the preconditions__ of an audit
--- @who
# Fair, by __@ti2 whose rules__?
cards h=220
- @f1 ![factory] A business ;; __@f1b FASB__: U.S. GAAP // or __@f1c IASB__: IFRS
- @f2 ![statehouse] A state or a county ;; __@f2b GASB__: Governmental // Accounting Standards Board
- @f3 ![government] A federal agency ;; __@f3b FASAB__: Federal Accounting // Standards Advisory Board
text @pre __@pre1 Presumed acceptable__, but only for __@pre2* the kind of entity they are for__
--- @toy
# A toy factory cannot use __@toy+0.8=yellow the GASB's rules__
[left 38]
image toys 1:1 w=460
[right]
list plain
- @toyb The GASB's rules are __@toyc for governments__
- @toyd So __@toyd+0.6 a precondition is missing__
- @toye And we __@toye+0.5=yellow* decline__
```

Start with the first question. What has to be [ti1] there before an audit can be done? Two things. [p1] One is an acceptable framework, which means the accounting rules that the statements follow. [p2] The other is that management accepts its part. [pc] The exam calls these two the preconditions. [who] Take the framework. An audit says that the statements are fair, but fair [ti2] by whose rules? [f1] For a business, that's U.S. GAAP, from [f1b] the FASB, or international standards, from [f1c] the IASB. [f2] A state or a county follows [f2b] the GASB, which writes the rules for governments. [f3] And a federal agency follows [f3b] the FASAB. [pre] You don't have to judge these yourself. They're [pre1] presumed acceptable, but each one only for [pre2] the kind of entity that it was written for. [toy] So say that a toy factory wants to use the GASB's rules. [toyb] Those are for [toyc] governments. [toyd] A precondition is missing, [toye] and you decline.

## When it is not GAAP (special)

```screen
# Can a company use __@ti1 the tax basis__?
[left 38]
image tax-return 1:1 w=460
[right]
big @spf __@spf+0.4* A special purpose framework__
list numbers
- @fa1 __@fa1+0.3 What kind of entity__ is it?
- @fa2 __@fa2+0.3 Who reads__ the statements, and why?
- @fa3 __@fa3+0.3 A complete set__, or one statement?
- @fa4 Does __@fa4+0.3 a law__ say which rules to use?
--- @kod
# For Kodiak Partners, __@ti2 the tax basis works__
[left 38]
image partners 1:1 w=480
[right]
list ticks
- @kd1 Only __@kd1+0.3 its partners and its bank__ // read the statements
- @kd2 The bank __@kd2+0.3 accepts__ the tax basis
text @kd3 Then __@kd3+0.4* special purpose rules__ add extra steps
text @kg Koala Inc. uses U.S. GAAP, so it __@kg+1.0 passes__
```

Can a company use [ti1] the tax basis, the numbers from its tax return? Sometimes. [spf] That's called a special purpose framework, and for one of those, you do have to judge. Ask four things. [fa1] What kind of entity is it? [fa2] Who reads the statements, and why? [fa3] Is it a complete set, or just one statement? [fa4] And does a law say which rules to use? [kod] Take Kodiak Partners, a small partnership. [ti2] The tax basis works there, because [kd1] only its partners and its bank read the statements, [kd2] and the bank accepts it. [kd3] The audit just has some extra rules to follow. [kg] And Koala? It uses U.S. GAAP, so it passes.

## What management has to accept (signed)

```screen
# Management accepts __@ti1 three responsibilities__
doc What management is responsible for ;; Koala Inc.
- @r1 The __@r1+0.2 statements__ | Prepared, and presented fairly
- @r2 __@r2+0.4 Internal control__ | Designed, and kept working
- @r3 __@r3+0.4 Access__ | To information, and to people
--- @acc
# What does __@ti3 access__ mean?
cards h=220
- @ac1 ![filing-cabinet] All __@ac1+0.3 the information__ ;; that matters to the statements
- @ac2 ![phonecall] __@ac2+0.3 Anything more__ ;; that we ask for
- @ac3 ![team] __@ac3+0.3 Anyone__ ;; that we need to talk to
text @ac4 Not only what __@ac4+0.6=yellow management thinks__ we need
--- @cr
# She crosses out __@ti2=yellow the second one__
[left 38]
image cross-out 1:1 w=500
[right]
big @cr2 "That's what I'm __@cr2+0.7=line paying you for__."
list
- (x@mo) @mo Can we just __@mo+0.3=yellow test more__?
- (x@pa) @pa Can we __@pa+0.3=yellow explain it__ in the report?
text @no A precondition is missing, so __@no2* we decline__
small @law Unless a law or a regulation requires the audit
--- @tell
# So we tell her __@ti4 who does what__
cards h=240
- @tm ![explains-books] Management ;; __@tm+0.7 Answers for__ the numbers
- @ta ![audit] The auditor ;; __@ta+0.5 Checks__ the numbers
text @all This time, the owner accepts __@all+0.6* all three__
--- @wr
# And she agrees to __@wr1 put it in writing__
[left 38]
image contract 1:1 w=480
[right]
list plain
- @wr2 At the end of the audit, she confirms // all three in __@wr3* written representations__
- @wr4 Her controls do not have to be __@wr5=yellow strong__
- @wr6 She has to accept that they are __@wr7* her job__
```

The second precondition is about management. It has to understand and accept [ti1] three responsibilities. [r1] First, the statements are its own, and it prepares them fairly. [r2] Second, internal control, the checks inside the company that keep mistakes and fraud out of the numbers. [r3] And third, it gives us access. [acc] What does [ti3] access mean? [ac1] All the information that matters to the statements. [ac2] Anything more that we ask for. [ac3] And anyone in the company that we need to talk to. [ac4] So it's not only what management thinks we need. [cr] But Koala's owner crosses out [ti2] the second one. [cr2] "Internal control? That's what I'm paying you for." [mo] Could we just test more? No. [pa] Could we explain it in our report? No again. [no] A precondition is missing, so [no2] we decline, [law] unless a law or a regulation requires the audit. [tell] So we explain [ti4] who does what. [tm] Management answers for the numbers. [ta] The auditor checks them. And this time, [all] she accepts all three. [wr] She also agrees to [wr1] put it in writing. [wr2] When the audit ends, she'll sign a letter that confirms them, called [wr3] written representations. [wr4] And notice, her controls don't have to be [wr5] strong. [wr6] She has to accept that they're [wr7] her job.

## A limit that ends it (count)

```screen
# "Please __@ti1=yellow don't come__ to our inventory count"
[left 38]
image no-count 1:1 w=500
[right]
big @mess The warehouse is a mess
stack max=100 Koala Inc.'s total assets
- @inv green 60 __@inv+0.5 60%__ ;; Tents
- @inv+0.8 gray 40 40% ;; The rest
--- @see
# You can see __@ti2 where this ends__
svg h=300
<trail y="150" stops="s1 170, s2 580, s3 1000, s4 1410" />
<g data-at="s1"><icon name="eye-off" x="170" y="66" size="50" /><text class="sm" x="170" y="214" text-anchor="middle" hl="s1b">No count</text></g>
<g data-at="s2"><icon name="file-question-mark" x="580" y="66" size="50" /><text class="sm" x="580" y="214" text-anchor="middle" hl="s2b">No evidence for<tspan x="580" dy="42">most of the assets</tspan></text></g>
<g data-at="s3"><icon name="circle-off" x="1000" y="66" size="50" /><text class="sm" x="1000" y="214" text-anchor="middle" hl="s3b">A disclaimer:<tspan x="1000" dy="42">no opinion at all</tspan></text></g>
<g data-at="s4"><icon name="hand" x="1410" y="66" size="50" /><text class="sm" x="1410" y="214" text-anchor="middle" hl="s4b=yellow">So decline<tspan x="1410" dy="42">the audit now</tspan></text></g>
text @lim Management __@lim+0.4* set the limit__ itself
--- @exc
# There is __@exc0 one exception__, again
[left 38]
image watched-count 1:1 w=500
[right]
list plain
- @exc1 Is the audit __@exc2* required by law__, // or by a regulation?
- @come2 This one is not, so we say no // to the limit
- @come The owner __@come3 lets us come__ to the count
```

Then she asks for one more thing. "[mess] The warehouse is a mess, so please [ti1] don't come to our inventory count." [inv] But the tents are 60% of everything that Koala owns. [see] So think about [ti2] where this ends. [s1] You [s1b] can't see the count. [s2] Say that nothing else can prove that the tents are there. Then you have no evidence for [s2b] most of the assets. [s3] And you'd have to [s3b] disclaim an opinion, which means telling the bank that you can't give one. [s4] When you can see that coming, and [lim] management set the limit itself, you [s4b] decline now. [exc] There's [exc0] one exception, the same as before. [exc1] Does [exc2] a law or a regulation require the audit? [come2] Here, it's only the bank that wants one, so we say no to the limit. [come] The owner thinks it over, and [come3] lets us come to the count.

## Is it right for our firm? (firm)

```screen
# Then look at the client, and __@ti1 at ourselves__
table We ask about | What we look for
- @i1 __@i1+0.4* Integrity__: the owners and managers | @i1b Sanctions, fraud, __@i1c=yellow aggressive accounting__
- @i2 __@i2+0.4* Competence__: our own firm | @i2b The people, __@i2c the skills, and the time__
- @i3 __@i3+0.4* Independence__: our own firm | @i3b __@i3c=yellow Ties__ that we should not have
--- @ko
# So far, Koala Inc. __@ti2 passes__
[left 38]
image team 1:1 w=500
[right]
list ticks
- @j1 No sanctions, // and __@j1+0.6 no fraud that we know of__
- @j2 We already audit __@j2+0.5 two tent makers__
- @j3 We are __@j3+0.4 independent__
text @but But we know the owner only // __@but2=yellow from what she told us__
text @one Who knows her __@one+0.4* better__?
```

So the audit can be done. The second question is whether it's right for our firm. You look at the client, and then [ti1] at yourself. [i1] First, integrity: how honest are the people who own and run it? Look for [i1b] sanctions, for fraud, and for a history of [i1c] aggressive accounting. [i2] Next, competence: do we have [i2b] the people, [i2c] the skills, and the time? [i3] And independence: do we have [i3b] any [i3c] ties that we shouldn't have? [ko] Koala [ti2] passes. [j1] We find no sanctions, and no fraud. [j2] We already audit two tent makers, [j3] and we're independent. [but] But most of what we know about the owner is [but2] what she told us. [one] And one firm knows her better than we do.

## Call the last auditor (call)

```screen
# The client says yes, and then __@ti1 we call__
[left 58]
image two-calls 16:9 w=800 | @suc The successor | @prd The predecessor
[right]
list plain
- @mk We __@mk+0.4 make the call__
- @per The client must __@per+0.6* allow__ // an answer in full
--- @ask
# "So, can we __@ti3 call your last auditor__?"
[left 38]
image phonecall 1:1 w=500
[right]
list
- (v@al) @al __@al+0.3 Yes, ask them anything__: we call
- (x@al2) @al2 __@al2+0.3=yellow No__, or only some things: // we ask why
small @al3 The predecessor can't talk about a client without the client's permission
--- @six
# Six things that __@ti2 we have to ask__
list numbers
- @a1 The __@a1+0.3 honesty__ of management
- @a2 __@a2+0.2 Disagreements__ with management
- @a3 Reports to the board on __@a3+0.7 fraud__, or on __@a3b breaking the law__
- @a4 __@a4+0.3 Serious weaknesses__ in internal control
- @a5 __@a5+0.3 Related parties__, and unusual transactions
- @a6 __@a6+0.3 Why__ the client is changing auditors
--- @doc
# Then __@doc+0.4 write it down__
[left 38]
image notes 1:1 w=480
[right]
list plain
- @doc2 What we asked, and __@doc2+0.8 what we heard__
- @pub For public companies, this call // also comes __@pub2* before we accept__
small @pub The rules of the PCAOB (Public Company Accounting Oversight Board)
```

So before we accept, [ti1] we have to call the last auditor. [suc] The exam calls us the successor, [prd] and the last auditor is the predecessor. [mk] We make the call, but [per] the client has to allow the predecessor to answer us in full. [ask] So you ask the owner: [ti3] can we call your last auditor? [al] If she says "yes, ask them anything", you call. [al2] If she says no, you ask why. [al3] The predecessor can't talk about a client without its permission. Koala's owner says yes. Then there are six things [six] that [ti2] we have to ask about. [a1] The honesty of management. [a2] Disagreements, over accounting or over the audit. [a3] What the predecessor told the board about fraud, or about [a3b] breaking the law. [a4] Serious weaknesses in internal control. [a5] Related parties, and unusual transactions. [a6] And why the client is changing auditors. [doc] Then write it down: [doc2] what you asked, and what you heard. [pub] And if the client is a public company, the PCAOB's rules also put this call [pub2] before you accept.

## What the last auditor said (memo)

```screen
# The owner said "__@ti1=line slow and expensive__"
doc Call with the last auditor ;; Koala Inc.
- @m1 Honesty | It has __@m1+0.6=yellow doubts__
- @m2 Disagreements | They would not fix __@m2b=yellow a $400,000 error__ in inventory
- @m3 Fraud | It told the board about __@m3+0.9=yellow a suspected fraud__
- @m4 Control | Two __@m4+0.6=yellow material weaknesses__
- @m5 Related parties | __@m5+0.7 Nothing unusual__
- @m6 Why the change | "We would not __@m6b=line drop the correction__."
--- @de
# So do we __@ti2 take this client__?
[left 38]
image tent-owner 1:1 w=500
[right]
list numbers
- @d1 Can it be done? __@d1b Yes__
- @d2 Is it right for our firm? __@d2b=yellow Not anymore__
- @d3 What did the last auditor say? __@d3b=yellow Doubts__
big @d4 Honeycomb & Hollow LLP __@d4+0.6* declines__
--- @wh
# When the answer is __@ti3 cut short__
table What happens | What we do
- @w1 The client says: // "__@w1x=line Don't ask about the suspected fraud__" | @w1b Ask why, and // weigh it __@w1c=yellow* heavily__
- @w2 The predecessor is __@w2x suing the client__, // so it can't say much | @w2b It says that its answer // is __@w2c limited__, and we decide
```

Remember, the owner said [ti1] slow and expensive. Here's what the last auditor told us. [m1] On honesty, it has doubts. [m2] Management wouldn't fix [m2b] a $400,000 error in inventory. [m3] It told the board about a suspected fraud, [m4] and about two material weaknesses. [m5] On related parties, it knew of nothing unusual. [m6] And why did Koala change auditors? "We would not [m6b] drop the correction." [de] So [ti2] do we take this client? [d1] Can the audit be done? [d1b] Yes, now that she's accepted her part. [d2] Is it right for our firm? [d2b] Not anymore. We can't trust what management tells us. [d3] And the last auditor [d3b] has doubts, too. [d4] So our firm declines. [wh] Sometimes, the answer is [ti3] cut short. [w1] Say that the client tells you: don't ask about [w1x] the suspected fraud. [w1b] Ask why, and weigh it [w1c] heavily. [w2] Or the predecessor is [w2x] suing the client over its fees, so it can't tell you much. [w2b] It has to say that its answer is [w2c] limited, and then you decide with what you have.

## After you say yes (papers)

```screen
# The last auditor's files usually __@ti1 come later__
[left 38]
image pass-file 1:1 w=500
[right]
list plain
- @pp1 The call: __@pp1+0.4* before__ we accept, and __@pp1b required__
- @pp2 The files: usually __@pp2+0.7* after__, // and __@pp2b not required__
- @pp3 The client allows it, and the last // auditor __@pp3b chooses__ what we see
- @pp4 They help with __@pp4b the opening balances__, // but our report __@pp5=yellow* never relies on them__
--- @again
# Every year, __@ag0 ask the questions again__
[left 38]
image boss 1:1 w=480
[right]
list plain
- @ag1 A client of six years // has __@ag1b a new CFO__
- @ag2 "Internal control is not __@ag2b=line my job__"
- @ag3 A precondition is missing, so // we __@ag3b* do not continue__
--- @late
# And if you __@ti2 find out too late__?
svg h=290
<trail y="140" stops="l1 230, l2 790, l3 1350" />
<g data-at="l1"><icon name="search" x="230" y="56" size="50" /><text class="sm" x="230" y="204" text-anchor="middle" hl="l1b">The team learns of<tspan x="230" dy="42">old fraud charges</tspan></text></g>
<g data-at="l2"><icon name="message-square" x="790" y="56" size="50" /><text class="sm" x="790" y="204" text-anchor="middle" hl="l2b">The partner tells<tspan x="790" dy="42">the firm, promptly</tspan></text></g>
<g data-at="l3"><icon name="building-2" x="1350" y="56" size="50" /><text class="sm" x="1350" y="204" text-anchor="middle" hl="l3b">The firm decides<tspan x="1350" dy="42">whether to go on</tspan></text></g>
text @wd If it withdraws, it tells __@wd+0.7 management and the board__ why
--- @secn
# Leaving a public client? __@ti3 Tell the SEC__
[left 38]
image sec-termination-notice 1:1 w=480
[right]
list plain
- @sn1 The company should report // the change on __@sn1b Form 8-K__
- @sn2 If not, the former auditor writes // to __@sn2b the SEC's Chief Accountant__
- @sn3 Due within __@sn3b* 5 business days__
```

Say that you do accept a client. What about the last auditor's files? [ti1] They usually come later. [pp1] The call is before you accept, and it's [pp1b] required. [pp2] The files usually come after that, and [pp2b] they aren't required. [pp3] The client has to allow it, and the last auditor [pp3b] chooses what you see. [pp4] The files help with [pp4b] the opening balances, but your report [pp5] never relies on them. [again] And each year, [ag0] ask the questions again. [ag1] Say that a client of six years hires [ag1b] a new CFO. [ag2] And he says that internal control [ag2b] isn't his job. [ag3] Now a precondition is missing, so you [ag3b] don't continue. [late] What if you [ti2] find out too late? [l1] Say that in the middle of an audit, your team learns that [l1b] the CEO once settled charges of fraud, and never told you. [l2] The partner [l2b] tells the firm, promptly. [l3] Then the firm decides [l3b] whether to go on. [wd] If it withdraws, it tells management and the board why. [secn] And when a public company is no longer your client, you may have to [ti3] tell the SEC. [sn1] The company should report the change on [sn1b] Form 8-K, which is public. [sn2] If it doesn't do that on time, the former auditor writes to [sn2b] the SEC's Chief Accountant, [sn3] within [sn3b] 5 business days.

## Recap (recap)

```screen
# Before you say __@ti1 yes__
recap
- @r1 :scale: The framework | __@r1b* Fits__ the kind of entity
- @r2 :clipboard-check: Management | Accepts __@r2b* all three__ responsibilities
- @r3 :ban: A severe limit on our work | __@r3b* Decline__, unless a law requires the audit
- @r4 :building-2: Our firm | __@r4b* Integrity__, competence, independence
- @r5 :phone: The last auditor | Call __@r5b* before__ you accept
- @r6 :hand: An answer cut short | Weigh it __@r6b* heavily__
```

Let's put it together. Before you [ti1] say yes, [r1] check that the framework [r1b] fits the kind of entity. [r2] Management has to accept [r2b] all three of its responsibilities: the statements, internal control, and access. [r3] If it puts a severe limit on your work, [r3b] decline, unless a law requires the audit. [r4] Then look at [r4b] integrity, competence, and independence. [r5] Call the last auditor [r5b] before you accept, and only with the client's permission. [r6] And if the answer is cut short, weigh it [r6b] heavily.

## Send-off (outro)

[links] Now you know how an auditor picks a client, and when to say no. [next] Next time, we say yes to a client, and we read the letter that both sides sign, clause by clause.
