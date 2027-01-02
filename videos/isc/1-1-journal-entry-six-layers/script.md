---
number: 1.1
title: One journal entry, // six layers of technology
subtitle: Who can change the number, and which log would notice
bear: books
spoken: shine
---

## The entry that changed over the weekend (hook)

```screen
# Under the books: __@ti1 a stack of technology__
buckets h=210
- @b1 ![code-screen] __@b1b The program__ ;; Accountants use it
- @b2 ![database] __@b2b The database__ ;; It holds the numbers
- @b3 ![servers] __@b3b The server__ ;; They both run on it
big @inf Together: __@inf2* information technology (IT) infrastructure__
--- @ask
# Two questions __@ti2 about every layer__ of it
buckets h=230
- @q1 ![one-key-many-doors] __@q1b Who__ can change a number there?
- @q2 ![log-lumber-reader] Which __@q2b log__ would show it? ;; @q3 A log: __@q3b a list of what people do__ in a system
--- @fri
# The same entry, __@ti3 on Friday__ and __@ti4 on Monday__
[left 50]
doc Friday, 5 p.m. ;; Polar Inc., entry 2207
- @fri2 Accounts receivable | ((@fa=black $40,000))
- @fri2+0.4 Sales revenue | $40,000
[right]
doc Monday, 9 a.m. ;; Polar Inc., entry 2207
- @mon Accounts receivable | ((@ma $90,000))
- @mon+0.4 Sales revenue | $90,000
[full]
text @bal Debits and credits: __@bal2 still equal__
--- @log
# The accounting system's log shows nothing
[left 38]
image logbook 1:1 w=440
[right]
doc The accounting system's log ;; Saturday and Sunday
- @no Who signed in | __@no2 Nobody__
big @but Yet somebody __@but2* changed that number__
text @where On which layer?
```

Under every company's books, there's [ti1] a stack of technology. [b1] There's [b1b] the program that the accountants use. [b2] There's [b2b] the database that holds the numbers. [b3] And there's [b3b] the server that they both run on. [inf] Together, it's called [inf2] IT infrastructure. [ask] An auditor has two questions [ti2] about every layer of it. [q1] [q1b] Who can change a number there? [q2] And which [q2b] log would show it? [q3] A log is [q3b] a list that a system keeps of what people do in it. [pause 0.8] [fri] [ti3] On Friday afternoon, the controller at Polar Inc. approves a journal entry. [fri2] It records a sale of [fa] $40,000. [ti4] On Monday morning, [mon] the same entry says [ma] $90,000. [bal] The debits [bal2] still equal the credits, so nothing looks broken. [log] And the accounting system keeps a log of everything that people do in it. All weekend, [no] [no2] nobody signed in. [but] But somebody [but2] changed that number. So [where] where were they standing? [title] In this video, we'll go down through [stack] the six layers of technology under that one entry, and find [ways] the three places where somebody could've changed it, and [logs] the log that would've noticed.

## Six layers (stack)

```screen
# Your entry stands on __@ti1 six layers__
svg h=668
<path d="M10 556L330 463L650 556L650 576L330 669L10 576Z" fill="#ffffff" /><g data-at="hw" data-fx="fade"><path d="M20 556L330 468L640 556L330 644Z" fill="var(--building)" /><path d="M20 556L330 644L330 664L20 576Z" fill="var(--ahead)" /><path d="M330 644L640 556L640 576L330 664Z" fill="var(--line)" /></g>
<path d="M10 464L330 371L650 464L650 484L330 577L10 484Z" fill="#ffffff" /><g data-at="vm" data-fx="fade"><path d="M20 464L330 376L640 464L330 552Z" fill="var(--building)" /><path d="M20 464L330 552L330 572L20 484Z" fill="var(--ahead)" /><path d="M330 552L640 464L640 484L330 572Z" fill="var(--line)" /></g>
<path d="M10 372L330 279L650 372L650 392L330 485L10 392Z" fill="#ffffff" /><g data-at="os" data-fx="fade"><path d="M20 372L330 284L640 372L330 460Z" fill="var(--building)" /><path d="M20 372L330 460L330 480L20 392Z" fill="var(--ahead)" /><path d="M330 460L640 372L640 392L330 480Z" fill="var(--line)" /></g>
<path d="M10 280L330 187L650 280L650 300L330 393L10 300Z" fill="#ffffff" /><g data-at="mid" data-fx="fade"><path d="M20 280L330 192L640 280L330 368Z" fill="var(--building)" /><path d="M20 280L330 368L330 388L20 300Z" fill="var(--ahead)" /><path d="M330 368L640 280L640 300L330 388Z" fill="var(--line)" /></g>
<path d="M10 188L330 95L650 188L650 208L330 301L10 208Z" fill="#ffffff" /><g data-at="app" data-fx="fade"><path d="M20 188L330 100L640 188L330 276Z" fill="var(--building)" /><path d="M20 188L330 276L330 296L20 208Z" fill="var(--ahead)" /><path d="M330 276L640 188L640 208L330 296Z" fill="var(--line)" /></g>
<path d="M10 96L330 3L650 96L650 116L330 209L10 116Z" fill="#ffffff" /><g data-at="data" data-fx="fade"><path d="M20 96L330 8L640 96L330 184Z" fill="var(--building)" /><path d="M20 96L330 184L330 204L20 116Z" fill="var(--ahead)" /><path d="M330 184L640 96L640 116L330 204Z" fill="var(--line)" /><path d="M205 96L330 60.5L455 96L330 131.5Z" fill="#ffffff" /><path d="M252.5 96l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M283.7 104.9l77.5 -22" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M314.9 113.8l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g>
<text x="700" y="109" font-weight="500" data-at="data" hl="data2">Data</text>
<text x="1130" y="109" class="ax" data-at="data" hl="data3">Entry 2207</text>
<text x="700" y="201" font-weight="500" data-at="app" hl="app2">Application</text>
<text x="1130" y="201" class="ax" data-at="app3" hl="app3">The program that people open</text>
<text x="700" y="293" font-weight="500" data-at="mid" hl="mid2">Middleware</text>
<text x="1130" y="293" class="ax" data-at="mid3" hl="mid3">Works for the programs</text>
<text x="700" y="385" font-weight="500" data-at="os" hl="os2">Operating system</text>
<text x="1130" y="385" class="ax" data-at="os3" hl="os3">Windows or Linux</text>
<text x="700" y="477" font-weight="500" data-at="vm" hl="vm2">Virtualization</text>
<text x="1130" y="477" class="ax" data-at="vm3" hl="vm3">One machine acts like many</text>
<text x="700" y="569" font-weight="500" data-at="hw" hl="hw2">Hardware and facilities</text>
<text class="ax" data-at="hw3" x="1130"><tspan x="1130" y="547">Servers, storage, the</tspan><tspan x="1130" y="591">network, the building</tspan></text>
--- @dep
# The entry is only as safe __@ti2 as what is under it__
svg h=668
<path d="M10 556L330 463L650 556L650 576L330 669L10 576Z" fill="#ffffff" /><g><path d="M20 556L330 468L640 556L330 644Z" fill="var(--building)" /><path d="M20 556L330 644L330 664L20 576Z" fill="var(--ahead)" /><path d="M330 644L640 556L640 576L330 664Z" fill="var(--line)" /></g>
<path d="M10 464L330 371L650 464L650 484L330 577L10 484Z" fill="#ffffff" /><g><path d="M20 464L330 376L640 464L330 552Z" fill="var(--building)" /><path d="M20 464L330 552L330 572L20 484Z" fill="var(--ahead)" /><path d="M330 552L640 464L640 484L330 572Z" fill="var(--line)" /></g>
<path d="M10 372L330 279L650 372L650 392L330 485L10 392Z" fill="#ffffff" /><g><path d="M20 372L330 284L640 372L330 460Z" fill="var(--building)" /><path d="M20 372L330 460L330 480L20 392Z" fill="var(--ahead)" /><path d="M330 460L640 372L640 392L330 480Z" fill="var(--line)" /></g>
<path d="M10 280L330 187L650 280L650 300L330 393L10 300Z" fill="#ffffff" /><g><path d="M20 280L330 192L640 280L330 368Z" fill="var(--building)" /><path d="M20 280L330 368L330 388L20 300Z" fill="var(--ahead)" /><path d="M330 368L640 280L640 300L330 388Z" fill="var(--line)" /></g>
<path d="M10 188L330 95L650 188L650 208L330 301L10 208Z" fill="#ffffff" /><g><path d="M20 188L330 100L640 188L330 276Z" fill="var(--building)" /><path d="M20 188L330 276L330 296L20 208Z" fill="var(--ahead)" /><path d="M330 276L640 188L640 208L330 296Z" fill="var(--line)" /></g>
<path d="M10 96L330 3L650 96L650 116L330 209L10 116Z" fill="#ffffff" /><g><path d="M20 96L330 8L640 96L330 184Z" fill="var(--building)" /><path d="M20 96L330 184L330 204L20 116Z" fill="var(--ahead)" /><path d="M330 184L640 96L640 116L330 204Z" fill="var(--line)" /><path d="M205 96L330 60.5L455 96L330 131.5Z" fill="#ffffff" /><path d="M252.5 96l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M283.7 104.9l77.5 -22" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M314.9 113.8l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g>
<text x="720" y="111" font-weight="500" ring="num" style="font-size:60px">$40,000</text>
<text x="720" y="201" hl="safe+0.00">Application</text>
<text x="720" y="293" hl="safe+0.35">Middleware</text>
<text x="720" y="385" hl="safe+0.70">Operating system</text>
<text x="720" y="477" hl="safe+1.05">Virtualization</text>
<text x="720" y="569" hl="safe+1.40">Hardware and facilities</text>
```

[ti1] [data] At the top is [data2] the data, which is the entry itself. That's [data3] the part that you care about. [app] It belongs to [app2] an application. That's [app3] the program that the accountants open every morning. [mid] Under that is a layer called [mid2] middleware. [mid3] We'll come back to it in a minute. [os] Next is [os2] the operating system, like [os3] Windows or Linux. It runs the computer, and it decides who can sign in to it. [vm] Then there's [vm2] virtualization, which lets [vm3] one machine act like many. [hw] And at the bottom are [hw2] the things that you could touch. [hw3] The servers, the storage, the network equipment, and the building that they're in. [dep] Every layer depends on all the ones below it. So that [num] $40,000 is only [ti2] as safe as [safe] everything that it's standing on.

## The one in the middle (middle)

```screen
# Middleware does the jobs that __@ti1* every program needs__
buckets h=200
- @db ![database] __@db2* Database // management system__ ;; __@db3 Stores the data__, and __@db4 says who gets to it__
- @srv ![servers] __@srv2 Application // server software__ ;; __@srv3 Runs the programs__ for the people who use them
- @int ![network] __@int2 Integration // software__ ;; __@int3 Carries data__ from one program to another
--- @tell
# Three layers of software, and __@ti2 how to tell them apart__
table Ask this | Then it is
- @t1 Do __@t1b people open it__ to do their jobs? | @t1c __@t1d* An application__
- @t2 Does it __@t2b run the whole computer__? | @t2c __@t2d* The operating system__
- @t3 Does it sit in between, and __@t3b work for the programs__? | @t3c __@t3d* Middleware__
--- @try
# Put each thing __@ti3 on its layer__
table At Polar Inc. | Its layer
- @x1 __@x1a Linux__ | @x1b __@x1c Operating system__
- @x2 The __@x2a payroll program__ | @x2b __@x2c Application__
- @x3 The __@x3a pay rates__ in it | @x3b __@x3c Data__
- @x4 The __@x4a system that stores__ the pay rates | @x4b __@x4c* Middleware__
```

Now back to the middle one, because the exam likes it. Middleware does the jobs that [ti1] every program needs, so nobody has to build them twice. [db] The one that matters most to an accountant is [db2] the database management system. It [db3] stores the data, enforces rules about it, and controls [db4] who gets to it. [srv] Then there's [srv2] application server software. It [srv3] runs the programs, and passes requests between them and the people using them. [int] And there's [int2] integration software. When purchasing approves a bill, and it shows up in accounting, that's what [int3] carried it over. [tell] So here's [ti2] how to tell. [t1] If [t1b] people open it to do their jobs, [t1c] [t1d] it's an application. [t2] If it [t2b] runs the whole computer, [t2c] [t2d] it's the operating system. [t3] And if it sits in between, and [t3b] works for the programs, [t3c] [t3d] it's middleware. [pause 0.8] [try] Let's [ti3] try it on four things at Polar. [x1] [x1a] Linux runs the computer, so it's [x1b] [x1c] the operating system. [x2] People open [x2a] the payroll program to pay everybody, so that's [x2b] [x2c] an application. [x3] [x3a] The pay rates in it are [x3b] [x3c] data. [x4] And the last one's easy to get wrong. [x4a] The system that stores the pay rates isn't data. It's a database management system, so it's [x4b] [x4c] middleware.

## Three ways in (ways)

```screen
# An administrator can change __@ti1 almost anything in one layer__
[left 38]
image brown-admin 1:1 w=440
[right]
text @who Entry 2207
big @who Who could have changed the ((@amt=black $40,000))?
list plain
- @adm An __@adm2* administrator__ of a layer // that can reach the number
- @num There are __@num2 three layers__ like that
--- @a1
# Three administrators can __@ti2 reach the number__
svg h=662
<path d="M560 570L800 500L1040 570L1040 590L800 660L560 590Z" fill="#ffffff" /><g><path d="M570 570L800 505L1030 570L800 635Z" fill="var(--building)" /><path d="M570 570L800 635L800 655L570 590Z" fill="var(--ahead)" /><path d="M800 635L1030 570L1030 590L800 655Z" fill="var(--line)" /></g>
<path d="M560 472L800 402L1040 472L1040 492L800 562L560 492Z" fill="#ffffff" /><g><path d="M570 472L800 407L1030 472L800 537Z" fill="var(--building)" /><path d="M570 472L800 537L800 557L570 492Z" fill="var(--ahead)" /><path d="M800 537L1030 472L1030 492L800 557Z" fill="var(--line)" /></g>
<path d="M560 374L800 304L1040 374L1040 394L800 464L560 394Z" fill="#ffffff" /><g><path d="M570 374L800 309L1030 374L800 439Z" fill="var(--building)" /><path d="M570 374L800 439L800 459L570 394Z" fill="var(--ahead)" /><path d="M800 439L1030 374L1030 394L800 459Z" fill="var(--line)" /></g><g data-at="c1" data-fx="fade" data-hide="1"><path d="M570 374L800 309L1030 374L800 439Z" fill="var(--tint)" /><path d="M570 374L800 439L800 459L570 394Z" fill="var(--marker)" /><path d="M800 439L1030 374L1030 394L800 459Z" fill="var(--marker)" /></g>
<path d="M560 276L800 206L1040 276L1040 296L800 366L560 296Z" fill="#ffffff" /><g><path d="M570 276L800 211L1030 276L800 341Z" fill="var(--building)" /><path d="M570 276L800 341L800 361L570 296Z" fill="var(--ahead)" /><path d="M800 341L1030 276L1030 296L800 361Z" fill="var(--line)" /></g><g data-at="b1" data-fx="fade" data-hide="1"><path d="M570 276L800 211L1030 276L800 341Z" fill="var(--tint)" /><path d="M570 276L800 341L800 361L570 296Z" fill="var(--marker)" /><path d="M800 341L1030 276L1030 296L800 361Z" fill="var(--marker)" /></g>
<path d="M560 178L800 108L1040 178L1040 198L800 268L560 198Z" fill="#ffffff" /><g><path d="M570 178L800 113L1030 178L800 243Z" fill="var(--building)" /><path d="M570 178L800 243L800 263L570 198Z" fill="var(--ahead)" /><path d="M800 243L1030 178L1030 198L800 263Z" fill="var(--line)" /></g><g data-at="a1" data-fx="fade" data-hide="1"><path d="M570 178L800 113L1030 178L800 243Z" fill="var(--tint)" /><path d="M570 178L800 243L800 263L570 198Z" fill="var(--marker)" /><path d="M800 243L1030 178L1030 198L800 263Z" fill="var(--marker)" /></g>
<path d="M560 80L800 10L1040 80L1040 100L800 170L560 100Z" fill="#ffffff" /><g><path d="M570 80L800 15L1030 80L800 145Z" fill="var(--building)" /><path d="M570 80L800 145L800 165L570 100Z" fill="var(--ahead)" /><path d="M800 145L1030 80L1030 100L800 165Z" fill="var(--line)" /><path d="M700 80L800 51.6L900 80L800 108.4Z" fill="#ffffff" /><path d="M738 80l62 -17.6" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M763 87.1l62 -17.6" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M787.9 94.2l62 -17.6" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g>
<text x="1080" y="93" font-weight="500" ring="dat">$40,000</text>
<text x="0" y="191" data-at="a1" hl="a1b">Application administrator</text>
<road y="188" from="470" to="550" class="green" data-at="a1" />
<text x="1080" y="191" data-at="a2" hl="a2b">The application's log</text>
<text x="0" y="289" data-at="b1" hl="b1b">Database administrator</text>
<road y="286" from="470" to="550" class="green" data-at="b1" />
<text x="1080" y="289" data-at="b2" hl="b2b">The database's log</text>
<text x="0" y="387" data-at="c1" hl="c1b">System administrator</text>
<road y="384" from="470" to="550" class="green" data-at="c1" />
<text x="1080" y="387" data-at="c2" hl="c2b">The operating system's log</text>
--- @rules
# A change in the database __@ti3* skips the program's rules__
table  | Made in the program | Made in the database
- @lim __@lim2 The limit__ | Checked | @lim3 __@lim4=yellow* Never runs__
- @appr __@appr2 The approval__ | Asked for | @appr3 __@appr4=yellow* Never runs__
- @b2 __@b2b The application's log__ | Shows it | @b2c __@b2d=yellow* Shows nothing__
- @b3 __@b3b The database's log__ | | @b3c __@b3d* Shows it__
--- @c1
# Each log sees __@ti4 only its own layer__
svg h=662
<path d="M560 570L800 500L1040 570L1040 590L800 660L560 590Z" fill="#ffffff" /><g><path d="M570 570L800 505L1030 570L800 635Z" fill="var(--building)" /><path d="M570 570L800 635L800 655L570 590Z" fill="var(--ahead)" /><path d="M800 635L1030 570L1030 590L800 655Z" fill="var(--line)" /></g>
<path d="M560 472L800 402L1040 472L1040 492L800 562L560 492Z" fill="#ffffff" /><g><path d="M570 472L800 407L1030 472L800 537Z" fill="var(--building)" /><path d="M570 472L800 537L800 557L570 492Z" fill="var(--ahead)" /><path d="M800 537L1030 472L1030 492L800 557Z" fill="var(--line)" /></g>
<path d="M560 374L800 304L1040 374L1040 394L800 464L560 394Z" fill="#ffffff" /><g><path d="M570 374L800 309L1030 374L800 439Z" fill="var(--building)" /><path d="M570 374L800 439L800 459L570 394Z" fill="var(--ahead)" /><path d="M800 439L1030 374L1030 394L800 459Z" fill="var(--line)" /></g><g data-at="c1" data-fx="fade" data-hide="1"><path d="M570 374L800 309L1030 374L800 439Z" fill="var(--tint)" /><path d="M570 374L800 439L800 459L570 394Z" fill="var(--marker)" /><path d="M800 439L1030 374L1030 394L800 459Z" fill="var(--marker)" /></g>
<path d="M560 276L800 206L1040 276L1040 296L800 366L560 296Z" fill="#ffffff" /><g><path d="M570 276L800 211L1030 276L800 341Z" fill="var(--building)" /><path d="M570 276L800 341L800 361L570 296Z" fill="var(--ahead)" /><path d="M800 341L1030 276L1030 296L800 361Z" fill="var(--line)" /></g><g data-at="b1" data-fx="fade" data-hide="1"><path d="M570 276L800 211L1030 276L800 341Z" fill="var(--tint)" /><path d="M570 276L800 341L800 361L570 296Z" fill="var(--marker)" /><path d="M800 341L1030 276L1030 296L800 361Z" fill="var(--marker)" /></g>
<path d="M560 178L800 108L1040 178L1040 198L800 268L560 198Z" fill="#ffffff" /><g><path d="M570 178L800 113L1030 178L800 243Z" fill="var(--building)" /><path d="M570 178L800 243L800 263L570 198Z" fill="var(--ahead)" /><path d="M800 243L1030 178L1030 198L800 263Z" fill="var(--line)" /></g><g data-at="a1" data-fx="fade" data-hide="1"><path d="M570 178L800 113L1030 178L800 243Z" fill="var(--tint)" /><path d="M570 178L800 243L800 263L570 198Z" fill="var(--marker)" /><path d="M800 243L1030 178L1030 198L800 263Z" fill="var(--marker)" /></g>
<path d="M560 80L800 10L1040 80L1040 100L800 170L560 100Z" fill="#ffffff" /><g><path d="M570 80L800 15L1030 80L800 145Z" fill="var(--building)" /><path d="M570 80L800 145L800 165L570 100Z" fill="var(--ahead)" /><path d="M800 145L1030 80L1030 100L800 165Z" fill="var(--line)" /><path d="M700 80L800 51.6L900 80L800 108.4Z" fill="#ffffff" /><path d="M738 80l62 -17.6" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M763 87.1l62 -17.6" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M787.9 94.2l62 -17.6" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g>
<text x="1080" y="93" font-weight="500">$40,000</text>
<text x="0" y="191" data-at="a1" hl="a1b">Application administrator</text>
<road y="188" from="470" to="550" class="green" data-at="a1" />
<text x="1080" y="191" data-at="a2" hl="a2b">The application's log</text>
<text x="0" y="289" data-at="b1" hl="b1b">Database administrator</text>
<road y="286" from="470" to="550" class="green" data-at="b1" />
<text x="1080" y="289" data-at="b2" hl="b2b">The database's log</text>
<text x="0" y="387" data-at="c1" hl="c1b">System administrator</text>
<road y="384" from="470" to="550" class="green" data-at="c1" />
<text x="1080" y="387" data-at="c2" hl="c2b">The operating system's log</text>
```

So [who] who could've changed the [amt] $40,000? [adm] [adm2] An administrator is a person who can change [ti1] almost anything in one layer. [num] And there are [num2] three layers where an administrator can reach that number. [a1] The first is the application. [a1b] Its administrator could change [ti2] the entry in the accounting program itself. [a2] That would be in [a2b] the application's log. [b1] The second is the database. [b1b] Its administrator can change [dat] the data right where it's stored, and never open the accounting program. [rules] So [ti3] none of the program's rules get a chance to run. [lim] [lim2] No limit, [lim3] [lim4] [appr] [appr2] no approval, [appr3] [appr4] nothing. [b2] So [b2b] the application's log [b2c] [b2d] won't have it. [b3] [b3b] The database's log [b3c] [b3d] will. [c1] And the third is the operating system. [c1b] Its administrator controls the whole server, and the database lives on that server. [c2] So you'd look in [c2b] the operating system's log. Each log sees [ti4] only its own layer.

## Reading three logs (logs)

```screen
# Polar Inc. has __@ti1 three logs__ of one weekend
svg h=560
<path d="M-10 60L170 7L350 60L350 76L170 129L-10 76Z" fill="#ffffff" /><g><path d="M0 60L170 12L340 60L170 108Z" fill="var(--building)" /><path d="M0 60L170 108L170 124L0 76Z" fill="var(--ahead)" /><path d="M170 108L340 60L340 76L170 124Z" fill="var(--line)" /></g>
<text x="400" y="80" font-weight="500" hl="app1">Application</text>
<path d="M-10 250L170 197L350 250L350 266L170 319L-10 266Z" fill="#ffffff" /><g><path d="M0 250L170 202L340 250L170 298Z" fill="var(--building)" /><path d="M0 250L170 298L170 314L0 266Z" fill="var(--ahead)" /><path d="M170 298L340 250L340 266L170 314Z" fill="var(--line)" /></g>
<text x="400" y="270" font-weight="500" hl="os1">Operating system</text>
<path d="M-10 440L170 387L350 440L350 456L170 509L-10 456Z" fill="#ffffff" /><g><path d="M0 440L170 392L340 440L170 488Z" fill="var(--building)" /><path d="M0 440L170 488L170 504L0 456Z" fill="var(--ahead)" /><path d="M170 488L340 440L340 456L170 504Z" fill="var(--line)" /></g><g data-at="db" data-fx="fade" data-hide="1"><path d="M0 440L170 392L340 440L170 488Z" fill="var(--tint)" /><path d="M0 440L170 488L170 504L0 456Z" fill="var(--marker)" /><path d="M170 488L340 440L340 456L170 504Z" fill="var(--marker)" /></g>
<text x="400" y="460" font-weight="500" hl="db1">Database</text>
<g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="860" y="80" data-at="app" hl="app2">Sat-Sun  no sign-ins</text><text x="860" y="270" data-at="os">Sun 2:10 a.m.</text><text x="860" y="328" data-at="os2" hl="os2">planned restart</text><text x="860" y="460" data-at="db">Sat 11:41 p.m. ...</text></g>
--- @db2
# The change went in __@ti2* underneath the program__
[left 50]
doc The database's log ;; Saturday
- @db2 Time | 11:41 p.m.
- @adm Account | __@adm2 dbadmin2__
- @rows Changed | __@rows2 2 rows__
- @ent Where | __@ent2* Entry 2207__
[right]
svg h=420
<path d="M85 310L235 263L385 310L385 328L235 375L85 328Z" fill="#ffffff" /><g><path d="M95 310L235 268L375 310L235 352Z" fill="var(--building)" /><path d="M95 310L235 352L235 370L95 328Z" fill="var(--ahead)" /><path d="M235 352L375 310L375 328L235 370Z" fill="var(--line)" /></g>
<text x="410" y="326" class="ax">Operating system</text>
<path d="M85 190L235 143L385 190L385 208L235 255L85 208Z" fill="#ffffff" /><g><path d="M95 190L235 148L375 190L235 232Z" fill="var(--building)" /><path d="M95 190L235 232L235 250L95 208Z" fill="var(--ahead)" /><path d="M235 232L375 190L375 208L235 250Z" fill="var(--line)" /></g><g data-at="und" data-fx="fade" data-hide="1"><path d="M95 190L235 148L375 190L235 232Z" fill="var(--tint)" /><path d="M95 190L235 232L235 250L95 208Z" fill="var(--marker)" /><path d="M235 232L375 190L375 208L235 250Z" fill="var(--marker)" /></g>
<text x="410" y="206">Database</text>
<path d="M85 70L235 23L385 70L385 88L235 135L85 88Z" fill="#ffffff" /><g><path d="M95 70L235 28L375 70L235 112Z" fill="var(--building)" /><path d="M95 70L235 112L235 130L95 88Z" fill="var(--ahead)" /><path d="M235 112L375 70L375 88L235 130Z" fill="var(--line)" /></g>
<text x="410" y="86" class="ax">Application</text>
<road y="193" from="0" to="75" class="green" data-at="und" />
--- @who
# A log helps only if __@ti3 all three are true__
[left 42]
image log-lumber-reader 1:1 w=470
[right]
list numbers
- @w1 It was __@w1b turned on__
- @w2 The administrator __@w2b could not erase it__
- @w3 __@w3b Somebody else__ read it
text @miss Without one of them, you __@miss2=yellow might never find out__
--- @ev
# What an auditor __@ti4 asks to see__
table The log must be | Evidence
- @e1 __@e1a Turned on__ | @e1b __@e1c The log's settings__
- @e2 __@e2a Safe from the administrator__ | @e2b __@e2c Where it is kept__: // best on another server
- @e3 __@e3a Read by somebody else__ | @e3b __@e3c The reviews__, each with // a name and a date
```

Back to Polar. We've got [ti1] three logs, and one long weekend. [app] [app1] The application's log is [app2] empty, and we knew that. [os] [os1] The operating system's log has one line, from early Sunday. It's [os2] a restart that was planned. [db] [db1] And here's the database's log. [db2] It's Saturday night, at 11:41. [adm] A database administrator [adm2] [rows] changed [rows2] two rows, and [ent] they're both in [ent2] entry 2207. [und] So the accounting program's controls didn't break. The change went in [ti2] underneath them. [who] Now the controller knows who to ask. But look at [ti3] what had to be true for this to work. [w1] Somebody had [w1b] turned that log on. [w2] The administrator [w2b] couldn't erase the line. [w3] And [w3b] somebody other than the administrator sat down and read it. [miss] If any one of those is missing, you [miss2] might never find out. [pause 0.8] [ev] So an auditor [ti4] asks for evidence of all three. [e1] Was the log [e1a] turned on? Look at [e1b] [e1c] its settings. [e2] Could the administrator [e2a] change it? Ask [e2b] [e2c] where it's kept. The best place is another server, where that administrator can't sign in. [e3] And did [e3a] somebody else read it? Ask for [e3b] [e3c] the reviews, with a name and a date on each one.

## What the bottom layers can do (below)

```screen
# One real machine can __@ti1 act like three__
svg h=560
<g data-at="one" data-fx="fade"><rect x="470" y="452" width="1110" height="84" fill="var(--ahead)" /></g><text x="0" y="507" font-weight="500" data-at="one" hl="one2">One real machine</text>
<g data-at="hyp" data-fx="fade"><rect x="470" y="362" width="1110" height="74" fill="var(--line)" /></g><text x="0" y="411" font-weight="500" data-at="hyp" hl="hyp2">Hypervisor</text>
<g data-at="four" data-fx="fade"><rect x="470" y="272" width="350" height="74" fill="var(--line)" /></g>
<g data-at="four" data-fx="fade"><rect x="850" y="272" width="350" height="74" fill="var(--line)" /></g>
<g data-at="four" data-fx="fade"><rect x="1230" y="272" width="350" height="74" fill="var(--line)" /></g>
<text x="0" y="321" font-weight="500" data-at="four">Operating systems</text>
<g data-at="four" data-fx="fade"><rect x="470" y="66" width="350" height="190" fill="var(--building)" /><icon name="notebook-pen" x="645" y="120" size="80" /></g><text x="645" y="38" text-anchor="middle" data-at="four" hl="acc">Accounting</text>
<g data-at="four" data-fx="fade"><rect x="850" y="66" width="350" height="190" fill="var(--building)" /><icon name="store" x="1025" y="120" size="80" /></g><text x="1025" y="38" text-anchor="middle" data-at="four" hl="web">Web store</text>
<g data-at="four" data-fx="fade"><rect x="1230" y="66" width="350" height="190" fill="var(--building)" /><icon name="banknote" x="1405" y="120" size="80" /></g><text x="1405" y="38" text-anchor="middle" data-at="four" hl="web+0.6">Payroll</text>
<text x="0" y="172" font-weight="500" data-at="four">Programs</text>
--- @bad
# What happens at the bottom __@ti2* reaches everything above__
svg h=540
<g><rect x="470" y="452" width="1110" height="84" fill="var(--ahead)" /></g><text x="0" y="507" font-weight="500" hl="real">One real machine</text>
<g><rect x="470" y="362" width="1110" height="74" fill="var(--line)" /></g><text x="0" y="411" font-weight="500" hl="take">Hypervisor</text>
<g><rect x="470" y="272" width="350" height="74" fill="var(--line)" /></g>
<g><rect x="850" y="272" width="350" height="74" fill="var(--line)" /></g>
<g><rect x="1230" y="272" width="350" height="74" fill="var(--line)" /></g>
<text x="0" y="321" font-weight="500">Operating systems</text>
<g><rect x="470" y="66" width="350" height="190" fill="var(--building)" /><icon name="notebook-pen" x="645" y="120" size="80" /></g><text x="645" y="38" text-anchor="middle">Accounting</text>
<g><rect x="850" y="66" width="350" height="190" fill="var(--building)" /><icon name="store" x="1025" y="120" size="80" /></g><text x="1025" y="38" text-anchor="middle">Web store</text>
<g><rect x="1230" y="66" width="350" height="190" fill="var(--building)" /><icon name="banknote" x="1405" y="120" size="80" /></g><text x="1405" y="38" text-anchor="middle">Payroll</text>
<text x="0" y="172" font-weight="500">Programs</text>
<g data-at="real" data-fx="fade" data-hide="1"><circle cx="1025" cy="494" r="30" fill="var(--quiet)" /><path d="M1013.6 482.6l22.8 22.8m0 -22.8l-22.8 22.8" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="all+0.0" data-fx="fade" data-hide="1"><circle cx="782" cy="104" r="24" fill="var(--quiet)" /><path d="M772.9 94.9l18.2 18.2m0 -18.2l-18.2 18.2" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="all+0.3" data-fx="fade" data-hide="1"><circle cx="1162" cy="104" r="24" fill="var(--quiet)" /><path d="M1152.9 94.9l18.2 18.2m0 -18.2l-18.2 18.2" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="all+0.6" data-fx="fade" data-hide="1"><circle cx="1542" cy="104" r="24" fill="var(--quiet)" /><path d="M1532.9 94.9l18.2 18.2m0 -18.2l-18.2 18.2" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g>
text @tight Both need __@tight2 tight control over who gets to them__
--- @patch
# A patch fixes __@ti3 one piece of software__
svg h=540
<g><rect x="470" y="452" width="1110" height="84" fill="var(--ahead)" /></g><text x="0" y="507" font-weight="500">One real machine</text>
<g><rect x="470" y="362" width="1110" height="74" fill="var(--line)" /></g><text x="0" y="411" font-weight="500" hl="ph">Hypervisor</text>
<g><rect x="470" y="272" width="350" height="74" fill="var(--line)" /></g>
<g><rect x="850" y="272" width="350" height="74" fill="var(--line)" /></g>
<g><rect x="1230" y="272" width="350" height="74" fill="var(--line)" /></g>
<text x="0" y="321" font-weight="500" hl="po">Operating systems</text>
<g><rect x="470" y="66" width="350" height="190" fill="var(--building)" /><icon name="notebook-pen" x="645" y="120" size="80" /></g><text x="645" y="38" text-anchor="middle">Accounting</text>
<g><rect x="850" y="66" width="350" height="190" fill="var(--building)" /><icon name="store" x="1025" y="120" size="80" /></g><text x="1025" y="38" text-anchor="middle">Web store</text>
<g><rect x="1230" y="66" width="350" height="190" fill="var(--building)" /><icon name="banknote" x="1405" y="120" size="80" /></g><text x="1405" y="38" text-anchor="middle">Payroll</text>
<text x="0" y="172" font-weight="500">Programs</text>
<g data-at="ph" data-fx="fade" data-hide="1"><circle cx="1025" cy="399" r="28" fill="var(--green)" /><text x="1025" y="412" text-anchor="middle" fill="#ffffff" style="fill:#ffffff" font-weight="500">1</text></g>
<g data-at="po+0.00" data-fx="fade" data-hide="1"><circle cx="645.0" cy="309" r="28" fill="var(--green)" /><text x="645.0" y="322" text-anchor="middle" fill="#ffffff" style="fill:#ffffff" font-weight="500">2</text></g>
<g data-at="po+0.35" data-fx="fade" data-hide="1"><circle cx="1025.0" cy="309" r="28" fill="var(--green)" /><text x="1025.0" y="322" text-anchor="middle" fill="#ffffff" style="fill:#ffffff" font-weight="500">3</text></g>
<g data-at="po+0.70" data-fx="fade" data-hide="1"><circle cx="1405.0" cy="309" r="28" fill="var(--green)" /><text x="1405.0" y="322" text-anchor="middle" fill="#ffffff" style="fill:#ffffff" font-weight="500">4</text></g>
text @cnt __@cnt2 Four pieces of software__ to keep up to date
```

What about the bottom two layers? They're a different kind of problem. [one] Polar's accounting server isn't really a machine of its own. It's [one2] one real machine, [hyp] and software called [hyp2] a hypervisor, [four] which makes it [ti1] act like three. [acc] The accounting program is on one of them, and [web] the web store and the payroll are on the others. That saves a lot of hardware. [bad] But if [real] the real machine fails, or somebody takes over [take] the hypervisor, [all] all three of them are [ti2] in trouble at once. [tight] So that machine and its hypervisor need [tight2] tight control over who gets to them. [patch] And patches don't travel up. A patch fixes a known weakness in [ti3] one piece of software. [ph] The hypervisor needs its own, [po] and so does each of the three operating systems. [cnt] That's [cnt2] four of them to keep up to date.

## How many people can change the ledger? (keys)

```screen
# The controller counts __@ti1 two people__
[left 38]
image panda-manager 1:1 w=440
[right]
text @qq How many people can change the ledger?
big @two The controller says __@two2 two__
--- @l1
# Who has __@ti2 administrator rights__ on each layer?
svg h=310
<rect x="0" y="6" width="480" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="76" font-weight="500" data-at="l1" hl="l1b">Application</text>
<text x="40" y="158" data-at="jun" hl="jun">Juniper</text>
<text x="40" y="230" data-at="mos" hl="mos">Moss</text>
</g>
<rect x="540" y="6" width="480" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="580" y="76" font-weight="500" data-at="l2" hl="l2b">Database</text>
<text x="580" y="158" data-at="wre" hl="wre">Wren</text>
<text x="580" y="230" data-at="sag" hl="sag">Sage</text>
</g>
<rect x="1080" y="6" width="480" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="1120" y="76" font-weight="500" data-at="l3" hl="l3b">Operating system</text>
<text x="1120" y="158" data-at="sa2" hl="sa2">Sage</text>
<text x="1120" y="230" data-at="bir" hl="bir">Birch</text>
</g>
big @five! __@five2* Five people__, not two
text @lie The controller counted __@lie2 only one layer__
--- @askw
# Two things to ask about __@ti3 each of the five__
buckets h=210
- @why ![keys] __@why2 Why__ do they need it?
- @rd ![log-lumber-reader] __@rd2 Who reads the log__ of what they do?
text @sage If Sage reads the database's log: __@sage2=yellow* a finding__
```

Now here's what an auditor does with all of this. [qq] You ask Polar's controller how many people can change the ledger, and [ti1] the controller says [two] [two2] two. [l1] And that's right, for [l1b] the application. It's [jun] Juniper and [mos] Moss. [l2] Then you ask for [ti2] the administrators of [l2b] the database. That's [wre] Wren and [sag] Sage. [l3] And then for [l3b] the operating system. [sa2] Sage again, and [bir] Birch. So how many people can change the ledger? [pause 1.5] [five] [five2] Five. The controller wasn't lying. [lie] The controller counted [lie2] one layer. [askw] So for [ti3] each of the five, you ask [why] [why2] why they need it, and [rd] [rd2] who reads the log of what they do. [sage] If Sage is the one reading the database's log, you've got [sage2] a finding.

## Keeping it under control (guard)

```screen
# Four controls __@ti1 over administrators__
[left 38]
image keys 1:1 w=440
[right]
list numbers
- @g1 __@g1b A short list__ of people // who need the rights
- @g2 __@g2b An account of their own__ for each
- @g3 __@g3b A log__ that they cannot change
- @g4 __@g4b A review__ by somebody else
--- @nm
# Without names, a log cannot tell you who
[left 38]
image id-badge 1:1 w=420
[right]
big @nm2 The log says __@nm2b dbadmin2__
text @nm3 Is that __@nm4 Wren__, or is it __@nm5 Sage__?
text @nm6 An account for each person __@nm7* would say__
--- @all
# All four controls, __@ti3* on every layer__
[left 54]
svg h=560
<path d="M10 460L230 395L450 460L450 478L230 543L10 478Z" fill="#ffffff" /><g><path d="M20 460L230 400L440 460L230 520Z" fill="var(--building)" /><path d="M20 460L230 520L230 538L20 478Z" fill="var(--ahead)" /><path d="M230 520L440 460L440 478L230 538Z" fill="var(--line)" /></g><g data-at="all2+0.75" data-fx="fade" data-hide="1"><path d="M20 460L230 400L440 460L230 520Z" fill="var(--tint)" /><path d="M20 460L230 520L230 538L20 478Z" fill="var(--marker)" /><path d="M230 520L440 460L440 478L230 538Z" fill="var(--marker)" /></g>
<path d="M10 382L230 317L450 382L450 400L230 465L10 400Z" fill="#ffffff" /><g><path d="M20 382L230 322L440 382L230 442Z" fill="var(--building)" /><path d="M20 382L230 442L230 460L20 400Z" fill="var(--ahead)" /><path d="M230 442L440 382L440 400L230 460Z" fill="var(--line)" /></g><g data-at="all2+0.60" data-fx="fade" data-hide="1"><path d="M20 382L230 322L440 382L230 442Z" fill="var(--tint)" /><path d="M20 382L230 442L230 460L20 400Z" fill="var(--marker)" /><path d="M230 442L440 382L440 400L230 460Z" fill="var(--marker)" /></g>
<path d="M10 304L230 239L450 304L450 322L230 387L10 322Z" fill="#ffffff" /><g><path d="M20 304L230 244L440 304L230 364Z" fill="var(--building)" /><path d="M20 304L230 364L230 382L20 322Z" fill="var(--ahead)" /><path d="M230 364L440 304L440 322L230 382Z" fill="var(--line)" /></g><g data-at="all2+0.45" data-fx="fade" data-hide="1"><path d="M20 304L230 244L440 304L230 364Z" fill="var(--tint)" /><path d="M20 304L230 364L230 382L20 322Z" fill="var(--marker)" /><path d="M230 364L440 304L440 322L230 382Z" fill="var(--marker)" /></g>
<path d="M10 226L230 161L450 226L450 244L230 309L10 244Z" fill="#ffffff" /><g><path d="M20 226L230 166L440 226L230 286Z" fill="var(--building)" /><path d="M20 226L230 286L230 304L20 244Z" fill="var(--ahead)" /><path d="M230 286L440 226L440 244L230 304Z" fill="var(--line)" /></g><g data-at="all2+0.30" data-fx="fade" data-hide="1"><path d="M20 226L230 166L440 226L230 286Z" fill="var(--tint)" /><path d="M20 226L230 286L230 304L20 244Z" fill="var(--marker)" /><path d="M230 286L440 226L440 244L230 304Z" fill="var(--marker)" /></g>
<path d="M10 148L230 83L450 148L450 166L230 231L10 166Z" fill="#ffffff" /><g><path d="M20 148L230 88L440 148L230 208Z" fill="var(--building)" /><path d="M20 148L230 208L230 226L20 166Z" fill="var(--ahead)" /><path d="M230 208L440 148L440 166L230 226Z" fill="var(--line)" /></g><g data-at="all2+0.15" data-fx="fade" data-hide="1"><path d="M20 148L230 88L440 148L230 208Z" fill="var(--tint)" /><path d="M20 148L230 208L230 226L20 166Z" fill="var(--marker)" /><path d="M230 208L440 148L440 166L230 226Z" fill="var(--marker)" /></g>
<path d="M10 70L230 5L450 70L450 88L230 153L10 88Z" fill="#ffffff" /><g><path d="M20 70L230 10L440 70L230 130Z" fill="var(--building)" /><path d="M20 70L230 130L230 148L20 88Z" fill="var(--ahead)" /><path d="M230 130L440 70L440 88L230 148Z" fill="var(--line)" /><path d="M136.2 70L230 43.4L323.8 70L230 96.6Z" fill="#ffffff" /><path d="M171.9 70l58.1 -16.5" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M195.3 76.7l58.1 -16.5" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M218.7 83.3l58.1 -16.5" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g><g data-at="all2+0.00" data-fx="fade" data-hide="1"><path d="M20 70L230 10L440 70L230 130Z" fill="var(--tint)" /><path d="M20 70L230 130L230 148L20 88Z" fill="var(--marker)" /><path d="M230 130L440 70L440 88L230 148Z" fill="var(--marker)" /><path d="M136.2 70L230 43.4L323.8 70L230 96.6Z" fill="#ffffff" /><path d="M171.9 70l58.1 -16.5" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M195.3 76.7l58.1 -16.5" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M218.7 83.3l58.1 -16.5" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /></g>
<text x="475" y="83">Data</text>
<text x="475" y="161">Application</text>
<text x="475" y="239">Middleware</text>
<text x="475" y="317">Operating system</text>
<text x="475" y="395">Virtualization</text>
<text x="475" y="473">Hardware</text>
[right]
text @open A strict program does not help if __@open2=yellow the database under it__ is open
big @gen __@gen2* IT general controls__ ;; Every program depends on them
```

You can't take these rights away from everybody. Somebody has to run the database. So an auditor looks for [ti1] four controls. [g1] First, [g1b] a short list. Only the people whose job needs the rights have them, and they lose them when the job changes. [g2] Second, each person has [g2b] an account of their own. [g3] Third, there's [g3b] a log that they can't change. [g4] And fourth, there's [g4b] a review by somebody else. [nm] The second one's easy to forget. [nm2] Polar's log said only [nm2b] {dbadmin2|D B admin two}. [nm3] Was that [nm4] Wren, or was it [nm5] Sage? [nm6] If each of them had an account of their own, the log [nm7] would say. [all] And you want all four [ti3] on every layer. [all2] [open] A strict accounting program doesn't help much if [open2] the database under it is open. Auditors call controls like these [gen] [gen2] IT general controls, because every program depends on them.

## Put it on its layer (recap)

```screen
# __@ti1 Put each thing on its layer__ first
[left 66]
recap
- @r1 :file-text: __@r1b* Data__ | The numbers themselves
- @r2 :app-window: __@r2b* Application__ | People open it to do their jobs
- @r3 :layers: __@r3b* Middleware__ | Works for the applications
- @r4 :monitor-cog: __@r4b* Operating system__ | Runs one computer
- @r5 :server: __@r5b* Below that__ | The machine, and what splits it
[right]
image cloud-shared-layers 1:1 w=360
--- @r6
# Then ask two questions __@ti2* about that layer__
buckets h=230
- @r6 ![one-key-many-doors] __@r6b Who__ can change something there?
- @r7 ![log-lumber-reader] __@r7b Who else__ reads the log?
```

So when a question gives you a list of technology, [ti1] put each thing on its layer first. [r1] The numbers are [r1b] data. [r2] If people open it to do their jobs, it's [r2b] an application. [r3] If it works for the applications, it's [r3b] middleware, and the database management system is the one to remember. [r4] If it runs one computer, it's [r4b] the operating system. [r5] And [r5b] below that, it's the machine, and whatever splits it into many. [pause 0.8] [r6] Then ask the two questions [ti2] about that layer. [r6b] Who can change something there? [r7] And [r7b] who else reads the log?

## Where to go next (outro)

[links] So the number changed on a layer that the accounting program can't see. When somebody tells you that a system is locked, ask them which layer they mean. [next] In the next video, Polar moves some of its systems to the cloud, and we'll see which of these layers it still has to look after.
