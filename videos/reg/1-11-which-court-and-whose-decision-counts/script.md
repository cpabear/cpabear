---
number: 1.11
title: Which court, and whose // decision counts
subtitle: Three trial courts, appeals, small cases, and precedent
bear: flag
voice: Rob
spoken: shine
links: Federal Tax Procedures: the chapter and its practice questions
---

## Three doors at the courthouse (hook)

```screen
# Taking the IRS to court means __@ti1 picking a door__
[left 44]
image three-courts-fork 3:2 w=600
[right]
big @ch Your choice decides __@ch2* four things__
list plain
- @c1 Whether you __@c1b pay first__
- @c2 Whether you get __@c2b a jury__
- @c3 Which court hears __@c3b your appeal__
- @c4 Whose rulings __@c4b* bind the judge__
--- @two
# Two taxpayers, __@ti2 two different disputes__
cards h=230
- @g1 ![factory] __@g1b Grizzly Inc.__ ;; Ninth Circuit, $5M net worth. // Disputed tax: __@g1c $80,000__
- @m1 ![worried] __@m1b Maya__ ;; Sole proprietor. // Disputed tax: __@m1c $36,000__
text @g2 Same tax code, __@g2b very different options__
--- @rd
# Every court sits inside __@ti3 one system__
cards h=170
- @r1 ![judge] __@r1b Trial courts__ ;; Three forums
- @r2 ![signpost] __@r2b Appeals__ ;; Which circuit
- @r3 ![law-books] __@r3b Precedent__ ;; Who binds whom
- @r4 ![filing-cabinet] __@r4b Burden__ ;; Who proves facts
```

Taking an income tax dispute to court means [ti1] picking one of three doors. [ch] That choice decides [ch2] four big things: [c1] whether you [c1b] pay first, [c2] whether you get [c2b] a jury, [c3] which court hears [c3b] your appeal, [c4] and whose past rulings [c4b] bind the judge. [two] Follow [ti2] two taxpayers. [g1] [g1b] Grizzly is a Ninth Circuit corporation with a $5 million net worth, fighting an [g1c] $80,000 deficiency. [m1] [m1b] Maya is a sole proprietor facing [m1c] $36,000. [g2] Same federal code, [g2b] very different doors. [rd] We'll trace [ti3] four layers: [r1] [r1b] trial courts, [r2] [r2b] appeals, [r3] [r3b] precedent, [r4] and [r4b] the burden of proof. [title] In this video, we'll compare [trial] the three trial courts, walk through [refund] a refund suit, examine [small] small tax cases, map [appeals golsen] appeals and the Golsen rule, weigh [opinions] Tax Court opinions, and check [burden] when the burden of proof shifts.

## Three trial courts at a fork (trial)

```screen
# Three trial courts hear __@ti1 federal tax disputes__
cards h=190
- @t1 ![judge] __@t1b U.S. Tax Court__ ;; Tax specialists. // __@t1c* Pay later__
- @t2 ![jury] __@t2b U.S. District Court__ ;; General judges. // __@t2c* Only jury forum__
- @t3 ![courthouse] __@t3b Federal Claims__ ;; Washington, D.C. // __@t3c* Federal Circuit__
--- @cmp
# Compare all three __@ti2 side by side__
table Trial court | Pay first? | Jury? | Key feature
- @x1 U.S. Tax Court | __@x1a* No__ | No | 90-day petition; tax specialists
- @x2 U.S. District Court | __@x2a Yes__ | __@x2b* Yes__ | Local court; regional circuit
- @x3 Court of Federal Claims | __@x3a Yes__ | No | National court; Federal Circuit
--- @pick
# One preference usually __@ti3 picks the court__
stairs
- @q1 Cannot pay the tax // __@q1b before trial__? | @q1+1.2 Yes > __@q1c* U.S. Tax Court__
- @q2 Wants a __@q2b jury trial__ // on the facts? | @q2+1.2 Yes > __@q2c* U.S. District Court__
- @q3 (end) Pay first, no jury, // __@q3b* Federal Circuit appeal__
--- @cls
# Miss the 90-day window, and __@ti4=yellow one door shuts__
buckets h=190
- @k1 ![judge] __@k1b Before paying__
  - @k2 __@k2b U.S. Tax Court__ only
  - @k3 Requires a petition within // __@k3b* 90 days__ of the notice
- @k4 ![check] __@k4b After paying__
  - @k5 __@k5b District Court__ or // __@k5c Court of Federal Claims__
  - @k6 Still open even if you // __@k6b missed the 90 days__
```

Start at the trial level, where three federal courts hear [ti1] income tax disputes. [t1] [t1b] The U.S. Tax Court is the most common forum: its judges specialize exclusively in tax law, and you can [t1c] litigate without paying first. [t2] [t2b] Your local U.S. District Court has generalist judges and is the [t2c] only tax forum that offers a jury trial. [t3] [t3b] The U.S. Court of Federal Claims sits in Washington, D.C., hears refund suits without a jury, and sends appeals to the [t3c] Federal Circuit. [cmp] Put all three [ti2] side by side. [x1] In Tax Court: [x1a] no prepayment, no jury, and a firm 90-day petition window. [x2] In District Court: [x2a] pay first, then sue for a refund, and [x2b] yes to a jury. [x3] In Federal Claims: [x3a] pay first, sue for a refund, no jury. [pick] On the exam, [ti3] one preference picks the forum. [q1] Can't pay [q1b] before trial? Go to [q1c] Tax Court. [q2] Have the cash and want [q2b] a jury? Pay and sue in [q2c] District Court. [q3] Have the cash, skip the jury, and want the [q3b] Federal Circuit? Choose the Court of Federal Claims. [cls] Watch what happens if you let the 90 days expire: [ti4] one door shuts. [k1] [k1b] Before paying, [k2] [k2b] Tax Court is your only option, [k3] strictly inside [k3b] 90 days. [k4] [k4b] After paying, [k5] [k5b] District Court and [k5c] Federal Claims stay open [k6] even if you [k6b] missed the 90-day window.

## The refund-suit clock (refund)

```screen
# A refund suit follows __@ti1 four steps in order__
svg h=450
<trail y="268" stops="s1 170, s2 590, s3 1010, s4 1400" />
<g data-at="s1"><picture name="check" x="170" y="220" width="220" height="200" /><text x="170" y="350" text-anchor="middle" hl="s1w">Pay in full</text><text class="ax" x="170" y="400" text-anchor="middle">$80,000</text></g>
<g data-at="s2"><picture name="form" x="590" y="220" width="220" height="200" /><text x="590" y="350" text-anchor="middle" hl="s2w">Refund claim</text><text class="ax" x="590" y="400" text-anchor="middle">With the IRS</text></g>
<g data-at="s3"><picture name="hourglass" x="1010" y="220" width="220" height="200" /><text x="1010" y="350" text-anchor="middle" hl="s3w">Denial, or 6 months</text><text class="ax" x="1010" y="400" text-anchor="middle">Whichever is first</text></g>
<g data-at="s4"><picture name="courthouse" x="1400" y="220" width="220" height="200" /><text x="1400" y="350" text-anchor="middle" hl="s4w">File suit</text><text class="ax" x="1400" y="400" text-anchor="middle">Within 2 years</text></g>
--- @dt
# Watch __@ti2 two deadlines__ on Grizzly Inc.'s refund suit
timeline 0..100 pad=60 h=420
- @d1 0 w=270 Feb 1, 2027 ;; __@d1b Claim filed__
- @d2 30 w=270 May 10, 2027 ;; __@d2b IRS mails // denial notice__
- @d3 95 w=270 May 10, 2029 ;; __@d3b=yellow* Last day // to file suit__
- @d4 span green 30..95 __@d4b* 2 years from mailed denial__
text @d5 If the IRS never answers, Grizzly Inc. may sue after __@d5b* 6 months__ (August 1, 2027)
--- @lt
# Skip the claim, and __@ti3=yellow the court turns you away__
[left 38]
image too-late 1:1 w=480
[right]
big @l1 Two windows to keep apart
list plain
- @l2 Refund claim: later of __@l2b 3 years from filing__ // or __@l2c 2 years from payment__
- @l3 Lawsuit: within __@l3b* 2 years__ // after the IRS mails its denial
```

District Court and Federal Claims hear refund suits, which run in [ti1] four strict steps. [s1] First, Grizzly [s1w] pays the full $80,000. [s2] Second, it files a [s2w] claim for refund with the IRS. [s3] Third, it waits until the IRS denies the claim or [s3w] six months pass with no answer. [s4] Fourth, it [s4w] files suit within two years after the IRS mails its denial. [dt] See [ti2] those dates on a timeline. [d1] Grizzly pays and files its [d1b] claim February 1, 2027. [d5] If the IRS stays silent, Grizzly can sue after [d5b] six months, on August 1. [d2] Instead, the IRS mails a denial on [d2b] May 10, 2027. [d4] That starts the [d4b] two-year clock, [d3] ending [d3b] May 10, 2029. [lt] Keep both windows straight, or [ti3] the court dismisses the suit. [l1] [l2] The refund claim is due within the later of [l2b] three years from filing or [l2c] two years from payment. [l3] The lawsuit is due within [l3b] two years after the denial notice is mailed.

## Small tax cases: fast, final, non-precedential (small)

```screen
# Maya's $36,000 dispute fits __@ti1 a small tax case__
[left 38]
image judge 1:1 w=480 | @jd Judge
[right]
big @s1 Available in Tax Court for // __@s1b* $50,000 or less__ for a year
list plain
- @s2 Informal rules, __@s2b simpler hearing__
- @s3 Still __@s3b no prepayment__ and no jury
--- @trd
# The small tax case __@ti2 trade-off__
buckets h=190
- @p1 ![handshake] __@p1b What Maya gains__
  - @p2 __@p2b Informal__ procedure
  - @p3 __@p3b No need to pay__ first
- @p4 ![torn-contract] __@p4b What Maya gives up__
  - @p5 __@p5b=yellow* No appeal__ by either side
  - @p6 Summary opinion is // __@p6b=yellow* never precedent__
--- @cap
# Who can elect __@ti3 the small case division__?
table Taxpayer | Disputed amount for the year | Eligible?
- @c1 Maya | $36,000 | @c1a! __@c1b* Yes__ (at or under $50,000)
- @c2 Grizzly Inc. | $80,000 | @c2a! __@c2b=yellow No__ (over $50,000)
text @c3 Even in a small case, there is __@c3b=yellow never a jury__
```

Maya's $36,000 dispute qualifies for [ti1] a small tax case inside Tax Court. [jd] [s1] It covers disputes of [s1b] $50,000 or less for a year. [s2] It's [s2b] informal and simpler, [s3] still with [s3b] no prepayment and no jury. [trd] Weigh [ti2] the trade-off. [p1] [p1b] Maya gains [p2] [p2b] informal procedure [p3] and [p3b] keeps her cash. [p4] [p4b] She gives up two things: [p5] [p5b] neither side can appeal, [p6] and the summary opinion is [p6b] never precedent for any other case. [cap] Check [ti3] eligibility. [c1] Maya's $36,000 fits under $50,000, so [c1a] [c1b] yes. [c2] Grizzly's $80,000 exceeds the cap, so [c2a] [c2b] no. [c3] And remember, a small case [c3b] never has a jury.

## Where appeals go, and why it matters (appeals)

```screen
# Every trial court __@ti1 feeds an appeals court__
tree
- @a1 __@a1b Supreme Court__ ;; Only by __@a1c writ of certiorari__
  - @a2 __@a2b* Regional Court of Appeals__ ;; Taxpayer's geographic circuit
    - @a3 U.S. Tax Court
    - @a4 U.S. District Court
  - @a5 __@a5b* Federal Circuit__ ;; Wherever taxpayer lives
    - @a6 U.S. Court of Federal Claims
--- @sup
# Why the Court of Appeals is usually __@ti4 the final word__
[left 38]
image gavel 1:1 w=460
[right]
big @u1 The Supreme Court hears // __@u1b very few tax cases__
list plain
- @u2 No automatic right of appeal
- @u3 Only when it grants a // __@u3b* writ of certiorari__
--- @dc
# The Court of Federal Claims __@ti2=yellow trap__
[left 38]
image courthouse 1:1 w=480
[right]
big @d1 Grizzly Inc. is in the __@d1b Ninth Circuit__
list
- (x@d2) @d2 Appeals do __@d2b=yellow not__ go to the Ninth Circuit
- (x@d3) @d3 Appeals do __@d3b=yellow not__ go to the D.C. Circuit
- (v@d4) @d4 Appeals always go to // __@d4b* the Federal Circuit__
--- @shop
# Why Grizzly Inc. might __@ti3 pick Federal Claims__
[left 38]
image signpost 1:1 w=480
[right]
big @f1 Say the Ninth Circuit already ruled // __@f1b=yellow against__ Grizzly Inc.'s deduction
list plain
- @f2 Tax Court and local District Court // __@f2b must follow the Ninth Circuit__
- @f3 Pay $80,000 and sue in Federal Claims: // __@f3b* appeals go to the Federal Circuit__
```

If you lose at trial, trace [ti1] the appellate map. [a2] [a3] Tax Court and [a4] District Court appeal to the [a2b] Court of Appeals for your regional circuit. [a5] [a6] The Court of Federal Claims appeals to the [a5b] Federal Circuit. [a1] Above both is the [a1b] Supreme Court, reached only by [a1c] writ of certiorari. [sup] That makes the Court of Appeals [ti4] the final word in almost every dispute. [u1] The Supreme Court takes [u1b] very few tax cases each term, [u2] with no automatic appeal; [u3] it chooses only when it grants [u3b] certiorari. [dc] Watch [ti2] the Federal Claims trap. [d1] Grizzly is in [d1b] the Ninth Circuit. If it loses in Federal Claims, it appeals [d2] [d2b] not to the Ninth Circuit, [d3] and [d3b] not to the D.C. Circuit where the court sits, [d4] but to [d4b] the Federal Circuit. [shop] That creates a strategy. [f1] If the Ninth Circuit already ruled [f1b] against Grizzly's deduction, [f2] Tax Court and local District Court [f2b] must follow it. [f3] So Grizzly can pay $80,000 and [ti3] sue in Federal Claims, routing its appeal to [f3b] the Federal Circuit.

## Who binds whom: the Golsen rule (golsen)

```screen
# Higher courts bind __@ti1 the courts below them__
table Court decision | Who must follow it?
- @b1 __@b1b Supreme Court__ | __@b1c* Every court__ in the country
- @b2 __@b2b Regional Court of Appeals__ | Trial courts in __@b2c* its own circuit only__
- @b3 __@b3b Another circuit's Court of Appeals__ | Persuasive, __@b3c=yellow not binding__
--- @gol
# Under the __@ti2* Golsen rule__, Tax Court follows your circuit
[left 38]
image region 1:1 w=480
[right]
big @g1 Same Tax Court, __@g1b same deduction__, // two different circuits
list plain
- @g2 __@g2b Polar Inc.__ (Eleventh Circuit) // allows it: __@g2c* Polar Inc. wins__
- @g3 __@g3b Grizzly Inc.__ (Ninth Circuit) // disallows it: __@g3c=yellow* Grizzly Inc. loses__
--- @sum
# One national court can give __@ti3 two opposite answers__
buckets h=190
- @u1 ![office] __@u1b Polar Inc. (11th Cir.)__
  - @u2 Circuit says: __@u2b deduct now__
  - @u3 Tax Court follows: __@u3b* deduct now__
- @u4 ![factory] __@u4b Grizzly Inc. (9th Cir.)__
  - @u5 Circuit says: __@u5b=yellow capitalize__
  - @u6 Tax Court follows: __@u6b=yellow* capitalize__
--- @reg
# Courts also decide __@ti4 what unclear statutes mean__
[left 38]
image law-scale 1:1 w=480
[right]
big @r1 In 2024, the Supreme Court __@r1b* overruled Chevron__
list plain
- @r2 Courts no longer automatically defer to // __@r2b agency readings__ of unclear statutes
- @r3 Judges decide for themselves what // __@r3b* the Code means__
- @r4 Treasury regulations remain __@r4b highly persuasive__
```

Precedent flows down the ladder: [ti1] higher courts bind lower ones. [b1] A [b1b] Supreme Court ruling binds [b1c] every court nationwide. [b2] A [b2b] regional Court of Appeals binds trial courts in [b2c] its own circuit only. [b3] Rulings from [b3b] another circuit can persuade a judge, [b3c] but they aren't binding. [gol] Under [ti2] the Golsen rule, the national Tax Court follows the circuit that would hear your appeal. [g1] Watch two companies take the [g1b] same deduction to Tax Court. [g2] [g2b] Polar sits in the Eleventh Circuit, which allows it, so [g2c] Polar wins. [g3] [g3b] Grizzly sits in the Ninth Circuit, which disallows it, so [g3c] Grizzly loses. [sum] [ti3] One court, two opposite answers. [u1] For [u1b] Polar, [u2] its circuit says [u2b] deduct now, [u3] so Tax Court says [u3b] deduct now. [u4] For [u4b] Grizzly, [u5] its circuit says [u5b] capitalize, [u6] so Tax Court says [u6b] capitalize. [reg] One more shift in how courts read tax law: [ti4] judges now interpret unclear statutes themselves. [r1] In 2024, the Supreme Court [r1b] overruled Chevron deference. [r2] Courts no longer automatically defer to [r2b] Treasury's reading of an ambiguous statute; [r3] they decide for themselves what [r3b] the Code means, [r4] though regulations stay [r4b] highly persuasive.

## Weighing Tax Court opinions (opinions)

```screen
# Not every Tax Court opinion __@ti1 carries the same weight__
columns h=300 bare lines=3
- @o1 green __@o1b* Regular__ // New or important // point of law | 3
- @o2 gray __@o2b* Memorandum__ // Settled law applied // to its facts | 1.8
- @o3 gray __@o3b=yellow* Summary__ // Small tax case // ($50,000 or less) | 0
text @o4 Regular opinions are published in __@o4b official Tax Court reports__
--- @irs
# When the IRS loses, it can __@ti2 announce its response__
cards h=230
- @a1 ![handshake] __@a1b* Acquiescence__ ;; Accepts the result // for __@a1c the same facts__
- @a2 ![torn-contract] __@a2b* Nonacquiescence__ ;; Disagrees and will // __@a2c=yellow not follow it__ for others
--- @trp
# Nonacquiescence does __@ti3=yellow* not erase precedent__
[left 38]
image law-books 1:1 w=480
[right]
big @n1 The ruling __@n1b* still counts as authority__
list plain
- @n2 It only warns the IRS will // __@n2b challenge the issue__ on audit
- @n3 Only a __@n3b=yellow* summary opinion__ // is never precedent
--- @chk
# Which of these four is __@ti4 not precedent__?
table Authority found by Grizzly Inc.'s CPA | Precedent?
- @k1 Ninth Circuit Court of Appeals decision | __@k1b Yes__ (binding)
- @k2 Tax Court regular opinion (IRS nonacquiesced) | __@k2b* Yes__ (still authority)
- @k3 Tax Court memorandum opinion | __@k3b Yes__ (less weight)
- @k4 Tax Court summary opinion (small tax case) | @k4a! __@k4b=yellow* No__
```

Check the label on any Tax Court opinion, because [ti1] they don't all carry the same weight. [o1] [o1b] Regular opinions resolve a new or important point of law chosen by the chief judge, [o4] published in [o4b] official Tax Court reports with the most weight. [o2] [o2b] Memorandum opinions apply settled law to a specific set of facts; you can cite them, with less weight. [o3] [o3b] Summary opinions from small tax cases carry zero weight as precedent. [irs] When the IRS loses a decision, it may [ti2] announce its stance publicly. [a1] [a1b] Acquiescence means it accepts the conclusion and follows it for [a1c] the same controlling facts. [a2] [a2b] Nonacquiescence means it disagrees and [a2c] won't follow the decision for other taxpayers. [trp] Don't fall for the exam trap: [ti3] nonacquiescence never erases precedent. [n1] The court's ruling [n1b] still stands as authority; [n2] it just warns you that the IRS will [n2b] challenge your position on audit. [n3] The only Tax Court opinion that's never precedent is a [n3b] summary opinion. [chk] Test [ti4] all four sources: [k1] Ninth Circuit opinion: [k1b] binding precedent. [k2] Nonacquiesced regular opinion: [k2b] still precedent. [k3] Memorandum opinion: [k3b] citable precedent. [k4] Summary opinion: [k4a] [k4b] never precedent.

## Who has to prove the facts in court (burden)

```screen
# Normally, the taxpayer bears __@ti1 the burden of proof__
[left 38]
image filing-cabinet 1:1 w=480
[right]
big @b1 Taxpayer must prove // __@b1b income, deductions, and credits__
list plain
- @b2 A narrow rule can shift // __@b2b* a factual issue__ to the IRS
- @b3 Only if all __@b3b three conditions__ are met
--- @shf
# When does the burden __@ti2 shift to the IRS__?
fork
- @q1 Credible evidence + __@q1b substantiation__? | @q1n No > Stays on taxpayer
- @q2 Kept records + __@q2b* cooperated__ with IRS? | @q2n No > __@q2x=yellow Stays on taxpayer__
- @q3 Entity net worth __@q3b* $7 million or less__? | @q3n No > Stays on taxpayer
- @q4 (end) Shifts to the IRS
--- @tst
# Test Grizzly Inc.: __@ti3 $5 million net worth__
[left 38]
image review-talk 1:1 w=480
[right]
list ticks
- (v@t1) @t1 Credible evidence and __@t1b payroll records__
- (v@t2) @t2 Net worth of $5 million // is __@t2b under $7 million__
- (x@t3) @t3 Refused a reasonable IRS request // to __@t3b=yellow* interview its controller__
text @t4 Result: burden __@t4b=yellow* stays with Grizzly Inc.__
--- @cop
# Change one fact: __@ti5 Grizzly Inc. cooperates__
table Grizzly Inc.'s audit conduct | Burden on payroll deduction
- @c1 Refuses controller interview | __@c1b=yellow Stays with Grizzly Inc.__
- @c2 Allows interview and gives records | __@c2b* Shifts to the IRS__
text @c3 Individuals face __@c3b no $7 million net worth limit__
--- @oth
# Two more rules where __@ti4 the IRS goes first__
cards h=220
- @p1 ![gavel] __@p1b Individual penalties__ ;; IRS bears the // __@p1c* burden of production__
- @p2 ![law-books] __@p2b Statistical income__ ;; Reconstructed from unrelated // data: __@p2c* IRS proves it__
```

Inside the courtroom, [ti1] the taxpayer normally bears the burden of proof. [b1] You have to prove your [b1b] income, deductions, and credits. [b2] A narrow statutory rule lets the burden on [b2b] a factual issue shift to the IRS [b3] only if you clear [b3b] three conditions. [shf] Walk through [ti2] all three hurdles. [q1] First, introduce credible evidence and meet [q1b] substantiation rules, [q1n] or the burden stays on you. [q2] Second, keep required records and [q2b] cooperate with reasonable IRS requests, [q2n] or [q2x] it stays on you. [q3] Third, for a corporation, partnership, or trust, net worth can't exceed [q3b] $7 million, [q3n] or it stays on you. [q4] Clear all three, and the burden shifts to the IRS. [tst] Test Grizzly at [ti3] $5 million net worth. [t1] It presents credible [t1b] payroll records [t2] and sits [t2b] under $7 million. [t3] Yet during the exam it refused a reasonable IRS request to [t3b] interview its controller. [t4] Because cooperation failed, the burden [t4b] stays with Grizzly. [cop] Flip one fact: [ti5] Grizzly cooperates. [c1] Refuse the interview: [c1b] Grizzly proves it. [c2] Cooperate fully and turn over records: the burden [c2b] shifts to the IRS. [c3] And remember, individuals face [c3b] no $7 million net worth limit. [oth] Finally, [ti4] two rules where the IRS goes first: [p1] for [p1b] an individual's penalty in court, the IRS bears the [p1c] burden of production first, after which you prove defenses like reasonable cause; [p2] and if the IRS rebuilds an individual's income solely from [p2b] statistical data on unrelated taxpayers, [p2c] the IRS bears the burden of proof.

## Every courtroom rule on one screen (recap)

```screen
# Which court, and whose __@ti1 decision counts__
recap
- @r1 :wallet: U.S. Tax Court | __@k1* No prepayment__, no jury, 90-day petition
- @r2 :users: District vs Claims | Both __@k2* pay first__; only District has a __@k2b* jury__
- @r3 :scale: Small tax case | $50,000 or less; __@k3=yellow* no appeal, no precedent__
- @r4 :git-branch: Appeals and Golsen | Regional circuit vs __@k4* Federal Circuit__ (Claims)
- @r5 :book-open: Opinions and IRS | Regular > Memo > Summary; __@k5* nonacquiescence stays__
- @r6 :folder-check: Burden of proof | Credible evidence, __@k6* cooperation__, $7M cap
```

Here's the courtroom map of which court to pick, and whose [ti1] decision counts. [r1] U.S. Tax Court needs [k1] no prepayment, has no jury, and requires a 90-day petition. [r2] District Court and Federal Claims both [k2] pay first; only District Court offers a [k2b] jury. [r3] Small tax cases cover $50,000 or less, with [k3] no appeal and no precedent. [r4] Appeals go to your regional circuit from Tax and District Court, and to the [k4] Federal Circuit from Federal Claims, with Tax Court applying the Golsen rule. [r5] Regular opinions beat memorandum opinions, summary opinions aren't precedent, and [k5] nonacquiescence keeps authority intact. [r6] And shifting a factual burden of proof takes credible evidence, substantiation, [k6] cooperation, and a $7 million entity net worth cap.

## Where to go next (outro)

Before you pick a courthouse on the exam, check three things: cash up front, a jury, and which appeals circuit holds the pen. [links] The full chapter is free on cpabear.com, with practice questions on every court and opinion type. [next] Next up, we step back to the return before any audit starts, in How sure do you have to be?: confidence levels, Form 8275, and when disclosure protects you. [date] See you there.
