---
number: 8.11
title: Group audits: // who does the work, // and who signs
subtitle: One report, several firms, and who is responsible for what
bear: globe
voice: Rob
spoken: shine
links: Group Audits: the chapter, practice questions, and simulations
---

## One report, and more than one firm (hook)

```screen
# One audit can take __@ti1 more than one firm__
logo booking
[left 38]
image passport 1:1 w=450
[right]
list plain
- @us Deloitte's American firm __@us2 signs the report__
- @nl Its Dutch firm did __@h1* between 40 // and 50 percent__ of the hours
- @sil The report __@s2=yellow doesn't mention it__
small @nl PCAOB, Form AP for Booking Holdings, // filed March 6, 2026
--- @ne
# This report __@ti2 names another firm__
logo newmont
[left 38]
image gold-mine 1:1 w=470
[right]
list plain
- @ey EY __@ey2 signs the report__
- @pw PwC audited __@pw2* the Nevada mines__
- @say The report __@say2 says so__
small @pw Newmont, Form 10-K for 2025, auditor's report, February 19, 2026
--- @why
# So why is only one of them __@ti3 in the report__?
table | Booking Holdings | Newmont
- @k1 Another firm did some of the work | Yes | Yes
- @k2 The report mentions it | __@k3=yellow No__ | __@k4* Yes__
note @w1 The real question ;; __@w2* Who takes responsibility__ for that work?
```

When a company has business all over the world, its audit often takes [ti1] more than one firm. Take Booking Holdings, which owns Booking.com. [us] Deloitte's American firm [us2] signs its audit report. [nl] But for 2025, a separate firm, Deloitte's Dutch one, did [h1] between 40 and 50 percent of the hours. [sil] And the report [s2] doesn't mention it. [ne] Now look at Newmont, a gold company. [ey] {EY|E Y} [ey2] signs its report, [pw] but PwC audited [pw2] some mines in Nevada. [say] And this time, the report [say2] says so, [ti2] by name. [why] [k1] So in both of them, another firm did some of the work. [k2] Why does one report [k3] leave it out, and the other one [k4] [ti3] put it in? [w1] It depends on [w2] who takes responsibility for that work. [title] In this video, we'll [group] meet a group of four companies, [risk] decide where to do the work, [small] and see how small mistakes add up. Then we'll [check] check the firms that help us, [team] bring them onto our team, [refer] and see when we can refer to another firm's audit instead. Last, we'll look at [reports] what the report says, [public] and what changes for a public company.

## A group, and its four parts (group)

```screen
# One set of statements covers __@ti1 four companies__
svg h=600
<picture name="office" x="790" y="215" width="250" height="215" data-at="p" />
<text x="940" y="84" font-weight="500" data-at="p">Bear Co.</text>
<text class="ax" x="940" y="128" data-at="p" hl="p2">The parent</text>
<text class="ax" x="940" y="172" data-at="ai">Not public: the AICPA's rules</text>
<path d="M790 228V272H250V312M790 272V312M790 272H1330V312" fill="none" stroke="var(--text)" stroke-width="3" data-at="c1" />
<picture name="canoe-shop" x="250" y="510" width="230" height="190" data-at="c1" />
<text x="250" y="556" text-anchor="middle" font-weight="500" data-at="c1">Bear Canada</text>
<text class="ax" x="250" y="596" text-anchor="middle" data-at="c1" hl="c1b">Boats</text>
<picture name="camp-gear" x="790" y="510" width="230" height="190" data-at="c2" />
<text x="790" y="556" text-anchor="middle" font-weight="500" data-at="c2">Bear Mexico</text>
<text class="ax" x="790" y="596" text-anchor="middle" data-at="c2" hl="c2b">Camping gear</text>
<picture name="alarm-install" x="1330" y="510" width="230" height="190" data-at="c3" />
<text x="1330" y="556" text-anchor="middle" font-weight="500" data-at="c3">Sloth Security</text>
<text class="ax" x="1330" y="596" text-anchor="middle" data-at="c3" hl="c3b">Alarms</text>
--- @wh
# We are __@ti2 the group auditor__
[left 34]
image audit 1:1 w=440
[right]
table Component | Sales | Auditor
- @w0 Bear Co. | 50% | __@w0b Us__
- @w1 Bear Canada | 30% | A firm in __@w1b Toronto__
- @w2 Bear Mexico | 8% | A firm in __@w2b Monterrey__
- @w3 Sloth Security | 12% | __@w3b* Its own auditor__
```

Meet Bear Co. [p] It's [p2] the parent, and it isn't a public company, [ai] so we follow the AICPA's rules. [c1] It owns Bear Canada, which makes [c1b] boats, [c2] Bear Mexico, which sells [c2b] camping gear, [c3] and Sloth Security, which puts in [c3b] alarms. One set of financial statements covers [ti1] all four of them. That's a group, and each part of it is called a component. [wh] We're [ti2] the group auditor, so we sign the report on the whole group. [w0] We can audit the parent [w0b] ourselves. [w1] For Canada, we've asked a firm in [w1b] Toronto to help, [w2] and for Mexico, a firm in [w2b] Monterrey. [w3] And Sloth already has [w3b] its own auditor. Remember that one, because we'll come back to it.

## Where should we do more work? (risk)

```screen
# Which one __@ti1 needs more work__?
cards h=290
- @m1 ![canoe-shop] Bear Canada ;; __@m1b* 30% of sales__ // Nothing new this year
- @m2 ![desk] Bear Mexico ;; __@m2b* 8% of sales__ // New system in June // Controller __@m2d=yellow quit in July__
--- @go
# Start with the risk, __@ti2 not with the size__
table | What could go wrong? | So we need
- @g1 Bear Canada | Some risk in two areas | __@g1b* Receivables, and inventory__
- @g2 Bear Mexico | A lot, almost anywhere | __@g2b* Much more of it__
note @siz Size still counts ;; A big number can hide __@siz2 a big mistake__
--- @old
# Risk sets __@ti3 the scope of work__
list numbers
- @new Identify where __@new2* material misstatement__ is likely ;; Under AICPA auditing standards
- @d15 Match the __@d15b* depth of testing__ to that risk ;; Full audit, specific accounts, or targeted procedures
- @nts Never rely on __@nts2=yellow size cutoffs alone__ ;; A small component can still carry high risk
```

Where should we do more work? [m1] Bear Canada is [m1b] 30% of sales, and nothing's new there this year. [m2] Bear Mexico is only [m2b] 8%. But it got a new system in June, and in July, its controller [m2d] quit. So [ti1] which one worries you more? [go] We start with the risk, [ti2] not with the size. We ask what could be wrong in the group's statements, and where. [g1] In Canada, we may only need [g1b] receivables and inventory. [g2] In Mexico, we need [g2b] much more. [siz] Size still counts, because a big number can hide [siz2] a big mistake. But it isn't where we start. [old] Under AICPA auditing standards, risk sets [ti3] the scope of work for every part of the group. [new] First, we identify where [new2] material misstatement is likely. [d15] Then we match the [d15b] depth of testing to that risk, from a full audit down to specific accounts or targeted procedures. [nts] We never rely on [nts2] size cutoffs alone, because a small component like Mexico can still carry high risk.

## Three small mistakes (small)

```screen
# Three small mistakes can make __@ti1=yellow a big one__
stack max=1200000 Mistakes that nobody fixed
- @a1 gray 350000 __@a1b $350,000__ ;; Bear Co.
- @a2 gray 350000 __@a2b $350,000__ ;; Bear Canada
- @a3 green 350000 __@a3b $350,000__ ;; Bear Mexico
- (mark) @lim 1000000 $1,000,000 is material
text @tot $350,000 × 3 = ((@tot2 $1,050,000)). This is __@agg* aggregation risk__.
--- @low
# So __@who2* we give__ each component __@ti2 a lower limit__
columns h=400 $
- @s1 Group materiality | ((@s1b $1,000,000))
- @s2 Group performance // materiality | ((@s2b 750,000))
- @s3 green Each component's performance // materiality | ((@s3b 300,000))
text @ovr Now a mistake of $350,000 is __@ovr2=yellow over the limit__
```

Here's a problem that only a group has. For Bear, a mistake of $1 million would be material. [a1] Say that there's a mistake of [a1b] $350,000 at the parent. That's too small to matter. [a2] There's [a2b] another one in Canada, and the auditor there lets it go. [a3] And there's [a3b] another one in Mexico. Each one looks fine by itself. But [tot] together, they come to [tot2] $1,050,000, [lim] [ti1] which is material. That's called [agg] aggregation risk. [low] So we give each component [ti2] a lower limit. [s1] Materiality for the group is [s1b] $1 million. [s2] To leave some room for mistakes that we miss, we work with [s2b] $750,000, which is performance materiality. [s3] And for each component, it has to be lower than that. Let's say [s3b] $300,000. [ovr] So now a mistake of $350,000 is [ovr2] over the limit, and nobody can let it go. And [who2] we set that limit, not the other firm.

## Can we use them? (check)

```screen
# Two firms, and __@ti1 two problems__
[left 38]
image shares 1:1 w=450
[right]
table The firm in | What we find out
- @f1 Toronto | It __@f1b=yellow owns shares__ of Bear Co.
- @f2 Monterrey | It has __@f2b=yellow never audited a store__
--- @one
# We can't fix __@ti2=yellow independence__
[left 50]
list
- (x@n1) @n1 __@n1b Review every page__ of its work
- (v@n3) @n3 Send __@n3b* our own people__
- (v@n4) @n4 Or find __@n4b* another firm__
[right]
note @own Toronto still owns the shares ;; No extra work can change that
--- @fix
# But we can help with __@ti3 experience__
[left 38]
image visits-store 1:1 w=500 | @fix+0.6 Us | @fix+1.2 The other firm
[right]
list plain
- @x1 __@x1b Clearer__ instructions
- @x2 __@x2b More visits__ and calls
- @x3 __@x3b More review__ of the work
text @x4 With __@x4b* serious doubts__, // we can't use the firm
```

Before we use another firm, we check that it's independent, and that it's good enough. And we find [ti1] two problems. [f1] The firm in Toronto [f1b] owns shares of Bear Co. [f2] And the firm in Monterrey has [f2b] never audited a store. [one] Toronto isn't [ti2] independent, and we can't fix that. [n1] We could [n1b] review every page of its work, [own] and it would still own the shares. [n3] So we send [n3b] our own people, [n4] or we find [n4b] another firm. [fix] Monterrey [ti3] just needs help. [x1] We give it [x1b] clearer instructions, [x2] we [x2b] visit and call more often, [x3] and we [x3b] review more of its work. [x4] But if we had [x4b] serious doubts about its skills, we couldn't use that firm, either.

## When the other firm is on our team (team)

```screen
# A component auditor is __@ti1 on our team__
[left 38]
image boat-count 1:1 w=500 | @cou The new firm
[right]
list plain
- @dir We __@dir+0.3 direct__ the work
- @sup We __@sup+0.3 supervise__ it
- @rev We __@rev+0.3 review__ it
text @res So we are __@res2* responsible for all of it__
--- @two
# We talk __@ti2 both ways__
buckets h=170
- @tel ![audit] __@tel+0.3 We tell them__
  - @t1 What to do, and __@t1b their limit__
  - @t2 Who the __@t2b related parties__ are
  - @t3 If we doubt that the company // can __@t3b stay in business__
- @bak ![boat-count] __@bak+0.3 They tell us__
  - @b1 The __@b1b mistakes__ that they find
  - @b2 __@b2b Weak controls__
  - @b3 Any sign of __@b3b* fraud__
```

So we find a new firm for Canada, [cou] and it audits those two areas for us. It's a component auditor. Even though it's another firm, [ti1] it's on our team for this audit. [dir] We direct the work, [sup] we supervise it, [rev] and we review it, like we do with our own staff. [res] So we're [res2] responsible for all of it. [two] And we talk [ti2] both ways. [tel] We tell them [t1] what to do, and [t1b] what limit to use. [t2] We tell them who Bear's [t2b] related parties are, [t3] and if we doubt that a company can [t3b] stay in business. [bak] They tell us about [b1] [b1b] the mistakes that they find, [b2] [b2b] weak controls, [b3] and [b3b] any sign of fraud.

## When it isn't on our team (refer)

```screen
# Sloth's auditor __@ti1 did its own audit__
[left 38]
image alarm-install 1:1 w=480
[right]
list plain
- @r1 It is __@r1b=yellow not on our team__
- @r2 It __@r2b signed its own report__ on Sloth
- @r3 We may __@r3b* refer to that report__ in ours
text @nam Then it is __@nam2* a referred-to auditor__
--- @con
# Four things to check __@ti2 before we refer to it__
list numbers
- @q1 An audit (GAAS or PCAOB) ;; __@q1b=yellow Not a review__
- @q2 A report that anybody can use ;; __@q2b Not restricted__
- @q3 The same accounting rules as the group's ;; __@q3b Or we check the adjustments__
- @q4 Independent, and competent ;; __@q4b* Like any firm that we use__
--- @cho
# Even then, it is __@ti3 our choice__
cards h=300
- @h1 ![audit] Put them __@h1b on our team__ ;; We direct and review their work, // and __@h1c* we answer for it__
- @h2 ![two-reports] Refer to __@h2b their report__ ;; They did their own audit, // and __@h2c* they answer for it__
--- @wrd
# Keep the __@ti4 two roles__ straight
table | Component auditor | Referred-to auditor
- @o1 Part of our team? | __@o1c* Yes__ | __@o1d=yellow No__
- @o2 Our role | __@o2c* Involved__ in its work | __@o2d* Refer__ to its report
- @o3 Who takes responsibility? | __@o3a* Group auditor__ | __@o3b* Each firm for its part__
```

Now, back to Sloth. Its auditor [r1] [r1b] isn't on our team. [ti1] It did its own audit of Sloth, [r2] and [r2b] it has signed its own report. Do we have to do all of that again? Not always. [r3] We may [r3b] refer to that report in ours. [nam] That's called making reference, and the other firm is [nam2] a referred-to auditor. [con] But we have to check four things [ti2] first. [q1] It has to be an audit, under GAAS or the PCAOB's standards. [q1b] A review isn't enough. [q2] The report [q2b] can't be restricted to just a few readers. [q3] Sloth should use the same accounting rules as the group. If it doesn't, [q3b] we have to check the adjustments that convert its numbers. [q4] And [q4b] like any firm that we use, it has to be independent and competent. [cho] Even then, we never have to do it. It's [ti3] our choice. [h1] We could ask them to join [h1b] our team instead, and then [h1c] we answer for their work. [h2] Or we refer to [h2b] their report, and [h2c] they answer for it. [wrd] So keep the [ti4] two roles straight. [o1] A component auditor is [o1c] on our engagement team, while a referred-to auditor is [o1d] not. [o2] With a component auditor, we are [o2c] involved in directing, supervising, and reviewing its work. With a referred-to auditor, we [o2d] refer to its own audit report. [o3] That decides who answers for the work: [o3a] the group auditor alone for a component auditor, or [o3b] each firm for its own part when making reference.

## What the report says (reports)

```screen
# If they are on our team, __@ti1 we say nothing__
[left 54]
doc Independent Auditor's Report ;; Bear Co.
- @a1 We have audited the financial // statements of Bear Co. and // its subsidiaries...
[right]
note @a2 Nothing about Sloth's auditor ;; We are responsible for __@a3* everything__
--- @b0
# If we refer to their report, __@ti4 we say so__
doc Independent Auditor's Report ;; Bear Co.
- @b0 We have audited the financial statements of Bear Co. and its subsidiaries...
- @b1 We __@b1b=line did not audit__ the financial statements of Sloth Security, // which are __@b2=line 10 percent of total assets and 12 percent of revenues__...
- @b3 ...and for Sloth Security, our opinion is // __@b3b=line based solely on the report of the other auditors__.
--- @cle
# It is __@ti2 still a clean opinion__
[left 38]
image two-reports 1:1 w=500
[right]
list plain
- @z1 We answer for __@z1b* our part__
- @z2 They answer for __@z2b* Sloth__
text @z3 AICPA: we name it __@z3b=yellow only if it agrees__, // and __@z3c its report is presented__ with ours
--- @onl
# It is the __@ti5 only way to divide__ responsibility
table Who helped us? | Who is responsible for that work?
- @y1 A component auditor | __@y1b We are__
- @y2 The client's internal auditors | __@y2b We are__
- @y3 A specialist | __@y3b We are__
- @y4 A referred-to auditor | __@y4b* That firm is__
```

So what does our report say? [a1] If Sloth's auditor is on our team, [ti1] we say nothing about it. [a2] Its work is part of ours, so we're responsible for [a3] everything. [b0] But if we refer to its report, [ti4] we have to say so. [b1] We say that we [b1b] didn't audit Sloth. We say [b2] how big it is, in percentages or in dollars, so a reader knows how much of the group we're not responsible for. [b3] And we say that for Sloth, our opinion is [b3b] based only on the other auditor's report. [cle] That doesn't mean something's wrong. It's [ti2] still a clean opinion. [z1] We answer for [z1b] our part, [z2] and they answer for [z2b] Sloth. [z3] Do we name them? Under the AICPA's rules, [z3b] only if they agree, and [z3c] their report is presented along with ours. [onl] And it's the [ti5] only way to divide the responsibility for an audit. [y1] For a component auditor's work, [y1b] it's all ours. [y2] The same goes for [y2b] internal auditors, [y3] and for [y3b] a specialist. [y4] Only a referred-to auditor [y4b] answers for its own part.

## Two public companies (public)

```screen
# PCAOB: for Newmont, EY __@ti1 divides the responsibility__
logo newmont
text @u1 "__@u1b=line We did not audit__ the financial statements // of Nevada Gold Mines LLC..."
text @u2 ...and for those amounts, EY's opinion // "__@u2b=line is based solely on the report of__ PricewaterhouseCoopers LLP"
list plain
- @u3 The mines are __@u3b 13% of assets__, and __@u3c* 16% of sales__
small @u1 Newmont, Form 10-K for 2025, auditor's report, February 19, 2026
--- @nmr
# Do we __@ti5 name the other firm__?
table When we refer to it | AICPA | PCAOB
- @e1 Say how big its part is | __@e1b Yes__ | @e1 Yes
- @e2 Name the firm | @e2 __@e2b=yellow Only if it agrees__, and // its report is presented, too | @u4 __@u4b* Yes__
--- @bk
# For Booking, __@ti2 one firm takes all of it__
logo booking
[left 54]
doc Form AP ;; Filed with the PCAOB
- @v1 Company | Booking Holdings
- @v2 Signed by | Deloitte, U.S.
- @v3 Took part | Deloitte, Netherlands
- (hl@v4) @v4 Its hours | 40% to less than 50%
small @v1 Booking Holdings, filed March 6, 2026
[right]
note @v5 The Dutch firm // worked under it ;; So the report // __@v5b* doesn't mention it__
--- @led
# Do we do enough to be __@ti3 the lead auditor__?
stack max=100 Panda Industries' assets
- @l2 gray 85 __@l2b 85%__ ;; Referred-to firms abroad
- @l1 green 15 __@l1b 15%__ ;; Us
- (mark) @l5 50 50% referred-to presumption
note @l3 Over 50% of assets or revenues referred ;; PCAOB presumes our part is __@l3b=yellow* not sufficient__ to serve as lead auditor
```

Public companies follow the PCAOB's rules, so let's go back to our two. For Newmont, {EY|E Y} [ti1] divided the responsibility. [u1] Its report says, [u1b] "We did not audit" the Nevada mines. [u2] For those, its opinion [u2b] "is based solely on the report of" PwC. [u3] It says how big they are, too: [u3b] 13% of assets, and [u3c] 16% of sales. [nmr] But why does it [ti5] name PwC? [e1] Both sets of rules have us say [e1b] how big the other firm's part is. [e2] Under the AICPA's, you'll remember, we name the firm [e2b] only if it agrees. [u4] The PCAOB makes the auditor [u4b] name it. [bk] For Booking, [ti2] one firm takes all of it. [v2] The American firm signed. [v3] The Dutch one [v5] worked under it, as a component auditor does, [v5b] so the report doesn't mention it. [v1] You can only see it in a form that the PCAOB makes the firm file, [v4] which shows its share of the hours. [led] And there's one more question for a public company. Are we doing enough to be [ti3] the lead auditor? That's the PCAOB's name for the firm that signs. [l2] Say that referred-to firms abroad audit [l2b] 85% of Panda Industries' assets, [l1] while we audit only [l1b] 15%. [l5] Under PCAOB rules, when referred-to auditors cover more than 50% of total assets or revenues, [l3] it's ordinarily presumed that our own participation is [l3b] not sufficient to serve as lead auditor. To sign, we'd have to do more of the work ourselves or supervise those firms instead of dividing responsibility.

## Who does the work, and who signs (recap)

```screen
# First ask: is it on our team?
recap
- @r1 :map-pin: Where to work | __@z1* Start with the risk__, not with the size
- @r2 :ruler: Each component | __@z2* A lower limit__ than the group's
- @r3 :users: Component auditor | On our team, and __@z3* not in the report__
- @r4 :file-text: Referred-to auditor | Not on our team: __@z4* say how big its part is__
- @r5 :shield-check: Either one | __@z5* Independent__ and competent
- @r6 :pen-line: Its name | AICPA: __@z6* only if it agrees__. PCAOB: __@z6b* yes__
```

So let's put it together. [r1] In a group audit, you decide where to work by [z1] starting with the risk. [r2] You give each component [z2] a lower limit, so that small mistakes can't add up to a big one. [r3] A component auditor is on your team, and [z3] the report doesn't mention it, because the work is your responsibility. [r4] A referred-to auditor isn't on your team, so you say [z4] how big its part is, and it answers for that part. [r5] Either one has to be [z5] independent and competent. [r6] And you name a referred-to auditor under the AICPA's rules [z6] only if it agrees, and its report is there, too. Under the PCAOB's, [z6b] you do.

## Where to go next (outro)

So whenever another firm does part of the work, ask who takes responsibility for it. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll plan one group audit from start to finish, and decide how much work each part of the group gets. [date] See you there.
