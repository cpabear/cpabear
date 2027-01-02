---
number: 4.1
title: Co-sureties: // who pays how much
subtitle: One debt, three signatures, and one phone call
bear: high-five
voice: Reece
spoken: shine
---

## Three signatures on one debt (hook)

```screen
# A __@su* surety__ promises to pay somebody else's debt
[left 40]
image three-signers 1:1 w=520
[right]
big @two Two or more, for the same debt: // __@co* co-sureties__
list plain
- @dec __@dec+0.2 Who pays__ the lender?
- @hm And __@hm+0.2 how much__?
--- @sba
# Small business owners __@ti2 often have to do it__
[left 38]
image openday 1:1 w=480
[right]
big @ag The __@ag2 Small Business // Administration__ (SBA)
list plain
- @bk Backs loans that // __@bk+0.6 banks make__ to small businesses
- @num About __@n56 56,000 loans__ in a year, // in its main program
small SBA results, year to September 30, 2026
--- @rul
# Its rule is about __@ti3 the owners__
[left 38]
image government 1:1 w=470
[right]
big @own Own __@own2* 20% or more__?
text @q "Holders of at least a 20 percent ownership interest __@gen=line generally must guarantee__ the loan."
small SBA rules
```

A [su] surety is somebody who promises to pay another person's debt. [two] When two or more of them sign for the same debt, they're [co] co-sureties. And then there are two questions. [dec] Who pays the lender? [hm] And how much does each one bear in the end? [sba] For small businesses, [ti2] this happens all the time. [ag] A government agency, the [ag2] Small Business Administration, [bk] backs loans that banks make to them. [num] In its last fiscal year, its main program approved about [n56] 56,000 loans. [rul] And it has a rule about [ti3] the owners. [own] If you own [own2] at least 20% of the business, [q] [gen] you generally have to guarantee the loan. [title] In this video, [sign] three owners sign for one loan, and the business stops paying. We'll see [call limits] who the bank can ask, and for how much, [shares back] what each owner bears in the end, and [koala] what they can get from the borrower. Then the bank [release] lets one of them go. And at the end, [excuses] we'll see which reasons not to pay really work.

## Three owners sign for one loan (sign)

```screen
# Koala Inc. borrows __@hund $100,000__
[left 40]
image theater 1:1 w=520
[right]
list plain
- @koa Runs __@koa+0.6 a small movie theater__
- @need Needs __@need+0.6 new seats__, // and a bigger screen
--- @ow
# Its __@ti2 three owners__ sign for the loan
[left 48]
image shareholders 3:2 w=640 | @an Anna | @br Bruno | @cl Cleo
[right]
big @th Each one owns // __@th+0.3 a third__ of Koala Inc.
--- @amt
# They do not sign for __@amt+0.5=yellow the same amount__
cards h=290
- @a1 ![anna] __@a1+0.1 Anna__ ;; Up to __@a2* $100,000__
- @b1 ![bruno] __@b1+0.1 Bruno__ ;; Up to __@b2* $60,000__
- @c1 ![cleo] __@c1+0.1 Cleo__ ;; Up to __@c2* $40,000__
--- @wri
# The promise has to be __@wr2* in writing__
[left 38]
image contract 1:1 w=460
[right]
big @wp To pay __@wp2 somebody else's debt__
list plain
- @wp3 A spoken promise // __@wp3+0.6=yellow* is not enough__
--- @mp
# One exception: __@mp2* the main purpose rule__
[left 38]
image consultant 1:1 w=480
[right]
big @pop Koala Inc. buys its popcorn // from __@pop+1.4 another company__
list plain
- @pop1 That company promises // to pay, __@pop1+1 by phone__
- @pop2 Mostly to __@pop2+0.3 help itself__
- @pop3 So its spoken promise __@pop3+0.4 counts__
```

Koala Inc. [koa] runs a small movie theater. [need] It needs new seats, and a bigger screen, so it borrows [hund] $100,000 from a bank. The bank isn't sure that Koala can pay it back. [ow] So it turns to [ti2] the three owners, [an] Anna, [br] Bruno, [cl] and Cleo. [th] Each of them owns a third of the company. [amt] They all sign, but not for the same amount. [a1] Anna promises to pay up to [a2] $100,000. [b1] Bruno promises up to [b2] $60,000, [c1] and Cleo, up to [c2] $40,000. [wri] And they really do have to sign. [wp] A promise to pay [wp2] somebody else's debt has to be [wr2] in writing, [wp3] so saying yes over the phone isn't enough. [mp] There's one exception, called [mp2] the main purpose rule. [pop] Say that Koala buys its popcorn from another company, [pop1] and that company tells the bank by phone, "If Koala doesn't pay, we will." [pop2] It does that mostly to help itself, because Koala is its biggest customer. [pop3] Then the spoken promise counts.

## Who gets the first call? (call)

```screen
# Then Koala Inc. __@stp=yellow stops paying__
[left 34]
image theater 1:1 w=430
[right]
stack @loan max=100 The loan: $100,000
- @pd gray 20 __@pd+0.5 $20,000__ ;; Paid back
- @lf green 80 __@lf2* $80,000__ ;; Still owed
--- @ph
# The bank makes __@ti2 one phone call__
[left 38]
image phonecall 1:1 w=500 | @ann Anna
[right]
big @all Can it ask her for __@all2 all $80,000__?
list
- (v@pri) @pri Yes: she is __@pr2* primarily liable__ ;; As soon as Koala Inc. __@dfl defaults__
- (v@nos) @nos No need to __@ns2 sue Koala Inc.__ first
- (v@nn) @nn No need to __@nn2 tell Anna__ // about the default
--- @sbf
# A real form says it __@ti3 plainly__
[left 38]
image form 1:1 w=460
[right]
text @sq "Lender is __@sq2=line not required to seek payment__ // from any other source before // __@sq3=line demanding payment from Guarantor__."
small Small Business Administration, Form 148
--- @prom
# __@ti4 Three names__ for the promise
table Who signed | When the bank can ask
- @p1 __@p1+0.2 Surety__ | @p1b __@p1b+0.2* As soon as__ the borrower defaults
- @p2 __@p2+0.4 Guarantor of payment__ | @p2b __@p2b+0.1* As soon as__ the borrower defaults
- @p3 __@p3b Guarantor of collection__ | @p4 Only after it __@p4+0.4=yellow* tries to collect, // and fails__
```

[loan] For two years, Koala pays, and the loan goes down by [pd] $20,000. Then it [stp] stops. [lf] So there's [lf2] $80,000 left. [ph] The next morning, the bank makes [ti2] one phone call. It calls [ann] Anna, [all] and it asks for [all2] all of it. Can it do that? [pri] Yes. A surety is [pr2] primarily liable. That means that it's her debt, too, and the bank can ask for it as soon as Koala [dfl] defaults, which means that it doesn't pay on time. [nos] The bank doesn't have to [ns2] sue Koala first. [nn] It doesn't even have to [nn2] tell Anna that Koala missed a payment. [sbf] The Small Business Administration has a form for this, and it says so [ti3] plainly. [sq] Quote, "Lender is [sq2] not required to seek payment from any other source before [sq3] demanding payment from Guarantor." [prom] But read what somebody signed, because the exam uses [ti4] three names. [p1] A surety is liable [p1b] right away. [p2] So is a guarantor of payment. [p2b] There's no difference in the timing. [p3] But a [p3b] guarantor of collection makes a weaker promise. [p4] The bank has to try to collect from the borrower first, and fail.

## How much the bank can ask for (limits)

```screen
# The whole debt, __@ti1 up to each one's limit__
svg h=620
<g data-at="ln"><path d="M1120 54V610" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round" /><text x="1120" y="32" text-anchor="middle" hl="ln+0.4">Still owed: $80,000</text></g>
<g data-at="la"><picture name="anna" x="80" y="214" width="150" height="140" /></g>
<g data-at="la" data-fx="sweep"><bar x="210" y="84" width="898" height="56" class="green" /></g>
<g data-at="la"><bar x="1134" y="84" width="212" height="56" class="hatch" /></g>
<g data-at="la+0.4"><text x="210" y="192" hl="la+1.2">Anna: $80,000</text></g><g data-at="lah"><text class="ax" x="1138" y="192">Of her $100,000</text></g>
<g data-at="lb"><picture name="bruno" x="80" y="410" width="150" height="140" /></g>
<g data-at="lb" data-fx="sweep"><bar x="210" y="280" width="672" height="56" class="green" /></g>
<g data-at="lb+0.4"><text x="210" y="388" hl="lb2">Bruno: $60,000</text></g>
<g data-at="lc"><picture name="cleo" x="80" y="606" width="150" height="140" /></g>
<g data-at="lc" data-fx="sweep"><bar x="210" y="476" width="444" height="56" class="green" /></g>
<g data-at="lc+0.4"><text x="210" y="584" hl="lc2">Cleo: $40,000</text></g>
--- @pick
# Keep __@ti2 two questions__ apart
buckets h=210
- @pick ![bank] The bank and the owners
  - @pick2 The bank __@pick2+0.2* picks who pays__
  - @tot But no more than // __@tot2 $80,000 in all__
- @own ![shareholders] The three owners
  - @own1 They settle it __@own1+0.4 later__
  - @own2 By __@own2+0.3* each one's share__
```

So how much can the bank ask each one for? [ti1] The whole debt, but only up to the limit that they signed for. [ln] Koala still owes $80,000. [la] So that's the most that it can get from Anna, [lah] even though she signed for $100,000. [lb] If it calls Bruno, it has to stop at [lb2] $60,000. [lc] And with Cleo, it's [lc2] $40,000. [pick] Now keep [ti2] two questions apart. The first one is between the bank and the owners. [pick2] The bank picks who pays, and nobody can say, "I only owe my share." [tot] It just can't collect more than [tot2] $80,000 in all. [own] The second question is between the owners. [own1] It comes later, [own2] and that's where the shares matter.

## Each one's share (shares)

```screen
# Is it __@ti1 a third each__?
[left 48]
image shareholders 3:2 w=640
[right]
list
- (v@t0) @t0 Each one __@t0+0.2 owns a third__
- (x@t1) @t1 But they did not // __@t1+0.5=yellow promise the same amount__
--- @lim
# Divide each limit by __@ti2* all the limits__
stack @lim max=200 They promised __@lm2 $200,000__ in all
- @l1 green 100 __@l1b 50%__ ;; Anna: $100,000
- @l2 gray 60 __@l2b 30%__ ;; Bruno: $60,000
- @l3 gray 40 __@l3b 20%__ ;; Cleo: $40,000
stack @owe max=80 __@ow2* What is still owed__: $80,000
- @o1 green 40 __@o1b $40,000__ ;; Anna: 50%
- @o2 gray 24 __@o2b $24,000__ ;; Bruno: 30%
- @o3 gray 16 __@o3b $16,000__ ;; Cleo: 20%
--- @trap
# __@ti3=yellow Two mistakes__ with Anna's share
table What you do | You get
- @m1 Split $80,000 __@m1+0.6=yellow evenly__ | ((@m1b=black $26,667))
- @m2 Take 50% of __@m2+0.8=yellow the first loan__, $100,000 | ((@m2b=black 50,000))
- (total) @m3 Take 50% of __@m3+0.6 what is still owed__ | ((@m3b $40,000))
text @pb __@pb2 $20,000__ of the first loan was already paid back
```

So what is Anna's share? You might think it's [ti1] a third each. [t0] They do each own a third of the company. [t1] But they didn't promise the same amount, so they don't bear the same amount. [lim] Add up the three limits. It comes to [lm2] $200,000. Now divide each limit by [ti2] that total. [l1] Anna's share is [l1b] 50%. [l2] Bruno's is [l2b] 30%, [l3] and Cleo's is [l3b] 20%. [owe] Then take those shares of [ow2] what's still owed. [o1] Anna bears [o1b] $40,000, [o2] Bruno bears [o2b] $24,000, [o3] and Cleo bears [o3b] $16,000. [trap] It's easy to make one of [ti3] two mistakes here. [m1] The first is to split the $80,000 evenly, [m1b] which gives you $26,667. [m2] The other is to use the loan that they started with, [m2b] and get $50,000. But [pb] [pb2] $20,000 of that was already paid back. [m3] So it's 50% of what's still owed, [m3b] and that's $40,000.

## Getting the rest back (back)

```screen
# Anna paid __@ti1 more than her share__
bridge h=430 $
- @pa (start) Anna pays | ((@pa+0.5=black 80000))
- @fb From Bruno | ((@fb2 -24000))
- @fc From Cleo | ((@fc2 -16000))
- @ow (total) Her share | ((@ow2 40000))
--- @nm
# This right is called __@nm2* contribution__
[left 48]
image settle-up 3:2 w=640
[right]
list plain
- @nm3 Only between __@nm3+0.3* co-sureties__
- @nm4 Only for what somebody paid // __@nm4+0.6* above a share__
--- @alt
# What if the bank calls __@al2 Cleo__ first?
table | Paid the bank | Share | Too much
- @al3 Cleo | @al3 ((@al3+0.6=black $40,000)) | @c1 $16,000 | @c1 ((@c1b $24,000))
- @al4 Anna | @al4 40,000 | @a1 40,000 | @a1 ((@a1b=black 0))
- @al5 Bruno | @al5 0 | @b1 24,000 | @b1 ((@b1b (24,000)))
- (total) Total | @al4 $80,000 | @b1 $80,000 | @b1 $0
```

Say that Anna pays the bank [pa] all $80,000. That's [ti1] more than her share, so she can go to the other two. [fb] She collects [fb2] $24,000 from Bruno, [fc] and [fc2] $16,000 from Cleo. [ow] And that leaves her with [ow2] $40,000, her own share. [nm] The right to do that is called [nm2] contribution. [nm3] It works only between co-sureties, [nm4] and only for what somebody paid above their share. [alt] Now change one fact, and say that the bank calls [al2] Cleo first. [al3] It takes her whole limit, $40,000, [al4] and gets the other $40,000 from Anna. [al5] Nobody calls Bruno. Who gets something back? [a1] Not Anna. She paid [a1b] exactly her share. [c1] But Cleo's share is $16,000, so she paid [c1b] $24,000 too much. [b1] And Bruno's share is $24,000, and he hasn't paid any of it. So [b1b] he owes all of it to Cleo.

## Three rights against Koala Inc. (koala)

```screen
# Has Anna __@ti1 paid the bank__ yet?
timeline 0..10 pad=40
- @bef 0 Koala Inc. defaults
- @aft 4.8 Anna pays
- @ex span gray row=1 0..4.8 __@exo* Exoneration__: make the company pay
- @rb span green row=1 4.8..10 __@rei* Reimbursement__: get the money back
- @sub span green row=2 4.8..10 __@sb2* Subrogation__: take the bank's place
text @dif These three are against Koala Inc. Contribution is against __@df2 the other owners__.
--- @prj
# The bank's claim __@nw2 is now Anna's__
[left 40]
image projector 1:1 w=520
[right]
big @pj2 The bank had a claim on // Koala Inc.'s __@pj2+0.9 projector__
list plain
- @col The projector is __@col2* the collateral__
- @now Anna pays the bank __@now+0.9* in full__
- @why So she can collect // __@why2 from the projector__
```

Anna also has three rights against Koala, and the names sound alike. So start with one question. [ti1] Has she paid the bank yet? [bef] Koala has defaulted, and she hasn't paid. [ex] Then she can ask a court to make Koala pay its own debt. [exo] That's exoneration. [aft] Once she pays, she has two more. [rb] She can get her money back from Koala, if it has any. [rei] That's reimbursement. [sub] And the last one is [sb2] subrogation, which means that she takes the bank's place. [dif] All three are against Koala. Contribution is the one against [df2] the other owners. [prj] And here's why it helps to take the bank's place. [pj2] Say that the bank had a claim on Koala's projector. [col] Property that stands behind a debt like that is called [col2] the collateral. [now] Once Anna has paid the bank in full, that claim [nw2] is hers. [why] So if Koala has no cash, she can still collect [why2] from the projector.

## The bank lets one of them go (release)

```screen
# What if the bank __@ti1 lets Bruno go__?
[left 40]
image let-go 1:1 w=520
[right]
list plain
- @ask Bruno asks to be __@ask+0.4 released__
- @yes The bank __@yes+0.4 says yes__
- @noc Nobody asks // __@noc+0.7=yellow* Anna or Cleo__
--- @def
# Who loses __@ti2 Bruno's share__?
stack @def max=80 Koala Inc. still owes $80,000
- @def gray 40 $40,000 ;; Anna's share
- @def gray 16 $16,000 ;; Cleo's share
- @b (hatch) 24 __@b2 $24,000__ ;; Bruno's share
text @gv The bank gave it away, // so __@gv2* the bank loses it__
--- @t1
# Take off __@ti3* his share__, and not his limit
table What the bank can collect from Anna | With his share | With his limit
- @t1 Still owed | $80,000 | @w1 $80,000
- @t2 Bruno | ((@t2b (24,000))) | @w1 ((@w1b=black (60,000)))
- (total) @t3 The most she owes | ((@t3b $56,000)) | @w1 __@w2=yellow $20,000__
--- @fair
# Anna still bears __@ti4 the same $40,000__
bridge h=400 $
- @f1 (start) Anna pays | ((@f1b=black 56000))
- @f2 From Cleo | ((@f2b -16000))
- @f3 (total) Her share | ((@f3b 40000))
text @con If the others __@cn2=yellow agree to the release__, nothing comes off
```

Now go back to before anybody paid. [ti1] What if the bank lets Bruno go? [ask] He asks to be released from his promise, [yes] and the bank says yes. [noc] But nobody asks Anna or Cleo. Then Koala defaults, and the bank calls Anna. [def] Koala still owes $80,000. [b] But $24,000 of that was [b2] Bruno's share, and Anna could have gotten it back from him. So [ti2] who loses it? [gv] The bank gave it away, so [gv2] the bank loses it. [t1] Start with $80,000, [t2] take off Bruno's [t2b] $24,000, [t3] and the most that it can collect from Anna is [t3b] $56,000. Be careful to use [ti3] his share. [w1] If you take off his [w1b] whole limit, $60,000, you get [w2] $20,000, and that's wrong. [fair] Now look at where that leaves Anna. [f1] She pays [f1b] $56,000, [f2] gets [f2b] $16,000 back from Cleo, [f3] and still bears [f3b] $40,000. [ti4] It's the same as before. [con] But if Anna and Cleo [cn2] had agreed to the release, nothing would come off.

## Reasons not to pay (excuses)

```screen
# Can Anna __@no1 refuse to pay__?
[left 38]
image anna 1:1 w=500
[right]
list plain
- @al1 Say that __@al1+0.4 she signed alone__
- @al2 And Koala Inc. still owes __@al2+0.5 $80,000__
--- @bad
# The borrower's troubles __@ti1=yellow do not help Anna__
cards h=240
- @x1 ![closed-office] It is __@x1b bankrupt__ ;; That is why the // bank wanted Anna
- @x2 ![gamer] The borrower // is __@x2b a child__ ;; That excuse is only // for the borrower
- @x3 ![worried] It __@x3b lied to Anna__ ;; Unless __@x3c the bank knew__
--- @good
# These __@ti2 do help__ her
cards h=240
- @y1 ![check] The debt // is __@y1b* already paid__
- @y2 ![banker] The bank // __@y2b* lied to her__, // or threatened her
- @y3 ![torn-contract] The bank // __@y3b* let Koala Inc. go__ ;; And did not keep its // rights against Anna
--- @pro
# The bank __@ti3 gives up the projector__
[left 40]
image projector 1:1 w=500
[right]
big @p30 It was worth __@p30+0.4 $30,000__
eq @p50 $80,000 - $30,000 = ((@p5b $50,000))
text @p6 Anna owes less, // by __@p6+0.4* what the collateral was worth__
--- @chg
# The bank and Koala Inc. __@ti4 change the loan__
buckets h=210
- @up ![anna] Nobody paid her to sign
  - @up2 The change is __@up2+0.3 material__: // big enough to matter
  - @up3 She is __@up3+0.2* released completely__
- @fee ![insurance] A company that signs for a fee
  - @fe2 It is released only if // __@fe2+0.9* its risk is materially bigger__
```

What if Anna doesn't want [no1] to pay at all? [al1] To keep it simple, say that she signed alone, [al2] and that Koala still owes $80,000. Which reasons work? [bad] The borrower's own troubles [ti1] don't help her. [x1] Koala is [x1b] bankrupt. But that's the very reason why the bank wanted Anna. [x2] Or say that the borrower was [x2b] a child, too young to be bound by a contract. That excuse is personal, so only the borrower can use it. [x3] And if Koala [x3b] lied to get her to sign, that's between the two of them, unless [x3c] the bank knew. [good] What [ti2] does help is something about the debt, or something that the bank did. [y1] The debt is [y1b] already paid. [y2] The bank [y2b] lied to her, or threatened her. [y3] Or the bank [y3b] let Koala go, and didn't say that it was keeping its rights against her. [pro] Now say that the bank [ti3] gives up its claim on the projector, without asking her. [p30] The projector was worth $30,000. She could've collected from it, [p6] so that much comes off, [p50] and she owes [p5b] $50,000. [chg] And last, the bank and Koala [ti4] change the loan. They raise the interest rate, and add a year. [up] Nobody asks Anna, [up2] and the change is material, which means big enough to matter. That isn't the loan that she signed for. [up3] So she's released completely, because nobody paid her to sign. [fee] A company that signs for a fee has it harder. [fe2] It's released only if the change makes its risk materially bigger.

## The whole thing on one screen (recap)

```screen
# Who pays, and how much?
recap
- @r1 :phone: Who the bank can ask | __@r1b* Any of them__, up to a limit
- @r2 :chart-pie: A share | One limit ÷ __@r2b* all the limits__
- @r3 :receipt: A share of what? | __@r3b* What is still owed__
- @r4 :hand-coins: Paid above a share | __@r4b* Contribution__ from the others
- @r5 :user-minus: One let go, without asking | Take off __@r5b* that one's share__
- @r6 :shield: Reasons that work | Mostly __@r6b* what the bank did__
```

Here's the whole thing. [r1] The bank can ask [r1b] any of them for the whole debt, up to that one's limit. [r2] To find a share, divide one limit by [r2b] all the limits. [r3] Then use it on [r3b] what's still owed, not on the first loan. [r4] Whoever paid too much gets [r4b] contribution from the others. [r5] If the bank let somebody go without asking, take off [r5b] that one's share. [r6] And a good reason not to pay is mostly about [r6b] what the bank did, not about the borrower's troubles.

## Where to go next (outro)

[links] So the bank can call anybody who signed. Who really pays gets settled afterward, by the shares. [next] In the next video, the lender wants more than a promise. It wants a claim on the borrower's property, and we'll see what it takes to get one. [date] Thanks for watching.
