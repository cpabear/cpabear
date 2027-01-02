---
number: 2.2
title: Independence 1: who is covered, // and what they may own
subtitle: One firm, two offices, and ten shares each
bear: camera
voice: Tegan
spoken: shine
links: Code of Professional Conduct: the chapter, practice questions, and a simulation
---

## Owning a piece of a client (hook)

```screen
# An auditor can't own __@ti1* a piece of the client__
[left 38]
image shares 1:1 w=460
[right]
list plain
- @who1 __@who1+0.3 Who counts__ as the auditor?
- @own1 What counts __@own1+0.4 as owning__?
--- @kp
# KPMG had money __@ti2 in the wrong place__
logo kpmg
[left 38]
image safe 1:1 w=480
[right]
list plain
- @k25 In 2000, KPMG put __@k25b $25 million__ // of its own cash into a money market fund
- @aud And it was __@aud+0.4=yellow the fund's auditor__
--- @tl
# It stayed there for __@ti3 seven months__
logo kpmg
timeline 0..12 pad=0
- @tl year gray 0..12 2000
- @may 4.15 w=240 __@may+0.2 May 5__ ;; Money in
- @dec 11.6 w=260 __@dec+0.2 December 19__ ;; Money out
- @tl span green 4.15..11.6 $25 million in the client's fund
text @list The firm had a list of banned investments, and __@list2=yellow nobody checked it__
--- @q
# It does not have to be __@ti4=yellow on purpose__
logo kpmg
text @q "...the firm __@q1=line lacked adequate policies or procedures__ // to prevent or detect __@q2=line this independence problem__."
small @q SEC (Securities and Exchange Commission), press release 2002-4, January 2002
list plain
- @cen The SEC __@cen+0.4 censured__ the firm: an official reprimand
- @set KPMG settled, __@set+0.8 without admitting or denying__ it
```

An auditor can't own [ti1] a piece of the company that it audits. That sounds simple, until you ask [who1] who counts as the auditor, [own1] and what counts as owning. [kp] Here's how it can go wrong. The SEC found that in 2000, the audit firm {KPMG|K P M G} put [k25] [k25b] $25 million of its own cash into a money market fund. [aud] And {KPMG|K P M G} was [ti2] the fund's auditor. [tl] The money went in [may] on May 5, and it came out [dec] on December 19, about [ti3] seven months later. [list] The firm had a list of investments that it wasn't allowed to make, and [list2] nobody had checked it. [q] The SEC said that {KPMG|K P M G}, quote, [q1] "lacked adequate policies or procedures to prevent or detect [q2] this independence problem," [cen] and it censured the firm, which is an official reprimand. [set] {KPMG|K P M G} settled, without admitting or denying it. You don't have to do it [ti4] on purpose. [title] In this video, seven people at one firm each own ten shares of a client. We'll go through them [who] one by one, and see [own inherit loans] what they may own, inherit, or borrow. Then come [family] their families, [jobs] a job offer, [period] and the months between two audits.

## Seven people, ten shares each (who)

```screen
# Our client __@pol+0.3 makes skis__
[left 38]
image ski-factory 1:1 w=500
[right]
big @pol Polar Inc.
list plain
- @hon Honeycomb & Hollow LLP // __@hon+0.6 audits it__
- @priv It is __@priv+0.5 not a public company__
- @aic So we use the AICPA's Code // (American Institute of CPAs)
--- @sev
# Seven people each own __@ti1 ten shares__
svg h=230
<g data-at="sev"><icon name="user" x="110" y="60" size="100" /><icon name="user" x="330" y="60" size="100" /><icon name="user" x="550" y="60" size="100" /><icon name="user" x="770" y="60" size="100" /><icon name="user" x="990" y="60" size="100" /><icon name="user" x="1210" y="60" size="100" /><icon name="user" x="1430" y="60" size="100" /></g>
<g data-at="ten"><text class="sm ax" x="110" y="180" text-anchor="middle">$300</text><text class="sm ax" x="330" y="180" text-anchor="middle">$300</text><text class="sm ax" x="550" y="180" text-anchor="middle">$300</text><text class="sm ax" x="770" y="180" text-anchor="middle">$300</text><text class="sm ax" x="990" y="180" text-anchor="middle">$300</text><text class="sm ax" x="1210" y="180" text-anchor="middle">$300</text><text class="sm ax" x="1430" y="180" text-anchor="middle">$300</text></g>
list plain
- @prb Whose shares are __@prb+0.3 a problem__?
- @cov The people who have to be independent: __@cov2* covered members__
--- @den
# In __@ti2 Denver__, where Maya works
cards h=190
- @maya ![consultant] Maya ;; Leads // the audit ;; @maya2 __@maya2* Covered__
- @eli ![audit] Eli ;; On her team ;; @eli2 __@eli2* Covered__
- @vera ![wanda] Vera ;; Tax partner, // same office ;; @vera2 __@vera2* Covered__
- @sam ![typing] Sam ;; On the staff, // same office ;; @sam2 __@sam2=yellow* Not covered__
--- @chi
# And in __@ti3 Chicago__
cards h=230
- @hank ![boss] Hank ;; Supervises // Maya ;; @hank2 __@hank2* Covered__
- @june ![preparer] June ;; A manager: __@hrs 12 hours__ // of tax help ;; @june2 __@june2* Covered__
- @leo ![signs-report] Leo ;; A partner in // another office ;; @leo2 __@leo2=yellow* Not covered__
text @line The line for a partner or a manager: __@tenh 10 hours in a year__
--- @map
# __@ti4* Five of the seven__ are covered
svg h=500
<building x="0" y="0" width="760" height="360" />
<building x="860" y="0" width="620" height="360" />
<g data-at="map"><icon name="user" x="110" y="130" size="96" class="green" /><icon name="user" x="290" y="130" size="96" class="green" /><icon name="user" x="470" y="130" size="96" class="green" /><icon name="user" x="650" y="130" size="96" class="gray" /></g>
<g data-at="map"><text class="sm" x="110" y="290" text-anchor="middle">Maya</text><text class="sm" x="290" y="290" text-anchor="middle">Eli</text><text class="sm" x="470" y="290" text-anchor="middle">Vera</text><text class="sm ax" x="650" y="290" text-anchor="middle">Sam</text></g>
<g data-at="map"><icon name="user" x="980" y="130" size="96" class="green" /><icon name="user" x="1170" y="130" size="96" class="green" /><icon name="user" x="1360" y="130" size="96" class="gray" /></g>
<g data-at="map"><text class="sm" x="980" y="290" text-anchor="middle">Hank</text><text class="sm" x="1170" y="290" text-anchor="middle">June</text><text class="sm ax" x="1360" y="290" text-anchor="middle">Leo</text></g>
<text class="ax" x="380" y="430" text-anchor="middle" hl="d3">Denver</text><text class="ax" x="1170" y="430" text-anchor="middle" hl="c2">Chicago</text>
text @firm And __@firm+0.4* the firm itself__, with __@plans its employee benefit plans__
```

[pol] Polar makes skis, [hon] and a firm called Honeycomb and Hollow audits it. [priv] Polar isn't a public company, [aic] so we use the AICPA's rules. [sev] Now it turns out that seven people at the firm each own [ti1] ten shares of Polar, [ten] about $300 worth. [prb] Whose shares are a problem? [cov] The Code has a name for the people who have to be independent: [cov2] covered members. [den] Start in [ti2] Denver. [maya] Maya leads the audit, [maya2] so she's covered. [eli] Eli's on her team, [eli2] so he is, too. [vera] Vera's a tax partner, and she's never worked on Polar. [vera2] But she's covered, because every partner in the lead partner's office is. [sam] Sam is on the staff in that office, and not on this audit. [sam2] He isn't covered. The office rule is only for partners. [chi] Now go to [ti3] Chicago. [hank] Hank supervises Maya, so he can influence the audit. [hank2] He's covered, even from another city. [june] June's a manager, and she gave Polar [hrs] 12 hours of tax help this year. [line] For a partner or a manager, the line is [tenh] 10 hours in a year. [june2] So she's covered. [leo] And Leo's a partner, but he does nothing for Polar, and he's in another office. [leo2] He isn't covered. [map] So that's [ti4] five of the seven: three in [d3] Denver, and two in [c2] Chicago. [firm] And the firm itself is covered, too, [plans] along with its own benefit plans.

## Beyond one firm (wider)

```screen
# Many firms can share __@ti1 one name__
[left 57]
image same-sign 3:2 w=800
[right]
big @net __@net* A network__
list plain
- @brand They share __@brand+0.4 a brand__, profits, // or a business strategy
- @each Each is independent // of the others' // __@each+1.2* audit and review clients__
small @use When the use of the report is not restricted
--- @def
# Who is not on __@ti2 the audit team__?
list
- (x@n1) @n1 The client's __@n1+0.4 internal auditors__
- (x@n2) @n2 __@n2+0.2 Outside specialists__ that the auditor hires
- (x@n3) @n3 Another auditor whose work __@n3+0.7 our report refers to__
text @new The AICPA's new definition: work that begins on or after __@new2 December 15, 2026__
text @new3 On the exam from about __@new3+1.6 the second quarter of 2027__
```

Some firms belong to a group that uses [ti1] one name around the world. [net] That's a network. [brand] Its firms share a brand, or profits, or a business strategy. [each] And each one has to be independent of the others' audit and review clients, [use] when anybody may use the report. [def] The AICPA has also written a new definition of [ti2] the audit team. It says who isn't on it: [n1] the client's internal auditors, [n2] outside specialists that the auditor hires, [n3] and another auditor whose work our report refers to. [new] It's for work that begins on or after [new2] December 15, 2026. [new3] The exam should start to use it in about the second quarter of 2027.

## Direct or indirect (own)

```screen
# Eli's shares are __@ti1* a direct interest__
svg h=245
<bar x="0" y="0" width="1580" class="gray" data-at="s2" /><rect data-at="s1" x="0" y="0" width="9" height="80" fill="var(--green)" />
<pointer from="100 162" to="8 96" class="green" data-at="s1" bend="0.3" />
<text x="150" y="186" data-at="s1" ring="s1b">10</text><text class="ax" x="216" y="186" data-at="s1">shares are Eli's</text><text class="sm ax" x="150" y="232" data-at="s1">Drawn larger, so that you can see them</text>
<text x="1580" y="136" text-anchor="end" data-at="s2">100,000 shares of Polar Inc.</text>
list plain
- @d1 Stock, bonds, or __@d1+0.8 a partnership interest__
- @d2 Independence is __@d3=yellow impaired__ // __@d2+0.9* at any size__
--- @fund
# In a fund, it is __@ti2* an indirect interest__
svg h=290
<trail y="140" stops="i1 170, i2 790, i3 1410" />
<g data-at="i1"><icon name="user" x="170" y="56" size="56" /><text x="170" y="212" text-anchor="middle">Eli</text></g>
<g data-at="i2"><icon name="chart-pie" x="790" y="56" size="56" /><text x="790" y="212" text-anchor="middle" hl="i2b">A diversified mutual fund</text></g>
<g data-at="i3"><icon name="building-2" x="1410" y="56" size="56" /><text x="1410" y="212" text-anchor="middle">Polar Inc.</text></g>
list plain
- @i4 Impaired only if it is __@i4+0.6* material__
- @i5 Material __@i6 to Eli__, not to Polar Inc., and not to the firm
--- @five
# Sam and Leo have __@ti3 a limit__, too
[left 38]
image typing 1:1 w=460
[right]
list
- (v@fs) @fs Ten shares each: __@fl* no problem__
- (x@fv) @fv __@fv2=yellow* More than 5%__ of a client: impaired
list plain
- @fw Of 100,000 shares, that is __@fw+0.8 over 5,000__
- @fx Their __@fx+0.4 immediate family__ has the same limit
```

So what may a covered member own? Eli's shares are [ti1] a direct interest. He owns a piece of Polar in his own name. [s1] It's only [s1b] 10 shares, [s2] out of 100,000. [d1] It could also be bonds, or a partnership interest. [d2] And the size doesn't matter. With only one share, the firm's independence is [d3] impaired, which means broken. [fund] Now say that Eli sells them, and [i1] puts his money in [i2] a [i2b] diversified mutual fund. [i3] The fund owns a little bit of Polar. That's [ti2] an indirect interest, [i4] and it's only a problem if it's material. [i5] Material to whom? [i6] To Eli. Not to Polar, and not to the firm. [five] And what about the two who aren't covered? [fs] Sam's ten shares are fine, [fl] and so are Leo's. But they do have [ti3] a limit. [fv] If any partner or professional at the firm owns [fv2] more than 5% of a client, independence is impaired. [fw] Here, that's more than 5,000 shares. [fx] And their immediate family has the same limit.

## Shares in a will (inherit)

```screen
# Vera __@ti1=yellow never asked__ for these shares
[left 38]
image will 1:1 w=460
[right]
list plain
- @unc Her uncle leaves her // __@unc+0.6 shares of Polar Inc.__
- @gif It could also be __@gif+0.4 a gift__
- @rid She has some time // __@rid+0.4* to get rid of them__
--- @when
# When do __@ti2 the 30 days__ start?
timeline -6..56 pad=0
- @know 0 w=300 __@know+0.6 March 12__ ;; She hears of it
- @can 20 w=300 __@can+0.8* April 1__ ;; She can sell
- @last 50 w=300 __@last+0.4 May 1__ ;; The last day
- @win span green 20..50 30 days
list plain
- @both She has to __@both+0.5 know__, and she has to __@both2 be able to sell__
- @soon The rule is __@soon2* as soon as practicable__: 30 days is only the limit
- @mtl If they are __@mtl2 material to her__, she is off the team until she can sell
```

What if you never wanted the shares? [unc] Say that Vera never bought any, but her uncle dies, and he leaves her some of Polar's stock. [ti1] She didn't ask for it, so the Code [rid] gives her some time to get rid of it. [gif] It's the same if somebody gives it to her. [when] But [ti2] when does the time start? [know] She hears about the will on March 12. [can] On April 1, the shares are hers, and she can sell them. [both] She has to know about them, [both2] and be able to sell. [win] So the 30 days start on April 1, [last] and May 1 is the last day. [soon] But 30 days is only the limit. The rule is [soon2] as soon as practicable, so if she can sell tomorrow, she should. [mtl] And if the shares are [mtl2] material to her, she stays off the team until she can sell.

## When the client is a bank (loans)

```screen
# __@ti0 Owing money__ to a client is a tie, too
[left 38]
image loan 1:1 w=470
[right]
list plain
- @ln1 A loan from a client, __@ln3 or to one__, // normally __@ln1+1.4=yellow impairs independence__
- @ln2 But what if the client // __@ln2+0.4 is a bank__?
--- @some
# From a bank client, __@ti1 some loans are fine__
cards h=230
- @l1 ![car] __@l1+0.2 A car loan__ ;; Secured by the car
- @l2 ![card] __@l2+0.2 Credit cards__ ;; __@l2b $10,000 or less__ // by the due date
- @l3 ![wallet] __@l3+0.4 Backed by cash__ ;; A deposit, or the // cash value of // life insurance
text @norm On the bank's __@norm+0.3 normal terms__
--- @mor
# What about __@ti2 a mortgage__?
[left 38]
image house 1:1 w=460
[right]
list
- (v@m1b) @m1 You had it __@m1+0.4* before__ the bank was a client, // or before you were covered: keep it
- (x@m2b) @m2 You take one out __@m2+0.3=yellow* now__: impaired
list plain
- @pay The old one has to stay __@pay+0.6 paid on time__
- @stu It is the same for __@stu+0.5 a student loan__
```

[ti0] Owing money to a client is a tie, too, [ln1] so a loan from a client normally impairs independence, [ln3] and so does a loan to one. [ln2] But what if the client is a bank? [some] The Code lets you have [ti1] a few kinds of loans, [norm] on the bank's normal terms. [l1] A car loan that's secured by the car. [l2] Credit cards, if all you owe on them is [l2b] $10,000 or less by the due date. [l3] And a loan that's backed by cash, like a deposit, or the cash value of a life insurance policy. [mor] And [ti2] a mortgage? [m1] If you had it before the bank became a client, or before you became covered, [m1b] you can keep it, [pay] as long as you pay on time. [stu] It's the same for a student loan. [m2] But if you take one out now, from the bank that you audit, [m2b] independence is impaired.

## Their families (family)

```screen
# There are __@ti1 two circles__ of family
buckets h=210
- @imm ![couple] __@imm+0.3* Immediate family__
  - @sp A spouse, or __@sp2 a spousal equivalent__
  - @dep __@dep+0.4 Dependents__: people you support
  - @imm2 __@imm2+0.4 The same rules__ as you
- @rel ![vera-brother] __@rel+0.4* Close relatives__
  - @par Parents, brothers, and sisters
  - @kid Children who are not dependents
  - @rel2 __@rel2+0.3 Easier rules__
--- @two
# For close relatives, __@ti2 two things__ matter
cards h=230
- @key ![desk] __@key+0.4* A key position__ ;; Like CEO, CFO, or controller: // it __@key2 shapes the statements__
- @int ![stake] __@int+0.6* A financial interest__ ;; __@mt Material to them__, and you know it, // or it gives them __@int2 significant influence__
text @ware Eli's father runs the warehouse of Polar Inc.: __@ware2 not a key position__
--- @bro
# The same brother, and __@ti3 two answers__
table Vera's brother | If she is on the team | If she is only in the office
- @b1 Is the __@b1+0.6 controller__ of Polar Inc. | @b1a Impaired | @b1b Impaired
- @b2 Owns 1%, __@b2+2.0 material to him__ | @b2a Impaired | @b2b __@b2b* Not impaired__
list plain
- @inf Only in the office? It takes both: // material to him, and __@inf2* significant influence__
- @hk It is the same for __@hk+0.4 somebody like Hank__
```

Now, their families. There are [ti1] two circles. [imm] The first is immediate family: [sp] a husband or a wife, or somebody in the same place, called [sp2] a spousal equivalent, [dep] and your dependents. [imm2] They follow the same rules as you do. If Eli's wife owns one share, that's a problem. [rel] The second circle is close relatives: [par] your parents, your brothers and sisters, [kid] and children who don't depend on you. [rel2] The rules are easier for them. [two] Only [ti2] two things matter. [key] One is a key position, like {CEO|C E O}, {CFO|C F O}, or controller, [key2] a job that shapes the financial statements. A husband or a wife can't have a job like that, either. [ware] But if Eli's father runs Polar's warehouse, [ware2] that isn't one. [int] The other is a financial interest in the client. Either it's [mt] material to them, and you know it, [int2] or it gives them significant influence. [bro] And here, your own job changes [ti3] the answer. [b1] Say that Vera's brother is Polar's controller. [b1a] On the team, or [b1b] just in the office, it's impaired. [b2] Now say that he only owns 1% of Polar, but it's material to him. [b2a] If Vera's on the team, that's enough. [b2b] If she's just in the office, it isn't. [inf] Then it also has to give him [inf2] significant influence. [hk] And it's the same for somebody like Hank, who can influence the audit.

## A job at the client (jobs)

```screen
# Can you __@ti0 work for both__ at once?
[left 38]
image handshake 1:1 w=480
[right]
list
- (x@bo1) @bo1 A covered member, // in __@bo1+1.2=yellow any job__ at the client
- (x@bo2) @bo2 A partner or a professional employee, // in __@bo3=yellow a key position__ there
small @bo4 There are a few narrow exceptions
--- @eli
# Polar Inc. offers Eli __@ti1 a job__
[left 38]
image job-offer 1:1 w=500 | @eli Eli
[right]
list numbers
- @j1 He __@j1+0.3 tells the firm__
- @j2 He __@j2+0.3* steps off the audit__
- @j3 Until he __@j3+1.0 turns it down__, or leaves
text @hop You can't audit a client // that you __@hop+1.2=yellow hope to work for__
--- @fmr
# Leo leaves, and becomes __@ti2 the client's CFO__
[left 38]
image former-partner 1:1 w=500
[right]
big @cut He has to be __@cut+0.8 truly separate__
list ticks
- @c1 What the firm still owes him // is __@c1b* immaterial to the firm__
- @c2 It follows __@c2+0.4* a fixed formula__, // and not the firm's profits
- @c3 He takes __@c3+0.4* no part__ in the firm's // business, and does not seem to
--- @wt
# And does he have to __@ti3 wait a while__ first?
[left 38]
image hourglass 1:1 w=440
[right]
list plain
- @wt1 The AICPA's Code sets // __@wt1+0.8=yellow* no waiting time__
- @saf But he knows how the firm audits, // so it may have to __@saf2 change the team__
small @wt2 The SEC has a waiting time for public companies: another video
```

[ti0] Can you work for the client and the firm at the same time? [bo1] A covered member can't work for the client at all. [bo2] And nobody else on the professional staff can have [bo3] a key position there. [bo4] There are only a few exceptions. [eli] So what if Polar offers Eli [ti1] a job, and he's interested? [j1] First, he has to tell the firm. [j2] Then he steps off the audit. [j3] And he stays off, until he's turned the job down, or he's gone. [hop] You can't audit a client that you hope to work for. [fmr] Now say that Leo leaves the firm, and becomes [ti2] Polar's {CFO|C F O}. That's allowed, [cut] if he's truly separate from the firm. [c1] What the firm still owes him, like a pension, has to be [c1b] immaterial to the firm. [c2] It has to follow a fixed formula, and not the firm's profits. [c3] And he can't take any part in the firm's business, or even seem to. [wt] And does he have to [ti3] wait a while first? [wt1] The AICPA's Code doesn't set a time. [wt2] For public companies, the SEC does. [saf] But Leo knows how the firm audits, so it may have to [saf2] change the team.

## Between two audits (period)

```screen
# Tom owned the shares __@ti1=yellow between two audits__
timeline 0..12 pad=0
- @r1 2.4 w=290 __@r1+0.8 March__ ;; Year 1 report
- @buy 5.2 w=250 __@buy+0.2 June__ ;; Tom buys
- @sell 7.8 w=290 __@sell+0.2 September__ ;; Tom sells
- @l2 10.2 w=290 __@l2+0.8 October__ ;; Year 2 letter
- @eng span gray row=2 0..12 Polar Inc. is the firm's client
- @tom span green 5.2..7.8 Tom's shares
list plain
- @no Independence is __@no+0.4=yellow* impaired__
- @run The period __@run+0.4* does not stop__ between two audits
--- @pe
# When does __@ti3 the period__ start, and when does it end?
table The period | What it takes | If both happen
- @nw1 __@nw1+0.3 Starts__ | We __@nw2 sign the first letter__, // or we __@nw3 begin the work__ | __@nw5* Whichever is first__
- @pn __@pn+0.3 Ends__ | One side __@run2 says that it is over__, // or __@rp the report is issued__ | __@run3* Whichever is later__
--- @new
# A __@ti2 brand new client__ is different
[left 38]
image ski-factory 1:1 w=500
[right]
list plain
- @nw4 Sold your shares // __@nw4+1.2 before the period started__? // __@nw6* No problem__
- @nw7 Even if you had them during // __@nw7+1.4 the year that we audit__
```

One more trap, and it's about time. Maya's husband is Tom. [r1] In March, the firm issues its report on Polar's Year 1 statements. [buy] In June, Tom buys some of Polar's stock. [sell] In September, he sells it. [l2] And the letter for the Year 2 audit comes in October. So he only had the shares [ti1] between two audits. [tom] Is that all right? [no] No, it's impaired. [eng] [run] The period doesn't stop and start again with each audit. [pe] So [ti3] when does it start, and when does it end? [nw1] It starts when you [nw2] sign the first engagement letter, or when you [nw3] begin the work. If you begin before you sign, the work counts, because it's [nw5] whichever comes first. [pn] And it ends when one side [run2] says that it's over, or when [rp] the report is issued. This time, it's [run3] whichever comes later. [new] So [ti2] a brand new client is different. [nw4] If you sold your shares before the period started, [nw6] you're fine, [nw7] even if you had them during the year that you're about to audit.

## Recap (recap)

```screen
# Look at __@ti1 the person__ before the shares
recap
- @r1 :user-check: Covered | The team, __@r1c anyone who can influence it__, __@r1d 10 hours__ // of other work, __@r1e partners in the office__, __@r1b* and the firm__
- @r2 :heart: Immediate family | __@r2b* The same rules__ as you
- @r3 :users: Close relatives | __@r3b* A key position__, or an interest __@r3c* material to them__
- @r4 :scroll-text: Direct interest | Impaired __@r4b* at any size__
- @r5 :chart-pie: Indirect interest | Impaired only if it is __@r5b* material to you__
- @r6 :calendar-range: The period | As long as it is a client, __@r6b* even between audits__
```

So when you get one of these, look at [ti1] the person before you look at the shares. [r1] Is it a covered member? That's the team, [r1c] anyone who can influence it, a partner or a manager with [r1d] 10 hours of other work, [r1e] partners in the lead partner's office, [r1b] and the firm. [r2] Is it immediate family? [r2b] The same rules. [r3] Is it a close relative? Look for [r3b] a key position, or an interest that's [r3c] material to them. [r4] Then look at what they have. A direct interest is a problem [r4b] at any size, [r5] and an indirect one only if it's [r5b] material to you. [r6] And it counts for as long as the company is a client, [r6b] even between two audits.

## Send-off (outro)

[links] Now you can go through a whole firm, person by person. [next] Next time, the client starts asking for favors: keep our books, sign our checks, and take this gift.
