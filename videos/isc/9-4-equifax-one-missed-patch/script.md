---
number: 9.4
title: Equifax, 2017: one missed patch, and every layer behind it
subtitle: A real case of defense in depth
bear: lantern
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## It was not only the patch (hook)

```screen
# __@ti1* Defense in depth__: more than one control
[left 42]
image three-gates 1:1 w=480
[right]
list plain
- @z1 Put several controls __@z1b one behind another__
- @z2 When one fails, __@z2b the next one is still there__
--- @eq
# In 2017, attackers __@ti2=yellow got into Equifax__
logo equifax
list plain
- @eq1 It keeps __@eq1b your credit history__
- @n They reached the data of __@n1=yellow at least 145.5 million people__
small Source: U.S. Government Accountability Office, GAO-18-559, August 2018
--- @p
# It is easy to say: __@ti3 somebody forgot a patch__
[left 42]
image warranty-fix 1:1 w=480
[right]
list ticks
- (v@p1) @p1 The weakness __@p1b was already public__
- (v@p2) @p2 There was __@p2b a patch for it__
text @img But every control behind it // __@img2 had a chance, too__
```

[ti1] Defense in depth means that [z1] you put several controls [z1b] one behind another. [z2] When one of them fails, [z2b] the next one's still there. So what happens if they all fail? [eq] In 2017, attackers [ti2] got into Equifax, [eq1] one of the companies that keep [eq1b] your credit history. [n] They reached the personal information of [n1] at least 145.5 million people. [p] They came in through a weakness [p1] that [p1b] was already public, [p2] and there was [p2b] a patch for it. So it's easy to say that [ti3] somebody forgot a patch, and leave it there. [img] But there were more controls behind that one, and every one of them [img2] had a chance to stop this, or at least to notice. [title] In this video, we'll go through them one at a time, using the government's own report, and see which control would have caught each problem.

## Layers (layers)

```screen
# Five layers, __@ti1 from the internet to the data__
svg h=520
<g data-at="net" data-fx="fade"><icon name="globe" x="75" y="154" size="72" /><text x="75" y="430" text-anchor="middle">Internet</text></g>
<g data-at="dat" data-fx="fade"><icon name="database" x="1524" y="154" size="72" /><text x="1524" y="430" text-anchor="middle">Data</text></g>
<g data-at="l1" data-fx="fade"><bar x="280" y="10" width="60" height="360" lines="4" class="gray" /><text x="310" y="430" text-anchor="middle" hl="l1b">Patching</text><text x="310" y="476" text-anchor="middle" class="ax">Fixes</text></g>
<g data-at="l2" data-fx="fade"><bar x="534" y="10" width="60" height="360" lines="4" class="gray" /><text x="564" y="430" text-anchor="middle" hl="l2b">Scanning</text><text x="564" y="476" text-anchor="middle" class="ax">Looks</text></g>
<g data-at="l3" data-fx="fade"><bar x="788" y="10" width="60" height="360" lines="4" class="gray" /><text x="818" y="430" text-anchor="middle" hl="l3b">Inspection</text><text x="818" y="476" text-anchor="middle" class="ax">Watches</text></g>
<g data-at="l4" data-fx="fade"><bar x="1042" y="10" width="60" height="360" lines="4" class="gray" /><text x="1072" y="430" text-anchor="middle" hl="l4b">Segmentation</text><text x="1072" y="476" text-anchor="middle" class="ax">Separates</text></g>
<g data-at="l5" data-fx="fade"><bar x="1296" y="10" width="60" height="360" lines="4" class="gray" /><text x="1326" y="430" text-anchor="middle" hl="l5b">Encryption</text><text x="1326" y="476" text-anchor="middle" class="ax">Hides</text></g>

--- @dif
# Every layer should __@ti2 fail in a different way__
buckets h=250
- @two ![dominoes] Two of the same
  - @twob They fail __@twoc=yellow on the same day__
- @mix ![castle-layers] All different
  - @mixb One fails, and __@mixc the others hold__
text @how So __@how2 how did each one do__?
```

First, the idea. You never trust one control to do the whole job. You put several of them between [net] the internet [ti1] and your [dat] data, so when one fails, the next one's still there. That's called defense in depth. [l1] [l1b] Patching fixes the weaknesses that you know about. [l2] [l2b] Scanning goes looking for the ones that you missed. [l3] [l3b] Inspection watches what goes in and out. [l4] [l4b] Segmentation divides the network into parts, so that getting into one doesn't get you into the rest. [l5] And [l5b] encryption makes the data useless to anybody without the key. [dif] Notice that they're [mix] all different. [two] Two copies of the same firewall [twob] would fail in the same way, [twoc] on the same day. [mixb] With different ones, [mixc] the others hold. [ti2] [how] Now let's see [how2] how each of these did, from what Equifax's own officials told the Government Accountability Office.

## The notice and the scan (patch)

```screen
# The warning came, and __@ti1=yellow it went to an old list__
[left 42]
image old-cards 1:1 w=480
[right]
list plain
- @mar __@mar1 March 8__ ;; A government team makes the weakness public
- @mar2 Equifax __@mar3 passes the notice on__
- @list The list of people is __@list2=yellow out of date__
- @nev The ones who install patches // __@nev2=yellow never get it__
--- @scan
# The second layer: __@ti2 a scan of the network__
[left 42]
image radar 1:1 w=460
[right]
list plain
- @sc1 About __@sc1b a week later__, they scan
- @miss It does not find the weakness ;; @miss2 On the site where people __@miss3=yellow dispute their credit reports__
--- @may
# They were inside for __@ti3=yellow about 76 days__
timeline 0..143 pad=150
- @mar4 0 March 8 ;; Weakness made public
- @may2 66 __@may3 May 13__ ;; Data starts to leave
- @jul 143 __@jul2 July 29__ ;; Found
- @days span green 66..143 __@days2=yellow About 76 days__
--- @fix
# A patch is not done until __@ti4 somebody checks__
[left 42]
image checklist 1:1 w=460
[right]
list numbers
- @x1 List __@x1b every system__
- @x2 Give each one __@x2b an owner__
- @x3 Set __@x3b a deadline__
- @x4 Check that __@x4b* the patch is on__
--- @out
# People outside __@ti6=yellow were quicker__
[left 42]
image open-gate 1:1 w=480
[right]
list plain
- @o1 __@o1b March 10__ ;; Somebody scans Equifax for that weakness
- @o2 Only __@o2b=yellow two days__ after the warning
- @o3 They find it, __@o3b=yellow and they get in__
- @o4 A deadline has to be __@o4b that fast__
--- @pm
# The exam calls it __@ti5* patch management__
table Step | <What you do
- @m1 Monitor | Watch for __@m1b news of a weakness__
- @m2 Prioritize | The most serious __@m2b goes first__
- @m3 Test | Try the patch __@m3b away from the real system__
- @m4 Deploy | Install it, __@m4b on a schedule__
- @m5 Validate | Check that it __@m5b* is really on__
- @m6 Document | Keep a record, with __@m6b every exception__
text @m7 Equifax heard the news. __@m8=yellow The later steps failed__
```

[mar] On [mar1] March 8, a government team warned the public about a weakness in a common piece of web software. [mar2] Equifax got the notice, and [mar3] passed it on to its system administrators. [list] But Equifax officials said that the list of people to send it to was [list2] [ti1] out of date. [nev] The people who should have installed the patch [nev2] never got the notice. [sc1] [scan] [sc1b] About a week later, the company [ti2] scanned its network. That's the second layer, and it's a good one. [miss] But the scan didn't find the weakness [miss2] on the website where people [miss3] dispute their credit reports. [may] [mar4] [may2] On [may3] May 13, attackers began to take data through that site. [jul] Nobody found them until [jul2] July 29. [days] That's about [days2] [ti3] 76 days. [fix] So what would have caught this? Not a better email. [x1] You need a list of [x1b] every system, [x2] with [x2b] an owner for each one, [x3] and [x3b] a deadline that depends on how serious the weakness is. [x4] And then [ti4] somebody has to check that [x4b] the patch is really on. If one owner never answers, that's your warning. Nobody has to wait for the scan. [pause 0.8] [out] And people outside don't wait, either. [o1] Equifax has said that on [o1b] March 10, somebody scanned its systems for that very weakness. [o2] That was [o2b] [ti6] two days after the warning. [o3] They found it on the dispute site, [o3b] and they got in. They took nothing that day. [o4] But it tells you [o4b] how fast a deadline has to be. [pm] On the exam, all of that is [ti5] patch management, and it has steps. [m1] You monitor, so that [m1b] you hear about a weakness. [m2] You prioritize. The most serious one [m2b] goes first. [m3] You test the patch, [m3b] away from the real system, because a patch can break things. [m4] You deploy it, [m4b] on a schedule. [m5] You validate it, [m5b] which means you check that it's on. [m6] And you document it, [m6b] with every exception, and what protects that system in the meantime. [m7] Equifax heard about the weakness on time. [m8] It was the later steps that failed.

## The device that could not see (inspect)

```screen
# The third layer __@ti1 watches the traffic__
[left 42]
image guard-dog-and-camera 1:1 w=480
[right]
list plain
- @dev A device looks for __@dev2 signs of an attack__
- @enc It has to look inside __@enc2 encrypted traffic__
- @cer For that, it needs __@cer2* a digital certificate__
--- @exp
# The certificate expired, __@ti2=yellow and nobody noticed__
timeline 0..12.5 pad=235
- @exp1 0 w=465 __@exp2=yellow About 10 months before__ ;; A certificate expires
- @in 10 ^ May 13 ;; Data starts to leave
- @fnd 12.5 w=420 __@fnd2 July 29__ ;; Certificate replaced
- @blind span green 0..12.5 __@blind2=yellow Encrypted traffic is not inspected__
--- @sign
# Once it worked, __@ti3 it saw the signs__
[left 42]
image alarm-watch 1:1 w=460
[right]
list ticks
- (v@si1) @si1 It was __@si1b the right control__
- (v@si2) @si2 It __@si2b was installed__
- (x@si3) @si3 It was __@si3b=yellow not working__
--- @watch
# Who would notice __@ti4 if a control stopped__?
[left 42]
image bell 1:1 w=440
[right]
list plain
- @wa1 A list of certificates, ;; with __@wa1b the dates they expire__
- @al An alarm ;; for when __@al2 the device goes quiet__
```

The next layer was [ti1] watching the traffic. [dev] Equifax had a device that inspected its network traffic for [dev2] signs of an attack. [enc] To look inside [enc2] encrypted traffic, [cer] the device needed [cer2] a digital certificate. [exp] [exp1] And that certificate had expired, [exp2] about 10 months before the breach. [blind] So all that time, [blind2] encrypted traffic went through without being inspected. [in] That includes everything that left from May on. [fnd] Then, on [fnd2] July 29, [ti2] somebody doing a routine check found the problem and replaced the certificate. [sign] The device started to work again, and [ti3] the signs of an intrusion were right there. Think about that for a second. [si1] The company had [si1b] the right control, [si2] and it [si2b] was installed. [si3] It just [si3b] wasn't working. [watch] So here's a question for any control that watches something. [ti4] Who would notice if it stopped? [wa1] You want a list of certificates with [wa1b] the dates that they expire, [al] and an alarm that goes off when [al2] the device goes quiet.

## Three databases, then 48 more (inside)

```screen
# Nothing kept one website __@ti1=yellow away from the rest__
svg h=336
<circle data-at="d3" data-fx="fade" cx="40" cy="60" r="16" fill="var(--text)" /><circle data-at="d3" data-fx="fade" cx="104" cy="60" r="16" fill="var(--text)" /><circle data-at="d3" data-fx="fade" cx="168" cy="60" r="16" fill="var(--text)" /><g data-at="d3" data-fx="fade"><text x="22" y="140" font-weight="500" hl="d3b">3 databases</text><text x="22" y="186" class="ax">For the dispute site</text></g>
<g data-at="d48" data-fx="fade"><circle cx="560" cy="60" r="16" fill="var(--green)" /><circle cx="622" cy="60" r="16" fill="var(--green)" /><circle cx="684" cy="60" r="16" fill="var(--green)" /><circle cx="746" cy="60" r="16" fill="var(--green)" /><circle cx="808" cy="60" r="16" fill="var(--green)" /><circle cx="870" cy="60" r="16" fill="var(--green)" /><circle cx="932" cy="60" r="16" fill="var(--green)" /><circle cx="994" cy="60" r="16" fill="var(--green)" /><circle cx="1056" cy="60" r="16" fill="var(--green)" /><circle cx="1118" cy="60" r="16" fill="var(--green)" /><circle cx="1180" cy="60" r="16" fill="var(--green)" /><circle cx="1242" cy="60" r="16" fill="var(--green)" /><circle cx="1304" cy="60" r="16" fill="var(--green)" /><circle cx="1366" cy="60" r="16" fill="var(--green)" /><circle cx="1428" cy="60" r="16" fill="var(--green)" /><circle cx="1490" cy="60" r="16" fill="var(--green)" /><circle cx="560" cy="124" r="16" fill="var(--green)" /><circle cx="622" cy="124" r="16" fill="var(--green)" /><circle cx="684" cy="124" r="16" fill="var(--green)" /><circle cx="746" cy="124" r="16" fill="var(--green)" /><circle cx="808" cy="124" r="16" fill="var(--green)" /><circle cx="870" cy="124" r="16" fill="var(--green)" /><circle cx="932" cy="124" r="16" fill="var(--green)" /><circle cx="994" cy="124" r="16" fill="var(--green)" /><circle cx="1056" cy="124" r="16" fill="var(--green)" /><circle cx="1118" cy="124" r="16" fill="var(--green)" /><circle cx="1180" cy="124" r="16" fill="var(--green)" /><circle cx="1242" cy="124" r="16" fill="var(--green)" /><circle cx="1304" cy="124" r="16" fill="var(--green)" /><circle cx="1366" cy="124" r="16" fill="var(--green)" /><circle cx="1428" cy="124" r="16" fill="var(--green)" /><circle cx="1490" cy="124" r="16" fill="var(--green)" /><circle cx="560" cy="188" r="16" fill="var(--green)" /><circle cx="622" cy="188" r="16" fill="var(--green)" /><circle cx="684" cy="188" r="16" fill="var(--green)" /><circle cx="746" cy="188" r="16" fill="var(--green)" /><circle cx="808" cy="188" r="16" fill="var(--green)" /><circle cx="870" cy="188" r="16" fill="var(--green)" /><circle cx="932" cy="188" r="16" fill="var(--green)" /><circle cx="994" cy="188" r="16" fill="var(--green)" /><circle cx="1056" cy="188" r="16" fill="var(--green)" /><circle cx="1118" cy="188" r="16" fill="var(--green)" /><circle cx="1180" cy="188" r="16" fill="var(--green)" /><circle cx="1242" cy="188" r="16" fill="var(--green)" /><circle cx="1304" cy="188" r="16" fill="var(--green)" /><circle cx="1366" cy="188" r="16" fill="var(--green)" /><circle cx="1428" cy="188" r="16" fill="var(--green)" /><circle cx="1490" cy="188" r="16" fill="var(--green)" /></g><g data-at="d48" data-fx="fade"><text x="544" y="266" font-weight="500" hl="d48b">48 more</text><text x="544" y="312" class="ax" hl="d49=yellow">Nothing to do with that site</text></g>
text @seg Keeping them apart: __@seg2* segmentation__
text @seg3 It decides __@seg4 how far they get__
--- @pw
# The stored passwords __@ti2=yellow could be read__
[left 42]
image snooping-in-the-records 1:1 w=460
[right]
list plain
- @pw1 Usernames and passwords, // for __@pw2 other databases__
- @pw3 Stored __@pw4=yellow without encryption__
- @pw5 Encrypt them, and let // __@pw6 very few people__ read them
--- @q
# Nobody __@ti3 counted the questions__
[left 42]
image database 1:1 w=440
[right]
big @ran The attackers ran about __@ran2=yellow 9,000 queries__
list plain
- @q1 No limit on __@q2 how often__ anybody could ask
- @q3 Many more than __@q4 normal work__ would need
- @q5 __@q6 An alert on that number__ // could have been one more layer
```

So now the attackers were inside one website. How far should that get them? [d3] That site worked with [d3b] three databases. [d48] But the databases weren't separated from one another, and the attackers reached [d48b] 48 more, [d49] [ti1] which had nothing to do with that site. [seg] Keeping them apart is the job of [seg2] segmentation. [seg3] It can't always keep somebody out, but it can decide [seg4] how far they get. [pw] There was a data problem, too. [pw1] Usernames and passwords for [pw2] other databases [pw3] were stored [pw4] [ti2] without encryption. [pw5] A company should encrypt those, and let [pw6] very few people and programs read them. [q] And there was [q1] no limit on [q2] how often anybody could ask a database for data. [ran] The attackers ran [ran2] about 9,000 queries, [q3] which is many more than [q4] normal work would need. [ti3] [q5] [q6] An alert on that number could have been one more layer.

## Straight through (through)

```screen
# Every layer had a hole, and __@ti1=yellow the holes lined up__
svg h=520
<g><icon name="globe" x="75" y="154" size="72" /><text x="75" y="430" text-anchor="middle">Internet</text></g>
<g><icon name="database" x="1524" y="154" size="72" /><text x="1524" y="430" text-anchor="middle">Data</text></g>
<bar x="280" y="10" width="60" height="360" lines="4" class="gray" /><text x="310" y="430" text-anchor="middle">Patching</text><text data-at="h1" data-fx="fade" x="310" y="476" text-anchor="middle" class="ax" hl="h1b=yellow">Old list</text>
<rect data-at="h1" data-fx="fade" data-hide="1" x="274" y="146" width="72" height="88" fill="#ffffff" />
<bar x="534" y="10" width="60" height="360" lines="4" class="gray" /><text x="564" y="430" text-anchor="middle">Scanning</text><text data-at="h2" data-fx="fade" x="564" y="476" text-anchor="middle" class="ax" hl="h2b=yellow">Missed it</text>
<rect data-at="h2" data-fx="fade" data-hide="1" x="528" y="146" width="72" height="88" fill="#ffffff" />
<bar x="788" y="10" width="60" height="360" lines="4" class="gray" /><text x="818" y="430" text-anchor="middle">Inspection</text><text data-at="h3" data-fx="fade" x="818" y="476" text-anchor="middle" class="ax" hl="h3b=yellow">Expired</text>
<rect data-at="h3" data-fx="fade" data-hide="1" x="782" y="146" width="72" height="88" fill="#ffffff" />
<bar x="1042" y="10" width="60" height="360" lines="4" class="gray" /><text x="1072" y="430" text-anchor="middle">Segmentation</text><text data-at="h4" data-fx="fade" x="1072" y="476" text-anchor="middle" class="ax" hl="h4b=yellow">Not there</text>
<rect data-at="h4" data-fx="fade" data-hide="1" x="1036" y="146" width="72" height="88" fill="#ffffff" />
<bar x="1296" y="10" width="60" height="360" lines="4" class="gray" /><text x="1326" y="430" text-anchor="middle">Encryption</text><text data-at="h5" data-fx="fade" x="1326" y="476" text-anchor="middle" class="ax" hl="h5b=yellow">Not used</text>
<rect data-at="h5" data-fx="fade" data-hide="1" x="1290" y="146" width="72" height="88" fill="#ffffff" />
<mask id="way-0" maskUnits="userSpaceOnUse" x="132" y="178" width="128" height="24"><path data-at="go" data-fx="draw" data-d="0.9" data-hide="1" d="M132 190H260" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-0)"><path d="M142 183L149.6 190L142 197M167 183L174.6 190L167 197M192 183L199.6 190L192 197M217 183L224.6 190L217 197M242 183L249.6 190L242 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-1" maskUnits="userSpaceOnUse" x="260" y="178" width="254" height="24"><path data-at="h1+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M260 190H514" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-1)"><path d="M270 183L277.6 190L270 197M295 183L302.6 190L295 197M320 183L327.6 190L320 197M345 183L352.6 190L345 197M370 183L377.6 190L370 197M395 183L402.6 190L395 197M420 183L427.6 190L420 197M445 183L452.6 190L445 197M470 183L477.6 190L470 197M495 183L502.6 190L495 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-2" maskUnits="userSpaceOnUse" x="514" y="178" width="254" height="24"><path data-at="h2+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M514 190H768" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-2)"><path d="M524 183L531.6 190L524 197M549 183L556.6 190L549 197M574 183L581.6 190L574 197M599 183L606.6 190L599 197M624 183L631.6 190L624 197M649 183L656.6 190L649 197M674 183L681.6 190L674 197M699 183L706.6 190L699 197M724 183L731.6 190L724 197M749 183L756.6 190L749 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-3" maskUnits="userSpaceOnUse" x="768" y="178" width="254" height="24"><path data-at="h3+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M768 190H1022" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-3)"><path d="M778 183L785.6 190L778 197M803 183L810.6 190L803 197M828 183L835.6 190L828 197M853 183L860.6 190L853 197M878 183L885.6 190L878 197M903 183L910.6 190L903 197M928 183L935.6 190L928 197M953 183L960.6 190L953 197M978 183L985.6 190L978 197M1003 183L1010.6 190L1003 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-4" maskUnits="userSpaceOnUse" x="1022" y="178" width="254" height="24"><path data-at="h4+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M1022 190H1276" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-4)"><path d="M1032 183L1039.6 190L1032 197M1057 183L1064.6 190L1057 197M1082 183L1089.6 190L1082 197M1107 183L1114.6 190L1107 197M1132 183L1139.6 190L1132 197M1157 183L1164.6 190L1157 197M1182 183L1189.6 190L1182 197M1207 183L1214.6 190L1207 197M1232 183L1239.6 190L1232 197M1257 183L1264.6 190L1257 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-5" maskUnits="userSpaceOnUse" x="1276" y="178" width="191" height="24"><path data-at="h5+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M1276 190H1467" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-5)"><path d="M1286 183L1293.6 190L1286 197M1311 183L1318.6 190L1311 197M1336 183L1343.6 190L1336 197M1361 183L1368.6 190L1361 197M1386 183L1393.6 190L1386 197M1411 183L1418.6 190L1411 197M1436 183L1443.6 190L1436 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>

--- @other
# One layer that works __@ti2 changes the story__
table If this had worked | <What changes
- @w1 Patching | That way in would have been __@w1b* closed__
- @w3 Inspection | Somebody might have seen it __@w3b* in May__
- @w4 Segmentation | It might have been __@w4b* 3 databases__, __@w5=yellow not 51__
```

Now put the layers back up, and look at them together. [go] Somebody on the internet finds the weakness. [h1] The patch isn't there, because the notice went to [h1b] an old list. [h2] The scan [h2b] missed it. [h3] The device that watches the traffic can't see, because a certificate [h3b] expired. [h4] There's [h4b] nothing between the databases, [h5] and the passwords [h5b] aren't encrypted. So the line goes [ti1] all the way through. [other] But look at it the other way. They didn't need all five of these to work. [w1] With the patch on, that way in would have been [w1b] closed. [w3] With the certificate renewed, somebody might have seen it [w3b] in May, and not at the end of July. [w4] And with the databases separated, it might have been [w4b] three, and [w5] not 51. [ti2] One layer that works can turn a disaster into a bad week.

## What you would ask for (evidence)

```screen
# They show you __@ti1=yellow that it exists__
[left 32]
image it-auditor-at-rack 1:1 w=400
[right]
table Control | <You get | <You ask for
- @e1 Patching | <__@e1b=yellow The email__ about it | @f1 __@f1b The version__ on each system
- @e2 Scanning | <__@e2b=yellow A clean report__ | @f2 __@f2b The list__ of what was scanned
--- @more
# You want to see __@ti2 that it works__
[left 32]
image test-the-lock 1:1 w=400
[right]
table Control | <You get | <You ask for
- @e3 Inspection | <__@e3b=yellow The device__ in its rack | @f3 __@f3b An alert__ from this month
- @e4 Segmentation | <__@e4b=yellow A diagram__ | @f4 __@f4b A test__ from one part to another
```

Suppose that you're the one testing controls like these. What do you look at? [e1] For patching, they'll show you [e1b] the email that went out. [ti1] That's what Equifax had. [f1] You ask for [f1b] the version that's running on each system. [e2] For scanning, they'll show you [e2b] a clean report. [f2] You ask [f2b] what it scanned, and you compare that with the full list of systems. [more] [e3] For the inspection device, they'll walk you to [e3b] the rack and point at it. What would you ask for? [pause 1.5] [f3] Ask for [f3b] an alert that it raised this month, and who followed it up. [e4] And for segmentation, they'll give you [e4b] a diagram. [f4] You ask for [f4b] [ti2] a test, where somebody tries to get from one part of the network to another, and can't.

## What Equifax changed (after)

```screen
# After the breach, __@ti1 each layer got a fix__
[left 32]
image night-repair-crew 1:1 w=420
[right]
table The layer | <What Equifax said it did
- @a1 Patching | A new process, which __@a1b checks each fix__
- @a2 Inspection | New tools that __@a2b watch all the time__
- @a3 Segmentation | Limits on traffic __@a3b between servers__
- @a4 Access | __@a4b Tighter controls__ on systems
--- @ceo
# The head of security __@ti2 got a new boss__
[left 42]
image boss 1:1 w=480
[right]
list plain
- @c1 The chief information security officer ;; now __@c1b* reports to the chief executive__
- @c2 The board __@c2b hears about the risk__ regularly
small Source: Government Accountability Office (GAO), which did not test these changes
```

Equifax also told the {GAO|G A O} what it changed, and [ti1] you can match it to the layers. [a1] For patching, there's a new process, and it [a1b] confirms that each weakness is really fixed. [a2] For inspection, there are new tools that [a2b] watch the traffic all the time. [a3] For segmentation, there are limits on the traffic [a3b] between its own servers. [a4] And there are [a4b] tighter controls on who can use which system. [ceo] One more change wasn't about computers at all. [c1] The chief information security officer, the head of security, [ti2] [c1b] now reports straight to the chief executive. [c2] And the board [c2b] hears about the risk regularly. Somebody at the top has to ask whether the layers work.

## What each layer needed (recap)

```screen
# What failed, and __@ti1 what would have caught it__
[left 74]
recap
- @r1 The notice went to an old list | __@r1b* An owner__ for every system
- @r2 The scan missed a site | __@r2b* A check__ that the patch is on
- @r3 The certificate expired | __@r3b* An alarm__ when a control stops
- @r4 48 more databases were in reach | __@r4b* Segmentation__
- @r5 Passwords were readable | __@r5b* Encryption__ and __@r5c least privilege__
[right]
image threats-safeguards-shield 1:1 w=340
```

Let's go through it once more. [r1] The notice went to an old list, [ti1] so give every system [r1b] an owner. [r2] The scan missed a site, so [r2b] check each system for the patch. [r3] A certificate expired, so make sure that something [r3b] tells you when a control stops. [r4] One website led to 48 more databases, and [r4b] segmentation limits that. [r5] And passwords were stored where they could be read, so [r5b] encrypt them, and give access only to people who need it. [r5c] That's least privilege.

## Where to go next (outro)

[links] So the missed patch let them in. What made it so large was everything behind it that wasn't working. [next] In the next video, we'll go through one night at Bear, and see which controls prevent an attack, which ones detect it, and which ones clean up after it.
