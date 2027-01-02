---
number: 10.7
title: One breach, // three clocks
subtitle: Who you have to tell, and how long you've got
bear: hourglass
spoken: shine
links: Incident Response: the chapter, its practice questions, and a simulation
---

## Ten o'clock on Monday (hook)

```screen
# A data breach comes with __@ti0 a deadline__
[left 40]
image missed-date 1:1 w=500
[right]
big @a0 The law says __@a0b who has to be told__
list plain
- @a1 And it says __@a1b by when__
- @a2 There can be __@a2b* more than one deadline__
--- @mo
# __@ti1 Monday, March 1__, at 10:00 a.m.
[left 40]
image hospital 1:1 w=500
[right]
big @img __@img+0.3 Grizzly Health__ is // a hospital system in Illinois
list plain
- @g1 Somebody has been inside // __@g1b its patient website__
--- @h1
# What did the stranger __@ti2 get__?
cards h=270
- @h1+0.3 ![customer-cards] __@h1b* 2,600 patients__ ;; Their health records
- @h2 ![card] Card numbers ;; Copied __@h2b* as people typed them__
--- @qq
# __@ti3 Who do we have to tell__?
[left 40]
image worried 1:1 w=500
[right]
list plain
- @q1 Do we start calling __@q1b now__?
- @q2 Or do we wait until we know __@q2b what happened__?
```

After a data breach, [ti0] [a0] the law says [a0b] who has to be told, [a1] and [a1b] by when. [a2] And there can be [a2b] more than one deadline. [pause 0.6] It's [mo] [ti1] Monday, March 1, at 10 in the morning. [img] Grizzly Health is a hospital system in Illinois, [g1] and it's just found out that somebody's been [g1b] inside its patient website. [h1] They could [ti2] read the records of [h1b] 2,600 patients. [h2] And on the page where you pay your bill, they were copying card numbers [h2b] while people typed them in. [qq] Everybody in that office wants to know one thing. [ti3] Who do we have to tell? [q1] Do we start calling [q1b] now, [q2] or do we wait until we know [q2b] what happened? [title] In this video, we'll find out [who] who has to be told, [gdpr hipaa small cards] what starts each clock, and [three vendor earlier] which one runs out first.

## Whose data is it? (who)

```screen
# First, ask __@ti1 whose data it is__
cards h=270
- @n1 ![hospital] ((@n1b 2,100)) ;; __@n1c In Illinois__
- @n2 ![mailbox] ((@n2b 380)) ;; __@n2c In Indiana__
- @n3 ![telehealth-visit] ((@n3b 120)) ;; In Ireland: __@vd by video__, // and __@eu in euros__
--- @l1
# So __@ti2 three sets of rules__ cover it
table The rules | What they cover | Why
- @l1+0.3 __@l1b* HIPAA__ ;; Health Insurance Portability // and Accountability Act | @l1c All 2,600 records | @l1+0.5 A U.S. hospital
- @l2 __@l2c* GDPR__ ;; General Data Protection Regulation | @l2d The 120 in Ireland | @l2+0.3 People in Europe
- @n4 __@l3b* PCI DSS__ ;; Payment Card Industry // Data Security Standard | @n4+0.3 The cards | @l3 It signed a contract
--- @st
# One breach, __@ti3 three sets of rules__
[left 42]
image one-hospital-three-hats 1:1 w=520
[right]
big @st1 Each one says __@st2* who should hear__
```

Before you look at any clock, ask [ti1] whose data it is. [n1] [n1b] 2,100 of these patients [n1c] live in Illinois, [n2] and [n2b] 380 live [n2c] in Indiana. [n3] And there are [n3b] 120 in Ireland. Grizzly's doctors give them second opinions [vd] by video, and they [eu] pay in euros. [l1] All of them are patients of a U.S. hospital, so [l1b] HIPAA covers [l1c] all of the records. [l2] The ones in Ireland are in Europe, too, and Grizzly went there to find them. So for those [l2d] 120, there's also the [l2c] GDPR. [n4] Then there are the cards. [l3] Grizzly signed a contract to take cards, so it has to follow [l3b] PCI DSS. [st] That's [ti2] [ti3] three sets of rules, [st1] and each one has its own idea of [st2] who should hear about it.

## The short one (gdpr)

```screen
# The GDPR gives you __@ti1 72 hours__
blocks pace=0.04 72 ;; Monday, March 1 | Thursday, March 4
- @b1 green 72
list plain
- @b1+0.3 72 __@b1b hours__, and not __@b1c=yellow working days__
- @b1d It ends on Thursday, __@b1e* at 10:00 a.m.__
--- @wh
# What __@ti2 starts the clock__?
[left 38]
image discovery-day 1:1 w=480
[right]
list plain
- @wa It is __@wb=yellow not__ when the attack began
big @wc It is when you __@wd* become aware__ of it
--- @b2
# Who has to be told, __@ti3 under the GDPR__?
buckets h=200
- @b2+0.3 ![government] The supervisory authority
  - @dp In Ireland: __@dp2 Data Protection Commission__
  - @sk Skip it only if __@sk2=yellow a risk is unlikely__
- @b3 ![envelope] The patients
  - @b3+0.5 When the risk to them __@hi is high__
  - @ud __@ud2* Without undue delay__
--- @we
# What if you __@ti4 don't know it all__ yet?
[left 38]
image moon 1:1 w=460
[right]
list plain
- @we+0.3 It's __@we2 Wednesday night__, and you're still looking
- @t1 Tell the authority __@t2* what you know__
- @t3 Send __@t4* the rest__ when you've got it
- @t5 __@t6=yellow Don't wait__ until you've got it all
--- @rp
# What goes __@ti5 in the report__?
list numbers
- @r1 __@r1+0.2 What happened__ ;; @r1b And about __@r1c how many__ people and records
- @r2 __@r2+0.2 Who to contact__ ;; @r2b Such as the __@r2c data protection officer__
- @r3 __@r3+0.2 What it may lead to__ ;; @r3b For __@r3c the people__ in the records
- @r4 __@r4+0.2 What you're doing__ ;; @r4b To __@r4c fix it__
text @r5 Write down __@r5b* every breach__, even one that you don't report
```

The GDPR's is the short one. You have [ti1] 72 hours. [b1] That's [b1b] hours, and not [b1c] working days, [b1d] so it's [b1e] Thursday, March 4, at 10 in the morning. [wh] What [ti2] starts it? [wa] It [wb] isn't when the attack began. [wc] It's when you [wd] become aware of it. And who has to be told? [b2] [ti3] The supervisory authority. [dp] In Ireland, that's [dp2] the Data Protection Commission. [sk] You could skip that only if the breach is [sk2] unlikely to be a risk to anybody, and these are health records. [b3] When the risk to people [hi] is high, you have to tell them as well, [ud] [ud2] without undue delay. [we] But what if it's [we2] Wednesday night, and you still [ti4] don't know how they got in? [t1] You tell the authority [t2] what you know, [t3] and you send [t4] the rest when you've got it. The law lets you do it in pieces. [t5] It [t6] doesn't let you wait until you've got them all. [pause 0.8] So [rp] what goes [ti5] in the report? [r1] You say what happened, [r1b] and about [r1c] how many people and records are in it. [r2] You say who to contact, [r2b] such as [r2c] your data protection officer. [r3] You say what it may lead to, [r3b] for [r3c] the people in those records. [r4] And you say what you're doing [r4b] to [r4c] fix it, and to limit the harm. [r5] Some breaches don't have to be reported. But you write down [r5b] every one, because the authority can ask to see that list.

## The long one (hipaa)

```screen
# HIPAA gives you __@ti1 60 days__, at the most
timeline 0..60 pad=150
- @p1 span green 0..60 60 days
- @p1+0.3 0 __@p0 March 1__ ;; You discover the breach
- @te 10 ^ __@te2 Day 10__ ;; If you're ready, // send the letters
- @p1b 60 __@p1c* April 30__ ;; The last day
text @wu Each patient hears __@wu2* without unreasonable delay__. 60 days is __@ou the outside limit__.
--- @p2
# Then tell __@ti2 the government__
[left 38]
image government 1:1 w=480
[right]
big @hh HHS is the Department of // __@hh2 Health and Human Services__
list plain
- @fh This breach has __@fh2 500 people or more__
- @p2b So HHS hears __@p2c* at the same time__ as the patients
--- @p3
# Then count again, __@ti3 one state at a time__
[left 34]
image megaphone 1:1 w=420
[right]
table The state | Patients | Tell the news?
- @il __@il+0.2 Illinois__ | ((@il2=black 2,100)) | @p3b __@p3c* Yes__
- @p4 __@p4+0.2 Indiana__ | ((@in2=black 380)) | @p4b __@p4c=yellow* No__
text @mr The rule: __@mr2 more than 500 people__ in one state
--- @xa
# What if it's __@ti4 exactly 500 people__?
table Who hears | The rule | Exactly 500
- @xg __@xg+0.2 The government__ | @xg+0.4 __@xg2* 500 or more__ | @xy Yes
- @xn __@xn+0.2 The news__ | @xn+0.4 __@xn2* More than 500__, in one state | @xz __@xz+0.3=yellow No__
```

HIPAA's is longer. [ti1] [p1] You have to tell each patient, [wu] [wu2] without unreasonable delay, and no later than 60 days after you [p0] discover the breach. [p1b] That's [p1c] Friday, April 30. Is 60 days what you're aiming for? No. That's [ou] the outside limit. [te] If you've got everything that you need on [te2] day 10, you send the letters on day 10. [p2] [ti2] [hh] Then there's the [hh2] Department of Health and Human Services, or HHS. [fh] This breach has [fh2] 500 people in it, or more, [p2b] so HHS hears [p2c] at the same time as the patients. [p3] And then you count again, [ti3] one state at a time. [mr] If it's [mr2] more than 500 people in one state, you have to tell the news there. [il] Illinois has [il2] 2,100, [p3b] so [p3c] yes. [p4] Indiana has [in2] 380. [p4b] So those patients get their letters, [p4c] but nobody has to call the newspaper. [pause 0.8] Those two rules [xa] aren't quite the same. [xg] For the government, it's [xg2] 500 or more. [xn] For the news, it's [xn2] more than 500, and all in one state. So with [ti4] exactly 500 patients, [xy] you'd tell the government right away, [xz] and you wouldn't have to tell the news.

## If it were smaller (small)

```screen
# What if it were __@ti1 only 200 patients__?
table Who hears | 500 or more | Fewer than 500
- @s1 __@s1+0.2 The patients__ | @s1b __@s1c Within 60 days__ | @s3 __@s3b* Within 60 days__
- @s2 __@s2+0.2 HHS__ | @s2b __@s2c At the same time__ | @s5 __@s5b* Within 60 days after // the calendar year ends__
text @s4 The records are __@s4b theirs__. HHS only wants __@s4c a list__.
--- @nb
# What does __@ti2 the number 500__ change?
[left 38]
image logbook 1:1 w=480
[right]
list plain
- @nb1 __@nb2* When you tell the government__: yes
- @nb3 __@nb4=yellow* When you tell the patient__: no
--- @s6
# It's all for records that __@ti3 somebody could read__
[left 38]
image padlock 1:1 w=460
[right]
list plain
- @e1 The records are __@e1b encrypted__
- @e2 And __@e2b nobody got the key__
big @e3 Then HIPAA asks for // __@e3b* no notice at all__
```

What if it had been [ti1] only 200 patients? We've done the big one. [s1] The patients [s1b] [s1c] within 60 days, [s2] and HHS [s2b] [s2c] at the same time. For a small one, [s3] nothing changes for the patients. It's still [s3b] 60 days, because [s4] it's [s4b] their record, and it doesn't matter how many others there were. But HHS doesn't want a call about each small one. You keep [s4c] a list, [s5] and you send it [s5b] within 60 days after the end of the calendar year. [nb] So [ti2] the number 500 [nb1] changes [nb2] when you tell the government. [nb3] It doesn't change [nb4] when you tell the patient. [s6] And all of this is for records that [ti3] somebody could read. [e1] If they're [e1b] encrypted, [e2] and [e2b] nobody got the key, [e3] HIPAA [e3b] doesn't ask you to tell anybody.

## The one with no date (cards)

```screen
# PCI DSS sets __@ti1=yellow no deadline__
[left 38]
image card 1:1 w=460
[right]
list plain
- @c1 None for telling __@c1b the people with the cards__
- @c1c It is __@c1d=yellow not a law__
- @c1e It is a deal between // Grizzly Health and __@c1f its bank__
--- @c2
# It wants __@ti2 a response plan__
[left 38]
image plan-on-the-table 1:1 w=480
[right]
big @c2b Made __@c2c before any of this__
list plain
- @c2d Tell __@c2e* the card brands__
- @c2f Tell __@c2g* the bank__ that handles its card payments
- @c2h __@c2i As fast as its plan says__, and its contract
--- @c3
# The bank will have __@ti3 a question__
[left 38]
image code-screen 1:1 w=480
[right]
list plain
- @c3b PCI DSS: manage what runs // on __@c3c your payment page__
big @c3d So how did // __@c3e somebody else's script__ get there?
```

And the cards? [ti1] PCI DSS doesn't set any deadline [c1] for telling [c1b] the people whose cards they were. [c1c] It [c1d] isn't a law, [c1e] and it's between Grizzly and [c1f] its bank. [c2] What it wants is [ti2] a plan, [c2b] made [c2c] before any of this, [c2d] that includes telling [c2e] the card brands, [c2f] and [c2g] the bank that handles Grizzly's card payments. So on Monday, Grizzly opens the plan, and it calls the bank. [c2h] How fast? [c2i] As fast as its plan says, and its contract. [c3] And the bank will have [ti3] a question. [c3b] PCI DSS says that you have to manage what runs on [c3c] your payment page. [c3d] So how did [c3e] somebody else's script get there?

## All three at once (three)

```screen
# They start together, and __@ti1* only one ends this week__
svg h=520
<text data-at="all" x="380" y="34" class="ax">They start on Monday, March 1, at 10:00 a.m.</text>
<g data-at="z1" data-fx="fade"><text x="0" y="114" font-weight="500">GDPR</text><text x="0" y="160" class="ax">72 hours</text><bar x="380" y="76" width="59" lines="6" class="green" /><text x="478" y="128" hl="z1b*">Thursday, March 4</text></g>
<g data-at="z2" data-fx="fade"><text x="0" y="284" font-weight="500">HIPAA</text><text x="0" y="330" class="ax">60 days</text><bar x="380" y="246" width="1180" class="gray" /><text x="1560" y="376" text-anchor="end" hl="z2b">Friday, April 30</text></g>
<g data-at="z3" data-fx="fade"><text x="0" y="460" font-weight="500">PCI DSS</text><text x="380" y="460" hl="z3b">No number of days</text></g>
--- @wc
# Which call do you make __@ti2 first__?
[left 38]
image phonecall 1:1 w=460
[right]
big @w1 "We've got __@w1b 60 days__"
list plain
- @w2 That is __@w2b=yellow the wrong clock__
- @w3 Ireland's authority is due __@w3b* on Thursday__
```

So here they are, all on the same scale. [all] They all start on Monday, at 10. [z1] The GDPR's clock is this long. It's done [z1b] on Thursday. [z2] HIPAA's is [z2b] this long. [z3] And PCI DSS [z3b] doesn't give you a number. [ti1] [wc] So on Monday, which call do you make [ti2] first? [w1] If somebody in the room says, we've got [w1b] 60 days, [w2] they're thinking of [w2b] the wrong clock. [pause 0.8] [w3] The authority in Ireland has to hear [w3b] by Thursday, and that's the one to work on first.

## When somebody else finds it (vendor)

```screen
# What if __@ti1 a vendor__ sees it first?
[left 38]
image cloud-hosts-duties 1:1 w=480
[right]
big @v1 Ursa Cloud __@v1b runs the website__
list plain
- @v2 It doesn't write to __@v2b=yellow the patients__
- @v3 It tells __@v3b* Grizzly Health__
- @v4 Then Grizzly Health tells __@v4b everybody else__
--- @u0
# How long does __@ti2 the vendor__ have?
table The rules | What they call Ursa Cloud | It tells Grizzly Health
- @u1 GDPR | @u1b __@u1b+0.2 A processor__ | @u1c __@u1d* Without undue delay__
- @u2 HIPAA | @u2b __@u2b+0.2 A business associate__ | @u2c Without unreasonable delay, // __@u2d* within 60 days__
--- @po
# The police can ask you __@ti3 to wait__
buckets h=200
- @po+0.3 ![letter] They __@po1 put it in writing__
  - @po2 HIPAA lets you wait for // __@po3* as long as the letter says__
- @po4 ![phone-return] They __@po5 only tell you__
  - @po6 You wait __@po7* 30 days__, at the most
```

Now say that [ti1] a vendor sees it first. Another company, [v1] Ursa Cloud, [v1b] runs the hospital's website, and its people notice the stranger. [v2] Ursa doesn't write to [v2b] the patients. [v3] It tells [v3b] Grizzly, [v4] and Grizzly tells [v4b] everybody else. [u0] So how long does [ti2] the vendor have? [u1] The GDPR [u1b] calls it a processor, [u1c] and says to tell Grizzly [u1d] without undue delay. [u2] HIPAA [u2b] calls it a business associate. [u2c] It can't delay without a good reason, and it has [u2d] 60 days at the most. [po] And is there anything that lets you [ti3] wait? Yes. The police may say that a notice would hurt their investigation. [po1] If they put that in writing, [po2] HIPAA lets you wait [po3] for as long as the letter says. [po4] If they [po5] only tell you, [po6] you can wait [po7] 30 days at the most.

## A week earlier (earlier)

```screen
# What if somebody __@ti1 already knew__?
[left 38]
image polar-clerk 1:1 w=460
[right]
list plain
- @e1 __@e1b February 22__: a billing clerk sees // __@e1c a stranger__ in the records
- @e1d She tells __@e1e her manager__
- @e2 The manager is __@e2b=yellow on vacation__
- @e3 __@e3b March 1__: the privacy office finds out
--- @q5
# When does __@ti2 HIPAA's clock__ start?
cards h=260
- @q6 ![calendar] February 22 ;; __@q6b The clerk__ knew
- @q7 ![phonecall] March 1 ;; __@q7b The privacy office__ knew
--- @done
# The hospital knew when __@ti3* the clerk knew__
timeline 0..67 pad=240
- @f1 0 Feb 22 ;; __@f1b The clerk knows__
- @f2 7 ^ March 1 ;; __@f2b The privacy office knows__
- @f3 60 __@f3b* April 23__ ;; The real last day
- @f4 67 ^ April 30 ;; __@f4b=yellow Seven days too late__
- @f1 span green 0..60 60 days
text @wk HIPAA counts __@wk1 anybody who works there__, but not __@wk2=yellow the one who did it__
--- @rd
# No extra time for __@ti4=yellow not looking__
[left 38]
image covered-eyes 1:1 w=480
[right]
list plain
- @rd1 It counts from when you __@rd2 would have known__, // with reasonable diligence
- @rd3 Not "When did the __@rd4=yellow privacy office__ hear?"
big @rd5 Ask __@rd6* who saw it first__
```

Now change one thing. [ti1] Say that a week before, [e1] on [e1b] February 22, a clerk in the billing office noticed [e1c] a stranger opening patients' records. [e1d] She told [e1e] her manager. [e2] And her manager was [e2b] on vacation. [e3] So the privacy office didn't hear about it until [e3b] March 1. [q5] When does [ti2] HIPAA's clock start? [q6] Is it when [q6b] the clerk knew, [q7] or when [q7b] the privacy office knew? [pause 1.5] [done] [f1] It started on [f1b] February 22. HIPAA says that the hospital knows whatever [wk] [wk1] anybody who works there knows. The only person who doesn't count is [wk2] the one who did it. [ti3] [f3] So the 60 days run out on [f3b] April 23. [f2] The privacy office [f2b] thinks that it has until [f4] April 30, [f4b] and that's a week too late. [rd] [rd1] It also counts from the day that you [rd2] would've known, with reasonable diligence. So nobody gets extra time for [ti4] not looking. [rd3] If you're auditing this, don't ask when it got to [rd4] the privacy office. [rd5] Ask [rd6] who saw it first.

## Three clocks (recap)

```screen
# __@ti1 What starts it__, and who hears
table  | It starts when | The authority | The people
- @r1 __@r1+0.2 GDPR__ | @r1c You're aware | @r1b __@r1b2* 72 hours__ | @r1d __@r1e Without undue delay__
- @r2 __@r2+0.2 HIPAA__ | @r2c Anybody there knew | @r2d HHS: same time, // __@r2e if 500 or more__ | @r2b __@r2b2* 60 days, at the most__
- @r3 __@r3+0.2 PCI DSS__ | @r3b __@r3b2* Your plan__ says so | @r3+0.5 Card brands, bank | @r3+0.5 No deadline
text @r4 State laws and __@r4b your insurer__ have deadlines, too. Learn __@r5* the GDPR and HIPAA__.
```

So here are [ti1] all three. [r1] For the GDPR, it's [r1b] [r1b2] 72 hours from [r1c] when you're aware, and it's the authority that you tell. [r1d] People hear [r1e] without undue delay, if the risk to them is high. [r2] For HIPAA, it's [r2b] [r2b2] 60 days at the most, from when [r2c] anybody there knew or should have known. [r2d] HHS hears at the same time, if it's [r2e] 500 or more. [r3] And for PCI DSS, it's whatever [r3b] [r3b2] your plan says. [r4] There are others, like state laws, [r4b] and your insurer. But the two that the exam's references cover are [r5] the GDPR and HIPAA, so learn those dates.

## Where to go next (outro)

[links] So when somebody says, we've got 60 days, ask who for, and since when. [next] In the next video, there's an attack in the middle of the night, and a plan that says what to do about it. We'll put the plan's hours next to the real ones.
