---
number: 2.7
title: One auditor, four rulebooks: // AICPA, SEC, GAO, and DOL
subtitle: Four clients ask the same firm for the same favor
bear: books
voice: Reece
spoken: shine
links: SEC, PCAOB, and Other Independence Rules: the chapter, practice questions, and a simulation
---

## The client decides (hook)

```screen
# Which rules? It depends on __@ti1* the client__
cards h=190
- @rb1 ![law-books] AICPA ;; Every audit // by its members
- @rb2 ![shares] SEC and PCAOB ;; __@rb2+1.4 Public companies__
- @rb3 ![government] GAO ;; __@rb3+1.2 Governments__
- @rb4 ![piggybank] DOL ;; __@rb4+1.4 Retirement plans__
text @wh The same favor can be fine for one client, // and __@wh+2.2=yellow cost you the audit__ of another
--- @hd
# Two rulebooks, on top of __@ti2+0.8 the AICPA's__
logo home-depot | kpmg
[left 38]
image hardware-shop 1:1 w=480
[right]
big KPMG audits
list plain
- @ky1 __@ky1+0.2 Home Depot__, since 1979
- @ky2 And __@ky2+0.9 the plan__ where its workers // save for retirement, since 1997
- @pl The plan has __@pl+0.7 $15.7 billion__ in it
small @hd The Home Depot FutureBuilder, Form 11-K for 2025; // Home Depot, Form 10-K for fiscal 2025
--- @sh
# Why __@sh0+0.3 both__?
logo home-depot | kpmg
table About the plan | Whose rules | Who says so
- @sh1 Workers can hold // __@sh1+0.6 Home Depot shares__ in it | @rp __@rp+0.2* SEC and PCAOB__ | @rp2 __@rp2+0.4 KPMG's report__
- @er It is __@er+0.4 a retirement plan__ | @er2 __@er2+0.3* DOL__ | @er3 The DOL itself, // __@er3+2.4 not the report__
text @two The auditor of a plan like this has to __@two+2.4 meet both__
```

An auditor's independence rules depend on [ti1] who the client is. There are four rulebooks. [rb1] One is from the AICPA, for its members. [rb2] One is from the SEC and the PCAOB, for public companies. [rb3] One is from the GAO, the Government Accountability Office. [rb4] And one is from the DOL, the Department of Labor, for retirement plans. [wh] So the same favor can be fine for one client, and cost you the audit of another. [hd] And sometimes, one audit has [ti2] two of them on top of the AICPA's. [ky1] {KPMG|K P M G} audits Home Depot. [ky2] It also audits the plan where Home Depot's workers save for retirement, [pl] and that plan has $15.7 billion in it. [sh] [sh0] Why both? [sh1] Workers can hold Home Depot shares in the plan. So it files with the SEC, and [rp] the SEC's and the PCAOB's rules apply. [rp2] {KPMG|K P M G}'s report says that it has to follow them. [er] And it's a retirement plan, so [er2] the Department of Labor's rules apply, too. [er3] That comes from the department itself. The report doesn't say it. [two] The auditor of a plan like this can't pick one. It has to meet both. [title] In this video, we'll meet [clients] four clients of one firm, and put the four rulebooks in one table. We'll fill it in, one row at a time: [books] who we can keep the books for, [decide] how each rulebook decides, [carl] and if a partner in Miami can own ten shares. We'll also look at [seat] two threats that only the GAO names, [back] how far back the Labor Department looks, [fine] what it still lets us do, [which] and how to tell which rulebooks you need.

## Four clients of one firm (clients)

```screen
# We have __@ti1 four audit clients__
cards h=190
- @c1 ![jam] Sun Bear Foods ;; Jam. __@c1p Private__
- @c2 ![ice-cream] Grizzly Inc. ;; Ice cream. __@c2p Public__
- @c3 ![statehouse] Kodiak County ;; __@c3+0.9 A government__
- @c4 ![plan-savings] Grizzly Inc.'s // 401(k) plan ;; Its workers' // __@c4b savings__
--- @st
# The rulebooks __@st+0.5* stack up__
table Client | The bottom layer | On top of it
- @s1 Sun Bear Foods | AICPA | Nothing
- @s1 Grizzly Inc. | AICPA | @s2 __@s2+0.6 SEC and PCAOB__
- @s1 Kodiak County | AICPA | @s3 GAO, in __@s3b the Yellow Book__
- @s1 Grizzly Inc.'s 401(k) plan | AICPA | @s4 __@s4+1.2 DOL__
--- @pl
# Why the DOL, and __@s5+1.6 not the SEC__?
[left 38]
image plan-savings 1:1 w=500
[right]
big @pl The plan is under __@s4b* ERISA__
list plain
- @s4b The Employee Retirement // __@s4b+1.2 Income Security Act__
- @s5 It holds no Grizzly Inc. shares, // so __@s5+2.6* the SEC's rules stay out__
--- @win
# What if two of them __@win+0.9 differ__?
[left 38]
image scale 1:1 w=470
[right]
big @win1 You follow both, // so __@win1+1.0* the stricter one wins__
list plain
- @win2 One says yes, and one says no? // Then __@win2+2.0=yellow it's a no__
--- @tb
# One table, and __@tb+0.5 one row at a time__
svg h=650
<text x="400" y="40" font-weight="500">AICPA</text><text x="710" y="40" font-weight="500">SEC, PCAOB</text><text x="1020" y="40" font-weight="500">GAO</text><text x="1320" y="40" font-weight="500">DOL</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Whose audit?</text><g data-at="t1"><text x="400" y="128" hl="t1+0.6">Every client</text></g><g data-at="t2"><text x="710" y="128" hl="t2+0.6">Public</text><text x="710" y="178" hl="t2+0.6">company</text></g><g data-at="t3"><text x="1020" y="128" hl="t3+0.6">Government</text></g><g data-at="t4"><text x="1320" y="128" hl="t4+0.6">Retirement</text><text x="1320" y="178" hl="t4+0.6">plan</text></g><path class="gr" d="M0 216H1580" />
<text x="0" y="264" style="fill:var(--quiet)">Can we keep</text><text x="0" y="314" style="fill:var(--quiet)">the books?</text><path class="gr" d="M0 352H1580" />
<text x="0" y="400" style="fill:var(--quiet)">How does</text><text x="0" y="450" style="fill:var(--quiet)">it decide?</text><path class="gr" d="M0 488H1580" />
<text x="0" y="536" style="fill:var(--quiet)">Can a partner in</text><text x="0" y="586" style="fill:var(--quiet)">Miami own shares?</text>
```

Here are four clients that our firm audits. [ti1] [c1] Sun Bear Foods makes jam, [c1p] and it's a private company. [c2] Grizzly makes ice cream, [c2p] and it's public. [c3] Kodiak County is a government. [c4] And Grizzly has a {401(k)|four oh one K} plan, where its workers [c4b] save for retirement. The plan gets an audit of its own. [st] Now, the rulebooks stack up. [s1] We're members of the AICPA, so its rules cover all four. [s2] For Grizzly, the SEC's and the PCAOB's rules go on top. [s3] For the county, it's the GAO's, in a book called Government Auditing Standards, or [s3b] the Yellow Book. [s4] And for the plan, it's the Labor Department's. [pl] That's because retirement plans like this one fall under a law called [s4b] ERISA. [s5] Workers can't hold Grizzly shares in this one, so the SEC's rules stay out. [win] What if two of them differ? [win1] You have to follow both, so the stricter one wins. [win2] If one says yes, and the other says no, it's a no. [tb] Now let's put them in one table. The top row says whose audit each one is for. [t1] The AICPA's rules are for every client, [t2] the SEC's and the PCAOB's are for a public company, [t3] the GAO's are for a government, [t4] and the Labor Department's are for a retirement plan.

## Can we keep the books? (books)

```screen
# All four ask for __@ti1 the same favor__
[left 38]
image explains-books 1:1 w=500
[right]
big @fa "Could you __@fa+0.4 keep our books__, too?"
list plain
- @fa1 We'd __@fa1+0.3 write up the records__
- @fa2 And __@fa2+0.4 prepare the statements__ // that we then audit
--- @bt
# Two say yes, and __@bt+0.7 two say never__
svg h=650
<text x="400" y="40" font-weight="500">AICPA</text><text x="710" y="40" font-weight="500">SEC, PCAOB</text><text x="1020" y="40" font-weight="500">GAO</text><text x="1320" y="40" font-weight="500">DOL</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Whose audit?</text><text x="400" y="128">Every client</text><text x="710" y="128">Public</text><text x="710" y="178">company</text><text x="1020" y="128">Government</text><text x="1320" y="128">Retirement</text><text x="1320" y="178">plan</text><path class="gr" d="M0 216H1580" />
<text x="0" y="264">Can we keep</text><text x="0" y="314">the books?</text><g data-at="k1"><text x="400" y="264" hl="k1b">Yes, if they</text><text x="400" y="314" hl="k1b">decide</text></g><g data-at="k2"><text x="710" y="264" hl="k2+0.6=yellow">Never</text></g><g data-at="k3"><text x="1020" y="264" hl="k3+0.6">Yes, with</text><text x="1020" y="314" hl="k3+0.6">safeguards</text></g><g data-at="k4"><text x="1320" y="264" hl="k4+0.6=yellow">Never</text></g><path class="gr" d="M0 352H1580" />
<text x="0" y="400" style="fill:var(--quiet)">How does</text><text x="0" y="450" style="fill:var(--quiet)">it decide?</text><path class="gr" d="M0 488H1580" />
<text x="0" y="536" style="fill:var(--quiet)">Can a partner in</text><text x="0" y="586" style="fill:var(--quiet)">Miami own shares?</text>
--- @pr
# For the plan, __@pr+1.4=yellow oversight doesn't help__
[left 38]
image plan-savings 1:1 w=500
[right]
big @pr1 The Labor Department's rule
list plain
- @pr1 If we keep __@pr1+1.6 a plan's records__, // we are __@pr2=yellow* not independent__ of it
--- @sg
# The county's yes __@ti2 comes with paperwork__
doc Before we start ;; Kodiak County
- @p1 Who makes the decisions? | __@p1+0.8 The county__
- @p2 Who oversees our work? | Somebody __@p2+1.3 with the skill__
- @p3 Why is this a significant threat? | We'd build __@p3+1.0 all of the statements__
- @p4 What did we do about it? | @p4b __@p4b* Our safeguards__
text @p2b Nobody there with the skill? __@p2b+1.6=yellow No safeguard__ can fix that
```

This spring, all four ask us for [ti1] the same favor. [fa] Could you keep our books, too? [fa1] We'd write up the records, [fa2] and prepare the statements that we audit later. [bt] So look at the next row. [k1] For Sun Bear Foods, it's only the AICPA. [k1b] That's a yes, if the company makes the decisions, and somebody there understands the work. [k2] For Grizzly, it's never. Bookkeeping is on the SEC's list of banned services. [k3] For the county, it's yes, with safeguards. [k4] And for the plan, it's never. [pr] Good oversight doesn't change that one. [pr1] The Labor Department says that if we keep a plan's records, [pr2] we aren't independent of it. [sg] The county's yes comes with [ti2] some paperwork. Before we start, we write down [p1] that the county makes the decisions, [p2] and that somebody there has the skill to oversee us. [p2b] If nobody does, no safeguard can fix it, and we have to say no. [p3] Preparing all of the statements from the trial balance is a significant threat, so we write that down, too, [p4] with [p4b] the safeguards that we used.

## How does each one decide? (decide)

```screen
# Do you __@ti1 weigh it__, or look it up?
svg h=650
<text x="400" y="40" font-weight="500">AICPA</text><text x="710" y="40" font-weight="500">SEC, PCAOB</text><text x="1020" y="40" font-weight="500">GAO</text><text x="1320" y="40" font-weight="500">DOL</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Whose audit?</text><text x="400" y="128">Every client</text><text x="710" y="128">Public</text><text x="710" y="178">company</text><text x="1020" y="128">Government</text><text x="1320" y="128">Retirement</text><text x="1320" y="178">plan</text><path class="gr" d="M0 216H1580" />
<text x="0" y="264">Can we keep</text><text x="0" y="314">the books?</text><text x="400" y="264">Yes, if they</text><text x="400" y="314">decide</text><text x="710" y="264">Never</text><text x="1020" y="264">Yes, with</text><text x="1020" y="314">safeguards</text><text x="1320" y="264">Never</text><path class="gr" d="M0 352H1580" />
<text x="0" y="400">How does</text><text x="0" y="450">it decide?</text><g data-at="d1"><text x="400" y="400" hl="d1+0.6">Threats, and</text><text x="400" y="450" hl="d1+0.6">safeguards</text></g><g data-at="d2"><text x="710" y="400" hl="d2+0.6">A list</text><text x="710" y="450" hl="d2+0.6">of bans</text></g><g data-at="d3"><text x="1020" y="400" hl="d3+0.6">Threats, and</text><text x="1020" y="450" hl="d3+0.6">safeguards</text></g><g data-at="d4"><text x="1320" y="400" hl="d4+0.6">A list</text><text x="1320" y="450" hl="d4+0.6">of bans</text></g><path class="gr" d="M0 488H1580" />
<text x="0" y="536" style="fill:var(--quiet)">Can a partner in</text><text x="0" y="586" style="fill:var(--quiet)">Miami own shares?</text>
--- @sv
# The GAO has seven threats, and __@sv+1.6* two are its own__
table | AICPA | GAO
- @v1 The same five | Self-interest, self-review, familiarity, // undue influence, management participation | __@v1+0.8 The same__
- @v2 The other two | Advocacy, // and adverse interest | @v3 __@v3+0.3* Bias__, // and __@v4* structural__
```

Why do some say never, and others say yes? Because they [ti1] decide in two different ways. [d1] The AICPA asks how big the threat is, and if a safeguard could fix it. [d2] The SEC has a list of things that are banned. No safeguard helps. [d3] The GAO works like the AICPA, with threats and safeguards. [d4] And the Labor Department has a list, like the SEC. [sv] The GAO has seven threats, and so does the AICPA. [v1] Five of them are the same. [v2] The AICPA's other two are advocacy, when you take the client's side, and adverse interest, when you're fighting it. [v3] In their place, the GAO has bias, [v4] and structural.

## Two threats for a government (seat)

```screen
# A __@ti1* structural threat__ is about where you sit
[left 52]
tree
- @dir The finance director
  - @ia Internal audit
  - @buy The purchasing team
[right]
list plain
- @sx Internal audit would check // a team with __@sx+1.6=yellow the same boss__
- @fx Better: __@fx1 the voters elect__ // the auditor, or the auditor // answers to __@fx2 the legislature__
--- @bi
# __@ti2* Bias__ is about what you believe
[left 38]
image gagas-bias-threat 1:1 w=460
[right]
big @bi1 Your politics or your beliefs // decide __@bi1+1.6=yellow before the evidence does__
--- @ny
# New York State checks __@ny1+0.4 New York City's buses__
[left 38]
image electric-bus 1:1 w=500
[right]
big __@nyc+0.2 New York State's comptroller__
list plain
- @ny1 It checked the switch to __@ny1+1.6 electric buses__
- @ny2 It also __@ny2+0.3=yellow approves some contracts__ // for the agency that runs them
small @ny Office of the New York State Comptroller, // Report 2024-S-37, August 2026
--- @qq
# The report __@qq+0.6 says so__, and explains
doc From the comptroller's report ;; August 2026
- @q1 These duties | "...could be considered // __@q1b=line management functions__..."
- @qa The office's answer | @q2 "...these duties do __@q2+1.4=line not affect our ability__ // to conduct this independent audit"
text @ls Find the threat, weigh it, and __@ls+1.7* put it in writing__
```

So what are those two? Say that Kodiak County's [dir] finance director is the boss of two teams: [ia] internal audit, [buy] and purchasing. Now internal audit is asked to check purchasing. [sx] That's [ti1] a structural threat. It isn't about how honest you are. It's about where you sit. [fx] The fix is to change that. [fx1] Let the voters elect the auditor, [fx2] or have the auditor answer to the legislature. [bi] The other one is [ti2] bias. [bi1] That's when your politics or your beliefs decide before the evidence does. [ny] Here's how a real audit office dealt with a question like this. [nyc] New York State's comptroller audits the agency that runs New York City's subway and buses. [ny1] In 2026, it reported on the switch to electric buses. [ny2] But the same office also approves some of that agency's contracts. [qq] So its report brings that up. [q1] It says that these duties "could be considered [q1b] management functions," which an auditor shouldn't take on. [qa] Then it gives its answer: [q2] "In our professional judgment, these duties do not affect our ability to conduct this independent audit." [ls] That's how the Yellow Book wants you to do it. Find the threat, weigh it, and put it in writing.

## Carl's ten shares (carl)

```screen
# Carl owns __@ti1 ten shares__ of Grizzly Inc.
[left 38]
image hammock 1:1 w=500
[right]
big Carl, a partner in our firm
list plain
- @l1 He works in our __@l1+0.4 Miami office__
- @l2 __@l2+0.3 Our Chicago office__ does // both of Grizzly Inc.'s audits
- @l3 Carl has __@l3+0.3 never worked__ for either one
--- @ro
# Can Carl __@ro+0.3 keep the shares__?
svg h=650
<text x="400" y="40" font-weight="500">AICPA</text><text x="710" y="40" font-weight="500">SEC, PCAOB</text><text x="1020" y="40" font-weight="500">GAO</text><text x="1320" y="40" font-weight="500">DOL</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Whose audit?</text><text x="400" y="128">Every client</text><text x="710" y="128">Public</text><text x="710" y="178">company</text><text x="1020" y="128">Government</text><text x="1320" y="128">Retirement</text><text x="1320" y="178">plan</text><path class="gr" d="M0 216H1580" />
<text x="0" y="264">Can we keep</text><text x="0" y="314">the books?</text><text x="400" y="264">Yes, if they</text><text x="400" y="314">decide</text><text x="710" y="264">Never</text><text x="1020" y="264">Yes, with</text><text x="1020" y="314">safeguards</text><text x="1320" y="264">Never</text><path class="gr" d="M0 352H1580" />
<text x="0" y="400">How does</text><text x="0" y="450">it decide?</text><text x="400" y="400">Threats, and</text><text x="400" y="450">safeguards</text><text x="710" y="400">A list</text><text x="710" y="450">of bans</text><text x="1020" y="400">Threats, and</text><text x="1020" y="450">safeguards</text><text x="1320" y="400">A list</text><text x="1320" y="450">of bans</text><path class="gr" d="M0 488H1580" />
<text x="0" y="536">Can a partner in</text><text x="0" y="586">Miami own shares?</text><g data-at="n1"><text x="400" y="536" hl="n1+0.6">Yes</text></g><g data-at="n2"><text x="710" y="536" hl="n2+0.6">Yes</text></g><g data-at="n3"><text x="1020" y="536">No shares</text><text x="1020" y="586">to own</text></g><g data-at="n4"><text x="1320" y="536" hl="n4+0.6=yellow">No</text></g>
--- @em
# The Labor Department covers __@ti2* every partner__
table Who has shares of Grizzly Inc. | __@mf Member of the firm?__ | The plan's audit
- @m1 A partner, in Miami | Yes | __@m1b=yellow* A problem__
- @m2 A staff accountant, in Miami | No | __@m2b Fine__
- @m3 A staff accountant in Chicago, // who only works for other clients | Yes | __@m3b=yellow A problem__
text @m3c __@m3c+1.2 Husbands, wives, and dependents__ count, too. // And it looks at __@m4* the employer__, not only the plan
```

The Labor Department's rules are the ones that surprise people. Carl is a partner in our firm, and he owns [ti1] ten shares of Grizzly. [l1] He works in Miami. [l2] Our Chicago office does both of Grizzly's audits, for the company, and for the plan. [l3] Carl has never done any work for Grizzly, or for the plan. [ro] Can he keep the shares? For the audit of Grizzly itself, yes. [n1] The AICPA [n2] and the SEC look at the team, its bosses, and the lead partner's office, and he isn't in any of them. [n3] A county has no shares, so the GAO's column doesn't matter here. [n4] But for the plan's audit, he can't own them. [em] The Labor Department covers what it calls [mf] members of the firm. That's [ti2] every partner, wherever they work. [m1] So Carl is [m1b] a problem. [m2] A staff accountant in Miami with the same shares is [m2b] fine. [m3] But a staff accountant in Chicago is [m3b] a problem, even on other clients, because that office does the audit. [m3c] For all of these members, a husband, a wife, and dependents count, too. And notice whose shares they are. The rule looks at [m4] the employer, not only at the plan.

## It looks back, too (back)

```screen
# What if Carl __@ti1 sells them first__?
timeline 0..19 pad=0
- @o1 9 w=400 __@o1+0.3 October, Year 4__ ;; Carl sells
- @o2 14 ^ w=400 March, Year 5 ;; __@o2+0.5 The audit starts__
- @o3 span green 0..12 The year in the statements
- @o4 span gray row=2 14..18.5 The audit
list
- (x@o5) @o5 He owned shares __@o5+0.7=yellow* in the year we audit__, // so we are not independent
--- @nw
# A __@ti2* new auditor__ gets an exception
[left 38]
image signing 1:1 w=480
[right]
list numbers
- @w1 We __@w1+0.4 didn't audit__ the plan // for the year before
- @w2 The shares are __@w2+0.6 publicly traded__
- @w3 They're sold before we __@w3b* sign the letter__, // or __@w3c* start any work__
--- @od
# Until 2022, __@od+2.2=yellow one share__ was too many
big @od1 A firm couldn't take the job
list plain
- @od2 "...if even __@od2+0.4=line one partner__ of the firm held a __@od3=line single share__ // of the publicly traded stock of the sponsor // __@od4=line at any time__ during 2020, the year under audit"
small @od1 The department's own example, in its 2022 ERISA independence guidance
```

So [ti1] Carl sells his shares. [o1] He does it in October, Year 4. [o2] We start the audit in March, Year 5, so he's owned nothing for months. Is that enough? [o3] No, because the Labor Department also looks at the year that the statements cover. That's Year 4, [o5] and he owned the shares for most of it. [o4] It looks at the time of the audit, too, up to the date of our opinion. [nw] There's one exception, for [ti2] a new auditor. [w1] We didn't audit the plan the year before. [w2] The shares are publicly traded. [w3] And they're sold before we [w3b] sign the first letter, or [w3c] start any work, whichever comes first. We audit this plan every year, so that doesn't help us. [od] That exception came in 2022. Before that, one share could cost a firm the job. [od1] The department gave this example itself. [od2] A firm couldn't take the audit "if even one partner of the firm held [od3] a single share" of the employer, [od4] "at any time" in the year under audit.

## What a plan's auditor can do (fine)

```screen
# __@ti1 Not everything__ is banned
[left 38]
image tax-return 1:1 w=460
[right]
list
- (v@f1) @f1 __@f1+0.3 Other work for the employer__, // such as its tax return
- (v@f2) @f2 __@f2+0.3 An actuary__ at our firm works for the plan
- (v@f3) @f3 Somebody who __@f3+0.7 used to work__ // for the employer joins us, // and __@f3b stays off__ those years
--- @no
# But we can't __@ti2=yellow be part of the plan__
cards h=230
- @j1 ![ledger] We __@j1+0.3=yellow keep its records__ ;; Even with good oversight
- @j2 ![boss] We're its __@j2+0.6=yellow director__, // officer, or employee ;; Or the employer's
- @j3 ![coins] We're its // __@j3+0.5=yellow investment adviser__ ;; Or a promoter, // or an underwriter
```

So what can a plan's auditor still do? [ti1] Quite a lot. [f1] We can do other work for the employer, like a tax return. [f2] An actuary at our firm can work for the plan. [f3] And somebody who used to work for the employer can join us, if they've cut every tie, and [f3b] they stay off the plan's audit for the years when they worked there. [no] What we can't do is [ti2] be part of the plan, or of the employer. [j1] We can't keep the plan's records. [j2] We can't be its director, its officer, or its employee. [j3] And we can't be an investment adviser, a promoter, or an underwriter.

## Which rulebooks do you need? (which)

```screen
# Ask __@ti1* three questions__
table Ask this about the audit | If yes, add
- @e1 Does it __@e1+0.5 file with the SEC__, // like a public company? | __@e1b SEC and PCAOB__
- @e2 Is it under __@e2+0.7 the Yellow Book__? | __@e2b GAO__
- @e3 Is it __@e3+0.3 a retirement plan__ under ERISA? | __@e3b DOL__
text @e4 The AICPA is __@e4+0.6 always there__, and your state can __@e4b add rules__, too
--- @ex
# Now try __@ti2 two more audits__
[left 48]
big @u0 Sun Bear Foods' // retirement plan
list
- (v@u1) @u1 AICPA
- (x@u2) @u2 SEC and PCAOB: __@u2+0.5 not public__
- (v@u3) @u3 __@u3+0.3 DOL__
[right]
big @z0 A city that spends // federal grants
list
- (v@z1) @z1 AICPA
- (v@z2) @z2 __@z2+0.3 GAO__
- (x@z3) @z3 SEC and PCAOB: __@z3+0.6=yellow not an issuer__
```

So how do you know which rulebooks you need? You start with the AICPA's, and [ti1] ask three questions. [e1] Does the client file with the SEC, like a public company? [e1b] Add the SEC and the PCAOB. [e2] Is the audit under the Yellow Book, like a government's? [e2b] Add the GAO. [e3] Is it a retirement plan under ERISA? [e3b] Add the Labor Department. [e4] The AICPA is always there, and the state that gave you your license can [e4b] add rules of its own. [ex] Now try [ti2] two more. [u0] Sun Bear Foods has a retirement plan, too. [u1] It's the AICPA, [u2] not the SEC, because the company is private, [u3] and the Labor Department. [z0] And here's a city that spends federal grants, so its audit has to follow the Yellow Book. [z1] It's the AICPA, [z2] and the GAO. [z3] The SEC's rules stay out, however big the city is.

## Before you go (recap)

```screen
# Find __@ti1* the client__ first, and then the rules
recap
- @r1 :layers: Four rulebooks | They stack up, and __@r1+1.6* the stricter one wins__
- @r2 :book-open: Keeping the books | __@r2+1.0=yellow* Never__ for a public company, or for a plan
- @r3 :landmark: GAO | Threats, with two of its own: __@r3+1.8* bias and structural__
- @r4 :users: DOL | __@r4+1.0* Every partner__, in every office
- @r5 :calendar: DOL's dates | __@r5+1.3* The year in the statements__, too
```

Let's go over it. You find [ti1] the client first, and then the rules. [r1] The four rulebooks stack up, and the stricter one wins. [r2] Keeping the books is never allowed for a public company, or for a retirement plan. [r3] The GAO weighs threats, and two of them are its own: bias, and structural. [r4] The Labor Department covers every partner, in every office. [r5] And it looks at the whole year in the statements, not only at the time of the audit.

## See you there (outro)

[links] When a question asks about independence, look for the client first, because the client tells you which rules to use. [next] Next, a client asks its auditor for more help: with its taxes, its books, maybe a new system. We'll see which of those jobs the auditor can take. [date] Have an answer ready.
