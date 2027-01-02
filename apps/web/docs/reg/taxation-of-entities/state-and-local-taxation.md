---
uid: reg-state-and-local-taxation
description: "State and local tax: nexus, allocation and apportionment, combined reporting, and pass-through taxes. Free REG chapter with practice questions."
---

# State and Local Taxation

A business that operates in more than one state faces two questions before it can compute any state's income tax. First, does the state have the power to tax it at all? That is the question of **nexus**. Second, if it does, how much of the business's income belongs to that state? That is the job of **allocation** and **apportionment**.

The REG blueprint tests both: the concepts and rationale of nexus, allocation, and apportionment, and a computation of state taxable income using apportionment factors. This chapter follows that order and ends with combined reporting for groups of related companies. Two of the blueprint's listed references govern this topic: Public Law 86-272 and the Uniform Division of Income for Tax Purposes Act (UDITPA).

---

## Nexus {/* #nexus */}

<Picture name="tie" />

**Nexus** is the minimum connection between a taxpayer and a state that allows the state to impose its tax. Without nexus, a state cannot require a business to file a return or pay income tax. The rationale is fairness: a business that benefits from a state's markets, roads, courts, and workforce should help pay for them, and a business with no real connection to the state should not.

Activities that commonly create income tax nexus include:

- Maintaining an office, warehouse, store, or other place of business in the state
- Having employees in the state, including remote employees
- Owning or leasing real or tangible personal property in the state
- Soliciting sales in the state in ways that go beyond the protection of P.L. 86-272
- Exceeding a state's **economic nexus** threshold, such as a stated level of sales into the state (for example, \$500,000), even with no physical presence

:::info[Public Law 86-272]

P.L. 86-272 is a federal statute that limits a state's power to impose a **net income tax**. If a company's only activity in a state is **soliciting orders for tangible personal property**, and the orders are approved and filled from outside the state, the state cannot impose its income tax on that company. The protection does **not** cover sales of services, intangibles, or real property, and it does not limit sales taxes or taxes measured by gross receipts.

:::

> **Example:** Bear Co. is based in Illinois and sends sales representatives into Indiana to solicit orders for the widgets it manufactures. Every order is approved in Illinois and shipped from Illinois. Under P.L. 86-272, Indiana cannot impose its income tax on Bear Co. If Bear Co. also began performing consulting services for Indiana customers, the protection would not cover that activity, and Indiana could tax Bear Co.

```drawing
id: FIG-REG-00275
# When P.L. 86-272 protects a company
text: Three questions about what the company does in the state. Are the orders for goods, which the law calls tangible personal property? Is asking for orders all it does there? Are the orders approved and filled from outside the state? A no to any of them means no protection. Three yeses mean that the state cannot tax its net income.
slide: reg/14.2/shield/2
fork
- Are the orders for goods? | No > Not protected
- Is asking for orders all it does there? | No > Not protected
- Are they approved and filled from outside? | No > Not protected
- (end) No state income tax
```

<RealExample logos="wrigley" title="Stale gum, and a state's income tax">

<Picture name="gum-swap" />

Even small extra jobs can cost a company this protection. Wrigley, in Chicago, sent sales representatives into Wisconsin, and their orders were filled from outside the state. But the representatives also swapped stale gum for fresh, sold some gum from their cars, and stored gum in the state. In 1992, the [Supreme Court](https://www.law.cornell.edu/supct/html/91-119.ZO.html) ruled that these three activities together went beyond asking for orders, so Wisconsin could tax Wrigley's income.

</RealExample>

<MultipleChoice id="MCQ-REG-00864">

Bear Co. manufactures furniture in Illinois and owns no property in Indiana. Which of the following activities in Indiana would cause Bear Co. to lose the protection of P.L. 86-272 from Indiana's net income tax?

- [o] Sending technicians to install and repair customers' furniture
  > Installation and repair are services, not solicitation of orders for tangible personal property. Once Bear Co. does more than solicit, P.L. 86-272 no longer protects it.
- Sending salespeople to solicit orders that are approved in Illinois
  > Soliciting orders for tangible personal property, with the orders approved outside the state, is the core activity P.L. 86-272 protects.
- Shipping orders from Illinois to customers by common carrier
  > Filling orders by shipment from outside the state is part of the protected pattern: orders approved and filled from outside Indiana.
- Advertising its furniture in Indiana newspapers and on radio
  > Advertising is a way of soliciting orders, so it stays within the protection.

P.L. 86-272 bars a state from imposing a net income tax on a company whose only in-state activity is soliciting orders for tangible personal property, with the orders approved and filled from outside the state. Salespeople, shipping by common carrier, and advertising all fit that pattern. Installing and repairing furniture is a service performed in the state, so it goes beyond solicitation, and Indiana may tax Bear Co.'s income if it otherwise has nexus.

```drawing
id: FIG-REG-01196
# The protection covers selling, and stops at service
text: A timeline. Advertises. Salespeople ask for orders. Ships from Illinois. Installs and repairs. A period: Asking for orders: protected. A period: Service: not protected.
timeline 0..4.6
- 0 w=330 Advertises
- 1 w=330 Salespeople ask for orders
- 2 w=330 Ships from Illinois
- 3 w=330 __Installs and repairs__
- span green 0..2.8 Asking for orders: protected
- span gray 3..4.6 Service: not protected
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00865">

Polar Co. makes kitchen equipment in Illinois. Its only activity in State W is sending salespeople to solicit orders, which are approved in and shipped from Illinois. Its sales to State W customers exceed the state's economic nexus threshold. State W imposes both a corporate net income tax and a gross receipts tax. Which of these taxes may State W impose on Polar Co.?

- Both the net income tax and the gross receipts tax
  > This lets economic nexus override P.L. 86-272. Polar's sales create nexus, but the statute still bars a net income tax when the only in-state activity is soliciting orders for tangible goods.
- [o] The gross receipts tax only
  > P.L. 86-272 shields Polar from the net income tax, but it does not limit taxes measured by gross receipts, and Polar's sales give State W economic nexus for that tax.
- The net income tax only
  > This reverses the protection. P.L. 86-272 limits only net income taxes, and it says nothing about taxes measured by gross receipts.
- Neither of the two taxes
  > This extends P.L. 86-272 to every tax. It does not limit gross receipts taxes, and Polar's sales exceed the economic nexus threshold, so the gross receipts tax applies.

Two questions decide the answer: whether State W has nexus, and whether P.L. 86-272 blocks the tax. Polar's sales exceed the economic nexus threshold, so State W has nexus even though Polar has no physical presence there. P.L. 86-272 then protects Polar from the net income tax, because its only activity in State W is soliciting orders for tangible personal property that are approved and filled from outside the state. The statute does not reach taxes measured by gross receipts, so State W may impose its gross receipts tax.

```drawing
id: FIG-REG-01197
# The shield stops one kind of tax and not the other
text: A table. Sales give State W nexus?, Net income tax: Yes; Gross receipts tax: Yes. P.L. 86-272 blocks it?, Net income tax: Yes; Gross receipts tax: No. State W may tax?, Net income tax: No; Gross receipts tax: Yes.
table | Net income tax | Gross receipts tax
- Sales give State W nexus? | Yes | Yes
- P.L. 86-272 blocks it? | __Yes__ | No
- (total) State W may tax? | No | Yes
```

</MultipleChoice>

### P.L. 86-272 and Internet Activities {/* #pl-86-272-internet-activities */}

<Picture name="pl86272-border" />

P.L. 86-272 was written in 1959, long before online commerce, so states have had to apply its line between protected solicitation and unprotected business activity to websites and apps. Under modern Multistate Tax Commission (MTC) guidance adopted by several states, when a business interacts with an in-state customer through its website or app, the business is treated as engaging in an activity inside the customer's state. Whether that activity breaks P.L. 86-272 protection depends on whether it stays within solicitation of orders for tangible goods or steps beyond it.

- **Protected online activities:** posting static frequently asked questions (FAQs) to help customers select products, displaying passive product catalogs and online order forms, and placing cookies strictly to support solicitation (such as remembering items placed in a shopping cart).
- **Unprotected activities that break P.L. 86-272 immunity:** providing interactive **post-sale customer support** through live chat or email (such as troubleshooting or warranty assistance), placing cookies that gather non-solicitation data for **market research or product development**, accepting **online job applications** for non-sales roles, and selling **digital goods, software subscriptions, or streaming services** (because P.L. 86-272 protects only **tangible personal property**).

Not every state has adopted the MTC's internet guidance, so on the exam follow the facts given in the question and watch closely for services, post-sale support, or digital products that fall outside tangible personal property.

### Sales and use taxes {/* #sales-and-use-taxes */}

<RealExample logos="wayfair" title="The end of the physical presence rule">

Nexus matters for sales taxes too, but the question is different: whether a state can make an out-of-state **seller** collect its sales tax. For decades the Supreme Court required the seller to have a physical presence in the state. In *South Dakota v. Wayfair* (2018), the Court dropped that requirement, upholding South Dakota's economic threshold of **\$100,000 in annual sales or 200 separate transactions** delivered into the state. Many states copied that two-prong test and later dropped the 200-transaction count, keeping only a dollar threshold, so always use the threshold given in the question. P.L. 86-272 does not help here, because it limits only net income taxes.

</RealExample>

<Picture name="sofa-box" />

A state's sales tax applies to retail sales of goods (and some services) delivered to customers in the state. When a business buys taxable goods from a seller that does not collect the tax, typically one with no nexus in the buyer's state, the buyer owes a **use tax** at the same rate on goods it uses, stores, or consumes there. The use tax keeps buyers from escaping the sales tax by buying out of state. Goods bought **for resale** are exempt from both taxes, because the tax is collected when they are sold at retail.

> **Example:** Grizzly Inc. operates in State K, which has a 6% sales and use tax. It buys \$20,000 of office furniture from an out-of-state dealer that has no nexus in State K and charges no tax. Grizzly owes State K \$1,200 of use tax. Had the dealer collected State K's sales tax, Grizzly would owe no use tax.

<MultipleChoice id="MCQ-REG-00866">

Polar Co. operates only in State K, which imposes a 6% sales and use tax. During the current year, it makes the following purchases from sellers outside State K:

| Purchase | Amount |
|---|---:|
| Office furniture from a seller with no nexus in State K, which charged no tax | \$30,000 |
| Computers from a seller that collected State K sales tax | 10,000 |
| Merchandise bought for resale to Polar's customers, with no tax charged | 5,000 |

What amount of use tax does Polar Co. owe State K?

- \$0
  > This treats the seller's lack of nexus as ending the tax. State K cannot make that seller collect its tax, but Polar, the buyer, owes use tax on goods it uses in State K.
- [o] \$1,800
  > Only the office furniture bears use tax: 6% × \$30,000. The computers were already taxed when bought, and the merchandise is exempt because it was bought for resale.
- \$2,100
  > This also taxes the merchandise bought for resale. Goods bought for resale are exempt; the tax is collected when Polar sells them to its customers.
- \$2,400
  > This also taxes the computers. The seller collected State K sales tax on them, so no use tax is due.

A buyer owes use tax on taxable goods it uses, stores, or consumes in its state when the seller did not collect the state's sales tax. The office furniture fits: its seller had no nexus in State K and charged no tax, so Polar owes 6% × \$30,000 = \$1,800. The computers already bore State K sales tax, and the merchandise was bought for resale, so it will be taxed only when Polar sells it at retail.

```drawing
id: FIG-REG-01198
# Which purchases still owe State K something?
text: Questions in order. Did the seller collect State K's tax? If yes: The computers: already taxed. Will Polar resell it? If yes: The merchandise: taxed when sold. At the end: The furniture: 6% x $30,000 = $1,800.
fork
- Did the seller collect State K's tax? | Yes > The computers: already taxed
- Will Polar resell it? | Yes > The merchandise: taxed when sold
- (end) The furniture: 6% x $30,000 = $1,800
```

</MultipleChoice>

---

## Allocation vs. Apportionment {/* #allocation-vs-apportionment */}

Once a state has nexus, the next step is deciding how much income it may tax. The answer depends on whether the income is **business income** or **nonbusiness income**, as UDITPA defines them.

| Income Type | Method | Result |
|---|---|---|
| **Business income** | Apportionment | Divided among the states by a **formula** |
| **Nonbusiness income** | Allocation | Assigned **entirely** to one state |

<Picture name="stake" />

**Business income** arises from transactions in the regular course of the taxpayer's trade or business, including income from property that is an integral part of the business. Because it is earned through activity in many states, it is divided among them.

**Nonbusiness income** is everything else. UDITPA assigns it to a single state:

- Rents and royalties from real property, and gains on its sale, go to the **state where the property is located**.
- Interest and dividends that are nonbusiness income go to the state of **commercial domicile**, the principal place from which the business is directed or managed.

> **Example:** Kodiak Inc. is commercially domiciled in Illinois. It owns a Florida rental building, unrelated to its business, that produces \$80,000 of rent, and it earns \$25,000 of interest on investments that are not part of its business. The \$80,000 is **allocated entirely to Florida**, where the property sits, and the \$25,000 is **allocated to Illinois**, its commercial domicile. Neither amount is apportioned.

<MultipleChoice id="MCQ-REG-00867">

Kodiak Inc. is commercially domiciled in State A and does business in States A, B, and C. In addition to its apportionable business income, it has the following nonbusiness income for the current year:

| Item | Amount |
|---|---:|
| Rent from an apartment building in State B | \$90,000 |
| Gain on the sale of investment land in State C | 40,000 |
| Interest on investment bonds | 25,000 |
| Dividends on an investment portfolio | 15,000 |

Under UDITPA, what amount of this nonbusiness income is allocated to State A?

- \$0
  > This treats the interest and dividends as apportionable along with the business income. Nonbusiness income is not apportioned; each item is allocated to a single state.
- [o] \$40,000
  > Nonbusiness interest (\$25,000) and dividends (\$15,000) are allocated to the commercial domicile, State A. The rent and the land gain follow the property to States B and C.
- \$80,000
  > This also allocates the land gain to State A. Gains on the sale of real property, like its rents, are allocated to the state where the property is located.
- \$170,000
  > This allocates all nonbusiness income to the commercial domicile. Rents and gains from real property go to the state where the property sits.

UDITPA allocates nonbusiness income to one state instead of apportioning it. Rents from real property, and gains on its sale, go to the state where the property is located: the \$90,000 of rent to State B and the \$40,000 gain to State C. Nonbusiness interest and dividends go to the commercial domicile, so State A receives \$25,000 + \$15,000 = \$40,000.

```drawing
id: FIG-REG-01199
# Land stays where it is, and investments go home
text: State A, the home state: Interest: $25,000; Dividends: $15,000. State B: Rent from its building: $90,000. State C: Gain on its land: $40,000.
buckets
- State A, the home state
  - Interest: $25,000
  - Dividends: $15,000
- State B
  - Rent from its building: $90,000
- State C
  - Gain on its land: $40,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00868">

Grizzly Inc. manufactures industrial equipment and sells much of it to customers on installment terms. It also holds several investments that have nothing to do with its business. Under UDITPA, which of the following items of Grizzly's income is apportionable business income?

- [o] Interest on installment sales to its customers
  > The interest arises from Grizzly's regular sales to its customers, so it is business income, divided among the states by formula.
- Rent from an apartment building held as an investment
  > Rent from real property that is not part of the business is nonbusiness income, allocated to the state where the building is located.
- Dividends on a stock portfolio unrelated to its business
  > Dividends on investments unrelated to the business are nonbusiness income, allocated to the state of commercial domicile.
- Gain on the sale of land it held only as an investment
  > Gain on real property held as an investment is nonbusiness income, allocated to the state where the land is located.

Business income arises from transactions in the regular course of the taxpayer's trade or business, including income from property that is an integral part of the business. Interest on installment receivables from Grizzly's own sales meets that test and is apportioned. The rent, dividends, and land gain come from investments unrelated to the business, so each is nonbusiness income allocated to a single state: the rent and the land gain to the state where the property sits, and the dividends to the commercial domicile.

</MultipleChoice>

### Gains on business property {/* #gains-on-business-property */}

<Picture name="old-bike-factory" />

UDITPA's definition of business income has two parts. The **transactional test** covers income from transactions in the regular course of the business, such as sales to customers. The **functional test** adds income from property whose acquisition, management, and disposition are integral parts of the business. The functional test matters most for gains on selling business assets. A manufacturer does not sell factories in the regular course of its business, but a factory it used in the business is integral to it, so the gain on its sale is generally business income and is **apportioned** among the states, not allocated to the state where the factory sits.

Property that was never part of the business is different. Gain on land held only as an investment is nonbusiness income, allocated to the state where the land is located. What decides the treatment is how the property was used, not how unusual the sale was or where the property is.

> **Example:** Bear Co. sells a warehouse in State C that it used for ten years to store its inventory, for a \$600,000 gain. Because the warehouse was used in Bear's business, the gain is business income: it is added to Bear's other business income and apportioned among all the states where Bear files. Had Bear held the building only as a rental investment unrelated to its business, the gain would be nonbusiness income allocated entirely to State C.

Suppose that the states' formulas give 50% of Bear's business income to State A, 25% to State B, and 25% to State C:

```drawing
id: FIG-REG-00276
# The building's use decides which states tax the gain
text: Two bars of Bear's $600,000 gain. If the business used the warehouse, the gain is shared: $300,000 to State A, $150,000 to State B, and $150,000 to State C. If Bear only rented the building out as an investment, all $600,000 goes to State C, where it stands.
slide: reg/14.3/tests/4
stack max=600000 Used in the business: apportioned
- gray 300000 $300,000 ;; State A
- gray 150000 $150,000 ;; State B
- green 150000 $150,000 ;; State C
stack max=600000 Only an investment: allocated
- green 600000 $600,000 ;; State C, where the building is
```

<RealExample logos="jim-beam" title="A mixer business sold at a gain">

<Picture name="mixers" />

A sale of a whole business can pass the functional test too. Jim Beam, the whiskey company, owned a business that made cocktail mixes, tomato juice, and margarita salt, and in 1987 it sold that business at a gain. It told California that the gain was nonbusiness income and belonged to Kentucky alone, the home state of the subsidiary that held the shares. In 2005, a [California appeals court](https://cases.justia.com/california/court-of-appeal/a107209.pdf) disagreed. The mixer company had been an integral part of Jim Beam's business, so the gain was business income, and California could tax its share.

</RealExample>

<MultipleChoice id="MCQ-REG-00869">

Kodiak Inc. is commercially domiciled in State A and also does business in State B, which follows UDITPA. For the current year, Kodiak has \$2,000,000 of business income from its operations and \$100,000 of nonbusiness dividends. It also sells a manufacturing plant in State B that it had used in its business for 12 years, for a \$500,000 gain. Kodiak's State B apportionment percentage is 30%. What is Kodiak's State B taxable income?

- [o] \$750,000
  > The plant was used in Kodiak's business, so the gain is business income under the functional test: 30% × (\$2,000,000 + \$500,000) = \$750,000. The dividends go to State A.
- \$780,000
  > This apportions the nonbusiness dividends along with the business income: 30% × \$2,600,000. Nonbusiness dividends are allocated to the commercial domicile, State A.
- \$850,000
  > This allocates the nonbusiness dividends to State B. Nonbusiness interest and dividends are allocated to the state of commercial domicile, which is State A.
- \$1,100,000
  > This treats the gain as nonbusiness income allocated to State B, where the plant sits: \$600,000 + \$500,000. A plant used in the business is integral to it, so the gain is apportioned.

Selling a plant is not a regular transaction for Kodiak, but the plant was used in its business for 12 years, so under the functional test the gain is business income. It joins the \$2,000,000 of operating income and is apportioned: 30% × \$2,500,000 = \$750,000. The nonbusiness dividends are allocated to State A, Kodiak's commercial domicile, so State B taxes none of them.

</MultipleChoice>

### When a state may tax a share at all {/* #when-a-state-may-tax-a-share-at-all */}

The two tests above come from state law. Behind them is a limit that no state can change. Under the Constitution, a state may tax a share of income earned in several states only when the income comes from a **unitary business** that operates partly in that state. Activities or companies form one unitary business when they depend on each other: one supplies the other, the same people manage both, or they share their buying, advertising, and back-office work. Owning another company's shares is not enough by itself.

Bendix made parts for cars and airplanes, and it did some of its business in New Jersey. In 1977 and 1978 it bought 20.6% of ASARCO, a mining company, and in 1981 it sold the shares at a gain of \$211.5 million. New Jersey taxed a share of the gain. In 1992, the [Supreme Court](https://www.law.cornell.edu/supct/html/91-615.ZO.html) ruled that it could not, because the two companies had nothing to do with each other's business.

<RealExample logos="lexisnexis" title="A $1 billion gain, and a share for Illinois">

Mead, a paper company in Ohio, bought a small data company for \$6 million in 1968. Part of it grew into Lexis, the legal research service, which Mead sold in 1994 for about \$1.5 billion, at a gain of just over \$1 billion. Mead told Illinois that the gain was nonbusiness income and belonged to Ohio. Illinois wanted a share, and billed it for about \$4 million of tax and penalties. In 2008, the [Supreme Court](https://www.law.cornell.edu/supct/html/06-1413.ZO.html) did not decide who was right. It held that the state courts had used the wrong test, since the question was whether Mead and Lexis were one unitary business, and it sent the case back.

</RealExample>

The same idea decides which companies file together in the states that require [combined reporting](#combined-reporting).

---

## Apportionment {/* #apportionment */}

### The traditional three-factor formula {/* #the-traditional-three-factor-formula */}

UDITPA's formula averages three factors, each a ratio of in-state activity to activity everywhere:

$$
\text{Apportionment \%} = \frac{1}{3}\left(\frac{\text{In-state property}}{\text{Total property}} + \frac{\text{In-state payroll}}{\text{Total payroll}} + \frac{\text{In-state sales}}{\text{Total sales}}\right)
$$

| Factor | Numerator | Denominator |
|--------|-----------|-------------|
| **Property** | Average value of real and tangible personal property used in the state (owned property at original cost; rented property at 8 times annual rent) | Same, everywhere |
| **Payroll** | Compensation paid to employees working in the state | Total compensation everywhere |
| **Sales** | Sales attributed to the state; for tangible goods, sales delivered to customers in the state | Total sales everywhere |

The state then taxes its share of apportionable business income:

$$
\text{State business income} = \text{Apportionment \%} \times \text{Total business income}
$$

<MultipleChoice id="MCQ-REG-00870">

Polar Co. computes its State X property factor under UDITPA. Its average property values for the current year are:

| Property | State X | Everywhere |
|---|---:|---:|
| Owned property, at original cost | \$2,000,000 | \$6,000,000 |
| Owned property, at net book value | 1,600,000 | 4,000,000 |
| Annual rent paid for rented property | 100,000 | 250,000 |

What is Polar's State X property factor?

- 33.3%
  > This uses only owned property: \$2,000,000 ÷ \$6,000,000. Rented property is included in the factor, valued at 8 times its annual rent.
- 33.6%
  > This adds the annual rent itself to owned property: \$2,100,000 ÷ \$6,250,000. Rented property is valued at 8 times the annual rent, so State X includes \$800,000 and everywhere \$2,000,000.
- [o] 35.0%
  > State X property is \$2,000,000 + 8 × \$100,000 = \$2,800,000, and property everywhere is \$6,000,000 + 8 × \$250,000 = \$8,000,000, a ratio of 35%.
- 40.0%
  > This values owned property at net book value: \$2,400,000 ÷ \$6,000,000. UDITPA values owned property at original cost, without subtracting depreciation.

The property factor compares the average value of real and tangible personal property used in the state with the same property everywhere. Owned property is valued at original cost, and rented property at 8 times its annual rent: (\$2,000,000 + \$800,000) ÷ (\$6,000,000 + \$2,000,000) = \$2,800,000 ÷ \$8,000,000 = 35.0%. Net book value plays no part.

```drawing
id: FIG-REG-01200
# Each dollar of rent counts as eight dollars of property
text: Bars to compare. State X: $2,800,000: $2,000,000 (owned, at cost) and $800,000 (rent x 8). Everywhere: $8,000,000: $6,000,000 (owned, at cost) and $2,000,000 (rent x 8).
stack max=8000000 State X: $2,800,000
- gray 2000000 $2,000,000 ;; Owned, at cost
- green 800000 $800,000 ;; Rent x 8
stack max=8000000 Everywhere: $8,000,000
- gray 6000000 $6,000,000 ;; Owned, at cost
- green 2000000 $2,000,000 ;; Rent x 8
```

</MultipleChoice>

#### Throwback sales {/* #throwback-sales */}

Assigning sales of goods to the state of delivery leaves a gap when the seller is **not taxable** in the state where the goods arrive, because it has no nexus there or because P.L. 86-272 protects it. Income from those sales would be taxed nowhere. UDITPA closes the gap with a **throwback rule**: a sale shipped from an office, warehouse, or factory in the state to a customer in a state where the seller is not taxable is thrown back into the numerator of the state the goods were shipped from. (Sales shipped from the state to the U.S. government are thrown back too.) The denominator does not change, because the sales are part of total sales everywhere either way. Not every state has a throwback rule, so apply it only when the facts say the state uses one.

> **Example:** Polar Co. ships all of its products from its only factory, in State A. Of its \$10,000,000 of sales, \$3,000,000 are delivered to customers in State A, \$5,000,000 to customers in State B, where Polar has a sales office and files returns, and \$2,000,000 to customers in State C, where Polar's only activity is soliciting orders. P.L. 86-272 protects Polar in State C, so if State A has a throwback rule, those sales are thrown back to State A. Its State A sales factor is (\$3,000,000 + \$2,000,000) ÷ \$10,000,000 = 50%, instead of 30%.

```drawing
id: FIG-REG-00277
# State C's sales move to State A, and the total stays the same
text: Two bars of Polar's $10,000,000 of sales. By delivery, State A has $3,000,000, or 30%, State C $2,000,000, and State B $5,000,000. With State A's throwback rule, State A has $5,000,000, or 50%, since State C's sales count there, and State B still has $5,000,000.
slide: reg/14.4/back/2
stack max=10000000 Where the goods arrive
- green 3000000 $3,000,000 ;; State A: 30%
- (hatch) 2000000 $2,000,000 ;; State C: // not taxable
- gray 5000000 $5,000,000 ;; State B
stack max=10000000 With State A's throwback rule
- green 5000000 $5,000,000 ;; State A: 50%
- gray 5000000 $5,000,000 ;; State B
```

<MultipleChoice id="MCQ-REG-00871">

Bear Co. manufactures equipment at its only factory, in State M, and ships all of its products from there. State M follows UDITPA, including its throwback rule, and apportions business income with an equally weighted three-factor formula. Bear's State M property factor is 60%, and its payroll factor is 70%. Its sales for the current year are:

| Customers located in | Sales |
|---|---:|
| State M | \$2,000,000 |
| State N, where Bear has a sales office and files returns | 4,000,000 |
| State P, where Bear has no nexus | 2,000,000 |

Bear has \$3,000,000 of apportionable business income. What amount of business income is apportioned to State M?

- \$1,500,000
  > This uses the sales factor alone: 50% × \$3,000,000. State M weights property, payroll, and sales equally.
- \$1,550,000
  > This leaves out the throwback, so the sales factor is only 25%: (60% + 70% + 25%) ÷ 3 × \$3,000,000. Bear is not taxable in State P, so those sales are thrown back to State M.
- [o] \$1,800,000
  > With the State P sales thrown back, the sales factor is \$4,000,000 ÷ \$8,000,000 = 50%, and (60% + 70% + 50%) ÷ 3 = 60% of \$3,000,000 is \$1,800,000.
- \$2,300,000
  > This also throws back the State N sales, for a 100% sales factor. Bear files returns in State N, so it is taxable there, and those sales stay assigned to State N.

Sales of goods are assigned to the state of delivery, so State M's numerator starts with the \$2,000,000 delivered there. Bear has no nexus in State P, so the \$2,000,000 shipped there from State M is thrown back, raising the numerator to \$4,000,000 and the sales factor to 50%. The State N sales stay out, because Bear is taxable in State N. The apportionment percentage is (60% + 70% + 50%) ÷ 3 = 60%, and 60% × \$3,000,000 = \$1,800,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00872">

Grizzly Inc. makes outdoor gear at a factory in State A and also ships from a warehouse it owns in State W. State A follows UDITPA, including its throwback rule. Which of the following sales is included in the numerator of Grizzly's State A sales factor?

- Gear shipped from State A to customers in State B, where it has an office and files returns
  > Grizzly is taxable in State B, so the sale stays assigned to State B, the state of delivery.
- Gear shipped from State A to customers in State H, where its employees install the gear
  > Installation goes beyond the solicitation P.L. 86-272 protects, so Grizzly is taxable in State H, and the sale stays assigned there.
- Gear shipped from the State W warehouse to customers in State D, where it has no nexus
  > A sale is thrown back to the state the goods were shipped from. These were shipped from State W, so any throwback goes to State W, not State A.
- [o] Gear shipped from State A to customers in State C, where it only solicits orders
  > P.L. 86-272 bars State C from taxing Grizzly's income, so Grizzly is not taxable there, and the sale is thrown back to State A, where the goods were shipped from.

A sale of goods is in State A's numerator if it is delivered to a customer in State A or, under the throwback rule, if it is shipped from State A to a state where Grizzly is not taxable. Grizzly is taxable in State B, where it has an office, and in State H, where installing the gear goes beyond solicitation. In State C its only activity is soliciting orders, so P.L. 86-272 protects it, and the sales shipped there from State A are thrown back to State A. The State D sales were shipped from State W, so State A cannot claim them.

```drawing
id: FIG-REG-01201
# A sale has to pass both tests to be thrown back
text: Questions in order. Did the gear leave from State A? If no: State D: it left from State W. Is Grizzly taxable where it went? If yes: State B, an office; State H, installation. At the end: State C: back to State A.
fork
- Did the gear leave from State A? | No > State D: it left from State W
- Is Grizzly taxable where it went? | Yes > State B, an office; State H, installation
- (end) State C: back to State A
```

</MultipleChoice>

#### Sales of services {/* #sales-of-services */}

<Picture name="team" />

Delivery works for goods but not for services, so states assign receipts from services under one of two rules. UDITPA's original rule uses **cost of performance**: receipts belong to the state where the income-producing activity is performed, and when it is performed in more than one state, all of the receipts go to the state where the largest share of the costs of performance is incurred. The rule is all or nothing; it does not split receipts by the share of costs. Most states now use **market-based sourcing** instead, which the Multistate Tax Commission adopted for its model version of UDITPA in 2014: receipts from a service are assigned to the state where the customer receives the benefit of the service. Like a single sales factor, market-based sourcing shifts tax toward the states where customers are and away from the states where the work is done.

> **Example:** Panda Industries performs engineering studies from offices in States A and B, and on every engagement 70% of its costs are incurred in State A. This year it earns \$2,000,000, all from customers in State B. Under cost of performance, all \$2,000,000 is in State A's sales numerator and none is in State B's. Under market-based sourcing, all of it is in State B's numerator.

<MultipleChoice id="MCQ-REG-00873">

Kodiak Inc., a consulting firm, has offices and nexus in State A and State B. On every engagement, 70% of its costs of performance are incurred in State A. Its receipts are \$1,000,000: \$400,000 from customers in State A and \$600,000 from customers in State B, each of whom receives the benefit of the services in its own state. What amount is included in the numerator of State A's sales factor if State A uses cost of performance and if it uses market-based sourcing, respectively?

- \$400,000; \$400,000
  > This assigns receipts by customer location under both rules. Cost of performance looks to where the work is done, not where the customer is.
- \$700,000; \$400,000
  > This splits the receipts by State A's 70% share of costs. Cost of performance is all or nothing: the state with the largest share of costs gets all of the receipts.
- [o] \$1,000,000; \$400,000
  > State A incurs the largest share of the costs, so it gets all of the receipts under cost of performance. Under market-based sourcing, it gets only the \$400,000 from its own customers.
- \$1,000,000; \$1,000,000
  > This applies cost of performance under both rules. Market-based sourcing assigns each receipt to the state where the customer receives the benefit.

Under cost of performance, receipts from an activity performed in more than one state all go to the state where the largest share of the costs is incurred. State A incurs 70% of Kodiak's costs, so all \$1,000,000 is in its numerator. Under market-based sourcing, each receipt goes to the state where the customer receives the benefit: \$400,000 to State A and \$600,000 to State B.

</MultipleChoice>

### Weighted and single sales factor formulas {/* #weighted-and-single-sales-factor-formulas */}

<Picture name="ski-build" />

Most states have moved away from equal weighting. Some **double-weight the sales factor** (counting it twice and dividing by four), and many now use a **single sales factor**, which apportions income using only the sales ratio. A sales-heavy formula shifts tax toward the states where a company's customers are and away from the states where its factories and employees are, which is why states use it to attract in-state investment.

The single sales factor was once the exception. Moorman, which made animal feed in Illinois, sold about 20% of its goods in Iowa, and Iowa's formula counted only sales. According to a dissent in the case, 44 of the 45 other states with a corporate income tax used three factors. Moorman argued that Iowa's formula was unconstitutional, and in 1978 the [Supreme Court](https://www.law.cornell.edu/supremecourt/text/437/267) ruled for Iowa. Now most states do what Iowa did. For 2026, the [Tax Foundation](https://taxfoundation.org/tax-basics/apportionment/), a private research group, sorts the states by their main formula this way:

```drawing
id: FIG-REG-00278
# In 2026, most states count sales alone
text: States by their main apportionment formula for 2026. Thirty-seven use sales alone, six use three equal factors, and two give sales half of the weight.
slide: reg/14.4/why/3
columns h=300
- green Sales alone | 37
- gray Three equal // factors | 6
- gray Sales are half // of the formula | 2
small The District of Columbia uses sales alone, too
```

<RealExample logos="gillette" title="Six companies that wanted the old formula back">

The choice of formula can be worth a lot of money. Starting in 1993, California counted sales twice and divided by four. Gillette and five other companies asked to use the older formula, with its three equal factors, and claimed about \$34 million back for the years 1993 to 2005. In 2015, the [California Supreme Court](https://scocal.stanford.edu/opinion/gillette-co-v-franchise-tax-bd-34453) ruled that the state could insist on its new formula. California has since moved on again, to sales alone.

</RealExample>

<MultipleChoice id="MCQ-REG-00874">

Bear Co. manufactures equipment in State M, where it keeps most of its property and payroll, and ships its products from State M to customers in many states. It files income tax returns in every state where its customers are located. State M apportions business income using a single sales factor. Bear's data for the current year are:

| Factor | State M | Everywhere |
|---|---:|---:|
| Property | \$8,000,000 | \$10,000,000 |
| Payroll | 3,000,000 | 4,000,000 |
| Sales delivered to customers | 2,000,000 | 16,000,000 |

Bear has \$4,000,000 of apportionable business income. What amount of business income is apportioned to State M?

- [o] \$500,000
  > Only the sales factor counts: \$2,000,000 ÷ \$16,000,000 = 12.5%, and 12.5% × \$4,000,000 = \$500,000.
- \$1,800,000
  > This uses the double-weighted sales formula, (80% + 75% + 12.5% + 12.5%) ÷ 4 = 45%. State M uses a single sales factor.
- \$2,233,333
  > This weights the three factors equally: (80% + 75% + 12.5%) ÷ 3 × \$4,000,000 = \$2,233,333. Under a single sales factor, property and payroll do not count.
- \$4,000,000
  > This assigns all sales to State M because the goods are shipped from there. Sales of tangible goods are assigned to the state where they are delivered to the customer.

Under a single sales factor formula, the apportionment percentage is the sales factor alone. Sales of tangible goods are assigned to the state of delivery, so State M's sales are the \$2,000,000 delivered to customers there, 12.5% of the total, and State M taxes \$500,000 of Bear's business income. Bear's large property and payroll in State M do not count, which is why a single sales factor favors companies that make goods in the state and sell them elsewhere.

```drawing
id: FIG-REG-01202
# State M uses only the smallest of three shares
text: Bars to compare. Property in State M: not counted: 80%. Payroll in State M: not counted: 75%. Sales delivered in State M: 12.5%.
stack max=100 Property in State M: not counted
- gray 80 80%
stack max=100 Payroll in State M: not counted
- gray 75 75%
stack max=100 Sales delivered in State M
- green 12.5 __12.5%__
```

</MultipleChoice>

### Comprehensive example {/* #comprehensive-example */}

Polar Co. operates in several states and has \$2,000,000 of apportionable business income. It also has \$100,000 of nonbusiness interest income, allocable to its commercial domicile, which is State A. Its factors for State A are:

| Factor | State A | Everywhere | Ratio |
|--------|---------:|------------------:|------:|
| Property | \$3,000,000 | \$10,000,000 | 30% |
| Payroll | \$1,500,000 | \$5,000,000 | 30% |
| Sales | \$4,000,000 | \$8,000,000 | 50% |

Under each formula, State A's share of business income is:

| Formula | Apportionment % | Business Income Apportioned to State A |
|---|---|---|
| Equally weighted three factors | (30% + 30% + 50%) ÷ 3 = 36.67% | \$2,000,000 × 110% ÷ 3 = \$733,333 |
| Double-weighted sales | (30% + 30% + 50% + 50%) ÷ 4 = 40% | \$800,000 |
| Single sales factor | 50% | \$1,000,000 |

If State A uses the equally weighted formula, Polar Co.'s State A taxable income is the \$733,333 of apportioned business income **plus** the \$100,000 of nonbusiness interest allocated to State A, or **\$833,333**, before any state-specific deductions or credits.

### Computing state taxable income {/* #computing-state-taxable-income */}

On the exam, the steps are usually:

1. Start with **federal taxable income**.
2. Make the state's **modifications**. Common ones add back state income taxes deducted federally and interest on other states' bonds, and subtract interest on U.S. obligations.
3. **Remove nonbusiness income** to leave apportionable business income.
4. **Apportion** the business income using the state's formula.
5. **Add** nonbusiness income allocated to the state.

> **Example:** Ursa Furniture Inc. makes and sells chairs. Its headquarters is in State H, and 40% of its business income is apportioned to State M. Its federal taxable income is \$2,900,000. That is after a deduction of \$120,000 for state income taxes, includes \$50,000 of interest on U.S. Treasury bonds, and leaves out \$30,000 of interest on other states' bonds. It also includes two items of nonbusiness income: a \$200,000 gain on empty land in State M that Ursa held as an investment, and \$100,000 of dividends on shares that have nothing to do with chairs. The other interest is business income, from the cash that Ursa keeps to run the business.
>
> | Step | Amount |
> |---|---:|
> | 1. Federal taxable income | \$2,900,000 |
> | 2. Add back the state income taxes | 120,000 |
> | 2. Add the interest on other states' bonds | 30,000 |
> | 2. Subtract the Treasury interest | (50,000) |
> | Income after State M's modifications | 3,000,000 |
> | 3. Remove the land gain and the dividends | (300,000) |
> | Apportionable business income | 2,700,000 |
> | 4. State M's 40% | 1,080,000 |
> | 5. Add the gain on the State M land | 200,000 |
> | **State M taxable income** | **\$1,280,000** |
>
> The dividends go to State H, Ursa's commercial domicile, so State M taxes none of them.

Each step that is skipped leaves its own wrong answer. Without the modifications, State M's income would be \$1,240,000. With no nonbusiness income removed, 40% of everything is \$1,200,000. And without the last step, it is \$1,080,000.

<MultipleChoice id="MCQ-REG-00875">

Grizzly Inc. is commercially domiciled in State A and also does business in State B. For the current year it has \$3,000,000 of apportionable business income, \$200,000 of nonbusiness rent from an office building it owns in State B, and \$50,000 of nonbusiness dividends. State B follows UDITPA's allocation rules and apportions business income with a three-factor formula that double-weights sales. Grizzly's factors are:

| Factor | State B | Everywhere |
|---|---:|---:|
| Property | \$2,000,000 | \$10,000,000 |
| Payroll | 600,000 | 6,000,000 |
| Sales | 8,000,000 | 20,000,000 |

What is Grizzly's State B taxable income?

- \$825,000
  > This is the apportioned business income alone. The rent from the State B building is nonbusiness income allocated entirely to State B, so it is added.
- \$893,750
  > This apportions all \$3,250,000 of income, including the rent and dividends. Nonbusiness income is allocated to one state, not apportioned.
- \$900,000
  > This weights the three factors equally: (20% + 10% + 40%) ÷ 3 = 23.33%, and 23.33% × \$3,000,000 = \$700,000, plus the \$200,000 of rent. State B double-weights sales, so the sales ratio counts twice and the sum is divided by four.
- [o] \$1,025,000
  > The apportionment percentage is (20% + 10% + 40% + 40%) ÷ 4 = 27.5%, so State B gets \$825,000 of business income, plus the \$200,000 of rent from property located there.

The ratios are 20% for property, 10% for payroll, and 40% for sales. With sales double-weighted, the apportionment percentage is (20% + 10% + 40% + 40%) ÷ 4 = 27.5%, and 27.5% × \$3,000,000 = \$825,000. Nonbusiness income is allocated: rent from real property goes to the state where the property sits (State B, \$200,000), and nonbusiness dividends go to the commercial domicile (State A). State B taxable income is \$825,000 + \$200,000 = \$1,025,000.

```drawing
id: FIG-REG-01203
# Sales go into the average twice
text: Columns. Property: 20. Payroll: 10. Sales: 40. Sales again: 40. State B's share of each, in percent. The average of the four is 27.5%.
columns h=340
- gray Property | 20
- gray Payroll | 10
- green Sales | 40
- green Sales again | 40
small State B's share of each, in percent. The average of the four is 27.5%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00876">

Bear Co. does business in State A and State B. Its federal taxable income of \$1,000,000 is after a \$60,000 deduction for state income taxes, includes \$40,000 of interest on U.S. Treasury bonds, and excludes \$20,000 of interest on bonds issued by State B. State A makes the common modifications to federal taxable income. All of Bear's income is business income, and its State A apportionment percentage is 40%. What is Bear's State A taxable income?

- \$392,000
  > This skips the add-back for state income taxes. States that start from federal taxable income add back the state income taxes deducted federally.
- \$400,000
  > This apportions federal taxable income without making any modifications. The state tax and other-state bond interest are added back, and the U.S. interest is subtracted.
- \$408,000
  > This leaves out the add-back for interest on another state's bonds. That interest is exempt federally but taxable to State A.
- [o] \$416,000
  > Modified income is \$1,000,000 + \$60,000 + \$20,000 - \$40,000 = \$1,040,000, and 40% of it is apportioned to State A.

Starting from federal taxable income of \$1,000,000, State A adds back the \$60,000 of state income taxes deducted federally and the \$20,000 of State B bond interest excluded federally, and it subtracts the \$40,000 of U.S. Treasury interest, which states cannot tax. Modified income is \$1,040,000. There is no nonbusiness income to remove, so the whole amount is apportioned: 40% × \$1,040,000 = \$416,000.

```drawing
id: FIG-REG-01204
# From federal income to the income that State A apportions
text: A running total: Federal, $1,000,000; state income taxes, plus $60,000; state B bond interest, plus $20,000; treasury interest, minus $40,000; modified, $1,040,000. State A's 40% is $416,000.
bridge h=360 min=900000 $
- (start) Federal | 1000000
- State income // taxes | +60000
- State B bond // interest | +20000
- Treasury // interest | -40000
- (total) Modified | 1040000
small The columns start at $900,000. State A's 40% is $416,000.
[phone]
table | Amount
- Federal | $1,000,000
- State income taxes | 60,000
- State B bond interest | 20,000
- Treasury interest | (40,000)
- (total) Modified | $1,040,000
small State A's 40% is $416,000.
```

</MultipleChoice>

---

## Combined Reporting {/* #combined-reporting */}

<Picture name="shops" />

Some states require **combined reporting** for a group of related corporations engaged in a **unitary business**, meaning their operations are integrated, interdependent, or contribute to one another. Combined reporting keeps a group from moving income into an affiliate located in a low-tax or no-tax state.

1. **Identify the unitary group:** the commonly owned entities that operate as a unitary business.
2. **Combine their income**, eliminating intercompany transactions.
3. **Apportion the combined income** to the state, using factors that include every group member.
4. **Each member with nexus reports** its share of the apportioned income.

Other states use **separate entity reporting**, in which each corporation files on its own. The method chosen can change a group's total state tax considerably.

> **Example:** Panda Industries owns two subsidiaries: Panda Manufacturing, in California, and Panda Sales, in Nevada, which has no corporate income tax. All of Panda Manufacturing's products are sold through Panda Sales. California requires combined reporting for unitary businesses, and the two subsidiaries form one. California therefore **combines** their income before apportioning it, so the group cannot shelter profit in Nevada by routing every sale through the Nevada subsidiary.

Suppose that Panda Manufacturing's own books show \$300,000 of income and Panda Sales' show \$1,700,000. On separate returns, California would start from the \$300,000. With combined reporting, it starts from the group's \$2,000,000 and takes its share of that:

```drawing
id: FIG-REG-00279
# California starts from the income of both
text: Two buildings. Panda Manufacturing, in California, has $300,000 of income and sells everything it makes to Panda Sales, in Nevada, which has $1,700,000. Combined reporting adds the two, and California apportions the $2,000,000.
slide: reg/14.6/comb/3
svg h=440
<g><picture name="factory" x="190" y="270" width="270" height="250" /><text x="190" y="336" text-anchor="middle">Panda Manufacturing</text><text class="ax" x="190" y="388" text-anchor="middle">California: $300,000</text></g>
<road y="160" from="350" to="630" />
<g><picture name="office" x="770" y="270" width="230" height="250" /><text x="770" y="336" text-anchor="middle">Panda Sales</text><text class="ax" x="770" y="388" text-anchor="middle">Nevada: $1,700,000</text></g>
<g><text x="1060" y="150" font-weight="500">$2,000,000 combined</text><text class="ax" x="1060" y="206">California apportions this</text></g>
[phone]
svg h=520
<g><picture name="factory" x="180" y="210" width="230" height="210" /><text x="180" y="270" text-anchor="middle">Manufacturing</text><text class="ax" x="180" y="318" text-anchor="middle">California: $300,000</text></g>
<road y="120" from="310" to="500" />
<g><picture name="office" x="620" y="210" width="190" height="210" /><text x="620" y="270" text-anchor="middle">Sales</text><text class="ax" x="620" y="318" text-anchor="middle">Nevada: $1,700,000</text></g>
<g><text x="0" y="420" font-weight="500">$2,000,000 combined</text><text class="ax" x="0" y="472">California apportions this</text></g>
```

California's share of that comes from the factors of the whole group, and its formula counts sales alone. If 25% of the group's sales to customers are in California, it taxes 25% × \$2,000,000 = \$500,000. The sales from Panda Manufacturing to Panda Sales are left out of the income and out of the sales factor, as if one business had moved its goods from one room to another. Combining can also work in a group's favor: if Panda Sales had a loss, the loss would reduce the income that California apportions.

A combined report is not the same as a federal **consolidated return**. A consolidated return needs a parent that owns at least 80% of each subsidiary, and the companies do not have to work together. A combined report usually needs common ownership of more than 50%, and the companies do have to work together, as one unitary business.

<MultipleChoice id="MCQ-REG-00877">

Polar Inc.'s two subsidiaries form a unitary business. Polar Manufacturing operates only in State M, which requires combined reporting for unitary businesses. Polar Sales, which resells everything Polar Manufacturing makes, operates only in State N, which has no corporate income tax. At the prices Polar Sales pays, it reports \$1,800,000 of income on its own, and Polar Manufacturing \$200,000. Their combined income, after eliminating intercompany sales, is \$2,000,000, and the State M apportionment percentage from both companies' factors is 30%. What amount of income is apportioned to State M?

- \$60,000
  > This applies the group's percentage to Polar Manufacturing's separate income. Under combined reporting, the percentage is applied to the group's combined income.
- \$200,000
  > This is separate entity reporting, in which Polar Manufacturing reports only its own income. State M requires combined reporting for a unitary business.
- [o] \$600,000
  > State M combines the two companies' income, \$2,000,000, and apportions it with factors that include both: 30% × \$2,000,000 = \$600,000.
- \$2,000,000
  > This taxes all of the combined income in State M. Combined income is apportioned, so State M taxes only its share.

Combined reporting treats the unitary group as one business. The members' income is combined, with intercompany sales eliminated, for \$2,000,000, and the total is apportioned to State M with factors that include every member: 30% × \$2,000,000 = \$600,000. Under separate entity reporting, State M would tax only Polar Manufacturing's \$200,000, which is why combined reporting keeps the group from shifting profit to the subsidiary in the no-tax state.

```drawing
id: FIG-REG-01205
# Combined reporting reaches the profit in State N
text: Bars to compare. Each company on its own: $1,800,000 (in State N, which has no tax) and $200,000 (state M). One business, with State M's share at 30%: $1,400,000 and $600,000 (state M).
stack max=2000000 Each company on its own
- (hatch) 1800000 $1,800,000 ;; In State N, which has no tax
- green 200000 $200,000 ;; State M
stack max=2000000 One business, with State M's share at 30%
- (hatch) 1400000 $1,400,000
- green 600000 __$600,000__ ;; State M
```

</MultipleChoice>

---

## Pass-Through Entity Taxes {/* #pass-through-entity-taxes */}

<Picture name="partners" />

Most states tax partnerships and S corporations through their owners, just as the federal system does. Because individuals' federal deduction for state and local taxes is capped, many states also let a partnership or S corporation elect to pay the state income tax at the **entity level**, a **pass-through entity tax (PTET)**. The entity deducts that tax in computing its federal ordinary business income, so it is not limited by the owners' cap, and the owners usually receive a state credit or exclusion so the income is not taxed twice.

IRS guidance allows the entity-level deduction. The One Big Beautiful Bill Act (OBBBA) raised the individual cap starting in 2025 but phases the higher cap back down to \$10,000 for high-income taxpayers, and it did not restrict PTET deductions, so the election remains valuable, especially for high-income owners (see [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md#the-salt-cap)).

> **Example:** Grizzly Partners, owned equally by two partners, elects its state's PTET and pays \$50,000 of state tax on its \$1,000,000 of income. It deducts the \$50,000 in computing ordinary business income, so each partner's K-1 shows \$475,000 instead of \$500,000. Had the partners paid the tax themselves, it would have counted toward their capped itemized deductions for state and local taxes.

Only a pass-through entity can make this election. A C corporation pays state income tax on its own income and already deducts it, and a sole proprietorship is not an entity separate from its owner. An owner whose entity made the election does not also deduct the same tax on Schedule A.

<MultipleChoice id="MCQ-REG-00878">

Sarah owns 60% and Marcus 40% of Bear Co., an S corporation with 2026 ordinary business income of \$500,000 before state income tax. Bear elects its state's pass-through entity tax and pays \$30,000. The state gives each shareholder a credit, so Sarah owes no personal state income tax on her Bear income. She pays \$15,000 of real property tax on her home, and her MAGI is well below the level at which the SALT cap phases down. What are Sarah's share of Bear's ordinary business income and her itemized deduction for state and local taxes, respectively?

- \$270,000; \$15,000
  > This subtracts all \$30,000 of the entity-level tax from Sarah's share. Bear deducts the tax, so each shareholder bears only her pro rata share of it: 60%, or \$18,000.
- [o] \$282,000; \$15,000
  > Bear deducts the \$30,000 tax, so Sarah's share is 60% × \$470,000 = \$282,000. Her only personal state and local tax is the \$15,000 of property tax.
- \$282,000; \$33,000
  > This also deducts Sarah's \$18,000 share of the entity-level tax on Schedule A. The tax was already deducted in computing Bear's income, so it cannot be deducted again.
- \$300,000; \$15,000
  > This ignores the entity-level tax. Under the election, Bear deducts the tax in computing ordinary business income, which reduces each shareholder's share.

With a PTET election, the S corporation pays the state tax and deducts it in computing ordinary business income: \$500,000 - \$30,000 = \$470,000, of which Sarah's 60% is \$282,000. Because the tax never reaches her Schedule A, it does not use up any of her SALT cap. Her itemized deduction for state and local taxes is just the \$15,000 of property tax on her home, well within the cap.

```drawing
id: FIG-REG-01206
# The state tax comes off before the owners share
text: A bar. Bear's income: $500,000: $282,000 (Sarah's 60%), $188,000 (Marcus's 40%) and $30,000 (state tax). Sarah's Schedule A has only her $15,000 of property tax.
stack max=500000 Bear's income: $500,000
- green 282000 $282,000 ;; Sarah's 60%
- gray 188000 $188,000 ;; Marcus's 40%
- (hatch) 30000 $30,000 ;; State tax
small Sarah's Schedule A has only her $15,000 of property tax.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---------|----------|
| **Nexus** | The minimum connection required before a state can impose its tax |
| **P.L. 86-272** | Bars a state net income tax when the only in-state activity is soliciting orders for tangible personal property approved and filled from outside the state; does not protect interactive post-sale online support, non-solicitation cookies, or digital goods |
| **Allocation** | Nonbusiness income goes to one state: real property income to its location; nonbusiness interest and dividends to commercial domicile |
| **Apportionment** | Business income is divided by formula (property, payroll, and sales, often weighted toward sales) |
| **Single sales factor** | Apportions by the sales ratio alone, favoring companies with in-state property and payroll but out-of-state customers |
| **State taxable income** | Federal taxable income, plus or minus state modifications, with business income apportioned and nonbusiness income allocated |
| **Combined reporting** | A unitary group combines its income before apportioning it, which prevents income shifting |
| **Pass-through entity tax** | An elective entity-level state tax that the partnership or S corporation deducts federally, outside the owners' SALT cap |

:::note[CPA Exam Focus]

Expect to classify income as business (apportioned) or nonbusiness (allocated), decide whether an activity creates nexus or is protected by P.L. 86-272, and compute an apportionment percentage and the resulting state taxable income.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00879">

Kodiak Inc. provides software consulting from its offices in State A. It has no employees or property in State F and serves its State F customers remotely, but its fees from State F customers exceed State F's economic nexus threshold. May State F impose its net income tax on Kodiak?

- No, because Kodiak has no physical presence in State F
  > This applies a physical presence standard. A state may base income tax nexus on economic presence, such as sales into the state above a stated threshold.
- No, because P.L. 86-272 protects Kodiak's sales into State F
  > P.L. 86-272 protects only the solicitation of orders for tangible personal property. Consulting is a service, so the statute does not apply.
- No, because Kodiak performs all of its services outside State F
  > Where the work is done does not decide nexus. Kodiak's receipts from State F customers give it economic nexus even though its staff work in State A.
- [o] Yes, because its fees from State F customers create nexus
  > Kodiak's fees exceed State F's economic nexus threshold, and P.L. 86-272 does not cover services, so nothing blocks State F's net income tax.

Nexus no longer requires physical presence: a business whose sales into a state exceed the state's economic nexus threshold has nexus there. P.L. 86-272 would still bar a net income tax if Kodiak only solicited orders for tangible goods, but it does not cover services. State F may therefore tax Kodiak, on the share of Kodiak's business income apportioned to State F.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00880">

Panda Industries is commercially domiciled in State A, which follows UDITPA's allocation rules and apportions business income using a single sales factor. For the current year, Panda has \$5,000,000 of apportionable business income, \$100,000 of nonbusiness dividends, and \$200,000 of nonbusiness rent from an apartment building it owns in State B. Its State A property factor is 50%, its payroll factor is 40%, and its sales factor is 20%. What is Panda's State A taxable income?

- \$1,060,000
  > This apportions the nonbusiness income along with the business income: 20% × \$5,300,000. Nonbusiness income is allocated to a single state, not apportioned.
- [o] \$1,100,000
  > State A apportions 20% × \$5,000,000 = \$1,000,000 of business income and adds the \$100,000 of nonbusiness dividends allocated to it as the commercial domicile.
- \$1,300,000
  > This also allocates the rent to State A, the commercial domicile. Rent from real property is allocated to the state where the property is located, State B.
- \$1,933,333
  > This weights the three factors equally: (50% + 40% + 20%) ÷ 3 × \$5,000,000, plus the dividends. Under a single sales factor, property and payroll do not count.

Business income is apportioned with State A's single sales factor: 20% × \$5,000,000 = \$1,000,000. Nonbusiness income is allocated: the dividends to State A, the commercial domicile, and the rent to State B, where the building is located. Panda's State A taxable income is \$1,000,000 + \$100,000 = \$1,100,000.

```drawing
id: FIG-REG-01207
# Only business income goes through the 20%
text: Panda's income: Business: $5,000,000: 20% to State A: $1,000,000; Dividends: $100,000: All to State A, its home; Rent: $200,000: All to State B, with the building.
tree
- Panda's income
  - Business: $5,000,000 ;; 20% to State A: $1,000,000
  - Dividends: $100,000 ;; All to State A, its home
  - Rent: $200,000 ;; All to State B, with the building
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00881">

Kodiak Inc. apportions its business income to State A with an equally weighted three-factor formula. Its State A property factor is 40%, and its State A sales factor is 25%. For the current year it made the following payments for services:

| Payments | State A | Everywhere |
|---|---:|---:|
| Wages and salaries of employees | \$500,000 | \$2,000,000 |
| Fees paid to independent contractors | 500,000 | 500,000 |

Kodiak has \$3,000,000 of apportionable business income. What amount of business income is apportioned to State A?

- \$750,000
  > This uses the sales factor alone: 25% × \$3,000,000. Under an equally weighted three-factor formula, property and payroll count too.
- \$862,500
  > This double-weights the sales factor: (40% + 25% + 25% + 25%) ÷ 4. State A weights the three factors equally.
- [o] \$900,000
  > The payroll factor counts only employees' pay: \$500,000 ÷ \$2,000,000 = 25%. The percentage is (40% + 25% + 25%) ÷ 3 = 30%, and 30% × \$3,000,000 = \$900,000.
- \$1,050,000
  > This counts the contractors' fees as payroll, for a 40% payroll factor (\$1,000,000 ÷ \$2,500,000). The payroll factor measures compensation paid to employees.

The payroll factor compares compensation paid to employees working in the state with compensation paid to all employees, so fees paid to independent contractors stay out of both the numerator and the denominator: \$500,000 ÷ \$2,000,000 = 25%. With equal weights, the apportionment percentage is (40% + 25% + 25%) ÷ 3 = 30%, and State A's share of business income is 30% × \$3,000,000 = \$900,000.

```drawing
id: FIG-REG-01208
# Contractors' fees are in neither number
text: A bar. Kodiak's payments for services: $2,500,000: $500,000 (state A employees), $1,500,000 (other employees) and $500,000 (contractors). $500,000 of $2,000,000 is a payroll factor of 25%.
stack max=2500000 Kodiak's payments for services: $2,500,000
- green 500000 $500,000 ;; State A employees
- gray 1500000 $1,500,000 ;; Other employees
- (hatch) 500000 $500,000 ;; Contractors
small $500,000 of $2,000,000 is a payroll factor of 25%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00882">

Grizzly Inc., commercially domiciled in State B, also does business in State A. Its federal taxable income of \$1,500,000 is after a \$60,000 deduction for state income taxes and includes \$30,000 of interest on U.S. Treasury bonds and \$90,000 of nonbusiness dividends. State A makes the common modifications to federal taxable income and follows UDITPA's allocation rules. All of Grizzly's other income is business income, and its State A apportionment percentage is 40%. What is Grizzly's State A taxable income?

- [o] \$576,000
  > Modified income is \$1,500,000 + \$60,000 - \$30,000 = \$1,530,000. Removing the \$90,000 of dividends leaves \$1,440,000 of business income, and 40% of it is \$576,000.
- \$588,000
  > This skips the subtraction for U.S. Treasury interest: 40% × (\$1,500,000 + \$60,000 - \$90,000). States cannot tax interest on U.S. obligations, so it is subtracted.
- \$612,000
  > This apportions the nonbusiness dividends along with the business income: 40% × \$1,530,000. Nonbusiness income is removed before apportionment and allocated.
- \$666,000
  > This allocates the dividends to State A. Nonbusiness dividends go to the commercial domicile, which is State B, so State A gets none of them.

Start with federal taxable income of \$1,500,000, add back the \$60,000 of state income taxes, and subtract the \$30,000 of U.S. Treasury interest, for \$1,530,000. Remove the \$90,000 of nonbusiness dividends, leaving \$1,440,000 of business income, and apportion it: 40% × \$1,440,000 = \$576,000. The dividends are allocated to State B, Grizzly's commercial domicile, so nothing is added back for State A.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00883">

State M requires combined reporting for unitary businesses. Which of the following pairs of corporations would most likely have to report as a unitary group in State M?

- A furniture maker and an unrelated retailer that buys most of its output
  > The two companies are not commonly owned. Combined reporting covers a group of related corporations, not independent companies that trade with each other.
- Two sister companies, a hotel chain and a farm, run separately by one parent
  > The two are commonly owned but their operations are not integrated or interdependent, so they are not a unitary business.
- A furniture maker and a 10%-owned supplier that sells it lumber
  > A 10% interest does not make the supplier part of a commonly owned group, even though the two companies do business with each other.
- [o] A furniture maker and its wholly owned subsidiary that sells its products
  > The two are commonly owned, and the subsidiary sells what the parent makes, so their operations are integrated and form a unitary business.

Combined reporting applies to related corporations that are commonly owned and engaged in a unitary business, meaning their operations are integrated, interdependent, or contribute to one another. A manufacturer and the wholly owned subsidiary that sells its output meet both tests, so State M combines their income, eliminates intercompany sales, and apportions the total. An unrelated retailer and a 10%-owned supplier fail the ownership test, and sister companies in unrelated businesses run separately fail the integration test.

```drawing
id: FIG-REG-01209
# Owned together, and run together
text: Questions in order. Are the two commonly owned? If no: The retailer and the 10%-owned supplier. Do their operations depend on each other? If no: The hotel chain and the farm. At the end: The maker and its sales subsidiary.
fork
- Are the two commonly owned? | No > The retailer and the 10%-owned supplier
- Do their operations depend on each other? | No > The hotel chain and the farm
- (end) The maker and its sales subsidiary
```

</MultipleChoice>
