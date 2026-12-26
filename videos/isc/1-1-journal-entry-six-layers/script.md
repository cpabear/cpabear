---
number: 1.1
title: One journal entry, // six layers of technology
subtitle: Who can change the number, and which log would notice
bear: books
question: MCQ-ISC-00006
---

## The entry that changed over the weekend (hook)

```screen
# The same entry, on Friday and on Monday
[left 50]
doc Friday, 5 p.m. ;; Entry 2207
- @fri Accounts receivable | $40,000
- @fri+0.4 Sales revenue | $40,000
[right]
doc Monday, 9 a.m. ;; Entry 2207
- @mon (hl@mon+0.8) Accounts receivable | $90,000
- @mon+0.4 (hl@mon+0.8) Sales revenue | $90,000
[full]
note @log The accounting system's log ;; Nobody signed in all weekend
```

On Friday afternoon, the controller at Polar Inc. approves a journal entry. [fri] It records a sale of $40,000. [mon] On Monday morning, the same entry says $90,000. The debits still equal the credits, so nothing looks broken. [log] And the accounting system keeps a log of everything that people do in it. All weekend, nobody signed in. But somebody changed that number. So where were they standing? [title] In this video, we'll go down through the six layers of technology under that one entry, and find the three places where somebody could've changed it, and the log that would've noticed.

## Six layers (stack)

```screen
# Your entry stands on six layers
svg h=668
<path d="M10 556L330 463L650 556L650 576L330 669L10 576Z" fill="#ffffff" /><g data-at="hw" data-fx="fade"><path d="M20 556L330 468L640 556L330 644Z" fill="var(--building)" /><path d="M20 556L330 644L330 664L20 576Z" fill="var(--ahead)" /><path d="M330 644L640 556L640 576L330 664Z" fill="var(--line)" /><text x="720" y="569" font-weight="500">Hardware and facilities</text><text x="1130" y="569" class="ax">Servers, storage, the building</text></g>
<path d="M10 464L330 371L650 464L650 484L330 577L10 484Z" fill="#ffffff" /><g data-at="vm" data-fx="fade"><path d="M20 464L330 376L640 464L330 552Z" fill="var(--building)" /><path d="M20 464L330 552L330 572L20 484Z" fill="var(--ahead)" /><path d="M330 552L640 464L640 484L330 572Z" fill="var(--line)" /><text x="720" y="477" font-weight="500">Virtualization</text><text x="1130" y="477" class="ax">Makes one machine act like many</text></g>
<path d="M10 372L330 279L650 372L650 392L330 485L10 392Z" fill="#ffffff" /><g data-at="os" data-fx="fade"><path d="M20 372L330 284L640 372L330 460Z" fill="var(--building)" /><path d="M20 372L330 460L330 480L20 392Z" fill="var(--ahead)" /><path d="M330 460L640 372L640 392L330 480Z" fill="var(--line)" /><text x="720" y="385" font-weight="500">Operating system</text><text x="1130" y="385" class="ax">Runs the computer</text></g>
<path d="M10 280L330 187L650 280L650 300L330 393L10 300Z" fill="#ffffff" /><g data-at="mid" data-fx="fade"><path d="M20 280L330 192L640 280L330 368Z" fill="var(--building)" /><path d="M20 280L330 368L330 388L20 300Z" fill="var(--ahead)" /><path d="M330 368L640 280L640 300L330 388Z" fill="var(--line)" /><text x="720" y="293" font-weight="500">Middleware</text><text x="1130" y="293" class="ax">What every program needs</text></g>
<path d="M10 188L330 95L650 188L650 208L330 301L10 208Z" fill="#ffffff" /><g data-at="app" data-fx="fade"><path d="M20 188L330 100L640 188L330 276Z" fill="var(--building)" /><path d="M20 188L330 276L330 296L20 208Z" fill="var(--ahead)" /><path d="M330 276L640 188L640 208L330 296Z" fill="var(--line)" /><text x="720" y="201" font-weight="500">Application</text><text x="1130" y="201" class="ax">The program that people use</text></g>
<path d="M10 96L330 3L650 96L650 116L330 209L10 116Z" fill="#ffffff" /><g data-at="data" data-fx="fade"><path d="M20 96L330 8L640 96L330 184Z" fill="var(--building)" /><path d="M20 96L330 184L330 204L20 116Z" fill="var(--ahead)" /><path d="M330 184L640 96L640 116L330 204Z" fill="var(--line)" /><path d="M205 96L330 60.5L455 96L330 131.5Z" fill="#ffffff" /><path d="M252.5 96l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M283.7 104.9l77.5 -22" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M314.9 113.7l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><rect data-at="safe" data-fx="sweep" x="1124" y="99" width="414" height="16" fill="var(--marker)" /><text x="720" y="109" font-weight="500">Data</text><text x="1130" y="109" class="ax"><tspan data-at="safe" data-fx="ink" data-hide="1">The entry and the balances</tspan></text></g>
```

[data] At the top is the data, which is the entry itself. That's the part that you care about. [app] It belongs to an application. That's the program that the accountants open every morning. [mid] Under that is a layer called middleware. We'll come back to it in a minute. [os] Next is the operating system, like Windows or Linux. It runs the computer, and it decides who can sign in to it. [vm] Then there's virtualization, which lets one machine act like many. [hw] And at the bottom are the things that you could touch. The servers, the storage, the network equipment, and the building that they're in. Every layer depends on all the ones below it. [safe] So that $40,000 is only as safe as everything that it's standing on.

## The one in the middle (middle)

```screen
# Middleware works for the programs, not for you
svg h=620
<text x="0" y="66" font-weight="500">Applications</text><g data-at="t1" data-fx="fade"><text x="0" y="112" class="ax sm">People open it</text></g><icon name="shopping-cart" x="625" y="0" size="72" /><text x="625" y="124" text-anchor="middle" class="sm">Purchasing</text><icon name="banknote" x="1060" y="0" size="72" /><text x="1060" y="124" text-anchor="middle" class="sm">Payroll</text><icon name="notebook-pen" x="1475" y="0" size="72" /><text x="1475" y="124" text-anchor="middle" class="sm">Accounting</text>
<path class="gr" d="M0 172H1680" />
<rect data-at="mid" data-fx="sweep" x="-6" y="296" width="206" height="16" fill="var(--marker)" /><text x="0" y="306" font-weight="500">Middleware</text><g data-at="t3" data-fx="fade"><text x="0" y="352" class="ax sm">Works for the programs</text></g>
<g data-at="db" data-fx="fade"><icon name="database" x="625" y="218" size="72" /><text x="625" y="342" text-anchor="middle" class="sm">Database management system</text><text x="625" y="384" text-anchor="middle" class="ax sm">Stores the data</text></g>
<g data-at="srv" data-fx="fade"><icon name="server-cog" x="1060" y="218" size="72" /><text x="1060" y="342" text-anchor="middle" class="sm">Application server</text><text x="1060" y="384" text-anchor="middle" class="ax sm">Runs the programs</text></g>
<g data-at="int" data-fx="fade"><icon name="arrow-left-right" x="1475" y="218" size="72" /><text x="1475" y="342" text-anchor="middle" class="sm">Integration software</text><text x="1475" y="384" text-anchor="middle" class="ax sm">Carries data between them</text></g>
<path class="gr" d="M0 434H1680" />
<text x="0" y="546" font-weight="500">Operating system</text><g data-at="t2" data-fx="fade"><text x="0" y="592" class="ax sm">Runs the computer</text></g><icon name="monitor-cog" x="1060" y="480" size="72" /><text x="1060" y="604" text-anchor="middle" class="sm">Windows or Linux</text>
```

[mid] Now back to the middle one, because the exam likes it. Middleware does the jobs that every program needs, so nobody has to build them twice. [db] The one that matters most to an accountant is the database management system. It stores the data, enforces rules about it, and controls who gets to it. [srv] Then there's application server software. It runs the programs, and passes requests between them and the people using them. [int] And there's integration software. When purchasing approves a bill, and it shows up in accounting, that's what carried it over. So here's how to tell. [t1] If people open it to do their jobs, it's an application. [t2] If it runs the whole computer, it's the operating system. [t3] And if it sits in between, and works for the programs, it's middleware.

## Three ways in (ways)

```screen
# Three layers can reach the number
svg h=662
<path d="M580 570L830 497L1080 570L1080 590L830 663L580 590Z" fill="#ffffff" /><g><path d="M590 570L830 502L1070 570L830 638Z" fill="var(--building)" /><path d="M590 570L830 638L830 658L590 590Z" fill="var(--ahead)" /><path d="M830 638L1070 570L1070 590L830 658Z" fill="var(--line)" /></g>
<path d="M580 472L830 399L1080 472L1080 492L830 565L580 492Z" fill="#ffffff" /><g><path d="M590 472L830 404L1070 472L830 540Z" fill="var(--building)" /><path d="M590 472L830 540L830 560L590 492Z" fill="var(--ahead)" /><path d="M830 540L1070 472L1070 492L830 560Z" fill="var(--line)" /></g>
<path d="M580 374L830 301L1080 374L1080 394L830 467L580 394Z" fill="#ffffff" /><g><path d="M590 374L830 306L1070 374L830 442Z" fill="var(--building)" /><path d="M590 374L830 442L830 462L590 394Z" fill="var(--ahead)" /><path d="M830 442L1070 374L1070 394L830 462Z" fill="var(--line)" /></g>
<g data-at="c1" data-fx="fade" data-hide="1"><path d="M590 374L830 306L1070 374L830 442Z" fill="var(--tint)" /><path d="M590 374L830 442L830 462L590 394Z" fill="var(--marker)" /><path d="M830 442L1070 374L1070 394L830 462Z" fill="var(--marker)" /></g>
<path d="M580 276L830 203L1080 276L1080 296L830 369L580 296Z" fill="#ffffff" /><g><path d="M590 276L830 208L1070 276L830 344Z" fill="var(--building)" /><path d="M590 276L830 344L830 364L590 296Z" fill="var(--ahead)" /><path d="M830 344L1070 276L1070 296L830 364Z" fill="var(--line)" /></g>
<g data-at="b1" data-fx="fade" data-hide="1"><path d="M590 276L830 208L1070 276L830 344Z" fill="var(--tint)" /><path d="M590 276L830 344L830 364L590 296Z" fill="var(--marker)" /><path d="M830 344L1070 276L1070 296L830 364Z" fill="var(--marker)" /></g>
<path d="M580 178L830 105L1080 178L1080 198L830 271L580 198Z" fill="#ffffff" /><g><path d="M590 178L830 110L1070 178L830 246Z" fill="var(--building)" /><path d="M590 178L830 246L830 266L590 198Z" fill="var(--ahead)" /><path d="M830 246L1070 178L1070 198L830 266Z" fill="var(--line)" /></g>
<g data-at="a1" data-fx="fade" data-hide="1"><path d="M590 178L830 110L1070 178L830 246Z" fill="var(--tint)" /><path d="M590 178L830 246L830 266L590 198Z" fill="var(--marker)" /><path d="M830 246L1070 178L1070 198L830 266Z" fill="var(--marker)" /></g>
<path d="M580 80L830 7L1080 80L1080 100L830 173L580 100Z" fill="#ffffff" /><g><path d="M590 80L830 12L1070 80L830 148Z" fill="var(--building)" /><path d="M590 80L830 148L830 168L590 100Z" fill="var(--ahead)" /><path d="M830 148L1070 80L1070 100L830 168Z" fill="var(--line)" /><path d="M730 80L830 51.6L930 80L830 108.4Z" fill="#ffffff" /><path d="M768 80l62 -17.6" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M793 87.1l62 -17.6" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M817.9 94.2l62 -17.6" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="num" data-fx="fade"><text x="1170" y="93" font-weight="500">$40,000</text></g><g data-at="a1" data-fx="fade" data-hide="1"><text x="1309" y="93" font-weight="500">becomes $90,000</text></g>
<g data-at="a1" data-fx="fade"><text x="0" y="191">Application administrator</text></g><road y="188" from="452" to="560" class="green" data-at="a1" /><g data-at="a2" data-fx="fade"><icon name="scroll-text" x="1196" y="152" size="52" /><text x="1246" y="191">The application's log</text></g>
<g data-at="b1" data-fx="fade"><text x="0" y="289">Database administrator</text></g><road y="286" from="452" to="560" class="green" data-at="b1" /><g data-at="b2" data-fx="fade"><icon name="scroll-text" x="1196" y="250" size="52" /><text x="1246" y="289">The database's log</text></g>
<g data-at="c1" data-fx="fade"><text x="0" y="387">System administrator</text></g><road y="384" from="452" to="560" class="green" data-at="c1" /><g data-at="c2" data-fx="fade"><icon name="scroll-text" x="1196" y="348" size="52" /><text x="1246" y="387">The operating system's log</text></g>
```

So who could've changed the $40,000? An administrator is a person who can change almost anything in one layer. And there are [num] three layers where an administrator can reach that number. [a1] The first is the application. Its administrator could change the entry in the accounting program itself. [a2] That would be in the application's log. [b1] The second is the database. Its administrator can change the data right where it's stored, and never open the accounting program. So none of the program's rules get a chance to run. No limit, no approval, nothing. [b2] So the application's log won't have it. The database's log will. [c1] And the third is the operating system. Its administrator controls the whole server, and the database lives on that server. [c2] So you'd look in the operating system's log. Each log sees only its own layer.

## Reading three logs (logs)

```screen
# Two logs are clean, and one is not
svg h=590
<path d="M-10 60L170 7L350 60L350 76L170 129L-10 76Z" fill="#ffffff" /><path d="M0 60L170 12L340 60L170 108Z" fill="var(--building)" /><path d="M0 60L170 108L170 124L0 76Z" fill="var(--ahead)" /><path d="M170 108L340 60L340 76L170 124Z" fill="var(--line)" /><text x="420" y="80">Application</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><g data-at="app" data-fx="fade"><text x="920" y="80">Sat-Sun no sign-ins</text></g></g>
<path d="M-10 270L170 217L350 270L350 286L170 339L-10 286Z" fill="#ffffff" /><path d="M0 270L170 222L340 270L170 318Z" fill="var(--building)" /><path d="M0 270L170 318L170 334L0 286Z" fill="var(--ahead)" /><path d="M170 318L340 270L340 286L170 334Z" fill="var(--line)" /><text x="420" y="290">Database</text><g data-at="db" data-fx="fade" data-hide="1"><path d="M0 270L170 222L340 270L170 318Z" fill="var(--tint)" /><path d="M0 270L170 318L170 334L0 286Z" fill="var(--marker)" /><path d="M170 318L340 270L340 286L170 334Z" fill="var(--marker)" /></g><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><rect data-at="db+0.5" data-fx="sweep" x="914" y="281" width="394" height="16" fill="var(--marker)" /><g data-at="db" data-fx="fade"><text x="920" y="290">Sat 23:41 dbadmin2</text></g><rect data-at="db2+0.5" data-fx="sweep" x="914" y="339" width="316" height="16" fill="var(--marker)" /><g data-at="db2" data-fx="fade"><text x="920" y="348">2 rows changed</text></g><rect data-at="db3+0.5" data-fx="sweep" x="914" y="397" width="230" height="16" fill="var(--marker)" /><g data-at="db3" data-fx="fade"><text x="920" y="406">entry 2207</text></g></g>
<path d="M-10 520L170 467L350 520L350 536L170 589L-10 536Z" fill="#ffffff" /><path d="M0 520L170 472L340 520L170 568Z" fill="var(--building)" /><path d="M0 520L170 568L170 584L0 536Z" fill="var(--ahead)" /><path d="M170 568L340 520L340 536L170 584Z" fill="var(--line)" /><text x="420" y="540">Operating system</text><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><g data-at="os" data-fx="fade"><text x="920" y="540">Sun 02:10 planned restart</text></g></g>
--- @who
# A log helps only if all three are true
[left 48]
image reading-the-log 4:3 ;; A controller and an auditor at a desk read a long printed log together, and the auditor holds a pencil against one line
[right]
list numbers
- @w1 It was turned on
- @w2 Nobody could erase it
- @w3 Somebody else read it
```

Back to Polar. We've got three logs, and one long weekend. [app] The application's log is empty, and we knew that. [os] The operating system's log has one line, from early Sunday. It's a restart that was planned. [db] And here's the database's log. It's Saturday night, at 11:41. A database administrator [db2] changed two rows, and [db3] they're both in entry 2207. So the accounting program's controls didn't break. The change went in underneath them. [who] Now the controller knows who to ask. But look at what had to be true for this to work. [w1] Somebody had turned that log on. [w2] The administrator couldn't erase the line. [w3] And somebody other than the administrator sat down and read it. If any one of those is missing, you might never find out.

## What the bottom layers can do (below)

```screen
# The lower the layer, the more is standing on it
svg h=520
<g data-at="one" data-fx="fade"><rect x="480" y="432" width="1200" height="84" fill="var(--ahead)" /><text x="0" y="487">One real machine</text></g>
<g data-at="hyp" data-fx="fade"><rect x="480" y="346" width="1200" height="70" fill="var(--line)" /><text x="0" y="394">Hypervisor</text></g>
<g data-at="four" data-fx="fade"><rect x="480" y="260" width="374" height="70" fill="var(--line)" /><rect x="893" y="260" width="374" height="70" fill="var(--line)" /><rect x="1306" y="260" width="374" height="70" fill="var(--line)" /><text x="0" y="308">Three operating systems</text></g>
<g data-at="four" data-fx="fade"><rect x="480" y="64" width="374" height="180" fill="var(--building)" /><icon name="notebook-pen" x="667" y="114" size="80" /><text x="667" y="36" text-anchor="middle">Accounting</text><rect x="893" y="64" width="374" height="180" fill="var(--building)" /><icon name="store" x="1080" y="114" size="80" /><text x="1080" y="36" text-anchor="middle">Web store</text><rect x="1306" y="64" width="374" height="180" fill="var(--building)" /><icon name="banknote" x="1493" y="114" size="80" /><text x="1493" y="36" text-anchor="middle">Payroll</text><text x="0" y="166">Three programs</text></g>
<g data-at="bad" data-fx="fade" data-hide="1"><circle cx="1080" cy="474" r="30" fill="var(--quiet)" /><path d="M1068.6 462.6L1091.4 485.4M1091.4 462.6L1068.6 485.4" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g><g data-at="bad+0.7" data-fx="fade" data-hide="1"><circle cx="818" cy="98" r="24" fill="var(--quiet)" /><path d="M808.9 88.9L827.1 107.1M827.1 88.9L808.9 107.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /><circle cx="1231" cy="98" r="24" fill="var(--quiet)" /><path d="M1221.9 88.9L1240.1 107.1M1240.1 88.9L1221.9 107.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /><circle cx="1644" cy="98" r="24" fill="var(--quiet)" /><path d="M1634.9 88.9L1653.1 107.1M1653.1 88.9L1634.9 107.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="patch" data-fx="fade" data-hide="1"><rect x="480" y="346" width="1200" height="70" fill="var(--tint)" /><rect x="480" y="260" width="374" height="70" fill="var(--tint)" /><rect x="893" y="260" width="374" height="70" fill="var(--tint)" /><rect x="1306" y="260" width="374" height="70" fill="var(--tint)" /></g>
note @five Four of them to patch, not one
```

What about the bottom two layers? They're a different kind of problem. [one] Polar's accounting server isn't really a machine of its own. It's one real machine, [hyp] and software called a hypervisor, [four] which makes it act like three. The accounting program is on one of them, and the web store and the payroll are on the others. That saves a lot of hardware. [bad] But if the real machine fails, or somebody takes over the hypervisor, all three of them are in trouble at once. So that machine and its hypervisor need tight control over who gets to them. [patch] And patches don't travel up. A patch fixes a known weakness in one piece of software. The hypervisor needs its own, and so does each of the three operating systems. [five] That's four of them to keep up to date.

## How many people can change the ledger? (keys)

```screen
# The controller says two people can change the ledger
svg h=310
<rect x="0" y="6" width="500" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="72" font-weight="500">Application</text><g data-at="l1" data-fx="fade"><text x="40" y="154">Juniper</text></g><g data-at="l1" data-fx="fade"><text x="40" y="224">Moss</text></g></g>
<rect x="590" y="6" width="500" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="630" y="72" font-weight="500">Database</text><g data-at="l2" data-fx="fade"><text x="630" y="154">Wren</text></g><rect data-at="five" data-fx="sweep" x="626" y="213" width="84" height="15" fill="var(--marker)" /><g data-at="l2" data-fx="fade"><text x="630" y="224">Sage</text></g></g>
<rect x="1180" y="6" width="500" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1220" y="72" font-weight="500">Operating system</text><rect data-at="five" data-fx="sweep" x="1216" y="143" width="84" height="15" fill="var(--marker)" /><g data-at="l3" data-fx="fade"><text x="1220" y="154">Sage</text></g><g data-at="l3" data-fx="fade"><text x="1220" y="224">Birch</text></g></g>
note @five! Five people, not two ;; @ask Why does each one need it? Who reads the log?
```

Now here's what an auditor does with all of this. You ask Polar's controller how many people can change the ledger, and the controller says two. [l1] And that's right, for the application. It's Juniper and Moss. [l2] Then you ask for the administrators of the database. That's Wren and Sage. [l3] And then for the operating system. Sage again, and Birch. So how many people can change the ledger? [pause 2] [five] Five. The controller wasn't lying. The controller counted one layer. [ask] So for each of the five, you ask why they need it, and who reads the log of what they do. If Sage is the one reading the database's log, you've got a finding.

## Put it on its layer (recap)

```screen
# Put each thing on its layer first
recap
- @r1 Data | The numbers themselves
- @r2 Application | People open it to do their jobs
- @r3 Middleware | Works for the applications
- @r4 Operating system | Runs one computer
- @r5 Below that | Many systems on one machine
```

So when a question gives you a list of technology, put each thing on its layer first. [r1] The numbers are data. [r2] If people open it to do their jobs, it's an application. [r3] If it works for the applications, it's middleware, and the database management system is the one to remember. [r4] If it runs one computer, it's the operating system. [r5] And below that, it's the machine, and whatever splits it into many.

## One from the book (question)

Here's one from the chapter. It's about Panda Industries, and it names five different pieces of its accounting system. Before you look at the choices, put each piece on its layer. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Five pieces, and two are in the middle
[left 48]
table tight Panda's piece | <Layer
- @p1 Accounting application | <Application
- @p2 Journal entries | <Data
- @p3 Linux | <Operating system
- @p4 Database management system | <Middleware
- @p5 Integration software | <Middleware
[right]
answers
- @ok The database management system and the integration software
- @x1 The Linux operating system and the database management system ;; Linux is below
- @x2 The accounting application and the integration software ;; People use the application
- @x3 The stored journal entries and the database management system ;; Entries are data
```

Let's put them on their layers. [p1] People use the accounting application, so that one's an application. [p2] The journal entries are data. [p3] Linux is an operating system. [p4] That leaves the database management system, [p5] and the software that carries invoices from purchasing to accounting. [ok] Those two work for the applications, so they're the middleware. [x1] Every other choice has one of them, and one thing that isn't. Linux is the layer below. [x2] The accounting application is the layer above. [x3] And the journal entries are what the database holds. They aren't the software that holds them.

## Where to go next (outro)

So the number changed on a layer that the accounting program can't see. When somebody tells you that a system is locked, ask them which layer they mean. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, Polar moves some of its systems to the cloud, and we'll see which of these layers it still has to look after. [date] See you there.
