---
number: 11.8
title: Polar's draft description, marked up
subtitle: Nine criteria, and one line at a time
bear: checklist
question: MCQ-ISC-00671
---

## It all sounds fine (hook)

```screen
# Polar describes itself
[left 50]
doc Draft description ;; Polar Ledger
- @a No significant incidents
- @b No significant changes
- @c Bank-grade security
[right]
image @img review-talk 1:1 w=430
```

Here's how Polar describes its own system. [a] No incidents this year. [b] No changes. [c] Bank-grade security. It all sounds fine. Polar sells accounting software that 1,850 businesses run on, and those customers want a {SOC 2|sock two} report. [img] Before anybody can give them one, management has to describe the system in writing, and this is its draft. Then the auditors went and looked. [title] In this video, we'll read Polar's draft one line at a time, beside what the auditors found, and mark every line that has to change.

## Nine criteria (criteria)

```screen
# Put three questions to every line
[left 46]
note @mg Management ;; @wr Writes the description
note @sa The service auditor ;; @op Gives an opinion on it
[right]
list numbers
- @q1 Can anybody check it?
- @q2 Is it true?
- @q3 Is anything missing?
image signs-report 1:1 w=280
--- @nine
# The nine criteria say what must be there
buckets h=180
- @g1 ![soc-trust-boundary] The service
  - @d1 DC1: services
  - @d2 DC2: main promises
  - @d3 DC3: what is inside
- @g2 ![cloud-shared-layers] The controls
  - @d5 DC5: controls
  - @d6 DC6: customers' part
  - @d7 DC7: vendors
- @g3 ![four-envelopes] Easy to leave out
  - @d4 DC4: incidents
  - @d8 DC8: not relevant
  - @d9 DC9: changes
```

AUD showed you how to read a {SOC|sock} report. Here, you're the one who examines the system behind it. [mg] The company's own management [wr] writes the description, [sa] and the service auditor, that's you, [op] gives an opinion on it. So put three questions to every line. [q1] Can anybody check it? [q2] Is it true? [q3] And is anything missing? That last one's the hard one, because a missing line doesn't look wrong. [nine] That's why there are nine criteria, called {DC1|D C one} to {DC9|D C nine}. [g1] Three are about the service: [d1] what it is, [d2] what the company promises, [d3] and what belongs to the system. [g2] Three are about controls: [d5] the company's own, [d6] the ones that customers have to do, [d7] and the ones at its vendors. [g3] And three are about what people like to leave out: [d4] incidents, [d8] criteria that somebody says don't apply, [d9] and changes. You don't have to memorize the numbers today. Just watch what each one catches.

## The first page (first)

```screen
# Two lines stay, and one goes
[left 54]
doc Draft description, page 1
- A cloud accounting platform | @sv2! OK
- Up 99.95% of every month | @up2! OK
- (hl@bg) Bank-grade security | @bg2! Out
- Our team watches alerts 24/7 |
- Support tools are outside |
[right]
note @sv Services ;; @sv1 The contracts agree
note @up A promise to every customer ;; @up1 Stated, with a number
note @bg Bank-grade security ;; @bg1 Nobody can test it
image cloud-desk 1:1 w=280
--- @tm
# Who is watching at night?
[left 54]
doc Draft description, page 1
- A cloud accounting platform | OK
- Up 99.95% of every month | OK
- Bank-grade security | Out
- (hl@tm1) Our team watches alerts 24/7 | @dc7! DC7
- Support tools are outside |
[right]
stack max=168 Hours in a week: 168
- @own gray 50 50 ;; Polar
- @sun green 118 118 ;; Sun Bear Security
note @who DC7: vendors ;; @what Its job, and how Polar checks
image servers 1:1 w=280
--- @st
# Support can open the customers' books
[left 54]
doc Draft description, page 1
- A cloud accounting platform | OK
- Up 99.95% of every month | OK
- Bank-grade security | Out
- Our team watches alerts 24/7 | DC7
- (hl@st1) Support tools are outside | @dc3! DC3
[right]
image @ag tracker 1:1 w=430
note @n24 24 agents, 3,100 times ;; @in They belong inside the system
```

Here's page one. [sv] It says that Polar provides a cloud accounting platform. [sv1] The contracts and the website say the same, [sv2] so that line's fine. [up] It promises to be running 99.95 percent of every month. [up1] That's a promise to every customer, and it has a number that you can test. [up2] Fine again. [bg] Now, "bank-grade security." What would you test? [pause 1.5] [bg1] There's nothing to test. It's advertising, and a description can't have claims that nobody can check. [bg2] So it goes.

[tm] Next line. [tm1] "Our team watches alerts 24 hours a day." So the auditors asked for the schedule. [own] Polar's own team works weekdays, and that covers 50 of the 168 hours in a week. [sun] A company called Sun Bear Security covers the other 118. That's 70 percent of the time, and the draft never mentions it. [who] Polar couldn't keep its promises without Sun Bear, so Sun Bear is part of the story. [dc7] That's {DC7|D C seven}. [what] Polar has to say what this vendor does, which controls it's counting on Sun Bear to have, and how it checks on them.

[st] And the last line on the page. [st1] "Our support tools are outside the system." [ag] But when the auditors sat down with support, [n24] they saw that 24 agents can open a customer's ledger, once the customer says yes. It happened 3,100 times that year. [in] If people and tools are needed to deliver the service, they're inside. [dc3] That's {DC3|D C three}. The billing system can stay out, because nobody needs it to use the product.

## The second page (second)

```screen
# Approval worked another way until July
[left 54]
doc Draft description, page 2
- (hl@pl1) All changes use the pipeline | @dc5! DC5
- (hl@nc1) No significant changes | @dc9! DC9
- Quarterly firewall reviews |
- No significant incidents |
- Customers remove old users |
- Physical access not relevant |
[right]
stack max=456 Changes in the year: 456
- @old gray 146 146 ;; Board
- @new green 310 310 ;; Pipeline
note @jul DC9: July 1 ;; @ba How it worked before, and after
image cicd-release-gate 1:1 w=210
--- @fw
# The review is in the policy, and nobody does it
[left 54]
doc Draft description, page 2
- All changes use the pipeline | DC5
- No significant changes | DC9
- (hl@fw1) Quarterly firewall reviews | @dc5b! DC5
- No significant incidents |
- Customers remove old users |
- Physical access not relevant |
[right]
note @pol In the policy ;; Every quarter
note @done Done this year ;; Never
note @not Not a deviation ;; @mis A false statement
image conveyor 1:1 w=210
--- @ni
# "It was not a security incident"
[left 54]
doc Draft description, page 2
- All changes use the pipeline | DC5
- No significant changes | DC9
- Quarterly firewall reviews | DC5
- (hl@ni1) No significant incidents | @dc4! DC4
- Customers remove old users |
- Physical access not relevant |
[right]
note @down March 10 ;; Down for 9 hours
table In a 31-day month |
- @all 99.95% allows | @alw! 22 minutes
- @was Polar was down | @wasn 540 minutes
note @dis DC4: what, when, how bad ;; @fixd And what Polar did about it
--- @cu
# Some of the controls are the customers' job
[left 54]
doc Draft description, page 2
- All changes use the pipeline | DC5
- No significant changes | DC9
- Quarterly firewall reviews | DC5
- No significant incidents | DC4
- (hl@cu1) Customers remove old users | @dc6! DC6
- Physical access not relevant |
[right]
table 1,850 customers |
- @idp Use their own sign-in | 420
- @api Let other software in | 610
note @tell DC6: tell them ;; @do Strong sign-in, safe keys
--- @pa
# The job went to a vendor, and the criterion stayed
[left 54]
doc Draft description, page 2
- All changes use the pipeline | DC5
- No significant changes | DC9
- Quarterly firewall reviews | DC5
- No significant incidents | DC4
- Customers remove old users | DC6
- (hl@pa1) Physical access not relevant | @dc8! DC8
[right]
cap @kf Not a reason to skip one
list
- @v1 A vendor does it
- @v2 Our policy forbids it
- @v3 We have no control for it
note @still DC8: it still applies ;; @met Through Kingfisher's controls
image three-gates 1:1 w=210
```

Page two. It starts with, "All changes go through our automated pipeline." [pl1] That's true today. But the auditors looked at all 456 changes. [old] The first 146 were approved by a board that met every week. [new] The other 310 went through the pipeline, [jul] which started on July 1. [dc5] So the line's wrong for half the year. [nc1] And so is the next one, "no significant changes." [dc9] This is a big one, and {DC9|D C nine} asks for it. [ba] Give the date, and say how it worked before and after.

[fw] [fw1] "Firewall rules are reviewed every quarter." [pol] It's in the policy, [done] and nobody has ever done one. How would you report that? [not] It isn't a deviation. A deviation is a control that slipped, and this one never started. [mis] It's a false statement, [dc5b] and it comes out. Then you ask whether the rest of the controls are good enough without it.

[ni] [ni1] "No significant incidents." [down] On March 10, a database update failed, the backup site didn't take over, and Polar was down for nine hours. [all] Now, March has 744 hours. How much downtime does 99.95 percent allow? [pause 1.5] [alw] About 22 minutes. [was] Polar was down for [wasn] 540, which is over 24 times that. Management said that it wasn't a security incident. But an incident doesn't have to be a break-in. [dc4] {DC4|D C four} covers this one, because a control failed, and a main promise was broken. Either one is enough. [dis] So say what happened, when, and how bad it was, [fixd] and what Polar did about it.

[cu] Two more. [cu1] Polar tells its customers one thing: remove people who leave. [idp] But 420 customers use their own sign-in, so Polar skips its password checks for them. [api] And 610 have made keys that let other software into their books. Polar's controls only work if those customers do their part. [tell] So {DC6|D C six} says to tell them, [dc6] in the description, what they have to do. [do] Use strong sign-in, give keys only to software that needs them, and take back the old ones.

[pa] And the last line. [pa1] "Physical access isn't relevant to us." Why not? [kf] Because Kingfisher runs the buildings. [v1] But a vendor doing the job doesn't make the risk go away. [v2] Neither does a policy against something, [v3] and neither does having no control at all. That last one's a finding. [still] The system has servers, so somebody has to guard them. [met] Here, that's Kingfisher, and the description should say so. [dc8] That's {DC8|D C eight}.

## If Polar says no (refuse)

```screen
# The opinion depends on what stays wrong
table  | <How far it reaches | <The opinion
- @t0 Polar fixes a line | <Nowhere | <@o0 No mention
- @t1 Support stays outside | <@w1 One part | <@o1 Qualified
- @t2 Sun Bear stays hidden | <@w2 Many parts | <@o2 Likely adverse
- @t3 Physical access stays out | <@w3 A whole criterion | <@o3 Disclaim, or withdraw
```

So you give all of this to Polar, and ask for corrections. [t0] When Polar fixes a line, [o0] your report doesn't mention it. Nobody needs to know what the draft said. But suppose that Polar fixes everything except one. [t1] It says that support isn't part of the product, and it won't move. That's material, because 24 people can see customers' books. [w1] But it stays in one part of the description, [o1] so the opinion on the description is qualified. [t2] If Polar had refused to mention Sun Bear, that would be worse. [w2] It touches the people, the controls, and the vendors all at once, [o2] so you'd likely give an adverse opinion. [t3] And if it wouldn't accept that physical access applies, [w3] then a whole criterion is missing. [o3] You'd disclaim an opinion, or withdraw.

## The questions to keep (recap)

```screen
# Read what is there, then look for what is not
[left 66]
recap
- @r1 Can anybody check it? | Take out the advertising
- @r2 Is it true? | Take out controls nobody performs
- @r3 Who else is needed? | Vendors, customers, support
- @r4 What happened this year? | Incidents and changes
- @r5 Is it somebody else's job? | The criterion still applies
[right]
image dark-office 1:1 w=360
```

Let's put it together. [r1] If nobody can check a line, it's advertising, so it goes. [r2] If a control exists only in a policy, it goes too. [r3] Ask who else the service depends on. That's how you find the vendors, the customers' part, and the support desk. [r4] Ask what happened during the year, and go and look at the logs yourself. [r5] And if the job was given to somebody else, the criterion still applies.

## One from the book (question)

Here's one from the chapters. This time it's Bear, and its payroll system. Take each line, and put the first question to it: could anybody check this? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which line can nobody check?
[left 40]
list
- @k1 Parts that do not exist
- @k2 Controls nobody performs
- @k3 Claims nobody can check
image two-key-encryption 1:1 w=260
[right]
answers
- @x1 Payroll data is encrypted at rest using keys managed by the security team ;; Look at the settings
- @x2 The billing system that invoices clients is outside the system boundaries ;; A clear boundary is what DC3 wants
- @x3 Client user accounts are locked after five failed sign-in attempts ;; Try it and see
- @ok Bear Co.'s payroll platform is the most secure in the industry
```

There are three things that spoil a description by themselves. [k1] Parts of the system that don't exist, [k2] controls that nobody performs, [k3] and claims that nobody can check. [x1] Encryption at rest? You can look at the settings, and see who manages the keys. [x2] Billing outside the system? That's fine. Saying it clearly is what {DC3|D C three} asks for. [x3] Accounts that lock after five tries? Sit down and try it. [ok] But "the most secure in the industry"? There's no test for that. That's the answer, and it has to come out.

## Where to go next (outro)

So when a description sounds perfect, read it again, and ask what it isn't telling you. [links] The full chapter is free on cpabear.com, with Polar's whole draft, and a simulation where you mark one up yourself. [next] In the next video, we'll follow three complaints, and see where each one should go. [date] See you there.
