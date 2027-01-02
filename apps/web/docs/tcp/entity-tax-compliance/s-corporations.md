---
uid: tcp-s-corporations
description: "S corporation stock and debt basis, the order of distributions, and mid-year stock sales. Free TCP chapter with practice questions."
---

# S Corporations

<Picture name="scorp-basis-waterfall" />

An S corporation is a corporation that has elected under Subchapter S to be taxed much like a partnership. It files Form 1120-S, generally pays no income tax itself, and passes its income, losses, deductions, and credits through to its shareholders on Schedule K-1. Because the shareholders pay the tax, each one's **basis** decides how much loss can be deducted and whether a distribution is taxable. TCP tests that basis in detail: stock basis and debt basis, the effect of property contributions and distributions, liquidations, and the split of a year's income when a shareholder sells. This chapter follows that order. [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md) then applies these rules to a shareholder's stock and debt basis schedule with errors planted in it.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) made no substantive changes to the S corporation rules on eligibility, basis, distributions, or built-in gains.

---

## Eligibility in Brief {/* #eligibility-in-brief */}

<Picture name="one-hundred-seats" />

REG covers the requirements in depth; TCP assumes you know them. A corporation can elect and keep S status only if it is a **domestic** corporation with no more than **100 shareholders** (family members can count as one), only **eligible shareholders** (individuals who are U.S. citizens or residents, estates, certain trusts, and certain tax-exempt organizations, but not partnerships, corporations, or nonresident aliens), and **one class of stock** (differences in voting rights alone are allowed). An S corporation generally must use a calendar year unless it has a business purpose for a fiscal year or makes a §444 election.

<MultipleChoice id="MCQ-TCP-00327">

Polar Inc. has been an S corporation since it was formed, and its 60 shareholders are all individuals who are U.S. citizens. Which of the following events during 2026 terminates its S election?

- [o] A shareholder transfers his shares to a partnership
  > A partnership is not an eligible shareholder, so the transfer ends the election on the day it occurs.
- A shareholder dies, and her estate holds her shares
  > An estate is an eligible shareholder, so the election continues while the estate holds the stock.
- Polar issues nonvoting common stock to key employees
  > Shares that differ only in voting rights are still one class of stock, so the election continues.
- Polar issues shares that bring it to 100 shareholders
  > An S corporation may have up to 100 shareholders, so reaching 100 does not end the election.

An S election terminates when the corporation stops meeting the eligibility rules: more than 100 shareholders, an ineligible shareholder, or a second class of stock. Estates are eligible shareholders, and differences in voting rights alone do not create a second class of stock. A partnership is never an eligible shareholder, so the election ends on the date of the transfer. Polar's year then splits into an S short year that ends the day before the transfer and a C short year that begins on that day.

</MultipleChoice>

### The S and C Short Years {/* #the-s-and-c-short-years */}

When an election terminates partway through a year, the corporation's year splits in two (§1362(e)). The **S short year** runs from the first day of the year through the day before the termination date and is reported on Form 1120-S; the **C short year** begins on the termination date and is reported on Form 1120. Both returns are due on the due date of the C short-year return, including extensions, and the C short year's income is annualized to figure its tax.

<Picture name="year-cut-in-two" />

The year's items are split between the two short years pro rata by days, unless the corporation elects to close its books on the termination date and assign each item to the period in which it actually arose. That election needs the consent of everyone who was a shareholder at any time during the S short year and everyone who is a shareholder on the first day of the C short year. In one case, closing the books is not a choice: if 50% or more of the corporation's stock is sold or exchanged during the year, the daily method is unavailable, and actual results decide the split. Either way, the S short year's income is then allocated among its shareholders per share, per day, as in any S year.

> **Example:** Grizzly Inc., a calendar-year S corporation, earns \$365,000 for 2026 and loses its election on April 1, the 91st day of the year. Under the default rule, the 90-day S short year gets \$90,000 and the 275-day C short year gets \$275,000. If Grizzly actually earned only \$60,000 through March 31, closing the books would move \$30,000 of income into the C short year, and if half of Grizzly's stock had been sold during 2026, the closing would be required.

```drawing
id: FIG-TCP-00065
# Closing the books moves $30,000 into the C year
text: Grizzly's $365,000 of income for 2026, split between its S and C short years in two ways. By days, the S short year gets $90,000 and the C short year $275,000. If Grizzly closes its books on April 1, the S short year gets the $60,000 that it really earned, and the C short year $305,000.
stack max=365000 Split by days
- green 90000 $90,000 ;; S short year
- gray 275000 $275,000 ;; C short year
stack max=365000 Split by closing the books
- green 60000 $60,000 ;; S short year
- gray 305000 $305,000 ;; C short year
```

<MultipleChoice id="MCQ-TCP-00328">

On July 20, 2026, Kim sells 600 of the 1,000 outstanding shares of Cub Inc., a calendar-year S corporation, to Grizzly Inc., a C corporation, which ends Cub's S election that day. Cub's 2026 ordinary business income is \$730,000, of which \$500,000 was earned through July 19. No election is made about allocating the year's income. What amount of ordinary business income should Cub report on its Form 1120-S for the S short year?

- \$0
  > This treats the termination as reaching back to the start of the year. An election that ends because of an ineligible shareholder ends on that day, so the months before it remain an S short year.
- \$400,000
  > This splits the year's income by days (200/365 of \$730,000). The daily method is unavailable when 50% or more of the stock is sold or exchanged during the year, as Kim's 60% was.
- [o] \$500,000
  > Because 60% of the stock changed hands during the year, Cub must close its books, and the S short year reports the \$500,000 actually earned through July 19.
- \$730,000
  > This treats the whole year as an S year. The election ended on July 20, so income from that day on belongs to the C short year and is taxed to Cub.

Cub's election ends on July 20, when Grizzly, an ineligible shareholder, acquires its stock, so 2026 splits into an S short year (January 1 through July 19) and a C short year (July 20 through December 31). The default is to split the year's income by days, but that method does not apply when 50% or more of the stock is sold or exchanged during the year. Kim's sale of 60% requires a closing of the books: the \$500,000 earned through July 19 passes through on Form 1120-S, and the other \$230,000 is taxed to Cub on Form 1120 for the C short year.

```drawing
id: FIG-TCP-00567
# A sale of 60% means each period keeps what it earned
text: A timeline. July 20: Grizzly buys 60%. A period: S short year: $500,000. A period: C short year: $230,000. From 50% on, a sale of the stock rules out the split by days.
timeline 0..365 pad=60
- 200 w=520 __July 20__ ;; Grizzly buys 60%
- span green 0..200 S short year: $500,000
- span gray 200..365 C short year: $230,000
small From 50% on, a sale of the stock rules out the split by days.
```

</MultipleChoice>

---

## Stock Basis {/* #stock-basis */}

### Adjustments and Their Order {/* #adjustments-and-their-order */}

<Picture name="sock-on-shoe" />

A shareholder starts with the stock's cost (or the basis carried over from a §351 contribution) and then adjusts it every year for the shareholder's pro rata share of the corporation's items. The order matters, because basis cannot go below zero:

| Step | Adjustment | Effect |
|---|---|---|
| 1 | Contributions, plus all income items (ordinary income, separately stated income and gains, and tax-exempt income) | Increase |
| 2 | Distributions that are not dividends | Decrease |
| 3 | Nondeductible expenses that are not capital expenditures (for example, the disallowed half of business meals, penalties, and expenses related to tax-exempt income) | Decrease |
| 4 | Losses and deductions (ordinary loss and separately stated loss and deduction items) | Decrease |

Putting income before distributions lets current-year income be distributed tax-free. Putting losses last means a distribution is tested before the year's losses use up basis. Losses that exceed basis are suspended and carry forward indefinitely, but they are personal to the shareholder and do not pass to a buyer of the stock.

One deduction has its own measure. When the corporation gives property to charity, each shareholder's stock basis falls by his or her share of the corporation's **adjusted basis** in the property, not its FMV (§1367(a)(2)), even though the charitable deduction that passes through generally reflects the FMV. The appreciation is deducted without ever reducing basis.

> **Example:** Alex owns 100% of Polar Inc., an S corporation. Alex's stock basis at the start of the year is \$75,000. During the year, Polar has \$40,000 of ordinary income, \$2,000 of tax-exempt interest, and a \$5,000 charitable contribution, and it distributes \$30,000 to Alex.
>
> | Adjustment | Amount |
> |---|---|
> | Beginning stock basis | \$75,000 |
> | Plus: ordinary income and tax-exempt interest | \$42,000 |
> | Less: distribution | (\$30,000) |
> | Less: charitable contribution (a separately stated deduction) | (\$5,000) |
> | **Ending stock basis** | **\$82,000** |

```drawing
id: FIG-TCP-00066
# Income goes in first, and deductions come out last
text: Alex's stock basis in Polar over the year. It starts at $75,000. Income of $42,000 goes in first, the $30,000 distribution comes out next, and the $5,000 charitable contribution comes out last, which leaves $82,000.
bridge h=380 $
- (start) Start of // the year | 75000
- Income | +42000
- Distribution | -30000
- Charitable // gift | -5000
- (total) End of // the year | 82000
[phone]
stack max=117000 First in: $117,000
- gray 75000 $75,000 ;; Start of the year
- green 42000 $42,000 ;; Income
stack max=117000 Then out
- (hatch) 30000 $30,000 ;; Distribution
- (hatch) 5000 $5,000 ;; Charitable gift
- gray 82000 $82,000 ;; End of the year
```

<MultipleChoice id="MCQ-TCP-00329">

Jordan owns all of the stock of Bear Co., an S corporation with no accumulated E&P, with a basis of \$40,000 at the start of 2026. For 2026, Bear Co. reports \$30,000 of ordinary business income, \$2,000 of tax-exempt interest, and a \$1,000 nondeductible penalty. It distributes \$25,000 of cash to Jordan and gives land (FMV \$15,000, adjusted basis \$6,000) to a public charity. What is Jordan's stock basis at December 31, 2026?

- \$31,000
  > This reduces basis by the land's \$15,000 FMV. For a contribution of property, stock basis falls only by the corporation's \$6,000 basis in it.
- [o] \$40,000
  > Income items raise basis to \$72,000, and the distribution, the penalty, and the land's \$6,000 basis reduce it to \$40,000.
- \$41,000
  > This leaves out the \$1,000 penalty. A nondeductible expense still reduces stock basis, after distributions and before losses and deductions.
- \$46,000
  > This leaves out the charitable contribution. A separately stated deduction reduces stock basis even though Jordan claims it on his own return.

The year's income items come first: \$40,000 + \$30,000 + \$2,000 = \$72,000. The \$25,000 distribution is tax-free and reduces basis to \$47,000, the nondeductible penalty to \$46,000, and the charitable contribution to \$40,000. The contribution reduces basis by Bear Co.'s \$6,000 basis in the land, not its \$15,000 FMV (§1367(a)(2)), so the \$9,000 of appreciation that the charitable deduction generally reflects never reduces Jordan's basis.

```drawing
id: FIG-TCP-00568
# The gift of land costs Jordan $6,000 of basis, not $15,000
text: A running total: Start of 2026, $40,000; income and interest, plus $32,000; cash, minus $25,000; penalty, minus $1,000; land, at its basis, minus $6,000; end of 2026, $40,000.
bridge h=360 $
- (start) Start of 2026 | 40000
- Income and // interest | +32000
- Cash | -25000
- Penalty | -1000
- Land, at // its basis | -6000
- (total) End of 2026 | 40000
[phone]
table | Amount
- Start of 2026 | $40,000
- Income and interest | 32,000
- Cash | (25,000)
- Penalty | (1,000)
- Land, at its basis | (6,000)
- (total) End of 2026 | $40,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00330">

Sam owns all of the stock of Panda Industries, which has always been an S corporation. His stock basis at the start of 2026 is \$20,000, and he has made no loans to Panda. For 2026, Panda reports a \$30,000 ordinary business loss and \$4,000 of tax-exempt interest and distributes \$15,000 of cash to Sam. What amount of the ordinary loss can Sam deduct for 2026 under the basis limitation?

- [o] \$9,000
  > The tax-exempt interest raises Sam's basis to \$24,000, the distribution comes out next and leaves \$9,000, and the loss is limited to that.
- \$20,000
  > This uses Sam's beginning basis without the year's adjustments. Tax-exempt income increases basis, and the distribution reduces it, before any loss is deducted.
- \$24,000
  > This deducts the loss before the distribution. Distributions reduce basis before losses, so the loss gets only the basis left after the \$15,000 comes out.
- \$30,000
  > This deducts the whole loss. A loss is limited to stock basis plus debt basis, and Sam has no debt basis.

Stock basis is adjusted in a fixed order: increases first, then distributions, then nondeductible expenses, then losses. The \$4,000 of tax-exempt interest raises Sam's basis from \$20,000 to \$24,000. The \$15,000 distribution is tax-free and reduces basis to \$9,000. The loss comes last, so Sam deducts \$9,000, his basis falls to zero, and the other \$21,000 is suspended until he has basis again. Had the loss come first, it would have used all \$24,000 of basis, and the whole \$15,000 distribution would have been capital gain.

```drawing
id: FIG-TCP-00569
# The order decides what the $24,000 of basis is used for
text: Bars to compare. The right order, with the distribution first: $15,000 (distribution, tax-free) and $9,000 (loss, deducted). The wrong order, with the loss first: $24,000 (loss, so all $15,000 of cash would be taxed).
stack max=24000 The right order, with the distribution first
- gray 15000 $15,000 ;; Distribution, tax-free
- green 9000 $9,000 ;; Loss, deducted
stack max=24000 The wrong order, with the loss first
- dark 24000 $24,000 ;; Loss, so all $15,000 of cash would be taxed
```

</MultipleChoice>

### Contributions of Noncash Property {/* #contributions-of-noncash-property */}

<Picture name="kitchen-into-the-company" />

A shareholder who contributes property to an S corporation follows the same **§351** rules as for a C corporation. If the contributing shareholders have at least 80% control immediately afterward, no gain or loss is recognized, except to the extent of boot.

| Item | §351 applies | §351 does not apply |
|---|---|---|
| **Shareholder's gain or loss** | None, except gain to the extent of boot or liabilities in excess of basis (§357(c)) | Full gain or loss recognized |
| **Shareholder's stock basis** | Basis of property - boot - liabilities assumed by the corporation + gain recognized | FMV of the stock received |
| **Corporation's basis in the property** | Shareholder's basis + gain recognized | FMV |

The corporation's assumption of a liability on the property is treated as money received for basis purposes, so it **reduces** stock basis.

> **Example:** Jordan contributes equipment to Bear Co., an S corporation he controls. The equipment has an FMV of \$80,000, an adjusted basis of \$50,000, and a \$20,000 liability that the corporation assumes.
>
> - **Gain:** none, because the liability does not exceed his basis
> - **His added stock basis:** \$50,000 - \$20,000 = **\$30,000**
> - **Bear Co.'s basis in the equipment:** **\$50,000**
>
> If the liability had been \$65,000, more than his basis:
>
> - **Gain:** \$65,000 - \$50,000 = **\$15,000**
> - **His added stock basis:** \$50,000 - \$65,000 + \$15,000 = **\$0**
> - **Bear Co.'s basis in the equipment:** \$50,000 + \$15,000 = **\$65,000**

<MultipleChoice id="MCQ-TCP-00331">

Pat contributes land she has held as an investment for six years (adjusted basis \$30,000, FMV \$100,000) to Kodiak Corp., an S corporation, in exchange for newly issued shares, worth \$100,000, that give her 25% of Kodiak's outstanding stock. No other shareholder transfers property to Kodiak as part of the same plan. What amount of gain does Pat recognize, and what is her basis in the new shares, respectively?

- \$0; \$30,000
  > This applies §351, which requires the transferors to control at least 80% of the corporation immediately afterward. Pat, the only transferor, ends up with 25%.
- \$0; \$100,000
  > This gives Pat an FMV basis without taxing her gain. The shares take an FMV basis only because the exchange is taxable.
- \$70,000; \$30,000
  > This taxes the gain but keeps a carryover basis. In a taxable exchange, the shares Pat receives take a basis equal to their FMV.
- [o] \$70,000; \$100,000
  > Without 80% control, §351 does not apply, so Pat recognizes her \$70,000 gain and takes the shares at their \$100,000 FMV.

Section 351 applies only if the transferors of property control at least 80% of the corporation immediately after the exchange. Pat is the only transferor and owns 25%, so the exchange is taxable: she recognizes a \$70,000 long-term capital gain (\$100,000 - \$30,000), her shares take a \$100,000 basis, and Kodiak's basis in the land is also \$100,000. The S election does not change this, because contributions to an S corporation follow the same §351 rules as contributions to a C corporation.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00332">

Jordan owns all of the stock of Bear Co., an S corporation, and his stock basis is \$40,000. He contributes a warehouse he has owned for 10 years (adjusted basis \$90,000, FMV \$200,000) to Bear Co. in exchange for 100 more shares, and Bear Co. assumes the \$120,000 mortgage on the warehouse. What gain does Jordan recognize, and by what amount does the contribution increase his stock basis, respectively?

- \$0; \$0
  > This treats the contribution as wholly tax-free under §351 and simply stops the added basis at zero. When the liabilities assumed exceed the property's basis, §357(c) taxes the excess.
- \$0; \$90,000
  > This ignores the mortgage. Bear Co.'s assumption of it is treated as money received, which reduces the basis Jordan adds and is gain to the extent it exceeds his basis in the warehouse.
- [o] \$30,000; \$0
  > The \$120,000 liability exceeds Jordan's \$90,000 basis by \$30,000, which is gain, and \$90,000 - \$120,000 + \$30,000 adds nothing to his stock basis.
- \$30,000; \$120,000
  > This adds the gain to the warehouse's basis but does not subtract the liability Bear Co. assumed, which reduces stock basis like money received.

Jordan controls Bear Co., so §351 applies, but under §357(c) he recognizes gain to the extent the liability assumed exceeds his basis in the property: \$120,000 - \$90,000 = \$30,000. The basis he adds to his stock is the warehouse's basis, less the liability assumed, plus the gain recognized: \$90,000 - \$120,000 + \$30,000 = \$0, so his stock basis stays at \$40,000. Bear Co.'s basis in the warehouse is \$90,000 + \$30,000 = \$120,000. The warehouse's FMV enters neither computation.

</MultipleChoice>

---

## Debt Basis {/* #debt-basis */}

<Picture name="signature-is-not-a-loan" />

Here S corporations differ sharply from partnerships. A partner's basis includes a share of the partnership's debts. An S corporation shareholder gets **no** basis from the corporation's debts, even debts the shareholder guarantees. The only debt that counts is **debt basis** from loans the shareholder makes **directly** to the corporation.

| Source of debt | Effect on the shareholder's basis |
|---|---|
| **Corporation borrows from a bank** | None, even if the shareholder guarantees the loan |
| **Shareholder lends directly to the corporation** | Creates debt basis equal to the loan |
| **Shareholder pays on a guarantee** | Creates debt basis only when, and to the extent, the shareholder actually pays |

```drawing
id: FIG-TCP-00067
# Only the shareholder's own money adds debt basis
text: Three ways to fund an S corporation, and what each does to the shareholder's basis. A bank loan adds nothing, even if the shareholder guarantees it. A loan straight from the shareholder adds debt basis equal to the loan. A payment that the shareholder makes on a guarantee adds debt basis for the amount paid.
cards h=220
- ![bank-umbrella] A bank lends ;; No debt basis, even // with a guarantee
- ![friend-loan] The shareholder lends ;; __Debt basis__ equal // to the loan
- ![check] The guarantor pays ;; Debt basis for // the amount paid
```

### Using Debt Basis to Deduct Losses {/* #using-debt-basis-to-deduct-losses */}

Losses reduce stock basis first. Once stock basis reaches zero, further losses reduce debt basis. Losses beyond both are suspended until basis is restored. (Deductible losses must then also clear the at-risk and passive activity limits.)

When more than one kind of loss passes through and basis does not cover them all, the shareholder cannot choose which to deduct. Each loss is allowed in the same proportion, and the rest of each keeps its character while it is suspended. With \$50,000 of basis against a \$60,000 ordinary loss and a \$15,000 long-term capital loss, two-thirds of each is allowed (\$40,000 and \$10,000), and \$20,000 and \$5,000 are suspended.

<MultipleChoice id="MCQ-TCP-00333">

At the start of 2026, Kim, the sole shareholder of Cub Inc., an S corporation, has a stock basis of \$15,000 and holds a \$10,000 note for a 2025 loan to Cub. She has also guaranteed a \$60,000 bank loan to Cub, and in 2026 she pays the bank \$25,000 under the guarantee. Cub's only 2026 item is a \$70,000 ordinary business loss. What amount of the loss can Kim deduct for 2026 under the basis limitation?

- \$15,000
  > This limits the loss to stock basis. Once stock basis is zero, losses reduce debt basis from Kim's direct loan and from her payment on the guarantee.
- \$25,000
  > This counts stock basis and the direct loan but not the \$25,000 Kim paid the bank. A payment on a guarantee creates debt basis when it is made.
- [o] \$50,000
  > Kim has \$15,000 of stock basis, \$10,000 of debt basis from her loan, and \$25,000 of debt basis from her payment on the guarantee.
- \$70,000
  > This counts the whole \$60,000 guarantee as debt basis. A guarantee creates debt basis only to the extent Kim actually pays.

The loss reduces stock basis first and then debt basis. Kim's direct loan gives her \$10,000 of debt basis. Her guarantee gave her none until she paid; her \$25,000 payment makes Cub indebted to her for that amount, so it adds \$25,000 of debt basis. She deducts \$15,000 + \$10,000 + \$25,000 = \$50,000 (before the at-risk and passive limits) and carries \$20,000 forward. The \$35,000 of the bank loan she has not paid still adds nothing.

```drawing
id: FIG-TCP-00572
# The guarantee counts only for the $25,000 that Kim paid
text: A bar. Cub's loss: $70,000: $15,000 (stock basis), $10,000 (her loan), $25,000 (paid to the bank) and $20,000 (carried forward).
stack max=70000 Cub's loss: $70,000
- gray 15000 $15,000 ;; Stock basis
- gray 10000 $10,000 ;; Her loan
- green 25000 $25,000 ;; Paid to the bank
- (hatch) 20000 $20,000 ;; Carried forward
```

</MultipleChoice>

### Restoring Debt Basis and Repayments {/* #restoring-debt-basis-and-repayments */}

<Picture name="refill-the-first-bucket" />

In a later year, the **net increase** (income less losses and distributions) restores **debt basis first**, up to its original amount, before increasing stock basis. If the loan is repaid during a year, that year's net increase restores debt basis effective immediately before the repayment. If the corporation repays the loan in full while debt basis is still reduced, the shareholder recognizes gain equal to the repayment minus the reduced debt basis. A partial repayment is gain in proportion: each dollar repaid carries the same fraction of gain as the loan as a whole (see REG's [S Corporation](../../reg/taxation-of-entities/s-corporation.md#repayment-of-a-shareholder-loan-with-reduced-basis) chapter). The gain is capital if the loan is evidenced by a note, and ordinary if it is an open account advance: an advance with no separate written instrument, which the regulations treat, together with the shareholder's other such advances and repayments, as a single debt while the total owed at year-end is \$25,000 or less.

> **Example:** Dana's stock basis in Bear Co. is \$10,000, and her debt basis is \$25,000 from a direct loan evidenced by a note. Bear Co. allocates a \$30,000 loss to her. The first \$10,000 reduces stock basis to zero, and the next \$20,000 reduces debt basis to \$5,000. If Bear Co. repays the full \$25,000 next year and has no net income that year to restore her debt basis, Dana recognizes a **\$20,000 capital gain** (\$25,000 - \$5,000).

```drawing
id: FIG-TCP-00068
# Debt basis that a loss used comes back as gain
text: Dana's $35,000 of stock and debt basis in Bear Co., and the repayment of her loan, on one scale. The $30,000 loss uses all $10,000 of stock basis and $20,000 of debt basis, which leaves $5,000. When Bear Co. repays the $25,000 loan, $5,000 is tax-free and $20,000 is capital gain.
stack max=35000 A $30,000 loss uses her basis
- (hatch) 10000 $10,000 ;; Stock basis, used
- (hatch) 20000 $20,000 ;; Debt basis, used
- green 5000 $5,000 ;; Debt basis left
stack max=35000 Bear Co. repays her $25,000 loan
- green 5000 $5,000 ;; Tax-free
- gray 20000 $20,000 ;; Capital gain
```

Three years of one loan show how the rules fit together. The loss carried in counts as a loss of the next year, so it comes out of the income before the net increase restores anything.

> **Example:** Tessa owns all of Grizzly Inc., an S corporation. At the start of 2026, her stock basis is \$20,000, and she holds Grizzly's \$40,000 note for a loan she made.
>
> - **2026, a loss:** Grizzly has \$4,000 of tax-exempt interest, distributes \$12,000 to her, pays a \$2,000 fine, and loses \$75,000. Stock basis is \$20,000 + \$4,000 - \$12,000 - \$2,000 = \$10,000 before the loss. The loss uses that \$10,000 and all \$40,000 of debt basis, and \$25,000 is suspended. Grizzly still owes her \$40,000.
> - **2027, a profit:** Grizzly earns \$65,000 and distributes \$10,000. The net increase is \$65,000 - \$10,000 - \$25,000 of suspended loss = \$30,000, which restores debt basis to **\$30,000**. The other \$35,000 of income raises stock basis, which then covers the \$10,000 distribution and the \$25,000 loss, so the cash is tax-free, the loss is deducted, and stock basis ends at \$0.
> - **2028, a repayment:** Grizzly breaks even and repays \$20,000 of the note. Her \$30,000 of basis is 75% of the \$40,000 owed, so \$15,000 is tax-free and **\$5,000** is capital gain, even though the payment is less than her basis. She has \$15,000 of basis in the \$20,000 still owed.
>
> Income in 2028 would have reduced the gain, because that year's net increase restores debt basis just before the repayment. With \$6,000 of income, her basis would be \$36,000, or 90% of the note, and the gain only \$2,000. With \$10,000, the basis would be whole again and there would be no gain.

```drawing
id: FIG-TCP-01174
# A payment smaller than her basis is still part gain
text: Tessa's $40,000 note and the $20,000 that Grizzly Inc. repays, on one scale. Three-quarters of the note, $30,000, has basis, and $10,000 does not. So $15,000 of the payment is tax-free, and $5,000 is capital gain.
slide: tcp/7.10/back/2
stack max=40000 Tessa's note: $40,000
- gray 30000 $30,000 ;; With basis
- green 10000 $10,000 ;; Without basis
stack max=40000 Repaid in 2028: $20,000
- gray 15000 $15,000 ;; Tax-free
- green 5000 $5,000 ;; Capital gain
```

:::warning

A guarantee is not an economic outlay. Candidates often add a guaranteed bank loan to an S shareholder's basis because they are thinking of partnership rules. For an S corporation, only a direct loan from the shareholder, or an actual payment on the guarantee, creates debt basis.

:::

<MultipleChoice id="MCQ-TCP-00334">

In 2024, Dana advanced \$20,000 to Bear Co., her wholly owned S corporation, without a note or any other written instrument; it is her only loan to Bear Co. Losses in 2025 reduced her stock basis to zero and her debt basis to \$8,000. In 2026, Bear Co. has no income, loss, or distributions, and it repays \$10,000 of the advance. What income does Dana report on the repayment?

- \$2,000 of ordinary income
  > This subtracts all \$8,000 of debt basis from the \$10,000 repayment. A partial repayment recovers basis in proportion: \$8,000 / \$20,000, or 40%, of each dollar repaid.
- [o] \$6,000 of ordinary income
  > Debt basis is 40% of the balance, so 40% of the repayment is tax-free and \$6,000 is income, ordinary because the advance has no written instrument.
- \$6,000 of capital gain
  > This gets the amount right but not the character. Gain on repaying an open account advance is ordinary; only a loan evidenced by a note gives capital gain.
- \$10,000 of ordinary income
  > This treats the whole repayment as income. Dana still has \$8,000 of debt basis, and a proportionate part of it comes back tax-free.

Debt basis is \$8,000 on a \$20,000 balance, so each dollar repaid carries 40 cents of basis and 60 cents of income: \$10,000 × 60% = \$6,000. An advance with no written instrument is open account debt, and its repayment is not a sale or exchange, so the income is ordinary. Had Dana taken a note, the same \$6,000 would be capital gain. Her debt basis in the remaining \$10,000 balance is \$4,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00335">

Dana owns all of the stock of Bear Co., an S corporation, and holds its \$25,000, 6% note for a loan she made in 2024. Losses in 2025 reduced her stock basis to zero and her debt basis to \$5,000. For 2026, Bear Co. has \$12,000 of ordinary business income and no other items or distributions, and in December it repays the \$25,000 of principal. What gain does Dana recognize on the repayment?

- \$0
  > This treats the repayment of principal as tax-free. Dana's debt basis is less than the \$25,000 repaid even after the year's income restores it, and the difference is gain.
- [o] \$8,000
  > The \$12,000 of income restores debt basis to \$17,000 immediately before the repayment, so \$25,000 - \$17,000 is gain.
- \$13,000
  > This restores debt basis by the year's income but starts from zero, leaving out the \$5,000 of debt basis Dana still had.
- \$20,000
  > This adds the year's income to stock basis, or restores debt basis only after the repayment. Net income restores debt basis first, effective immediately before the repayment.

In a year when the loan is repaid, the year's net income restores debt basis first, effective immediately before the repayment. Bear Co.'s \$12,000 of income raises Dana's debt basis from \$5,000 to \$17,000, still below the note's \$25,000 face, so none of it goes to stock basis. The \$25,000 repayment then produces \$25,000 - \$17,000 = \$8,000 of gain, capital gain because the loan is evidenced by a note. Her stock basis stays at zero, and the interest on the note is ordinary income reported separately.

</MultipleChoice>

---

## Distributions {/* #distributions */}

### Cash Distributions {/* #cash-distributions */}

<Picture name="layer-cake" />

For most S corporations, distributions are simple: they are tax-free to the extent of stock basis, and any excess is capital gain. The complication arises only when the corporation was once a C corporation and still has **accumulated earnings and profits (AE&P)** from those years. Then distributions come out in this order:

| Order | Source | Treatment |
|---|---|---|
| 1 | **Accumulated adjustments account (AAA)**, which tracks income taxed to shareholders during the S years | Tax-free to the extent of stock basis; any excess is capital gain |
| 2 | **AE&P** from C corporation years | **Taxable dividend** |
| 3 | Remaining stock basis | Tax-free return of capital |
| 4 | Any excess | Capital gain |

The order makes sense once you see what each layer represents. AAA is income the shareholders were already taxed on, so it comes out first and tax-free. AE&P was never taxed to the shareholders, so it is a dividend. The corporation can elect to reverse the first two layers; that planning choice is covered in [Tax Planning for S Corporations](../entity-tax-planning/tax-planning-for-s-corporations.md).

Two details decide the numbers. AAA, like stock basis, is increased by the year's income before the year's distributions are applied, so current-year income can come out tax-free. And the part of a distribution that is a dividend out of AE&P does **not** reduce stock basis, because the shareholder is taxed on it.

> **Example:** Bear Co. was a C corporation before its S election and still has \$20,000 of AE&P. At the start of the year, its AAA is \$5,000 and Jordan, its only shareholder, has a stock basis of \$15,000. Bear Co. earns \$25,000 of ordinary income and distributes \$65,000 to Jordan. The income raises AAA to \$30,000 and stock basis to \$40,000. The first \$30,000 comes from AAA, tax-free, and reduces basis to \$10,000. The next \$20,000 is a dividend from AE&P and leaves basis alone. The last \$15,000 returns the remaining \$10,000 of basis tax-free, and the other **\$5,000 is capital gain**.

<MultipleChoice id="MCQ-TCP-00336">

At the start of 2026, Grizzly Inc., an S corporation, has an AAA of \$10,000 and accumulated E&P of \$30,000, and Sam, its sole shareholder, has a stock basis of \$25,000. For 2026, Grizzly reports only \$40,000 of ordinary business income and distributes \$105,000 of cash to Sam, with no election to change the order of distributions. What amounts should Sam report as dividend income and as capital gain, respectively?

- \$0; \$40,000
  > This treats Grizzly as if it had no AE&P, so the distribution is tax-free up to the \$65,000 basis and the rest is capital gain. Because Grizzly still has AE&P from its C years, the part of the distribution beyond AAA is a dividend first.
- [o] \$30,000; \$10,000
  > The first \$50,000 comes from AAA tax-free and leaves \$15,000 of basis, the next \$30,000 is a dividend from AE&P, and the last \$25,000 is a \$15,000 return of basis and \$10,000 of capital gain.
- \$30,000; \$25,000
  > This reduces stock basis by the \$30,000 dividend as well, leaving no basis for the last \$25,000. The dividend part of a distribution is taxed to Sam, so it does not reduce his stock basis.
- \$30,000; \$50,000
  > This applies the distribution before the year's income, using the beginning AAA of \$10,000 and beginning basis of \$25,000. Income increases both AAA and stock basis before distributions are applied.

The year's \$40,000 of income comes first: it raises AAA to \$50,000 and Sam's stock basis to \$65,000. The \$105,000 distribution then comes out in layers. The first \$50,000 is from AAA and is tax-free, reducing basis to \$15,000. The next \$30,000 exhausts AE&P and is a dividend, which does not reduce basis. The remaining \$25,000 is a return of the last \$15,000 of basis, and the \$10,000 excess is capital gain. Sam reports a \$30,000 dividend and a \$10,000 capital gain, and his stock basis ends at zero.

```drawing
id: FIG-TCP-00575
# The distribution comes out in four layers
text: A bar. Cash to Sam: $105,000: $50,000 (AAA: tax-free), $30,000 (E&P: dividend), $15,000 (last of the basis) and $10,000 (capital gain).
stack max=105000 Cash to Sam: $105,000
- gray 50000 $50,000 ;; AAA: tax-free
- green 30000 $30,000 ;; E&P: dividend
- gray 15000 $15,000 ;; Last of // the basis
- green 10000 $10,000 ;; Capital // gain
```

</MultipleChoice>

#### What AAA Leaves Out {/* #what-aaa-leaves-out */}

<Picture name="ledger" />

AAA looks like stock basis, but it is a corporate account, reported on Schedule M-2 of Form 1120-S, and it measures something narrower: roughly, the taxable income the shareholders have already been taxed on and not yet taken out. It moves with most of the items that move basis, with three differences that matter most when the corporation has AE&P (§1368(e)(1)). First, tax-exempt income and the expenses related to it never enter AAA. They still increase and decrease stock basis, and the corporation tracks them in the other adjustments account (OAA), but they cannot carry a distribution out ahead of AE&P. Second, contributions of money or property increase stock basis but not AAA, because they are not income at all. Third, AAA can go below zero: distributions cannot reduce it below zero, but losses can.

As a result, a distribution that stock basis covers in full can still be partly a dividend, because the dividend layer begins where AAA ends, not where basis ends. A reviewer checks that Schedule M-2 shows tax-exempt income in OAA and that AAA rose only with taxable items.

> **Example:** Cub Inc. has AE&P of \$10,000 and starts the year with AAA of \$5,000. It earns \$20,000 of ordinary income and \$4,000 of tax-exempt interest, and Kim, its only shareholder, contributes \$30,000. AAA rises only to \$25,000, though Kim's stock basis rises by \$54,000. A \$40,000 distribution therefore takes \$25,000 from AAA and \$10,000 from AE&P as a dividend, and only the last \$5,000 is a tax-free return of basis.

<MultipleChoice id="MCQ-TCP-00337">

At the start of 2026, Panda Industries, an S corporation, has an AAA of \$20,000 and accumulated E&P of \$30,000, and Dana, its sole shareholder, has a stock basis of \$50,000. For 2026, Panda reports \$40,000 of ordinary business income and \$6,000 of tax-exempt interest and distributes \$75,000 of cash to Dana, with no election to change the order of distributions. What amount is a dividend, and what is Dana's stock basis at December 31, 2026, respectively?

- \$0; \$21,000
  > This treats the whole distribution as a return of basis, the rule for an S corporation without AE&P. Panda's AE&P makes the part beyond AAA a dividend.
- \$9,000; \$30,000
  > This adds the tax-exempt interest to AAA. Tax-exempt income increases stock basis but goes to the other adjustments account, not AAA.
- \$15,000; \$21,000
  > This reduces stock basis by the dividend part too. A distribution taxed as a dividend out of AE&P does not reduce stock basis.
- [o] \$15,000; \$36,000
  > AAA is \$60,000 after the ordinary income, so \$15,000 of the \$75,000 comes out of AE&P as a dividend; basis of \$96,000 falls only by the \$60,000 from AAA.

The ordinary income raises AAA from \$20,000 to \$60,000; the tax-exempt interest does not enter AAA. The first \$60,000 of the distribution comes from AAA, tax-free, and the remaining \$15,000 comes from AE&P as a dividend, leaving \$15,000 of AE&P. Dana's stock basis rises to \$96,000 with both kinds of income, and only the \$60,000 from AAA reduces it, so it ends at \$36,000. The tax-exempt interest stays in basis and in the other adjustments account; it can come out tax-free only after AE&P is gone.

```drawing
id: FIG-TCP-00576
# Only the part from AAA comes off Dana's basis
text: Bars to compare. Cash to Dana: $75,000: $60,000 (AAA: tax-free) and $15,000 (dividend). Dana's stock basis with the year's income: $96,000: $60,000 (comes off) and $36,000 (left).
stack max=96000 Cash to Dana: $75,000
- gray 60000 $60,000 ;; AAA: tax-free
- green 15000 $15,000 ;; Dividend
stack max=96000 Dana's stock basis with the year's income: $96,000
- gray 60000 $60,000 ;; Comes off
- green 36000 $36,000 ;; Left
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00338">

At the start of 2026, Bear Co., an S corporation, has an AAA of \$10,000 and accumulated E&P of \$25,000, and Jordan, its sole shareholder, has a stock basis of \$15,000. In 2026, Jordan contributes \$40,000 of cash, and Bear Co. reports \$20,000 of ordinary business income and distributes \$60,000 of cash to Jordan, with no election to change the order of distributions. What amount is a dividend, and what is Jordan's stock basis at December 31, 2026, respectively?

- \$0; \$15,000
  > This adds Jordan's \$40,000 contribution to AAA, which would then cover the whole distribution. A contribution increases stock basis, but AAA grows only with the corporation's income.
- \$25,000; \$15,000
  > This reduces stock basis by the dividend part too. The \$25,000 taxed as a dividend out of AE&P does not reduce basis.
- [o] \$25,000; \$40,000
  > AAA of \$30,000 covers the first \$30,000, AE&P makes the next \$25,000 a dividend, and the last \$5,000 is a return of basis, so basis ends at \$75,000 - \$35,000.
- \$30,000; \$45,000
  > This treats everything beyond AAA as a dividend. Only \$25,000 of AE&P is available; the last \$5,000 is a tax-free return of basis.

AAA starts at \$10,000 and rises by the \$20,000 of income to \$30,000; Jordan's contribution raises his stock basis but not AAA. The \$60,000 distribution comes out of AAA first (\$30,000, tax-free), then AE&P (\$25,000, a dividend that exhausts it), then the remaining stock basis (\$5,000, tax-free). Jordan's basis of \$15,000 + \$40,000 + \$20,000 = \$75,000 falls by the \$35,000 that came from AAA and from basis, to \$40,000.

</MultipleChoice>

### Distributions of Noncash Property {/* #distributions-of-noncash-property */}

<Picture name="tractor-to-the-owner" />

An S corporation that distributes appreciated property recognizes **gain** as if it sold the property at FMV, just as a C corporation would. The difference is that the gain passes through to the shareholders and increases their stock basis before the distribution reduces it. Loss on depreciated property is **not** recognized. The shareholder's basis in the property is its **FMV**.

> **Example:** Bear Co., an S corporation owned entirely by Jordan, distributes equipment (FMV \$45,000, adjusted basis \$20,000). Jordan's stock basis before the distribution is \$30,000. Bear Co. recognizes a \$25,000 gain (ordinary §1245 recapture, because the drop in basis came from depreciation), which passes through and raises Jordan's basis to \$55,000. The \$45,000 distribution then reduces it to **\$10,000**. Jordan's basis in the equipment is **\$45,000**.
>
> Had Jordan started with a stock basis of only \$15,000, the gain would have raised it to \$40,000, and the last \$5,000 of the distribution would have been a capital gain, as it is when a cash distribution exceeds stock basis. His basis in the equipment would still be \$45,000.

```drawing
id: FIG-TCP-00069
# The corporation's gain goes in before the value comes out
text: Jordan's stock basis when Bear Co. distributes equipment to him. It starts at $30,000. Bear Co.'s $25,000 gain on the equipment goes in first and raises it to $55,000. Then the equipment's $45,000 of fair market value comes out, which leaves $10,000.
bridge h=380 $
- (start) Basis // before | 30000
- Bear Co.'s // gain | +25000
- Equipment's // value | -45000
- (total) Basis // after | 10000
[phone]
bridge h=380 $
- (start) Before | 30000
- Gain | +25000
- Value | -45000
- (total) After | 10000
```

<MultipleChoice id="MCQ-TCP-00339">

Polar Inc., an S corporation that has never been a C corporation, is owned entirely by Alex. Polar distributes to Alex land it has held as an investment for six years (FMV \$70,000, adjusted basis \$40,000). Polar has no other items for the year, and Alex's stock basis before the distribution is \$60,000. What are Alex's basis in the land and his stock basis immediately after the distribution, respectively?

- \$40,000; \$20,000
  > This treats the distribution like one from a partnership: no gain to Polar and a carryover basis for Alex. An S corporation recognizes gain on distributing appreciated property, and the shareholder takes the property at FMV.
- \$40,000; \$50,000
  > This passes through Polar's gain but then measures the distribution, and Alex's basis in the land, at Polar's \$40,000 basis. An S corporation's property distribution reduces stock basis by the property's FMV, and the shareholder's basis in the property is FMV.
- \$70,000; \$0
  > This skips the pass-through of Polar's \$30,000 gain, so the \$70,000 distribution exceeds the \$60,000 basis by \$10,000. The gain increases Alex's stock basis before the distribution reduces it.
- [o] \$70,000; \$20,000
  > Polar's \$30,000 gain raises Alex's stock basis to \$90,000, and the distribution at FMV reduces it to \$20,000. Alex takes the land at its \$70,000 FMV.

Polar recognizes gain as if it sold the land for its \$70,000 FMV (§311(b)), a \$30,000 long-term capital gain that passes through to Alex and raises his stock basis from \$60,000 to \$90,000. The distribution then reduces basis by the land's FMV, leaving \$20,000, and Alex's basis in the land is its \$70,000 FMV. Alex is taxed once, on the \$30,000 of appreciation.

```drawing
id: FIG-TCP-00578
# The land takes its full value out of Alex's basis
text: Bars to compare. Stock basis with Polar's gain: $90,000: $60,000 (before) and $30,000 (Polar's gain). After the distribution: $70,000 (goes to the land, at its FMV) and $20,000 (left).
stack max=90000 Stock basis with Polar's gain: $90,000
- gray 60000 $60,000 ;; Before
- green 30000 $30,000 ;; Polar's gain
stack max=90000 After the distribution
- gray 70000 $70,000 ;; Goes to the land, at its FMV
- green 20000 $20,000 ;; Left
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00340">

Bear Co., an S corporation that has never been a C corporation, is owned entirely by Jordan, whose stock basis is \$70,000. Bear Co. distributes to Jordan a parcel of land it has held as an investment for three years, which has fallen in value (FMV \$30,000, adjusted basis \$50,000). Bear Co. has no other items for the year. What are Jordan's stock basis immediately after the distribution and his basis in the land, respectively?

- \$20,000; \$30,000
  > This lets Bear Co. recognize the \$20,000 loss, which then passes through and reduces Jordan's stock basis. A corporation does not recognize a loss on distributing property.
- \$20,000; \$50,000
  > This applies the partnership rules: a carryover basis for the land and stock basis reduced by Bear Co.'s basis. An S corporation shareholder takes distributed property at FMV.
- [o] \$40,000; \$30,000
  > Bear Co. recognizes no loss, the distribution reduces Jordan's stock basis by the land's \$30,000 FMV, and he takes the land at FMV.
- \$40,000; \$50,000
  > This keeps Bear Co.'s basis in the land, as if the unrecognized loss were saved in it. A shareholder's basis in distributed property is its FMV, so the loss disappears.

An S corporation recognizes gain, but not loss, when it distributes property. Bear Co.'s \$20,000 decline in value goes unrecognized, so nothing passes through to Jordan. The distribution reduces his stock basis by the land's \$30,000 FMV, from \$70,000 to \$40,000, and he takes the land at its \$30,000 FMV. No one ever deducts the \$20,000 loss; Bear Co. could have kept it by selling the land and distributing the cash.

```drawing
id: FIG-TCP-00579
# The fall in value drops out, and no one deducts it
text: Bars to compare. Bear Co.'s basis in the land: $50,000: $50,000. Jordan's basis in the land: its FMV: $30,000 and $20,000 (lost). Stock basis falls by the same $30,000, from $70,000 to $40,000.
stack max=50000 Bear Co.'s basis in the land: $50,000
- gray 50000 $50,000
stack max=50000 Jordan's basis in the land: its FMV
- green 30000 $30,000
- (hatch) 20000 $20,000 ;; __Lost__
small Stock basis falls by the same $30,000, from $70,000 to $40,000.
```

</MultipleChoice>

### Liquidating Distributions {/* #liquidating-distributions */}

In a complete liquidation, the S corporation recognizes gain and loss on its assets as if it sold them at FMV (§336). That gain or loss passes through and adjusts stock basis first. Then each shareholder treats the distribution as payment for the stock and recognizes **capital gain or loss** equal to the FMV received minus the adjusted stock basis (§331). The shareholder's basis in the property received is FMV. If the corporation converted from C status within the last 5 years, the built-in gains tax may also apply at the entity level (see [Tax Planning for S Corporations](../entity-tax-planning/tax-planning-for-s-corporations.md)). The C corporation limits on liquidation losses apply as well: no loss is recognized on property distributed to a shareholder who owns more than 50% if the distribution is not pro rata or the corporation acquired the property in a §351 transfer or as a contribution to capital during the 5 years before the distribution (see [C Corporations](./c-corporations.md#liquidating-distributions)).

> **Example:** Polar Inc., an S corporation owned entirely by Alex, liquidates by distributing land (FMV \$300,000, basis \$120,000). Alex's stock basis is \$100,000. Polar's \$180,000 gain passes through and raises Alex's basis to \$280,000. Alex then receives land worth \$300,000 and recognizes a **\$20,000 capital gain**. In total Alex is taxed on \$200,000, which is exactly the land's value minus his original basis. There is one level of tax, not two.

Loss property works the other way around. In a liquidation, unlike an ordinary distribution, the corporation recognizes the loss, which passes through and lowers stock basis first.

> **Example:** Kodiak Corp., an S corporation owned entirely by Tessa, liquidates with \$45,000 of cash and land (FMV \$35,000, basis \$60,000) that it bought eight years ago. Tessa's stock basis is \$90,000. The \$25,000 loss passes through and lowers it to \$65,000. She receives \$80,000 in all, so she has a \$15,000 capital gain on the stock. Together, she has a \$10,000 net loss, which is the \$80,000 she received minus her original \$90,000.

**Watch the character.** The two steps always add up to the same total, but they may not be the same kind of income. The gain that passes through keeps the character it had in the corporation, while the gain or loss on the stock is always capital. When ordinary income passes through and the stock then shows a loss, an individual can set only \$3,000 a year of the capital loss against the ordinary income.

> **Example:** Kodiak Corp. liquidates with \$20,000 of cash and one property (FMV \$240,000, basis \$140,000). Tessa's stock basis is \$180,000, and she has no other capital gains or losses. The \$100,000 gain raises her basis to \$280,000, she receives \$260,000, and she has a \$20,000 capital loss on the stock.
>
> - **If the property is land held as an investment,** the \$100,000 is capital gain, the \$20,000 loss offsets it, and she is taxed on \$80,000.
> - **If the property is a machine** whose whole gain comes from depreciation, the \$100,000 is ordinary income. Only \$3,000 of the loss counts this year, so she is taxed on \$97,000 and carries \$17,000 of capital loss forward.

```drawing
id: FIG-TCP-01175
# The same $20,000 loss helps less against a machine
text: Two bars of $100,000, the gain that passes through to Tessa. With land, the whole $20,000 loss on her stock counts, and $80,000 is taxed. With a machine, only $3,000 of it counts this year, and $97,000 is taxed.
stack max=100000 Land: a $100,000 capital gain
- green 80000 $80,000 ;; Taxed
- (hatch) 20000 $20,000 ;; Offset by the loss
stack max=100000 A machine: $100,000 of ordinary income
- green 97000 $97,000 ;; Taxed this year
- (hatch) 3000 $3,000 ;; Offset
```

<MultipleChoice id="MCQ-TCP-00341">

In 2026, Bear Co., which has always been an S corporation, liquidates, distributing \$30,000 of cash and land held as an investment for eight years (FMV \$200,000, adjusted basis \$120,000) to Jordan, its sole shareholder, whose stock basis is \$250,000. Bear Co. has no liabilities and no other assets or items for the year. What amounts of gain passed through from Bear Co. and of capital loss on his stock should Jordan report, respectively?

- \$0; \$20,000
  > This treats the liquidation as if Bear Co. recognized no gain, as a partnership would not. A liquidating S corporation recognizes gain as if it sold the land at FMV, and the gain passes through.
- \$80,000; \$0
  > This recognizes no loss on the stock, as in a partnership liquidation that includes land. A shareholder's gain or loss in a corporate liquidation is recognized under §331, whatever property is received.
- \$80,000; \$20,000
  > This passes the gain through but does not add it to Jordan's stock basis before measuring the loss. The pass-through gain increases basis first.
- [o] \$80,000; \$100,000
  > Bear Co.'s \$80,000 gain on the land passes through and raises Jordan's basis to \$330,000, and he receives \$230,000 for stock with that basis.

Bear Co. recognizes gain as if it sold the land for its \$200,000 FMV (§336): \$80,000 of long-term capital gain, which passes through to Jordan and raises his stock basis from \$250,000 to \$330,000. Jordan then treats the \$230,000 he receives, \$30,000 of cash and land worth \$200,000, as payment for his stock (§331) and recognizes a \$100,000 capital loss. Together, the \$80,000 gain and the \$100,000 loss equal what he received less his original basis: \$230,000 - \$250,000, a \$20,000 net loss. His basis in the land is its \$200,000 FMV.

```drawing
id: FIG-TCP-00580
# Bear Co.'s gain goes into the basis, so Jordan has a loss
text: Bars to compare. Jordan's stock basis: $330,000: $250,000 (before) and $80,000 (Bear Co.'s gain). What Jordan receives: $230,000: $30,000 (cash), $200,000 (land) and $100,000 (capital loss).
stack max=330000 Jordan's stock basis: $330,000
- gray 250000 $250,000 ;; Before
- green 80000 $80,000 ;; Bear Co.'s gain
stack max=330000 What Jordan receives: $230,000
- gray 30000 $30,000 ;; Cash
- gray 200000 $200,000 ;; Land
- (hatch) 100000 $100,000 ;; Capital loss
```

</MultipleChoice>

#### Liabilities in a Liquidation {/* #liabilities-in-a-liquidation */}

<Picture name="office" />

Property distributed in a liquidation often comes with a mortgage, and the liability enters the computation on both sides. At the corporate level, the property is treated as sold at its FMV, and if the shareholder assumes a liability or takes the property subject to it, the FMV is treated as no less than the liability (§336(b)). A building worth \$80,000 and subject to a \$100,000 nonrecourse mortgage is therefore treated as sold for \$100,000. At the shareholder level, the amount realized for the stock is the FMV of the money and property received minus the liabilities the shareholder assumes or takes the property subject to, because the shareholder will be the one to pay them. The shareholder's basis in the property is still its full FMV, since the liability is part of what the shareholder paid for it.

> **Example:** Grizzly Inc., an S corporation owned entirely by Sam, liquidates by distributing a building (FMV \$500,000, basis \$200,000) that Sam takes subject to a \$150,000 mortgage, along with \$20,000 of cash. Sam's stock basis is \$100,000. Grizzly's \$300,000 gain passes through and raises his basis to \$400,000. His amount realized is \$500,000 + \$20,000 - \$150,000 = \$370,000, so he recognizes a \$30,000 capital loss, and his basis in the building is \$500,000.

<MultipleChoice id="MCQ-TCP-00342">

Kodiak Corp., an S corporation since it was formed, is owned entirely by Pat, whose stock basis is \$40,000. In 2026 Kodiak liquidates, distributing to Pat \$10,000 of cash and land it has held as an investment for five years (FMV \$150,000, adjusted basis \$90,000), which Pat takes subject to a \$50,000 mortgage. Kodiak has no other assets, liabilities, or items for the year. What gain does Pat recognize on her stock?

- [o] \$10,000
  > Kodiak's \$60,000 gain raises Pat's basis to \$100,000, and she realizes \$110,000: \$160,000 of cash and land less the \$50,000 mortgage she takes on.
- \$60,000
  > This ignores the mortgage. Pat takes the land subject to it, so it reduces what she receives for her stock.
- \$70,000
  > This leaves Kodiak's \$60,000 gain out of Pat's basis. The gain passes through and increases her stock basis before she measures her gain on the stock.
- \$110,000
  > This adds the mortgage to the amount realized, as if Pat were relieved of it. She takes the land subject to the mortgage, so it is subtracted.

Kodiak recognizes gain as if it sold the land for its \$150,000 FMV (§336), a \$60,000 long-term capital gain that passes through to Pat and raises her stock basis to \$100,000. Pat receives \$10,000 of cash and land worth \$150,000, but she takes the land subject to the \$50,000 mortgage, so her amount realized is \$110,000 and her capital gain on the stock is \$10,000 (§331). Her basis in the land is its full \$150,000 FMV. In total she is taxed on \$70,000, the \$110,000 of net value she received less her original \$40,000 basis.

</MultipleChoice>

---

## Allocating Income After a Shareholder Sells {/* #allocating-income-after-a-shareholder-sells */}

<Picture name="calendar" />

When a shareholder sells stock during the year, the corporation's items are allocated **per share, per day**. The selling shareholder is treated as owning the stock on the day of the sale. If the seller's entire interest ends, the corporation and all affected shareholders can instead elect to **close the books** as of the sale date and allocate actual results to each period.

> **Example:** Cub Entertainment, an S corporation with \$365,000 of ordinary income for the year, has one shareholder, Marcus. Marcus sells all of his stock to Pat on July 1, the 182nd day of the year. Under the per-day method, Marcus is allocated 182/365 × \$365,000 = **\$182,000**, and Pat is allocated 183/365 × \$365,000 = **\$183,000**.

```drawing
id: FIG-TCP-00070
# The seller's share runs through the day of the sale
text: Cub Entertainment's year of 365 days and $365,000 of income. Marcus sells his stock to Pat on July 1, day 182. Marcus is taxed on the 182 days through the sale, or $182,000. Pat is taxed on the 183 days after it, or $183,000.
timeline 0..365 pad=60
- span green 0..182 Marcus: $182,000
- span gray 182..365 Pat: $183,000
- 182 w=520 July 1, day 182 ;; Marcus sells to Pat
```

The daily rule covers every item on Schedule K-1, not only business income. A gain that the corporation has in December is spread over the whole year too, so a shareholder who sold in May reports part of it. Closing the books would leave it with the buyer.

A shareholder who sells only some shares keeps earning on the rest, so count the days for each number of shares held.

> **Example:** Riley owns 60 of the 100 shares of Koala Corp., an S corporation that earns \$730,000 for the year, or \$20 per share, per day. On the 200th day, Riley sells 10 shares.
>
> - **Days 1 to 200:** 60 shares × 200 days × \$20 = \$240,000
> - **Days 201 to 365:** 50 shares × 165 days × \$20 = \$165,000
> - **Riley's income:** **\$405,000**
>
> Riley still owns stock, so the election to close the books when a shareholder's entire interest ends is not available.

When the seller's whole interest does end, the **affected shareholders** who have to agree are the seller and the buyers of the shares. Another shareholder, whose share of the year's income is the same either way, does not have to agree unless the corporation itself bought the seller's shares.

<MultipleChoice id="MCQ-TCP-00343">

Kodiak Corp., a calendar-year S corporation, has 1,000 shares outstanding: Dana owns 500 and Sam owns 500. On April 10, 2026, the 100th day of the year, Sam sells all of his shares to Pat. Kodiak's ordinary business income for 2026 is \$730,000, of which \$150,000 was earned through April 10. Kodiak and its shareholders do not elect to close the books. What amount of Kodiak's 2026 ordinary business income is allocated to Sam?

- \$75,000
  > This is half of the income actually earned through April 10, which is the result of closing the books. Without that election, income is allocated per share, per day.
- \$99,000
  > This counts only the 99 days before the sale. The seller is treated as owning the stock on the day of the sale, so Sam's period runs through April 10.
- [o] \$100,000
  > Sam's 500 shares earn half of \$2,000 a day (\$730,000 ÷ 365) for the 100 days through the sale date: \$1,000 × 100 = \$100,000.
- \$365,000
  > This is half of the full year's income, as if Sam had owned his shares all year. Pat owned them for the 265 days after the sale, and that income is allocated to Pat.

Without an election to close the books, an S corporation allocates each item per share, per day, and the seller is treated as the owner on the day of the sale. Kodiak's income is \$2,000 a day, and Sam's shares are half of the stock, so they carry \$1,000 a day. Sam owned them for days 1 through 100, so he is allocated \$100,000, and Pat is allocated \$1,000 × 265 = \$265,000. Dana's \$365,000 share is not affected by the sale.

```drawing
id: FIG-TCP-00582
# Sam's half of the income stops with day 100
text: A timeline. April 10, day 100: Sam sells to Pat. A period: Sam: $100,000. A period: Pat: $265,000. Half of the stock earns $1,000 a day.
timeline 0..365 pad=60
- 100 w=520 __April 10, day 100__ ;; Sam sells to Pat
- span green 0..100 Sam: $100,000
- span gray 100..365 Pat: $265,000
small Half of the stock earns $1,000 a day.
```

</MultipleChoice>

### The Seller's and the Buyer's Basis {/* #the-sellers-and-the-buyers-basis */}

The allocation also sets each party's basis. For the seller, the items allocated to the shares sold, figured per share, per day through the sale date (or from the closed books), adjust their basis immediately before the sale (Reg. §1.1367-1(d)(1)). Distributions the seller received on those shares earlier in the year reduce it too, in the usual order. The seller's gain or loss is the price minus that adjusted basis, so every dollar of income allocated to the seller raises basis and lowers the gain by the same amount. The seller is taxed once on the value built up during the year, partly as income on the final K-1 and partly as gain on the sale.

The buyer starts with cost. The items allocated to the buyer's shares for the days after the sale, beginning the day after the sale date, then adjust that basis in the usual way, and the buyer reports them from a K-1 for the year.

> **Example:** Cub Inc. earns \$730,000 for the year. On the 73rd day, Pat, who owns 50 of Cub's 100 shares with a basis of \$30,000, sells all of them for \$120,000. Her shares earn \$1,000 a day, so Pat is allocated \$73,000, her basis rises to \$103,000, and she recognizes a \$17,000 gain. The buyer's \$120,000 cost rises by \$292,000 for the remaining 292 days, to \$412,000.

Closing the books would change the kind of income Pat reports, but not the total. Suppose that only \$40,000 of Cub's \$730,000 was earned through the 73rd day, so that Pat's half of it is \$20,000:

| Pat reports | Per share, per day | Books closed |
|---|---:|---:|
| Ordinary business income | \$73,000 | \$20,000 |
| Gain on the stock | \$17,000 | \$70,000 |
| **Total** | **\$90,000** | **\$90,000** |

With \$53,000 less income, Pat's basis is \$53,000 lower and the gain is \$53,000 higher. A seller who has held the stock for more than a year therefore usually wants the books closed after a slow start to the year, because the gain is taxed at long-term capital gain rates. The buyer usually does not, because the \$53,000 of business income moves to the buyer, whose allocation rises from \$292,000 to \$345,000. That is why the election takes the agreement of both.

<MultipleChoice id="MCQ-TCP-00344">

Marcus owns 400 of the 1,000 shares of Cub Entertainment, a calendar-year S corporation with no accumulated E&P, with a basis of \$90,000 at the start of 2026. In February, Cub distributes \$8,000 to him. On March 1, the 60th day of the year, he sells all of his shares to Taylor for \$180,000. Cub's 2026 ordinary business income is \$365,000, and no one elects to close the books. What gain does Marcus recognize on the sale?

- [o] \$74,000
  > Marcus's shares are allocated \$24,000 of income for the 60 days through the sale, and his basis is \$90,000 + \$24,000 - \$8,000 = \$106,000.
- \$74,400
  > This allocates income for only 59 days. The seller is treated as owning the stock on the day of the sale, so Marcus's period runs through March 1.
- \$90,000
  > This uses Marcus's basis at the start of the year. His share of the year's income through the sale date and the February distribution adjust basis immediately before the sale.
- \$98,000
  > This subtracts the distribution but leaves out the \$24,000 of income allocated to Marcus, which increases his basis before the sale.

Cub earns \$1,000 a day, and Marcus's 400 shares carry 40% of it, or \$400 a day. He owned them for days 1 through 60, so his final K-1 allocates him \$24,000 of ordinary income. That income increases the basis of the shares immediately before the sale, and the February distribution, which was tax-free, reduces it: \$90,000 + \$24,000 - \$8,000 = \$106,000. Selling for \$180,000, Marcus recognizes a \$74,000 capital gain. Taylor is allocated the income for the other 305 days.

```drawing
id: FIG-TCP-00583
# Sixty days of income come off the gain
text: A running total: Price, $180,000; basis on January 1, minus $90,000; income for 60 days, minus $24,000; distribution, plus $8,000; gain, $74,000.
bridge h=360 $
- (start) Price | 180000
- Basis on // January 1 | -90000
- Income for // 60 days | -24000
- Distribution | +8000
- (total) Gain | 74000
[phone]
table | Amount
- Price | $180,000
- Basis on January 1 | (90,000)
- Income for 60 days | (24,000)
- Distribution | 8,000
- (total) Gain | $74,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00345">

Polar Inc., a calendar-year S corporation, has 1,000 shares outstanding. On August 9, 2026, the 221st day of the year, Kim buys 250 shares from another shareholder for \$400,000. Polar's ordinary business income for 2026 is \$1,460,000, it makes no distributions after August 9, and no one elects to close the books. What is Kim's stock basis at December 31, 2026?

- \$400,000
  > This stops at Kim's cost. Her share of Polar's income for the days she owned the shares increases her basis.
- [o] \$544,000
  > Kim's 250 shares earn \$1,000 a day, and she owned them for the 144 days after August 9, so her \$400,000 cost rises by \$144,000.
- \$545,000
  > This gives Kim the day of the purchase. The seller is treated as owning the shares on the day of the sale, so Kim's period starts on August 10.
- \$765,000
  > This allocates a full year of income to Kim's 250 shares. The income for the 221 days through August 9 belongs to the seller.

Polar earns \$4,000 a day (\$1,460,000 / 365), and 250 of its 1,000 shares carry a quarter of it, \$1,000 a day. The seller is treated as owning the shares through the day of the sale, so Kim owns them for the 144 days from August 10 through December 31 and is allocated \$144,000. Her basis is her \$400,000 cost plus that income, or \$544,000. The seller's shares are allocated \$221,000 for the days before the sale, which adjusts the seller's basis before the sale.

</MultipleChoice>

---

## Reviewing Stock and Debt Basis Schedules {/* #reviewing-stock-and-debt-basis-schedules */}

<Picture name="notes-check" />

The blueprint also asks you to review a shareholder's stock and debt basis schedules (Form 7203) against the K-1 and the documents behind them: loan notes, contribution records, and the statement of property distributed. Most errors break one of the rules above, such as losses taken before distributions, a guaranteed bank loan counted as debt basis, a property distribution at the corporation's basis instead of FMV, or a beginning debt basis that ignores last year's reduction. [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md) works through a full review, with the corrected Form 7203.

<MultipleChoice id="MCQ-TCP-00346">

In 2026, Grizzly Inc., an S corporation, earned tax-exempt interest and distributed land and cash to its sole shareholder, Sam; part of the cash was a dividend out of AE&P. Earlier losses had reduced the basis of Sam's loan to Grizzly, which had a net increase for 2026. Which of the following entries in Sam's draft 2026 Form 7203 is an error?

- Stock basis increased by Grizzly's tax-exempt interest
  > Tax-exempt income increases stock basis, so this entry is right.
- Stock basis reduced by the land's FMV, not its basis to Grizzly
  > An S corporation's property distribution reduces stock basis by the property's FMV, after Grizzly's gain on it passes through, so this entry is right.
- Debt basis restored first by the year's net increase
  > A net increase restores reduced debt basis before it increases stock basis, so this entry is right.
- [o] Stock basis reduced by the dividend part of the cash
  > The part of a distribution taxed as a dividend out of AE&P does not reduce stock basis, because Sam pays tax on it. Only the AAA layer and any return of basis do.

A distribution from an S corporation with AE&P comes out of AAA first, then AE&P, then remaining basis. The AAA layer and any return of basis reduce stock basis; the dividend layer does not, because it is taxed to Sam as a dividend. The other three entries follow the rules: tax-exempt income increases basis, property distributions reduce it at FMV, and a net increase restores debt basis before stock basis. Correcting the error raises Sam's ending stock basis by the amount of the dividend.

</MultipleChoice>

### Who Must Attach Form 7203 {/* #who-must-attach-form-7203 */}

Form 7203 belongs to the shareholder, not the corporation. Form 1120-S reports each shareholder's share of the items, but it does not track anyone's basis, and the K-1 shows no basis figure. The shareholder figures basis on Form 7203 and must attach it to the return for any year in which the shareholder:

1. claims a deduction for a share of the corporation's loss, including a loss carried from an earlier year because of the basis limit;
2. receives a distribution that is not reported as a dividend;
3. disposes of any of the stock, whether or not there is a gain; or
4. receives a repayment of a loan made to the corporation.

<Picture name="old-folder" />

In other years the form is not attached, but the shareholder still has to track basis, because each year's form starts from the last one's ending balances. That is why a reviewer asks for every earlier Form 7203, not just last year's, when a schedule has gaps. The form follows the order taught above: Part I for stock basis, Part II for debt basis, with a column for each loan, and Part III for the split of each loss and deduction item between the amount allowed and the amount carried forward.

<MultipleChoice id="MCQ-TCP-00347">

Four individuals each own stock in a different S corporation, none of which has accumulated E&P. During 2026, none of them disposed of stock, received a distribution, or had a loss or deduction from the corporation, except as described. Which of the following shareholders must attach Form 7203 to a 2026 return?

- [o] Dana, whose loan to her corporation was partly repaid
  > A shareholder who receives a repayment of a loan made to the corporation must attach Form 7203, which figures the debt basis that decides whether the repayment is taxable.
- Kim, whose K-1 shows ordinary income and no distributions
  > Income with no loss, distribution, sale, or loan repayment does not require the form, though Kim still must keep track of her basis.
- Pat, who guaranteed a bank loan to her corporation
  > A guarantee creates no basis and no filing requirement. Pat would attach the form only if she claimed a loss, received a nondividend distribution or a loan repayment, or disposed of stock.
- Sam, whose K-1 shows interest income and tax-exempt interest
  > Income items, taxable or tax-exempt, increase basis but do not by themselves require the form.

Form 7203 must be attached when the shareholder claims a loss (including one carried from an earlier year), receives a nondividend distribution, disposes of stock, or receives a loan repayment. Dana's repayment is the only one of those events. A repayment of a loan whose debt basis earlier losses reduced produces gain, so the form's Part II must show her debt basis. The other three shareholders update their basis records but attach nothing for 2026.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Stock basis order | Income (and contributions), then distributions, then nondeductible expenses, then losses; never below zero |
| Noncash contributions | §351 if 80% control; liabilities assumed reduce stock basis; gain if liabilities exceed basis |
| Debt basis | Only from direct shareholder loans or actual payments on a guarantee |
| Loss order | Stock basis, then debt basis, then suspended indefinitely |
| Restoring debt basis | A net increase restores debt basis first; repaying a loan with reduced debt basis produces gain in proportion to the reduction |
| Distributions with no AE&P | Tax-free to the extent of stock basis; excess is capital gain |
| Distributions with AE&P | AAA, then AE&P (dividend), then remaining basis, then capital gain |
| Property distributions | Corporation recognizes gain (not loss), which passes through; shareholder takes FMV basis |
| Liquidations | Entity-level gain or loss passes through first; shareholder has capital gain or loss; one level of tax |
| Sale of stock | Per-share, per-day allocation (seller owns the stock on the sale day); elective closing of the books |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00348">

On October 1, 2026, the 274th day of the year, a shareholder sells 10% of the stock of Polar Inc., a calendar-year S corporation, to a nonresident alien. Polar's 2026 ordinary business income is \$365,000, of which \$300,000 was earned through September 30. No election is made about allocating the year's income. What amount of ordinary business income should Polar report on its Form 1120-S for the S short year?

- [o] \$273,000
  > A nonresident alien is not an eligible shareholder, so the election ends on October 1, and the 273-day S short year gets 273/365 of the year's income.
- \$274,000
  > This includes October 1 in the S short year. The S short year ends the day before the termination date, which is the day of the sale.
- \$300,000
  > This closes the books, which takes an election, or a sale of 50% or more of the stock during the year. Only 10% was sold, so the year is split by days.
- \$365,000
  > This treats the sale as leaving the election in place. A nonresident alien cannot hold S corporation stock, so the election ends the day the alien acquires it.

Polar's election ends on October 1, when a nonresident alien, an ineligible shareholder, acquires its stock. The year splits into an S short year (January 1 through September 30, 273 days) and a C short year (October 1 through December 31, 92 days). With no election to close the books, and less than 50% of the stock sold during the year, the income is split by days: \$365,000 × 273/365 = \$273,000 passes through on Form 1120-S, and \$92,000 is taxed to Polar on Form 1120.

```drawing
id: FIG-TCP-00587
# With only 10% sold, the year is split by days
text: A timeline. October 1: The S election ends. A period: S short year: $273,000. A period: C year: $92,000. The income is $1,000 a day, whenever it was earned.
timeline 0..365 pad=60
- 273 w=520 __October 1__ ;; The S election ends
- span green 0..273 S short year: $273,000
- span gray 273..365 C year: $92,000
small The income is $1,000 a day, whenever it was earned.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00349">

Alex owns 90% of the stock of Polar Inc., an S corporation. During 2026, he contributes land he has held as an investment for ten years (adjusted basis \$40,000, FMV \$100,000) to Polar in exchange for additional Polar stock worth \$90,000 and \$10,000 of cash, and afterward he owns 95% of Polar's stock. What gain does Alex recognize, and what is his basis in the new shares, respectively?

- \$0; \$30,000
  > This treats the exchange as wholly tax-free but still subtracts the cash from basis. Under §351, gain is recognized to the extent of boot, and the gain is added back to basis.
- [o] \$10,000; \$40,000
  > Section 351 applies, so Alex recognizes his \$60,000 realized gain only to the extent of the \$10,000 of cash, and the shares take \$40,000 - \$10,000 + \$10,000.
- \$10,000; \$50,000
  > This adds the gain to basis but does not subtract the \$10,000 of cash Alex received, which reduces the basis of the shares.
- \$60,000; \$90,000
  > This taxes the whole realized gain and gives the shares their FMV, the result when §351 does not apply. Alex controls Polar after the exchange, so it does.

Alex controls at least 80% of Polar immediately after the exchange, so §351 applies, but the \$10,000 of cash is boot. His realized gain is \$100,000 - \$40,000 = \$60,000, and he recognizes it only to the extent of the boot, a \$10,000 long-term capital gain. His basis in the new shares is the land's \$40,000 basis, less the \$10,000 of boot, plus the \$10,000 of gain, or \$40,000, and Polar's basis in the land is \$40,000 + \$10,000 = \$50,000.

```drawing
id: FIG-TCP-00588
# Only the cash part of the gain is taxed now
text: Bars to compare. Alex's gain on the land: $60,000: $10,000 (taxed: the cash) and $50,000 (waits in the shares). The new shares, worth $90,000: $40,000 (basis) and $50,000 (the gain that waits).
stack max=90000 Alex's gain on the land: $60,000
- green 10000 $10,000 ;; Taxed: // the cash
- gray 50000 $50,000 ;; Waits in the shares
stack max=90000 The new shares, worth $90,000
- green 40000 $40,000 ;; Basis
- (hatch) 50000 $50,000 ;; The gain that waits
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00350">

Kim, the sole shareholder of Cub Inc., an S corporation with no accumulated E&P, starts 2026 with a stock basis of \$10,000 and a debt basis of \$8,000. During the year, she contributes equipment (adjusted basis \$20,000, FMV \$35,000) to Cub, which assumes the \$5,000 loan secured by it. For 2026, Cub distributes \$6,000 to her and reports a \$4,000 long-term capital gain, a \$1,000 nondeductible penalty, and a \$50,000 ordinary business loss. What amount of the ordinary loss can Kim deduct under the basis limitation?

- [o] \$30,000
  > Stock basis of \$29,000 after the contribution and the gain falls to \$22,000 after the distribution and the penalty, and the \$8,000 of debt basis brings the total to \$30,000.
- \$35,000
  > This adds the equipment's \$20,000 basis without subtracting the \$5,000 loan Cub assumed, which is treated as money Kim received.
- \$36,000
  > This applies the loss before the \$6,000 distribution. Distributions reduce stock basis before losses do.
- \$45,000
  > This adds the equipment at its \$35,000 FMV. A §351 contribution adds the property's adjusted basis, less the liability assumed.

The contribution qualifies under §351 and adds \$20,000 - \$5,000 = \$15,000 to Kim's stock basis; the loan is less than the equipment's basis, so there is no §357(c) gain. Stock basis rises to \$10,000 + \$15,000 + \$4,000 = \$29,000, the distribution reduces it to \$23,000, and the nondeductible penalty to \$22,000. The loss then uses the \$22,000 of stock basis and the \$8,000 of debt basis, so Kim deducts \$30,000 and carries \$20,000 forward. Both bases end at zero.

```drawing
id: FIG-TCP-00589
# What is there for the $50,000 loss to use
text: A running total: Stock basis, $10,000; equipment less loan, plus $15,000; capital gain, plus $4,000; cash and penalty, minus $7,000; debt basis, plus $8,000; loss allowed, $30,000.
bridge h=360 $
- (start) Stock basis | 10000
- Equipment // less loan | +15000
- Capital // gain | +4000
- Cash and // penalty | -7000
- Debt basis | +8000
- (total) Loss // allowed | 30000
[phone]
table | Amount
- Stock basis | $10,000
- Equipment less loan | 15,000
- Capital gain | 4,000
- Cash and penalty | (7,000)
- Debt basis | 8,000
- (total) Loss allowed | $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00351">

Dana owns all of the stock of Bear Co., an S corporation with no accumulated E&P, and holds its \$20,000 note for a 2024 loan. Losses in 2025 reduced her stock basis to zero and her debt basis to \$12,000. For 2026, Bear Co. reports \$30,000 of ordinary business income and no other items, distributes \$10,000 of cash to Dana, and repays none of the note. What is Dana's stock basis at December 31, 2026?

- \$0
  > This lets the whole \$20,000 net increase go to debt basis, past the note's face. Debt basis is restored only up to the \$20,000 face, which takes \$8,000; the rest goes to stock basis.
- [o] \$12,000
  > The \$20,000 net increase restores debt basis by \$8,000 to the note's face, the other \$22,000 of income goes to stock basis, and the \$10,000 distribution leaves \$12,000.
- \$20,000
  > This puts all of the income in stock basis and leaves debt basis at \$12,000. A net increase restores debt basis first.
- \$22,000
  > This restores debt basis correctly but leaves out the \$10,000 distribution, which reduces stock basis.

The net increase is the year's \$30,000 of income less the \$10,000 distribution, or \$20,000. It restores debt basis first, but only up to the note's \$20,000 face, so \$8,000 of it goes to debt basis. The rest of the income, \$22,000, increases stock basis, and the distribution reduces it to \$12,000. The distribution is tax-free, and if Bear Co. now repaid the note, Dana would recognize no gain.

```drawing
id: FIG-TCP-00590
# Debt basis fills up first, and the rest is for the stock
text: A bar. Income for 2026: $30,000: $8,000 (debt basis, now $20,000), $10,000 (cash to Dana) and $12,000 (stock basis).
stack max=30000 Income for 2026: $30,000
- gray 8000 $8,000 ;; Debt basis, now $20,000
- gray 10000 $10,000 ;; Cash to Dana
- green 12000 $12,000 ;; Stock basis
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00352">

At the start of 2026, Grizzly Inc., an S corporation since January 1, 2016, has an AAA of \$10,000 and accumulated E&P of \$40,000, and Sam, its sole shareholder, has a stock basis of \$60,000. Its only 2026 item is a distribution of investment land (FMV \$50,000, adjusted basis \$30,000) to Sam, with no election to change the order of distributions. What amount of dividend income does Sam report, and what is his basis in the land, respectively?

- \$0; \$50,000
  > This treats the distribution as tax-free because Sam's basis covers it, the rule for an S corporation without AE&P. The part beyond AAA comes out of Grizzly's AE&P as a dividend.
- \$20,000; \$30,000
  > This gives Sam Grizzly's basis in the land, the rule for a partnership distribution. A shareholder takes property distributed by a corporation at its FMV.
- [o] \$20,000; \$50,000
  > Grizzly's \$20,000 gain raises AAA to \$30,000 before the distribution, so \$30,000 of the \$50,000 is tax-free and \$20,000 is a dividend; Sam takes the land at FMV.
- \$40,000; \$50,000
  > This leaves Grizzly's gain on the land out of AAA. The gain increases AAA, as it does stock basis, before the distribution is applied.

Grizzly recognizes a \$20,000 gain under §311(b) on distributing the land. Its S election took effect more than 5 years ago, so the built-in gains tax does not apply, and the whole gain passes through to Sam and increases both AAA (to \$30,000) and his stock basis (to \$80,000). The distribution is measured at the land's \$50,000 FMV. The first \$30,000 comes from AAA, tax-free, and reduces basis to \$50,000; the next \$20,000 comes from AE&P and is a dividend, which does not reduce basis. Sam takes the land at its \$50,000 FMV, and Grizzly has \$20,000 of AE&P left.

```drawing
id: FIG-TCP-00591
# The gain on the land adds to AAA before the land comes out
text: A bar. The land, at its value: $50,000: $10,000 (AAA), $20,000 (AAA from the gain) and $20,000 (E&P: dividend).
stack max=50000 The land, at its value: $50,000
- gray 10000 $10,000 ;; AAA
- gray 20000 $20,000 ;; AAA from the gain
- green 20000 $20,000 ;; E&P: dividend
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00353">

In 2026, Panda Industries, which has always been an S corporation, liquidates, distributing \$20,000 of cash and land (FMV \$30,000, adjusted basis \$50,000) to Sam, its sole shareholder, whose stock basis is \$40,000. Panda bought the land for cash as an investment eight years ago. It has no liabilities and no other assets or items for the year. What loss passes through to Sam from Panda, and what gain does he recognize on his stock, respectively?

- \$0; \$10,000
  > This applies the rule for a nonliquidating distribution, under which a corporation recognizes no loss. In a complete liquidation, Panda recognizes the loss as if it sold the land at FMV.
- \$0; \$30,000
  > This recognizes no loss at Panda and values the land at Panda's \$50,000 basis in figuring Sam's amount realized. The land is worth \$30,000, and Panda's loss passes through.
- \$20,000; \$10,000
  > This passes Panda's loss through but does not reduce Sam's stock basis by it before measuring his gain on the stock.
- [o] \$20,000; \$30,000
  > Panda's \$20,000 loss passes through and reduces Sam's basis to \$20,000, and he receives \$50,000 for his stock.

In a complete liquidation, an S corporation recognizes gain and loss as if it sold its assets at FMV (§336), unlike a nonliquidating distribution, which can produce gain but never loss. Panda's \$20,000 loss on the land passes through to Sam as a capital loss and reduces his stock basis from \$40,000 to \$20,000. Sam then receives \$20,000 of cash and land worth \$30,000 for his stock (§331), a \$30,000 capital gain. Together, the \$20,000 loss and the \$30,000 gain equal the \$10,000 by which what he received exceeds his original basis, and his basis in the land is its \$30,000 FMV. Sam owns more than 50%, but the related-party limits on liquidation losses do not apply: Panda bought the land for cash rather than receiving it in a §351 transfer or as a contribution to capital, and a distribution to its only shareholder is pro rata.

```drawing
id: FIG-TCP-00592
# Panda's loss takes half of Sam's basis before he is paid
text: Bars to compare. Sam's stock basis: $40,000: $20,000 (left) and $20,000 (used by Panda's loss). Cash and land to Sam: $50,000: $20,000 (covered by basis) and $30,000 (gain).
stack max=50000 Sam's stock basis: $40,000
- gray 20000 $20,000 ;; Left
- (hatch) 20000 $20,000 ;; Used by Panda's loss
stack max=50000 Cash and land to Sam: $50,000
- gray 20000 $20,000 ;; Covered by basis
- green 30000 $30,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00354">

Taylor starts 2026 with 400 of the 1,000 shares of Bear Co., a calendar-year S corporation with no accumulated E&P, and a basis of \$100,000 in them. In February, Bear Co. distributes \$12,000 to him. On April 30, the 120th day of the year, he sells all of his shares to Jamie for \$250,000, and all three elect to close the books. Bear Co.'s 2026 ordinary business income is \$730,000, of which \$100,000 was earned through April 30. What gain does Taylor recognize on the sale?

- \$62,000
  > This allocates all \$100,000 earned through April 30 to Taylor. His 400 shares carry 40% of it, or \$40,000.
- \$66,000
  > This allocates income per share, per day (40% of 120/365 of \$730,000, or \$96,000). With the election to close the books, Taylor's share comes from the income actually earned through April 30.
- \$110,000
  > This leaves out the \$12,000 distribution, which reduced Taylor's basis before the sale.
- [o] \$122,000
  > Taylor's 40% of the \$100,000 earned through April 30 raises his basis to \$140,000, and the distribution lowers it to \$128,000.

Because Taylor's entire interest ended, Bear Co. and the affected shareholders, Taylor and Jamie, could elect to close the books, and they did. Taylor's shares are allocated 40% of the \$100,000 actually earned through April 30, or \$40,000, instead of the \$96,000 a per-day allocation would give them. That income raises his basis to \$140,000, and the tax-free February distribution reduces it to \$128,000. Selling for \$250,000, Taylor recognizes a \$122,000 capital gain. Jamie's shares are allocated 40% of the \$630,000 earned after April 30.

```drawing
id: FIG-TCP-00593
# Closing the books moves income, and with it the gain
text: A table. Income to April 30, Books closed: $40,000; By days: $96,000. Basis at the sale, Books closed: 128,000; By days: 184,000. Gain on the sale, Books closed: $122,000; By days: $66,000.
table Taylor | Books closed | By days
- Income to April 30 | $40,000 | $96,000
- Basis at the sale | 128,000 | 184,000
- (total) Gain on the sale | __$122,000__ | $66,000
[phone]
table Taylor | Closed | By days
- Income | $40,000 | $96,000
- Basis | 128,000 | 184,000
- (total) Gain | __$122,000__ | $66,000
```

</MultipleChoice>
