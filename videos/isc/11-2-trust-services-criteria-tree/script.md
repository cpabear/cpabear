---
number: 11.2
title: The trust services criteria, drawn as a tree
subtitle: One trunk that is always there, and four branches
bear: jumping-for-joy
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Three promises on a website (hook)

```screen
# A SOC 2 uses __@ti1* the trust services criteria__
[left 38]
image criteria-measuring-stick 1:1 w=460
[right]
big @do Do the company's controls // __@do2 meet the criteria__?
list plain
- @so Some are in __@so2 every report__
- @ot Others depend on __@ot2 its promises__
--- @web
# Polar Inc. __@three makes three promises__
[left 54]
doc Polar Ledger ;; Your books, in the cloud
- @p1 Up __@p1b 99.95%__ of every month
- @p2 Your bank transactions, posted __@p2b completely and correctly__ every day
- @p3 __@p3b Nobody sees your books__ unless you say so
[right]
image @web office-in-the-cloud 1:1 w=400
--- @img
# Would you __@trust trust it with your business__?
[left 38]
image bakery 1:1 w=460
[right]
big @own You own a bakery
text @mv Your whole business // would __@mv2 move onto Polar Ledger__
text @chk Somebody should check the promises, // but __@chk2 against what__?
```

A SOC 2 report looks at a company's system, and [do] says whether its controls [do2] meet [ti1] the trust services criteria. [so] Some of those criteria are in [so2] every report. [ot] The others depend on [ot2] what the company has promised its customers. [pause 0.8] [web] Polar sells accounting software that runs in the cloud, and its website [three] makes three promises. [p1] It'll be running [p1b] 99.95 percent of every month. [p2] Your bank transactions will be posted [p2b] completely and correctly, every day. [p3] And [p3b] nobody sees your books unless you say so. [img] Say [own] you own a bakery, and you're about to [mv] move your whole business [mv2] onto it. [trust] You'd like somebody to [chk] check those promises first. But check them [chk2] against what? [title] In this video, we'll [trunk] draw the criteria for a {SOC 2|sock two} as a tree, [up] hang Polar's three promises on it, and [people] see how much of the tree they bring in.

## From a promise to a criterion (promise)

```screen
# It starts with __@ti1 a promise to customers__
cards h=250
- @s1 ![promise-to-customers] __@s1b* Service commitment__ ;; __@s1c "Up 99.95%"__, // __@con in a contract__ or __@con2 on a website__
- @s2 ![twin-data-centers] __@s2b* System requirement__ ;; What the system needs: // __@s2c two data centers__
--- @s3
# Then you need __@rul a ruler__, and a test
cards h=250
- @s3 ![criteria-measuring-stick] __@s3b* Trust services criteria__ ;; Written by __@aic the AICPA__
- @s4 ![it-auditor-at-rack] __@s4b* Your test__ ;; Of Polar Inc.'s __@s4c controls__
--- @why
# The criteria are __@same the same for everybody__
[left 38]
image seed-to-big-tree 1:1 w=460
[right]
big @askp But they ask about // __@askp2 this company's own promises__
text @wh Which criteria do you need? // __@wh2 The tree__ will show you
--- @oth
# Which reports __@oth2 use these criteria__?
table Report | What you measure against
- @o2 SOC 2, and SOC 3 | __@o2b* The trust services criteria__
- @o1 SOC 1 | __@o1b* Control objectives__, which management sets
```

[s1] Take the first one, [s1c] up 99.95 percent of the month. When management [ti1] promises something to customers, [con] in a contract [con2] or on a website, that's [s1b] a service commitment. [s2] To keep it, Polar needs things from its system, like [s2c] two data centers, and a way to switch between them. Those are [s2b] system requirements. [s3] Then there's [rul] the ruler you measure with, [s3b] the trust services criteria. They come from [aic] the {AICPA|A I C P A}. [s4] And [s4b] you test Polar's [s4c] controls against them. [why] So the criteria are [same] the same for everybody, [askp] but they always ask about [askp2] this company's own promises. [wh] Now, which criteria do you need? That's where [wh2] the tree comes in. [pause 0.8] [oth] By the way, [o2] a SOC 2 isn't the only report that [oth2] uses them. [o2b] A SOC 3 does, too. [o1] A SOC 1 doesn't. There, management sets [o1b] its own control objectives.

## The trunk (trunk)

```screen
# The trunk is in __@ev every SOC 2__
[left 57]
svg h=705 w=900
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" class="ax">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--ahead)" />
<circle cx="104" cy="150" r="15" fill="var(--ahead)" />
<circle cx="142" cy="160" r="15" fill="var(--ahead)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" class="ax">Processing</text>
<text x="334" y="78" text-anchor="middle" class="ax">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--ahead)" />
<circle cx="296" cy="112" r="15" fill="var(--ahead)" />
<circle cx="334" cy="108" r="15" fill="var(--ahead)" />
<circle cx="372" cy="112" r="15" fill="var(--ahead)" />
<circle cx="410" cy="120" r="15" fill="var(--ahead)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" class="ax">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" />
<circle cx="603" cy="110" r="15" fill="var(--ahead)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" />
<circle cx="783" cy="150" r="15" fill="var(--ahead)" />
<circle cx="821" cy="150" r="15" fill="var(--ahead)" />
<circle cx="859" cy="160" r="15" fill="var(--ahead)" />
<circle cx="745" cy="122" r="15" fill="var(--ahead)" />
<circle cx="783" cy="112" r="15" fill="var(--ahead)" />
<circle cx="821" cy="112" r="15" fill="var(--ahead)" />
<circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect data-at="nine+0.00" data-fx="fade" x="364.0" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.12" data-fx="fade" x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.24" data-fx="fade" x="373.0" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.36" data-fx="fade" x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.48" data-fx="fade" x="382.0" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.60" data-fx="fade" x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.72" data-fx="fade" x="391.0" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.84" data-fx="fade" x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect data-at="nine+0.96" data-fx="fade" x="400.0" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500" hl="ccm2">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
big @nine Nine groups
text @ccm Together: // __@ccm2* the common criteria__
--- @low
# The bottom five __@ti2 are COSO__
[left 62]
table Group | What it is about
- @r1 CC1 | __@r1+0.2 Control environment__
- @r2 CC2 | __@r2+0.2 Communication and information__
- @r3 CC3 | __@r3+0.2 Risk assessment__
- @r4 CC4 | __@r4+0.2 Monitoring__
- @r5 CC5 | __@r5+0.2 Control activities__
[right]
image framework-scaffold 1:1 w=320
text @p17 All __@p17b* 17 principles__ // are in here
[full]
small COSO: the Committee of Sponsoring Organizations of the Treadway Commission
--- @top
# The top four are about __@top2 the system__
[left 30]
image left-but-still-has-keys 1:1 w=360
text @fri A programmer // leaves __@fri2 on Friday__
[right]
table Group | So you ask
- @c6 CC6, __@c6+0.3* access__ | __@c6b Is that login gone?__
- @c7 CC7, __@c7+0.3* operations__ | __@c7b Would anybody notice?__
- @c8 CC8, __@c8+0.3* changes__ | __@c8b Who approved it?__
- @c9 CC9, __@c9+0.3* risk mitigation__ | __@c9b What if a vendor fails?__
--- @sec
# All nine together are __@sec2* the security category__
[left 38]
image shield 1:1 w=460
[right]
big @say "A SOC 2 on security" // means __@say2 the trunk__
--- @nam
# The two halves of the trunk __@nam2 have names__
buckets h=230
- @h1 ![framework-scaffold] CC1 to CC5 ;; __@h1b The COSO criteria__
  - @h1c The company __@h1d as a whole__
- @h2 ![servers] CC6 to CC9 ;; __@h2b* The supplemental criteria__
  - @h2c Details that __@h2d COSO leaves out__
```

Here's the trunk. It's [nine] nine groups, [ccm] called [ccm2] the common criteria, and they're in [ev] every {SOC 2|sock two}. [low] You already know the bottom five. They're [ti2] {COSO|koso}: [r1] control environment, [r2] communication and information, [r3] risk assessment, [r4] monitoring, [r5] and control activities. [p17] Each of its [p17b] 17 principles shows up here as a criterion. [top] The top four are more about [top2] the system. Say that [fri] a programmer leaves Polar [fri2] on Friday. [c6] {CC6|C C six} is access: [c6b] is that login gone? [c7] {CC7|C C seven} is operations: if somebody used it on Sunday, [c7b] would anybody notice? [c8] {CC8|C C eight} is changes: if they'd put new code into the software, [c8b] who approved it? [c9] And {CC9|C C nine} is risk mitigation: [c9b] what if the company that runs the data centers has a bad day? [sec] Together, these nine are the whole of [sec2] the security category. So if somebody [say] says "a {SOC 2|sock two} on security," they mean [say2] the trunk. [pause 0.8] [nam] The two halves [nam2] have names, too. [h1] CC1 to CC5 are [h1b] the COSO part, and [h1c] they ask about the company [h1d] as a whole. [h2] CC6 to CC9 are called [h2b] the supplemental criteria. [h2c] They add the detail on systems that [h2d] COSO leaves out.

## The first promise (up)

```screen
# The first promise: __@run "Up 99.95% of every month"__
[left 57]
svg h=705 w=900
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="av!" data-fx="draw" data-d="0.9" d="M452 352C452 290 300 290 104 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500" hl="av+0.9">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--ahead)" /><circle data-at="av!+0.70" data-fx="pop" cx="66" cy="160" r="15" fill="var(--green)" />
<circle cx="104" cy="150" r="15" fill="var(--ahead)" /><circle data-at="av!+0.78" data-fx="pop" cx="104" cy="150" r="15" fill="var(--green)" />
<circle cx="142" cy="160" r="15" fill="var(--ahead)" /><circle data-at="av!+0.86" data-fx="pop" cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" class="ax">Processing</text>
<text x="334" y="78" text-anchor="middle" class="ax">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--ahead)" />
<circle cx="296" cy="112" r="15" fill="var(--ahead)" />
<circle cx="334" cy="108" r="15" fill="var(--ahead)" />
<circle cx="372" cy="112" r="15" fill="var(--ahead)" />
<circle cx="410" cy="120" r="15" fill="var(--ahead)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" class="ax">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" />
<circle cx="603" cy="110" r="15" fill="var(--ahead)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" />
<circle cx="783" cy="150" r="15" fill="var(--ahead)" />
<circle cx="821" cy="150" r="15" fill="var(--ahead)" />
<circle cx="859" cy="160" r="15" fill="var(--ahead)" />
<circle cx="745" cy="122" r="15" fill="var(--ahead)" />
<circle cx="783" cy="112" r="15" fill="var(--ahead)" />
<circle cx="821" cy="112" r="15" fill="var(--ahead)" />
<circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364.0" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373.0" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382.0" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391.0" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400.0" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
big @gray Four branches, // all __@gray2 still gray__
big @av Availability ;; @av1 __@av1b Three more criteria__: A1
--- @can
# Can customers __@can2 use it when they need it__?
cards h=230
- @a1 ![gauge] __@a1+0.3* A1.1__ ;; Is there // __@a1b enough capacity__?
- @a2 ![server-room-cooling] __@a2+0.3* A1.2__ ;; __@a2b Backups__, and a // __@a2c safe building__
- @a3 ![restore-test] __@a3+0.3* A1.3__ ;; Was the recovery // __@a3b tested__?
--- @tr
# The branch comes __@tr2 on top of the trunk__
[left 38]
image unplugged 1:1 w=460
[right]
big @tr1 It __@tr1b never replaces // the common criteria__
text @off Any stranger could __@off2=yellow walk in // and switch it off__
```

Now for the branches. There are four, [gray] and they're [gray2] gray, because nobody has asked for them yet. Hang up the first promise. [run] It's about whether the system's running, [av] so it brings in availability. [av1] That's [av1b] three more criteria, [can] and they ask if customers can [can2] use the system when they need it. [pause 0.8] [a1] The first one is [a1b] capacity. Is there enough room as more people sign up? [a2] The second is about [a2b] backups, and [a2c] keeping the building safe from things like fire. [a3] And the third asks whether you've [a3b] tested your plan to recover. [pause 0.8] [tr] And look at what happened to the trunk. Nothing. A branch comes [tr2] on top of the common criteria, [tr1] and it [tr1b] never replaces them. [off] A site can't stay up if any stranger can [off2] walk in and switch it off.

## The second promise (posted)

```screen
# The second: __@pq "posted completely and correctly"__
[left 57]
svg h=705 w=900
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" />
<circle cx="104" cy="150" r="15" fill="var(--green)" />
<circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="pi!" data-fx="draw" data-d="0.9" d="M452 352C452 250 372 230 334 158" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500" hl="pi+0.9">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500" hl="pi+0.9">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.70" data-fx="pop" cx="258" cy="120" r="15" fill="var(--green)" />
<circle cx="296" cy="112" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.78" data-fx="pop" cx="296" cy="112" r="15" fill="var(--green)" />
<circle cx="334" cy="108" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.86" data-fx="pop" cx="334" cy="108" r="15" fill="var(--green)" />
<circle cx="372" cy="112" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.94" data-fx="pop" cx="372" cy="112" r="15" fill="var(--green)" />
<circle cx="410" cy="120" r="15" fill="var(--ahead)" /><circle data-at="pi!+1.02" data-fx="pop" cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" class="ax">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" />
<circle cx="603" cy="110" r="15" fill="var(--ahead)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" />
<circle cx="783" cy="150" r="15" fill="var(--ahead)" />
<circle cx="821" cy="150" r="15" fill="var(--ahead)" />
<circle cx="859" cy="160" r="15" fill="var(--ahead)" />
<circle cx="745" cy="122" r="15" fill="var(--ahead)" />
<circle cx="783" cy="112" r="15" fill="var(--ahead)" />
<circle cx="821" cy="112" r="15" fill="var(--ahead)" />
<circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364.0" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373.0" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382.0" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391.0" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400.0" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
big @is Is that availability, too?
big @pi Processing integrity ;; @five __@five2 Five criteria__: PI1
text @pi1 Is what comes out __@pi1b complete, // accurate, and on time__?
--- @tw
# It can be __@tw0 up all year__, and still be wrong
cards h=250
- @tw ![servers] Availability ;; Not __@twa a minute // of downtime__
- @tw1 ![two-forms] Processing integrity ;; The bakery's rent, // __@tw1b=yellow posted twice__
text @avl The system was __@avl2 available__. The processing was __@wr=yellow wrong__.
--- @fol
# The five criteria __@fol2 follow the data__
svg h=420
<trail y="120" stops="d1 150, d2 460, d3 770, d4 1080, d5 1390" />
<g data-at="d1"><text x="150" y="196" text-anchor="middle" font-weight="500" hl="d1+0.3">The rules</text><text x="150" y="246" class="ax" text-anchor="middle">What it</text><text x="150" y="292" class="ax" text-anchor="middle">should be</text></g>
<g data-at="d2"><text x="460" y="196" text-anchor="middle" font-weight="500" hl="d2+0.3">Input</text><text x="460" y="246" class="ax" text-anchor="middle">What</text><text x="460" y="292" class="ax" text-anchor="middle">goes in</text></g>
<g data-at="d3"><text x="770" y="196" text-anchor="middle" font-weight="500" hl="d3+0.3">Processing</text><text x="770" y="246" class="ax" text-anchor="middle">What happens</text><text x="770" y="292" class="ax" text-anchor="middle">to it</text></g>
<g data-at="d4"><text x="1080" y="196" text-anchor="middle" font-weight="500" hl="d4+0.3">Output</text><text x="1080" y="246" class="ax" text-anchor="middle">What</text><text x="1080" y="292" class="ax" text-anchor="middle">comes out</text></g>
<g data-at="d5"><text x="1390" y="196" text-anchor="middle" font-weight="500" hl="d5+0.3">Storage</text><text x="1390" y="246" class="ax" text-anchor="middle">What</text><text x="1390" y="292" class="ax" text-anchor="middle">is kept</text></g>
```

The second promise: bank transactions, [pq] posted completely and correctly. [is] Is that availability, too? [pause 1] [pi] No. This one's processing integrity, with [five] [five2] five criteria. [pi1] It asks if what comes out of the system is [pi1b] complete, accurate, and on time. [tw] The exam likes to mix up these two, so keep a picture of it. The software can be [tw0] up all year, [twa] without a single minute of downtime, [tw1] and still [tw1b] post the bakery's rent twice. [avl] The system was [avl2] available. The processing was [wr] wrong. [pause 0.8] [fol] Those five criteria [fol2] follow the data along. [d1] First, what it's supposed to look like. [d2] Then what goes in, [d3] how it's processed, [d4] what comes out, [d5] and what's kept.

## The third promise (books)

```screen
# The third: __@nq "nobody sees your books"__
[left 57]
svg h=705 w=900
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" />
<circle cx="104" cy="150" r="15" fill="var(--green)" />
<circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--green)" />
<circle cx="296" cy="112" r="15" fill="var(--green)" />
<circle cx="334" cy="108" r="15" fill="var(--green)" />
<circle cx="372" cy="112" r="15" fill="var(--green)" />
<circle cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="co!" data-fx="draw" data-d="0.9" d="M452 352C452 250 540 230 584 158" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" font-weight="500" hl="co+0.9">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" /><circle data-at="co!+0.70" data-fx="pop" cx="565" cy="110" r="15" fill="var(--green)" />
<circle cx="603" cy="110" r="15" fill="var(--ahead)" /><circle data-at="co!+0.78" data-fx="pop" cx="603" cy="110" r="15" fill="var(--green)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" />
<circle cx="783" cy="150" r="15" fill="var(--ahead)" />
<circle cx="821" cy="150" r="15" fill="var(--ahead)" />
<circle cx="859" cy="160" r="15" fill="var(--ahead)" />
<circle cx="745" cy="122" r="15" fill="var(--ahead)" />
<circle cx="783" cy="112" r="15" fill="var(--ahead)" />
<circle cx="821" cy="112" r="15" fill="var(--ahead)" />
<circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364.0" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373.0" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382.0" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391.0" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400.0" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
big @co Confidentiality ;; @two __@two2 Two criteria__: C1
text @co1 C1.1: do you know what is // confidential, and __@co1b keep it safe__?
--- @in
# It covers __@in2 anything marked confidential__
cards h=250
- @i1 ![ledger] A customer's // __@i1b books__
- @i2 ![price-list] Its __@i2b prices__
- @i3 ![plan] Its __@i3b plans__ // for next year
--- @new
# Somebody in sales adds __@fourth a fourth promise__
[left 54]
doc Polar Ledger ;; Your books, in the cloud
- Up 99.95% of every month
- Posted completely and correctly
- Nobody sees your books
- @new1 If you leave, __@new2* we delete your data // within 90 days__
[right]
image salesperson 1:1 w=340
text @wb Which branch // __@wb2 does that belong on__?
--- @c12
# It is __@c12a* confidentiality again__
[left 38]
image privacy-shredder-vault 1:1 w=460
[right]
big @c12b C1.2 ;; Get rid of it, __@c12c the way you said // you would__
text @pub It is __@pub2 published__, so it is // __@pub1* a service commitment__, too
--- @hw
# How would you __@hw2 test the new promise__?
[left 38]
image sample-selection-jar 1:1 w=460
[right]
list numbers
- @x1 Take the customers __@x1b who left__
- @x2 Pick __@x2b some of them__
- @x3 Was the data gone __@x3b* by day 90__?
```

And the third: [nq] nobody sees your books unless you say so. [co] That's confidentiality. [two] It has only [two2] two criteria. [co1] The first one asks if you know what's confidential, and [co1b] keep it safe. We'll get to the second. [in] It covers any information that's been [in2] marked confidential, such as [i1] a customer's [i1b] books, [i2] its [i2b] prices, or [i3] its [i3b] plans for next year. [new] Then, in the spring, somebody in sales [fourth] adds a line to the website. [new1] If you leave, [new2] we delete your data within 90 days. [wb] Which branch [wb2] does that belong on? [pause 1] [c12] It's [c12a] confidentiality again. [c12b] The second of its two criteria is about getting rid of information, [c12c] the way you said you would. [pub] And it doesn't matter that nobody asked the auditors first. [pub2] Polar has published it, [pub1] so it's a commitment, and now somebody has to have a control for it. [pause 0.8] [hw] And how would you [hw2] test it? [x1] Get a list of the customers [x1b] who left this year. [x2] Pick [x2b] some of them. [x3] Then check that each one's data was gone [x3b] by day 90.

## The branch that stays gray (people)

```screen
# The last branch, privacy, is __@ti1 about people__
[left 57]
svg h=705 w=900
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" />
<circle cx="104" cy="150" r="15" fill="var(--green)" />
<circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--green)" />
<circle cx="296" cy="112" r="15" fill="var(--green)" />
<circle cx="334" cy="108" r="15" fill="var(--green)" />
<circle cx="372" cy="112" r="15" fill="var(--green)" />
<circle cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" font-weight="500">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--green)" />
<circle cx="603" cy="110" r="15" fill="var(--green)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax" hl="pv">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" />
<circle cx="783" cy="150" r="15" fill="var(--ahead)" />
<circle cx="821" cy="150" r="15" fill="var(--ahead)" />
<circle cx="859" cy="160" r="15" fill="var(--ahead)" />
<circle cx="745" cy="122" r="15" fill="var(--ahead)" />
<circle cx="783" cy="112" r="15" fill="var(--ahead)" />
<circle cx="821" cy="112" r="15" fill="var(--ahead)" />
<circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364.0" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373.0" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382.0" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391.0" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400.0" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
big @pv Privacy ;; @eight __@eight2 Eight groups__: P1 to P8
list plain
- @pv1 What you __@pv1b collect__ about them
- @pv2 Whether they were __@pv2b told__
- @pv3 How you __@pv3b get rid of it__
--- @pr
# Prices aren't __@pr0 about a person__
cards h=250
- @pr ![price-list] The bakery's prices ;; __@pr2* Confidential__, // and not private
- @id ![customer-cards] One person's details ;; Polar Inc. holds // __@id2 very little__ of this
--- @who
# __@who2 Management__ picks the branches
[left 38]
image boss 1:1 w=460
[right]
big @lv Polar Inc. __@lv2 leaves privacy out__
text @who1 It goes by // __@who1b what it has promised__
--- @pay
# Payroll would __@ti4 add the last branch__
[left 57]
svg h=705 w=900
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" />
<circle cx="104" cy="150" r="15" fill="var(--green)" />
<circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--green)" />
<circle cx="296" cy="112" r="15" fill="var(--green)" />
<circle cx="334" cy="108" r="15" fill="var(--green)" />
<circle cx="372" cy="112" r="15" fill="var(--green)" />
<circle cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" font-weight="500">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--green)" />
<circle cx="603" cy="110" r="15" fill="var(--green)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="prm!" data-fx="draw" data-d="0.9" d="M452 352C452 290 610 290 802 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" font-weight="500" hl="prm+0.9">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" /><circle data-at="prm!+0.70" data-fx="pop" cx="745" cy="160" r="15" fill="var(--green)" />
<circle cx="783" cy="150" r="15" fill="var(--ahead)" /><circle data-at="prm!+0.78" data-fx="pop" cx="783" cy="150" r="15" fill="var(--green)" />
<circle cx="821" cy="150" r="15" fill="var(--ahead)" /><circle data-at="prm!+0.86" data-fx="pop" cx="821" cy="150" r="15" fill="var(--green)" />
<circle cx="859" cy="160" r="15" fill="var(--ahead)" /><circle data-at="prm!+0.94" data-fx="pop" cx="859" cy="160" r="15" fill="var(--green)" />
<circle cx="745" cy="122" r="15" fill="var(--ahead)" /><circle data-at="prm!+1.02" data-fx="pop" cx="745" cy="122" r="15" fill="var(--green)" />
<circle cx="783" cy="112" r="15" fill="var(--ahead)" /><circle data-at="prm!+1.10" data-fx="pop" cx="783" cy="112" r="15" fill="var(--green)" />
<circle cx="821" cy="112" r="15" fill="var(--ahead)" /><circle data-at="prm!+1.18" data-fx="pop" cx="821" cy="112" r="15" fill="var(--green)" />
<circle cx="859" cy="122" r="15" fill="var(--ahead)" /><circle data-at="prm!+1.26" data-fx="pop" cx="859" cy="122" r="15" fill="var(--green)" />
<rect x="364.0" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373.0" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382.0" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391.0" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400.0" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
image pay-stubs 1:1 w=300
text @pay1 Every baker's __@pay2 name, // address, and pay__
text @prm Promises about those: // __@prm2 add privacy__
```

So what's the last branch? [pv] That's privacy, and it has [eight] [eight2] eight groups of its own. It's [ti1] about people: [pv1] what you [pv1b] collect about them, [pv2] whether they were [pv2b] told, and [pv3] how you [pv3b] get rid of it. [pr] The bakery's prices aren't [pr0] about a person, so they're [pr2] confidential, but they don't belong here. And right now, [id] Polar holds [id2] very little about individual people. [who] So its management decides to [lv] [lv2] leave privacy out, and it's allowed to. [who2] Management picks the branches, and [who1] it goes by [who1b] what it has promised. [pay] But say that Polar starts running payroll for the bakery. [pay1] Then it has every baker's [pay2] name, and address, and pay. [prm] If it makes promises about those, it's time to [ti4] [prm2] add the branch.

## A list that isn't a rule (points)

```screen
# Each criterion comes with __@ti1* points of focus__
[left 56]
doc CC6: access ;; Points of focus that come with it
- @k1 Take away old logins | __@k1b Yes__
- @k2 Review who has access | __@k2b Yes__
- @k3 Lock up paper records | @k3a! __@k3b=yellow No paper__
[right]
image checklist 1:1 w=340
text @oft They often matter, // but __@oft2 not always__
--- @cr
# Only __@cr2* the criterion has to be met__
[left 38]
image reader-guide-map 1:1 w=460
[right]
big @po Points of focus // __@po1 help you think__ about it
text @wo You can meet a criterion // __@wo2 without every one of them__
```

One more thing on the tree. Each criterion comes with a short list, called [ti1] points of focus. [k1] [k1b] They're things [k2] [k2b] [oft] that often matter for that criterion. [k3] Now say that one of them [oft2] doesn't fit, [k3a] because Polar [k3b] doesn't keep anything on paper. Did it miss the criterion? [pause 1] No. [cr] It's [cr2] the criterion that has to be met. [po] The points of focus are there to [po1] help you think about it, [wo] and a company can meet a criterion [wo2] without every one of them.

## Three bad days (try)

```screen
# Polar Inc. has __@ti1 three bad days__
cards h=240
- @d1 ![two-forms] A bank's file ;; __@d1b=yellow Loaded twice__
- @d2 ![unplugged] The site ;; __@d2b=yellow Down for a whole // afternoon__
- @d3 ![who-got-my-file] A bakery's prices ;; __@d3b=yellow Sent to // another bakery__
text @wh Which __@wh2 branch__ is each one on?
--- @ans
# Each bad day __@ti2 breaks a different promise__
table What happened | The promise it broke | The branch
- @a1 A file is loaded twice | __@a1b Posted correctly__ | __@a1c* Processing integrity__
- @a2 The site is down | __@a2b Up 99.95%__ | __@a2c* Availability__
- @a3 The wrong bakery sees prices | __@a3b Nobody sees your books__ | __@a3c* Confidentiality__
text @np Not about a person, so it __@np2=yellow isn't privacy__
```

Now try the tree out. Polar has [ti1] three bad days. [d1] On one, a bank's file gets [d1b] loaded twice. [d2] On another, the site's [d2b] down for a whole afternoon. [d3] And on the third, a support agent sends one bakery's prices [d3b] to another bakery. [wh] So which [wh2] branch is each one on? [pause 1.5] [ans] [a1] The file that's loaded twice [a1c] is processing integrity. [a1b] Everything was running, and the answer came out wrong. [a2] The site that's down [a2b] is [a2c] availability. [a3] And the prices [a3c] are confidentiality. [a3b] They're a company's secret, and [np] they're not about a person, so it [np2] isn't privacy. [ti2]

## The whole tree (recap)

```screen
# One trunk, and __@ti1 four branches__
recap
- @r1 :shield: Security | @r1b __@r1c* Always there__, as CC1 to CC9
- @r2 :power: Availability | @r2b Can they __@r2c* use it when they need it__?
- @r3 :list-checks: Processing integrity | @r3b Is it __@r3c* complete, accurate, and on time__?
- @r4 :file-lock: Confidentiality | @r4b __@r4c* Anything marked confidential__
- @r5 :contact: Privacy | @r5b Only __@r5c* information about people__
- @r6 :handshake: What decides | @r6b __@r6c* What management has promised__
```

So here's the tree, one trunk and [ti1] four branches. [r1] Security is the trunk. [r1b] It's [r1c] always there. [r2] Availability asks [r2b] if customers can [r2c] use the system when they need it. [r3] Processing integrity asks [r3b] if the results are [r3c] complete, accurate, and on time. [r4] Confidentiality covers [r4b] [r4c] anything marked confidential. [r5] Privacy covers [r5b] only [r5c] information about people. [r6] And what decides the branches is [r6b] [r6c] what management has promised.

## Where to go next (outro)

[links] So when you get a promise, find its branch, and remember that the trunk comes with it. [next] In the next video, we'll look at four companies that work for Polar, and decide which of them belong in that {SOC 2|sock two} report.
