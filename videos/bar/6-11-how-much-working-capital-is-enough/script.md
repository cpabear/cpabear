---
number: 6.11
title: How much working capital // is enough?
subtitle: Conservative, matching, and aggressive strategies, plus cash management
bear: piggy
voice: Rob
spoken: shine
---

## The liquidity versus profitability trade-off (hook)

```screen
# Working capital is a __@ti1 risk-return trade-off__
[left 40]
image working-capital-pipes 1:1 w=480
[right]
big @one Hold too much cash and stock, // and __@one2* returns drag__
list plain
- @a1 Hold too little, and __@a1a=yellow cash runs dry__
- @a2 Three strategies set the mix: // __@a2a* conservative__, __@a2b* matching__, __@a2c* aggressive__
- @a3 Smart __@a3a* cash management__ puts // idle balances to work safely
--- @far
# Where FAR stops, and __@ti2 BAR manages the cash__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Measures working capital and // current ratio at year-end
- @b1 ![piggybank] BAR
  - @b2 Compares __@b3* financing policies__ // and prices __@b4* float and sweep__ tools
```

Cash sitting in a checking account earns nothing, yet running short of cash can stall a profitable company overnight. [ti1] Working capital management lives right on that risk-return trade-off. [one] Hold too much cash and inventory, and [one2] returns drag. [a1] Hold too little, and [a1a] you risk stockouts or missed bills. [a2] Companies choose among three financing policies: [a2a] conservative, [a2b] matching, or [a2c] aggressive, [a3] and then use [a3a] cash management tools to keep every spare dollar productive. [far] In FAR, [f1] [f2] you calculate working capital and the current ratio from a balance sheet. [b1] In [ti2] BAR, [b2] you compare how [b3] working capital strategies move return on equity and covenant headroom, and price [b4] lockboxes, float, and bank sweeps. [title] In this video, we'll compare [three risks] all three strategies on one balance sheet at Panda Industries and weigh four risks of going aggressive, price [lockbox] a lockbox system, compute [float] net float, contrast [sweeps] concentration banking with zero-balance accounts, and pick [invest] safe short-term investments by after-tax yield.

## Three strategies on one balance sheet (three)

```screen
# Panda Industries faces a __@ti1 $4,000,000 seasonal peak__
columns h=420 $M stacked
- (legend) gray Permanent current assets
- (legend) green Seasonal current assets
- @q1 Q1 | 10 | 0
- @q2 Q2 | 10 | 2
- @q3 Q3 (peak) | 10 | 4
- @q4 Q4 | 10 | 2
text @q5 Fixed assets $10M, payables $4M, equity $10M, EBIT $3M, 25% tax // Long-term debt __@r1 8%__, short-term line __@r2 6%__, Treasury bills __@r3 4%__
--- @strat
# How each policy funds __@ti2 the seasonal peak__
cards h=185
- @s1 ![bank] __@s1+0.2* Conservative__ ;; Long-term funds cover // permanent + peak; // park idle cash in T-bills
- @s2 ![scale] __@s2+0.2* Matching__ ;; Long-term for permanent; // short-term for seasonal // Paid to $0 in Q1
- @s3 ![tilted-scale] __@s3+0.2* Aggressive__ ;; Cuts current assets $2M; // funds $3M permanent // with short-term debt
--- @nums
# Annual averages: __@ti3 higher ROE__, __@ti4 thinner cushion__
table Panda Industries | Conservative | Matching | Aggressive
- @m1 Current assets | $14.0M | $12.0M | $10.0M
- @m2 Short-term debt | $0 | $2.0M | __@st3=yellow $5.0M__
- @m3 Long-term debt | $10.0M | $6.0M | $1.0M
- @m4 Current ratio | ((@cr1=black 3.50)) | 2.00 | ((@cr3=yellow 1.11))
- @m5 Net interest | $720,000 | $600,000 | ((@ni3 $380,000))
- (total) @m6 Return on equity | ((@re1=black 17.1%)) | 18.0% | ((@re3 19.7%))
--- @int
# Where the __@ti5 $340,000 interest savings__ comes from
bridge h=440 $k
- @b1 (start) Conservative net int. | 720
- @b2 gray Move to Matching | -120
- @b3 green Leaner assets ($2M × 8%) | -160
- @b4 green Cheaper ST rate ($3M × 2%) | -60
- @b5 (total) Aggressive net int. | 380
```

Watch all three strategies on one balance sheet at Panda Industries. [q1] [q2] [q3] [q4] Panda holds $10,000,000 of permanent current assets all year, plus seasonal inventory and receivables climbing from zero in Q1 to [ti1] a $4,000,000 peak in Q3, averaging $2,000,000. [q5] All three plans share $10,000,000 of fixed assets, $4,000,000 of payables, $10,000,000 of equity, $3,000,000 of EBIT, and a 25% tax rate. Long-term debt costs [r1] 8%, short-term borrowing costs [r2] 6%, and Treasury bills earn [r3] 4%. [strat] See how each policy funds [ti2] the seasonal peak. [s1] Conservative borrows long-term for the full $4,000,000 peak and parks unused cash in 4% T-bills between peaks. [s2] Matching funds permanent assets long-term and draws short-term debt only for seasonal needs, paying it to zero every Q1. [s3] Aggressive trims permanent current assets to $8,000,000 and funds $3,000,000 of permanent assets with rolled-over short-term debt. [nums] Look at the annual averages. [m1] Current assets drop from $14 million to $10 million. [m2] [m3] Short-term debt rises from zero to [st3] $5 million as long-term debt falls from $10 million to $1 million. [m4] The current ratio falls from [cr1] 3.50 to [cr3] 1.11, [ti4] a thin safety cushion. [m5] Yet net interest drops from $720,000 to [ni3] $380,000, [m6] lifting [ti3] ROE from [re1] 17.1% to [re3] 19.7%. [int] Trace [ti5] that interest bridge step by step: [b1] conservative pays $800,000 minus $80,000 T-bill interest, or $720,000; [b2] matching saves $120,000; [b3] aggressive saves $160,000 by holding $2,000,000 fewer assets at 8%, [b4] plus $60,000 by paying 6% instead of 8% on $3,000,000, [b5] landing at $380,000.

## Four risks of going aggressive (risks)

```screen
# Financial risks: __@ti1 refinancing__ and __@ti2 rate hikes__
buckets h=190
- @k1 ![bank] __@k1a* Refinancing risk__
  - @k2 Still owes __@k2a=yellow $3M at Q1 low__ // tied up in permanent assets
  - @k3 Cannot pass a bank's // __@k3a* clean-up period__ ($0 balance)
- @k4 ![trend] __@k4a* Interest rate risk__
  - @k5 +3% short-term rate adds // __@k5a=yellow $150k__ interest (-$112.5k NI)
  - @k6 Conservative plan is // __@k6a* completely untouched__
--- @ops
# Operating and __@ti3 covenant__ risks
buckets h=190
- @o1 ![warehouse] __@o1a* Operating risk__
  - @o2 Thin safety stock means // __@o2a=yellow stockouts__ in a busy quarter
  - @o3 Losing just __@o3a=yellow 3% of sales__ // erases the $165k after-tax gain
- @o4 ![contract] __@o4a* Covenant risk__
  - @o5 Current ratio of __@o5a=yellow 1.11__ // breaches a 1.50 minimum
  - @o6 Matching (2.00) and // Conservative (3.50) clear easily
--- @curve
# Watch out for an __@ti4=yellow* inverted yield curve__
[left 40]
image scale 1:1 w=450
[right]
big @v1 Normal curve: short-term (6%) < long-term (8%)
list plain
- @v2 Aggressive relies on cheaper // short-term borrowing for part of its gain
- @v3 If the curve inverts (ST > LT), // short-term debt raises __@v3a=yellow* cost AND risk__
- @v4 Only holding leaner current assets // still helps when rates invert
```

On the exam, never praise the aggressive plan without naming the four risks behind its extra return. First, look at the two financing risks: [ti1] refinancing and [ti2] rate hikes. [k1] Under [k1a] refinancing risk, [k2] Panda still owes [k2a] $3,000,000 at its quiet Q1 low, tied up in permanent inventory and receivables that won't liquidate. [k3] It cannot satisfy a bank's annual [k3a] clean-up period requiring a zero balance, and if credit tightens, Panda has to scramble for cash. [k4] Under [k4a] interest rate risk, [k5] a 3-point spike in short-term rates adds [k5a] $150,000 of interest, cutting aggressive net income by $112,500, [k6] while conservative stays [k6a] untouched. [ops] Now check the operating and [ti3] covenant risks. [o1] Under [o1a] operating risk, [o2] lean safety stock invites [o2a] stockouts; [o3] at a 20% contribution margin, losing just [o3a] 3% of sales wipes out the entire $165,000 after-tax advantage over matching. [o4] Under [o4a] covenant risk, [o5] a [o5a] 1.11 current ratio immediately violates a 1.50 loan covenant, [o6] while matching and conservative clear easily. [curve] And catch one favorite exam twist: [ti4] an inverted yield curve. [v1] Normally short-term rates sit below long-term rates. [v2] [v3] If short-term rates climb above long-term rates, financing permanent assets short-term raises [v3a] both interest cost and risk. [v4] Only holding fewer current assets keeps helping when rates invert.

## Float and pricing a lockbox system (lockbox)

```screen
# Three parts of __@ti1 collection float__
svg h=320
<trail y="155" stops="p1 220, p2 790, p3 1360" />
<g data-at="p1"><icon name="mail" x="220" y="66" size="50" class="green" /><text x="220" y="224" text-anchor="middle" class="sm" font-weight="500">1. Mail time<tspan x="220" dy="42">(lockbox cuts this)</tspan></text></g>
<g data-at="p2"><icon name="inbox" x="790" y="66" size="50" class="green" /><text x="790" y="224" text-anchor="middle" class="sm" font-weight="500">2. Office processing<tspan x="790" dy="42">(lockbox eliminates)</tspan></text></g>
<g data-at="p3"><icon name="landmark" x="1360" y="66" size="50" /><text x="1360" y="224" text-anchor="middle" class="sm">3. Bank clearing<tspan x="1360" dy="42">(usually unchanged)</tspan></text></g>
--- @price
# Does Panda Industries' __@ti2 lockbox__ pay for itself?
table Panda Industries ($100k/day, 50 checks/day) | Annual amount
- @l1 Cash freed: 2.5 days × $100,000 | $250,000
- @l2 Value of cash freed at 6% | ((@b1 +$15,000))
- @l3 Per-check fees (18,250 × $0.30) | ($5,475)
- @l4 Fixed annual bank fee | ($6,000)
- (total) @l5 __@l5a=arrow Net annual benefit__ | ((@net +$3,525))
--- @be
# Check the __@ti3 break-even__ days saved
[left 40]
image postbox 1:1 w=450
[right]
eq @e1 $11,475 fees ÷ ($100,000 × 6%) | @e2 = ((@e2a 1.9 days))
list plain
- @e3 Freed cash ($250k) happens __@e3a* once__; // annual benefit is the __@e3b* $15k earned__
- @e4 Bank estimates 2.5 days saved, // leaving comfortable safety margin
```

Whatever policy you pick, cash management speeds collections and pools idle balances. Start with [ti1] collection float: the days from a customer mailing a check until usable funds sit in your bank account. It has three pieces: [p1] mail time, [p2] processing time inside your own office, [p3] and bank clearing time. A lockbox is a post office box near customers that your bank empties several times a day, cutting mail time and eliminating office processing time while leaving bank clearing unchanged. [price] Now price [ti2] Panda Industries' lockbox. Panda collects $100,000 a day across fifty checks, and the bank estimates a lockbox saves 2.5 days. [l1] Multiplying 2.5 days by $100,000 frees $250,000 of cash. [l2] At a 6% annual rate, that freed cash saves or earns [b1] $15,000 a year. [l3] Subtract the bank's fees: fifty checks times 365 days is 18,250 checks at 30 cents, $5,475, [l4] plus $6,000 fixed, or $11,475 total. [l5] [l5a] The net annual benefit is [net] $3,525. [be] Look at the two quick checks before you move on: [e1] divide $11,475 of fees by $6,000 per day saved [e2] for a [ti3] break-even of [e2a] 1.9 days. [e3] And never subtract annual fees from the $250,000 freed: cash is freed [e3a] once, so compare fees to the [e3b] $15,000 earned each year. [e4] At 2.5 days expected, Panda has clear room for error.

## Disbursement float and net float (float)

```screen
# Net float = __@ti1* Disbursement__ minus __@ti2* Collection__
bridge h=440 $
- @b1 (start) Book balance | 400,000
- @b2 green + Disbursement float (5 × $150k) | +750,000
- @b3 gray - Collection float (3 × $180k) | -540,000
- @b4 (total) Available bank balance | 610,000
--- @trap
# Two float traps the exam __@ti3 loves to test__
[left 40]
image check 1:1 w=450
[right]
list plain
- @t1 __@t1a* Mail time stays out__ of net float // (checks are in neither balance yet)
- @t2 Positive net float means // __@t2a* bank balance exceeds books__ // ($610k vs. $400k = +$210k)
- @t3 __@t3a=yellow* Check kiting__ (shifting checks // between banks) is bank fraud
```

Float works in reverse when you write checks. A check leaves your books immediately, yet money stays in your bank account until the check clears. That gap is disbursement float. Net float puts both sides together: [ti1] disbursement float minus [ti2] collection float at the bank, which equals available bank balance minus book balance. Follow Grizzly Inc. [b1] Its book cash balance is $400,000. [b2] It writes $150,000 of checks daily taking five days to clear, adding $750,000 of disbursement float to the bank balance. [b3] It deposits $180,000 of customer checks daily taking three days to become available, subtracting $540,000 of collection float. [b4] Net float is plus $210,000, so the bank shows $610,000 available. [trap] Catch [ti3] two classic float traps. [t1] If the problem also mentions four days of mail time before Grizzly receives customer checks, [t1a] leave mail time out of net float: those checks haven't hit the books or the bank yet. [t2] Positive net float always means the [t2a] available bank balance exceeds the book balance. [t3] And moving checks between two bank accounts to manufacture fake cash is [t3a] check kiting, a form of bank fraud.

## Cash sweeps and zero-balance accounts (sweeps)

```screen
# Pool idle cash on __@ti1 both sides__ of the bank
buckets h=190
- @c1 ![coins] __@c1a* Concentration banking__ (inflows)
  - @c2 Daily sweeps from regional // banks into __@c2a* one master account__
  - @c3 Panda Industries frees $500k // × 4% T-bills = __@c3a* $20,000/yr__
- @z1 ![wallet] __@z1a* Zero-balance accounts__ (ZBA)
  - @z2 Payroll & division accounts // stay at __@z2a* $0__, funded daily
  - @z3 Kodiak Partners frees $300k // × 4% - $3k fee = __@z3a* $9,000/yr__
```

Once cash hits the banking system, stop idle balances from sitting scattered across regional branches. [ti1] Two sweep tools cover inflows and outflows. [c1] [c1a] Concentration banking handles collections: [c2] automated daily transfers sweep deposits from local banks into [c2a] one central master account. [c3] At Panda Industries, pulling four regional balances down from $600,000 to $100,000 frees $500,000, earning [c3a] $20,000 a year at 4% while giving the treasurer one balance to invest or borrow against. [z1] [z1a] Zero-balance accounts, or {ZBA|Z B A}s, handle disbursements: [z2] payroll and division checking accounts sit at [z2a] zero, and each day the bank transfers exact cash from the master account to cover presented checks. [z3] At Kodiak Partners, freeing $300,000 across five accounts earns $12,000 at 4% minus a $3,000 bank fee, netting [z3a] $9,000 a year while each division keeps its own clean records.

## Short-term investments and after-tax yields (invest)

```screen
# Short-term cash: __@ti1* safety and liquidity first__
[left 40]
image cash-chest 1:1 w=450
[right]
list ticks
- (v@ok) __@ok2* Pick:__ T-bills, commercial paper, // money market funds, negotiable CDs
- (x@no) __@no2=yellow Avoid:__ 10-yr Treasury bonds, // high-yield funds, common stock
--- @tax
# Compare taxable vs. municipal yields __@ti2 after tax__
[left 40]
image calculator-tape 1:1 w=450
[right]
eq @e1 After-tax yield = Taxable × (1 - t)
eq @e2 Taxable-equiv. = Tax-exempt ÷ (1 - t)
text @e3 Municipal interest is __@e3a* federal tax-exempt__, // so compare both on one after-tax basis
```

Finally, where do you park surplus cash needed in four months for seasonal inventory? [ti1] Safety and liquidity always outrank yield, because the cash must be there on time. [ok] Choose [ok2] Treasury bills, commercial paper, money market funds, or negotiable certificates of deposit. [no] [no2] Reject 10-year Treasury bonds, whose prices swing when interest rates move, along with high-yield bond funds and common stock. [tax] And because short-term instruments are taxed differently, compare their returns [ti2] after tax. [e3] Interest on most municipal securities is [e3a] exempt from federal income tax, while commercial paper and CDs are taxable. [e1] Either multiply the taxable yield by one minus the tax rate, [e2] or divide the tax-exempt yield by one minus the tax rate to put both on an apples-to-apples footing.

## The whole thing on one screen (recap)

```screen
# How much working capital is enough?
recap
- @r1 :scale: Three policies | Aggressive = __@r1a* highest ROE, lowest current ratio__
- @r2 :alert-triangle: Four risks | Refinancing, __@r2a* rate hikes__, stockouts, covenants
- @r3 :mail: Lockbox test | __@r3a* Days saved × daily cash × rate__ vs. total fees
- @r4 :arrow-left-right: Net float | __@r4a* Disbursement - collection__ (no mail time)
- @r5 :landmark: Sweeps & ZBAs | Concentration = __@r5a* inflows__; ZBA = $0 outflows
- @r6 :shield-check: Surplus cash | __@r6a* Safety and liquidity first__; compare after tax
```

Here's the whole picture. [r1] Working capital policies follow one clean ranking: aggressive brings the [r1a] highest expected ROE, the lowest current ratio, and the most risk; conservative is the opposite. [r2] Going aggressive exposes the firm to refinancing, [r2a] rising short-term rates, stockouts, and covenant breaches. [r3] A lockbox pays when [r3a] days saved times daily receipts times the return rate exceeds per-check plus fixed bank fees. [r4] Net float equals [r4a] disbursement float minus collection float at the bank, leaving mail time out. [r5] Concentration banking pools [r5a] inflows, while zero-balance accounts fund disbursements daily from zero. [r6] And surplus operating cash belongs in [r6a] safe, liquid securities compared on an after-tax yield basis.

## Where to go next (outro)

Managing working capital isn't about hoarding cash or starving operations; it's picking the policy your balance sheet can safely carry and keeping idle dollars moving. [links] The full working capital chapter is free on cpabear.com, with practice questions on strategies, lockboxes, and float. [next] In the final video of Unit 6, we'll look at opportunity cost on special orders and how market forces shape sourcing and strategy. [date] See you there.
