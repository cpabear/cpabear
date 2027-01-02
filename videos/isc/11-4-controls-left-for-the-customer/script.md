---
number: 11.4
title: The controls that are left for you
subtitle: What a SOC report expects its reader to do
bear: member
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## The bookkeeper who left in March (hook)

```screen
# A SOC report has __@lis a list for its reader__
[left 38]
image user-auditor-reads-report 1:1 w=460
[right]
big @nam Complementary // user entity controls ;; __@cue1* CUECs__, for short
note @ue User entity ;; __@ue1 The customer__, who reads the report
text @noc If the customer skips them, // __@noc1=yellow the controls in the report aren't enough__
--- @sgn
# Illini Entertainment's bookkeeper __@quit left in March__
[left 54]
doc Sign-ins ;; Polar Ledger, __@may May 4__
- @l1 User | __@l1b The bookkeeper__
- @l2 Password | __@l2b Correct__
- @l3 Code from their phone | __@l3b Correct__
- @l4 Changed | __@l4b=yellow* A bank account__
[right]
image left-but-still-has-keys 1:1 w=400
--- @img
# So __@whs whose fault__ is it?
[left 38]
image stolen-badge 1:1 w=460
[right]
note @cln Polar Inc.'s SOC 2 report ;; __@cln1 A clean opinion__
text @f1 Did its __@f1b controls fail__?
text @f2 Did the auditors __@f2b miss something__?
```

Nearly every {SOC|sock} report has [lis] a list of things that its reader has to do. [nam] They're called complementary user entity controls, [cue1] or CUECs. [ue] The user entity is [ue1] the customer, the one who reads the report. [noc] And if the customer skips them, [noc1] the controls in the report aren't enough. [pause 0.8] [sgn] Illini Entertainment keeps its books in Polar's software. Its bookkeeper [quit] quit in March. And [may] in May, somebody signs in to Illini's books. [l1] [l1b] It's the bookkeeper. [l2] [l2b] The password's right. [l3] The code from their phone [l3b] is right, too. [l4] And they change [l4b] the bank account that one of Illini's vendors gets paid at. [img] Now, [cln] Polar has a {SOC 2|sock two} report with [cln1] a clean opinion, and the way that people read it, only the right people get in. [f1] So did Polar's [f1b] controls fail? [f2] Did the auditors [f2b] miss something? [whs] [title] In this video, we'll [wall] build the wall round those books one row at a time, and [short] see which bricks were never Polar's to lay.

## Three companies, one wall (wall)

```screen
# Three companies __@ti1 build one wall__
svg h=580
<path data-at="ln" data-fx="draw" d="M0 72H1560" pathLength="1000" stroke-dasharray="1000" stroke="var(--green)" stroke-width="5" />
<g data-at="ln"><text x="0" y="44" font-weight="500">The promise: only the right people open your books</text></g>
<g data-at="il2" data-fx="fade"><rect x="0" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="176" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="352" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="528" y="96" width="170" height="70" rx="4" fill="var(--marker)" /></g>
<g data-at="il" data-fx="fade"><rect x="0" y="172" width="82" height="70" rx="4" fill="var(--marker)" /><rect x="88" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="264" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="440" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="616" y="172" width="84" height="70" rx="4" fill="var(--marker)" /></g>
<g data-at="po+0.15" data-fx="fade"><rect x="0" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="176" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="352" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="528" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /></g>
<g data-at="po" data-fx="fade"><rect x="0" y="324" width="82" height="70" rx="4" fill="var(--ahead)" /><rect x="88" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="264" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="440" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="616" y="324" width="84" height="70" rx="4" fill="var(--ahead)" /></g>
<g data-at="kf+0.15" data-fx="fade"><rect x="0" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="176" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="352" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="528" y="400" width="170" height="70" rx="4" fill="var(--building)" /></g>
<g data-at="kf" data-fx="fade"><rect x="0" y="476" width="82" height="70" rx="4" fill="var(--building)" /><rect x="88" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="264" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="440" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="616" y="476" width="84" height="70" rx="4" fill="var(--building)" /></g>
<g data-at="il"><text x="780" y="156" font-weight="500" hl="il">Illini Entertainment</text><text x="780" y="202" class="ax" hl="il2">Gives out logins, and takes them away</text></g>
<g data-at="po"><text x="780" y="308" font-weight="500" hl="po">Polar Inc.</text><text x="780" y="354" class="ax" hl="po2">Checks each password, and each code</text></g>
<g data-at="kf"><text x="780" y="460" font-weight="500" hl="kf">Kingfisher Industries</text><text x="780" y="506" class="ax" hl="kf2">Keeps strangers away from the servers</text></g>
--- @was
# The cloud __@was0 has the same split__
[left 38]
image landlord-and-tenant-locks 1:1 w=460
[right]
note @was1 The cloud company ;; __@was1+0.3 Does its part__
note @was2 The customer ;; __@was2+0.3 Does the rest__
text @wri Here it is __@wri1 written into a report__, // and __@wri2* you examine it__
```

[ln] Here's the promise, up at the top: [ti1] only the right people can open your books. The wall has to reach that line. [kf] The bottom rows belong to Kingfisher, which runs the data centers. [kf2] It keeps strangers away from the servers. [po] The middle rows are Polar's. [po2] The software checks every password, and every code. [il] And the top rows are Illini's. It decides who gets a login, [il2] and it takes the login away when somebody leaves. [was] You may have [was0] seen this split before, [was1] between a cloud company [was2] and its customer. [wri] Here, it's [wri1] written into a report, and [wri2] you're the one examining it.

## Take the top row off (short)

```screen
# What can Polar Inc. __@look check at the sign-in__?
[left 62]
table What it can ask | The answer
- @c1 Is the password right? | __@c1b Yes__
- @c2 Is the code right? | __@c2b Yes__
- @c3 Do they still work there? | @c3a __@c3a=yellow* It can't know__
[right]
image key-not-handed-over 1:1 w=340
text @cus Polar Inc. has // __@cus1 1,850 customers__
--- @gap
# Without the customer's rows, __@sh1* it falls short__
[left 54]
svg h=580 w=800
<path d="M0 72H780" stroke="var(--green)" stroke-width="5" />
<text x="0" y="44" font-weight="500">The promise</text>
<rect x="0" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="176" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="352" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="528" y="248" width="170" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="324" width="82" height="70" rx="4" fill="var(--ahead)" /><rect x="88" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="264" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="440" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="616" y="324" width="84" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="176" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="352" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="528" y="400" width="170" height="70" rx="4" fill="var(--building)" />
<rect x="0" y="476" width="82" height="70" rx="4" fill="var(--building)" /><rect x="88" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="264" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="440" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="616" y="476" width="84" height="70" rx="4" fill="var(--building)" />
<g><text x="0" y="176" hl="gap">Illini Entertainment never</text><text x="0" y="222" hl="gap">took the login away</text></g>
<path data-at="sh" data-fx="fade" d="M740 82V238M722 82H758M722 238H758" fill="none" stroke="var(--text)" stroke-width="3" />
[right]
note @gp Whose gap is it? ;; __@gp1* Illini Entertainment's__
note @gp2 Does Polar Inc.'s report cover it? ;; __@gp3=yellow No__
note @aud Who tests for it? ;; __@aud1 Illini Entertainment's own auditor__
```

So [look] look at that night in May. [c1] Was the password right? [c1b] Yes. [c2] Was the code right? [c2b] Yes. Polar's rows held. [c3] But there's one thing that Polar can't check. Does this person still work at Illini? [cus] Polar has [cus1] 1,850 customers, and [c3a] it has no way to know who quit at which one. [gap] Only Illini knows, and Illini never took the login away. [sh] So [sh1] the wall's too short, and it's too short at Illini. It doesn't touch any other customer's wall. [gp] The gap is [gp1] Illini's. It isn't Polar's, [gp2] and Polar's report [gp3] doesn't cover it. [aud] If you were [aud1] Illini's own auditor, you'd go and test for it there, the way we did in AUD.

## Three kinds of bricks (names)

```screen
# Each set of bricks __@ti1 has a name__
svg h=580
<path d="M0 72H1560" stroke="var(--green)" stroke-width="5" />
<text x="0" y="44" font-weight="500">The promise</text>
<rect x="0" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="176" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="352" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="528" y="96" width="170" height="70" rx="4" fill="var(--marker)" />
<rect x="0" y="172" width="82" height="70" rx="4" fill="var(--marker)" /><rect x="88" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="264" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="440" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="616" y="172" width="84" height="70" rx="4" fill="var(--marker)" />
<rect x="0" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="176" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="352" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="528" y="248" width="170" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="324" width="82" height="70" rx="4" fill="var(--ahead)" /><rect x="88" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="264" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="440" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="616" y="324" width="84" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="176" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="352" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="528" y="400" width="170" height="70" rx="4" fill="var(--building)" />
<rect x="0" y="476" width="82" height="70" rx="4" fill="var(--building)" /><rect x="88" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="264" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="440" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="616" y="476" width="84" height="70" rx="4" fill="var(--building)" />
<g data-at="cu"><text x="780" y="156" font-weight="500" hl="cu">Complementary user entity controls</text><text x="780" y="202" class="ax" hl="cu2">CUECs: what the customer does</text></g>
<path data-at="asm!" data-fx="draw" d="M712 98C736 98 742 110 742 134V146C742 162 748 169 760 169C748 169 742 176 742 192V204C742 228 736 240 712 240" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="5" />
<g data-at="ow"><text x="780" y="308" font-weight="500" hl="ow">Polar Inc.'s own controls</text><text x="780" y="354" class="ax" hl="ow2">You test these</text></g>
<g data-at="cs"><text x="780" y="440" font-weight="500" hl="cs1">Complementary subservice organization</text><text x="780" y="486" font-weight="500" hl="cs1">controls</text><text data-at="cs2" x="780" y="532" class="ax" hl="cs2">CSOCs: listed, and not tested</text></g>
--- @lst
# Management __@lst0* lists them__, and you don't test them
[left 38]
image many-clients-one-provider 1:1 w=460
[right]
big @hap They happen at __@hap1 1,850 other companies__
text @hir You __@hir1=yellow weren't hired__ by any of those
```

The exam has [ti1] a name for each set. [ow] The middle rows are Polar's own controls. [ow2] You test those. [cs] The bottom rows are the ones from last time, [cs1] the complementary subservice organization controls. Kingfisher's carved out, so [cs2] they're listed, and you don't test them. [cu] And the top rows are complementary user entity controls. The user entity [cu2] is the customer. Polar's management [asm] designed its system on the assumption that customers would do these. [lst] So management works out what they are, [lst0] and lists them. You don't test them. [hap] They happen at [hap1] 1,850 other companies, and [hir] you [hir1] weren't hired by any of those.

## You still check the list (check)

```screen
# You don't test these, but __@lk* you check the list__
[left 56]
doc A new control at Polar Inc.
- @n1 Each month, __@n1b every customer gets a list__ of the people who can open its books
- @n2 (label) What does it assume?
- @n3 __@n3b* Somebody at the customer reads it__
[right]
image mailbox 1:1 w=340
text @nob If nobody reads it, // it is __@nob1=yellow only an email__
--- @ask
# Is the list __@cm complete__?
[left 38]
image checklist 1:1 w=460
[right]
note @m1 "Customers read the monthly list" ;; @m2 __@m2b=yellow Missing__, so __@m2c management adds it__
text @m3 What you ask about the list:
list ticks
- @a1 Is it __@a1b complete__?
- @a2 Is it __@a2b accurate__?
- @a3 Does each one __@a3b belong there__?
--- @wrg
# Here is one that __@wrg1=yellow* doesn't belong__
[left 54]
doc What customers have to do
- @z1 Remove people who leave | __@z1b* Belongs__
- @z2 Watch Polar Inc.'s servers for break-ins | @z3 __@z3b=yellow* Doesn't__
[right]
image night-watch 1:1 w=340
text @z4 It is __@z4b Polar Inc.'s own job__
```

So does that mean that you just skip them? No. You don't test the controls, but [lk] you do look hard at the list. [n1] Say that Polar starts a new control. Every month, [n1b] each customer gets a list of the people who can open its books. That sounds good. [n2] But what does it assume? [n3] That [n3b] somebody at the customer reads it. [nob] If nobody does, [nob1] it's only an email. [ask] [m1] So is that on the list of things customers have to do? [m2] If it isn't, [m2b] the list [cm] isn't complete, and [m2c] you ask management to add it. [m3] That's your part here: [a1] [a1b] is the list complete, [a2] [a2b] is it accurate, and [a3] [a3b] does it belong there? [pause 0.8] [wrg] Here's an example of one [wrg1] that doesn't. [z1] The list tells customers to remove people who leave, [z1b] and that's fine. [z2] But then it tells them to watch Polar's servers for break-ins. [z3] [z3b] They can't do that. [z4] It's [z4b] Polar's own job, and a company can't hand its own job to the customer by writing it on a list.

## Three places in one report (places)

```screen
# The report says it __@ti1 three times__
[left 62]
doc Polar Inc.'s SOC 2 report
- @p1 (label) Management's description
- @p1 __@p1b Customers remove people who leave__
- @p2 (label) Your report: scope
- @p2 __@p2b We did not evaluate customers' controls__
- @p3 (label) Your report: opinion
- @p3 Controls operated effectively __@iff* if customers applied theirs__
[right]
image report 1:1 w=340
--- @cl
# That "if" __@cl0* doesn't spoil the opinion__
[left 38]
image signs-report 1:1 w=460
[right]
note @cl1 Is it a qualified opinion? ;; __@cl2=yellow No__
text @cl3 Nearly __@cl4 every SOC report__ has these
text @wh It is __@wh1 a message to the reader__: // __@wh2* "Who does this here?"__
--- @map
# So the customer __@map1 answers each line__
table The list says | Who does it here? | How do we know?
- @q1 Remove people who leave | __@q1b The office manager__ | __@q1c The same day, on a form__
- @q2 Read the monthly list | __@q2b The owner__ | __@q2c Signed every month__
- @q3 Keep laptops updated | __@q3b=yellow Nobody__ | __@q3c=yellow A gap to fix__
```

If you open Polar's report, you'll find them in [ti1] three places. [p1] Management [p1b] lists them in the description. [p2] Your own report says that [p2b] you didn't evaluate them. [p3] And then there's the opinion itself. The controls operated effectively, [iff] if customers applied theirs. That "if" does a lot of work. [cl] [cl1] Does it make this a qualified opinion? [cl2] No. [cl3] Nearly [cl4] every {SOC|sock} report has controls like these, and [cl0] a list of them isn't a problem. [wh] It's [wh1] a message to the reader. Somebody at Illini should have read that page, and asked, [wh2] "Who does this here?" [pause 0.8] [map] So what should Illini do with the list? [map1] Take it one line at a time. [q1] Remove the people who leave: [q1b] the office manager does it, [q1c] the same day, and there's a form that shows it. [q2] Read the monthly list: [q2b] the owner does, [q2c] and signs it. [q3] Keep the laptops updated: [q3b] nobody does that. [q3c] So now they know about a gap, before anybody gets in through it.

## Not everything a customer does (duty)

```screen
# __@ti1 Not every duty__ belongs on that list
cards h=230
- @d1 ![invoice] Pay the bill ;; __@d1b In the contract__
- @d2 ![invoice-keying-clerk] Type in the right numbers ;; A customer's // __@d2b responsibility__
- @d3 ![left-but-still-has-keys] Remove people who leave ;; __@d3c The sign-in // depends on it__
text @lean Polar Inc.'s controls __@lean1=yellow don't lean on__ the first two
--- @tst
# Does the wall __@tst1 fall short without it__?
buckets h=230
- @yes ![your-half-of-the-lock] Yes ;; __@d3b* It's a CUEC__
  - @yes1 Remove people who leave
- @non ![invoice] No ;; __@non1* Only a responsibility__
  - @non2 Pay the bill
  - @non3 Type in the right numbers
```

Now, [ti1] don't put everything on that list. Customers have to do lots of things. [d1] They pay the bill. That's [d1b] in the contract, and it has nothing to do with controls. [d2] They type in the right numbers. That's [d2b] a responsibility, and they're usually told about it in the contract or the manual. But Polar's controls [lean] [lean1] don't lean on it. [d3] They remove people who leave. That one's different, because [d3c] Polar's sign-in only keeps out the wrong people if somebody tells it who they are. [tst] So ask whether [tst1] the wall falls short without it. [yes] If it does, [d3b] it's a {CUEC|C U E C}. [yes1] [pause 0.8] [non] If it doesn't, [non1] it's only a responsibility, [non2] like paying the bill [non3] or typing in the right numbers.

## The company is a customer, too (chain)

```screen
# Polar Inc. __@ti1 has a list to read, too__
[left 54]
doc Kingfisher Industries ;; Its SOC 2: what customers have to do
- @k1 __@k1b Tell us__ when somebody may no longer enter the building
text @k2 That is __@k2a Polar Inc.'s job__
[right]
image badge-at-every-door 1:1 w=340
text @eng If not, the guard // __@eng1=yellow still opens the door__
text @k2c So you __@k2b* test it__
--- @k3
# It works the same way __@k3b one step down__
table Whose report | Who is the customer? | Do you test it?
- Kingfisher Industries' | __@j1 Polar Inc.__ | __@j2* Yes__
- @j3 Polar Inc.'s | __@j3b Illini Entertainment__ | @k4 __@k4b=yellow* No__
```

There's one more list, and people forget about it. Kingfisher has its own {SOC 2|sock two} report, and in that one, [ti1] Polar is the customer. [k1] So Kingfisher's report has a line for Polar. [k1b] Tell us when somebody may no longer enter the building. [k2] That's [k2a] Polar's job now. [eng] If an engineer leaves Polar, and nobody tells Kingfisher, the guard [eng1] will still open the door. And since [k2c] it's Polar's control, [k2b] you do test it. [k3] It works the same way [k3b] one step down. [j1] [j2] [j3] Polar's report has a line for [j3b] Illini, [k4] and [k4b] that's where your testing stops.

## A list in a SOC 1 (payroll)

```screen
# A SOC 1 __@ti1 has a list, too__
[left 54]
doc Bear Co. ;; Its SOC 1: what customers have to do
- @b1 Every payday, __@b1b compare the payroll register__ with your own books
[right]
image pay-stubs 1:1 w=340
text @b2 Payroll register: // __@b2b who was paid, and how much__
--- @gz
# What if Grizzly Inc. __@gz1=yellow never does it__?
[left 38]
image ghost-employee-payroll 1:1 w=460
[right]
big @gh Somebody who left still gets paid, // __@gh1=yellow and nobody notices__
text @ga Its auditor __@ga1* goes and checks__ // that Grizzly Inc. compares them
text @gn If not, Bear Co.'s report // __@gn1 isn't enough by itself__
```

[ti1] A {SOC 1|sock one} has a list like this, too. Bear runs the payroll for Grizzly, [b1] and Bear's report says that every payday, customers [b1b] compare the payroll register with their own books. [b2] The register is the list of [b2b] who was paid, and how much. [gz] Now say that Grizzly [gz1] never does that. [gh] Then somebody who left last year can go on getting paid, and [gh1] nobody notices. [ga] So before Grizzly's auditor relies on Bear's report, the auditor [ga1] goes to Grizzly and checks that somebody does it. [gn] If nobody does, Bear's report [gn1] isn't enough by itself.

## Who lays each brick? (try)

```screen
# __@fou Four controls__ around one wall
cards h=230
- @t1 ![id-badge] The guard ;; __@t1b Checks badges__ // at the door
- @t2 ![access-list-review] Illini // Entertainment ;; __@t2b Goes over its users__ // every quarter
- @t3 ![padlock] Polar Inc. ;; __@t3b Locks an account__ // after five tries
- @t4 ![phonecall] Polar Inc. ;; __@t4b Tells its host__ // who has left
text @whi In Polar Inc.'s report, __@whi1 which ones do you test__?
--- @ans
# In Polar Inc.'s report, you test __@pol* what Polar Inc. does__
table The control | What it is | Do you test it?
- @a1 The guard checks badges | __@a1b CSOC__ | __@a1c=yellow No__
- @a2 The user list is reviewed | __@a2b CUEC__ | __@a2c=yellow No__
- @a3 Polar Inc. locks the account | __@a3b Its own__ | __@a3c* Yes__
- @a4 Polar Inc. __@trap=yellow tells its host__ | @a4b __@a4b Its own__ | @a4c __@a4c* Yes__
```

Here are [fou] four controls. [t1] Kingfisher's guard [t1b] checks every badge. [t2] Illini [t2b] goes over its list of users every quarter. [t3] Polar [t3b] locks an account after five wrong passwords. [t4] And Polar [t4b] tells Kingfisher who's left. [whi] You're writing Polar's report. [whi1] Which ones do you test? [pause 1.5] [ans] [a1] The guard works for Kingfisher, [a1b] so that's listed, [a1c] and not tested. [a2] The list of users is Illini's, so that's [a2b] a {CUEC|C U E C}, and [a2c] you don't test it, either. [a3] Locking the account is [a3b] Polar's, [a3c] so you do. [a4] And the last one's the trap. It [trap] shows up in Kingfisher's report as something for customers. But the customer is Polar, so in this report, [a4b] it's Polar's own control, [pol] and [a4c] you test it.

## The customer's list (recap)

```screen
# A CUEC is __@ti1 a control the customer has to do__
recap
- @r1 :users: Who does it | @r1b __@r1c* The customer__, called the user entity
- @r2 :list: Who lists it | @r2b __@r2c* Management__, in its description
- @r3 :search: What you do | @r3b You __@r3c* check the list__, not the controls
- @r4 :file-text: The opinion | @r4b Clean, with __@r4c* an "if" in it__
- @r5 :scale: The test | @r5b Does the promise __@r5c* fail without it__?
- @r6 :git-branch: One step up | @r6b The company is __@r6c* somebody's customer, too__
```

So a {CUEC|C U E C} is [ti1] a control that the customer has to do. [r1] The user entity [r1b] is [r1c] the customer. [r2] The company's own [r2b] [r2c] management lists these controls in its description. [r3] You don't test them, [r3b] but [r3c] you do check that the list is right. [r4] The opinion can be clean, [r4b] with [r4c] an "if" in it. [r5] To find one, ask whether [r5b] the promise [r5c] fails without it. [r6] And remember that the company [r6b] is [r6c] somebody's customer, too.

## Where to go next (outro)

[links] So the next time that somebody hands you a {SOC|sock} report, find the list that's meant for you. [next] In the next video, a company wants to hire us for one of these reports, and we'll find out if we're allowed to say yes.
