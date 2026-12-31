---
number: 10.10
title: Leaving S status
subtitle: How an S election ends, splitting the year, and pulling cash out tax-free
bear: coffee
voice: Rob
spoken: shine
strip: How it ends | Split year | PTTP window | 5-year wait
links: Tax Planning for S Corporations: the chapter, practice questions, and a simulation
---

## When an S corporation becomes a C corporation (hook)

```screen
# Leaving S status starts __@ti1 two urgent clocks__
[left 38]
image closed-office 1:1 w=450
[right]
big @op On purpose, or by accident
list plain
- @c1 Mid-year exit __@c1b* splits the year__ into S and C returns
- @c2 __@c2b* 1-year window__ opens to pull out AAA in cash
- @c3 __@c3b=yellow* 5-year lock__ blocks re-electing S status
--- @three
# Three ways an S election __@ti2 comes to an end__
cards h=190
- @w1 ![signing] __@w1b Revocation__ ;; Over 50% consent
- @w2 ![signing-no] __@w2b Disqualified__ ;; >100, bad buyer, 2nd class
- @w3 ![hourglass] __@w3b Passive income__ ;; >25%, 3 years + AE&P
--- @when
# Each exit takes effect on a __@ti3 different day__
table How S status ends | Effective date
- @e1 Revocation filed by March 15 | __@e1b* January 1__ of current year
- @e2 Revocation filed after March 15 | __@e2b January 1__ of next year (or stated date)
- @e3 Ceasing to qualify | __@e3b=yellow* Exact day__ the event happens
- @e4 3 years excess passive income + AE&P | __@e4b January 1__ of year 4
```

An S corporation doesn't stay one forever. [op] Sometimes owners leave on purpose to raise venture capital or keep profits at 21%, and sometimes someone breaks a rule by accident. Either way, leaving S status starts [ti1] two urgent clocks. [c1] A mid-year exit [c1b] splits the year into two corporate returns. [c2] A [c2b] one-year window opens to pull already-taxed AAA out in cash before C corporation dividend rules trap it. [c3] And a [c3b] five-year lock bars coming right back. [three] Three exits bring an S election [ti2] to an end: [w1] [w1b] voluntary revocation by over half the shares, [w2] [w2b] ceasing to qualify as a small business corporation, [w3] or [w3b] three straight years of excess passive income while carrying accumulated E&P. [when] Each hits a [ti3] different effective date: [e1] revoke by March 15 for [e1b] January 1 of this year; [e2] after March 15 for [e2b] January 1 of next year or a stated later date; [e3] break a rule, and it ends that [e3b] exact day; [e4] fail the passive test three years with AE&P, and it ends [e4b] January 1 of year four. [title] We'll cover [revoke] revocation, [accident] accidental breaks and passive income, [split] split short years, [pttp] pulling out tax-free cash, [losses] freeing suspended losses, and [fiveyr] the five-year wait.

## Voluntary revocation and deadlines (revoke)

```screen
strip 1
# Revoking takes __@ti1 more than 50%__, not 100%
[left 40]
image shareholders 5:4 w=470 | @my Maya | @ow Owen | @sm Sam
[right]
big @pr Pine Ridge Inc.: 1,000 shares total
list plain
- @sh1 Maya (400) and Owen (200) consent: __@sh1b* 60%__
- @sh2 Sam (400) says no: he __@sh2b=yellow cannot block__ it
- @sh3 Electing S status takes __@sh3b 100%__; ending it takes __@sh3c >50%__
--- @mar
# The __@ti2 March 15__ cutoff decides which year changes
timeline 0..12 pad=0 w=350
- @t1 year green 0..3.4 Jan-Mar
- @t2 year gray 3.4..12 Apr-Dec
- @t1 2.0 __@t1b Filed Mar 10, 2027__ ;; Retroactive to Jan 1, 2027
- @t2 6.8 __@t2b Filed Apr 5, 2027__ ;; Effective Jan 1, 2028
- @t3 10.2 ^ __@t3b Stated date__ ;; Any date on or after filing
--- @clean
# Planning move: pick __@ti3 January 1__ for one clean year
[left 38]
image calendar 1:1 w=440
[right]
big @cl Why timing a revocation pays off
list plain
- @cl1 Effective January 1 means __@cl1b* no split year__ or extra short return
- @cl2 File by the __@cl2b 15th day of the 3rd month__ (March 15)
- @cl3 Count both __@cl3b voting and nonvoting__ shares in the >50% test
```

Start with an intentional exit: voluntary revocation. [pr] Pine Ridge Inc., a calendar-year S corporation, has 1,000 shares outstanding: [my] Maya owns 400, [ow] Owen owns 200, [sm] and Sam owns 400. [sh1] Maya and Owen want to revoke and hold 600 shares combined, or [sh1b] 60%. [sh2] Sam votes no, [sh2b] but his 40% cannot block the revocation. [sh3] Remember the contrast: making an S election requires [sh3b] 100% unanimous consent, whereas revoking it takes [ti1] [sh3c] more than 50% of all stock. [mar] Next, check the [ti2] March 15 cutoff when the revocation specifies no effective date. [t1] Filed on [t1b] March 10, 2027, it reaches back to January 1, 2027, so Pine Ridge is a C corporation all year. [t2] Filed on [t2b] April 5, 2027, it waits until January 1, 2028. [t3] Shareholders may also name any [t3b] prospective date on or after the filing date. [clean] [cl] That gives an easy planning rule: [ti3] pick January 1 when you can, [cl1] so you get [cl1b] no split year and no extra short return. [cl2] Just file by [cl2b] March 15 for the current year, [cl3] counting both [cl3b] voting and nonvoting shares toward the majority.

## Accidental termination and passive income (accident)

```screen
# Three ways to __@ti1 break S status__ on the spot
[left 38]
image three-gates 4:3 w=470
[right]
big @ac Ends on the __@acb=yellow* exact day__ it occurs
list numbers
- @a1 Exceeding __@a1b* 100 shareholders__
- @a2 Even 1 share to an __@a2b* ineligible owner__ (foreign, corp, partnership)
- @a3 Creating a __@a3b* second class of stock__ (voting differences fine)
--- @fix
# Prevent it by contract, or seek __@ti2 inadvertent relief__
[left 38]
image contract 1:1 w=440
[right]
list plain
- @f1 __@f1b* Shareholder agreements__: buy-sell rules block ineligible sales
- @f2 __@f2b* Inadvertent termination relief__: IRS can forgive an accidental break
- @f3 Fix it __@f3b promptly__ once found and agree to IRS adjustments
--- @pas
# The __@ti3 3-year passive income__ trap needs AE&P
[left 38]
image tilted-scale 1:1 w=440
[right]
big @ps Only hits S corps with old C corp __@psb* AE&P__
list plain
- @p1 Passive investment income __@p1b* > 25%__ of gross receipts
- @p2 Ending each of __@p2b 3 consecutive years__ with AE&P
- @p3 __@p3b 21% tax__ each bad year; ends __@p3c=yellow Jan 1 of year 4__
--- @what
# What counts in the __@ti4 25% passive test__?
buckets h=180
- @u1 ![store] __@u1b Not passive (helps!)__
  - @u2 Active rental business with __@u2b* significant services__
  - @u3 Counts in total gross receipts
- @u4 ![warehouse] __@u4b Passive (hurts!)__
  - @u5 Net-lease rent, interest, dividends, royalties
  - @u6 Selling land? Only the __@u6b=yellow capital gain__ enters gross receipts
--- @purge
strip done 1 @pg2 Zero AE&P = safe
# Purge old AE&P to __@ti5 stop the trap cold__
[left 38]
image safe 1:1 w=440
[right]
big @pg No AE&P at year-end = __@pgb* never terminates__
list plain
- @pg1 Elect to pay out __@pg1b AE&P before AAA__ (or a deemed dividend)
- @pg2 Clear AE&P before Year 3 ends, and risk __@pg2b* drops to zero__
```

Now look at accidental exits. [ac] Stop qualifying, and S status [ti1] breaks on the [acb] exact day it occurs: [a1] passing [a1b] 100 shareholders, [a2] selling one share to an [a2b] ineligible owner like a nonresident alien, corporation, or partnership, [a3] or adding a [a3b] second class of stock with different payout rights. [fix] Prevent that with [f1] [f1b] shareholder buy-sell agreements. If a slip happens anyway, [f2] [ti2] [f2b] inadvertent termination relief lets the IRS forgive it [f3] if fixed [f3b] promptly once discovered. [pas] Third is the [ti3] three-year passive income trap. [ps] It hits only S corporations carrying old C corporation [psb] AE&P. [p1] If passive income tops [p1b] 25% of gross receipts [p2] for [p2b] three straight years ending with AE&P, [p3] the company owes a [p3b] 21% excess net passive income tax each year, and S status ends [p3c] January 1 of year four. [what] Watch two rules in that [ti4] 25% test: [u1] [u1b] active rentals with [u2] [u2b] significant services stay out of passive income [u3] while boosting gross receipts; [u4] [u4b] [u5] net-lease rent, interest, dividends, and royalties are passive, [u6] and selling land adds only its [u6b] capital gain to gross receipts. [purge] To [ti5] stop the trap cold, [pg] eliminate AE&P so it [pgb] never fires: [pg1] elect [pg1b] AE&P-first or a deemed dividend before Year 3 ends, [pg2] and the risk [pg2b] drops to zero.

## Splitting the S and C short years (split)

```screen
strip 2
# A mid-year break __@ti1 splits one year into two returns__
[left 38]
image two-books 1:1 w=440
[right]
big @sp May 1, 2027: Sam sells 5% to a nonresident alien
list plain
- @s1 __@s1b S short year__ (Jan 1-Apr 30, 120 days): __@s1c Form 1120-S__
- @s2 __@s2b C short year__ (May 1-Dec 31, 245 days): __@s2c Form 1120__ at 21%
--- @yr
# Pine Ridge Inc. earns __@ti2 $730,000__ in 2027
timeline 0..12 pad=0 w=360
- @y1 year green 0..4 S year
- @y2 year gray 4..12 C year
- @y1 2.0 __@y1b Earned Jan-Apr__ ;; $400,000 (120 days)
- @br 4 ^ __@brb May 1__ ;; Termination day
- @y2 8.2 __@y2b Earned May-Dec__ ;; $330,000 (245 days)
--- @alloc
# Two ways to divide the __@ti3 $730,000__ of income
table Allocation of $730,000 | Daily pro rata | Close the books
- @c2 S short year (Form 1120-S) | $240,000 (120/365) | @c2b $400,000
- @c3 C short year (Form 1120) | ((@cv3=black $490,000)) (245/365) | @c3b ((@cv4 $330,000))
text @c4 Pro rata is the __@c4b default__; closing the books uses __@c4c actual results__
--- @taxc
# That choice shifts corporate tax by __@ti4 $33,600__
columns h=340 max=120000 $
- (legend) gray Default: daily pro rata (21% × $490,000)
- (legend) green Close the books (21% × $330,000)
- @c1 C short-year federal tax | ((@cv1=black 102900)) | ((@cv2 69300))
text @c5 Shareholders weigh lower __@c5b corporate tax__ against higher __@c5c personal income__
--- @cb
strip done 2 @cb3 Close if >=50% sold
# Who must consent to __@ti5 close the books__?
[left 38]
image books-close 1:1 w=440
[right]
list plain
- @cb1 Voluntary election needs __@cb1b* every S-year owner__
- @cb2 Plus every owner on __@cb2b* day one__ of the C short year
- @cb3 __@cb3b=yellow* Mandatory__ if 50% or more of stock changes hands that year
```

What happens when S status breaks mid-year? [sp] On May 1, 2027, Sam sells 5% of Pine Ridge Inc. to a nonresident alien, the year's only sale. That [ti1] splits 2027 into two returns: [s1] January 1 through April 30, 120 days, is the [s1b] S short year on [s1c] Form 1120-S; [s2] May 1 through December 31, 245 days, is the [s2b] C short year on [s2c] Form 1120 at 21%. [yr] Pine Ridge earns [ti2] $730,000 total: [y1] [y1b] $400,000 before [br] [brb] May 1, [y2] and [y2b] $330,000 afterward. [alloc] Two methods divide that [ti3] $730,000. [c4] Daily pro rata is the [c4b] default: [c2] 120 of 365 days gives $240,000 to the S year, [c3] and 245 days puts [cv3] $490,000 in the C year. Closing the books uses [c4c] actual earnings: [c2b] $400,000 in the S year [c3b] and [cv4] $330,000 in the C year. [taxc] [c1] At 21%, corporate tax drops from [cv1] $102,900 to [cv2] $69,300, a [ti4] $33,600 swing. [c5] Owners balance lower [c5b] corporate tax against higher [c5c] personal pass-through income. [cb] To [ti5] close the books voluntarily, [cb1] you need consent from [cb1b] every S-year owner [cb2] plus every owner on [cb2b] day one of the C year. [cb3] If [cb3b] 50% or more of stock changes hands that year, closing the books is mandatory.

## Pulling out AAA tax-free during the PTTP (pttp)

```screen
strip 3
# One final window: the __@ti1 Post-Termination Transition Period__
[left 38]
image scorp-basis-waterfall 1:1 w=450
[right]
big @pt PTTP: pulling remaining AAA out tax-free
list plain
- @p1 Runs until the __@p1b* later__ of two dates:
- @p2 __@p2b 1 year__ after the last day of the last S year, or
- @p3 The __@p3b due date__ (with extensions) of the last Form 1120-S
--- @csh
# Inside the PTTP, AAA comes out tax-free __@ti2 in cash only__
[left 38]
image cash 1:1 w=440
[right]
big @cs Remaining AAA = profits already taxed to owners
list plain
- @cs1 __@cs1b* Cash distributions__ draw from AAA first, tax-free up to stock basis
- @cs2 Distributing __@cs2b=yellow* property__ fails: taxed as a C corp distribution
- @cs3 After the PTTP closes, leftover AAA is __@cs3b=yellow locked away__
--- @dt
# Pine Ridge Inc. revokes effective __@ti3 January 1, 2027__
[left 38]
image weigh-dates 4:3 w=470
[right]
big @d0 Final 2026 Form 1120-S filed March 15, 2027
list plain
- @d1 Last S day Dec 31, 2026: PTTP ends __@d1b* Dec 31, 2027__
- @d2 Starting AAA: __@d2b $70,000__; Maya's stock basis: __@d2c $90,000__
- @d3 Pine Ridge Inc. has ample C corporation __@d3b E&P__
--- @two
# One payout beats the clock; __@ti4=yellow one misses it__
table Maya's cash distributions | Amount | In PTTP? | Taxable dividend
- @m1 June 2027 | $50,000 | @m1b __@m1c* Yes__ | ((@mv1 $0))
- @m2 March 2028 | 40,000 | @m2b __@m2c=yellow* No__ | ((@mv2 $40,000))
text @m3 After June, __@m3b $20,000 of AAA__ was left, and waiting past Dec 31 wasted it
--- @over
# What if PTTP cash __@ti5 exceeds AAA__?
stack max=90000 Maya takes $90,000 cash in June 2027 (C-year E&P = $50,000)
- @o1 green 70000 $70,000 ;; __@o1b* From AAA: tax-free__ (cuts stock basis to $20,000)
- @o2 dark 20000 $20,000 ;; __@o2b=yellow Excess: C corp dividend__ out of E&P
text @o3 Only cash up to __@o3b AAA and stock basis__ escapes dividend tax
```

After S status ends, AAA holds profits owners already paid tax on. [pt] To let them pull that out before C corporation dividend rules lock it up, the law opens the [ti1] Post-Termination Transition Period, or {PTTP|P T T P}. [p1] It runs until the [p1b] later of [p2] [p2b] one year after the last S day, [p3] or the [p3b] extended due date of the last Form 1120-S. [csh] [cs] Inside that window, remaining AAA comes out tax-free [ti2] in cash only. [cs1] [cs1b] Cash distributions reduce AAA and stock basis tax-free. [cs2] Distributing [cs2b] noncash property doesn't qualify and triggers C corporation rules. [cs3] Once the {PTTP|P T T P} ends, leftover AAA is [cs3b] locked away. [dt] Check Pine Ridge Inc., assuming Maya is sole owner and revokes effective [ti3] January 1, 2027. [d0] It files Form 1120-S on March 15, 2027 without an extension, [d1] so the {PTTP|P T T P} runs through [d1b] December 31, 2027. [d2] AAA is [d2b] $70,000, stock basis is [d2c] $90,000, [d3] and C-year [d3b] E&P is ample. [two] [m1] In June 2027, [m1b] [m1c] inside the {PTTP|P T T P}, $50,000 cash comes from AAA: [mv1] zero dividend, leaving $20,000 AAA and $40,000 basis. [m2] In March 2028, [m2b] [m2c] past the deadline, $40,000 cash [ti4] misses the window: all [mv2] $40,000 is a dividend. [m3] Taking the last [m3b] $20,000 by December 31 would have kept it tax-free. [over] What if June's cash [ti5] exceeds AAA, say $90,000 with $50,000 of C-year E&P? [o1] $70,000 is [o1b] tax-free from AAA, [o2] and $20,000 is a [o2b] dividend. [o3] Only cash up to [o3b] AAA and stock basis escapes tax.

## Freeing suspended losses (losses)

```screen
# The PTTP gives __@ti1 suspended losses__ one last shot
[left 38]
image basis-two-way-tanks 1:1 w=450
[right]
big @ls Treated as incurred on the __@lsb* last day__ of the PTTP
list plain
- @l1 Deductible up to __@l1b* stock basis__ on that final day
- @l2 Shareholder __@l2b=yellow* loans (debt basis) do not count__ in the PTTP
- @l3 Any loss still uncovered at the deadline is __@l3b=yellow lost forever__
--- @ow
# Owen has $50,000 of suspended losses and __@ti2 $0 basis__
columns h=330 max=55000 $
- (legend) green Cash for stock (Sept 2027)
- (legend) gray Loan to corp (Nov 2027)
- @o1 Money put in during PTTP | ((@ov1 20000)) | ((@ov2=black 25000))
- @o2 Loss freed Dec 31, 2027 | ((@ov3 20000)) | ((@ov4=black 0))
text @o3 Owen deducts __@o3b $20,000__; the other __@o3c=yellow $30,000__ disappears for good
--- @act
strip done 3 @ac2 Stock basis only
# Put in __@ti3 cash for stock__, not a loan, before Dec 31
[left 38]
image keys 1:1 w=440
[right]
list plain
- @ac1 Contributing __@ac1b $30,000__ more cash by Dec 31 frees all $50,000
- @ac2 Pair both PTTP rules: __@ac2b* cash out__ for AAA, __@ac2c* stock basis__ for losses
```

The {PTTP|P T T P} also gives [ti1] suspended basis losses one last shot. [ls] Suspended losses are treated as incurred on the [lsb] last day of the {PTTP|P T T P}, [l1] deductible up to [l1b] stock basis that day. [l2] Watch the trap: [l2b] shareholder loans creating debt basis do not count in the {PTTP|P T T P}. [l3] Anything left uncovered is [l3b] lost forever. [ow] Owen leaves S status on January 1, 2027 with [ti2] zero basis and $50,000 of suspended losses, and a {PTTP|P T T P} ending December 31, 2027. [o1] He contributes [ov1] $20,000 cash for stock in September and lends [ov2] $25,000 in November. [o2] On December 31, the stock contribution frees [ov3] $20,000; the loan frees [ov4] zero. [o3] Owen deducts [o3b] $20,000, and [o3c] $30,000 vanishes. [act] Put in [ti3] cash for stock before December 31: [ac1] [ac1b] $30,000 more cash would have saved all $50,000. [ac2] Remember both rules: [ac2b] cash out for AAA, [ac2c] stock basis in for suspended losses.

## The five-year waiting period to re-elect (fiveyr)

```screen
strip 4
# After termination, the door locks for __@ti1 five tax years__
[left 38]
image wall 1:1 w=440
[right]
big @lk No quick bounce back to S status
list plain
- @k1 Applies to __@k1b voluntary__ and __@k1c involuntary__ exits
- @k2 Wait until the __@k2b* 5th tax year__ after the first C year
- @k3 Unless the __@k3b IRS consents__ to an early re-election
--- @cnt
strip done 4 @cn2 Wait until 2032
# Counting five years from __@ti2 January 1, 2027__
timeline 0..7 pad=0 w=360
- @cn1 year gray 0..5 2027-2031
- @cn2 year green 5..7 2032+
- @cn1 2.4 __@cn1b Five C corp years__ ;; 2027, 2028, 2029, 2030, 2031
- @cn2 5.9 __@cn2b* January 1, 2032__ ;; Earliest re-election
text @cn3 Five full C years must pass before __@cn3b re-electing__ without IRS consent
--- @irs
# When will the IRS __@ti3 waive the 5-year wait__?
[left 38]
image tax-return 1:1 w=440
[right]
list plain
- @i1 __@i1b* Ownership shift__: over 50% of stock moves to new owners
- @i2 __@i2b* Outside control__: exit was beyond the corp's reasonable control
- @i3 Separate from __@i3b inadvertent termination relief__, which erases the break
```

Finally, you can't dip out of S status and hop straight back. [lk] Termination locks the door for [ti1] five tax years, [k1] whether [k1b] voluntary or [k1c] involuntary. [k2] You wait until the [k2b] fifth tax year after the first C year, [k3] unless the [k3b] IRS consents. [cnt] Count from [ti2] January 1, 2027: [cn1] [cn1b] 2027, 2028, 2029, 2030, and 2031 are five full C corporation years. [cn2] The earliest re-election without IRS permission is [cn2b] January 1, 2032. [cn3] All five years must pass before [cn3b] re-electing. [irs] The IRS may [ti3] waive the wait if [i1] [i1b] over 50% of the stock shifts to new owners, [i2] or the exit was [i2b] beyond the corporation's control. [i3] Keep that separate from [i3b] inadvertent termination relief, which prevents the break in the first place.

## Leaving S status on one screen (recap)

```screen
# Leaving S status, from exit to re-election
recap
- @r1 :file-signature: Voluntary revocation | @r1b __@z1* >50%__ consent; by __@z1b* March 15__ = Jan 1
- @r2 :shield-alert: Accidental exit | @r2b >100, bad buyer, 2nd class: ends __@z2=yellow* that day__
- @r3 :percent: Passive + AE&P | @r3b >25% for __@z3* 3 years__ with AE&P ends year 4
- @r4 :split: Split S and C years | @r4b Daily default; __@z4* close books__ by consent (>=50% mandatory)
- @r5 :clock: PTTP (1-year window) | @r5b __@z5* Cash only__ for AAA; __@z5b* stock basis__ for losses
- @r6 :lock: Re-election lock | @r6b Generally __@z6* 5-year wait__ without IRS consent
```

Here is the whole exit map on one screen. [r1] Voluntary revocation [r1b] requires [z1] more than 50% consent, and filing by [z1b] March 15 reaches back to January 1. [r2] Break an eligibility rule, [r2b] and S status terminates [z2] that very day, unless the IRS grants inadvertent termination relief. [r3] Passive investment income over 25% [r3b] for [z3] three straight years with AE&P ends the election on January 1 of year four. [r4] A mid-year exit splits into S and C short years by days unless you [r4b] [z4] close the books, which is mandatory when 50% or more of stock changes hands. [r5] During the one-year {PTTP|P T T P}, [r5b] pull out remaining AAA in [z5] cash only, and add [z5b] stock basis, never shareholder loans, to rescue suspended losses. [r6] And once you leave, plan for a [r6b] [z6] five-year wait before re-electing without IRS consent.

## Where to go next (outro)

That's leaving S corporation status, splitting the year, and using the transition window before it closes. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on S corporation planning. [next] Next up, we move into property transactions, starting with boot and mortgages in a like-kind exchange. [date] See you there.
