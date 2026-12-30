---
number: 12.9
title: How an LLC is taxed
subtitle: A state creates it, and tax law sorts it
bear: flag
voice: Rob
spoken: shine
links: Limited Liability Company: the chapter, its practice questions, and a simulation
---

## A business with no tax return of its own (hook)

```screen
# A state __@ti1 creates an LLC__
[left 38]
image statehouse 1:1 w=500
[right]
big @a1 Limited liability company
list plain
- @a2 Its owners are called __@a2b members__
- @a3 They generally // __@a3b* do not owe its debts__
--- @four
# An LLC is taxed as __@ti2 one of these__
cards h=250
- @k1 ![owner] Part of // __@k1+0.4 its owner__
- @k2 ![partners] __@k2+0.4 A partnership__
- @k3 ![shareholders] An // __@k3+0.6 S corporation__
- @k4 ![office] A // __@k4+0.6 C corporation__
text @a4 There is __@a4b=yellow* no federal income tax return__ // that is just for LLCs
--- @ch
# __@ti3 Chrysler__ was an LLC in 2013
logo chrysler
stack @c1 max=100 The owners of Chrysler Group LLC
- @c2 green 58.5 __@c2b 58.5%__ ;; Fiat
- @c3 gray 41.5 __@c3b 41.5%__ ;; A trust for retired // workers' health care
text @c4 Two owners, so it was __@c4b* taxed as a partnership__
small Chrysler Group LLC, Form 10-K for 2013
--- @sub
# Its smaller companies __@ti4 had one owner__
logo chrysler
[left 38]
image car 1:1 w=460
[right]
big @s2 Chrysler Group LLC // __@s2b held 100%__ of each
list plain
- @s1 Nearly all were __@s1b LLCs, too__
- @s3 For federal tax, they were "__@s3b=line disregarded__"
text @s4 One carmaker, and // __@s4b* two of the four answers__
small Chrysler Group LLC, Form 10-K for 2013
```

[a1] A limited liability company, or LLC, is a business that [ti1] a state creates. [a2] Its owners are called [a2b] members, [a3] and they generally [a3b] don't owe its debts. [four] But [a4] there's [a4b] no federal income tax return that's just for LLCs. So [ti2] tax law treats each one as something that it already knows: [k1] part of its owner, [k2] a partnership, [k3] an S corporation, [k4] or a C corporation. And that decides who files, and who pays. [ch] Look at [ti3] Chrysler. In 2013, it was an LLC, [c1] with two owners. [c2] Fiat had [c2b] 58.5%, [c3] and a trust for retired workers' health care had [c3b] 41.5%. [c4] Two owners, so it was [c4b] taxed as a partnership. [sub] Below it were smaller U.S. companies that [ti4] had one owner. [s2] Chrysler [s2b] held 100% of each. [s1] Nearly all of those were [s1b] LLCs, too, [s3] so for federal tax, they were [s3b] disregarded, like parts of Chrysler. [s4] So one carmaker had [s4b] two of the four answers. [title] In this video, we'll [sort] sort an LLC with two questions. Then we'll follow a small one with [one] one owner, with [two] two, and after [elect] an election. We'll see [limits] who can't choose, and for how long, and [back] why it costs so much to go back. And at the end, we'll see [owners] what changes for the owners, and [same] what stays the same.

## Two questions sort them all (sort)

```screen
# Tax law asks an LLC __@ti1 two questions__
[left 38]
image sorter 1:1 w=500
[right]
list numbers
- @q01 Did it __@q01b choose__ how to be taxed?
- @q02 If not, __@q02b how many owners__ does it have?
text @q03 Filing nothing __@q03b* is an answer, too__
--- @st
# No form? Then __@ti2 count the members__
stairs
- @q1 Does it keep // the default? | @q1n No > A corporation
- @q2 Two or more // members? | @q2n No > Disregarded
- @q3 (end) A partnership
small For an LLC formed in the United States
```

Tax law asks an LLC [ti1] two questions. [q01] Did it [q01b] choose how it wants to be taxed? [q02] And if not, [q02b] how many owners does it have? [q03] If it files nothing, [q03b] that's an answer, too. It's called the default. [st] So go down the steps. [q1] First, does this LLC keep the default? [q1n] If it doesn't, it has filed a form, and it's taxed as a corporation. [q2] If it does, [ti2] count the members. Are there two or more? [q2n] If there's only one, the LLC is disregarded. [q3] And if there are two or more, it's a partnership.

## One member: the return looks through it (one)

```screen
# Laura opens __@ti1 a go-kart track__
[left 38]
image laura 1:1 w=500 | @n0 Laura
[right]
big @o1 Grizzly Karts LLC
list plain
- @o2 Laura is __@o2b the only member__
- @o3 She files __@o3b no election__
text @o4 So it is __@o4b* a disregarded entity__
--- @lk
# The profit goes __@ti2 straight to her return__
svg h=540
<g data-at="lk"><picture name="kart-track" x="210" y="350" width="340" height="300" /><text x="210" y="420" text-anchor="middle" font-weight="500">Grizzly Karts LLC</text></g><text class="ax" x="210" y="470" text-anchor="middle" data-at="k1" hl="k1b">No income tax return</text>
<road y="210" from="410" to="820" class="green" data-at="k2" />
<text x="615" y="160" text-anchor="middle" font-weight="500" data-at="k2" ring="k2b">$80,000</text>
<g data-at="lk"><picture name="laura" x="980" y="350" width="300" height="300" /><text x="1155" y="195" font-weight="500">Laura</text></g><text class="ax" x="1155" y="245" data-at="k3" hl="k3b">Form 1040, Schedule C</text>
text @k4 She owes __@k4b* self-employment tax__ on it, too
--- @who
# Who is __@ti3 the LLC's one owner__?
table The only member is | The profit goes on
- @w1 A person with a business | __@w1b Schedule C__ of their return
- @w2 A person with a rental, or a farm | __@w2b Schedule E, or Schedule F__
- @w3 A corporation | __@w3b* The corporation's Form 1120__
--- @ign
# The LLC is __@ti4 not ignored__ for everything
buckets h=230
- @g1 ![tax-return] For income tax
  - @g1 It is as if // __@g1b=yellow it were not there__
- @g2 ![wall] For other things
  - @g2 State law still __@g2b* protects Laura__
  - @g3 It handles payroll taxes // __@g3b under its own name__
```

This is [n0] Laura. She opens [ti1] a go-kart track, [o1] and she calls it Grizzly Karts LLC. [o2] She's [o2b] the only member, [o3] and she files [o3b] no election. [o4] So her LLC is [o4b] a disregarded entity. [lk] For income tax, the return looks right through it. [k1] The LLC files [k1b] no income tax return at all. [k2] In 2025, it makes a profit of [k2b] $80,000, [k3] and that goes [ti2] straight to Laura's Form 1040, [k3b] on Schedule C. [k4] She owes income tax on it, and [k4b] self-employment tax, just as if there were no LLC. [who] But it depends on [ti3] who the one owner is. [w1] A person with a business uses [w1b] Schedule C. [w2] With a rental, it's [w2b] Schedule E, and with a farm, it's Schedule F. [w3] And if the only member is a corporation, the profit goes on [w3b] that corporation's own return, as if the LLC were one of its divisions. [ign] Even then, the LLC is [ti4] not ignored for everything. [g1] For income tax, it's as if [g1b] it weren't there. [g2] But state law still [g2b] protects Laura. [g3] And if it has employees, it handles payroll taxes [g3b] under its own name.

## A second member comes in (two)

```screen
# On July 1, 2026, __@ti1 Stan joins__
[left 38]
image stan 1:1 w=500 | @n1 Stan
[right]
big @j1 He gets __@j1b 40%__
list plain
- @j2 Now the LLC has __@j2b two members__
- @j3 So it is __@j3b* a partnership__, // from that same day
- @j4 They file __@j4b no form__ to change it
--- @yr
# One year, and __@ti2 two answers__
timeline pad=0 0..12
- @yr year gray 0..12 2026
- @y3 6 ^ w=300 __@y3b July 1__ ;; Stan joins
- @y1 span gray 0..6 On Laura's Schedule C
- @y2 span green 6..12 On a Form 1065
--- @k
# Now the profit goes to __@ti3 two returns__
svg h=640
<g data-at="k"><picture name="kart-track" x="210" y="410" width="340" height="300" /><text x="210" y="480" text-anchor="middle" font-weight="500">Grizzly Karts LLC</text></g><text class="ax" x="210" y="530" text-anchor="middle" data-at="m1" hl="m1b">Files Form 1065</text>
<road curve="410 260 570 260 680 140 950 140" class="green" data-at="m2" />
<road curve="410 320 570 320 680 480 950 480" class="green" data-at="m3" />
<g data-at="k"><picture name="laura" x="1080" y="260" width="230" height="250" /><text x="1230" y="134" font-weight="500">Laura</text></g><text class="ax" x="1230" y="184" data-at="m2" hl="m2b">60%, on a K-1</text>
<g data-at="k"><picture name="stan" x="1080" y="600" width="230" height="250" /><text x="1230" y="474" font-weight="500">Stan</text></g><text class="ax" x="1230" y="524" data-at="m3" hl="m3b">40%, on a K-1</text>
--- @how
# He can __@ti4 pay the LLC__
stack @h1 max=250 The business: $250,000
- @h1 gray 150 __@h1b $150,000__ ;; What it was worth before
- @h2 green 100 __@h2b $100,000__ ;; The cash that Stan puts in
text @h3 He owns 40% of it, and // __@h3b* nobody has a gain__
--- @pay
# Or he can __@ti5 pay Laura__
[left 38]
image handover 1:1 w=480
[right]
big @h4 $60,000, __@h4b straight to Laura__
list plain
- @h5 He gets 40% of // __@h5b what she already has__
- @h6 So she has __@h6b=yellow* sold something__
--- @gn
# So what did __@ti6 Laura sell__?
[left 38]
image kart-track 1:1 w=460
[right]
table She sold 40% of each asset | Amount
- @g5 What Stan paid | __@g5b $60,000__
- @g6 40% of her $50,000 basis | __@g6b (20,000)__
- (total) @g7 Her taxable gain | ((@g7b $40,000))
```

In 2026, [n1] [ti1] Stan joins, on July 1, [j1] and gets [j1b] 40%. [j2] Now there are [j2b] two members. [j3] So the LLC is [j3b] a partnership, from that same day. [j4] And they file [j4b] no form to change it. It happens by itself. [yr] So 2026 has [ti2] two answers. [y1] The first half of the year is on Laura's own return, [y3] [y3b] and from July 1, [y2] the rest goes on a Form 1065. [k] [m1] Now the LLC [m1b] does file a return, a Form 1065, but it doesn't pay the income tax. [m2] 60% of the profit goes to [ti3] Laura's return, [m2b] on a K-1, [m3] and 40% goes to Stan's, [m3b] on another one. [how] It also matters how Stan comes in. [h1] Say that the business is worth [h1b] $150,000. He can [ti4] pay the LLC. [h2] He puts in [h2b] $100,000, and that makes 250,000. [h3] He owns 40% of that, and [h3b] nobody has a gain. [pay] Or he can [ti5] pay Laura. [h4] He gives her $60,000, and it goes [h4b] straight to her. [h5] For that, he gets 40% of [h5b] what she already has. [h6] And then she's [h6b] sold something. [gn] What did [ti6] Laura sell? In tax law, 40% of each thing in the business. [g5] Stan paid [g5b] $60,000. [g6] Her basis in everything was 50,000, and 40% of that is [g6b] $20,000. [g7] So she has [g7b] $40,000 of gain. He gets 40% both ways, and only one is taxed.

## An LLC can choose to be a corporation (elect)

```screen
# There are __@ti1 two forms__ to choose with
buckets h=230
- @f1 ![form] __@f1b Form 8832__
  - @f2 The LLC is taxed as // __@f2b* a C corporation__
- @f3 ![stamp] __@f3b Form 2553__
  - @f4 The LLC is taxed as // __@f4b* an S corporation__
  - @f5 It needs __@f5b no Form 8832__
text @f6 For the state, it is __@f6b* still an LLC__
--- @c
# As a C corporation, it __@ti2=yellow pays its own tax__
svg h=640
<g data-at="c"><picture name="kart-track" x="210" y="410" width="340" height="300" /><text x="210" y="480" text-anchor="middle" font-weight="500">Grizzly Karts LLC</text></g><text class="ax" x="210" y="530" text-anchor="middle" data-at="p1" hl="p1b=yellow">Form 1120, 21% tax</text>
<road curve="410 260 570 260 680 140 950 140" class="gray" data-at="p2" />
<road curve="410 320 570 320 680 480 950 480" class="gray" data-at="p2" />
<g data-at="c"><picture name="laura" x="1080" y="260" width="230" height="250" /><text x="1230" y="134" font-weight="500">Laura</text></g><text class="ax" x="1230" y="184" data-at="p2" hl="p3b=yellow">Taxed on dividends</text>
<g data-at="c"><picture name="stan" x="1080" y="600" width="230" height="250" /><text x="1230" y="474" font-weight="500">Stan</text></g><text class="ax" x="1230" y="524" data-at="p2" hl="p3b+0.4=yellow">Taxed on dividends</text>
--- @s
# As an S corporation, it __@ti3 generally does not__
svg h=640
<g data-at="s"><picture name="kart-track" x="210" y="410" width="340" height="300" /><text x="210" y="480" text-anchor="middle" font-weight="500">Grizzly Karts LLC</text></g><text class="ax" x="210" y="530" text-anchor="middle" data-at="r1" hl="r1b">Files Form 1120-S</text>
<road curve="410 260 570 260 680 140 950 140" class="green" data-at="r2" />
<road curve="410 320 570 320 680 480 950 480" class="green" data-at="r2" />
<g data-at="s"><picture name="laura" x="1080" y="260" width="230" height="250" /><text x="1230" y="134" font-weight="500">Laura</text></g><text class="ax" x="1230" y="184" data-at="r2" hl="r2b">60%, on a K-1</text>
<g data-at="s"><picture name="stan" x="1080" y="600" width="230" height="250" /><text x="1230" y="474" font-weight="500">Stan</text></g><text class="ax" x="1230" y="524" data-at="r2" hl="r2b+0.4">40%, on a K-1</text>
--- @ct
# Now the count __@ti4=yellow does not matter__
[left 38]
image signpost 1:1 w=460
[right]
big @t1 Say Stan leaves the LLC
list plain
- @t2 With the default, it would be // __@t2b disregarded__ again
- @t3 After an election, it is // __@t3b* still a corporation__
```

An LLC doesn't have to keep the default. It can choose, and there are [ti1] two forms for that. [f1] [f1b] With Form 8832, [f2] it's taxed as [f2b] a C corporation. [f3] [f3b] With Form 2553, [f4] it's taxed as [f4b] an S corporation. [f5] That one does both jobs, so there's [f5b] no need for the other form. [f6] For the state, it's [f6b] still an LLC. Only the tax changes. [c] As a C corporation, [p1] it files [p1b] a Form 1120, and [ti2] pays its own tax, at 21%. [p2] And when it pays dividends, Laura and Stan [p3b] are taxed on them, too. So that profit is taxed twice. [s] As an S corporation, it generally [ti3] doesn't pay income tax. [r1] It files [r1b] a Form 1120-S, [r2] and the profit goes to Laura and Stan [r2b] on K-1s. [ct] And after an election, the number of members [ti4] doesn't matter. [t1] Say that Stan leaves. [t2] With the default, the LLC would go back to being [t2b] disregarded. [t3] But once it's chosen to be a corporation, it's [t3b] still a corporation, with one member or with ten.

## Who cannot choose, and for how long (limits)

```screen
# To be an S corporation, check __@ti1 the members__
table If this is one of the members | S corporation?
- @x1 A U.S. citizen, or a resident | __@x1b Yes__
- @xn A nonresident alien | __@xnb=yellow No__
- @x2 A corporation | __@x2b=yellow No__
- @x3 A partnership, or an LLC taxed as one | __@x3b=yellow No__
--- @ag
# Then check __@ti2 the agreement__
[left 38]
image contract 1:1 w=460
[right]
table What the agreement says | S corporation?
- @x4 One member is paid first | __@x4b=yellow No__
- @x5 Only one member votes | __@x5b Yes__
text @x6 If it breaks a rule later, // the LLC becomes __@x6b=yellow* a C corporation__
--- @sx
# After a change, it waits __@ti3 60 months__
timeline pad=0 2026.6..2033
- @z1 2027 w=360 __@z1b January 1, 2027__ ;; The election starts
- @z2 span gray 2027..2032 __@z2b* 60 months__
- @z3 2032 w=360 __@z3b January 1, 2032__ ;; A new choice can start
text @z4 An election from the LLC's very first day // __@z4b does not start the 60 months__
```

But not every LLC can be an S corporation. First, look at [ti1] the members, because they have to pass the same tests as shareholders. [x1] A U.S. citizen or resident? [x1b] Yes. [xn] A nonresident alien? [xnb] No. [x2] A corporation? [x2b] No. [x3] And a partnership, or another LLC that's taxed as one? [x3b] No again. [ag] Then read [ti2] the agreement. [x4] In many LLCs, one member gets paid before the others, and [x4b] that's a no. An S corporation can have only one class of stock. [x5] But if only one member votes, [x5b] that's fine. [x6] And what if it breaks one of these rules later? It doesn't become a partnership. It's [x6b] a C corporation from then on. [sx] The next limit is time. After an LLC changes by election, it generally can't change again for [ti3] 60 months. [z1] If the election starts on [z1b] January 1, 2027, [z2] count [z2b] 60 months, [z3] and a new choice can start on [z3b] January 1, 2032. [z4] But if it chose from its very first day, that wasn't a change, so [z4b] the 60 months don't start.

## Going back is the expensive part (back)

```screen
# It is easy to go in, and __@ti1=yellow costly to come out__
[left 38]
image one-way-gate 1:1 w=500
[right]
list plain
- @b1 Into a corporation: // generally __@b1b* no tax__
- @b2 Out of one: __@b2b=yellow* like closing it down__
--- @lq
# The law acts as if __@ti2 everything were sold__
table Grizzly Karts LLC, taxed as a corporation | Amount
- @v1 What its assets are worth | __@v1b $250,000__
- @v2 Their basis | __@v2b (150,000)__
- (total) @v3 The corporation's taxable gain | ((@v3b $100,000))
--- @two2
# Nothing moved, and __@ti3=yellow there are two taxes__
[left 38]
image bills 1:1 w=460
[right]
list numbers
- @v4 The corporation pays // on __@v4b the $100,000__
- @v5 Laura and Stan pay // on __@v5b their own gain__
text @v6 So think hard // __@v6b* before the election__
```

It's easy to go into a corporation, and [ti1] costly to come out. [b1] When a partnership chooses to be a corporation, there's generally [b1b] no tax on the change. [b2] But coming out is treated [b2b] like closing the corporation down. [lq] Say that the track has been a C corporation for six years, and now it elects to be a partnership again. The law acts as if [ti2] everything in it were sold. [v1] The assets are worth [v1b] $250,000, [v2] and their basis is [v2b] 150,000. [v3] So the corporation is taxed on [v3b] $100,000 of gain, though nobody bought anything. [two2] So nothing moved, except on paper, and [ti3] there are two taxes. [v4] The corporation pays on [v4b] the $100,000. [v5] And Laura and Stan pay on [v5b] their own gain, if what they get is more than their basis. [v6] So think hard [v6b] before the election, not after.

## What changes for the owners (owners)

```screen
# The tax class decides __@ti1 how they are paid__
table The LLC is taxed as | The profit | Pay for a member's work
- @u1 Disregarded | Taxed __@u1b once__ | __@u1c Not wages__
- @u2 A partnership | Taxed __@u2b once__ | __@u2c Guaranteed payments__
- @u3 An S corporation | Taxed __@u3b once__ | __@u3c* Wages__
- @u4 A C corporation | Taxed __@u4b=yellow* twice__ | __@u4c* Wages__
--- @se
# It also decides __@ti2 self-employment tax__
stack @e1 max=80 Disregarded: Laura's $80,000
- @e1 dark 80 $80,000 of profit ;; __@e1b=yellow* Self-employment tax__
stack @e2 max=80 An example, as an S corporation: the same $80,000
- @e2 dark 50 __@e2a $50,000__ of wages ;; __@e2b Payroll taxes__
- @e3 green 30 $30,000 of profit ;; __@e3b* Neither of those taxes__
small Our own numbers, before the company's part of the payroll taxes
--- @lo
# Then the LLC __@ti3 borrows $50,000__
[left 38]
image loan 1:1 w=460
[right]
big @l3 It comes from a bank
list plain
- @l4 No member __@l4b guarantees it__
- @l5 Stan had put in __@l5b $100,000__
text @l6 Before any profit or loss, // what is __@l6b Stan's basis__?
--- @ln
# The loan counts __@ti4 in only one of these__
columns h=400 $ stacked max=130000
- (legend) gray The cash that Stan put in
- (legend) green His 40% of the loan
- @l1 As a // partnership | 100000 | ((@l1b 20000))
- @l2 As an // S corporation | ((@l2b=black 100000))
```

So what changes for the owners? First, [ti1] how they're paid. [u1] In a disregarded LLC, the profit is taxed [u1b] once, and what Laura takes out [u1c] isn't wages. [u2] In a partnership, it's also [u2b] once, and pay for a member's work is [u2c] a guaranteed payment. [u3] In an S corporation, it's [u3b] once again, but a member who works there gets [u3c] wages. [u4] And in a C corporation, there are [u4c] wages, too, and dividends make it [u4b] twice. [se] Second, there's [ti2] self-employment tax. [e1] Take Laura's $80,000, back when she was the only member. She owed [e1b] self-employment tax on that profit. [e2] Now an example, as an S corporation. Say that it pays her [e2a] $50,000 of wages, a reasonable amount for her work. Those have [e2b] payroll taxes. [e3] The other $30,000 is profit, and it has [e3b] neither of those taxes. [lo] And third, their basis changes. Say that the LLC [ti3] borrows $50,000 [l3] from a bank. [l4] Neither member [l4b] guarantees it. [l5] Stan had put in [l5b] $100,000. [l6] Before any profit or loss, what's [l6b] his basis? [ln] [l1] In a partnership, 40% of the loan is his, and [l1b] that adds $20,000. [l2] In an S corporation, the same loan adds nothing, and he has [l2b] only his $100,000. So it helps him [ti4] in only one of them, and that matters in a year with a loss.

## What stays the same (same)

```screen
# One night, __@ti1 the spare tires roll away__
[left 38]
image rolling-tires 1:1 w=500
[right]
big @i1 They hit a neighbor's greenhouse
list plain
- @i2 The damage is __@i2b $70,000__
- @i3 The neighbor can ask __@i3b the LLC__ for it
- @i4 But generally // __@i4b* not Laura, and not Stan__
--- @al
# The tax class __@ti2 does not change that__
table The LLC is taxed as | Are its members protected?
- @d1 Disregarded | __@d1b Yes__
- @d2 A partnership | __@d2b Yes__
- @d3 An S corporation | __@d3b Yes__
- @d4 A C corporation | __@d4b Yes__
text @d5 The protection comes from __@d5b* state law__
```

And here's what doesn't change. One night, [ti1] a pile of spare tires at the track rolls away, down the hill. [i1] They hit a neighbor's greenhouse, [i2] and the damage is [i2b] $70,000. [i3] The neighbor can ask [i3b] the LLC to pay. [i4] But generally [i4b] not Laura, and not Stan. Does it matter how the LLC is taxed? [al] No. [d1] If it's [d1b] disregarded, its one member is protected. [d2] If it's [d2b] a partnership for tax, they're both protected, though partners in a general partnership wouldn't be. [d3] And it's the same for [d3b] an S corporation, [d4] and [d4b] a C corporation. [d5] The protection comes from [d5b] state law, so [ti2] the tax class doesn't change it.

## An LLC on one screen (recap)

```screen
# Find the tax class first, and __@ti1 the rest follows__
recap
- @r1 :map-pin: State law | Creates an LLC, and __@r1b* protects its members__
- @r2 :user: One member | __@r2b* Disregarded__, on the owner's return
- @r3 :users: Two or more | __@r3b* A partnership__, with a K-1 for each
- @r4 :file-pen-line: An election | __@r4a Form 8832__ for a C corporation, // __@r4b* Form 2553__ for an S corporation
- @r5 :calendar-clock: After a change | Generally __@r5b* 60 months__ until the next one
- @r6 :door-open: Coming out | Taxed as if // __@r6b=yellow* everything were sold__
```

Here's the whole thing. [r1] State law creates an LLC, and [r1b] protects its members. [r2] With one member, it's [r2b] disregarded, on the owner's return. [r3] With two or more, it's [r3b] a partnership. [r4] Or it can choose, with [r4a] Form 8832 for a C corporation, or [r4b] 2553 for an S corporation. [r5] After a change by election, it's generally [r5b] 60 months until the next one. [r6] And coming out of a corporation is taxed as if [r6b] everything were sold. So find the tax class first, and [ti1] the rest follows.

## Where to go next (outro)

When a question says LLC, it hasn't told you how the business is taxed yet. Look for the number of members, and for a form. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] In the next video, we'll stay with the S corporation, and see who can be one, and how to elect it on time. [date] See you there.
