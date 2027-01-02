---
number: 11.7
title: Inside the line, or outside it?
subtitle: The boundaries of Bear Co.'s payroll system
bear: laptop
spoken: shine
links: The System Description: the chapter, its practice questions, and a simulation
---

## The file that went to the wrong bakery (hook)

```screen
# A SOC 2 report is about __@sy one system__, not a whole company
[left 38]
image pace-out-the-boundary 1:1 w=500
[right]
big @dr Somebody draws a line around it
list plain
- @in What is __@in+0.3 inside__
- @ou And what is __@ou+0.3 not__
text @bd The __@bd+0.3* boundaries of the system__
--- @bk
# Bear Co. loads a new client's records
[left 38]
image bakery 1:1 w=480
[right]
big @em A bakery with ((@em2 30 employees))
text @b1 Their bank accounts go // to __@wr=yellow a different bakery__
--- @b2
# The report was clean, and __@b4b=yellow the file still got out__
[left 38]
image worried 1:1 w=480
[right]
text @b2 Bear Co.'s SOC 2 report: // security, with __@cl a clean opinion__
text @b3 Did the auditors miss it?
big @b4 They __@b4+0.3=yellow never looked there__
text @nt And nobody had __@nt+0.3 told the bakery__
```

A {SOC 2|sock two} report is about [sy] one system of a company, and never about the whole company. So [dr] somebody has to draw a line around that system, and say what's [in] inside it, [ou] and what isn't. That line is called [bd] the boundaries of the system. Here's what can happen when nobody tells the customer where it runs. [pause 0.8] [bk] A bakery signs up with Bear. To get it started, a team at Bear loads the records of its [em] [em2] 30 employees, [b1] and the file, with everybody's bank account in it, goes to [wr] a different bakery. The owner's furious. [b2] Bear has a {SOC 2|sock two} report about security, with [cl] a clean opinion. [b3] So how did the auditors miss this? [b4] They never looked there, [b4b] because that team's work wasn't part of the system that the report was about. And [nt] nobody had told the bakery that. [title] In this video, we'll draw the line round Bear's payroll system, and put ten things on one side of it or the other.

## The paper that says where the line is (desc)

```screen
# The line is drawn in __@sd* the system description__
[left 38]
image owner-writes-the-story 1:1 w=500
[right]
text @sd A section of __@sd+0.6 the SOC report__
big @mg __@mg+0.3 Management__ writes it
list plain
- @t1 What the __@t1+0.3 service__ is
- @t2 What it is __@t2+0.3 made of__
- @t3 Where it __@t3+0.3 stops__
--- @s2
# SOC 1 and SOC 2 describe __@two different things__
table | <SOC 1 | <SOC 2
- @s2 It covers | <What can change __@s1b customers' financial statements__ | <__@s2b The description criteria__, a fixed list
- @op You ask | <Is it __@op1 fairly presented__? | <Does it __@op2 follow the criteria__?
--- @ce
# The opinion stops __@only where the line stops__
[left 38]
image user-auditor-reads-report 1:1 w=480
[right]
big @ce The customer reads it // to learn __@ce2 what was checked__
text @rest Anything outside: __@rest2=yellow no opinion at all__
```

So where is that line written down? In a section of the {SOC|sock} report called [sd] the system description. [mg] Management writes it, and it tells a customer three things. [t1] What the service is. [t2] What it's made of. [t3] And where it stops. [s2] In a {SOC 2|sock two}, management follows a fixed list of points, called [s2b] the description criteria. In a {SOC 1|sock one}, it describes [two] something narrower: [s1b] the parts that matter to the customers' financial statements. [op] So in a {SOC 1|sock one}, you ask whether the description is [op1] fairly presented, and in a {SOC 2|sock two}, whether it [op2] follows the criteria. [ce] Either way, customers read it to learn [ce2] what was checked. The auditor's opinion covers [only] what's inside the line. [rest] About anything outside, [rest2] it says nothing at all.

## Follow one pay run (follow)

```screen
# __@mn Management__ draws the line, and __@yo you check it__
[left 38]
image photo-against-room 1:1 w=500
[right]
big @fo First, follow __@fo+0.3 one pay run__
text @fo2 From the beginning to __@fo2+0.3 the end__
--- @w1
# This is what it takes to __@wk2 pay somebody__
svg h=612
<g style="font-size:1.12em">
<g data-at="w1"><picture name="clock" x="110" y="186" width="150" height="150" /><text x="110" y="238" text-anchor="middle" font-weight="500" hl="w1+0.3">Time clocks</text><text x="110" y="284" style="fill:var(--quiet)" text-anchor="middle">Employers'</text></g>
<road y="116" from="180" to="372" data-at="w2" />
<g data-at="w2"><picture name="laptops" x="445" y="186" width="150" height="150" /><text x="445" y="238" text-anchor="middle" font-weight="500" hl="w2+0.6">Client portal</text></g>
<road y="116" from="518" to="705" data-at="w3" />
<g data-at="w3"><picture name="calculator-tape" x="775" y="186" width="150" height="150" /><text x="775" y="238" text-anchor="middle" font-weight="500" hl="w3+0.4">Payroll program</text></g>
<g data-at="w4"><picture name="database" x="445" y="462" width="150" height="150" /><text x="445" y="514" text-anchor="middle" font-weight="500" hl="w4+1.2">Database</text></g>
<g data-at="w5"><picture name="servers" x="775" y="462" width="150" height="150" /><text x="775" y="514" text-anchor="middle" font-weight="500" hl="w5+0.6">Servers</text><text x="775" y="560" style="fill:var(--quiet)" text-anchor="middle">Kingfisher Industries</text></g>
<road y="116" from="845" to="1035" data-at="w6" />
<g data-at="w6"><picture name="envelope" x="1105" y="186" width="150" height="150" /><text x="1105" y="238" text-anchor="middle" font-weight="500" hl="w6+0.8">Bank file</text></g>
<road y="116" from="1175" to="1370" data-at="w7" />
<g data-at="w7"><picture name="bank" x="1440" y="186" width="150" height="150" /><text x="1440" y="238" text-anchor="middle" font-weight="500" hl="w7+0.6">The bank</text></g>
</g>
```

[mn] Management draws this line, and [yo] you check it. So before you look at theirs, [fo] follow one pay run [fo2] from the beginning to the end. [w1] An employer's time clocks count the hours. [w2] Somebody at the employer uploads them to Bear's portal. [w3] The payroll program works out what everybody's owed, [w4] with the pay rates in Bear's database. [w5] All of that runs on servers in Kingfisher's data center. [w6] Then the program makes a file, [w7] and sends it to the bank, and the bank pays people. That's one walkthrough. Now you know what it takes to [wk2] pay somebody.

## Three more ways to find the parts (ways)

```screen
# A walkthrough is __@wa=yellow not enough__
buckets h=230
- @q1 ![interview-the-teams] Ask ;; __@q1b* Inquiry__
  - @q1c Never enough // __@q1d=yellow on its own__
- @q2 ![three-folders] Read ;; __@q2b* Inspection__
  - @q2c Contracts, the vendor list, // the __@q2d network diagram__
- @q3 ![it-auditor-at-rack] Look ;; __@q3b* Observation__
  - @q3c Is the thing // __@q3d really there__?
--- @wn
# There today is not the same as __@yr=yellow working all year__
[left 38]
image samples-through-the-year 1:1 w=480
[right]
big @wn You saw that it __@wn2 exists__
text @te You have not seen that it // __@te2=yellow worked every month__
text @ts That takes __@ts2 tests__, later on
```

A walkthrough shows how the pieces join up. But if [wa] you stopped there, you'd miss some. So you use three more ways. [q1] You ask the people who run the system. That's called [q1b] inquiry, and it's [q1c] never enough [q1d] on its own, because people forget things. [q2] You read, and that's [q2b] inspection. [q2c] The contracts say what was promised. The list of vendors, and [q2d] the network diagram, show you parts that nobody mentioned. [q3] And you look. That's [q3b] observation. [q3c] Is the thing in the description [q3d] really there? [wn] One warning, though. All of this shows you that something [wn2] exists. [te] It doesn't show you that it [yr] [te2] worked all year. [ts] That takes [ts2] tests, and they come later.

## One question draws the line (line)

```screen
# __@oq One question__ draws the line
[left 38]
image in-or-out-of-payroll 1:1 w=500
[right]
big @ne Is it needed...
list numbers
- @n1 to __@n1+0.3 provide the service__?
- @n2 or to __@n2+0.3 keep a promise__ // that Bear Co. makes about it?
--- @ln
# Without these, __@nb nobody gets paid__
svg h=612
<g style="font-size:1.12em">
<path data-at="ln!" data-fx="draw" data-d="2" pathLength="1000" stroke-dasharray="1000" d="M320 4H1230Q1270 4 1270 44V564Q1270 604 1230 604H320Q280 604 280 564V44Q280 4 320 4Z" fill="none" stroke="var(--green)" stroke-width="5" />
<picture name="clock" x="110" y="186" width="150" height="150" /><text x="110" y="238" text-anchor="middle" font-weight="500">Time clocks</text><text x="110" y="284" style="fill:var(--quiet)" text-anchor="middle">Employers'</text>
<road y="116" from="180" to="372" data-at="start" />
<road y="116" from="518" to="705" data-at="start" />
<road y="116" from="845" to="1035" data-at="start" />
<road y="116" from="1175" to="1370" data-at="start" />
<picture name="laptops" x="445" y="186" width="150" height="150" /><text x="445" y="238" text-anchor="middle" font-weight="500" hl="i1">Client portal</text>
<picture name="calculator-tape" x="775" y="186" width="150" height="150" /><text x="775" y="238" text-anchor="middle" font-weight="500" hl="i2">Payroll program</text>
<picture name="envelope" x="1105" y="186" width="150" height="150" /><text x="1105" y="238" text-anchor="middle" font-weight="500">Bank file</text>
<picture name="bank" x="1440" y="186" width="150" height="150" /><text x="1440" y="238" text-anchor="middle" font-weight="500">The bank</text>
<picture name="database" x="445" y="462" width="150" height="150" /><text x="445" y="514" text-anchor="middle" font-weight="500" hl="i3">Database</text>
<picture name="servers" x="775" y="462" width="150" height="150" /><text x="775" y="514" text-anchor="middle" font-weight="500">Servers</text><text x="775" y="560" style="fill:var(--quiet)" text-anchor="middle">Kingfisher Industries</text>
</g>
--- @kf
# Carved out, but __@kfs2 still inside__
[left 38]
image servers 1:1 w=460
[right]
text @cv The servers of Kingfisher Industries // are __@cv+0.3* carved out__
table @cd Carving out decides | 
- @cd Whose controls you test | <__@cd2 Yes__
- @cs What the system is | <__@cs2=yellow No__
text @kfs So the description says // __@who who runs them__
--- @ck
# The clocks and the bank are __@bk2 outside__
svg h=612
<g style="font-size:1.12em">
<path d="M320 4H1230Q1270 4 1270 44V564Q1270 604 1230 604H320Q280 604 280 564V44Q280 4 320 4Z" fill="none" stroke="var(--green)" stroke-width="5" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="clock" x="110" y="186" width="150" height="150" /></g><text x="110" y="238" text-anchor="middle" font-weight="500" class="ax" hl="ck2">Time clocks</text><text x="110" y="284" style="fill:var(--quiet)" text-anchor="middle">Employers'</text>
<road y="116" from="180" to="372" data-at="start" />
<road y="116" from="518" to="705" data-at="start" />
<road y="116" from="845" to="1035" data-at="start" />
<road y="116" from="1175" to="1370" data-at="start" />
<road y="116" from="180" to="372" data-at="rdy" class="green" />
<picture name="laptops" x="445" y="186" width="150" height="150" /><text x="445" y="238" text-anchor="middle" font-weight="500">Client portal</text>
<picture name="calculator-tape" x="775" y="186" width="150" height="150" /><text x="775" y="238" text-anchor="middle" font-weight="500">Payroll program</text>
<picture name="envelope" x="1105" y="186" width="150" height="150" /><text x="1105" y="238" text-anchor="middle" font-weight="500">Bank file</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bank" x="1440" y="186" width="150" height="150" /></g><text x="1440" y="238" text-anchor="middle" font-weight="500" class="ax" hl="bk2">The bank</text>
<picture name="database" x="445" y="462" width="150" height="150" /><text x="445" y="514" text-anchor="middle" font-weight="500">Database</text>
<picture name="servers" x="775" y="462" width="150" height="150" /><text x="775" y="514" text-anchor="middle" font-weight="500">Servers</text><text x="775" y="560" style="fill:var(--quiet)" text-anchor="middle">Kingfisher Industries</text>
</g>
```

So where does the line go? There's [oq] one question to ask about each thing. [ne] Is it needed [n1] to provide the service, [n2] or to keep the promises that Bear makes about it? [ln] [i1] The portal, [i2] the program, and [i3] the database are easy. Without them, [nb] nobody gets paid. [kf] Now, what about Kingfisher's servers? Bear [cv] carved Kingfisher out, so you might want to put them outside. Don't. Carving out decides [cd] whose controls [cd2] you test. It doesn't decide [cs] what [cs2] the system is. The payroll runs on those servers, so they're [kfs2] inside, [kfs] and the description has to say [who] who runs them. [ck] And [ck2] the time clocks belong to the employers. Bear can't pay anybody without the hours, but they [rdy] show up ready to use. So the clocks are outside, and so is [bk2] the bank.

## What crosses the line (cross)

```screen
# The hard part is __@hp what goes across__
svg h=612
<g style="font-size:1.12em">
<path d="M320 4H1230Q1270 4 1270 44V564Q1270 604 1230 604H320Q280 604 280 564V44Q280 4 320 4Z" fill="none" stroke="var(--green)" stroke-width="5" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="clock" x="110" y="186" width="150" height="150" /></g><text x="110" y="238" text-anchor="middle" font-weight="500" class="ax">Time clocks</text><text x="110" y="284" style="fill:var(--quiet)" text-anchor="middle">Employers'</text>
<road y="116" from="180" to="372" data-at="start" />
<road y="116" from="518" to="705" data-at="start" />
<road y="116" from="845" to="1035" data-at="start" />
<road y="116" from="1175" to="1370" data-at="start" />
<picture name="laptops" x="445" y="186" width="150" height="150" /><text x="445" y="238" text-anchor="middle" font-weight="500" hl="x1b">Client portal</text>
<picture name="calculator-tape" x="775" y="186" width="150" height="150" /><text x="775" y="238" text-anchor="middle" font-weight="500">Payroll program</text>
<picture name="envelope" x="1105" y="186" width="150" height="150" /><text x="1105" y="238" text-anchor="middle" font-weight="500" hl="x2b">Bank file</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bank" x="1440" y="186" width="150" height="150" /></g><text x="1440" y="238" text-anchor="middle" font-weight="500" class="ax" hl="bkd">The bank</text>
<picture name="database" x="445" y="462" width="150" height="150" /><text x="445" y="514" text-anchor="middle" font-weight="500">Database</text>
<picture name="servers" x="775" y="462" width="150" height="150" /><text x="775" y="514" text-anchor="middle" font-weight="500">Servers</text><text x="775" y="560" style="fill:var(--quiet)" text-anchor="middle">Kingfisher Industries</text>
<road y="116" from="180" to="372" data-at="x1" class="green" />
<road y="116" from="1175" to="1370" data-at="x2" class="green" />
</g>
--- @x3
# One thing crosses from a system that is outside
svg h=612
<g style="font-size:1.12em">
<path d="M320 4H1230Q1270 4 1270 44V564Q1270 604 1230 604H320Q280 604 280 564V44Q280 4 320 4Z" fill="none" stroke="var(--green)" stroke-width="5" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="clock" x="110" y="186" width="150" height="150" /></g><text x="110" y="238" text-anchor="middle" font-weight="500" class="ax">Time clocks</text><text x="110" y="284" style="fill:var(--quiet)" text-anchor="middle">Employers'</text>
<road y="116" from="180" to="372" data-at="start" />
<road y="116" from="518" to="705" data-at="start" />
<road y="116" from="845" to="1035" data-at="start" />
<road y="116" from="1175" to="1370" data-at="start" />
<picture name="laptops" x="445" y="186" width="150" height="150" /><text x="445" y="238" text-anchor="middle" font-weight="500">Client portal</text>
<picture name="calculator-tape" x="775" y="186" width="150" height="150" /><text x="775" y="238" text-anchor="middle" font-weight="500">Payroll program</text>
<picture name="envelope" x="1105" y="186" width="150" height="150" /><text x="1105" y="238" text-anchor="middle" font-weight="500">Bank file</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bank" x="1440" y="186" width="150" height="150" /></g><text x="1440" y="238" text-anchor="middle" font-weight="500" class="ax">The bank</text>
<picture name="database" x="445" y="462" width="150" height="150" /><text x="445" y="514" text-anchor="middle" font-weight="500">Database</text>
<picture name="servers" x="775" y="462" width="150" height="150" /><text x="775" y="514" text-anchor="middle" font-weight="500">Servers</text>
<g data-at="x3"><g style="filter:grayscale(1) opacity(0.5)"><picture name="id-badge" x="1440" y="462" width="150" height="150" /></g><text x="1440" y="514" text-anchor="middle" font-weight="500" class="ax" hl="hout">HR system</text><text x="1440" y="560" style="fill:var(--quiet)" text-anchor="middle">Bear Co.'s own</text></g>
<g data-at="x4!"><picture name="letter" x="1105" y="462" width="150" height="150" /><text x="1105" y="514" text-anchor="middle" font-weight="500">Notice</text><text x="1105" y="560" style="fill:var(--quiet)" text-anchor="middle">Somebody left</text></g>
<road y="392" from="1375" to="1170" data-at="x4+0.3" class="green" />
</g>
--- @gone
# If the notice stops, __@gn=yellow the login stays open__
[left 38]
image left-but-still-has-keys 1:1 w=480
[right]
text @gone Somebody who left can // __@gn2=yellow still open the payroll__
table What is it? | 
- @x5 The HR system | <__@x5b=black Outside__
- @x6 Its notice to IT | <__@x6b Inside__
```

The hard part is [hp] what goes across. [x1] The hours come in. Once they're [x1b] in the portal, they're Bear's to look after. [x2] The bank file goes out. [x2b] Making it and sending it are inside. What [bkd] the bank does with it is outside. And here's one that people get wrong. [x3] Bear has an {HR|H R} system, for its own staff. It has nothing to do with paying the bakery's people, so it's [hout] outside. But say that somebody leaves Bear. [x4] The {HR|H R} system sends a notice to IT, and that's what tells IT to shut off the login. [gone] If that notice stops, a person who doesn't work there any more [gn] can still [gn2] open the payroll. So [x5] the system's [x5b] outside, and [x6] the notice is [x6b] inside.

## What the draft left out (draft)

```screen
# What is missing from __@dr2 Bear Co.'s draft__?
[left 47]
doc Bear Co.'s draft ;; What is inside
- Portal, program, database
- Servers at Kingfisher Industries
[right]
doc @yn Your notes ;; What you saw at Bear Co.
- All of those, and two more
- @g1 (hl@g1+0.5) A tool that watches for break-ins
- @g2 (hl@g2+0.5) A phone line for clients' problems
[full]
text @bs Bear Co. says: __@bs+0.5=line "Those are not payroll"__
--- @g3
# The __@pr promise__ puts both of them inside
cards h=250
- @g1b ![guard-dog-and-camera] The security tool ;; How Bear Co. __@g1c keeps the promise__
- @g2b ![headphones] The phone line ;; How it hears // that __@g2c something is wrong__
text @np Neither one pays anybody, but Bear Co. __@sec promises security__
--- @tl
# You say what is missing. __@bc Bear Co. writes it__
[left 38]
image typewriter 1:1 w=440
[right]
big @tl You __@tl+0.3 tell Bear Co.__ // what you found
text @yw If you wrote it, you would be // __@yw2=yellow checking your own work__
```

Now look at the line that Bear drew. This is [dr2] its draft, and [yn] these are your notes, from the network diagram and from walking around. What's missing? [g1] There's a tool that watches for break-ins, and looks for weak spots. [g2] And there's a phone line that clients call when something's wrong. [bs] Bear says that those aren't payroll. [g3] [np] And it's true, neither one pays anybody. But remember the second half of the question. Bear [sec] promises security. [g1b] The tool is how it [g1c] keeps that promise, [g2b] and the phone line is how it [g2c] hears that something's gone wrong. So [pr] both of them are inside. [tl] You tell Bear what you found, and [bc] Bear changes the draft. You don't write it. [yw] If you did, you'd be [yw2] checking your own work.

## Three more things to place (guess)

```screen
# Three things are __@th left__
cards h=250
- @v1 ![bills] __@v1b The billing system__ ;; It sends clients // their invoices
- @v2 ![team] __@v2b The new-client team__ ;; It loads new records, // with its own tools
- @v3 ![mop-bucket] __@v3b The cleaners__ ;; They clean // the offices
text @aq Needed for __@aq1 the service__, or for __@aq2 a promise__?
--- @ans
# All three are __@ans+0.5 outside__
svg h=612
<path d="M320 4H1230Q1270 4 1270 44V564Q1270 604 1230 604H320Q280 604 280 564V44Q280 4 320 4Z" fill="none" stroke="var(--green)" stroke-width="5" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="clock" x="110" y="136" width="104" height="104" /></g><text x="110" y="182" text-anchor="middle" font-weight="500" class="ax">Time clocks</text><text x="110" y="222" class="ax" text-anchor="middle">Employers'</text>
<road y="90" from="180" to="372" data-at="start" />
<road y="90" from="518" to="705" data-at="start" />
<road y="90" from="845" to="1035" data-at="start" />
<road y="90" from="1175" to="1370" data-at="start" />
<picture name="laptops" x="445" y="136" width="104" height="104" /><text x="445" y="182" text-anchor="middle" font-weight="500">Client portal</text>
<picture name="calculator-tape" x="775" y="136" width="104" height="104" /><text x="775" y="182" text-anchor="middle" font-weight="500">Payroll program</text>
<picture name="envelope" x="1105" y="136" width="104" height="104" /><text x="1105" y="182" text-anchor="middle" font-weight="500">Bank file</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bank" x="1440" y="136" width="104" height="104" /></g><text x="1440" y="182" text-anchor="middle" font-weight="500" class="ax">The bank</text>
<picture name="database" x="445" y="352" width="104" height="104" /><text x="445" y="398" text-anchor="middle" font-weight="500">Database</text>
<picture name="servers" x="775" y="352" width="104" height="104" /><text x="775" y="398" text-anchor="middle" font-weight="500">Servers</text>
<picture name="letter" x="1105" y="352" width="104" height="104" /><text x="1105" y="398" text-anchor="middle" font-weight="500">Notice</text><text x="1105" y="436" class="ax" text-anchor="middle">Somebody left</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="id-badge" x="1440" y="352" width="104" height="104" /></g><text x="1440" y="398" text-anchor="middle" font-weight="500" class="ax">HR system</text><text x="1440" y="436" class="ax" text-anchor="middle">Bear Co.'s own</text>
<road y="306" from="1375" to="1170" data-at="start" />
<picture name="guard-dog-and-camera" x="610" y="548" width="92" height="92" /><text x="610" y="592" text-anchor="middle" font-weight="500">Security tool</text>
<picture name="headphones" x="940" y="548" width="92" height="92" /><text x="940" y="592" text-anchor="middle" font-weight="500">Service line</text>
<g data-at="a1!"><g style="filter:grayscale(1) opacity(0.5)"><picture name="bills" x="110" y="352" width="104" height="104" /></g><text x="110" y="398" text-anchor="middle" font-weight="500" class="ax" hl="a1+0.5">Billing system</text></g>
<g data-at="a2!"><g style="filter:grayscale(1) opacity(0.5)"><picture name="team" x="110" y="548" width="92" height="92" /></g><text x="110" y="592" text-anchor="middle" font-weight="500" class="ax" hl="a2+0.5">New-client team</text></g>
<g data-at="a3!"><g style="filter:grayscale(1) opacity(0.5)"><picture name="mop-bucket" x="1440" y="548" width="92" height="92" /></g><text x="1440" y="592" text-anchor="middle" font-weight="500" class="ax" hl="a3+0.5">Cleaners</text></g>
--- @rd
# A client could think that __@cv2=yellow these two were covered__
[left 38]
image small-shops-online-books 1:1 w=480
[right]
list plain
- @s1 __@s1+0.3 Billing__
- @s2 Loading __@s2+0.3 new clients' records__
big @ns The description says it: // __@ns2 not part of the system__
```

There are [th] three left. [v1] [v1b] The billing system sends clients their invoices. [v2] [v2b] The new-client team loads the records when somebody signs up, and it has its own tools for that. [v3] And [v3b] a company cleans the offices. [aq] Ask the same question about each one. Is it needed for [aq1] the service, or for [aq2] a promise? [pause 1.5] [ans] All three are outside. [a1] Bear can pay people without sending an invoice. [a2] The new-client team is a separate team with separate tools, and once it's finished, the payroll runs without it. [a3] And the cleaners have nothing to do with it. [rd] But look at the first two again. A client could easily think that [cv2] they were covered. [s1] So for billing, [s2] and for new clients, [ns] the description has to say it in so many words: [ns2] this is not part of the system.

## The sentence that was missing (say)

```screen
# One sentence would have __@al told the bakery__
doc The description ;; Bear Co.'s payroll system
- @p1 The system includes the client portal, the payroll program, and the servers.
- @p2 (hl@p2+1) It does not include the loading of a new client's records.
--- @q1
# It would not have stopped the mistake
[left 38]
image greta 1:1 w=480
[right]
text @q1 The file still goes // to __@q1b=yellow the wrong place__
text @q2 But the owner reads it, and asks:
big @q2b "Then __@q2c who checks that part__?"
--- @q3
# __@wl Where is the line__? The reader has to know
[left 38]
image soc-trust-boundary 1:1 w=500
[right]
list plain
- @q3 Bear Co. should have __@q3b written it__
- @q4 Its auditors should have __@q4b asked for it__
text @q5 The opinion covers __@q5b only what is inside__
```

And that's what went wrong for the bakery. Bear was [al] allowed to leave that team out. [p1] The description said what was inside, [p2] and it never said this. [q1] Now, a sentence doesn't stop a file from going to [q1b] the wrong place. [q2] But the owner would have read it, and asked, [q2b] "Then [q2c] who checks that part?" [q3] Bear should've [q3b] written it, and [q4] its auditors should've [q4b] asked for it. [q5] The opinion only covers [q5b] what's inside the line, so the reader has to know [wl] where that line is.

## Five kinds of things (five)

```screen
# In a SOC 2, look for __@fk five kinds__ of things
table Kind | <At Bear Co.
- @k1 __@k1+0.3 Infrastructure__ | <__@k1b=line Servers__ and the __@k1c=line network__
- @k2 __@k2+0.3 Software__ | <The __@k2b=line portal__ and the __@k2c=line payroll program__
- @k3 __@k3+0.3 People__ | <Those who __@k3b=line run it__, __@k3c=line watch it__, and __@k3d=line answer the phone__
- @k4 __@k4+0.3 Procedures__ | <__@k4b=line Shutting off a login__ when somebody leaves
- @k5 __@k5+0.3 Data__ | <__@k5b=line Hours__, __@k5c=line pay rates__, and the __@k5d=line bank file__
--- @pile
# Two of the five are __@pc=yellow only a pile of computers__
[left 38]
image computer-box 1:1 w=460
[right]
text @pile Servers and programs __@p3=yellow alone__
big @sys A __@sys+0.3 system__ has people, // procedures, and data too
```

How do you know that you haven't forgotten something? For a {SOC 2|sock two}, there are [fk] five kinds of things to look for. We've got all of them already. [k1] Infrastructure is the [k1b] servers and the [k1c] network. [k2] Software is the [k2b] portal and the [k2c] program. [k3] People are the ones who [k3b] run it, [k3c] watch it, and [k3d] answer the phone. [k4] Procedures are what they do, like [k4b] shutting off a login when that notice comes. [k5] And data is the [k5b] hours, the [k5c] pay rates, and the [k5d] bank file. [pile] If the draft only has [p3] the first two, it's described [pc] a pile of computers. It hasn't described [sys] a system.

## A promise about secrets moves the line (life)

```screen
# A new promise can __@mv move the line__
[left 38]
image payslips-sealed 1:1 w=480
[right]
text @so So far, Bear Co. promises security
big @co Now add // __@co+0.3* confidentiality__ or __@pv* privacy__
text @wh Follow the data through // __@wh+0.3 its whole life__
--- @l1
# The line follows the data __@nd until it is destroyed__
timeline 0..4 pad=0
- @l1 0 Comes in ;; Through // the portal
- @l2 1 Used ;; To work out // the pay
- @l3 2 Kept ;; Database, and // a storage room
- @l4 3 Shared ;; With // the bank
- @l5 4 Destroyed ;; In a // shredder
- @dbo span gray 0..2 A line that stops at the database
- @full span row=2 green 0..4 The data's whole life
```

One more thing can [mv] move the line. [so] So far, Bear promises security. Say that it also promises [co] confidentiality, [pv] or privacy. Then it isn't enough to look at the place where people work with the data. [wh] You follow the data through its whole life. [l1] It comes in through the portal. [l2] It's used to work out the pay. [l3] It's kept, in the database, and at Bear also on paper, in a storage room. [l4] It's shared, with the bank. [l5] And one day, somebody puts that paper in a shredder. [dbo] If Bear's line stops at the database, the system in the description is too small. [full] The storage room and the shredder are inside too, [nd] because the promise lasts until the data is gone.

## Before you agree with the line (recap)

```screen
# Before you agree with __@rc management's line__
recap
- @r1 :file-text: The line | @r1b The opinion covers __@r1b+0.4* only what is inside__
- @r2 :route: Your own look | @r2b __@r2b+0.4* Follow, ask, read, and look__
- @r3 :circle-check: Inside | What __@r3b* the service__ or __@r3c* a promise__ needs
- @r4 :server: Carved out | @r4b __@r4b+0.4* Still part of the system__
- @r5 :arrow-left-right: The edge | @r5b Look at __@r5b+0.3* what crosses__
- @r6 :recycle: Secrets | @r6b Follow the data through __@r6b+0.4* its whole life__
```

So before you agree with [rc] management's line, go through this. [r1] The opinion covers [r1b] only what's inside, so the line matters to every reader. [r2] Learn the system for yourself. [r2b] Follow one transaction, ask, read, and look. [r3] Inside is whatever [r3b] the service needs, and whatever [r3c] a promise needs. [r4] A company that's carved out [r4b] still counts as part of the system. [r5] At the edge, [r5b] look at what crosses. [r6] And when the promise is confidentiality or privacy, [r6b] follow the data through its whole life.

## Where to go next (outro)

[links] So ask if the service needs it, then ask if the promise needs it, and if a reader could get it wrong, say so. [next] In the next video, we'll read all of Polar's draft description, one line at a time, and mark up what has to change.
