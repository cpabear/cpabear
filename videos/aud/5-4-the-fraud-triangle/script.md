---
number: 5.4
title: The fraud triangle // and the clerk who paid himself
subtitle: A reason, a chance, and an excuse
bear: camera
voice: Rob
spoken: shine
links: Fraud Risk: the chapter, practice questions, and a simulation
---

## What makes it fraud (hook)

```screen
# Fraud is a misstatement made __@pur* on purpose__
cards h=300
- @err ![careless] An error ;; __@nom Nobody meant it__
- @hid ![fake-receipt] Fraud ;; Somebody meant it, // and __@hide=yellow hides it__
--- @kos
# It can get __@big very big__
logo koss
[left 38]
image headphones 1:1 w=460
[right]
big Koss makes headphones
list plain
- @k0 A senior accounting officer __@stl stole from it__
- @k0b From fiscal 2005 to __@dec December 2009__
--- @k1
# It __@ti1=yellow kept getting bigger__
logo koss
columns h=420 $ lines=1
- @k1 gray Fiscal 2008 | ((@m1=black $5.1 million))
- @k2 gray Fiscal 2009 | ((@m2=black $8.5 million))
- @k3 green July to December 2009 | ((@m3 $10.3 million))
small @k1 SEC, complaints against Koss and its former officer, 2010 and 2011
--- @tot
# Then Koss had to __@ti2 correct its statements__
logo koss
big @tot __@tot+0.6* More than $30 million__ was gone
timeline 0..36 pad=0
- @c1 year green 0..12 Fiscal 2008
- @c1 year green 12..24 Fiscal 2009
- @c2 year green 24..33 Fiscal 2010
- @c1 span green 0..24 __@c1+0.6 Two whole years__
- @c2 span green 24..33 __@c2+0.6 Three quarters__
text @ple The officer __@ple+0.5 pleaded guilty__
```

What makes something fraud? If [err] somebody types a wrong number [nom] by accident, that's an error. Fraud is a misstatement that somebody makes [pur] on purpose. [hid] They want to fool you, and they try to [hide] hide it from you, too. [kos] And it can get [big] very big. Koss makes headphones, in Milwaukee. [k0] For years, a senior accounting officer [stl] stole from it, [k0b] until [dec] December 2009. [k1] In fiscal 2008, the officer took [m1] $5.1 million. [k2] The next year, [m2] $8.5 million. [k3] And in less than six months after that, [m3] $10.3 million. It kept [ti1] getting bigger. [tot] Altogether, more than $30 million was gone, [ple] and the officer pleaded guilty. Koss had to [ti2] correct its financial statements, [c1] for two years, and [c2] three quarters of the next one. [title] In this video, we'll meet a clerk who [dale] pays himself. We'll see [triangle] the three things that you usually find behind a fraud, [steps] what an auditor has to do about it, [match] how you'd catch him, and [tell] who you'd have to tell.

## Two kinds of fraud (kinds)

```screen
# One kind makes the company __@bet look better__
[left 38]
image pumps-profit 1:1 w=500
[right]
big @fr __@fr+0.5* Fraudulent financial reporting__
list plain
- @fs Such as __@fs+0.8 sales that never happened__
- @mg Usually __@mg+0.4 management__ does it
- @nob Nobody has to __@nob+0.5 take any money__
--- @ma
# The other kind is __@st stealing__
[left 38]
image kept-money 1:1 w=500
[right]
big @ma __@ma+0.5* Misappropriation of assets__
list plain
- @any __@any+0.3 Any employee__ can do it, at any level
- @too Hiding it can make // __@too+1.4 the statements wrong__
--- @hard
# Both are __@ti1=yellow harder to find__ than an error
[left 38]
image covered-eyes 1:1 w=480
[right]
list plain
- @cov Somebody __@cov+0.3 is hiding it__
- @col Sometimes, __@col+0.4 several people help__
- @top The hardest to find: __@top+0.6* fraud by management__
- @goc They can __@goc go around the controls__
--- @ra
# What the auditor __@ti2 promises__
list
- (v@ra1) @ra1 Gets __@ra1+0.4* reasonable assurance__ that the statements have // no material misstatement, from __@fe fraud or error__
- (x@gua) @gua Does __@gua+0.3=yellow not guarantee__ it
- (x@leg) @leg Does __@leg+0.4=yellow not decide__ if somebody broke the law
- (v@mw) @mw Looks for fraud that makes the statements __@mw+0.1 materially wrong__
small @ra1 AICPA standards for a nonissuer, and PCAOB standards for an issuer
```

For an auditor, there are two kinds of fraud. [fr] One is fraudulent financial reporting. [fs] It's things like sales that never happened, [mg] and it's usually management that does it. [nob] Nobody has to take any money. They just make the company [bet] look better than it is. [ma] The other one is misappropriation of assets. [st] That's stealing, and [any] any employee can do it, at any level. It's what happened at Koss, and it's what our clerk does. [too] And somebody has to cover up the missing money, so the statements can go wrong, too. [hard] Both kinds are [ti1] harder to find than an error, because [cov] somebody hides them. [col] Sometimes a few people work together. [top] And the hardest one to find is fraud by management, because they can [goc] go around the controls, and tell other people what to do. [ra] So what does an auditor [ti2] promise? [ra1] Reasonable assurance that there's no material misstatement in the statements, from [fe] fraud or from error. [gua] That isn't a guarantee. [leg] And you don't decide if somebody broke the law. You look for fraud that makes the statements [mw] materially wrong.

## Meet Dale (dale)

```screen
# What is __@ti1=yellow wrong__ with this bill?
[left 52]
doc Evergreen Office Supply ;; Invoice 118
- @a Bill to | Sloth Security
- @b For | Printer paper
- @c Amount | __@c+0.3 $5,000__
- @d Approved by | __@d+0.4 D. Burrow__
[right]
image alarm-install 1:1 w=460 ;; Sloth Security puts in alarms
--- @no
# There is __@ns=yellow no such supplier__
svg h=560
<picture name="dale-prints" x="230" y="500" width="440" height="440" />
<picture name="office" x="1350" y="500" width="400" height="440" />
<text x="230" y="552" text-anchor="middle" font-weight="500" hl="who">Dale Burrow, a clerk</text>
<text x="1350" y="552" text-anchor="middle" font-weight="500">Sloth Security</text>
<arrow x="500" y="150" width="600" class="gray" data-at="pr" text="A made-up bill" />
<arrow x="500" y="330" width="600" class="green" way="back" data-at="gt" text="$5,000" />
```

Here's a bill for printer paper. [a] It goes to Sloth Security, which puts in alarms for stores. [b] [c] It's for $5,000, and [d] somebody approved it, so Sloth paid it. You could look at this bill all day, and you wouldn't find [ti1] anything wrong. [no] But no paper ever came, because [ns] there's no such supplier. [who] Dale Burrow is a clerk in Sloth's accounting office. [pr] He printed this bill at home, and he approved it at work. [gt] And the $5,000 went to him.

## Three sides (triangle)

```screen
# First, __@ti1 a reason__
[left 38]
image worried 1:1 w=480
[right]
svg h=270
<path d="M150 20L20 240L280 240Z" stroke="var(--line)" stroke-width="10" stroke-linejoin="round" fill="none" />
<path d="M20 240L150 20" data-at="p" data-fx="draw" stroke="var(--green)" stroke-width="14" stroke-linecap="round" fill="none" />
<text x="350" y="120" font-weight="500" hl="p+0.4*">Pressure</text>
<text class="ax" x="350" y="178">Also called an incentive</text>
list plain
- @d0 Dale owes __@d1 $38,000__ on his credit cards
- @d0b And he __@d0b+0.3 has not told anybody__
--- @o
# Then, __@ti2 a chance__
[left 38]
image typing 1:1 w=480
[right]
svg h=270
<path d="M150 20L20 240L280 240Z" stroke="var(--line)" stroke-width="10" stroke-linejoin="round" fill="none" />
<path d="M20 240L150 20" stroke="var(--text)" stroke-width="10" stroke-linecap="round" fill="none" />
<path d="M150 20L280 240" data-at="o" data-fx="draw" stroke="var(--green)" stroke-width="14" stroke-linecap="round" fill="none" />
<text x="350" y="120" font-weight="500" hl="o+0.4*">Opportunity</text>
<text class="ax" x="350" y="178">Nobody is watching</text>
list plain
- @o1 One person can __@o1+0.6 add a supplier__
- @o2 And __@o2+0.2 approve its bills__
--- @r
# And __@ti3 an excuse__
[left 38]
image dale-excuse 1:1 w=480
[right]
svg h=270
<path d="M20 240L150 20L280 240" stroke="var(--text)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
<path d="M280 240L20 240" stroke="var(--line)" stroke-width="10" stroke-linecap="round" fill="none" />
<path d="M280 240L20 240" data-at="r" data-fx="draw" stroke="var(--green)" stroke-width="14" stroke-linecap="round" fill="none" />
<text x="350" y="120" font-weight="500" hl="r+0.4*">Rationalization</text>
<text class="ax" x="350" y="178">Also called an attitude</text>
big @r1 "They've __@r1+0.9=line underpaid me__ // __@r1+1.7=line for years__."
--- @all
# Together, they are __@ft* the fraud triangle__
svg h=600
<path d="M790 50L530 460L1050 460Z" data-at="all" data-fx="fade" data-hide="1" fill="var(--tint)" />
<path d="M790 50L530 460L1050 460Z" stroke="var(--green)" stroke-width="12" stroke-linejoin="round" fill="none" />
<text x="590" y="220" text-anchor="end" font-weight="500" hl="w1">A reason</text><text class="ax" x="590" y="274" text-anchor="end">Pressure, or an incentive</text>
<text x="990" y="220" font-weight="500" hl="w2">A chance</text><text class="ax" x="990" y="274">Opportunity</text>
<text x="790" y="530" text-anchor="middle" font-weight="500" hl="w3">An excuse</text><text class="ax" x="790" y="584" text-anchor="middle">Rationalization, or an attitude</text>
```

Why would somebody like Dale do that? When there's fraud, you'll usually find the same three things behind it. [p] One is pressure, or an incentive. [d0] Dale owes [d1] $38,000 on his credit cards, [d0b] and he hasn't told anybody. That's [ti1] his reason. [o] Two is opportunity. At Sloth, [o1] the same person can add a new supplier, [o2] and approve its bills. So Dale can make one up and pay it, and nobody else has to look. That's [ti2] his chance. [r] Three is rationalization, and the exam may call it attitude. Dale doesn't think that he's a thief. He tells himself, [r1] "They've underpaid me for years, so they owe me this." That's [ti3] his excuse. [all] So look for [w1] a reason, [w2] a chance, and [w3] an excuse. Those are the three sides of [ft] the fraud triangle.

## The side a company can change (chance)

```screen
# Controls work mainly on __@ti1 one side__
svg h=580
<path d="M790 50L530 460" stroke="var(--text)" stroke-width="12" stroke-linecap="round" fill="none" />
<path d="M530 460L1050 460" stroke="var(--text)" stroke-width="12" stroke-linecap="round" fill="none" />
<path d="M790 50L1050 460" stroke="var(--green)" stroke-width="12" stroke-linecap="round" fill="none" />
<path d="M872 180L958 315" data-at="yes" data-fx="fade" data-hide="1" stroke="#ffffff" stroke-width="30" fill="none" />
<g data-at="no1"><text x="590" y="220" text-anchor="end" font-weight="500">A reason</text><text class="ax" x="590" y="274" text-anchor="end">Sloth cannot pay his cards</text></g>
<g data-at="yes"><text x="1010" y="220" font-weight="500" hl="yes+0.6*">A chance</text><text class="ax" x="1010" y="274">Somebody else</text><text class="ax" x="1010" y="322" hl="aln">approves the bills</text></g>
<g data-at="no2"><text x="790" y="526" text-anchor="middle" font-weight="500">An excuse</text><text class="ax" x="790" y="576" text-anchor="middle">Sloth cannot change his mind</text></g>
--- @kr
# The SEC said Koss's rule had __@ti2=yellow a way around it__
logo koss
svg h=430
<text x="0" y="40" font-weight="500" data-at="inv">An invoice of $5,000 or more</text>
<arrow x="0" y="66" width="640" class="gray" data-at="inv" text="Asks for the money" />
<picture name="stamp" x="800" y="190" width="200" height="190" data-at="ceo" />
<arrow x="960" y="66" width="540" class="gray" data-at="ceo+0.6" text="The CEO had to approve it" />
<text x="0" y="280" font-weight="500" data-at="wire" hl="wire+0.5=yellow">A wire transfer, or a cashier's check</text>
<arrow x="0" y="306" width="1500" class="green" data-at="ninv" text="Not an invoice, so the rule missed it" />
text @oct October 2009 alone: __@sev 17 wires__, for __@amt about $1.5 million__
small @kr SEC, complaints against Koss and its former officer, 2010 and 2011
--- @what
# What would __@ti3 you__ rather steal?
cards h=320
- @beam ![steel-beams] Steel beams ;; __@hvy Heavy__, and hard to carry
- @ctl ![small-controllers] Controllers, $2,000 each ;; __@ctl+0.8=yellow* Small, worth a lot__, // and __@lkd=yellow easy to take__
--- @vac
# Who __@nev=yellow never takes a vacation__?
[left 38]
image hammock 1:1 w=480
[right]
list plain
- @aw Somebody who hides something // __@aw+0.4 cannot be away__
- @sub Somebody else does the job, // and __@sub+1.5 may find it__
- @prf It is __@prf+0.3* a warning sign__, not proof
```

Say that you run Sloth. Which side can you change? [no1] You can't pay off Dale's cards, and [no2] you can't change his mind. [yes] But you can have somebody else approve the bills. Then [aln] Dale can't do this alone, and his chance gets a lot smaller. So controls work mainly on [ti1] opportunity. [kr] And they only help if there's [ti2] no way around them. Go back to Koss. [ceo] The SEC said that the CEO had to approve [inv] every invoice of $5,000 or more. [wire] But the officer used wire transfers and cashier's checks, and [ninv] those aren't invoices. [oct] In one month, October 2009, there were [sev] 17 wires, for [amt] about $1.5 million. [what] It also matters what there is to steal. [ti3] Which of these would you take? [beam] A steel beam is [hvy] heavy, and hard to carry. [ctl] But one of these controllers is worth $2,000, and it fits in a backpack. [lkd] If it's in a room that nobody locks, the risk is even higher. [vac] And notice who [nev] never takes a vacation. [aw] Somebody who's hiding something can't be away, [sub] because then another person does their job, and may find it. [prf] That doesn't prove anything. But it's a warning sign.

## Which side is it? (sort)

```screen
# At Polar Inc., __@ti1 three facts__
cards h=250
- @q1 ![bank] __@q1+1.7 If profit drops__, // the bank can want // its money back ;; __@g1 A reason__ ;; __@a1b* Pressure__
- @q2 ![empty-board] The board // __@q2+0.7 has not met // since March__ ;; __@g2 A chance__ ;; __@a2b* Opportunity__
- @q3 ![boss] The CEO says // __@q3+0.6 rules are for // accountants__ ;; __@g3 An excuse__ ;; __@a3b* Attitude__
--- @rf
# They are __@ti2* fraud risk factors__
[left 38]
image magnifier 1:1 w=480
[right]
list
- (x@np) @np They do __@np+0.3=yellow not prove__ that there is fraud
- (v@lk) @lk They tell you __@lk+0.3 where to look__
```

Let's try it on [ti1] another client. Polar Inc. cans fish, and we hear three things there. [q1] The bank can ask for its loan back if profit drops. That gives management [g1] a reason to make profit look better, [a1b] so it's pressure. [q2] The board of directors hasn't met since March. Nobody's watching, and that's [g2] a chance, [a2b] so it's opportunity. [q3] And the CEO likes to say that rules are for accountants. There's [g3] the excuse, already made. [a3b] That's attitude. [rf] The exam calls facts like these [ti2] fraud risk factors. [np] They don't prove that there's fraud. [lk] They tell you where to look.

## Before you know about Dale (steps)

```screen
# What we do __@ti1 before we know__
svg h=520
<trail y="330" stops="s1 210, s2 600, s3 990, s4 1380" />
<picture name="magnifier" x="210" y="280" width="270" height="270" data-at="s1" />
<picture name="team" x="600" y="280" width="270" height="270" data-at="s2" />
<picture name="explains-books" x="990" y="280" width="270" height="270" data-at="s3" />
<picture name="search" x="1380" y="280" width="270" height="270" data-at="s4" />
<g data-at="s1"><text x="210" y="424" text-anchor="middle" font-weight="500" hl="s1+0.4*">Doubt</text><text class="ax" x="210" y="476" text-anchor="middle">Even an honest client</text></g>
<g data-at="s2"><text x="600" y="424" text-anchor="middle" font-weight="500" hl="how*">Talk</text><text class="ax" x="600" y="476" text-anchor="middle">The whole team</text></g>
<g data-at="s3"><text x="990" y="424" text-anchor="middle" font-weight="500" hl="s3+0.4*">Ask</text><text class="ax" x="990" y="476" text-anchor="middle">Not just management</text></g>
<g data-at="s4"><text x="1380" y="424" text-anchor="middle" font-weight="500" hl="odd*">Look</text><text class="ax" x="1380" y="476" text-anchor="middle">For odd numbers</text></g>
--- @sup
# This number __@ti2=yellow does not make sense__
[left 52]
columns h=440 $
- (legend) gray Office supplies at Sloth Security
- @y1 Year 1 | 120000
- @y2 Year 2 | 210000
[right]
big @up Up __@up+0.3 $90,000__
text @wy __@wy+0.3=yellow Nobody can say why__
--- @nm
# So we __@ti3 name the risk__
[left 38]
image fake-receipt 1:1 w=480
[right]
big @mk Somebody may have // __@mk+0.4 made up a supplier__
list plain
- @sig A fraud risk is always // __@sig+0.6* a significant risk__
- @dsg So we look at __@dsg+0.3 the controls__ over it: // __@dw designed well__, and __@us in use__?
```

Now, [ti1] go back to the day before anybody knows about Dale. We're Sloth's auditors. What do we have to do? [s1] We start with doubt. Maybe Sloth has been honest for ten years. We don't count on that. [s2] Then the partner and the team sit down, and talk about [how] how somebody could steal here, or make up sales, and how they'd hide it. [s3] We ask questions. We ask management, the board, and internal audit, and other people who work there. [s4] And we look for numbers that [odd] don't make sense. [sup] Here's one. Office supplies went from [y1] $120,000 [y2] to $210,000. [up] That's $90,000 more, for the same people in the same office, [wy] and nobody can tell us [ti2] why. [nm] So we [ti3] name the risk. [mk] Somebody may have made up a supplier. [sig] And a fraud risk is always a significant risk. [dsg] So we have to look at the controls over it, too: are they [dw] designed well, and is anybody [us] really using them?

## Two risks on every list (always)

```screen
# The first one is __@ti1 revenue__
[left 38]
image register 1:1 w=480
[right]
big @pr0 We __@pr0+0.9* presume a risk of fraud__ // in revenue
list plain
- @prs It is usually __@prs+0.2 the biggest number__
- @reb We can drop it __@reb+0.8 if it does not fit__
- @wd Then we __@wd+0.2 document why__
--- @ovr
# And the second one is __@ti2 the boss__
[left 38]
image boss 1:1 w=480
[right]
big @ovr __@ovr+0.4* Management override__
list plain
- @goa Management __@goa+0.2 goes around the controls__
- (x@nvr) @nvr We can __@nvr+0.6=yellow* never drop it__
- @nxt It takes __@nxt+0.3 three tests__, in every audit
```

Two fraud risks are on our list before we even start. [ti1] The first is revenue. [pr0] We have to presume that there's a risk of fraud in it, because it's usually [prs] the biggest number, and it's the one that everybody watches. [reb] We can drop that one if it really doesn't fit our client, say, a company with one simple kind of rent. [wd] Then we document why. [ovr] The second is management override. [goa] That's when [ti2] the boss goes around the controls. [nvr] And that one, we can never drop. [nxt] It takes three tests, in every audit, and the next video shows you all three.

## A test that fits the scheme (match)

```screen
# The test has to __@ti1* fit the scheme__
[left 38]
image warehouse 1:1 w=480
[right]
list
- (x@cnt) @cnt Count every box? You will // __@nvf=yellow never find a fake supplier__
- (v@get) @get Follow the money: __@get+0.6* it has to // get to the thief__
--- @l1
# Two lists, and __@ti2 one address on both__
[left 46]
doc Sloth's suppliers ;; Who it pays
- @l1 Otter Freight | 4 Dock Road
- (hl@e1) @l1 Evergreen | 12 Elm Lane
- @l1 Lynx Paint | 9 Harbor Road
[right]
doc Sloth's employees ;; Who works there
- @l2 A. Finch | 7 Hill Street
- @l2 M. Ito | 31 Oak Lane
- (hl@e2) @l2 D. Burrow | 12 Elm Lane
--- @pull
# That is __@gap all of the extra $90,000__
eq @pull 18 bills | @five × $5,000 | @n90 = ((@n90+0.2 $90,000))
stack max=210000 Office supplies, Year 1
- @pull gray 120000 $120,000
stack max=210000 Office supplies, Year 2
- @n90 gray 120000 $120,000 ;; The same as Year 1
- @gap green 90000 $90,000 ;; Evergreen
--- @oth
# __@ti3 Other schemes__ need other tests
table Somebody may be | So we
- @c1 Taking cash | __@c1b Count it__, near year-end
- @c2 Keeping what customers pay, // and hiding it with false credits | __@c2b Ask the customers__ // about those credits
- @c3 Paying workers // who do not exist | Look for __@c3b one bank account // with two names__
--- @sur
# And do something __@ti4 they do not expect__
[left 38]
image surprise-count 1:1 w=500
[right]
list plain
- @su1 Test an account // that we __@su1+0.5 usually skip__
- @su2 Count at a warehouse // __@su2+0.5 without telling them first__
```

So how do we find a fake supplier? [cnt] We could count every box in the warehouse, and [nvf] we'd never find one. A test has to [ti1] fit the scheme. Think about it from the thief's side. [get] The money has to get to him somehow. [l1] So we take the list of suppliers, with their addresses and bank accounts. [l2] We take the list of employees. We have a computer look for a match, [ti2] and there it is. Evergreen is at [e1] 12 Elm Lane, [e2] and so is Dale. [pull] We pull every bill from Evergreen, and there are 18 of them, [five] at $5,000 each. [n90] That's $90,000, [gap] exactly what office supplies went up by. [oth] [ti3] Other schemes need other tests. [c1] If somebody may be taking cash, [c1b] count it, near year-end. [c2] If a clerk may be keeping what customers pay, and hiding it with false credits, [c2b] ask the customers about those credits. [c3] If there may be workers on the payroll who don't exist, [c3b] look for two names with one bank account. [sur] And in every audit, do something that [ti4] they don't expect. [su1] Test an account that you usually skip. [su2] Or count at a warehouse without telling them first.

## Who has to know? (tell)

```screen
# It is not material, so __@ti1=yellow can we let it go__?
stack max=400000 What Dale took
- @m9 green 90000 __@m9+0.3 $90,000__
stack max=400000 Materiality for Sloth Security
- @m4 gray 400000 __@m4+0.3 $400,000__
list
- (x@nope) @nope No. It is __@iso=yellow* usually not a one-time thing__
- (!@els) @els What else did he touch, and __@tru who can we still believe__?
--- @t1
# __@ti2 Who hears__ about it
buckets h=190
- @t1 ![boss] __@t1+0.8* Management__
  - @t1b __@t1b+0.2 Any__ fraud
  - @soon At the right level, and __@soon+0.2 soon__
- @t2 ![board] __@t2+0.4* The board, or its audit committee__
  - @w1 Fraud by __@w1+0.2 management__
  - @w2 Somebody with a __@w2+0.4 big role in the controls__
  - @w3 Or a __@w3+0.3 material misstatement__
--- @t3
# Outside the company, __@ti3* ordinarily nobody__
[left 38]
image locked-files 1:1 w=480
[right]
big What we know is confidential
list plain
- @exc Unless __@exc+0.2 a law__ says that we have to
- @sbp Or __@sbp+0.1 a subpoena__ does
- @wdr If management will not act, we ask // if we __@wdr+0.9 can stay on the job__
```

[m9] So Dale took $90,000. [m4] Materiality for Sloth is $400,000. Can we [ti1] let it go? [nope] No. Somebody who does this usually [iso] doesn't do it just once. [els] So we ask what else he touched, and [tru] who we can still believe. And we have to tell somebody. [t1] [ti2] Management comes first, and that's for [t1b] any fraud, even a small one. We go to the right level, [soon] and we don't wait. [t2] The board, or its audit committee, hears about it too if it's [w1] management, or [w2] somebody with a big role in the controls, or [w3] if it makes the statements materially wrong. Dale approves payments, so they hear about Dale. [t3] And outside the company? [ti3] Ordinarily, nobody. What we know about a client is confidential, unless [exc] something like a law [sbp] or a subpoena says that we have to tell. [wdr] And if management won't do anything about it, we ask ourselves if we can stay on the job at all.

## A reason, a chance, an excuse (recap)

```screen
# What to remember about fraud
recap
- @r1 :theater: Two kinds | __@z1* False reporting__, and __@z1b* stealing__
- @r2 :triangle: Three sides | __@z2* A reason, a chance, and an excuse__
- @r3 :lock: Controls | They work mainly on __@z3* the chance__
- @r4 :scale: Every fraud risk | It is __@z4* a significant risk__
- @r5 :list-checks: Before you start | __@z5* Revenue__, and management override
- @r6 :megaphone: Any fraud you find | __@z6* Tell management__
```

So, [r1] there are two kinds of fraud, [z1] false reporting, and [z1b] stealing. [r2] There are three sides: [z2] a reason, a chance, and an excuse. [r3] Controls work mainly on [z3] the chance. [r4] Every fraud risk is [z4] a significant risk. [r5] Two of them are there before you start: [z5] revenue, and management override. [r6] And any fraud that you find, [z6] you tell management, even a small one.

## Where to go next (outro)

So when you hear something odd about a company, ask if it's a reason, a chance, or an excuse. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on fraud risk factors. [next] Dale needed a gap in the controls. The boss can walk right around them. In the next video, somebody makes a journal entry late at night, after the books are closed, and we find out why. [date] See you there.
