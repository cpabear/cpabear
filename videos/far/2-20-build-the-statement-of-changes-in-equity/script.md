---
number: 2.20
title: Build the statement // of changes in equity
subtitle: A year of stock events, column by column
bear: pie
voice: Rob
spoken: shine
strip: Start | Issue & div | Treasury | Convert | Year-end
links: Statement of Changes in Stockholders' Equity: the chapter, practice questions, and a simulation
---

## Start from the source documents (hook)

```screen
# Build equity __@ti1 from the documents__
[left 38]
image shares 1:1 w=490
[right]
big @job Statement of changes in equity
list plain
- @tr Track __@tr2 every dollar column__ // from start to end
- @sh Track __@sh2* shares issued and outstanding__
- @ft Cross-foot __@ft2 every column and row__
--- @docs
# Kodiak Apparel Inc.'s __@ti2 Year 2 papers__
[left 34]
image report 1:1 w=410
[right]
table tight Five source records |
- @d1 Transfer agent | Common issue
- @d2 Board minutes | Dividends
- @d3 Treasury log | Reissue & retire
- @d4 Conversions | Preferred & bonds
- @d5 Earnings | Income & OCI
small @d6 $1 common par, $100 preferred par, __@d6b cost method__
--- @three
# Three checks __@ti3 for every document__
stairs
- @q1 Does total equity // change? | @q1+1.0 No > Swap inside
- @q2 Do shares __@q2b issued__ // or held change? | @q2+1.0 No > Dollars only
- @q3 Are columns __@q3b posted__ // right? | @q3+1.0 No > Fix column
- @q4 (end) Foot down and // __@q4b* cross-foot__
```

On the exam, you don't always get a neat equity table to read. [job] [ti1] Often you build the statement of changes in equity right from the source papers, [tr] tracking [tr2] each dollar column from start to end, [sh] tracking [sh2] shares issued and outstanding, [ft] and proving [ft2] every total both ways. [docs] Here are [ti2] five Year 2 records for Kodiak Apparel Inc.: [d1] a stock issue, [d2] board minutes for dividends, [d3] treasury stock trades, [d4] two conversion notices, [d5] and year-end earnings with other comprehensive income, or OCI. [d6] The firm has $1 par common, $100 par preferred, and uses [d6b] the cost method for treasury shares. [three] Ask [ti3] three fast questions on each paper. [q1] Does total equity move at all? [q2] Do shares [q2b] issued or held change? [q3] Did each piece hit [q3b] the right column? [q4] Then foot down and [q4b] cross-foot the bottom row. [title] In this video, we'll [open] set our start grid, post [issue] a stock issue and dividend, work [treas] treasury trades, compare [conv] two swaps, post [yearend] year-end items, and [check] tie out every share and dollar.

## Set up the starting grid and shares (open)

```screen
strip 1
# Opening equity on __@ti1 January 1, Year 2__
table In $k | Pref. | Com. | APIC | RE | AOCI | Treas. | Total
- @o1 Jan. 1 | @o1a $100 | @o1b $80 | @o1d $290 | @o1e $420 | @o1f $18 | @o1g ($60) | ((@o1c $848))
text @o2 All six equity parts sit across the top: __@o2b* total $848 thousand__
--- @charter
# Two opening facts __@ti4 from the charter__
buckets
- @ch1 __@ch1b Preferred stock__
  - @ch1c 1,000 shares, $100 par
  - @ch1d Issued at $110: // __@ch1e* $10k sits in APIC__
- @ch2 __@ch2b Treasury stock__
  - @ch2c 5,000 common shares
  - @ch2d Bought at __@ch2e* $12 cost__ // ($60,000 total)
--- @sh0
# Start the __@ti2 common share log__ too
[left 38]
image shareholders 1:1 w=470
[right]
table Common shares, Jan. 1 |
- @s1 __@s1b Issued__ ($1 par) | 80,000
- @s2 Less: __@s2b In treasury__ | (5,000)
- @s3 (total) __@s3b=arrow Outstanding__ | ((@s3c 75,000))
--- @rule
strip done 1 @r3 $848,000
# What GAAP requires __@ti3 on this statement__
buckets
- @r1 __@r1b Dollar rollforwards__
  - @r1c Every equity part gets // __@r1d* its own column__
  - @r1e Retained earnings alone // is __@r1f=yellow not enough__
- @r2 __@r2b Share rollforwards__
  - @r2c Show changes in // __@r2d* shares__ for each class
  - @r3 Shares and dollars can // move on their own
```

Start on [ti1] January 1, Year 2, shown in thousands across six columns. [o1] [o1a] Preferred is $100, [o1b] common is $80, [o1d] additional paid-in capital, or APIC, is $290, [o1e] retained earnings is $420, [o1f] accumulated OCI, or AOCI, is $18, [o1g] and treasury stock is negative $60. [o2] Add the row for [o1c] [o2b] $848 thousand total. [charter] Grab [ti4] two opening facts from the charter right now so you have them later. [ch1] [ch1b] Preferred stock has [ch1c] 1,000 shares at $100 par, [ch1d] sold at $110, so [ch1e] $10 thousand of APIC came from preferred. [ch2] [ch2b] Treasury stock holds [ch2c] 5,000 common shares [ch2d] at their [ch2e] $12 cost. [sh0] Open [ti2] the share log right beside the dollars. [s1] We start with 80,000 shares [s1b] issued, [s2] less 5,000 [s2b] in treasury, [s3] so [s3b] [s3c] 75,000 shares are out in owner hands. [rule] Remember what GAAP asks for [ti3] when both main statements are shown. [r1] Show [r1b] [r1c] every equity part in [r1d] its own column, since [r1e] retained earnings by itself [r1f] isn't enough. [r2] And show [r2b] [r2c] changes in [r2d] shares too, [r3] because shares and dollars can move on their own.

## Issue stock and pay a stock dividend (issue)

```screen
strip 2
# March 1: issue __@ti1 15,000 common shares__
[left 38]
image offer 1:1 w=470
[right]
eq @m1 15,000 × $14 | @m2 = ((@m2b $210,000))
table Where the cash goes |
- @m3 Common stock ($1 par) | __@m3b $15,000__
- @m4 __@m4c* APIC__ (excess over par) | __@m4b $195,000__
text @m5 Issued: 95,000; outstanding: __@m5b 90,000__
--- @sdtrap
# May 1: 10% stock dividend on __@ti2 shares outstanding__
table Share base on May 1 |
- @t1 __@t1c* Outstanding__ (get dividend) | ((@t1b 90,000))
- @t2 In treasury (no dividend) | ((@t2b=black 5,000))
- (total) Total issued | 95,000
eq @t3 10% × 90,000 | @t4 = ((@t4b 9,000)) new shares
text @t5 Treasury shares __@t5b=yellow* never receive dividends__
--- @sdje
# Small stock dividend uses __@ti3 fair value__
[left 38]
image split-share 1:1 w=460
[right]
journal May 1, Year 2 (market $16)
- @j1 Dr __@j1b Retained earnings__ | 144,000
- @j2 Cr Common stock ($1 par) | 9,000
- @j3 Cr __@j3b* APIC__ | 135,000
--- @sdcomp
# Size decides __@ti4 what moves inside equity__
buckets
- @c1 __@c1b Small (< 20-25%)__
  - @c1c Record at __@c1d* fair value__
  - @c1e Moves RE to common and APIC
- @c2 __@c2b Large (> 20-25%)__
  - @c2c Record at __@c2d* par value__
  - @c2e Adds $0 to APIC
- @c3 __@c3b Stock split__
  - @c3c Cuts par, multiplies shares
  - @c3d __@c3e=yellow $0 dollar change__
--- @igrid
strip done 2 @g2 +$210k
# Post both rows to __@ti5 the equity grid__
table In $k | Pref. | Com. | APIC | RE | AOCI | Treas. | Total
- Jan. 1 | $100 | $80 | $290 | $420 | $18 | ($60) | $848
- @g1 __@g1b Issued 15k__ | | 15 | 195 | | | | ((@g1c 210))
- @g2 __@g2b 10% stock div.__ | | 9 | 135 | (144) | | | ((@g2c=black 0))
```

Paper one, March 1: Kodiak Apparel Inc. sells [ti1] 15,000 new common shares [m1] at $14 each, [m2] bringing in [m2b] $210,000 cash. [m3] At $1 par, [m3b] $15,000 goes to common [m4] and [m4b] $195,000 goes to [m4c] APIC. [m5] That lifts issued shares to 95,000 and outstanding to [m5b] 90,000. [sdtrap] Paper two, May 1: a 10% stock dividend at a $16 price. Watch the trap: base it on [ti2] shares outstanding, not issued. [t1] [t1b] 90,000 shares are [t1c] out with owners, [t2] while [t2b] 5,000 sit in treasury, [t5] and treasury shares [t5b] never get dividends. [t3] So 10% of that base gives [t4] [t4b] 9,000 new shares, not 9,500. [sdje] Since 10% is a small stock dividend, book it at [ti3] $16 fair value, or $144,000. [j1] Debit [j1b] retained earnings $144,000, [j2] credit common $9,000 at par, [j3] and credit [j3b] APIC $135,000. [sdcomp] Keep all three sizes clear, because size sets [ti4] what moves. [c1] A [c1b] small dividend uses [c1c] [c1d] fair value [c1e] and adds to APIC. [c2] A [c2b] large one uses [c2c] [c2d] par [c2e] and adds nothing to APIC. [c3] A [c3b] split adjusts shares and par [c3c] with [c3d] [c3e] zero dollar change. [igrid] Post both rows on [ti5] the grid: [g1] [g1b] the stock issue adds [g1c] $210, [g2] while [g2b] the stock dividend shifts funds inside equity for [g2c] zero total change, lifting outstanding shares to 99,000.

## Reissue and retire treasury shares (treas)

```screen
strip 3
# July 1: reissue __@ti1 1,000 treasury shares__
[left 38]
image buy-back 1:1 w=470
[right]
big @u1 Sold for $17; __@u1b cost was $12__
list plain
- @u2 Cash received: __@u2b $17,000__
- @u3 Cost removed from treasury: __@u3b $12,000__
- @u4 $5,000 extra goes to __@u4b* APIC__, // __@u4c=yellow never__ retained earnings
--- @uje
# Reissuance entry: __@ti2 no gain in income__
journal July 1, Year 2 (cost method)
- @ju1 Dr Cash | 17,000
- @ju2 Cr __@ju2b Treasury stock__ (1,000 × $12) | 12,000
- @ju3 Cr __@ju3b* APIC__ | ((@ju3c 5,000))
text @ju4 Issued stays 104,000; outstanding hits __@ju4b 100,000__
--- @ret
# August 15: retire __@ti3 2,000 treasury shares__
journal August 15, Year 2 (orig. issue $10)
- @jr1 Dr __@jr1b Common stock__ (2,000 × $1 par) | 2,000
- @jr2 Dr __@jr2b APIC__ (2,000 × $9 original) | 18,000
- @jr3 Dr __@jr3b Retained earnings__ (excess) | 4,000
- @jr4 Cr __@jr4b* Treasury stock__ (2,000 × $12 cost) | ((@jr4c 24,000))
--- @tacc
# Track __@ti6 treasury stock at cost__
tacct Treasury stock (at $12 cost)
- @ta1 left Start (5,000 shares) | 60,000
- @ta2 right Reissued (1,000 shares) | 12,000
- @ta3 right Retired (2,000 shares) | 24,000
- @ta4 left (total) End (2,000 shares) | ((@ta4b 24,000))
--- @retsh
# Retirement cuts issued, __@ti4 not outstanding__
table Common shares after Aug. 15 |
- @rs1 Issued: 104,000 - 2,000 | ((@rs1b=black 102,000))
- @rs2 In treasury: 4,000 - 2,000 | ((@rs2b=black 2,000))
- @rs3 (total) __@rs3b* Outstanding__ | ((@rs3c 100,000))
text @rs4 Both issued and treasury drop by 2,000, so outstanding __@rs4b* stays flat__
--- @tgrid
strip done 3 @gt2 +$17k
# Treasury rows on __@ti5 the equity grid__
table In $k | Pref. | Com. | APIC | RE | AOCI | Treas. | Total
- @gt1 __@gt1b Reissued 1k__ | | | 5 | | | 12 | ((@gt1c 17))
- @gt2 __@gt2b Retired 2k__ | | (2) | (18) | (4) | | 24 | ((@gt2c=black 0))
text @gt3 Retiring treasury shares has __@gt3b* zero effect__ on total equity
```

Paper three is the treasury log. On July 1, Kodiak resells [ti1] 1,000 treasury shares [u1] at $17 when their [u1b] cost was $12. [u2] Cash takes in [u2b] $17,000, [u3] [u3b] $12,000 clears out of treasury, [u4] and the $5,000 extra goes to [u4b] APIC, [u4c] never retained earnings. [uje] The entry books [ti2] no gain on the income statement: [ju1] debit cash $17,000, [ju2] credit [ju2b] treasury stock $12,000, [ju3] credit [ju3b] APIC [ju3c] $5,000. [ju4] Issued stays flat, while outstanding rises to [ju4b] 100,000. [ret] On August 15, the board votes to [ti3] retire 2,000 treasury shares that cost $24,000 and first sold at $10. [jr4] Credit [jr4b] treasury stock for [jr4c] $24,000. [jr1] Take out [jr1b] $2,000 of par [jr2] and [jr2b] $18,000 of original APIC, [jr3] and put the last $4,000 in [jr3b] retained earnings. [tacc] Watch [ti6] the treasury T account: [ta1] $60,000 at start, [ta2] less $12,000 resold, [ta3] less $24,000 retired, [ta4] leaving [ta4b] $24,000 for 2,000 shares. [retsh] Notice this key rule: retirement [ti4] cuts issued, not outstanding. [rs1] Issued drops to [rs1b] 102,000, [rs2] treasury drops to [rs2b] 2,000, [rs3] so [rs3b] outstanding stays [rs3c] 100,000. [rs4] Both fall by the same count, so outstanding [rs4b] stays flat. [tgrid] On [ti5] the grid, [gt1] [gt1b] reselling adds [gt1c] $17, [gt2] while [gt2b] retiring nets to [gt2c] zero, [gt3] with [gt3b] zero effect on total equity.

## Preferred and bond conversions (conv)

```screen
strip 4
# Two conversions, __@ti1 only one adds equity__
cards h=230
- @cv1 ![equal-shares] __@cv1b Preferred to common__ ;; Shifts inside equity: __@cv1c* $0 change__
- @cv2 ![bond] __@cv2b Bonds to common__ ;; Debt becomes equity: __@cv2c* +$192,000__
--- @pconv
# Oct. 1: convert __@ti2 500 preferred shares__
journal Preferred conversion (carrying $55,000)
- @jp1 Dr __@jp1b Preferred stock__ (500 × $100) | 50,000
- @jp2 Dr APIC, preferred (500 × $10) | 5,000
- @jp3 Cr __@jp3b Common stock__ (4,000 × $1) | 4,000
- @jp4 Cr __@jp4b* APIC, common__ | 51,000
text @jp5 Combined APIC column rises by __@jp5b +$46,000__ ($51k - $5k)
--- @bconv
# Oct. 1: convert __@ti3 $200,000 of bonds__
journal Bond conversion (original terms)
- @jb1 Dr __@jb1b Bonds payable__ | 200,000
- @jb2 Cr __@jb2b Discount on bonds__ | 8,000
- @jb3 Cr Common stock (10,000 × $1) | 10,000
- @jb4 Cr __@jb4b* APIC__ | ((@jb4c 182,000))
--- @bwhy
# Book value method: __@ti4 ignore the market price__
buckets
- @bw1 __@bw1b What enters equity__
  - @bw1c Bonds' carrying amount: // __@bw1d* $192,000__ ($200k - $8k)
  - @bw1e Market price ($22) is // __@bw1f=yellow ignored__
- @bw2 __@bw2b No gain, no cash__
  - @bw2c Zero gain or loss in income
  - @bw2d Disclose both swaps as // __@bw2e* noncash financing__
--- @cgrid
strip done 4 @gc2 +$192k
# Conversion rows on __@ti5 the equity grid__
table In $k | Pref. | Com. | APIC | RE | AOCI | Treas. | Total
- @gc1 __@gc1b Pref. swap__ | (50) | 4 | 46 | | | | ((@gc1c=black 0))
- @gc2 __@gc2b Bond swap__ | | 10 | 182 | | | | ((@gc2c 192))
text @gc3 Issued rises to __@gc3b 116,000__; outstanding hits 114,000
```

Paper four brings two October 1 swaps, and [ti1] only one adds equity. [cv1] Turning [cv1b] preferred into common stays inside equity for [cv1c] zero change. [cv2] Turning [cv2b] bonds into common swaps debt for equity, adding [cv2c] $192,000. [pconv] First, owners turn [ti2] 500 preferred shares carried at $55,000 into 4,000 common shares. [jp1] Debit [jp1b] preferred $50,000 [jp2] and preferred APIC $5,000. [jp3] Credit [jp3b] common $4,000 [jp4] and [jp4b] common APIC $51,000, [jp5] a net [jp5b] plus $46,000 in one APIC column. [bconv] Next, bondholders swap [ti3] $200,000 of bonds into 10,000 common shares on their first terms. [jb1] Debit [jb1b] bonds payable $200,000, [jb2] clear the [jb2b] $8,000 discount, [jb3] credit common $10,000, [jb4] and credit [jb4b] APIC [jb4c] $182,000. [bwhy] Under book value rules, [ti4] skip the $22 market price. [bw1] [bw1b] Equity gets [bw1c] the bonds' [bw1d] $192,000 book value, [bw1e] while market price is [bw1f] ignored. [bw2] [bw2b] [bw2c] No gain or loss hits income, [bw2d] and both swaps go in [bw2e] noncash financing notes. [cgrid] Post both rows on [ti5] the grid: [gc1] [gc1b] preferred nets to [gc1c] zero, [gc2] [gc2b] bonds add [gc2c] $192, [gc3] and issued shares reach [gc3b] 116,000 with 114,000 out.

## Net income, OCI, and declared dividends (yearend)

```screen
strip 5
# Earnings flow into __@ti1 two separate columns__
cards h=220
- @ei1 :trending-up: __@ei1b Net income__: +$240k ;; Flows to __@ei1c* retained earnings__
- @ei2 :layers: __@ei2b Net OCI__: +$9k ;; __@ei2d $15k AFS gain__ - __@ei2e $6k reclass__ // to __@ei2c* AOCI__
--- @divt
# Dec. 20: cash dividend hits __@ti2 when declared__
[left 38]
image calendar 1:1 w=460
[right]
big @dv1 $0.50 × 114,000 = __@dv1b $57,000__
list plain
- @dv2 Declared Dec. 20, Year 2: // __@dv2b* equity drops now__
- @dv3 Paid Jan. 15, Year 3: // settles __@dv3b dividends payable__
- @dv4 Cash flow statement shows // __@dv4b=yellow $0 in Year 2__
--- @divtl
# Declaration date versus __@ti6 payment date__
timeline 0..12 pad=140
- @tl1 year green 0..6 Year 2
- @tl2 year gray 6..12 Year 3
- @tl3 4 w=420 __@tl3b Dec. 20__ ;; Declared: cuts Year 2 equity
- @tl4 9 ^ w=420 __@tl4b Jan. 15__ ;; Paid: Year 3 cash outflow
--- @divje
# Dividend declaration __@ti3 journal entry__
journal December 20, Year 2
- @jd1 Dr __@jd1b Retained earnings__ | 57,000
- @jd2 Cr __@jd2b* Dividends payable__ | ((@jd2c 57,000))
text @jd3 Never wait for payment to reduce __@jd3b* retained earnings__
--- @taccs
# Roll forward __@ti5 retained earnings and AOCI__
[left 50]
tacct Retained earnings (in $k)
- @te1 right Jan. 1 | 420
- @te2 left Stock div. & retire | 148
- @te3 right __@te3b Net income__ | 240
- @te4 left Cash div. declared | 57
- @te5 right (total) Dec. 31 | ((@te5b 455))
[right]
tacct AOCI (in $k)
- @ao1 right Jan. 1 | 18
- @ao2 right AFS gain, net | 15
- @ao3 left __@ao3b Reclass to NI__ | 6
- @ao4 right (total) Dec. 31 | ((@ao4b 27))
--- @egrid
strip done 5 @ge3 +$192k
# Final three rows on __@ti4 the equity grid__
table In $k | Pref. | Com. | APIC | RE | AOCI | Treas. | Total
- @ge1 __@ge1b Net income__ | | | | 240 | | | ((@ge1c 240))
- @ge2 __@ge2b OCI, net__ | | | | | 9 | | ((@ge2c 9))
- @ge3 __@ge3b Cash div.__ | | | | (57) | | | ((@ge3c=black (57)))
```

Paper five brings earnings and year-end minutes. Earnings flow to [ti1] two columns. [ei1] [ei1b] Net income of $240 thousand goes to [ei1c] retained earnings. [ei2] [ei2b] Net OCI of $9 thousand comes from [ei2d] a $15 thousand unrealized available-for-sale, or AFS, gain [ei2e] minus $6 thousand moved out to net income, and lands in [ei2c] AOCI, never retained earnings. [divt] Next, the December 20 cash dividend hits equity [ti2] on the day declared. [dv1] Fifty cents on all 114,000 shares out is [dv1b] $57,000. [dv2] [dv2b] Equity drops in Year 2, [dv3] while January cash clears [dv3b] dividends payable, [dv4] leaving [dv4b] zero Year 2 cash outflow. [divtl] Compare declaration and [ti6] payment date: [tl1] [tl3] [tl3b] December 20 cuts Year 2 equity; [tl2] [tl4] [tl4b] January 15 hits Year 3 cash flows. [divje] Here's [ti3] the entry: [jd1] debit [jd1b] retained earnings $57,000, [jd2] credit [jd2b] dividends payable [jd2c] $57,000. [jd3] Never wait for payment to cut [jd3b] retained earnings. [taccs] Roll forward [ti5] both earnings columns: [te1] retained earnings starts at $420, [te2] drops $148 for the stock dividend and retirement, [te3] adds [te3b] $240 net income, [te4] drops $57 for cash dividends, [te5] ending at [te5b] $455. [ao1] AOCI starts at $18, [ao2] adds $15, [ao3] less [ao3b] $6 reclassified, [ao4] ending at [ao4b] $27. [egrid] Post [ti4] these last three rows: [ge1] [ge1b] net income [ge1c] plus $240, [ge2] [ge2b] OCI [ge2c] plus $9, [ge3] and [ge3b] cash dividends [ge3c] minus $57.

## Reconcile shares and cross-foot both ways (check)

```screen
strip off
# Reconcile common shares __@ti1 from start to end__
table Common shares, Year 2 | Issued | Treasury | Outstanding
- @sr1 Jan. 1 balance | 80,000 | 5,000 | 75,000
- @sr2 Issued for cash | 15,000 | | 15,000
- @sr3 10% stock dividend | 9,000 | | 9,000
- @sr4 Reissued & retired TS | (2,000) | (3,000) | 1,000
- @sr5 Preferred & bond swaps | 14,000 | | 14,000
- @sr6 (double) __@sr6b=arrow Dec. 31__ | ((@sr6c=black 116,000)) | ((@sr6d=black 2,000)) | ((@sr6e 114,000))
--- @shbr
# Watch outstanding shares __@ti2 step up__
bridge h=360 min=60000
- @sb1 (start) Jan. 1 | 75000
- @sb2 Issued | +15000
- @sb3 Stock // div. | +9000
- @sb4 Reissue // TS | +1000
- @sb5 Swaps | +14000
- @sb6 (total) Dec. 31 | ((@sb6b 114000))
text @sb7 Retiring 2,000 treasury shares left __@sb7b* outstanding shares unchanged__
--- @totbr
# What actually moved __@ti3 total equity__?
bridge h=370 min=700000 $
- @tb1 (start) Jan. 1 | 848000
- @tb2 Stock & // reissue | +227000
- @tb3 Bond // swap | +192000
- @tb4 NI & // OCI | +249000
- @tb5 Cash // div. | -57000
- @tb6 (total) Dec. 31 | ((@tb6b 1459000))
text @tb7 Stock dividend, retirement, and preferred swap added __@tb7b=yellow* $0 to the total__
--- @full
# Kodiak Apparel Inc.: __@ti4 ending balances__
table In $k | Pref. | Com. | APIC | RE | AOCI | Treas. | Total
- @fm1 Jan. 1 | $100 | $80 | $290 | $420 | $18 | ($60) | $848
- @fm2 Stock & div. | | 24 | 330 | (144) | | | 210
- @fm3 Treasury | | (2) | (13) | (4) | | 36 | 17
- @fm4 Swaps | (50) | 14 | 228 | | | | 192
- @fm5 NI, OCI, div. | | | | 183 | 9 | | 192
- @fm6 (double) __@fm6b=arrow Dec. 31__ | $50 | $116 | $835 | $455 | $27 | ($24) | ((@fm6c $1,459))
--- @proof
# Cross-foot and __@ti5 tie shares to dollars__
[left 38]
image ledger 1:1 w=460
[right]
list
- (v@pf1) @pf1 __@pf1b Vertical__: $848 + $611 = __@pf1c $1,459k__
- (v@pf2) @pf2 __@pf2b Horizontal__: $50+$116+$835+$455+$27-$24 = __@pf2c* $1,459k__
- (v@pf3) @pf3 __@pf3b Common__: 116,000 × $1 = $116,000
- (v@pf4) @pf4 __@pf4b Treasury__: 2,000 × $12 = ($24,000)
```

Now tie out every share and dollar we posted. First, check [ti1] the share log. [sr1] We opened with 80,000 issued and 5,000 in treasury, so 75,000 were out. [sr2] The cash issue added new shares, [sr3] the stock dividend added more, [sr4] treasury activity cut both issued and held counts, [sr5] and both swaps added 14,000. [sr6] [sr6b] Year-end hits [sr6c] 116,000 issued less [sr6d] 2,000 held, or [sr6e] 114,000 out. [shbr] Look at [ti2] that climb on one bridge: [sb1] start at 75,000, [sb2] add the issue, [sb3] the stock dividend, [sb4] the reissued shares, [sb5] and both swaps [sb6] to hit [sb6b] 114,000. [sb7] Retiring 2,000 treasury shares left [sb7b] the count out with owners untouched. [totbr] Now look at what moved [ti3] total equity: [tb1] start at $848, [tb2] add stock sales and reissue, [tb3] add the bond swap, [tb4] add earnings and OCI, [tb5] less cash dividends [tb6] to hit [tb6b] $1,459 thousand. [tb7] Three big events, the stock dividend, retirement, and preferred swap, added [tb7b] zero to total equity. [full] Here's [ti4] the whole grid in thousands: [fm1] start $848, [fm2] stock and dividend, [fm3] treasury, [fm4] swaps, [fm5] earnings and cash dividends, [fm6] ending [fm6b] [fm6c] $1,459 thousand. [proof] Finally, [ti5] prove it both ways. [pf1] [pf1b] Foot down the total column for [pf1c] $1,459. [pf2] [pf2b] Cross-foot the bottom row for [pf2c] $1,459 too. [pf3] [pf3b] Issued shares at $1 par tie to common stock, [pf4] and [pf4b] treasury shares at $12 tie to treasury stock.

## The whole thing on one screen (recap)

```screen
# Build equity __@ti1 column by column__
recap
- @r1 :columns-3: Columns & shares | @r1b Track every equity part and __@r1c* share count__
- @r2 :percent: Stock dividend | @r2b Base on __@r2c* outstanding__ shares, never treasury
- @r3 :repeat: Treasury stock | @r3b Reissue extra to __@r3c* APIC__; retirement adds $0
- @r4 :arrow-left-right: Conversions | @r4b Preferred adds $0; __@r4c* bonds__ add carrying value
- @r5 :calendar: Dividends & OCI | @r5b Cut RE when __@r5c* declared__; OCI goes to AOCI
- @r6 :check-circle: Cross-foot | @r6b Foot down, across, and __@r6c* tie shares to par__
```

Here's the whole workflow to build equity [ti1] column by column from the source papers. [r1] Track every dollar column and [r1b] [r1c] share count together. [r2] Base every dividend on [r2b] [r2c] shares outstanding, never treasury shares. [r3] Send treasury reissuance gains to [r3b] [r3c] APIC, and know retirement adds zero to total equity. [r4] Preferred swaps add zero, while [r4b] [r4c] bond swaps add their full carrying value. [r5] Reduce retained earnings when cash dividends are [r5b] [r5c] declared, and send OCI strictly to AOCI. [r6] Then cross-foot both ways and [r6b] [r6c] tie your ending shares to par and cost.

## Where to go next (outro)

When every column foots down, every row foots across, and every ending share count matches its dollar balance, your equity statement is solid on exam day. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on stockholders' equity. [next] In the next video, we'll put the notes right next to the financial statements and the ledger to see if they agree, and settle every gap. [date] See you there.
