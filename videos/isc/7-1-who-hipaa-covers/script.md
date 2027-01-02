---
number: 7.1
title: Who HIPAA covers, // and what it lets out
subtitle: Seven people want one patient's record
bear: sitting-cross-legged
spoken: shine
---

## Seven people want it (hook)

```screen
# __@ti1* HIPAA__ protects __@ti2 health information__
[left 40]
image hospital 1:1 w=480
[right]
big @b0 It answers three questions
list plain
- @b1 Who __@b1b may see__ your medical record?
- @b2 When do you have to __@b2b sign first__?
- @b3 Who gets it __@b3b=yellow without asking you__?
small Health Insurance Portability and Accountability Act
--- @mon
# By Tuesday, __@sv seven people__ want Hazel's record
[left 46]
image grandparent 1:1 w=560 | @a3 Her son | @hz Hazel
[right]
doc Tuesday's requests
- @a1 A heart doctor
- @a2 Her insurer
- @a3 Her son
- @a4 The health department
- @a5 A university
- @a6 A drug company
- @a7 Hazel
--- @img
# The clerk has to __@ck answer all of them__
[left 42]
image clerk 1:1 w=500
[right]
list plain
- @ns Hazel has signed __@ns2=yellow nothing__
- @q1 Who __@q1b may__ have her record?
- @q2 Who __@q2b must__ get it?
```

[ti1] HIPAA is a U.S. law that protects [ti2] health information. [b0] It says [b1] who [b1b] may see your medical record, [b2] when you have to [b2b] sign first, [b3] and who can get it [b3b] without asking you. [pause 0.8] [mon] On Monday, [hz] Hazel saw a doctor at a clinic called Grizzly Health. By Tuesday, [sv] seven people want her record. [a1] A heart doctor. [a2] Her insurance company. [a3] Her son. [a4] The state health department. [a5] A university. [a6] A drug company. [a7] And Hazel herself. [img] She hasn't [ns] signed [ns2] anything, and the clerk at the front desk has to [ck] answer all of them. [q1] Which ones [q1b] can the clerk say yes to? [q2] And is there anybody that the clerk [q2b] can't say no to? [title] In this video, we'll follow that one record out of the building, and see what HIPAA [tpo say half] lets out, [sign] what it holds back, and [must] what it insists on.

## Does it even apply? (who)

```screen
# First, does HIPAA __@w0 even apply__?
[left 40]
image locked-files 1:1 w=450
[right]
big @w3 __@w3b* Protected health information__, // or PHI
list plain
- @w1 It is __@w1b about somebody's health__
- @w2 And you can tell __@w2b whose it is__
text @w4 Not everybody who has it // is __@w4b=yellow bound by the law__
--- @ce
# HIPAA covers __@ce2 three kinds__ of organization
cards h=230
- @c1 ![insurance] __@c1b* Health plans__ ;; @c1c They pay for care
- @c2 ![sorter] __@c2b* Clearinghouses__ ;; @c2c They put claims in a standard format
- @c3 ![doctor] __@c3b* Providers__ ;; @c3c If they send claims electronically
text @gh Each one is called a covered entity, and __@gh2 Grizzly Health is one__
--- @app
# What about __@app1 an app__ that records your heart rate?
[left 36]
image smartphone 1:1 w=420
[right]
list
- (x@app2) A plan, a clearinghouse, or a provider?
- (x@app3) Working for one of them?
big @app4 HIPAA __@app5=yellow* doesn't reach it__
```

[w0] First, does HIPAA even apply here? It's a federal law that protects [w1] [w1b] health information [w2] when you can tell [w2b] whose it is. [w3] That's called [w3b] protected health information, or PHI. [w4] But not everybody who has some is [w4b] bound by it. [ce] There are [ce2] three kinds of covered entity. [c1] [c1b] Health plans, [c1c] like a health insurer, an employer's plan, or Medicare. [c2] [c2b] Clearinghouses, in the middle, [c2c] which turn claims into a standard format. [c3] And [c3b] providers, like doctors, hospitals, and pharmacies, [c3c] if they send things like claims electronically. [gh] Grizzly Health does, so [gh2] it's covered. [app] Now think of [app1] an app that records your heart rate for its own service. [app2] The company isn't any of these three, [app3] and it isn't working for one of them. [app4] So HIPAA [app5] doesn't reach it.

## Who works for them (chain)

```screen
# The duty __@t1 follows the record__ to the next company
svg h=560
<picture name="hospital" x="170" y="290" width="270" height="270" />
<text x="170" y="360" text-anchor="middle" font-weight="500">Grizzly Health</text>
<text x="170" y="410" text-anchor="middle" class="ax">Covered entity</text>
<road y="170" from="340" to="620" data-at="ag1" />
<text data-at="ag1" x="480" y="126" text-anchor="middle" hl="ag1b">Agreement</text>
<g data-at="bill"><picture name="calculator-tape" x="790" y="290" width="250" height="250" /><text x="790" y="360" text-anchor="middle" font-weight="500">Billing company</text></g>
<text data-at="ba" x="790" y="410" text-anchor="middle" hl="ba2*">Business associate</text>
<road y="170" from="950" to="1230" data-at="ag2" />
<text data-at="ag2" x="1090" y="126" text-anchor="middle" hl="ag2b">Agreement</text>
<g data-at="host"><picture name="servers" x="1400" y="290" width="250" height="250" /><text x="1400" y="360" text-anchor="middle" font-weight="500">Its cloud host</text></g>
<text data-at="ho2" x="1400" y="410" text-anchor="middle" hl="ho3*">Business associate</text>
<text data-at="dir" x="790" y="520" text-anchor="middle" hl="dir2">Parts of HIPAA apply to it directly</text>
--- @enc
# What if the files are __@enc2 encrypted__?
[left 38]
image stolen-but-scrambled 1:1 w=450
[right]
list plain
- @nk The cloud host has __@nk2 no key__
- @cn It __@cn2* still counts__ as a business associate
- @rd It can't read the files
- @ls But it could __@ls2=yellow lose them__
--- @no
# Three who need __@no2 no agreement__
cards h=230
- @n1 ![brown-clerk] __@n1b The clinic's own clerks__ ;; @n1c Its workforce, which it trains
- @n2 ![doctor] __@n2b The heart doctor__ ;; @n2c Treats the same patient
- @n3 ![mailbox] __@n3b The mail carrier__ ;; @n3c Only __@n4 carries__ the envelope
```

And it goes [t1] further than the clinic. [bill] Grizzly Health hires a billing company, which needs patients' records to do its work. [ba] So that's a [ba2] business associate. [ag1] They have to sign a [ag1b] business associate agreement, [dir] and parts of HIPAA apply to the billing company [dir2] directly. [host] The billing company keeps its files at a cloud host. [ho2] That's a [ho3] business associate, too, [ag2] and it [ag2b] signs with the billing company, not with the clinic. [enc] What if the files are [enc2] encrypted, [nk] and the host has [nk2] no key? [cn] It [cn2] still counts. [rd] It can't read them, [ls] but it could [ls2] lose them. [no] And some people handle records with [no2] no agreement at all. [n1] Grizzly Health's [n1b] own clerks [n1c] are its workforce, so it trains them itself. [n2] The [n2b] heart doctor [n2c] is another provider, treating the same patient. [n3] And the [n3b] mail carrier [n3c] only carries the envelope. [n4] Carrying isn't the same as storing.

## The everyday reasons (tpo)

```screen
# HIPAA starts with __@t1=yellow* a no__
[left 40]
image privacy-curtain 1:1 w=460
[right]
big @t2 The clinic can't disclose PHI, unless...
list plain
- @t3 The __@t3b rule allows it__
- @t4 Or the __@t4b patient signs__
text @t5 But the rule __@t5b allows a lot__
--- @doc
# Two of the seven need __@nos no signature__
buckets h=230
- @doc1 ![doctor] The heart doctor
  - @doc2 Needs it __@doc3 to treat her__
  - @doc4 __@doc5* Treatment__
- @ins ![insurance] The insurer
  - @ins2 Needs it __@ins3 to pay the claim__
  - @pay __@pay2* Payment__
--- @look
# The rule is called __@mn2 minimum necessary__
svg h=560
<rect x="0" y="0" width="270" height="360" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<path d="M42 60H228M42 120H194M42 180H228M42 240H194M42 300H228" stroke="var(--line)" stroke-width="14" stroke-linecap="round" />
<path data-at="mn" data-fx="fade" d="M42 120H194M42 240H194" stroke="var(--green)" stroke-width="14" stroke-linecap="round" />
<text data-at="look" x="312" y="150" font-weight="500">The insurer</text>
<text data-at="mn" x="312" y="214" hl="mn1*">Only what the claim needs</text>
<rect x="930" y="0" width="270" height="360" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<path d="M972 60H1158M972 120H1124M972 180H1158M972 240H1124M972 300H1158" stroke="var(--line)" stroke-width="14" stroke-linecap="round" />
<path data-at="mn3" data-fx="fade" d="M972 60H1158M972 120H1124M972 180H1158M972 240H1124M972 300H1158" stroke="var(--text)" stroke-width="14" stroke-linecap="round" />
<text data-at="mn3" x="1242" y="150" font-weight="500">The heart doctor</text>
<text data-at="mn3" x="1242" y="214" hl="mn4">No limit</text>
<text data-at="mn5" x="0" y="500" class="ax">A clerk shouldn't have to guess what a doctor can do without</text>
--- @aud
# Three everyday reasons: __@tp0* TPO__
buckets h=210
- @tp1 ![doctor] __@tp1b Treatment__
  - The heart doctor
- @tp2 ![insurance] __@tp2b Payment__
  - The insurer
- @op1 ![audit] __@op2 Operations__
  - @op3 Running the clinic
  - @op4 Quality reviews, training, __@op5 audits__
  - @op6 __@op7 Only what it needs__
```

Now for the seven. [t1] HIPAA starts with a no. [t2] The clinic can't disclose PHI, unless the [t3] rule [t3b] allows it, [t4] or the [t4b] patient signs. [t5] But the rule [t5b] allows a lot. [doc] [doc1] The heart doctor needs the record [doc2] to [doc3] treat her. [doc4] That's [doc5] treatment, so [nos] nobody has to sign. [ins] Her insurer needs it [ins2] to [ins3] pay the claim. [pay] That's [pay2] payment. [look] But look at the page. The insurer gets [mn] only [mn1] what the claim needs. That's called [mn2] minimum necessary, [mn3] and it [mn4] doesn't limit what goes to the heart doctor. [mn5] You don't want a clerk guessing which half of the record a doctor can do without. [aud] And the third reason is [op1] health care [op2] operations, which means [op3] running the clinic. [op4] That covers quality reviews, training, and [op5] audits. So this one could be you, [op6] and you'd get only [op7] what the audit needs. People call these three [tp0] {TPO|T P O}: [tp1] [tp1b] treatment, [tp2] [tp2b] payment, and operations.

## Her say, and the law's (say)

```screen
# Her son: __@s3* she gets a say__
[left 46]
image grandparent 1:1 w=540 | @son Her son | @haz Hazel
[right]
list plain
- @s1 He drives her, and __@s1b helps with her care__
- @s2 The clinic __@s2b can talk to him__
- @s4 Hazel gets a chance // to __@s4b* agree or object__
--- @st
# The health department: __@st4=yellow* she gets no say__
[left 42]
image statehouse 1:1 w=500
[right]
list plain
- @st1 She has __@st1b a disease that spreads__
- @st2 State law says __@st2b report it__
- @st3 __@st3b Nobody asks Hazel__
--- @pub
# The whole group: __@pub2* for the public's benefit__
cards h=230
- @pb1 ![gavel] __@pb1b Court orders__
- @pb2 ![phonecall] __@pb2b Reports of abuse__
- @pb3 ![siren] __@pb3b A serious threat__
--- @inc
# What if somebody __@inc1 overhears her name__?
[left 42]
image who-got-my-file 1:1 w=460
[right]
list plain
- @inc2 The clinic was __@inc3 reasonably careful__
- @inc4 So that is __@inc5 allowed, too__
```

[son] Next, her son. [s1] He drives her to her appointments, and he [s1b] helps with her care. [s2] The clinic [s2b] can talk to him about it, [haz] but [s3] Hazel has to [s4] get a chance to [s4b] agree or object. [st] The health department is different. [st1] One of Hazel's tests was positive for [st1b] a disease that spreads, [st2] and state law says that the clinic [st2b] has to report it. [st3] [st3b] Nobody asks [st4] Hazel. [pub] HIPAA has a whole group of these, [pub2] for the public's benefit, [pb1] like [pb1b] court orders, [pb2] [pb2b] reports of abuse, [pb3] and [pb3b] stopping a serious threat. [inc] And what if somebody in the waiting room [inc1] overhears her name? [inc2] If the clinic was being [inc3] reasonably careful, [inc4] that's [inc5] allowed, too.

## The university (half)

```screen
# The university wants __@un2 thousands of records__
svg h=520
<g data-at="un"><picture name="university" x="170" y="410" width="340" height="340" /></g>
<g data-at="full"><rect x="450" y="0" width="490" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="490" y="68" font-weight="500">Hazel's record</text><path class="gr" d="M490 98H900" /><text x="490" y="162">Hazel Reed</text><text x="490" y="220">14 Alder Lane</text><text x="490" y="278">Peoria, 61602</text><text x="490" y="336">March 4, Year 1</text><text x="490" y="394">High blood pressure</text></g></g>
<g data-at="lim"><rect x="1050" y="0" width="490" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g><g style="font-family:'Source Serif 4',serif"><text data-at="lim" x="1090" y="68" font-weight="500" hl="lim2*">Limited data set</text><path class="gr" d="M1090 98H1500" /><text data-at="lim" x="1090" y="162">Hazel Reed</text><text data-at="lim" x="1090" y="220">14 Alder Lane</text><text data-at="lim" x="1090" y="278" hl="kp">Peoria, 61602</text><text data-at="lim" x="1090" y="336" hl="kp2">March 4, Year 1</text><text data-at="lim" x="1090" y="394">High blood pressure</text></g>
<path data-at="l1" data-fx="fade" data-hide="1" d="M1086 149H1282" stroke="var(--text)" stroke-width="5" /><path data-at="l2" data-fx="fade" data-hide="1" d="M1086 207H1322" stroke="var(--text)" stroke-width="5" />
<text data-at="lim3" x="1540" y="500" text-anchor="end" class="ax">For research, public health, or operations</text>
--- @l3
# It is __@phi still PHI__, so the university has to sign
[left 42]
image signing 1:1 w=480
[right]
list plain
- @l4 Somebody __@l4b=yellow might work out who she is__
- @dua It signs __@dua2* a data use agreement__
- @dua3 It promises __@dua4 not to identify anybody__
--- @de
# To leave the rule behind, __@de2* de-identify__ the record
svg h=520
<g><rect x="0" y="0" width="490" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Limited data set</text><path class="gr" d="M40 98H450" /><text x="40" y="162" fill="var(--quiet)">Hazel Reed</text><text x="40" y="220" fill="var(--quiet)">14 Alder Lane</text><text x="40" y="278">Peoria, 61602</text><text x="40" y="336">March 4, Year 1</text><text x="40" y="394">High blood pressure</text></g></g>
<path d="M36 149H232M36 207H272" stroke="var(--text)" stroke-width="5" />
<text x="0" y="500" font-weight="500">Still PHI</text>
<g data-at="d0"><rect x="700" y="0" width="490" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g><g style="font-family:'Source Serif 4',serif"><text data-at="de2" x="740" y="68" font-weight="500">De-identified</text><path class="gr" d="M740 98H1150" /><text x="740" y="162" fill="var(--quiet)">Hazel Reed</text><text x="740" y="220" fill="var(--quiet)">14 Alder Lane</text><text data-at="d1" x="740" y="278" hl="d1b">Illinois</text><text data-at="d2" x="740" y="336" hl="d2b">Year 1</text><text data-at="d0" x="740" y="394">High blood pressure</text></g>
<path d="M736 149H932M736 207H972" stroke="var(--text)" stroke-width="5" />
<text data-at="d3" x="700" y="500" font-weight="500" hl="d4*">Not PHI</text><text data-at="d5" x="880" y="500" class="ax">The limits don't apply</text>
--- @two
# There are __@two2 two ways__ to do it
buckets h=230
- @m1 ![eraser] __@m1b* Safe harbor__
  - @m1c Take out everything __@m1d on a list__
  - @m1e And know of __@m1f no way to tell__ who it is
- @m2 ![lab] __@m2b* Expert__
  - @m2c The risk of identifying anybody is __@m2d very small__
```

[un] The university is studying blood pressure, and it wants [un2] thousands of records. [full] So here's Hazel's record. [lim] The clinic can give out a [lim2] limited data set, [lim3] for research, public health, or operations. [l1] The name comes off, [l2] and so does the street address. But [kp] the town, the {ZIP|zip} code, [kp2] and the date can stay. [l3] With all of that still there, [l4] somebody might [l4b] work out who she is. So it's [phi] still PHI, [dua] and the university has to sign [dua2] a data use agreement, [dua3] where it promises [dua4] not to identify anybody. [de] To get out from under the rule, the clinic has to go further, and [de2] de-identify it. [d0] Now [d1] the town's gone, too, and [d1b] the state is all that's left. [d2] The date's gone, [d2b] except for the year. If nobody could reasonably tell that it's Hazel, [d3] it [d4] isn't PHI anymore, [d5] and the limits don't apply. [pause 0.8] [two] There are [two2] two ways to do that. [m1] One is to take out [m1c] everything [m1d] on a list of identifiers, like names, towns, and full dates, [m1e] and to know of [m1f] no way that the rest could tell you who it is. That's called [m1b] the safe harbor. [m2] The other is to ask [m2b] an expert, [m2c] who determines that the risk of identifying anybody is [m2d] very small.

## The drug company (sign)

```screen
# The drug company wants __@s1 a list of patients__
[left 36]
image medicine 1:1 w=420
[right]
text @s2 To __@s2b advertise a new medicine__
list
- (x@s4) Treatment
- (x@s5) Payment
- (x@s6) Operations
big @s7 It is __@s7b* marketing__
text @s3 So it gets __@s3b=yellow nothing__, until Hazel signs
--- @w1
# Most other uses need __@w1b* a written authorization__
[left 44]
image authorization-signed 1:1 w=520
[right]
list plain
- @w2 HIPAA says __@w3* authorization__
- @w4 It does not say __@w5=yellow consent__
- @w6 Europe's privacy law __@w7 does__
```

That leaves the drug company. It'd like [s1] a list of patients with high blood pressure, [s2] so that it can [s2b] advertise a new medicine to them. [s4] That isn't treatment, [s5] and it isn't payment, [s6] or running the clinic. [s7] It's [s7b] marketing. [s3] So it gets [s3b] nothing, until Hazel signs. [w1] That's the rule for most uses that aren't on the list. The patient has to authorize them [w1b] in writing. And watch the word. [w2] HIPAA says [w3] authorization, [w4] and not [w5] consent. [w6] In the next video, you'll see a law that [w7] does say consent.

## Two that can insist (must)

```screen
# Who can have it, __@m0 all on one page__
cards h=150
- @m1 ![doctor] Heart doctor ;; __@m1b Treatment__
- @m2 ![insurance] Insurer ;; __@m2b Payment__
- @m3 ![statehouse] Health department ;; __@m3b The law__
- @m4 ![university] University ;; __@m4b Limited data__
- @m5 ![grandparent] Her son ;; __@m5b Unless she objects__
- @m6 ![medicine] Drug company ;; __@m6b=yellow If she signs__
--- @may
# HIPAA __@may2 permits__ most of these
[left 42]
image signpost 1:1 w=440
[right]
list plain
- @may3 But it __@may4=yellow doesn't require__ them
- @may5 A __@may6 state's law__ might
--- @rq
# HIPAA __@rq2* requires__ only two
buckets h=260
- @k1 ![retired] __@k1b* The patient__
  - @k1c When she asks for __@k1d her own record__
- @k2 ![government] __@k2b* HHS__
  - @k2c Department of Health and Human Services
  - @k2d When it __@k2e investigates the clinic__
text @pm So slow down at __@pm2 permitted__ and __@pm3 required__
```

Now put everybody [m0] on one map. [m1] The heart doctor, [m1b] for treatment. [m2] The insurer, [m2b] for payment. [m3] The health department, [m3b] because of the law. [m4] The university, [m4b] for a limited data set. [m5] Her son, [m5b] unless she objects. [m6] And the drug company, [m6b] only if she signs. [may] HIPAA [may2] permits most of these, [may3] but it [may4] doesn't require them. [may5] A [may6] state's law might. [rq] HIPAA [rq2] requires only two disclosures. [k1] One is to [k1b] Hazel, [k1c] when she asks for [k1d] her own record. [k2] And the other one hasn't come to the door yet. It's [k2b] HHS, [k2c] the Department of Health and Human Services, [k2d] when it's [k2e] investigating whether the clinic follows the rules. [pm] So when a question says [pm2] permitted or [pm3] required, slow down.

## Who has seen my record? (acct)

```screen
# Hazel asks: __@a0 who got my record?__
[left 42]
image retired 1:1 w=480 | @hz Hazel
[right]
big @a1 __@a1b* An accounting of disclosures__
list plain
- @a2 She has __@a2b a right__ to this list
- @a3 It goes back __@a3b six years__
- @a4 It is not __@a4b=yellow everybody who saw the file__
--- @lo
# It leaves out what __@lo2 she would expect__
table Who got it | Why | On the list?
- @x1 Doctor, insurer, auditors | @x1b TPO | @x1c __@x1d No__
- @x2 Her son | @x2 Helps with her care | @x2b __@x2c No__
- @x3 The drug company | @x3 She signed | @x3b __@x3c No__
- @x4 The university | @x4 Limited data set | @x4b __@x4c No__
- @x5 The health department | @x5 State law | @x5b __@x5c* Yes__
- @x6 Anybody else | @x6 By mistake | @x6b __@x6c* Yes__
```

Now [hz] Hazel has a question of her own. [a0] Who got my record? [a2] HIPAA gives her [a2b] a right to ask. [a1] The list that she gets is called [a1b] an accounting of disclosures, [a3] and it can go back [a3b] six years. [a4] But it isn't a list of [a4b] everybody who saw the file. [lo] It leaves out what [lo2] she'd expect, or already knows. [x1] So the heart doctor, the insurer, and the auditors [x1b] [x1c] [x1d] aren't on it. [x2] Her son [x2b] [x2c] isn't, either. [x3] If she ever signs for the drug company, she'll know about that one, [x3b] [x3c] so it's left out. [x4] And so is [x4b] [x4c] the university's limited data set. What's left? [x5] The report to the health department. [x5b] Nobody told her about that, [x5c] so it's on the list. [x6] And if the clinic ever gives her record to somebody who shouldn't have it, [x6b] that [x6c] goes on the list, too.

## Paper or computer? (rules)

```screen
# The Security Rule is __@se2* only about electronic records__
svg h=500
<g data-at="sp"><picture name="phonecall" x="250" y="170" width="170" height="170" /><text x="250" y="222" text-anchor="middle">Spoken</text></g>
<g data-at="pp"><picture name="form" x="760" y="170" width="170" height="170" /><text x="760" y="222" text-anchor="middle">On paper</text></g>
<g data-at="el"><picture name="laptop" x="1290" y="170" width="170" height="170" /><text x="1290" y="222" text-anchor="middle">Electronic</text></g>
<bar x="0" y="270" width="1540" height="58" class="gray" data-at="pr" /><text data-at="pr" x="0" y="374" font-weight="500" hl="pr2">Privacy Rule: every form</text>
<bar x="1030" y="404" width="510" height="58" class="green" data-at="se" /><text data-at="se" x="1010" y="448" text-anchor="end" font-weight="500">Security Rule: electronic PHI</text>
--- @g0
# It asks for __@g0b three kinds of safeguards__
buckets h=230
- @g1 ![security-training-room] __@g1b* Administrative__
  - @g1c Risk analysis, training
- @g2 ![badge-at-every-door] __@g2b* Physical__
  - @g2c A locked server room
- @g3 ![security-key-touch] __@g3b* Technical__
  - @g3c Sign-ins, encryption
text @g4 Start from __@g4b your own risk analysis__, and pick what fits
--- @ch
# A paper chart __@ch1 left open on the counter__
[left 40]
image file-seen-by-mistake 1:1 w=470
[right]
list
- (!@ch2) A problem under __@ch2b the Privacy Rule__
- (x@ch3) Not under __@ch3b=yellow the Security Rule__
--- @cia
# What do the __@cia1 safeguards__ protect?
cards h=230
- @i1 ![locked-files] __@i1b* Confidentiality__ ;; @i1c Only the right people see it
- @i2 ![approval-seal] __@i2b* Integrity__ ;; @i2c Nobody changes it who shouldn't
- @i3 ![monitor] __@i3b* Availability__ ;; @i3c It is there when the doctor needs it
```

Everything so far comes from the Privacy Rule. [sp] It covers what people say, [pp] what's on paper, [el] and what's on a computer. [pr] [pr2] All of it. [se] The Security Rule is narrower. It covers [se2] only electronic PHI, [g0] and it says how to protect it, with [g0b] three kinds of safeguards. [g1] [g1b] Administrative ones, [g1c] like a risk analysis and training. [g2] [g2b] Physical ones, [g2c] like a lock on the server room. [g3] And [g3b] technical ones, [g3c] like sign-ins, and encryption when it's sent. [g4] Each organization starts from [g4b] its own risk analysis, and picks what fits. [ch] So a paper chart [ch1] left open on the counter [ch2] is a problem under [ch2b] the Privacy Rule, [ch3] but not [ch3b] the Security Rule. [pause 0.8] [cia] And what do those [cia1] safeguards protect? Three things. [i1] [i1b] Confidentiality means that [i1c] only the right people see the record. [i2] [i2b] Integrity means that [i2c] nobody changes it who shouldn't. [i3] And [i3b] availability means that [i3c] it's there when the doctor needs it.

## When is it a breach? (brch)

```screen
# The third rule is about __@b0 a breach__
[left 42]
image postbox 1:1 w=480
[right]
big @b1 __@b1b* The Breach Notification Rule__
list plain
- @b2 A clerk mails Hazel's bill __@b2b=yellow to a neighbor__
- @b3 The neighbor __@b3b opens it__
- @b4 Is that __@b4b a breach__?
--- @pre
# HIPAA __@pre2* presumes__ that it is
[left 50]
text @low Unless a risk assessment shows // __@low2* a low probability__ that the // information was compromised
[right]
list numbers
- @f1 __@f1b What was in it__, and could you tell whose it was?
- @f2 __@f2b Who__ got it?
- @f3 Did they __@f3b really see it__?
- @f4 What was done to __@f4b limit the harm__?
--- @ex
# Three mistakes that are __@ex2* not breaches__
cards h=230
- @e1 ![magnifier] The wrong file ;; @e1b A clerk opens it by mistake at work, and __@e1c closes it__
- @e2 ![pass-file] The wrong coworker ;; @e2b Both are allowed to see records, and __@e2c it stops there__
- @e3 ![mailbox] The wrong address ;; @e3b The letter comes back __@e3c unopened__
--- @nt
# If it is a breach, __@nt2 Hazel has to be told__
[left 42]
image letter-desk 1:1 w=460
[right]
list plain
- @nt3 Without unreasonable delay
- @nt4 And __@nt5* within 60 days__ of finding it
```

[b0] HIPAA's third rule is for when something goes wrong. [b1] It's called [b1b] the Breach Notification Rule. [b2] Say that a clerk mails Hazel's bill [b2b] to a neighbor by mistake, [b3] and the neighbor [b3b] opens it. [b4] Is that [b4b] a breach? [pre] HIPAA [pre2] presumes that it is. [low] The clinic can only say no if a risk assessment shows [low2] a low probability that the information was compromised. That assessment asks at least four things. [f1] [f1b] What was in it, and could you tell whose it was? [f2] [f2b] Who got it? [f3] Did they [f3b] really see it? [f4] And what has the clinic done to [f4b] limit the harm? [ex] Three honest mistakes [ex2] aren't breaches at all. [e1] In the first one, [e1b] a clerk opens the wrong file while doing her job, [e1c] and closes it. [e2] In the second, [e2b] a nurse gives a file to the wrong doctor at the same clinic, [e2c] and it goes no further. [e3] And in the third, [e3b] a letter goes to an old address, and comes back [e3c] unopened. So nobody could have kept what was in it. [nt] But when it is a breach, [nt2] the clinic has to tell Hazel. [nt3] It can't wait without a good reason, [nt4] and it has [nt5] 60 days at the most.

## Before you answer (recap)

```screen
# __@r0 Who is asking__, and why?
recap
- @r1 :building-2: Who is covered | @r1b __@r1c* Plans, clearinghouses, and providers__, and who works for them
- @r2 :stethoscope: The everyday reasons | @r2b Treatment, payment, operations: __@r2c* no signature__
- @r3 :users: Family | @r3b __@r3c* A chance to object__
- @r4 :megaphone: Marketing | @r4b __@r4c* A signed authorization__
- @r5 :shield-check: Who can insist | @r5b __@r5c* The patient, and HHS__
- @r6 :mail-warning: A mistake | @r6b __@r6c* Presumed a breach__, unless the risk is low
```

So here's what to [r0] keep. [r1] HIPAA covers [r1b] [r1c] plans, clearinghouses, and providers, and the companies that handle records for them. [r2] [r2b] Treatment, payment, and operations [r2c] don't need a signature. [r3] For family, [r3b] the patient gets [r3c] a chance to object. [r4] Marketing [r4b] needs [r4c] a signed authorization. [r5] And only two can insist, [r5b] [r5c] the patient and HHS. [pause 0.8] [r6] And when a record gets out that shouldn't, [r6b] it's [r6c] presumed to be a breach, unless the clinic can show that the risk is low.

## Where to go next (outro)

[links] So before you ask what's in the record, ask who wants it, and what for. [next] In the next video, a U.S. company with no office in Europe finds out that a European law covers it. We'll read its sign-up form one line at a time, and see what has to change.
