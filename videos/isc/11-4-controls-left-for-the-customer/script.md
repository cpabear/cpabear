---
number: 11.4
title: The controls that are left for you
subtitle: What a SOC report expects its reader to do
bear: member
question: MCQ-ISC-01137
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## The bookkeeper who left in March (hook)

```screen
# The bookkeeper left in March
[left 50]
doc Sign-ins ;; Polar Ledger, May 4
- @l1 User | Illini's bookkeeper
- @l2 Password | Correct
- @l3 Code from their phone | Correct
- @l4 (hl@l4) Changed | A bank account
[right]
image @img cloud-shared-layers 1:1 w=430
```

Illini Entertainment keeps its books in Polar's software. Its bookkeeper quit in March. And in May, somebody signs in to Illini's books. [l1] It's the bookkeeper. [l2] The password's right. [l3] The code from their phone is right, too. [l4] And they change the bank account that one of Illini's vendors gets paid at. [img] Now, Polar has a {SOC 2|sock two} report with a clean opinion, and the way that people read it, only the right people get in. So did Polar's controls fail? Did the auditors miss something? [title] In this video, we'll build the wall round those books one row at a time, and see which bricks were never Polar's to lay.

## Three companies, one wall (wall)

```screen
# Three companies build one wall
svg h=580
<path data-at="ln" data-fx="draw" d="M0 72H1680" pathLength="1000" stroke-dasharray="1000" stroke="var(--green)" stroke-width="5" />
<g data-at="ln"><text x="0" y="44" font-weight="500">The promise: only the right people open your books</text></g>
<g data-at="was"><text x="1680" y="44" class="ax" text-anchor="end">The same split as in 1.2</text></g>
<g data-at="il2" data-fx="fade"><rect x="0" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="176" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="352" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="528" y="96" width="170" height="70" rx="4" fill="var(--marker)" /></g>
<g data-at="il" data-fx="fade"><rect x="0" y="172" width="82" height="70" rx="4" fill="var(--marker)" /><rect x="88" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="264" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="440" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="616" y="172" width="84" height="70" rx="4" fill="var(--marker)" /></g>
<g data-at="po+0.15" data-fx="fade"><rect x="0" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="176" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="352" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="528" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /></g>
<g data-at="po+0.00" data-fx="fade"><rect x="0" y="324" width="82" height="70" rx="4" fill="var(--ahead)" /><rect x="88" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="264" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="440" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="616" y="324" width="84" height="70" rx="4" fill="var(--ahead)" /></g>
<g data-at="kf+0.15" data-fx="fade"><rect x="0" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="176" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="352" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="528" y="400" width="170" height="70" rx="4" fill="var(--building)" /></g>
<g data-at="kf+0.00" data-fx="fade"><rect x="0" y="476" width="82" height="70" rx="4" fill="var(--building)" /><rect x="88" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="264" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="440" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="616" y="476" width="84" height="70" rx="4" fill="var(--building)" /></g>
<g data-at="il"><text x="780" y="156" font-weight="500">Illini</text><text x="780" y="202" class="ax">Says who gets a login, and takes it away</text></g>
<g data-at="po"><text x="780" y="308" font-weight="500">Polar</text><text x="780" y="354" class="ax">Checks each password, and each code</text></g>
<g data-at="kf"><text x="780" y="460" font-weight="500">Kingfisher</text><text x="780" y="506" class="ax">Keeps strangers away from the servers</text></g>
```

[ln] Here's the promise, up at the top: only the right people can open your books. The wall has to reach that line. [kf] The bottom rows belong to Kingfisher, which runs the data centers. It keeps strangers away from the servers. [po] The middle rows are Polar's. The software checks every password, and every code. [il] And the top rows are Illini's. It decides who gets a login, [il2] and it takes the login away when somebody leaves. You've seen this split before. [was] In 1.2, we drew it between a cloud company and its customer. Here, it's written into a report, and you're the one examining it.

## Take the top row off (short)

```screen
# Without the customer's rows, it falls short
[left 50]
svg h=580
<path d="M0 72H780" stroke="var(--green)" stroke-width="5" />
<text x="0" y="44" font-weight="500">The promise</text>
<rect x="0" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="176" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="352" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="528" y="248" width="170" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="324" width="82" height="70" rx="4" fill="var(--ahead)" /><rect x="88" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="264" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="440" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="616" y="324" width="84" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="176" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="352" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="528" y="400" width="170" height="70" rx="4" fill="var(--building)" />
<rect x="0" y="476" width="82" height="70" rx="4" fill="var(--building)" /><rect x="88" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="264" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="440" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="616" y="476" width="84" height="70" rx="4" fill="var(--building)" />
<g data-at="gap"><text x="0" y="184" class="ax">Illini never took the login away</text></g>
<path data-at="sh" data-fx="fade" d="M740 82V238M722 82H758M722 238H758" fill="none" stroke="var(--text)" stroke-width="3" />
[right]
table Polar can ask |
- @c1 Is the password right? | Yes
- @c2 Is the code right? | Yes
- @c3 Do they still work there? | @c3a ==@c3a Only Illini knows==
note @aud Who tests for it? ;; Illini's own auditor
```

So look at that night in May. [c1] Was the password right? Yes. [c2] Was the code right? Yes. Polar's rows held. [c3] But there's one thing that Polar can't check. Does this person still work at Illini? [c3a] Polar has 1,850 customers, and it has no way to know who quit at which one. [gap] Only Illini knows, and Illini never took the login away. [sh] So the wall's too short, and it's too short at Illini. It doesn't touch any other customer's wall. The gap is Illini's. It isn't Polar's, and Polar's report doesn't cover it. [aud] If you were Illini's own auditor, you'd go and test for it there, the way we did in AUD.

## Three kinds of bricks (names)

```screen
# You test only the middle rows
svg h=580
<path d="M0 72H1680" stroke="var(--green)" stroke-width="5" />
<text x="0" y="44" font-weight="500">The promise</text>
<rect x="0" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="176" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="352" y="96" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="528" y="96" width="170" height="70" rx="4" fill="var(--marker)" />
<rect x="0" y="172" width="82" height="70" rx="4" fill="var(--marker)" /><rect x="88" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="264" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="440" y="172" width="170" height="70" rx="4" fill="var(--marker)" /><rect x="616" y="172" width="84" height="70" rx="4" fill="var(--marker)" />
<rect x="0" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="176" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="352" y="248" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="528" y="248" width="170" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="324" width="82" height="70" rx="4" fill="var(--ahead)" /><rect x="88" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="264" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="440" y="324" width="170" height="70" rx="4" fill="var(--ahead)" /><rect x="616" y="324" width="84" height="70" rx="4" fill="var(--ahead)" />
<rect x="0" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="176" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="352" y="400" width="170" height="70" rx="4" fill="var(--building)" /><rect x="528" y="400" width="170" height="70" rx="4" fill="var(--building)" />
<rect x="0" y="476" width="82" height="70" rx="4" fill="var(--building)" /><rect x="88" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="264" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="440" y="476" width="170" height="70" rx="4" fill="var(--building)" /><rect x="616" y="476" width="84" height="70" rx="4" fill="var(--building)" />
<g data-at="cu"><text x="780" y="156" font-weight="500">Complementary user entity controls</text></g><g data-at="lst"><text x="780" y="202" class="ax">CUECs: in the report, and not tested</text></g>
<g data-at="ow"><text x="780" y="308" font-weight="500">Polar's own controls</text><text x="780" y="354" class="ax">In the report, and tested</text></g>
<g data-at="cs"><text x="780" y="440" font-weight="500">Complementary subservice organization</text><text x="780" y="486" font-weight="500">controls</text><text x="780" y="532" class="ax">CSOCs: in the report, and not tested</text></g>
```

The exam has a name for each set. [ow] The middle rows are Polar's own controls. You test those. [cs] The bottom rows are the ones from last time, the complementary subservice organization controls. Kingfisher's carved out, so they're listed, and you don't test them. [cu] And the top rows are complementary user entity controls. The user entity is the customer. Polar's management designed its system on the assumption that customers would do these. [lst] So management works out what they are, and lists them. You don't test them. They happen at 1,850 other companies, and you weren't hired by any of those.

## You still check the list (check)

```screen
# You don't test these, but you do check the list
[left 50]
doc A new control at Polar
- @n1 Each month, every customer gets a list of the people who can open its books
- @n2 (label) What does it assume?
- @n3 (hl@n3) Somebody at the customer reads it
[right]
note @m1 Is that on the list? ;; @m2 No, so management adds it
note @m3 What you ask about the list ;; @m4 Is it complete, accurate, and relevant?
image four-envelopes 1:1 w=280
```

So does that mean that you just skip them? No. You don't test the controls, but you do look hard at the list. [n1] Say that Polar starts a new control. Every month, each customer gets a list of the people who can open its books. That sounds good. [n2] But what does it assume? [n3] That somebody at the customer reads it. If nobody does, it's only an email. [m1] So is that on the list of things customers have to do? [m2] If it isn't, the list isn't complete, and you ask management to add it. [m3] That's your part here: [m4] is the list complete, is it accurate, and does it belong there?

## Three places in one report (places)

```screen
# The report says it three times
[left 60]
doc Polar's SOC 2 report
- @p1 (label) Management's description
- @p1+0.4 Customers remove people who leave
- @p2 (label) Your report: scope
- @p2+0.4 We did not evaluate customers' controls
- @p3 (label) Your report: opinion
- @p3+0.4 Controls operated effectively ==@iff if customers applied theirs==
[right]
note @cl Still a clean opinion? ;; Yes, nearly every report has these
note @wh Who has to act? ;; The customer
image report 1:1 w=280
```

If you open Polar's report, you'll find them in three places. [p1] Management lists them in the description. [p2] Your own report says that you didn't evaluate them. [p3] And then there's the opinion itself. The controls operated effectively, [iff] if customers applied theirs. That "if" does a lot of work. [cl] Does it make this a qualified opinion? No. Nearly every {SOC|sock} report has controls like these, and a list of them isn't a problem. [wh] It's a message to the reader. Somebody at Illini should have read that page, and asked, "Who does this here?"

## Not everything a customer does (duty)

```screen
# Which one holds up the wall?
cards h=180
- @d1 ![soc-trust-boundary] :credit-card: Pay the bill ;; In the contract
- @d2 ![cloud-shared-layers] :keyboard: Type in the right numbers ;; A customer's responsibility
- @d3 ![audit] green :user-x: Remove people who leave ;; @d3b A CUEC
```

Now, don't put everything on that list. Customers have to do lots of things. [d1] They pay the bill. That's in the contract, and it has nothing to do with controls. [d2] They type in the right numbers. That's a responsibility, and they're usually told about it in the contract or the manual. But Polar's controls don't lean on it. [d3] They remove people who leave. That one's different, because Polar's sign-in only keeps out the wrong people if somebody tells it who they are. So ask whether the wall falls short without it. If it does, [d3b] it's a {CUEC|C U E C}.

## Polar is a customer, too (chain)

```screen
# Polar has a list to read, too
[left 50]
doc Kingfisher's SOC 2 report ;; What customers have to do
- @k1 (hl@k2) Tell us when somebody may no longer enter the building
note @k2 For Polar to do ;; And you test whether it does
[right]
doc Polar's SOC 2 report ;; What customers have to do
- @k3 (hl@k4) Remove your own people who leave
note @k4 For Illini to do ;; And you don't test it
```

There's one more list, and people forget about it. Kingfisher has its own {SOC 2|sock two} report, and in that one, Polar is the customer. [k1] So Kingfisher's report has a line for Polar. Tell us when somebody may no longer enter the building. [k2] That's Polar's job now. If an engineer leaves Polar, and nobody tells Kingfisher, the guard will still open the door. And since it's Polar's control, you do test it. [k3] It works the same way one step down. Polar's report has a line for Illini, [k4] and that's where your testing stops.

## Sort these four (try)

```screen
# Who lays each brick?
[left 58]
list numbers
- @t1 Kingfisher's guard checks every badge
- @t2 Illini goes over its list of users every quarter
- @t3 Polar locks an account after five wrong passwords
- @t4 Polar tells Kingfisher who has left
[right]
countdown In Polar's report, which ones do you test?
image dark-office 1:1 w=280
--- @ans
# In Polar's report, you test what Polar does
[left 68]
table The control | What it is | You
- @a1 The guard checks badges | CSOC | Don't test
- @a2 Illini goes over its users | CUEC | Don't test
- @a3 Polar locks the account | Polar's own | ==@a3+0.5 Test==
- @a4 Polar tells Kingfisher | @a4b Polar's own | @a4b ==@a4b+0.5 Test==
[right]
image sql-table-join 1:1 w=340
```

Here are four controls. [t1] Kingfisher's guard checks every badge. [t2] Illini goes over its list of users every quarter. [t3] Polar locks an account after five wrong passwords. [t4] And Polar tells Kingfisher who's left. You're writing Polar's report. Which ones do you test? [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] The guard works for Kingfisher, so that's listed, and not tested. [a2] The list of users is Illini's, so that's a {CUEC|C U E C}, and you don't test it, either. [a3] Locking the account is Polar's, so you do. [a4] And the last one's the trap. It shows up in Kingfisher's report as something for customers. But the customer is Polar, so in this report, [a4b] it's Polar's own control, and you test it.

## One from the book (question)

This one's about Bear, and its payroll system. Kingfisher runs Bear's data center, too, and it's carved out. You'll see four controls. Ask who does each one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask who does it
[left 28]
note @w1 A subservice organization? ;; Kingfisher
note @w2 Bear itself? ;; Two of them
note @w3 A user entity? ;; An employer
image zero-trust-keycard 1:1 w=260
[right]
answers
- @x1 Kingfisher restricts physical access to its data center ;; A CSOC
- @ok Employers manage their users' accounts in the client portal
- @x2 Bear Co. encrypts payroll files before sending them to banks ;; Bear's own, so you test it
- @x3 Bear Co.'s vendor manager reviews Kingfisher's SOC 2® report ;; Bear's own, too
```

[w1] Who restricts access to the data center? [x1] Kingfisher does. That makes it a {CSOC|C S O C}. [w2] Who encrypts the payroll files? [x2] Bear does. That's its own control, so you test it. [x3] And who reviews Kingfisher's report? This one has Kingfisher's name in it, but look at who does the reviewing. It's Bear's vendor manager. So that's Bear's own control, too. [w3] That leaves the employers, and they're Bear's user entities. [ok] They manage their own users' accounts in the portal, and Bear counts on them to do it.

## Where to go next (outro)

So the next time that somebody hands you a {SOC|sock} report, find the list that's meant for you. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, a company wants to hire us for one of these reports, and we'll find out if we're allowed to say yes. [date] See you there.
