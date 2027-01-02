---
number: 10.4
title: One customer record, // from sign-up to shredder
subtitle: What each stage of its life needs
bear: bicycle
spoken: shine
---

## The disks in the auction (hook)

```screen
# The exam calls it __@ti1 the data life cycle__
svg h=420
<trail y="262" stops="a1 245, a2 790, a3 1330" />
<picture name="plan" x="245" y="225" width="205" height="205" />
<text data-at="a1" data-fx="fade" x="245" y="345" text-anchor="middle" font-weight="500" hl="a1b">Somebody makes it</text>
<picture name="laptop" x="790" y="225" width="205" height="205" />
<text data-at="a2" data-fx="fade" x="790" y="345" text-anchor="middle" font-weight="500" hl="a2b">Somebody uses it</text>
<picture name="privacy-shredder-vault" x="1330" y="225" width="215" height="215" />
<text data-at="a3" data-fx="fade" x="1330" y="345" text-anchor="middle" font-weight="500" hl="a3b">Somebody destroys it</text>
<text class="ax" data-at="a4" data-fx="fade" x="1330" y="397" text-anchor="middle" hl="a4b=yellow">The part that people forget</text>
--- @h0
# Some of the disks __@ti2=yellow ended up in an auction__
logo morgan-stanley
[left 42]
image auction 3:2 w=600
[right]
big @h1! An SEC case from 2022
list plain
- @i1 Thousands of __@i1b old hard drives and servers__
- @i2 Movers with no __@i2b=yellow experience or expertise__ // in destroying data
- @i3 Customers' data was __@i3b=yellow still on some of them__
--- @j0
# It was about __@ti3 15 million customers__
logo morgan-stanley
[left 38]
image courthouse 1:1 w=440
[right]
big @j1! A penalty of ((@j1b $35 million))
list plain
- @j2 The company __@j2b consented__ to it
- @j3 It didn't __@j3b admit or deny__ // what the SEC found
```

Every customer record has a life. [a1] Somebody [a1b] makes it, [a2] somebody [a2b] uses it, [a3] and one day, somebody should [a3b] destroy it. The exam calls that [ti1] the data life cycle. The end of it is [a4] the part that [a4b] people forget, and here's what that can cost. [h0] [h1] In 2022, the SEC brought a case against Morgan Stanley Smith Barney. [i1] The company had thousands of [i1b] old hard drives and servers to get rid of. [i2] The SEC said that it hired a moving and storage company, with no [i2b] experience or expertise in destroying data. It said that the movers sold thousands of the devices to somebody else, and [ti2] some of them ended up on an internet auction site, [i3] with customers' personal information [i3b] still on them. [j0] The whole case was about the data of [ti3] around 15 million customers. [j2] The company [j2b] consented [j1] to [j1b] a $35 million penalty, [j3] without [j3b] admitting or denying the findings. [title] So in this video, we'll follow one customer record, from the day it's made to the day it's destroyed. [collect] We'll start with the form that she fills in, [stages] and go through five stages. [keep] We'll ask how long to keep it, [hold] and what happens when she sues. [disk] Then we'll go after the copy on an old disk, [proof] and ask for proof that it's gone.

## Nora rents some skis (collect)

```screen
# The safest record is __@ti1 the one you never take__
[left 66]
doc Snow Cub Ski Rental ;; New customer, December, Year 1
- @q1 Name and phone | Nora Lind, 555-0142
- @q2 Boot size, and weight | 8, and __@q2b 140 pounds__
- @q2d If somebody types 1,400 | __@q2e The computer says no__
- @q3 Date of birth, for a coupon | __@q4=yellow Leave it out__
- @q5 For the rest | __@q5b Say what it is for__
[right]
image ski-shop 1:1 w=400
--- @lb
# Then put __@ti2 a label__ on it
[left 42]
image sorter 1:1 w=480
[right]
list plain
- @v1 Public
- @v2 Internal
- @v3 Confidential
- @v4 __@v4b* Restricted__ ;; What would __@v4c hurt the most__ if it got out
text @v5 __@v5b Personal data__ goes here
--- @ex
# One of __@ti3 each, at the ski shop__
table Label | <If it got out | <At Snow Cub
- @e1 __@e1b Public__ | <@e1c No harm | <@e1d The price list
- @e2 __@e2b Internal__ | <@e2c A little harm | <@e2d The staff's plan for the week
- @e3 __@e3b Confidential__ | <@e3c Real harm | <@e3d Next winter's budget
- @e4 __@e4b* Restricted__ | <@e4c The most harm | <__@e4d* Nora's form__
```

Nora's renting skis for the first time, and the shop gives her a form. [q1] It needs her name and her phone number, in case she forgets to bring them back. [q2] It needs her boot size, [q2b] and it needs her weight, because that's how you set the bindings, so that the ski lets go when she falls. [q2d] If somebody types 1,400 in place of 140, [q2e] the computer should say no. [q3] And then it asks for her date of birth. Why? So that they can send her a coupon. [q4] Leave that out. [ti1] Nobody can steal what you don't have. [q5] For the rest, tell her [q5b] what it's for, and ask her when you have to. [lb] Then put [ti2] a label on it. Is it [v1] public, [v2] internal, [v3] confidential, [v4] or [v4b] restricted? Restricted is for what would [v4c] hurt the most if it got out, [v5] and [v5b] personal data goes there. Everything after this depends on that label. [pause 0.8] [ex] Here's [ti3] one of each. [e1] The price list on the wall is [e1b] public. [e1c] Nobody's hurt [e1d] if you read it. [e2] The staff's plan for the week [e2d] is [e2b] internal. [e2c] It'd do a little harm. [e3] Next winter's budget [e3d] is [e3b] confidential, [e3c] because a rival could use it. [e4] And Nora's form [e4d] is [e4b] restricted. [e4c] That's the one to guard the hardest.

## Five stages (stages)

```screen
# Her record has __@ti1 five stages__ in its life
svg h=470
<trail y="240" stops="p1 140, p2 465, p3t 790, p4t 1115, p5t 1440" />
<picture name="plan" x="140" y="205" width="185" height="185" />
<text x="140" y="312" text-anchor="middle" font-weight="500" hl="p1n">Collect</text>
<picture name="servers" x="465" y="205" width="185" height="185" />
<text x="465" y="312" text-anchor="middle" font-weight="500" hl="p2n">Store</text>
<picture name="ski-shop" x="790" y="205" width="185" height="185" />
<text x="790" y="312" text-anchor="middle" font-weight="500">Use</text>
<picture name="filing-cabinet" x="1115" y="205" width="185" height="185" />
<text x="1115" y="312" text-anchor="middle" font-weight="500">Archive</text>
<picture name="privacy-shredder-vault" x="1440" y="205" width="185" height="185" />
<text x="1440" y="312" text-anchor="middle" font-weight="500">Destroy</text>
<text class="ax" data-at="p1" data-fx="fade" x="140" y="366" text-anchor="middle">Only what</text>
<text class="ax" data-at="p1" data-fx="fade" x="140" y="412" text-anchor="middle">you need</text>
<text class="ax" data-at="p2a" data-fx="fade" x="465" y="366" text-anchor="middle">Encrypt it</text>
<text class="ax" data-at="p2b" data-fx="fade" x="465" y="412" text-anchor="middle">Back it up</text>
<text class="ax" data-at="p2c" data-fx="fade" x="465" y="458" text-anchor="middle">Say who can open it</text>
--- @p3
# It is still __@ti2 in use when you share it__
[left 42]
image ski-shop 1:1 w=480
[right]
list plain
- @u1 The shop __@u1b looks her up__
- @u2 It __@u2b changes her weight__
- @u3 It sends her name // to __@u3b the ski school__
- @u4 Keep __@u4b a log of who did what__
- @u5 Over the internet? // __@u5b Encrypt it on the way__
--- @p4
# A backup is not __@ti3=yellow an archive__
buckets h=230
- @r1 ![filing-cabinet] Archive ;; You still have to keep it
  - @r1b You can __@r1c find it again__
- @r2 ![backup-ages-out] Backup ;; In case something breaks
  - @r2b It gets __@r2c=yellow written over__
--- @p5
# The last stage is __@ti4=yellow easy to forget__
[left 42]
image privacy-shredder-vault 1:1 w=480
[right]
list plain
- @s1 __@s1b Destroy it__
- @s2 __@s2b Write down__ that you did
- @s3 __@s3b=yellow Nobody is asking__ for it
--- @ow
# Somebody has to __@ti5 look after all five__
cards h=270
- @w1 ![signs-report] The data owner ;; The manager who says __@w1b who can open it__, and how long to keep it
- @w2 ![refile] The data steward ;; Keeps it __@w2b right, day to day__
```

So now there's a record. It goes through [ti1] five stages, and each one needs something else. [p1] You [p1n] collect it, and you take only what you need. [p2] You [p2n] store it. [p2a] So you encrypt it, [p2b] you back it up, [p2c] and you decide who can open it. [p3t] [p3] You use it. [u1] The shop [u1b] looks her up, [u2] and it [u2b] changes her weight. [u3] It also sends her name to [u3b] the ski school down the road. That's [ti2] still use. [u4] So keep [u4b] a log of who did what, [u5] and if it goes over the internet, [u5b] encrypt it on the way. [p4t] [p4] When nobody's using it anymore, [r1] but you still have to keep it, you archive it. [r1b] And you should be able to [r1c] find it again. [r2] A backup [ti3] won't do that for you, [r2b] because it gets [r2c] written over. [p5t] [p5] [s1] And in the end, you [s1b] destroy it, [s2] and you [s2b] write down that you did. People [ti4] forget the last one, [s3] because [s3b] nobody's asking for it. [pause 0.8] [ow] So somebody has to [ti5] look after all five. [w1] That's the data owner. It's usually a manager, who says [w1b] who can open the records, and how long to keep them. [w2] And a data steward looks after them [w2b] from day to day, and keeps them right.

## How long is long enough? (keep)

```screen
# The rule was written __@ti1 before she came in__
timeline 1..7 pad=110
- @k1 1.92 Dec, Year 1 ;; First rental
- @k2 3.1 Feb, Year 3 ;; __@k2b Last rental__
- @k4 6.1 Feb, Year 6 ;; __@k4b Destroy it__
- @k1 span 1.92..3.1 In use
- @k3 span green 3.1..6.1 Archive, 3 years
--- @k5
# A list of rules like that is a __@ti2 retention schedule__
buckets h=230
- @m1 ![dusty-files] Why not keep it all?
  - @m1b One more that __@m1c=yellow can be stolen__
  - @m1d And you get __@m1e nothing for it__
- @m2 ![retention-shelf-cleanout] Why not throw it out sooner?
  - @m2b __@m2c The law__ may say how long
  - @m2d So may __@m2e a contract__
```

When does it end? [k1] Nora rents skis for two winters. [k2] The [k2b] last time is in February, Year 3. She falls, she hurts her knee, and she doesn't come back. Now what? [ti1] The shop has a rule for that. [k3] Keep each record for 3 years after the last rental, [k4] and then [k4b] destroy it. So hers goes in February, Year 6. [k5] A list of rules like that is called [ti2] a retention schedule. [m1] Why not just keep it all? [m1b] Because every record that you keep is one more that [m1c] can be stolen, [m1d] and you're [m1e] not getting anything for it. [m2] And why not throw it out sooner? [m2b] Because [m2c] the law, [m2d] or [m2e] a contract, may say how long you have to keep it.

## January, Year 6 (hold)

```screen
# One month before the end, __@ti1=yellow she sues__
[left 42]
image courthouse 1:1 w=480
[right]
list plain
- @g1 Nora says that the bindings // were __@g1b=yellow set wrong__
- @g2 The shop set them by // __@g2b the weight on that form__
- @g3 So the lawyer says, // __@g3b keep Nora's file__
--- @jb
# In February, __@ti2 the deletion job__ runs
[left 42]
image retention-shelf-cleanout 1:1 w=480
[right]
big @t3! Due to be destroyed: ((@t3b 300 customers))
list plain
- @t4 Nora is __@t4b one of them__
- @t5 So __@t5b what should the job do__?
--- @done
# A legal hold __@ti3 beats the schedule__
timeline 5..8 pad=110 h=440
- 6.1 February, Year 6 ;; The schedule says destroy it
- @a1 6 ^ January, Year 6 ;; She sues
- span 5..6 Archive
- @a2 span green 6..8 Legal hold
text @a3 Destroy it now, and you would be __@a3b=yellow destroying evidence__
--- @oth
# It keeps __@ti4 what the case needs__, and no more
buckets h=230
- @a5 ![privacy-shredder-vault] The other ((@a5b 299))
  - @a5c Destroyed __@a5d in February__, on schedule
- @a6 ![locked-files] Nora's file
  - @a6b Kept until __@a6c the case ends__
  - @a4 September, Year 7: // __@a4b destroyed__
--- @how
# How a hold works, __@ti5 step by step__
list numbers
- @x1 The lawyer writes it down ;; The case, the records, and __@x1b who has them__
- @x2 The deletion job skips them ;; And the hold goes in __@x2b a register__
- @x3 The lawyer releases it ;; Then __@x3b the schedule starts again__
text @x4 The exam's word for destroying evidence: __@x4b* spoliation__
```

And then, in January, Year 6, one month before her file's due, [ti1] Nora sues. [g1] She says the bindings were [g1b] set wrong. [g2] And what did the shop use to set them? [g2b] The weight on that form. [g3] So the shop's lawyer says, [g3b] keep Nora's file. [jb] In February, [ti2] the deletion job runs, as it does every year. [t3] [t3b] 300 customers from that winter are due, [t4] and she's [t4b] one of them. [t5] What [t5b] should the job do? [pause 1.5] [done] [a1] The lawyer's order is called a legal hold. [a2] It [ti3] beats the schedule. So Nora's file stays, until the lawyer says it can go. [a3] If the shop destroyed it now, it'd be [a3b] destroying evidence, even though its own rule said to. [oth] [a5] And [a5b] the other 299? [a5c] They go, [a5d] in February, just like the schedule says. [a6] The hold is for [ti4] what the case needs. It isn't a reason to keep everybody's. [a4] In September, Year 7, [a6b] [a6c] the case ends, the hold's lifted, and Nora's file is [a4b] destroyed. [pause 0.8] [how] Here's how a hold works, [ti5] step by step. [x1] The lawyer writes down what the case is, which records it needs, and [x1b] who has them. [x2] The deletion job skips those records, and the hold goes in [x2b] a register, so that nobody forgets it. [x3] And when the case is over, the lawyer releases it, and [x3b] the schedule starts again. You don't wait for the lawsuit, either. If you can see one coming, the hold starts now. [x4] And destroying evidence has a name for the exam. It's [x4b] spoliation, and a judge can punish a company for it.

## The other copy (disk)

```screen
# One copy __@ti1=yellow left the building__ in Year 5
[left 42]
image servers 1:1 w=480
[right]
list plain
- @o1 The shop bought // __@o1b a new server__
- @o2 The old one had ((@o2b 12 disks)) in it
- @o3 Nora's record was // __@o3b=yellow on one of them__
--- @dl
# Deleted is not __@ti2 the same as gone__
[left 42]
image hard-drive 1:1 w=480
[right]
list plain
- @l1 Delete a file, and // __@l1b the index loses its name__
- @l2 But the page is // __@l2b=yellow still in the book__
--- @o4
# There are __@ti3 three levels__
table What you do | <How | <Who it stops
- @d1 __@d1a* Clear__ | <@d1b __@d1b2 Write over it__ | <@d1c Somebody with __@d1d ordinary tools__
- @d2 __@d2a* Purge__ | <@d2b Such as with __@d2b2 a strong magnet__ | <@d2c Somebody with __@d2d a laboratory__
- @d3 __@d3a* Destroy__ | <@d3b __@d3b2 Shred the disk__ | <@d3c __@d3d Everybody__
--- @d4
# A solid-state drive __@ti4 isn't magnetic__
table | An old disk that spins | A solid-state drive
- @y1 A strong magnet | Works | @y1b __@y1c=yellow* Does nothing__
- @y2 Writing over it | Works | @y2b __@y2c=yellow* Can miss a spot__
- @y3 Shredding | Works | @y3b __@y3c* Works__
text @y4 The exam's word for the magnet: __@y4b* degaussing__
```

So is it gone? Not yet. [o1] In Year 5, the shop bought [o1b] a new server. [o2] The old one had [o2b] 12 disks in it, [o3] and Nora's record was [o3b] on one of them. [ti1] [dl] Somebody [ti2] deleted the files first, [l1] but that's like [l1b] taking a name out of the index. [l2] The page is [l2b] still in the book. [o4] So what do you do with an old disk? There are [ti3] three levels. [d1] You can [d1a] clear it, [d1b] which means that [d1b2] you write over it. [d1c] That stops somebody with [d1d] ordinary tools. [d2] You can [d2a] purge it. [d2b] For an old kind of disk, [d2b2] a strong magnet will do that, [d2c] and [d2d] even a laboratory can't get it back. [d3] Or you can [d3a] destroy it. [d3b] [d3b2] Shred it, [d3c] and there's [d3d] nothing to read. [d4] But a solid-state drive [ti4] isn't magnetic, [y1] so a magnet [y1b] doesn't [y1c] do anything to it. [y2] And if you write over one, [y2b] you can [y2c] miss some of what's there. [pause 0.8] [y3] Shredding [y3b] [y3c] works on both kinds. [y4] And using a magnet like that is called [y4b] degaussing.

## Show me 12 (proof)

```screen
# 12 disks left, and __@ti1 11 came with proof__
[left 66]
table Old disks | <What you ask for | Count
- @c1 Taken out of the server | <@c1a A list, by __@c1b serial number__ | @c1c ((@c1d=black 12))
- @c2 Shredded | <@c2a __@c2b A certificate__ for each one | @c2c ((@c2d=black 11))
- @c3 Nobody knows | <@c3a Where is it? | @c4 ((@c4b 1))
text @c5 "Do you shred your disks?" They'll __@c5b=yellow say yes__
[right]
image it-auditor-at-rack 1:1 w=400
--- @e1
# In the cloud, __@ti2 there's no disk to shred__
[left 42]
image keys 1:1 w=480
[right]
list numbers
- @f1 The data was __@f1b always encrypted__
- @f2 You kept the key __@f2b somewhere else__
- @f3 Destroy the key, and // __@f3b every copy of it__
text @f4 That's __@f4b* crypto-shredding__: nobody can read it
--- @sc
# In a SOC 2 report, this has __@ti3 two halves__
cards h=270
- @z1 ![locked-files] C1.1 ;; __@z1b Keep it safe__, until its time is up
- @z2 ![privacy-shredder-vault] C1.2 ;; Then __@z2b destroy it__
```

Now you're the auditor. The shop says that it had all the old disks shredded. What do you ask for? [c1] Ask for the list of disks that came out, [c1a] by [c1b] serial number. [c1c] There are [c1d] 12. [c2] Then ask for [c2a] proof that [c2b] each one was destroyed. [c2c] There are [c2d] [ti1] 11 certificates. [c3] [c3a] So where's [c4] [c4b] the other one? It might be in a drawer, and it might be on an auction site. [c5] And if you only ask whether they shred their disks, they'll [c5b] say yes. [e1] And what if her record's in the cloud? You [ti2] can't shred a disk that belongs to somebody else. [f1] But if the data was [f1b] always encrypted, [f2] and you kept the key [f2b] somewhere else, [f3] you can destroy the key, and [f3b] every copy of the key. Then nobody can read the data, wherever it is. [f4] That's called [f4b] crypto-shredding. [pause 0.8] [sc] A SOC 2 report on confidential data looks at [ti3] both halves of this. [z1] C1.1 says [z1b] keep it safe until its time is up. [z2] And C1.2 says that when its time is up, [z2b] destroy it. So that missing disk is a problem with the second one.

## From start to end (recap)

```screen
# __@ti1 Every stage__ has a job
recap
- @b1 :clipboard-pen: Collect | @b1b __@b1c* Take less__, check it, and label it
- @b2 :server: Store and use | @b2b __@b2c* Limit who can open it__, and encrypt it
- @b3 :archive: Archive | @b3b For as long as __@b3c* the schedule says__
- @b4 :gavel: A legal hold | @b4b Beats the schedule, for __@b4c* that case only__
- @b5 :shredder: Destroy | @b5b Every copy, __@b5c* with proof__
```

So here's [ti1] one record's life. [b1] When you collect it, [b1b] [b1c] take less, check it, and label it. [b2] While you store it and use it, [b2b] [b2c] limit who can open it, and encrypt it. [b3] When you're done with it, archive it [b3b] for as long as [b3c] the schedule says. [b4] A legal hold [b4b] beats the schedule, but only for [b4c] what that case needs. [b5] And at the end, destroy [b5b] every copy, and [b5c] keep the proof.

## Where to go next (outro)

[links] So the next time somebody says that the old disks were shredded, ask how many. [next] In the next video, the customer doesn't wait for the schedule. She writes in, and says, delete my data. We'll follow that one request, day by day, for three weeks.
