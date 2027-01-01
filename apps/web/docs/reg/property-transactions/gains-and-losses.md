---
uid: reg-gains-and-losses
description: "Computing tax gains and losses: character, holding period, home sales, and disallowed losses. Free REG chapter with practice questions."
---

# Gains and Losses

<Picture name="handshake" />

When a taxpayer sells or exchanges property, three questions decide the tax result: **how much** gain or loss there is, what **character** it has (capital or ordinary), and, for capital assets, whether it is **short-term or long-term**. The answers determine the rate on a gain and how much of a loss can be deducted. This chapter takes the questions in that order, applies them to digital assets, and then covers the netting rules for individuals, the exclusion for selling a home, and the losses the Code disallows. Dispositions of business property under Sections 1231, 1245, and 1250, like-kind exchanges, and installment sales are tested in TCP and covered in [Gains and Losses on Asset Disposition](../../tcp/property-transactions/gains-and-losses-on-asset-disposition.md).

---

## Computing Gain or Loss {/* #computing-gain-or-loss */}

The basic formula is:

$$\text{Gain or Loss} = \text{Amount Realized} - \text{Adjusted Basis}$$

The **amount realized** is everything the seller receives:

- Cash
- The fair market value (FMV) of any property or services received
- Any debt of the seller that the buyer assumes or takes the property subject to
- Minus selling expenses, such as commissions, legal fees, and transfer taxes

<Picture name="ledger" />

**Adjusted basis** is the seller's cost or other basis, increased by improvements and reduced by depreciation and similar recoveries, as explained in [Determination of Basis](./determination-of-basis.md).

> **Example:** Bear Co. sells a warehouse for \$500,000 cash, and the buyer also assumes Bear Co.'s \$200,000 mortgage. Bear Co. pays \$30,000 of selling costs. It bought the warehouse for \$450,000 and has claimed \$120,000 of depreciation.
>
> - Amount realized = \$500,000 + \$200,000 - \$30,000 = **\$670,000**
> - Adjusted basis = \$450,000 - \$120,000 = **\$330,000**
> - Gain = \$670,000 - \$330,000 = **\$340,000**

A **realized** gain or loss is usually also **recognized**, meaning it is reported in income now. A few nonrecognition rules defer it, such as those for like-kind exchanges of real property and involuntary conversions.

<MultipleChoice id="MCQ-REG-00289">

Polar Co. sells land it held for investment. The buyer pays \$150,000 in cash, transfers equipment with a fair market value of \$40,000 (the buyer's adjusted basis in the equipment is \$25,000), and assumes Polar's \$100,000 mortgage on the land. Polar pays a \$15,000 broker's commission. Polar's adjusted basis in the land is \$180,000. What is Polar's realized gain or loss on the sale?

- (\$5,000)
  > This leaves out the \$100,000 mortgage the buyer assumed: \$175,000 - \$180,000. Debt of the seller that the buyer assumes is part of the amount realized.
- \$55,000
  > This leaves out the equipment: \$235,000 - \$180,000. Property received is part of the amount realized, at its fair market value.
- \$80,000
  > This counts the equipment at the buyer's \$25,000 basis: \$260,000 - \$180,000. The seller includes property received at its fair market value, \$40,000.
- [o] \$95,000
  > The amount realized is \$150,000 + \$40,000 + \$100,000 - \$15,000 = \$275,000, and \$275,000 - \$180,000 = \$95,000.

The amount realized is everything Polar receives, less its selling expenses: \$150,000 of cash, equipment at its \$40,000 fair market value, and the \$100,000 mortgage the buyer assumed, less the \$15,000 commission, for \$275,000. Subtracting Polar's \$180,000 adjusted basis gives a realized gain of \$95,000. The buyer's basis in the equipment matters only to the buyer.

```drawing
id: FIG-REG-00305
# What Polar receives, less what it gives up
text: A running total: Cash, $150,000; equipment, at value, plus $40,000; mortgage it sheds, plus $100,000; commission, minus $15,000; basis in the land, minus $180,000; gain, $95,000.
bridge h=400 $
- (start) Cash | 150000
- Equipment, // at value | +40000
- Mortgage // it sheds | +100000
- Commission | -15000
- Basis in // the land | -180000
- (total) Gain | 95000
[phone]
table | Amount
- Cash | $150,000
- Equipment, at value | 40,000
- Mortgage it sheds | 100,000
- Commission | (15,000)
- Basis in the land | (180,000)
- (total) Gain | $95,000
```

</MultipleChoice>

---

## Character: Capital or Ordinary {/* #character-capital-or-ordinary */}

### Capital Assets {/* #capital-assets */}

A **capital asset** is defined by exclusion: every asset a taxpayer holds is a capital asset unless the tax law excludes it. Common capital assets include:

- Stocks, bonds, and other investments
- Digital assets held as investments
- Personal-use property, such as a home, car, or furniture
- Land held for investment

### Assets That Are Not Capital {/* #assets-that-are-not-capital */}

| Excluded Asset | Example |
|---|---|
| Inventory and property held for sale to customers | Merchandise in a store |
| Accounts and notes receivable from sales or services | Amounts customers owe |
| Depreciable property and real property used in a trade or business | Equipment and buildings (Section 1231 business property, tested in TCP) |
| Copyrights, artistic works, and (since 2018) patents and inventions held by the person who created them | A novel held by its author |
| Supplies used in a trade or business | Office supplies |

Depreciable property and real property used in a trade or business for more than a year (Section 1231 property) are not capital assets. On disposition, a net gain on those assets can qualify for long-term capital gain rates (subject to ordinary-income depreciation recapture under Sections 1245 and 1250), while a net loss is deductible as an ordinary loss. Dispositions of depreciable business property, Section 1231 netting, and depreciation recapture rules are tested in TCP rather than REG (see [Gains and Losses on Asset Disposition](../../tcp/property-transactions/gains-and-losses-on-asset-disposition.md)).

<MultipleChoice id="MCQ-REG-00290">

Ray owns and runs a furniture store as a sole proprietor. During the current year he sold the following assets, each held for more than one year, at the gains shown:

| Asset | Gain |
|---|---:|
| Polar Inc. stock held as an investment | \$6,000 |
| A painting that hung in his home | \$3,000 |
| A delivery truck used in the store's business | \$4,000 |
| Sofas from the store's inventory | \$15,000 |

What is the total gain from the sale of capital assets?

- [o] \$9,000
  > Only the stock and the painting are capital assets. The truck is depreciable business property (Section 1231 property, tested in TCP), and the sofas are inventory.
- \$13,000
  > This adds the delivery truck's gain. Depreciable property used in a trade or business is excluded from capital assets.
- \$24,000
  > This adds the inventory's gain because the sofas were held for more than a year. Property held for sale to customers is never a capital asset, however long it is held.
- \$28,000
  > This treats every asset held for more than a year as a capital asset. The holding period sets whether a capital gain is long-term or short-term, not whether the asset is capital.

Every asset is a capital asset unless the tax law excludes it. The Polar stock is an investment and the painting is personal-use property, so both are capital assets: \$6,000 + \$3,000 = \$9,000. The delivery truck is depreciable property used in a trade or business (Section 1231 business property, whose disposition and recapture rules are tested in TCP), and the sofas are inventory held for sale to customers, so neither is a capital asset. The painting's gain is a collectibles gain taxed at up to 28%, but it is still a capital gain.

```drawing
id: FIG-REG-00306
# The store's own property does not count
text: A table. Polar stock, Capital asset?: Yes; Gain: $6,000. Painting at home, Capital asset?: Yes; Gain: 3,000. Delivery truck, Capital asset?: No, used in the store. Sofas, Capital asset?: No, inventory. Capital gain, Gain: $9,000.
table Sold | Capital asset? | Gain
- Polar stock | Yes | $6,000
- Painting at home | Yes | 3,000
- Delivery truck | No, used in the store |
- Sofas | No, inventory |
- (total) Capital gain | | $9,000
[phone]
table Sold | Capital? | Gain
- Polar stock | Yes | $6,000
- Painting | Yes | 3,000
- Truck | No |
- Sofas | No |
- (total) Total | | $9,000
```

</MultipleChoice>

### Nonbusiness Bad Debts {/* #nonbusiness-bad-debts */}

<Picture name="friend-loan" />

A loan that goes bad is another case where the Code sets the character directly. When an individual lends money outside a trade or business, such as a loan to a friend or relative, and the debt becomes **wholly worthless**, the loss is a **short-term capital loss**, however long the loan was outstanding. It is deducted in the year the debt becomes completely worthless; a nonbusiness debt that is only partly worthless gives no deduction.

Two conditions come first. The loan must be a **bona fide debt**, with a real obligation to repay and a real expectation of repayment; a "loan" to a relative that no one expected to be repaid is a gift, which produces no deductible loss. And the lender must have **basis** in the debt, so wages, rent, or fees that a cash-method taxpayer was never paid, and so never included in income, cannot become a bad debt. A **business bad debt**, such as an uncollectible receivable of a business, is an ordinary loss instead, and it can be deducted even when it is only partly worthless.

> **Example:** In 2023, Casey lent \$20,000 to a friend under a signed note with interest. In 2026, the friend goes bankrupt and the note becomes worthless. Casey has a \$20,000 short-term capital loss for 2026. If Casey has no other capital gains or losses, she deducts \$3,000 and carries \$17,000 forward.

<MultipleChoice id="MCQ-REG-00291">

In 2024, Riley lent a former coworker \$15,000 under a signed note with interest and expected to be repaid. Riley is not in the business of lending money. In 2026, the coworker files for bankruptcy, and the note becomes wholly worthless. How should Riley treat the \$15,000 loss for 2026?

- As a long-term capital loss
  > This bases the character on the two years the loan was outstanding. A nonbusiness bad debt is a short-term capital loss however long the loan was held.
- As an ordinary loss
  > Ordinary treatment is for business bad debts, such as a business's uncollectible receivables. Riley made the loan outside any trade or business.
- As a nondeductible personal loss
  > A bona fide loan that becomes worthless is deductible, unlike a gift or a loss on personal-use property. Riley's loan was documented, bore interest, and was expected to be repaid.
- [o] As a short-term capital loss
  > A nonbusiness bad debt of an individual is treated as a short-term capital loss in the year it becomes wholly worthless.

Riley's loan was a bona fide debt made outside a trade or business, so it is a nonbusiness bad debt. When such a debt becomes wholly worthless, the individual deducts it as a short-term capital loss, whatever the actual holding period. Riley nets the \$15,000 loss with his other capital gains and losses for 2026, subject to the \$3,000 limit on a net capital loss.

```drawing
id: FIG-REG-00307
# A bad personal loan is always short-term
text: Questions in order. Was it a real debt? If no: A gift: no deduction. Was it made outside a business? If no: An ordinary loss. Is it wholly worthless? If no: Nothing yet. At the end: A short-term capital loss.
fork
- Was it a real debt? | No > A gift: no deduction
- Was it made outside a business? | No > An ordinary loss
- Is it wholly worthless? | No > Nothing yet
- (end) A short-term capital loss
```

</MultipleChoice>

#### Was It Really a Loan? {/* #was-it-really-a-loan */}

The deduction turns on what both sides intended **when the money changed hands**, and the lender has to prove it. A signed note, interest, and a date for repayment all help, and so do payments already made and letters that ask for the rest. Money for a relative starts at a disadvantage, because the courts presume that a transfer between family members is a gift.

<Picture name="family-loans" />

One return for 2010 shows what happens without that proof. A bridge and tunnel worker deducted five bad debts, \$20,900 in all, for money given to a daughter, a son, a brother, and two friends. There were no loan papers for the family and no letters that asked for the money back. One friend's note was dated in March 2011, after the tax year had ended, and said that the friend "will be borrowing" the money. In 2015, the Tax Court ([docket 2452-14](https://dawson.ustaxcourt.gov/case-detail/2452-14)) allowed none of the five.

The debt must also be beyond hope. The lender does not have to sue if a court judgment could not be collected, but must have taken reasonable steps to collect. The borrower's bankruptcy is good evidence, though it may show that only part of the debt is lost, and part is not enough.

> **Example:** Thea lent a friend \$9,000 under a signed note with interest, and in 2025 the friend goes bankrupt. If nothing will be paid on the note, Thea has a \$9,000 short-term capital loss for 2025. If creditors are still expected to get a third of what they are owed, she deducts nothing for 2025. She waits for the last payment, and if it brings her total to \$3,000, she deducts the other \$6,000 for the year when no more can come.

```drawing
id: FIG-REG-00098
# Does Thea's bad loan count?
text: Two questions, in order. Did both sides expect the loan to be paid back? If not, it was a gift. Is all of it gone? If not, there is no deduction yet. If both answers are yes, as with Thea's signed note and bankrupt friend, it is a short-term capital loss.
slide: reg/6.7/loan/3
fork
- Did both sides expect it // to be paid back? ;; A signed note, with interest | No > A gift
- Is all of it gone? ;; The friend is bankrupt, and will pay nothing | No > Not yet
- (end) A short-term capital loss
```

The loss goes on Form 8949, Part I, with a statement that describes the debt, names the borrower and any relationship, and says what the lender did to collect it and why it is worthless. A person who guarantees a loan for a friend as a favor, and then has to pay it, has made a gift and deducts nothing.

<MultipleChoice id="MCQ-REG-01448">

In 2023, Nadia transferred \$25,000 to her brother, who planned to open a bakery. The bakery failed, and in 2026 he goes bankrupt with nothing left for his creditors. Nadia claims a nonbusiness bad debt. Which of the following facts best supports her position that the transfer was a loan?

- A letter in which she forgave the balance in 2025
  > Giving up the balance by choice makes it look like a gift. A lender should show steps to collect, such as letters that ask for payment.
- Her bank's record of the 2023 transfer to him
  > The record proves that money moved, but not why. A gift and a loan look the same in a bank statement.
- [o] Interest he paid under a note signed in 2023
  > A note made when the money changed hands, and payments under it, show that both of them meant the money to be repaid.
- A note he signed in 2026, after his bankruptcy filing
  > A note made after the money was lost says little about what they intended in 2023, when it changed hands.

The deduction depends on whether both sides intended a real debt when the money changed hands. The courts presume that a transfer between family members is a gift, so Nadia has to prove otherwise. A note from the time of the transfer, interest, and payments under the note are strong evidence of a loan. A note written afterward is weak evidence, a bank record does not show intent, and a letter that forgives the balance points to a gift.

```drawing
id: FIG-REG-00308
# What they did in 2023 says the most
text: A timeline. 2023: Money, a note, interest. 2025: Forgiving it looks like a gift. 2026: A new note proves little. A period: Payments under the note.
timeline 2023..2026
- 2023 w=400 __2023__ ;; Money, a note, interest
- 2025 w=400 2025 ;; Forgiving it looks like a gift
- 2026 w=400 2026 ;; A new note proves little
- span green 2023..2025 Payments under the note
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01449">

In 2024, Bruno lent a friend \$30,000 under a signed note with interest. Bruno is not in the business of lending money. In 2026, the friend, who has repaid nothing, files for bankruptcy, and creditors are told to expect about 20% of what they are owed. In 2027, Bruno receives a final payment of \$5,000, and the case closes. What short-term capital loss does Bruno have for 2026 and 2027, respectively?

- [o] \$0; \$25,000
  > The debt is only partly worthless in 2026, so nothing is deductible yet. In 2027 no more can come, and \$30,000 - \$5,000 is lost.
- \$0; \$30,000
  > This gets the year right but ignores the \$5,000 that Bruno received. The loss is only what he does not get back.
- \$24,000; \$1,000
  > This deducts the 80% that looks lost in 2026. Only a business bad debt can be deducted while part of it may still be paid.
- \$30,000; \$0
  > This treats the bankruptcy filing as proof that the whole debt is lost. Creditors still expected a payment, so the debt was not wholly worthless in 2026.

A nonbusiness bad debt gives no deduction until it is wholly worthless. The bankruptcy shows that Bruno will lose most of the \$30,000, but a payment was still expected, so he deducts nothing for 2026. When the case closes in 2027, he has \$5,000 and no hope of more, so his short-term capital loss for 2027 is \$30,000 - \$5,000 = \$25,000. He nets it with his other capital gains and losses, and up to \$3,000 of a net loss comes off his other income.

```drawing
id: FIG-REG-00309
# No deduction while any payment may still come
text: A timeline. 2024: Lends $30,000. 2026: Bankruptcy: deducts $0. 2027: Gets $5,000, loses $25,000. A period: 20% still expected.
timeline 2024..2027
- 2024 w=400 2024 ;; Lends $30,000
- 2026 w=400 2026 ;; Bankruptcy: deducts $0
- 2027 w=400 __2027__ ;; Gets $5,000, loses $25,000
- span gray 2026..2027 20% still expected
```

</MultipleChoice>

#### Business or Nonbusiness? {/* #business-or-nonbusiness-bad-debt */}

<Picture name="thea-lends" />

An owner who works for a small company often has two reasons to lend it money: to keep the job and to protect the investment. The loss is a business bad debt only if the job or business was the **dominant** reason, not just one of the reasons.

The president of a family construction company owned 44% of it, worked there six to eight hours a week, and was paid \$12,000 a year. In 1962 the company could not finish two projects, and he had to pay its bonding company about \$162,000. He deducted that as a business bad debt and said that he had promised it only to protect his job. In 1972 the [Supreme Court](https://static.case.law/us/405/html/0093-01.html) ruled for the government. A small salary could not explain so large a risk by someone who had also bought shares in the company and lent it money. When an owner's main reason is to protect an investment, the loss is a nonbusiness bad debt: a short-term capital loss, with the \$3,000 limit described below.

Under today's law, even winning would get him no deduction. An employee's business bad debt is a miscellaneous itemized deduction, and miscellaneous itemized deductions are permanently disallowed. The ordinary loss is for someone who runs a business, such as a shop owner who lends money to a supplier to keep the shop going.

<MultipleChoice id="MCQ-REG-01450">

In 2026, four individuals each hold a signed note that becomes wholly worthless. Each loan was a real debt, and none of the lenders is in the business of lending money. Which of the following lenders may deduct the loss as an ordinary loss on a 2026 return?

- An engineer who lent to her employer mainly to keep her job
  > Protecting a job makes this a business bad debt, but an employee's is a miscellaneous itemized deduction, which individuals can no longer take.
- An investor who lent to a company in which he owns half the stock
  > A loan made to protect an investment is a nonbusiness bad debt. The loss is a short-term capital loss.
- A retiree who lent to a friend's company at a high interest rate
  > Charging interest helps to show a real debt, but it does not make lending the retiree's business. The loss is a short-term capital loss.
- [o] A sole proprietor who lent to a supplier to keep goods coming
  > The main reason for the loan was the lender's own business, so it is a business bad debt, and the loss is ordinary.

A bad debt is a business bad debt only if a trade or business was the dominant reason for the loan. The sole proprietor lent to keep a business supplied, so the loss is ordinary and has no \$3,000 limit. The investor and the retiree have nonbusiness bad debts, which are short-term capital losses. The engineer's reason was her job, which counts as a business, but an employee's business bad debt is a miscellaneous itemized deduction, and individuals can no longer take those.

```drawing
id: FIG-REG-00310
# The main reason for the loan decides
text: A table. Sole proprietor, Mainly to: Keep goods coming; Loss: Ordinary. Investor, Mainly to: Protect an investment; Loss: Short-term capital. Retiree, Mainly to: Earn interest; Loss: Short-term capital. Engineer, Mainly to: Keep a job; Loss: Not deductible.
table Who lent | Mainly to | Loss
- Sole proprietor | Keep goods coming | __Ordinary__
- Investor | Protect an investment | Short-term capital
- Retiree | Earn interest | Short-term capital
- Engineer | Keep a job | Not deductible
[phone]
table Who lent | Reason | Loss
- Proprietor | Supplies | __Ordinary__
- Investor | His stock | Capital
- Retiree | Interest | Capital
- Engineer | Her job | None
```

</MultipleChoice>

---

## Holding Period {/* #holding-period */}

The holding period decides whether a capital gain or loss is **short-term** or **long-term**:

- **Short-term:** held **one year or less**
- **Long-term:** held **more than one year**

The holding period begins the **day after** the property is acquired and includes the day it is sold. Some property takes the holding period of earlier property:

- **Gifts:** the donor's holding period **tacks on** when the donee uses the donor's basis.
- **Wash sales:** the holding period of the shares sold tacks on to the replacement shares.
- **Inherited property:** always **long-term**, however briefly the decedent or the heir held it.

> **Example:** A parent held shares for 3 months before dying, the estate held them for 2 months, and the heir sold them 1 month after receiving them. The heir's gain or loss is **long-term**, even though the combined holding period was only 6 months.

<MultipleChoice id="MCQ-REG-00292">

Which of the following sales of stock that Jamie holds as an investment produces a long-term capital gain or loss?

- Shares she bought on March 1, 2026, and sold at a gain on March 1, 2027
  > Her holding period began on March 2, 2026, so on March 1, 2027, she had held the shares exactly one year. Long-term requires more than one year.
- Gifted shares worth less than the donor's basis, held 3 years by the donor and 8 months by Jamie, sold below their value at the gift date
  > The loss is computed from the value at the gift date, so Jamie's holding period starts on the date of the gift and does not include the donor's 3 years. Eight months is short-term.
- Gifted shares worth less than the donor's basis, held 5 months by the donor and 4 months by Jamie, sold above the donor's basis
  > Because the gain is computed with the donor's basis, the donor's holding period tacks on, but 5 + 4 = 9 months is still one year or less.
- [o] Gifted shares worth more than the donor's basis, held 10 months by the donor and 4 months by Jamie, sold at a gain
  > Jamie uses the donor's basis, so the donor's 10 months tack on to her 4, a holding period of 14 months, more than one year.

A holding period begins the day after the property is acquired and includes the day of sale, and a gain or loss is long-term only if the property was held more than one year. For gifted property, the donor's holding period tacks on whenever the donee uses the donor's basis. When the value at the gift date is used to compute a loss, the holding period starts on the date of the gift. Only the gift with 10 months of donor holding and 4 months of Jamie's own reaches more than a year.

```drawing
id: FIG-REG-00311
# Only one sale is past the 12-month line
text: Bars to compare. Bought March 1, sold March 1: 12 months and One year. Gift, sold at a loss: her months alone: 8 months. Gift, sold at a gain: 5 months and 4: 9 months. Gift, sold at a gain: 10 months and 4: 14 months.
stack max=14 Bought March 1, sold March 1
- gray 12 12 months
- (mark) 12.15 One year
stack max=14 Gift, sold at a loss: her months alone
- gray 8 8 months
- (mark) 12.15
stack max=14 Gift, sold at a gain: 5 months and 4
- gray 9 9 months
- (mark) 12.15
stack max=14 Gift, sold at a gain: 10 months and 4
- green 14 __14 months__
- (mark) 12.15
```

</MultipleChoice>

---

## Digital Assets {/* #digital-assets */}

<Picture name="digital-coin" />

A **digital asset** is a digital representation of value recorded on a cryptographically secured ledger, such as a blockchain. The term covers cryptocurrency, stablecoins, and non-fungible tokens (NFTs). The 2027 REG blueprint names digital assets, alongside stocks and bonds, as investments whose sale you may need to report.

**Property, not currency.** For federal tax purposes, digital assets are **property**. A digital asset held as an investment is a **capital asset**, so its disposition produces a capital gain or loss: short-term if held one year or less, and long-term if held **more than one year**. Cost basis is generally the U.S. dollar amount paid plus acquisition fees, tracked **wallet by wallet** (or account by account) starting January 1, 2025, using FIFO within that wallet or account unless specific units are identified contemporaneously. Gifted digital assets follow the carryover and dual-basis rules (with holding-period tacking when carryover basis applies), and inherited digital assets step up or down to fair market value at death and are automatically long-term (see [Determination of Basis](./determination-of-basis.md#digital-assets)). An NFT that represents a collectible, such as a piece of art, can be a **collectible** taxed at up to 28%.

**What triggers a gain or loss.** A taxpayer recognizes capital gain or loss when they:

- **Sell** a digital asset for U.S. dollars or another fiat currency
- **Exchange** (swap) one digital asset for another digital asset
- **Use** a digital asset to pay for goods or services

<RealExample logos="papa-johns" title="Bitcoin Pizza Day (Papa John's)">

<Picture name="two-pizzas" />

Spending cryptocurrency on everyday items is an easy taxable event to miss. In May 2010, a programmer on an online bitcoin forum offered 10,000 bitcoins for two large Papa John's pizzas, and four days later [reported that the trade was done](https://bitcointalk.org/index.php?topic=137.0). Under today's property rules, paying for goods or services with digital assets is a taxable disposition, just as if the buyer sold the coins for cash and spent the cash on the pizzas. The buyer recognizes a capital gain or loss equal to the fair market value of the pizzas received minus the adjusted basis of the coins spent.

</RealExample>

Buying a digital asset with dollars, simply holding it, and transferring it between one's own wallets or accounts are **not** taxable events. Exchanges of digital assets do not qualify for tax-free like-kind exchange treatment, which applies only to real property. Digital assets received as **payment** for services, or as **mining rewards**, **staking rewards**, or **hard-fork airdrops**, are ordinary income at their fair market value when the taxpayer receives dominion and control; that amount becomes their cost basis, and the holding period starts the next day.

**Reporting.** Custodial brokers report sales of digital assets on **Form 1099-DA**. They report **gross proceeds** for sales on or after January 1, 2025, and also report **cost basis** for sales on or after January 1, 2026 of covered assets acquired in the account on or after that date. The taxpayer reports every taxable disposition on **Form 8949**, which has separate boxes for digital asset transactions (whether or not a Form 1099-DA was received), and carries the totals to **Schedule D**. Form 1040 also asks every filer whether they received or disposed of any digital asset during the year.

> **Example:** In March 2025, Derek buys 2 units of a cryptocurrency for \$8,000, including fees, so each unit has a \$4,000 basis. In June 2026, he exchanges 1 unit for an NFT worth \$6,500. The exchange is a taxable disposition. Derek has a **long-term** capital gain of \$6,500 - \$4,000 = **\$2,500**, because he held the unit for more than a year. His basis in the NFT is \$6,500, and its holding period starts the day after the exchange.

**Wash sale rule.** Under current law, the **wash sale rule** applies only to stock and securities. It does not currently reach digital assets that are not securities, such as bitcoin, so a loss on selling and quickly rebuying such an asset is not disallowed under the wash sale rule.

<MultipleChoice id="MCQ-REG-00293">

In March 2025, Derek bought 4 units of a cryptocurrency as an investment for \$4,000 each, including fees. In April 2026, he moved 2 units, worth \$6,000 each, to his own hardware wallet. In June 2026, he exchanged 1 unit for another digital asset worth \$7,000 and paid a contractor with 1 unit worth \$6,500. He also received a \$500 staking reward. What amount of capital gain does Derek recognize for 2026?

- [o] \$5,500
  > The exchange produces \$7,000 - \$4,000 = \$3,000 of gain, and paying the contractor produces \$6,500 - \$4,000 = \$2,500.
- \$6,000
  > This adds the \$500 staking reward. A staking reward is ordinary income when received, not a capital gain.
- \$9,500
  > This also taxes the move to his own hardware wallet, \$2,000 a unit. Moving digital assets between one's own wallets or accounts is not a disposition.
- \$13,500
  > This counts the full \$7,000 and \$6,500 received as gain. Each unit's \$4,000 basis is subtracted from the value received for it.

Exchanging one digital asset for another and using a digital asset to pay for goods or services are both taxable dispositions. Derek recognizes \$7,000 - \$4,000 = \$3,000 on the exchange and \$6,500 - \$4,000 = \$2,500 on the payment, a \$5,500 long-term capital gain, because he held the units more than a year. Moving units to his own wallet is not a disposition. The \$500 staking reward is ordinary income, and it becomes the basis of the units he received.

```drawing
id: FIG-REG-00312
# Spending and swapping are sales, and moving is not
text: A table. Moved 2 units to his wallet, Value: $12,000; Capital gain: $0. Swapped 1 unit, Value: 7,000; Capital gain: 3,000. Paid a contractor with 1 unit, Value: 6,500; Capital gain: 2,500. Got a staking reward, Value: 500; Capital gain: 0. For 2026, Capital gain: $5,500.
table What Derek did | Value | Capital gain
- Moved 2 units to his wallet | $12,000 | $0
- Swapped 1 unit | 7,000 | 3,000
- Paid a contractor with 1 unit | 6,500 | 2,500
- Got a staking reward | 500 | 0
- (total) For 2026 | | $5,500
[phone]
table What Derek did | Capital gain
- Moved 2 units | $0
- Swapped 1 unit | 3,000
- Paid with 1 unit | 2,500
- Staking reward | 0
- (total) For 2026 | $5,500
```

</MultipleChoice>

---

## Capital Gains and Losses of Individuals {/* #capital-gains-and-losses-of-individuals */}

### Rates {/* #rates */}

Short-term capital gains are taxed at **ordinary income rates**. Long-term capital gains are taxed at preferential maximum rates that depend on the kind of gain:

| Maximum Rate | Applies To |
|---|---|
| **0%, 15%, or 20%** | Most long-term capital gains, such as stock held more than a year; the rate depends on taxable income, and the breakpoints are indexed |
| **25%** | Unrecaptured Section 1250 gain: the part of a gain on depreciable real estate that reflects straight-line depreciation |
| **28%** | Gains on **collectibles** (art, antiques, coins, stamps, and collectible NFTs) and the taxable part of gain on qualified small business stock |

Higher-income taxpayers may also owe the **3.8% net investment income tax** on capital gains and other investment income.

<Picture name="buys-direct" />

Gain on **qualified small business stock** held by an individual may be partly or fully excluded under Section 1202. For stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4 years, and 100% after 5 years, and the taxable part of a partial exclusion is taxed at up to 28%. Stock acquired after September 27, 2010 and before July 5, 2025 qualifies only if held more than 5 years, and then its gain is fully excluded. Either way, the exclusion is capped per issuing corporation.

<MultipleChoice id="MCQ-REG-00294">

In August 2025, Pat paid \$100,000 for stock issued directly to her by a qualified small business corporation. In October 2029, she sells all of the stock for \$500,000. Her gain is well under the per-issuer cap, and her other taxable income for 2029 is \$180,000. What amount of Pat's gain is excluded from gross income under Section 1202?

- \$0
  > This applies the rule for stock acquired before July 5, 2025, which requires a holding period of more than 5 years. Pat's stock was acquired after July 4, 2025, so the tiered exclusion applies.
- \$200,000
  > This uses the 50% exclusion for stock held at least 3 years. Pat held the stock for more than 4 years, which earns the 75% tier.
- [o] \$300,000
  > Pat held the stock for more than 4 but less than 5 years, so 75% of her \$400,000 gain is excluded.
- \$400,000
  > This excludes the whole gain. A full exclusion requires holding the stock for at least 5 years, and Pat held it for about 4 years and 2 months.

Pat's gain is \$500,000 - \$100,000 = \$400,000. For qualified small business stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4 years, and 100% after 5 years. Pat held the stock from August 2025 to October 2029, more than 4 years but less than 5, so she excludes 75% × \$400,000 = \$300,000. The remaining \$100,000 is a long-term capital gain taxed at a maximum rate of 28%. Her other income does not affect the exclusion.

```drawing
id: FIG-REG-00313
# Pat sells in the 75% year
text: A timeline. August 2025: Pat buys. October 2029: Pat sells. A period: No exclusion. A period: 50%. A period: 75%. From August 2030, it would have been 100%.
timeline 0..5
- 0 w=340 August 2025 ;; Pat buys
- 4.2 w=340 October 2029 ;; Pat sells
- span gray 0..3 No exclusion
- span gray 3..4 50%
- span green 4..5 75%
small From August 2030, it would have been 100%.
```

</MultipleChoice>

### Netting Gains and Losses {/* #netting-gains-and-losses */}

Because long-term gains are taxed at different rates, an individual cannot simply add up all gains and losses. Instead, the gains and losses are sorted into groups and netted in a set order.

**Step 1: Net within each group.**

- **Short-term:** assets held one year or less
- **28% group:** long-term gains and losses on collectibles and qualified small business stock
- **25% group:** unrecaptured Section 1250 gain
- **0/15/20% group:** all other long-term gains and losses

<Picture name="scale" />

**Step 2: Net across groups.** A net loss in one group offsets net gains in the others, starting with the group taxed at the highest rate. A **net short-term capital loss** offsets the 28% group first, then the 25% group, and then the 0/15/20% group. A net loss in the 28% group offsets the 25% group and then the 0/15/20% group, and a net loss in the 0/15/20% group offsets the 28% group first.

> **Example:** During the year, an individual has:
>
> - A short-term capital loss of \$50,000 on stock
> - A collectibles gain of \$40,000 on a vintage guitar collection
> - A long-term capital gain of \$25,000 on mutual funds held for 3 years
>
> The \$50,000 short-term loss first offsets the entire \$40,000 collectibles gain, which would otherwise be taxed at up to 28%. The remaining \$10,000 offsets the long-term gain, leaving \$25,000 - \$10,000 = \$15,000. The taxpayer reports a **net long-term capital gain of \$15,000**, taxed at the 0%, 15%, or 20% rate.

```drawing
id: FIG-REG-00099
# The loss cancels the gain with the highest rate first
text: A bar of $65,000 of long-term gains. The $50,000 short-term loss cancels all $40,000 of the gain on the guitars, which would be taxed at up to 28%, and then $10,000 of the gain on the funds. The last $15,000 of the gain on the funds is taxed at 0%, 15%, or 20%.
slide: reg/6.6/rates/3
stack max=65000 The long-term gains: $65,000
- (hatch) 40000 $40,000 ;; Guitars, up to 28%
- (hatch) 10000 $10,000 ;; Funds
- green 15000 $15,000 ;; Funds, up to 20%
small Dotted: canceled by the loss. Green: taxed
```

:::caution[Common Pitfall]

Do not apply the \$3,000 loss deduction until all netting is finished, and do not offset the 0/15/20% group before the 28% group. A net short-term loss always absorbs the most heavily taxed gains first.

:::

<MultipleChoice id="MCQ-REG-00295">

Priya, an individual, has the following capital gains and losses for the current year:

| Item | Amount |
|---|---:|
| Short-term capital gain on stock | \$8,000 |
| Long-term gain on collectible coins | 20,000 |
| Unrecaptured Section 1250 gain on a rental building | 15,000 |
| Long-term capital loss on stock held 3 years | (30,000) |

What amounts of her net gain are taxed at maximum rates of 25% and 28%, respectively?

- \$0; \$5,000
  > This applies the \$30,000 loss to the 25% group first. A net loss in the 0/15/20% group offsets the 28% group first, then the 25% group.
- [o] \$5,000; \$0
  > The \$30,000 loss wipes out the \$20,000 collectibles gain, and the remaining \$10,000 reduces the \$15,000 unrecaptured Section 1250 gain to \$5,000.
- \$13,000; \$0
  > This first uses \$8,000 of the long-term loss against the short-term gain. Losses net within the long-term groups first; the short-term gain is a separate net gain taxed at ordinary rates.
- \$15,000; \$20,000
  > This leaves the long-term loss stuck in its own group. A net loss in one group offsets net gains in the other groups.

Netting within each group gives a net short-term gain of \$8,000, a 28% group gain of \$20,000, a 25% group gain of \$15,000, and a 0/15/20% group loss of \$30,000. A net loss in the 0/15/20% group offsets the 28% group first, eliminating it, and the remaining \$10,000 offsets the 25% group, leaving \$5,000. The \$8,000 net short-term gain is not a loss, so it does not enter the long-term netting; it is taxed at ordinary rates. Priya has \$5,000 taxed at up to 25% and nothing at 28%.

```drawing
id: FIG-REG-00314
# The loss wipes out the highest-taxed gain first
text: A table. 28%, coins, Gain: $20,000; Canceled: $20,000; Taxed: $0. 25%, building, Gain: 15,000; Canceled: 10,000; Taxed: 5,000. Long-term, Gain: $35,000; Canceled: $30,000; Taxed: $5,000.
table Top rate | Gain | Canceled | Taxed
- 28%, coins | $20,000 | $20,000 | $0
- 25%, building | 15,000 | 10,000 | __5,000__
- (total) Long-term | $35,000 | $30,000 | $5,000
[phone]
table Top rate | Gain | Taxed
- 28%, coins | $20,000 | $0
- 25%, building | 15,000 | __5,000__
- (total) After the loss | $35,000 | $5,000
```

</MultipleChoice>

### The \$3,000 Loss Limit and Carryforwards {/* #the-3000-loss-limit-and-carryforwards */}

<Picture name="finn-sack" />

If losses exceed gains after netting, an individual may deduct up to **\$3,000** of the net capital loss against ordinary income each year (**\$1,500** if married filing separately). This amount is fixed by statute. Any unused loss carries forward **indefinitely** and keeps its character as short-term or long-term.

The \$3,000 has not moved since 1978. The [Tax Reform Act of 1976](https://www.govinfo.gov/content/pkg/STATUTE-90/pdf/STATUTE-90-Pg1520.pdf) raised the limit from \$1,000 to \$2,000 for 1977 and to \$3,000 for every year after that. In November 2026, [consumer prices](https://fred.stlouisfed.org/series/CPIAUCSL) were about five times their average for 1978, so \$3,000 bought about a fifth of what it had then. A large loss can take a very long time to use: an investor with a \$60,000 net loss and no later gains needs 20 years to deduct all of it.

> **Example:** Jamie has \$2,000 of short-term capital gain and \$12,000 of long-term capital loss. Her net capital loss is \$10,000, all long-term. She deducts \$3,000 against ordinary income this year and carries forward a \$7,000 long-term capital loss.

<MultipleChoice id="MCQ-REG-00296">

Alex and Morgan file a joint return for the current year. Their other taxable income is \$140,000, and they have the following capital gains and losses:

| Item | Amount |
|---|---:|
| Short-term capital gain | \$4,000 |
| Short-term capital loss | 1,000 |
| Long-term capital gain | 2,000 |
| Long-term capital loss | 15,000 |

What amount of net capital loss may Alex and Morgan deduct against ordinary income for the current year?

- [o] \$3,000
  > Their net capital loss is \$10,000 (a \$3,000 net short-term gain against a \$13,000 net long-term loss), and a joint return may deduct \$3,000 of it.
- \$6,000
  > This doubles the limit for a married couple. The \$3,000 limit applies per return, including a joint return; spouses filing separately get \$1,500 each.
- \$10,000
  > This is the full net capital loss. An individual may deduct only \$3,000 of it against ordinary income; the rest carries forward.
- \$13,000
  > This is the net long-term loss before netting. The \$3,000 net short-term gain must first absorb part of it.

Within each group, the short-term items net to a \$3,000 gain (\$4,000 - \$1,000) and the long-term items to a \$13,000 loss (\$2,000 - \$15,000). Across groups, the short-term gain offsets the long-term loss, leaving a \$10,000 net capital loss. Alex and Morgan deduct \$3,000 against ordinary income and carry forward the other \$7,000 as a long-term capital loss, with no expiration.

```drawing
id: FIG-REG-00315
# Where the $13,000 long-term loss goes
text: A bar. Net long-term loss: $13,000: $3,000 (cancels the gain), $3,000 (deducted) and $7,000 (carried to next year).
stack max=13000 Net long-term loss: $13,000
- gray 3000 $3,000 ;; Cancels the gain
- green 3000 $3,000 ;; Deducted
- (hatch) 7000 $7,000 ;; Carried to next year
```

</MultipleChoice>

#### Which Losses Carry Forward {/* #which-losses-carry-forward */}

<Picture name="finn-sorts" />

When netting leaves a loss in only one group, the whole carryforward has that group's character, as in Jamie's example. When both groups end in a loss, the taxpayer has to know which loss the \$3,000 deduction used up, because a short-term carryforward and a long-term carryforward are netted differently next year.

The rule is that the \$3,000 deduction comes out of the **net short-term capital loss first**. Only the part of the \$3,000 that the short-term loss cannot cover uses up long-term loss. What is left of each loss carries forward with its own character. Next year, a short-term carryforward is treated as a short-term capital loss and netted in the short-term group. A long-term carryforward is treated as a long-term capital loss and netted in the 28% group, so it offsets collectibles and qualified small business stock gain before other long-term gain; whatever it does not absorb there offsets the 25% group and then the 0/15/20% group, as in Step 2.

> **Example:** Avery has a net short-term capital loss of \$2,000 and a net long-term capital loss of \$7,000, a net capital loss of \$9,000. The \$3,000 deduction uses all \$2,000 of the short-term loss and \$1,000 of the long-term loss. Avery carries forward a \$6,000 long-term capital loss and no short-term loss.

```drawing
id: FIG-REG-00100
# The $3,000 uses up the short-term loss first
text: Two bars. All $2,000 of Avery's net short-term loss is deducted. Of the $7,000 net long-term loss, $1,000 is deducted, and $6,000 is carried forward and stays long-term.
slide: reg/6.6/second/2
stack max=7000 Net short-term loss: $2,000
- green 2000 $2,000 ;; Deducted first
stack max=7000 Net long-term loss: $7,000
- green 1000 $1,000 ;; Deducted
- (hatch) 6000 $6,000 ;; Carried forward, still long-term
```

<MultipleChoice id="MCQ-REG-00297">

Quinn, who is single, has the following capital gains and losses for the current year and no carryforwards from earlier years:

| Item | Amount |
|---|---:|
| Short-term capital gain | \$2,000 |
| Short-term capital loss | (7,000) |
| Long-term capital gain | 1,000 |
| Long-term capital loss | (5,000) |

What are Quinn's short-term and long-term capital loss carryforwards to next year, respectively?

- \$0; \$6,000
  > This treats the whole net capital loss as long-term. Each group's net loss keeps its own character, and the \$3,000 deduction comes out of the short-term loss first.
- [o] \$2,000; \$4,000
  > The \$3,000 deduction comes out of the \$5,000 net short-term loss first, leaving \$2,000 short-term and the full \$4,000 long-term to carry forward.
- \$5,000; \$1,000
  > This takes the \$3,000 deduction out of the long-term loss. The deduction uses up the net short-term loss first.
- \$5,000; \$4,000
  > This carries both net losses forward in full. The \$3,000 deducted against ordinary income this year reduces the carryforward.

The short-term items net to a \$5,000 loss (\$2,000 - \$7,000) and the long-term items to a \$4,000 loss (\$1,000 - \$5,000), a net capital loss of \$9,000. Quinn deducts \$3,000 against ordinary income, and that deduction comes out of the short-term loss first, leaving \$5,000 - \$3,000 = \$2,000. None of the long-term loss is used. Quinn carries forward a \$2,000 short-term capital loss and a \$4,000 long-term capital loss, and neither expires.

```drawing
id: FIG-REG-00316
# The $3,000 comes out of the short-term side
text: A table. Net loss, Short-term: $5,000; Long-term: $4,000. Deducted, Short-term: (3,000); Long-term: 0. Carried, Short-term: $2,000; Long-term: $4,000.
table | Short-term | Long-term
- Net loss | $5,000 | $4,000
- Deducted | (3,000) | 0
- (total) Carried | $2,000 | $4,000
```

</MultipleChoice>

#### A Year with Little Income {/* #a-year-with-little-income */}

The deduction uses up the carryforward only as far as there is income for it to reduce. A taxpayer whose taxable income would be zero without it does not waste the loss.

> **Example:** Sam, who is single, has \$14,000 of wages and an \$8,000 net long-term capital loss for 2026. The return deducts \$3,000, for AGI of \$11,000. But the \$16,100 standard deduction is more than the \$14,000 of wages, so Sam would have owed no tax without the \$3,000. None of the loss is used up, and all \$8,000 carries to 2027.

If income covers part of the \$3,000, only that part is used up. The Capital Loss Carryover Worksheet in the Schedule D instructions works this out. Its line 8 is the short-term carryforward, for line 6 of next year's Schedule D, and its line 13 is the long-term carryforward, for line 14.

<MultipleChoice id="MCQ-REG-01451">

Dot, who files single, has \$18,000 of wages for 2026 and a \$9,000 net long-term capital loss on stock. She has no other income, no adjustments to income, and no carryovers from earlier years, and she takes the \$16,100 standard deduction. Her return deducts \$3,000 of the capital loss, and her taxable income is zero. What is Dot's capital loss carryover to 2027?

- \$6,000
  > This treats the whole \$3,000 as used. Without it, Dot's taxable income would be only \$1,900, so only \$1,900 of the loss did any good.
- [o] \$7,100
  > Dot had \$18,000 - \$16,100 = \$1,900 of income for the loss to reduce, so \$1,900 is used up and \$7,100 carries over.
- \$7,900
  > This subtracts \$1,100, the part of the \$3,000 that Dot did not need. The part that she did use, \$1,900, is what reduces the carryover.
- \$9,000
  > This treats none of the loss as used. That would be right if Dot's wages were no more than her standard deduction, but they are \$1,900 more.

The deduction uses up a capital loss only as far as there is income for it to reduce. Without the \$3,000, Dot's taxable income would be \$18,000 - \$16,100 = \$1,900, so \$1,900 of the loss is used up. The other \$1,100 of the deduction did nothing for her and stays in the carryover, which is \$9,000 - \$1,900 = \$7,100, all long-term.

```drawing
id: FIG-REG-00317
# The loss is used only as far as there is income
text: Bars to compare. Income left after the standard deduction: $1,900. The $3,000 deduction on her return: $1,900 (used up) and $1,100 (did nothing, so it stays). $9,000 - $1,900 = $7,100 carried to 2027.
stack max=3000 Income left after the standard deduction
- gray 1900 $1,900
stack max=3000 The $3,000 deduction on her return
- green 1900 $1,900 ;; Used up
- (hatch) 1100 $1,100 ;; Did nothing, so it stays
small $9,000 - $1,900 = $7,100 carried to 2027.
```

</MultipleChoice>

#### Who Gets the Carryforward {/* #who-gets-the-carryforward */}

<Picture name="wedding" />

A carryforward belongs to the person who had the loss.

- **Two people who marry** and file a joint return combine their carryforwards. The joint return still deducts no more than \$3,000 a year.
- **A couple who filed jointly and now file separately** divide what is left by whose losses it came from, not in half. If they are still married, each deducts up to \$1,500 a year.
- **When a taxpayer dies,** the carryforward can be used on the final return, under the same limits, and then it ends. Neither the estate nor the heirs can deduct it.

> **Example:** Thea carries a \$5,000 long-term capital loss into 2028 and dies that year. With no other sales, her final return deducts \$3,000. The other \$2,000 is lost.

<MultipleChoice id="MCQ-REG-01452">

Ada and Ben filed a joint return for 2025, which left a \$24,000 long-term capital loss carryover. Of that, \$18,000 came from stock that Ada alone owned and \$6,000 from stock that Ben alone owned. For 2026, they are still married but file separate returns. Each has \$80,000 of wages and no capital gains or losses for the year. What amounts may Ada deduct for 2026 and carry over to 2027, respectively?

- \$1,500; \$10,500
  > This splits the \$24,000 in half. The carryover follows the spouse whose losses it came from, so Ada starts with \$18,000.
- [o] \$1,500; \$16,500
  > Ada takes the \$18,000 that came from her stock, deducts the \$1,500 allowed on a separate return, and carries over the rest.
- \$3,000; \$9,000
  > This splits the \$24,000 in half and uses the \$3,000 limit. The carryover is divided by whose losses it came from, and a married person who files separately may deduct only \$1,500.
- \$3,000; \$15,000
  > This starts with the right \$18,000 but uses the limit for other returns. A married person who files separately may deduct only \$1,500 a year.

When a couple stops filing jointly, what is left of a joint carryover is divided by whose losses it came from, not in half. Ada's share is the \$18,000 from her own stock. Because she is married and files separately, she may deduct only \$1,500 of it against her wages, and she carries over \$18,000 - \$1,500 = \$16,500 to 2027, still long-term.

```drawing
id: FIG-REG-00318
# Each spouse takes back his or her own losses
text: Bars to compare. The joint carryover: $24,000: $18,000 (Ada's stock) and $6,000 (Ben's stock). Ada's share in 2026: $18,000: $16,500 (carried to 2027) and $1,500 (deducted).
stack max=24000 The joint carryover: $24,000
- green 18000 $18,000 ;; Ada's stock
- gray 6000 $6,000 ;; Ben's stock
stack max=24000 Ada's share in 2026: $18,000
- green 16500 $16,500 ;; Carried to 2027
- dark 1500 $1,500 ;; Deducted
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01453">

Ned, who was single, died in August 2026. He had a \$20,000 long-term capital loss carryover from 2025. In 2026, before he died, he earned \$70,000 of wages and sold stock at a \$6,000 long-term gain, his only sale of the year. In 2027, his estate and his daughter, who inherits everything he owned, each sell investments at a gain. How much of the \$20,000 carryover is never used by anyone?

- \$0
  > This passes what is left to the estate or the daughter. A carryover belongs to the person who had the loss, and it ends with that person's final return.
- [o] \$11,000
  > The final return uses \$6,000 against the gain and \$3,000 against wages. The other \$11,000 ends with Ned.
- \$14,000
  > This leaves out the \$3,000 deduction. The final return follows the usual rules, so up to \$3,000 of a net capital loss still comes off Ned's wages.
- \$17,000
  > This leaves out the stock gain. The carryover offsets the year's \$6,000 gain before any of it is deducted against wages.

A capital loss carryover can be used on the taxpayer's final return, under the same limits as in any other year, and then it ends. On Ned's 2026 return, the \$20,000 first offsets the \$6,000 gain, which leaves a \$14,000 net capital loss, and \$3,000 of that comes off his wages. The remaining \$11,000 is lost. Neither the estate nor the daughter can use it, whatever gains they have.

```drawing
id: FIG-REG-00319
# What Ned's last return can use
text: A bar. The carryover from 2025: $20,000: $6,000 (cancels his gain), $3,000 (off his wages) and $11,000 (ends with Ned).
stack max=20000 The carryover from 2025: $20,000
- gray 6000 $6,000 ;; Cancels his gain
- gray 3000 $3,000 ;; Off his wages
- (hatch) 11000 __=yellow $11,000__ ;; Ends with Ned
```

</MultipleChoice>

### C Corporations {/* #c-corporations */}

C corporations follow different rules: their capital gains get no preferential rate, their capital losses can offset only capital gains, and an unused net capital loss is carried back 3 years and forward 5 years as a short-term loss. See [C Corporation](../taxation-of-entities/c-corporation.md#capital-gains-and-losses).

### Worthless Securities and Section 1244 Stock {/* #worthless-securities-and-section-1244-stock */}

<Picture name="worthless" />

When stock or a bond held as a capital asset becomes **wholly worthless**, nothing is sold, but the tax law treats the security as sold for \$0 on the **last day of the tax year** in which it became worthless. The loss is a capital loss, and that deemed sale date, not the day the company failed, ends the holding period, so it can make the loss long-term. A security that has only fallen in value gives no deduction until it is sold or becomes wholly worthless.

> **Example:** Nina paid \$10,000 for Grizzly Inc. bonds on September 1, 2025. In May 2026, Grizzly is liquidated and the bonds become worthless. They are treated as sold on December 31, 2026, so Nina has a \$10,000 long-term capital loss.

```drawing
id: FIG-REG-00101
# December 31 ends the holding period, not the day the company failed
text: A timeline. Nina buys the bonds on September 1, 2025. Grizzly is liquidated in May 2026, about 8 months later. The bonds count as sold for $0 on December 31, 2026, 16 months after she bought them, so the loss is long-term.
slide: reg/6.6/nosale/4
timeline 0..18 pad=0
- 2 September 1 ;; Nina buys
- 10.4 May ;; The bonds are worthless
- 18 December 31 ;; Counts as sold, for $0
- span gray row=2 2..10.4 About 8 months
- span green 2..18 16 months: long-term
- year gray 0..6 2025
- year gray 6..18 2026
```

**Section 1244** makes an exception for losses on small business stock. An individual who bought stock **directly from** a small business corporation, for money or property, may treat a loss on selling the stock, or on its becoming worthless, as an **ordinary loss** of up to **\$50,000** a year (**\$100,000** on a joint return). Any loss above that amount is a capital loss. The corporation qualifies if it received no more than \$1 million for its stock and most of its receipts come from an active business rather than from rents, royalties, dividends, and interest. Only the original owner gets the ordinary loss, so stock bought from another shareholder or on an exchange does not qualify, and neither does stock received for services.

> **Example:** In 2022, Owen, who is single, paid \$80,000 for newly issued shares of a qualifying small manufacturer. In 2026, the business fails and the shares become worthless. Owen has a \$50,000 ordinary loss and a \$30,000 long-term capital loss.

<MultipleChoice id="MCQ-REG-00298">

On March 10, 2025, Elena paid \$12,000 for 1,000 shares of Kodiak Corp. stock on a stock exchange as an investment. On February 15, 2026, Kodiak's assets are sold in bankruptcy, its shareholders receive nothing, and the shares become wholly worthless. How should Elena treat the \$12,000 loss?

- [o] As a long-term capital loss for 2026
  > A worthless security is treated as sold on the last day of the year it became worthless, December 31, 2026, more than a year after Elena bought the shares.
- As a short-term capital loss for 2026
  > This ends the holding period on February 15, 2026, the date the shares became worthless. The deemed sale date is the last day of the year, December 31, 2026.
- As an ordinary loss for 2026
  > Ordinary treatment under Section 1244 is only for stock bought directly from a small business corporation. Elena bought widely traded shares on an exchange.
- As a capital loss in a later year when sold
  > A wholly worthless security needs no sale. Elena deducts the loss for the year the shares became worthless.

A security that becomes wholly worthless is treated as sold for \$0 on the last day of the tax year in which it became worthless. Elena's shares are deemed sold on December 31, 2026, so her holding period runs from March 11, 2025, to that date, more than one year. Her \$12,000 loss is a long-term capital loss for 2026. Section 1244 does not apply, because she did not buy the shares from the corporation.

```drawing
id: FIG-REG-00320
# The shares count as sold on December 31
text: A timeline. Elena buys on March 10, 2025. Kodiak fails on February 15, 2026, about 11 months later. The shares count as sold for $0 on December 31, 2026, almost 22 months after she bought them, so the loss is long-term.
timeline 2.3..24 pad=0
- 2.3 March 10, 2025 ;; Elena buys
- 13.5 February 15, 2026 ;; The company fails
- 24 December 31, 2026 ;; Counts as sold, for $0
- span gray row=2 2.3..13.5 About 11 months
- span green 2.3..24 Almost 22 months: long-term
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00299">

In 2022, Leo paid \$150,000 for newly issued stock of Sun Bear Co., a manufacturer that received \$400,000 in total for its stock and qualifies as a small business corporation under Section 1244. In 2026, he sells all of it to an unrelated buyer for \$20,000. Leo and his wife, Maya, file a joint return with no other capital gains or losses. What total loss on the stock may they deduct against other income for 2026?

- \$3,000
  > This treats the whole \$130,000 loss as a capital loss subject to the \$3,000 limit. Section 1244 makes up to \$100,000 of it an ordinary loss on a joint return.
- \$53,000
  > This uses the \$50,000 limit for a single return. On a joint return, up to \$100,000 of a Section 1244 loss is ordinary.
- \$100,000
  > This deducts the ordinary part but leaves out the capital part. The \$30,000 above the limit is a capital loss, and \$3,000 of it is deductible this year.
- [o] \$103,000
  > On a joint return, \$100,000 of the loss is ordinary, and \$3,000 of the remaining \$30,000 capital loss is deductible this year.

Leo's loss is \$150,000 - \$20,000 = \$130,000. Because he bought the stock directly from a qualifying small business corporation, up to \$100,000 of the loss is ordinary on a joint return, and that part is fully deductible. The other \$30,000 is a long-term capital loss. With no capital gains to offset, they deduct \$3,000 of it and carry \$27,000 forward. The total deduction is \$100,000 + \$3,000 = \$103,000.

```drawing
id: FIG-REG-00321
# Most of the loss skips the $3,000 limit
text: A bar. Leo's loss: $130,000: $100,000 (ordinary: deducted in full), $27,000 (carried) and $3,000 (deducted). The last two parts are the capital loss. Green is what they deduct for 2026.
stack max=130000 Leo's loss: $130,000
- green 100000 $100,000 ;; Ordinary: deducted in full
- (hatch) 27000 $27,000 ;; Carried
- green 3000 $3,000 ;; Deducted
small The last two parts are the capital loss. Green is what they deduct for 2026.
```

</MultipleChoice>

#### The Year a Security Became Worthless {/* #the-year-a-security-became-worthless */}

<Picture name="empty-showroom" />

The loss belongs to the year in which the security became worthless, and the investor cannot choose another. In 1929, an investor paid \$32,440 for stock in a furniture company. Receivers took the company over in 1932, and it stopped operating in 1933. She claimed the loss for 1934, and the IRS said that the stock had not become worthless that year. In 1937, a lawsuit against the directors was settled, her share was \$12,500, and she claimed the remaining \$19,940 for 1937. The IRS said that the stock had not become worthless that year, either. The Tax Court found that it was already worthless before 1937, and in 1945 the [Supreme Court](https://static.case.law/us/326/html/0287-01.html) upheld that. The test, it said, is "a flexible, practical one, varying according to the circumstances of each case." What the investor believed counts, but so do events that anyone can see, such as a receivership, the end of operations, and debts far larger than what the company owns.

<Picture name="magnifier" />

Because the right year can be hard to see, the law gives more time to fix it. A taxpayer has **7 years** from the due date of that year's return, rather than the usual 3 years from filing, to claim a refund for a worthless security or a bad debt.

Stock that has lost 98% of its value is not worthless. The owner can sell it, or **abandon** it by giving up all rights in it for nothing in return. Abandoned stock is treated like worthless stock, as sold on the last day of the year, if the loss otherwise qualifies.

<MultipleChoice id="MCQ-REG-01454">

In 2018, Gil bought stock in Arctic Freight Co. In December 2022, creditors shut the company down. It owed far more than it owned, and its shareholders had no hope of receiving anything. Gil filed his 2022 return in April 2023 without claiming a loss, and in November 2026 he learns what happened. How may Gil claim his loss on the stock?

- On his 2026 return, because that is when he learned of it
  > The loss belongs to the year in which the stock became worthless, 2022. When the investor finds out does not move it.
- On his 2026 return, if he sells the shares to a stranger for \$1
  > Stock that is already worthless cannot be given a later loss by a token sale. It counts as sold on the last day of 2022.
- [o] On an amended 2022 return, within 7 years of its due date
  > The loss belongs to 2022, and the time to claim a refund for a worthless security is 7 years from that return's due date.
- He may not claim it, because more than 3 years have passed
  > Three years from filing is the usual time to claim a refund. A worthless security or a bad debt gets 7 years from the return's due date.

A loss on a worthless security belongs to the year in which the security became worthless, which events that anyone can see help to fix. When Arctic Freight shut down in December 2022 with debts far above its assets, the stock was worthless, so it is treated as sold on December 31, 2022. The usual 3 years to claim a refund ended in April 2026, but the law allows 7 years from the return's due date for a worthless security, so Gil can still amend his 2022 return.

```drawing
id: FIG-REG-00322
# Worthless stock gives Gil 7 years, not 3
text: A timeline. April 2023: 2022 return due. April 2026: Usual limit. November 2026: Gil finds out. April 2030: His limit. A period: 3 years. A period: 4 more for worthless stock.
timeline 2022.9..2030.3
- 2023.3 w=340 April 2023 ;; 2022 return due
- 2026.3 w=340 April 2026 ;; Usual limit
- 2026.9 ^ w=340 __November 2026__ ;; Gil finds out
- 2030.3 w=340 April 2030 ;; His limit
- span gray 2023.3..2026.3 3 years
- span green 2026.3..2030.3 4 more for worthless stock
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01455">

Rita paid \$40,000 in 2019 for Panda Industries stock, which she holds as an investment. In December 2026, the company is still operating, but her shares are worth only \$300. Rita wants to deduct her loss for 2026. Which of the following steps, taken before the end of the year, gives her a deductible loss for 2026?

- Selling all of the shares to her brother for \$300
  > A brother is a related party, so the loss on a sale to him is disallowed, even at a fair price.
- Selling the shares and buying them back a week later
  > Buying the same stock within 30 days makes this a wash sale. The loss is disallowed and added to the basis of the new shares.
- Asking her broker to certify that they are nearly worthless
  > Stock that is nearly worthless gives no deduction while the owner keeps it. It must be sold, abandoned, or wholly worthless.
- [o] Giving up all rights in the shares for nothing in return
  > This is an abandonment. Abandoned stock is treated like worthless stock, as sold for nothing on the last day of the year.

Stock that has only fallen in value, even by more than 99%, gives no deduction while its owner keeps it. Rita can sell it to an unrelated buyer, or she can abandon it by permanently giving up all rights in it for nothing in return. Abandoned stock is treated as if it became worthless, so she would have a \$40,000 long-term capital loss on December 31, 2026. A sale to her brother is a disallowed related-party loss, and a sale followed by a quick repurchase is a wash sale.

```drawing
id: FIG-REG-00323
# A low price is not enough
text: Questions in order. Does Rita part with the shares by December 31? If no: No loss yet. Do they stay out of her family? If no: Disallowed. Does she stay out of them for 30 days? If no: A wash sale. At the end: A $40,000 capital loss.
fork
- Does Rita part with the shares by December 31? | No > No loss yet
- Do they stay out of her family? | No > Disallowed
- Does she stay out of them for 30 days? | No > A wash sale
- (end) A $40,000 capital loss
```

</MultipleChoice>

#### More on Section 1244 Stock {/* #more-on-section-1244-stock */}

- **Money added later.** A contribution to the company's capital, with no new shares for it, raises the owner's basis, but that part of the basis is not Section 1244 stock. If an owner pays \$40,000 for new shares, later adds \$10,000 without getting more, and loses all of it, \$40,000 of the loss can be ordinary and \$10,000 is capital.
- **A gain is still a capital gain.** Section 1244 changes only losses.
- **The ordinary part counts as a business loss.** It can create or increase a net operating loss.
- **Two forms.** The ordinary part goes on Form 4797, line 10. Anything over the limit goes on Form 8949 and Schedule D.

<MultipleChoice id="MCQ-REG-01456">

In 2021, Greta paid \$60,000 for newly issued stock of Sun Bear Co., which is Section 1244 stock. In 2023, she contributed another \$20,000 to the company's capital and received no new shares for it. In 2026, the company fails, and her stock becomes wholly worthless. Greta and her husband file a joint return and have no capital gains. What are the amounts of their ordinary loss and their capital loss on the stock, respectively?

- \$0; \$80,000
  > This lets the later contribution spoil the whole investment. The \$60,000 that Greta paid for new shares still qualifies.
- \$50,000; \$30,000
  > This uses the \$50,000 limit for a single filer. On a joint return, the limit is \$100,000, so it does not cut the \$60,000.
- [o] \$60,000; \$20,000
  > Only the \$60,000 that Greta paid for newly issued shares is Section 1244 stock. The \$20,000 added later is a capital loss.
- \$80,000; \$0
  > This treats the \$20,000 as Section 1244 stock because the total is under \$100,000. Money added without new shares raises basis, but that part of the basis does not qualify.

Greta's basis is \$60,000 + \$20,000 = \$80,000, and all of it is lost. Section 1244 covers stock issued for money or property, and she received no stock for the \$20,000, so the loss on that part of her basis is a capital loss. The other \$60,000 is within the \$100,000 limit for a joint return, so it is an ordinary loss in full.

```drawing
id: FIG-REG-00324
# Only the first $60,000 bought shares
text: A bar. Greta's basis, all of it lost: $80,000: $60,000 (paid for new stock: ordinary) and $20,000 (no new shares: capital).
stack max=80000 Greta's basis, all of it lost: $80,000
- green 60000 $60,000 ;; Paid for new stock: ordinary
- gray 20000 $20,000 ;; No new shares: capital
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01457">

In 2026, Uri, who files single, has \$20,000 of wages and a \$65,000 loss on Section 1244 stock, which he bought from the corporation in 2020 and sells to an unrelated buyer. He has no other income, gains, or losses, and he takes the \$16,100 standard deduction. What is Uri's net operating loss (NOL) for 2026?

- \$0
  > This treats the stock as an investment whose loss cannot create an NOL. The ordinary part of a Section 1244 loss counts as a business loss.
- [o] \$30,000
  > The \$50,000 ordinary part of the loss counts as a business loss, and the \$20,000 of wages reduces it.
- \$45,000
  > This counts the whole \$65,000 as a business loss. Only the \$50,000 ordinary part does, and the other \$15,000 is a capital loss.
- \$46,100
  > This adds the \$16,100 standard deduction to the loss. Nonbusiness deductions such as this one do not increase an NOL.

For a single filer, \$50,000 of the \$65,000 loss is ordinary and \$15,000 is a capital loss. The ordinary part of a Section 1244 loss is treated as a loss from a trade or business, so it can create an NOL. Uri's wages reduce it: \$50,000 - \$20,000 = \$30,000. The standard deduction is a nonbusiness deduction, and he has no nonbusiness income for it to offset, so it adds nothing. The \$15,000 capital loss carries to 2027 as a capital loss, not as part of the NOL.

```drawing
id: FIG-REG-00325
# Only the ordinary part can become an NOL
text: Bars to compare. The loss on the stock: $65,000: $50,000 (ordinary, up to the limit) and $15,000 (capital). The ordinary part, against $20,000 of wages: $20,000 (cancels his wages) and $30,000 (NOL).
stack max=65000 The loss on the stock: $65,000
- green 50000 $50,000 ;; Ordinary, up to the limit
- gray 15000 $15,000 ;; Capital
stack max=65000 The ordinary part, against $20,000 of wages
- gray 20000 $20,000 ;; Cancels his wages
- green 30000 __$30,000__ ;; NOL
```

</MultipleChoice>

### Three Years of Losses, Step by Step {/* #three-years-of-losses-step-by-step */}

<Picture name="thea-suitcases" />

A large loss has to be followed one year at a time, because what a year starts with decides what its gains and losses do. Each year takes the same four steps:

1. Bring in last year's carryforward, each part in its own column.
2. Net the short-term column and the long-term column separately.
3. If one column is a gain and the other a loss, net them against each other.
4. Deduct up to \$3,000, and carry the rest forward with its label.

Thea is single and earns \$90,000 every year. Her investments do this:

- **In 2025,** she sells Polar Inc. stock after 6 months at a \$2,000 gain and Bear Co. stock after 4 years at a \$1,000 gain. The \$9,000 that she lent a friend becomes wholly worthless. So does her Kodiak Corp. stock, which she bought from another investor for \$7,000 in August 2024 and which fails in April 2025.
- **In 2026,** she sells Panda Industries stock after 5 months at a \$5,000 gain.
- **In 2027,** she sells her shares of Cub Canoe Co. for \$5,000. She paid the company \$65,000 for them in 2022, and they are Section 1244 stock. She also sells Koala Inc. stock after 3 years at a \$4,000 gain.

**2025: two losses, and nothing cancels**

- **Short-term:** \$2,000 - \$9,000 = a \$7,000 loss. The bad loan is short-term however long it was out.
- **Long-term:** \$1,000 - \$7,000 = a \$6,000 loss. Kodiak counts as sold on December 31, 2025, 16 months after she bought it.
- **Deduction:** \$3,000, all from the short-term loss.
- **Carried to 2026:** **\$4,000 short-term and \$6,000 long-term.**

**2026: one gain meets both losses**

- **Short-term:** \$5,000 - \$4,000 carried in = a \$1,000 gain.
- **Long-term:** the \$6,000 loss carried in.
- **Across the columns:** the \$1,000 gain cancels part of the long-term loss, which leaves \$5,000.
- **Deduction:** \$3,000, now from the long-term loss.
- **Carried to 2027:** **\$2,000 long-term.**

```drawing
id: FIG-REG-00102
# What the 2026 gain and deduction use up
text: Three bars. Thea's $5,000 gain on Panda Industries cancels all $4,000 of the short-term loss that she carried in, and the other $1,000 crosses over to the long-term loss. Of the $6,000 long-term loss, that gain cancels $1,000, $3,000 is deducted, and $2,000 is carried to 2027.
slide: reg/6.7/two/2
stack max=6000 Gain on Panda Industries: $5,000
- gray 4000 $4,000 ;; Cancels the short-term loss
- dark 1000 $1,000 ;; Crosses over
stack max=6000 Short-term loss carried in: $4,000
- gray 4000 $4,000 ;; Canceled
stack max=6000 Long-term loss carried in: $6,000
- dark 1000 $1,000 ;; Canceled
- green 3000 $3,000 ;; Deducted
- (hatch) 2000 $2,000 ;; Carried to 2027
```

<Picture name="thea-canoe" />

**2027: part of the loss is ordinary**

- **Cub Canoe:** the loss is \$65,000 - \$5,000 = \$60,000. Of that, \$50,000 is ordinary and comes off her wages in full. The other \$10,000 is a long-term capital loss.
- **Long-term:** \$4,000 - \$2,000 carried in - \$10,000 = an \$8,000 loss.
- **Deduction:** \$3,000, on top of the \$50,000.
- **Carried to 2028:** **\$5,000 long-term.**

Adding up the years is a quick check that no loss was dropped or used twice. Thea's capital losses are \$9,000 + \$7,000 + \$10,000 = \$26,000. Her gains used \$12,000 of them and three deductions used \$9,000, so \$5,000 is left.

```drawing
id: FIG-REG-00103
# Do the three years add up?
text: A running total. Thea's capital losses over three years are $26,000. Her gains canceled $12,000 of them, and three deductions of $3,000 used $9,000. The $5,000 that is left is the loss that she carries to 2028.
slide: reg/6.7/check
bridge h=440 $
- (start) Capital // losses | 26000
- Used by // gains | -12000
- $3,000 // a year | -9000
- (total) Left // for 2028 | ((5000))
```

The label matters even when the total does not change. If the 2026 gain had been long-term, it would have canceled \$5,000 of the \$6,000 long-term loss, and the \$3,000 deduction would have come out of the \$4,000 short-term loss. Thea would still carry \$2,000 to 2027, but \$1,000 of it would be short-term.

Two other facts would change 2027. If Thea were married and filed a joint return, the \$100,000 limit would make the whole \$60,000 ordinary, and she would have a \$2,000 net gain and nothing to carry. If she had bought the Cub Canoe shares from another owner, none of the loss would be ordinary, and she would carry \$55,000 to 2028.

<MultipleChoice id="MCQ-REG-01458">

Zoe, who files single and earns \$90,000 a year, had a \$9,000 short-term capital loss and a \$5,000 long-term capital loss in 2025, with no capital gains and no carryovers from earlier years. In 2026, her only sale is of stock that she held for 4 years, at a \$7,000 gain. What is Zoe's capital loss carryover to 2027?

- [o] \$1,000, all short-term
  > The \$6,000 short-term loss carried into 2026 is cut by \$2,000 of long-term gain and by the \$3,000 deduction, which leaves \$1,000.
- \$1,000, all long-term
  > This uses the long-term gain against the short-term loss first. A long-term gain first offsets the long-term loss carried in, and only the \$2,000 left over crosses to the short-term side.
- \$3,000, all short-term
  > This leaves the two groups apart. The \$2,000 net long-term gain must offset part of the \$6,000 short-term loss before the \$3,000 is deducted.
- \$4,000, all short-term
  > This stops at the 2026 net capital loss. Zoe also deducts \$3,000 of it against her other income for 2026.

In 2025, nothing offsets the losses. The \$3,000 deduction comes out of the short-term loss, so \$6,000 short-term and \$5,000 long-term carry to 2026. In 2026, the long-term group is \$7,000 - \$5,000 = a \$2,000 gain, and the short-term group is the \$6,000 loss. Together they are a \$4,000 net loss, all short-term. After the \$3,000 deduction, \$1,000 carries to 2027. As a check, the losses were \$14,000, the gain used \$7,000, and two deductions used \$6,000, which leaves \$1,000.

```drawing
id: FIG-REG-00326
# Two years, two kinds of loss
text: A table. 2025 losses, Short-term: $9,000; Long-term: $5,000. Deducted, Short-term: (3,000); Long-term: 0. 2026 gain, Short-term: (2,000); Long-term: (5,000). Deducted, Short-term: (3,000); Long-term: 0. To 2027, Short-term: $1,000; Long-term: $0.
table | Short-term | Long-term
- 2025 losses | $9,000 | $5,000
- Deducted | (3,000) | 0
- 2026 gain | (2,000) | (5,000)
- Deducted | (3,000) | 0
- (total) To 2027 | $1,000 | $0
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01459">

Luis, who files single and has \$120,000 of wages, starts 2026 with a \$4,000 long-term capital loss carryover. During 2026, he sells Section 1244 stock, which he bought from the corporation in 2020 for \$75,000, to an unrelated buyer for \$10,000. He also sells other stock, held for 3 years, at a \$9,000 gain. What is Luis's capital loss carryover to 2027?

- \$0
  > This treats the whole \$65,000 as ordinary. The \$100,000 limit is for a joint return, and Luis's is \$50,000, so \$15,000 is a capital loss.
- \$3,000
  > This leaves out the \$4,000 carried in from 2025. It joins the year's long-term items before anything is netted.
- [o] \$7,000
  > The long-term items net to \$9,000 - \$4,000 - \$15,000 = a \$10,000 loss, and Luis deducts \$3,000 of it.
- \$57,000
  > This treats the whole \$65,000 as a capital loss. Luis bought the stock from the corporation, so \$50,000 of the loss is ordinary and never enters the netting.

The loss on the Section 1244 stock is \$75,000 - \$10,000 = \$65,000. For a single filer, \$50,000 of it is ordinary and comes off his wages in full, and the other \$15,000 is a long-term capital loss. With the \$4,000 carried in and the \$9,000 gain, the long-term items net to a \$10,000 loss. Luis deducts \$3,000 more and carries \$7,000 to 2027, all long-term.

```drawing
id: FIG-REG-00327
# Only what is over the $50,000 limit joins the netting
text: A running total: Over the limit, $15,000; carried in, plus $4,000; gain on other stock, minus $9,000; deducted in 2026, minus $3,000; carried to 2027, $7,000.
bridge h=380 $
- (start) Over the // limit | 15000
- Carried in | +4000
- Gain on // other stock | -9000
- Deducted // in 2026 | -3000
- (total) Carried // to 2027 | 7000
[phone]
table | Amount
- Over the limit | $15,000
- Carried in | 4,000
- Gain on other stock | (9,000)
- Deducted in 2026 | (3,000)
- (total) Carried to 2027 | $7,000
```

</MultipleChoice>

---

## Sale of a Principal Residence (Section 121) {/* #sale-of-a-principal-residence-121 */}

<Picture name="sale-day" />

An individual who sells a **principal residence** may exclude up to **\$250,000** of gain (**\$500,000** on a joint return) if the taxpayer **owned** the home and **used** it as a principal residence for at least **2 of the 5 years** before the sale. The two years of ownership and use need not be the same years or consecutive. For the \$500,000 joint exclusion, either spouse may meet the ownership test, but both must meet the use test. The exclusion is available only once every **2 years**.

A tenant who lives in a house for 2 years, then buys it, moves out, and sells it 2 years later passes both tests, even though the years of use came before the years of ownership.

```drawing
id: FIG-REG-00104
# The two years can be different years
text: A timeline of the 5 years before the sale. The seller lives in the house as a tenant for 2 of them, from the end of year 1 to the end of year 3, then buys it, moves out, and owns it for the last 2.
slide: reg/6.8/tests/4
timeline 0..5 pad=110
- 0 5 years before
- 1 Rents it ;; Moves in
- 3 Buys it ;; Moves out
- 5 Sells it
- span green 1..3 Lived there: 2 years
- span gray 3..5 Owned it: 2 years
```

> **Example:** Alex and Morgan, who file jointly, bought their home 7 years ago for \$350,000 and have lived in it ever since. They sell it for \$900,000, realizing a \$550,000 gain. They exclude **\$500,000** and report a **\$50,000** long-term capital gain.

The \$250,000 and \$500,000 limits have been the same since [Congress set them in 1997](https://www.law.cornell.edu/uscode/text/26/121). In May of that year, the [median price of a new house](https://fred.stlouisfed.org/series/MSPNHSUS) was \$141,000. In November 2026, it was [about \$412,000](https://www.census.gov/construction/nrs/pdf/newressales_202611.pdf). The limits apply to the gain and not to the price, but as prices rise and the limits stay put, more owners who have been in one home for a long time have a gain that the exclusion does not cover.

A taxpayer who fails the 2-year tests because of a **change in place of employment**, **health**, or **unforeseen circumstances** may claim a **partial exclusion**:

$$\text{Partial Exclusion} = \text{Maximum Exclusion} \times \frac{\text{Months of Qualifying Ownership and Use}}{24}$$

The exclusion applies only to gains. A loss on selling a personal residence is not deductible, because the home is personal-use property.

<MultipleChoice id="MCQ-REG-00300">

Taylor, who is single, bought a home for \$300,000 and lived in it as her principal residence for 15 months. Her employer then transferred her to an office 400 miles away, and she sold the home for \$500,000, with no selling costs. She has never excluded gain on the sale of another home. What amount of gain must Taylor recognize on the sale?

- \$0
  > The full \$250,000 exclusion requires 2 years of ownership and use. A move for a new job allows only a partial exclusion, here less than the \$200,000 gain.
- [o] \$43,750
  > The partial exclusion is \$250,000 × 15/24 = \$156,250, so \$200,000 - \$156,250 of the gain is taxed.
- \$75,000
  > This applies the 15/24 fraction to the gain instead of to the \$250,000 maximum exclusion. The fraction scales the exclusion, not the gain.
- \$200,000
  > This allows no exclusion because Taylor failed the 2-year tests. A sale forced by a change in place of employment qualifies for a partial exclusion.

Taylor's realized gain is \$500,000 - \$300,000 = \$200,000. She owned and used the home for only 15 months, so she misses the 2-year tests, but the move for her job qualifies her for a partial exclusion: the \$250,000 maximum for a single filer times 15/24, or \$156,250. She recognizes \$200,000 - \$156,250 = \$43,750, a long-term capital gain because she owned the home for more than a year.

```drawing
id: FIG-REG-00328
# 15 of 24 months earn 15/24 of the exclusion
text: Bars to compare. The full exclusion: $250,000: $156,250 (15 months in the home) and $93,750 (the 9 months she misses). Taylor's gain: $200,000: $156,250 (excluded) and $43,750 (taxed).
stack max=250000 The full exclusion: $250,000
- gray 156250 $156,250 ;; 15 months in the home
- (hatch) 93750 $93,750 ;; The 9 months she misses
stack max=250000 Taylor's gain: $200,000
- gray 156250 $156,250 ;; Excluded
- green 43750 __$43,750__ ;; Taxed
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00301">

Dana, who is single, rented a house and lived in it as her principal residence for 10 months. She then bought the house from her landlord for \$300,000 and lived in it for 14 more months. Wanting a larger home, she sold it for \$500,000 and paid \$20,000 of real estate commissions. She has never excluded gain on the sale of another home. What amount of gain must Dana recognize on the sale?

- \$0
  > This counts the 10 months as a tenant toward the ownership test. Dana used the house for 24 months but owned it for only 14, so she fails the 2-year ownership test.
- \$34,167
  > This allows a partial exclusion of \$250,000 × 14/24. A partial exclusion requires a sale because of a change in place of employment, health, or unforeseen circumstances, and wanting a larger home is none of these.
- [o] \$180,000
  > Dana fails the ownership test and has no qualifying reason for a partial exclusion, so her whole gain of \$480,000 - \$300,000 is recognized.
- \$200,000
  > This ignores the \$20,000 of commissions. Selling expenses reduce the amount realized, and so the gain.

The amount realized is \$500,000 - \$20,000 = \$480,000, and the realized gain is \$480,000 - \$300,000 = \$180,000. Dana meets the use test, because her 24 months as a resident count whether she rented or owned, but she owned the house for only 14 months, so she fails the 2-year ownership test. Moving to a larger home is not a change in place of employment, health, or unforeseen circumstances, so no partial exclusion is available. She recognizes the full \$180,000 as a long-term capital gain.

```drawing
id: FIG-REG-00329
# Renting counts as living there, but not as owning
text: A timeline of 24 months. Dana rents the house from the start, buys it after 10 months, and sells it after 24. She lived there for 24 months, which meets the use test, but owned it for only 14 months, which fails the ownership test.
timeline 0..24 pad=0
- 0 She rents it
- 10 Month 10 ;; She buys it
- 24 Month 24 ;; She sells it
- span green row=2 0..24 Lived there for 24 months: enough
- span dark 10..24 Owned it for 14: too short
```

</MultipleChoice>

### Depreciation and Nonqualified Use {/* #depreciation-and-nonqualified-use */}

Two rules keep the exclusion from sheltering gain that does not come from living in the home.

<Picture name="reg/6.8/home-office" />

**Depreciation.** Gain equal to any depreciation claimed on the home after May 6, 1997, such as for a home office or a period of rental use, cannot be excluded. It is taxed even when the rest of the gain is excluded, as unrecaptured Section 1250 gain at up to 25%. When the office was a room inside the house, only the depreciation is taxed; the gain is not split between the office and the rest of the home.

**Nonqualified use.** Gain is also taxed to the extent it belongs to periods of **nonqualified use** after 2008, when neither spouse used the property as a principal residence, such as years it served as a vacation home or rental before the owners moved in. The gain, apart from any depreciation, is allocated by time:

$$\text{Gain Not Excludable} = \text{Gain} \times \frac{\text{Nonqualified Use After 2008}}{\text{Total Period of Ownership}}$$

Time after the owner moves out does not count if it falls within the 5 years before the sale, so renting out a former home for a year or two before selling it leaves the exclusion intact, apart from any depreciation taken while it was rented. Temporary absences of up to 2 years for work or health do not count either.

> **Example:** Hana and Theo, who file jointly, bought a beach house on January 1, 2019, and used it as a vacation home through 2022. They moved in on January 1, 2023, and sold it on December 31, 2026, at a \$400,000 gain. Four of their 8 years of ownership were nonqualified use, so 4/8 × \$400,000 = \$200,000 of the gain is taxed. They exclude the other \$200,000.

```drawing
id: FIG-REG-00105
# The years before it was their home are taxed
text: A timeline of the 8 years that Hana and Theo owned the house. For the first 4, from January 2019, it was a vacation home. From January 2023 until the sale in December 2026, it was their home. So 4 of 8 years, or half of the gain, is taxed.
slide: reg/6.8/before/2
timeline 0..8 pad=110
- 0 January 2019 ;; They buy it
- 4 January 2023 ;; They move in
- 8 December 2026 ;; They sell it
- span dark 0..4 Vacations: 4 years
- span green 4..8 Their home: 4 years
```

<MultipleChoice id="MCQ-REG-00302">

In 2026, Logan, who is single, sells the home he has owned and used as his principal residence since 2020. From 2021 through 2025, he used a bedroom, 10% of the floor space, exclusively and regularly as his consulting office and claimed \$20,000 of depreciation. His realized gain, computed with a basis reduced by the depreciation, is \$150,000. He has never excluded gain on another home. What amount of gain must Logan recognize?

- \$0
  > This excludes the whole gain because it is under \$250,000. Gain equal to depreciation claimed after May 6, 1997, cannot be excluded.
- \$15,000
  > This allocates 10% of the gain to the office as business property. When the office is inside the home, no allocation is made; only the depreciation is taxed.
- [o] \$20,000
  > Gain equal to the \$20,000 of depreciation cannot be excluded, and the rest of the gain falls within the \$250,000 exclusion.
- \$150,000
  > This denies the exclusion because part of the home was used in a business. Logan meets the ownership and use tests for the whole home, and only the depreciation is taxed.

Logan owned the home and used it as his principal residence for more than 2 of the 5 years before the sale, so he qualifies for the \$250,000 exclusion. Because the office was part of the house, the gain is not split between business and personal use. The only gain he cannot exclude is the \$20,000 equal to the depreciation he claimed after May 6, 1997, which is taxed as unrecaptured Section 1250 gain at up to 25%. He excludes the other \$130,000.

```drawing
id: FIG-REG-00330
# The office gives back only its depreciation
text: A bar. Logan's gain: $150,000: $130,000 (excluded, office and all) and $20,000 (taxed).
stack max=150000 Logan's gain: $150,000
- gray 130000 $130,000 ;; Excluded, office and all
- green 20000 __$20,000__ ;; Taxed
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00303">

Robin and Sam, who file jointly, bought a lake house on January 1, 2019, and used it only as a vacation home, never renting it out, through December 31, 2020. On January 1, 2021, they moved in and used it as their principal residence until they sold it on December 31, 2026. Their realized gain is \$400,000, and they never claimed depreciation on the house. What amount of gain must Robin and Sam recognize on the sale?

- \$0
  > This excludes the whole gain because it is under \$500,000. The 2 years as a vacation home after 2008 are nonqualified use, and the gain allocated to them cannot be excluded.
- \$25,000
  > This scales the \$500,000 maximum exclusion by 6/8. The nonqualified use fraction applies to the gain, not to the exclusion limit.
- [o] \$100,000
  > Two of their 8 years of ownership were nonqualified use, so 2/8 of the \$400,000 gain cannot be excluded.
- \$160,000
  > This divides by the 5-year look-back period. The fraction's denominator is the total period of ownership, 8 years.

Robin and Sam owned the house for 8 years. The 2 years it served as a vacation home, 2019 and 2020, are nonqualified use because they fall after 2008 and neither spouse used the house as a principal residence. The gain that cannot be excluded is \$400,000 × 2/8 = \$100,000. The other \$300,000 qualifies for the exclusion, because they lived in the house for more than 2 of the 5 years before the sale and \$300,000 is within the \$500,000 limit.

```drawing
id: FIG-REG-00331
# Two vacation years of the eight are taxed
text: A timeline. January 2019: They buy it. January 2021: They move in. December 2026: They sell it. A period: $100,000 taxed. A period: $300,000 excluded: their home.
timeline 2019..2027
- 2019 w=400 January 2019 ;; They buy it
- 2021 w=400 January 2021 ;; They move in
- 2027 w=400 December 2026 ;; They sell it
- span green 2019..2021 $100,000 taxed
- span gray 2021..2027 $300,000 excluded: their home
```

</MultipleChoice>

---

## Disallowed Losses {/* #disallowed-losses */}

Several losses are disallowed, either permanently or for now. A helpful mnemonic is **WRaP**: **W**ash sales, **R**elated parties, and **P**ersonal-use property.

### Wash Sales {/* #wash-sales */}

<Picture name="calendar" />

A **wash sale** (**Section 1091**) occurs when a taxpayer sells stock or securities at a loss and buys **substantially identical** stock or securities within **30 days before or after** the sale, a 61-day window. The loss is **disallowed**, but it is added to the basis of the replacement shares, so the taxpayer recovers it when those shares are sold. The rule applies only to losses, and only to stock and securities (including options to buy them).

The rule looks across all of the taxpayer's accounts and also applies when the taxpayer's **spouse** or **traditional or Roth IRA** buys substantially identical stock or securities within the 61-day window. When an IRA makes the replacement purchase, the disallowed loss is not added to any basis and is lost permanently (see [Determination of Basis](./determination-of-basis.md#replacement-shares-bought-in-an-ira)).

> **Example:** On November 10, Sarah sells 100 shares of Grizzly Inc. stock for \$4,000, a \$3,000 loss on her \$7,000 basis. On November 25, she buys 100 shares of Grizzly Inc. for \$4,500.
>
> - The \$3,000 loss is **disallowed**.
> - Her basis in the new shares is \$4,500 + \$3,000 = **\$7,500**.
> - Her holding period for the new shares includes the time she held the old ones.

```drawing
id: FIG-REG-00106
# The window is 30 days on each side
text: A timeline from October 11 to December 10. Sarah sells on November 10 and buys on November 25, inside the 30 days before and after the sale.
slide: reg/6.4/window/3
timeline 0..60 pad=120
- 0 October 11
- 30 November 10 ;; She sells
- 45 November 25 ;; She buys
- 60 December 10
- span green 0..60 Buy in here, and the loss is disallowed
```

<MultipleChoice id="MCQ-REG-00304">

Morgan had the following stock transactions in the current year. Morgan bought the Polar shares he sold on November 10 several years ago.

| Date | Transaction |
|---|---|
| October 25 | Bought 100 shares of Polar Inc. stock |
| November 10 | Sold 100 shares of Polar Inc. stock at a \$3,000 loss |
| November 15 | Sold 50 shares of Grizzly Inc. stock at a \$2,000 gain |
| November 30 | Bought 50 shares of Grizzly Inc. stock |
| December 1 | Sold 200 shares of Panda Industries stock at a \$1,500 loss |
| December 12 | Bought call options to buy 200 shares of Panda Industries stock |

What is Morgan's net recognized gain or loss from the three sales?

- (\$1,000)
  > This allows the Polar loss because Morgan bought the replacement shares before the sale. The 61-day window runs 30 days before and 30 days after the sale, so the October 25 purchase makes it a wash sale.
- \$0
  > This defers the Grizzly gain as well as the losses. The wash sale rule applies only to losses, so a gain is recognized even if identical shares are bought back.
- \$500
  > This allows the Panda loss because Morgan bought options rather than shares. Options to buy substantially identical stock count as replacement securities.
- [o] \$2,000
  > Both losses are disallowed as wash sales, and only the Grizzly gain is recognized.

The Polar loss is disallowed because Morgan bought identical shares 16 days before the sale, inside the 30-day window. The Panda loss is disallowed because he bought options to acquire the same stock 11 days after the sale. The Grizzly sale produced a gain, and the wash sale rule does not apply to gains. Morgan recognizes the \$2,000 gain, and each disallowed loss is added to the basis of the replacement shares or options.

```drawing
id: FIG-REG-00332
# The rule takes back losses, never gains
text: A table. Polar, a loss, Bought again: 16 days before; Result: $3,000 disallowed. Panda, a loss, Bought again: Options, 11 days after; Result: $1,500 disallowed. Grizzly, a gain, Bought again: 15 days after; Result: $2,000 taxed.
table Sale | Bought again | Result
- Polar, a loss | 16 days before | $3,000 disallowed
- Panda, a loss | Options, 11 days after | $1,500 disallowed
- Grizzly, a gain | 15 days after | __$2,000 taxed__
[phone]
table Sale | Bought again | Counts?
- Polar: loss | 16 days before | No
- Panda: loss | 11 days after | No
- Grizzly: gain | 15 days after | __$2,000__
```

</MultipleChoice>

### Related Party Losses {/* #related-party-losses-267 */}

A loss on a sale or exchange between **related parties** (**Section 267**) is disallowed. Related parties include:

- Family members: a spouse, brothers and sisters, ancestors, and lineal descendants (but **not** in-laws, aunts, uncles, nieces, nephews, or cousins)
- An individual and a corporation in which the individual owns, directly or indirectly, more than 50% of the stock
- Other related-party relationships, such as a trust's grantor and its fiduciary

```drawing
id: FIG-REG-00107
# Up, down, and to the side, but no farther
text: A family tree around the seller. In green, the seller's related parties: parents and grandparents, brothers and sisters, a spouse, and children and grandchildren. In gray, the relatives who do not count: aunts and uncles, nieces and nephews, and in-laws.
slide: reg/6.9/family/2
svg h=580
<path d="M960 120V232M960 352V462M600 352V462M1024 292H1226M1352 292H1554M600 232V172H960M380 62H890" fill="none" stroke="var(--line)" stroke-width="4" />
<picture name="brown-portrait" x="960" y="350" width="116" height="116" /><text x="884" y="304" text-anchor="end" font-weight="500">The seller</text>
<picture name="elder-bears" x="960" y="122" width="120" height="120" /><text x="1040" y="74">Parents, grandparents</text>
<picture name="bear-cubs" x="960" y="578" width="130" height="130" /><text x="1040" y="534">Children, grandchildren</text>
<picture name="brown-clerk" x="600" y="350" width="116" height="116" /><text x="526" y="304" text-anchor="end">Brothers, sisters</text>
<picture name="polar-portrait" x="1288" y="350" width="116" height="116" /><text x="1288" y="400" text-anchor="middle">Spouse</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="polar-clerk" x="1620" y="350" width="116" height="116" /></g><text class="ax" x="1620" y="400" text-anchor="middle">In-laws</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="brown-admin" x="310" y="118" width="116" height="116" /></g><text class="ax" x="240" y="74" text-anchor="end">Aunts, uncles</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bear-cubs" x="600" y="578" width="116" height="116" /></g><text class="ax" x="526" y="534" text-anchor="end">Nieces, nephews</text>
small Full color: a related party. Gray: not one
[phone]
svg w=820 h=720
<path d="M480 124V262M480 376V504M140 462V504M548 318H672M140 260V192H480" fill="none" stroke="var(--line)" stroke-width="4" />
<picture name="elder-bears" x="480" y="122" width="120" height="120" /><text x="552" y="56">Parents,</text><text x="552" y="100">grandparents</text>
<picture name="brown-portrait" x="480" y="374" width="112" height="112" /><text x="410" y="330" text-anchor="end" font-weight="500">The seller</text>
<picture name="brown-clerk" x="140" y="374" width="112" height="112" /><text x="0" y="414">Brothers,</text><text x="0" y="456">sisters</text>
<picture name="polar-portrait" x="740" y="374" width="112" height="112" /><text x="740" y="414" text-anchor="middle">Spouse</text>
<picture name="bear-cubs" x="480" y="622" width="120" height="120" /><text x="552" y="556">Children,</text><text x="552" y="600">grandchildren</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bear-cubs" x="140" y="622" width="112" height="112" /></g><text class="ax" x="0" y="668">Nieces,</text><text class="ax" x="0" y="710">nephews</text>
small Full color: a related party. Gray: not one. Aunts, uncles, cousins, and in-laws are not, either
```

:::info[Real-world example: McWilliams v. Commissioner]

The related-party loss rule holds even when two family members never deal directly with each other. In 1940 and 1941, a man who managed his wife's investments as well as his own instructed his broker several times to sell a stock for one of them and, at the same time, buy the same number of shares for the other. Both orders went through the stock exchange at the market price, so the shares were sold to strangers and bought from strangers. In [*McWilliams v. Commissioner*](https://static.case.law/us/331/html/0694-01.html) (1947), the Supreme Court disallowed the losses. It called the rule "an absolute prohibition," and routing the trades through the exchange made no difference.

:::

<Picture name="land-deal" />

The buyer takes a cost basis. If the buyer later sells to an unrelated party at a **gain**, the buyer may use the seller's disallowed loss to reduce that gain, but not below zero. The disallowed loss never creates or increases a loss for the buyer.

> **Example:** Marcus sells land to his daughter Priya for \$60,000. His adjusted basis was \$80,000, so he has a \$20,000 loss, which is **disallowed**.
>
> - If Priya later sells the land to an unrelated buyer for \$90,000, her realized gain is \$30,000. She offsets it with Marcus's \$20,000 disallowed loss and reports a **\$10,000 gain**.
> - If she sells for \$65,000 instead, her \$5,000 gain is offset by \$5,000 of the disallowed loss, so she reports **no gain**. The other \$15,000 is lost permanently.

```drawing
id: FIG-REG-00108
# Priya's result depends on two numbers
text: A line of prices in three zones. Below $60,000, what Priya paid, she has a loss of her own. Between $60,000 and $80,000, her father's basis, she has no gain or loss, as at $65,000. Above $80,000, she has a gain: at $90,000, a gain of $10,000.
slide: reg/6.9/prices/4
svg h=465
<g><text x="840" y="36" text-anchor="middle" font-weight="500">$65,000</text></g><pointer from="840 62" to="840 128" class="gray" bend="0" />
<g><text x="1410" y="36" text-anchor="middle" font-weight="500">$90,000</text></g><pointer from="1410 62" to="1410 128" class="green" bend="0" />
<bar x="0" y="150" width="540" class="dark" /><bar x="594" y="150" width="492" class="hatch" /><bar x="1140" y="150" width="540" class="green" />
<g><text x="567" y="282" text-anchor="middle" font-weight="500">$60,000</text><text class="ax" x="567" y="334" text-anchor="middle">Priya paid</text></g>
<g><text x="1113" y="282" text-anchor="middle" font-weight="500">$80,000</text><text class="ax" x="1113" y="334" text-anchor="middle">Marcus's basis</text></g>
<g><text x="0" y="450" font-weight="500">Only her own loss</text></g>
<g><text x="594" y="450" font-weight="500">No gain, no loss</text></g>
<g><text x="1140" y="450" font-weight="500">A $10,000 gain</text></g>
[phone]
svg w=820 h=460
<g><text x="410" y="36" text-anchor="middle" font-weight="500">$65,000</text></g><pointer from="410 62" to="410 128" class="gray" bend="0" />
<g><text x="700" y="36" text-anchor="middle" font-weight="500">$90,000</text></g><pointer from="700 62" to="700 128" class="green" bend="0" />
<bar x="0" y="150" width="240" class="dark" /><bar x="290" y="150" width="240" class="hatch" /><bar x="580" y="150" width="240" class="green" />
<g><text x="265" y="282" text-anchor="middle" font-weight="500">$60,000</text><text class="ax" x="265" y="330" text-anchor="middle">Priya paid</text></g>
<g><text x="555" y="282" text-anchor="middle" font-weight="500">$80,000</text><text class="ax" x="555" y="330" text-anchor="middle">Marcus's basis</text></g>
<g><text x="0" y="440" font-weight="500">Her own loss</text></g>
<g><text x="410" y="440" text-anchor="middle" font-weight="500">Nothing</text></g>
<g><text x="820" y="440" text-anchor="end" font-weight="500">$10,000 gain</text></g>
```

TCP tests related-party transactions in more depth, including constructive ownership and imputed interest. See [Related Party Transactions](../../tcp/property-transactions/related-party-transactions.md).

<MultipleChoice id="MCQ-REG-00305">

During the current year, Marcus sells shares of four different stocks at a loss, each at its fair market value. Which of the following sales produces a deductible loss?

- A sale to his sister
  > A sister is a related family member, so the loss is disallowed. The buyer may use it later only to reduce a gain on her own sale.
- A sale to a corporation in which he owns 60% of the stock
  > A corporation in which Marcus owns more than 50% of the stock is a related party, so the loss is disallowed.
- [o] A sale to his wife's brother
  > In-laws are not related parties under the related-party loss rule, so a sale at fair market value to a brother-in-law produces a deductible capital loss.
- A sale on an exchange, with identical shares bought back 20 days later
  > Buying substantially identical shares within 30 days makes this a wash sale. The loss is disallowed and added to the basis of the new shares.

The related-party loss rule disallows losses on sales between related parties: family members (spouse, siblings, ancestors, and lineal descendants) and an individual and a corporation more than 50% owned by that individual, among others. In-laws are not on the list, so the sale to Marcus's brother-in-law produces a deductible loss. The wash sale rule separately disallows the loss on shares bought back within 30 days, deferring it through the basis of the new shares.

```drawing
id: FIG-REG-00333
# A brother-in-law is no relative here
text: Questions in order. Is the buyer a sibling, spouse, parent, or child? If yes: Disallowed. Is it a corporation he owns more than 50% of? If yes: Disallowed. Does he buy the shares back within 30 days? If yes: A wash sale. At the end: Deductible, as for his wife's brother.
fork
- Is the buyer a sibling, spouse, parent, or child? | Yes > Disallowed
- Is it a corporation he owns more than 50% of? | Yes > Disallowed
- Does he buy the shares back within 30 days? | Yes > A wash sale
- (end) Deductible, as for his wife's brother
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00306">

Marcus sells shares of Kodiak Corp. stock to his son Jordan for \$30,000, their fair market value. Marcus's adjusted basis in the shares was \$45,000. Two years later, Jordan sells the shares to an unrelated buyer for \$38,000. What amount of Marcus's loss is lost permanently?

- \$0
  > This treats the disallowed loss like a wash sale loss, carried in full to the buyer's basis. Under the related-party rule, the buyer takes a cost basis and may use the loss only to reduce a later gain.
- [o] \$7,000
  > Jordan's \$8,000 gain absorbs \$8,000 of the \$15,000 disallowed loss, and the other \$7,000 is never deducted by anyone.
- \$8,000
  > This is the part of the disallowed loss that Jordan uses to offset his gain. The part that is lost is what remains after that offset.
- \$15,000
  > This assumes the disallowed loss is lost entirely. When the related buyer later sells at a gain, the seller's disallowed loss reduces that gain.

Marcus realizes a \$15,000 loss (\$30,000 - \$45,000), which is disallowed because Jordan is his son. Jordan's basis is his \$30,000 cost, so his sale for \$38,000 produces an \$8,000 realized gain. He may offset that gain with \$8,000 of Marcus's disallowed loss and reports no gain. The other \$15,000 - \$8,000 = \$7,000 of the loss is lost permanently.

```drawing
id: FIG-REG-00334
# Jordan's price stops short of Marcus's basis
text: A timeline. $30,000: Jordan's cost. $38,000: Jordan's price. $45,000: Marcus's basis. A period: $8,000 covers Jordan's gain. A period: $7,000 lost for good.
timeline 28..47 pad=40
- 30 $30,000 ;; Jordan's cost
- 38 $38,000 ;; Jordan's price
- 45 $45,000 ;; Marcus's basis
- span gray 30..38 $8,000 covers Jordan's gain
- span green 38..45 $7,000 lost for good
```

</MultipleChoice>

### Personal-Use Property {/* #personal-use-property */}

<Picture name="car" />

A loss on selling **personal-use property**, such as a personal residence, car, furniture, or jewelry, is not deductible. A **gain** on the same property is taxable as a capital gain. This asymmetry appears often on the exam.

> **Example:** Taylor sells a personal boat for \$5,000 that cost \$12,000. The \$7,000 loss is **nondeductible**. If Taylor had sold the boat for \$15,000 instead, the \$3,000 gain would be a **taxable capital gain**.

<MultipleChoice id="MCQ-REG-00307">

During the current year, Taylor, who is single, sold three assets, each held for more than one year: her personal car at a \$12,000 loss, a personal-use boat at a \$4,000 gain, and stock held as an investment at a \$9,000 loss. She had no other capital gains or losses and no carryovers from earlier years. What amount of capital loss carryforward does Taylor have to next year?

- [o] \$2,000
  > The boat's \$4,000 gain and the stock's \$9,000 loss net to a \$5,000 capital loss. Taylor deducts \$3,000 and carries \$2,000 forward.
- \$5,000
  > This is the full net capital loss. Taylor deducts \$3,000 of it against ordinary income this year, so only \$2,000 carries forward.
- \$6,000
  > This leaves out the boat's gain. A gain on personal-use property is a taxable capital gain, and it offsets the stock loss.
- \$14,000
  > This includes the \$12,000 loss on the personal car. A loss on personal-use property is not deductible and never enters the netting.

The car loss is nondeductible because the car is personal-use property, but the boat gain is a taxable capital gain. Netting the capital items gives \$4,000 - \$9,000 = a \$5,000 net long-term capital loss. Taylor deducts \$3,000 against ordinary income and carries the remaining \$2,000 forward as a long-term capital loss, with no expiration.

```drawing
id: FIG-REG-00335
# The car's loss never enters the netting
text: Bars to compare. The car: a $12,000 loss: Personal use: not deductible. The stock: a $9,000 loss: $4,000 (cancels the boat's gain), $3,000 (deducted) and $2,000 (carried).
stack max=12000 The car: a $12,000 loss
- (hatch) 12000 Personal use: not deductible
stack max=12000 The stock: a $9,000 loss
- gray 4000 $4,000 ;; Cancels the boat's gain
- gray 3000 $3,000 ;; Deducted
- green 2000 __$2,000__ ;; Carried
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Gain or loss formula | Amount realized (cash + FMV of property/services + debt assumed/subject to - selling costs) minus adjusted basis |
| Capital vs. noncapital assets | Every asset is capital unless excluded (inventory, receivables, Section 1231 business property tested in TCP, creator-held copyrights/patents, business supplies) |
| Bad debts | Nonbusiness bad debt: wholly worthless bona fide debt with basis is a short-term capital loss; business bad debt is an ordinary loss (partial worthlessness allowed), except employee bad debts, which are permanently disallowed miscellaneous itemized deductions |
| Holding period | Short-term: one year or less; long-term: more than one year; starts day after acquisition; gifts tack with carryover basis; wash sales tack; inherited property is always long-term |
| Digital assets | Property; sales, crypto-to-crypto swaps, and paying for goods or services trigger capital gain or loss; mining, staking, and hard-fork airdrops are ordinary income at FMV; wash sale rule does not currently apply to non-security digital assets; reported on Form 1099-DA, Form 8949, and Schedule D |
| Individual capital gain rates & netting | Short-term = ordinary rates; 28% collectibles and taxable Section 1202 QSBS; 25% unrecaptured Section 1250 gain; 0/15/20% most long-term; net within groups then offset highest-rate gains first; \$3,000 annual net loss limit (\$1,500 MFS); indefinite carryforward using short-term first |
| Worthless securities & Section 1244 | Wholly worthless securities deemed sold December 31 for \$0 (7-year refund window); Section 1244 original-issue small business stock allows up to \$50,000 (\$100,000 joint) ordinary loss per year |
| Principal residence (Section 121) | Exclude up to \$250,000 (\$500,000 joint) with 2-of-5-year ownership and use; partial exclusion scales the limit for job, health, or unforeseen circumstances; post-May 6, 1997 depreciation and post-2008 pre-residence nonqualified use are taxed |
| Disallowed losses (WRaP) | Wash sales (61-day window, including spouse and IRA; IRA loss permanently lost); related-party sales (loss disallowed, buyer may offset later gain only); personal-use losses nondeductible while gains are taxable |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00308">

Drew bought a rental house for \$200,000 and later added a \$30,000 deck. He has claimed \$45,000 of depreciation on the house. In the current year, he sells it to a buyer who pays \$120,000 in cash and takes the house subject to Drew's \$140,000 mortgage. Drew pays \$15,000 of selling expenses. What is Drew's realized gain or loss on the sale?

- (\$80,000)
  > This leaves out the \$140,000 mortgage. Debt that the buyer takes the property subject to is part of the amount realized, just like debt the buyer assumes.
- \$15,000
  > This leaves the \$45,000 of depreciation in basis. Depreciation reduces adjusted basis, so the adjusted basis is \$185,000, not \$230,000.
- [o] \$60,000
  > The amount realized is \$120,000 + \$140,000 - \$15,000 = \$245,000, and the adjusted basis is \$200,000 + \$30,000 - \$45,000 = \$185,000.
- \$90,000
  > This leaves the \$30,000 deck out of basis. Improvements increase adjusted basis.

The amount realized is the \$120,000 of cash plus the \$140,000 mortgage the buyer takes the house subject to, less the \$15,000 of selling expenses, or \$245,000. The adjusted basis is the \$200,000 cost, plus the \$30,000 deck, less the \$45,000 of depreciation, or \$185,000. Drew's realized gain is \$245,000 - \$185,000 = \$60,000.

```drawing
id: FIG-REG-00336
# The mortgage is part of what the buyer pays
text: Bars to compare. What Drew gets: $260,000: $120,000 (cash) and $140,000 (mortgage the buyer takes over). What it covers: $185,000 (adjusted basis), $60,000 (gain) and $15,000 (costs).
stack max=260000 What Drew gets: $260,000
- gray 120000 $120,000 ;; Cash
- dark 140000 $140,000 ;; Mortgage the buyer takes over
stack max=260000 What it covers
- gray 185000 $185,000 ;; Adjusted basis
- green 60000 __$60,000__ ;; Gain
- gray 15000 $15,000 ;; Costs
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00309">

Jesse, who is single, bought bitcoin as an investment in July 2025. In March 2026, he sells all of it at a \$14,000 loss, and 5 days later he buys the same amount of bitcoin back. During 2026, he also sells stock he has held for 3 years at a \$4,000 gain. He has no other capital gains or losses and no carryforwards. What amount of capital loss may Jesse deduct against his ordinary income for 2026?

- \$0
  > This applies the wash sale rule to the bitcoin. The rule reaches only stock and securities, so the \$14,000 loss is allowed even though Jesse bought bitcoin back within 30 days.
- [o] \$3,000
  > The \$14,000 short-term loss offsets the \$4,000 long-term gain, and \$3,000 of the \$10,000 net capital loss is deductible this year.
- \$7,000
  > This is the part of the net capital loss that carries forward to 2027. The amount deductible against ordinary income this year is limited to \$3,000.
- \$10,000
  > This deducts the whole net capital loss. An individual may deduct only \$3,000 of a net capital loss against ordinary income each year.

Bitcoin is a digital asset, not a security, so the wash sale rule does not disallow the loss even though Jesse bought it back 5 days later. He held the bitcoin about 8 months, so the \$14,000 loss is short-term. Netting it against the \$4,000 long-term gain leaves a \$10,000 net capital loss. Jesse deducts \$3,000 against ordinary income for 2026 and carries the other \$7,000 forward as a short-term capital loss.

```drawing
id: FIG-REG-00337
# The bitcoin loss counts, even 5 days later
text: A bar. The short-term loss on bitcoin: $14,000: $4,000 (cancels the stock gain), $3,000 (deducted) and $7,000 (carried forward).
stack max=14000 The short-term loss on bitcoin: $14,000
- gray 4000 $4,000 ;; Cancels the stock gain
- green 3000 __$3,000__ ;; Deducted
- (hatch) 7000 $7,000 ;; Carried forward
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00310">

Rosa, who is single and in the highest tax bracket, sells four assets during the current year, each at a gain. Which of the following gains is taxed at a maximum rate of 28%?

- Gain on rare coins held for 10 months
  > Coins are collectibles, but these were held one year or less, so the gain is short-term and taxed at ordinary rates, up to 37% for Rosa.
- Gain on stock fund shares held for 3 years
  > Long-term gain on stock and mutual fund shares falls in the 0/15/20% group. Rosa's top rate on it is 20%.
- Unrecaptured Section 1250 gain on a rental house held for 6 years
  > Gain on real estate that reflects straight-line depreciation is unrecaptured Section 1250 gain, taxed at a maximum rate of 25%.
- [o] Gain on rare stamps held for 2 years
  > Stamps are collectibles, and a long-term gain on collectibles is taxed at a maximum rate of 28%.

Long-term capital gains fall into rate groups by kind. Collectibles, such as stamps, coins, art, and antiques, are taxed at up to 28%, and unrecaptured Section 1250 gain at up to 25%. Most other long-term gains, such as those on stock and fund shares, are taxed at 0%, 15%, or 20%. These preferential rates apply only to long-term gains: the coins were held one year or less, so their gain is short-term and taxed at Rosa's ordinary rate, even though coins are collectibles.

```drawing
id: FIG-REG-00338
# A short holding period beats the kind of asset
text: A table. Rare coins, Held: 10 months; Top rate: 37%. Rare stamps, Held: 2 years; Top rate: 28%. Rental house depreciation, Held: 6 years; Top rate: 25%. Stock fund shares, Held: 3 years; Top rate: 20%.
table Gain on | Held | Top rate
- Rare coins | 10 months | 37%
- Rare stamps | 2 years | __28%__
- Rental house depreciation | 6 years | 25%
- Stock fund shares | 3 years | 20%
[phone]
table Gain on | Held | Top
- Coins | 10 months | 37%
- Stamps | 2 years | __28%__
- Rental house | 6 years | 25%
- Stock fund | 3 years | 20%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00311">

In September 2025, Omar paid \$50,000 for stock issued to him by a qualified small business corporation. In November 2028, he sells it for \$250,000, at a gain well under the per-issuer cap. In 2028, he also sells public company shares held for 2 years at a \$30,000 loss, his only other capital transaction. After netting, what amount of Omar's capital gain is taxed at a maximum rate of 28%?

- \$20,000
  > This uses the 75% exclusion, which requires holding the stock at least 4 years. Omar held it for about 3 years and 2 months, which earns the 50% exclusion.
- [o] \$70,000
  > Half of the \$200,000 gain is excluded, and the \$30,000 long-term loss offsets the \$100,000 taxable part, which is in the 28% group.
- \$85,000
  > This nets the \$30,000 loss against the whole \$200,000 gain before applying the 50% exclusion. The exclusion applies to the stock's gain, and the loss then offsets the taxable part.
- \$100,000
  > This leaves the \$30,000 loss in its own group. A net loss in the 0/15/20% group offsets the 28% group first.

Omar's gain on the stock is \$250,000 - \$50,000 = \$200,000. He acquired the stock after July 4, 2025, and held it for more than 3 but less than 4 years, so 50% of the gain, \$100,000, is excluded under Section 1202. The taxable \$100,000 is in the 28% group. The \$30,000 loss on the public company's shares is a long-term loss in the 0/15/20% group, and a net loss in that group offsets the 28% group first. That leaves \$100,000 - \$30,000 = \$70,000 taxed at up to 28%.

```drawing
id: FIG-REG-00339
# Half is excluded first, and then the loss comes off
text: A bar. Omar's gain on the qualified stock: $200,000: $100,000 (excluded), $30,000 (canceled) and $70,000 (taxed, up to 28%).
stack max=200000 Omar's gain on the qualified stock: $200,000
- gray 100000 $100,000 ;; Excluded
- dark 30000 $30,000 ;; Canceled
- green 70000 __$70,000__ ;; Taxed, up to 28%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00312">

Chris bought a house for \$340,000 in 2019, added a \$60,000 kitchen in 2021, and has used the house as his principal residence ever since. His spouse, Kim, has lived there since early 2023 but does not own it. In late 2026, they sell the house for \$1,000,000, pay \$40,000 of selling costs, and file a joint return. Neither has ever excluded gain on another home. What amount of gain must they recognize?

- [o] \$60,000
  > Their \$560,000 gain is reduced by the full \$500,000 joint exclusion, because Chris meets the ownership test and both spouses meet the use test.
- \$100,000
  > This leaves out the \$40,000 of selling costs. Selling expenses reduce the amount realized, and so the gain.
- \$120,000
  > This leaves the \$60,000 kitchen out of basis. A capital improvement increases the home's adjusted basis.
- \$310,000
  > This allows only the \$250,000 exclusion because Kim does not own the house. For the \$500,000 joint exclusion, either spouse may meet the ownership test, but both must meet the use test.

The amount realized is \$1,000,000 - \$40,000 = \$960,000, and the adjusted basis is \$340,000 + \$60,000 = \$400,000, so the realized gain is \$560,000. On a joint return, either spouse may meet the ownership test, and Chris has owned the house for more than 2 years. Both spouses must meet the use test, and both lived in the house as their principal residence for more than 2 of the 5 years before the sale. They exclude \$500,000 and recognize \$60,000 as a long-term capital gain.

```drawing
id: FIG-REG-00340
# One owner is enough, but both must live there
text: A table. Owned the house, Chris: Yes; Kim: No, and that is fine. Lived in the house, Chris: Yes; Kim: Yes. Together they exclude, Chris: $500,000. The other $60,000 of their $560,000 gain is taxed.
table 2 of the last 5 years | Chris | Kim
- Owned the house | Yes | No, and that is fine
- Lived in the house | Yes | Yes
- (total) Together they exclude | $500,000 |
small The other $60,000 of their $560,000 gain is taxed.
[phone]
table 2 of 5 years | Chris | Kim
- Owned it | Yes | Not needed
- Lived in it | Yes | Yes
small Together they exclude $500,000 of the $560,000 gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00313">

Grant sells shares of Polar Inc. stock to his daughter, Ivy, for \$25,000, their fair market value. Grant's adjusted basis in the shares was \$40,000. Two years later, Ivy sells all of the shares to an unrelated buyer for \$20,000. Ivy is single and has no other capital gains or losses for the year and no carryforwards. What amount of capital loss may Ivy deduct against ordinary income for the year, and what amount does she carry forward, respectively?

- \$0; \$0
  > This disallows Ivy's own loss as well. The related-party rule disallowed Grant's loss on the sale to his daughter, but Ivy sells to an unrelated buyer, so her loss is allowed.
- [o] \$3,000; \$2,000
  > Ivy's loss is \$25,000 - \$20,000 = \$5,000, measured from her cost. She deducts \$3,000 and carries \$2,000 forward.
- \$3,000; \$17,000
  > This adds Grant's \$15,000 disallowed loss to Ivy's loss. A disallowed related-party loss can reduce the buyer's later gain, but it never creates or increases a loss.
- \$5,000; \$0
  > This deducts the whole \$5,000 capital loss. An individual may deduct only \$3,000 of a net capital loss against ordinary income each year.

Grant's \$15,000 loss (\$25,000 - \$40,000) is disallowed under the related-party loss rule because Ivy is his daughter. Ivy takes a cost basis of \$25,000, so her sale for \$20,000 produces a \$5,000 long-term capital loss. Grant's disallowed loss could only have reduced a gain on Ivy's sale; it cannot increase her loss, so it is lost permanently. Ivy deducts \$3,000 against ordinary income and carries \$2,000 forward.

```drawing
id: FIG-REG-00341
# Grant's loss cannot make Ivy's larger
text: A timeline. $20,000: Ivy's price. $25,000: Ivy's cost. $40,000: Grant's basis. A period: $5,000 loss. A period: $15,000, lost for good. Ivy deducts $3,000 of her own loss and carries $2,000 forward.
timeline 18..42 pad=40
- 20 $20,000 ;; Ivy's price
- 25 $25,000 ;; Ivy's cost
- 40 $40,000 ;; Grant's basis
- span green 20..25 $5,000 loss
- span gray 25..40 $15,000, lost for good
small Ivy deducts $3,000 of her own loss and carries $2,000 forward.
```

</MultipleChoice>
