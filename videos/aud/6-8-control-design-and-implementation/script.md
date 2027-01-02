---
number: 6.8
title: Good design, bad design, // or not in use?
subtitle: Three controls, and two questions for each one
bear: scale
voice: Brendon
spoken: shine
links: Risk and Control Matrices: the chapter, practice questions, and simulations
---

## Two questions about every control (hook)

```screen
# Two questions about __@evr every control__
[left 38]
image gate-locked 1:1 w=500
[right]
note @gq 1. Is it __@gq+0.4* a good design__? ;; If everybody does it right, // does it stop the mistake, or find it?
note @uq 2. Is it __@uq+0.3* in use__? ;; Is somebody really doing it?
--- @thr
# So there are __@thr+0.8 three answers__
cards h=250
- @v1 ![gate-locked] __@v1+0.2* Good design__, // and in use
- @v2 ![gate-gap] __@v2+0.2=yellow* Bad design__ ;; The gate is locked, // and there is a hole in the wall
- @v3 ![open-gate] __@v3+0.2=yellow* Not in use__ ;; A good gate, // and nobody closes it
```

When an auditor looks at a control, there are two questions [evr] about every one. [gq] Is it a good design? If everybody does it right, does it stop the mistake, or at least find it? [uq] And is it in use? Is somebody really doing it? [thr] So there are three answers. [v1] It's a good design, and it's in use. [v2] It's a bad design. The gate is locked, but there's a hole in the wall. [v3] Or it's a good gate, and nobody closes it. [title] In this video, we'll see why the design [first] comes first, and [seven] what makes a good one. Then we'll look at [good bad idle] three controls at one company, one for each answer. And we'll see [fails] what you do when a control fails, [year] why today isn't the whole year, and [write] what to write down.

## Design comes first (first)

```screen
# Ask about __@dsn the design__ first
fork
- @f1 Would it work, if __@f1+0.8* everybody did it right__? | @f2 No > __@f2+0.4=yellow* Bad design__
- @f3 Is somebody __@f3+0.6* really doing it__? | @f4 No > __@f4+0.4=yellow* Not in use__
- @f5 (end) Good design, and in use
--- @evy
# You do this in __@evy+0.5 every audit__
[left 38]
image audit 1:1 w=500
[right]
list plain
- @jes For controls over __@jes+0.4* journal entries__
- @sgr For controls over __@sgr+0.4* significant risks__
- @tst For controls you __@tst+0.3* plan to test__
- @nor Even if you __@nor+0.6* do not plan to rely on any__
small AICPA auditing standards (GAAS), for private companies
```

Ask about [dsn] the design first. [f1] Would this control work, if everybody did it right? [f2] If the answer is no, stop. There's not much point in asking if people use it, because it can't do the job. [f3] If the answer is yes, ask if somebody is really doing it. [f4] If not, it's not in use. The rules call that not implemented. [f5] And if you get two yeses, it's good, and it's in use. [evy] You do this in every audit. [jes] You do it for the controls over journal entries, [sgr] the ones over significant risks, [tst] and the ones that you plan to test. [nor] You do it even if you don't plan to rely on any control at all.

## What makes a good design? (seven)

```screen
# Seven things to __@svn check__
list numbers tight
- @s1 __@s1* Risk__ ;; Which mistake is it for?
- @s2 __@s2* Coverage__ ;; Does it reach every sale, and every place?
- @s3 __@s3* Precision__ ;; How big a mistake can get past it?
- @s4 __@s4* Timing__ ;; Is it soon enough to fix things?
- @s5 __@s5* Person__ ;; Does somebody else check the work?
- @s6 __@s6* Information__ ;; Is the report complete and accurate?
- @s7 __@s7* Follow-up__ ;; What happens when it finds something?
--- @prc
# One "no" is __@prc+0.4 enough__
stack @big max=500 A manager looks only at differences over
- @big gray 500 $500,000
stack @err max=500 A mistake of
- @err green 300 $300,000 ;; __@err+1.4=yellow* Nobody looks__
text @pfc It is done on time, every month. And it is __@pfc+1.4=yellow* still a bad design__
```

So what makes a good design? There are seven things to [svn] check. [s1] Risk. Which mistake is it for? [s2] Coverage. Does it reach every sale? [s3] Precision. How big a mistake can get past it? [s4] Timing. Is it soon enough to fix things? [s5] The person. Does somebody check the work who didn't do it? [s6] Information. If they use a report, is it complete? [s7] And follow-up. What happens when it finds something? [prc] One "no" is enough to make it a bad design. Say a manager reviews the numbers every month, but [big] only looks at differences over $500,000. [err] A mistake of $300,000 is big enough to matter here, and nobody looks. [pfc] The manager does it on time, every month, and it's still a bad design.

## Control one: do the balances agree? (good)

```screen
# Bear Co. sells __@tnt tents and sleeping bags__
[left 38]
image camp-gear 1:1 w=500
[right]
list plain
- @prv It is __@prv+0.3 a private company__
- @six It sells to about __@six+0.6 600 stores__
- @mtr Materiality is __@mtr+0.3* $400,000__
--- @evm
# A check of the balances, __@evm+0.3 every month__
[left 52]
svg h=478 w=810
<g><rect x="4" y="4" width="790" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">Customers and the ledger</text><text x="758" y="62" class="ax" text-anchor="end">October</text>
<path class="gr" d="M40 88H758" />
<g data-at="g1"><text x="40" y="146">Customers' accounts, added up</text><text x="758" y="146" text-anchor="end">Agree</text></g>
<g data-at="g1"><text x="40" y="208">The general ledger</text><text x="758" y="208" text-anchor="end">Agree</text></g>
<g data-at="g2"><text x="40" y="270">Difference</text><text x="758" y="270" text-anchor="end" hl="g2+0.3*">$0</text></g>
<g data-at="g3"><text x="40" y="332">Prepared</text><text x="758" y="332" text-anchor="end">November 4</text></g>
<g data-at="g3+1"><text x="40" y="394">Signed by the controller</text><text x="758" y="394" text-anchor="end" hl="g3+1.3*">November 7</text></g>
</g></g>
[right]
note @wha What it is for ;; __@wha+0.4* Sales that are on one side__, and not on the other
note @det What kind it is ;; __@det+0.3* Detective__: it finds // a mistake after it happens
text @pvt Preventive: __@pvt+1 stops it first__
--- @wlk
# Does the design __@wlk+0.4 hold up__?
table Seven things | What we found
- @k1 Risk, and coverage | __@k1+0.8* Every customer__
- @k2 Precision | __@k2+0.4* Any difference__ at all
- @k3 Timing | __@k3+0.4* Four days__ after the month ends
- @k4 Person | The controller __@k4+0.6* did not prepare it__
- @k5 Information, and follow-up | From the ledger, and __@k5+1.4* every difference is explained__
--- @sgn
# Control one: is it __@sgn+0.3 in use__?
[left 38]
image careless 1:1 w=500
[right]
list plain
- @sg2 The controller signed it. __@sg2+0.9 Is that enough__?
- @smp You can sign a page // __@smp+0.4=yellow* without reading it__
- @wdy So ask, "What did you look at?"
- @lst "Can you show me the __@lst+0.4* last difference__ you found?"
--- @ver
# Control one is __@ver+0.6* good, and in use__
[left 38]
image gate-locked 1:1 w=500
[right]
list plain
- @vd1 The design covers __@vd1+0.3* every customer__
- @vd2 The controller __@vd2+0.3* showed us__ how it is done
- @vd3 So it is __@vd3+0.3* implemented__
```

Now, three controls at one client, Bear Co. It sells [tnt] tents and sleeping bags. [prv] It's a private company, [six] it sells to about 600 stores, and [mtr] materiality is $400,000. Here's the first control. [evm] Every month, somebody adds up [g1] what all of the customers owe, and compares it with the ledger. [g2] For October, there's no difference. [g3] It was prepared on November 4, and the controller signed it on November 7. [wha] It's for sales that got onto one side, and not the other. [det] And it's a detective control. It finds a mistake after it happens. [pvt] A preventive one stops it first. [wlk] So does the design hold up? [k1] It covers every customer. [k2] It shows any difference, even a small one. [k3] It's done four days after the month ends. [k4] The controller didn't prepare it, and [k5] every difference gets explained. That's a good design. [sgn] So is it in use? We have October's, and it's signed. [sg2] But is a signature enough? [smp] You can sign a page without reading it. [wdy] So ask the controller, "What did you look at?" [lst] And, "Can you show me the last difference you found?" [ver] So control one is good. [vd1] It covers every customer, and [vd2] the controller showed us how it's done. [vd3] In the words of the rules, it's implemented.

## Control two: small credits (bad)

```screen
# A credit means the customer __@pls owes less__
[left 38]
image small-slips 1:1 w=500
[right]
list plain
- @ret A store sends back a tent, // and __@ret+1 a clerk gives it a credit__
- @ovr Over $2,500, __@ovr+1.4* the sales manager__ has to approve it
- @und For $2,500 or less, __@und+1.2=yellow* nobody does__
- @stp It is in use: the system __@stp+0.8 stops every big one__
- @gpt So __@gpt+0.3* what gets past it__?
--- @add
# Small credits __@add+0.5 add up__
stack @tot max=1236000 Credits this year, through October: $1,236,000
- @bgr gray 393700 $393,700 ;; Approved: 88 credits
- @sml dark 842300 ((@sml+1.2 $842,300)) ;; Nobody approved: 1,052 credits
stack @mat max=1236000 Materiality
- @mat green 400000 $400,000
text @dbl It is __@dbl+0.3=yellow* more than twice__ materiality
--- @sam
# And __@sam+0.3 the same clerks__ can do more
[left 38]
image typing 1:1 w=500
[right]
list plain
- @adr They can change __@adr+0.3=yellow* a customer's address__
- @lim They can change __@lim+0.2=yellow* a credit limit__
- @log Nobody reads __@log+0.3=yellow* the list of changes__
--- @ano
# Control two is __@bdd=yellow* a bad design__
[left 38]
image gate-gap 1:1 w=500
[right]
list plain
- @ano2 Does another control __@ano2+0.4* cover the same risk__?
- @nto __@nto+0.4=yellow* No__, not at Bear Co.
- @rgt Everybody __@rgt+0.3 followed the rules__
- @cnt The control __@cnt+0.4=yellow* cannot do its job__
--- @mcy
# At Macy's, one employee __@mcy2 hid expenses__
logo macys
[left 38]
image delivery-truck 1:1 w=500
[right]
big ((@mil $151 million))
text @mil Delivery expenses, hidden // with false entries // for __@alm+0.1 almost three years__
small Macy's, Inc., Form 8-K, December 11, 2024
--- @wea
# Macy's said it had __@wea+0.8=yellow a material weakness__
logo macys
text @quo "the design of the controls // __@quo+1.2=line* did not consider the potential for employee circumvention__ // of these controls"
note @nmm No past period was __@nmm+1.4* materially misstated__ ;; So you can have a material weakness // __@wmm+0.6* without a material misstatement__
small Macy's, Inc., Form 8-K, December 11, 2024
```

Control two is about credits. [ret] When a store sends back a tent, a clerk gives it a credit, so [pls] it owes less. [ovr] If the credit is over $2,500, the sales manager has to approve it. [und] If it's $2,500 or less, nobody does. [stp] It's in use, because the system stops every big one. But the design comes first. [gpt] So what gets past it? [add] Look at how the small ones add up. [tot] Through October, the clerks gave $1,236,000 of credits. [bgr] The manager approved $393,700 of that. [sml] Nobody approved the other $842,300. [mat] And materiality is $400,000, so [dbl] that's more than twice as much. [sam] It gets worse. The same clerks can [adr] change a customer's address, and [lim] a customer's credit limit, and [log] nobody reads the list of changes. [ano] Before you decide, [ano2] ask if another control covers the same risk. [nto] Here, there isn't one. So control two is [bdd] a bad design. [rgt] Everybody followed the rules, and [cnt] the control still can't do its job. [mcy] This happens to big companies, too. In 2024, Macy's found that one employee had [mcy2] hidden [mil] about $151 million of delivery expenses, over [alm] almost three years. [wea] It said that it had a material weakness, because the design, [quo] quote, "did not consider the potential for employee circumvention." That means that somebody could go around it. [nmm] And Macy's said that no past period was materially misstated. [wmm] So you can have a material weakness without a material misstatement.

## Control three: the daily report (idle)

```screen
# A report of what __@rpt never got billed__
[left 52]
svg h=478 w=780
<g><rect x="4" y="4" width="760" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="62" font-weight="500">Shipped and not billed</text><text x="728" y="62" class="ax" text-anchor="end">Read by</text>
<path class="gr" d="M40 88H728" />
<g data-at="l1"><text x="40" y="146">August 19</text><text x="728" y="146" text-anchor="end">DK</text></g>
<g data-at="l1"><text x="40" y="208">August 20</text><text x="728" y="208" text-anchor="end">DK</text></g>
<g data-at="l1+0.6"><text x="40" y="270">August 21</text><text x="728" y="270" text-anchor="end" ring="l1+0.8">DK</text></g>
<g data-at="l2"><text x="40" y="332">August 24</text><text x="728" y="332" text-anchor="end" hl="l2+0.3=yellow">Nobody</text></g>
<g data-at="l3"><text x="40" y="394">November 12</text><text x="728" y="394" text-anchor="end" hl="l3+0.3=yellow*">Nobody</text></g>
</g></g>
[right]
note @gdd The design is good ;; __@gdd+0.4* Every shipment, every day__, // and somebody clears each one
note @l3 But since August 21 ;; __@l3+0.6=yellow* Nobody has read it__
--- @opn
# Control three is __@niu=yellow* not in use__
[left 38]
image open-gate 1:1 w=500
[right]
big @fsx ((@fsx+0.2 46)) shipments were never billed
text @dlr That is __@dlr+0.2 $212,450__ of sales
text @gdn A good design, and __@niu+0.2=yellow* nobody is doing it__
--- @chc
# It was in the policy, and __@por not on the system__
logo unitedhealth-group
note @pol What its parent's policy said ;; "policies __@pol+0.9=line require MFA__ on external-facing applications"
note @por What Change Healthcare's system had ;; "The portal __@por+0.5=line* did not have multi-factor authentication__."
text @seq Asking for the policy __@seq+0.6=yellow* would not have found it__
text @lks You have to __@lks+0.6* look at the system__
small UnitedHealth Group, testimony and written answers, U.S. Senate Committee on Finance, 2024
--- @pvr
# What tells you that it is __@pvr+0.4 in use__?
buckets h=190
- @nop ![notes] Not enough
  - @nop+0.4 (x) The policy manual
  - @nop+0.9 (x) A job description
  - @nop+1.4 (x) "Yes, we do that"
- @yep ![magnifier] Enough
  - @yep+0.4 (v) Inspect the last one
  - @yep+0.9 (v) Watch somebody do it
  - @yep+1.4 (v) Do it again yourself
```

Control three is a report. Every morning, it lists [rpt] what was shipped, and never billed. A supervisor clears every line, and initials it. [gdd] That's a good design. It covers every shipment, every day. So we ask to see the last few. [l1] There are initials on August 19, 20, and 21. [l2] On August 24, there's nothing. [l3] And there's been nothing since. The supervisor left, and nobody told the new one. [opn] When we run the report ourselves, there are [fsx] 46 shipments on it, [dlr] for $212,450. [gdn] So it's a good design, and it's [niu] not in use. [chc] Here's one from the news. In 2024, criminals broke into Change Healthcare, which handles medical claims. [pol] Its parent company said that its policy called for {MFA|M F A}, a second step when you sign in. [por] This system didn't have it. That's about security, not financial reporting, but the lesson's the same. [seq] If you'd asked for the policy, you would have seen a good control. [lks] You have to look at the system. [pvr] So how do you know that a control is in use? [nop] The policy manual isn't enough, and neither is "yes, we do that." [yep] Inspect the last one, watch somebody do it, or do it again yourself.

## What do you do when it fails? (fails)

```screen
# Two kinds of __@two2 deficiency__
table Design | Operation
- @e1 The control is __@e1+0.4* missing__ | Nobody __@e2+0.4* does it__
- @e3 It would not work, __@e3+0.8* even if done right__ | The person has __@e4+0.6* no authority, or no training__
--- @nxt
# Either way, you do __@nxt+0.6 five things__
list numbers
- @a1 Do not test it, or rely on it: control risk is __@mxx=yellow* at the maximum__
- @a2 Look for __@a2+0.2* another control__ over the same risk
- @a3 __@a3+0.2* Test more__ of the numbers yourself
- @a4 Think about __@a4+0.2* fraud__
- @a5 If it is serious, write to management and // __@gov* those charged with governance__
--- @ftw
# At Bear Co., we test __@ftw+0.6 where the holes are__
cards h=220
- @b1 ![small-slips] Credits ;; Look for a lot of them // __@b1+1.6* just under $2,500__
- @b2 ![delivery-truck] Shipments ;; Match __@b2+0.4* every one__ // to an invoice
```

So what do you do when a control fails? First, name it. There are two kinds of [two2] deficiency. [e1] If the control is missing, or [e3] wouldn't work even if it's done right, that's design. [e2] If the design is good, and nobody does it, that's operation. And here's one that the exam likes. [e4] If the person doing it doesn't have the authority or the training, that's operation, too. [nxt] Either way, you do five things. [a1] Don't test it, and don't rely on it, so control risk stays [mxx] at the maximum. [a2] Look for another control over the same risk. [a3] Test more of the numbers yourself. [a4] Think about fraud. [a5] And if it's serious, write to management and the board, or as the exam says, [gov] those charged with governance. [ftw] At Bear Co., [b1] we look for a lot of credits just under $2,500. [b2] And we match every shipment this year to an invoice.

## Good today, or good all year? (year)

```screen
# In use is not the same as __@wrk working all year__
table | In use? | Working all year?
- @c1 When | __@c1+0.4* Every audit__ | When you __@c2+0.3* rely on it__
- @c3 How much | __@c3+0.2* One__ is usually enough | If a person does it, __@c4+0.2* a sample__ from the whole year
--- @eqx
# Good, in use, and __@eqx+1.4=yellow it stopped working__
logo equifax
note @eq1 Before the break-in in 2017 ;; The tool was __@eq1+0.5* there, and turned on__
note @eq2 A certificate that it needed ;; Expired for about __@eq2+1.4=yellow* 10 months__
text @eq3 "the expired certificate __@eq3+0.7=line* prevented that tool from performing its intended function__"
text @eq4 A deficiency __@eq4+0.4* in operation__
small Cybersecurity case; U.S. GAO report GAO-18-559, August 2018
--- @pbc
# In a public company, look at __@lsd the last day__
[left 38]
image report 1:1 w=500
[right]
note @adv A material weakness on that day ;; The opinion on controls is __@adv+0.6=yellow* adverse__
note @unq No material weakness on that day ;; It can be __@unq+0.4* unqualified__
--- @wkn
# What if the company fixes it __@fxd+0.6 in August__?
timeline 0..12
- @wkn span gray 0..7 A material weakness
- @fxd 7 w=300 __@fxd+0.2 August 1__ ;; A new control
- @fxg span green 7..12 Tested, and it works
- @ops 12 w=300 __@ops+0.3* December 31__ ;; The opinion on controls
text @cln The opinion on its controls can be __@cln+0.8* unqualified__
text @jan But the audit of the numbers __@jan+0.8=yellow* still covers January to July__
```

One more thing. A control that's in use today isn't the same as one that was [wrk] working all year. [c1] You check that it's in use in every audit, and [c3] looking at one is usually enough. [c2] You test if it worked all year when you want to rely on it. If a person does the control, [c4] that takes a sample from the whole year. [eqx] Before its break-in in 2017, Equifax had a tool that looked for attacks. [eq1] It was there, and it was turned on. [eq2] But a certificate that it needed had expired, about 10 months before. [eq3] So the tool couldn't see what it was supposed to see. That's about security again, but [eq4] it's a deficiency in operation. The design was good, and the control stopped working. [pbc] In a public company, the auditor may also give an opinion on the controls, and it's about [lsd] the last day of the year. [adv] If there's a material weakness on that day, the opinion is adverse. [unq] If there isn't one, it can be unqualified. [wkn] So say there's a material weakness from January to July, and [fxd] the company fixes it on August 1. [fxg] We test the new control, and it works. [ops] On December 31, the weakness is gone, so [cln] the opinion on controls can be unqualified. [jan] But the audit of the numbers still covers January to July.

## Write down why (write)

```screen
# Could somebody else __@fol follow it__?
buckets h=190
- @bw ![form] "We looked at it, and it is good."
  - @bw1 (x) Which control?
  - @bw2 (x) What did we look at?
- @gw ![notes] Enough to follow
  - @gw1 (v) The control, the risk, and __@gw1+1.6* the assertion__
  - @gw2 (v) __@gw2+0.1* What we did__, and which papers we saw
  - @gw3 (v) What we decided, __@gw3+0.8* on both questions__
```

Last, write it down, so that somebody else could [fol] follow it. [bw] "We looked at it, and it's good" isn't enough. [bw1] Which control was it, and [bw2] what did you look at? [gw] So name [gw1] the control, the risk, and the assertion. [gw2] Say what you did, and which papers you saw. [gw3] And say what you decided, on both questions.

## The whole thing on one screen (recap)

```screen
# Three controls, three answers
recap
- @r1 :ruler: First | Would it work, __@z1* if everybody did it right__?
- @r2 :eye: Then | Is somebody __@z2* really doing it__?
- @r3 :circle-check: The balances | __@z3* Good design__, and in use
- @r4 :brick-wall: Small credits | __@z4* Bad design__: more than twice materiality
- @r5 :mail-x: The daily report | Good design, __@z5* not in use__
- @r6 :search: If it fails | Do not rely on it, and __@z6* test more yourself__
```

Let's put it all together. [r1] First, the design. Would it work, [z1] if everybody did it right? [r2] Then, is somebody [z2] really doing it? [r3] The check of the balances was [z3] a good design, and in use. [r4] The small credits were [z4] a bad design. [r5] The daily report was a good design, and [z5] not in use. [r6] And if a control fails, don't rely on it, and [z6] test more yourself.

## Where to go next (outro)

[links] So when a client shows you a control, ask to see the last time that somebody used it. [next] In the next video, we'll buy something, and three papers will have to agree before anybody gets paid. [date] See you in the next one.
