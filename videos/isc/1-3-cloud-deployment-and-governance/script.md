---
number: 1.3
title: Before you move: // deployment models and // who governs the cloud
subtitle: Whose building it is, and five questions to ask before you're in it
bear: globe
spoken: shine
---

## The questions came too late (hook)

```screen
# Before a company moves __@ti1 to the cloud__
[left 38]
image board-looks-at-clouds 1:1 w=460
[right]
list numbers
- @a1 __@a1b Which kind of cloud__ ;; The __@a1c* deployment model__
- @a2 __@a2b Who keeps it under control__ ;; The __@a2c* governance__ of the cloud
text @a3 It is __@a3b the board's business__ too
text @a4 What if __@a4b=yellow the move comes first?__
--- @fine
# $80 million, over a move __@ti2* to the public cloud__
doc Office of the Comptroller of the Currency (OCC) ;; August 6, 2020
- @fine Capital One, civil money penalty | __@fine2* $80 million__
- @why Effective ways to assess the risks | Not set up __@prior=yellow before the move__
- @late The problems | Not corrected __@late2=yellow in time__
text @inno The regulator still __@inno2 encourages responsible innovation__
big @order __@order2* First you ask, and then you move__
```

Before a company moves [ti1] to the cloud, it has two things to settle. [a1] One is [a1b] which kind of cloud to move to. That's called [a1c] the deployment model. [a2] The other is [a2b] who keeps it under control. That's called [a2c] cloud governance, [a3] and it's [a3b] the board's business, as much as the {IT|I T} department's. [a4] Here's what can happen when [a4b] the move comes first. [pause 0.8] In August 2020, a bank regulator charged [fine] Capital One a penalty of [fine2] $80 million. It's from the Office of the Comptroller of the Currency, and it's about [ti2] the cloud. [why] It says that the bank had failed to set up effective ways to assess the risks, [prior] before it moved a lot of its technology to the public cloud. [late] And it says that the bank didn't correct the problems [late2] in time. [inno] The same announcement says that the regulator [inno2] encourages responsible innovation. But there's an order to it. [order] [order2] First you ask, and then you move. [title] In this video, we'll look at [map] the kinds of cloud that you could move to, and [doors] the five questions that a board should ask before anybody packs a thing.

## Whose building is it? (map)

```screen
# A public cloud: __@ti1* anybody can rent space__
[left 38]
image apartments 1:1 w=470
[right]
list plain
- @ten A store, a hospital, an airline: // __@ten2 they share the building__
- @lock Each has __@lock2 its own room, and its own lock__
- @own "Public" does not mean // that __@own2=yellow the public sees your data__
--- @priv
# A private cloud: __@ti2* one company only__
[left 38]
image house 1:1 w=450
[right]
list plain
- @pv1 On __@pv1b the company's own land__, or
- @pv2 Run __@pv2b by somebody else__
- @pv3 Still private: __@pv3b nobody else is in there__
--- @com
# A community cloud: __@ti3* the same rules to follow__
[left 38]
image government 1:1 w=450
[right]
big Shared by a group
list plain
- @com2 For example, __@com3 a few government agencies__
--- @bmap
# A mix of public and private is __@ti4* a hybrid cloud__
svg h=400
<picture name="apartments" x="330" y="250" width="250" height="250" />
<text x="330" y="312" text-anchor="middle" font-weight="500">Public cloud</text>
<text x="330" y="368" text-anchor="middle" data-at="bear" hl="bear1">Customer records</text>
<picture name="house" x="1250" y="250" width="250" height="250" />
<text x="1250" y="312" text-anchor="middle" font-weight="500">Private cloud</text>
<text x="1250" y="368" text-anchor="middle" data-at="bear2" hl="bear3">Financial database</text>
<road y="142" from="520" to="1060" class="green" data-at="hyb" /><road y="186" from="1060" to="520" class="green" data-at="hyb" />
<text x="790" y="106" text-anchor="middle" data-at="both" hl="both2">Data moves between them</text>
--- @choose
# Which one is right __@ti5 depends on the work__
table Deployment model | Who is in it | A good fit for
- @w1 __@w1a Public__ | Many customers | __@w1b Ordinary work__, at a low cost
- @w2 __@w2a Private__ | One company | __@w2b Strict rules__, or tight security
- @w3 __@w3a Community__ | A group | __@w3b Rules that they share__
- @w4 __@w4a Hybrid__ | A mix | __@w4b Sensitive data__ kept private
```

Think of a cloud as a building. A public cloud is one that [ti1] anybody can rent space in. [ten] A store, a hospital, an airline. They [ten2] share the building, [lock] but each has [lock2] its own room, with its own lock. [own] So public doesn't mean that [own2] the public can see your data. [priv] A private cloud is for [ti2] one company. [pv1] It could be on [pv1b] that company's own land, or [pv2] [pv2b] somebody else could run it. [pv3] It's still private, because [pv3b] nobody else is in there. [com] And a community cloud is shared by a group with [ti3] the same rules to follow, [com2] like [com3] a few government agencies. [bmap] Now let's put Bear Co. on the map. [bear] Its [bear1] customer records are in the public cloud. [bear2] Its [bear3] financial database is in a private one, because Bear wants tighter control over that. [hyb] And the two work together. So Bear has [ti4] a hybrid cloud. That's what hybrid means. Some of it's public, some of it's private, [both] and data [both2] moves between them. [pause 0.8] [choose] So which one do you pick? It depends on [ti5] the work. [w1] [w1a] Public usually costs the least, because so many customers share it. It suits [w1b] ordinary work, like email. [w2] [w2a] Private costs more, and a company pays for it when [w2b] the rules are strict, or the security has to be tight. [w3] In [w3a] a community cloud, the members split the cost of meeting [w3b] the rules that they share. [w4] And [w4a] a hybrid lets you keep [w4b] the sensitive data private, and put everything else where it's cheap.

## Two words that sound alike (words)

```screen
# Hybrid and multi-cloud __@ti1=yellow sound the same__
[left 38]
image cloud-desk 1:1 w=440
[right]
list plain
- @h1 __@h1b* Hybrid__: the __@h1c kinds of cloud__ ;; Public and private, used together
- @h2 __@h2b* Multi-cloud__: __@h2c how many providers__ ;; Two or more, whatever kind they are
--- @k1
# Hybrid, multi-cloud, or both?
table Company | Its clouds | So it is
- __@k1a Bear Co.__ | __@k0 One public, one private__ | @k1b __@k1c* Hybrid__
- __@k2 Panda Industries__ | __@pa2 Two public providers__ | @k2b __@k2c* Multi-cloud__
- __@k3 Panda Industries, later__ | __@pb Two public, one private__ | @k3b __@k3c* Both__
--- @two
# Ask __@ti5 two separate questions__
buckets h=220
- @tq1 ![house] Is it a mix of // __@tq1b* public and private__? ;; Then it is hybrid
- @tq2 ![two-clouds-one-office] __@tq2b* How many providers__ // are there? ;; Two or more: multi-cloud
```

There's another word that [ti1] sounds the same, and the exam knows it. That word is multi-cloud. [h1] [h1b] Hybrid is about [h1c] the kinds of cloud. [h2] [h2b] Multi-cloud is about [h2c] how many providers you've got. [k1] So take [k1a] Bear, with [k0] one public cloud and one private one. [k1b] That's [k1c] hybrid. [k2] Panda Industries runs its main business system with [pa2] one public provider, and its customer analysis with another. Which is it? [pause 1.5] That's two providers, so [k2b] it's [k2c] multi-cloud. And nothing's private, so it isn't hybrid. Now say that [k3] a year later, Panda builds [pb] a private cloud too, and connects it. [k3b] Then it's [k3c] both. [two] So when you see a company with a list of systems, ask [ti5] two separate questions. [tq1] Is it a mix of [tq1b] public and private? [tq2] And [tq2b] how many providers are there?

## What a second provider costs (cost)

```screen
# Why would anybody want __@ti1 two providers?__
[left 38]
image two-clouds-one-office 1:1 w=450
[right]
list numbers
- @c1 Each one is good at __@c1b something different__
- @c1c You do not __@c1d depend on just one__
--- @c2
# It is also __@ti2=yellow twice as much to look after__
buckets h=210
- @x1 ![checklist] __@x1b Safe settings__ ;; A separate list // for each provider
- @x2 ![report] __@x2b A SOC 2 report__ ;; From each provider, // __@x2c every year__
--- @c3
# Could Panda Industries really switch?
[left 38]
image moving 1:1 w=450
[right]
list plain
- @y1 Yes, if the work is __@y1b spread out__, or __@y1c can move__
- @y2 No, if it is built on tools // that __@y2b=yellow only one provider has__
big @c4 __@c4b* Vendor lock-in__: stuck with one provider
```

Why would anybody want [ti1] two providers? [c1] Well, each of them is good at [c1b] something different. [c1c] And you don't [c1d] depend on just one of them. [c2] But now there's [ti2] twice as much to look after. [x1] Panda keeps [x1b] a separate list of safe settings for each provider, and [x2] it reads [x2b] each one's SOC 2 report, [x2c] every year. [c3] Be careful with that second reason, though. [y1] It's only true if the work's [y1b] spread out, or if Panda could really [y1c] move it from one to the other. [y2] If it's built everything on tools that [y2b] only one provider has, then it's stuck there. [c4] That's called [c4b] vendor lock-in.

## Five doors (doors)

```screen
# __@ti1 Move the financial database__ to the public cloud?
buckets h=210
- @from ![house] Now: private ;; __@from2 Bear Co.'s own cloud__
- @to ![apartments] The plan: public ;; __@to2 It is cheaper__
- @bd ![board] The board ;; It asks __@bd2* five questions__
--- @g1
# Does it __@ti2 fit our plans, and our risk?__
svg h=430
<path d="M20 241H1560" stroke="var(--line)" stroke-width="5" />
<icon name="door-closed" x="158" y="78" size="180" /><g data-at="g1b" data-fx="fade" data-hide="1"><rect x="66" y="62" width="184" height="176" fill="#ffffff" /><icon name="door-open" x="158" y="78" size="180" class="green" /></g>
<text x="158" y="306" text-anchor="middle" font-weight="500">The plan</text>
<g opacity="0.35"><icon name="door-closed" x="474" y="78" size="180" /></g>
<text x="474" y="306" text-anchor="middle" fill="var(--ahead)">The provider</text>
<g opacity="0.35"><icon name="door-closed" x="790" y="78" size="180" /></g>
<text x="790" y="306" text-anchor="middle" fill="var(--ahead)">The place</text>
<g opacity="0.35"><icon name="door-closed" x="1106" y="78" size="180" /></g>
<text x="1106" y="306" text-anchor="middle" fill="var(--ahead)">The contract</text>
<g opacity="0.35"><icon name="door-closed" x="1422" y="78" size="180" /></g>
<text x="1422" y="306" text-anchor="middle" fill="var(--ahead)">The watch</text>
<text x="790" y="408" text-anchor="middle" data-at="a1" hl="g1b">The team shows that it does</text>
--- @g2
# What if the provider __@ti3 fails, or costs double?__
svg h=430
<path d="M20 241H1560" stroke="var(--line)" stroke-width="5" />
<icon name="door-open" x="158" y="78" size="180" class="green" />
<text x="158" y="306" text-anchor="middle">The plan</text>
<icon name="door-closed" x="474" y="78" size="180" /><g data-at="g2b" data-fx="fade" data-hide="1"><rect x="382" y="62" width="184" height="176" fill="#ffffff" /><icon name="door-open" x="474" y="78" size="180" class="green" /></g>
<text x="474" y="306" text-anchor="middle" font-weight="500">The provider</text>
<g opacity="0.35"><icon name="door-closed" x="790" y="78" size="180" /></g>
<text x="790" y="306" text-anchor="middle" fill="var(--ahead)">The place</text>
<g opacity="0.35"><icon name="door-closed" x="1106" y="78" size="180" /></g>
<text x="1106" y="306" text-anchor="middle" fill="var(--ahead)">The contract</text>
<g opacity="0.35"><icon name="door-closed" x="1422" y="78" size="180" /></g>
<text x="1422" y="306" text-anchor="middle" fill="var(--ahead)">The watch</text>
<text x="790" y="408" text-anchor="middle" data-at="a2">It already has Bear Co.'s customer records</text>
<text x="790" y="472" text-anchor="middle" data-at="a2b" hl="g2b">The team has a plan for that</text>
--- @g3
# Where will the data be, and __@ti4 is that allowed?__
svg h=430
<path d="M20 241H1560" stroke="var(--line)" stroke-width="5" />
<icon name="door-open" x="158" y="78" size="180" class="green" />
<text x="158" y="306" text-anchor="middle">The plan</text>
<icon name="door-open" x="474" y="78" size="180" class="green" />
<text x="474" y="306" text-anchor="middle">The provider</text>
<icon name="door-closed" x="790" y="78" size="180" /><g data-at="g3b" data-fx="fade" data-hide="1"><rect x="698" y="62" width="184" height="176" fill="#ffffff" /><icon name="door-open" x="790" y="78" size="180" class="green" /></g>
<text x="790" y="306" text-anchor="middle" font-weight="500">The place</text>
<g opacity="0.35"><icon name="door-closed" x="1106" y="78" size="180" /></g>
<text x="1106" y="306" text-anchor="middle" fill="var(--ahead)">The contract</text>
<g opacity="0.35"><icon name="door-closed" x="1422" y="78" size="180" /></g>
<text x="1422" y="306" text-anchor="middle" fill="var(--ahead)">The watch</text>
<text x="790" y="408" text-anchor="middle" data-at="a3" hl="a3">It stays in the same country</text>
<text x="790" y="472" text-anchor="middle" data-at="g3b" hl="g3b">The law allows that</text>
--- @g4
# What is in __@ti5 the contract?__
svg h=430
<path d="M20 241H1560" stroke="var(--line)" stroke-width="5" />
<icon name="door-open" x="158" y="78" size="180" class="green" />
<text x="158" y="306" text-anchor="middle">The plan</text>
<icon name="door-open" x="474" y="78" size="180" class="green" />
<text x="474" y="306" text-anchor="middle">The provider</text>
<icon name="door-open" x="790" y="78" size="180" class="green" />
<text x="790" y="306" text-anchor="middle">The place</text>
<icon name="door-closed" x="1106" y="78" size="180" /><g data-at="g4b" data-fx="fade" data-hide="1"><circle cx="1172" cy="96" r="30" fill="var(--quiet)" /><path d="M1160.6 84.6L1183.4 107.4M1183.4 84.6L1160.6 107.4" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g>
<text x="1106" y="306" text-anchor="middle" font-weight="500">The contract</text>
<g opacity="0.35"><icon name="door-closed" x="1422" y="78" size="180" /></g>
<text x="1422" y="306" text-anchor="middle" fill="var(--ahead)">The watch</text>
<text x="790" y="408" text-anchor="middle" data-at="a4">It promises reports, and quick notice</text>
<text x="790" y="472" text-anchor="middle" data-at="a4b" hl="g4b=yellow">Nothing about getting the data back</text>
--- @g5
# Who __@ti6 keeps an eye on it__ afterward?
svg h=430
<path d="M20 241H1560" stroke="var(--line)" stroke-width="5" />
<icon name="door-open" x="158" y="78" size="180" class="green" />
<text x="158" y="306" text-anchor="middle">The plan</text>
<icon name="door-open" x="474" y="78" size="180" class="green" />
<text x="474" y="306" text-anchor="middle">The provider</text>
<icon name="door-open" x="790" y="78" size="180" class="green" />
<text x="790" y="306" text-anchor="middle">The place</text>
<icon name="door-closed" x="1106" y="78" size="180" />
<circle cx="1172" cy="96" r="30" fill="var(--quiet)" /><path d="M1160.6 84.6L1183.4 107.4M1183.4 84.6L1160.6 107.4" stroke="#ffffff" stroke-width="6" stroke-linecap="round" />
<text x="1106" y="306" text-anchor="middle">The contract</text>
<icon name="door-closed" x="1422" y="78" size="180" /><g data-at="g5b" data-fx="fade" data-hide="1"><rect x="1330" y="62" width="184" height="176" fill="#ffffff" /><icon name="door-open" x="1422" y="78" size="180" class="green" /></g>
<text x="1422" y="306" text-anchor="middle" font-weight="500">The watch</text>
<text x="790" y="408" text-anchor="middle" data-at="a5" hl="g5b">Somebody has been named</text>
text @wait It moves when the contract has __@wait2* a way out__
--- @names
# The five questions __@ti7 have proper names__
table The door | Its proper name
- @m1 The plan | __@m1b Strategy and risk appetite__
- @m2 The provider | __@m2b Concentration risk__: leaning on one company
- @m3 The place | __@m3b Data location and compliance__
- @m4 The contract | __@m4b Contract terms__, with an __@m4c exit plan__
- @m5 The watch | __@m5b Ongoing monitoring__
--- @more
# Two doors where __@ti8 the details matter__
[left 50]
doc The place ;; Privacy laws that may apply
- @l1 Health records in the United States | __@l1b HIPAA__
- @l2 People in the European Union | __@l2b GDPR__
[right]
doc The contract ;; What it has to cover
- @t1 __@t1b Service levels__ |
- @t2 __@t2b Quick notice__ of incidents |
- @t3 __@t3b An audit__, or SOC reports |
- @t4 __@t4b An exit plan__ |
```

Bear's finance team wants to [ti1] move that financial database out of [from] [from2] the private cloud. [to] The public one is [to2] cheaper. [bd] So it goes to the board, and the board asks [bd2] five questions. [g1] First, does it [ti2] fit our plans, and how much risk we're willing to take? [a1] The team shows [g1b] that it does. [g2] Second, what if this provider [ti3] goes down for a day, or doubles its price? [a2] It already has Bear's customer records, so now Bear would be leaning on it twice. [g2b] [a2b] The team has a plan for that. [g3] Third, where will the data really be, and [ti4] does the law let us keep it there? [a3] It stays in the same country, and [g3b] the law allows that. [g4] Fourth, what's in [ti5] the contract? [a4] It promises reports, and quick word of any trouble. But it [a4b] doesn't say how Bear gets its data back if it wants to leave. [g4b] So that door stays shut. [g5] And fifth, who [ti6] keeps an eye on it afterward? [a5] [g5b] Somebody's been named. So does the database move? Not yet. [wait] It moves when the contract has [wait2] a way out. [pause 0.8] [names] Those five questions have [ti7] proper names too. [m1] The plan is about [m1b] strategy and risk appetite, which is how much risk you're willing to take. [m2] The provider is about [m2b] concentration risk. That's the risk of leaning too much on one company. [m3] The place is [m3b] data location and compliance. [m4] The contract is [m4b] the contract terms, with [m4c] an exit plan. [m5] And the watch is [m5b] ongoing monitoring. [more] For two of them, know [ti8] the details. [l1] The place matters because of privacy laws, like [l1b] HIPAA for health records in the United States, [l2] and the [l2b] GDPR for people in the European Union. [t1] And a good contract covers [t1b] service levels, [t2] [t2b] quick notice of incidents, [t3] the right to [t3b] audit the provider or get its {SOC|sock} reports, and [t4] [t4b] that exit plan.

## The move nobody asked about (shadow)

```screen
# What is wrong with __@ti1 $15 a month?__
[left 52]
doc Expense report ;; __@sm A sales manager__ at Bear Co., in March
- @e1 Train to a client | $86
- @e2 Client lunch | $64
- @e3 File-sharing app, monthly | __@e3b* $15__
[right]
list plain
- @f1 __@f1b No contract__ was read
- @f2 __@f2b No review__ of who runs it
- @f3 __@f3b=yellow Bear Co.'s customer list__ is in it
--- @sh
# Nobody approved it: this is __@ti2* shadow IT__
[left 38]
image receipts 1:1 w=440
[right]
list plain
- @sh1 Technology that people use // __@sh2 without anybody approving it__
- @sh3 Small and cheap, so __@sh4 easy to miss__
- @sh5 So somebody has to __@sh6 keep watching__
--- @find
# Three ways to __@ti3 bring it into the light__
list numbers
- @i1 __@i1b Read the expense reports__ ;; Look for software that nobody asked about
- @i2 __@i2b Watch the network__ ;; See which cloud services people really use
- @i3 __@i3b Make it easy to ask__ ;; A quick yes or no keeps people from going around you
```

Some moves never get to the board at all. Look at this expense report. [e1] There's a train, [e2] and a lunch, [e3] and [e3b] $15 for a file-sharing app. [sm] The sales manager wanted an easier way to send files, and signed up with a company card. [ti1] What's wrong with that? [f1] [f1b] Nobody read a contract. [f2] [f2b] Nobody looked at who runs the thing, or how safe it is. [f3] And now [f3b] Bear's customer list is in it. [sh] That's called [ti2] shadow {IT|I T}, [sh1] which is technology that people use [sh2] without anybody approving it. [sh3] It's small and it's cheap, so it's [sh4] easy to miss. [sh5] That's why somebody has to [sh6] keep watching, and not only the systems that the board knows about. [pause 0.8] [find] So how do you [ti3] find it? [i1] [i1b] Read the expense reports, as we just did, and look for software. [i2] [i2b] Watch the network, and see which cloud services people really use. [i3] And [i3b] make it easy to ask. If the right way takes three months, people will go around it.

## What COSO adds (coso)

```screen
# __@ti1* COSO__ has a framework for this
[left 38]
image board 1:1 w=460
[right]
small The Committee of Sponsoring Organizations of the Treadway Commission
list plain
- @erm It starts from __@erm2 enterprise risk management__ (ERM)
- @yr In __@yr2 2021__, it applied that to __@cl2 cloud computing__
--- @five
# The framework has __@ti2 five parts__
table COSO's part | In the cloud
- @s1 __@s1a Governance and culture__ | __@s1b The board oversees__ it
- @s2 __@s2a Strategy and objective-setting__ | The move __@s2b fits the plan__
- @s3 __@s3a Performance__ | __@s3b Find the risks__, and act on them
- @s4 __@s4a Review and revision__ | __@s4b Notice__ when things change
- @s5 __@s5a Information, communication, and reporting__ | __@s5b Tell the people__ who decide
--- @main
# COSO's main idea __@ti3 fits in one sentence__
[left 38]
image watching-the-provider 1:1 w=460
[right]
big @resp You can __@resp1 outsource the technology__. // You cannot outsource // __@resp2* the responsibility__.
text @who It stays with __@who2 the board and management__
```

If you want all of this in a framework, [ti1] COSO has one. [erm] It took its framework for [erm2] enterprise risk management, [yr] and in [yr2] 2021 it applied that [cl2] to the cloud. [five] There are [ti2] five parts. [s1] [s1a] Governance and culture means that [s1b] the board oversees how you use the cloud. [s2] [s2a] Strategy and objective-setting means that the move [s2b] fits the plan, and how much risk you'll take. [s3] [s3a] Performance is where you [s3b] find the risks and do something about them. That's most of our doors. [s4] [s4a] Review and revision means that you [s4b] notice when something changes, like a new price, or a new app on an expense report. [s5] And [s5a] information, communication, and reporting means that [s5b] the people who decide hear about it. [main] The main idea [ti3] fits in one sentence. [resp] You can [resp1] outsource the technology, [who] but [who2] the board and management are [resp2] still responsible for it.

## Three questions to keep (recap)

```screen
# Whose building, how many, and __@ti9 who said yes__
[left 66]
recap
- @r1 :building-2: __@r1b* Public__ | Anybody can rent there
- @r2 :lock: __@r2b* Private__ | One company
- @r3 :landmark: __@r3b* Community__ | A group with the same rules
- @r4 :blend: __@r4b* Hybrid__ | A mix of public and private
- @r5 :copy: __@r5b* Multi-cloud__ | Two or more providers
[right]
image board-looks-at-clouds 1:1 w=360
```

So here are the words again. [r1] [r1b] Public means that anybody can rent there. [r2] [r2b] Private means one company. [r3] [r3b] Community means a group with the same rules. [r4] [r4b] Hybrid is a mix of public and private. [r5] And [r5b] multi-cloud is two or more providers. And whichever it is, [ti9] somebody asked the five questions first.

## Where to go next (outro)

[links] So before anything moves, ask whose building it is, who else is in it, and how you'd get out. [next] In the next video, we'll go inside the one system that sales, inventory, and accounting all share. One wrong price goes in, and we'll see how far it gets.
