---
uid: tcp-nontaxable-disposition-of-assets
description: "Like-kind exchanges, involuntary conversions, and opportunity fund deferral, with basis. Free TCP chapter with practice questions."
---

# Nontaxable Disposition of Assets

## Introduction {/* #introduction */}

<Picture name="like-kind-bridge" />

Selling property for cash ends an investment, and the tax law taxes the gain. But when a taxpayer swaps one building for another, or loses property to a fire or a condemnation and replaces it, the investment has not really ended. It has changed form. For these cases the Code lets the taxpayer defer the gain. TCP tests the two main nonrecognition rules, **like-kind exchanges** under IRC §1031 and **involuntary conversions** under IRC §1033, by asking you to compute realized, recognized, and deferred gain and the basis of the replacement property. It also asks you to review transactions and decide whether they qualify at all.

Four terms run through the whole chapter. **Realized gain** is the economic gain: amount realized minus adjusted basis. **Recognized gain** is the part taxed now. **Deferred gain** is the rest, which is not forgiven but carried into the replacement property through a lower basis. **Boot** is anything received that does not qualify for deferral. The chapter covers each rule with worked examples, then opportunity zone deferral, and ends with a framework for telling taxable from nontaxable transactions.

---

## Like-Kind Exchanges (IRC §1031) {/* #like-kind-exchanges-irc-1031 */}

### Qualifying Property {/* #qualifying-property */}

<Picture name="warehouse-for-apartments" />

A **like-kind exchange** lets a taxpayer exchange real property held for productive use in a trade or business or for investment for other such real property and defer the gain (or loss). Since the Tax Cuts and Jobs Act of 2017, §1031 applies **only to real property**. Exchanges of equipment, vehicles, artwork, and other personal property are taxable.

| Qualifies for §1031 | Does Not Qualify |
|---|---|
| Improved real property (office building, warehouse) | Personal property (machinery, vehicles, furniture) |
| Unimproved real property (vacant land) | Inventory and property held primarily for sale (dealer property) |
| U.S. real property exchanged for U.S. real property | U.S. real property exchanged for foreign real property |
| A real property leasehold with 30 or more years remaining | Stocks, bonds, notes, and partnership interests |
| Rental residential property exchanged for commercial property | Personal residences |

**Digital assets** never qualify. Trading one cryptocurrency for another, or for an NFT, is a taxable sale of the asset given up, measured at the fair market value of what is received.

:::tip[Exam Tip]

For real property, "like kind" is very broad. Any real property held for business or investment can be exchanged for any other real property held for business or investment: an office building for farmland, or a warehouse for a retail store. What disqualifies a property is its **use**: personal use, or holding it as inventory.

:::

<MultipleChoice id="MCQ-TCP-00636">

Which of the following exchanges by Bear Co. qualifies for nonrecognition as a like-kind exchange? In each, Bear gives up the first property and receives the second.

- [o] A rental apartment building, for vacant land held for investment
  > Both are real property held for business or investment, and improved and unimproved real property are like kind to each other.
- Delivery trucks used in its business, for newer delivery trucks
  > Since 2018, §1031 applies only to real property. Trading in trucks is a taxable sale of the old trucks.
- Lots it holds for sale to customers, for farmland held for investment
  > Property held primarily for sale is excluded, even when it is real property. The lots are inventory in Bear's hands.
- A warehouse in Ohio, for a warehouse in Mexico
  > U.S. real property and foreign real property are not like kind, even when the buildings are used the same way.

For real property, "like kind" refers to the nature of the property, not its grade or quality, so any U.S. real property held for business or investment can be exchanged for any other. What disqualifies an exchange is the kind of property (personal property, stocks, or partnership interests), how it is held (inventory or personal use), or its location (U.S. real property for foreign real property).

</MultipleChoice>

### Boot {/* #boot */}

A like-kind exchange is rarely an even swap. When values differ, one party adds **boot**: cash, other property, or relief from a liability.

| Item | Treatment for the Taxpayer |
|---|---|
| **Cash or other property received** | Boot received; triggers gain up to the realized gain |
| **Taxpayer's liability assumed by the other party** | Boot received |
| **Cash given** | Boot given; adds to the basis of the new property |
| **Other party's liability assumed by the taxpayer** | Boot given |

Giving boot never triggers gain on the like-kind property. (If the taxpayer gives appreciated non-like-kind property as boot, though, the transfer of that property is a taxable sale of it, and the new property's basis includes both that property's basis and the gain recognized on it.)

<Picture name="mortgages-weighed-out" />

When liabilities move in both directions, they are **netted**. Liabilities the taxpayer is relieved of are offset by liabilities the taxpayer assumes and by cash the taxpayer pays, and only net liability relief counts as boot received. Cash the taxpayer *receives* is never offset by liabilities the taxpayer assumes.

<MultipleChoice id="MCQ-TCP-00637">

Bear Co. gives Grizzly Inc. land held for investment (adjusted basis \$300,000, FMV \$500,000) and a delivery truck (adjusted basis \$10,000 after \$50,000 of depreciation, FMV \$40,000) in exchange for an office building (FMV \$540,000) that Bear will use in its business. What gain does Bear recognize, and what is its basis in the office building, respectively?

- \$0; \$310,000
  > This assumes that giving boot never triggers gain. That is true of cash, but the truck is appreciated property, and transferring it is a taxable sale of the truck.
- \$0; \$340,000
  > This gives the building the truck's full value as basis without taxing the truck's \$30,000 of appreciation. Basis can include that value only because the gain is recognized.
- \$30,000; \$310,000
  > This recognizes the gain on the truck but leaves it out of the building's basis. The gain recognized is added to basis.
- [o] \$30,000; \$340,000
  > The truck is non-like-kind property given as boot, so its \$30,000 of appreciation is recognized. The building's basis is the \$310,000 basis of what Bear gave plus that gain.

Giving boot never triggers gain on the like-kind property, so Bear's \$200,000 gain on the land is deferred. But the truck is not real property, so transferring it is a sale of the truck for its \$40,000 FMV: a \$30,000 gain, all §1245 recapture because it is less than the \$50,000 of depreciation. The building's basis is the adjusted basis of the land and the truck, \$310,000, plus the \$30,000 gain recognized, or \$340,000. Check: the \$540,000 FMV less the \$200,000 deferred gain is \$340,000.

```drawing
id: FIG-TCP-00248
# The truck is sold, and only the land is exchanged
text: A table. FMV, Land: $500,000; Truck: $40,000. Adjusted basis, Land: (300,000); Truck: (10,000). Realized gain, Land: 200,000; Truck: 30,000. Taxed now, Land: $0; Truck: $30,000.
table | Land | Truck
- FMV | $500,000 | $40,000
- Adjusted basis | (300,000) | (10,000)
- Realized gain | 200,000 | 30,000
- (total) Taxed now | $0 | __$30,000__
```

</MultipleChoice>

### Gain Recognition, Deferral, and Basis {/* #gain-recognition-deferral-and-basis */}

$$
\text{Realized Gain} = \text{FMV of Property Received} + \text{Boot Received} - \text{Adjusted Basis of Property Given} - \text{Boot Given}
$$

$$
\text{Recognized Gain} = \min(\text{Net Boot Received},\ \text{Realized Gain})
$$

$$
\text{Deferred Gain} = \text{Realized Gain} - \text{Recognized Gain}
$$

**Losses are never recognized** in a like-kind exchange; a realized loss is deferred in full.

$$
\text{Basis of New Property} = \text{Adjusted Basis of Old Property} - \text{Boot Received} + \text{Boot Given} + \text{Gain Recognized}
$$

A quick check: the basis of the new like-kind property should equal its FMV minus the deferred gain (or plus a deferred loss). Non-like-kind property received takes a basis equal to its FMV.

<Picture name="old-years-come-along" />

The holding period of the relinquished property **tacks onto** the replacement property. If the taxpayer held the old property for 3 years, the new property is treated as already held for 3 years. Boot property received starts a new holding period.

<MultipleChoice id="MCQ-TCP-00638">

Polar Inc. exchanges land held for investment (adjusted basis \$500,000, FMV \$400,000) for Kodiak Corp.'s warehouse (FMV \$350,000), which Polar will use in its business, plus \$50,000 of cash. What is Polar's basis in the warehouse?

- \$350,000
  > This is the warehouse's FMV, the basis Polar would have if it could recognize the \$100,000 loss. Losses are never recognized in a like-kind exchange.
- \$400,000
  > This subtracts the \$100,000 realized loss from the land's basis, as if it were a deferred gain. A deferred loss is added to the new property's FMV.
- [o] \$450,000
  > The land's \$500,000 basis is reduced by the \$50,000 of cash received, with no gain recognized. That equals the warehouse's \$350,000 FMV plus the \$100,000 deferred loss.
- \$500,000
  > This carries over the land's basis without subtracting the cash received. Boot received reduces the basis of the new property.

Polar's realized loss is \$350,000 + \$50,000 - \$500,000 = (\$100,000). Receiving boot can trigger gain, but never loss, so Polar recognizes nothing and defers the whole loss. Its basis in the warehouse is \$500,000 - \$50,000 (boot received) + \$0 (boot given) + \$0 (gain recognized) = \$450,000, the \$350,000 FMV plus the \$100,000 deferred loss. Polar could have deducted the loss only by selling the land for cash in a separate transaction.

</MultipleChoice>

### Example 1: No Boot {/* #example-1-no-boot */}

> **Example:** Bear Co. exchanges a warehouse (adjusted basis \$200,000, FMV \$350,000) used in its business for an office building (FMV \$350,000) owned by Grizzly Inc.

| Step | Calculation | Amount |
|---|---|--:|
| FMV of office building received | | \$350,000 |
| Adjusted basis of warehouse given | | \$200,000 |
| **Realized gain** | \$350,000 - \$200,000 | **\$150,000** |
| **Recognized gain** | No boot received | **\$0** |
| **Deferred gain** | \$150,000 - \$0 | **\$150,000** |
| **Basis of office building** | \$200,000 - \$0 + \$0 + \$0 | **\$200,000** |

Check: \$350,000 FMV - \$150,000 deferred gain = \$200,000.

### Example 2: Cash Boot Received {/* #example-2-cash-boot-received */}

> **Example:** Jordan exchanges an apartment building held for investment (adjusted basis \$300,000, FMV \$500,000) with Alex for retail space (FMV \$440,000) plus \$60,000 of cash.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$440,000 + \$60,000 cash | \$500,000 |
| Adjusted basis of apartment building | | \$300,000 |
| **Realized gain** | \$500,000 - \$300,000 | **\$200,000** |
| **Recognized gain** | min(\$60,000, \$200,000) | **\$60,000** |
| **Deferred gain** | \$200,000 - \$60,000 | **\$140,000** |
| **Basis of retail space** | \$300,000 - \$60,000 + \$0 + \$60,000 | **\$300,000** |

Check: \$440,000 FMV - \$140,000 deferred gain = \$300,000.

<MultipleChoice id="MCQ-TCP-00639">

Jordan exchanges an apartment building held for investment (adjusted basis \$450,000, FMV \$500,000) with Alex for retail space (FMV \$420,000) that Jordan will hold for investment, plus a pickup truck (FMV \$50,000) and \$30,000 of cash. What are Jordan's recognized gain and basis in the retail space, respectively?

- \$50,000; \$370,000
  > This gets the gain right but subtracts the truck's value twice. The formula already gives the retail space's basis once the truck takes a basis equal to its FMV.
- [o] \$50,000; \$420,000
  > The \$80,000 of boot exceeds the \$50,000 realized gain, so all of the gain is recognized, and the retail space's basis is \$450,000 - \$80,000 + \$50,000.
- \$50,000; \$470,000
  > This gives all of the basis to the retail space. The truck is non-like-kind property and takes a basis equal to its \$50,000 FMV, so the retail space gets only the rest.
- \$80,000; \$450,000
  > This recognizes all of the boot. Recognized gain is the lesser of the boot received or the realized gain, here \$50,000.

Jordan realizes \$420,000 + \$50,000 + \$30,000 - \$450,000 = \$50,000. The truck and the cash are both boot, \$80,000 in all, and recognized gain is the lesser of boot or realized gain, so all \$50,000 is recognized and none is deferred. The truck takes a basis equal to its \$50,000 FMV and a new holding period. The retail space's basis is \$450,000 - \$80,000 + \$0 + \$50,000 = \$420,000, its FMV less the \$0 of deferred gain.

```drawing
id: FIG-TCP-00250
# The boot is more than the gain, so all the gain is taxed
text: Bars to compare. Boot: $80,000: $50,000 (truck) and $30,000 (cash). Realized gain: $50,000: $50,000 (all of it taxed).
stack max=80000 Boot: $80,000
- gray 50000 $50,000 ;; Truck
- gray 30000 $30,000 ;; Cash
stack max=80000 Realized gain: $50,000
- green 50000 $50,000 ;; All of it taxed
```

</MultipleChoice>

### Example 3: Liability Relief as Boot {/* #example-3-liability-relief-as-boot */}

> **Example:** Polar Inc. owns a factory (adjusted basis \$400,000, FMV \$700,000) subject to a \$150,000 mortgage. It exchanges the factory for Dana's distribution center (FMV \$550,000), and Dana assumes the mortgage. For Polar Inc., the mortgage relief is boot received.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$550,000 + \$150,000 mortgage relief | \$700,000 |
| Adjusted basis of factory | | \$400,000 |
| **Realized gain** | \$700,000 - \$400,000 | **\$300,000** |
| **Recognized gain** | min(\$150,000, \$300,000) | **\$150,000** |
| **Deferred gain** | \$300,000 - \$150,000 | **\$150,000** |
| **Basis of distribution center** | \$400,000 - \$150,000 + \$0 + \$150,000 | **\$400,000** |

Check: \$550,000 FMV - \$150,000 deferred gain = \$400,000.

<MultipleChoice id="MCQ-TCP-00640">

Polar Inc. owns a factory (adjusted basis \$400,000, FMV \$700,000) subject to a \$150,000 mortgage. It exchanges the factory for Dana's distribution center (FMV \$590,000). Dana assumes the mortgage, and Polar also pays Dana \$40,000 of cash. Both properties are held for use in a business. What amount of gain does Polar recognize?

- [o] \$110,000
  > The \$150,000 of mortgage relief is boot received, but the \$40,000 of cash Polar paid offsets it, leaving \$110,000 of net boot, less than the \$300,000 realized gain.
- \$150,000
  > This counts all of the mortgage relief as boot. Cash the taxpayer pays offsets liabilities the taxpayer is relieved of.
- \$190,000
  > This adds the cash Polar paid to the mortgage relief. Cash paid is boot given, which reduces net boot received rather than adding to it.
- \$300,000
  > This recognizes the whole realized gain. A like-kind exchange is taxed only to the extent of net boot received.

Polar's amount realized is the \$590,000 distribution center plus the \$150,000 of mortgage relief, less the \$40,000 of cash paid, or \$700,000, so its realized gain is \$300,000. Liability relief is boot received, and the cash Polar pays offsets it: \$150,000 - \$40,000 = \$110,000 of net boot received. Polar recognizes the lesser of \$110,000 or \$300,000. Its basis in the distribution center is \$400,000 - \$150,000 + \$40,000 + \$110,000 = \$400,000, which is the \$590,000 FMV less the \$190,000 deferred gain.

</MultipleChoice>

### Example 4: Liabilities on Both Sides {/* #example-4-liabilities-on-both-sides */}

<Picture name="two-owners-trade-buildings" />

> **Example:** Sam owns a rental property (adjusted basis \$250,000, FMV \$600,000) subject to a \$200,000 mortgage. Sam exchanges it for Priya's office building (FMV \$500,000), which is subject to a \$100,000 mortgage, and each party assumes the other's mortgage. Sam is relieved of \$200,000 and assumes \$100,000, so Sam has **\$100,000 of net boot received**.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$500,000 + (\$200,000 - \$100,000) | \$600,000 |
| Adjusted basis of rental property | | \$250,000 |
| **Realized gain** | \$600,000 - \$250,000 | **\$350,000** |
| **Recognized gain** | min(\$100,000, \$350,000) | **\$100,000** |
| **Deferred gain** | \$350,000 - \$100,000 | **\$250,000** |
| **Basis of office building** | \$250,000 - \$200,000 + \$100,000 + \$100,000 | **\$250,000** |

Check: \$500,000 FMV - \$250,000 deferred gain = \$250,000. Priya, who has net liabilities assumed, gave boot and recognizes no gain.

```drawing
id: FIG-TCP-00125
# Only Sam's net debt relief is taxed
text: Two bars. Sam is relieved of a $200,000 mortgage and takes on a $100,000 mortgage, which offsets half of it, so net relief is $100,000. Of Sam's realized gain of $350,000, that $100,000 is taxed now and $250,000 is deferred.
stack max=350000 Mortgage relief: $200,000
- green 100000 $100,000 ;; Net relief
- gray 100000 $100,000 ;; Offset by the // new mortgage
stack max=350000 Sam's gain: $350,000
- green 100000 $100,000 ;; Taxed now
- (hatch) 250000 $250,000 ;; Deferred
```

Cash changes the answer in different ways, depending on which way it goes:

- **Sam pays cash.** If Priya's building were worth \$540,000, Sam would pay her \$40,000 to make the trade even. Cash paid offsets debt relief, so Sam's net boot falls to \$100,000 - \$40,000 = **\$60,000**.
- **Sam receives cash.** If Priya's building were worth \$700,000 with a \$320,000 mortgage, she would pay Sam \$20,000. Sam now takes on more debt than he gives up, so he has no net debt relief. The **\$20,000** is still boot, because new debt cancels old debt, and never the cash that the taxpayer receives.

<MultipleChoice id="MCQ-TCP-00641">

Polar Inc. exchanges an office building (adjusted basis \$250,000, FMV \$600,000, subject to a \$100,000 mortgage) for Grizzly Inc.'s warehouse (FMV \$650,000, subject to a \$180,000 mortgage). Each company assumes the other's mortgage, and Grizzly also pays Polar \$30,000 of cash. Both properties are held for use in a business. What amount of gain does Polar recognize?

- \$0
  > This offsets the \$30,000 of cash Polar received against the net \$80,000 of liabilities it assumed. Liabilities assumed offset liabilities relieved, but never cash received.
- [o] \$30,000
  > Polar assumed more debt than it was relieved of, so it has no net liability relief. The cash is boot received, and the \$350,000 realized gain is recognized to that extent.
- \$110,000
  > This treats the net \$80,000 of liabilities Polar assumed as boot received. Assuming the other party's mortgage is boot given, which never triggers gain.
- \$130,000
  > This counts the full \$100,000 of mortgage relief as boot without netting the \$180,000 mortgage Polar assumed.

Polar's amount realized is \$650,000 + \$30,000 + \$100,000 - \$180,000 = \$600,000, so its realized gain is \$600,000 - \$250,000 = \$350,000. The liabilities are netted: Polar was relieved of \$100,000 and assumed \$180,000, so it has no net liability relief. The \$30,000 of cash it received is not offset by the liabilities it assumed, so its recognized gain is the lesser of \$30,000 or \$350,000. Polar's basis in the warehouse is \$250,000 - \$130,000 + \$180,000 + \$30,000 = \$330,000, which is its \$650,000 FMV less the \$320,000 deferred gain.

```drawing
id: FIG-TCP-00252
# Extra debt taken on does not hide the cash
text: A table. Polar gives up, Mortgages: $100,000; Cash: $0. Polar takes on or receives, Mortgages: 180,000; Cash: 30,000. Boot received, Mortgages: $0; Cash: $30,000.
table | Mortgages | Cash
- Polar gives up | $100,000 | $0
- Polar takes on or receives | 180,000 | 30,000
- (total) Boot received | $0 | __$30,000__
```

</MultipleChoice>

### Related Party Exchanges {/* #related-party-exchanges */}

<Picture name="two-year-wait-for-family" />

If the parties to a like-kind exchange are **related** (under the §267(b) or §707(b)(1) definitions: family members, controlled entities, and so on), both must keep the property they received for at least **2 years**. If either one disposes of it sooner, the exchange is disqualified, and the gain that was deferred becomes taxable in the year of the later disposition. The rule stops related parties from swapping a high-basis property and a low-basis property so that the one with high basis can sell for cash with little gain. Exceptions apply for dispositions after the death of either party, for involuntary conversions, and when tax avoidance was not a principal purpose.

> **Example:** Blake exchanges investment land (basis \$100,000, FMV \$250,000) with his sister Harper for her rental building (FMV \$250,000). Fourteen months later, Harper sells the land for \$260,000. Because siblings are related and the sale came within 2 years, Blake must recognize his \$150,000 deferred gain in the year Harper sells.

The numbers show what the rule is there to stop. Say that Harper's basis in the rental building was \$245,000. After the swap, that basis follows her into the land, so on her \$260,000 sale she has a gain of only \$15,000. Had Blake sold the land to the same buyer himself, his gain would have been \$160,000. Without the 2-year rule, the family could sell low-basis land and report the gain of a high-basis building.

```drawing
id: FIG-TCP-01178
# The swap moves Harper's high basis onto the land
text: Two bars, each a sale of the land for $260,000. If Blake sells it, $100,000 is his basis and $160,000 is gain. If they swap first and Harper sells it, $245,000 is her basis, from her building, and only $15,000 is gain.
stack max=260000 Blake sells the land for $260,000
- gray 100000 $100,000 ;; His basis
- green 160000 $160,000 ;; Gain
stack max=260000 They swap, and Harper sells it
- gray 245000 $245,000 ;; Her basis, from her building
- green 15000 __$15,000__ ;; Gain
```

The [Related Party Transactions](/textbooks/tcp/property-transactions/related-party-transactions) chapter explains who is related and how constructive ownership is counted.

<MultipleChoice id="MCQ-TCP-00642">

In June 2026, Morgan exchanges investment land (adjusted basis \$120,000, FMV \$400,000) with her brother, Drew, for his rental building (FMV \$400,000), and both report the exchange as a like-kind exchange. In September 2027, Drew sells the land to an unrelated buyer for \$430,000. Morgan still owns the building, and no exception to the related party rule applies. What amount of gain does Morgan recognize in 2027?

- \$0
  > This assumes the rule turns only on whether Morgan keeps what she received. In an exchange between related parties, a disposition by either party within 2 years ends the deferral.
- \$30,000
  > This is the land's increase in value after the exchange. Morgan's gain is the gain she deferred in the exchange, not the later appreciation of property she no longer owns.
- [o] \$280,000
  > Drew disposed of the land within 2 years of the exchange, so Morgan's \$280,000 deferred gain becomes taxable in 2027, the year of his sale.
- \$310,000
  > This adds the land's appreciation after the exchange to Morgan's deferred gain. Morgan recognizes only the gain she deferred, \$400,000 - \$120,000.

A brother and a sister are related parties, so each must hold the property received for 2 years. Drew sold the land 15 months after the exchange, so Morgan loses nonrecognition. The gain is taken into account in the year of Drew's disposition, 2027, rather than by amending Morgan's 2026 return, and it is the \$400,000 - \$120,000 = \$280,000 she deferred. Had Drew waited until after June 2028, or had he died before selling, the exchange would have stood.

```drawing
id: FIG-TCP-00253
# Drew sold too soon for Morgan
text: A timeline. June 2026: The exchange. September 2027: Drew sells the land. June 2028: 2 years are up. A period: Each must keep the property received. Morgan's deferred $280,000 is taxed in 2027, the year of the sale.
timeline 0..24
- 0 w=420 June 2026 ;; The exchange
- 15 w=420 __September 2027__ ;; Drew sells the land
- 24 w=420 June 2028 ;; 2 years are up
- span green 0..24 Each must keep the property received
small Morgan's deferred $280,000 is taxed in 2027, the year of the sale.
```

</MultipleChoice>

### Deferred (Starker) Exchanges {/* #deferred-starker-exchanges */}

<Picture name="intermediary-holds-cash" />

Most exchanges are not simultaneous. In a **deferred exchange** (also called a Starker exchange), the taxpayer transfers the relinquished property first and receives the replacement property later. A **qualified intermediary (QI)** holds the sale proceeds in between, so the taxpayer never touches the cash.

The name comes from [*Starker v. United States*](https://law.resource.org/pub/us/case/reporter/F2/602/602.F2d.1341.77-2826.html), which the Ninth Circuit decided in 1979. In 1967, T. J. Starker and two members of his family deeded 1,843 acres of Oregon timberland to the Crown Zellerbach Corporation. He received no land that day, only a credit of \$1,502,500 on Crown's books and its promise to provide other real estate within five years or pay the balance in cash. By May 1969, Crown had bought 12 parcels that he picked. The IRS argued that a trade spread over two years was not an exchange. The court disagreed, and his gain could wait on 10 of the 12 parcels. The other two did not qualify, because Crown had conveyed them to his daughter rather than to him. An exchange could then stay open for years, so in 1984 Congress added the two deadlines below.

```mermaid
%% FIG-TCP-00126
flowchart TD
    A["Day 0: transfer relinquished property;<br/>QI holds the proceeds"] --> B{"Replacement identified<br/>in writing by day 45?"}
    B -->|Yes| C{"Replacement received<br/>by day 180, or the return<br/>due date if earlier?"}
    B -->|No| F["Exchange fails:<br/>taxable sale"]
    C -->|Yes| E["Valid §1031 exchange"]
    C -->|No| F
```

| Rule | Requirement |
|---|---|
| **45-day identification period** | Identify the replacement property in writing within 45 days after transferring the relinquished property |
| **180-day exchange period** | Receive the replacement property within 180 days after the transfer **or** by the due date (with extensions) of the return for that year, **whichever is earlier** |
| **Three-property rule** | Identify up to 3 properties of any value |
| **200% rule** | Or identify any number of properties whose total FMV does not exceed 200% of the relinquished property's FMV |

Both periods start on the day of the transfer and run together, so a taxpayer who uses all 45 days to identify has 135 more to receive, not 180 more. The return's due date matters only when the transfer comes late in the year. Suppose an individual transfers a building on November 16, 2026. Day 180 is May 15, 2027, but the 2026 return is due on April 15, which is day 150. If the return is filed on time without an extension, the exchange period ends on April 15. An extension moves the due date to October 15, so the full 180 days come back, but never more than 180.

:::warning

If the taxpayer has **actual or constructive receipt** of the proceeds, for example because they were deposited in the taxpayer's own bank account, the exchange fails and the transaction is a taxable sale.

:::

> **Example:** On March 1, Ursa Security transfers a commercial building (adjusted basis \$500,000) to a buyer for \$900,000, which a QI holds. On April 10 (within 45 days), Ursa Security identifies an office complex. On July 15 (within 180 days), the QI uses the \$900,000 to buy the \$950,000 office complex, and Ursa Security pays the other \$50,000.

| Step | Calculation | Amount |
|---|---|--:|
| FMV of office complex received | | \$950,000 |
| Adjusted basis of old building plus cash paid | \$500,000 + \$50,000 | \$550,000 |
| **Realized gain** | \$950,000 - \$550,000 | **\$400,000** |
| **Recognized gain** | No boot received | **\$0** |
| **Deferred gain** | \$400,000 - \$0 | **\$400,000** |
| **Basis of office complex** | \$500,000 - \$0 + \$50,000 + \$0 | **\$550,000** |

Check: \$950,000 FMV - \$400,000 deferred gain = \$550,000. Because Ursa Security reinvested all of the proceeds and more, it received no boot and defers the entire gain.

```drawing
id: FIG-TCP-00127
# Both clocks start on the day of the transfer
text: Ursa Security's deferred exchange by day. It transfers its building on March 1, day 0. It identifies the office complex on April 10, day 40, within the 45 days allowed. It receives the complex on July 15, day 136, within the 180 days allowed.
timeline pad=0 0..180
- span gray row=1 0..180 180 days to receive the new property
- span green row=2 0..45 45 days to identify
- 0 w=300 March 1 ;; Transfer
- 40 w=400 April 10 ;; Identified on day 40
- 136 w=400 July 15 ;; Received on day 136
```

<MultipleChoice id="MCQ-TCP-00643">

On October 20, 2026, Bear Co., a calendar-year corporation, transfers a warehouse through a qualified intermediary, and on November 20, 2026, it identifies a replacement office building in writing. Bear does not extend its 2026 return, which is due April 15, 2027. What is the latest date on which Bear can receive the building for a like-kind exchange?

- December 4, 2026
  > This is the end of the 45-day identification period. Bear met that deadline on November 20, and receiving the property has its own, later deadline.
- [o] April 15, 2027
  > The exchange period ends 180 days after the transfer (April 18, 2027) or on the due date of the return for the year of the transfer, whichever is earlier. Without an extension, the return is due April 15.
- April 18, 2027
  > This is 180 days after the transfer, but the exchange period ends sooner if the return's due date comes first. Bear did not extend, so April 15 comes first.
- October 15, 2027
  > This is the due date of an extended return. Bear did not extend, and even with an extension the exchange period could not run past 180 days.

The exchange period ends on the earlier of 180 days after the transfer of the relinquished property or the due date, including extensions, of the transferor's return for the year of the transfer. One hundred eighty days after October 20, 2026, is April 18, 2027, but Bear's unextended return is due April 15, 2027. Had Bear extended its return, it would have had the full 180 days, so a taxpayer who transfers property late in the year and still needs time should extend.

```drawing
id: FIG-TCP-00254
# The tax return is due 3 days before day 180
text: A timeline. October 20, 2026: Transfer. November 20: Identified. April 15, 2027: Return due. April 18, 2027: Day 180. A period: Time to receive the building.
timeline 0..180
- 0 w=420 October 20, 2026 ;; Transfer
- 31 ^ w=420 November 20 ;; Identified
- 177 ^ w=420 __April 15, 2027__ ;; Return due
- 180 w=420 April 18, 2027 ;; Day 180
- span green 0..177 Time to receive the building
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00644">

On March 1, Ursa Security transfers an office building with an FMV of \$900,000 to a buyer, and a qualified intermediary holds the proceeds for a deferred exchange. Ursa plans to acquire one replacement property worth about \$900,000. Which of the following identifications of replacement property is valid?

- [o] Five properties worth \$1,600,000 in total, identified in writing on day 40
  > Five properties are more than the three-property rule allows, but their total value is within 200% of the relinquished property's value, \$1,800,000.
- Four properties worth \$2,000,000 in total, identified in writing on day 30
  > More than three properties may be identified only if their total value does not exceed 200% of the relinquished property's value, \$1,800,000.
- Three properties of any total value, identified in writing on day 50
  > The three-property rule allows any value, but identification must be made within 45 days after the transfer.
- Two properties worth \$1,000,000 in total, identified by phone on day 20
  > The number, value, and timing all work, but the identification must be in writing.

A replacement property must be identified in writing within 45 days after the relinquished property is transferred. The taxpayer may identify up to three properties of any value, or any number of properties whose total FMV does not exceed 200% of the relinquished property's FMV, here \$1,800,000. Five properties worth \$1,600,000 meet the 200% rule; four worth \$2,000,000 meet neither rule.

```drawing
id: FIG-TCP-00255
# Five properties must pass the value test
text: Questions in order. Is it in writing by day 45? (Yes, on day 40). If no: Not valid. Are there more than three? (Yes, five). If no: Valid at any value. Is the total $1,800,000 or less? (Yes, $1,600,000). If no: Not valid. At the end: The five are valid.
fork
- Is it in writing by day 45? ;; Yes, on day 40 | No > Not valid
- Are there more than three? ;; Yes, five | No > Valid at any value
- Is the total $1,800,000 or less? ;; Yes, $1,600,000 | No > Not valid
- (end) The five are valid
```

</MultipleChoice>

#### Identifying the Replacement Property {/* #identifying-the-replacement-property */}

<Picture name="envelope" />

An identification is a document, not an intention. The taxpayer signs a written description that leaves no doubt about the property, such as a street address, and sends it before day 45 ends to the person who will transfer the replacement property or to another party to the exchange, usually the QI. A phone call does not count, and neither does a note to the taxpayer's own attorney or accountant. The taxpayer can revoke an identification and name something else, but also only in writing and only until day 45. Property actually received within the 45 days counts as identified.

Naming too much is as bad as naming nothing. If the list still breaks both the three-property rule and the 200% rule when the 45 days end, the taxpayer is treated as having identified **no property at all**, apart from what was already received. One exception softens this: the identification stands if, by the end of the exchange period, the taxpayer receives properties worth at least **95%** of the total value of everything on the list.

> **Example:** Elsa transfers a warehouse worth \$600,000 and names four small buildings worth \$1,500,000 in total. Four are too many for the three-property rule, and the total is over the 200% limit of \$1,200,000. Unless she receives at least \$1,425,000 of them, she has no exchange, and her whole gain is taxed. If she crosses one building off the list in writing by day 45, three are left, and their value no longer matters.

```drawing
id: FIG-TCP-01179
# Four buildings are over the limit
text: Two bars. The limit is $1,200,000, twice the $600,000 warehouse that Elsa transferred. Her four buildings are worth $1,500,000 in total, which is over the limit.
stack max=1500000 The limit: 200% of $600,000
- green 1200000 $1,200,000
stack max=1500000 Elsa's four buildings
- gray 1500000 __=yellow $1,500,000__ ;; Over the limit
```

#### The Intermediary, and Money It Does Not Spend {/* #the-intermediary-and-money-it-does-not-spend */}

<Picture name="safe" />

The QI has to be independent. It cannot be the taxpayer, a related party (here, more than 10% common ownership is enough), or anyone who has been the taxpayer's employee, attorney, accountant, investment banker or broker, or real estate agent or broker within the 2 years before the transfer. Helping the taxpayer only with like-kind exchanges does not disqualify someone, and neither do the routine services of a bank, a title insurer, or an escrow company. The exchange agreement is signed before the sale closes, and it has to keep the taxpayer from receiving, pledging, or borrowing the money in the meantime.

Money that is left over goes back to the taxpayer at the end of the exchange, and it is **boot**. The exchange still qualifies, but the gain is taxed up to that amount.

> **Example:** A QI sells Elsa's warehouse (adjusted basis \$240,000) for \$600,000 and buys her an office building for \$570,000. The other \$30,000 comes back to her.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$570,000 + \$30,000 - \$240,000 | **\$360,000** |
| **Recognized gain** | min(\$30,000, \$360,000) | **\$30,000** |
| **Deferred gain** | \$360,000 - \$30,000 | **\$330,000** |
| **Basis of office building** | \$240,000 - \$30,000 + \$0 + \$30,000 | **\$240,000** |

Check: \$570,000 - \$330,000 deferred gain = \$240,000. If the office building had cost \$640,000, Elsa would have added \$40,000 of her own, received no boot, and deferred all \$360,000. Her basis would be \$240,000 + \$40,000 = \$280,000.

### Reverse Exchanges {/* #reverse-exchanges */}

<Picture name="sale" />

Sometimes the replacement property cannot wait: the building the taxpayer wants comes on the market before it has found a buyer for the property it plans to give up. If the taxpayer simply buys the new building and sells the old one later, it has made a purchase and a separate sale, not an exchange, and the gain on the sale is taxable. The deferred exchange rules do not help, because they assume the relinquished property goes first.

A **reverse exchange** solves the problem by having someone else hold title to one of the properties for a while. Under an IRS safe harbor, an **exchange accommodation titleholder (EAT)** acquires the replacement property and "parks" it under a written agreement with the taxpayer, signed within 5 business days after the purchase. The taxpayer often lends the EAT the purchase price. The EAT must be independent: not the taxpayer, its agent, or a related party. The deadlines mirror those of a deferred exchange, but they run from the day the EAT acquires the property:

| Rule | Requirement |
|---|---|
| **45 days** | Identify in writing the property the taxpayer will give up |
| **180 days** | Sell the relinquished property and have the EAT transfer the parked property to the taxpayer |

Typically, when the old property sells, a qualified intermediary takes the proceeds and uses them to acquire the parked property from the EAT for the taxpayer, so the taxpayer has exchanged one property for the other. Realized gain, boot, and basis are then computed as in any other exchange.

<MultipleChoice id="MCQ-TCP-00645">

Polar Inc. wants to exchange a warehouse used in its business for an office building whose seller will not wait until the warehouse is sold. Every required agreement is signed on time, and Polar identifies the warehouse in writing within 45 days. Which of the following arrangements lets Polar defer its gain?

- Polar buys the building itself and sells the warehouse to a buyer 3 months later
  > Polar would own both properties at once. A purchase followed by a separate sale is not an exchange, so the gain on the warehouse is taxable.
- Polar's wholly owned subsidiary buys and holds the building until the warehouse sells 3 months later
  > The titleholder must be independent of Polar. A subsidiary is a related party, so the arrangement falls outside the safe harbor.
- An unrelated titleholder buys and holds the building until the warehouse sells 8 months later
  > The safe harbor lets the titleholder hold the parked property for no more than 180 days, and 8 months is longer than that.
- [o] An unrelated titleholder buys and holds the building until the warehouse sells 4 months later
  > An independent exchange accommodation titleholder parks the building, and the exchange is completed within 180 days.

Polar cannot hold title to both properties at once: if it buys the building itself, the later sale of the warehouse is a separate, taxable sale. In a reverse exchange, an exchange accommodation titleholder that is not Polar, its agent, or a related party holds the building instead. Polar identifies the warehouse within 45 days after the titleholder acquires the building, and within 180 days the warehouse is sold and the titleholder transfers the building to Polar, usually through a qualified intermediary. A sale 4 months later meets that deadline; a sale 8 months later does not.

```drawing
id: FIG-TCP-00256
# The warehouse must sell within 180 days
text: A timeline. Purchase: Titleholder buys. Day 45: Identified. 4 months: Sold in time. Day 180: The limit. 8 months: Too late. A period: The titleholder may hold the building.
timeline 0..8.5
- 0 w=420 Purchase ;; Titleholder buys
- 1.5 w=420 Day 45 ;; Identified
- 4 w=420 __4 months__ ;; Sold in time
- 6 w=420 Day 180 ;; The limit
- 8 w=420 8 months ;; Too late
- span green 0..6 The titleholder may hold the building
```

</MultipleChoice>

### Related Parties and Qualified Intermediaries {/* #related-parties-and-qualified-intermediaries */}

<Picture name="sale-day" />

The 2-year rule for related party exchanges has a backstop. The related-party anti-abuse rule denies nonrecognition to any exchange that is part of a transaction structured to avoid the related party rules, and the IRS applies it to a common pattern built around a qualified intermediary. The taxpayer transfers low-basis property through a QI to an unrelated buyer, and the QI uses the cash to buy the replacement property from a related party.

On paper, the taxpayer exchanged with the QI, not with its relative. In substance, the related party has sold its property for cash and the taxpayer's low-basis property has gone to an outsider. That is the same result as a related party swap followed by a quick sale, which the 2-year rule would tax. So if the related party ends up with cash or other non-like-kind property, the exchange fails. The taxpayer recognizes its whole realized gain in the year of the transfer, and its basis in the replacement property is its cost.

> **Example:** Harper sells a rental building (adjusted basis \$150,000) through a QI to an unrelated buyer for \$500,000. The QI uses the cash to buy an office building from her brother, Blake, who keeps the cash. Because the related party cashed out, the exchange fails: Harper recognizes her \$350,000 gain, and her basis in the office building is its \$500,000 cost.

<MultipleChoice id="MCQ-TCP-00646">

Riley owns 70% of the stock of Polar Inc. In 2026, Polar transfers a warehouse used in its business (adjusted basis \$300,000) to a qualified intermediary, which sells it to an unrelated buyer for \$750,000. Within the 45-day and 180-day periods, the QI buys Riley's office building for Polar to use in its business, paying Riley \$700,000 in cash, and pays Polar the other \$50,000. What gain does Polar recognize for 2026, and what is its basis in the office building, respectively?

- \$50,000; \$300,000
  > This treats the exchange as valid and taxes only the \$50,000 of cash boot. Because Riley, a related party, cashed out of the property Polar received, the exchange fails.
- \$450,000; \$300,000
  > This recognizes the whole gain but keeps a carryover basis. Once the gain is taxed, the office building takes a basis equal to its \$700,000 cost.
- [o] \$450,000; \$700,000
  > Riley is related to Polar and received cash for the replacement property, so §1031 does not apply. Polar's whole gain is taxed, and the building's basis is its cost.
- \$450,000; \$750,000
  > This gives the building a basis equal to the whole sale price, including the \$50,000 of cash Polar kept. The building's basis is what was paid for it, \$700,000.

Riley owns more than 50% of Polar, so they are related parties. Polar dealt with a qualified intermediary, but the property it received came from a related party who ended up with cash. In substance, Riley sold her building and Polar's low-basis warehouse went to an outsider, so under the related-party anti-abuse rule the exchange fails. Polar's realized gain is \$700,000 + \$50,000 - \$300,000 = \$450,000, all recognized in 2026. Its basis in the office building is its \$700,000 cost: the warehouse's \$300,000 basis, less the \$50,000 of cash, plus the \$450,000 gain.

```drawing
id: FIG-TCP-00257
# Polar's side ends up with the cash
text: A table. Polar, Gave up: Warehouse; Ended up with: Office building, $50,000. Riley, 70% owner, Gave up: Office building; Ended up with: $700,000 of cash. Unrelated buyer, Gave up: $750,000 of cash; Ended up with: Warehouse.
table | Gave up | Ended up with
- Polar | Warehouse | Office building, $50,000
- Riley, 70% owner | Office building | __$700,000 of cash__
- Unrelated buyer | $750,000 of cash | Warehouse
[phone]
table | Ended up with
- Polar | Building, $50,000
- Riley, 70% owner | __$700,000__
- Unrelated buyer | Warehouse
```

</MultipleChoice>

### Exchange Expenses {/* #exchange-expenses */}

<Picture name="receipts" />

Exchanges cost money: brokers' commissions, title and escrow fees, legal fees, and a qualified intermediary's fee. These **exchange expenses** are not deducted. Like selling expenses on a sale, they reduce the amount realized, and so the realized gain. Form 8824 then puts them to work in a set order. First they reduce the cash and other boot received, though not below zero, so cash that goes to pay the costs of the exchange does not trigger gain. Any expenses left over are added to the basis of the new property, like boot given.

> **Example:** Bear Co. exchanges investment land (adjusted basis \$200,000, FMV \$500,000) for Grizzly Inc.'s land (FMV \$470,000) plus \$30,000 of cash, and it pays \$10,000 of commissions and closing costs.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$470,000 + \$30,000 - \$10,000 | \$490,000 |
| Adjusted basis of land given | | \$200,000 |
| **Realized gain** | \$490,000 - \$200,000 | **\$290,000** |
| Boot received, less expenses | \$30,000 - \$10,000 | \$20,000 |
| **Recognized gain** | min(\$20,000, \$290,000) | **\$20,000** |
| **Deferred gain** | \$290,000 - \$20,000 | **\$270,000** |
| **Basis of new land** | \$200,000 - \$20,000 + \$0 + \$20,000 | **\$200,000** |

Check: \$470,000 FMV - \$270,000 deferred gain = \$200,000. Had Bear instead received land worth the full \$500,000 and no cash, the \$10,000 of expenses would have had no boot to reduce. Its realized gain would still be \$290,000, all of it deferred, and the new land's basis would be \$200,000 + \$10,000 = \$210,000.

<MultipleChoice id="MCQ-TCP-00647">

Polar Inc. exchanges a warehouse it has used in its business for six years (adjusted basis \$350,000, FMV \$600,000) for Kodiak Corp.'s office building (FMV \$570,000), which Polar will also use in its business, plus \$30,000 of cash. Polar pays \$18,000 of brokers' commissions and title fees on the exchange. What amount of gain does Polar recognize?

- [o] \$12,000
  > The \$18,000 of exchange expenses reduces the \$30,000 of cash received to \$12,000 of net boot, which is less than the \$232,000 realized gain.
- \$30,000
  > This taxes all of the cash. Exchange expenses reduce the cash boot received before it is compared with the realized gain.
- \$48,000
  > This adds the exchange expenses to the cash, as if paying them were more boot. Expenses Polar pays reduce the boot it receives.
- \$232,000
  > This is the whole realized gain, as if receiving cash made the exchange taxable. Gain is recognized only to the extent of net boot.

Polar's amount realized is the \$570,000 office building plus \$30,000 of cash, less \$18,000 of exchange expenses, or \$582,000, so its realized gain is \$582,000 - \$350,000 = \$232,000. The expenses first reduce the cash boot: \$30,000 - \$18,000 = \$12,000. Polar recognizes the lesser of \$12,000 or \$232,000. Its basis in the office building is \$350,000 - \$12,000 + \$12,000 = \$350,000, which is the \$570,000 FMV less the \$220,000 deferred gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00648">

Kodiak Partners exchanges land it holds for investment (adjusted basis \$260,000, FMV \$400,000) for Panda Industries' rental building (FMV \$400,000), which Kodiak will hold for rent. No cash or other property changes hands, and neither property is subject to debt. Kodiak pays \$14,000 of commissions and closing costs on the exchange. What is Kodiak's basis in the rental building?

- \$246,000
  > This subtracts the expenses from basis, as if they were boot received. Expenses Kodiak pays add to its investment in the new property.
- \$260,000
  > This carries over the land's basis and ignores the expenses, as if they were deductible. Exchange expenses that have no boot to reduce are added to basis.
- [o] \$274,000
  > With no boot received for the expenses to reduce, all \$14,000 is added to the land's \$260,000 basis.
- \$400,000
  > This is the building's FMV, its basis only if the exchange were taxable. The \$126,000 realized gain is deferred and reduces basis.

Kodiak's amount realized is the \$400,000 building less \$14,000 of exchange expenses, or \$386,000, so its realized gain is \$386,000 - \$260,000 = \$126,000. It received no boot, so it recognizes nothing, and the expenses, having no boot to reduce, are added to basis: \$260,000 + \$14,000 = \$274,000. Check: the \$400,000 FMV less the \$126,000 deferred gain is \$274,000.

</MultipleChoice>

### Allocating Basis Among Properties Received {/* #allocating-basis-among-properties-received */}

<Picture name="one-price-two-houses" />

An exchange often brings in more than one like-kind property: a building and the land under it, or two rental houses for one apartment building. The basis formula above gives the total basis of the like-kind property received. When there is more than one such property, that total is divided among them in proportion to their fair market values. Non-like-kind property received stays out of the split, because it takes a basis equal to its FMV.

The split matters because land is not depreciable. Basis assigned to a building is recovered through depreciation; basis assigned to the land under it waits until the land is sold.

> **Example:** Ursa Security exchanges a warehouse (adjusted basis \$300,000, FMV \$600,000) for an office building worth \$480,000 and the land under it, worth \$120,000. No boot changes hands, so Ursa defers its \$300,000 gain, and the total basis of the property received is \$300,000. Ursa splits it by value:
>
> - **Building:** \$300,000 × (\$480,000 ÷ \$600,000) = **\$240,000**
> - **Land:** \$300,000 × (\$120,000 ÷ \$600,000) = **\$60,000**
>
> Only the \$240,000 is depreciable.

<MultipleChoice id="MCQ-TCP-00649">

Grizzly Inc. exchanges investment land (adjusted basis \$250,000, FMV \$490,000) for Panda Industries' warehouse and the land under it, which Grizzly will use in its business, plus \$40,000 of cash. The warehouse building is worth \$360,000 and its land \$90,000. What is Grizzly's basis in the warehouse building?

- \$160,000
  > This gives the land under the warehouse a basis equal to its FMV, as if it were boot. That land is like-kind property, so it shares the basis with the building in proportion to value.
- [o] \$200,000
  > The like-kind property received has a total basis of \$250,000, and the building, 80% of its value, takes 80% of that basis.
- \$250,000
  > This gives the building all of the basis. The land under it is like-kind property too, and it takes its share.
- \$360,000
  > This is the building's FMV, its basis only if the exchange were taxable. Grizzly deferred \$200,000 of its gain, which reduces basis.

Grizzly's realized gain is \$360,000 + \$90,000 + \$40,000 - \$250,000 = \$240,000, and it recognizes the \$40,000 of cash boot. The total basis of the like-kind property received is \$250,000 - \$40,000 + \$0 + \$40,000 = \$250,000, which is the \$450,000 total FMV less the \$200,000 deferred gain. The building is \$360,000 ÷ \$450,000 = 80% of that value, so it takes \$200,000 of the basis, and the land takes \$50,000.

```drawing
id: FIG-TCP-00260
# The building takes 80% of the basis, as it has of the value
text: Columns. Warehouse building: $360,000 (FMV), $200,000 (Basis). Its land: $90,000 (FMV), $50,000 (Basis).
columns h=360 $
- (legend) gray FMV
- (legend) green Basis
- Warehouse building | 360000 | 200000
- Its land | 90000 | 50000
[phone]
table | FMV | Basis
- Warehouse building | $360,000 | $200,000
- Its land | 90,000 | 50,000
- (total) Total | $450,000 | $250,000
```

</MultipleChoice>

---

## Involuntary Conversions (IRC §1033) {/* #involuntary-conversions-irc-1033 */}

### The Rule {/* #the-rule */}

An **involuntary conversion** occurs when property is destroyed, stolen, condemned, or sold under threat of condemnation, and the owner receives insurance proceeds, a condemnation award, or other compensation. The owner did not choose to sell, so §1033 lets the owner **elect** to defer the gain by reinvesting the proceeds in qualifying replacement property within the replacement period. Unlike §1031, which is mandatory when its requirements are met, §1033 deferral of gain on proceeds is **elective**. It applies only to gains; losses are handled under the ordinary loss rules.

| Qualifying Event | Description |
|---|---|
| **Destruction** | Fire, flood, storm, earthquake, or other casualty |
| **Theft** | Property stolen from the owner |
| **Condemnation** | The government takes the property through eminent domain |
| **Threat of condemnation** | The owner sells after learning that condemnation is imminent |

<MultipleChoice id="MCQ-TCP-00650">

In 2027, thieves steal a delivery truck that Bear Co. had used in its business for three years (adjusted basis \$30,000). Bear's insurer pays \$22,000, and two months later Bear buys a replacement truck for \$40,000. What amount of loss does Bear recognize on the theft, and what is its basis in the new truck, respectively?

- \$0; \$30,000
  > This carries over the old truck's basis, as for a direct conversion. Bear received cash and bought the new truck itself, and §1033 does not reach losses in any case.
- \$0; \$40,000
  > This disallows the loss, as if it were a personal casualty loss. A theft loss on business property is deductible.
- \$0; \$48,000
  > This defers the loss into the new truck's basis, as a like-kind exchange would. Section 1033 defers gains only, so the loss is recognized.
- [o] \$8,000; \$40,000
  > The \$8,000 by which the truck's basis exceeds the insurance is a deductible theft loss, and the new truck is a purchase with a basis equal to its cost.

Section 1033 lets an owner defer a gain from an involuntary conversion by reinvesting the proceeds; it does not apply to losses. Bear's theft loss is \$30,000 - \$22,000 = \$8,000, deductible because the truck was business property, and it enters Bear's netting of casualty and theft gains and losses on property held more than one year. The new truck is simply a purchase, with a \$40,000 cost basis and a new holding period.

</MultipleChoice>

### Direct Conversion versus Proceeds Received {/* #direct-conversion-versus-proceeds-received */}

| Conversion Type | Rule |
|---|---|
| **Direct conversion** (the owner receives replacement property instead of cash) | No gain recognized (mandatory); the replacement property takes the old property's basis |
| **Proceeds received** (insurance or a condemnation award) | If the owner elects, gain is recognized only to the extent the proceeds exceed the cost of the replacement property |

<MultipleChoice id="MCQ-TCP-00651">

The city condemns a parking garage that Polar Inc. owns and uses in its business (adjusted basis \$300,000). Instead of paying cash, the city transfers to Polar another parking garage, worth \$520,000, which Polar will use the same way. Polar makes no election to defer gain under the involuntary conversion rules. What gain does Polar recognize, and what is its basis in the new garage, respectively?

- \$0; \$80,000
  > This subtracts the \$220,000 deferred gain from the old garage's basis. The deferred gain reduces the new garage's \$520,000 value, which leaves the old \$300,000 basis.
- [o] \$0; \$300,000
  > In a direct conversion, nonrecognition is mandatory, and the new garage takes the old garage's basis.
- \$0; \$520,000
  > This gives the new garage a basis equal to its value. In a direct conversion, the \$220,000 deferred gain stays with the property through a carryover basis.
- \$220,000; \$520,000
  > This taxes the gain because Polar made no election. The election matters only when proceeds are received; a direct conversion defers the gain automatically.

Polar realizes a \$220,000 gain (\$520,000 - \$300,000), but it received replacement property instead of cash, so the conversion is direct. No gain is recognized, whether or not Polar elects, and the new garage takes the old garage's \$300,000 basis, its \$520,000 value less the \$220,000 deferred gain. The election under §1033 matters only when the owner receives insurance proceeds or a condemnation award and has to decide whether to reinvest them.

</MultipleChoice>

### Replacement Property Requirements {/* #replacement-property-requirements */}

| Situation | Replacement Standard | Replacement Period |
|---|---|---|
| **General rule** (destroyed, stolen, or condemned property) | **Similar or related in service or use**: the replacement must serve the same function | **2 years** after the close of the tax year in which gain is first realized |
| **Condemned real property held for business or investment** | **Like-kind**, the broader §1031 standard | **3 years** after the close of that tax year |
| **Principal residence in a federally declared disaster area** | Similar or related in service or use | **4 years** after the close of that tax year |

:::info

The replacement standard for **condemned business or investment real property** is the broad like-kind standard, while other conversions use the narrower functional-use test. This distinction is frequently tested.

:::

<MultipleChoice id="MCQ-TCP-00652">

On August 14, 2026, the state condemns an office building that Grizzly Inc., a calendar-year corporation, holds for rental, and pays an award that produces a gain. What is the last day on which Grizzly can buy a rental warehouse and elect to defer all of the gain as an involuntary conversion?

- February 10, 2027
  > This is 180 days after the condemnation, the deadline for receiving property in a deferred §1031 exchange. Section 1033 has its own, longer replacement periods.
- December 31, 2028
  > This applies the general 2-year period for destroyed or stolen property. Condemned real property held for business or investment gets 3 years.
- August 14, 2029
  > This counts 3 years from the condemnation. The period runs from the end of the tax year in which the gain is first realized.
- [o] December 31, 2029
  > For condemned real property held for business or investment, the replacement period ends 3 years after the close of the tax year in which gain is first realized, here 2026.

Because the building was condemned real property held for business use, two special rules apply. The replacement period ends 3 years after the close of the first tax year in which any part of the gain is realized, December 31, 2029. And the replacement only has to be like-kind real property, the broader §1031 standard, so a rental warehouse qualifies. Grizzly recognizes gain only to the extent the award exceeds the cost of the replacement property.

```drawing
id: FIG-TCP-00263
# A condemned business building gets a third year
text: The replacement period. The state takes the building and pays the award on August 14, 2026. For condemned business real property, the period runs 3 years after the end of 2026, to December 31, 2029. For most other property it would be 2 years, to the end of 2028.
timeline pad=0 0..4
- year gray 0..1 2026
- year gray 1..2 2027
- year gray 2..3 2028
- year gray 3..4 2029
- span green row=1 1..4 3 years: condemned business real property
- span gray row=2 1..3 2 years: most other property
- 0.62 w=420 August 14 ;; The award
- 4 w=420 __December 31, 2029__ ;; The last day
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00653">

A fire destroys a warehouse that Bear Co., a calendar-year corporation, owned and used to store its inventory. In 2026, Bear receives insurance proceeds that exceed the warehouse's adjusted basis, and it elects to defer the gain under the involuntary conversion rules. Which of the following purchases qualifies as replacement property?

- An office building bought in 2027 for use as Bear's headquarters
  > An office building is like kind to a warehouse, but the like-kind standard applies only to condemned business or investment real property. A destroyed building needs a replacement that serves the same function.
- Machinery bought in 2027 for Bear's factory
  > Reinvesting in other business property is not enough. The replacement must be similar or related in service or use to the warehouse.
- [o] A warehouse bought in 2028 to store Bear's inventory
  > A warehouse used for the same purpose is similar or related in service or use, and 2028 is within the 2-year replacement period.
- A warehouse bought in 2029 to store Bear's inventory
  > This uses the 3-year period for condemned business real property. For property destroyed by fire, the period ends 2 years after the close of the tax year in which gain is first realized.

For property destroyed, stolen, or condemned (other than condemned business or investment real property), the replacement must be similar or related in service or use: it must serve the same function as the property it replaces. A warehouse that Bear uses to store inventory qualifies; an office building or machinery does not. Bear first realized the gain in 2026, so the replacement period ends 2 years after the close of that year, on December 31, 2028.

```drawing
id: FIG-TCP-00264
# After a fire, the new building must do the same job
text: Questions in order. Was it condemned real property? (No, it burned). If yes: Any like-kind property. Will the new one do the same job? (Yes, it stores inventory). If no: Does not qualify. Is it bought by the end of 2028? (Yes, in 2028). If no: Too late. At the end: It qualifies.
fork
- Was it condemned real property? ;; No, it burned | Yes > Any like-kind property
- Will the new one do the same job? ;; Yes, it stores inventory | No > Does not qualify
- Is it bought by the end of 2028? ;; Yes, in 2028 | No > Too late
- (end) It qualifies
```

</MultipleChoice>

### Gain Recognition and Basis {/* #gain-recognition-and-basis */}

$$
\text{Realized Gain} = \text{Proceeds} - \text{Adjusted Basis of Converted Property}
$$

$$
\text{Recognized Gain} = \min(\text{Realized Gain},\ \text{Proceeds Not Reinvested})
$$

$$
\text{Basis of Replacement Property} = \text{Cost of Replacement Property} - \text{Deferred Gain}
$$

When the election is made, the holding period of the converted property tacks onto the replacement property.

<MultipleChoice id="MCQ-TCP-00654">

A fire destroys a packaging machine that Polar Inc. has used in its business for four years. The machine's adjusted basis was \$80,000, and Polar receives \$200,000 of insurance proceeds. Within a year, Polar buys a replacement machine for \$230,000 and elects to defer the gain under the involuntary conversion rules. What is Polar's basis in the replacement machine?

- [o] \$110,000
  > Polar reinvested more than the proceeds, so the whole \$120,000 gain is deferred, and the machine's \$230,000 cost is reduced by it.
- \$120,000
  > This is the deferred gain itself. The deferred gain reduces the replacement's cost to arrive at its basis.
- \$200,000
  > This gives the machine a basis equal to the insurance proceeds. Basis is the replacement's cost less the deferred gain, and Polar paid \$30,000 more than the proceeds.
- \$230,000
  > This is the machine's cost, which would be its basis only if Polar had not elected to defer the gain.

Polar's realized gain is \$200,000 - \$80,000 = \$120,000. It recognizes gain only to the extent the proceeds exceed the cost of the replacement, and it spent \$30,000 more than it received, so it recognizes nothing and defers all \$120,000. The replacement's basis is \$230,000 - \$120,000 = \$110,000: the old basis plus the \$30,000 of new money. Because the replacement is also §1245 property, the deferral covers the depreciation recapture too, and the old machine's holding period tacks on.

</MultipleChoice>

#### Mortgages and Borrowed Money {/* #mortgages-and-borrowed-money */}

<Picture name="insurer-pays-lender-first" />

Converted property is often subject to a mortgage, and the insurer or condemning authority usually pays the lender first. That payment is still part of the proceeds: it satisfies the owner's debt just as if the owner had received the cash and paid off the loan. The amount realized is everything paid for the property, including the part that went to the lender.

On the other side, §1033 compares the proceeds with the **cost** of the replacement property, not with the cash the owner happens to put into it. The owner does not have to trace the insurance money into the new property, and the cost includes money borrowed to buy it, such as a new mortgage. So the owner can use the proceeds for anything (paying debts, buying inventory) and still defer all of the gain, as long as the replacement costs at least as much as the total proceeds. Unlike a like-kind exchange, there is no netting of liabilities: the only question is whether total cost reached total proceeds.

> **Example:** A fire destroys Grizzly Inc.'s warehouse (adjusted basis \$250,000), which is subject to a \$150,000 mortgage. The insurer pays \$600,000: \$150,000 to the lender and \$450,000 to Grizzly, which uses the cash to expand its inventory. Within the replacement period, Grizzly buys a new warehouse for \$620,000, paying \$120,000 down and borrowing \$500,000.
>
> 1. **Realized gain:** \$600,000 - \$250,000 = \$350,000
> 2. **Recognized gain:** **\$0**, because the replacement cost more than the \$600,000 of proceeds
> 3. **Basis of the new warehouse:** \$620,000 - \$350,000 = **\$270,000**

<MultipleChoice id="MCQ-TCP-00655">

A storm destroys a rental building owned by Panda Industries (adjusted basis \$180,000), which is subject to a \$100,000 mortgage. In 2026, the insurer pays \$420,000: \$100,000 to the lender and \$320,000 to Panda. In 2027, Panda pays \$350,000 of cash for a replacement rental building, and it elects to defer the gain under the involuntary conversion rules. What amount of gain does Panda recognize?

- \$0
  > This compares the replacement's cost with only the \$320,000 Panda received. The \$100,000 paid to the lender is part of the proceeds too.
- [o] \$70,000
  > The proceeds are the full \$420,000, including the mortgage payoff, and Panda reinvested only \$350,000 of that amount.
- \$100,000
  > This treats the mortgage payoff as boot, as liability relief is in a like-kind exchange. Under §1033, the payoff is simply part of the proceeds that must be reinvested.
- \$240,000
  > This is the whole realized gain. Panda elected §1033 and reinvested most of the proceeds, so only the part not reinvested is taxed.

Panda's proceeds are \$420,000, including the \$100,000 the insurer paid to the lender, so its realized gain is \$420,000 - \$180,000 = \$240,000. The replacement cost \$350,000, leaving \$70,000 of proceeds not reinvested, and Panda recognizes the lesser of \$70,000 or \$240,000. It defers \$170,000, so the new building's basis is \$350,000 - \$170,000 = \$180,000. Had Panda borrowed another \$70,000 to buy a \$420,000 building, it would have recognized no gain.

```drawing
id: FIG-TCP-00266
# The lender's $100,000 is part of Panda's proceeds
text: Bars to compare. The insurer pays $420,000: $320,000 (to Panda) and $100,000 (to the lender). What the new building cost: $350,000 (reinvested) and $70,000 (taxed).
stack max=420000 The insurer pays $420,000
- gray 320000 $320,000 ;; To Panda
- dark 100000 $100,000 ;; To the lender
stack max=420000 What the new building cost
- gray 350000 $350,000 ;; Reinvested
- green 70000 $70,000 ;; Taxed
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00656">

In 2026, a fire destroys a warehouse that Kodiak Corp. used in its business (adjusted basis \$300,000). Kodiak receives \$700,000 of insurance proceeds and uses all of it to pay off a bank loan on its delivery trucks. In 2027, Kodiak buys a replacement warehouse for \$750,000, paying \$150,000 of cash and borrowing \$600,000 secured by the new warehouse. Kodiak elects to defer the gain under the involuntary conversion rules. What is Kodiak's basis in the replacement warehouse?

- [o] \$350,000
  > The \$750,000 cost, borrowed money included, exceeds the proceeds, so the whole \$400,000 gain is deferred and reduces that cost.
- \$400,000
  > This is the deferred gain itself. The deferred gain is subtracted from the replacement's cost to arrive at its basis.
- \$700,000
  > This gives the warehouse a basis equal to the insurance proceeds. Basis is the replacement's cost less the deferred gain.
- \$750,000
  > This counts only the \$150,000 of cash as reinvested, so the whole gain is taxed and basis is cost. The cost of the replacement includes the borrowed money, and the proceeds need not be traced.

Kodiak's realized gain is \$700,000 - \$300,000 = \$400,000. Section 1033 compares the proceeds with the cost of the replacement, which includes the \$600,000 Kodiak borrowed, and it does not matter that the insurance money went to pay off another loan. The \$750,000 cost exceeds the \$700,000 of proceeds, so Kodiak recognizes nothing and defers all \$400,000. Its basis is \$750,000 - \$400,000 = \$350,000: the old basis plus the extra \$50,000 invested.

```drawing
id: FIG-TCP-00267
# Borrowed money counts toward the cost
text: Bars to compare. Insurance proceeds: $700,000. The new warehouse cost $750,000: $150,000 (cash) and $600,000 (loan). The cost is higher, so the whole $400,000 gain is deferred. Basis: $350,000.
stack max=750000 Insurance proceeds
- gray 700000 $700,000
stack max=750000 The new warehouse cost $750,000
- dark 150000 $150,000 ;; Cash
- green 600000 $600,000 ;; Loan
small The cost is higher, so the whole $400,000 gain is deferred. Basis: $350,000.
```

</MultipleChoice>

### Example 5: Full Reinvestment {/* #example-5-full-reinvestment */}

> **Example:** Bear Co.'s warehouse (adjusted basis \$300,000) is destroyed by fire. Bear Co. receives \$500,000 of insurance proceeds and spends all of it on a new warehouse within 2 years.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$500,000 - \$300,000 | **\$200,000** |
| Proceeds not reinvested | \$500,000 - \$500,000 | \$0 |
| **Recognized gain** | min(\$200,000, \$0) | **\$0** |
| **Deferred gain** | \$200,000 - \$0 | **\$200,000** |
| **Basis of new warehouse** | \$500,000 - \$200,000 | **\$300,000** |

The deferred gain lives on in the lower basis of the new warehouse.

### Example 6: Partial Reinvestment {/* #example-6-partial-reinvestment */}

> **Example:** The city condemns investment land owned by Kodiak Partners (adjusted basis \$150,000) for a highway and pays a \$400,000 award. Kodiak Partners elects §1033 and buys replacement investment land for \$350,000 within 3 years (condemned investment real property, so the 3-year period applies).

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$400,000 - \$150,000 | **\$250,000** |
| Proceeds not reinvested | \$400,000 - \$350,000 | \$50,000 |
| **Recognized gain** | min(\$250,000, \$50,000) | **\$50,000** |
| **Deferred gain** | \$250,000 - \$50,000 | **\$200,000** |
| **Basis of replacement land** | \$350,000 - \$200,000 | **\$150,000** |

### Example 7: Unreinvested Proceeds Exceed the Gain {/* #example-7-unreinvested-proceeds-exceed-the-gain */}

> **Example:** Morgan's rental property (adjusted basis \$180,000) is destroyed by a storm. Morgan receives \$280,000 of insurance but spends only \$170,000 on replacement rental property within the replacement period.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$280,000 - \$180,000 | **\$100,000** |
| Proceeds not reinvested | \$280,000 - \$170,000 | \$110,000 |
| **Recognized gain** | min(\$100,000, \$110,000) | **\$100,000** |
| **Deferred gain** | \$100,000 - \$100,000 | **\$0** |
| **Basis of replacement property** | \$170,000 - \$0 | **\$170,000** |

Recognized gain can **never exceed** realized gain. Here the unreinvested proceeds are larger than the gain, so all of the gain is recognized, and the replacement property's basis is simply its cost.

```drawing
id: FIG-TCP-00128
# The tax stops at the gain itself
text: Two payments for lost property. Kodiak Partners receives a $400,000 award and reinvests $350,000, so the other $50,000 is taxed. Morgan receives $280,000 of insurance and reinvests $170,000. Of the $110,000 kept, only $100,000 is taxed, because that is Morgan's whole gain, and $10,000 is not taxed.
stack max=400000 Kodiak Partners receives $400,000
- gray 350000 $350,000 ;; Reinvested
- green 50000 $50,000 ;; Taxed
stack max=400000 Morgan receives $280,000
- gray 170000 $170,000 ;; Reinvested
- green 100000 $100,000 ;; Taxed, the whole gain
- (hatch) 10000 $10,000 ;; Not taxed
```

<MultipleChoice id="MCQ-TCP-00657">

A flood destroys a warehouse that Panda Industries used in its business (adjusted basis \$240,000). In 2026, Panda receives \$400,000 of insurance proceeds. In 2027, it buys a replacement warehouse for \$210,000 and uses the rest of the proceeds to pay down a bank loan. Panda elects to defer the gain under the involuntary conversion rules. What are Panda's recognized gain and its basis in the replacement warehouse, respectively?

- \$0; \$50,000
  > This defers the whole gain because the \$210,000 reinvested exceeds the \$160,000 gain, the rule for a qualified opportunity fund. Under §1033, gain is recognized to the extent the proceeds are not reinvested.
- \$160,000; \$50,000
  > This recognizes the right gain but still subtracts it from the warehouse's cost. Only deferred gain reduces basis, and none is deferred here.
- [o] \$160,000; \$210,000
  > The \$190,000 of proceeds not reinvested exceeds the \$160,000 realized gain, so all of the gain is recognized, and the warehouse's basis is its cost.
- \$190,000; \$210,000
  > This recognizes all of the proceeds not reinvested. Recognized gain can never exceed the \$160,000 realized gain.

Panda's realized gain is \$400,000 - \$240,000 = \$160,000. It reinvested only \$210,000, leaving \$190,000 of proceeds not reinvested, and the recognized gain is the lesser of the realized gain or the proceeds not reinvested: \$160,000. No gain is deferred, so the replacement warehouse's basis is its \$210,000 cost.

```drawing
id: FIG-TCP-00268
# Spending less than the old basis defers nothing
text: A timeline. $210,000: Spent on the new one. $240,000: Old warehouse's basis. $400,000: Insurance. A period: $160,000 gain: all taxed.
timeline 180..420
- 210 w=420 $210,000 ;; Spent on the new one
- 240 ^ w=420 $240,000 ;; Old warehouse's basis
- 400 w=420 $400,000 ;; Insurance
- span green 240..400 $160,000 gain: all taxed
```

</MultipleChoice>

### Example 8: Direct Conversion {/* #example-8-direct-conversion */}

> **Example:** The city condemns Bear Co.'s commercial building (adjusted basis \$450,000) and gives Bear Co. a replacement building worth \$600,000 instead of cash. No gain is recognized, and the replacement building's basis is \$450,000, carried over from the old building. Because Bear Co. never received cash, there was nothing to cash out.

### Timing of the Replacement and the Election {/* #timing-of-the-replacement-and-the-election */}

<Picture name="burned" />

The replacement period has a start as well as an end. It begins on the date the property is destroyed, stolen, or condemned, or on the earlier date when a condemnation was first threatened. Property bought before then does not qualify, even if it is just like the property lost. The period ends 2 years (3 for condemned business or investment real property) after the close of the **first tax year in which any part of the gain is realized**, which is the year the owner receives proceeds exceeding the property's adjusted basis. That can be a year later than the casualty. If a fire destroys Polar Inc.'s factory in December 2026 and the insurer pays in March 2027, Polar's gain is realized in 2027, and its replacement period ends December 31, 2029.

The election to defer is made on the return for the year the gain is realized, often before the owner has bought anything. If the owner then fails to replace the property within the period, or replaces it at a cost below the proceeds, the gain that should have been recognized is taxed in the year it was realized, not in the year the plan fell through, so the owner files an amended return for that year.

> **Example:** Kodiak Partners realizes a \$90,000 gain in 2026 when its building is condemned for \$400,000, and it elects §1033 on its 2026 return. In 2027, it buys replacement property for \$370,000. It amends its 2026 return to report \$30,000 of gain.

```drawing
id: FIG-TCP-00129
# The two years follow the payment, not the fire
text: Polar Inc.'s replacement period. A fire destroys the factory in December 2026. The insurer pays in March 2027, and the gain is realized then. The two years run from the end of 2027, so the period ends on December 31, 2029.
timeline pad=0 0..4
- year gray 0..1 2026
- year gray 1..2 2027
- year gray 2..3 2028
- year gray 3..4 2029
- span green row=1 2..4 Two more years
- 0.95 w=300 The fire ;; December 2026
- 1.4 ^ w=360 The insurer pays ;; March 2027
- 4 w=420 The last day ;; December 31, 2029
```

<MultipleChoice id="MCQ-TCP-00658">

On November 20, 2026, a fire destroys the business warehouse of Bear Co., a calendar-year corporation. On February 5, 2027, its insurer pays more than the warehouse's adjusted basis. What is the last day on which Bear can buy a replacement and elect to defer all of the gain as an involuntary conversion?

- November 20, 2028
  > This counts 2 years from the fire. The period runs from the close of the tax year in which the gain is realized, not from the date of the casualty.
- December 31, 2028
  > This counts from the close of 2026, the year of the fire. Bear realized no gain until 2027, when it received proceeds exceeding its basis.
- February 5, 2029
  > This counts 2 years from the day the proceeds arrived. The period ends 2 years after the close of the tax year in which the gain is realized.
- [o] December 31, 2029
  > Bear's gain is first realized in 2027, when the insurance payment exceeds its basis, and the 2-year period ends at the close of 2029.

The replacement period for property destroyed by fire ends 2 years after the close of the first tax year in which any part of the gain is realized. Bear realized its gain in 2027, when it received proceeds exceeding the warehouse's adjusted basis, not in 2026, when the fire occurred. Two years after the close of 2027 is December 31, 2029. The period began on November 20, 2026, the date of the fire.

```drawing
id: FIG-TCP-00269
# The clock waits for the year of the payment
text: A timeline. November 20, 2026: The fire. February 5, 2027: The insurer pays. December 31, 2027: Year of the gain ends. December 31, 2029: The last day. A period: Bear may buy. A period: 2 more years.
timeline 0..4
- 0.88 w=420 November 20, 2026 ;; The fire
- 1.1 ^ w=420 February 5, 2027 ;; The insurer pays
- 2 w=420 December 31, 2027 ;; Year of the gain ends
- 4 w=420 __December 31, 2029__ ;; The last day
- span gray 0.88..2 Bear may buy
- span green 2..4 2 more years
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00659">

A flood destroys a warehouse that Grizzly Inc., a calendar-year corporation, used in its business (adjusted basis \$200,000). Grizzly receives \$500,000 of insurance proceeds in 2026 and, planning to build a replacement costing at least \$500,000, elects on its timely filed 2026 return to defer the gain under the involuntary conversion rules. In 2028, Grizzly buys a replacement warehouse for \$440,000. How should Grizzly report the gain?

- No gain, because its 2026 election stands
  > An election does not protect proceeds that are never reinvested. Gain is recognized to the extent the proceeds exceed the replacement's cost.
- [o] \$60,000 of gain on an amended 2026 return
  > The \$60,000 of proceeds not reinvested is taxed in 2026, the year the gain was realized, so Grizzly amends that return.
- \$60,000 of gain on its 2028 return
  > This taxes the shortfall in the year of the purchase. The gain belongs to the year it was realized, 2026.
- \$300,000 of gain on an amended 2026 return
  > This treats the whole election as failed. Grizzly replaced the warehouse within the period, so only the part of the proceeds not reinvested is taxed.

Grizzly's realized gain is \$500,000 - \$200,000 = \$300,000, all realized in 2026. Its replacement period ends December 31, 2028, so the 2028 purchase qualifies, but it cost \$60,000 less than the proceeds. Grizzly recognizes the lesser of \$60,000 or \$300,000. Because the gain was realized in 2026 and the election was made on that year's return, Grizzly reports the \$60,000 on an amended 2026 return. It defers \$240,000, so the new warehouse's basis is \$440,000 - \$240,000 = \$200,000.

```drawing
id: FIG-TCP-00270
# The shortfall goes back to the year of the gain
text: Three years. In 2026, Grizzly receives $500,000 of insurance and elects to defer its gain. In 2028, it buys a new warehouse for $440,000, which is $60,000 short. The $60,000 is taxed in 2026.
timeline pad=0 0..3
- year green 0..1 2026: taxed on $60,000
- year gray 1..2 2027
- year gray 2..3 2028
- 0.85 w=420 Insurance: $500,000 ;; Grizzly elects to defer
- 2.3 w=420 New warehouse: $440,000 ;; $60,000 short
```

</MultipleChoice>

### Replacement Property from a Related Party {/* #replacement-property-from-a-related-party */}

<Picture name="tempted-to-buy-from-cousin" />

An owner with a large deferred gain might be tempted to buy its replacement from a related company or relative. The family as a whole would then have converted the related party's property into cash while the owner kept its gain deferred. Section 1033(i) shuts this off for the taxpayers most able to arrange it. Deferral is denied when the replacement property is bought from a related person (as defined in §267(b) or §707(b)(1)) by:

- a C corporation,
- a partnership in which C corporations own more than 50% of the capital or profits interests, or
- any other taxpayer, including an individual, whose realized gains from involuntary conversions for the year total more than \$100,000.

There is one exception: the rule does not apply to the extent the related person itself bought the property from an unrelated person during the replacement period. In that case, new property really has entered the family.

> **Example:** Grizzly Inc. realizes a \$400,000 gain when a fire destroys its plant, and it buys a replacement plant from Polar Inc., its 80%-owned subsidiary, which has owned it for years. Grizzly, a C corporation, cannot defer its gain. Riley, an individual with a \$60,000 gain from a fire at her rental duplex, can buy a replacement duplex from her brother and still defer, because her gains do not exceed \$100,000.

<MultipleChoice id="MCQ-TCP-00660">

Four taxpayers each had property destroyed by fire in 2026 and had no other involuntary conversions that year. Each elects to defer its gain under the involuntary conversion rules and, within the replacement period, buys qualifying replacement property from a related person who has owned it for many years. Which of the following can defer its gain?

- [o] Drew, an individual with a realized gain of \$80,000
  > An individual whose realized gains from involuntary conversions total \$100,000 or less may buy replacement property from a related person.
- Bear Co., a C corporation with a realized gain of \$40,000
  > A C corporation cannot buy its replacement from a related person, however small its gain.
- Casey, an individual with a realized gain of \$150,000
  > An individual may buy from a related person only if the year's realized gains from involuntary conversions are \$100,000 or less.
- Kodiak Partners, owned 70% by C corporations, with a realized gain of \$50,000
  > A partnership more than 50% owned by C corporations is treated like a C corporation and cannot buy from a related person.

Section 1033(i) denies deferral when replacement property is bought from a related person by a C corporation, by a partnership more than 50% owned by C corporations, or by any other taxpayer whose realized gains from involuntary conversions for the year exceed \$100,000. The exception for property the related person bought from an unrelated person during the replacement period does not help here, because each seller has owned its property for years. Only Drew, an individual with an \$80,000 gain, falls outside the rule.

```drawing
id: FIG-TCP-00271
# Who may not buy from a related person
text: Questions in order. Is it a C corporation? (Bear is). If yes: Cannot defer. Do C corporations own over half? (Of Kodiak, 70%). If yes: Cannot defer. Are the gains over $100,000? (Casey's are $150,000). If yes: Cannot defer. At the end: Drew can defer $80,000.
fork
- Is it a C corporation? ;; Bear is | Yes > Cannot defer
- Do C corporations own over half? ;; Of Kodiak, 70% | Yes > Cannot defer
- Are the gains over $100,000? ;; Casey's are $150,000 | Yes > Cannot defer
- (end) Drew can defer $80,000
```

</MultipleChoice>

---

## Qualified Opportunity Fund Deferral {/* #qualified-opportunity-fund-deferral */}

<Picture name="region" />

One more deferral provision works differently from the two above. A taxpayer who sells **any** property at a capital gain can defer that gain by investing an amount equal to the gain (not the whole proceeds) in a **qualified opportunity fund (QOF)**, which invests in designated low-income communities, generally within 180 days of the sale. The replacement does not need to be like-kind. OBBBA made the program permanent, with new zone designations every 10 years, and changed the deferral rules:

| Rule | Gains Invested Before 2027 | Gains Invested After December 31, 2026 |
|---|---|---|
| **When deferred gain is taxed** | The earlier of a sale of the QOF investment or **December 31, 2026** | The earlier of a sale or **5 years** after the investment |
| **Basis increase** | 10% of the deferred gain after 5 years (15% after 7), counting only time held before December 31, 2026 | 10% of the deferred gain after 5 years (30% for a qualified rural opportunity fund) |
| **Holding for 10 years** | Appreciation on the QOF investment is tax-free | Same |

For example, if Morgan invests a \$100,000 gain in a QOF in 2027 and holds the investment for five years, Morgan reports the deferred gain in 2032, reduced by the 10% basis increase, so \$90,000 is taxed. Under the AICPA's six-month rule, the new deferral rules for gains invested after December 31, 2026 should not be eligible for testing before July 1, 2027.

```drawing
id: FIG-TCP-00130
# Morgan's gain is taxed five years later
text: Morgan's $100,000 gain in a qualified opportunity fund. In 2027, Morgan invests the gain. In 2032, five years later, $90,000 of it is taxed, after a 10% increase in basis. After 10 years, the growth of the investment is tax-free.
cards h=230
- ![coin-sprout] 2027 ;; Invests the $100,000 gain
- ![five-rings-of-a-tree] 2032 ;; Pays tax on __$90,000__
- ![tree] After 10 years ;; The growth is tax-free
```

<MultipleChoice id="MCQ-TCP-00661">

In March 2027, Riley sells for \$500,000 shares of Grizzly Inc. stock that she has held for three years. Her basis in the shares is \$300,000. Within 180 days of the sale, she invests \$150,000 in a qualified opportunity fund and elects to defer gain. What amount of gain from the stock sale does Riley recognize in 2027?

- \$0
  > This defers the whole gain because Riley invested part of it. Only the amount invested in the fund, up to the gain, is deferred.
- \$35,000
  > This also subtracts a 10% basis increase on the \$150,000 deferred gain. That increase comes only after the investment is held 5 years, and it reduces the deferred gain taxed later, not the gain taxed now.
- [o] \$50,000
  > Riley defers the \$150,000 she invested in the fund, and the other \$50,000 of her \$200,000 gain is recognized in 2027.
- \$200,000
  > This applies the §1033 rule, which compares the reinvestment with the whole proceeds. A QOF deferral needs only an amount equal to the gain, and Riley invested \$150,000 of it.

Riley's gain is \$500,000 - \$300,000 = \$200,000. A taxpayer defers a capital gain by investing an amount equal to the gain, not the whole proceeds, in a QOF within 180 days, so Riley defers \$150,000 and recognizes the other \$50,000 as long-term capital gain in 2027. Under the rules for gains invested after 2026, the deferred \$150,000 is taxed at the earlier of a sale of the QOF investment or 5 years after the investment. If Riley holds it 5 years, her basis increases by 10% of the deferred gain, so \$135,000 is taxed in 2032.

</MultipleChoice>

---

## Determining Taxable versus Nontaxable Transactions {/* #determining-taxable-versus-nontaxable-transactions */}

### A Framework for Reviewing Transactions {/* #a-framework-for-reviewing-transactions */}

<Picture name="three-gates" />

When you review a disposition, ask three questions in order, and stop at the first yes:

1. **Was the property involuntarily converted** (casualty, theft, condemnation, or sale under threat of condemnation)? If so, gain is deferred to the extent the proceeds were reinvested in qualifying property within the replacement period and the owner elected §1033. Otherwise, it is taxable.
2. **If not, was business or investment real property exchanged for other like-kind real property**, directly or through a qualified intermediary within the 45-day and 180-day deadlines? If so, gain is recognized only to the extent of net boot received.
3. **If not, did the client transfer the property to a corporation for its stock**, and do the client and anyone else who transferred property in the same plan own at least 80% of the corporation right afterward? If so, §351 applies, and gain is recognized only to the extent of boot received. The [Formation](../entity-tax-planning/formation-and-liquidation.md#c-corporation-351) section covers the test. Property contributed to a partnership for an interest in it is generally not taxed either.
4. **If none of these applies**, the disposition is a taxable sale, unless the client reinvested a capital gain in a qualified opportunity fund.

```drawing
id: FIG-TCP-00131
# When every answer is no, the gain is taxed
text: Three questions in order. Was the property involuntarily converted? If yes, Section 1033 can defer the gain on what is reinvested. If no, was it real property exchanged for like-kind real property? If yes, Section 1031 defers all of the gain but the net boot. If no, did it go to a corporation that the client controls, for stock? If yes, Section 351 defers all of the gain but the boot. If no, it is a taxable sale.
fork
- Was it involuntarily converted? | Yes > Section 1033 defers what is reinvested
- Was real property exchanged for like-kind real property? | Yes > Section 1031 defers all but the net boot
- Did it go to a controlled corporation for stock? | Yes > Section 351 defers all but the boot
- (end) A taxable sale
```

A sale of the client's **principal residence** is the other common case of untaxed gain: the §121 exclusion, covered in REG's [Gains and Losses](../../reg/property-transactions/gains-and-losses.md) chapter, shelters up to \$250,000 of gain (\$500,000 on a joint return). It interacts with this chapter's rules in two ways. A home that is destroyed or condemned is treated as sold, so §121 applies first, and for §1033 the proceeds are reduced by the excluded gain; only the rest must be reinvested to defer the remaining gain. And a home acquired in a §1031 exchange, such as a rental the client later moves into, qualifies for the exclusion only if it is sold more than 5 years after the exchange. Even then, as for any rental converted to a home, gain allocated to periods of nonqualified use is not excluded. Nonqualified use is time after 2008 when the home was not the principal residence of the client or the client's spouse, such as the years it was rented out before the client moved in. That share of the gain is the nonqualified time divided by the whole time the client owned the home. Time after the client moves out, within the 5 years before the sale, does not count as nonqualified use.

<MultipleChoice id="MCQ-TCP-00662">

Casey, who is single, had owned and lived in her home as her principal residence for six years when a fire destroyed it in 2026. Her adjusted basis in the home was \$200,000, and her insurer paid \$650,000. In 2027, she buys a replacement home for \$380,000 and elects to defer, under the involuntary conversion rules, any gain that is not excluded. What amount of gain must Casey recognize?

- [o] \$20,000
  > The \$250,000 exclusion applies first, leaving \$200,000 of gain. For §1033, the \$650,000 of proceeds is reduced by the \$250,000 excluded, and Casey reinvested all but \$20,000 of the remaining \$400,000.
- \$180,000
  > This is the gain Casey defers, not the gain she recognizes. Of the \$200,000 left after the exclusion, \$180,000 reduces the new home's basis.
- \$200,000
  > This compares the reinvestment with the full \$650,000 of proceeds, so all of the gain left after the exclusion is taxed. The proceeds are reduced by the excluded gain before the comparison.
- \$270,000
  > This applies §1033 without the §121 exclusion. A destroyed principal residence is treated as sold, so up to \$250,000 of the gain is excluded first.

Casey's realized gain is \$650,000 - \$200,000 = \$450,000. A destroyed principal residence is treated as sold, so §121 excludes \$250,000, leaving \$200,000. For §1033, the amount realized is reduced by the excluded gain: \$650,000 - \$250,000 = \$400,000. Casey reinvested \$380,000, so she recognizes the \$20,000 she did not reinvest and defers \$180,000. Her basis in the new home is \$380,000 - \$180,000 = \$200,000.

```drawing
id: FIG-TCP-00273
# The exclusion comes first, then the new home
text: A running total: Insurance, $650,000; excluded gain, minus $250,000; new home, minus $380,000; taxed, $20,000.
bridge h=360 $
- (start) Insurance | 650000
- Excluded // gain | -250000
- New home | -380000
- (total) Taxed | 20000
[phone]
table | Amount
- Insurance | $650,000
- Excluded gain | (250,000)
- New home | (380,000)
- (total) Taxed | $20,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00663">

In 2023, Jordan exchanged a rental condominium for a rental house in a valid like-kind exchange, rented it out until 2024, and has used it as a principal residence since. If Jordan sells the house at a gain, which of the following is a condition for claiming the exclusion of gain on the sale of a principal residence?

- Jordan must reinvest the proceeds in another home within 2 years
  > This confuses §121 with §1033, which defers gain only when proceeds are reinvested. The §121 exclusion requires no reinvestment.
- Jordan must first report the gain deferred in the 2023 exchange
  > The gain deferred in the exchange stays in the house's carryover basis; nothing requires it to be reported first. It is part of the gain on the sale.
- Jordan must have lived in the house for at least 5 years
  > This confuses the 5-year rule for exchanged homes with the use test, which requires only 2 years of ownership and use in the 5 years before the sale.
- [o] The sale must occur more than 5 years after the 2023 exchange
  > A home acquired in a §1031 exchange qualifies for the exclusion only if it is sold more than 5 years after the exchange.

The §121 exclusion requires that the taxpayer owned and used the home as a principal residence for 2 of the 5 years before the sale. A home acquired in a §1031 exchange must also be held more than 5 years after the exchange, which keeps a taxpayer from deferring gain on a rental in an exchange and then excluding it by moving in. Jordan will meet the use test in 2026, but a sale qualifies only once more than 5 years have passed since the 2023 exchange, sometime in 2028. Until then, the whole gain on a sale is taxable. Even after that, the share of the gain allocated to the time Jordan rented the house out is gain from nonqualified use, which the exclusion does not cover.

```drawing
id: FIG-TCP-00274
# Two years as a home are not enough after an exchange
text: A timeline. 2023: The exchange. 2024: Jordan moves in. 2026: 2 years as the home. 2028: 5 years are up. A period: Sold in this time: fully taxable.
timeline 0..5.4
- 0 w=420 2023 ;; The exchange
- 1 w=420 2024 ;; Jordan moves in
- 3 w=420 2026 ;; 2 years as the home
- 5 w=420 __2028__ ;; 5 years are up
- span gray 0..5 Sold in this time: fully taxable
```

</MultipleChoice>

### Documentation to Review {/* #documentation-to-review */}

| Document or Fact | What It Shows |
|---|---|
| **Exchange agreement and QI agreement** | A qualified intermediary was used and the taxpayer never had access to the cash |
| **45-day identification notice** | The replacement property was identified on time |
| **Closing statements** | Amounts paid, boot received, and liabilities assumed or relieved |
| **Deeds** | Real property was actually transferred and received |
| **Insurance claim or condemnation award** | The conversion event and the proceeds |
| **Replacement purchase agreement** | Cost and date of the replacement, to test the replacement period |
| **Appraisals** | FMV of the properties, especially in related party exchanges |
| **Use and holding records**, such as leases and prior returns | The property was held for business or investment, not personal use or inventory |
| **Stock records** | Who controls the corporation right after a transfer of property for stock |
| **Letter or notice from the government** | The condemnation threat was real, and it came before the sale |

<MultipleChoice id="MCQ-TCP-00664">

Kodiak Partners reported a deferred like-kind exchange of a warehouse for an office building, using a qualified intermediary. Which of the following findings from the review of the exchange documents means that the exchange fails to qualify as a like-kind exchange?

- The office building was identified in writing on day 44
  > Written identification within 45 days after the transfer is timely.
- The office building cost more than the warehouse sold for
  > Buying up is allowed. The extra cash Kodiak paid is boot given, which adds to basis and triggers no gain.
- The office building is in another state from the warehouse
  > Any U.S. real property held for business or investment is like kind to any other; only foreign real property is excluded.
- [o] The sale proceeds went to Kodiak's own bank account
  > Actual or constructive receipt of the proceeds makes the transaction a taxable sale, whatever Kodiak later does with the cash.

In a deferred exchange, the qualified intermediary must hold the proceeds so that the taxpayer never has actual or constructive receipt of them. Proceeds paid into the taxpayer's own account have been received, so the transfer of the warehouse is a taxable sale, even if Kodiak uses the money to buy the office building. Timely written identification, buying a more expensive property, and exchanging real property in two states are all consistent with §1031. The QI agreement and the closing statements show where the money went.

</MultipleChoice>

### Comparing the Three Outcomes {/* #comparing-the-three-outcomes */}

| Feature | Taxable Sale | §1031 Like-Kind Exchange | §1033 Involuntary Conversion |
|---|---|---|---|
| **Trigger** | Voluntary sale | Exchange of like-kind real property | Casualty, theft, or condemnation |
| **Gain recognized** | All of it | To the extent of net boot received | To the extent proceeds are not reinvested |
| **Loss recognized** | Yes (subject to the usual limits) | **No**; deferred | §1033 does not apply to losses; business losses are deductible, and personal casualty losses only in limited cases |
| **Election required?** | No | No; mandatory if requirements are met | **Yes**, for proceeds received |
| **Replacement property** | Not applicable | Like-kind real property | Similar or related in service or use (like-kind for condemned real property) |
| **Time limits** | Not applicable | 45 days to identify, 180 days to receive | 2 years (3 for condemned real property, 4 for a disaster-area residence) |
| **Basis of new property** | Cost | Old basis - boot received + boot given + gain recognized | Cost - deferred gain |
| **Holding period** | Starts new | **Tacks** | **Tacks** when gain is deferred |

<Picture name="flooded-home" />

Personal casualty losses are deductible only for losses from federally declared disasters (and, starting in 2026, state-declared disasters), generally after a \$100 floor and 10% of AGI. REG's [Adjustments and Deductions](../../reg/taxation-of-individuals/adjustments-and-deductions.md#casualty-and-theft-losses) chapter covers the details, including the more generous rules for qualified disaster losses.

:::danger

A common trap: §1031 **defers losses**. If a question presents a like-kind exchange of property worth less than its basis, the answer is **no loss recognized**, and the unrecognized loss increases the basis of the new property. A taxpayer who wants the loss should sell the property for cash and buy the replacement separately.

:::

<MultipleChoice id="MCQ-TCP-00665">

Bear Co. owns land held for investment with an adjusted basis of \$500,000 and an FMV of \$380,000. Bear wants to acquire another parcel of investment land, worth \$380,000, and to recognize in 2027 the loss on the land it owns. Which of the following approaches lets Bear recognize the loss?

- [o] Sell the land for cash to an unrelated buyer, then buy the other land
  > A sale for cash, with the new land bought in a separate transaction, is a taxable sale, so the \$120,000 loss is recognized.
- Exchange the land directly with the owner of the other parcel
  > This is a like-kind exchange, and §1031 is mandatory when its requirements are met, so the loss is deferred into the new land's basis.
- Transfer the land to a qualified intermediary, which buys the other land
  > A deferred exchange through a qualified intermediary is still a §1031 exchange, so the loss is deferred.
- Sell the land for cash to Bear's sole shareholder, then buy the other land
  > A loss on a sale to a shareholder who owns more than 50% of the corporation is disallowed under §267, so this sale does not work either.

Section 1031 is not elective. When real property held for investment is exchanged for other such property, directly or through a qualified intermediary, a realized loss is deferred in full and added to the basis of the new property. To recognize its \$120,000 loss, Bear must sell the land in a taxable sale and buy the replacement separately. The buyer must not be a related party: §267 disallows a loss on a sale to a shareholder who owns more than 50% of the seller's stock.

```drawing
id: FIG-TCP-00275
# Only a sale lets Bear deduct the loss
text: A table. Basis of the old land, Exchange: $500,000; Sell, then buy: $500,000. Value, Exchange: 380,000; Sell, then buy: 380,000. Loss deducted in 2027, Exchange: 0; Sell, then buy: 120,000. New land's basis, Exchange: $500,000; Sell, then buy: $380,000.
table | Exchange | Sell, then buy
- Basis of the old land | $500,000 | $500,000
- Value | 380,000 | 380,000
- Loss deducted in 2027 | 0 | __120,000__
- (total) New land's basis | $500,000 | $380,000
```

</MultipleChoice>

### Example 9: Sale Under Threat of Condemnation {/* #example-9-sale-under-threat-of-condemnation */}

> **Example:** Honey Entertainment receives a letter from the county saying it intends to take Honey's parking lot (adjusted basis \$120,000) for a public park. Honey sells the lot to the county for \$200,000 and spends \$185,000 on a replacement parking lot within 2 years.

A sale under **threat of condemnation** is treated as a condemnation, so §1033 applies. Because the property is business real property, the replacement period is 3 years and the like-kind standard applies.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$200,000 - \$120,000 | **\$80,000** |
| Proceeds not reinvested | \$200,000 - \$185,000 | \$15,000 |
| **Recognized gain** | min(\$80,000, \$15,000) | **\$15,000** |
| **Deferred gain** | \$80,000 - \$15,000 | **\$65,000** |
| **Basis of replacement lot** | \$185,000 - \$65,000 | **\$120,000** |

The threat must be real: the owner must have been notified or have reasonable grounds to believe condemnation is imminent. A rumor is not enough.

<MultipleChoice id="MCQ-TCP-00666">

Kodiak Partners receives written notice that the state will condemn its warehouse (adjusted basis \$260,000) to widen a highway. Before the condemnation, Kodiak sells the warehouse to the state for \$500,000. Eighteen months later, it buys a replacement warehouse for \$440,000 and elects to defer the gain under the involuntary conversion rules. What are Kodiak's recognized gain and its basis in the replacement warehouse, respectively?

- \$0; \$200,000
  > This defers the whole \$240,000 gain. Gain is recognized to the extent the \$500,000 of proceeds exceeds the \$440,000 reinvested.
- [o] \$60,000; \$260,000
  > The \$60,000 not reinvested is recognized, and the \$180,000 deferred gain reduces the warehouse's \$440,000 cost to \$260,000.
- \$60,000; \$440,000
  > This recognizes the right gain but gives the warehouse a cost basis. The \$180,000 deferred gain reduces the replacement's basis.
- \$240,000; \$440,000
  > This treats the sale as a voluntary, taxable sale. A sale under threat of condemnation is treated as a condemnation, so §1033 applies.

A sale to the government after written notice of a coming condemnation is treated as an involuntary conversion. The realized gain is \$500,000 - \$260,000 = \$240,000, and Kodiak recognizes the lesser of that gain or the \$60,000 of proceeds it did not reinvest. The other \$180,000 is deferred, so the replacement's basis is \$440,000 - \$180,000 = \$260,000. Eighteen months is well within the 3-year period for condemned business real property, and a warehouse replacing a warehouse meets either replacement standard.

```drawing
id: FIG-TCP-00276
# What was not reinvested is taxed, and the rest waits
text: Bars to compare. The state pays $500,000: $440,000 (reinvested) and $60,000 (taxed). The new warehouse cost $440,000: $260,000 (its basis) and $180,000 (deferred gain).
stack max=500000 The state pays $500,000
- gray 440000 $440,000 ;; Reinvested
- green 60000 $60,000 ;; Taxed
stack max=500000 The new warehouse cost $440,000
- dark 260000 $260,000 ;; Its basis
- (hatch) 180000 $180,000 ;; Deferred gain
```

</MultipleChoice>

### Example 10: A Transaction That Does Not Qualify {/* #example-10-a-transaction-that-does-not-qualify */}

> **Example:** Reese owns investment land (adjusted basis \$90,000, FMV \$160,000). Reese sells it to an unrelated buyer for \$160,000 cash and three months later uses the cash to buy other investment land for \$160,000.

<Picture name="forest-lot" />

This is a **taxable sale**. It is not a §1031 exchange, because Reese received the cash and no qualified intermediary was involved; a sale followed by a separate purchase is not an exchange. It is not a §1033 conversion, because the sale was voluntary. Reese recognizes the full \$70,000 gain, and the new land's basis is its \$160,000 cost.

The timing of the second purchase does not matter, even if it comes the next day. To defer the gain, Reese needed an exchange agreement with a qualified intermediary before the sale closed, so that the buyer's cash went to the intermediary. Once Reese has the cash, it is too late.

### Example 11: A Building Transferred to the Client's Own Corporation {/* #example-11-a-building-transferred-to-the-clients-own-corporation */}

> **Example:** Boyd starts a corporation and transfers a building to it (adjusted basis \$320,000, FMV \$500,000). He receives all of its stock, worth \$460,000, and \$40,000 of cash. The draft return treats the transfer as a sale to the corporation and taxes the whole gain.

<Picture name="shares" />

The building was not converted, and Boyd did not receive real estate for it, so neither §1033 nor §1031 applies. But he transferred property to a corporation for its stock, and he owns 100% of it right afterward. The draft stopped before the third question: **§351** defers all of the gain except the boot.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$460,000 + \$40,000 - \$320,000 | **\$180,000** |
| **Recognized gain** | min(\$40,000, \$180,000) | **\$40,000** |
| **Deferred gain** | \$180,000 - \$40,000 | **\$140,000** |
| **Boyd's basis in the stock** | \$320,000 - \$40,000 + \$40,000 | **\$320,000** |
| **Corporation's basis in the building** | \$320,000 + \$40,000 | **\$360,000** |

The deferred gain now waits in two places. Boyd's stock is worth \$460,000 and has a basis of \$320,000, and the corporation's building is worth \$500,000 and has a basis of \$360,000. Each is \$140,000 apart.

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **§1031: Qualifying property** | Real property held for business or investment only; personal property and digital assets do not qualify |
| **§1031: Recognized gain** | Lesser of net boot received or realized gain; losses are never recognized |
| **§1031: Basis of new property** | Old basis - boot received + boot given + gain recognized (equals FMV - deferred gain) |
| **§1031: Holding period** | Tacks from the relinquished property |
| **§1031: Deferred exchanges** | Identify within **45 days**; receive within **180 days** or by the return due date, if earlier; use a qualified intermediary |
| **§1031: Identification** | In a signed writing, up to 3 properties of any value, or any number worth no more than 200% of the property transferred; a list that breaks both rules counts as no list |
| **§1031: Related parties** | Both must hold the property received for **2 years**, or the deferred gain is triggered |
| **§1033: Events** | Casualty, theft, condemnation, or threat of condemnation |
| **§1033: Election** | Elective for proceeds received; automatic for direct conversions |
| **§1033: Recognized gain** | Lesser of realized gain or proceeds not reinvested |
| **§1033: Basis** | Cost of replacement property - deferred gain |
| **§1033: Replacement** | Similar use within 2 years; like-kind within 3 years for condemned business or investment real property |
| **Opportunity funds** | Invest a capital gain in a QOF to defer it; pre-2027 deferrals ended December 31, 2026; new 5-year rules for gains invested after 2026 |
| **Taxable versus nontaxable** | Voluntary cash sales are taxable; exchanges and reinvested conversions defer gain |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00667">

Bear Co. exchanges a warehouse it uses in its business (adjusted basis \$300,000, FMV \$500,000) for Grizzly Inc.'s 35-year lease on a retail building (FMV \$450,000), which Bear will use in its business, plus a delivery van (FMV \$50,000). What amount of gain does Bear recognize?

- \$0
  > This treats the van as part of the like-kind property received. Only real property qualifies under §1031, so the van is boot.
- [o] \$50,000
  > A real property leasehold with 30 or more years remaining is like kind to a warehouse, so only the van, which is boot, triggers gain.
- \$150,000
  > This is the gain Bear defers, not the gain it recognizes. Gain is recognized only to the extent of the \$50,000 of boot.
- \$200,000
  > This treats the lease as property that is not like kind to a building Bear owns. A real property leasehold with 30 or more years to run qualifies.

Bear's realized gain is \$450,000 + \$50,000 - \$300,000 = \$200,000. A lease of real property with at least 30 years remaining is treated as real property, so the warehouse-for-lease exchange qualifies. The van is personal property and is boot, so Bear recognizes the lesser of \$50,000 or \$200,000. The van takes a basis equal to its \$50,000 FMV, and the lease takes \$300,000 - \$50,000 + \$0 + \$50,000 = \$300,000, its \$450,000 FMV less the \$150,000 deferred gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00668">

On February 1, 2026, in a like-kind exchange, Morgan exchanges investment land she bought in 2019 for an apartment building, which she holds for rent, and a pickup truck. On October 1, 2026, she sells the truck at a gain. When did Morgan's holding periods for the building and for the truck begin, respectively?

- In 2019; in 2019
  > This tacks the land's holding period onto the truck too. The truck is boot, not like-kind property, and boot property received starts a new holding period.
- [o] In 2019; on February 1, 2026
  > The building is like-kind property, so the holding period of the land Morgan bought in 2019 tacks on. The truck is boot and starts a new holding period on the day of the exchange.
- On February 1, 2026; in 2019
  > This reverses the rules. The like-kind building takes the land's holding period, and the truck, which is boot, starts its own on the day of the exchange.
- On February 1, 2026; on February 1, 2026
  > This starts a new holding period for both properties, as in a purchase. The like-kind building's holding period includes the time Morgan held the land.

The holding period of the relinquished property tacks onto the like-kind property received, so Morgan is treated as having held the building since 2019, and has already held it more than one year. Boot property received takes a basis equal to its FMV and starts a new holding period, so when Morgan sells the truck on October 1, 2026, she has held it only since February 1, 2026, or 8 months, not more than one year.

```drawing
id: FIG-TCP-00278
# The building keeps the land's date, but the truck does not
text: Two holding periods. Morgan buys the land in 2019 and exchanges it on February 1, 2026. The building counts as held since 2019. The truck is held only from February 1, 2026, to its sale on October 1, 2026: 8 months.
timeline 0..10
- 0 w=420 2019 ;; Morgan buys the land
- 6 w=420 __February 1, 2026__ ;; The exchange
- 10 w=420 October 1, 2026 ;; Truck sold
- span gray row=1 0..10 Building: held since 2019
- span green row=2 6..10 Truck: 8 months
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00669">

Kodiak Corp. exchanges an office building (adjusted basis \$200,000, FMV \$500,000), subject to a \$100,000 mortgage, for Panda Industries' warehouse (FMV \$700,000), subject to a \$250,000 mortgage. Each company assumes the other's mortgage, and Kodiak also pays Panda \$50,000 of cash. Both properties are held for use in a business. What is Kodiak's basis in the warehouse?

- \$250,000
  > This adds the cash paid to the old basis but ignores both mortgages. Liability relief is boot received, and the mortgage Kodiak assumes is boot given.
- \$350,000
  > This accounts for both mortgages but leaves out the \$50,000 of cash Kodiak paid, which is boot given and adds to basis.
- [o] \$400,000
  > Kodiak has no net boot received, so it recognizes no gain, and its basis is \$200,000 - \$100,000 + \$250,000 + \$50,000.
- \$500,000
  > This adds the mortgage assumed and the cash paid but does not subtract the \$100,000 of liability relief, which is boot received.

Kodiak's amount realized is \$700,000 + \$100,000 - \$250,000 - \$50,000 = \$500,000, so its realized gain is \$500,000 - \$200,000 = \$300,000. It was relieved of \$100,000 of debt but assumed \$250,000 and paid \$50,000, so it has no net boot received and recognizes no gain. Its basis is \$200,000 - \$100,000 + \$250,000 + \$50,000 + \$0 = \$400,000, which is the warehouse's \$700,000 FMV less the \$300,000 deferred gain.

```drawing
id: FIG-TCP-00279
# Debt taken on and cash paid build the new basis
text: A running total: Old building's basis, $200,000; mortgage given up, minus $100,000; mortgage taken on, plus $250,000; cash paid, plus $50,000; basis in the warehouse, $400,000.
bridge h=360 $
- (start) Old building's // basis | 200000
- Mortgage // given up | -100000
- Mortgage // taken on | +250000
- Cash paid | +50000
- (total) Basis in the // warehouse | 400000
[phone]
table | Amount
- Old building's basis | $200,000
- Mortgage given up | (100,000)
- Mortgage taken on | 250,000
- Cash paid | 50,000
- (total) Basis in the warehouse | $400,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00670">

In March 2026, Casey exchanges a rental building (adjusted basis \$100,000, FMV \$300,000) for her father's investment land (adjusted basis \$180,000, FMV \$300,000) in a like-kind exchange. Her father holds the building for rent until a fire destroys it in 2027. That year, he receives \$320,000 of insurance proceeds, buys a replacement rental building for \$290,000, and elects to defer the gain under the involuntary conversion rules. What gain do Casey and her father recognize because of the fire, respectively?

- \$0; \$0
  > This defers all of the father's gain by comparing the \$290,000 he reinvested with his \$140,000 gain. Gain is recognized to the extent the \$320,000 of proceeds exceeds the cost of the replacement.
- \$0; \$20,000
  > This measures the father's gain from the building's \$300,000 value at the exchange. He took the \$180,000 carryover basis of his land, so his realized gain is \$140,000.
- [o] \$0; \$30,000
  > An involuntary conversion is an exception to the related party rule, so Casey's gain stays deferred, and her father recognizes the \$30,000 he did not reinvest.
- \$200,000; \$30,000
  > This applies the 2-year related party rule without its exception. A disposition through an involuntary conversion does not end Casey's deferral.

Casey and her father are related, and he disposed of the building within 2 years of the exchange. But the related party rule has an exception for involuntary conversions, so Casey's \$200,000 gain stays deferred. Her father's basis in the building is the \$180,000 carryover basis of the land he gave up, so his realized gain is \$320,000 - \$180,000 = \$140,000. He recognizes the lesser of that gain or the \$30,000 of proceeds he did not reinvest and defers \$110,000, so his basis in the new building is \$290,000 - \$110,000 = \$180,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00671">

On May 1, 2026, Ursa Security transfers a commercial building (adjusted basis \$400,000) to a buyer for \$900,000, which a qualified intermediary holds. Ursa identifies a replacement building in writing on June 1, and on September 15 the QI buys it for Ursa for \$820,000. After the purchase, the QI pays the remaining \$80,000 to Ursa. What gain does Ursa recognize, and what is its basis in the replacement building, respectively?

- \$0; \$320,000
  > This treats the \$80,000 as a tax-free return of basis. Cash Ursa receives is boot, which triggers gain up to the realized gain.
- \$0; \$400,000
  > This leaves the cash out of the exchange because the QI paid it. Cash a QI passes on to the taxpayer is boot received.
- \$80,000; \$320,000
  > This subtracts the boot from basis but leaves out the gain it triggered. Gain recognized is added to basis.
- [o] \$80,000; \$400,000
  > The \$80,000 Ursa received is boot, so that much of the \$500,000 realized gain is recognized, and its basis is \$400,000 - \$80,000 + \$80,000.

Ursa's realized gain is \$820,000 + \$80,000 - \$400,000 = \$500,000. The QI used only \$820,000 of the proceeds for the replacement, and the \$80,000 it paid Ursa is cash boot, so Ursa recognizes the lesser of \$80,000 or \$500,000. Its basis in the replacement is \$400,000 - \$80,000 + \$0 + \$80,000 = \$400,000, which is the building's \$820,000 FMV less the \$420,000 deferred gain. Both deadlines were met: June 1 is within 45 days after May 1, and September 15 is within 180 days.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00672">

In 2026, a fire destroys a warehouse that Polar Inc. uses in its business (adjusted basis \$220,000), and Polar receives \$500,000 of insurance proceeds. In 2027, Polar buys a replacement warehouse for \$550,000. Polar chooses not to elect to defer the gain under the involuntary conversion rules. What gain does Polar recognize for 2026, and what is its basis in the new warehouse, respectively?

- \$0; \$220,000
  > This treats the event as a direct conversion, with automatic deferral and a carryover basis. Polar received cash, so deferral requires an election.
- \$0; \$270,000
  > This defers the gain as if the election were automatic. For proceeds received, §1033 applies only if the owner elects.
- \$280,000; \$270,000
  > This taxes the gain but still subtracts it from the new warehouse's cost. Only deferred gain reduces basis.
- [o] \$280,000; \$550,000
  > Without the election, the whole gain is taxed in 2026, and the new warehouse is a purchase with a basis equal to its cost.

Polar's realized gain is \$500,000 - \$220,000 = \$280,000. Unlike §1031, which applies whenever its requirements are met, §1033 deferral of gain on proceeds received is elective. Because Polar does not elect, it recognizes the whole \$280,000 in 2026, the year the gain is realized, even though it later reinvests more than the proceeds. The new warehouse is simply a purchase, with a \$550,000 cost basis and a new holding period.

```drawing
id: FIG-TCP-00282
# What the election would have changed
text: A table. Gain taxed in 2026, No election: $280,000; Election: $0. Gain deferred, No election: 0; Election: 280,000. Basis of the new warehouse, No election: $550,000; Election: $270,000.
table | No election | Election
- Gain taxed in 2026 | $280,000 | $0
- Gain deferred | 0 | 280,000
- (total) Basis of the new warehouse | __$550,000__ | $270,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00673">

In 2026, the state condemns a warehouse that Kodiak Corp. uses in its business (adjusted basis \$300,000) and pays Kodiak an \$800,000 award. In 2028, Kodiak buys vacant land to hold for investment for \$700,000 and elects to defer the gain under the involuntary conversion rules. What are Kodiak's recognized gain and its basis in the land, respectively?

- [o] \$100,000; \$300,000
  > Investment land is like kind to the condemned warehouse. The \$100,000 not reinvested is taxed, and the \$400,000 deferred gain reduces the land's \$700,000 cost.
- \$100,000; \$400,000
  > This subtracts the \$400,000 deferred gain from the \$800,000 award. Basis is the replacement's cost less the deferred gain.
- \$100,000; \$700,000
  > This recognizes the right gain but gives the land a cost basis. The deferred gain reduces the replacement's basis.
- \$500,000; \$700,000
  > This applies the similar-use test, under which land could not replace a warehouse. Condemned business or investment real property may be replaced with like-kind real property.

Kodiak's realized gain is \$800,000 - \$300,000 = \$500,000. Because the warehouse was condemned business real property, the replacement only has to be like kind, and any real property held for business or investment is like kind to it. The replacement period ends 3 years after the close of 2026, so the 2028 purchase qualifies. Kodiak recognizes the lesser of the gain or the \$100,000 of the award it did not reinvest, defers \$400,000, and takes a basis of \$700,000 - \$400,000 = \$300,000 in the land.

```drawing
id: FIG-TCP-00283
# Condemned real property gets the easier rules
text: A table. Vacant land qualifies, Condemned: Yes; If it had burned: No. Years to replace, Condemned: 3; If it had burned: 2. Gain taxed, Condemned: $100,000; If it had burned: $500,000.
table | Condemned | If it had burned
- Vacant land qualifies | Yes | No
- Years to replace | 3 | 2
- (total) Gain taxed | __$100,000__ | $500,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00674">

In June 2021, Riley invested a \$100,000 capital gain in a qualified opportunity fund and elected to defer it. She still holds the investment on December 31, 2026, when it is worth \$130,000. What amount of the deferred gain must Riley include in income for 2026?

- \$0
  > This assumes the gain stays deferred until Riley sells the investment. For gains invested before 2027, deferral ended on December 31, 2026, even without a sale.
- \$85,000
  > This applies the 15% basis increase, which required holding the investment 7 years before December 31, 2026. Riley held it about 5 and a half years.
- [o] \$90,000
  > The deferred gain was taxed on December 31, 2026, reduced by the 10% basis increase Riley earned by holding the investment 5 years.
- \$100,000
  > This taxes the whole deferred gain. Riley held the investment for 5 years before December 31, 2026, so her basis increased by 10% of the gain.

For gains invested before 2027, the deferred gain is taxed at the earlier of a sale of the QOF investment or December 31, 2026. Riley held the investment from June 2021, so by June 2026 she had held it 5 years, and her basis rose by 10% of the \$100,000 deferred gain, or \$10,000. She includes \$100,000 - \$10,000 = \$90,000. The investment's \$130,000 value exceeds the deferred gain, so it does not limit the amount included.

```drawing
id: FIG-TCP-00284
# Five years in the fund take 10% off
text: A timeline. June 2021: Invests the $100,000 gain. June 2026: 5 years: 10% off. December 31, 2026: $90,000 taxed. A period: Gain deferred.
timeline 0..5.5
- 0 w=420 June 2021 ;; Invests the $100,000 gain
- 5 ^ w=420 June 2026 ;; 5 years: 10% off
- 5.5 w=420 December 31, 2026 ;; __$90,000 taxed__
- span gray 0..5.5 Gain deferred
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00675">

In 2026, Polar Inc. has two transactions. It exchanges investment land (adjusted basis \$100,000) for other investment land (FMV \$260,000) plus \$40,000 of cash. And a fire destroys its warehouse (adjusted basis \$150,000); Polar receives \$400,000 of insurance proceeds, buys a replacement warehouse for \$380,000 later in 2026, and elects to defer the gain under the involuntary conversion rules. What is Polar's total recognized gain for 2026?

- \$20,000
  > This taxes only the insurance proceeds not reinvested and overlooks the \$40,000 of cash Polar received in the exchange, which is boot.
- [o] \$60,000
  > Polar recognizes the \$40,000 of cash boot in the exchange and the \$20,000 of insurance proceeds it did not reinvest.
- \$220,000
  > This treats the exchange as fully taxable because Polar received cash. Boot triggers gain only to the extent of the boot.
- \$450,000
  > This is the total realized gain on both transactions, as if neither deferral applied.

In the exchange, Polar realizes \$260,000 + \$40,000 - \$100,000 = \$200,000 and recognizes the lesser of the \$40,000 of cash boot or that gain. In the fire, it realizes \$400,000 - \$150,000 = \$250,000 and recognizes the lesser of that gain or the \$20,000 of proceeds not reinvested. Its total recognized gain is \$40,000 + \$20,000 = \$60,000, and it defers \$160,000 + \$230,000 = \$390,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00676">

A client asks how a like-kind exchange compares with an involuntary conversion in which the client receives insurance proceeds and reinvests them. Which of the following is true of both?

- Both defer realized losses as well as gains
  > Only §1031 defers losses. Section 1033 applies only to gains, and a loss on an involuntary conversion is handled under the ordinary loss rules.
- Both apply automatically when their requirements are met
  > Section 1031 is mandatory when its requirements are met, but deferral of gain on proceeds received under §1033 is elective.
- Both require like-kind real property as the replacement
  > Section 1033 uses the like-kind standard only for condemned business or investment real property. Other conversions need property similar or related in service or use.
- [o] Both keep the deferred gain in the replacement's basis
  > The replacement's basis is reduced by the deferred gain under either rule, so the gain is taxed if the replacement is later sold.

Both provisions defer gain rather than forgive it. Under §1031, the new property's basis is its FMV less the deferred gain; under §1033, it is the replacement's cost less the deferred gain. In both, the old holding period tacks on when gain is deferred. They differ in the rest: §1031 is mandatory and also defers losses, while §1033 is elective for proceeds received, reaches only gains, and in most cases requires property similar or related in service or use.

```drawing
id: FIG-TCP-00286
# The two rules share only the last line
text: A table. Defers losses, Like-kind exchange: Yes; Conversion for cash: No. Applies by itself, Like-kind exchange: Yes; Conversion for cash: No, elected. Like-kind real property only, Like-kind exchange: Yes; Conversion for cash: No. Deferred gain stays in the basis, Like-kind exchange: Yes; Conversion for cash: Yes.
table | Like-kind exchange | Conversion for cash
- Defers losses | Yes | No
- Applies by itself | Yes | No, elected
- Like-kind real property only | Yes | No
- (total) Deferred gain stays in the basis | __Yes__ | __Yes__
[phone]
table | Exchange | Conversion
- Defers losses | Yes | No
- Applies by itself | Yes | No
- Like kind only | Yes | No
- (total) Gain in basis | __Yes__ | __Yes__
```

</MultipleChoice>
