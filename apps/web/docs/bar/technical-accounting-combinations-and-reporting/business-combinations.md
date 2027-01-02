---
uid: bar-business-combinations
description: "The acquisition method in depth: the acquirer, consideration, goodwill, and bargain purchases. Free BAR chapter with practice questions."
---

# Business Combinations

<Picture name="company-handover-deal" />

When one company buys another, the buyer's balance sheet suddenly has to show assets and liabilities it never recorded before, plus whatever premium it paid for the business as a whole. **ASC 805** governs how that happens: every business combination uses the **acquisition method**, under which the acquirer records what it bought at fair value on the date it obtains control. The 2027 BAR blueprint (Area II, Group F) asks you to recall the key concepts (business versus asset acquisition, contingent consideration, measurement period adjustments), calculate the consideration transferred, and prepare the acquisition entry when the deal produces goodwill, a bargain purchase gain, or a noncontrolling interest. This chapter follows a deal from the threshold question (is it a business at all?) through the acquisition-date entry and the adjustments that come after.

---

## The Acquisition Method {/* #the-acquisition-method */}

The acquisition method has four steps:

1. **Identify the acquirer**, the entity that obtains control.
2. **Determine the acquisition date**, the date control passes.
3. **Recognize and measure** the identifiable assets acquired, the liabilities assumed, and any noncontrolling interest, generally at fair value.
4. **Recognize goodwill** or, rarely, a **bargain purchase gain**.

Three principles run through all four steps. First, the acquisition method is the only method; pooling of interests is prohibited. Second, everything is measured at the acquisition date, so later changes in value are post-acquisition events. Third, the acquirer's own costs of doing the deal (legal, advisory, valuation, and due diligence fees) are **expensed as incurred**. They are not part of the price paid for the business.

---

## Business or Asset Acquisition? {/* #business-or-asset-acquisition */}

<Picture name="handover" />

ASC 805 applies only when the acquired set of assets and activities is a **business**. If it is not, the transaction is an **asset acquisition**, and the accounting changes in important ways.

The analysis starts with a required **screen test**. If **substantially all** of the fair value of the gross assets acquired is concentrated in a **single identifiable asset or a group of similar identifiable assets** (one building, or a portfolio of similar leases), the set is not a business. If the screen is not met, the set is a business only if it includes, at a minimum, an **input and a substantive process** that together significantly contribute to the ability to create outputs.

```mermaid
%% FIG-BAR-00127
graph TD
    A["Apply the<br/>screen test"] -->|"Substantially all FV<br/>in one asset or group"| B["Asset acquisition<br/>not ASC 805"]
    A -->|"FV not<br/>concentrated"| C["Evaluate whether a<br/>business was acquired"]
    C -->|"Input and substantive<br/>process"| D["Business combination<br/>ASC 805"]
    C -->|"No substantive<br/>process"| B
    style B fill:#ffd2cc,stroke:#333
    style D fill:#b4efbf,stroke:#333
```

The order matters, because the screen can end the analysis. Suppose Panda Industries buys two bakeries on the same street, each with \$2,000,000 of assets at fair value. One has been closed for a year, and its building is 95% of the value. That set is not a business, even if two bakers come along with it. The other one is open, no single asset in it comes close to substantially all of the value, and its bakers stay. It gets past the screen, and it has both inputs and a substantive process, so it is a business.

```drawing
id: FIG-BAR-01515
# The same total, but only one gets past the screen
text: The closed bakery has $2,000,000 of assets, of which the building is $1,900,000, or 95%, and the ovens are $100,000. The busy bakery has the same total, split into a building of $1,100,000, or 55%, ovens of $400,000, or 20%, and a trade name of $500,000, or 25%.
slide: bar/9.1/parts
stack max=2000000 The closed bakery: just assets
- gray 1900000 __95%__ ;; Building
- gray 100000 5% ;; Ovens
stack max=2000000 The busy bakery: a business
- dark 1100000 55% ;; Building
- gray 400000 20% ;; Ovens
- green 500000 25% ;; Trade name
```

Three details help in close cases:

- **What counts as one asset.** Land and the building on it are a single asset, and so are a leased building and its leases. Assets of the same kind with similar risks are one group, such as ten houses for rent in the same market. A tangible asset and an intangible asset are never similar, and neither are two major classes of assets, such as inventory and equipment.
- **How much is substantially all.** The standard gives no percentage. In practice, companies look for about 90% or more. Gross assets leave out cash and deferred tax assets, and they include any price paid above the fair value of the net assets.
- **What makes a process substantive.** It has to be critical to producing the output, so a minor process, such as billing or cleaning, is not enough by itself. A set with no outputs yet, such as a young company with a drug in development, is a business only if it comes with employees who form an organized workforce and have the skills to turn an input, such as the drug project, into an output.

| Feature | Business combination (ASC 805) | Asset acquisition |
| --- | --- | --- |
| Excess of cost over fair value of identifiable net assets | Goodwill | No goodwill; total cost is allocated to the assets based on relative fair values |
| Price below fair value | Bargain purchase gain in earnings | No gain; total cost is allocated based on relative fair values |
| Transaction costs | Expensed | Capitalized as part of the cost of the assets |
| Contingent consideration | Recognized at fair value at the acquisition date | Not measured at fair value at acquisition; generally recognized when payment is probable and reasonably estimable |
| In-process R&D | Capitalized at fair value | Expensed unless it has an alternative future use |

Because an asset acquisition recognizes no goodwill and no gain, its cost (the consideration paid plus the transaction costs) is spread over the assets acquired in proportion to their fair values. Suppose Bear Co. pays \$950,000 in cash plus \$50,000 of legal fees for a warehouse and a delivery fleet with fair values of \$800,000 and \$450,000, and the set has no substantive process. The \$1,000,000 cost is 80% of the \$1,250,000 of combined fair value, so Bear Co. records the warehouse at \$640,000 and the fleet at \$360,000. Had the set been a business, Bear Co. would have recorded both assets at fair value, expensed the fees, and recognized a \$300,000 bargain purchase gain.

<MultipleChoice id="MCQ-BAR-00596">

On January 1, Year 1, Polar Inc. buys land, an office building, and equipment from Kodiak Corp. for \$1,160,000 in cash and pays \$40,000 of legal and closing costs. The acquired set has no employees and no processes, so it is not a business. Fair values and Kodiak's carrying amounts on that date are:

| Asset | Fair value | Kodiak's carrying amount |
|---|---:|---:|
| Land | \$300,000 | \$200,000 |
| Building | 600,000 | 450,000 |
| Equipment | 100,000 | 150,000 |

What amount should Polar record for the building?

- \$600,000
  > This records the building at fair value, as in a business combination, with the \$160,000 excess of the price over fair value treated as goodwill. An asset acquisition recognizes no goodwill; the whole cost is spread over the assets.
- \$675,000
  > This allocates the cost using Kodiak's carrying amounts (\$450,000 of \$800,000). The cost of an asset acquisition is allocated by relative fair values; the seller's carrying amounts play no role.
- \$696,000
  > This allocates only the \$1,160,000 price (60% × \$1,160,000) and expenses the legal and closing costs. In an asset acquisition, transaction costs are part of the cost of the assets.
- [o] \$720,000
  > The \$1,200,000 total cost (the price plus the transaction costs) times the building's 60% share of the combined fair value (\$600,000 of \$1,000,000).

Because the set is not a business, Polar accounts for an asset acquisition rather than a business combination. The cost is the \$1,160,000 paid plus the \$40,000 of transaction costs, or \$1,200,000, and it is allocated to the assets by relative fair value, with no goodwill: land \$360,000 (30%), building \$720,000 (60%), and equipment \$120,000 (10%). In a business combination, by contrast, each asset would be recorded at fair value, the \$40,000 would be expensed, and the \$160,000 excess of the price over fair value would be goodwill.

```drawing
id: FIG-BAR-01316
# With no goodwill, each asset takes 20% more than its value
text: Columns. Land: $300,000 (Fair value), $360,000 (Recorded). Building: $600,000 (Fair value), $720,000 (Recorded). Equipment: $100,000 (Fair value), $120,000 (Recorded).
columns h=380 $
- (legend) gray Fair value
- (legend) green Recorded
- Land | 300000 | 360000
- Building | 600000 | 720000
- Equipment | 100000 | 120000
[phone]
table Asset | Fair value | Recorded
- Land | $300,000 | $360,000
- Building | 600,000 | __720,000__
- Equipment | 100,000 | 120,000
- (total) Total | $1,000,000 | $1,200,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00597">

Kodiak Corp. pays \$20,500,000 for an office building with a fair value of \$19,400,000, office furniture with a fair value of \$600,000, and the building's staff, who carry out its leasing and maintenance processes. Kodiak also pays \$300,000 of legal and closing costs. Which of the following describes how Kodiak should account for the purchase?

- A business combination, with \$500,000 of goodwill and the costs expensed
  > This skips the screen test and treats the staff and their processes as making the set a business. The screen comes first, and with 97% of the fair value in one building, the set is not a business.
- [o] An asset acquisition, with no goodwill and the costs capitalized
  > Substantially all of the fair value of the gross assets is in a single identifiable asset, so the set is not a business. The \$20,800,000 cost, including the transaction costs, is allocated to the assets by relative fair value.
- An asset acquisition, with no goodwill and the costs expensed
  > This applies the business combination rule for transaction costs. In an asset acquisition, transaction costs are part of the cost of the assets acquired.
- An asset acquisition, with \$500,000 of goodwill and the costs capitalized
  > An asset acquisition recognizes no goodwill. The excess of the price over the assets' fair values is spread over the assets with the rest of the cost.

The screen test is applied first. The building's \$19,400,000 is 97% of the \$20,000,000 fair value of the gross assets acquired, so substantially all of the value is in a single identifiable asset, and the set is not a business, whatever processes the staff perform. Kodiak accounts for an asset acquisition: its cost of \$20,500,000 + \$300,000 = \$20,800,000 is allocated by relative fair value, \$20,176,000 (97%) to the building and \$624,000 (3%) to the furniture, with no goodwill.

```drawing
id: FIG-BAR-01317
# One building holds nearly all of the value
text: A bar. Fair value of everything Kodiak gets: $20,000,000: $19,400,000, or 97% (the building) and $600,000 (furniture).
stack max=20000000 Fair value of everything Kodiak gets: $20,000,000
- green 19400000 $19,400,000, or 97% ;; The building
- dark 600000 $600,000 ;; Furniture
```

</MultipleChoice>

---

## Identifying the Acquirer and the Acquisition Date {/* #identifying-the-acquirer-and-the-acquisition-date */}

<Picture name="who-takes-control" />

The **acquirer** is the entity that obtains control. When the deal is paid for in cash or other assets, or by taking on liabilities, the entity that pays is usually the acquirer. When the deal is done mainly by exchanging shares, the acquirer is usually the entity that issues them, but not always. The acquirer weighs factors such as which group of former owners holds the larger share of the combined entity's voting rights, which group controls the board and senior management, which entity is significantly larger, and which entity paid a premium. If the entity that issues shares turns out not to be the acquirer, the deal is a **reverse acquisition**: the legal acquiree is the acquirer for accounting purposes.

**Change for 2027 (ASU 2025-03).** Before ASU 2025-03, when the legal acquiree was a variable interest entity (VIE), its primary beneficiary was always treated as the acquirer. Under ASU 2025-03, when the deal is done mainly by exchanging equity interests and the legal acquiree is a VIE that meets the definition of a business, the entity applies the same acquirer factors described above. More of these deals will therefore be accounted for as reverse acquisitions, just as with entities consolidated under the voting interest model. ASU 2025-03 is effective for annual periods beginning after December 15, 2026, applies prospectively to acquisitions after adoption, and is eligible for testing starting January 1, 2027.

The **acquisition date** is the date the acquirer obtains control, usually the closing date. It is the measurement date for every fair value in the entry.

<MultipleChoice id="MCQ-BAR-00598">

Bear Co. issues new shares to acquire all of the equity of Polar Inc., a variable interest entity that is a business, and becomes its primary beneficiary. Polar's former owners now hold 65% of the combined entity's votes and appoint a majority of its board, and Polar's revenue and assets are about twice Bear's. Under current U.S. GAAP, which entity is the accounting acquirer?

- [o] Polar, because its former owners hold most of the votes and board seats
  > When a deal is effected mainly by exchanging equity interests, the general acquirer factors now apply even when the legal acquiree is a VIE that is a business. Voting rights, board control, and relative size all point to Polar, so this is a reverse acquisition.
- Bear, because it is the primary beneficiary of a VIE that is a business
  > This was the rule before the recent amendment, under which the primary beneficiary of a VIE was always the acquirer. A VIE acquired mainly through an exchange of equity interests is now evaluated with the general factors.
- Bear, because it issued the equity interests that carried out the exchange
  > The entity that issues shares is usually the acquirer, but not always. When the other factors point the other way, as here, the issuer is only the legal acquirer, and the deal is a reverse acquisition.
- Neither, because the exchange creates a joint venture under joint control
  > Nothing in the facts gives two or more parties joint control. One group of former owners controls the combined entity, so this is a business combination with an acquirer.

The acquirer is the entity that obtains control. In a deal effected mainly by exchanging equity interests, the issuer is usually, but not always, the acquirer; the factors include which group of former owners holds the larger share of the voting rights, which controls the board and senior management, and which entity is significantly larger. These factors now also apply when the legal acquiree is a VIE that is a business, instead of automatically naming the primary beneficiary. All three factors point to Polar, so Polar is the accounting acquirer and Bear the legal acquirer: a reverse acquisition, in which Bear's assets and liabilities are the ones measured at fair value.

```drawing
id: FIG-BAR-01318
# Bear bought Polar, and Polar's owners control both
text: A bar. Votes in the combined entity: 65% (Polar's former owners, who also name most of the board) and 35% (Bear's owners).
stack max=100 Votes in the combined entity
- green 65 65% ;; Polar's former owners, who also name most of the board
- gray 35 35% ;; Bear's owners
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00599">

On March 1, Year 1, Grizzly Inc. announces that it will acquire all of the shares of Panda Industries for \$500,000 in cash and 40,000 shares of its \$1 par common stock, based on its average share price of \$32 for the prior 20 days. Its share price is \$34 on March 1 and \$30 on June 30, Year 1, when it obtains control. Grizzly also pays \$60,000 of legal fees. What amount should Grizzly report as the consideration transferred?

- [o] \$1,700,000
  > The \$500,000 of cash plus the 40,000 shares at their \$30 fair value on June 30, the acquisition date, when Grizzly obtains control.
- \$1,760,000
  > This adds the \$60,000 of legal fees. Acquisition-related costs are expensed as incurred; they are not part of the price paid for the business.
- \$1,780,000
  > This values the shares at the \$32 average price used to set the number of shares. Shares issued are measured at their fair value on the acquisition date.
- \$1,860,000
  > This values the shares at the \$34 price on the announcement date. Every fair value in the acquisition is measured on the date control passes, June 30.

The acquisition date is the date the acquirer obtains control, usually the closing date, and it is the measurement date for the consideration transferred. On June 30, the shares are worth 40,000 × \$30 = \$1,200,000, so the consideration is \$500,000 + \$1,200,000 = \$1,700,000. The \$60,000 of legal fees is expensed.

</MultipleChoice>

---

## Recognizing Identifiable Assets and Liabilities {/* #recognizing-identifiable-assets-and-liabilities */}

<Picture name="unrecorded-treasures" />

On the acquisition date, the acquirer recognizes all identifiable assets acquired and liabilities assumed, generally at fair value, even items the acquiree never recorded. A few items, such as income taxes, employee benefits, and leases, follow their own standards instead of fair value. Contract assets and contract liabilities from the acquiree's revenue contracts are one such exception: the acquirer measures them under ASC 606 as if it had originated the contracts itself (ASU 2021-08).

The most common examples of previously unrecorded assets are intangibles. An intangible asset is recognized **separately from goodwill** if it meets either of two criteria:

- **Contractual-legal**: it arises from contractual or other legal rights, such as patents, trademarks, licenses, franchise agreements, customer contracts, and noncompete agreements.
- **Separability**: it can be separated from the business and sold, transferred, or licensed, such as a customer list.

An **assembled workforce** meets neither criterion and is never recognized separately; its value is part of goodwill. Acquired in-process research and development is recognized at fair value as an indefinite-lived intangible until the project is completed or abandoned.

Which line an amount lands on changes income for years. A patent with a fair value of \$150,000 and a 10-year life adds \$15,000 of amortization expense each year when it is recognized separately. Left inside goodwill, the same \$150,000 adds no expense unless goodwill is impaired, so later income would be overstated. That is why the acquirer has to look for intangibles that the acquiree never recorded.

Private companies may elect an accounting alternative under which they do not recognize customer-related intangibles (unless they can be sold or licensed separately) or noncompete agreements apart from goodwill. A private company that makes this election must also adopt the alternative to amortize goodwill.

<MultipleChoice id="MCQ-BAR-00600">

On April 1, Year 1, Bear Co., a public business entity, pays \$2,000,000 in cash for all of the shares of Panda Industries. The identifiable assets and liabilities Panda has recorded have a net fair value of \$1,300,000. Bear also identifies the following items that Panda never recorded:

| Item | Fair value |
|---|---:|
| Customer list that could be sold separately | \$150,000 |
| Noncompete agreement signed by Panda's founder | 50,000 |
| Registered trademark that Panda developed internally | 200,000 |
| Assembled workforce | 120,000 |

What amount should Bear recognize as goodwill?

- \$180,000
  > This recognizes the assembled workforce as a separate asset. A workforce arises from no contract and cannot be sold or transferred apart from the business, so its value stays in goodwill.
- [o] \$300,000
  > The \$2,000,000 price less identifiable net assets of \$1,700,000: the \$1,300,000 already recorded plus the customer list, the noncompete agreement, and the trademark.
- \$350,000
  > This leaves the noncompete agreement in goodwill. A noncompete arises from a contract, so it meets the contractual-legal criterion; only a private company that elects the accounting alternative may subsume it into goodwill.
- \$500,000
  > This leaves out the trademark because Panda never recorded it. The acquirer recognizes identifiable intangibles at fair value whether or not the acquiree recorded them, and a registered trademark arises from legal rights.

An intangible asset is recognized apart from goodwill if it arises from contractual or other legal rights or is separable. The customer list is separable, and the noncompete agreement and the trademark arise from contractual or legal rights, so identifiable net assets are \$1,300,000 + \$150,000 + \$50,000 + \$200,000 = \$1,700,000. Goodwill is \$2,000,000 - \$1,700,000 = \$300,000, and it includes the value of the assembled workforce, which meets neither criterion.

```drawing
id: FIG-BAR-01319
# The workforce stays in goodwill, and the other three do not
text: A bar. The $2,000,000 price: $1,300,000 (what Panda had recorded), $400,000 (three intangibles) and $300,000 (goodwill).
stack max=2000000 The $2,000,000 price
- gray 1300000 $1,300,000 ;; What Panda had recorded
- dark 400000 $400,000 ;; Three intangibles
- green 300000 $300,000 ;; Goodwill
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00601">

On July 1, Year 1, Bear Co. acquires Polar Inc. in a business combination. Polar's support contracts have remaining performance obligations of \$250,000, of which customers have paid \$100,000 in advance; the rest is unbilled. Applying U.S. GAAP and Bear's own policies, Polar reports a contract liability of \$100,000. The support it owes for the advance payments has a fair value of \$60,000. What amount should Bear recognize as a contract liability on July 1, Year 1?

- \$0
  > This assumes nothing is owed because Polar, not Bear, received the cash. Bear has taken on Polar's obligation to provide the support that customers have already paid for, so it recognizes the contract liability.
- \$60,000
  > This measures the contract liability at fair value, as for most liabilities assumed. Contract liabilities from the acquiree's revenue contracts are measured under ASC 606, as if the acquirer had originated the contracts.
- [o] \$100,000
  > Measured under ASC 606 as if Bear had originated the contracts, the liability equals the \$100,000 customers paid in advance for support not yet provided.
- \$250,000
  > This includes the support customers have not yet been billed for or paid. A contract liability arises only for consideration received before the performance it pays for.

The acquirer generally measures assets acquired and liabilities assumed at fair value, but contract assets and contract liabilities from the acquiree's revenue contracts are an exception: they are measured under ASC 606 as if the acquirer had originated the contracts. Had Bear originated them, it would report a contract liability for the \$100,000 received in advance, so it recognizes \$100,000, not the \$60,000 fair value. The \$150,000 not yet billed is a remaining performance obligation but not a liability.

```drawing
id: FIG-BAR-01320
# Only the support already paid for is a liability
text: Bars to compare. Support that Polar still owes: $250,000: $100,000 (paid in advance) and $150,000 (not billed). Fair value of the support paid for: $60,000, not used.
stack max=250000 Support that Polar still owes: $250,000
- green 100000 $100,000 ;; Paid in advance
- (hatch) 150000 $150,000 ;; Not billed
stack max=250000 Fair value of the support paid for
- gray 60000 $60,000, not used
```

</MultipleChoice>

### Reacquired Rights {/* #reacquired-rights */}

<Picture name="franchise-comes-home" />

Sometimes the acquiree holds a right that the acquirer itself granted before the combination, such as a franchise, a license to use the acquirer's trade name, or a technology license. Once the deal closes, the acquirer has bought that right back. It recognizes the **reacquired right** as an intangible asset separately from goodwill, under two rules that differ from those for other intangibles. The right is measured on the basis of the **remaining contractual term** of the contract, without the renewals that market participants would expect, so it is an exception to fair value measurement. And it is amortized over that same remaining contractual term. If the contract's terms are favorable or unfavorable compared with current market terms, the acquirer also recognizes a gain or loss on settling that preexisting relationship, separately from the business combination.

Suppose Bear Co. had granted Polar Inc. a franchise to run Bear-branded stores in Canada, with four years left on the agreement. Polar has renewed the franchise twice and expects to renew it again. When Bear Co. acquires Polar, the franchise right is worth \$400,000 based on the four remaining years, and the agreement's terms are at market. Bear Co. records a \$400,000 reacquired right and amortizes it at \$100,000 a year over the four years, however likely a renewal is.

<MultipleChoice id="MCQ-BAR-00602">

On January 1, Year 1, Panda Industries acquires Sun Bear Sporting, which holds an exclusive license from Panda, at market terms, to sell Panda-brand goods in Mexico. Five years remain on the license, and market participants would expect two five-year renewals. The license is worth \$300,000 over its remaining term and \$720,000 with the expected renewals. What amount of amortization should Panda recognize on the reacquired license for Year 1?

- \$0
  > This treats the license as an indefinite-lived intangible because renewals are expected. A reacquired right is amortized over the remaining contractual term of the contract.
- \$20,000
  > This amortizes the \$300,000 over 15 years, including the expected renewals. A reacquired right is amortized over the remaining contractual term only, five years.
- \$48,000
  > This values and amortizes the license as other intangibles are, including the expected renewals (\$720,000 over 15 years). A reacquired right is measured and amortized over the remaining contractual term only.
- [o] \$60,000
  > The \$300,000 value based on the five remaining years of the license, amortized over those five years.

Panda is buying back a right it granted to Sun Bear, so it recognizes a reacquired right as an intangible asset apart from goodwill. A reacquired right is measured on the basis of the remaining contractual term of the contract, without renewals, even when market participants would expect them, and it is amortized over that remaining term. Panda records the license at \$300,000 and amortizes \$60,000 a year for five years.

```drawing
id: FIG-BAR-01321
# A reacquired right ends where the contract does
text: A timeline. January 1, Year 1. End of Year 5: The license ends. End of Year 15. A period: $300,000. A period: Two expected renewals: not counted.
timeline 0..15
- 0 w=300 January 1, Year 1
- 5 w=340 End of Year 5 ;; The license ends
- 15 w=340 End of Year 15
- span green 0..5 $300,000
- span gray 5..15 Two expected renewals: not counted
```

</MultipleChoice>

### Defensive Intangible Assets {/* #defensive-intangible-assets */}

<Picture name="closed-store" />

An acquirer may buy an intangible asset it has no plan to use, such as a competitor's brand that it will retire so that customers turn to its own. The acquisition method still recognizes the asset, at a fair value based on how market participants would use it, not on the acquirer's own plans. Recording the brand at zero, or writing it off on the acquisition date, would ignore what the acquirer paid for: keeping the brand out of competitors' hands has value.

ASC 350 calls such an asset a **defensive intangible asset**. It is a separate asset, not added to the cost of the acquirer's own brand, and it is rarely indefinite-lived. It is amortized over the period in which it contributes, directly or indirectly, to the acquirer's cash flows, which is the period over which its fair value declines as customers forget the retired brand.

Suppose Bear Co. acquires Grizzly Inc. and with it Grizzly's trade name, which market participants would keep using and which has a fair value of \$500,000. Bear Co. retires the name to protect its own brand and expects it to lose its value over five years. Bear Co. records the trade name at \$500,000 and amortizes it at \$100,000 a year.

<MultipleChoice id="MCQ-BAR-00603">

On January 1, Year 1, Kodiak Corp. acquires Panda Industries, whose brand name has a fair value of \$600,000, based on market participants continuing to use it. Kodiak will retire the brand so that customers switch to its own brand, and it expects the retired brand to lose its value evenly over four years. What amounts should Kodiak recognize for the brand at the acquisition date and as Year 1 amortization, respectively?

- \$0; \$0
  > This measures the brand by Kodiak's own plan not to use it. An acquired asset is measured at fair value based on how market participants would use it.
- \$600,000; \$0
  > This treats the brand as indefinite-lived. A defensive intangible asset is rarely indefinite-lived; it is amortized over the period in which its value declines.
- [o] \$600,000; \$150,000
  > The brand is recognized at its \$600,000 fair value and amortized over the four years over which it loses its value.
- \$600,000; \$600,000
  > This writes the brand off in Year 1 because Kodiak does not use it. A defensive intangible asset contributes to cash flows by keeping the brand from competitors, so it is amortized, not written off.

The acquisition method measures each acquired asset at fair value based on its use by market participants, even when the acquirer does not intend to use it, so Kodiak recognizes the brand at \$600,000. Because Kodiak holds the brand to keep it from others, it is a defensive intangible asset: a separate unit of accounting, amortized over the period over which its fair value declines. Year 1 amortization is \$600,000 / 4 = \$150,000.

</MultipleChoice>

### Contingencies and Indemnification Assets {/* #contingencies-and-indemnification-assets */}

<Picture name="lawsuit-comes-along" />

An acquiree's contingencies, such as a pending lawsuit or a warranty dispute, follow their own recognition rule. If the acquisition-date fair value of an asset or liability arising from a contingency can be determined during the measurement period, the acquirer recognizes it at that fair value. This can put on the balance sheet a liability that ASC 450 would not accrue, such as a lawsuit whose loss is only reasonably possible, because the fair value reflects the chance of losing. If the fair value cannot be determined, the acquirer recognizes the item only if it is probable that the asset existed or the liability had been incurred at the acquisition date and the amount can be reasonably estimated. Otherwise nothing is recognized at the acquisition date, and the contingency is accounted for afterward under ASC 450.

Sellers often promise to reimburse the acquirer for a specific contingency. The acquirer then recognizes an **indemnification asset** at the same time, and on the same basis, as the indemnified item, taking into account any contractual limit on the amount and, for an asset not measured at fair value, whether it can be collected. If the indemnified liability is recognized at fair value, so is the indemnification asset; if the liability is not recognized, neither is the asset.

Suppose Sloth Security is a defendant in a lawsuit when Bear Co. acquires it, and Bear Co. determines that the liability's fair value is \$120,000. The seller, who is able to pay, agrees to reimburse Bear Co. for any loss on the suit. Bear Co. recognizes a \$120,000 liability and a \$120,000 indemnification asset, which offset each other in the identifiable net assets and leave goodwill unchanged.

<MultipleChoice id="MCQ-BAR-00604">

Grizzly Inc. pays \$3,000,000 in cash for all of the shares of Cub Entertainment, a defendant in a lawsuit. An unfavorable outcome is reasonably possible but not probable, with expected damages of about \$400,000 if Cub loses. Using recent settlements of similar suits, Grizzly determines that the acquisition-date fair value of the liability is \$150,000. The fair value of Cub's other identifiable net assets is \$2,500,000. What amount should Grizzly recognize as goodwill?

- \$350,000
  > This adds the liability to the identifiable net assets. A liability assumed reduces the identifiable net assets, which increases goodwill.
- \$500,000
  > This applies ASC 450 and recognizes nothing because the loss is only reasonably possible. A contingency whose acquisition-date fair value can be determined is recognized at that fair value.
- [o] \$650,000
  > The \$3,000,000 price less identifiable net assets of \$2,350,000: the \$2,500,000 of other net assets less the lawsuit liability at its \$150,000 fair value.
- \$900,000
  > This measures the liability at the \$400,000 of damages if Cub loses. Fair value reflects the chance of losing as well as the amount, which is why it is \$150,000.

In a business combination, an assumed contingency whose acquisition-date fair value can be determined during the measurement period is recognized at that fair value, even if ASC 450 would not accrue a loss. Identifiable net assets are \$2,500,000 - \$150,000 = \$2,350,000, so goodwill is \$3,000,000 - \$2,350,000 = \$650,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00605">

Polar Inc. acquires all of Kodiak Corp., which faces an environmental claim. The claim's fair value cannot be determined, and a loss, likely between \$80,000 and \$250,000, is reasonably possible but not probable. Kodiak's former owner, who is financially sound, agrees to reimburse Polar for any loss on the claim up to \$200,000. What amount should Polar recognize as an indemnification asset at the acquisition date?

- [o] \$0
  > The claim's fair value cannot be determined and a loss is not probable, so no liability is recognized, and an indemnification asset is recognized only with the item it indemnifies.
- \$80,000
  > This uses the low end of the range, as ASC 450 does for a probable loss when no amount in the range is a better estimate. Here a loss is not probable, so no liability is recognized, and neither is the asset.
- \$165,000
  > This uses the midpoint of the range of possible losses. No liability is recognized for the claim, so no indemnification asset is recognized either.
- \$200,000
  > This recognizes the seller's full promise. An indemnification asset is recognized at the same time and on the same basis as the indemnified item, and Polar recognizes no liability for the claim.

A contingency whose fair value cannot be determined is recognized at the acquisition date only if it is probable that a liability had been incurred and the amount can be reasonably estimated. The environmental loss is only reasonably possible, so Polar recognizes no liability and will account for the claim under ASC 450 afterward. An indemnification asset is recognized at the same time and on the same basis as the indemnified item, so with no liability recognized, Polar recognizes no indemnification asset.

```drawing
id: FIG-BAR-01322
# No liability, so nothing to be reimbursed for
text: Questions in order. Can the claim's fair value be determined? If yes: Recognize the fair value. Is a loss probable and can it be estimated? If yes: Recognize the estimate. At the end: No liability, so no asset.
fork
- Can the claim's fair value be determined? | Yes > Recognize the fair value
- Is a loss probable and can it be estimated? | Yes > Recognize the estimate
- (end) No liability, so no asset
```

</MultipleChoice>

### Deferred Income Taxes {/* #deferred-income-taxes */}

<Picture name="tax-return" />

Income taxes are one of the items that follow their own standard rather than fair value. The acquirer records the acquiree's assets and liabilities at fair value, but their tax bases are set by the tax law. When the acquirer buys the acquiree's shares, the tax bases usually carry over unchanged, so marking an asset up to fair value creates a taxable temporary difference. ASC 805-740 requires the acquirer to recognize deferred tax liabilities and assets for these differences at the acquisition date, measured at the enacted tax rate, as part of the identifiable net assets. Because goodwill is the residual, a deferred tax liability raises goodwill by the same amount.

There is one exception: no deferred tax liability is recognized for goodwill whose amortization is not deductible for tax purposes. Goodwill is itself a residual, so a deferred tax liability on it would increase goodwill, which would increase the liability, and so on.

Suppose Bear Co. pays \$1,000,000 for all of the shares of Panda Industries, whose identifiable net assets have a fair value of \$800,000 and tax bases of \$600,000. With a 25% tax rate, Bear Co. recognizes a deferred tax liability of 25% × \$200,000 = \$50,000. Identifiable net assets become \$750,000, and goodwill is \$1,000,000 - \$750,000 = \$250,000. The goodwill is not deductible, so no deferred tax is recognized on it.

<MultipleChoice id="MCQ-BAR-00606">

Polar Inc. pays \$2,400,000 in cash for all of the shares of Kodiak Corp., whose tax bases carry over. Kodiak's identifiable assets have a fair value of \$2,600,000 and tax bases of \$1,800,000, and its liabilities have a fair value and a tax basis of \$600,000. The goodwill is not tax deductible. Polar's enacted tax rate is 25%, and it pays \$50,000 of legal fees. What amount should Polar recognize as goodwill?

- \$200,000
  > This subtracts the deferred tax liability from goodwill. A deferred tax liability reduces the identifiable net assets, so it increases goodwill.
- \$400,000
  > This leaves out the deferred tax liability on the \$800,000 by which the assets' fair values exceed their tax bases. The acquirer recognizes deferred taxes on these differences at the acquisition date.
- [o] \$600,000
  > The \$2,400,000 price less identifiable net assets of \$1,800,000: \$2,000,000 at fair value less the \$200,000 deferred tax liability (25% × \$800,000).
- \$650,000
  > This adds the \$50,000 of legal fees to the price. Acquisition-related costs are expensed, so they do not affect goodwill.

The assets' fair values exceed their carryover tax bases by \$2,600,000 - \$1,800,000 = \$800,000, a taxable temporary difference, so Polar recognizes a deferred tax liability of 25% × \$800,000 = \$200,000 at the acquisition date. Identifiable net assets are \$2,600,000 - \$600,000 - \$200,000 = \$1,800,000, and goodwill is \$2,400,000 - \$1,800,000 = \$600,000. No deferred tax is recognized on the nondeductible goodwill, and the \$50,000 of legal fees is expensed.

```drawing
id: FIG-BAR-01323
# Deferred taxes turn $200,000 of net assets into goodwill
text: Bars to compare. Without deferred taxes: $2,000,000 (net assets) and $400,000 (goodwill). With the deferred tax liability: $1,800,000 (net assets) and $600,000 (goodwill). The liability is 25% of the $800,000 by which fair value exceeds the tax bases.
stack max=2400000 Without deferred taxes
- gray 2000000 $2,000,000 ;; Net assets
- green 400000 $400,000 ;; Goodwill
stack max=2400000 With the deferred tax liability
- gray 1800000 $1,800,000 ;; Net assets
- green 600000 $600,000 ;; Goodwill
small The liability is 25% of the $800,000 by which fair value exceeds the tax bases.
```

</MultipleChoice>

---

## Measuring the Consideration Transferred {/* #measuring-the-consideration-transferred */}

The **consideration transferred** is the sum of the acquisition-date fair values of what the acquirer gives up:

| Component | Measured at |
| --- | --- |
| Cash | Amount paid |
| Shares issued by the acquirer | Fair value of the shares on the acquisition date |
| Other assets transferred | Fair value on the acquisition date (any difference from carrying amount is a gain or loss) |
| Liabilities incurred to the former owners, such as a note to the sellers | Fair value on the acquisition date |
| Contingent consideration | Fair value on the acquisition date |

The date matters. Shares count at their price on the acquisition date, when the acquirer obtains control, and not at the price on the day the deal was signed or announced. An asset given to the sellers counts at fair value, too. If Bear Co. gives land that it carries at \$90,000 and that is worth \$120,000, the land adds \$120,000 to the consideration, and Bear Co. recognizes a \$30,000 gain. (An asset that stays within the combined business, under the acquirer's control, is the exception: it keeps its carrying amount, with no gain or loss.)

Transaction costs are **never** part of the consideration. They are expensed, with one exception: costs to **issue shares** reduce additional paid-in capital, and costs to **issue debt** reduce the carrying amount of the debt.

<MultipleChoice id="MCQ-BAR-00607">

On October 1, Year 1, Panda Industries acquires all of the shares of Kodiak Corp. Panda pays \$400,000 in cash and issues the sellers a 3-year note with a face amount of \$500,000 and an acquisition-date fair value of \$460,000. Panda pays \$15,000 of costs to issue the note and \$35,000 of legal fees for the acquisition. What amount should Panda report as the consideration transferred?

- [o] \$860,000
  > The \$400,000 of cash plus the note to the sellers at its \$460,000 acquisition-date fair value.
- \$875,000
  > This adds the \$15,000 cost of issuing the note. Debt issue costs reduce the carrying amount of the debt; they are not part of the consideration.
- \$895,000
  > This adds the \$35,000 of legal fees. Acquisition-related costs are expensed as incurred, not added to the price paid for the business.
- \$900,000
  > This measures the note at its \$500,000 face amount. A liability incurred to the former owners is measured at its fair value on the acquisition date.

The consideration transferred is the acquisition-date fair value of what Panda gives up: \$400,000 of cash and a note worth \$460,000, or \$860,000. The \$35,000 of legal fees is expensed, and the \$15,000 of issue costs reduces the note's carrying amount.

</MultipleChoice>

### Example: Bear Co. Acquires Cub Entertainment {/* #example-bear-co-acquires-cub-entertainment */}

<Picture name="acquire-film-studio" />

On July 1, Bear Co. acquires 100% of Cub Entertainment. Bear Co. pays \$500,000 in cash, issues 20,000 shares of its \$1 par common stock with a fair value of \$30 per share, and agrees to an earn-out payable if Cub's revenue exceeds a target, with a fair value of \$80,000. Bear Co. also pays its investment bank \$45,000 in advisory fees.

$$
\text{Consideration transferred} = \$500{,}000 + (20{,}000 \times \$30) + \$80{,}000 = \$1{,}180{,}000
$$

The \$45,000 fee is excluded and expensed:

```journal
Jul 1
Dr. Acquisition Expense[x] 45,000
Cr. Cash[a] 45,000
```

```drawing
id: FIG-BAR-00128
# The investment bank's fee is not part of the price
text: What Bear Co. pays for Cub Entertainment comes to $1,180,000: $500,000 of cash, $600,000 of shares, and an earn-out worth $80,000. The investment bank's $45,000 fee is not part of it and is expensed.
stack max=1180000 What Bear pays for Cub: $1,180,000
- gray 500000 $500,000 ;; Cash
- dark 600000 $600,000 ;; 20,000 shares
- gray 80000 $80,000 ;; Earn-out
stack max=1180000 What Bear pays its bank
- green 45000 $45,000 ;; Expensed
```

<MultipleChoice id="MCQ-BAR-00608">

Polar Inc. acquires all of the shares of Kodiak Corp. for \$600,000 in cash, 30,000 shares of its \$1 par common stock with a fair value of \$25 per share, land with a carrying amount of \$200,000 and a fair value of \$260,000, and up to \$150,000 more if Kodiak meets an earnings target, an obligation with a fair value of \$90,000. Polar pays \$70,000 of legal and advisory fees and \$20,000 to register and issue the shares. What amount should Polar report as the consideration transferred?

- \$1,610,000
  > This leaves out the earn-out. Contingent consideration in a business combination is part of the consideration transferred, at its acquisition-date fair value of \$90,000, however uncertain the payment.
- \$1,640,000
  > This includes the land at its \$200,000 carrying amount. Assets transferred are measured at fair value, \$260,000, and Polar recognizes a \$60,000 gain on the land.
- \$1,680,000
  > This measures the shares net of the \$20,000 of issuance costs. Issuance costs reduce additional paid-in capital; they do not change the fair value of the shares given for the business.
- [o] \$1,700,000
  > Cash of \$600,000, shares of \$750,000 (30,000 × \$25), land at its \$260,000 fair value, and the earn-out at its \$90,000 fair value.

The consideration transferred is the acquisition-date fair value of everything Polar gives up: \$600,000 + \$750,000 + \$260,000 + \$90,000 = \$1,700,000. The \$150,000 maximum earn-out is not used, because the fair value already reflects the chance of paying it. The \$70,000 of legal and advisory fees is expensed, and the \$20,000 of registration and issuance costs reduces additional paid-in capital; neither is part of the consideration. Transferring the land also produces a \$60,000 gain in Polar's earnings.

</MultipleChoice>

### Transactions Separate from the Business Combination {/* #transactions-separate-from-the-business-combination */}

Not everything the acquirer pays at or after the closing is paid for the business. ASC 805 separates any transaction that mainly benefits the acquirer or the combined entity, rather than the acquiree or its former owners, and accounts for it under the standard that would apply to it on its own. Two cases come up most often.

**Payments to sellers who stay on.** When the former owners become employees, the agreement may promise them more money later. If a contingent payment is automatically forfeited when the seller's employment ends, it is compensation for services after the combination, expensed in the postcombination period, and not contingent consideration. When the payments are not tied to continued employment, other factors decide, such as whether the sellers' pay is otherwise reasonable.

**Replacement share-based awards.** When the acquirer is obligated to replace the acquiree's employee awards with its own, part of the replacement is consideration and part is compensation. The part included in the consideration transferred is the fair-value-based measure of the acquiree's award times the ratio of the precombination service completed to the greater of the total service period (before and after the combination) and the award's original service period. The rest of the replacement award's value, including any excess of its value over the acquiree award's value, is compensation cost after the combination.

<Picture name="option-shares" />

Suppose Bear Co.'s acquisition of Sloth Security obligates it to replace Sloth's fully vested employee options, worth \$200,000, with fully vested Bear Co. options worth \$230,000. All of the service was rendered before the combination, so \$200,000 is part of the consideration transferred, and the \$30,000 excess is compensation expense recognized immediately after the combination.

<MultipleChoice id="MCQ-BAR-00609">

Kodiak Corp. pays \$2,000,000 in cash for all of the shares of Cub Entertainment, whose two founders own it and become Kodiak employees. The agreement also promises each founder \$150,000 at the end of Year 2 if Cub meets a revenue target, but a founder who leaves Kodiak before then forfeits it. How should Kodiak account for the promised payments?

- [o] As compensation for the founders' postcombination services
  > Because a founder who leaves forfeits the payment, the payments are compensation for services after the acquisition, not part of the price paid for Cub.
- As contingent consideration, at its acquisition-date fair value
  > This treats the payments as part of the price for Cub. A payment that a founder forfeits by leaving is earned by staying, so it pays for services after the combination.
- As contingent consideration, recognized once payment is probable
  > Recognizing contingent consideration once payment is probable is the asset acquisition rule. In any case, these payments are not consideration, because a founder forfeits them by leaving.
- As an adjustment to goodwill when the revenue target is met
  > Goodwill is measured at the acquisition date and is not adjusted when contingent payments are made. These payments are compensation, because a founder forfeits them by leaving.

ASC 805 separates from the business combination any transaction that mainly benefits the acquirer or the combined entity. A contingent payment to selling shareholders that is automatically forfeited if their employment ends is compensation for postcombination services, whatever the agreement calls it. Kodiak therefore leaves the payments out of the consideration transferred, measures goodwill using the \$2,000,000 it paid, and recognizes the payments as compensation cost after the acquisition.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00610">

Polar Inc. acquires all of Kodiak Corp. and is obligated to replace the stock options held by Kodiak's employees. Kodiak's options have a fair-value-based measure of \$400,000 and an original 4-year cliff-vesting period, of which 3 years were completed by the acquisition date. Polar's replacement options have a fair-value-based measure of \$440,000 and vest after one more year of service. What amount for the replacement options should Polar include in the consideration transferred?

- [o] \$300,000
  > The \$400,000 value of Kodiak's options times 3/4: the precombination service completed over the greater of the total and the original service periods, both 4 years.
- \$330,000
  > This applies the 3/4 to the \$440,000 value of Polar's replacement options. The precombination portion is based on the value of the acquiree's award; the excess of the replacement's value is postcombination cost.
- \$400,000
  > This includes the whole value of Kodiak's options. One of the four years of service is still to be provided after the combination, so a quarter of that value is compensation for postcombination service.
- \$440,000
  > This includes the whole replacement award. Part of it pays for service still to be provided after the combination, and the \$40,000 excess over the Kodiak options' value is postcombination cost.

When an acquirer is obligated to replace the acquiree's awards, the portion of the replacement attributable to precombination service is part of the consideration transferred: the fair-value-based measure of the acquiree award times the precombination service completed, divided by the greater of the total service period and the original service period. Here the total service period is 3 + 1 = 4 years, equal to the original 4 years, so the portion is \$400,000 × 3/4 = \$300,000. The remaining \$140,000 (\$440,000 - \$300,000) is compensation cost recognized over the one year of postcombination service.

</MultipleChoice>

---

## Goodwill {/* #goodwill */}

**Goodwill** is the residual. It is what the acquirer paid for the business as a whole beyond the identifiable net assets, reflecting expected synergies, the assembled workforce, and other benefits that cannot be recognized separately.

$$
\text{Goodwill} = \text{Consideration transferred} + \text{FV of NCI} + \text{FV of previously held interest} - \text{FV of identifiable net assets}
$$

When the acquirer buys 100% in one transaction, the middle two terms are zero. The NCI term is covered below, and the previously held interest term in the section on business combinations achieved in stages.

Goodwill arises only in a business combination; internally generated goodwill is never recorded. Goodwill is not amortized. Instead, it is tested for impairment at least annually at the reporting unit level. Private companies and not-for-profit entities may elect an alternative that amortizes goodwill over 10 years or less.

Continuing the example, Cub Entertainment's identifiable assets have a fair value of \$1,250,000 and its liabilities \$200,000, so its identifiable net assets are \$1,050,000. With no noncontrolling interest, goodwill is \$1,180,000 - \$1,050,000 = \$130,000. Bear Co.'s shares are recorded at \$20,000 of par value plus \$580,000 of APIC.

```journal
Jul 1
Dr. Identifiable Assets[a] 1,250,000
Dr. Goodwill[a] 130,000
Cr. Liabilities Assumed[l] 200,000
Cr. Cash[a] 500,000
Cr. Common Stock[e] 20,000
Cr. Additional Paid-In Capital[e] 580,000
Cr. Contingent Consideration Liability[l] 80,000
```

```drawing
id: FIG-BAR-01516
# Goodwill is what is left over
text: Bear Co. pays $1,180,000 for Cub Entertainment. Its identifiable net assets are worth $1,050,000, so the other $130,000 is goodwill.
slide: bar/9.2/gap
stack max=1180000 What Bear Co. pays
- dark 1180000 $1,180,000 ;; To the sellers
stack max=1180000 What it gets
- gray 1050000 $1,050,000 ;; Net assets at fair value
- green 130000 __$130,000__ ;; Goodwill
```

Because goodwill is a residual, a mistake anywhere else ends up in it. Suppose Cub's identifiable assets include a \$150,000 trade name that Cub never recorded, and Cub's own balance sheet carried \$60,000 of goodwill from an old acquisition.

| If Bear Co. makes this mistake | Goodwill would be | Instead of |
| --- | ---: | ---: |
| Includes its bank's \$45,000 fee in the price | \$175,000 | \$130,000 |
| Leaves out the unrecorded trade name | \$280,000 | \$130,000 |
| Counts Cub's old goodwill as an asset it acquired | \$70,000 | \$130,000 |

<MultipleChoice id="MCQ-BAR-00611">

On January 1, Year 1, Kodiak Corp., a private company, pays \$2,000,000 in cash for all of the shares of Cub Entertainment, whose identifiable net assets have a fair value of \$1,520,000 and a book value of \$1,100,000. Kodiak has elected the private company alternative to amortize goodwill, over 10 years, and goodwill is not impaired. What carrying amount of goodwill should Kodiak report in its December 31, Year 2, balance sheet?

- [o] \$384,000
  > Goodwill of \$480,000 (\$2,000,000 - \$1,520,000) less two years of amortization at \$48,000 a year.
- \$432,000
  > This records only one year of amortization. By December 31, Year 2, goodwill has been amortized for two years.
- \$480,000
  > This leaves goodwill unamortized, as a public business entity would. Kodiak elected the private company alternative, so it amortizes goodwill over 10 years.
- \$720,000
  > This measures goodwill against the \$1,100,000 book value of Cub's net assets (\$900,000, less two years of amortization). Goodwill is the excess over the fair value of the identifiable net assets.

Goodwill is the consideration transferred less the fair value of the identifiable net assets: \$2,000,000 - \$1,520,000 = \$480,000. A public business entity would not amortize it and would only test it for impairment, but a private company may elect to amortize goodwill over 10 years or less. Kodiak amortizes \$48,000 a year, so goodwill is \$480,000 - \$96,000 = \$384,000 at the end of Year 2.

</MultipleChoice>

### Pushdown Accounting {/* #pushdown-accounting */}

<Picture name="report" />

The acquisition method gives the acquiree's assets and liabilities new values in the acquirer's consolidated statements. The acquiree often keeps issuing its own financial statements as well, for its lenders or other investors. When an acquirer obtains control, the acquiree may elect **pushdown accounting**, which carries the acquirer's new basis into the acquiree's separate statements. The election can be made for each change-in-control event, in the reporting period in which the event occurs. An acquiree that does not elect it then may elect it later for its most recent change-in-control event, as a change in accounting principle, and once pushdown accounting is applied to an event, the choice is irrevocable.

Under pushdown accounting, the acquiree's separate statements show its identifiable assets and liabilities at the amounts the acquirer recognized, and they include the goodwill the acquirer recognized. Two items do not follow the acquirer's books. A bargain purchase gain is not recognized in the acquiree's income statement; the acquiree records it as an adjustment to additional paid-in capital instead. And debt the acquirer took on to buy the acquiree appears in the acquiree's statements only if the acquiree itself is obligated on it under other standards, for example as a joint borrower.

If Cub Entertainment had elected pushdown accounting after Bear Co.'s acquisition above, its own balance sheet would show its identifiable assets at \$1,250,000, its liabilities at \$200,000, and goodwill of \$130,000, so its equity would be \$1,180,000, the amount Bear Co. paid. The earn-out is Bear Co.'s obligation, not Cub's, so it stays out of Cub's statements.

<MultipleChoice id="MCQ-BAR-00612">

Polar Inc. pays \$900,000 for all of the shares of Kodiak Corp., whose identifiable net assets have a fair value of \$1,000,000 and a carrying amount of \$700,000. After reassessing its measurements, Polar recognizes a \$100,000 bargain purchase gain in its consolidated statements. Kodiak elects pushdown accounting in its separate financial statements. How should Kodiak report the \$100,000 in those statements?

- In its income statement, as a gain
  > This follows Polar's consolidated statements. The gain is Polar's, earned by buying Kodiak for less than the fair value of its net assets; Kodiak's own income statement does not report it.
- In other comprehensive income
  > No standard sends a bargain purchase to other comprehensive income. Under pushdown accounting, the acquiree records it in additional paid-in capital.
- As a reduction of its noncurrent assets
  > Reducing noncurrent assets was how older standards handled an excess of fair value over cost. Under pushdown accounting, Kodiak reports its net assets at Polar's new basis, the \$1,000,000 fair value.
- [o] In additional paid-in capital
  > An acquiree that applies pushdown accounting does not recognize the acquirer's bargain purchase gain in its income statement; it records the amount as an adjustment to additional paid-in capital.

Under pushdown accounting, Kodiak's separate statements reflect the new basis Polar established, so its identifiable net assets are reported at \$1,000,000 rather than its \$700,000 carrying amounts. The bargain purchase gain is recognized in Polar's consolidated income statement, but the acquiree does not recognize it in its own income statement; it records the \$100,000 as an adjustment to additional paid-in capital.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00613">

Bear Co. pays \$2,000,000 in cash for all of the shares of Panda Industries. It borrows \$1,500,000 of the price from a bank; Panda is not a party to the loan and does not guarantee it. Panda's identifiable net assets have a fair value of \$1,700,000 and a carrying amount of \$1,200,000. Panda elects pushdown accounting. What amount should Panda report as total equity in its separate balance sheet immediately after the acquisition?

- \$500,000
  > This pushes Bear's bank loan down to Panda. Debt the acquirer incurs for the acquisition appears in the acquiree's statements only if the acquiree is obligated on it, and Panda is not.
- \$1,200,000
  > This keeps Panda's historical carrying amounts, as if it had not elected pushdown accounting. With the election, Panda reports the new basis Bear established.
- \$1,700,000
  > This writes up the identifiable net assets but leaves out goodwill. Under pushdown accounting, the \$300,000 of goodwill Bear recognized is recognized in Panda's separate statements too.
- [o] \$2,000,000
  > Panda's identifiable net assets at their \$1,700,000 fair value plus the \$300,000 of goodwill Bear recognized, with no share of Bear's loan.

Pushdown accounting carries the acquirer's new basis into the acquiree's separate statements. Panda reports its identifiable net assets at \$1,700,000 and goodwill of \$2,000,000 - \$1,700,000 = \$300,000, so its net assets, and its total equity, are \$2,000,000, the price Bear paid. Bear's \$1,500,000 bank loan is Bear's obligation, and Panda would recognize it only if it were obligated on it under other standards, which it is not.

```drawing
id: FIG-BAR-01324
# Panda's equity becomes the price that Bear paid
text: Bars to compare. Panda's equity before: $1,200,000 (carrying amounts). Panda's equity after: $2,000,000: $1,700,000 (net assets, at fair value) and $300,000 (goodwill).
stack max=2000000 Panda's equity before
- gray 1200000 $1,200,000 ;; Carrying amounts
stack max=2000000 Panda's equity after: $2,000,000
- gray 1700000 $1,700,000 ;; Net assets, at fair value
- green 300000 $300,000 ;; Goodwill
```

</MultipleChoice>

---

## Bargain Purchase {/* #bargain-purchase */}

<Picture name="marked" />

A **bargain purchase** occurs when the fair value of the identifiable net assets exceeds the consideration transferred plus the fair value of any NCI (and of any previously held interest). It can happen in a forced or distressed sale, but it can also signal a mistake in the valuation. So before recognizing a gain, the acquirer must **reassess** whether it has identified every asset and liability and must review the procedures it used to measure them. If an excess remains after that review, it is recognized as a **gain in earnings** on the acquisition date and attributed to the acquirer.

### Example: Bear Co. Acquires Sloth Security {/* #example-bear-co-acquires-sloth-security */}

Bear Co. acquires 100% of Sloth Security from a seller that must sell quickly, paying \$400,000 in cash. After reassessment, Sloth's identifiable assets have a fair value of \$560,000 and its liabilities \$100,000, for identifiable net assets of \$460,000. The bargain purchase gain is \$460,000 - \$400,000 = \$60,000. The reassessment mattered: Bear Co. had first measured the liabilities at \$75,000 and missed \$25,000 of repairs that Sloth owed its customers, so without a second look the gain would have been \$85,000.

```journal
Jul 1
Dr. Identifiable Assets[a] 560,000
Cr. Liabilities Assumed[l] 100,000
Cr. Cash[a] 400,000
Cr. Gain on Bargain Purchase[g] 60,000
```

```drawing
id: FIG-BAR-00129
# The seller's hurry is Bear's $60,000 gain
text: Sloth Security's identifiable net assets are worth $460,000. Bear Co. pays $400,000 for them, so the other $60,000 is a bargain purchase gain.
stack max=460000 Sloth's net assets: $460,000
- gray 400000 $400,000 ;; What Bear pays
- green 60000 $60,000 ;; Gain
```

<MultipleChoice id="MCQ-BAR-00614">

On October 1, Year 1, Polar Inc. pays \$600,000 in cash for 80% of the shares of Kodiak Corp. in a forced sale. The 20% noncontrolling interest has a fair value of \$140,000. After reassessing its measurements, Polar confirms that Kodiak's identifiable net assets have a fair value of \$800,000. Polar also pays \$25,000 of legal fees. What amount, if any, should Polar recognize as a gain on bargain purchase?

- \$0
  > This treats the excess as something other than a gain, as older standards did by reducing the acquired noncurrent assets. Under ASC 805, an excess that remains after the reassessment is a gain in earnings on the acquisition date.
- \$40,000
  > This measures the noncontrolling interest at its 20% share of the identifiable net assets (\$160,000), a method IFRS permits. U.S. GAAP measures it at fair value, \$140,000.
- [o] \$60,000
  > Identifiable net assets of \$800,000 exceed the \$600,000 paid plus the \$140,000 fair value of the noncontrolling interest by \$60,000.
- \$200,000
  > This compares the net assets with the price alone. Polar recognizes 100% of Kodiak's net assets, so the fair value of the noncontrolling interest is added to the consideration before the comparison.

A bargain purchase gain is the excess of the fair value of the identifiable net assets over the consideration transferred plus the fair value of the noncontrolling interest: \$800,000 - (\$600,000 + \$140,000) = \$60,000. Having confirmed its measurements, Polar recognizes the gain in earnings on the acquisition date, all of it attributed to Polar. The \$25,000 of legal fees is expensed and does not affect the gain.

```drawing
id: FIG-BAR-01325
# Compare all of Kodiak with the value of all of its shares
text: Bars to compare. Kodiak's net assets: $800,000. Value of all of its shares: $600,000 (Polar's 80%, at the price), $140,000 (the other 20%) and $60,000 (gain).
stack max=800000 Kodiak's net assets
- gray 800000 $800,000
stack max=800000 Value of all of its shares
- gray 600000 $600,000 ;; Polar's 80%, at the price
- dark 140000 $140,000 ;; The other 20%
- green 60000 $60,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00615">

Panda Industries pays \$800,000 in cash for all of the shares of Kodiak Corp. in a forced sale. It first measures Kodiak's identifiable net assets at a fair value of \$900,000. On reassessment, it finds two items it missed that Kodiak never recorded: a registered trademark with a fair value of \$30,000 and a warranty obligation with a fair value of \$40,000. Panda also pays \$20,000 of legal fees. What amount should Panda recognize as a gain on bargain purchase?

- \$60,000
  > This adds the warranty obligation but leaves out the trademark. A registered trademark arises from legal rights, so it is recognized at fair value even though Kodiak never recorded it.
- [o] \$90,000
  > The reassessed identifiable net assets of \$890,000 (\$900,000 + \$30,000 - \$40,000) exceed the \$800,000 price by \$90,000.
- \$100,000
  > This uses the first measurement and ignores what the reassessment found. The reassessment exists to catch missed assets and liabilities, and the gain is only the excess that remains after it.
- \$130,000
  > This adds the trademark but leaves out the warranty obligation. Liabilities assumed reduce the identifiable net assets, whether or not the acquiree recorded them.

Before recognizing a bargain purchase gain, the acquirer must reassess whether it has identified every asset acquired and liability assumed and review how it measured them. Here the reassessment adds a \$30,000 trademark and a \$40,000 warranty obligation, so identifiable net assets are \$900,000 + \$30,000 - \$40,000 = \$890,000, and the gain is \$890,000 - \$800,000 = \$90,000, recognized in earnings on the acquisition date. The \$20,000 of legal fees is expensed separately and does not affect the gain.

</MultipleChoice>

---

## Noncontrolling Interest {/* #noncontrolling-interest */}

When the acquirer obtains control with **less than 100%** of the shares, the shares held by outsiders are the **noncontrolling interest (NCI)**. The acquirer still records 100% of the acquiree's identifiable assets and liabilities, because it controls all of them, and records the NCI in **equity**, separately from the parent's equity.

U.S. GAAP requires the NCI to be measured at its **acquisition-date fair value**, usually based on the market price of the shares the acquirer did not buy. Goodwill therefore includes the portion attributable to the NCI (often called **full goodwill**). The NCI's fair value per share may be lower than the price the acquirer paid per share, because the acquirer's price can include a premium for control.

### Example: Bear Co. Acquires 80% of Grizzly Inc. {/* #example-bear-co-acquires-80-of-grizzly-inc */}

<Picture name="eighty-percent-stake" />

On January 1, Bear Co. pays \$720,000 in cash for 80% of Grizzly Inc. Grizzly's identifiable assets have a fair value of \$1,100,000 and its liabilities \$250,000, so its identifiable net assets are \$850,000. The fair value of the 20% NCI is \$175,000.

$$
\text{Goodwill} = (\$720{,}000 + \$175{,}000) - \$850{,}000 = \$45{,}000
$$

```journal
Jan 1
Dr. Identifiable Assets[a] 1,100,000
Dr. Goodwill[a] 45,000
Cr. Liabilities Assumed[l] 250,000
Cr. Cash[a] 720,000
Cr. Noncontrolling Interest[e] 175,000
```

```drawing
id: FIG-BAR-01517
# Compare all of Grizzly with all of its net assets
text: Two bars of $895,000. The first is all of Grizzly Inc. at fair value: $720,000 for the 80% that Bear Co. bought and $175,000 for the 20% that others own. The second is what it holds: $850,000 of identifiable net assets and $45,000 of goodwill.
slide: bar/9.3/goodwill
stack max=895000 All of Grizzly Inc.: $895,000
- dark 720000 $720,000 ;; Bear's 80%
- gray 175000 $175,000 ;; The 20% that // others own
stack max=895000 What it holds
- gray 850000 $850,000 ;; Net assets
- green 45000 __$45,000__ ;; Goodwill
```

The common mistake is to compare the price of 80% with 100% of the net assets. Bear Co. paid \$720,000 for a company with \$850,000 of net assets, which looks like a \$130,000 bargain. It is not one, because the price leaves out the 20% that Bear Co. did not buy. A bargain purchase gain arises only if the consideration **plus** the NCI is less than the net assets. Had Bear Co. paid \$650,000 in a forced sale, the total would be \$650,000 + \$175,000 = \$825,000, and, after reassessment, Bear Co. would recognize a \$25,000 gain, all of it attributed to Bear Co.

Of the \$45,000 of goodwill, \$40,000 belongs to Bear Co. (\$720,000 - 80% × \$850,000) and \$5,000 to the NCI (\$175,000 - 20% × \$850,000). It does not split 80% and 20%, because Bear Co. paid more per share for control. If Grizzly has 10,000 shares, Bear Co. paid \$90 each for 8,000 of them, while the other 2,000 are worth \$87.50 each. Valuing the NCI at Bear Co.'s \$90 would overstate it, and goodwill, by \$5,000. IFRS also permits measuring NCI at its proportionate share of identifiable net assets, which records only the parent's goodwill, but U.S. GAAP does not allow that method.

<MultipleChoice id="MCQ-BAR-00616">

On January 1, Year 1, Polar Inc. pays \$1,200,000 in cash, or \$16 a share, for 75,000 of the 100,000 outstanding shares of Kodiak Corp. and obtains control. The other 25,000 shares trade at \$14 a share, so the fair value of the noncontrolling interest is \$350,000. Kodiak's identifiable net assets have a fair value of \$1,240,000. How much of the goodwill Polar recognizes is attributable to the noncontrolling interest?

- \$0
  > This treats all of the goodwill as Polar's, as when the noncontrolling interest is measured at its share of the identifiable net assets, a method IFRS permits. U.S. GAAP measures it at fair value, so goodwill includes a noncontrolling portion.
- [o] \$40,000
  > The noncontrolling interest's \$350,000 fair value less its 25% share of the identifiable net assets, \$310,000.
- \$77,500
  > This splits the \$310,000 of total goodwill by ownership percentage. Polar paid a premium for control, so each party's goodwill is its own fair value less its share of the identifiable net assets.
- \$90,000
  > This values the noncontrolling shares at the \$16 Polar paid per share (\$400,000). Polar's price includes a premium for control that the noncontrolling shares do not carry.

Total goodwill is (\$1,200,000 + \$350,000) - \$1,240,000 = \$310,000. Polar's portion is \$1,200,000 - 75% × \$1,240,000 = \$270,000, and the noncontrolling interest's portion is \$350,000 - 25% × \$1,240,000 = \$40,000. Because Polar paid \$16 a share and the noncontrolling shares are worth \$14, the goodwill is not split 75% and 25%.

```drawing
id: FIG-BAR-01326
# Goodwill does not split 75% and 25%
text: Bars to compare. Polar's 75%: $1,200,000: $930,000 (share of net assets) and $270,000 (goodwill). The noncontrolling 25%: $350,000: $310,000 (share of net assets) and $40,000 (goodwill).
stack max=1200000 Polar's 75%: $1,200,000
- gray 930000 $930,000 ;; Share of net assets
- green 270000 $270,000 ;; Goodwill
stack max=1200000 The noncontrolling 25%: $350,000
- gray 310000 $310,000 ;; Share of net assets
- green 40000 $40,000 ;; Goodwill
```

</MultipleChoice>

---

## Business Combinations Achieved in Stages {/* #business-combinations-achieved-in-stages */}

Sometimes the acquirer already owns part of the acquiree, often as an equity method investment, before it buys enough to gain control. This is a **business combination achieved in stages** (a step acquisition). On the date control is obtained, the acquirer **remeasures its previously held interest to fair value** and recognizes the difference from its carrying amount as a **gain or loss in earnings**, as if it had sold the old interest and bought it back. Any amounts it had recognized in OCI for that interest are reclassified the same way. The previously held interest then enters the goodwill calculation at fair value, alongside the consideration transferred and the NCI.

### Example: Bear Co. Gains Control of Sun Bear Sporting {/* #example-bear-co-gains-control-of-sun-bear-sporting */}

<Picture name="unequal-shares" />

Bear Co. owns 30% of Sun Bear Sporting, accounted for by the equity method at a carrying amount of \$260,000. On July 1, it pays \$560,000 in cash for another 50%, bringing its stake to 80%. On that date, the 30% interest has a fair value of \$330,000, the 20% NCI has a fair value of \$220,000, and Sun Bear's identifiable assets and liabilities have fair values of \$1,250,000 and \$300,000, for identifiable net assets of \$950,000.

First, Bear Co. remeasures the old interest, and the \$70,000 increase (\$330,000 - \$260,000) is a gain:

```journal
Jul 1
Dr. Investment in Sun Bear Sporting[a] 70,000
Cr. Gain on Previously Held Interest[g] 70,000
```

Goodwill then uses the fair values of all three pieces: the new consideration, the NCI, and the old interest.

$$
\text{Goodwill} = \$560{,}000 + \$220{,}000 + \$330{,}000 - \$950{,}000 = \$160{,}000
$$

In consolidation, Bear Co. records Sun Bear's identifiable net assets, the goodwill, and the NCI, and the remeasured investment is eliminated:

```journal
Jul 1
Dr. Identifiable Assets[a] 1,250,000
Dr. Goodwill[a] 160,000
Cr. Liabilities Assumed[l] 300,000
Cr. Cash[a] 560,000
Cr. Investment in Sun Bear Sporting[a] 330,000
Cr. Noncontrolling Interest[e] 220,000
```

The trap is to plug the old interest in at its \$260,000 carrying amount. That would understate goodwill by \$70,000 and leave out the gain.

The remeasurement can come out in other ways, too. If the 30% interest had been worth only \$240,000, Bear Co. would have recognized a \$20,000 loss. If Bear Co. also had \$10,000 of gains in accumulated OCI from its share of Sun Bear's OCI, it would have reclassified them into earnings, for a total gain of \$80,000. And if an old interest was already carried at fair value through net income, there is nothing left to recognize when control is obtained.

```drawing
id: FIG-BAR-00130
# The old 30% counts at today's $330,000
text: Two bars of $1,110,000. The first is all of Sun Bear Sporting at fair value: $560,000 for the new 50%, $330,000 for the old 30%, which was carried at $260,000, and $220,000 for the 20% that others own. The second is what that buys: $950,000 of identifiable net assets and $160,000 of goodwill.
stack max=1110000 All of Sun Bear: $1,110,000
- dark 560000 $560,000 ;; New 50%
- green 330000 $330,000 ;; Old 30%, up // from $260,000
- gray 220000 $220,000 ;; The 20% that // others own
stack max=1110000 What it holds
- gray 950000 $950,000 ;; Net assets
- green 160000 $160,000 ;; Goodwill
```

<MultipleChoice id="MCQ-BAR-00617">

Bear Co. owns 20% of Cub Entertainment, an equity method investment with a carrying amount of \$170,000. On July 1, Year 2, Bear pays \$720,000 in cash for another 60% of Cub's shares and obtains control. On that date, Bear's original 20% and the 20% held by other shareholders each have a fair value of \$230,000, and Cub's identifiable net assets have a fair value of \$1,000,000. What amount of goodwill should Bear recognize?

- \$120,000
  > This includes the previously held interest at its \$170,000 carrying amount. Bear remeasures that interest to its \$230,000 fair value, recognizes a \$60,000 gain, and uses the fair value in the goodwill calculation.
- \$150,000
  > This measures the noncontrolling interest at its 20% share of the identifiable net assets (\$200,000), a method IFRS permits. U.S. GAAP measures the noncontrolling interest at fair value, \$230,000.
- [o] \$180,000
  > The \$720,000 paid, plus the \$230,000 fair value of the noncontrolling interest and the \$230,000 fair value of the previously held interest, less the \$1,000,000 of identifiable net assets.
- \$190,000
  > This values the noncontrolling interest at the price Bear paid per share (\$720,000 ÷ 60% × 20% = \$240,000). Bear's price includes a premium for control that the noncontrolling shares do not carry.

Goodwill in a business combination achieved in stages uses the fair values of all three pieces: \$720,000 + \$230,000 + \$230,000 - \$1,000,000 = \$180,000. Before computing it, Bear remeasures its old 20% interest to fair value and recognizes the increase in earnings:

```journal
Jul 1, Year 2
Dr. Investment in Cub Entertainment[a] 60,000
Cr. Gain on Previously Held Interest[g] 60,000
```

</MultipleChoice>

---

## Contingent Consideration {/* #contingent-consideration */}

**Contingent consideration** is the acquirer's obligation to pay the former owners more (or, occasionally, its right to get some back) if specified future events occur, such as an earn-out tied to revenue or earnings targets. It is recognized at **fair value on the acquisition date** as part of the consideration transferred, whatever the probability of payment; the probability is reflected in the fair value.

What happens afterward depends on how the obligation is classified:

| Classification | After the acquisition date |
| --- | --- |
| **Liability** (the usual case, for example an obligation to pay cash) | Remeasured at fair value each reporting date until settled, with changes in **earnings** |
| **Equity** (for example, an obligation to issue a fixed number of shares) | Not remeasured; settlement is accounted for within equity |

Changes in the fair value of contingent consideration after the acquisition date (such as the target becoming more likely) **never adjust goodwill**. Only measurement period adjustments, discussed next, do that.

### Example: Bear Co. Acquires Panda Industries with an Earn-Out {/* #example-bear-co-acquires-panda-industries-with-an-earn-out */}

<Picture name="hurdles" />

On January 1, Bear Co. acquires 100% of Panda Industries for \$300,000 in cash plus an earn-out of \$75,000 payable if Panda meets revenue targets within two years. The earn-out's acquisition-date fair value is \$50,000. Panda's identifiable assets have a fair value of \$410,000 and its liabilities \$100,000, for identifiable net assets of \$310,000. Total consideration is \$350,000, so goodwill is \$40,000.

```journal
Jan 1
Dr. Identifiable Assets[a] 410,000
Dr. Goodwill[a] 40,000
Cr. Liabilities Assumed[l] 100,000
Cr. Cash[a] 300,000
Cr. Contingent Consideration Liability[l] 50,000
```

By December 31, the targets look more achievable and the earn-out's fair value rises to \$65,000. The \$15,000 increase is a loss:

```journal
Dec 31, Year 1
Dr. Loss on Contingent Consideration[lo] 15,000
Cr. Contingent Consideration Liability[l] 15,000
```

In Year 2, Panda meets the targets and Bear Co. pays the full \$75,000, recognizing a further \$10,000 loss:

```journal
Year 2
Dr. Contingent Consideration Liability[l] 65,000
Dr. Loss on Contingent Consideration[lo] 10,000
Cr. Cash[a] 75,000
```

Had Panda missed the targets, Bear Co. would have paid nothing, and the whole \$65,000 liability would have become a gain in earnings. Either way, goodwill stays at \$40,000.

```drawing
id: FIG-BAR-00131
# The earn-out grows, and goodwill stays at $40,000
text: Bear Co.'s earn-out liability as a running total. It starts at $50,000 at the acquisition. A loss of $15,000 in Year 1 and a loss of $10,000 in Year 2 bring it to the $75,000 that Bear pays. Goodwill stays at $40,000 throughout.
bridge h=400 $
- (start) At the // acquisition | 50000
- Loss in // Year 1 | +15000
- Loss in // Year 2 | +10000
- (total) Paid // in Year 2 | 75000
[phone]
bridge h=380 $
- (start) Start | 50000
- Year 1 // loss | +15000
- Year 2 // loss | +10000
- (total) Paid | 75000
```

<MultipleChoice id="MCQ-BAR-00618">

On January 1, Year 1, Bear Co. acquires Cub Entertainment and agrees to two earn-outs if Cub meets revenue targets: a cash payment of up to \$100,000, with a fair value of \$60,000, and a fixed 5,000 Bear shares, classified in equity, with a fair value of \$40,000. By December 31, Year 1, strong revenue growth since the acquisition has raised the fair values to \$85,000 and \$55,000, respectively. What amount of loss should Bear recognize in its Year 1 earnings on the earn-outs?

- \$0
  > This adds the changes to goodwill. Changes in the fair value of contingent consideration that result from events after the acquisition date, such as progress toward a target, are not measurement period adjustments and never adjust goodwill.
- \$15,000
  > This remeasures the share earn-out instead of the cash earn-out. An obligation to pay cash is a liability, remeasured through earnings; an obligation to issue a fixed number of shares is equity and is not remeasured.
- [o] \$25,000
  > Only the liability-classified cash earn-out is remeasured, from \$60,000 to \$85,000, with the increase recognized as a loss in earnings.
- \$40,000
  > This also remeasures the equity-classified share earn-out (\$15,000). Equity-classified contingent consideration is not remeasured; its settlement is accounted for within equity.

Contingent consideration is recognized at its acquisition-date fair value as part of the consideration transferred. Afterward, liability-classified contingent consideration is remeasured to fair value at each reporting date, with the changes in earnings, while equity-classified contingent consideration is not remeasured. Bear records a \$25,000 loss on the cash earn-out and nothing on the share earn-out:

```journal
Dec 31, Year 1
Dr. Loss on Contingent Consideration[lo] 25,000
Cr. Contingent Consideration Liability[l] 25,000
```

```drawing
id: FIG-BAR-01327
# Only the earn-out in cash is measured again
text: A table. Value at the acquisition, Paid in cash: $60,000; Paid in shares: $40,000. Value on December 31, Paid in cash: 85,000; Paid in shares: 55,000. Amount on the books, Paid in cash: 85,000; Paid in shares: 40,000. Loss in Year 1, Paid in cash: $25,000; Paid in shares: $0.
table | Paid in cash | Paid in shares
- Value at the acquisition | $60,000 | $40,000
- Value on December 31 | 85,000 | 55,000
- Amount on the books | 85,000 | __40,000__
- (total) Loss in Year 1 | $25,000 | $0
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00619">

On January 1, Year 1, Polar Inc. acquires Panda Industries and agrees to pay the sellers \$90,000 in cash if Panda's Year 2 revenue exceeds a target. The earn-out, classified as a liability, has a fair value of \$50,000 on January 1, Year 1, and \$65,000 on December 31, Year 1. Panda misses the target, so Polar pays nothing. What amount of gain should Polar recognize in its Year 2 earnings on the earn-out?

- \$0
  > This takes the unpaid earn-out out of goodwill. Changes in the fair value of contingent consideration after the acquisition date go to earnings and never adjust goodwill.
- \$15,000
  > This reverses only the Year 1 increase in fair value through earnings and takes the \$50,000 acquisition-date amount out of goodwill. Goodwill is not adjusted, so the whole liability is released to earnings.
- \$50,000
  > This releases only the acquisition-date fair value. The liability was remeasured to \$65,000 at the end of Year 1, and that is the amount released when the target is missed.
- [o] \$65,000
  > The \$65,000 liability carried at the end of Year 1 falls to zero when the target is missed, and the whole decrease is a gain in earnings.

Liability-classified contingent consideration is remeasured to fair value at each reporting date until it is settled, with the changes in earnings, and it never adjusts goodwill after the acquisition date. Polar recorded a \$15,000 loss in Year 1 as the liability rose from \$50,000 to \$65,000. When the target is missed in Year 2, the liability's fair value falls to zero, and Polar recognizes a \$65,000 gain:

```journal
Year 2
Dr. Contingent Consideration Liability[l] 65,000
Cr. Gain on Contingent Consideration[g] 65,000
```

```drawing
id: FIG-BAR-01328
# The liability that nobody will collect becomes a gain
text: A running total: Acquisition, $50,000; loss in Year 1, plus $15,000; gain in Year 2, minus $65,000; paid to the sellers, $0.
bridge h=360 $
- (start) Acquisition | 50000
- Loss in // Year 1 | +15000
- Gain in // Year 2 | -65000
- (total) Paid to // the sellers | 0
[phone]
table | Amount
- Acquisition | $50,000
- Loss in Year 1 | 15,000
- Gain in Year 2 | (65,000)
- (total) Paid to the sellers | $0
```

</MultipleChoice>

---

## Measurement Period Adjustments {/* #measurement-period-adjustments */}

Valuations of a newly acquired business often are not finished by the first reporting date, so the acquirer records **provisional amounts** and refines them during the **measurement period**. The measurement period ends when the acquirer has the information it was seeking (or learns it cannot get it), and it can never last more than **one year** from the acquisition date.

Only new information about **facts and circumstances that existed at the acquisition date** qualifies. An appraisal that shows a building was worth more on the acquisition date is a measurement period adjustment. A fire that damages the building a month after closing is not; it is a post-acquisition event recognized in earnings.

A measurement period adjustment changes the provisional asset or liability and **adjusts goodwill**. It is recognized in the reporting period in which the adjustment is determined, **not** by restating prior periods. If the adjustment changes depreciation, amortization, or other income effects, the acquirer records in current-period earnings the full amount, calculated as if the accounting had been completed on the acquisition date, and discloses (or presents) the portion that relates to earlier periods.

After the measurement period ends, the acquisition accounting is revised only to correct an error under ASC 250.

So one question sorts most news that arrives after a closing: was it already true on the acquisition date? If it was, and the measurement period is still open, the news changes goodwill. If it became true later, it belongs in earnings, even when it arrives the next day.

| News after the closing | Already true on the acquisition date? | Where it goes |
| --- | --- | --- |
| An appraisal shows that a workshop was worth more on the acquisition date | Yes | Workshop up, goodwill down |
| A customer makes a claim for an accident that happened before the acquisition | Yes | Liability up, goodwill up |
| A storm destroys inventory | No | Loss in earnings |
| Sales are strong, so the earn-out is now worth more | No | Loss in earnings |

<RealExample logos="microsoft" title="Goodwill that moved after the closing">

On October 13, 2023, Microsoft completed its purchase of Activision Blizzard for \$75.4 billion. In its [report for March 2024](https://www.sec.gov/Archives/edgar/data/789019/000095017024048288/R33.htm), the goodwill from the deal was \$50,989 million, and the allocation of the price was still preliminary. Microsoft [completed the allocation](https://www.sec.gov/Archives/edgar/data/789019/000095017025010491/R16.htm) as of September 30, 2024, less than a year after the closing, with goodwill of \$51,001 million, about \$12 million more. The notes do not say what caused the change.

</RealExample>

<MultipleChoice id="MCQ-BAR-00620">

On October 1, Year 1, Bear Co. acquires Sloth Security and records its equipment at a provisional fair value of \$300,000, depreciated straight-line over 5 years with no residual value. On March 31, Year 2, after Bear issues its December 31, Year 1, financial statements, an appraisal shows that the equipment was worth \$340,000 on October 1, Year 1. What amount of depreciation on the \$40,000 increase should Bear recognize in its Year 2 earnings?

- \$6,000
  > This depreciates the increase only from April 1, Year 2, after the appraisal. The effect on earnings is calculated as if the accounting had been completed on the acquisition date, so the increase is depreciated from October 1, Year 1.
- \$8,000
  > This records only Year 2's depreciation on the increase, as if Year 1 were restated for its \$2,000 share. Prior periods are not restated; that \$2,000 is recognized in Year 2.
- [o] \$10,000
  > A full year of depreciation on the increase for Year 2 (\$8,000) plus the \$2,000 for October 1 to December 31, Year 1, all recognized in the period the adjustment is determined.
- \$16,000
  > This catches up a full year of depreciation for Year 1. Bear owned the equipment for only the last three months of Year 1, so the catch-up is \$2,000.

The appraisal gives new information about the equipment's value on the acquisition date and arrives within one year of it, so it is a measurement period adjustment: equipment rises by \$40,000 and goodwill falls by \$40,000. Prior periods are not restated. Instead, Bear records in Year 2 the full effect on earnings calculated as if the accounting had been complete on October 1, Year 1. The increase is depreciated at \$40,000 / 5 = \$8,000 a year, so Year 2 includes \$2,000 for the three months of Year 1 plus \$8,000 for Year 2, or \$10,000.

```drawing
id: FIG-BAR-01329
# Year 2 also pays for the last three months of Year 1
text: A timeline. October 1: Acquisition. March 31: Appraisal. A period: $2,000. A period: $8,000. All $10,000 goes into Year 2 earnings.
timeline 0..15
- year gray 0..3 Year 1
- year gray 3..15 Year 2
- 0 w=300 October 1 ;; Acquisition
- 6 w=300 March 31 ;; Appraisal
- span green 0..3 $2,000
- span green 3..15 $8,000
small All $10,000 goes into Year 2 earnings.
```

</MultipleChoice>

### Example: Grizzly Inc. Patent Appraisal {/* #example-grizzly-inc-patent-appraisal */}

<Picture name="patent-seal-vault" />

Return to Bear Co.'s January 1 acquisition of 80% of Grizzly Inc., which recorded provisional goodwill of \$45,000. On June 15, an appraisal shows that a patent was worth \$25,000 more on January 1 than the provisional amount. Revised identifiable net assets are \$875,000, and revised goodwill is (\$720,000 + \$175,000) - \$875,000 = \$20,000.

```journal
Jun 15
Dr. Patent[a] 25,000
Cr. Goodwill[a] 25,000
```

Bear Co. also records, in the current period, any extra amortization on the \$25,000 back to January 1. If the appraisal had instead shown the patent was overvalued by \$25,000, the entry would be reversed (debit goodwill, credit patent).

<MultipleChoice id="MCQ-BAR-00621">

On March 1, Year 1, Grizzly Inc. acquired Panda Industries and recorded provisional goodwill of \$400,000. On June 1, a storm caused a \$45,000 loss at Panda's warehouse. On September 10, an appraisal showed that Panda's equipment had been worth \$60,000 more on March 1 than its provisional amount. On November 30, the contingent consideration liability rose by \$30,000 because Panda's sales exceeded expectations. Goodwill is not impaired. What amount should Grizzly report as goodwill in its December 31, Year 1, balance sheet?

- [o] \$340,000
  > Only the appraisal is a measurement period adjustment: it is new information about the equipment's value on March 1, so equipment rises by \$60,000 and goodwill falls by the same amount.
- \$370,000
  > This also adds the \$30,000 increase in the contingent consideration liability to goodwill. Changes in the fair value of contingent consideration after the acquisition date go to earnings.
- \$385,000
  > This also adds the \$45,000 storm loss to goodwill. The storm happened after the acquisition date, so it is a loss in earnings, not new information about conditions on March 1.
- \$460,000
  > This moves goodwill the wrong way. A higher fair value for the equipment increases the identifiable net assets, which decreases goodwill.

A measurement period adjustment reflects new information about facts and circumstances that existed at the acquisition date, learned within one year of that date, and it adjusts goodwill. The appraisal qualifies:

```journal
Sep 10, Year 1
Dr. Equipment[a] 60,000
Cr. Goodwill[a] 60,000
```

Goodwill is \$400,000 - \$60,000 = \$340,000. Grizzly also records in Year 1 the extra depreciation on the \$60,000 back to March 1. The storm loss and the \$30,000 increase in the contingent consideration both arise after the acquisition date, so both go to Year 1 earnings and leave goodwill alone.

</MultipleChoice>

---

## Comprehensive Example: Bear Co. Acquires 75% of Polar Inc. {/* #comprehensive-example-bear-co-acquires-75-of-polar-inc */}

On April 1, Bear Co. acquires 75% of Polar Inc. It pays \$450,000 in cash, issues 15,000 shares of \$1 par common stock with a fair value of \$20 per share (\$300,000), and agrees to an earn-out with an acquisition-date fair value of \$60,000. Total consideration is **\$810,000**. Bear Co. also pays \$30,000 of advisory fees. The fair value of the 25% NCI is **\$260,000**.

| Polar Inc. | Book value | Fair value |
| --- | --: | --: |
| Cash | \$80,000 | \$80,000 |
| Accounts receivable | \$120,000 | \$115,000 |
| Inventory | \$200,000 | \$230,000 |
| Property, plant, and equipment | \$400,000 | \$520,000 |
| Customer relationships (unrecorded) | \$0 | \$75,000 |
| **Total identifiable assets** | **\$800,000** | **\$1,020,000** |
| Accounts payable | \$90,000 | \$90,000 |
| Notes payable | \$150,000 | \$150,000 |
| **Total liabilities** | **\$240,000** | **\$240,000** |
| **Identifiable net assets** | **\$560,000** | **\$780,000** |

**Goodwill.** Fair values, not book values, drive the calculation:

$$
\text{Goodwill} = (\$810{,}000 + \$260{,}000) - \$780{,}000 = \$290{,}000
$$

**Advisory fees.** These are expensed:

```journal
Apr 1
Dr. Acquisition Expense[x] 30,000
Cr. Cash[a] 30,000
```

**The acquisition.** Bear Co. records each identifiable asset and liability at fair value, goodwill, each form of consideration, and the NCI:

```journal
Apr 1
Dr. Cash[a] 80,000
Dr. Accounts Receivable[a] 115,000
Dr. Inventory[a] 230,000
Dr. Property, Plant, and Equipment[a] 520,000
Dr. Customer Relationships[a] 75,000
Dr. Goodwill[a] 290,000
Cr. Accounts Payable[l] 90,000
Cr. Notes Payable[l] 150,000
Cr. Cash[a] 450,000
Cr. Common Stock[e] 15,000
Cr. Additional Paid-In Capital[e] 285,000
Cr. Contingent Consideration Liability[l] 60,000
Cr. Noncontrolling Interest[e] 260,000
```

**Measurement period adjustment (August 15).** An updated appraisal shows the PP&E was worth \$40,000 more on April 1. Identifiable net assets become \$820,000, and goodwill falls to \$1,070,000 - \$820,000 = \$250,000:

```journal
Aug 15
Dr. Property, Plant, and Equipment[a] 40,000
Cr. Goodwill[a] 40,000
```

**Earn-out remeasurement (December 31).** The earn-out's fair value rises to \$72,000. This is a post-acquisition change in fair value, so it goes to earnings and goodwill is unaffected:

```journal
Dec 31
Dr. Loss on Contingent Consideration[lo] 12,000
Cr. Contingent Consideration Liability[l] 12,000
```

```drawing
id: FIG-BAR-00132
# Only news about April 1 changes goodwill
text: Bear Co.'s goodwill in Polar Inc. over the measurement period, which lasts at most a year. At the acquisition on April 1, it is $290,000. On August 15, a new appraisal of what the property was worth on April 1 lowers it to $250,000. On December 31, the earn-out rises by $12,000 because of what happened later, so that is a loss, and goodwill stays at $250,000.
timeline 0..12
- span green 0..12 Measurement period, one year at most
- 0 April 1 ;; Goodwill: $290,000
- 4.5 August 15 ;; New appraisal of April 1: // goodwill falls to $250,000
- 9 December 31 ;; Earn-out rises: a loss, // and the same goodwill
```

**Adding deferred taxes.** The entries above leave out income taxes. Suppose that Polar's tax bases equal its book values and carry over, because Bear Co. bought shares, and that the tax rate is 25%. Fair value exceeds the tax bases by \$780,000 - \$560,000 = \$220,000, so Bear Co. also recognizes a deferred tax liability of 25% × \$220,000 = \$55,000 on April 1. Identifiable net assets fall to \$725,000, and goodwill rises by the same \$55,000:

$$
\text{Goodwill} = (\$810{,}000 + \$260{,}000) - \$725{,}000 = \$345{,}000
$$

```drawing
id: FIG-BAR-01518
# The deferred tax moves $55,000 into goodwill
text: Two bars of $1,070,000, the value of all of Polar Inc. Without deferred taxes, $780,000 is net assets and $290,000 is goodwill. With a deferred tax liability of $55,000, $725,000 is net assets and $345,000 is goodwill.
slide: bar/9.5/goodwill
stack max=1070000 Without deferred taxes
- gray 780000 $780,000 ;; Net assets
- green 290000 $290,000 ;; Goodwill
stack max=1070000 With deferred taxes
- gray 725000 $725,000 ;; Net assets, less // the tax liability
- green 345000 __$345,000__ ;; Goodwill
```

The August 15 adjustment then has a tax effect, too. The property goes up by \$40,000, its tax basis does not change, and the deferred tax liability goes up by 25% × \$40,000 = \$10,000. Goodwill falls by only \$30,000, to \$315,000:

```journal
Aug 15
Dr. Property, Plant, and Equipment[a] 40,000
Cr. Deferred Tax Liability[l] 10,000
Cr. Goodwill[a] 30,000
```

<MultipleChoice id="MCQ-BAR-00622">

On April 1, Year 1, Polar Inc. acquires 80% of the shares of Sun Bear Sporting. It pays \$1,000,000 in cash, agrees to an earn-out with an acquisition-date fair value of \$50,000, and pays \$30,000 of advisory fees. The fair value of the 20% noncontrolling interest is \$250,000. Sun Bear's balance sheet on that date shows:

| Item | Book value | Fair value |
|---|---:|---:|
| Cash and receivables | \$400,000 | \$400,000 |
| Inventory | 200,000 | 240,000 |
| Property, plant, and equipment | 500,000 | 600,000 |
| Liabilities | 300,000 | 300,000 |

Polar also identifies customer relationships that Sun Bear never recorded, with a fair value of \$80,000. What amount should Polar recognize as goodwill?

- \$230,000
  > This leaves out the earn-out. Contingent consideration is part of the consideration transferred, at its acquisition-date fair value.
- [o] \$280,000
  > The \$1,050,000 of consideration plus the \$250,000 noncontrolling interest, less identifiable net assets of \$1,020,000 at fair value.
- \$310,000
  > This adds the \$30,000 of advisory fees to the consideration. Acquisition-related costs are expensed, so they do not affect goodwill.
- \$500,000
  > This uses Sun Bear's book values (net assets of \$800,000). Goodwill is measured against the fair values of the identifiable assets and liabilities, including the unrecorded customer relationships.

Identifiable net assets at fair value are \$400,000 + \$240,000 + \$600,000 + \$80,000 - \$300,000 = \$1,020,000. The consideration is the \$1,000,000 of cash plus the \$50,000 earn-out, or \$1,050,000. Goodwill is (\$1,050,000 + \$250,000) - \$1,020,000 = \$280,000. The \$30,000 of advisory fees is expensed.

</MultipleChoice>

---

## Related Topic: Joint Venture Formations {/* #related-topic-joint-venture-formations */}

<Picture name="partners" />

A newly formed **joint venture** is not a business combination, because no party obtains control. Under **ASC 805**, the joint venture applies a **new basis of accounting** in its own financial statements at formation. It measures its identifiable net assets at fair value (with the same exceptions as a business combination) and measures its total net assets at the fair value of 100% of its equity. Any excess is goodwill. If the identifiable net assets exceed the fair value of the equity, the difference is an adjustment to additional paid-in capital, not a bargain purchase gain.

Suppose Bear Co. and Panda Industries form a joint venture, and the fair value of 100% of its equity is \$3,000,000:

| On the joint venture's own books | If net assets are worth less | If net assets are worth more |
| --- | ---: | ---: |
| Fair value of 100% of the equity | \$3,000,000 | \$3,000,000 |
| Identifiable net assets at fair value | \$2,600,000 | \$3,200,000 |
| Difference | \$400,000 | \$200,000 |
| Where it goes | Goodwill | Additional paid-in capital |

<MultipleChoice id="MCQ-BAR-00623">

Grizzly Inc. and Polar Inc. form Kodiak Ventures, a joint venture they control jointly, by contributing businesses with net assets carried at \$4,100,000. The fair value of 100% of Kodiak's equity is \$5,000,000, and the fair value of its identifiable net assets is \$5,300,000. How should Kodiak report the \$300,000 difference in its own financial statements at formation?

- A gain on bargain purchase in its income statement
  > Forming a joint venture is not a business combination, because no party obtains control, so no bargain purchase gain arises. ASC 805-60 records the difference in equity.
- A deferred credit amortized into income over five years
  > No standard defers this difference and amortizes it into income. ASC 805-60 records it directly in additional paid-in capital.
- A reduction of the fair values of its noncurrent assets
  > Reducing noncurrent assets was how older standards handled an excess of fair value over cost in an acquisition. A joint venture measures its identifiable net assets at fair value and puts the difference in equity.
- [o] An adjustment to its additional paid-in capital
  > When the identifiable net assets exceed the fair value of the joint venture's equity, ASC 805-60 records the difference as an adjustment to additional paid-in capital, not as a gain.

Under ASC 805-60, a newly formed joint venture applies a new basis of accounting. It measures its identifiable net assets at fair value and its total net assets at the fair value of 100% of its equity, and any excess of that fair value over the identifiable net assets is goodwill. Here the identifiable net assets of \$5,300,000 exceed the \$5,000,000 fair value of the equity, so there is no goodwill, and the \$300,000 is an adjustment to additional paid-in capital. The venturers' \$4,100,000 carrying amounts play no role in the joint venture's new basis.

```drawing
id: FIG-BAR-01330
# Net assets worth more than the venture leave no goodwill
text: Bars to compare. Identifiable net assets, at fair value: $5,300,000. Where the $5,300,000 goes in equity: $5,000,000 (fair value of the venture) and $300,000 (paid-in capital, not a gain).
stack max=5300000 Identifiable net assets, at fair value
- gray 5300000 $5,300,000
stack max=5300000 Where the $5,300,000 goes in equity
- gray 5000000 $5,000,000 ;; Fair value of the venture
- green 300000 $300,000 ;; Paid-in capital, not a gain
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
| --- | --- |
| Business or asset acquisition | Screen test first; a business needs at least an input and a substantive process. Asset acquisitions have no goodwill or gain and capitalize transaction costs |
| Acquirer | The entity that obtains control; in a share exchange, weigh voting rights, board, management, and size (now including VIE acquirees under ASU 2025-03) |
| Consideration transferred | Cash plus fair value of shares, other assets, liabilities to former owners, and contingent consideration; transaction costs excluded |
| Goodwill | Consideration + fair value of NCI + fair value of any previously held interest - fair value of identifiable net assets |
| Bargain purchase | Reassess, then recognize the remaining excess as a gain in earnings |
| Noncontrolling interest | Measured at fair value (U.S. GAAP); presented in equity |
| Achieved in stages | Remeasure the previously held interest to fair value, with the gain or loss in earnings |
| Contingent consideration | Fair value at acquisition; liability-classified remeasured through earnings, equity-classified not remeasured |
| Measurement period | Up to one year; acquisition-date facts only; adjust goodwill in the current period, no restatement |
| Transaction costs | Expensed, except share and debt issuance costs |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00624">

On April 1, Year 1, Polar Inc. pays \$1,000,000 in cash and \$20,000 of legal costs for laboratory equipment with a fair value of \$300,000 and an in-process research and development project with a fair value of \$900,000 and no alternative future use. The set has no employees or substantive processes, so it is not a business. What amount should Polar recognize as expense on April 1, Year 1?

- \$0
  > This capitalizes the project, as a business combination would, at fair value. In an asset acquisition, in-process research and development with no alternative future use is expensed.
- \$20,000
  > This expenses the legal costs and capitalizes the project, as in a business combination. In an asset acquisition, transaction costs are part of the cost of the assets, and the project's share of that cost is expensed.
- [o] \$765,000
  > The project's 75% share (\$900,000 of \$1,200,000 of fair value) of the \$1,020,000 cost, which includes the legal costs, expensed because the project has no alternative future use.
- \$900,000
  > This expenses the project at its fair value. In an asset acquisition, the cost is allocated by relative fair value, and only the project's share of the cost is expensed.

Because the set is not a business, Polar accounts for an asset acquisition. Its cost is the \$1,000,000 price plus the \$20,000 of legal costs, or \$1,020,000, allocated by relative fair value: \$255,000 (25%) to the equipment and \$765,000 (75%) to the project. In-process research and development acquired in an asset acquisition is expensed unless it has an alternative future use, so Polar expenses \$765,000. In a business combination, by contrast, the project would be capitalized at its \$900,000 fair value and the legal costs expensed.

```drawing
id: FIG-BAR-01331
# The same project, bought with and without a business
text: A table. Legal costs, Not a business: Part of the cost; A business: Expensed. Recorded for the project, Not a business: $765,000; A business: $900,000. Then, Not a business: Expensed at once; A business: Kept as an asset.
table | Not a business | A business
- Legal costs | Part of the cost | Expensed
- Recorded for the project | $765,000 | $900,000
- Then | __Expensed at once__ | Kept as an asset
[phone]
table | No business | A business
- Legal costs | In the cost | Expensed
- The project | $765,000 | $900,000
- Then | __Expensed__ | An asset
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00625">

On January 1, Year 1, Kodiak Corp., a private company, pays \$3,000,000 for Cub Entertainment, whose recorded identifiable net assets have a fair value of \$2,200,000. Cub's unrecorded intangibles are contractual customer relationships that cannot be sold or licensed separately, worth \$300,000; a noncompete agreement, worth \$100,000; and a patent, worth \$200,000. Kodiak has elected the private company alternatives to subsume certain intangibles into goodwill and to amortize goodwill over 10 years. What carrying amount of goodwill, which is not impaired, should Kodiak report in its December 31, Year 1, balance sheet?

- \$180,000
  > This ignores the intangibles election and recognizes the customer relationships and the noncompete agreement apart from goodwill, since both arise from contracts, while still amortizing the \$200,000 of goodwill that remains (\$20,000 a year). Kodiak elected to subsume both into goodwill.
- [o] \$540,000
  > Goodwill of \$600,000 (\$3,000,000 less the \$2,200,000 of recorded net assets and the \$200,000 patent), less a year of amortization at \$60,000.
- \$600,000
  > This leaves goodwill unamortized. A private company that elects to subsume intangibles into goodwill must also amortize goodwill, here over 10 years.
- \$720,000
  > This also subsumes the patent into goodwill. The alternative covers only customer-related intangibles that cannot be sold or licensed separately and noncompete agreements; a patent is still recognized.

Under the private company alternative, Kodiak does not recognize customer-related intangibles that cannot be sold or licensed separately, or noncompete agreements, apart from goodwill; it still recognizes the patent, which arises from legal rights. Identifiable net assets are \$2,200,000 + \$200,000 = \$2,400,000, so goodwill is \$3,000,000 - \$2,400,000 = \$600,000. A private company that makes this election must also amortize goodwill, so Kodiak amortizes \$60,000 in Year 1, leaving \$540,000.

```drawing
id: FIG-BAR-01332
# Two intangibles disappear into goodwill
text: A bar. Kodiak's goodwill: $600,000: $200,000 (goodwill in any case), $300,000 (customer relationships) and $100,000 (noncompete). The $200,000 patent is recognized on its own.
stack max=600000 Kodiak's goodwill: $600,000
- gray 200000 $200,000 ;; Goodwill in any case
- green 300000 $300,000 ;; Customer relationships
- green 100000 $100,000 ;; Noncompete
small The $200,000 patent is recognized on its own.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00626">

On August 1, Year 1, Grizzly Inc. acquires Sun Bear Sporting by issuing 50,000 shares of its \$1 par common stock. Its share price is \$24 on that date and was \$26 on May 1, Year 1, when the deal was announced. Grizzly pays \$30,000 to register and issue the shares and \$45,000 of legal and advisory fees. What net amount should Grizzly record in additional paid-in capital for the share issue?

- [o] \$1,120,000
  > The shares' fair value in excess of par, 50,000 × (\$24 - \$1) = \$1,150,000, less the \$30,000 of registration and issuance costs.
- \$1,150,000
  > This expenses the \$30,000 of registration and issuance costs along with the legal fees. Costs to issue shares reduce additional paid-in capital.
- \$1,170,000
  > This deducts the issuance costs from the full \$1,200,000 fair value of the shares and leaves out common stock. The \$50,000 par value is credited to common stock.
- \$1,220,000
  > This values the shares at the \$26 price on the announcement date. Shares issued are measured at their fair value on the acquisition date, August 1.

Shares issued as consideration are measured at their fair value on the acquisition date: 50,000 × \$24 = \$1,200,000, of which \$50,000 is credited to common stock and \$1,150,000 to additional paid-in capital. Costs to register and issue the shares reduce additional paid-in capital, so the net amount is \$1,120,000. The \$45,000 of legal and advisory fees is expensed.

```drawing
id: FIG-BAR-01333
# Par and issue costs come out of what the shares are worth
text: A running total: 50,000 shares at $24, $1,200,000; to common stock, at par, minus $50,000; costs to issue the shares, minus $30,000; paid-in capital, $1,120,000.
bridge h=360 min=1000000 $
- (start) 50,000 shares // at $24 | 1200000
- To common // stock, at par | -50000
- Costs to issue // the shares | -30000
- (total) Paid-in // capital | 1120000
small The columns start at $1,000,000.
[phone]
table | Amount
- 50,000 shares at $24 | $1,200,000
- To common stock, at par | (50,000)
- Costs to issue the shares | (30,000)
- (total) Paid-in capital | $1,120,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00627">

Bear Co. owns 25% of Panda Industries, an equity method investment with a carrying amount of \$150,000 and a fair value of \$200,000. On July 1, Year 2, Bear pays \$540,000 in cash for the other 75% of Panda's shares in a forced sale. After reassessing its measurements, it confirms that Panda's identifiable net assets have a fair value of \$800,000. What amount should Bear recognize as a gain on bargain purchase?

- \$50,000
  > This is the gain on remeasuring Bear's 25% interest to fair value (\$200,000 - \$150,000), a separate gain recognized when control is obtained.
- [o] \$60,000
  > Identifiable net assets of \$800,000 exceed the \$540,000 paid plus the \$200,000 fair value of the previously held interest by \$60,000.
- \$110,000
  > This uses the \$150,000 carrying amount of the previously held interest. Bear remeasures that interest to fair value and uses the \$200,000 fair value in the comparison.
- \$260,000
  > This compares the net assets with the cash paid alone. The previously held interest is added to the consideration, at fair value, before the comparison.

In a business combination achieved in stages, Bear first remeasures its 25% interest to its \$200,000 fair value and recognizes a \$50,000 gain. A bargain purchase arises when the identifiable net assets exceed the consideration transferred plus the fair value of any previously held interest and of any noncontrolling interest (here, none): \$800,000 - (\$540,000 + \$200,000) = \$60,000, recognized in earnings on July 1, Year 2. Bear's earnings therefore include \$110,000 of gains in total: \$50,000 from the remeasurement and \$60,000 from the bargain purchase.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00628">

On January 1, Year 1, Polar Inc. pays \$900,000 for 75% of the shares of Kodiak Corp. It records provisional goodwill of \$180,000, based on fair values of \$280,000 for the 25% noncontrolling interest and \$1,000,000 for Kodiak's identifiable net assets. On May 1, an appraisal shows that a Kodiak building was worth \$60,000 less on January 1 than its provisional amount. On November 1, a fire causes a \$30,000 loss at a Kodiak warehouse. Goodwill is not impaired. What amount should Polar report as goodwill in its December 31, Year 1, consolidated balance sheet?

- \$120,000
  > This moves goodwill the wrong way. A lower fair value for the building decreases the identifiable net assets, which increases goodwill.
- \$225,000
  > This adds only Polar's 75% share of the \$60,000 adjustment. Because the noncontrolling interest is measured at fair value, goodwill is the whole residual, and the full adjustment goes to goodwill.
- [o] \$240,000
  > The appraisal is a measurement period adjustment: identifiable net assets fall to \$940,000, and goodwill rises to \$1,180,000 - \$940,000.
- \$270,000
  > This also adds the \$30,000 fire loss to goodwill. The fire happened after the acquisition date, so it is a loss in earnings, not new information about January 1.

Goodwill is the consideration plus the fair value of the noncontrolling interest, less the identifiable net assets: \$900,000 + \$280,000 = \$1,180,000, less \$1,000,000 provisionally, or \$180,000. The appraisal, received within one year, gives new information about the building's value on the acquisition date, so identifiable net assets fall to \$940,000 and goodwill rises to \$240,000. The fire is a post-acquisition event, recognized in Year 1 earnings.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00629">

On June 1, Year 1, Polar Inc. acquires all of the shares of Kodiak Corp. for \$1,200,000 in cash. Under the agreement, the sellers must return \$100,000 of the price to Polar if Kodiak's Year 1 revenue falls short of a target. On June 1, the fair value of Polar's right to the refund is \$30,000. Polar also pays \$25,000 of legal fees for the deal. What amount should Polar report as the consideration transferred?

- \$1,100,000
  > This subtracts the full \$100,000 the sellers might return. The right is measured at its acquisition-date fair value, which reflects the chance that the target is missed.
- [o] \$1,170,000
  > The \$1,200,000 paid less the \$30,000 fair value of Polar's right to get part of the price back.
- \$1,200,000
  > This ignores the right because the refund is uncertain. Contingent consideration, including a right to the return of consideration, is recognized at fair value whatever the probability.
- \$1,230,000
  > This adds the right as if it were an earn-out owed to the sellers. A right to get consideration back is an asset of the acquirer, so it reduces the consideration transferred.

Contingent consideration is usually an obligation to pay more, but it can be a right to the return of consideration already paid. Either way, it is recognized at its acquisition-date fair value as part of the consideration transferred. Polar recognizes the \$30,000 right as an asset, so the consideration transferred is \$1,200,000 - \$30,000 = \$1,170,000. The \$25,000 of legal fees is expensed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00630">

On March 1, Year 1, Panda Industries acquires all of Kodiak Corp. and records provisional goodwill of \$500,000. On November 30, Year 1, an appraisal shows that Kodiak's equipment was worth \$30,000 less on March 1 than its provisional amount. On April 30, Year 2, after Panda has completed its acquisition accounting, a second appraisal shows that Kodiak's customer list was worth \$40,000 more on March 1 than recorded; the original measurement was not an error. Goodwill is not impaired. What amount should Panda report as goodwill in its December 31, Year 2, balance sheet?

- \$470,000
  > This moves goodwill the wrong way for the equipment. A lower fair value for an acquired asset decreases the identifiable net assets, which increases goodwill.
- \$490,000
  > This also lowers goodwill for the customer list appraisal. That appraisal came more than one year after the acquisition date, and the original amount was not an error, so the acquisition accounting is not revised.
- \$500,000
  > This makes no adjustment for the equipment appraisal. It gave new information about March 1 within the measurement period, so it adjusts goodwill.
- [o] \$530,000
  > Only the November appraisal is a measurement period adjustment: equipment falls by \$30,000, and goodwill rises by the same amount.

The measurement period ends when the acquirer has the information it was seeking, and it can never last more than one year from the acquisition date. The November 30, Year 1, appraisal falls within it and reflects facts that existed on March 1, so goodwill rises by \$30,000 to \$530,000. The April 30, Year 2, appraisal comes more than one year after the acquisition, and Panda's original measurement was not an error, so the acquisition accounting is not revised, and goodwill stays at \$530,000.

```drawing
id: FIG-BAR-01334
# The second appraisal comes after the door has closed
text: A timeline. A period: Measurement period, one year at most. March 1, Year 1: Goodwill: $500,000. November 30: $30,000 more goodwill. April 30, Year 2: No change.
timeline 0..16
- span green 0..12 Measurement period, one year at most
- 0 w=300 March 1, Year 1 ;; Goodwill: $500,000
- 9 w=340 November 30 ;; $30,000 more goodwill
- 14 w=380 April 30, Year 2 ;; No change
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00631">

Bear Co. and an unrelated company form Sun Bear Ventures, a joint venture that they control jointly, by contributing businesses to it. On the formation date, the fair value of 100% of Sun Bear Ventures' equity is \$8,000,000, and the fair value of its identifiable net assets is \$7,400,000. The two venturers carried the contributed net assets at \$5,000,000. What amount should Sun Bear Ventures report as goodwill in its own financial statements at formation?

- \$0
  > This carries over the venturers' basis, with no new basis. A newly formed joint venture applies a new basis of accounting, and the excess of its equity's fair value over its identifiable net assets is goodwill.
- [o] \$600,000
  > The \$8,000,000 fair value of 100% of the joint venture's equity less the \$7,400,000 fair value of its identifiable net assets.
- \$2,400,000
  > This is the step-up of the identifiable net assets from the venturers' carrying amounts to fair value. Goodwill is the excess of the equity's fair value over the fair value of the identifiable net assets.
- \$3,000,000
  > This compares the equity's fair value with the venturers' \$5,000,000 carrying amounts. The joint venture measures its identifiable net assets at fair value, so goodwill is only the excess over \$7,400,000.

Under ASC 805-60, a newly formed joint venture measures its identifiable net assets at fair value and its total net assets at the fair value of 100% of its equity. The \$8,000,000 - \$7,400,000 = \$600,000 excess is goodwill. Had the identifiable net assets exceeded the equity's fair value, the difference would have been an adjustment to additional paid-in capital.

</MultipleChoice>
