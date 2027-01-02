---
number: 6.3
title: The process on paper // and the process in the room
subtitle: Five differences, and what each one means
bear: aud
spoken: shine
---

## Nobody was lying (hook)

```screen
# __@rc Reconcile__ means to compare, and __@ex explain what differs__
[left 42]
image map-and-footprints 4:3 w=560
[right]
list plain
- @op On paper: how the work // is __@op2 supposed to go__
- @rl In the room: how people // __@rl2 really do it__
--- @ask
# We asked a clerk how __@pd an invoice gets paid__
[left 42]
image review-talk 1:1 w=500
[right]
big @sx __@sx2 The same six steps__ // as in the manual
text @ly __@ly2 Nobody was lying__
--- @img
# Then we __@wt watched__
[left 42]
image desk-differs-from-chart 1:1 w=500
[right]
big @five ((@five+0.2 Five)) of the six steps // were different
text @fine And one of those __@fine2* isn't a problem__
```

Every company [op] writes down how its work is [op2] supposed to go. Then the years go by, and [rl] people find [rl2] their own ways to do it. So you'll have to [rc] reconcile the two. That means that you compare the process on paper with the one that you can see, and [ex] explain every difference. [pause 0.8] [ask] We asked a clerk at Polar Inc. how [pd] an invoice gets paid. We got [sx] [sx2] the same six steps that are in the manual, in the same order. [ly] The clerk [ly2] wasn't lying. That's how it's supposed to work. [img] Then we pulled up a chair, and [wt] watched. [five] Five of the six steps were different. [fine] And one of those five [fine2] isn't really a problem. [title] In this video, we'll [room] find all five, and [sort] decide what each one means: which one [first] wastes time, which one [approval] leaves a hole, and which one [rest] just means that somebody should fix the manual.

## Two invoices to follow (how)

```screen
# A __@wk walkthrough__ follows something real
[left 42]
image magnifier 1:1 w=480
[right]
list numbers
- @f1 __@f1b Follow it__ from the beginning to the end
- @f2 At every stop, __@f2b ask__
- @f3 And then __@f3b* look__
--- @wh
# One invoice from __@pth* each path__
table Vendor | <What for | Amount
- @u Ursa Packaging | Shipping boxes | ((@u2 $14,600))
- @k Kodiak Freight | One delivery | ((@k2 $1,250))
note @ten Over $10,000 ;; A manager __@ten2 has to approve it__
--- @iq
# Asking alone is __@nev=yellow never enough__
[left 42]
image review-talk 1:1 w=460
[right]
list plain
- @i1 __@i1b Inquiry__: you ask
- @i2 __@i2b Observation__: you watch
- @i3 __@i3b Inspection__: you look at // the papers, the screens, and the approvals
```

This is a [wk] walkthrough. AUD showed you how one goes: [f1] you [f1b] follow something real from the beginning to the end, and [f2] at every stop you [f2b] ask, and [f3] then you [f3b] look. [wh] So which invoice do you pick? Polar treats big ones and small ones differently, so [pth] one isn't enough. [u] We'll take Ursa Packaging's, for [u2] $14,600. That one's big, [ten] so a manager has to [ten2] approve it. [k] And we'll take a little one from Kodiak Freight, for [k2] $1,250. [pause 0.8] [iq] And why look, if you've already asked? [i1] Because asking is only [i1b] inquiry, and people will tell you how it's supposed to go. [i2] When you watch them work, that's [i2b] observation. [i3] When you open the file, and check who approved it, that's [i3b] inspection. Inquiry alone is [nev] never enough.

## What the manual says (paper)

```screen
# The manual has __@six six steps__
svg h=250 w=1680
<path d="M335 176H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="188" font-weight="500">On paper</text>
<g data-at="m1" data-fx="fade"><text x="335" y="40" text-anchor="middle" font-weight="500">Vendors</text><text x="335" y="122" text-anchor="middle" class="sm">Purchasing</text><circle cx="335" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m2" data-fx="fade"><text x="576" y="40" text-anchor="middle" font-weight="500">Enter</text><text x="576" y="122" text-anchor="middle" class="sm">Keyed once</text><circle cx="576" cy="176" r="15" fill="var(--text)" /></g>
<circle cx="817" cy="176" r="15" fill="var(--road)" />
<circle cx="1058" cy="176" r="15" fill="var(--road)" />
<circle cx="1299" cy="176" r="15" fill="var(--road)" />
<circle cx="1540" cy="176" r="15" fill="var(--road)" />
--- @m3
# For now, the match __@self=yellow doesn't run by itself__
[left 42]
image invoice-keying-clerk 1:1 w=480
[right]
big @scr The __@scr2 match screen__ is in the system
text @opn But __@opn2 a clerk opens it__ for every invoice
text @agst And checks it against // __@agst2 the order and the goods__
--- @m4
# Every step has __@ev somebody who does it__
svg h=250 w=1680
<path d="M335 176H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="188" font-weight="500">On paper</text>
<g><text x="335" y="40" text-anchor="middle" font-weight="500">Vendors</text><text x="335" y="122" text-anchor="middle" class="sm">Purchasing</text><circle cx="335" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="576" y="40" text-anchor="middle" font-weight="500">Enter</text><text x="576" y="122" text-anchor="middle" class="sm">Keyed once</text><circle cx="576" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="817" y="40" text-anchor="middle" font-weight="500">Match</text><text x="817" y="122" text-anchor="middle" class="sm">Every invoice</text><circle cx="817" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m4" data-fx="fade"><text x="1058" y="40" text-anchor="middle" font-weight="500">Approve</text><text x="1058" y="122" text-anchor="middle" class="sm" hl="m4b">In the system</text><circle cx="1058" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m5" data-fx="fade"><text x="1299" y="40" text-anchor="middle" font-weight="500">Pay</text><text x="1299" y="122" text-anchor="middle" class="sm" hl="m5b">Signed checks</text><circle cx="1299" cy="176" r="15" fill="var(--text)" /></g>
<g data-at="m6" data-fx="fade"><text x="1540" y="40" text-anchor="middle" font-weight="500">Reconcile</text><text x="1540" y="122" text-anchor="middle" class="sm" hl="m6b">Every month</text><circle cx="1540" cy="176" r="15" fill="var(--text)" /></g>
text @nw Now let's __@nw2 go and watch__ it
```

First, [six] the manual. [m1] Purchasing adds the vendors, and it's the only one that can change them. [m2] A clerk in accounts payable keys in each invoice. [m3] Next, the match. We drew it in the system's lane, and [scr] that's where [scr2] the match screen is. But for now, it [self] doesn't run by itself. [opn] The clerk [opn2] opens it for every invoice, [agst] and checks it against [agst2] the order and the goods. [m4] If it's over $10,000, a manager approves it [m4b] in the system. [m5] The controller [m5b] signs the checks. [m6] And once a month, [m6b] somebody [ev] agrees the payables to the general ledger. [nw] Now let's [nw2] go and watch it.

## What we saw (room)

```screen
# The clerk types every invoice __@tw twice__
cards h=250
- @em ![envelope] __@em2 By email__
- @ss ![spreadsheet] __@ss2 Into a spreadsheet__
- @sy ![monitor] __@sy2=yellow Into the system, too__
--- @s3
# Only the invoices __@ov=yellow over $5,000__ are matched
table Vendor | Amount | <Is it matched?
- @ur Ursa Packaging | $14,600 | <__@ur2 Yes__, and everything agrees
- @ko Kodiak Freight | $1,250 | <__@ko2=yellow No__, nobody opens the screen
--- @s4
# The approval comes __@by=yellow by email__
[left 42]
image letter 1:1 w=480
[right]
big @away The manager __@away2 is away__
big @okp __@okp2=line "OK to pay"__
text @rel And __@rel2 the clerk__ releases the invoice
--- @s5
# Nobody signs the checks, because there __@no=yellow are no checks__
[left 42]
image bank 1:1 w=480
[right]
big @mar They stopped in ((@mar+0.3 March))
list plain
- @bt Now Polar Inc. pays __@bt2 by bank transfer__
- @tr The __@tr2 treasurer__ approves each batch // on the bank's website
--- @s1
# Who adds a new vendor?
[left 42]
image clerk-private-list 1:1 w=480
[right]
big @quo __@quo2 "I add them__, // when Purchasing's busy"
text @sup The manual says // __@sup+0.4 only Purchasing__ can
--- @s6
# Five steps are different, and __@s6b* one is the same__
svg h=520 w=1680
<path d="M335 176H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="188" font-weight="500">On paper</text>
<g><text x="335" y="40" text-anchor="middle" font-weight="500">Vendors</text><text x="335" y="122" text-anchor="middle" class="sm">Purchasing</text><circle cx="335" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="576" y="40" text-anchor="middle" font-weight="500">Enter</text><text x="576" y="122" text-anchor="middle" class="sm">Keyed once</text><circle cx="576" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="817" y="40" text-anchor="middle" font-weight="500">Match</text><text x="817" y="122" text-anchor="middle" class="sm">Every invoice</text><circle cx="817" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="1058" y="40" text-anchor="middle" font-weight="500">Approve</text><text x="1058" y="122" text-anchor="middle" class="sm">In the system</text><circle cx="1058" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="1299" y="40" text-anchor="middle" font-weight="500">Pay</text><text x="1299" y="122" text-anchor="middle" class="sm">Signed checks</text><circle cx="1299" cy="176" r="15" fill="var(--text)" /></g>
<g><text x="1540" y="40" text-anchor="middle" font-weight="500">Reconcile</text><text x="1540" y="122" text-anchor="middle" class="sm">Every month</text><circle cx="1540" cy="176" r="15" fill="var(--text)" /></g>
<path d="M335 430H1540" stroke="var(--road)" stroke-width="8" />
<text x="0" y="442" font-weight="500">In the room</text>
<g><path d="M335 210V396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="335" cy="430" r="15" fill="var(--text)" /><text x="335" y="498" text-anchor="middle" class="sm">Clerks too</text></g>
<g><path d="M576 210V396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="576" cy="430" r="15" fill="var(--text)" /><text x="576" y="498" text-anchor="middle" class="sm">Keyed twice</text></g>
<g><path d="M817 210V396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="817" cy="430" r="15" fill="var(--text)" /><text x="817" y="498" text-anchor="middle" class="sm">Over $5,000</text></g>
<g><path d="M1058 210V396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="1058" cy="430" r="15" fill="var(--text)" /><text x="1058" y="498" text-anchor="middle" class="sm">By email</text></g>
<g><path d="M1299 210V396" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><circle cx="1299" cy="430" r="15" fill="var(--text)" /><text x="1299" y="498" text-anchor="middle" class="sm">Bank transfer</text></g>
<g><path d="M1540 210V396" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1540" cy="430" r="15" fill="var(--green)" /><text x="1540" y="498" text-anchor="middle" class="sm" hl="s6c">Every month</text></g>
--- @rt
# Write each step in __@rtb a reconciliation table__
table The step: enter the invoice |
- @j1 The manual says | <__@j1b Keyed once__
- @j2 You saw | <__@j2b Keyed twice__
- @j3 Your proof | <__@j3b The spreadsheet__
- @j4 The cause | <__@j4b=yellow Ask, don't guess__
- @j5 Then | <__@j5b The risk__, __@j5c its name__, __@j5d who fixes it__
```

Both invoices [em] come in [em2] by email. The clerk types each one [ss] into [ss2] a spreadsheet, and then types it [sy] [tw] again [sy2] into the system. [s3] [ur] For Ursa's, the clerk opens the match screen, and [ur2] everything agrees. [ko] For Kodiak's, [ko2] nobody opens it. The clerks only match the ones [ov] over $5,000. [s4] Ursa's needs the manager, [away] but the manager's [away2] away. [by] An email comes back, [okp] [okp2] "{OK|okay} to pay", and [rel] [rel2] the clerk releases the invoice. [s5] When do we get to watch the checks being signed? [no] We don't. Polar stopped writing checks in [mar] March. [bt] Now it pays [bt2] by bank transfer, and [tr] [tr2] the treasurer approves each batch on the bank's website. [s1] And when we ask about new vendors, [sup] the clerk says, [quo] [quo2] "I add them, when Purchasing's busy." [s6] So [s6b] only the last step is [s6c] what it says on paper. Write that down too, even though it agrees. [pause 0.8] [rt] It all goes into [rtb] a reconciliation table, with a row for each step. Take the typing. [j1] The manual says that it's [j1b] keyed once. [j2] You saw it [j2b] keyed twice, [j3] and your proof is [j3b] the spreadsheet. [j4] Then comes the cause, and for that [j4b] you have to ask. Don't guess. [j5] And then you write down [j5b] the risk, [j5c] what you call it, and [j5d] who'll fix it.

## Two questions (sort)

```screen
# __@tq Two questions__ sort them out
stairs
- @q1 Does it touch // a control? | @n1 No > __@n1b Inefficiency__
- @q2 Would the control // in the manual work? | @n3 No > __@n3b Control gap__
- @n2 (end) __@n2b Deviation__
--- @n4
# And sometimes __@n4b only the manual is wrong__
[left 42]
image dusty-files 1:1 w=480
[right]
list plain
- (v@ok1) The process changed for __@ok1b a good reason__
- (v@ok2) The risk is __@ok2b still covered__
big @du A __@du+0.5* documentation update__
--- @two
# A control gap is __@dsg design__, and a deviation is __@opr operation__
buckets h=210
- @gg ![open-gate] __@gg+0.4 Control gap__
  - @gg1 There is __@gg2=yellow nothing to follow__, // or it couldn't work
- @dv ![closed-door] __@dv+0.4 Deviation__
  - @dv1 There is a good control, // and __@dv2=yellow people went around it__
```

So what do you call each of these five? [tq] Two questions sort them out. [q1] First, does it touch a control? [n1] If it doesn't, and it only wastes time, it's [n1b] an inefficiency. If it does, ask [q2] the second question. Would the control in the manual work, if people followed it? [n2] If it would, but they don't, [n2b] that's a deviation. [n3] If there isn't a control there, or it couldn't work even if everybody followed it, that's [n3b] a control gap. [n4] And sometimes the process changed for [ok1] [ok1b] a good reason, and the risk is [ok2] [ok2b] still covered. Then it's only [n4b] the manual that's wrong. [pause 0.8] [du] That one's called a documentation update. [two] And keep the two problems apart. [gg] A control gap is a problem with [dsg] the design. [gg1] People had [gg2] nothing to follow. [dv] A deviation is a problem with [opr] the operation. [dv1] The control was fine, and [dv2] people went around it.

## The spreadsheet and the match (first)

```screen
# The spreadsheet costs __@b4 $36,000 a year__
[left 38]
image spreadsheet 1:1 w=420
[right]
table The typing |
- @b1 Each invoice | ((@b1b 3 minutes))
- @b2 Invoices a month | ((@b2b 1,500))
- (total) @b3 Hours a month | ((@b3b 75))
small @rate 75 hours × 12 months × $40 an hour
--- @who
# It isn't a control, so __@stp Polar Inc. should stop__
[left 38]
image spreadsheet 1:1 w=420
[right]
list
- (x@rd) Only __@rd2=yellow the clerk__ reads it
- (x@b5) The system __@b52=yellow already has__ the same list
big @in __@in+0.2* An inefficiency__
--- @skip
# The match __@real is a real control__
[left 42]
image closed-door 1:1 w=480
[right]
list
- (v@wk) It __@wk2 would work__
- (x@pp) People __@pp2=yellow aren't doing it__
big @dev __@dev+0.2* A deviation__, // so ask __@oft how often__
--- @cnt
# Four out of five invoices were __@c1n=yellow never matched__
stack @c1 max=1500 By count, in October
- @c1+0.4 green 1200 ((@c1b 80% not matched))
- @c1+0.8 gray 300 Matched
stack @c2 max=7.8 By value, $7.8 million
- @c2+0.4 green 1.8 ((@c2b 23% not matched))
- @c2+0.8 gray 6 Matched
--- @c3
# So a small bill could go __@c3b=yellow right through__
[left 42]
image careless 1:1 w=480
[right]
big @nev Even for something // that __@nev2=yellow never came__
list plain
- @y1 The clerks got __@y1b busy__
- @y2 Their manager __@y2b said it was OK__
- @y3 Nobody __@y3b=yellow looked at the risk__
```

Take the spreadsheet first. [b1] It's [b1b] 3 minutes for each invoice, [b2] [b2b] 1,500 times a month. [b3] That's [b3b] 75 hours a month, [rate] or [b4] $36,000 a year. [who] And who reads it? [rd] Only [rd2] the clerk. [b5] The system [b52] already has a report with the same list. It isn't a control, so [in] it's an inefficiency, and Polar should [stp] just stop.

[skip] The match is different. That's [real] a real control, and [wk] it [wk2] would work. [pp] People just [pp2] aren't doing it. So [dev] that's a deviation, and the next thing to ask is [oft] how often. [cnt] [c1] In October, [c1b] 80 percent of the invoices were [c1n] never matched. [c2] They're the small ones, so it's only [c2b] 23 percent of the money. [c3] But a bill for something that [nev] [nev2] never came could go [c3b] right through, if it's small enough. Why did it happen? [y1] The clerks got [y1b] busy, and [y2] their manager [y2b] said it was {OK|okay}. [y3] Nobody ever [y3b] looked at the risk.

## The approval, twice (approval)

```screen
# Who approved the __@o1 120__ big invoices?
svg h=590 w=1680
<g data-at="d1" data-fx="fade"><many name="file-text" count="120" across="20" x="0" y="0" size="52" step="82" green="42" data-at="d2" /></g>
<g data-at="o2" data-fx="fade"><text x="0" y="560" font-weight="500" ring="o2+0.3">42 released by a clerk</text></g>
--- @pv
# The manager may have said yes, but __@pv2=yellow you can't prove it__
[left 42]
image letter 1:1 w=480
[right]
list plain
- (v@o3) The manual: approve it __@o3b in the system__
- (x@em) In the room: __@em2=yellow an email__
big @dv __@dv+0.2* A deviation__
--- @o4
# Next time, there might not be __@o5=yellow any email__
[left 42]
image open-gate 4:3 w=560
[right]
big @ov The system lets a clerk // __@ov2=yellow override the block__
big @gp __@gp+0.2* A control gap__
--- @both
# One difference __@bt* can be both__
table The approval by email | <What it is | <What to do
- Clerks can release it | <__@bt2 Control gap__ | <__@h1b Take away the override__
- The manager uses email | <__@bt3 Deviation__ | <__@h2b Approve from a phone__
```

Now, that email. The manager did say yes. So is it a problem? [d1] In October, there were [o1] 120 invoices over $10,000. [d2] For [o2] 42 of them, the system says that a clerk approved it. [pv] The manager may have said yes to all 42, but [pv2] you can't prove that from the system. [o3] The manual says to approve it [o3b] there, [em] [em2] so [dv] that's a deviation. [o4] But why could the clerk release it at all? [ov] Because the system lets a clerk [ov2] override the block. [gp] That's a control gap, because next time, [o5] there might not be any email. [both] So one difference [bt2] can [bt] [bt3] be both. [h1b] Take away the override, and let the manager [h2b] approve from a phone.

## The vendors and the checks (rest)

```screen
# Clerks made __@v2b 11__ of the __@v1b 38__ changes to the vendor file
svg h=430 w=1680
<g data-at="v1" data-fx="fade"><many name="store" count="38" across="19" x="0" y="0" size="52" step="86" green="11" data-at="v2" /></g>
<g data-at="v2" data-fx="fade"><text x="0" y="260" font-weight="500">11 by a clerk</text></g>
<g data-at="v3" data-fx="fade"><text x="0" y="372" font-weight="500" ring="v3+0.4">2 of those changed a bank account</text></g>
--- @lk
# The manual says that clerks __@lk2 can only look__
[left 42]
image keys 1:1 w=480
[right]
list
- (x@ns) The system was __@ns2=yellow never set up__ that way
- (x@nf) So there was __@nf2=yellow nothing to follow__
big @cg __@cg+0.2* A control gap__, not a deviation
--- @v5
# Why does it matter? __@sp The same person__ can do both
cards h=260 join=+
- @a1 ![bank] __@a1b Change the bank account__
- @a2 ![moves-cash] __@a2b Release the invoice__
--- @v4
# Call those two vendors __@nw now__
[left 42]
image phonecall 1:1 w=500
[right]
big @wr Don't wait // for the report
text @nm Use a number that // __@nm2* you looked up yourself__
--- @chk
# The checks are gone, and __@gn so is their control__
table  | <Who approves the money
- @z1 In the manual | <__@z1b The controller__ signs each check
- @z2 Now | <__@z2b The treasurer__ approves each batch, // after somebody else sends it in
text @cv The same risk __@cv2* is still covered__, so only the manual is out of date
--- @z3
# But the new control still __@ntt=yellow needs a test__
[left 42]
image bank 1:1 w=480
[right]
list numbers
- @y1 __@y1b Test__ the treasurer's approval
- @y2 __@y2b Agree__ the bank's total // to the system's
```

[v1] Next, the vendors. In October, there were [v1b] 38 changes to the vendor file. [v2] Clerks made [v2b] 11 of them, [v3] and two of those changed a bank account. [lk] The manual says that clerks [lk2] can only look. But [ns] nobody ever [ns2] set the system up that way. So [nf] there was never a control for anybody [nf2] to follow, and [cg] that makes it a control gap, not a deviation. [v5] [sp] The same person can [a1] [a1b] change where the money goes, and then [a2] [a2b] release the invoice. [v4] And [wr] don't wait for the report. Call those two vendors [nw] now, [nm] at a number that [nm2] you looked up yourself.

[chk] And the checks? There [gn] aren't any, [z1] so [z1b] the controller doesn't sign them. [z2] But [z2b] the treasurer has to approve every batch at the bank, after somebody else sends it in. [cv] That [cv2] covers the same risk, so it's only the manual that's out of date. [z3] But [y1] nobody's ever [y1b] tested [ntt] the new control, and [y2] nobody [y2b] compares the bank's total with the system's. Polar still has to do both.

## All five together (all)

```screen
# Five differences, and __@fn four names__ for them
table The step | <What it's called
- @k1 The vendors | <__@k1b Control gap__
- @k2 The spreadsheet | <__@k2b Inefficiency__
- @k3 The match | <__@k3b Deviation__
- @k4 The approval | <__@k4b Deviation__, and a __@k4c control gap__
- @k5 The checks | <__@k5b Documentation update__
- @k6 The ledger | <__@k6b* The same as the manual__
```

So [fn] here they all are. [k1] The vendors are [k1b] a control gap. [k2] The spreadsheet is [k2b] an inefficiency. [k3] The match is [k3b] a deviation. [k4] The approval is both [k4b] a deviation and [k4c] a gap. [k5] The checks are [k5b] a documentation update. [k6] And the last step is [k6b] the same.

## Three more, from purchasing (try)

```screen
# Three more differences, from __@pu purchasing__
cards h=250
- @t1 ![stamp] __@t1b Not approved__ ;; A $24,000 order
- @t2 ![scissors] __@t2b Split up__ ;; One big order
- @t3 ![clerk] __@t3b On paper__ ;; Only in the manual
text @sw So what is __@sw+0.4 each one called__?
--- @done
# What is each one __@cl called__?
table What we found | <What it's called
- @a1 No approval on a $24,000 order | <__@a1b Deviation__ ;; __@a1c Not followed__
- @a2 Nobody looks for split orders | <__@a2b Control gap__ ;; __@a2c No control__
- @a3 Requests aren't on paper now | <__@a3b Documentation update__
```

Here are three more, from Polar's [pu] purchasing. [t1] A buyer sent out a [t1b] $24,000 order while the manager was on leave, and orders that big need the manager's approval. [t2] A buyer could [t2b] split one big order into small ones, so nobody has to approve it, and nobody's looking for that. [t3] And the manual still says that requests are [t3b] on paper, but they're approved in the system now, and that works better. [sw] So what's each one called? [pause 1.5] [done] [a1] The first [cl] one's [a1b] a deviation. The rule is good, and [a1c] it wasn't followed. [a2] The second one's [a2b] a control gap, because there's [a2c] no control there at all. [a3] And the third one's only [a3b] a documentation update.

## What a walkthrough can't tell you (recap)

```screen
# What do you __@wd do__ with each one?
recap
- @r1 :trash-2: Inefficiency | __@r1b* Drop it__, or automate it
- @r2 :undo-2: Deviation | Ask why, and __@r2b* how often__
- @r3 :hammer: Control gap | __@r3b* Build a control__
- @r4 :file-text: Documentation update | Fix the manual, __@r4b* test the new control__
--- @r5
# One good invoice says nothing about __@oth=yellow the other 17,999__
[left 42]
image sample-selection-jar 1:1 w=480
[right]
big A walkthrough shows // __@one one invoice__
big @r6 To learn about the year, // you __@r62* test a sample__
```

So here's what to [wd] do with each one. [r1] [r1b] Drop an inefficiency, or let the system do it. [r2] For a deviation, ask why, and [r2b] how often. [r3] For a gap, [r3b] build a control. [r4] And for an old manual, write it again, and [r4b] test what's new. [r5] And remember what a walkthrough can't tell you. If [one] one invoice goes through perfectly, that says nothing about [oth] the other 17,999 that year. [r6] You'd have to [r62] test a sample.

## Where to go next (outro)

[links] So sit down beside somebody, and watch. [next] And how should Polar fix the typing and the matching? In the next video, it could buy a robot, change a setting, or pay somebody else to do it. We'll work out what each one costs.
