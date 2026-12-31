---
number: 6.10
title: One investment, four methods
subtitle: Trading, AFS, HTM, equity method, and transfers
bear: books
voice: Rob
spoken: shine
strip: Debt three ways | Equity method | Compare all four | Transfers | Cash flows
links: Investments: the chapter, practice questions, and simulations
---

## One $200,000 investment, four methods (hook)

```screen
# The same $200,000 can tell __@ti1 four different stories__
[left 42]
image four-investment-folders 4:3 w=540
[right]
big @op __@opb* Classification drives measurement__
list plain
- @p1 __@p1b Debt__ (ASC 320): depends on management's plan
- @p2 __@p2b Equity__ (ASC 321, ASC 323): depends on influence
- @p3 Same cash out, __@p3b* very different statements__
--- @fourcards
# Polar Capital Corp. looks at __@ti2 four categories__
cards h=175
- @c1 ![quick-sale] __@c1b Trading__ ;; Fair value, // net income
- @c2 ![three-folders] __@c2b AFS__ ;; Available-for-sale: // fair value, OCI
- @c3 ![locked-files] __@c3b HTM__ ;; Held-to-maturity: // amortized cost
- @c4 ![board] __@c4b Equity method__ ;; Significant // influence
```

Put $200,000 into another firm's securities, and [ti1] four stories can show up on your books. [op] Under GAAP, [opb] classification drives measurement. [p1] For [p1b] debt under ASC 320, the plan decides. [p2] For [p2b] stock under ASC 321 and ASC 323, influence decides. [p3] Same cash out, [p3b] very different statements. [fourcards] Polar Capital Corp. puts that cash into Grizzly Foods Inc. across [ti2] four buckets: [c1] [c1b] trading, [c2] [c2b] available-for-sale, or AFS, [c3] [c3b] held-to-maturity, or HTM, [c4] and the [c4b] equity method. [title] In this video, we'll run that purchase through [debt] all three debt rules and [credit] a credit loss, compare [equity] fair value against the equity method on stock, put [four] all four side by side, book [transfer] category transfers, trace [tohtm] an AFS-to-HTM move, and finish with [flows] cash flows.

## One $200,000 bond, three debt methods (debt)

```screen
strip 1
# Polar Capital Corp. buys a __@ti1 $200,000 bond__ at par
[left 38]
image bond 1:1 w=440
[right]
list plain
- @d1 Bought January 1, Year 1: __@d1b $200,000 par__, 6%
- @d2 Cash interest in Year 1: __@d2b $12,000__
- @d3 December 31 fair value: __@d3b $184,000__
- @d4 Drop of __@d4b $16,000__ from higher rates (no credit loss)
--- @trd
# Under __@ti2 trading__, the $16,000 drop hits net income
journal December 31, Year 1 (trading bond)
- @t1 Dr __@t1b* Unrealized holding loss (net income)__ | 16,000
- @t2 Cr __@t2b Investment in trading securities__ | 16,000
eq @t3 Net income: $12,000 interest - $16,000 loss = ((@t3b **($4,000)**))
--- @afs
# Under __@ti3 AFS__, the drop goes to OCI instead
journal December 31, Year 1 (AFS bond)
- @a1 Dr __@a1b* Unrealized loss on AFS (OCI)__ | 16,000
- @a2 Cr __@a2b Investment in AFS securities__ | 16,000
text @a3 OCI is __@a3b other comprehensive income__; it builds up in equity as __@a3c* AOCI__
--- @dtab
# Same bond, __@ti4 three Year 1 outcomes__
table Year 1 ($200,000 bond) | Balance sheet | Net income | OCI
- @b1 Trading | $184,000 | ((@b1b ($4,000))) | $0
- @b2 Available-for-sale (AFS) | 184,000 | 12,000 | ((@b2b=black (16,000)))
- @b3 Held-to-maturity (HTM) | ((@b3b=black 200,000)) | 12,000 | 0
--- @dcol
# On the balance sheet, __@ti5 only HTM stays at $200,000__
columns h=280 max=220 $
- (legend) gray Carrying amount at December 31, Year 1 ($ thousands)
- @k1 Trading | ((@k1b=black 184))
- @k2 AFS | ((@k2b=black 184))
- @k3 HTM | ((@k3b 200))
text @k4 All three report the same __@k4b* $12,000 of interest income__
```

Start with bonds. [d1] On day one, Polar buys a [ti1] [d1b] $200,000 6% Grizzly Foods bond at par. [d2] In Year 1, it collects [d2b] $12,000 of interest. [d3] By year-end, rates rise and fair value falls to [d3b] $184,000, [d4] a [d4b] $16,000 rate drop with no credit risk. [trd] Under [ti2] trading, Polar plans to sell soon, so fair value hits both statements. [t1] Debit [t1b] unrealized loss in net income [t2] and credit [t2b] the bond for 16. [t3] With 12 of interest, net income is a [t3b] $4,000 loss. [afs] Under [ti3] AFS, Polar may sell early, so the bond still sits at 184. [a1] But debit [a1b] unrealized loss in OCI [a2] and credit [a2b] the AFS bond. [a3] OCI is [a3b] other comprehensive income, and it builds up in equity inside [a3c] AOCI, or accumulated other comprehensive income. [dtab] Compare [ti4] all three rows. [b1] Trading books [b1b] minus $4,000 in income. [b2] AFS keeps 12 in income and puts [b2b] minus 16 in OCI. [b3] HTM stays at [b3b] 200 and ignores rate moves. [dcol] Look at the bars: [k1] [k1b] 184, [k2] [k2b] 184, [k3] and [ti5] [k3b] 200 for HTM. [k4] Yet all three book the same [k4b] $12,000 of interest income.

## When part of the drop is a credit loss (credit)

```screen
strip done 1 @cr3 $5,000 in NI
# Split a __@ti1 credit loss__ out of an AFS drop
stack max=16000 Under ASC 326, $16,000 total drop in fair value:
- @cr1 green 5000 __@cr1b $5,000__ ;; Credit loss: net income
- @cr2 gray 11000 __@cr2b $11,000__ ;; Higher rates: OCI
text @cr3 AFS allowance is capped at __@cr3b* amortized cost minus fair value__
--- @crj
# Two debits split __@ti2 credit risk from rate risk__
journal December 31, Year 1 (AFS credit loss)
- @cj1 Dr __@cj1b* Credit loss expense__ | 5,000
- @cj2 Dr __@cj2b Unrealized loss on AFS (OCI)__ | 11,000
- @cj3 Cr Allowance for credit losses (AFS) | 5,000
- @cj4 Cr Investment in AFS securities | 11,000
--- @crcomp
# Compare __@ti3 AFS and HTM__ when credit risk appears
table $5,000 credit loss | AFS debt | HTM debt
- @cc1 Net income impact | ((@cc1b=black ($5,000))) | ((@cc1c ($5,000)))
- @cc2 OCI impact | ($11,000) | $0
- @cc3 Fair value floor? | __@cc3b* Yes__ (capped at drop) | __@cc3c=yellow* No__ (Day 1 allowance)
text @cc4 Plan to sell AFS before recovery? All $16,000 hits __@cc4b=yellow* net income__
```

Now change one fact: what if part of the drop comes from borrower trouble under ASC 326? [cr1] Say [cr1b] $5,000 is a [ti1] credit loss, [cr2] and [cr2b] $11,000 is from market rates. [cr3] For AFS bonds, the allowance can never top [cr3b] cost minus fair value. [crj] Two debits split [ti2] credit risk from rate risk. [cj1] Debit [cj1b] credit loss expense for 5, [cj3] crediting an allowance. [cj2] Debit [cj2b] OCI for 11, [cj4] crediting the bond. Net carrying value is still 184. [crcomp] Compare [ti3] AFS and HTM here. [cc1] Both hit net income for [cc1b] [cc1c] $5,000 through an allowance. [cc2] AFS sends 11 to OCI, while HTM skips rate moves and nets 195. [cc3] AFS has [cc3b] a fair value floor; HTM has [cc3c] none and accrues lifetime losses from day one. [cc4] One AFS trap: if Polar plans to sell before recovery, skip the allowance and put all 16 in [cc4b] net income.

## Stock: fair value vs. equity method (equity)

```screen
strip 2
# Same $200,000, now in __@ti1 25% of voting stock__
[left 38]
image shares 1:1 w=440
[right]
list plain
- @e1 Bought January 1, Year 1: __@e1b $200,000__ for 25%
- @e2 Grizzly Foods Inc. Year 1 income: __@e2b $100,000__
- @e3 Total dividends paid: __@e3b $40,000__ (25% = $10,000)
- @e4 December 31 fair value of stake: __@e4b $218,000__
--- @inf
# Significant influence decides between __@ti2 ASC 321 and ASC 323__
buckets h=175
- @in1 ![board] Equity method (ASC 323)
  - @in1a __@in1b* 20% to 50%__ presumption
  - @in1c Even 15% with board seats or key tech
- @in2 ![shares] Fair value (ASC 321)
  - @in2a __@in2b* Under 20%__, or blocked influence
  - @in2c __@in2d=yellow* Never AFS or HTM__ for stock
--- @eqj
# Under the __@ti3 equity method__, dividends reduce the asset
journal Year 1 (equity method stake)
- @qj1 Dr Investment in Grizzly Foods Inc. | 25,000
- @qj2 Cr __@qj2b* Equity in earnings__ | 25,000
- @qj3 Dr Cash | 10,000
- @qj4 Cr __@qj4b* Investment in Grizzly Foods Inc.__ | 10,000
--- @eqt
# Watch the __@ti4 equity method T account__ move
tacct Investment in Grizzly Foods Inc.
- @qt1 left Initial purchase | 200,000
- @qt2 left Share of earnings (25%) | 25,000
- @qt3 right Dividends received (25%) | 10,000
- @qt4 left (total) Ending carrying amount | ((@qt4b $215,000))
text @qt5 The $218,000 fair value is __@qt5b=yellow* ignored__ under the equity method
--- @fvj
# Under __@ti5 fair value__, both dividends and gains hit income
journal Year 1 (fair value through net income)
- @fj1 Dr Cash | 10,000
- @fj2 Cr __@fj2b* Dividend income__ | 10,000
- @fj3 Dr Investment in equity securities | 18,000
- @fj4 Cr __@fj4b* Unrealized holding gain__ | 18,000
eq @fj5 Net income: $10,000 + $18,000 = ((@fj5b **$28,000**))
--- @fvo
# The __@ti6 fair value option__ is irrevocable
[left 38]
image locked-files 1:1 w=430
[right]
list plain
- @fo1 Available even with __@fo1b significant influence__
- @fo2 Elected __@fo2b* instrument by instrument__ at start
- @fo3 Once chosen, it __@fo3b=yellow* cannot be undone__
- @fo4 Dividends become __@fo4b income__; fair value hits NI
--- @imp
strip done 2 @im3 $215k vs $218k
# Equity method impairment: __@ti7 other than temporary__
[left 38]
image share-drop 1:1 w=420
[right]
list plain
- @im1 Temporary price dips are __@im1b ignored__
- @im2 Other-than-temporary drop: write down // to __@im2b* fair value__ in net income
- @im3 New cost basis is __@im3b=yellow* never reversed__
- @im4 Embedded goodwill is __@im4b not tested alone__
```

Now put that cash into stock. [e1] Polar pays [e1b] $200,000 on day one for [ti1] 25% of Grizzly Foods' voting stock. [e2] Grizzly earns [e2b] $100,000 [e3] and pays [e3b] $40,000 in dividends, sending Polar $10,000. [e4] At year-end, the stake is worth [e4b] $218,000. [inf] Which rule wins, [ti2] ASC 321 or ASC 323? [in1] Owning [in1a] [in1b] 20% to 50% creates a presumption of significant influence, and [in1c] even 15% with board seats and key tech qualifies. [in2] [in2a] [in2b] Under 20%, or if other owners block a 25% holder, use fair value through net income. [in2c] Stock is [in2d] never AFS or HTM. [eqj] Book the [ti3] equity method first. [qj1] Debit the investment [qj2] and credit [qj2b] equity in earnings for 25% of profit, or 25. [qj3] When the $10,000 check arrives, debit cash [qj4] and credit [qj4b] the investment. Dividends cut the asset instead of boosting income. [eqt] Check the [ti4] T account: [qt1] 200 cost [qt2] plus 25 earnings [qt3] less 10 dividends [qt4] leaves [qt4b] $215,000. [qt5] The 218 market price is [qt5b] ignored. [fvj] Now run the same stake at [ti5] fair value through net income, say if Polar lacks influence. [fj1] Cash is [fj2] [fj2b] dividend income of 10. [fj3] And the $18,000 price jump hits [fj4] [fj4b] unrealized gain in income. [fj5] Total income is [fj5b] $28,000, and the asset is 218. [fvo] Even with influence, Polar may elect the [ti6] fair value option [fo1] [fo1b] at purchase, [fo2] [fo2b] item by item. [fo3] Once chosen, it [fo3b] cannot be undone, [fo4] and dividends hit [fo4b] income with fair value swings. [imp] What if an equity method stake drops? [im1] Brief dips are [im1b] ignored. [im2] Only an [ti7] other-than-temporary drop writes it down to [im2b] fair value in net income, [im3] and it is [im3b] never reversed. [im4] Embedded goodwill stays in the unit and is [im4b] not tested alone.

## All four methods side by side (four)

```screen
strip 3
strip done 3 @f4 4 different answers
# One $200,000 outlay, __@ti1 four Year 1 results__
table Method | Balance sheet | Net income | OCI
- @f1 Trading debt | $184,000 | ($4,000) | $0
- @f2 AFS debt | 184,000 | 12,000 | (16,000)
- @f3 HTM debt | 200,000 | 12,000 | 0
- @f4 Equity method stock | ((@f4b 215,000)) | ((@f4c 25,000)) | 0
--- @give
# __@ti2 Dividends__ are the fastest exam giveaway
buckets h=175
- @g1 ![shares] Fair value (ASC 321)
  - @g1a Dividends are __@g1b* dividend income__
- @g2 ![board] Equity method (ASC 323)
  - @g2a Dividends __@g2b* reduce the investment__
note @g3 Why? ;; Recording equity method dividends as income would __@g3b=yellow* double-count__ the investee's earnings.
```

Line up all four methods to see [ti1] four answers from one purchase. [f1] Trading debt ends at 184 with a $4,000 loss. [f2] AFS ends at 184 with 12 in net income and minus 16 in OCI. [f3] HTM stays at 200 with 12 in income. [f4] Equity method stock ends at [f4b] $215,000 with [f4c] $25,000 of earnings. [give] On the exam, [ti2] dividends are your fastest clue. [g1] Under fair value, [g1a] they are [g1b] dividend income. [g2] Under the equity method, [g2a] they [g2b] reduce the asset. [g3] Treating them as income would [g3b] double-count earnings you already booked.

## Transfers: into trading and HTM to AFS (transfer)

```screen
strip 4
# Every debt transfer happens at __@ti1 fair value__
[left 38]
image signpost 1:1 w=440
[right]
big @tr0 Intent can change later
list plain
- @tr1 Record the transfer at __@tr1b* transfer-date fair value__
- @tr2 Send the unrealized gain or loss where the __@tr2b* new category__ puts it
--- @tmap
# Four transfer paths, __@ti2 four exact rules__
table Transfer | Unrealized gain or loss at transfer
- @m1 Into trading (AFS or HTM) | __@m1b* Net income at once__ (clear AOCI)
- @m2 Out of trading | __@m2b=yellow* Never reversed__ (already in NI)
- @m3 HTM to AFS | __@m3b* Recognize in OCI__ (tainting risk)
- @m4 AFS to HTM | __@m4b* Stays in AOCI__; amortize over life
--- @afst
# Year 2: Polar Capital Corp. moves __@ti3 AFS into trading__
[left 38]
image share-price 1:1 w=430
[right]
list plain
- @at1 Par $200,000; Year 1 end: __@at1b $184,000__
- @at2 Year 1 AOCI balance: __@at2b ($16,000)__
- @at3 June 30, Year 2 fair value: __@at3b $190,000__
- @at4 December 31, Year 2 fair value: __@at4b $195,000__
--- @afsj
# Reclassify AOCI and hit __@ti4 net income at once__
journal June 30, Year 2 (AFS to trading)
- @aj1 Dr Investment in trading securities | 190,000
- @aj2 Dr __@aj2b* Unrealized holding loss (net income)__ | 10,000
- @aj3 Cr Investment in AFS securities | 184,000
- @aj4 Cr __@aj4b* Unrealized loss on AFS (OCI)__ | 16,000
--- @afsy
# Year 2 net income captures the __@ti5 full $5,000 decline__
bridge h=340 $
- @ay1 (start) June 30 // transfer loss | ((@ay1b=black -10,000))
- @ay2 Jul to Dec // trading gain | ((@ay2b +5,000))
- @ay3 (total) Year 2 // net income | ((@ay3b -5,000))
text @ay4 Moving __@ay4b out of trading__ is simpler: prior gains or losses are __@ay4c=yellow* never reversed__
--- @htma
# Moving __@ti6 HTM to AFS__ sends the gap to OCI
journal December 31, Year 2 (HTM to AFS)
- @ha1 Dr Investment in AFS securities | 212,000
- @ha2 Cr Investment in HTM securities | 200,000
- @ha3 Cr __@ha3b* Unrealized gain on AFS (OCI)__ | 12,000
note @ha4 Tainting warning ;; Selling or moving HTM early can __@ha4b=yellow* taint the whole HTM portfolio__ into AFS.
```

Debt intent is set at purchase, [tr0] yet plans can change. [tr1] Record every move at [tr1b] [ti1] fair value on transfer day, [tr2] and send the gain or loss where the [tr2b] new bucket would put it. [tmap] Here are [ti2] all four paths. [m1] Into trading hits [m1b] net income right away and clears AOCI. [m2] Out of trading is [m2b] never reversed since it already hit earnings. [m3] HTM to AFS goes [m3b] to OCI. [m4] And AFS to HTM [m4b] stays in AOCI and amortizes over the life left. [afst] Try [ti3] AFS into trading in Year 2. [at1] Polar's bond stood at [at1b] 184 at Year 1 end, [at2] with [at2b] minus 16 in AOCI. [at3] On June 30, fair value rises to [at3b] 190 and Polar moves it to trading. [at4] By December 31, it hits [at4b] 195. [afsj] Look at the June 30 entry. [aj1] Debit trading for 190, [aj3] credit AFS for 184, [aj4] and credit [aj4b] OCI to wipe out the 16 in AOCI. [aj2] The plug is a [aj2b] $10,000 loss straight into [ti4] net income, which equals 200 cost minus 190 fair value. [afsy] Then by December 31, the bond climbs 5. [ay1] Take the [ay1b] minus 10 transfer loss [ay2] plus the [ay2b] 5 trading gain, [ay3] and Year 2 net income holds the [ti5] [ay3b] full $5,000 drop since purchase. [ay4] Moving [ay4b] out of trading [ay4c] never reverses past earnings. [htma] Now move [ti6] HTM to AFS when a 200 HTM bond is worth 212. [ha1] Debit AFS for 212, [ha2] credit HTM for 200, [ha3] and credit [ha3b] OCI for 12; net income is zero. [ha4] Just watch out: leaving HTM early without credit trouble can [ha4b] taint your whole HTM portfolio into AFS.

## AFS to HTM: amortizing AOCI (tohtm)

```screen
# Moving __@ti1 AFS to HTM__ leaves AOCI untouched at transfer
[left 38]
image calendar 1:1 w=430
[right]
list plain
- @h1 Polar Capital Corp. holds a __@h1b $100,000__, 6% AFS bond
- @h2 4 years left; market rate is __@h2b 7%__
- @h3 Dec 31, Year 1 fair value: __@h3b $96,613__
- @h4 Existing AOCI loss: __@h4b ($3,387)__
- @h5 Now __@h5b* intends and can hold__ to maturity
--- @htj
# Fair value becomes the __@ti2 new HTM amortized cost__
journal December 31, Year 1 (AFS to HTM)
- @hj1 Dr __@hj1b* Investment in HTM securities__ | 96,613
- @hj2 Dr Fair value adjustment (AFS) | 3,387
- @hj3 Cr Investment in AFS securities | 100,000
text @hj4 AOCI stays at __@hj4b=yellow* ($3,387)__ on transfer day: zero net income effect
--- @hty1
# In Year 2, amortize the __@ti3 new discount at 7%__
journal December 31, Year 2 (7% effective interest)
- @hy1 Dr Cash (6% coupon) | 6,000
- @hy2 Dr __@hy2b* Investment in HTM securities__ | 763
- @hy3 Cr Interest income ($96,613 × 7%) | 6,763
eq @hy4 Discount amortized: $6,763 - $6,000 = ((@hy4b **$763**))
--- @hty2
strip done 4 @hy8 $6,000 net yield
# Amortize AOCI __@ti4 in lockstep__ to keep the 6% yield
journal December 31, Year 2 (AOCI amortization)
- @hy5 Dr __@hy5b* Interest income__ | 763
- @hy6 Cr __@hy6b* OCI (amortization of unrealized loss)__ | 763
eq @hy7 Net Year 2 interest: $6,763 - $763 = ((@hy8 **$6,000**))
text @hy9 By maturity, HTM hits $100,000 and __@hy9b* AOCI hits zero__
```

Now take the exam favorite: moving [ti1] AFS to HTM. [h1] Say Polar holds a [h1b] $100,000 6% AFS bond bought at par, [h2] with four years left at a [h2b] 7% market rate. [h3] At Year 1 end, fair value is [h3b] $96,613, [h4] so AOCI holds a [h4b] $3,387 loss. [h5] Polar now [h5b] intends and can hold it to maturity. [htj] Move it at fair value. [hj1] Debit [hj1b] HTM for $96,613, its [ti2] new amortized cost, [hj2] clear the fair value adjustment, [hj3] and credit AFS for 100. [hj4] AOCI stays at [hj4b] minus $3,387 with zero income hit. [hty1] In Year 2, that new discount amortizes at [ti3] 7%. [hy1] Cash is $6,000, [hy3] effective interest is 7% of the new cost, or $6,763, [hy2] so debit [hy2b] HTM [hy4] for [hy4b] $763. [hty2] Next, amortize that same $763 out of AOCI [ti4] in lockstep: [hy5] debit [hy5b] interest income [hy6] and credit [hy6b] OCI for $763. [hy7] Net Year 2 interest is [hy8] $6,000, the original 6% yield. [hy9] At maturity, HTM hits 100 and [hy9b] AOCI hits zero together.

## Where investments go on cash flows (flows)

```screen
strip 5
# Buying and selling: __@ti1 trading is operating__
buckets h=175
- @cf1 ![quick-sale] Operating cash flows
  - @cf1a Purchases and sales of __@cf1b* trading__ securities
- @cf2 ![locked-files] Investing cash flows
  - @cf2a Purchases, sales, maturities of __@cf2b* AFS and HTM__
  - @cf2c Non-trading equity and __@cf2d* equity method__
--- @cfin
# Interest and dividends: __@ti2 watch equity method payouts__
table Cash received | Cash flow section
- @ci1 Bond interest (all categories) | __@ci1b* Operating__
- @ci2 Regular stock dividends | __@ci2b* Operating__
- @ci3 Equity method distributions | __@ci3b* Operating or investing__
text @ci4 Equity method payouts split between __@ci4b return on__ and __@ci4c return of__ investment
--- @cfpol
strip done 5 @cp2 Two policy choices
# Two policy choices for __@ti3 equity method distributions__
buckets
- @cp1 Cumulative earnings approach
  - @cp1a Up to cumulative earnings: __@cp1b* operating__
  - @cp1c Excess above earnings: __@cp1d* investing__
- @cp2 Nature of the distribution
  - @cp2a Routine operations: __@cp2b* operating__
  - @cp2c Major plant sale: __@cp2d* investing__
text @cp3 Pick one policy and apply it __@cp3b consistently__
```

Close with cash flows. [cf1] Buying or selling [cf1a] [cf1b] trading securities in a trading account is [ti1] operating. [cf2] Buying, selling, or maturing [cf2a] [cf2b] AFS and HTM bonds, plus [cf2c] non-trading stock and [cf2d] equity method stakes, are investing. [cfin] What about cash coming in while you hold them? [ci1] Bond interest is always [ci1b] operating. [ci2] Regular stock dividends are [ci2b] operating. [ci3] But [ti2] equity method payouts can be [ci3b] operating or investing, [ci4] split between a [ci4b] return on and a [ci4c] return of investment. [cfpol] GAAP allows [ti3] two policies. [cp1] Cumulative earnings makes payouts [cp1a] [cp1b] operating up to cumulative earnings, and [cp1c] any excess [cp1d] investing. [cp2] Nature of the distribution makes [cp2a] routine payouts [cp2b] operating, and payouts from [cp2c] a plant sale [cp2d] investing. [cp3] Pick one policy and apply it [cp3b] consistently.

## The whole thing on one screen (recap)

```screen
# One investment, four methods
recap
- @r1 :trending-up: Trading debt | Fair value; __@r1b* all changes in NI__ (operating CF)
- @r2 :folder-open: AFS debt | Fair value; __@r2b* credit loss in NI__, rate drop in OCI
- @r3 :lock: HTM debt | __@r3b* Amortized cost__ less allowance; no rate swings
- @r4 :users: Equity method | Share of earnings in NI; __@r4b* dividends cut asset__
- @r5 :arrow-left-right: Transfers | Record at __@r5b* fair value__; send gain to new bucket
- @r6 :calendar: AFS to HTM | __@r6b* AOCI stays__ and amortizes over remaining life
```

Here it is on one screen. [r1] Trading debt sits at fair value with [r1b] every change in net income, and operating cash flows. [r2] AFS debt sits at fair value, with [r2b] credit losses in net income and rate drops in OCI. [r3] HTM debt stays at [r3b] amortized cost less an allowance. [r4] Equity method picks up earnings and [r4b] dividends cut the asset. [r5] Every debt transfer goes at [r5b] fair value, sending the gain to the new bucket. [r6] And in AFS to HTM, [r6b] AOCI stays put and amortizes over the life left.

## Where to go next (outro)

Whenever a problem hands you an investment, spot the category first, and the entries fall right into place. [links] The full chapter is free on cpabear.com, along with practice questions and investment simulations. [next] Next, we move to intangible assets with rules of their own: crypto assets at fair value, franchise fees, and costs that never reach the balance sheet. [date] See you there.
