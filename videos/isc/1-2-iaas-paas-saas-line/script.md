---
number: 1.2
title: IaaS, PaaS, or SaaS: // where the line moves
subtitle: What the cloud provider looks after, and what is still yours
bear: balloons
spoken: shine
links: IT Infrastructure: the chapter, its practice questions, and a simulation
---

## Whose patch was it? (hook)

```screen
# The cloud: computers that __@ti1 somebody else runs__
[left 38]
image cloud-desk 1:1 w=460
[right]
big @cl __@cl2* Cloud computing__
list plain
- @net You rent them __@net2 over the internet__
- @pay You pay __@pay2 for what you use__
- @csp The company that runs them: // a __@csp2* cloud provider__
- @two Now two companies keep __@two2 one system__ safe
--- @in
# Nobody __@ti2=yellow* installed the patch__
buckets h=210
- @in ![knock-or-break-in] A break-in ;; At a server that __@in2 Polar Inc. uses__
- @pat ![calendar] The patch for it ;; Ready for __@pat2 two months__
--- @q1
# Each one thought __@ti3 the other was doing it__
buckets h=210
- @q1 ![office] Polar Inc. ;; "It is in the cloud, // so __@q1b you patch it__."
- @q2 ![data-center] The cloud provider ;; "We rent out the servers. // __@q2b What runs on them__ is yours."
big @who __@who2* Who is right?__
```

[cl] When a company uses [cl2] the cloud, it's using computers and software that [ti1] somebody else runs. [net] It rents them [net2] over the internet, [pay] and it pays [pay2] for what it uses. [csp] The company that runs them is called [csp2] a cloud provider. [two] So now two companies have to keep [two2] one system safe, and it has to be clear who does what. [pause 0.8] [in] Somebody breaks into a server that [in2] Polar Inc. uses. [pat] They got in through a weakness in the operating system, and there'd been a patch for it for [pat2] two months. Nobody had [ti2] installed it. [q1] Polar says that the server is in the cloud, so [q1b] that was the provider's job. [q2] The provider says that it only rents out the servers, and [q2b] what runs on them is up to Polar. They've got a signed contract, and each of them [ti3] thought that the other one was doing it. [who] So [who2] who's right? [title] In this video, we'll [stairs] draw the line between a company and its cloud provider, and see how it moves with [three] what the company buys.

## What makes it a cloud? (cloud)

```screen
# Five things __@ti1* make it a cloud__
small @nist From the National Institute of Standards and Technology (NIST)
table  | What it means
- @c1 __@c1a On-demand self-service__ | You __@c1b set it up yourself__, when you need it
- @c2 __@c2a Broad network access__ | You reach it __@c2b from any device__
- @c3 __@c3a Resource pooling__ | Many customers __@c3b share the machines__
- @c4 __@c4a Rapid elasticity__ | You get __@c4b more, or less, quickly__
- @c5 __@c5a Measured service__ | You pay __@c5b for what you use__
--- @dec
# Elastic and measured: __@ti2 rent more for three days__
columns h=400
- (legend) gray Servers that Polar Inc. needs in one month
- @oct Most days | 4
- @dec2 (green) Closing the books | 10
- @jan After that | 4
text @own Six of its own servers would __@own2 sit idle__ on the other days
```

First, what makes something a cloud? [nist] The National Institute of Standards and Technology, or NIST, lists [ti1] five things. [c1] [c1a] On-demand self-service means that you [c1b] set it up yourself, without calling anybody. [c2] [c2a] Broad network access means that you reach it over the network, [c2b] from a laptop, a tablet, or a phone. [c3] [c3a] Resource pooling means that many customers [c3b] share the provider's machines. [c4] [c4a] Rapid elasticity means that you can get [c4b] more of it in a hurry, and give it back just as fast. [c5] And [c5a] measured service means that it's metered, like electricity. You pay [c5b] for what you use. [dec] Here's why a company wants the last two. On most days, Polar's accounting needs [oct] 4 servers. But when it closes the books at the end of the month, it needs [dec2] 10 of them, for three days. In the cloud, it rents [ti2] the other six for just those days, [jan] and then it gives them back. [own] If Polar owned all 10, six of them would [own2] sit idle for the rest of the month.

## The line climbs (stairs)

```screen
# On premises, all six layers __@n9 are Polar Inc.'s__
svg h=624
<text x="0" y="122" hl="six+0.0">Data</text>
<text x="0" y="214" hl="six+0.2">Application</text>
<text x="0" y="306" hl="six+0.4">Middleware</text>
<text x="0" y="398" hl="six+0.6">Operating system</text>
<text x="0" y="490" hl="six+0.8">Virtualization</text>
<text x="0" y="582" hl="six+1.0">Hardware and facilities</text>
<g data-at="c0" data-fx="fade"><text x="599" y="36" text-anchor="middle" font-weight="500" hl="n0">On premises</text>
<rect x="470" y="66" width="258" height="86" fill="var(--building)" />
<rect x="470" y="158" width="258" height="86" fill="var(--building)" />
<rect x="470" y="250" width="258" height="86" fill="var(--building)" />
<rect x="470" y="342" width="258" height="86" fill="var(--building)" />
<rect x="470" y="434" width="258" height="86" fill="var(--building)" />
<rect x="470" y="526" width="258" height="86" fill="var(--building)" />
<text x="599" y="122" text-anchor="middle">Polar Inc.</text></g>
<text x="881" y="36" text-anchor="middle" fill="var(--ahead)">IaaS</text>
<text x="1163" y="36" text-anchor="middle" fill="var(--ahead)">PaaS</text>
<text x="1445" y="36" text-anchor="middle" fill="var(--ahead)">SaaS</text>
--- @c1
# Infrastructure as a service: __@ti1 rent the servers__
svg h=624
<text x="0" y="122">Data</text>
<text x="0" y="214">Application</text>
<text x="0" y="306">Middleware</text>
<text x="0" y="398" hl="os">Operating system</text>
<text x="0" y="490" hl="iaas3">Virtualization</text>
<text x="0" y="582" hl="iaas3">Hardware and facilities</text>
<g><text x="599" y="36" text-anchor="middle" font-weight="500">On premises</text>
<rect x="470" y="66" width="258" height="86" fill="var(--building)" />
<rect x="470" y="158" width="258" height="86" fill="var(--building)" />
<rect x="470" y="250" width="258" height="86" fill="var(--building)" />
<rect x="470" y="342" width="258" height="86" fill="var(--building)" />
<rect x="470" y="434" width="258" height="86" fill="var(--building)" />
<rect x="470" y="526" width="258" height="86" fill="var(--building)" />
<text x="599" y="122" text-anchor="middle">Polar Inc.</text></g>
<g data-at="c1" data-fx="fade"><text x="881" y="36" text-anchor="middle" font-weight="500" hl="n1">IaaS</text>
<rect x="752" y="66" width="258" height="86" fill="var(--building)" />
<rect x="752" y="158" width="258" height="86" fill="var(--building)" />
<rect x="752" y="250" width="258" height="86" fill="var(--building)" />
<rect x="752" y="342" width="258" height="86" fill="var(--building)" />
<text x="881" y="122" text-anchor="middle">Polar Inc.</text></g>
<g data-at="v1" data-fx="fade"><rect x="752" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="752" y="526" width="258" height="86" fill="var(--tint)" />
<text x="881" y="582" text-anchor="middle">Provider</text></g>
<text x="1163" y="36" text-anchor="middle" fill="var(--ahead)">PaaS</text>
<text x="1445" y="36" text-anchor="middle" fill="var(--ahead)">SaaS</text>
--- @c2
# Platform as a service: __@ti2 bring your own application__
svg h=624
<text x="0" y="122" hl="mined">Data</text>
<text x="0" y="214" hl="mine">Application</text>
<text x="0" y="306" hl="mid">Middleware</text>
<text x="0" y="398" hl="osp">Operating system</text>
<text x="0" y="490">Virtualization</text>
<text x="0" y="582">Hardware and facilities</text>
<g><text x="599" y="36" text-anchor="middle" font-weight="500">On premises</text>
<rect x="470" y="66" width="258" height="86" fill="var(--building)" />
<rect x="470" y="158" width="258" height="86" fill="var(--building)" />
<rect x="470" y="250" width="258" height="86" fill="var(--building)" />
<rect x="470" y="342" width="258" height="86" fill="var(--building)" />
<rect x="470" y="434" width="258" height="86" fill="var(--building)" />
<rect x="470" y="526" width="258" height="86" fill="var(--building)" />
<text x="599" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><text x="881" y="36" text-anchor="middle" font-weight="500">IaaS</text>
<rect x="752" y="66" width="258" height="86" fill="var(--building)" />
<rect x="752" y="158" width="258" height="86" fill="var(--building)" />
<rect x="752" y="250" width="258" height="86" fill="var(--building)" />
<rect x="752" y="342" width="258" height="86" fill="var(--building)" />
<text x="881" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><rect x="752" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="752" y="526" width="258" height="86" fill="var(--tint)" />
<text x="881" y="582" text-anchor="middle">Provider</text></g>
<g data-at="c2" data-fx="fade"><text x="1163" y="36" text-anchor="middle" font-weight="500" hl="n2">PaaS</text>
<rect x="1034" y="66" width="258" height="86" fill="var(--building)" />
<rect x="1034" y="158" width="258" height="86" fill="var(--building)" />
<text x="1163" y="122" text-anchor="middle">Polar Inc.</text></g>
<g data-at="v2" data-fx="fade"><rect x="1034" y="250" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="342" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="526" width="258" height="86" fill="var(--tint)" />
<text x="1163" y="582" text-anchor="middle">Provider</text></g>
<text x="1445" y="36" text-anchor="middle" fill="var(--ahead)">SaaS</text>
--- @c3
# Software as a service: __@ti3 sign in, and use it__
svg h=624
<text x="0" y="122">Data</text>
<text x="0" y="214" hl="app">Application</text>
<text x="0" y="306">Middleware</text>
<text x="0" y="398">Operating system</text>
<text x="0" y="490">Virtualization</text>
<text x="0" y="582">Hardware and facilities</text>
<g><text x="599" y="36" text-anchor="middle" font-weight="500">On premises</text>
<rect x="470" y="66" width="258" height="86" fill="var(--building)" />
<rect x="470" y="158" width="258" height="86" fill="var(--building)" />
<rect x="470" y="250" width="258" height="86" fill="var(--building)" />
<rect x="470" y="342" width="258" height="86" fill="var(--building)" />
<rect x="470" y="434" width="258" height="86" fill="var(--building)" />
<rect x="470" y="526" width="258" height="86" fill="var(--building)" />
<text x="599" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><text x="881" y="36" text-anchor="middle" font-weight="500">IaaS</text>
<rect x="752" y="66" width="258" height="86" fill="var(--building)" />
<rect x="752" y="158" width="258" height="86" fill="var(--building)" />
<rect x="752" y="250" width="258" height="86" fill="var(--building)" />
<rect x="752" y="342" width="258" height="86" fill="var(--building)" />
<text x="881" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><rect x="752" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="752" y="526" width="258" height="86" fill="var(--tint)" />
<text x="881" y="582" text-anchor="middle">Provider</text></g>
<g><text x="1163" y="36" text-anchor="middle" font-weight="500">PaaS</text>
<rect x="1034" y="66" width="258" height="86" fill="var(--building)" />
<rect x="1034" y="158" width="258" height="86" fill="var(--building)" />
<text x="1163" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><rect x="1034" y="250" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="342" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="526" width="258" height="86" fill="var(--tint)" />
<text x="1163" y="582" text-anchor="middle">Provider</text></g>
<g data-at="c3" data-fx="fade"><text x="1445" y="36" text-anchor="middle" font-weight="500" hl="n3">SaaS</text>
<rect x="1316" y="66" width="258" height="86" fill="var(--building)" />
<text x="1445" y="122" text-anchor="middle">Polar Inc.</text></g>
<g data-at="v3" data-fx="fade"><rect x="1316" y="158" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="250" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="342" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="526" width="258" height="86" fill="var(--tint)" />
<text x="1445" y="582" text-anchor="middle">Provider</text></g>
--- @climb
# The more you buy, __@ti4 the higher the line__
svg h=624
<text x="0" y="122" hl="top">Data</text>
<text x="0" y="214">Application</text>
<text x="0" y="306">Middleware</text>
<text x="0" y="398">Operating system</text>
<text x="0" y="490">Virtualization</text>
<text x="0" y="582">Hardware and facilities</text>
<g><text x="599" y="36" text-anchor="middle" font-weight="500">On premises</text>
<rect x="470" y="66" width="258" height="86" fill="var(--building)" />
<rect x="470" y="158" width="258" height="86" fill="var(--building)" />
<rect x="470" y="250" width="258" height="86" fill="var(--building)" />
<rect x="470" y="342" width="258" height="86" fill="var(--building)" />
<rect x="470" y="434" width="258" height="86" fill="var(--building)" />
<rect x="470" y="526" width="258" height="86" fill="var(--building)" />
<text x="599" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><text x="881" y="36" text-anchor="middle" font-weight="500">IaaS</text>
<rect x="752" y="66" width="258" height="86" fill="var(--building)" />
<rect x="752" y="158" width="258" height="86" fill="var(--building)" />
<rect x="752" y="250" width="258" height="86" fill="var(--building)" />
<rect x="752" y="342" width="258" height="86" fill="var(--building)" />
<text x="881" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><rect x="752" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="752" y="526" width="258" height="86" fill="var(--tint)" />
<text x="881" y="582" text-anchor="middle">Provider</text></g>
<g><text x="1163" y="36" text-anchor="middle" font-weight="500">PaaS</text>
<rect x="1034" y="66" width="258" height="86" fill="var(--building)" />
<rect x="1034" y="158" width="258" height="86" fill="var(--building)" />
<text x="1163" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><rect x="1034" y="250" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="342" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="1034" y="526" width="258" height="86" fill="var(--tint)" />
<text x="1163" y="582" text-anchor="middle">Provider</text></g>
<g><text x="1445" y="36" text-anchor="middle" font-weight="500">SaaS</text>
<rect x="1316" y="66" width="258" height="86" fill="var(--building)" />
<text x="1445" y="122" text-anchor="middle">Polar Inc.</text></g>
<g><rect x="1316" y="158" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="250" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="342" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="434" width="258" height="86" fill="var(--tint)" />
<rect x="1316" y="526" width="258" height="86" fill="var(--tint)" />
<text x="1445" y="582" text-anchor="middle">Provider</text></g>
<path data-at="climb" data-fx="draw" data-hide="1" data-d="2.5" pathLength="1000" stroke-dasharray="1000 1000" d="M470 618L740 618L740 431L1022 431L1022 247L1304 247L1304 155L1574 155" fill="none" stroke="var(--green)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" />
--- @srm
# The name for this: __@ti5* the shared responsibility model__
buckets h=230
- @of ![data-center] Security __@of2* of__ the cloud: the provider ;; __@of3 The building, the hardware__, // and the virtualization
- @inn ![your-half-of-the-lock] Security __@inn2* in__ the cloud: you ;; Your __@inn3 data, your users__, // and your settings
```

These are [six] the six layers from the last video. [c0] When Polar runs a system in its own building, that's called [n0] on premises, and all six of them [n9] are Polar's to look after. [c1] Now it [ti1] rents servers in the cloud instead. That's [n1] infrastructure as a service. [v1] The provider has [iaas3] the building, the hardware, and the virtualization. Polar still has [os] the operating system, and everything on top of it. [c2] Next is [n2] platform as a service. [v2] Here the provider also runs [osp] the operating system and [mid] the middleware, with the database in it. So Polar [ti2] brings [mine] its own application, [mined] and its data. [c3] And then there's [n3] software as a service. [v3] [app] The application is the provider's too. You [ti3] sign in, and you use it. [climb] So look at the line between them. The further to the right you go, [ti4] the higher it climbs, and the less there is for Polar to do. But it never gets [top] all the way to the top. [pause 0.8] [srm] This split has a name: [ti5] the shared responsibility model. [of] The provider looks after security [of2] of the cloud: [of3] the building, the hardware, and the virtualization. [inn] You look after security [inn2] in the cloud: [inn3] your data, your users, and your settings. The layers in between depend on what you bought.

## Three systems to move (three)

```screen
# How much of it does Polar Inc. __@ti1 have to control?__
buckets h=210
- @c ![old-computer] __@ca Cost accounting__ ;; Works only with __@cb an old version // of one database program__
- @p ![tailor-made-software] __@pa A pricing tool__ ;; Polar Inc.'s developers // __@pb write the code__
- @e ![envelope] __@ea Email__ ;; It needs __@eb what // everybody needs__
--- @c2
# Each system gets its own kind of cloud
svg h=430
<text x="230" y="34" text-anchor="middle" font-weight="500" hl="c2a">Cost accounting</text>
<g data-at="c2" data-fx="fade"><rect x="100" y="76" width="260" height="40" fill="var(--building)" /><rect x="100" y="122" width="260" height="40" fill="var(--building)" /><rect x="100" y="168" width="260" height="40" fill="var(--building)" /><rect x="100" y="214" width="260" height="40" fill="var(--building)" /><rect x="100" y="260" width="260" height="40" fill="var(--tint)" /><rect x="100" y="306" width="260" height="40" fill="var(--tint)" /><path d="M100 257h260" stroke="var(--green)" stroke-width="7" /></g><text x="230" y="412" text-anchor="middle" font-weight="500" data-at="c2" hl="c2b">Infrastructure (IaaS)</text>
<text x="790" y="34" text-anchor="middle" font-weight="500" hl="p2a">Pricing tool</text>
<g data-at="p2" data-fx="fade"><rect x="660" y="76" width="260" height="40" fill="var(--building)" /><rect x="660" y="122" width="260" height="40" fill="var(--building)" /><rect x="660" y="168" width="260" height="40" fill="var(--tint)" /><rect x="660" y="214" width="260" height="40" fill="var(--tint)" /><rect x="660" y="260" width="260" height="40" fill="var(--tint)" /><rect x="660" y="306" width="260" height="40" fill="var(--tint)" /><path d="M660 165h260" stroke="var(--green)" stroke-width="7" /></g><text x="790" y="412" text-anchor="middle" font-weight="500" data-at="p2" hl="p2b">Platform (PaaS)</text>
<text x="1350" y="34" text-anchor="middle" font-weight="500" hl="e2a">Email</text>
<g data-at="e2" data-fx="fade"><rect x="1220" y="76" width="260" height="40" fill="var(--building)" /><rect x="1220" y="122" width="260" height="40" fill="var(--tint)" /><rect x="1220" y="168" width="260" height="40" fill="var(--tint)" /><rect x="1220" y="214" width="260" height="40" fill="var(--tint)" /><rect x="1220" y="260" width="260" height="40" fill="var(--tint)" /><rect x="1220" y="306" width="260" height="40" fill="var(--tint)" /><path d="M1220 119h260" stroke="var(--green)" stroke-width="7" /></g><text x="1350" y="412" text-anchor="middle" font-weight="500" data-at="e2" hl="e2b">Software (SaaS)</text>
text @rent On rented servers, all three would work, with __@rent2 more work for you__
--- @all
# Less work also means __@ti3 less control__
columns h=400
- (legend) gray Layers that Polar Inc. looks after, out of six
- @l0 On premises | 6
- @l1 IaaS | 4
- @l2 PaaS | 2
- @l3 (green) SaaS | 1
text @trade The question: __@trade2* which layers must you control?__
```

Let's use it. Polar has three systems to move. For each one, ask [ti1] how much of it Polar really has to control. [c] The first is [ca] cost accounting. It's old, and it only works with [cb] an old version of one database program. [p] The second is [pa] a pricing tool. Polar's own developers [pb] wrote it, and they change it every month. They'd be happy never to see a server again. [e] And the third is [ea] email. Polar needs [eb] what everybody needs. So which one goes where? [pause 1.5] [c2] [c2a] Cost accounting needs [c2b] infrastructure as a service. Polar has to install that old database itself, so it needs a server that it controls. [p2] [p2a] The pricing tool fits [p2b] a platform. The developers bring their code, and the provider runs what's under it. [e2] And [e2a] email is [e2b] software as a service. Why run any of that yourself? [rent] You could put all three on rented servers, and it'd work. You'd just be doing [rent2] a lot more of the work. [pause 0.8] [all] So that's the trade. On premises, [l0] Polar looks after six layers. With IaaS, [l1] it's four. With PaaS, [l2] it's two. And with SaaS, [l3] it's only one, the data. That's less work every time. But it's also [ti3] less control, because the provider decides how its layers are set up. [trade] So before you choose, ask [trade2] which layers you have to control yourself.

## Back to the break-in (patch)

```screen
# __@ti0 On rented servers__, the patch was __@ti1* Polar Inc.'s job__
svg h=520
<text x="0" y="165" font-weight="500">Polar Inc.</text>
<text x="0" y="480" font-weight="500" hl="prov">The provider</text>
<path d="M0 345H1580" stroke="var(--green)" stroke-width="8" stroke-linecap="round" />
<g data-at="s3a" data-fx="fade"><icon name="folder-lock" x="440" y="0" size="72" /></g><text x="440" y="122" class="sm" text-anchor="middle" data-at="s3a" hl="s3ah">The data</text>
<g data-at="s3b" data-fx="fade"><icon name="key-round" x="760" y="0" size="72" /></g><text x="760" y="122" class="sm" text-anchor="middle" data-at="s3b" hl="s3bh">Who gets in</text>
<g data-at="s3" data-fx="fade"><icon name="calculator" x="1080" y="0" size="72" /></g><text x="1080" y="122" class="sm" text-anchor="middle" data-at="s3" hl="s3h">The program</text>
<g data-at="s1" data-fx="fade"><icon name="monitor-cog" x="440" y="190" size="72" /></g><text x="440" y="312" class="sm" text-anchor="middle" data-at="s1" hl="s1h">Windows patches</text>
<g data-at="s2" data-fx="fade"><icon name="database" x="760" y="190" size="72" /></g><text x="760" y="312" class="sm" text-anchor="middle" data-at="s2" hl="s2h">Database patches</text>
<g data-at="s4" data-fx="fade"><icon name="layers-2" x="440" y="390" size="72" /></g><text x="440" y="512" class="sm" text-anchor="middle" data-at="s4" hl="s4h">Virtualization</text>
<g data-at="s4" data-fx="fade"><icon name="server" x="760" y="390" size="72" /></g><text x="760" y="512" class="sm" text-anchor="middle" data-at="s4" hl="s4h">Servers</text>
<g data-at="s4" data-fx="fade"><icon name="network" x="1080" y="390" size="72" /></g><text x="1080" y="512" class="sm" text-anchor="middle" data-at="s4" hl="s4h">Network</text>
<g data-at="s4" data-fx="fade"><icon name="building-2" x="1400" y="390" size="72" /></g><text x="1400" y="512" class="sm" text-anchor="middle" data-at="s4" hl="s4h">The building</text>
--- @move
# On a platform, it would be __@ti2* the provider's job__
svg h=530
<text x="0" y="75" font-weight="500" hl="pol2">Polar Inc.</text>
<text x="0" y="385" font-weight="500">The provider</text>
<path d="M0 165H1580" stroke="var(--green)" stroke-width="8" stroke-linecap="round" />
<icon name="folder-lock" x="440" y="0" size="72" /><text x="440" y="122" class="sm" text-anchor="middle">The data</text>
<icon name="key-round" x="760" y="0" size="72" /><text x="760" y="122" class="sm" text-anchor="middle">Who gets in</text>
<g data-at="t2" data-fx="fade"><icon name="code-xml" x="1080" y="0" size="72" /></g><text x="1080" y="122" class="sm" text-anchor="middle" data-at="t2" hl="t2h">Its own code</text>
<g data-at="t1" data-fx="fade"><icon name="monitor-cog" x="440" y="215" size="72" /></g><text x="440" y="337" class="sm" text-anchor="middle" data-at="t1" hl="t1h">Windows patches</text>
<g data-at="t1b" data-fx="fade"><icon name="database" x="760" y="215" size="72" /></g><text x="760" y="337" class="sm" text-anchor="middle" data-at="t1b" hl="t1bh">Database patches</text>
<icon name="layers-2" x="440" y="400" size="72" /><text x="440" y="522" class="sm" text-anchor="middle">Virtualization</text>
<icon name="server" x="760" y="400" size="72" /><text x="760" y="522" class="sm" text-anchor="middle">Servers</text>
<icon name="network" x="1080" y="400" size="72" /><text x="1080" y="522" class="sm" text-anchor="middle">Network</text>
<icon name="building-2" x="1400" y="400" size="72" /><text x="1400" y="522" class="sm" text-anchor="middle">The building</text>
--- @so
# "It is in the cloud" __@ti3=yellow does not settle it__
[left 38]
image landlord-and-tenant-locks 1:1 w=470
[right]
list numbers
- @so1 __@so1b* What did they buy?__
- @so2 __@so2b* Which layer__ is the problem on?
```

Now we can settle the argument. The server that got broken into was the one with cost accounting on it. So it's [ti0] infrastructure as a service. [s1] The patch was for [s1h] Windows, the operating system, and here, that's above the line. It was [ti1] Polar's job. The provider was right. [s2] And Polar has to patch [s2h] that old database too. [s3] [s3h] Its own program, [s3a] [s3ah] its data, and [s3b] [s3bh] deciding who gets in are Polar's too. What's [prov] the provider's? [s4] The virtualization, and [s4h] everything under it. [move] But say that it had been the pricing tool. That's on a platform. [t1] Now [t1h] the operating system and [t1b] [t1bh] the database are both below the line, so that same patch would've been [ti2] the provider's job. [t2] And if the weakness had been in [t2h] Polar's own code? Then it's [pol2] Polar's again. A provider doesn't fix code that you wrote. [so] So you can't just ask whether something's [ti3] in the cloud. [so1] You ask [so1b] what they bought, and [so2] [so2b] which layer the problem is on.

## What never moves (yours)

```screen
# The software cannot know __@ti1 who has left__
[left 38]
image left-but-still-has-keys 1:1 w=450
[right]
doc Who can read Polar Inc.'s email ;; Accounts in August
- @n1 Juniper | Active
- @n1+0.3 Moss | Active
- @n2 Birch, __@n2b left in May__ | __@n2c=yellow* Still active__
--- @three
# Three things __@ti2* are always yours__
buckets h=200
- @y1 ![locked-files] __@y1b The data__ ;; And knowing what is sensitive
- @y2 ![id-badge] __@y2b Who gets in__ ;; Every account
- @y3 ![misconfigured-gate] __@y3b The settings__ ;; @pub Such as a folder __@pub2=yellow open to everybody__
text @resp You can hand over __@resp2 the work__, but not __@resp3* the responsibility__
```

Take the email, where the provider does nearly everything. It's August, [n1] and this is the list of people who can read Polar's mail. [n2] Birch [n2b] left in May, and the account [n2c] still works. Is that the provider's fault? It doesn't even know that [ti1] somebody left. [three] So there are three things that stay [ti2] on your side, whatever you buy. [y1] The first is [y1b] your data, and knowing which of it is sensitive. [y2] The second is [y2b] who gets in. [y3] And the third is [y3b] the settings. [pub] If somebody shares a folder of payroll files [pub2] with the whole internet, the software did what it was told. [resp] You can hand over [resp2] the work. You can't hand over [resp3] being responsible for it.

## The provider's side (theirs)

```screen
# The provider's side __@ti1 has a list too__
[left 38]
image cloud-hosts-duties 1:1 w=460
[right]
list numbers
- @o1 __@o1b Patch and protect__ its own layers
- @o2 __@o2b Keep the service running__ ;; As the __@o2c service level agreement__ (SLA) says
- @o3 __@o3b Tell you quickly__ about incidents
--- @o4
# It gives back your data, and __@ti8 proves its controls work__
buckets h=210
- @o4 ![handover] __@o4b Your data__ ;; You get it back, // or the provider // __@o4c deletes it__
- @o5 ![report] __@o5b The proof__ ;; A System and Organization // Controls (SOC) report, // __@o5c from an independent auditor__
--- @deal
# None of it counts unless __@ti2* it is in the contract__
[left 38]
image contract 1:1 w=440
[right]
list numbers
- @d1 __@d1b Read it__ before you sign
- @d2 __@d2b Keep checking__ afterward
--- @soc
# Two kinds of __@ti3* SOC report__
buckets h=200
- @soc1 ![ledger] __@soc1b SOC 1__ ;; Controls that matter to // the customers' __@soc1c* financial reporting__
- @soc2 ![castle-layers] __@soc2b SOC 2__ ;; __@soc2c* Security, availability__, // and a few more like them
--- @cuec
# The report also lists __@ti4 what you have to do__
[left 38]
image left-but-still-has-keys 1:1 w=450
[right]
big @cuec2 __@cuec3* Complementary user // entity controls__ (CUECs)
list plain
- @cx1 The report __@cx1b counts on you__ to do them
- @cx2 One example: __@cx2b close the accounts__ // of people who leave
- @cx3 If you do not, __@cx3b=yellow a clean report will not help__
```

The provider's side [ti1] has a list too, and it's about the same whatever you buy. [o1] It [o1b] patches and protects its own layers. [o2] It [o2b] keeps the service running, as much of the time as it promised in [o2c] the service level agreement. [o3] If something happens that affects your data, [o3b] it tells you, and quickly. You can't see inside its systems, so you might have no other way to know. [o4] When you leave, it [o4b] gives your data back, or [o4c] deletes it. [o5] And it [ti8] proves that its controls work, usually with [o5b] a {SOC|sock} report from [o5c] an independent auditor. [deal] But none of that happens because it's nice. It happens because it's [ti2] in the contract. So somebody at Polar [d1] [d1b] reads the contract before they sign it, and [d2] [d2b] keeps checking afterward. [pause 0.8] [soc] There are two kinds of [ti3] {SOC|sock} report that a customer asks for most. [soc1] [soc1b] SOC 1 is about controls that matter to [soc1c] financial reporting. You'd want it from a company that runs your payroll. [soc2] [soc2b] SOC 2 is about [soc2c] security, availability, and a few more subjects like those. [cuec] But don't stop at the opinion. Both reports also list [ti4] what the customer has to do. [cuec2] Those are called [cuec3] complementary user entity controls. [cx1] The provider's controls only work if [cx1b] you do your part. [cx2] So remember Birch, who left in May. [cx2b] Closing that account is the kind of thing that's on the list. [cx3] If Polar doesn't do it, [cx3b] a clean report won't help.

## Find the line first (recap)

```screen
# Find the line, then __@ti9 find the layer__
[left 66]
recap
- @r1 :server: __@r1b* IaaS__ | You patch the operating system
- @r2 :code-xml: __@r2b* PaaS__ | You bring the code
- @r3 :log-in: __@r3b* SaaS__ | You sign in and use it
- @r4 :key-round: __@r4b* Always yours__ | Data, access, and settings
- @r5 :building-2: __@r5b* Always theirs__ | The building and the hardware
[right]
image cloud-shared-layers 1:1 w=360
```

So here's how to read one of these questions. First, what did they buy? [r1] With [r1b] infrastructure, you still patch the operating system. [r2] With [r2b] a platform, you bring the code. [r3] With [r3b] software, you sign in and use it. [r4] Whatever you buy, the data, the access, and the settings [r4b] are yours. [r5] And in any cloud, the building and the hardware [r5b] are theirs. Then [ti9] find the layer that the question's asking about, and see which side it's on.

## Where to go next (outro)

[links] So the next time somebody says that it's in the cloud, ask which layers. The line's in a different place each time. [next] In the next video, we'll see whose cloud it is, who else is in it, and what a board should ask before anything moves.
