---
number: 7.1
title: Who HIPAA covers, // and what it lets out
subtitle: Seven people want one patient's record
bear: sitting-cross-legged
question: MCQ-ISC-00344
---

## Seven people want it (hook)

```screen
# Who can have Hazel's record?
[left 44]
doc Tuesday's requests
- @a1 A heart doctor
- @a2 Her insurer
- @a3 Her son
- @a4 The health department
- @a5 A university
- @a6 A drug company
- @a7 Hazel
[right]
image @img policy-office 1:1 w=430
```

On Monday, Hazel saw a doctor at a clinic called Grizzly Health. By Tuesday, seven people want her record. [a1] A heart doctor. [a2] Her insurance company. [a3] Her son. [a4] The state health department. [a5] A university. [a6] A drug company. [a7] And Hazel herself. [img] She hasn't signed anything, and the clerk at the front desk has to answer all of them. Which ones can the clerk say yes to? And is there anybody that the clerk can't say no to? [title] In this video, we'll follow that one record out of the building, and see what HIPAA lets out, what it holds back, and what it insists on.

## Does it even apply? (who)

```screen
# HIPAA covers three kinds of organization
cards h=180
- @c1 ![policy-office] :umbrella: Health plans ;; They pay for care
- @c2 ![law-books] :arrow-left-right: Clearinghouses ;; They put claims in a standard format
- @c3 ![law-scale] :stethoscope: Providers ;; If they send claims electronically
note @app An app that records your heart rate ;; @app2 Not one of the three, so HIPAA doesn't cover it
```

First, does HIPAA even apply here? It's a federal law that protects health information when you can tell whose it is. That's called protected health information, or PHI. But not everybody who has some is bound by it. There are three kinds of covered entity. [c1] Health plans, like a health insurer, an employer's plan, or Medicare. [c2] Clearinghouses, in the middle, which turn claims into a standard format. [c3] And providers, like doctors, hospitals, and pharmacies, if they send things like claims electronically. Grizzly Health does, so it's covered. [app] Now think of an app that records your heart rate for its own service. [app2] The company isn't any of these three, and it isn't working for one of them. So HIPAA doesn't reach it.

## Who works for them (chain)

```screen
# The duty follows the record to the next company
svg h=580
<building x="0" y="0" width="300" height="300" /><text x="150" y="190" text-anchor="middle" font-weight="500">Grizzly</text><text x="150" y="236" text-anchor="middle" font-weight="500">Health</text><road y="180" from="350" to="630" data-at="ag1" /><g data-at="ag1" data-fx="fade"><text x="490" y="140" text-anchor="middle">Agreement</text></g><g data-at="bill" data-fx="fade"><icon name="calculator" x="780" y="110" size="96" /><text x="780" y="262" text-anchor="middle" font-weight="500">Billing company</text><text x="780" y="308" text-anchor="middle" class="ax">Business associate</text></g><road y="180" from="940" to="1220" data-at="ag2" /><g data-at="ag2" data-fx="fade"><text x="1080" y="140" text-anchor="middle">Agreement</text></g><g data-at="host" data-fx="fade"><icon name="server" x="1390" y="110" size="96" /><text x="1390" y="262" text-anchor="middle" font-weight="500">Its cloud host</text></g><g data-at="host" data-fx="fade"><text x="1390" y="308" text-anchor="middle" class="ax">Business associate</text></g><wave y="410" data-at="no" /><g data-at="no" data-fx="fade"><text x="0" y="512" font-weight="500">No agreement needed</text></g><g data-at="n1" data-fx="fade"><text x="560" y="512" font-weight="500">Its own clerks</text><text x="560" y="560" class="ax">Its workforce</text></g><g data-at="n2" data-fx="fade"><text x="960" y="512" font-weight="500">The heart doctor</text><text x="960" y="560" class="ax">Treats her</text></g><g data-at="n3" data-fx="fade"><text x="1360" y="512" font-weight="500">The mail carrier</text><text x="1360" y="560" class="ax">Only carries it</text></g>
```

And it goes further than the clinic. [bill] Grizzly Health hires a billing company, which needs patients' records to do its work. So that's a business associate. [ag1] They have to sign a business associate agreement, and parts of HIPAA apply to the billing company directly. [host] The billing company keeps its files at a cloud host. That's a business associate, too, [ag2] and it signs with the billing company, not with the clinic. What if the files are encrypted, and the host has no key? It still counts. It can't read them, but it could lose them. [no] And some people handle records with no agreement at all. [n1] Grizzly Health's own clerks are its workforce, so it trains them itself. [n2] The heart doctor is another provider, treating the same patient. [n3] And the mail carrier only carries the envelope. Carrying isn't the same as storing.

## The everyday reasons (tpo)

```screen
# Three everyday reasons need no signature
svg h=550
<building x="0" y="0" width="300" height="540" /><text x="150" y="330" text-anchor="middle" font-weight="500">Grizzly</text><text x="150" y="376" text-anchor="middle" font-weight="500">Health</text><road y="90" from="350" to="640" data-at="doc" /><g data-at="doc" data-fx="fade"><rect x="682.0" y="30.0" width="96" height="120" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M700.0 52.0H760.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 71.0H748.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 90.0H760.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 109.0H748.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 128.0H760.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /></g><g data-at="doc" data-fx="fade"><text x="840" y="84" font-weight="500">The heart doctor</text><text x="840" y="132" class="ax">Treatment: as much as it takes</text></g><road y="270" from="350" to="640" data-at="ins" /><g data-at="ins" data-fx="fade"><rect x="682.0" y="210.0" width="96" height="120" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M700.0 232.0H760.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /><path d="M700.0 251.0H748.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 270.0H760.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /><path d="M700.0 289.0H748.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 308.0H760.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g><g data-at="ins" data-fx="fade"><text x="840" y="264" font-weight="500">The insurer</text><text x="840" y="312" class="ax">Payment: only what the claim needs</text></g><road y="450" from="350" to="640" data-at="aud" /><g data-at="aud" data-fx="fade"><rect x="682.0" y="390.0" width="96" height="120" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M700.0 412.0H760.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /><path d="M700.0 431.0H748.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /><path d="M700.0 450.0H760.0" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><path d="M700.0 469.0H748.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /><path d="M700.0 488.0H760.0" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g><g data-at="aud" data-fx="fade"><text x="840" y="444" font-weight="500">The auditors</text><text x="840" y="492" class="ax">Operations: only what the audit needs</text></g>
```

Now for the seven. HIPAA starts with a no. The clinic can't disclose PHI, unless the rule allows it, or the patient signs. But the rule allows a lot. [doc] The heart doctor needs the record to treat her. That's treatment, so nobody has to sign. [ins] Her insurer needs it to pay the claim. That's payment. But look at the page. The insurer gets only what the claim needs. That's called minimum necessary, and it doesn't limit what goes to the heart doctor. You don't want a clerk guessing which half of the record a doctor can do without. [aud] And the third reason is health care operations, which means running the clinic. That covers quality reviews, training, and audits. So this one could be you, and you'd get only what the audit needs. People call these three {TPO|T P O}: treatment, payment, and operations.

## Her say, and the law's (say)

```screen
# Hazel has a say in only one of these
svg h=550
<building x="0" y="0" width="300" height="540" /><text x="150" y="330" text-anchor="middle" font-weight="500">Grizzly</text><text x="150" y="376" text-anchor="middle" font-weight="500">Health</text><road y="90" from="350" to="900" around="625" data-at="son" /><g data-at="son" data-fx="fade"><icon name="hand" x="625" y="52" size="76" /></g><g data-at="son" data-fx="fade"><text x="950" y="84" font-weight="500">Her son</text><text x="950" y="132" class="ax">Unless Hazel objects</text></g><road y="270" from="350" to="900" around="625" data-at="st" /><g data-at="st" data-fx="fade"><icon name="scale" x="625" y="232" size="76" /></g><g data-at="st" data-fx="fade"><text x="950" y="264" font-weight="500">The health department</text><text x="950" y="312" class="ax">State law requires the report</text></g><road y="450" from="350" to="900" around="625" data-at="inc" /><g data-at="inc" data-fx="fade"><icon name="ear" x="625" y="412" size="76" /></g><g data-at="inc" data-fx="fade"><text x="950" y="444" font-weight="500">The waiting room</text><text x="950" y="492" class="ax">Overheard, though the clinic was careful</text></g>
```

Next, her son. [son] He drives her to her appointments, and he helps with her care. The clinic can talk to him about it, but Hazel has to get a chance to agree or object. [st] The health department is different. One of Hazel's tests was positive for a disease that spreads, and state law says that the clinic has to report it. Nobody asks Hazel. HIPAA has a whole group of these, for the public's benefit, like court orders, reports of abuse, and stopping a serious threat. [inc] And what if somebody in the waiting room overhears her name? If the clinic was being reasonably careful, that's allowed, too.

## The university (half)

```screen
# The same record, with less of Hazel in it
svg h=570
<g data-at="full" data-fx="fade"><rect x="0" y="0" width="500" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">The record</text><path class="gr" d="M40 98H460" /><text x="40" y="162">Hazel Reed</text><text x="40" y="220">14 Alder Lane</text><text x="40" y="278">Peoria, 61602</text><text x="40" y="336">March 4, Year 1</text><text x="40" y="394">High blood pressure</text></g></g><g data-at="lim" data-fx="fade"><rect x="590" y="0" width="500" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="630" y="68" font-weight="500">Limited data set</text><path class="gr" d="M630 98H1050" /><text x="630" y="162">Hazel Reed</text><text x="630" y="220">14 Alder Lane</text><text x="630" y="278">Peoria, 61602</text><text x="630" y="336">March 4, Year 1</text><text x="630" y="394">High blood pressure</text></g></g><path data-at="l1" data-fx="fade" data-hide="1" d="M626 150H806" stroke="var(--quiet)" stroke-width="4" /><path data-at="l2" data-fx="fade" data-hide="1" d="M626 208H848" stroke="var(--quiet)" stroke-width="4" /><g data-at="de" data-fx="fade"><rect x="1180" y="0" width="500" height="430" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1220" y="68" font-weight="500">De-identified</text><path class="gr" d="M1220 98H1640" /><text x="1220" y="162">Hazel Reed</text><text x="1220" y="220">14 Alder Lane</text><text x="1220" y="278">Illinois</text><text x="1220" y="336">Year 1</text><text x="1220" y="394">High blood pressure</text></g></g><path data-at="d0" data-fx="fade" data-hide="1" d="M1216 150H1396" stroke="var(--quiet)" stroke-width="4" /><path data-at="d0" data-fx="fade" data-hide="1" d="M1216 208H1438" stroke="var(--quiet)" stroke-width="4" /><g data-at="full" data-fx="fade"><text x="0" y="506" font-weight="500">PHI</text></g><g data-at="l3" data-fx="fade"><text x="590" y="506" font-weight="500">Still PHI</text><text x="590" y="554" class="ax">Needs a data use agreement</text></g><g data-at="d3" data-fx="fade"><text x="1180" y="506" font-weight="500">Not PHI</text><text x="1180" y="554" class="ax">Free of these limits</text></g>
```

The university is studying blood pressure, and it wants thousands of records. [full] So here's Hazel's record. [lim] The clinic can give out a limited data set, for research, public health, or operations. [l1] The name comes off, [l2] and so does the street address. But the town, the {ZIP|zip} code, and the date can stay. [l3] With all of that still there, somebody might work out who she is. So it's still PHI, and the university has to sign a data use agreement, where it promises not to identify anybody. [de] To get out from under the rule, the clinic has to go further, and de-identify it. [d0] Now the town's gone, too, and the state is all that's left. The date's gone, except for the year. [d3] If nobody could reasonably tell that it's Hazel, it isn't PHI anymore, and the limits don't apply.

## The drug company (sign)

```screen
# No signature, no record
[left 50]
doc Authorization ;; Grizzly Health
- @s1 To | A drug company
- @s2 For | Advertising
- (hl@s3) Signed by Hazel | Not yet
[right]
note @w1 Most other uses ;; They need her written authorization
note @w2 The word is authorization ;; HIPAA doesn't call it consent
image privacy-shredder-vault 1:1 w=280
```

That leaves the drug company. [s1] It'd like a list of patients with high blood pressure, [s2] so that it can advertise a new medicine to them. That isn't treatment, and it isn't payment, or running the clinic. It's marketing. [s3] So it gets nothing, until Hazel signs. [w1] That's the rule for most uses that aren't on the list. The patient has to authorize them in writing. [w2] And watch the word. HIPAA says authorization, and not consent. In the next video, you'll see a law that does say consent.

## Two that can insist (must)

```screen
# Most are permitted, and two are required
svg h=640
<building x="650" y="0" width="380" height="620" /><text x="840" y="300" text-anchor="middle" font-weight="500">Grizzly</text><text x="840" y="346" text-anchor="middle" font-weight="500">Health</text><road y="80" from="1062" to="1200" data-at="m1" /><g data-at="m1" data-fx="fade"><icon name="stethoscope" x="1258" y="48" size="64" /><text x="1320" y="74" font-weight="500">Heart doctor</text><text x="1320" y="122" class="ax">Treatment</text></g><road y="235" from="1062" to="1200" data-at="m2" /><g data-at="m2" data-fx="fade"><icon name="umbrella" x="1258" y="203" size="64" /><text x="1320" y="229" font-weight="500">Insurer</text><text x="1320" y="277" class="ax">Payment</text></g><road y="390" from="1062" to="1200" data-at="m3" /><g data-at="m3" data-fx="fade"><icon name="landmark" x="1258" y="358" size="64" /><text x="1320" y="384" font-weight="500">Health department</text><text x="1320" y="432" class="ax">The law</text></g><road y="545" from="1062" to="1200" data-at="m4" /><g data-at="m4" data-fx="fade"><icon name="graduation-cap" x="1258" y="513" size="64" /><text x="1320" y="539" font-weight="500">University</text><text x="1320" y="587" class="ax">Limited data set</text></g><road y="80" from="618" to="480" data-at="m5" /><g data-at="m5" data-fx="fade"><icon name="user" x="422" y="48" size="64" /><text x="360" y="74" text-anchor="end" font-weight="500">Her son</text><text x="360" y="122" text-anchor="end" class="ax">Unless she objects</text></g><g data-at="m6" data-fx="fade"><circle cx="549" cy="235" r="28" fill="var(--quiet)" /><path d="M538.4 224.4L559.6 245.6M559.6 224.4L538.4 245.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g><g data-at="m6" data-fx="fade"><icon name="pill" x="422" y="203" size="64" /><text x="360" y="229" text-anchor="end" font-weight="500">Drug company</text><text x="360" y="277" text-anchor="end" class="ax">If she signs</text></g><road y="390" from="618" to="480" class="green" data-at="k1" /><g data-at="k1" data-fx="fade"><icon name="heart" x="422" y="358" size="64" class="green" /><text x="360" y="384" text-anchor="end" font-weight="500">Hazel</text><text x="360" y="432" text-anchor="end" class="ax">When she asks</text></g><road y="545" from="618" to="480" class="green" data-at="k2" /><g data-at="k2" data-fx="fade"><icon name="search" x="422" y="513" size="64" class="green" /><text x="360" y="539" text-anchor="end" font-weight="500">HHS</text><text x="360" y="587" text-anchor="end" class="ax">When it investigates</text></g>
```

Now put everybody on one map. [m1] The heart doctor, for treatment. [m2] The insurer, for payment. [m3] The health department, because of the law. [m4] The university, for a limited data set. [m5] Her son, unless she objects. [m6] And the drug company, only if she signs. HIPAA permits most of these, but it doesn't require them. A state's law might. HIPAA requires only two disclosures. [k1] One is to Hazel, when she asks for her own record. [k2] And the other one hasn't come to the door yet. It's HHS, the Department of Health and Human Services, when it's investigating whether the clinic follows the rules. So when a question says permitted or required, slow down.

## Paper or computer? (rules)

```screen
# The Security Rule is only about electronic records
svg h=460
<g data-at="sp" data-fx="fade"><icon name="message-circle" x="290" y="0" size="72" /><text x="290" y="122" text-anchor="middle">Spoken</text></g><g data-at="pp" data-fx="fade"><icon name="file-text" x="840" y="0" size="72" /><text x="840" y="122" text-anchor="middle">On paper</text></g><g data-at="el" data-fx="fade"><icon name="laptop" x="1390" y="0" size="72" /><text x="1390" y="122" text-anchor="middle">Electronic</text></g><bar x="0" y="176" width="1680" height="62" class="gray" data-at="pr" /><g data-at="pr" data-fx="fade"><text x="0" y="290" font-weight="500">Privacy Rule: every form</text></g><bar x="1100" y="330" width="580" height="62" class="green" data-at="se" /><g data-at="se" data-fx="fade"><text x="1100" y="444" font-weight="500">Security Rule: electronic only</text></g>
buckets
- @g1 Administrative
  - Risk analysis, training
- @g2 Physical
  - A locked server room
- @g3 Technical
  - Sign-ins, encryption
```

Everything so far comes from the Privacy Rule. [sp] It covers what people say, [pp] what's on paper, [el] and what's on a computer. [pr] All of it. [se] The Security Rule is narrower. It covers only electronic PHI, and it says how to protect it, with three kinds of safeguards. [g1] Administrative ones, like a risk analysis and training. [g2] Physical ones, like a lock on the server room. [g3] And technical ones, like sign-ins, and encryption when it's sent. Each organization starts from its own risk analysis, and picks what fits. So a paper chart left open on the counter is a problem under the Privacy Rule, but not the Security Rule.

## Before you answer (recap)

```screen
# Who is asking, and why?
[left 66]
recap
- @r1 Plans, clearinghouses, providers | Covered, with whoever works for them
- @r2 Treatment, payment, operations | No signature
- @r3 Family | A chance to object
- @r4 Marketing | A signed authorization
- @r5 The patient, and HHS | The clinic has to say yes
[right]
image contract 1:1 w=360
```

So here's what to keep. [r1] HIPAA covers plans, clearinghouses, and providers, and the companies that handle records for them. [r2] Treatment, payment, and operations don't need a signature. [r3] For family, the patient gets a chance to object. [r4] Marketing needs a signed authorization. [r5] And only two can insist, the patient and HHS.

## One from the book (question)

Here's one from the chapter. Panda Medical Group gets four requests, and the patient hasn't signed anything. Read the last sentence twice, because it isn't asking what Panda may do. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three are permitted, and one is required
[left 42]
table Who asks | HIPAA says
- @t1 A specialist | May
- @t2 An insurer | May
- @t3 A daughter | May
- @t4 (hl@t4+0.6) HHS | Must
[right]
answers
- @ok Records HHS asks for while investigating a complaint about Panda
- @x1 Records a specialist asks for in order to treat the patient ;; Treatment is permitted
- @x2 Claim details the patient's insurer needs in order to pay a claim ;; So is payment
- @x3 Information the patient's daughter asks for while helping with his care ;; Permitted, if he can object
```

Panda could say yes to all four. The question is which one it has to. [t1] The specialist is treatment. [x1] That's permitted, but not required. [t2] The insurer is payment. [x2] Panda may send the claim details, and it will, since it wants to be paid. [t3] The daughter helps with her father's care. [x3] That's permitted if he's had a chance to agree or object, and it's never required. [t4] That leaves HHS, looking into a complaint. [ok] It's one of the two that HIPAA requires. The other one is the patient, and he isn't on this list.

## Where to go next (outro)

So before you ask what's in the record, ask who wants it, and what for. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, a U.S. company with no office in Europe finds out that a European law covers it. We'll read its sign-up form one line at a time, and see what has to change. [date] See you there.
