---
number: 1.3
title: Before you move: // deployment models and // who governs the cloud
subtitle: Whose building it is, and five questions to ask before you're in it
bear: globe
question: MCQ-ISC-00011
years: as recorded
---

## The questions came too late (hook)

```screen
# A penalty over a move to the public cloud
svg h=560
<g data-at="fine" data-fx="fade"><text x="0" y="150" font-weight="500">Capital One</text><text x="0" y="208">$80 million</text><text x="0" y="262" class="ax">Civil money penalty</text></g>
<rect x="420" y="40" width="1260" height="370" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="474" y="116" font-weight="500">Office of the Comptroller of the Currency</text><text x="474" y="166" class="ax">August 6, 2020</text>
<rect data-at="prior" data-fx="sweep" x="468" y="298" width="308" height="17" fill="var(--marker)" /><g data-at="why" data-fx="fade"><text x="474" y="248">... the bank's failure to establish effective risk assessment processes</text><text x="474" y="308">prior to migrating significant information technology operations to</text><text x="474" y="368">the public cloud environment ...</text></g></g>
<g data-at="order" data-fx="fade"><text x="420" y="510" font-weight="500">First you ask, and then you move</text></g>
```

In August 2020, [fine] a bank regulator charged Capital One a penalty of $80 million. It's from the Office of the Comptroller of the Currency, and it's about the cloud. [why] It says that the bank had failed to set up effective ways to assess the risks, [prior] before it moved a lot of its technology to the public cloud. And it says that the bank didn't correct the problems in time. The same announcement says that the regulator encourages responsible innovation. But there's an order to it. [order] First you ask, and then you move. [title] In this video, we'll look at the kinds of cloud that you could move to, and the five questions that a board should ask before anybody packs a thing.

## Whose building is it? (map)

```screen
# Whose building is it, and who else is in it?
svg h=560
<building x="0" y="0" width="760" height="420" data-at="pub" /><building x="900" y="130" width="320" height="290" data-at="priv" /><building x="1320" y="130" width="360" height="290" data-at="com" />
<g data-at="ten" data-fx="fade"><rect x="38" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="store" x="119" y="126" size="64" /></g>
<g data-at="ten" data-fx="fade"><rect x="212" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="hospital" x="293" y="126" size="64" /></g>
<g data-at="ten" data-fx="fade"><rect x="386" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="factory" x="467" y="126" size="64" /></g>
<g data-at="ten" data-fx="fade"><rect x="560" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="users" x="641" y="126" size="64" /></g>
<g data-at="bear" data-fx="fade" data-hide="1"><rect x="560" y="88" width="162" height="140" rx="8" fill="var(--tint)" /><icon name="users" x="641" y="126" size="64" class="green" /></g>
<g data-at="ten" data-fx="fade"><rect x="38" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="plane" x="119" y="282" size="64" /></g>
<g data-at="ten" data-fx="fade"><rect x="212" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="utensils" x="293" y="282" size="64" /></g>
<g data-at="ten" data-fx="fade"><rect x="386" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="graduation-cap" x="467" y="282" size="64" /></g>
<g data-at="ten" data-fx="fade"><rect x="560" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="truck" x="641" y="282" size="64" /></g>
<g data-at="priv" data-fx="fade"><rect x="970" y="206" width="180" height="140" rx="8" fill="#ffffff" /><icon name="database" x="1060" y="244" size="64" /></g><g data-at="bear2" data-fx="fade" data-hide="1"><rect x="970" y="206" width="180" height="140" rx="8" fill="var(--tint)" /><icon name="database" x="1060" y="244" size="64" class="green" /></g>
<g data-at="com" data-fx="fade"><rect x="1338" y="206" width="104" height="140" rx="8" fill="#ffffff" /><icon name="landmark" x="1390" y="248" size="56" /></g>
<g data-at="com" data-fx="fade"><rect x="1448" y="206" width="104" height="140" rx="8" fill="#ffffff" /><icon name="siren" x="1500" y="248" size="56" /></g>
<g data-at="com" data-fx="fade"><rect x="1558" y="206" width="104" height="140" rx="8" fill="#ffffff" /><icon name="school" x="1610" y="248" size="56" /></g>
<g data-at="pub" data-fx="fade"><text x="380" y="486" text-anchor="middle" font-weight="500">Public</text></g><g data-at="own" data-fx="fade"><text x="380" y="536" text-anchor="middle" class="ax sm">Anybody can rent here</text></g>
<g data-at="priv" data-fx="fade"><text x="1060" y="486" text-anchor="middle" font-weight="500">Private</text></g><g data-at="priv" data-fx="fade"><text x="1060" y="536" text-anchor="middle" class="ax sm">One company only</text></g>
<g data-at="com" data-fx="fade"><text x="1500" y="486" text-anchor="middle" font-weight="500">Community</text></g><g data-at="com" data-fx="fade"><text x="1500" y="536" text-anchor="middle" class="ax sm">The same rules to follow</text></g>
<road y="158" from="772" to="888" class="green" data-at="hyb" /><g data-at="hyb" data-fx="fade"><text x="830" y="120" text-anchor="middle" font-weight="500">Hybrid</text></g>
```

Think of a cloud as a building. [pub] A public cloud is one that anybody can rent space in. [ten] A store, a hospital, an airline. They share the building, but each has its own room, with its own lock. [own] So public doesn't mean that the public can see your data. [priv] A private cloud is for one company. It could be on that company's own land, or somebody else could run it. It's still private, because nobody else is in there. [com] And a community cloud is shared by a group with the same rules to follow, like a few government agencies. Now let's put Bear Co. on the map. [bear] Its customer records are in the public cloud. [bear2] Its financial database is in a private one, because Bear wants tighter control over that. [hyb] And the two work together. So Bear has a hybrid cloud. That's what hybrid means. Some of it's public, some of it's private, and data moves between them.

## Two words that sound alike (words)

```screen
# Hybrid counts kinds, and multi-cloud counts providers
svg h=480
<g data-at="k1" data-fx="fade"><building x="0" y="0" width="200" height="230" /><rect x="48" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="users" x="100" y="108" size="56" /><text x="100" y="286" text-anchor="middle" class="ax sm">Public</text><building x="222" y="0" width="200" height="230" /><rect x="270" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="database" x="322" y="108" size="56" /><text x="322" y="286" text-anchor="middle" class="ax sm">Private</text><text x="211" y="392" text-anchor="middle" font-weight="500">Bear Co.</text></g>
<rect data-at="k1b" data-fx="sweep" x="152" y="447" width="118" height="16" fill="var(--marker)" /><g data-at="k1b" data-fx="fade" data-hide="1"><text x="211" y="456" text-anchor="middle">Hybrid</text></g>
<g data-at="k2" data-fx="fade"><building x="560" y="0" width="200" height="230" /><rect x="608" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="boxes" x="660" y="108" size="56" /><text x="660" y="286" text-anchor="middle" class="ax sm">Public, A</text><building x="782" y="0" width="200" height="230" /><rect x="830" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="chart-column" x="882" y="108" size="56" /><text x="882" y="286" text-anchor="middle" class="ax sm">Public, B</text><text x="771" y="392" text-anchor="middle" font-weight="500">Panda Industries</text></g>
<rect data-at="k2b" data-fx="sweep" x="671" y="447" width="200" height="16" fill="var(--marker)" /><g data-at="k2b" data-fx="fade" data-hide="1"><text x="771" y="456" text-anchor="middle">Multi-cloud</text></g>
<g data-at="k3" data-fx="fade"><building x="1120" y="0" width="172" height="230" /><rect x="1154" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="boxes" x="1206" y="108" size="56" /><text x="1206" y="286" text-anchor="middle" class="ax sm">Public, A</text><building x="1314" y="0" width="172" height="230" /><rect x="1348" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="chart-column" x="1400" y="108" size="56" /><text x="1400" y="286" text-anchor="middle" class="ax sm">Public, B</text><building x="1508" y="0" width="172" height="230" /><rect x="1542" y="84" width="104" height="104" rx="8" fill="#ffffff" /><icon name="database" x="1594" y="108" size="56" /><text x="1594" y="286" text-anchor="middle" class="ax sm">Private</text><text x="1400" y="392" text-anchor="middle" font-weight="500">Panda, a year later</text></g>
<rect data-at="k3b" data-fx="sweep" x="1357" y="447" width="86" height="16" fill="var(--marker)" /><g data-at="k3b" data-fx="fade" data-hide="1"><text x="1400" y="456" text-anchor="middle">Both</text></g>
```

There's another word that sounds the same, and the exam knows it. That word is multi-cloud. Hybrid is about the kinds of cloud. Multi-cloud is about how many providers you've got. [k1] So take Bear, with one public cloud and one private one. [k1b] That's hybrid. [k2] Panda Industries runs its main business system with one public provider, and its customer analysis with another. Which is it? [pause 2] [k2b] That's two providers, so it's multi-cloud. And nothing's private, so it isn't hybrid. [k3] Now say that a year later, Panda builds a private cloud too, and connects it. [k3b] Then it's both. So when you see a company with a list of systems, ask two separate questions. Is it a mix of public and private? And how many providers are there?

## What a second provider costs (cost)

```screen
# A second provider is a second one to watch
[left 46]
image two-provider-reports 4:3 ;; An IT manager sits at a desk with two thick reports open side by side, one hand on each, and looks from one to the other
[right]
list plain
- @c1 Why have two? ;; Use what each one does best
- @c2 What does it take? ;; Two setups, and two reports
- @c3 Could you really switch? ;; Only if the work can move
- @c4 If not ;; It's vendor lock-in
```

Why would anybody want two providers? [c1] Well, each of them is good at something different. And you don't depend on just one of them. [c2] But now there's twice as much to look after. Panda keeps a separate list of safe settings for each provider, and it reads each one's SOC 2 report, every year. [c3] Be careful with that second reason, though. It's only true if the work's spread out, or if Panda could really move it from one to the other. If it's built everything on tools that only one provider has, then it's stuck there. [c4] That's called vendor lock-in.

## Five doors (doors)

```screen
# Five doors between Bear and the move
svg h=600
<building x="0" y="20" width="220" height="320" /><icon name="database" x="110" y="160" size="80" /><text x="110" y="406" text-anchor="middle" font-weight="500">Bear</text><building x="1460" y="20" width="220" height="320" /><icon name="cloud" x="1570" y="160" size="80" /><text x="1570" y="406" text-anchor="middle" font-weight="500">Public cloud</text>
<path d="M220 340H1460" stroke="var(--line)" stroke-width="6" />
<g data-at="g1" data-fx="fade"><icon name="door-closed" x="360" y="201.2" size="156" /><text x="360" y="406" text-anchor="middle">The plan</text><text x="360" y="456" text-anchor="middle" class="ax sm">Does it fit?</text></g>
<g data-at="g1b" data-fx="fade" data-hide="1"><rect x="282.0" y="184" width="156" height="153" fill="#ffffff" /><icon name="door-open" x="360" y="201.2" size="156" class="green" /></g>
<g data-at="g2" data-fx="fade"><icon name="door-closed" x="600" y="201.2" size="156" /><text x="600" y="406" text-anchor="middle">The provider</text><text x="600" y="456" text-anchor="middle" class="ax sm">What if it fails?</text></g>
<g data-at="g2b" data-fx="fade" data-hide="1"><rect x="522.0" y="184" width="156" height="153" fill="#ffffff" /><icon name="door-open" x="600" y="201.2" size="156" class="green" /></g>
<g data-at="g3" data-fx="fade"><icon name="door-closed" x="840" y="201.2" size="156" /><text x="840" y="406" text-anchor="middle">The place</text><text x="840" y="456" text-anchor="middle" class="ax sm">Is it allowed?</text></g>
<g data-at="g3b" data-fx="fade" data-hide="1"><rect x="762.0" y="184" width="156" height="153" fill="#ffffff" /><icon name="door-open" x="840" y="201.2" size="156" class="green" /></g>
<g data-at="g4" data-fx="fade"><icon name="door-closed" x="1080" y="201.2" size="156" /><text x="1080" y="406" text-anchor="middle">The contract</text><text x="1080" y="456" text-anchor="middle" class="ax sm">Can we leave?</text></g>
<g data-at="g4b" data-fx="fade" data-hide="1"><circle cx="1146" cy="204" r="30" fill="var(--quiet)" /><path d="M1134.6 192.6L1157.4 215.4M1157.4 192.6L1134.6 215.4" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /><text x="1080" y="556" text-anchor="middle" font-weight="500">Nothing about getting the data back</text></g>
<g data-at="g5" data-fx="fade"><icon name="door-closed" x="1320" y="201.2" size="156" /><text x="1320" y="406" text-anchor="middle">The watch</text><text x="1320" y="456" text-anchor="middle" class="ax sm">Who checks?</text></g>
<g data-at="g5b" data-fx="fade" data-hide="1"><rect x="1242.0" y="184" width="156" height="153" fill="#ffffff" /><icon name="door-open" x="1320" y="201.2" size="156" class="green" /></g>
```

Bear's finance team wants to move that financial database out of the private cloud. The public one is cheaper. So it goes to the board, and the board asks five questions. [g1] First, does it fit our plans, and how much risk we're willing to take? [g1b] The team shows that it does. [g2] Second, what if this provider goes down for a day, or doubles its price? It already has Bear's customer records, so now Bear would be leaning on it twice. [g2b] The team has a plan for that. [g3] Third, where will the data really be, and does the law let us keep it there? [g3b] It stays in the same country, and the law allows that. [g4] Fourth, what's in the contract? It promises reports, and quick word of any trouble. But it doesn't say how Bear gets its data back if it wants to leave. [g4b] So that door stays shut. [g5] And fifth, who keeps an eye on it afterward? [g5b] Somebody's been named. So does the database move? Not yet. It moves when the contract has a way out.

## The move nobody asked about (shadow)

```screen
# What's wrong with $15 a month?
[left 52]
doc Expense report ;; A sales manager at Bear, in March
- @e1 Train to a client | $86
- @e2 Client lunch | $64
- @e3 (hl@e3+0.8) File-sharing app, monthly | $15
[right]
list plain
- @f1 No contract
- @f2 No review
- @f3 Bear's customer list is in it
[full]
note @sh Shadow IT ;; Technology that nobody approved
```

Some moves never get to the board at all. Look at this expense report. [e1] There's a train, [e2] and a lunch, [e3] and $15 for a file-sharing app. The sales manager wanted an easier way to send files, and signed up with a company card. What's wrong with that? [f1] Nobody read a contract. [f2] Nobody looked at who runs the thing, or how safe it is. [f3] And now Bear's customer list is in it. [sh] That's called shadow {IT|I T}, which is technology that people use without anybody approving it. It's small and it's cheap, so it's easy to miss. That's why somebody has to keep watching, and not only the systems that the board knows about.

## What COSO adds (coso)

```screen
# COSO has five parts, and the board is in the first
table COSO's component | <In the cloud
- @s1 (hl@resp) Governance and culture | <The board oversees it
- @s2 Strategy and objective-setting | <The move fits the plan
- @s3 Performance | <Find the risks, and act on them
- @s4 Review and revision | <Notice when things change
- @s5 Information, communication, and reporting | <Tell the people who decide
```

If you want all of this in a framework, COSO has one. In 2021, it took its framework for enterprise risk management, and applied it to the cloud. There are five parts. [s1] Governance and culture means that the board oversees how you use the cloud. [s2] Strategy means that the move fits the plan, and how much risk you'll take. [s3] Performance is where you find the risks and do something about them. That's most of our doors. [s4] Review and revision means that you notice when something changes, like a new price, or a new app on an expense report. [s5] And information, communication, and reporting means that the people who decide hear about it. The main idea fits in one sentence. [resp] You can outsource the technology, but the board and management are still responsible for it.

## Three questions to keep (recap)

```screen
# Whose building, how many, and who said yes
recap
- @r1 Public | Anybody can rent there
- @r2 Private | One company
- @r3 Community | A group with the same rules
- @r4 Hybrid | A mix of public and private
- @r5 Multi-cloud | Two or more providers
```

So here are the words again. [r1] Public means that anybody can rent there. [r2] Private means one company. [r3] Community means a group with the same rules. [r4] Hybrid is a mix of public and private. [r5] And multi-cloud is two or more providers. And whichever it is, somebody asked the five questions first.

## One from the book (question)

Here's one from the chapter. Kodiak Corp. has three systems, and each one's with a different provider. The question tells you what Kodiak has, and it also tells you what it doesn't have. Use both. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Count the kinds, then count the providers
[left 48]
table tight Kodiak's system | <Provider | <Kind
- @t1 General ledger | <First | <Public
- @t2 Document archive | <Second | <Public
- @t3 Payroll | <Third | <Public
[right]
answers
- @ok Multi-cloud
- @x1 Hybrid cloud ;; Nothing is private
- @x2 Community cloud ;; The neighbors are unrelated
- @x3 Private cloud ;; Nobody has a building to themselves
```

Let's put Kodiak on the map. [t1] The ledger's with one public provider. [t2] The archive is with a second. [t3] And payroll is software from a third. So how many kinds of cloud are there? Just one. They're all public. [x1] That's why it isn't hybrid. The question even says that there's no private cloud. How many providers? Three. [ok] So it's multi-cloud. [x2] It isn't a community cloud, because Kodiak's neighbors in those buildings have nothing to do with it. [x3] And it isn't private, because it does have neighbors. If Kodiak added a private cloud tomorrow, and connected it, it'd be both.

## Where to go next (outro)

So before anything moves, ask whose building it is, who else is in it, and how you'd get out. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll go inside the one system that sales, inventory, and accounting all share. One wrong price goes in, and we'll see how far it gets. [date] See you there.
