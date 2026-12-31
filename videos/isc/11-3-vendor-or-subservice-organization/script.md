---
number: 11.3
title: Vendor or subservice organization?
subtitle: Which companies belong in the report, and how to show them
bear: chapters
question: MCQ-ISC-00627
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## The lights go out in another city (hook)

```screen
# Polar's servers are in somebody else's building
[left 54]
image dark-office 1:1 w=430
[right]
note @own Owned by Polar? ;; No
note @run Run by Polar? ;; No
note @dn Who notices? ;; 1,850 businesses that can't open their books
```

Say there's a storm in another city, and the power fails in one of the buildings. [own] Polar doesn't own that building. [run] Nobody from Polar works there. But Polar's servers are inside, and when they stop, [dn] 1,850 businesses can't open their books. So does that building belong in Polar's {SOC 2|sock two} report, or is it somebody else's problem? [title] In this video, we'll take four companies that work for Polar, decide which ones belong in its report, and see the two ways to put them there.

## Two questions for each company (test)

```screen
# Two questions for each company that works for Polar
svg h=590
<g data-at="k"><icon name="server" x="700" y="6" size="72" /><text x="700" y="136" text-anchor="middle" font-weight="500">Kingfisher</text><text x="700" y="182" class="ax" text-anchor="middle">Data centers</text></g>
<g data-at="s"><icon name="landmark" x="980" y="6" size="72" /><text x="980" y="136" text-anchor="middle" font-weight="500">Subsidiary</text><text x="980" y="182" class="ax" text-anchor="middle">Bank files</text></g>
<g data-at="t"><icon name="languages" x="1260" y="6" size="72" /><text x="1260" y="136" text-anchor="middle" font-weight="500">Translator</text><text x="1260" y="182" class="ax" text-anchor="middle">Help pages</text></g>
<g data-at="c"><icon name="utensils" x="1540" y="6" size="72" /><text x="1540" y="136" text-anchor="middle" font-weight="500">Caterer</text><text x="1540" y="182" class="ax" text-anchor="middle">Lunches</text></g>
<path class="gr" d="M0 226H1680M0 356H1680M0 486H1680" />
<g data-at="q1"><text x="0" y="284">Is its work part of</text><text x="0" y="328">the service?</text></g>
<g data-at="q2"><text x="0" y="414">Does Polar need</text><text x="0" y="458">its controls?</text></g>
<g data-at="k1!"><text x="700" y="306" text-anchor="middle">Yes</text></g><g data-at="s1!"><text x="980" y="306" text-anchor="middle">Yes</text></g><g data-at="t1!"><text x="1260" y="306" text-anchor="middle">Yes</text></g><g data-at="c1!"><text x="1540" y="306" text-anchor="middle">No</text></g>
<g data-at="k2!"><text x="700" y="436" text-anchor="middle">Yes</text></g><g data-at="s2!"><text x="980" y="436" text-anchor="middle">Yes</text></g><g data-at="t2!"><text x="1260" y="436" text-anchor="middle">No</text></g>
<rect data-at="res" data-fx="sweep" x="606" y="551" width="188" height="15" fill="var(--marker)" /><rect data-at="res+0.3" data-fx="sweep" x="886" y="551" width="188" height="15" fill="var(--marker)" />
<g data-at="res!"><text x="700" y="564" text-anchor="middle" font-weight="500">Subservice</text><text x="980" y="564" text-anchor="middle" font-weight="500">Subservice</text></g><g data-at="t3!"><text x="1260" y="564" text-anchor="middle">Vendor</text></g><g data-at="c3!"><text x="1540" y="564" text-anchor="middle">Vendor</text></g>
```

Here are the four. [k] Kingfisher runs the two data centers. [s] A subsidiary of Polar's own loads the bank files every night. [t] A translator writes the help pages in Spanish. [c] And a caterer brings lunch to the office. [q1] Ask about each one: is its work part of the service that customers get? [k1] The servers are. [s1] The bank files are. [t1] So are the help pages, since customers read them inside the software. [c1] Lunch isn't, [c3] so that's just a vendor, and you're done with it. [q2] Then ask: to keep its promises, does Polar need that company's own controls to work? [k2] Kingfisher's, yes. Polar can't guard a door in another city. [s2] The subsidiary's, yes. [t2] But the translator's? Somebody at Polar reads every page before it goes up. If the translator has a bad day, Polar catches it alone. [t3] So that's a vendor, too. [res] Two yeses make it a subservice organization.

## Kingfisher stays outside (carve)

```screen
# Carve it out: name it, and don't test it
[left 56]
svg h=600
<rect x="6" y="10" width="560" height="560" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="50" y="76" font-weight="500">Polar's SOC 2 report</text>
<icon name="cloud" x="160" y="140" size="84" /><text x="160" y="278" text-anchor="middle">Polar</text>
<g data-at="nm"><text x="50" y="380" font-weight="500">Kingfisher runs the buildings</text></g>
<g data-at="cs1"><text x="50" y="436">It keeps strangers out</text></g>
<g data-at="cs2"><text x="50" y="492">It protects against fire,</text><text x="50" y="536">flooding, and power loss</text></g>
<g data-at="door!" data-fx="pop"><icon name="lock" x="832" y="150" size="52" /></g>
<g data-at="out"><icon name="server" x="740" y="140" size="84" class="gray" /><text x="740" y="278" class="ax" text-anchor="middle">Kingfisher</text></g>
<g data-at="ownr!" data-fx="fade"><rect x="620" y="330" width="250" height="240" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="650" y="392" font-weight="500">Its own</text><text x="650" y="438" font-weight="500">report</text></g><g data-at="cust!"><text x="650" y="492" class="ax">Polar is a</text><text x="650" y="536" class="ax">customer</text></g>
[right]
note @cso CSOCs ;; Controls that Polar counts on Kingfisher to have
note @tst Do you test them? ;; No
note @mon What do you test? ;; How Polar checks on Kingfisher
image cloud-shared-layers 1:1 w=210
```

So Kingfisher's in the picture. Now, how do you show it? Management picks one of two ways, and it picks separately for each company. [out] The first is the carve-out method. Kingfisher's controls stay outside the report. [nm] Polar's description still names it and says what it does. [cso] And it lists the controls that Polar's counting on, called complementary subservice organization controls. [cs1] Kingfisher keeps strangers out of the building. [cs2] It protects the servers from fire, flooding, and power loss. [tst] You don't test any of those. [mon] What you do test is the way that Polar checks on them, since that's Polar's own control. This is the usual way with a big hosting company, [door] since it won't open its doors for the auditors of every customer. And if Polar's customers want to know more about Kingfisher, [ownr] they ask for Kingfisher's own {SOC|sock} report. In that one, Kingfisher is the service organization, [cust] and Polar's just a customer. The names go with the report, and not with the company.

## The subsidiary goes inside (inside)

```screen
# Include it: describe it, and test it
[left 56]
svg h=600
<rect x="6" y="10" width="560" height="560" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="50" y="76" font-weight="500">Polar's SOC 2 report</text>
<icon name="cloud" x="160" y="140" size="84" /><text x="160" y="278" text-anchor="middle">Polar</text>
<g data-at="in!"><icon name="landmark" x="410" y="140" size="84" class="green" /><text x="410" y="278" text-anchor="middle">Subsidiary</text></g>
<g data-at="i1"><text x="50" y="380" font-weight="500">Polar's controls, tested</text></g>
<g data-at="i2"><text x="50" y="436" font-weight="500">The subsidiary's, tested</text></g>
<g data-at="i3"><text x="50" y="492">Kingfisher's, listed</text></g>
<icon name="server" x="740" y="140" size="84" class="gray" /><text x="740" y="278" class="ax" text-anchor="middle">Kingfisher</text>
[right]
note @sg Two assertions ;; Polar's, and the subsidiary's
note @ind You are independent of both ;; Of Polar, and of the subsidiary
note @why Why would it say yes? ;; It belongs to Polar
image cloud-desk 1:1 w=280
```

The second is the inclusive method. [in] The other company comes inside. [i1] Management describes Polar's controls, and you test them. [i2] It describes the subsidiary's, too, and you test those as well, all in one report. [i3] Kingfisher can stay carved out in that same report. But this way asks for more. [sg] The subsidiary's management has to sign its own assertion. [ind] And you have to be independent of the subsidiary, the way that you are of Polar. With a carve-out, you don't. [why] So it only works with a company that's willing to open up, and that's usually one in the same group.

## The report nobody opened (monitor)

```screen
# Getting the report isn't a control
[left 46]
doc Email ;; To: Polar's vendor manager
- Kingfisher's SOC 2 report for the year is attached
- @fil (label) Reply
- @fil Thanks! Saved to the vendor folder
note @no Nobody read it
[right]
doc Review ;; Kingfisher's SOC 2 report
- @m1 Covers our two data centers | Yes
- @m2 Deviations, and what they mean | 2
- @m3 The controls that we have to do | Done
- @m4 (label) Approved by the CIO
```

Let's go back to that check on Kingfisher, because this is where it often goes wrong. You ask how Polar does it. The vendor manager opens a folder, and there it is: Kingfisher's report. [fil] It came by email, somebody wrote back "thanks," and saved it. Is that a control? [pause 1] No. [no] Nobody read it. If it said that anybody can walk into the building, Polar still wouldn't know. Here's one that you can test. [m1] Somebody reads the report, and makes sure that it covers the buildings that Polar uses. [m2] They look at each deviation, and what it means for Polar. [m3] They check that Polar does its own part. [m4] And they write it down, and somebody approves it.

## A request in November (switch)

```screen
# "Could we carve out the subsidiary after all?"
[left 50]
doc Letter from Polar ;; November 14
- For this year's report, please move our subsidiary to the carve-out method
- @sig (label) Polar's management
[right]
note @r1 Has anything changed there? ;; @r2 No
note @r3 So what is new? ;; @r4 The deviations that you just found
image soc-trust-boundary 1:1 w=280
--- @when
# Look at what came just before the letter
timeline 0..12 pad=150
- @w1 0 January ;; Method agreed
- @w2 9.9 w=300 Late October ;; Deviations found
- @w3 10.45 ^ November 14 ;; The letter
buckets h=180
- @no ![cicd-release-gate] You say no ;; A change needs a reasonable justification
- @wd ![sql-table-join] If Polar won't let you finish ;; Withdraw, where the law lets you
```

Now it's November, and you're in the middle of testing. A letter comes in. [sig] Polar would like to carve out the subsidiary after all. Management picks the method, so can it do that? Ask why. [r1] Did something change at the subsidiary? [r2] No, nothing. [r3] So what's new? [r4] You are. You've just found deviations there, in who can get into the bank files. [when] Put it on a line. [w1] In January, everybody agreed on the inclusive method. [w2] Late in October, you found the deviations. [w3] And two weeks later, here's the letter. If the subsidiary's carved out now, those deviations disappear from the report. [no] A change like this needs a reasonable justification, and hiding what you found isn't one. So you say no. [wd] And if Polar won't let you finish the job that it agreed to, you withdraw, where the law lets you.

## What the reader sees (report)

```screen
# The same opinion, with and without an "if"
table  | <Carve-out | <Inclusive
- @o1 In the description | <Named, with the controls to count on | <Its controls, in detail
- @o2 Who signs an assertion | <Polar | <Polar and the other company
- @o3 The tests | <Only how Polar checks on it | <Its controls, too
- @o4 The opinion | <==@o4+0.8 If its controls work== | <Covers its controls
```

Here's how the two look to somebody who reads the report. [o1] With a carve-out, they see a name, and the controls that Polar's counting on. With the inclusive method, they see the other company's controls. [o2] One assertion, or two. [o3] Your tests cover only how Polar checks on it, or its own controls, too. [o4] And with a carve-out, there's an "if" in your opinion. Polar's controls did their job, if Kingfisher's did theirs. With the inclusive method, your opinion covers both.

## Three companies at Kodiak (try)

```screen
# Kodiak handles insurance claims
[left 58]
list numbers
- @v1 One company prints the checks and mails them ;; Nobody at Kodiak sees them again
- @v2 Bear runs Kodiak's own payroll
- @v3 A doctor looks at the hard claims ;; Kodiak's staff go over each one again
[right]
countdown Which ones are subservice organizations?
image audit 1:1 w=280
--- @ans
# Only the first one gets two yeses
table  | <Part of the service? | <Controls needed? |
- @a1 The checks | Yes | @a1b Yes | @a1c ==@a1c Subservice==
- @a2 Bear | No |  | @a2c Vendor
- @a3 The doctor | Yes | @a3b No | @a3c Vendor
```

You try it with a different company. Kodiak handles insurance claims for its clients. [v1] One company prints the checks, and mails them, and nobody at Kodiak sees them again. [v2] Bear runs the payroll for Kodiak's own people. [v3] And a doctor looks at the hard claims, and then Kodiak's staff go over every one again. Which of them are subservice organizations? [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] The checks are part of what clients pay for, [a1b] and nobody at Kodiak would catch a wrong one, [a1c] so that's a subservice organization. [a2] Bear is a service organization, and a big one. But it isn't part of the claims service. [a2c] For this report, it's a vendor. [a3] The doctor's work is part of the service, [a3b] but Kodiak goes over all of it, [a3c] so that's a vendor, too.

## One from the book (question)

Now it's Bear's turn. It runs payroll, it has four vendors, and three of them have something to do with its clients. Put both questions to each one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one vendor gets two yeses
[left 30]
note @w1 Part of the service? ;; Two of them are
note @w2 Are its controls needed? ;; One vendor's are
image four-envelopes 1:1 w=260
[right]
answers
- @x1 A cleaning company that services Bear Co.'s offices each night ;; Not part of the service
- @x2 A law firm that drafts the service agreements Bear Co. signs with clients ;; Not part of it, either
- @ok A data center operator that hosts and secures the payroll servers
- @x3 A data entry firm whose every batch Bear Co. reconciles to client control totals ;; Bear's own check is enough
```

[w1] First, whose work is part of the payroll service? [x1] The cleaners' isn't. [x2] The law firm's isn't, even though its work goes to clients. A contract about the service isn't the service. That leaves two. [w2] Whose controls does Bear need? [x3] The data entry firm types in the hours, and that's certainly part of payroll. But Bear checks every batch against the client's own totals. If the firm makes a mistake, Bear finds it without any help. [ok] So it's the data center. Bear can't lock those doors by itself.

## Where to go next (outro)

So being important to a company isn't enough. Ask if it's part of the service, and if you need its controls. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, we'll look at the controls that nobody at Polar or Kingfisher can do, because they belong to the customer. [date] See you there.
