---
number: 11.11
title: Auditing equity
subtitle: Minutes, the transfer agent, treasury stock, and dividends
bear: bicycle
voice: Rob
spoken: shine
strip: Authorize | Confirm | Treasury | Dividends
links: Auditing Debt and Equity: the chapter, practice questions, and simulations
---

## Few deals, big dollars (hook)

```screen
# Equity has __@ti1 few deals__ and __@ti2 big dollars__
[left 38]
image shareholders 1:1 w=480
[right]
big Stockholders' equity
list plain
- @few Far fewer entries than // sales or payables
- @all Auditors usually test __@a1* 100% // of equity transactions__
- @doc Every change leaves a // __@d1* formal legal record__
--- @risk
# Three core __@ti3 equity audit risks__
cards h=190
- @r1 ![board] __@r1b* Authorization__ ;; Stock or buybacks // never approved
- @r2 ![shares] __@r2b* Share counts__ ;; Overissuance or // missing treasury
- @r3 ![loan] __@r3b* Restrictions__ ;; Dividend limits // hidden or broken
--- @meet
# Meet __@ti4 Panda Holdings Corp.__
[left 38]
image office 1:1 w=460
[right]
big Panda Holdings Corp.
list plain
- @biz Mid-sized __@b1 equipment maker__ in Year 1
- @agt Independent __@ag1* registrar and // transfer agent__
- @beg Jan 1, Year 1: __@bg1 500,000 shares__ ($1 par)
- @non Audited under __@g1* AICPA GAAS__
```

Stockholders' equity looks very different from sales or inventory. [few] A company has [ti1] few equity entries, [ti2] each for large dollars. [all] Because every entry is large, auditors usually test [a1] 100% of equity transactions instead of sampling. [doc] And every move leaves a [d1] formal legal record. [risk] Focus on [ti3] three core risks. [r1] [r1b] Authorization: stock issuances, buybacks, or dividends without board approval. [r2] [r2b] Share counts: exceeding authorized shares or miscounting treasury stock. [r3] And [r3b] restrictions: loan covenants capping dividends that management hid or violated. [meet] We will follow [ti4] Panda Holdings Corp., [biz] a Year 1 [b1] equipment maker [agt] using an independent [ag1] registrar and transfer agent. [beg] It starts Year 1 with [bg1] 500,000 shares of $1 par common stock issued and outstanding, [non] audited by Bear and Partners under American Institute of Certified Public Accountants Generally Accepted Auditing Standards, or [g1] AICPA GAAS. [title] In this video, we will [authorize] trace stock issuances to board minutes and the charter, [confirm] compare transfer agent confirmations with in-house stock books, [treasury] audit treasury stock under the cost method, [retained] test retained earnings and covenant limits, and [dividends] recalculate a year-end dividend across three key dates.

## Board minutes and the charter (authorize)

```screen
strip 1
# __@ti1 Two legal papers__ come first
buckets h=185
- @bm ![board] __@bm1* Board minutes__
  - @bm2 Primary proof of __@bm2b* authorization__
  - @bm3 Approves issuances, buybacks, // splits, and dividends
- @ar ![contract] __@ar1* Articles of incorporation__
  - @ar2 Sets classes and __@ar2b* share cap__
  - @ar3 Lists __@ar3b par value__ and rights
--- @char
# Read __@ti5 the corporate charter__ first
[left 58]
doc Articles of incorporation ;; Panda Holdings Corp.
- @ch1 Class | Common stock ($1 par)
- @ch2 Authorized cap | __@ch2b* 1,000,000 shares__
- @ch3 Issued Jan 1 | 500,000 shares
[right]
image equal-shares 1:1 w=360
text @ch4 Room left to issue: // __@ch4b 500,000 shares__
--- @iss
# April 1: __@ti2 60,000 new shares__ issued
[left 58]
doc Stock issuance ;; April 1, Year 1
- @i1 Minutes | __@i1b Approved March 22__
- @i2 New shares | __@i2b 60,000 ($1 par)__
- @i3 Issue price | $20 a share
- (total) @i4 Cash proceeds | ((@i4b $1,200,000))
[right]
image shares 1:1 w=360
text @i5 Vouch every issuance to // __@i5b* board approval__ and cash
--- @cap
# Verify the issuance stays __@ti6 inside the cap__
stack max=1000000 Authorized common stock: 1,000,000 shares
- @cp1 green 560000 __@cp1b* 560,000__ ;; Total issued shares
- @cp2 (hatch) 440000 __@cp2b 440,000__ ;; Still unissued
eq @cp3 500,000 Jan 1 | @cp4 + 60,000 April 1 | @cp5 = [g:**560,000 issued**]
--- @ije
# Trace cash and __@ti3 verify the entry__
journal April 1, Year 1
- @j1 Dr Cash | 1,200,000
- @j2 Cr Common stock ($1 par) | 60,000
- @j3 Cr Additional paid-in capital (APIC) | 1,140,000
eq @e1 60,000 shares | @e2 × $20 | @e3 = [g:**$1,200,000**]
--- @trail
# Four checks on __@ti4 every issuance__
svg h=330
<trail y="150" stops="s1 190, s2 590, s3 990, s4 1390" />
<g data-at="s1"><icon name="gavel" x="190" y="62" size="50" /><text x="190" y="216" text-anchor="middle" hl="s1b*">Minutes</text><text x="190" y="264" text-anchor="middle" class="ax">Authorized?</text></g>
<g data-at="s2"><icon name="scroll-text" x="590" y="62" size="50" /><text x="590" y="216" text-anchor="middle" hl="s2b">Articles</text><text x="590" y="264" text-anchor="middle" class="ax">Under cap?</text></g>
<g data-at="s3"><icon name="landmark" x="990" y="62" size="50" /><text x="990" y="216" text-anchor="middle" hl="s3b">Bank statement</text><text x="990" y="264" text-anchor="middle" class="ax">$1,200,000 in?</text></g>
<g data-at="s4"><icon name="mail" x="1390" y="62" size="50" /><text x="1390" y="216" text-anchor="middle" hl="s4b*">Transfer agent</text><text x="1390" y="264" text-anchor="middle" class="ax">Count matches?</text></g>
```

Step one: authorization. [ti1] Two legal records open every equity audit. [bm] [bm1] Board minutes are [bm2] primary proof of [bm2b] authorization, [bm3] approving stock issuances, repurchases, splits, and dividends. [ar] The [ar1] articles of incorporation state each stock class, [ar2] the [ar2b] authorized share cap, [ar3] and [ar3b] par value and shareholder rights. [char] Start with [ti5] Panda Holdings Corp.'s charter. [ch1] Common stock carries a $1 par value, [ch2] capped at [ch2b] 1,000,000 authorized shares. [ch3] With 500,000 already issued on January 1, [ch4] the company has room for [ch4b] 500,000 more. [iss] On April 1, Year 1, Panda issues [ti2] 60,000 new shares. [i1] We vouch approval to the [i1b] March 22 board minutes. [i2] [i2b] 60,000 shares [i3] at $20 each [i4] bring in [i4b] $1,200,000, [i5] tying every share to [i5b] board approval and cash. [cap] Check that the issuance stays [ti6] inside the authorized cap: [cp3] 500,000 beginning shares [cp4] plus 60,000 new shares [cp5] equals [cp1] [cp1b] 560,000 issued, [cp2] leaving [cp2b] 440,000 still unissued. [ije] Next, trace the deposit to the bank statement and [ti3] check the entry. [e1] 60,000 shares [e2] times $20 [e3] equals $1,200,000. [j1] Debit cash $1,200,000, [j2] credit common stock at $1 par for $60,000, [j3] and credit additional paid-in capital, or APIC, for $1,140,000. [trail] Keep [ti4] all four checks together: [s1] [s1b] board minutes for approval, [s2] [s2b] articles for the share cap, [s3] [s3b] bank statement for cash received, [s4] and the [s4b] transfer agent for updated counts.

## The registrar and transfer agent (confirm)

```screen
strip 2
# Two outsiders who __@ti1 guard share records__
cards h=195
- @rg ![shield] __@rg1* Independent registrar__ ;; Prevents __@rg1b* overissuance__ // beyond the charter
- @ta ![letter] __@ta1* Transfer agent__ ;; Tracks shareholders // and __@ta2 pays dividends__
--- @pers
# Why agent confirmations are __@ti6 so persuasive__
[left 38]
image letter 1:1 w=440
[right]
big Direct external evidence
list plain
- @ex Knowledgeable __@ex1* independent party__ // outside the company
- @ex2 Replies directly to // __@ex2b* the auditor__
- @ex3 Replaces detailed testing of // __@ex3b internal stock records__
--- @conf
# What the __@ti2 transfer agent confirms__
[left 58]
doc Direct confirmation ;; Independent transfer agent
- @cf1 Authorized shares | 1,000,000
- @cf2 Issued shares | __@cf2b 560,000__
- @cf3 Treasury shares | __@cf3b 40,000__
- @cf4 Dividends paid | __@cf4b* Confirmed directly__
[right]
image shares 1:1 w=360
text @cf5 Confirms ending counts // and __@cf5b* dividends paid__
--- @cmp
# Transfer agent versus __@ti3 in-house stock book__
buckets h=185
- @ag ![letter] Uses transfer agent
  - @ag1 Confirm shares __@ag1b* directly__
  - @ag2 Strong __@ag2b* external evidence__
- @in ![filing-cabinet] Keeps own stock book
  - @in1 Inspect __@in1b* certificate book__ // and canceled stubs
  - @in2 Internal record: __@in2b=yellow* weaker__ // than confirmation
--- @book
# Inside a small client's __@ti5 stock certificate book__
[left 38]
image filing-cabinet 1:1 w=450
[right]
big No independent transfer agent
list numbers
- @bk1 Account for __@bk1b* prenumbered // stock certificates__ in sequence
- @bk2 Inspect __@bk2b* canceled certificates__ // attached to their stubs
- @bk3 Reconcile open stubs to // __@bk3b* general ledger share counts__
--- @trap
# Match __@ti4 each document__ to what it proves
table tight Audit evidence | What it proves best
- @t1 __@t1b* Transfer agent confirmation__ | Year-end share counts
- @t2 __@t2b* Board minutes__ | Transaction was authorized
- @t3 __@t3b* Bank statement or check__ | Cash received or paid
- @t4 __@t4b* Management representation__ | Supports, never replaces minutes
```

Step two: confirmations. Larger corporations separate stock record keeping using [ti1] two independent outsiders. [rg] An [rg1] independent registrar countersigns stock certificates to prevent [rg1b] overissuance past the charter's authorized share cap. [ta] A [ta1] transfer agent maintains detailed shareholder records, processes share transfers, and [ta2] often distributes cash dividends. [pers] That structure makes agent confirmations [ti6] highly persuasive audit evidence: [ex] the agent is a knowledgeable [ex1] independent third party, [ex2] it replies straight to [ex2b] the auditor without passing through management, [ex3] and its reply largely replaces detailed testing of [ex3b] internal stock records. [conf] Look at [ti2] what the confirmation covers: [cf1] shares authorized, [cf2] [cf2b] shares issued, [cf3] [cf3b] treasury and outstanding counts, [cf4] plus [cf4b] dividends paid, [cf5] verifying year-end totals and [cf5b] cash payouts directly. [cmp] Contrast that with a closely held firm keeping an [ti3] in-house stock book. [ag] With an agent, [ag1] [ag1b] direct confirmation gives [ag2] [ag2b] strong external evidence. [in] Without an agent, [in1] we inspect the [in1b] certificate book, [in2] which is [in2b] weaker internal evidence. [book] Inside a closely held client's [ti5] stock certificate book, run three careful steps: [bk1] account for [bk1b] prenumbered certificates in sequence, [bk2] inspect [bk2b] canceled certificates stapled to their stubs, [bk3] and reconcile open stubs to the [bk3b] general ledger. [trap] Never confuse what [ti4] each paper proves. [t1] The [t1b] transfer agent confirms share counts, not approval. [t2] [t2b] Board minutes prove authorization. [t3] [t3b] Bank statements prove cash flow. [t4] And a [t4b] written representation only supports other proof; it never replaces board minutes.

## Auditing treasury stock (treasury)

```screen
strip 3
# September 10: __@ti1 40,000 shares__ bought back
[left 58]
doc Share repurchase ;; September 10, Year 1
- @ts1 Minutes | __@ts1b Approved August 28__
- @ts2 Repurchased | __@ts2b 40,000 shares__
- @ts3 Price paid | $22 a share
- (total) @ts4 Cash outflow | ((@ts4b $880,000))
[right]
image money-back 1:1 w=360
text @ts5 Vouch to __@ts5b* minutes__ and // trace __@ts5c* $880,000__ cash
--- @vch
# Three proofs on __@ti5 a stock repurchase__
svg h=300
<trail y="135" stops="v1 240, v2 790, v3 1340" />
<g data-at="v1"><icon name="gavel" x="240" y="50" size="50" /><text x="240" y="202" text-anchor="middle" hl="v1b*">Board minutes</text><text x="240" y="250" text-anchor="middle" class="ax">Best proof of approval</text></g>
<g data-at="v2"><icon name="banknote" x="790" y="50" size="50" /><text x="790" y="202" text-anchor="middle" hl="v2b">Canceled check</text><text x="790" y="250" text-anchor="middle" class="ax">Proves $880,000 paid</text></g>
<g data-at="v3"><icon name="mail" x="1340" y="50" size="50" /><text x="1340" y="202" text-anchor="middle" hl="v3b">Transfer agent</text><text x="1340" y="250" text-anchor="middle" class="ax">Proves shares held</text></g>
text @v4 A canceled check alone __@v4b=yellow* never proves authorization__
--- @tje
# Record treasury stock under __@ti2 the cost method__
journal September 10, Year 1
- @tj1 Dr Treasury stock (contra-equity) | 880,000
- @tj2 Cr Cash | 880,000
list
- (x@tj3) @tj3 __@tj3b=yellow* Not an asset__ on the balance sheet
- (x@tj4) @tj4 __@tj4b=yellow* Not charged__ to retained earnings
--- @stk
# Issued versus __@ti3 outstanding shares__
stack max=560000 Panda Holdings Corp. shares after September 10
- @sk1 green 520000 __@sk1b* 520,000__ ;; Outstanding shares
- @sk2 (hatch) 40000 __@sk2b=yellow* 40,000__ ;; Treasury shares
text @sk3 Confirm both counts with the __@sk3b* transfer agent__, // or inspect certificates if kept in-house
--- @imp
# Why treasury stock hits __@ti4 two exam traps__
buckets h=190
- @im1 ![ledger] Retained earnings
  - @im1a Cost method uses // __@im1b* contra-equity__
  - @im1c Explains __@im1d=yellow* $0__ of // retained earnings change
- @im2 ![shareholders] Cash dividends
  - @im2a Issued, __@im2b=yellow* not outstanding__
  - @im2c Treasury shares receive // __@im2d=yellow* $0__ in dividends
```

Step three: treasury stock. On September 10, Year 1, Panda Holdings Corp. buys back [ti1] 40,000 of its own shares. [ts1] Vouch approval to the [ts1b] August 28 board minutes. [ts2] Verify [ts2b] 40,000 shares [ts3] at $22 each [ts4] totaling [ts4b] $880,000, [ts5] tracing both [ts5b] board approval and the [ts5c] $880,000 payment. [vch] Separate [ti5] what each proof shows on a buyback: [v1] [v1b] board minutes prove authorization, [v2] the [v2b] canceled check proves cash left, [v3] and the [v3b] transfer agent confirms resulting shares. [v4] A check alone [v4b] never proves authorization. [tje] Check the entry under [ti2] the cost method: [tj1] debit treasury stock $880,000, [tj2] credit cash $880,000. [tj3] Treasury stock is contra-equity, [tj3b] never an asset, [tj4] and [tj4b] never charged to retained earnings. [stk] Track [ti3] issued versus outstanding shares. Out of 560,000 issued shares, [sk1] [sk1b] 520,000 remain outstanding [sk2] and [sk2b] 40,000 sit in treasury. [sk3] Confirm both figures with the [sk3b] transfer agent, or inspect held certificates if kept in-house. [imp] Lock in [ti4] two classic treasury traps. [im1] On retained earnings: [im1a] under the cost method, treasury stock sits in [im1b] contra-equity, [im1c] explaining [im1d] zero dollars of retained earnings movement. [im2] On dividends: [im2a] treasury shares are issued but [im2b] not outstanding, [im2c] so they earn [im2d] zero dividends.

## Retained earnings and restrictions (retained)

```screen
# Audit __@ti1 100% of retained earnings__
bridge h=350 $
- @re1 (start) Jan 1 balance | 3500000
- @re2 Audited net income | +850000
- @re3 Dividends declared | -260000
- @re4 (total) green Expected Dec 31 | 4090000
text @re5 Ledger shows __@re5b $4,210,000__: investigate __@re5c=yellow* $120,000__
--- @gap
# Compare expected balance against __@ti6 the ledger__
stack max=4210000 Retained earnings at December 31, Year 1
- @gp1 gray 4090000 $4,090,000 ;; Expected balance
- @gp2 green 120000 __@gp2b* $120,000__ ;; Direct credit // to investigate
eq @gp3 $4,210,000 | @gp4 - $4,090,000 | @gp5 = [g:**$120,000 gap**]
--- @why
# Why __@ti2 direct credits__ get extra scrutiny
[left 38]
image ledger 1:1 w=450
[right]
big Unexplained $120,000 credit
list plain
- @w1 Direct entries __@w1b=yellow* bypass // the income statement__
- @w2 Vouch support for __@w2b* prior-period // adjustments__ or new standards
- @w3 Treasury buyback at cost // explains __@w3b=yellow* $0__ of the gap
--- @cov
# Check loan contracts for __@ti3 dividend restrictions__
[left 38]
image loan 1:1 w=460
[right]
doc Bank loan covenant ;; Panda Holdings Corp.
- @cv1 Floor | Retained earnings >= __@cv1b $3,800,000__
- @cv2 Actual | __@cv2b* $4,090,000 (met)__
- @cv3 Note | __@cv3b* Still disclose__ the limit
--- @brk
# Change one fact: __@ti4=yellow dividend breaks the floor__
columns h=370 $
- @bk0 Covenant floor | 3,800,000
- @bk1 green Retained earnings | 3,700,000
text @bk2 Below the floor by __@bk2b=yellow* $100,000__: the bank can demand repayment
--- @resp
# What the auditor does after __@ti5 a covenant breach__
[left 38]
image notes 1:1 w=440
[right]
list
- (x@rp1) @rp1 Do __@rp1b=yellow* not reverse__ a properly // declared and paid dividend
- (v@rp2) @rp2 Evaluate __@rp2b* reclassifying debt // as current__ unless waived over 1 year
- (v@rp3) @rp3 Verify disclosure and weigh // __@rp3b* going concern__
```

Next, audit [ti1] 100% of retained earnings. [re1] Panda Holdings Corp. opened Year 1 at $3,500,000. [re2] Add audited net income of $850,000 [re3] and subtract $260,000 of dividends declared, [re4] giving an expected ending balance of $4,090,000. [re5] Yet the ledger reports [re5b] $4,210,000, leaving [re5c] $120,000 unexplained. [gap] Compare our expectation directly against [ti6] the ledger: [gp3] $4,210,000 [gp4] minus [gp1] $4,090,000 [gp5] leaves a [gp2] [gp2b] $120,000 direct credit to investigate. [why] Why do [ti2] direct entries to retained earnings demand close inspection? [w1] Because they [w1b] bypass the income statement. [w2] We inspect support to see if the $120,000 is a legitimate [w2b] prior-period adjustment or new-standard transition. [w3] Remember: Panda's treasury buyback explains [w3b] zero dollars of that gap. [cov] Also read loan agreements for [ti3] dividend restrictions. [cv1] Panda's bank loan bars dividends if retained earnings fall below [cv1b] $3,800,000. [cv2] At [cv2b] $4,090,000, Panda complies, [cv3] yet the notes must [cv3b] still disclose that restriction. [brk] Now change one fact: suppose a bigger dividend leaves retained earnings at [bk1] $3,700,000, below the [bk0] $3,800,000 floor, [ti4] breaking the covenant [bk2] by [bk2b] $100,000. [resp] Watch how the auditor responds to [ti5] that breach. [rp1] Do [rp1b] not propose reversing a properly declared and paid dividend; the dividend accounting itself is right. [rp2] Instead, evaluate [rp2b] reclassifying the loan as current unless the lender waived its right for more than a year, [rp3] check disclosures, and weigh [rp3b] going concern.

## Testing dividends and three key dates (dividends)

```screen
strip 4
# Three dates in __@ti1 the board minutes__
timeline 0..60 pad=0
- @dt0 year gray 0..40 Year 1
- @dt0 year gray 40..60 Year 2
- @dt1 6 w=260 __@dt1b* Nov 25__ ;; Declared ($0.50)
- @dt2 25 w=240 __@dt2b* Dec 15__ ;; Record date
- @dt3 38 w=230 Dec 31 ;; Year-end
- @dt4 52 w=240 __@dt4b Jan 12__ ;; Paid
- @dt5 span green 6..52 __@dt5b* Legal liability at Dec 31__
--- @new
# Watch the __@ti2=yellow December 20 share trap__
[left 38]
image calendar 1:1 w=450
[right]
big Record date sets who gets paid
list plain
- @nw1 Dec 15 record date: __@nw1b* 520,000 shares__
- @nw2 Dec 20: issued __@nw2b=yellow 30,000 more shares__
- @nw3 Dec 31 outstanding: 550,000 shares
- @nw4 Those 30,000 shares earn __@nw4b=yellow* $0__
--- @calc
# Recalculate __@ti3 dividends payable__ at Dec 31
table Panda Holdings Corp. (Dec 15 record date) | Shares
- @c1 Issued shares on Dec 15 | 560,000
- @c2 Less: treasury shares | __@c2b=yellow (40,000)__
- @c3 Outstanding on record date | __@c3b* 520,000__
- (total) @c4 At $0.50 a share | ((@c4b $260,000))
--- @wrong
# Three numbers candidates pick at __@ti5 year-end__
table tight Calculation | Total | Right?
- @wr1 520,000 record-date shares × $0.50 | $260,000 | @wr1b __@wr1c* Right__
- @wr2 550,000 Dec 31 shares × $0.50 | 275,000 | @wr2b __@wr2c=yellow* Includes Dec 20 shares__
- @wr3 560,000 issued shares × $0.50 | 280,000 | @wr3b __@wr3c=yellow* Pays treasury stock__
--- @pay
# Trace the dividend __@ti6 past year-end__
cards h=190
- @py1 ![letter] __@py1b* Transfer agent report__ ;; Agree total $260,000 // dividends paid
- @py2 ![banker] __@py2b* Bank statement__ ;; Trace January 12 // cash disbursement
--- @jan
# Does a dividend belong on __@ti4 the Year 1 balance sheet__?
fork
- @j1 Declared by __@j1b Dec 31, Year 1__? ;; Declared Nov 25 | @j1+0.5 No > __@j1c=yellow* $0 Year 1 liability__
- @j2 Still unpaid at __@j2b Dec 31, Year 1__? ;; Paid Jan 12, Year 2 | @j2+0.5 No > Already paid
- @j3 (end) __@j3b* $260,000 liability__ at Dec 31
--- @sub
# What if the board declared on __@ti7 January 5, Year 2__?
[left 38]
image notes 1:1 w=450
[right]
big Declared after year-end
list
- (x@sb1) @sb1 __@sb1b=yellow* $0 liability__ at December 31, Year 1
- (v@sb2) @sb2 Disclose as a __@sb2b* subsequent event__ // in the notes if material
- (v@sb3) @sb3 Check new declaration against // __@sb3b* loan covenant limits__
```

Step four: testing dividends. [dt0] Pull [ti1] three dates straight from the board minutes. [dt1] [dt1b] November 25, Year 1: the board declares $0.50 per share. [dt2] [dt2b] December 15 is the record date. [dt3] Year 1 closes December 31, [dt4] and cash leaves on [dt4b] January 12, Year 2. [dt5] Because a cash dividend becomes a [dt5b] legal liability upon declaration, Panda owes it at December 31. [new] Now watch [ti2] the December 20 share trap. [nw1] On the December 15 record date, [nw1b] 520,000 shares are outstanding. [nw2] On December 20, Panda issues [nw2b] 30,000 new shares, [nw3] bringing year-end shares to 550,000. [nw4] Because those 30,000 shares came after the record date, they earn [nw4b] zero dollars of this dividend. [calc] Let's [ti3] recalculate dividends payable. [c1] Start with 560,000 issued shares on December 15. [c2] Subtract [c2b] 40,000 treasury shares, [c3] leaving [c3b] 520,000 eligible shares. [c4] Multiply 520,000 by $0.50 for [c4b] $260,000. [wrong] Compare the [ti5] three exam choices. [wr1] 520,000 shares times $0.50 equals $260,000: [wr1b] [wr1c] right. [wr2] $275,000 [wr2b] [wr2c] wrongly includes the December 20 shares. [wr3] $280,000 [wr3b] [wr3c] wrongly pays treasury stock. [pay] Next, trace the payout [ti6] past year-end: [py1] agree the $260,000 total to the [py1b] transfer agent's dividend report, [py2] and trace the January 12 cash transfer to the [py2b] bank statement. [jan] Check [ti4] when a dividend lands on the Year 1 balance sheet: [j1] was it declared by [j1b] December 31, Year 1? If not, [j1c] zero Year 1 liability. [j2] Was it still unpaid at [j2b] December 31? Yes, so Panda reports the [j3] [j3b] $260,000 liability. [sub] Flip the date to [ti7] January 5, Year 2: [sb1] Panda records [sb1b] zero liability at year-end, [sb2] discloses the declaration as a [sb2b] subsequent event if material, [sb3] and verifies compliance with any [sb3b] loan dividend limits.

## Auditing equity on one screen (recap)

```screen
strip off
# Minutes, transfer agent, treasury stock, and dividends
recap
- @r1 :gavel: Authorization | Vouch 100% to __@z1* board minutes__ and __@z2* articles__
- @r2 :mail: Transfer agent | Confirm __@z3* shares and dividends__ directly
- @r3 :file-stack: No agent | Inspect __@z4* certificate book__ and stubs
- @r4 :wallet: Treasury stock | Cost method: __@z5* contra-equity__, no dividends
- @r5 :book-open: Retained earnings | Scrutinize __@z6* direct entries__ and __@z7* loan limits__
- @r6 :calendar-check: Dividends | __@z8* Declaration__ sets liability; __@z9* record__ sets shares
```

Here is auditing equity on one screen. [r1] Vouch 100% of equity deals to [z1] board minutes for approval and [z2] articles of incorporation for share caps. [r2] Confirm [z3] authorized, issued, and outstanding shares plus dividends paid directly with an independent registrar and transfer agent. [r3] Without an agent, inspect the [z4] stock certificate book and canceled stubs. [r4] Record treasury stock at cost as [z5] contra-equity, never an asset, never reducing retained earnings, and earning no dividends. [r5] Audit all of retained earnings, investigating [z6] direct entries that bypass income and checking [z7] loan dividend limits. [r6] And for dividends, [z8] declaration date sets the year-end liability while [z9] record date sets eligible shares.

## Where to go next (outro)

Every dollar of equity traces back to a formal resolution, a charter, or an independent agent's record. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we turn from the numbers on the statements to testing what the notes say, account by account. [date] See you there.
