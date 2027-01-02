---
number: 2.6
title: Partner rotation // and the cooling-off year
subtitle: How long a partner can stay, and when a client can hire one of us
bear: hourglass
voice: Wren
spoken: shine
links: SEC, PCAOB, and Other Independence Rules: the chapter and its practice questions
---

## The firm stays, and the partner goes (hook)

```screen
# How long can one partner __@ti1 lead an audit__?
[left 38]
image new-lead 1:1 w=500
[right]
big Partner rotation
list plain
- @ro After a set number of years, // a partner __@ro+2.4* has to leave the audit__
- @wh Over the years, an auditor can // start to __@wh+2.6=yellow trust a client too much__
--- @pg
# Procter & Gamble has kept __@ti2 one firm__
logo procter-gamble | deloitte
[left 38]
image consumer 1:1 w=480
[right]
big @q "We have served as the Company's // auditor __@q2=line since 1890__."
small @q Deloitte's report, in Procter & Gamble's // Form 10-K for fiscal 2026
--- @st
# The firm can stay. __@pa* The partner can't__
logo procter-gamble | deloitte
stack max=136 The audit of Procter & Gamble
- @yr gray 136 __@yr+0.6 136 years__ ;; The same firm
stack max=136
- @fv green 5 __@fv+0.9* 5 years__ in a row ;; The most that one partner can lead it today
small @co The audit committee helps choose the next partner: 2026 proxy statement
```

Partner rotation is a limit on [ti1] how long one partner can work on the audit of a public company. [ro] After a set number of years, that partner has to leave the audit, and somebody new comes in. [wh] That's because over the years, an auditor can start to trust a client too much. [pg] Look at Procter & Gamble, which fills bathroom shelves with things like mouthwash and shampoo. [q] In 2026, Deloitte's report said, quote, "We have served as the Company's auditor [q2] since 1890." [st] [yr] That's 136 years with [ti2] the same firm. And no U.S. rule makes the firm leave. [pa] But the partner who leads the audit has to change, because the SEC requires it. [fv] Today, that's after five years in a row, at the most. [co] And the company's audit committee helps to choose the next one. [title] In this video, we'll see [jobs] who has to rotate, [years] and work out three partners' years. We'll look at [clock] what happened when one partner had two jobs. Then we'll turn it around, [hire] and a client hires somebody from our team. We'll see [wait] which year counts, [ways] the two ways out, [ties] and why waiting isn't enough.

## Who has to rotate (jobs)

```screen
# We audit a public company
[left 38]
image ice-cream 1:1 w=480
[right]
big @gz __@gz+0.3 Grizzly Inc.__
list plain
- @gz1 It makes ice cream
- @gz2 It is __@gz2+0.4 a public company__
- @gz3 So __@gz3+0.4 the SEC's rules__ apply to us
--- @who
# Three partners, and __@ti1 one manager__
cards h=200
- @a1 ![boss] Nora, // lead partner ;; __@a1+1.4 Runs the audit__
- @a2 ![magnifier] Ivan, // quality reviewer ;; __@a2+2.6 Checks it__
- @a3 ![warehouse] Omar, // another partner ;; __@a3+1.5 Leads the // inventory part__
- @a4 ![team] Tess, // senior manager ;; __@a4+0.8 Runs the team__
text @cp The SEC's rule calls Ivan __@cp+0.7 the concurring partner__
--- @lm
# How long can __@ti2 each of them__ stay?
table On the audit of a public company | Years on | Years off
- @m1 The lead partner | __@m1b* 5__ | __@m1c* 5__
- @m2 The quality reviewer | __@m2b* 5__ | __@m2c* 5__
- @m3 Another audit partner with a big part | __@m3b* 7__ | __@m3c* 2__
- @m4 A manager, or staff | __@m4b No limit__ |
```

Our client is [gz] Grizzly. [gz1] It makes ice cream, [gz2] and it's a public company, [gz3] so we follow the SEC's rules. [who] There are three partners on our audit, [ti1] and one manager. [a1] Nora is the lead partner. She runs the audit. [a2] Ivan is the quality reviewer. He does none of the audit himself. He checks the team's work before the report goes out. [cp] The SEC's rule calls him the concurring partner. [a3] Omar is another partner, and he leads a big part of the audit, the inventory. [a4] And Tess is the senior manager, who runs the team. [lm] So how long can [ti2] each of them stay? [m1] The lead partner gets [m1b] five years in a row, and then [m1c] five years off. [m2] The quality reviewer gets the same, [m2b] five on, [m2c] and five off. [m3] Another partner with a big part of the audit gets [m3b] seven on, [m3c] and two off. [m4] And Tess? The rule is only for partners, [m4b] so it doesn't limit her.

## Count the years (years)

```screen
# When does Nora __@ti1 have to leave__?
svg h=300
<text x="0" y="40" class="ax">Year</text><text x="378" y="40" text-anchor="middle">1</text><text x="474" y="40" text-anchor="middle">2</text><text x="570" y="40" text-anchor="middle" hl="n1">3</text><text x="666" y="40" text-anchor="middle">4</text><text x="762" y="40" text-anchor="middle">5</text><text x="858" y="40" text-anchor="middle">6</text><text x="954" y="40" text-anchor="middle" hl="n2">7</text><text x="1050" y="40" text-anchor="middle">8</text><text x="1146" y="40" text-anchor="middle">9</text><text x="1242" y="40" text-anchor="middle">10</text><text x="1338" y="40" text-anchor="middle">11</text><text x="1434" y="40" text-anchor="middle" hl="n3">12</text><text x="1530" y="40" text-anchor="middle" hl="n4">13</text>
<path class="gr" d="M0 66H1578" />
<g data-at="na"><text x="0" y="146" font-weight="500">Nora</text><text x="0" y="194" class="sm ax">Lead partner</text></g>
<g data-at="nb" data-fx="sweep"><bar x="526" y="110" width="472" class="green" /></g>
<g data-at="nc" data-fx="sweep"><bar x="1006" y="110" width="472" class="gray" /></g>
<g data-at="nd" data-fx="pop"><circle cx="1530" cy="149" r="15" fill="var(--green)" /></g>
<g data-at="nb"><text x="762" y="240" text-anchor="middle" class="ax">5 on</text></g><g data-at="nc"><text x="1242" y="240" text-anchor="middle" class="ax">5 off</text></g>
--- @n5
# It isn't 3 plus 5: __@n5b=yellow Year 8 is wrong__
svg h=330
<g data-at="k1" data-fx="pop"><circle cx="90" cy="90" r="74" fill="var(--tint)" /><text x="90" y="108" text-anchor="middle" font-weight="500" style="font-size:1.3em">3</text><text x="90" y="230" text-anchor="middle" class="ax">1st</text></g>
<g data-at="k2" data-fx="pop"><circle cx="290" cy="90" r="74" fill="var(--tint)" /><text x="290" y="108" text-anchor="middle" font-weight="500" style="font-size:1.3em">4</text><text x="290" y="230" text-anchor="middle" class="ax">2nd</text></g>
<g data-at="k3" data-fx="pop"><circle cx="490" cy="90" r="74" fill="var(--tint)" /><text x="490" y="108" text-anchor="middle" font-weight="500" style="font-size:1.3em">5</text><text x="490" y="230" text-anchor="middle" class="ax">3rd</text></g>
<g data-at="k4" data-fx="pop"><circle cx="690" cy="90" r="74" fill="var(--tint)" /><text x="690" y="108" text-anchor="middle" font-weight="500" style="font-size:1.3em">6</text><text x="690" y="230" text-anchor="middle" class="ax">4th</text></g>
<g data-at="k5" data-fx="pop"><circle cx="890" cy="90" r="74" fill="var(--green)" /><text x="890" y="108" text-anchor="middle" font-weight="500" style="font-size:1.3em;fill:#ffffff">7</text><text x="890" y="230" text-anchor="middle" class="ax">5th</text></g>
text @k1 Year 3 is the first one, so Year 7 is __@k5+0.5* the last__
--- @all
# Now __@ti2 the other two__
svg h=560
<text x="0" y="40" class="ax">Year</text><text x="378" y="40" text-anchor="middle">1</text><text x="474" y="40" text-anchor="middle">2</text><text x="570" y="40" text-anchor="middle">3</text><text x="666" y="40" text-anchor="middle">4</text><text x="762" y="40" text-anchor="middle">5</text><text x="858" y="40" text-anchor="middle">6</text><text x="954" y="40" text-anchor="middle">7</text><text x="1050" y="40" text-anchor="middle" hl="o2+0.8">8</text><text x="1146" y="40" text-anchor="middle" hl="o3+0.4">9</text><text x="1242" y="40" text-anchor="middle" hl="o3+0.9">10</text><text x="1338" y="40" text-anchor="middle" hl="v4+0.6">11</text><text x="1434" y="40" text-anchor="middle">12</text><text x="1530" y="40" text-anchor="middle">13</text>
<path class="gr" d="M0 66H1578" />
<text x="0" y="146" font-weight="500">Nora</text><text x="0" y="194" class="sm ax">Lead partner</text><bar x="526" y="110" width="472" class="green" /><bar x="1006" y="110" width="472" class="gray" /><circle cx="1530" cy="149" r="15" fill="var(--green)" />
<g data-at="va"><text x="0" y="296" font-weight="500">Ivan</text><text x="0" y="344" class="sm ax">Quality reviewer</text></g>
<g data-at="vb" data-fx="sweep"><bar x="334" y="260" width="472" class="green" /></g>
<g data-at="vc" data-fx="sweep"><bar x="814" y="260" width="472" class="gray" /></g>
<g data-at="vd" data-fx="pop"><circle cx="1338" cy="299" r="15" fill="var(--green)" /></g>
<g data-at="oa"><text x="0" y="446" font-weight="500">Omar</text><text x="0" y="494" class="sm ax">Other partner</text></g>
<g data-at="ob" data-fx="sweep"><bar x="430" y="410" width="664" class="green" /></g>
<g data-at="oc" data-fx="sweep"><bar x="1102" y="410" width="184" class="gray" /></g>
<g data-at="od" data-fx="pop"><circle cx="1338" cy="449" r="15" fill="var(--green)" /></g>
--- @ye
# So who is here in __@ti3 Year 8__?
table Grizzly Inc.'s audit in Year 8 |
- @y1 The audit firm | __@y1+0.6* The same__
- @y2 The lead partner | __@y2+0.5 New__ this year
- @y3 The quality reviewer | __@y3+0.6 Changed__ in Year 6
- @y4 Omar | In __@y4+0.7=yellow his last year__
```

So [ti1] when does Nora have to leave? [na] She takes over the audit in [n1] Year 3. [nb] She can lead it for five years in a row, so her last one is [n2] Year 7. [nc] Then she's off for five years, from Year 8 [n3] to Year 12. [nd] And she can come back in [n4] Year 13. [n5] A lot of people add 5 to 3, and say that she's done [n5b] after Year 8. That's one year too many. Count them. [k1] Year 3 is the first one, [k2] then 4, [k3] 5, [k4] 6, [k5] and 7. [all] Now do [ti2] the other two. [va] Ivan started in Year 1. [vb] Five years on takes him to Year 5. [vc] He's off for five more, [vd] and he's back in [v4] Year 11. [oa] Omar started in Year 2. [ob] He gets seven years, so his last one is [o2] Year 8. [oc] He's off for only two, [o3] 9 and 10, [od] and he's back in Year 11, too. [ye] So look at the audit in [ti3] Year 8. [y1] It's still our firm. [y2] The lead partner is new this year, because Nora's five are over. [y3] The quality reviewer isn't Ivan anymore. That changed in Year 6. [y4] And Omar is in his last year.

## One partner, two jobs (clock)

```screen
# Can a partner __@ti1 switch jobs__, and start over?
[left 38]
image two-desks 1:1 w=500
[right]
big @bl Blue & Co., an audit firm in Indiana
list plain
- @bl1 One of its partners had __@bl1+0.8 two jobs__, // one after the other
- @bl2 On the audits of // __@bl2+0.7 the same three savings plans__
- @bl3 The plans file with the SEC, // so __@bl3+1.3 its rules applied__
--- @sv
# That made __@sv+0.6=yellow seven years__ in a row
svg h=430
<text x="419" y="40" text-anchor="middle">2013</text><text x="597" y="40" text-anchor="middle">2014</text><text x="775" y="40" text-anchor="middle">2015</text><text x="953" y="40" text-anchor="middle">2016</text><text x="1131" y="40" text-anchor="middle">2017</text><text x="1309" y="40" text-anchor="middle" hl="late=yellow">2018</text><text x="1487" y="40" text-anchor="middle" hl="late+0.8=yellow">2019</text>
<path class="gr" d="M0 66H1576" />
<text x="0" y="146" font-weight="500">One partner</text>
<g data-at="q1" data-fx="sweep"><bar x="334" y="100" width="348" class="gray" /></g><g data-at="q1"><text x="334" y="224">Quality reviewer</text></g>
<g data-at="q2" data-fx="sweep"><bar x="690" y="100" width="882" class="dark" /></g><g data-at="q2"><text x="690" y="224">Lead partner</text></g>
<g data-at="lim"><text x="0" y="336" font-weight="500">The limit</text></g><g data-at="lim" data-fx="sweep"><bar x="334" y="290" width="882" class="green" /></g><g data-at="lim"><text x="334" y="414" hl="lim+1.2">Five years, both jobs together</text></g>
--- @fin
# The two jobs __@ti2* share one count__
[left 38]
image gavel 1:1 w=470
[right]
list plain
- @fi The PCAOB fined the firm __@fi+0.9 $75,000__
- @fi2 It had __@fi2+0.3 reported itself__, and // it didn't admit or deny it
- @iv After __@iv3+0.8 two years as our reviewer__, // Ivan could lead for __@iv2* three__
small @fi PCAOB, order against Blue & Co., August 8, 2023
--- @sm
# A very small firm __@ti3 can be excused__
[left 38]
image newcomer-midyear 1:1 w=500
[right]
big @sm0 The PCAOB __@sm0+0.5* checks it__ instead
list numbers
- @sm1 __@sm1+0.5 Fewer than five__ public companies to audit
- @sm2 And __@sm2+0.4 fewer than ten__ partners
- @sm3 The PCAOB gives one of those audits // a special review, __@sm3b at least every three years__
--- @pv
# And at __@pv+0.5 a private company__?
[left 38]
image old-friends 1:1 w=500
[right]
list plain
- @pv1 The AICPA has __@pv1+0.5* no fixed limit__
- @pv2 But the firm still has to deal with // __@pv2+1.0 how close they've become__
```

Could a partner [ti1] change jobs on the same audit, and start counting again? Here's a real case. [bl] Blue and Co. is an audit firm in Indiana, [bl1] and one of its partners had two jobs, one after the other, [bl2] on the audits of the same three savings plans. [bl3] Those plans file with the SEC, so its rules applied. [sv] Together, that made seven years. [q1] For 2013 and 2014, this partner was the quality reviewer. [q2] Then, from 2015 to 2019, the same partner led those audits. [lim] But the limit is five years for both jobs together. So [late] 2018 and 2019 were too many. [fin] That's what the PCAOB found, because the two jobs [ti2] share one count. [fi] In 2023, it fined the firm $75,000. [fi2] The firm had reported itself, and it settled without admitting or denying it. [iv] So back at Grizzly, say that Ivan had become the lead partner in Year 3, in place of Nora. [iv3] He'd been our reviewer for two years, so he could lead for [iv2] three more, not five. [sm] There's one exception, because a very small firm may have nobody to rotate to. So [ti3] it can be excused, [sm0] if the PCAOB keeps an eye on it instead. [sm1] The firm has to audit fewer than five public companies, [sm2] and have fewer than ten partners. [sm3] And the PCAOB has to give at least one of those audits a special review, [sm3b] at least once every three years. [pv] And what if the client is a private company? [pv1] The AICPA doesn't set a number of years. [pv2] But the firm still needs a way to deal with how close the partner and the client have become.

## The client hires one of us (hire)

```screen
# Grizzly Inc. wants to hire __@ti1 Tess__
[left 38]
image tess-hired 1:1 w=500
[right]
big @ts As its __@ts+0.5 controller__
list plain
- @ts1 She knows __@ts1+0.5=yellow what we test__, and how
- @ts2 And our team would be checking // __@ts2+1.4=yellow its old boss__
--- @cl
# So she needs __@ti2* a year__ off our audit first
[left 38]
image calendar 1:1 w=460
[right]
big @cl1 __@cl2* The cooling-off year__
list plain
- @cl3 No work on the client's audit // __@cl3+0.9 for a year__
- @cl4 Then she can take a job that // __@cl4+1.2 oversees the reporting__
--- @jb
# What is a __@ti4* financial reporting oversight role__?
[left 38]
image plant-boss 1:1 w=500
[right]
list
- (v@o1) @o1 The __@o1+0.3 chief executive__, and the __@o2+0.1 CFO__
- (v@o3) @o3 The __@o3+0.2 controller__, and the // __@o4+0.2 chief accounting officer__
- (x@p1) @p1 Not __@p1+0.9=yellow a plant manager__, // or __@p2+0.2=yellow somebody in sales__
--- @hr
# Does everybody have to __@ti3 wait__?
table Who left us | Hours on the audit | New job | The year off
- @h1 A senior | 300 | __@h1b Plant manager__ | __@h1c Not needed__
- @h2 A staff member | __@h2b 9__ | Controller | __@h2c Not needed__
- @h3 The quality reviewer | __@h3b 7__ | CFO | __@h3c=yellow* Needed__
text @h4 __@h4+0.2 10 hours or fewer__ don't count, // except for the lead partner and the quality reviewer
```

Now let's turn it around. Say that Grizzly wants to hire [ti1] Tess, our senior manager, [ts] as its controller. [ts1] She knows what we test, and how we test it. [ts2] And our team would be checking the work of somebody that they used to work for. [cl] So the SEC wants her to have [ti2] a year with no work on that audit. [cl1] That's called [cl2] the cooling-off year. [cl3] For a year, she does nothing on the client's audit, [cl4] and then she can take a job that oversees its financial reporting. [jb] Which jobs are those? The rule calls them [ti4] financial reporting oversight roles. They have influence over the statements, like [o1] the chief executive, [o2] the CFO, [o3] the controller, [o4] and the chief accounting officer. [p1] The rule isn't for jobs like a plant manager, [p2] or somebody in sales. [hr] So [ti3] who has to wait? [h1] A senior worked 300 hours on the audit, and now runs [h1b] the ice cream plant. [h1c] No wait, because it isn't that kind of job. [h2] A staff member worked only [h2b] nine hours, and becomes the controller. [h2c] No wait, because [h4] ten hours or fewer in that year don't count. [h3] The quality reviewer worked [h3b] seven hours, and becomes the CFO. [h3c] That one does count. For the lead partner and the quality reviewer, even one hour is enough.

## Which year counts? (wait)

```screen
# Not __@ti1=yellow the calendar year__
[left 38]
image weigh-dates 1:1 w=480
[right]
list numbers
- @c1 The client files // __@c1+0.6 its annual report__
- @c2 Our next audit counts as starting // __@c2+1.4 the day after__
- @c3 Go back __@c3+0.4* one year__ from there
--- @fa
# If Tess starts in __@fa+1.8 June, Year 2__
timeline 0..32 pad=0
- @w1 14 w=420 __@w1+0.3 March 1, Year 2__ ;; Report filed
- @w5 17 ^ w=420 June, Year 2 ;; __@w5+0.6 Tess starts__
- @w3 span green 2..14 One year back
- @w4 span gray row=2 0..13.5 Tess is on our audit
list
- (x@w6) @w6 Her work __@w6+0.3=yellow falls inside that year__, // so we are __@w7=yellow* not independent__
--- @la
# What if she starts __@ti2 a year later__?
timeline 0..32 pad=0
- @l1 26 w=420 __@l1+0.4 March 1, Year 3__ ;; Report filed
- @la 29 ^ w=420 June, Year 3 ;; __@la+1.8 Tess starts__
- @l3 span green 14..26 One year back
- span gray row=2 0..13.5 Tess is on our audit
list
- (v@l4) @l4 She did __@l4+0.6* nothing on our audit__ in that year, // so it's fine
```

But which year is it? It's [ti1] not the calendar year. [c1] A public company files an annual report. [c2] Our next audit counts as starting the day after that. [c3] And you go back one year from there. [fa] Now try it with Tess. Grizzly wants her in June, Year 2. [w1] It filed its last annual report on March 1. [w3] So go back one year. [w4] Was Tess on our audit in that year? Yes, until February. [w5] So if she starts in June, [w6] her work falls inside that year, [w7] and we aren't independent. [la] What if she starts [ti2] a year later, in June, Year 3? Then we count from the next annual report. [l1] That one is filed on March 1, Year 3. [l3] Go back one year again. [l4] This time, she did nothing on our audit in that year, so she can take the job, and we can stay.

## Two ways out (ways)

```screen
# There are __@ti1* two ways out__
cards h=260
- @y1 ![new-lead] Another firm does the audit ;; She starts now, and __@y1+1.6 we step down__
- @y2 ![hourglass] Grizzly Inc. waits for her ;; __@y2+1.9 Until the year is over__
text @y3 Either way, it's settled __@y3+0.8* before she starts__
--- @cg
# One company __@ti2 lost its auditor__ this way
[left 38]
image leaving 1:1 w=480
[right]
big CGI Holding, August 2004
list plain
- @cg1 A part of it hired a former partner // of its audit firm __@cg1+2.6 as CFO__
- @cg2 So the firm __@cg2+0.4 stepped down__, for
- @cg3 "...the required __@cg3+0.4=line cooling off period of one year__"
- @cg4 __@cg4 Nobody broke a rule__
small @cg CGI Holding, Form 8-K, August 31, 2004
```

But what if Grizzly wants Tess now? There are [ti1] two ways out. [y1] Grizzly can have her now, and hire another firm to do the audit. [y2] Or Grizzly can keep us, and wait for Tess until the year is over. [y3] Either way, it has to be settled before she starts. [cg] Here's a small public company that [ti2] went the first way. In August 2004, [cg1] a part of {CGI|C G I} Holding hired a former partner of its audit firm as its CFO. [cg2] That same month, the firm stepped down for, quote, [cg3] "the required cooling off period of one year." [cg4] Nobody had broken a rule. The company got its CFO, and it needed a new auditor.

## Waiting isn't enough (ties)

```screen
# Waiting __@ti1=yellow isn't enough__ by itself
[left 38]
image keys 1:1 w=460
[right]
big When Tess leaves us for that job
list numbers
- @t1 __@t1+0.3 No say__ in how our firm is run
- @t2 __@t2+0.3 No money of hers__ left in our firm
- @t3 If we still owe her anything, // the payments are __@t3b* fixed, and already funded__
text @t4 So our firm's results // __@t4+0.5 can't change__ what she gets
--- @rt
# Somebody who __@ti3 never worked on the audit__
[left 38]
image retired 1:1 w=480
[right]
big A retired tax partner becomes the CFO
list
- (v@rt1) @rt1 There's __@rt1+0.3 no year to wait__
- (x@rt2) @rt2 But she still can't have // __@rt2+0.7=yellow* a say, or money__ in our firm
text @rt3 The same for __@rt3+0.6 any accounting job__ there
--- @pb
# How long __@pb+1.2 can we stay__?
table | A private client | A public client
- @b1 The audit firm | __@b1b No limit__ | __@b1b+0.7 No limit__
- @b2 The lead partner | No fixed limit | __@b2b* 5 on, 5 off__
- @b2 The quality reviewer | No fixed limit | __@b2b+0.7* 5 on, 5 off__
- @b2 Another audit partner | No fixed limit | __@b2c* 7 on, 2 off__
--- @hs
# And when the client __@hs+1.3 hires one of us__?
table | A private client | A public client
- @b3 The wait | __@b3a No fixed wait__ | __@b3b* One year__
- @b4 What we still owe them | Fixed, and __@b4b small for us__ | Fixed, and __@b4c already funded__
```

And the year by itself [ti1] isn't enough. When Tess goes, she really has to go. [t1] She can't have a say in how our firm is run. [t2] She can't leave any of her own money in it. [t3] And if we still owe her something, like a pension, those payments have to be [t3b] fixed, with the money already set aside. [t4] That way, how our firm does can't change what she gets. [rt] And say that a retired tax partner, who [ti3] never worked on that audit, becomes the CFO. [rt1] Then there's no year to wait. [rt2] But she still can't have a say in our firm, or money in it. [rt3] That goes for any accounting job at the client, and not only the top ones. [pb] So let's put private and public clients side by side, and start with how long we can stay. [b1] The audit firm can stay [b1b] with both, for as long as they want it. [b2] For the partners, a private client has no fixed limit. A public one has [b2b] five on and five off, [b2c] or seven on and two off. [hs] And when the client hires one of us? [b3] A private client has [b3a] no fixed wait, and a public one has [b3b] one year. [b4] What we still owe that person has to be fixed, either way. It has to be [b4b] small for our firm at a private client, [b4c] and already funded at a public one.

## Before you go (recap)

```screen
# How long can they __@ti1 stay__, and when can they __@ti2 leave__?
recap
- @r1 :building-2: The audit firm | __@r1+1.0* No limit__
- @r2 :user-check: Lead partner and quality reviewer | __@r2+1.6* 5 on, 5 off__, in one count
- @r3 :users: Other audit partners | __@r3+1.1* 7 on, 2 off__
- @r4 :calendar: The first year | __@r4+0.9* It counts__: Year 3 to Year 7
- @r5 :door-open: Cooling off | __@r5+2.0* One year__ off the audit, for a job over the reporting
- @r6 :split: Too soon? | __@r6+1.0* Change the auditor, or wait__
```

Let's go over who can [ti1] stay, and who can [ti2] leave for the client. [r1] The audit firm can stay as long as it likes. [r2] The lead partner and the quality reviewer get five years on, and five off, and the two jobs share one count. [r3] Other audit partners get seven on, and two off. [r4] The first year counts, so Year 3 goes to Year 7. [r5] Somebody who takes a job over the financial reporting needs a year off the audit first. [r6] And if it's too soon, the company changes its auditor, or it waits.

## See you there (outro)

[links] On the exam, draw the years on a line and count them one by one, and you won't be off by one. [next] Next, we'll take one auditor with four clients, and see which of four rulebooks apply: the AICPA's, the SEC's, the GAO's, and the Labor Department's.
