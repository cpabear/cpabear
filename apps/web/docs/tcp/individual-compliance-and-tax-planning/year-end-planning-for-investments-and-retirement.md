---
uid: tcp-year-end-planning-for-investments-and-retirement
description: "Loss harvesting, the NIIT, retirement contributions, and safe harbors at year end. Free TCP chapter with practice questions."
---

# Year-End Planning for Investments and Retirement

## Introduction {/* #introduction */}

[Year-End Tax Planning](./year-end-tax-planning.md) started the year-end review: it built the client's projection, priced each move at the effective marginal rate, and worked through timing income and deductions and the choice between itemizing and the standard deduction. This chapter finishes the review with the moves that remain: harvesting investment losses and gains and managing the net investment income tax (NIIT), using retirement and health accounts before their deadlines, and paying enough during the year to avoid the underpayment penalty.

<Picture name="calendar" />

The blueprint task is the same **Analysis** task: "Review an individual's projected income and expenses prior to year end to determine the tax implications, and provide options to minimize tax liability given a specific planning scenario." This chapter adds two of the **Application** tasks it draws on, each in a specific planning scenario: "Calculate estimated tax payments required for an individual to avoid underpayment penalties" and "Identify projected tax savings through utilization of flexible spending accounts (FSAs) and qualified health savings accounts (HSAs)." The rules behind them are taught in [Health Accounts, Deductions, and Estimated Tax](./health-accounts-deductions-and-estimated-tax.md).

A full case then follows one couple, Drew and Kelly Bruin, from a December projection to a recommended plan. The case draws on both chapters: it builds the projection and finds the marginal rate as [Year-End Tax Planning](./year-end-tax-planning.md#the-marginal-rate-that-matters) does, weighs a deferral of income and a donor-advised fund from that chapter against a loss harvest from this one, and ends by sizing the fourth-quarter estimate, so it comes here, after every move it uses. The chapter closes with a checklist, common traps, a summary, and practice questions. Examples use tax year 2026 amounts (as changed by the One Big Beautiful Bill Act, or OBBBA); where income moves into 2027, the 2027 amounts come from the published 2027 IRS inflation adjustments.

---

## Investments: Losses, Gains, and the NIIT {/* #investments-losses-gains-and-the-niit */}

<Picture name="pruning-the-losers" />

**Harvesting losses** means selling investments worth less than their basis to offset gains already realized. Losses offset gains first, then up to \$3,000 of ordinary income, and the rest carries forward (see [The \$3,000 Loss Limit and Carryforwards](../../reg/property-transactions/gains-and-losses.md#the-3000-loss-limit-and-carryforwards)). A harvested loss is worth the most against short-term gains and against long-term gains taxed at 15% or 20% plus the NIIT, and nothing against a gain that would have been taxed at 0%. It also lowers the basis of the replacement investment, so some of the saving can come back later. The **wash sale rule** disallows the loss if the client buys substantially identical securities within 30 days before or after the sale, including purchases in the client's IRA or by the client's spouse (see [Wash Sales](../../reg/property-transactions/gains-and-losses.md#wash-sales)). The usual fix is to buy a similar but not identical fund, or to wait 31 days.

**Harvesting gains** is the mirror image for a low-income year. Long-term gains that fit within the 0% band (taxable income up to \$98,900 on a 2026 joint return) are tax-free, so the client can sell appreciated shares and buy them right back to raise the basis. Ordinary income fills the brackets first, and qualified dividends and long-term gains stack on top of it, so the room left in the band is \$98,900 minus taxable income from everything else, qualified dividends included. The band ends a little below the top of the 12% bracket (\$100,800 on a 2026 joint return), so "fill the 12% bracket" slightly overshoots it. The gain still raises AGI, which can cost phase-out items such as the senior deduction.

<Picture name="surtax-sprinkles" />

The **net investment income tax** is 3.8% of the lesser of net investment income or MAGI above \$250,000 for a joint return (\$200,000 single), thresholds that are not indexed. When investment income is the smaller amount, reduce it: harvest losses, hold municipal bonds, or spread a gain with an installment sale. When MAGI above the threshold is smaller, anything that lowers MAGI lowers the NIIT, including a deferred invoice or a pretax retirement contribution. And a client who buys a mutual fund in December, just before its annual capital gain distribution, is taxed on gains the fund earned before the purchase.

```drawing
id: FIG-TCP-00019
# Stay away for 30 days before and after
text: The 61 days around a sale at a loss. From 30 days before the sale to 30 days after it, buying the same security takes the loss away. From day 31 on, the client can buy it back.
timeline -36..40 pad=0
- span gray -30..31 Buying the same security takes the loss away
- span green 31..40 Safe
- -30 w=300 30 days before
- 0 w=420 The sale at a loss
- 31 w=300 Day 31
[phone]
timeline -36..44
- -30 30 days before
- span gray -30..31 Buying the same security takes the loss away
- 0 The sale at a loss
- 31 Day 31
- span green 31..44 Safe to buy it back
```

<MultipleChoice id="MCQ-TCP-00082">

In 2026, Sam and Alex, both age 60, file jointly. Their only income is \$85,000 of pension income and \$6,000 of qualified dividends, and they take the \$32,200 standard deduction. For 2026, the 12% bracket for joint filers ends at taxable income of \$100,800, and the 0% rate on long-term capital gains and qualified dividends applies to taxable income up to \$98,900. How much long-term capital gain can they realize in 2026 without paying federal income tax on it?

- \$7,900
  > This subtracts their \$91,000 of AGI from \$98,900 and forgets the standard deduction. The 0% band is measured by taxable income.
- [o] \$40,100
  > Taxable income before any gain is \$91,000 - \$32,200 = \$58,800, dividends included, so \$98,900 - \$58,800 of gain fits in the 0% band.
- \$42,000
  > This measures the room to the top of the 12% bracket. The 0% capital gain rate ends a little lower, at \$98,900 of taxable income.
- \$46,100
  > This leaves the qualified dividends out of the band. Dividends and gains stack together on top of ordinary income, so the \$6,000 of dividends uses part of the band.

Ordinary income fills the brackets first, and long-term gains and qualified dividends sit on top of it. Before any sale, taxable income is \$85,000 + \$6,000 - \$32,200 = \$58,800, and the \$6,000 of dividends already falls in the 0% band. Gains up to \$98,900 - \$58,800 = \$40,100 are also taxed at 0%. Their MAGI stays far below the \$250,000 NIIT threshold, and because they are under 65, the extra AGI costs them no senior deduction.

```drawing
id: FIG-TCP-00926
# The 0% band has room for $40,100 more
text: A bar. Taxable income taxed at 0% on long-term gains: up to $98,900: $58,800 (used: pension and dividends, less the standard deduction) and $40,100 (room for gains).
stack max=98900 Taxable income taxed at 0% on long-term gains: up to $98,900
- gray 58800 $58,800 ;; Used: pension and dividends, // less the standard deduction
- green 40100 $40,100 ;; Room for gains
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00083">

In 2026, Emery and Sage file jointly with taxable income of \$70,000, including a \$20,000 long-term capital gain and no other capital gains or losses. For 2026 joint returns, the 12% bracket ends at taxable income of \$100,800, and the 0% rate on long-term gains at \$98,900. How much 2026 federal income tax would selling a stock fund, held for three years, at a \$10,000 loss save?

- [o] \$0
  > The loss would offset part of the \$20,000 long-term gain, which already falls entirely in the 0% band, so it saves no tax.
- \$360
  > This lets \$3,000 of the loss offset ordinary income at 12%. A capital loss offsets capital gains first, and here the gains absorb all of it.
- \$1,200
  > This prices the loss at the 12% bracket rate. The loss offsets long-term gain, which is taxed at 0% at their income.
- \$1,500
  > This prices the loss at 15%, the usual long-term rate. Their gain falls within the 0% band, so the loss saves nothing.

Their ordinary taxable income is \$50,000, and the \$20,000 long-term gain sits on top of it, between \$50,000 and \$70,000, well below the \$98,900 end of the 0% band. A \$10,000 long-term loss would net against that gain and reduce gain taxed at 0%, so it saves nothing. It would also reset the fund's basis lower if they bought it back. They would do better to keep the loss for a year when it offsets gain taxed at 15% or more, or to harvest gains instead: about \$28,900 more of long-term gain could be realized this year tax-free.

</MultipleChoice>

### Which Loss to Harvest {/* #which-loss-to-harvest */}

When a client holds more than one losing position, the holding period of each loss decides what it offsets, and so what it saves. Short-term losses net first against short-term gains, and long-term losses against long-term gains; only a net loss left in one group crosses over to the other (see [Netting Gains and Losses](../../reg/property-transactions/gains-and-losses.md#netting-gains-and-losses)). A short-term loss is therefore worth the ordinary rate as long as short-term gains remain to absorb it, while a long-term loss is worth only the capital gain rate as long as long-term gains remain.

> **Example:** A client in the 35% bracket pays 15% on long-term gains and is not subject to the NIIT. The client has realized a \$15,000 short-term gain and a \$40,000 long-term gain this year. Harvesting a \$15,000 long-term loss saves \$2,250 (15% × \$15,000), because it nets against the long-term gain. Harvesting a \$15,000 short-term loss instead saves \$5,250 (35% × \$15,000), because it nets against the short-term gain. If the client will sell only one losing position before year end, the short-term loss saves more.

<MultipleChoice id="MCQ-TCP-00084">

In 2026, Alex, a single filer whose MAGI exceeds \$200,000 by more than net investment income, has realized a \$10,000 short-term and a \$20,000 long-term capital gain. Alex's ordinary income is taxed at 32% and long-term gains at 15%, plus the 3.8% NIIT on both gains. Alex can sell Fund X, bought 8 months ago, or Fund Y, bought 3 years ago, each at a \$12,000 loss. How much 2026 federal income tax and NIIT would selling Fund X, and not buying it back, save?

- \$2,256
  > This is what selling Fund Y would save. A long-term loss nets against the long-term gain at 15% plus 3.8%, but Fund X's loss is short-term.
- \$3,580
  > This stops after the short-term gain. The \$2,000 net short-term loss left over offsets the long-term gain, saving another \$376.
- \$3,840
  > This prices the whole loss at 32% and leaves out the NIIT. Only \$10,000 of the loss offsets income taxed at 32%, and the NIIT applies to every dollar.
- [o] \$3,956
  > The short-term loss first offsets the \$10,000 short-term gain (35.8%, \$3,580), then \$2,000 of the long-term gain (18.8%, \$376).

Fund X's \$12,000 loss is short-term, so it nets first against the \$10,000 short-term gain, which would have been taxed at 32% plus 3.8% NIIT: a saving of \$3,580. The \$2,000 net short-term loss left over then offsets \$2,000 of the long-term gain, taxed at 15% plus 3.8%: another \$376. The total is \$3,956. Selling Fund Y instead would save only \$12,000 × 18.8% = \$2,256, because its long-term loss nets against the long-term gain first.

```drawing
id: FIG-TCP-00927
# The short-term loss reaches the gain with the higher tax
text: Bars to compare. Sell Fund X: saves $3,956: $3,580 ($10,000 of short-term gain, at 35.8%) and $376 ($2,000 at 18.8%). Sell Fund Y: saves $2,256: $2,256 ($12,000 of long-term gain, at 18.8%).
stack max=3956 Sell Fund X: saves $3,956
- green 3580 $3,580 ;; $10,000 of short-term gain, at 35.8%
- dark 376 $376 ;; $2,000 // at 18.8%
stack max=3956 Sell Fund Y: saves $2,256
- gray 2256 $2,256 ;; $12,000 of long-term gain, at 18.8%
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00085">

In December 2026, Peyton, who files as single, has realized a \$15,000 short-term capital gain and no long-term gains or losses. Peyton's ordinary income is taxed at 32% and long-term gains at 15%, and Peyton is not subject to the NIIT. Peyton's only losing position is Fund Y, bought three years ago, with a \$15,000 unrealized loss. How much federal income tax would Peyton save for 2026 by selling Fund Y and not buying it back?

- \$0
  > This assumes a long-term loss can offset only long-term gains. A net loss in one group crosses over to offset net gain in the other.
- \$960
  > This lets only \$3,000 of the loss cross over, at 32%. The \$3,000 limit applies to a net capital loss against ordinary income, not to netting between short-term and long-term.
- \$2,250
  > This prices the loss at the 15% long-term rate. With no long-term gains to absorb it, the loss offsets the short-term gain, which is taxed at 32%.
- [o] \$4,800
  > With no long-term gains, the \$15,000 net long-term loss offsets the \$15,000 short-term gain, which would have been taxed at 32%.

Losses net within their own group first, and only a net loss crosses over. Peyton has no long-term gains, so Fund Y's \$15,000 long-term loss is a net long-term loss, and it offsets the \$15,000 net short-term gain in full. That gain would have been taxed at Peyton's 32% ordinary rate, so the saving is 32% × \$15,000 = \$4,800. A long-term loss is worth only the capital gain rate when long-term gains remain to absorb it; with none, it is worth the ordinary rate.

</MultipleChoice>

### The Right Day to Sell a Loser {/* #the-right-day-to-sell-a-loser */}

A plan to harvest losses needs a date for each position, because the day of the sale can change what a loss is worth.

The first date to check is the end of the first year. The holding period starts on the day after the purchase, so shares bought on December 16, 2025, are still short-term if sold on December 16, 2026, and long-term from the next day on. With a gain, a client usually waits to cross that line. With a loss, a client who has short-term gains to offset should sell before it, while the loss still saves tax at the ordinary rate.

The second is 30 days from the last purchase, by the client, the client's spouse, or an IRA of either one. A wash sale does not always take away the whole loss: it disallows the loss on only as many shares as were bought inside the window. The disallowed part is added to the basis of the new shares, so it is postponed. If an IRA bought them, it is added to no basis at all and is lost for good. A client who finds a recent purchase can often save the whole loss by waiting until the purchase is more than 30 days old, and then buying no more for 30 days after the sale.

> **Example:** On December 7, 2026, Parker and Quinn, who file jointly, hold two stocks that are down. They pay 38.8% on short-term gains and 18.8% on long-term gains, NIIT included, and have realized plenty of both this year.
>
> - **Kodiak Corp.,** bought on December 16, 2025, is down \$10,000. Sold by December 16, the loss is short-term and saves 38.8% × \$10,000 = **\$3,880**. Sold any later, it is long-term and saves only 18.8%, or \$1,880.
> - **Koala Inc.,** 800 shares bought in 2022, is down \$20 a share, or \$16,000. Quinn bought 200 more shares on November 20. If they sell the 800 shares today, the \$4,000 loss on 200 of them is disallowed and added to the basis of Quinn's new shares, and they deduct \$12,000. If they wait until December 21, the 31st day after the purchase, they deduct all **\$16,000**.

```drawing
id: FIG-TCP-01152
# One loser has a last day, and the other a first day
text: A timeline of December 2026. The Kodiak Corp. loss is short-term through December 16. The Koala Inc. loss counts in full from December 21, when Quinn's purchase on November 20 is more than 30 days old.
timeline 7..31 pad=70
- 7 December 7
- 16 w=340 December 16 ;; Last short-term day
- 21 w=340 December 21 ;; Day 31
- 31 December 31
- span green 7..16 Sell Kodiak Corp.
- span green 21..31 Sell Koala Inc.
[phone]
timeline 7..31
- 7 December 7
- span green 7..16 Sell Kodiak Corp.
- 16 December 16 ;; Last short-term day
- 21 December 21 ;; Day 31
- span green 21..31 Sell Koala Inc.
- 31 December 31
```

### Gifts of Appreciated Shares to Family {/* #gifts-of-appreciated-shares-to-family */}

<Picture name="shares-to-grandmother" />

A client who pays 15% or 20% on long-term gains, plus the NIIT, can sometimes have a gain taxed at 0% instead by giving appreciated shares to an adult child or a parent in a lower bracket, who then sells them. A gift is not a sale, so the donor recognizes nothing. The recipient takes the donor's basis (carryover basis) and adds the donor's holding period, so shares the donor held more than a year produce a long-term gain even if the recipient sells them the next week. If the recipient's taxable income, including the gain, stays within the 0% band (\$49,450 for a single filer in 2026), the gain is tax-free.

Three limits apply. A gift above the annual exclusion (\$19,000 per recipient in 2026, or \$38,000 for a married couple who split gifts) requires a gift tax return and uses part of the donor's lifetime exemption. The kiddie tax taxes a child's unearned income above \$2,700 at the parent's rate, and it reaches children under 18, and children who are 18 or full-time students under 24 if their earned income does not exceed half their support (see [Tax on a Child's Unearned Income (Kiddie Tax)](./individual-compliance-and-tax-planning.md#tax-on-a-childs-unearned-income-kiddie-tax)). And the gift must be real: the shares and the proceeds belong to the recipient.

Shares that are down make a poor gift. The recipient's basis for a loss is the lower value on the day of the gift, so in most cases nobody ever deducts the decline that came before it (see [Giving Property With a Loss](../gift-taxation/gift-taxation.md#giving-property-with-a-loss)). Give the winners, and sell the losers.

> **Example:** Quincy and Reagan pay 15% on long-term gains plus the 3.8% NIIT. They give Grizzly Inc. shares worth \$19,000, with a \$7,000 basis and held for years, to their 30-year-old daughter, who is single and has \$25,000 of taxable income. She sells the shares, and her \$12,000 long-term gain brings her taxable income to \$37,000, inside the 0% band. Had Quincy and Reagan sold the shares themselves, the gain would have cost them 18.8% × \$12,000 = \$2,256.

<MultipleChoice id="MCQ-TCP-00086">

In 2026, Perry and Tatum, who pay 15% on long-term gains plus the 3.8% NIIT, give their son, age 27, Polar Inc. shares bought four years earlier for \$6,000, which he sells a month later for \$18,000. He is single, not a student, and otherwise has \$30,000 of taxable income, all from wages. For 2026, a single filer's long-term gains are taxed at 0% up to taxable income of \$49,450. How much federal income tax does he owe on the sale?

- [o] \$0
  > The son's \$12,000 gain is long-term because he adds his parents' holding period, and his taxable income of \$42,000 stays within the 0% band.
- \$1,440
  > This treats the gain as short-term, taxed at the son's 12% rate. A donee adds the donor's holding period, so the gain is long-term.
- \$1,800
  > This applies the usual 15% long-term rate. The son's taxable income, gain included, stays below \$49,450, so the gain is taxed at 0%.
- \$2,256
  > This is what the parents would have paid at 15% plus the NIIT. After the gift, the gain is taxed at the son's rates.

The son takes his parents' \$6,000 basis and their four-year holding period, so his \$12,000 gain is long-term. His ordinary taxable income of \$30,000 fills the brackets first, and the gain stacks on top of it, ending at \$42,000, below the \$49,450 end of the 0% band. The gain is taxed at 0%, and his MAGI is far below the \$200,000 NIIT threshold. At 27 and not a student, he is not subject to the kiddie tax.

</MultipleChoice>

### Material Participation and the NIIT {/* #material-participation-and-the-niit */}

<Picture name="hourjar" />

Income from a trade or business in which the client does not materially participate is passive, and passive business income is net investment income for the NIIT. The same income from a business in which the client materially participates is not, unless the business trades financial instruments or commodities. For a client above the NIIT threshold who owns part of an S corporation or partnership, material participation can be worth 3.8% of the business income.

Material participation is tested for the whole year, so hours worked in December count. The test most clients meet is more than 500 hours in the activity during the year; the others are in [Material Participation Tests](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md#material-participation-tests). A client who has worked 450 hours by late November can cross the line with a few weeks of real work in the business's operations, recorded in a log, calendar, or other records made at the time. Work done as an investor, such as reviewing financial statements without taking part in day-to-day management, does not count. The planning can run the other way, too: a client with passive losses from other activities may want a profitable activity to stay passive, so that its income absorbs those losses.

An S corporation shareholder's share of the corporation's income is not self-employment income, so for a shareholder, material participation removes the NIIT without adding self-employment tax.

<Picture name="silent-or-working-owner" />

> **Example:** Oakley owns 30% of Panda Industries, an S corporation, and expects a \$100,000 share of its income. Oakley files jointly, with MAGI of \$400,000 and \$20,000 of other investment income. If Oakley does not materially participate, net investment income is \$120,000 and the NIIT is 3.8% × \$120,000 = \$4,560. If Oakley does, the NIIT falls to 3.8% × \$20,000 = \$760.

```drawing
id: FIG-TCP-00020
# Working in the business saves Oakley $3,800
text: Oakley's net investment income in two cases. If Oakley does not materially participate, Panda's $100,000 counts beside $20,000 of other investment income, and the 3.8% tax is $4,560. If Oakley does, only the $20,000 counts, and the tax is $760.
stack max=120000 Oakley does not take part: $4,560 of tax
- green 100000 $100,000 ;; Share of Panda's income
- gray 20000 $20,000 ;; Other
stack max=120000 Oakley takes part: $760 of tax
- (hatch) 100000 $100,000 ;; No longer counts
- gray 20000 $20,000 ;; Other
```

<MultipleChoice id="MCQ-TCP-00087">

Nico and Marley file jointly with projected 2026 MAGI of \$320,000, including \$30,000 of dividends and Nico's \$110,000 share of the income of Cub Entertainment, an S corporation. Through November, Nico has worked 460 hours in its operations, fewer than its employees, and meets no other material participation test. How much 2026 NIIT would 60 more hours in December save?

- \$0
  > This assumes the NIIT depends only on MAGI over the threshold, which the hours do not change. The NIIT is based on the lesser of that excess or net investment income, and here net investment income is the smaller.
- \$1,140
  > This is the NIIT that remains on the \$30,000 of dividends after Nico materially participates, not the saving.
- [o] \$1,520
  > With 520 hours, Nico's share is nonpassive, so net investment income falls from \$140,000 to \$30,000 and the NIIT from \$2,660 to \$1,140.
- \$4,180
  > This takes 3.8% of the whole \$110,000. Before the extra hours, the NIIT is limited to 3.8% of the \$70,000 of MAGI over \$250,000.

Without the extra hours, Nico does not materially participate, so the \$110,000 is passive and net investment income is \$140,000. The NIIT is 3.8% of the lesser of \$140,000 or the \$70,000 of MAGI over \$250,000, which is \$2,660. With 520 hours, Nico materially participates for the whole year, net investment income falls to \$30,000, and the NIIT is 3.8% × \$30,000 = \$1,140. The extra hours save \$1,520; MAGI is unchanged, and the S corporation income does not become self-employment income.

```drawing
id: FIG-TCP-00928
# Sixty hours make the other amount the lesser one
text: A table. Net investment income, 460 hours: $140,000; 520 hours: $30,000. MAGI over $250,000, 460 hours: 70,000; 520 hours: 70,000. NIIT: 3.8% of the lesser, 460 hours: $2,660; 520 hours: $1,140.
table | 460 hours | 520 hours
- Net investment income | $140,000 | __$30,000__
- MAGI over $250,000 | __70,000__ | 70,000
- (total) NIIT: 3.8% of the lesser | $2,660 | $1,140
[phone]
table | 460 hours | 520 hours
- Investment income | $140,000 | __$30,000__
- MAGI over $250,000 | __70,000__ | 70,000
- (total) NIIT | $2,660 | $1,140
```

</MultipleChoice>

---

## Retirement and Health Accounts {/* #retirement-and-health-accounts */}

These are the most reliable year-end tools, but each has its own deadline:

| Move | Deadline for 2026 | Tax Effect |
|---|---|---|
| 401(k) or 403(b) deferral | Withheld from pay by December 31 | Excluded from taxable wages |
| Health or dependent care FSA election | Before the plan year starts | Excluded from wages and FICA |
| Traditional IRA contribution | April 15, 2027 | Deductible for AGI, if eligible |
| HSA contribution | April 15, 2027 | Deductible for AGI, or excluded from wages and FICA through payroll |
| SEP-IRA contribution | Due date of the return, including extensions | Deductible for AGI |
| Roth conversion | December 31, 2026 | Taxable this year; cannot be undone |

<Picture name="pay-stubs" />

An employee below the **401(k)** limit can often raise the deferral for the last paychecks of the year. Starting in 2026, though, an employee whose prior-year FICA wages from the employer exceeded \$150,000 must make catch-up contributions as Roth contributions, which do not reduce taxable income. A pretax deferral also lowers AGI, which can restore benefits that phase out:

> **Example:** Jamie (single) expects 2026 MAGI of \$165,000, including \$10,000 of qualified overtime premium. The overtime deduction is reduced by \$100 for each \$1,000 of MAGI over \$150,000: 15 × \$100 = \$1,500, leaving \$8,500. An additional \$10,000 pretax 401(k) contribution cuts MAGI to \$155,000 and the reduction to \$500, so the deduction rises to \$9,500. The contribution shelters \$11,000 of income in all.

A **health FSA** runs through payroll, so each dollar used saves income tax and FICA. For an employee in the 24% bracket with wages below the Social Security wage base, a fully used \$3,400 election (the 2026 limit; \$3,500 for 2027) saves 31.65%, or \$1,076. Once wages exceed the wage base (\$184,500 for 2026) even after the reduction, the Social Security saving disappears: a payroll reduction then saves only the 1.45% Medicare tax, plus the 0.9% Additional Medicare Tax if wages are over its threshold (\$200,000 for a single filer). Unspent amounts are forfeited unless the plan offers a grace period of up to two and a half months or a carryover (up to \$680 from 2026), so in December check the balance and spend it on eligible costs. An **HSA** contribution for 2026 can be made until April 15, 2027, by anyone who had HDHP coverage and no disqualifying coverage; a payroll contribution also escapes FICA. Employer contributions, including salary reductions through a cafeteria plan, count toward the same annual limit, so the room left at year end is the limit minus everything already contributed. Eligibility ends when Medicare begins, so the year before a client enrolls is the last full year to contribute, including the \$1,000 catch-up at 55 or older. The rules for both are in [Flexible Spending Accounts (FSAs) and Health Savings Accounts (HSAs)](./health-accounts-deductions-and-estimated-tax.md#flexible-spending-accounts-fsas-and-health-savings-accounts-hsas).

A **Roth conversion** belongs in a low-income year, such as the years between retirement and required minimum distributions. The converted amount is ordinary income, and a conversion can no longer be undone, so size it from a careful projection to fill a low bracket without crossing into the hidden rates above. IRA income is not investment income for the NIIT, but it raises MAGI, so it can still increase the NIIT, trim the senior deduction, or push dividends out of the 0% band. See [Roth IRA](../personal-financial-planning/personal-financial-planning.md#roth-ira).

<MultipleChoice id="MCQ-TCP-00088">

For all of 2027, Riley, age 57, has family coverage under a high-deductible health plan and no other health coverage. Riley's HSA has received \$2,500 from the employer and \$4,000 by salary reduction, and Riley's spouse has no HSA. For 2027, the HSA limit is \$4,500 for self-only coverage and \$9,000 for family coverage, plus \$1,000 at age 55 or older. What is the most Riley can still contribute?

- \$0
  > This uses the self-only limit, \$4,500 plus the \$1,000 catch-up, which the \$6,500 already contributed exceeds. Riley has family coverage.
- \$2,500
  > This leaves out the \$1,000 catch-up contribution, which Riley can make because Riley is 55 or older.
- [o] \$3,500
  > Riley's limit is \$9,000 + \$1,000 = \$10,000, and the employer's \$2,500 and Riley's \$4,000 of payroll contributions both count against it.
- \$6,000
  > This does not count the employer's \$2,500. Employer contributions, including those made through a cafeteria plan, count toward the same annual limit.

Riley's 2027 limit is the \$9,000 family limit plus the \$1,000 catch-up, or \$10,000. Contributions already made total \$6,500 (\$2,500 from the employer and \$4,000 by salary reduction), leaving \$3,500. Riley can contribute it directly until April 15, 2028, and deduct it for AGI. A contribution through payroll would also escape FICA, so if Riley's employer still allows it, a December payroll contribution saves a little more.

```drawing
id: FIG-TCP-00929
# The employer's money uses up part of the limit
text: Bars to compare. Riley's 2027 limit: $10,000: $9,000 (family coverage) and $1,000 (age 55 or older). What fills it: $2,500 (the employer), $4,000 (Riley's salary reduction) and $3,500 (still open).
stack max=10000 Riley's 2027 limit: $10,000
- gray 9000 $9,000 ;; Family coverage
- dark 1000 $1,000 ;; Age 55 // or older
stack max=10000 What fills it
- gray 2500 $2,500 ;; The employer
- gray 4000 $4,000 ;; Riley's salary reduction
- green 3500 $3,500 ;; Still open
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00089">

In 2026, Parker, a single filer in the 24% bracket, earns a \$195,000 salary and puts \$2,000 into the employer's health FSA by salary reduction. Social Security tax is 6.2% of wages up to \$184,500, Medicare tax is 1.45% of all wages, and the Additional Medicare Tax is 0.9% of a single filer's wages over \$200,000. How much 2026 federal income tax and employee payroll tax does the FSA save Parker?

- \$480
  > This counts only the income tax. A salary reduction for a health FSA also escapes the Medicare tax.
- [o] \$509
  > The \$2,000 saves 24% income tax and 1.45% Medicare tax. Parker's wages stay above the Social Security wage base and below the Additional Medicare Tax threshold.
- \$527
  > This adds the 0.9% Additional Medicare Tax. It applies only to a single filer's wages over \$200,000, and Parker earns \$195,000.
- \$633
  > This adds the 6.2% Social Security tax. Even after the reduction, Parker's wages of \$193,000 exceed the \$184,500 wage base, so Social Security tax is the same either way.

The FSA salary reduction is excluded from Parker's income and FICA wages. Income tax falls by 24% × \$2,000 = \$480 and Medicare tax by 1.45% × \$2,000 = \$29, a total of \$509, or 25.45%. Social Security tax does not change, because it stops at the \$184,500 wage base, which Parker exceeds with or without the reduction. Below the wage base, the same election would save 31.65%, or \$633.

</MultipleChoice>

### Required Minimum Distributions {/* #required-minimum-distributions */}

<Picture name="must-take-some-out" />

A traditional IRA owner must take required minimum distributions (RMDs) starting at the applicable age: 73 for people born from 1951 through 1959, and 75 for people born in 1960 or later (see [Traditional IRA](../personal-financial-planning/personal-financial-planning.md#traditional-ira)). Each year's RMD is the account balance at the end of the prior year divided by a life expectancy factor from the IRS tables, and it must be taken by December 31. The first RMD alone may wait until April 1 of the next year. Waiting has a cost, though: the second RMD is still due by December 31 of that year, so two distributions land in one year, where they can push the client into a higher bracket, trim the senior deduction, or make more Social Security benefits taxable. The second RMD is also a little larger, because it is figured on the account balance at the end of the first year, and a first RMD not yet taken is still in that balance. As with any income, the choice is made by projecting both years.

Missing an RMD is expensive. The excise tax is 25% of the amount that should have been distributed but was not, reduced to 10% if the client takes the missed amount and files Form 5329 within the correction window, which generally ends with the second year after the year of the shortfall (earlier if the IRS assesses the tax or mails a deficiency notice first). The IRS may also waive the tax for a reasonable error that is being corrected, if the client asks. An RMD cannot be rolled over or converted to a Roth IRA, and the first dollars distributed in a year count toward it, so a client planning a December Roth conversion must take the RMD first.

> **Example:** Lou was born in 1953, reached 73 in 2026, and has a \$20,000 RMD for 2026. Taking it by December 31, 2026, puts \$20,000 in 2026 and leaves a 2027 RMD of \$21,000. If Lou waits until March 2027, the \$20,000 is still in the IRA on December 31, 2026, and adds about \$784 (\$20,000 ÷ 25.5, the life expectancy factor at age 74) to the 2027 RMD, so about \$41,784 lands in 2027.

```drawing
id: FIG-TCP-00021
# Waiting puts both of Lou's distributions in 2027
text: Lou's required distributions in two cases. If Lou takes the first one in 2026, it is $20,000 in 2026 and $21,000 in 2027. If Lou waits until March 2027, there is none in 2026 and about $41,784 in 2027.
columns h=400 $
- (legend) gray The first one taken in 2026
- (legend) green The first one put off
- 2026 | 20000 | 0
- 2027 | 21000 | 41784
```

<MultipleChoice id="MCQ-TCP-00819">

Rory, a single filer born in 1953, will take only the RMDs from an IRA. The first, for 2026, is \$20,000. The 2027 RMD will be \$21,000 if Rory takes the first by December 31, 2026, or \$21,800 if Rory waits until March 2027. In both years, the first \$25,000 of RMDs would be taxed at 24% and any more at 32%. How much federal income tax would taking the first RMD in December 2026 rather than March 2027 save over the two years?

- \$1,280
  > This holds the 2027 RMD at \$21,000. Waiting leaves the \$20,000 in the IRA at the end of 2026, which raises the 2027 RMD to \$21,800, and the extra \$800 is taxed at 32%.
- \$1,344
  > This takes the 8-point rate difference on all \$16,800 that would spill over, as if the extra \$800 of 2027 RMD were also taxed in the December plan. It is not: if Rory takes the first RMD in December, that \$800 stays in the IRA.
- [o] \$1,536
  > Waiting would put \$41,800 in 2027, so \$16,800 would be taxed at 32%: \$11,376 of tax over the two years, against \$9,840 if Rory takes the first RMD in December.
- \$5,376
  > This is the 32% tax on the \$16,800 that would spill over in 2027. Taking the first RMD in December still costs 24% on it, so the saving is the difference between the two years' totals.

Taken in December, the RMDs add 24% × \$20,000 = \$4,800 in 2026 and 24% × \$21,000 = \$5,040 in 2027, a total of \$9,840. Delayed, both land in 2027, and the second is \$21,800 because the first was still in the IRA at the end of 2026: 24% × \$25,000 = \$6,000 plus 32% × \$16,800 = \$5,376, or \$11,376. Taking the first RMD in December saves \$11,376 - \$9,840 = \$1,536. Part of the saving is the 8-point rate difference on income that would otherwise spill into the 32% bracket, and part is the tax on the extra \$800 of RMD, which stays in the IRA if Rory takes the first RMD in December. The April 1 deadline for the first RMD is a choice, not a requirement, and here it costs money.

```drawing
id: FIG-TCP-00930
# Waiting pushes $16,800 into the 32% bracket
text: Bars to compare. If taken in December: RMD in 2026: $20,000 (24%). If taken in December: RMD in 2027: $21,000 (24%). If Rory waits: both RMDs in 2027, $41,800: $25,000 (24%) and $16,800 (32%).
stack max=41800 If taken in December: RMD in 2026
- gray 20000 $20,000 ;; 24%
stack max=41800 If taken in December: RMD in 2027
- gray 21000 $21,000 ;; 24%
stack max=41800 If Rory waits: both RMDs in 2027, $41,800
- gray 25000 $25,000 ;; 24%
- green 16800 $16,800 ;; __32%__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00091">

Leslie, age 76, had a 2026 RMD of \$30,000 from a traditional IRA but withdrew only \$18,000 by December 31, 2026. Leslie notices the error in March 2027, withdraws the missing \$12,000 at once, and files Form 5329 with the 2026 return. The IRS has sent no notice about the shortfall, and Leslie does not ask for a waiver. What excise tax does Leslie owe for the shortfall?

- \$0
  > The excise tax is reduced, not removed, when the shortfall is corrected in time. Only a waiver for reasonable error, which Leslie did not request, removes it.
- [o] \$1,200
  > The \$12,000 shortfall was corrected within the correction window, so the excise tax is 10% rather than 25%.
- \$3,000
  > This applies the full 25% rate. Because Leslie took the missed amount and reported the tax within the correction window, the rate falls to 10%.
- \$7,500
  > This applies 25% to the whole RMD. The tax applies only to the \$12,000 that was not distributed, and at 10% once corrected.

The excise tax for a missed RMD is 25% of the shortfall, here \$30,000 - \$18,000 = \$12,000. Leslie took the missing amount and filed Form 5329 long before the correction window closes (at the end of 2028, or earlier if the IRS assessed the tax or mailed a deficiency notice), so the rate is 10%: \$1,200. The \$12,000 withdrawn in March 2027 is taxable income for 2027, the year it is received.

```drawing
id: FIG-TCP-00931
# Fixing the mistake in time cuts the rate to 10%
text: A timeline. December 31, 2026: $12,000 short. March 2027: Leslie takes the $12,000. End of 2028: Latest the window can close. A period: Corrected here: 10%, or $1,200. A period: Later: 25%.
timeline -1..31
- 0 w=420 December 31, 2026 ;; $12,000 short
- 3 ^ w=420 March 2027 ;; Leslie takes the $12,000
- 24 w=420 End of 2028 ;; Latest the window can close
- span green 0..24 Corrected here: 10%, or $1,200
- span gray 24..31 Later: 25%
```

</MultipleChoice>

### The Order of December's IRA Moves {/* #the-order-of-decembers-ira-moves */}

A client past the RMD age may want to do three things with an IRA in the same December: take the RMD, give to charity, and move some of the account to a Roth IRA, which has no lifetime RMDs. Whether all three work depends on their order, because the first dollars that leave the IRA in a year count toward the RMD, and an RMD cannot be converted.

1. **The gift.** The trustee pays the charity directly, as a [qualified charitable distribution](./year-end-tax-planning.md#qualified-charitable-distributions) (QCD). Made while the RMD is still open, it counts toward the RMD and stays out of income. Made after the RMD has been taken in cash, it still stays out of income, but it lowers nothing that the client had to take.
2. **The rest of the RMD,** in cash.
3. **The conversion,** once the RMD is complete. It cannot be undone, so price it first, including what the added income does to phase-outs such as the senior deduction.

All three must be done by December 31. Only a new IRA contribution for the year can wait until the April due date of the return.

> **Example:** Emery, who is 75, has a \$20,000 RMD for 2026 and wants to give \$5,000 to an animal shelter and convert \$25,000. If Emery starts by asking for the conversion, the first \$20,000 is the RMD and has to come out to Emery, so only \$5,000 reaches the Roth IRA. In the right order, the trustee sends \$5,000 to the shelter, pays Emery the other \$15,000, and converts the whole \$25,000. Emery's income from the IRA is \$40,000, because the \$5,000 gift is excluded.

```drawing
id: FIG-TCP-01153
# The gift and the cash clear the way for the conversion
text: Emery's IRA in the right order. First, $5,000 goes straight to the shelter. Second, $15,000 is paid to Emery in cash, which completes the $20,000 required distribution. Third, $25,000 is converted to a Roth IRA.
stack max=45000 What leaves the IRA: $45,000
- green 5000 $5,000 ;; 1. The gift
- gray 15000 $15,000 ;; 2. Cash, which // completes the RMD
- green 25000 $25,000 ;; 3. To the Roth IRA
```

### Converting Nondeductible IRA Contributions {/* #converting-nondeductible-ira-contributions */}

<Picture name="back-door-to-garden" />

A client whose income is too high for a Roth IRA contribution, or for a deductible traditional IRA contribution, can still make a nondeductible traditional IRA contribution and convert it to a Roth IRA, a move often called a backdoor Roth. The contribution creates basis, which is not taxed again when converted. The conversion is taxed under the IRA pro rata (aggregation) rule, though: all of the client's traditional, SEP, and SIMPLE IRAs are treated as one account, so every dollar converted carries the same share of basis. That share is the basis divided by the total of all those IRAs' balances at December 31 of the conversion year, plus the year's distributions and conversions. A client with a large pretax IRA balance pays tax on most of the conversion, and the unused basis carries forward on Form 8606.

Because the test is measured at year end and counts only the client's own IRAs, it leaves out balances in a 401(k) or other employer plan, Roth IRAs, and a spouse's IRAs. A client whose employer's plan accepts roll-ins can therefore move pretax IRA money into the 401(k) by December 31. Only pretax dollars can go into the plan, so the basis stays behind, and the conversion becomes nontaxable.

> **Example:** In March 2026, Brett contributes \$7,000 to a traditional IRA, deducts none of it, and converts it to a Roth IRA a week later. On December 31, 2026, Brett's rollover IRA, which holds only pretax money from a former employer's plan, is worth \$63,000. The basis share is \$7,000 ÷ (\$63,000 + \$7,000) = 10%, so \$700 of the conversion is nontaxable, \$6,300 is taxable, and \$6,300 of basis carries forward. Had Brett rolled the \$63,000 into a current employer's 401(k) by December 31, the whole conversion would have been nontaxable.

```drawing
id: FIG-TCP-00022
# An old IRA makes 90% of Brett's conversion taxable
text: Brett's $7,000 conversion in two cases. With $63,000 still in the old IRA on December 31, only 10% of the conversion, $700, is not taxed, and $6,300 is taxable. If the $63,000 has gone into the employer's 401(k) by then, none of the $7,000 is taxed.
stack max=7000 The old $63,000 IRA is still open
- dark 6300 $6,300 ;; Taxable
- green 700 $700 ;; Not taxed
stack max=7000 It has moved into a 401(k)
- green 7000 $7,000 ;; Not taxed
```

<MultipleChoice id="MCQ-TCP-00092">

In February 2026, Cameron makes a \$7,000 nondeductible contribution to a traditional IRA and converts it to a Roth IRA the next week, before it earns anything. Cameron has no other basis in any IRA. On December 31, 2026, Cameron has a SEP-IRA worth \$63,000 and a 401(k) worth \$70,000, and Cameron's spouse has a traditional IRA worth \$50,000. How much of the conversion is taxable for 2026?

- \$0
  > This treats the converted IRA as a separate account. The SEP-IRA is aggregated with Cameron's traditional IRAs under the pro rata rule.
- [o] \$6,300
  > The basis share is \$7,000 ÷ (\$63,000 + \$7,000) = 10%, so 90% of the \$7,000 conversion is taxable.
- \$6,650
  > This adds the 401(k) to the pro rata calculation. Balances in employer plans are not part of it.
- \$7,000
  > This ignores the \$7,000 of basis. A nondeductible contribution is not taxed again when converted; only the pro rata rule limits how much of it each conversion recovers.

The pro rata rule treats all of Cameron's traditional, SEP, and SIMPLE IRAs as one account. The \$7,000 of basis is divided by the December 31 balance of those IRAs (\$63,000, the SEP-IRA) plus the \$7,000 converted during the year, so 10% of the conversion, \$700, is nontaxable and \$6,300 is taxable. The 401(k) and the spouse's IRA are not counted, and the \$6,300 of unused basis carries forward.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00093">

Sterling's only IRA is a \$93,000 rollover IRA, all pretax, and Sterling's 401(k) plan accepts rollovers. In December 2026, Sterling will make a \$7,000 nondeductible traditional IRA contribution and convert it to a Roth IRA before it earns anything. Which of the following steps, completed by December 31, 2026, would make the conversion nontaxable?

- Moving the rollover IRA to a different IRA trustee
  > All of Sterling's traditional IRAs are treated as one account wherever they are held, so the \$93,000 still counts in the pro rata calculation.
- Converting the rollover IRA to a Roth IRA as well
  > Every converted dollar would carry the same 7% share of basis, so \$6,510 of the \$7,000 would still be taxable, along with most of the \$93,000.
- Rolling the rollover IRA into a SEP-IRA
  > A SEP-IRA is aggregated with traditional IRAs under the pro rata rule, so the \$93,000 would still count.
- [o] Rolling the rollover IRA into the 401(k) plan
  > Employer plan balances are left out of the pro rata calculation, and only pretax money can be rolled into the plan, so the \$7,000 of basis covers the whole conversion.

The pro rata rule divides basis by the year-end balance of all of Sterling's traditional, SEP, and SIMPLE IRAs plus the year's distributions and conversions. With the rollover IRA in place, only \$7,000 ÷ \$100,000 = 7% of the conversion would be nontaxable. Rolling the \$93,000 of pretax money into the 401(k) by December 31 leaves no IRA balance at year end, and the rollover itself is treated as coming from pretax money, so the whole \$7,000 conversion is nontaxable.

</MultipleChoice>

---

## Paying Enough During the Year {/* #paying-enough-during-the-year */}

<Picture name="four-envelopes" />

To avoid the underpayment penalty, a client must pay through withholding and estimates the **lesser of** 90% of this year's tax or 100% of last year's tax (110% if last year's AGI exceeded \$150,000), in four equal installments. The rules are in [Estimated Tax Payments](./health-accounts-deductions-and-estimated-tax.md#estimated-tax-payments) and [Estimated Tax and the Underpayment Penalty](../../reg/taxation-of-individuals/other-individual-taxes.md#estimated-tax-and-the-underpayment-penalty).

Three points matter at year end. A planning move that cuts this year's tax also cuts the 90% figure, but that figure is only as good as the projection, while last year's tax is known. Withholding is treated as paid evenly through the year, so extra withholding from December paychecks cures shortfalls in earlier installments; a large January 15 estimate does not, because the penalty is figured installment by installment. And a client whose income arrived late in the year can use the **annualized income installment method** on Form 2210. The tax for these tests includes self-employment tax, the Additional Medicare Tax, and the NIIT.

<MultipleChoice id="MCQ-TCP-00094">

On December 1, 2026, Avery projects 2026 total tax of \$70,000. Avery's 2025 tax was \$48,000 on AGI of \$140,000. Avery's 2026 federal withholding will total \$36,000 if nothing changes, and Avery has made no estimated payments. What is the least amount of additional withholding from Avery's December paychecks that avoids an underpayment penalty on all four 2026 installments?

- [o] \$12,000
  > The required annual payment is the lesser of \$63,000 (90% of \$70,000) or \$48,000 (100% of the 2025 tax), so Avery needs \$48,000 - \$36,000. Withholding counts as paid evenly through the year, so it covers all four installments.
- \$16,800
  > This uses 110% of the 2025 tax. The 110% rule applies only when prior-year AGI exceeded \$150,000, and Avery's was \$140,000.
- \$27,000
  > This aims for 90% of the 2026 tax, \$63,000. The required payment is the lesser of that amount and 100% of the 2025 tax.
- \$34,000
  > This withholds the full 2026 tax. The safe harbors require less, and Avery can pay the rest with the return without a penalty.

The required annual payment is the lesser of 90% of the current year's tax (\$63,000) or 100% of the prior year's tax (\$48,000), because Avery's 2025 AGI did not exceed \$150,000. Avery's withholding falls \$12,000 short. Extra withholding in December is treated as paid evenly through the year, so it brings each installment to \$12,000 and cures the earlier shortfalls. A \$12,000 estimated payment on January 15 would leave the first three installments underpaid until then, and the penalty would run on them in the meantime. Avery still owes \$22,000 with the return.

```drawing
id: FIG-TCP-00932
# December withholding counts for the whole year
text: Columns. April 15: $12,000 (Extra withholding of $12,000 in December), $9,000 (An estimate of $12,000 in January). June 15: $12,000 (Extra withholding of $12,000 in December), $9,000 (An estimate of $12,000 in January). September 15: $12,000 (Extra withholding of $12,000 in December), $9,000 (An estimate of $12,000 in January). January 15: $12,000 (Extra withholding of $12,000 in December), $21,000 (An estimate of $12,000 in January). Each installment has to be $12,000.
columns h=360 $
- (legend) green Extra withholding of $12,000 in December
- (legend) gray An estimate of $12,000 in January
- April 15 | 12000 | 9000
- June 15 | 12000 | 9000
- September 15 | 12000 | 9000
- January 15 | 12000 | 21000
small Each installment has to be $12,000.
[phone]
table Installment | Withheld | Estimate
- April 15 | $12,000 | __=yellow $9,000__
- June 15 | 12,000 | __=yellow 9,000__
- September 15 | 12,000 | __=yellow 9,000__
- January 15 | 12,000 | 21,000
- (total) Paid | $48,000 | $48,000
small Each installment has to be $12,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00095">

Reese, a sole proprietor who files as single, projects 2026 regular income tax of \$36,000, self-employment tax of \$14,000, and net investment income tax of \$1,000, with no credits. Reese's 2025 total tax was \$43,000 on AGI of \$210,000. Reese has no withholding. What is Reese's required annual payment of estimated tax for 2026?

- \$32,400
  > This takes 90% of the regular income tax alone. The tax for the safe harbors also includes self-employment tax and the NIIT.
- \$43,000
  > This uses 100% of the 2025 tax. Reese's 2025 AGI exceeded \$150,000, so the prior-year test is 110%, or \$47,300.
- \$45,000
  > This leaves out the NIIT. The \$1,000 of net investment income tax is part of the tax the 90% test measures.
- [o] \$45,900
  > The required payment is the lesser of 90% of the 2026 tax of \$51,000, or \$45,900, and 110% of the 2025 tax, or \$47,300.

Reese's 2026 tax for the estimated tax rules is \$36,000 + \$14,000 + \$1,000 = \$51,000, and 90% of it is \$45,900. Because Reese's 2025 AGI exceeded \$150,000, the prior-year safe harbor is 110% × \$43,000 = \$47,300. The required annual payment is the lesser, \$45,900, or \$11,475 per installment. Leaving self-employment tax out of the 90% test is a common error that would understate every installment.

</MultipleChoice>

---

## Case: Planning for the Bruins {/* #case-planning-for-the-bruins */}

<Picture name="couple-at-the-advisers" />

On December 3, 2026, Honeycomb & Hollow LLP, the Bruins' CPA firm, reviews Drew and Kelly Bruin's 2026 projection. The case uses published 2026 inflation-adjusted amounts as changed by OBBBA, and published 2027 amounts, because some options move income into 2027. A script computed every amount.

### The Facts {/* #the-facts */}

Drew, 64, retires from Polar Inc. on December 31, 2026, and turns 65 and enrolls in Medicare in 2027. Kelly, 58, owns Den Cabinetry, a cash-method sole proprietorship that designs and installs cabinets (not a specified service business). They file jointly and have no dependents.

| Item | 2026 | 2027 |
|---|---:|---:|
| Drew's taxable wages | \$129,500 | \$0 |
| Drew's Polar Inc. pension | \$0 | \$40,000 |
| Den Cabinetry net profit | \$100,000 | \$100,000 |
| Interest | \$4,000 | \$4,000 |
| Qualified dividends | \$8,000 | \$8,000 |
| Long-term capital gains | \$35,000 | \$0 |
| State and local taxes paid | \$20,000 | \$15,000 |
| Mortgage interest | \$9,000 | \$8,500 |
| Cash gifts to public charities | \$12,000 | \$12,000 |

<Picture name="w2" />

Drew's \$160,000 salary is reduced by \$24,500 of pretax 401(k) deferrals and \$6,000 of payroll HSA contributions. His Medicare wages (\$154,000) plus Kelly's self-employment earnings (\$92,350) total \$246,350, under the \$250,000 threshold for the Additional Medicare Tax. Den Cabinetry's profit is \$64,000 through November 30, plus \$40,000 Kelly expects to collect for kitchens finished in November and December (not yet invoiced), less \$4,000 of December expenses. The gains are \$30,000 from a June sale plus \$5,000 of distributions the Bruins' funds estimated in November, a judgment item.

The Bruins also own Grizzly Inc. shares worth \$24,000 (basis \$6,000, held nine years) and a bond fund worth \$60,000 (basis \$80,000, held three years). Their 2025 tax was \$38,000 on AGI of \$231,000. Drew's 2026 federal withholding will total \$20,000, and Kelly paid estimates of \$5,000 each in April, June, and September.

<MultipleChoice id="MCQ-TCP-00096">

In 2026, Sasha earns a \$120,000 salary. Through payroll, Sasha defers \$20,000 into a traditional 401(k) and, through the employer's cafeteria plan, contributes \$4,000 to an HSA and \$2,000 to a limited-purpose health FSA. Sasha has no other compensation. What are Sasha's 2026 Medicare wages?

- \$94,000
  > This subtracts the 401(k) deferral too, which gives the wages subject to income tax. Pretax 401(k) deferrals are still subject to FICA.
- \$100,000
  > This subtracts only the 401(k) deferral, reversing the rule. The HSA and FSA contributions through the cafeteria plan escape FICA, and the 401(k) deferral does not.
- [o] \$114,000
  > The cafeteria plan contributions to the HSA and health FSA are excluded from FICA wages, but the 401(k) deferral is not, so Medicare wages are \$120,000 - \$4,000 - \$2,000.
- \$120,000
  > This excludes nothing. Salary reductions for an HSA or a health FSA through a cafeteria plan are not subject to FICA.

A pretax 401(k) deferral reduces wages for income tax but not for Social Security and Medicare tax. HSA and health FSA contributions made by salary reduction through a cafeteria plan escape both. Sasha's Medicare wages are \$120,000 - \$4,000 - \$2,000 = \$114,000, and wages for income tax are \$114,000 - \$20,000 = \$94,000.

```drawing
id: FIG-TCP-00933
# The 401(k) deferral escapes only the income tax
text: A table. Salary, Income tax: $120,000; Medicare tax: $120,000. 401(k) deferral, Income tax: (20,000); Medicare tax: 0. HSA, Income tax: (4,000); Medicare tax: (4,000). Health FSA, Income tax: (2,000); Medicare tax: (2,000). Taxable wages, Income tax: $94,000; Medicare tax: $114,000.
table Sasha's wages for | Income tax | Medicare tax
- Salary | $120,000 | $120,000
- 401(k) deferral | (20,000) | __0__
- HSA | (4,000) | (4,000)
- Health FSA | (2,000) | (2,000)
- (total) Taxable wages | $94,000 | $114,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00097">

In 2026, Lane and Sutton file jointly. Lane's Medicare wages are \$210,000, and Sutton, a sole proprietor, has \$60,000 of net earnings from self-employment (after the 92.35% adjustment). They have no other wages or self-employment income. The Additional Medicare Tax is 0.9% of combined wages and self-employment income over \$250,000 on a joint return. What is their Additional Medicare Tax for 2026?

- \$0
  > This tests each spouse separately against the threshold. On a joint return, the spouses' wages and self-employment income are combined.
- \$90
  > This is the amount Lane's employer must withhold, 0.9% of wages over \$200,000. Withholding is not the liability, which depends on the couple's combined income.
- [o] \$180
  > Their combined \$270,000 exceeds the \$250,000 joint threshold by \$20,000, and 0.9% × \$20,000 is \$180.
- \$630
  > This uses the \$200,000 threshold for a single filer. On a joint return, the threshold is \$250,000.

The joint threshold applies to the couple's combined Medicare wages and self-employment income. Lane's \$210,000 of wages is under \$250,000, so the threshold for Sutton's self-employment income falls to \$250,000 - \$210,000 = \$40,000, and the \$20,000 above it is taxed at 0.9%, or \$180. Lane's employer withholds \$90 on the wages over \$200,000, and the rest is paid with the return or through estimates.

```drawing
id: FIG-TCP-00934
# Lane's wages use up most of the couple's threshold
text: A bar. Together: $270,000: $210,000 (Lane's wages), $40,000 (Sutton, up to $250,000) and $20,000 (taxed at 0.9%).
stack max=270000 Together: $270,000
- gray 210000 $210,000 ;; Lane's wages
- dark 40000 $40,000 ;; Sutton, up to // $250,000
- green 20000 $20,000 ;; Taxed // at 0.9%
```

</MultipleChoice>

### The Baseline Projection {/* #the-baseline-projection */}

| Line | 2026 | 2027 |
|---|---:|---:|
| Wages and pension | \$129,500 | \$40,000 |
| Business profit | \$100,000 | \$100,000 |
| Interest, dividends, and capital gains | \$47,000 | \$12,000 |
| Deductible part of self-employment tax | (\$7,065) | (\$7,065) |
| **AGI** | **\$269,435** | **\$144,935** |
| Itemized or standard deduction | (\$39,653) | (\$34,900) |
| Non-itemizer charitable deduction | \$0 | (\$2,000) |
| Senior deduction | \$0 | (\$6,000) |
| QBI deduction | (\$18,587) | (\$18,587) |
| **Taxable income** | **\$211,195** | **\$83,448** |
| Regular income tax | \$32,877 | \$8,542 |
| Self-employment tax | \$14,130 | \$14,130 |
| NIIT | \$739 | \$0 |
| **Total federal tax** | **\$47,745** | **\$22,671** |

In 2026 the Bruins itemize \$39,653: \$20,000 of state and local taxes (under the \$40,400 cap), \$9,000 of mortgage interest, and \$12,000 of gifts less the 0.5% floor of \$1,347. In 2027 itemized deductions would be only \$34,775, so they take the \$34,900 standard deduction (\$33,200 plus \$1,700 because Drew is 65), the \$2,000 non-itemizer deduction, and Drew's \$6,000 senior deduction. The QBI deduction is 20% of the profit less the deductible part of self-employment tax. Neither year has AMT.

<MultipleChoice id="MCQ-TCP-00098">

In 2027, Pat, age 66, and Chris, age 63, file jointly with AGI and MAGI of \$140,000. They pay \$15,000 of state and local taxes and \$9,000 of mortgage interest, give \$12,000 in cash to their church, and have no tips, overtime, car loan interest, or business income. The joint standard deduction is \$33,200, plus \$1,700 for each spouse age 65 or older. What is the most they can deduct from AGI for 2027?

- \$36,900
  > This leaves out Pat's \$6,000 senior deduction, which is allowed whether or not the couple itemizes. Their MAGI is below the \$150,000 point where it starts to shrink.
- \$40,900
  > This leaves out the \$2,000 non-itemizer deduction. A couple who takes the standard deduction can also deduct up to \$2,000 of cash gifts to public charities.
- \$41,300
  > This itemizes because \$35,300 beats the \$34,900 standard deduction. Itemizing gives up the \$2,000 non-itemizer deduction, so the standard deduction wins.
- [o] \$42,900
  > The standard deduction of \$34,900, the \$2,000 non-itemizer charitable deduction, and Pat's \$6,000 senior deduction total \$42,900.

Itemized deductions would be \$15,000 + \$9,000 + (\$12,000 - 0.5% × \$140,000) = \$35,300. The standard deduction is \$33,200 + \$1,700 for Pat = \$34,900, and a couple who does not itemize also deducts up to \$2,000 of cash given to public charities, for \$36,900. Pat's \$6,000 senior deduction applies either way, so the comparison is \$35,300 against \$36,900, and the couple should not itemize. Total deductions are \$36,900 + \$6,000 = \$42,900. Chris, at 63, gets neither the additional standard deduction nor a senior deduction.

```drawing
id: FIG-TCP-00935
# The gift counts a little even without itemizing
text: A table. Taxes and mortgage interest, Itemize: $24,000. Gifts over the 0.5% floor, Itemize: 11,300. Standard deduction, with Pat's extra, Do not itemize: $34,900. Cash gifts, up to $2,000, Do not itemize: 2,000. Pat's senior deduction, Itemize: 6,000; Do not itemize: 6,000. Total, Itemize: $41,300; Do not itemize: $42,900.
table | Itemize | Do not itemize
- Taxes and mortgage interest | $24,000 |
- Gifts over the 0.5% floor | 11,300 |
- Standard deduction, with Pat's extra | | $34,900
- Cash gifts, up to $2,000 | | __2,000__
- Pat's senior deduction | 6,000 | 6,000
- (total) Total | $41,300 | $42,900
[phone]
table | Itemize | Do not
- Taxes, interest | $24,000 |
- Gifts over the floor | 11,300 |
- Standard | | $34,900
- Cash gifts | | __2,000__
- Senior | 6,000 | 6,000
- (total) Total | $41,300 | $42,900
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00099">

In 2026, Remy, a sole proprietor whose bakery is not a specified service business, has net profit of \$70,000 and self-employment tax of \$9,891. Remy files jointly with Quinn, whose wages are \$50,000. Their taxable income is below the threshold at which the QBI wage and property limits begin, and 20% of their taxable income is more than 20% of their QBI. Remy makes no retirement contributions and pays no health insurance premiums. What is their 2026 QBI deduction?

- \$12,022
  > This subtracts all of the self-employment tax from the profit. Only the deductible half, \$4,946, reduces qualified business income.
- [o] \$13,011
  > QBI is the \$70,000 profit less the \$4,946 deductible part of self-employment tax, \$65,054, and the deduction is 20% of that, rounded to the dollar.
- \$14,000
  > This takes 20% of the profit without subtracting the deductible part of self-employment tax, which reduces QBI.
- \$23,011
  > This counts Quinn's wages as qualified business income. Wages earned as an employee are never QBI.

Below the threshold, the QBI deduction is 20% of qualified business income, limited by 20% of taxable income, which does not bind here. A sole proprietor's QBI is the business profit less deductions attributable to the business, including the deductible half of self-employment tax: \$70,000 - \$4,946 (half of \$9,891, rounded) = \$65,054. The deduction is 20% × \$65,054 = \$13,011 (rounded to the dollar).

</MultipleChoice>

### Where the Next Dollar Lands {/* #where-the-next-dollar-lands */}

<Picture name="tax-return" />

In 2026, each extra \$1,000 of Kelly's profit adds about \$200 of income tax and NIIT. The bracket is 22%, but the QBI deduction and the deductible half of self-employment tax shrink the taxable part, and because the Bruins' MAGI exceeds \$250,000 by only \$19,435, less than their \$47,000 of investment income, any added income raises the NIIT. In 2027, the same \$1,000 adds only \$89, at 12%. Self-employment tax adds \$141 in either year, because Kelly stays below the Social Security wage base (\$184,500 for 2026, \$192,300 for 2027), so timing does not change it. That would not hold for a client whose earnings cross the wage base in only one of the years: above the base, net earnings bear only the 2.9% Medicare part, so moving them into a year below the base adds the 12.4% Social Security tax.

Deferral can capture that gap, but only while the income stays in 2027's cheap territory: taxable income of \$83,448 sits below the end of the 12% bracket (\$104,050) and of the 0% capital gain band (\$102,100), and MAGI is below the \$150,000 point where Drew's senior deduction starts to shrink.

<MultipleChoice id="MCQ-TCP-00100">

In 2026, Dana and Jordan file jointly with MAGI of \$262,000: \$30,000 of interest and dividends, Dana's wages, and the profit of a sole proprietorship where Jordan works full time. The net investment income tax is 3.8% of the lesser of net investment income or MAGI above \$250,000. By how much would delaying \$20,000 of Jordan's invoices until January 2027 reduce their 2026 net investment income tax?

- \$0
  > Jordan's business profit is not investment income, but the NIIT base is the lesser of investment income or MAGI over the threshold. Lowering MAGI lowers the NIIT here.
- [o] \$456
  > Before the deferral, MAGI exceeds \$250,000 by \$12,000, less than the \$30,000 of investment income, so the NIIT is 3.8% × \$12,000. Deferring \$20,000 drops MAGI below \$250,000, and the NIIT falls to zero.
- \$760
  > This takes 3.8% of the \$20,000 deferred. Only the \$12,000 by which MAGI exceeds the threshold was being taxed, so that is all the deferral can save.
- \$1,140
  > This is 3.8% of the \$30,000 of investment income. The NIIT applies to the smaller of investment income or MAGI over the threshold, which was \$12,000.

The NIIT is 3.8% of the lesser of net investment income (\$30,000) or MAGI above \$250,000 (\$12,000), so it is \$456 before the deferral. Deferring \$20,000 of business income cuts MAGI to \$242,000, below the threshold, and the NIIT disappears. When MAGI above the threshold is the smaller amount, anything that lowers MAGI lowers the NIIT, even income that is not investment income. The deferral also moves the income tax and self-employment tax on the \$20,000 into 2027.

```drawing
id: FIG-TCP-00936
# Less MAGI ends this tax, with the same investment income
text: Bars to compare. Net investment income: $30,000: $30,000. MAGI over $250,000: $12,000: $12,000 (the lesser: taxed at 3.8%). MAGI over $250,000 once the invoices wait: $0: Nothing left to tax.
stack max=30000 Net investment income: $30,000
- gray 30000 $30,000
stack max=30000 MAGI over $250,000: $12,000
- green 12000 $12,000 ;; The lesser: taxed at 3.8%
stack max=30000 MAGI over $250,000 once the invoices wait: $0
- (hatch) 12000 Nothing left to tax
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00101">

Rowan, a cash-method sole proprietor who files jointly, projects net earnings from self-employment of \$240,000 for 2026 and \$80,000 for 2027. Self-employment tax is 12.4% of net earnings up to the Social Security wage base (\$184,500 for 2026 and \$192,300 for 2027) plus 2.9% of all net earnings, and Rowan owes no Additional Medicare Tax. By how much would moving \$20,000 of net earnings into 2027 by billing in January increase Rowan's total self-employment tax for the two years?

- \$0
  > This assumes self-employment tax only moves between years. That is true when earnings stay below the wage base in both years, but Rowan's 2026 earnings are above it.
- \$1,240
  > This uses 6.2%, the employee's share of Social Security tax. Self-employment tax includes both halves, 12.4%.
- [o] \$2,480
  > In 2026 the \$20,000 bears only the 2.9% Medicare part (\$580); in 2027 it bears the full 15.3% (\$3,060). The difference is 12.4% × \$20,000.
- \$3,060
  > This counts the 2027 tax on the \$20,000 but not the \$580 of Medicare tax the move saves in 2026.

In 2026, Rowan's net earnings exceed the \$184,500 wage base even after the move, so the \$20,000 would bear only the 2.9% Medicare tax, \$580. In 2027, Rowan's earnings of \$100,000 stay below the wage base, so the same \$20,000 bears 12.4% plus 2.9%, \$3,060. The move raises self-employment tax by \$2,480. It may still pay if the income tax saved is larger, but the comparison must include the self-employment tax.

```drawing
id: FIG-TCP-00937
# The $20,000 leaves a 2.9% layer for a 15.3% one
text: Bars to compare. 2026: $240,000, and the wage base is $184,500: $184,500 (15.3%), $35,500 (2.9%) and $20,000 (saves $580). 2027: $80,000, and the wage base is $192,300: $80,000 (15.3%) and $20,000 (costs $3,060).
stack max=240000 2026: $240,000, and the wage base is $184,500
- gray 184500 $184,500 ;; 15.3%
- dark 35500 $35,500 ;; 2.9%
- (hatch) 20000 $20,000 ;; Saves // $580
stack max=240000 2027: $80,000, and the wage base is $192,300
- gray 80000 $80,000 ;; 15.3%
- green 20000 $20,000 ;; Costs // $3,060
```

</MultipleChoice>

### Comparing the Options {/* #comparing-the-options */}

<Picture name="three-folders" />

The team tested three options:

- **A, a donor-advised fund.** In December, the Bruins give their \$24,000 of Grizzly Inc. shares to a DAF instead of giving \$12,000 of cash in each of 2026 and 2027. The fund grants \$12,000 to their charities now and \$12,000 in 2027.
- **B, defer and harvest.** Kelly sends the \$40,000 of invoices on January 2, 2027. The Bruins sell the bond fund for a \$20,000 long-term loss and buy a different bond fund.
- **C, both.**

Tax below is regular tax, self-employment tax, and NIIT; the last row is the plan the team recommended.

| Option | 2026 Tax | 2027 Tax | Two-Year Tax | Saving |
|---|---:|---:|---:|---:|
| Baseline | \$47,745 | \$22,671 | \$70,416 | \$0 |
| A: Donor-advised fund | \$45,105 | \$22,911 | \$68,016 | \$2,400 |
| B: Defer \$40,000 and harvest | \$31,749 | \$33,629 | \$65,378 | \$5,038 |
| C: A and B | \$29,109 | \$34,069 | \$63,178 | \$7,238 |
| Recommended: A, harvest, defer \$20,000 | \$35,227 | \$27,619 | \$62,846 | \$7,570 |

**Option A** adds \$12,000 of 2026 deductions, saving \$2,640 at 22%, and costs \$240 in 2027, when the Bruins make no cash gifts and lose the \$2,000 non-itemizer deduction. (Keeping \$2,000 of 2027 giving out of the fund would recover the \$240 but cost \$440 in 2026.) It costs no cash: the Bruins give shares they own and keep the \$24,000 they would have given, which can buy Grizzly Inc. back at a \$24,000 basis. If they had planned to sell the shares this year, the gift also avoids \$3,404 of tax on the gain, not counted in the table. The risks: the gift is irrevocable, 2027's giving is committed a year early, and the fund charges fees.

**Option B** saves \$5,038. The harvest alone saves \$3,760, mostly 15% of \$20,000 plus the whole \$739 of NIIT, and the deferral alone saves \$2,016, but the two overlap: the deferral by itself drops 2026 MAGI below \$250,000 (to \$232,261), which already removes the NIIT. The cost is timing: \$40,000 of receipts arrive in January, and the \$5,652 of self-employment tax on them moves to 2027 rather than disappearing. The risks: a customer may pay late or not at all, Kelly cannot accept payment in December without being taxed on it, buying the same bond fund back within 30 days would disallow the loss, and the replacement fund starts with a \$20,000 lower basis.

**Option C** saves \$7,238, again a little less than A plus B.

```drawing
id: FIG-TCP-00023
# Deferring half saves more than deferring all
text: What each plan saves the Bruins over two years. The donor-advised fund alone saves $2,400. Deferring $40,000 and harvesting the loss saves $5,038. Doing both saves $7,238. Doing both but deferring only $20,000 saves the most, $7,570.
columns h=400 $
- gray The fund // alone | 2400
- gray Defer $40,000 // and harvest | 5038
- gray Both | 7238
- green Both, but defer // only $20,000 | 7570
[phone]
stack max=7570 The fund alone
- gray 2400 $2,400
stack max=7570 Defer $40,000 and harvest
- gray 5038 $5,038
stack max=7570 Both
- gray 7238 $7,238
stack max=7570 Both, but defer only $20,000
- green 7570 $7,570
```

<MultipleChoice id="MCQ-TCP-00102">

Ellis and Kerry file jointly with projected 2026 MAGI of \$265,000, including \$30,000 of long-term capital gains and \$10,000 of interest, their only investment income. Their ordinary income is taxed at 22% and long-term gains at 15%, and the NIIT is 3.8% of the lesser of net investment income or MAGI above \$250,000. How much 2026 federal income tax and NIIT would they save by harvesting a \$20,000 long-term loss and delaying a \$20,000 IRA distribution to Kerry, age 62, from December until January 2027?

- \$7,400
  > This counts only the income tax (\$3,000 on the gains and \$4,400 on the distribution). Both moves also lower MAGI, which eliminates the \$570 NIIT.
- [o] \$7,970
  > Income tax falls by \$7,400, and MAGI drops to \$225,000, which eliminates the \$570 NIIT (3.8% of the \$15,000 by which MAGI exceeded \$250,000).
- \$8,540
  > This adds the savings of the two moves figured separately. Each move alone eliminates the same \$570 of NIIT, so the sum counts it twice.
- \$8,920
  > This takes 3.8% of the full \$40,000 reduction. The NIIT was only 3.8% of the \$15,000 by which MAGI exceeded the threshold, \$570.

Before either move, the NIIT is 3.8% of the lesser of \$40,000 of net investment income or \$15,000 of MAGI over \$250,000, or \$570. The harvest saves 15% × \$20,000 = \$3,000 of income tax and the deferral 22% × \$20,000 = \$4,400. Either move alone brings MAGI to \$245,000 and eliminates the NIIT, so the harvest alone saves \$3,570 and the deferral alone \$4,970, but together they save \$7,970, not \$8,540. Combined savings rarely add up; price the combination, not the parts.

```drawing
id: FIG-TCP-00938
# The NIIT can be saved only once
text: Bars to compare. The harvest alone: $3,570: $3,000 (income tax) and $570 (NIIT). The deferral alone: $4,970: $4,400 (income tax) and $570 (NIIT). Both: $7,970: $3,000 (the harvest), $4,400 (the deferral) and $570 (NIIT).
stack max=8540 The harvest alone: $3,570
- green 3000 $3,000 ;; Income tax
- dark 570 $570 ;; NIIT
stack max=8540 The deferral alone: $4,970
- gray 4400 $4,400 ;; Income tax
- dark 570 $570 ;; NIIT
stack max=8540 Both: __$7,970__
- green 3000 $3,000 ;; The harvest
- gray 4400 $4,400 ;; The deferral
- dark 570 $570 ;; NIIT
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00103">

On December 10, 2026, Morgan sells all of Morgan's shares of Kodiak Growth Fund, an actively managed mutual fund, at a \$9,000 loss. Which of the following purchases would cause the loss to be disallowed under the wash sale rule?

- [o] Morgan buys Kodiak Growth Fund shares in Morgan's IRA on December 28, 2026
  > The purchase falls within 30 days after the sale, and a purchase in the seller's own IRA counts. Because the shares are in an IRA, the loss is not added to any basis and is lost for good.
- Morgan buys a growth index fund from a different sponsor on December 10, 2026
  > A fund that tracks an index is not substantially identical to an actively managed fund, so buying it keeps Morgan invested without a wash sale.
- Morgan's adult son buys Kodiak Growth Fund shares on December 15, 2026
  > The rule reaches purchases by the seller, the seller's spouse, and a corporation the seller controls, but not purchases by an adult child.
- Morgan buys Kodiak Growth Fund shares in a taxable account on January 12, 2027
  > This purchase is 33 days after the sale. The 30-day window after a December 10 sale ends on January 9, 2027.

The wash sale rule disallows a loss when the seller buys substantially identical securities within 30 days before or after the sale. The window covers purchases by the seller's spouse and in the seller's own IRA, which is why buying back in the IRA is the costly mistake: a loss disallowed by an IRA purchase is never recovered. Morgan can stay invested by buying a similar but not substantially identical fund, or can wait until after January 9, 2027, to buy Kodiak Growth Fund again.

</MultipleChoice>

### Refining the Plan {/* #refining-the-plan */}

<Picture name="invoice" />

The deferral in B overshoots. Measured from the baseline, the first \$20,000 deferred saves \$3,998 of 2026 income tax and NIIT and adds \$1,882 in 2027, a net \$2,116. The second \$20,000 saves \$3,324 but adds \$3,425, a loss of \$101: it pushes 2027 taxable income past the 12% bracket and the 0% band, which moves the Bruins' \$8,000 of dividends to 15%, and it cuts further into Drew's senior deduction. So the team recommended A, the harvest, and a \$20,000 deferral: Kelly invoices half the work now and half on January 2. The plan's 2027 taxable income is \$101,129, just under both breakpoints, and the two-year saving is \$7,570.

```drawing
id: FIG-TCP-00024
# The second $20,000 costs more than it saves
text: What each half of the $40,000 deferral does for the Bruins. The first $20,000 saves $3,998 in 2026 and adds $1,882 in 2027, a net saving of $2,116. The second $20,000 saves $3,324 in 2026 and adds $3,425 in 2027, a net cost of $101.
columns h=400 $
- (legend) green Saved in 2026
- (legend) gray Added in 2027
- First $20,000 | 3998 | 1882
- Second $20,000 | 3324 | 3425
```

Two smaller items complete the plan. Drew's HDHP covers him for all of 2026, his last year of HSA eligibility, and he has \$3,750 of room left (the \$8,750 family limit plus the \$1,000 catch-up, less \$6,000 through payroll). A contribution by April 15, 2027 saves \$829 under the plan. The Bruins also asked about converting \$20,000 of Drew's traditional IRA to a Roth IRA:

| \$20,000 Roth Conversion | Added Tax | Effective Rate |
|---|---:|---:|
| In 2026, baseline | \$5,182 | 25.9% |
| In 2027, baseline | \$2,844 | 14.2% |
| In 2027, with the recommended plan | \$4,772 | 23.9% |

A 2026 conversion costs 22% plus the NIIT, since IRA income raises MAGI. In 2027 it is cheap only if the low-bracket room is still free, and the recommended deferral uses most of it; the room can be used only once. With several low-income years ahead before Drew's required minimum distributions, the team gave 2027's room to the one-time deferral and scheduled conversions for later years.

<MultipleChoice id="MCQ-TCP-00104">

Logan and Shay file jointly with projected 2027 taxable income of \$92,000: \$84,000 of ordinary income and \$8,000 of qualified dividends. For 2027 joint returns, the 12% bracket ends at taxable income of \$104,050, and qualified dividends are taxed at 0% up to \$102,100 and at 15% above it. How much 2027 federal income tax would converting \$15,000 of a traditional IRA to a Roth IRA add?

- \$735
  > This counts only the dividends pushed into the 15% band. The \$15,000 converted is itself ordinary income taxed at 12%, \$1,800.
- \$1,800
  > This prices the conversion at 12% alone. Dividends sit on top of ordinary income, so the conversion pushes \$4,900 of them above \$102,100, where they are taxed at 15%.
- [o] \$2,535
  > The conversion adds \$1,800 at 12% and moves \$4,900 of dividends from 0% to 15%, adding \$735.
- \$3,000
  > This taxes all \$8,000 of dividends at 15%. Only the dividends above \$102,100 of taxable income, \$4,900, move out of the 0% band.

The conversion raises ordinary income from \$84,000 to \$99,000, all within the 12% bracket, so it adds 12% × \$15,000 = \$1,800. The dividends now occupy taxable income from \$99,000 to \$107,000: the first \$3,100 stays in the 0% band, and \$4,900 is taxed at 15%, adding \$735. The total is \$2,535, an effective rate of 16.9% on the conversion. A conversion of \$10,100 or less would have left every dividend at 0%.

```drawing
id: FIG-TCP-00939
# The conversion pushes dividends out of the 0% band
text: Bars to compare. Before: $8,000 of dividends, on top of $84,000: $8,000 (taxed at 0%). After: $8,000 of dividends, on top of $99,000: $3,100 (taxed at 0%) and $4,900 (over $102,100: taxed at 15%). The $15,000 conversion itself is taxed at 12%.
stack max=8000 Before: $8,000 of dividends, on top of $84,000
- green 8000 $8,000 ;; Taxed at 0%
stack max=8000 After: $8,000 of dividends, on top of $99,000
- green 3100 $3,100 ;; Taxed at 0%
- dark 4900 $4,900 ;; Over $102,100: taxed at 15%
small The $15,000 conversion itself is taxed at 12%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00105">

Toby and Ash file jointly with 2026 MAGI of \$240,000, including \$30,000 of qualified dividends and long-term capital gains, their only investment income. The NIIT is 3.8% of the lesser of net investment income or MAGI above \$250,000. If their ordinary income stays in the 22% bracket, how much 2026 federal income tax and NIIT would converting \$20,000 of a traditional IRA to a Roth IRA add?

- \$4,400
  > This leaves out the NIIT. IRA income is not investment income, but it raises MAGI above \$250,000, which exposes \$10,000 of the dividends and gains to the 3.8% tax.
- [o] \$4,780
  > The conversion adds \$4,400 of income tax at 22% and, by lifting MAGI to \$260,000, \$380 of NIIT on \$10,000.
- \$5,160
  > This charges the NIIT on the whole \$20,000 conversion. The NIIT base is the lesser of net investment income or MAGI over the threshold, which becomes \$10,000.
- \$5,540
  > This charges the NIIT on all \$30,000 of investment income. MAGI exceeds the threshold by only \$10,000, the smaller amount.

The conversion is ordinary income, taxed at 22%: \$4,400. It is not net investment income, but it raises MAGI from \$240,000 to \$260,000. The NIIT is then 3.8% of the lesser of \$30,000 of investment income or \$10,000 of MAGI over the threshold, or \$380. In all, the conversion costs \$4,780, an effective rate of 23.9%.

</MultipleChoice>

### The Fourth-Quarter Estimate {/* #the-fourth-quarter-estimate */}

<Picture name="january-payment" />

Under the baseline, the required annual payment is the lesser of 90% of the 2026 tax (\$42,971) or 110% of the 2025 tax (\$41,800), because 2025 AGI exceeded \$150,000. Each installment must be \$10,450. Drew's withholding counts as \$5,000 per quarter, so with Kelly's \$5,000 estimates the April, June, and September installments were each \$10,000, or \$450 short.

The fix is withholding. If Drew has Polar Inc. withhold an extra \$1,800 from his December paychecks, his \$21,800 of withholding counts as \$5,450 per quarter, every installment reaches \$10,450, and Kelly's usual \$5,000 estimate on January 15, 2027 brings the total to \$41,800. A single \$6,800 payment on January 15 would reach the same total but leave the first three installments short. Either way, the Bruins would owe \$5,945 with the return; the safe harbor avoids the penalty, not the tax.

The recommended plan changes the answer. Its 2026 tax of \$35,227 makes the 90% figure \$31,704, below \$41,800, and the \$10,000 already paid for each of the first three installments exceeds the \$7,926 required. A payment above an installment's required amount carries forward to the next installment, so the excess from the first three counts toward the fourth. The Bruins will have paid \$35,000 by December 31, so if the plan is carried out and the projection holds, no January payment is needed. The team advised taking the extra \$1,800 of withholding anyway, which protects the first three installments under the prior-year test if the plan falls through, and deciding on the January payment once the year's figures are final.

<MultipleChoice id="MCQ-TCP-00106">

Jesse projects 2026 total tax of \$30,000, and the projection proves accurate. Jesse's 2025 tax was \$38,000 on AGI of \$231,000. Jesse has no withholding and made estimated tax payments of \$8,000 each on April 15, June 15, and September 15, 2026. What is the smallest payment on January 15, 2027, that avoids an underpayment penalty on every 2026 installment?

- [o] \$3,000
  > Each installment requires \$6,750, a quarter of \$27,000. The first three payments exceed that by \$3,750 in all, which carries forward to the fourth.
- \$6,750
  > This pays the full fourth installment. The \$1,250 by which each of the first three payments exceeded its installment carries forward and counts toward the fourth.
- \$14,000
  > This aims for 100% of the 2025 tax. Jesse's 2025 AGI exceeded \$150,000, so that test is 110%, and 90% of the 2026 tax is lower than either.
- \$17,800
  > This aims for 110% of the 2025 tax, \$41,800. The required annual payment is the lesser of that and 90% of the 2026 tax, \$27,000.

The required annual payment is the lesser of 90% × \$30,000 = \$27,000 or 110% × \$38,000 = \$41,800, so each installment is \$6,750. Jesse paid \$8,000 for each of the first three, \$1,250 more than required each time, and the \$3,750 of excess carries forward to the January installment. A \$3,000 payment completes it and brings total payments to \$27,000. Jesse still owes \$3,000 with the return, without a penalty.

```drawing
id: FIG-TCP-00940
# The early extra pays part of January's installment
text: Columns. April 15: $6,750 (Required), $8,000 (Paid). June 15: $6,750 (Required), $8,000 (Paid). September 15: $6,750 (Required), $8,000 (Paid). January 15: $6,750 (Required), $3,000 (Paid).
columns h=360 $
- (legend) gray Required
- (legend) green Paid
- April 15 | 6750 | 8000
- June 15 | 6750 | 8000
- September 15 | 6750 | 8000
- January 15 | 6750 | 3000
[phone]
table Installment | Required | Paid
- April 15 | $6,750 | $8,000
- June 15 | 6,750 | 8,000
- September 15 | 6,750 | 8,000
- January 15 | 6,750 | __3,000__
- (total) Total | $27,000 | $27,000
```

</MultipleChoice>

---

## Planning Checklist {/* #planning-checklist */}

<Picture name="checklist" />

This checklist picks up from the one in [Year-End Tax Planning](./year-end-tax-planning.md#planning-checklist), which builds the projection and finds each year's effective marginal rate.

1. List the moves: loss and gain harvesting, retirement and health accounts, Roth conversions.
2. Compute each option's tax in both years and compare two-year totals.
3. Test combinations and partial amounts; combined savings rarely add up, and a move can overshoot a breakpoint.
4. Weigh cash timing and nontax risks.
5. Recompute the required estimated payments under the chosen plan, and fix shortfalls with withholding before December 31.
6. Calendar the deadlines: December 31 for deferrals, sales, and conversions; April 15 for IRA and HSA contributions.

<MultipleChoice id="MCQ-TCP-00107">

Harper, who files as single, had self-only HDHP coverage and no other health coverage for all of 2026, and Harper's 2026 HSA contributions are below the annual limit. On February 1, 2027, Harper's CPA reviews Harper's 2026 tax projection. Which of the following steps, taken on February 1, 2027, can still reduce Harper's 2026 taxable income?

- [o] A contribution to Harper's HSA for 2026
  > HSA contributions for a year can be made until the return's due date, April 15, 2027, without extensions, and are deductible for AGI for 2026.
- An extra pretax deferral from Harper's February 401(k) paycheck
  > A 401(k) deferral reduces wages in the year the pay is earned and paid. A February 2027 deferral reduces 2027 wages, not 2026.
- A sale of Polar Inc. shares that Harper holds at a loss
  > A loss is recognized in the year of the sale. A February 2027 sale produces a 2027 loss, which cannot offset 2026 gains.
- A gift of appreciated shares to a donor-advised fund
  > A charitable contribution is deductible in the year it is made. A gift in February 2027 is a 2027 deduction.

Most year-end moves must be completed by December 31: 401(k) deferrals, sales to harvest losses, charitable gifts, and Roth conversions. A few contributions can still be made for the prior year until the return's due date (not counting extensions): traditional IRA and HSA contributions, if the client was eligible. Harper had HDHP coverage and no disqualifying coverage all year and has room under the limit, so a direct contribution by April 15, 2027, designated for 2026, is deductible for AGI on the 2026 return.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00108">

Marlowe, a calendar-year sole proprietor with no employees, extends the 2026 Form 1040 to October 15, 2027, and has not yet made a SEP-IRA contribution for 2026. What is the latest date Marlowe can make a SEP-IRA contribution that is deductible on the 2026 return?

- December 31, 2026
  > This treats the contribution like a 401(k) deferral, which must come out of pay by year end. An employer contribution to a SEP can be made after the year ends.
- March 15, 2027
  > This uses the due date of a partnership or S corporation return. Marlowe's business is reported on Form 1040, so that return's due date controls.
- April 15, 2027
  > This is the deadline for traditional IRA and HSA contributions, which an extension does not change. A SEP contribution can be made until the due date including extensions.
- [o] October 15, 2027
  > A SEP-IRA contribution for 2026 can be made until the due date of the 2026 return, including extensions, and Marlowe has extended to October 15, 2027.

Deadlines differ by account. 401(k) deferrals must come out of pay by December 31, and traditional IRA and HSA contributions are due by April 15 whether or not the return is extended. A SEP-IRA contribution, made as the employer, can wait until the due date of the return including extensions. Because Marlowe filed for an extension, a contribution made by October 15, 2027, is still deductible for AGI on the 2026 return, which gives Marlowe time to size it once the year's profit is known.

```drawing
id: FIG-TCP-00941
# The extension helps the SEP-IRA alone
text: A timeline. December 31, 2026: 401(k) deferrals. April 15, 2027: IRA and HSA. October 15, 2027: SEP-IRA. A period: Added by the extension.
timeline -1..11
- 0 w=420 December 31, 2026 ;; 401(k) deferrals
- 3.5 w=420 April 15, 2027 ;; IRA and HSA
- 9.5 w=420 October 15, 2027 ;; __SEP-IRA__
- span green 3.5..9.5 Added by the extension
```

</MultipleChoice>

---

## Exam Tips and Common Traps {/* #exam-tips-and-common-traps */}

:::warning[Common Traps]

- **Several moving parts.** Identify what the question asks you to optimize: this year's tax, the two-year total, or the penalty.
- **Bracket rate instead of effective rate.** Check phase-outs, the NIIT, and the capital gain bands before pricing a move.
- **One year instead of two.** Deferred income is taxed next year at next year's rates.
- **Wash sales.** The window runs 30 days before and after the sale, covers a spouse's and IRA purchases, and applies only to losses.
- **Deadlines.** 401(k) deferrals and Roth conversions must happen by December 31; IRA and HSA contributions can wait until April 15.
- **Estimated tax.** Use 110% of last year's tax if last year's AGI exceeded \$150,000; extra withholding cures earlier installments, a large fourth-quarter estimate does not.

:::

<MultipleChoice id="MCQ-TCP-00109">

In December 2026, Finley sells Fund A shares at an \$8,000 long-term gain and buys them back the next day. Finley also sells Fund B shares at a \$5,000 long-term loss and, the same day, buys Fund C shares, which track a different index and are not substantially identical. Finley's spouse and IRA make no purchases, and Finley has no other capital transactions. What is Finley's net capital gain or loss for 2026?

- [o] A \$3,000 net gain
  > The \$8,000 gain is recognized despite the repurchase, and the \$5,000 loss is allowed because Fund C is not substantially identical to Fund B.
- A \$5,000 net loss
  > This treats the repurchase of Fund A as erasing the gain. The wash sale rule applies only to losses, so the gain is taxed.
- An \$8,000 net gain
  > This disallows the loss on Fund B. A wash sale requires buying substantially identical securities, and Fund C tracks a different index.
- No net gain or loss
  > This treats both sales as wash sales because Finley reinvested right away. The rule never reaches gains, and the Fund B loss was not followed by a substantially identical purchase.

The wash sale rule disallows a loss when the taxpayer, the taxpayer's spouse, or the taxpayer's IRA buys substantially identical securities within 30 days before or after the sale. It does not apply to gains, so selling Fund A and buying it back right away recognizes the \$8,000 gain and gives the new shares a higher basis. The Fund B loss is allowed because Fund C is not substantially identical. The net result is \$8,000 - \$5,000 = a \$3,000 net long-term capital gain.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Investments | Harvest losses against highly taxed gains, avoid wash sales, harvest gains in the 0% band, manage the NIIT |
| Accounts | 401(k) by December 31; IRA and HSA by April 15; FSA savings include FICA; Roth conversions in low-income years |
| Estimated tax | Lesser of 90% of this year or 100% (110%) of last year; extra withholding cures earlier shortfalls |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-TCP-00005 */} On December 1, 2026, Cub Entertainment's founder projects 2026 tax of \$90,000. Her 2025 tax was \$60,000 on AGI of \$300,000. Her 2026 withholding will total \$40,000, and she has made no estimated payments. What should she do before year end to avoid a penalty?

2. {/* #PRB-TCP-00006 */} To harvest a loss, a client sells Sun Bear Sporting shares with a \$20,000 basis for \$12,000 on December 15, 2026, and buys the same number of shares back on January 5, 2027 for \$12,500. What is the result, and how could the client have kept the loss?

:::tip[Answers]

1. **Increase her December withholding by \$26,000.** The required annual payment is the lesser of 90% × \$90,000 = \$81,000 or 110% × \$60,000 = \$66,000, so each installment must be \$16,500. Her withholding counts as \$10,000 per quarter, leaving each installment \$6,500 short. Extra withholding of \$26,000 is treated as paid evenly and brings every installment to \$16,500; a \$26,000 estimate on January 15 would not cure the first three. She still owes \$24,000 with her return.

2. **The \$8,000 loss is disallowed** as a wash sale, because the purchase came within 30 days after the sale. It is added to the new shares' basis, \$12,500 + \$8,000 = \$20,500, and the old holding period carries over. The client could have kept the loss by waiting until January 15, 2027 or later to buy back, or by buying a similar but not substantially identical investment right away.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00110">

In December 2026, Rene, a single filer, sells a fund held for two years at a \$12,000 loss and buys a different fund that is not substantially identical. Rene's only other 2026 capital gain or loss is a \$4,000 long-term gain. Ordinary income is taxed at 24% and long-term gains at 15%, and the NIIT does not apply. How much 2026 federal income tax does the sale save, and how much capital loss carries forward to 2027, respectively?

- [o] \$1,320; \$5,000
  > The loss offsets the \$4,000 gain (\$600 at 15%) and \$3,000 of ordinary income (\$720 at 24%), and the remaining \$5,000 carries forward.
- \$1,680; \$5,000
  > This prices the \$4,000 of gain at the 24% ordinary rate. The gain is long-term, so offsetting it saves only 15%.
- \$1,800; \$0
  > This applies the whole \$12,000 loss at 15%. After it offsets gains, a net capital loss can offset only \$3,000 of ordinary income a year, and the rest carries forward.
- \$2,880; \$0
  > This deducts the whole \$12,000 loss against ordinary income at 24%. The loss offsets capital gains first, and then only \$3,000 a year of ordinary income.

The \$12,000 long-term loss first offsets the \$4,000 long-term gain, which would have been taxed at 15%, saving \$600. The \$8,000 net capital loss left over offsets \$3,000 of ordinary income, saving 24% × \$3,000 = \$720, and the other \$5,000 carries forward to 2027 as a long-term loss. The sale saves \$1,320 for 2026, and because the new fund is not substantially identical, the wash sale rule does not apply.

```drawing
id: FIG-TCP-00942
# The loss is used in three steps
text: A bar. Rene's loss: $12,000: $4,000 (against the gain: saves $600), $3,000 (against ordinary income: saves $720) and $5,000 (carried to 2027).
stack max=12000 Rene's loss: $12,000
- green 4000 $4,000 ;; Against the gain: // saves $600
- dark 3000 $3,000 ;; Against ordinary // income: saves $720
- gray 5000 $5,000 ;; Carried to 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00111">

Harlow owns 100 shares of Panda Industries bought in 2023 for \$8,000. On November 20, 2026, Harlow buys another 100 shares for \$4,000. On December 10, 2026, Harlow sells the 100 shares bought in 2023 for \$5,000. Harlow makes no other purchases, and neither Harlow's spouse nor Harlow's IRA trades the stock. What is Harlow's basis in the shares bought on November 20?

- \$1,000
  > This subtracts the disallowed loss from the cost. A loss disallowed under the wash sale rule is added to the basis of the replacement shares.
- \$4,000
  > This ignores the wash sale because the purchase came before the sale. The window runs from 30 days before to 30 days after the sale, and November 20 is 20 days before.
- [o] \$7,000
  > The \$3,000 loss is disallowed and added to the \$4,000 cost of the replacement shares.
- \$8,000
  > This gives the new shares the old shares' basis. The new shares keep their own \$4,000 cost, increased by the \$3,000 disallowed loss.

Harlow's sale produces a \$3,000 loss (\$5,000 - \$8,000), but Harlow bought substantially identical shares 20 days before the sale, inside the window that runs from 30 days before to 30 days after it. The loss is disallowed and added to the basis of the November shares: \$4,000 + \$3,000 = \$7,000. Their holding period also includes the time Harlow held the old shares. The loss is deferred, not lost: it reduces the gain or increases the loss when Harlow sells the November shares.

```drawing
id: FIG-TCP-00943
# The loss moves from the old shares into the new ones
text: Bars to compare. Shares bought in 2023: $8,000 basis: $5,000 (sale price) and $3,000 (loss: not allowed now). Shares bought on November 20: $7,000 basis: $4,000 (price paid) and $3,000 (the loss, added on).
stack max=8000 Shares bought in 2023: $8,000 basis
- gray 5000 $5,000 ;; Sale price
- (hatch) 3000 $3,000 ;; Loss: not allowed now
stack max=8000 Shares bought on November 20: $7,000 basis
- gray 4000 $4,000 ;; Price paid
- green 3000 $3,000 ;; The loss, added on
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00112">

On December 5, 2026, Tristan, a single filer, invests in Sun Bear Value Fund, a mutual fund. On December 15, the fund pays Tristan a \$4,000 capital gain distribution, which Tristan reinvests, and its share price falls by the same amount. Tristan's ordinary income is taxed at 32% and long-term gains at 15%, and MAGI exceeds \$200,000 by more than net investment income. How much federal income tax and NIIT does the distribution add for 2026?

- \$0
  > This assumes a reinvested distribution that leaves the investment's value unchanged is not income. The distribution is taxable when paid, even though it hands back part of what Tristan just invested.
- \$600
  > This leaves out the NIIT. A capital gain distribution is net investment income, and Tristan's MAGI is high enough for the NIIT to reach all of it.
- [o] \$752
  > A capital gain distribution is long-term capital gain whatever the holding period, so the \$4,000 is taxed at 15% plus 3.8%.
- \$1,432
  > This treats the distribution as short-term because Tristan held the shares for only ten days. Capital gain distributions are long-term gain however long the shares were held.

A mutual fund passes its realized gains to whoever owns its shares when it makes the distribution, so Tristan is taxed on gains the fund earned before Tristan invested. A capital gain distribution is long-term gain regardless of the shareholder's holding period: 15% × \$4,000 = \$600 of income tax plus 3.8% × \$4,000 = \$152 of NIIT, or \$752. The reinvested \$4,000 adds to Tristan's basis, so the tax is partly recovered on a later sale, but buying after the distribution would have avoided it.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00113">

In 2026, Kit, age 52 and single, earns \$20,000 of qualified tips at Bear Co., which paid Kit 2025 FICA wages of \$160,000. In December, Kit will make a pretax deferral of the \$15,000 left under the \$24,500 limit, plus the \$8,000 age-50 catch-up contribution, to Bear Co.'s 401(k) plan, which offers Roth contributions. Kit's 2026 MAGI is \$170,000 before these contributions. The tips deduction is reduced by \$100 for each \$1,000 of MAGI over \$150,000. By how much will the contributions reduce Kit's 2026 taxable income?

- \$1,500
  > This counts only the tips deduction the deferral restores. The \$15,000 pretax deferral is itself excluded from income.
- \$15,000
  > This counts the pretax deferral but not its effect on the tips deduction. Lowering MAGI from \$170,000 to \$155,000 restores \$1,500 of deduction.
- [o] \$16,500
  > The \$15,000 pretax deferral is excluded and restores \$1,500 of tips deduction. The catch-up must be a Roth contribution, so it changes nothing.
- \$25,000
  > This treats the \$8,000 catch-up as pretax. Because Kit's 2025 FICA wages from Bear Co. exceeded \$150,000, catch-up contributions must be Roth contributions, which do not reduce income.

Kit's 2025 FICA wages from the same employer exceeded \$150,000, so the \$8,000 catch-up must go in as a Roth contribution and remains taxable. Only the \$15,000 of regular deferrals is pretax. It lowers MAGI from \$170,000 to \$155,000, so the reduction of the tips deduction falls from 20 × \$100 = \$2,000 to 5 × \$100 = \$500, and the deduction rises from \$18,000 to \$19,500. Taxable income falls by \$15,000 + \$1,500 = \$16,500.

```drawing
id: FIG-TCP-00944
# The pretax part also brings back some of the tips deduction
text: Bars to compare. Kit puts in $23,000: $15,000 (regular deferral: pretax) and $8,000 (Roth catch-up: still taxed). Taxable income falls by $16,500: $15,000 (the pretax part) and $1,500 (more tips deduction).
stack max=23000 Kit puts in $23,000
- gray 15000 $15,000 ;; Regular deferral: pretax
- (hatch) 8000 $8,000 ;; Roth catch-up: still taxed
stack max=23000 Taxable income falls by $16,500
- gray 15000 $15,000 ;; The pretax part
- green 1500 $1,500 ;; More tips // deduction
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00114">

For 2026, Noel elected to contribute \$3,000 to the employer's health FSA by salary reduction. The plan has no grace period and allows the largest carryover the law permits for 2026, \$680. By December 31, 2026, Noel has been reimbursed for \$2,100 of eligible expenses and has no other eligible expenses for 2026. How much of Noel's 2026 election is forfeited?

- \$0
  > This assumes every unused dollar carries over. The carryover is capped at \$680, and anything above it is forfeited.
- [o] \$220
  > Of the \$900 unused, \$680 carries over to 2027 and the remaining \$220 is forfeited.
- \$680
  > This is the amount that carries over to 2027, not the amount forfeited.
- \$900
  > This forfeits the whole unused balance, the result for a plan with no carryover or grace period. Noel's plan carries over up to \$680.

Noel's unused balance is \$3,000 - \$2,100 = \$900. The plan's carryover lets up to \$680 of unused 2026 amounts pay for expenses incurred in 2027, so \$900 - \$680 = \$220 is forfeited. That is why the balance should be checked in December, while there is still time to spend it on eligible costs.

```drawing
id: FIG-TCP-00945
# The carryover saves most of what Noel did not spend
text: A bar. Noel's 2026 election: $3,000: $2,100 (spent in 2026), $680 (carried over to 2027) and $220 (forfeited).
stack max=3000 Noel's 2026 election: $3,000
- gray 2100 $2,100 ;; Spent in 2026
- green 680 $680 ;; Carried over to 2027
- (hatch) 220 $220 ;; Forfeited
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00115">

In December 2026, Marlo's projection shows 2026 total tax of \$80,000. It includes an estimate for a Schedule K-1 that will not arrive until March 2027; if the K-1 is much larger than last year's, Marlo's 2026 tax could reach \$100,000. Marlo's 2025 tax was \$70,000 on AGI of \$180,000. What is the least total of 2026 withholding and estimated tax, paid in four equal and timely installments, that avoids an underpayment penalty whatever the K-1 shows?

- \$63,000
  > This takes 90% of the 2025 tax, mixing the two tests. The 90% test applies to the current year's tax; the prior-year test is 100% of last year's tax, or 110% when last year's AGI exceeded \$150,000.
- \$70,000
  > This uses 100% of the 2025 tax. Because Marlo's 2025 AGI exceeded \$150,000, the prior-year safe harbor is 110%.
- \$72,000
  > This is 90% of the projected tax, which is enough only if the K-1 estimate holds. If the tax reaches \$100,000, 90% of it is \$90,000, and \$72,000 falls short.
- [o] \$77,000
  > 110% of the 2025 tax is known now, and it caps the required annual payment however large the 2026 tax turns out to be.

The required annual payment is the lesser of 90% of the 2026 tax or 110% of the 2025 tax, which is 110% × \$70,000 = \$77,000 because 2025 AGI exceeded \$150,000. The 90% figure depends on a K-1 Marlo has not seen: it is \$72,000 if the projection holds but \$90,000 if the tax reaches \$100,000. Because the required payment can never exceed \$77,000, paying that amount in equal installments avoids the penalty in every case. A projection with a large judgment item is a reason to lean on the prior-year safe harbor.

```drawing
id: FIG-TCP-00946
# However large the K-1, $77,000 is enough
text: What Marlo must pay in 2026, by the total 2026 tax. It is 90% of the tax, such as $72,000 when the tax is $80,000, until it reaches $77,000, which is 110% of the 2025 tax. Above that it stays at $77,000, also when the tax is $100,000.
chart h=460 x=68..112 y=60..100:20 $ xt="80 $80, 100 $100" right=40
- line gray 85.56,77 111,99.9 at=86,95 ;; 90% of the tax
- line green 68,61.2 85.56,77 111,77
- dot dark 80,72 at=72,79 ;; $72 due
- dot dark 100,77 at=99,69 ;; $77 due
small Required payment by total 2026 tax, in thousands. The flat part is 110% of the 2025 tax.
[phone]
chart h=460 x=68..112 y=60..100:20 $ xt="80 $80, 100 $100" right=40
- line gray 85.56,77 111,99.9 at=72,93 ;; 90% of the tax
- line green 68,61.2 85.56,77 111,77
- dot dark 80,72 at=70,82 ;; $72 due
- dot dark 100,77 at=97,69 ;; $77 due
small Required payment by total 2026 tax, in thousands. The flat part is 110% of the 2025 tax.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00116">

In December 2026, Devon projects 2026 total tax of \$60,000. By deferring income to 2027, Devon can cut the 2026 tax to \$50,000. Devon's 2025 tax was \$50,000 on AGI of \$140,000, and Devon's 2026 withholding will be \$30,000. By how much would the deferral reduce Devon's required annual payment of estimated tax for 2026?

- \$0
  > This assumes the prior-year safe harbor fixes the required payment. The required payment is the lesser of the two tests, and after the deferral 90% of the 2026 tax is below \$50,000.
- [o] \$5,000
  > Before the deferral, the required payment is \$50,000, the 2025 tax; after it, 90% of \$50,000, or \$45,000, is lower.
- \$9,000
  > This takes 90% of the \$10,000 tax reduction. Before the deferral, the prior-year test of \$50,000 was already lower than 90% of \$60,000, so the requirement falls only from \$50,000.
- \$10,000
  > This assumes the required payment falls dollar for dollar with the tax. It is the lesser of 90% of this year's tax or 100% of last year's tax.

Devon's 2025 AGI did not exceed \$150,000, so the prior-year test is 100% of \$50,000. Before the deferral, the required annual payment is the lesser of \$54,000 or \$50,000, which is \$50,000. After it, the lesser of \$45,000 or \$50,000 is \$45,000. The requirement falls \$5,000, so Devon needs \$15,000 beyond withholding instead of \$20,000. The 90% figure rests on the projection, so Devon should rely on it only if the deferral is certain to happen.

```drawing
id: FIG-TCP-00947
# The deferral makes the 2026 test the lower one
text: A table. 90% of 2026 tax, No deferral: $54,000; Deferral: $45,000. 100% of 2025 tax, No deferral: 50,000; Deferral: 50,000. Required: the lesser, No deferral: $50,000; Deferral: $45,000.
table | No deferral | Deferral
- 90% of 2026 tax | $54,000 | __$45,000__
- 100% of 2025 tax | __50,000__ | 50,000
- (total) Required: the lesser | $50,000 | $45,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00117">

Kendall, a cash-method sole proprietor who files jointly, can move \$20,000 of net profit from 2026 to 2027 by billing in January. Net earnings are below the Social Security wage base in both years. Self-employment tax is 15.3% of 92.35% of net profit, and the QBI deduction is 20% of qualified business income, with no limit binding. By how much would the deferral reduce Kendall's 2026 taxable income?

- [o] \$14,870
  > The \$20,000 of profit, less the \$1,413 deductible half of self-employment tax and the \$3,717 QBI deduction, leaves \$14,870.
- \$16,000
  > This takes the QBI deduction on the full \$20,000 and leaves out the deductible half of self-employment tax, which lowers both AGI and qualified business income.
- \$18,587
  > This leaves out the QBI deduction. The profit left after the self-employment tax deduction also earns a 20% QBI deduction.
- \$20,000
  > This treats the whole profit as taxable income. The deductible half of self-employment tax and the QBI deduction both shrink it.

Self-employment tax on the \$20,000 is 15.3% × 92.35% × \$20,000 = \$2,826, and half of it, \$1,413, is deductible for AGI. Qualified business income is the profit less that deduction, \$18,587, and the QBI deduction is 20% of it, \$3,717. Deferring the \$20,000 lowers 2026 taxable income by \$20,000 - \$1,413 - \$3,717 = \$14,870, which is why each \$1,000 of Kendall's profit adds less than \$1,000 of taxable income. The deferral also moves the \$2,826 of self-employment tax into 2027.

```drawing
id: FIG-TCP-00948
# Two deductions move to 2027 along with the profit
text: A running total: Profit deferred, $20,000; half of self-employment tax, minus $1,413; QBI deduction, minus $3,717; taxable income, $14,870.
bridge h=360 $
- (start) Profit // deferred | 20000
- Half of // self-employment tax | -1413
- QBI // deduction | -3717
- (total) Taxable // income | 14870
[phone]
table | Amount
- Profit deferred | $20,000
- Half of self-employment tax | (1,413)
- QBI deduction | (3,717)
- (total) Taxable income | $14,870
```

</MultipleChoice>
