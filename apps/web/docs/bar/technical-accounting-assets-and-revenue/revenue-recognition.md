---
uid: bar-revenue-recognition
description: "ASC 606 in depth: performance obligations, variable consideration, and common contract scenarios. Free BAR chapter with practice questions."
---

# Revenue Recognition

<Picture name="contract" />

FAR tests whether you can apply the five-step revenue model in ASC 606. BAR assumes you can, and asks the harder practical question: given a real contract, or a report built from a company's revenue data, has revenue been recognized in the right amount and at the right time? The 2027 BAR blueprint (Area II, Group C) puts it in two tasks: interpret agreements and supporting documents to determine the amount and timing of revenue, and interpret data analytics output to detect, investigate, and resolve discrepancies such as errors, outliers, and unexpected contract terms. This chapter reviews the model briefly, works through the judgment calls that contracts force on you, and then turns to spotting revenue errors in data. For the full five-step model, contract costs, and arrangements such as warranties, rights of return, and bill-and-hold sales, see the FAR chapter [Revenue Recognition (ASC 606)](../../far/special-topics-and-transactions/revenue-recognition.md).

---

## The Five-Step Model in Brief {/* #the-five-step-model-in-brief */}

ASC 606 applies one framework to every contract with a customer. The idea behind it is that revenue should reflect the transfer of promised goods or services to customers, in an amount that reflects what the entity expects to be entitled to in exchange.

| Step | Core question | Where BAR questions focus |
| --- | --- | --- |
| **1. Identify the contract** | Is there an enforceable contract that meets the five criteria? | Missing terms, side letters, unapproved changes, doubtful collection |
| **2. Identify the performance obligations** | Which promises are distinct? | Whether bundled deliverables should be combined |
| **3. Determine the transaction price** | How much does the entity expect to receive? | Variable consideration and the constraint |
| **4. Allocate the transaction price** | How is the price split among the obligations? | Relative standalone selling prices, discounts, bonuses |
| **5. Recognize revenue** | When does control transfer? | Over time or at a point in time, and how to measure progress |

The five contract criteria in Step 1 are that the parties have approved the contract and are committed to it, each party's rights are identifiable, the payment terms are identifiable, the contract has commercial substance, and collection of substantially all of the consideration is probable. BAR questions rarely ask you to list the steps. They give you a contract and ask for the revenue figure, the recognition pattern, or the reason a company's treatment is wrong.

```drawing
# The five-step ASC 606 pipeline from contract inception to revenue
text: Five-step ASC 606 revenue recognition pipeline showing how each step feeds the next. Step 1 (Contract): verify the five contract criteria including probable collectibility, side letters, and approved changes. Step 2 (Obligations): apply the two-part distinct test to split or combine bundled promises. Step 3 (Price): determine transaction price including variable consideration and the reversal constraint. Step 4 (Allocate): split the transaction price across obligations using relative standalone selling prices (SSP), discounts, and bonuses. Step 5 (Recognize): recognize revenue as control transfers either over time or at a point in time.
svg h=350
<circle cx="170" cy="46" r="26" fill="var(--text)" />
<text x="170" y="58" text-anchor="middle" fill="var(--page)" font-weight="600">1</text>
<rect x="30" y="92" width="280" height="176" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="170" y="150" text-anchor="middle" font-weight="600">Contract</text>
<text x="170" y="198" text-anchor="middle" class="ax sm">5 criteria</text>
<text x="170" y="238" text-anchor="middle" class="ax sm">collectibility</text>
<path d="M318 180H354" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M342 169L356 180L342 191" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<circle cx="505" cy="46" r="26" fill="var(--text)" />
<text x="505" y="58" text-anchor="middle" fill="var(--page)" font-weight="600">2</text>
<rect x="365" y="92" width="280" height="176" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="505" y="150" text-anchor="middle" font-weight="600">Obligations</text>
<text x="505" y="198" text-anchor="middle" class="ax sm">Distinct test</text>
<text x="505" y="238" text-anchor="middle" class="ax sm">split or combine</text>
<path d="M653 180H689" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M677 169L691 180L677 191" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<circle cx="840" cy="46" r="26" fill="var(--text)" />
<text x="840" y="58" text-anchor="middle" fill="var(--page)" font-weight="600">3</text>
<rect x="700" y="92" width="280" height="176" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="840" y="150" text-anchor="middle" font-weight="600">Price</text>
<text x="840" y="198" text-anchor="middle" class="ax sm">Variable pay</text>
<text x="840" y="238" text-anchor="middle" class="ax sm">and constraint</text>
<path d="M988 180H1024" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M1012 169L1026 180L1012 191" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<circle cx="1175" cy="46" r="26" fill="var(--text)" />
<text x="1175" y="58" text-anchor="middle" fill="var(--page)" font-weight="600">4</text>
<rect x="1035" y="92" width="280" height="176" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="1175" y="150" text-anchor="middle" font-weight="600">Allocate</text>
<text x="1175" y="198" text-anchor="middle" class="ax sm">Relative SSP</text>
<text x="1175" y="238" text-anchor="middle" class="ax sm">discounts</text>
<path d="M1323 180H1359" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M1347 169L1361 180L1347 191" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<circle cx="1510" cy="46" r="26" fill="var(--green)" />
<text x="1510" y="58" text-anchor="middle" fill="var(--page)" font-weight="600">5</text>
<rect x="1370" y="92" width="280" height="176" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1510" y="150" text-anchor="middle" fill="var(--green)" font-weight="600">Recognize</text>
<text x="1510" y="198" text-anchor="middle" class="sm">Over time or</text>
<text x="1510" y="238" text-anchor="middle" class="sm">point in time</text>
<text x="840" y="324" text-anchor="middle" class="ax sm">Every step feeds the next: errors in obligations or price cascade straight into reported revenue</text>
[phone]
svg h=620 w=820
<path d="M56 66V530" stroke="var(--line)" stroke-width="4" fill="none" />
<circle cx="56" cy="66" r="26" fill="var(--text)" />
<text x="56" y="78" text-anchor="middle" fill="var(--page)" font-weight="600">1</text>
<rect x="110" y="20" width="680" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="140" y="60" font-weight="600">Identify the contract</text>
<text x="140" y="98" class="ax sm">5 criteria, side letters, collection</text>
<circle cx="56" cy="182" r="26" fill="var(--text)" />
<text x="56" y="194" text-anchor="middle" fill="var(--page)" font-weight="600">2</text>
<rect x="110" y="136" width="680" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="140" y="176" font-weight="600">Identify obligations</text>
<text x="140" y="214" class="ax sm">Distinct test: split or combine</text>
<circle cx="56" cy="298" r="26" fill="var(--text)" />
<text x="56" y="310" text-anchor="middle" fill="var(--page)" font-weight="600">3</text>
<rect x="110" y="252" width="680" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="140" y="292" font-weight="600">Determine price</text>
<text x="140" y="330" class="ax sm">Variable pay and constraint</text>
<circle cx="56" cy="414" r="26" fill="var(--text)" />
<text x="56" y="426" text-anchor="middle" fill="var(--page)" font-weight="600">4</text>
<rect x="110" y="368" width="680" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="140" y="408" font-weight="600">Allocate price</text>
<text x="140" y="446" class="ax sm">Relative SSP, discounts, bonuses</text>
<circle cx="56" cy="530" r="26" fill="var(--green)" />
<text x="56" y="542" text-anchor="middle" fill="var(--page)" font-weight="600">5</text>
<rect x="110" y="484" width="680" height="92" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="140" y="524" fill="var(--green)" font-weight="600">Recognize revenue</text>
<text x="140" y="562" class="sm">Control: over time or point in time</text>
<text x="410" y="608" text-anchor="middle" class="ax sm">ASC 606 five-step revenue recognition pipeline</text>
```

<MultipleChoice id="MCQ-BAR-00502">

Polar Inc. and Grizzly Inc. approve and commit to a contract under which Polar will deliver equipment to Grizzly for \$500,000. The contract states each party's rights and the payment terms. Which of the following additional facts would keep it from qualifying as a contract with a customer under Step 1?

- Grizzly has not yet paid any part of the price
  > Payment is not one of the criteria. A contract can exist before the customer pays anything.
- The price includes a bonus for early delivery
  > A bonus is variable consideration, which Step 3 deals with when it determines the transaction price. It does not keep a contract from existing.
- The deal bundles the equipment with two years of on-site service
  > Several promises in one contract are sorted out in Step 2, which identifies the performance obligations. They do not keep a contract from existing.
- [o] Collecting substantially all of the price is not probable
  > Collection of substantially all of the consideration must be probable. Until it is, there is no contract to which the rest of the model applies.

Step 1 requires five things: the parties have approved the contract and are committed to it, each party's rights are identifiable, the payment terms are identifiable, the contract has commercial substance, and collection of substantially all of the consideration is probable. Doubtful collection fails the last criterion. Unpaid amounts, variable consideration, and bundled promises are all normal features of contracts that the later steps handle.

</MultipleChoice>

### Arrangements That Fail Step 1 {/* #arrangements-that-fail-step-1 */}

<Picture name="signing" />

When an arrangement fails one of the five criteria, most often because collection is not probable, the rest of the model does not apply, and cash the seller receives is not revenue just because it is in hand. The seller recognizes consideration it has received as revenue only when one of three events has occurred:

1. The seller has no remaining obligation to transfer goods or services, and all, or substantially all, of the promised consideration has been received and is nonrefundable.
2. The contract has been terminated, and the consideration received is nonrefundable.
3. The seller has transferred control of the goods or services the consideration relates to, has stopped transferring goods or services and has no obligation to transfer more, and the consideration received is nonrefundable.

Until one of these occurs, any consideration received is a liability. The seller keeps reassessing the arrangement, and if the criteria are met later, it applies the five-step model from that date.

The test also works in the other direction. Once a contract meets the criteria, the seller does not reassess them unless there is a significant change in facts and circumstances, such as a sharp deterioration in the customer's ability to pay. If collection of the consideration for the remaining goods or services is then no longer probable, the seller stops recognizing revenue for future transfers. Revenue already recognized is not reversed; the related receivable is evaluated for credit losses instead.

Suppose Bear Co. agrees to provide monthly maintenance to a struggling customer for \$10,000 a month, and collection is not probable from the start. Bear performs for three months and collects \$12,000, which is nonrefundable. Bear is still obligated to keep servicing the customer and has received only part of the consideration, so none of the three events has occurred, and Bear reports the \$12,000 as a liability.

<MultipleChoice id="MCQ-BAR-00503">

In Year 1, Panda Industries agrees to sell Kodiak Corp. 10 machines for \$50,000 each, although collection of substantially all of the price is not probable. Panda delivers 4 machines, and Kodiak pays \$50,000 toward them, which is nonrefundable, and a \$10,000 deposit, refundable if Panda does not deliver all 10. After Kodiak misses payments, Panda stops delivering and has no obligation to deliver more. What amount of revenue should Panda recognize for Year 1?

- \$0
  > This waits until substantially all of the consideration is received or the contract is terminated. Revenue is also recognized when the seller has transferred the goods the payment relates to, has stopped transferring and has no obligation to transfer more, and the payment is nonrefundable.
- [o] \$50,000
  > Panda has transferred the 4 machines, has stopped delivering with no obligation to deliver more, and the \$50,000 it received for them is nonrefundable.
- \$60,000
  > This includes the deposit. Panda has stopped delivering, so it must refund the deposit, which remains a liability.
- \$200,000
  > This recognizes revenue for the 4 machines delivered as if the arrangement were a contract. Because collection is not probable, it fails Step 1, and only nonrefundable consideration received can become revenue.

Because collection was not probable at inception, the arrangement fails Step 1, and Panda can recognize consideration received as revenue only when one of three events occurs. The third has: Panda has transferred control of the machines the payment relates to, has stopped transferring goods and has no obligation to transfer more, and the \$50,000 it received is nonrefundable. The refundable \$10,000 deposit is a liability.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00504">

On January 1, Year 1, Grizzly Inc. contracts to clean Polar Inc.'s offices for two years at \$20,000 a month, and collection is probable. Polar pays for January through June. On October 1, its ability to pay deteriorates significantly, so collection for the remaining services is no longer probable, and Grizzly expects only \$15,000 of the \$60,000 owed for July through September. Grizzly cleans through December, but Polar pays nothing more. What amount of revenue should Grizzly recognize for Year 1?

- \$120,000
  > This reverses the revenue for July through September. Revenue already recognized is not reversed when collectibility changes; the unpaid receivable is evaluated for credit losses instead.
- \$135,000
  > This reduces revenue by the expected credit loss on the receivable (\$60,000 - \$15,000). A credit loss on a receivable is reported as an expense, not as a reduction of revenue.
- [o] \$180,000
  > Revenue for January through September, nine months at \$20,000. From October 1, the arrangement no longer meets Step 1, so Grizzly stops recognizing revenue for further services.
- \$240,000
  > This keeps recognizing revenue for October through December. After the significant change, collection is no longer probable, so Grizzly stops recognizing revenue for future services.

A contract that met the Step 1 criteria is reassessed only after a significant change in facts and circumstances, such as Polar's sudden loss of its ability to pay. Grizzly then stops recognizing revenue for the remaining services, because collection of that consideration is no longer probable. The \$180,000 recognized for January through September stands, and Grizzly evaluates the \$60,000 receivable for credit losses, recognizing a \$45,000 credit loss expense rather than reducing revenue.

</MultipleChoice>

---

## Counting Performance Obligations {/* #counting-performance-obligations */}

<Picture name="delivery-truck" />

Reading a contract and deciding **how many performance obligations** it contains is the most heavily tested skill in this area, because every later step depends on it. A promised good or service is a separate performance obligation only if it is **distinct**, and it is distinct only if both of these are true:

1. It is **capable of being distinct**: the customer can benefit from it on its own or together with resources readily available to it.
2. It is **distinct within the context of the contract** (separately identifiable): the promise to transfer it is separable from the other promises.

```mermaid
graph TD
    A["Is the good or service<br/>capable of being distinct?"] -->|Yes| B["Is it separately identifiable<br/>within the contract?"]
    A -->|No| D["Combine with other<br/>promises into a single<br/>performance obligation"]
    B -->|Yes| C["Separate<br/>performance obligation"]
    B -->|No| D
    style C fill:#b4efbf,stroke:#333
    style D fill:#ffd2cc,stroke:#333
```

The second test fails, and the promises are combined, when the seller provides a **significant integration service** that uses the items as inputs to one combined output, when one item **significantly modifies or customizes** another, or when the items are **highly interdependent** so that each significantly affects the other.

<MultipleChoice id="MCQ-BAR-00505">

Bear Co. signs four contracts, each with a different customer. In which contract are the two promised items combined into a single performance obligation?

- A machine plus routine installation that other vendors offer
  > Routine installation that other vendors also perform does not modify the machine, so the machine and the installation are each distinct.
- [o] Software plus implementation that heavily customizes it
  > When one item significantly modifies or customizes another, the two are not separately identifiable within the contract, so they are combined.
- A software license plus two years of standard support
  > Standard support that is sold separately and not tied to any customization is distinct from the license.
- Equipment plus an operator course sold separately
  > A training course sold separately that does not change the equipment is distinct from it.

A promised good or service is a separate performance obligation only if it is capable of being distinct and separately identifiable within the contract. Every item here passes the first test. The second fails when the seller provides a significant integration service, when one item significantly modifies or customizes another, or when the items are highly interdependent. Only the implementation that heavily customizes the software meets one of those conditions.

</MultipleChoice>

### Example: Bear Co. Software Bundle {/* #example-bear-co-software-bundle */}

Bear Co. sells Panda Industries a software license, implementation services, and two years of post-contract support (PCS) for \$500,000. The implementation significantly customizes the software to fit Panda's operations.

| Deliverable | Capable of being distinct? | Separately identifiable? | Conclusion |
| --- | --- | --- | --- |
| Software license | Yes (it runs on its own) | No (the implementation significantly modifies it) | Combined with implementation |
| Implementation | Yes (other firms offer it) | No (it customizes the license) | Combined with license |
| PCS (2 years) | Yes (sold separately) | Yes (standard support, not tied to the customization) | Separate obligation |

The contract has **two** performance obligations: the customized software (license plus implementation) and PCS. Implementation that a third party could perform still passes the first test, but significant customization makes it fail the second. If the implementation were routine setup instead, the contract would have three performance obligations.

<MultipleChoice id="MCQ-BAR-00506">

Grizzly Inc. contracts to build a production line for Panda Industries for \$9,000,000. It will supply six machines, install them, write their control software, and integrate them into a working line that meets Panda's output specifications. It will also provide a standard training course, which does not change the line, and three years of remote monitoring. Grizzly sells the machines, training, and monitoring separately, and other firms offer installation. How many performance obligations does the contract contain?

- 1
  > This combines everything in the contract because it has one price. The training and the monitoring are sold separately and are not inputs to the line, so each is a separate performance obligation.
- 2
  > This combines the training with the production line because the course is about the line. A standard course sold separately that does not modify the line is distinct.
- [o] 3
  > The machines, installation, and software are inputs to the integrated line Grizzly has promised, so they form one performance obligation. The training and the monitoring are each distinct.
- 10
  > This counts each machine, the installation, and the software separately. Each is capable of being distinct, but Grizzly's significant integration service makes them inputs to one combined output, so they are not separately identifiable.

A promise is a separate performance obligation only if it is capable of being distinct and separately identifiable within the contract. The machines, installation, and software each pass the first test, but Grizzly's significant integration service combines them into one output, the working line, so together they are one performance obligation. The training and the monitoring are sold separately and do not modify or depend on the integration, so each is distinct. The monitoring is a series of similar services over three years and counts as one performance obligation. The total is three.

</MultipleChoice>

---

## Variable and Noncash Consideration {/* #variable-and-noncash-consideration */}

### Estimating Variable Consideration {/* #estimating-variable-consideration */}

Many contracts include consideration that depends on future events: discounts, rebates, refunds, performance bonuses, penalties, and rights of return. The entity estimates the variable amount using whichever of two methods better predicts what it will receive:

| Method | How it works | Best used when |
| --- | --- | --- |
| **Expected value** | Probability-weighted sum of the possible amounts | There are many possible outcomes, often across many similar contracts |
| **Most likely amount** | The single most likely amount | There are only two possible outcomes, such as a bonus that is earned or not |

<MultipleChoice id="MCQ-BAR-00507">

Kodiak Corp. agrees to redesign Panda Industries' supply chain for a fixed fee of \$500,000 plus an incentive fee based on the cost savings Panda achieves in the first year. Based on many similar contracts, Kodiak estimates the incentive fee as follows:

| Incentive fee | Probability |
|---:|---:|
| \$0 | 10% |
| 40,000 | 30% |
| 80,000 | 40% |
| 120,000 | 20% |

Kodiak concludes that it is probable that a significant reversal of the estimated amount will not occur. What transaction price should Kodiak use for the contract?

- \$500,000
  > This leaves out the incentive fee. Kodiak has concluded that a significant reversal of its estimate probably will not occur, so the constraint does not exclude the estimated fee.
- \$560,000
  > This adds a simple average of the four possible fees (\$60,000), ignoring their probabilities. The expected value weights each outcome by its probability.
- [o] \$568,000
  > The fixed fee plus the expected value of the incentive fee: \$40,000 × 30% + \$80,000 × 40% + \$120,000 × 20% = \$68,000.
- \$580,000
  > This adds the most likely amount (\$80,000), the method suited to two possible outcomes. With a range of outcomes and many similar contracts, the expected value better predicts the fee.

When variable consideration has many possible outcomes and the entity has many similar contracts, the expected value, a probability-weighted sum of the outcomes, is the better estimate: \$0 × 10% + \$40,000 × 30% + \$80,000 × 40% + \$120,000 × 20% = \$68,000. The constraint does not limit it, so the transaction price is \$500,000 + \$68,000 = \$568,000.

</MultipleChoice>

#### Implicit Price Concessions {/* #implicit-price-concessions */}

<Picture name="government" />

The stated price is not always the price. If the seller's customary business practices, published policies, or specific statements lead the customer to expect that the seller will accept less than the contract price, or other facts show that the seller intends to offer a concession when it enters into the contract, the consideration is variable even though the contract states a fixed amount. The concession the seller expects to grant is an implicit price concession, and it reduces the transaction price.

The distinction matters because a shortfall in collections can have two causes that are reported in different places. An amount the seller expects not to collect because it will grant a concession reduces revenue. An amount it expects not to collect because the customer may be unable to pay is credit risk: revenue is recognized at the transaction price, and the expected shortfall is a credit loss under ASC 326, reported as an expense. The Step 1 collectibility test is also applied to the price after expected concessions, so a planned concession does not by itself make collection doubtful.

Suppose Grizzly Inc. sells \$500,000 of equipment to a customer in a new market. Grizzly knows the customer will ask for a price reduction and plans to accept \$400,000 to build the relationship. Grizzly also expects that 5% of the \$400,000 may not be collected because of the customer's finances. Grizzly recognizes \$400,000 of revenue and a \$20,000 credit loss.

<MultipleChoice id="MCQ-BAR-00508">

Polar Inc. sells \$800,000 of equipment to a distributor in a new region, where its practice is to accept less than the invoiced price to build relationships. Polar expects to accept \$720,000. Because of the distributor's finances, it also expects that 2% of that amount may not be collected, although collection of substantially all of it is probable. What amount of revenue should Polar recognize on the sale?

- \$705,600
  > This also deducts the expected credit loss (2% × \$720,000 = \$14,400). Amounts not expected to be collected because of the customer's credit risk are a credit loss expense, not a reduction of revenue.
- [o] \$720,000
  > The invoiced price less the implicit price concession Polar expects to grant. The expected credit loss is reported separately as an expense.
- \$784,000
  > This reverses the two effects: it reduces revenue for the credit risk (2% × \$800,000) and treats the concession as a credit loss. The concession reduces the transaction price, and the credit risk does not.
- \$800,000
  > This recognizes the invoiced price and treats the expected \$80,000 shortfall as a credit loss. Polar intends to accept less as a business practice, so the shortfall is an implicit price concession that reduces the transaction price.

Polar's practice of accepting less than the invoiced price makes the consideration variable: the \$80,000 it expects to concede is an implicit price concession, so the transaction price is \$720,000. The 2% it may not collect because of the distributor's finances is credit risk, not a concession, so Polar recognizes \$720,000 of revenue and a separate credit loss of \$14,400.

</MultipleChoice>

### The Constraint {/* #the-constraint */}

<Picture name="packages" />

The estimate is then **constrained**: variable consideration is included in the transaction price only to the extent it is **probable that a significant reversal** of cumulative revenue will not occur once the uncertainty is resolved. The risk of a reversal is higher when the amount depends on factors outside the entity's influence (such as market prices or weather), when the uncertainty will last a long time, when the entity has limited experience with similar contracts, or when the range of possible outcomes is broad.

<MultipleChoice id="MCQ-BAR-00509">

On January 1, Year 1, Kodiak Corp. begins managing an investment fund for a base fee of \$250,000 a year plus, at the end of Year 2, 20% of the fund's return above a market benchmark over the two years. The return is highly volatile. Measured at December 31, Year 1, the incentive fee would be \$400,000, and Kodiak estimates a 50% chance of earning about that amount and a 50% chance of earning nothing. What amount of revenue should Kodiak recognize for Year 1?

- [o] \$250,000
  > The base fee for Year 1. The incentive fee depends on market prices outside Kodiak's influence, and the uncertainty lasts another year, so the constraint keeps it out of the transaction price.
- \$350,000
  > This includes the expected value of the incentive fee (\$200,000) in the transaction price and recognizes half of the total: (\$500,000 + \$200,000) × 50%. The constraint excludes the incentive fee.
- \$450,000
  > This includes the incentive fee as measured at the end of Year 1 (\$400,000) and recognizes half of the total: (\$500,000 + \$400,000) × 50%. The fee can still fall to zero, so it is excluded.
- \$650,000
  > This treats the incentive fee measured at the end of Year 1 as earned. The fee is not known until the end of Year 2, and until then it is variable consideration subject to the constraint.

Variable consideration goes into the transaction price only to the extent it is probable that a significant reversal of cumulative revenue will not occur. An incentive fee based on a fund's market return is the standard case that fails that test: the amount depends on market prices outside Kodiak's influence, the uncertainty lasts until the end of Year 2, and the possible outcomes range from \$0 to well above \$400,000. Kodiak's transaction price is the \$500,000 base fee, and it recognizes \$250,000 in Year 1. It adds the incentive fee when the uncertainty resolves.

</MultipleChoice>

#### Updating the Estimate Each Period {/* #updating-the-estimate-each-period */}

The estimate of variable consideration is not fixed at contract inception. At the end of each reporting period, the seller updates it, including its assessment of the constraint, to reflect the facts at that date. The part of a change that relates to goods or services already transferred is recognized as revenue, or as a reduction of revenue, in the period of the change. The result is a cumulative catch-up in the current period; earlier periods are not restated.

Retroactive volume rebates show how this works. Suppose Bear Co. sells a product to Polar Inc. for \$100 a unit, and if Polar buys more than 1,000 units in the year, the price of every unit bought that year falls to \$90. Bear invoices \$100 a unit and will pay any rebate after year-end. In the first quarter Polar buys 150 units, and Bear expects Polar to fall short of 1,000 units, so it recognizes 150 × \$100 = \$15,000. In the second quarter Polar buys 500 units, and after acquiring another company it is now expected to pass 1,000 units. Bear recognizes second-quarter revenue of 500 × \$90 = \$45,000, less \$1,500 (150 × \$10) for the first-quarter units now expected to earn the rebate, or \$43,500. It also records a refund liability for the rebate it expects to pay on all 650 units sold so far:

```journal
Second quarter
Dr. Accounts Receivable[a] 50,000
Cr. Sales Revenue[r] 43,500
Cr. Refund Liability[l] 6,500
```

<MultipleChoice id="MCQ-BAR-00510">

Kodiak Corp. sells Grizzly Inc. a part for \$200 a unit, or \$180 for every unit bought in the calendar year if Grizzly buys more than 5,000. In the first quarter, Grizzly bought 1,000 units, and Kodiak, expecting it to pass 5,000, recognized revenue at \$180 a unit and a refund liability. In the second quarter, Grizzly bought 2,000. Kodiak now expects only 4,000 for the year, and it is probable that a significant reversal will not occur at \$200 a unit. What amount of revenue should Kodiak recognize for the second quarter?

- \$340,000
  > This makes the first-quarter catch-up in the wrong direction (2,000 × \$180 - \$20,000). Kodiak now expects to keep the full \$200 on the first-quarter units, so their revenue increases.
- \$360,000
  > This keeps the original estimate and recognizes \$180 a unit. The estimate of variable consideration is updated at the end of each period.
- \$400,000
  > This applies the \$200 price to the second-quarter units only. The \$20 a unit no longer expected to be refunded on the 1,000 first-quarter units is also recognized in the period of the change.
- [o] \$420,000
  > The 2,000 second-quarter units at \$200 (\$400,000) plus a catch-up of 1,000 × \$20 = \$20,000 for the first-quarter units, whose refund liability is reversed.

Kodiak updates its estimate of the transaction price at the end of each period. Grizzly is no longer expected to earn the rebate, so every unit is now priced at \$200. The change for units already delivered is recognized in the period of the change, not by restating the first quarter: \$400,000 for the second-quarter units plus \$20,000 for the first-quarter units, or \$420,000. The \$20,000 refund liability recorded in the first quarter is reversed.

</MultipleChoice>

### Example: Bear Co. Performance Bonus {/* #example-bear-co-performance-bonus */}

<Picture name="patent-seal-vault" />

Bear Co. agrees to a consulting engagement with Polar Inc. for a base fee of \$200,000, plus a \$50,000 bonus if the project is finished by March 31. Bear Co. estimates a 90% chance of finishing on time, based on a strong record on similar projects.

The expected value would be \$50,000 × 90% = \$45,000, but that amount cannot actually occur: Bear Co. will receive either \$50,000 or nothing. Because the outcome is binary, the **most likely amount** (\$50,000) is the better estimate. Given its track record, Bear Co. concludes that it is probable a significant reversal will **not** occur, so the constraint does not limit the estimate. Note which way the test runs: the entity must judge that a reversal probably will not happen, a higher bar than judging that a reversal is merely not probable. The transaction price is \$200,000 + \$50,000 = \$250,000.

```drawing
# Binary bonus: most likely amount beats an impossible expected value
text: Variable consideration comparison and two-step rule for Bear Co.'s consulting contract with Polar Inc. ($200,000 base fee plus a $50,000 bonus with a 90% chance of finishing on time). Because Bear receives either $200,000 (late, 10%) or $250,000 (on time, 90%) and can never receive the $245,000 expected value, the most likely amount ($250,000) is the better estimate. Under the constraint, variable consideration enters the transaction price only to the extent it is probable that a significant reversal of cumulative revenue will not occur; Bear's strong track record clears that bar, setting the transaction price at $250,000.
[left 50]
columns h=370 $
- gray If late // (10% chance) | 200000
- dark Expected value // (cannot occur) | 245000
- green Most likely // (90%, chosen) | 250000
small Bear receives either $200k or $250k, never $245k.
[right]
buckets
- Step A: Estimate ;; Match payoff shape
  - Expected value: probability-weighted sum across many possible outcomes
  - Most likely amount: single best outcome for binary yes/no bonuses
- Step B: Constrain ;; Reversal check
  - Include only if probable a significant reversal will not occur
  - Bear's track record clears the bar ($50k included)
[phone]
columns h=340 $
- gray Late // (10%) | 200000
- dark Expected // (impossible) | 245000
- green Most likely // (chosen) | 250000
buckets
- Step A: Estimate ;; Match the payoff shape
  - Expected value for many outcomes; most likely amount for two binary outcomes
- Step B: Constrain ;; Reversal check
  - Include only if probable a significant reversal will not occur ($50k passes)
```

<MultipleChoice id="MCQ-BAR-00511">

Grizzly Inc. agrees to install an inventory system for Polar Inc. for \$300,000. Polar will pay a \$60,000 bonus if the system is running by June 30, and Grizzly will pay a \$20,000 penalty if it is not. Based on similar projects, Grizzly estimates an 85% chance of finishing by June 30 and concludes that the constraint does not limit its estimate. What transaction price should Grizzly use for the contract?

- \$300,000
  > This leaves out the variable consideration. Grizzly has concluded that the constraint does not limit its estimate, so the estimated outcome is included.
- \$340,000
  > This adds the bonus and subtracts the penalty, but only one of them can happen. The system is either running by June 30 or it is not.
- \$348,000
  > This is the expected value: \$360,000 × 85% + \$280,000 × 15%. With only two possible outcomes, the expected value is an amount Grizzly cannot actually receive, so the most likely amount is the better estimate.
- [o] \$360,000
  > The contract has two possible outcomes, \$360,000 or \$280,000, and finishing on time is the more likely one, so the most likely amount is \$300,000 + \$60,000.

When variable consideration has only two possible outcomes, such as a bonus that is earned or a penalty that is paid, the most likely amount is usually the better estimate. Grizzly will receive either \$360,000 (on time) or \$280,000 (late), and on time is 85% likely. The constraint does not limit the estimate, so the transaction price is \$360,000.

</MultipleChoice>

### Noncash Consideration and Consideration Payable to a Customer {/* #noncash-consideration-and-consideration-payable-to-a-customer */}

**Noncash consideration**, such as goods, services, or shares received from the customer, is measured at fair value at contract inception. **Consideration payable to a customer**, such as a coupon, a slotting fee, or equity instruments the seller grants to the customer, reduces the transaction price unless it pays for a distinct good or service the customer provides to the seller. Even then, only the fair value of that good or service is a purchase; any payment above fair value reduces the transaction price, and if the seller cannot estimate the fair value, the whole payment does.

<Picture name="funded-research-lab" />

Two ASUs refine how these rules apply to shares and options. Both are effective for annual periods beginning after December 15, 2026, and are eligible for testing starting January 1, 2027.

- **Shares or options granted to a customer (ASU 2025-04).** If the award vests based on the customer's purchases (including purchases by the customer's own customers), the vesting condition is a **performance condition** under Topic 718, so the award reduces revenue only if it is probable that the customer will meet the purchase target. Topic 718 alone decides that probability: the Topic 606 constraint on variable consideration does not apply to the award. The seller must also estimate forfeitures; it cannot elect to account for them as they occur. Awards to employees and other nonemployees are unchanged.
- **Shares or options received from a customer (ASU 2025-07).** These are accounted for as noncash consideration under Topic 606, not as a derivative (Topic 815) or an equity investment (Topic 321), until the seller's right to receive or keep them is unconditional.

<MultipleChoice id="MCQ-BAR-00512">

In Year 1, Bear Co. sells and delivers \$1,000,000 of products to Polar Inc., a retailer. Bear pays Polar a \$30,000 slotting fee to place the products on its shelves and \$60,000 to feature them in Polar's weekly advertising. The advertising is a distinct service with a fair value of \$40,000. What amount of revenue should Bear recognize from Polar for Year 1?

- \$910,000
  > This deducts the whole advertising payment. The advertising is a distinct service, so its \$40,000 fair value is a selling expense, and only the \$20,000 paid above fair value reduces revenue.
- [o] \$950,000
  > The slotting fee (\$30,000) and the advertising payment in excess of fair value (\$20,000) reduce the transaction price: \$1,000,000 - \$30,000 - \$20,000.
- \$970,000
  > This deducts the slotting fee but treats the whole advertising payment as an expense. Only the service's \$40,000 fair value is a purchase; the \$20,000 above it reduces revenue.
- \$1,000,000
  > This expenses both payments. A slotting fee buys no distinct good or service from the customer, so it reduces the transaction price, as does the advertising payment above fair value.

Consideration payable to a customer reduces the transaction price unless it pays for a distinct good or service, and then only up to that good or service's fair value. Shelf space bought with a slotting fee is not a distinct service separate from the sale, so the \$30,000 reduces revenue. Of the \$60,000 advertising payment, \$40,000 buys a distinct service and is selling expense, and the \$20,000 excess reduces revenue. Revenue is \$1,000,000 - \$30,000 - \$20,000 = \$950,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00513">

On January 1, Year 1, Panda Industries agrees to provide consulting services to Kodiak Corp. for 10,000 shares of Kodiak's common stock, which Panda receives when it completes the work on June 30. The shares are worth \$20 each on January 1, \$26 on June 30, and \$23 on December 31, and Panda's standalone selling price for the services is \$210,000. What amount of revenue should Panda recognize for Year 1?

- [o] \$200,000
  > Noncash consideration is measured at its fair value at contract inception: 10,000 shares × \$20.
- \$210,000
  > This uses the standalone selling price of the services. That is the fallback only when the fair value of the noncash consideration cannot be reasonably estimated; the shares' fair value is known.
- \$230,000
  > This measures the shares at their year-end fair value. Once Panda has received them, changes in their fair value are gains or losses on an investment, not revenue.
- \$260,000
  > This measures the shares when Panda receives them. The rise in their price after contract inception comes from the form of the consideration, not from Panda's performance, so it is not revenue.

Noncash consideration, such as shares received from a customer, is measured at fair value at contract inception: 10,000 × \$20 = \$200,000. The shares are accounted for as noncash consideration under Topic 606 until Panda's right to them becomes unconditional on June 30, when it completes the work. Their rise to \$26 before then comes from the form of the consideration, not from Panda's performance, so it is not revenue. From June 30, the shares are an equity investment, and changes in their fair value, such as the fall to \$23 by year-end, are investment gains and losses, not revenue.

</MultipleChoice>

---

## Over Time or at a Point in Time {/* #over-time-or-at-a-point-in-time */}

<Picture name="warranty-fix" />

When revenue is recognized depends on when the customer obtains **control** of the good or service. A performance obligation is satisfied **over time** if **any one** of three criteria is met. If none is met, it is satisfied at the **point in time** when control passes. Indicators that control has passed are that the seller has a present right to payment and the customer has legal title, physical possession, the significant risks and rewards of ownership, and has accepted the asset. No single indicator decides the question.

| Over-time criterion | Question to ask | Typical example |
| --- | --- | --- |
| The customer simultaneously **receives and consumes** the benefits as the entity performs | Would another provider have to substantially redo the work done so far? If not, the criterion is met | Cleaning services, monthly IT support |
| The entity's performance creates or enhances an **asset the customer controls** | Does the customer control the work in progress? | Construction on the customer's land |
| The asset has **no alternative use** to the entity, and the entity has an **enforceable right to payment** for performance to date | Could the entity redirect the partly finished asset to another customer, and would it be paid if the customer canceled? | Custom equipment built to the customer's specifications |

```mermaid
graph TD
    A["Does the customer simultaneously<br/>receive and consume benefits?"] -->|Yes| OT["Recognize over time"]
    A -->|No| B["Does performance create or enhance<br/>an asset the customer controls?"]
    B -->|Yes| OT
    B -->|No| C["No alternative use AND<br/>enforceable right to payment to date?"]
    C -->|Yes| OT
    C -->|No| PIT["Recognize at a point in time"]
    style OT fill:#b4efbf,stroke:#333
    style PIT fill:#fef925,stroke:#333
```

<MultipleChoice id="MCQ-BAR-00514">

Bear Co. signs four contracts with customers. Any equipment or furniture is built in Bear's own plant. For which of the following contracts should Bear recognize revenue over time?

- [o] Making a custom machine, paid for work to date if canceled
  > A machine built to one customer's specifications has no alternative use to Bear, and Bear has an enforceable right to payment for its performance to date, so the third criterion is met.
- Making a custom machine, paid only when it is delivered
  > The machine has no alternative use, but Bear has no enforceable right to payment for work done so far. No over-time criterion is met, so revenue is recognized when control passes at delivery.
- Making standard desks that Bear could sell to any of its customers
  > Bear could redirect the desks to another customer, so they have an alternative use. Revenue is recognized at the point in time control passes.
- Shipping finished goods from stock to a distributor
  > Goods shipped from stock are transferred at a point in time, when indicators such as title, possession, and the right to payment show that control has passed.

A performance obligation is satisfied over time if the customer simultaneously receives and consumes the benefits, if the customer controls the asset as it is created, or if the asset has no alternative use to the seller and the seller has an enforceable right to payment for performance to date. Everything here is built in Bear's plant, so only the third criterion could apply, and only the custom machine with a right to payment for work to date meets both of its conditions.

</MultipleChoice>

### Measuring Progress {/* #measuring-progress */}

<Picture name="store" />

For an obligation satisfied over time, revenue follows a measure of progress toward complete satisfaction. **Input methods** measure the entity's efforts, most often costs incurred to date divided by total estimated costs (cost-to-cost). **Output methods** measure value transferred to the customer, such as units delivered, milestones reached, or surveys of work performed. Choose the method that best depicts the transfer of control; cost-to-cost works when costs track progress.

$$
\text{Cumulative revenue} = \text{Transaction price} \times \frac{\text{Costs incurred to date}}{\text{Total estimated costs}}
$$

<MultipleChoice id="MCQ-BAR-00515">

Grizzly Inc. builds a distribution center on Panda Industries' land for a fixed price of \$6,000,000 and measures its progress using cost-to-cost. The contract data are:

| | Year 1 | Year 2 |
|---|--:|--:|
| Cumulative costs incurred | \$1,500,000 | \$3,600,000 |
| Estimated total costs | 5,000,000 | 4,800,000 |
| Billings to date | 2,000,000 | 4,000,000 |

What amount of revenue should Grizzly recognize for Year 2?

- \$2,100,000
  > This recognizes revenue equal to the costs incurred in Year 2, a method used only when an entity cannot reasonably measure the outcome of its performance obligation. Grizzly can, and it measures progress with cost-to-cost.
- \$2,520,000
  > This keeps the original \$5,000,000 cost estimate (72% complete). Each year's percentage uses the latest estimate of total costs.
- \$2,625,000
  > This applies the revised estimate to Year 2's costs alone (\$2,100,000 ÷ \$4,800,000 × \$6,000,000). Cumulative revenue less revenue already recognized also picks up the effect of the revised estimate on Year 1's work.
- [o] \$2,700,000
  > Cumulative revenue of 75% × \$6,000,000 = \$4,500,000, less the \$1,800,000 recognized in Year 1.

Under cost-to-cost, cumulative revenue is the transaction price times costs incurred to date over the latest estimate of total costs. In Year 1 Grizzly was 30% complete (\$1,500,000 ÷ \$5,000,000) and recognized \$1,800,000. At the end of Year 2 it is 75% complete (\$3,600,000 ÷ \$4,800,000), so cumulative revenue is \$4,500,000 and Year 2 revenue is \$4,500,000 - \$1,800,000 = \$2,700,000. Billings do not affect the amount.

</MultipleChoice>

#### Costs That Do Not Depict Progress {/* #costs-that-do-not-depict-progress */}

Cost-to-cost assumes that every dollar spent moves the work forward. Two kinds of cost break that assumption, and ASC 606 adjusts the measure for both.

The first is waste. Costs of significant inefficiencies that were not reflected in the contract price, such as materials ruined by a mistake or labor spent redoing defective work, transfer nothing to the customer. They are expensed as incurred and left out of both costs incurred to date and total estimated costs.

The second is uninstalled materials. When the seller buys a significant item from a supplier, such as elevators for a building, and the customer obtains control of it well before the seller installs it, counting its full cost at delivery would overstate progress. If the item is not distinct, the customer is expected to obtain control of it significantly before receiving the services related to it, its cost is significant relative to the total expected costs, and the seller is not significantly involved in designing or manufacturing it, the seller recognizes revenue for the item equal to its cost, with no margin, and measures progress on the rest of the contract without it.

Suppose Polar Inc. contracts to renovate a building for \$5,000,000. Expected costs are \$4,000,000, including \$1,500,000 for elevators bought from a manufacturer. The customer obtains control of the elevators when they arrive at the site at the end of Year 1, although they will not be installed until Year 2, and Polar's other costs to date are \$500,000. Progress excluding the elevators is \$500,000 ÷ \$2,500,000 = 20%, so Polar recognizes 20% × \$3,500,000 = \$700,000 for the rest of the contract plus \$1,500,000 for the elevators at cost, \$2,200,000 of revenue for Year 1.

<MultipleChoice id="MCQ-BAR-00516">

Bear Co. uses cost-to-cost on an \$8,000,000 contract to build a laboratory for Kodiak Corp. In Year 1, it incurs \$3,000,000 of costs, including \$600,000 to redo a floor that its crew poured incorrectly, a significant inefficiency not reflected in the contract price. Its estimate of total contract costs, excluding the wasted work, was \$5,000,000 at inception and is \$6,000,000 at December 31, Year 1. What amount of revenue should Bear recognize for Year 1?

- \$2,600,000
  > This deducts the wasted costs from revenue (\$3,200,000 - \$600,000). Wasted costs are expensed as incurred; they are left out of the progress measure but do not reduce revenue.
- [o] \$3,200,000
  > Progress excludes the \$600,000 of waste: \$2,400,000 ÷ \$6,000,000 = 40%, and 40% × \$8,000,000 = \$3,200,000.
- \$3,840,000
  > This uses the original estimate of total costs (\$2,400,000 ÷ \$5,000,000 = 48%). Progress is measured against the latest estimate.
- \$4,000,000
  > This counts the wasted costs as progress (\$3,000,000 ÷ \$6,000,000 = 50%). Costs of significant inefficiencies transfer nothing to the customer, so they are excluded from costs incurred to date.

Costs of significant inefficiencies that were not reflected in the contract price do not depict progress, so Bear expenses the \$600,000 as incurred and excludes it from the cost-to-cost measure. Progress is \$2,400,000 ÷ \$6,000,000 = 40%, using the latest estimate of total costs, and Year 1 revenue is 40% × \$8,000,000 = \$3,200,000. Bear's Year 1 costs, including the waste, total \$3,000,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00517">

Grizzly Inc. uses cost-to-cost on a \$10,000,000 contract to renovate a hospital wing for Polar Inc. Expected costs of \$8,000,000 include \$2,000,000 for a boiler that Grizzly buys and does not design or make. The boiler is not distinct from the renovation. Polar obtains control of it on delivery in December, Year 1, months before Grizzly installs it in Year 2. Grizzly's other costs in Year 1 are \$1,800,000. What amount of revenue should Grizzly recognize for Year 1?

- \$2,400,000
  > This measures progress correctly on the rest of the contract but recognizes nothing for the boiler. Polar controls the boiler, so Grizzly recognizes revenue for it equal to its \$2,000,000 cost.
- \$3,800,000
  > This leaves the boiler's cost in total estimated costs, so progress on the rest of the contract is \$1,800,000 ÷ \$8,000,000 = 22.5%, or \$1,800,000, plus \$2,000,000 for the boiler. Progress on the rest of the contract excludes the boiler from total costs as well as from costs incurred.
- [o] \$4,400,000
  > The boiler at cost (\$2,000,000) plus 30% (\$1,800,000 ÷ \$6,000,000) of the remaining \$8,000,000 price, \$2,400,000.
- \$4,750,000
  > This counts the boiler's cost as progress (\$3,800,000 ÷ \$8,000,000 = 47.5% of \$10,000,000). An uninstalled item bought from a supplier would overstate progress, so it is recognized at cost with no margin.

The boiler meets the conditions for uninstalled materials: it is not distinct, Polar controls it well before installation, its cost is significant, and Grizzly did not design or make it. Grizzly recognizes revenue for the boiler equal to its \$2,000,000 cost and measures progress on the rest of the contract without it: \$1,800,000 ÷ (\$8,000,000 - \$2,000,000) = 30% of the remaining \$8,000,000 price, or \$2,400,000. Year 1 revenue is \$2,000,000 + \$2,400,000 = \$4,400,000.

</MultipleChoice>

### Example: Polar Inc. Builds a Warehouse {/* #example-polar-inc-builds-a-warehouse */}

<Picture name="warehouse" />

Polar Inc. agrees to build a warehouse on Bear Co.'s land for a fixed price of \$3,000,000, with total estimated costs of \$2,400,000. Because Bear Co. controls the asset as it is built (the second criterion), Polar Inc. recognizes revenue over time using cost-to-cost.

| | Year 1 | Year 2 | Year 3 |
| --- | --: | --: | --: |
| Cumulative costs incurred | \$720,000 | \$1,800,000 | \$2,400,000 |
| Percent complete (÷ \$2,400,000) | 30% | 75% | 100% |
| Cumulative revenue | \$900,000 | \$2,250,000 | \$3,000,000 |
| **Revenue for the year** | **\$900,000** | **\$1,350,000** | **\$750,000** |

Each year's revenue is cumulative revenue to date minus revenue already recognized. In Year 2, for example, \$2,250,000 - \$900,000 = \$1,350,000. In Year 1, before Polar Inc. bills Bear Co., the revenue is recorded as a contract asset, and the costs are expensed as incurred:

```journal
Year 1
Dr. Contract Asset[a] 900,000
Cr. Construction Revenue[r] 900,000
```

```journal
Year 1
Dr. Construction Costs[x] 720,000
Cr. Cash, Materials, and Payables[Cash=a, Materials=a, Payables=l] 720,000
```

If revised estimates show that a construction-type or production-type contract will lose money overall, the **entire expected loss** is recognized immediately (ASC 605-35), not spread over the remaining work. In the year the loss first appears, the gross loss recognized is the total expected loss plus any gross profit recognized on the contract in earlier years, which must be reversed.

```drawing
# Cost-to-cost builds Polar Inc.'s $3.0M warehouse revenue cumulatively
text: Revenue bridge and cost-to-cost progress breakdown for Polar Inc.'s $3,000,000 warehouse built on Bear Co.'s land with $2,400,000 total estimated costs. Year 1 costs of $720,000 equal 30% complete, giving $900,000 of Year 1 revenue. Year 2 cumulative costs of $1,800,000 ($1,080,000 incurred in Year 2) equal 75% complete, giving $2,250,000 cumulative revenue minus $900,000 prior revenue = $1,350,000 for Year 2. Year 3 costs of $600,000 reach 100% ($2,400,000) and recognize the final $750,000. Any revised total loss must be recognized in full immediately.
[left 52]
bridge h=370 $
- (start) Year 1 // (30%) | 900
- Year 2 // (+45%) | +1350
- Year 3 // (+25%) | +750
- (total) Contract // price | 3000
small In thousands ($k). Each year's revenue = cumulative revenue minus prior years.
[right]
stack max=2400000 Cumulative costs incurred ($2,400k total)
- gray 720000 $720k ;; Yr 1 (30%)
- green 1080000 $1,080k ;; Yr 2 (+45%)
- dark 600000 $600k ;; Yr 3 (+25%)
cap Year 2 cumulative catch-up formula
eq ($1,800k ÷ $2,400k) × $3,000k | - $900k Yr 1 | = **$1,350k**
small If revised total costs exceed contract price, recognize the entire expected loss immediately.
[phone]
bridge h=340 $
- (start) Yr 1 // 30% | 900
- Yr 2 // +45% | +1350
- Yr 3 // +25% | +750
- (total) Total // price | 3000
eq Yr 2: 75% × $3,000k | - $900k prior | = **$1,350k**
small In thousands ($k). Entire expected loss is recognized immediately if a contract turns unprofitable.
```

<MultipleChoice id="MCQ-BAR-00518">

Polar Inc. contracts to build an office building on Grizzly Inc.'s land for a fixed price of \$5,000,000 and recognizes revenue over time using cost-to-cost. The contract and Polar's costs are:

| | Year 1 | Year 2 |
|---|--:|--:|
| Cumulative costs incurred | \$1,600,000 | \$3,900,000 |
| Estimated total costs | 4,000,000 | 5,200,000 |
| Billings to date | 1,800,000 | 3,600,000 |

What amount of gross profit or loss should Polar recognize on the contract for Year 2?

- [o] (\$600,000)
  > The entire expected loss of \$200,000 (\$5,000,000 - \$5,200,000) plus the reversal of the \$400,000 of gross profit recognized in Year 1.
- (\$550,000)
  > This recognizes only the loss on the work done so far: cumulative revenue of 75% × \$5,000,000 = \$3,750,000, less costs of \$3,900,000, less Year 1's \$400,000. The entire expected loss is recognized as soon as it appears.
- (\$200,000)
  > This recognizes the total expected loss but leaves Year 1's \$400,000 of gross profit in place. By the end of Year 2, cumulative results must show the whole \$200,000 loss, so the Year 1 profit is reversed.
- \$575,000
  > This keeps the original estimate of total costs (\$4,000,000), giving 97.5% complete and cumulative gross profit of \$975,000. The revised estimate must be used, and it shows a loss.

In Year 1, Polar was 40% complete (\$1,600,000 ÷ \$4,000,000) and recognized gross profit of 40% × (\$5,000,000 - \$4,000,000) = \$400,000. In Year 2, the revised total cost of \$5,200,000 means the contract will lose \$200,000. The entire expected loss is recognized at once, so cumulative gross profit at the end of Year 2 must be a \$200,000 loss. Year 2 gross loss is \$200,000 + \$400,000 = \$600,000. Billings do not affect the amount.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00519">

Kodiak Corp. builds a warehouse on Polar Inc.'s land for \$4,000,000 and recognizes revenue over time using cost-to-cost. Estimated total costs are \$3,200,000. In Year 1, Kodiak incurs \$1,280,000 of costs, bills Polar \$1,800,000 under the contract's payment schedule, and collects \$1,500,000. What amount should Kodiak report as a contract liability in its December 31, Year 1, balance sheet?

- \$0
  > This compares revenue with the cash collected, which would suggest a contract asset. The contract position compares revenue with billings, and the billings not yet collected are a receivable.
- [o] \$200,000
  > Kodiak has billed \$1,800,000 but recognized only \$1,600,000 of revenue (40% × \$4,000,000), so it owes \$200,000 of performance for amounts already billed.
- \$300,000
  > This is the billings not yet collected. Those are an accounts receivable, because Kodiak has an unconditional right to the amounts billed.
- \$520,000
  > This compares billings with costs incurred. Under ASC 606, the contract position compares billings with revenue recognized.

Kodiak is 40% complete (\$1,280,000 ÷ \$3,200,000), so it has recognized \$1,600,000 of revenue. It has billed \$1,800,000, which is \$200,000 more than it has earned, so it reports a \$200,000 contract liability. Of the billings, \$300,000 is uncollected and is reported as accounts receivable. When revenue runs ahead of billings, the difference is a contract asset instead.

</MultipleChoice>

### Customer Acceptance Clauses {/* #customer-acceptance-clauses */}

<Picture name="shop" />

Many contracts let the customer accept or reject what it receives. Customer acceptance is one of the indicators that control has passed, but whether an acceptance clause delays revenue depends on whether the seller can tell, without waiting for the customer, that the goods meet the agreed specifications.

If the seller can objectively determine that the goods meet the specifications in the contract, for example because acceptance depends only on size and weight that the seller measures before shipping, acceptance is a formality. Control can pass, and revenue can be recognized, before the customer formally accepts. If the seller cannot objectively determine it, for example because the goods must reach an output level in the customer's own facility under conditions the seller cannot test, the customer does not obtain control until it accepts. Goods delivered for a trial or evaluation, when the customer is not committed to pay until it decides to keep them, follow the same idea: control passes when the customer accepts the goods or when the trial period ends without a rejection.

Suppose Bear Co. ships two machines on December 20, Year 1, and control would otherwise pass on shipment. The first must meet dimension and weight specifications that Bear verified before shipping, so Bear recognizes its revenue in Year 1. The second must reach an output rate on the customer's production line that Bear cannot test in its own plant. The customer accepts it on January 10, Year 2, and Bear recognizes its revenue then.

<MultipleChoice id="MCQ-BAR-00520">

Kodiak Corp. made three shipments in late December, Year 1. Under each contract, control passes on shipment unless an acceptance clause delays it.

| Shipment | Price | Acceptance terms |
|---|---:|---|
| Standard pumps | \$300,000 | The customer may reject pumps that fail size and pressure specifications, which Kodiak tested before shipping |
| Custom filtration system | 500,000 | The customer accepts the system once it meets output targets in the customer's plant, which Kodiak cannot test in advance; it accepted on January 12, Year 2 |
| Pumps shipped for a 30-day trial | 200,000 | The customer pays only if it decides to keep the pumps; the trial ends January 25, Year 2 |

What amount of revenue should Kodiak recognize from these shipments for Year 1?

- [o] \$300,000
  > Only the standard pumps. Kodiak could objectively determine before shipping that they met the specifications, so acceptance was a formality.
- \$500,000
  > This adds the trial pumps. The customer is not committed to pay until it decides to keep them, so control passes only at acceptance or when the trial ends.
- \$800,000
  > This adds the custom system. Kodiak cannot objectively determine that it meets the output targets until it runs in the customer's plant, so control passes on acceptance in Year 2.
- \$1,000,000
  > This recognizes all three shipments when they leave Kodiak's plant. An acceptance clause delays control when the seller cannot objectively determine that the specifications are met, and goods on trial are not sold until the trial ends or the customer accepts them.

An acceptance clause is a formality when the seller can objectively determine that the goods meet the agreed specifications, as Kodiak did for the standard pumps, so their \$300,000 is Year 1 revenue. The custom system's acceptance depends on tests Kodiak cannot perform itself, so control passes on January 12, Year 2. The trial pumps are not sold until the customer accepts them or the trial ends, also in Year 2.

</MultipleChoice>

---

## Common Contract Scenarios {/* #common-contract-scenarios */}

### Allocating a Bundle Discount {/* #allocating-a-bundle-discount */}

<Picture name="supermarket" />

Bear Co. sells three products together for \$180,000. Their standalone selling prices (SSPs), the prices at which Bear Co. sells each one separately, total \$200,000, so the bundle carries a \$20,000 discount. Absent evidence otherwise, the discount is spread across all three in proportion to SSP:

| Product | SSP | Share of total SSP | Allocated price |
| --- | --: | --- | --: |
| A | \$80,000 | 40% | \$72,000 |
| B | \$60,000 | 30% | \$54,000 |
| C | \$60,000 | 30% | \$54,000 |
| **Total** | **\$200,000** | **100%** | **\$180,000** |

The discount may be allocated to only some of the obligations if observable evidence shows it belongs to them, for example because Bear Co. regularly sells those items as a discounted bundle on their own.

```drawing
# Relative standalone selling prices spread Bear Co.'s $20,000 bundle discount
text: Stacked bar allocation comparing standalone selling prices ($200,000 total: Product A $80,000 or 40%, Product B $60,000 or 30%, Product C $60,000 or 30%) against the $180,000 bundle transaction price. Absent observable evidence tying the $20,000 discount to specific items, each product absorbs its proportional share: Product A gets $180,000 times ($80,000 divided by $200,000) = $72,000, Product B gets $54,000, and Product C gets $54,000.
stack max=200000 Standalone selling prices: $200,000 total
- green 80000 $80,000 ;; Product A (40%)
- gray 60000 $60,000 ;; Product B (30%)
- dark 60000 $60,000 ;; Product C (30%)
stack max=200000 Allocated transaction price: $180,000 (10% discount across all three)
- green 72000 $72,000 ;; A (40%)
- gray 54000 $54,000 ;; B (30%)
- dark 54000 $54,000 ;; C (30%)
- (hatch) 20000 $20k ;; Discount
eq Product A: $180,000 × ($80,000 ÷ $200,000) | = **$72,000**
small Products B and C each receive 30% × $180,000 = $54,000. Observable evidence is required to assign a discount to only a subset.
[phone]
stack max=200000 Standalone selling prices ($200,000)
- green 80000 $80,000 ;; Product A (40%)
- gray 60000 $60,000 ;; Product B (30%)
- dark 60000 $60,000 ;; Product C (30%)
stack max=200000 Allocated price ($180,000 + $20,000 discount)
- green 72000 $72,000 ;; Product A (40%)
- gray 54000 $54,000 ;; Product B (30%)
- dark 54000 $54,000 ;; Product C (30%)
- (hatch) 20000 $20,000 ;; Bundle discount
eq Product A: $180k × 40% | = **$72k**
small Products B and C: 30% × $180k = $54k each.
```

<MultipleChoice id="MCQ-BAR-00521">

Bear Co. sells products A, B, and C to Polar Inc. for \$112,000. Bear regularly sells each product separately at its standalone selling price: A at \$40,000, B at \$60,000, and C at \$40,000. Bear also regularly sells B and C together for \$72,000, and it regularly sells A alone at its full standalone selling price. Each product is a separate performance obligation. What amount of the transaction price should Bear allocate to product B?

- \$32,000
  > This puts the whole \$28,000 discount on product B. The evidence ties the discount to B and C together, so it is shared between them in proportion to their standalone selling prices.
- \$36,000
  > This splits the \$72,000 for B and C equally. The discount is shared between them in proportion to their standalone selling prices, and B's is the larger.
- [o] \$43,200
  > The \$28,000 discount matches the discount Bear regularly gives on B and C together, so A gets \$40,000 and the \$72,000 for B and C is split by standalone selling price: \$72,000 × 60%.
- \$48,000
  > This spreads the discount over all three products: \$112,000 × (\$60,000 ÷ \$140,000). Observable evidence shows the whole discount belongs to B and C.

The standalone selling prices total \$140,000, so the contract carries a \$28,000 discount. Bear regularly sells B and C together for \$72,000, a \$28,000 discount from their \$100,000 of standalone selling prices, and sells A at full price. That is observable evidence that the whole discount belongs to B and C. A is allocated \$40,000, and the remaining \$72,000 is split between B and C by standalone selling price: B gets \$72,000 × (\$60,000 ÷ \$100,000) = \$43,200 and C gets \$28,800.

</MultipleChoice>

#### Changes in the Transaction Price {/* #changes-in-the-transaction-price */}

The transaction price can change after inception, most often because an estimate of variable consideration is updated. ASC 606 allocates the change to the performance obligations on the same basis as at contract inception, using the original standalone selling prices; the seller does not reallocate for changes in standalone selling prices after inception. The part allocated to an obligation already satisfied is recognized as revenue, or as a reduction of revenue, in the period the price changes. A change in variable consideration that relates entirely to one obligation, like the bonus in the multi-element contract later in this chapter, goes entirely to that obligation instead.

Suppose Grizzly Inc. sells Polar Inc. equipment and two years of service for \$400,000, plus a bonus based on Polar's cost savings that relates to both promises and is constrained to \$0 at inception. The standalone selling prices at inception are \$300,000 for the equipment and \$200,000 for the service, so the price is allocated 60% and 40%. The equipment is delivered at inception. At the end of Year 1, Grizzly concludes that \$50,000 of the bonus is no longer constrained, although the equipment's standalone selling price has risen since inception. Grizzly allocates the \$50,000 at 60% and 40%. The equipment's \$30,000 is revenue at once, because the equipment has already been delivered. Of the service's \$20,000, half (\$10,000) is recognized in Year 1 for the year of service already performed, and the rest in Year 2.

<MultipleChoice id="MCQ-BAR-00522">

On January 1, Year 1, Bear Co. delivers equipment to Polar Inc. and begins support, provided evenly over Years 1 and 2, for \$600,000 plus a bonus of up to \$100,000 that does not relate specifically to either promise. Bear constrains the bonus to \$0 at inception but concludes at December 31, Year 1, that \$60,000 is no longer constrained. Standalone selling prices for the equipment and the support are \$480,000 and \$240,000 at inception and \$560,000 and \$140,000 at year-end. What amount of revenue should Bear recognize for Year 1?

- \$500,000
  > This ignores the updated estimate of the bonus. The \$60,000 that is no longer constrained enters the transaction price at December 31, Year 1.
- \$530,000
  > This spreads the whole \$60,000 evenly over the two-year contract. The part of the change allocated to the equipment, which has already been delivered, is recognized at once.
- [o] \$550,000
  > The original \$500,000 for Year 1 (\$400,000 for the equipment and \$100,000 of support) plus the bonus allocated at the inception ratio: \$40,000 for the equipment and half of the support's \$20,000.
- \$554,000
  > This allocates the bonus using the current standalone selling prices (80% to the equipment). A change in the transaction price is allocated on the same basis as at contract inception.

At inception, the \$600,000 is allocated by standalone selling price: two-thirds (\$400,000) to the equipment and one-third (\$200,000) to the support. Year 1 revenue before the change is \$400,000 + \$100,000 = \$500,000. The \$60,000 increase is allocated on the same basis: \$40,000 to the equipment, recognized at once because the equipment has been delivered, and \$20,000 to the support, half of which relates to the year of support already provided. Year 1 revenue is \$500,000 + \$40,000 + \$10,000 = \$550,000.

</MultipleChoice>

### Contract Modifications {/* #contract-modifications */}

<Picture name="register" />

Bear Co. agrees to deliver 100 units to Polar Inc. at \$50 each. After 60 units are delivered, the parties add 40 more units at \$42 each. A modification is a **separate contract** only if it adds distinct goods **and** the added price reflects their standalone selling price.

- **If the SSP of a unit is \$42**, the modification is a separate contract. Bear Co. keeps recognizing \$50 for each of the 40 original units still to be delivered and \$42 for each new unit.
- **If the SSP is \$50**, the \$42 price is a discount, so the modification is not a separate contract. Because the remaining units are distinct from those already delivered, Bear Co. treats the change as ending the old contract and starting a new one, prospectively. The remaining consideration is spread over the 80 remaining units: (40 × \$50 + 40 × \$42) / 80 = \$46 per unit.
- **If the remaining goods or services are not distinct** from those already transferred (for example, part of one construction project), the modification is treated as part of the existing contract, with a **cumulative catch-up** adjustment to revenue on the modification date.

```drawing
# Two questions sort every contract modification into three models
text: Decision stairs for ASC 606 contract modifications illustrated with Bear Co.'s contract for 100 units at $50 (60 delivered, 40 remaining) modified to add 40 units at $42. First, are the remaining goods or services distinct from those already transferred? If no, apply a cumulative catch-up to the existing contract on the modification date. If yes, does the added price reflect standalone selling price (SSP)? If no (SSP is $50, so $42 is a discount), account prospectively as ending the old contract and starting a new one at a blended price of (40 times $50 plus 40 times $42) divided by 80 = $46 per unit. If yes (SSP is $42), account as a separate contract ($50 for the 40 original units, $42 for the 40 new units).
stairs
- Are remaining goods // or services distinct? | No > Cumulative catch-up // (update existing contract)
- Does added price reflect // standalone selling price? | No > Prospective blend // ($46/unit on 80 left)
- (end) Separate contract // ($50 old, $42 new)
eq Prospective blend: (40 × $50 + 40 × $42) ÷ 80 | = **$46 per unit**
small Bear Co. delivered 60 of 100 units at $50, then added 40 more at $42.
[phone]
fork branch=180
- Are remaining goods or services distinct? | No > Cumulative catch-up
- Does added price reflect SSP? | No > Prospective ($46/unit)
- (end) Separate contract ($50 old, $42 new)
eq (40 × $50 + 40 × $42) ÷ 80 | = **$46/unit**
small Prospective model blends unrecognized old and new prices over remaining units.
```

<MultipleChoice id="MCQ-BAR-00523">

In Year 1, Polar Inc. contracts to sell Bear Co. 1,000 distinct units of a product at \$100 each, the standalone selling price, and delivers 500. On January 2, Year 2, the parties modify the contract to add 500 units at \$70 each, although the standalone selling price is still \$100. Polar delivers 600 units in Year 2. What amount of revenue should Polar recognize from the contract for Year 2?

- \$42,000
  > This prices all 600 units at the new \$70. The added units carry a discount, so the remaining consideration is spread over all of the remaining units, original and added.
- \$49,000
  > This applies a cumulative catch-up, which is used when the remaining goods are not distinct from those already delivered. These units are distinct, so the modification is accounted for prospectively.
- [o] \$51,000
  > The \$85,000 of consideration not yet recognized (500 × \$100 + 500 × \$70) is spread over the 1,000 remaining units at \$85 each, and 600 × \$85 = \$51,000.
- \$57,000
  > This treats the added units as a separate contract, delivering the 500 original units first (500 × \$100 + 100 × \$70). A separate contract requires the added units to be priced at their standalone selling price.

A modification is a separate contract only if it adds distinct goods at their standalone selling price. The \$70 price is a discount, so it is not. Because the remaining units are distinct from the 500 already delivered, Polar accounts for the modification as if it ended the old contract and began a new one. The consideration not yet recognized, \$50,000 for the original units plus \$35,000 for the added ones, is spread over the 1,000 remaining units at \$85 each. Year 2 revenue is 600 × \$85 = \$51,000, and the \$50,000 recognized in Year 1 is not changed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00524">

Polar Inc. uses cost-to-cost on a \$3,000,000 contract to build a factory, with estimated costs of \$2,000,000. In Year 1, it incurs \$800,000 of costs and recognizes \$1,200,000 of revenue. On January 2, Year 2, a design change, not distinct from the rest of the factory, adds \$900,000 to the price and \$500,000 to estimated costs. By December 31, Year 2, Polar has incurred \$2,000,000 of costs in total. What amount of revenue should Polar recognize for Year 2?

- \$1,200,000
  > This uses the revised costs but leaves the \$900,000 price increase out of the transaction price (80% × \$3,000,000, less \$1,200,000). The modification changes both the price and the costs.
- \$1,800,000
  > This ignores the modification, so the original \$2,000,000 of estimated costs makes the project look complete. The modification is part of the existing contract, with a new price of \$3,900,000 and new costs of \$2,500,000.
- \$1,872,000
  > This applies the new price to Year 2's costs alone (\$1,200,000 ÷ \$2,500,000 × \$3,900,000). It misses the cumulative catch-up of \$48,000 for the higher price on work already done.
- [o] \$1,920,000
  > Cumulative revenue of 80% (\$2,000,000 ÷ \$2,500,000) × \$3,900,000 = \$3,120,000, less the \$1,200,000 recognized in Year 1.

Because the added work is not distinct from the rest of the factory, the modification is treated as part of the existing contract. The price becomes \$3,900,000 and estimated costs \$2,500,000. On the modification date, Polar was 32% complete (\$800,000 ÷ \$2,500,000), so cumulative revenue should be \$1,248,000, and it records a \$48,000 catch-up. By year-end it is 80% complete, so cumulative revenue is \$3,120,000, and Year 2 revenue is \$3,120,000 - \$1,200,000 = \$1,920,000.

</MultipleChoice>

### Licenses of Intellectual Property {/* #licenses-of-intellectual-property */}

<Picture name="receipts" />

A license is either a **right to access** the entity's intellectual property (IP) as it exists throughout the license period, recognized **over time**, or a **right to use** the IP as it exists when the license is granted, recognized at the **point in time** the customer can first use it. Under U.S. GAAP, the answer depends on the nature of the IP:

| Type of IP | Examples | Revenue pattern |
| --- | --- | --- |
| **Functional IP**: has standalone functionality | Software, a drug formula, a completed film or song | Right to use: **point in time** |
| **Symbolic IP**: has no standalone functionality; its value comes from the licensor's ongoing activities | Brand names, logos, team or franchise rights | Right to access: **over time** |

Functional IP is recognized over time only in a narrow case: the licensor's ongoing activities are expected to substantively change the IP's functionality, and the customer must use the updated version. Updates that the licensor has promised to deliver are usually a separate performance obligation instead.

Suppose Bear Co. licenses its well-known bear logo to Polar Inc. for three years and receives \$300,000 up front. The logo is symbolic IP, so Bear Co. defers the payment and recognizes \$300,000 / 3 = \$100,000 per year:

```journal
At signing
Dr. Cash[a] 300,000
Cr. Contract Liability[l] 300,000
```

```journal
End of each year
Dr. Contract Liability[l] 100,000
Cr. License Revenue[r] 100,000
```

<Picture name="software-code-sprint" />

If Bear Co. instead licensed a finished software product for three years, with no further obligations, it would recognize the full \$300,000 when Polar Inc. could first use the software. Either way, revenue for a **renewal** of a license cannot be recognized before the renewal period begins.

Two more license rules come up often. First, a license fee paid as a **sales-based or usage-based royalty** is an exception to the variable consideration rules. The licensor does not estimate future royalties at contract inception; it recognizes royalty revenue when the later of two events occurs: the customer's sale or usage, or the satisfaction of the performance obligation the royalty relates to. Suppose Bear Co.'s logo license instead pays 5% of Polar Inc.'s sales of products bearing the logo, and Polar Inc. sells \$2,000,000 of them in Year 1. Bear Co. recognizes \$100,000 (\$2,000,000 × 5%) of royalty revenue in Year 1, as the sales occur, and nothing for royalties on sales Polar Inc. has not yet made, however predictable they are.

Second, the license must be **distinct** before these rules apply on their own. A license that is not distinct from other promises, such as a license the customer can use only together with the seller's online service, is combined with those promises, and the combined performance obligation follows the over-time or point-in-time criteria.

<MultipleChoice id="MCQ-BAR-00525">

On January 1, Year 1, Bear Co. licenses its brand name to Polar Inc. for four years for \$400,000 at signing plus a royalty of 3% of Polar's sales of branded products. The license is Bear's only promise. Polar's sales of these products are \$2,500,000 in Year 1 and are expected to total \$12,000,000 over the four years. What amount of revenue should Bear recognize for Year 1?

- \$100,000
  > This recognizes the fixed fee over the license term but leaves out the royalty. A sales-based royalty is recognized as the licensee's sales occur: 3% × \$2,500,000 = \$75,000 for Year 1.
- [o] \$175,000
  > A brand name is symbolic IP, so the \$400,000 fee is recognized over the four years (\$100,000 a year), and the royalty is recognized as Polar's sales occur (\$75,000).
- \$190,000
  > This estimates the royalties for the whole term (\$360,000) as variable consideration and spreads them evenly with the fee. Sales-based royalties on a license are not estimated in advance.
- \$475,000
  > This recognizes the whole fixed fee at signing, as for functional IP such as software. A brand has no standalone functionality, so the license is a right to access, recognized over time.

A license of symbolic IP, such as a brand name, gives the customer a right to access the IP as it exists throughout the license period, so the fixed fee is recognized over time: \$400,000 ÷ 4 = \$100,000 for Year 1. The royalty falls under the exception for sales-based and usage-based royalties, so Bear does not estimate it at inception. It recognizes royalty revenue at the later of the customer's sale and the satisfaction of the performance obligation the royalty relates to, which here means as Polar sells: \$2,500,000 × 3% = \$75,000. Year 1 revenue is \$175,000, and Bear reports the \$300,000 of the fee not yet earned as a contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00526">

On January 1, Year 1, Grizzly Inc. licenses accounting software to Kodiak Corp. and promises updates, both for three years, for \$360,000 paid at signing. The license and the updates are distinct, with standalone selling prices of \$270,000 and \$90,000. Kodiak can use the software at once, and Grizzly provides the updates evenly over the term. What amount of revenue should Grizzly recognize for Year 1?

- \$120,000
  > This spreads the whole fee over three years, as for symbolic IP. Software has standalone functionality, so the license is recognized when Kodiak can first use it.
- \$270,000
  > This recognizes the license but nothing for the updates. The updates are a separate performance obligation, provided evenly over the term, so one-third of their \$90,000 is Year 1 revenue.
- [o] \$300,000
  > The license at the point Kodiak can first use the software (\$270,000), plus one year of the updates (\$90,000 ÷ 3 = \$30,000).
- \$360,000
  > This recognizes everything at signing. The updates are a separate performance obligation, so their \$90,000 is recognized as Grizzly provides them over the three years.

Software is functional IP, so a license to it is a right to use the software as it exists when the license is granted, recognized at the point in time the customer can first use it. Promised updates are usually a separate performance obligation. The \$360,000 equals the two standalone selling prices, so the license gets \$270,000, recognized on January 1, Year 1, and the updates get \$90,000, recognized evenly at \$30,000 a year. Year 1 revenue is \$300,000.

</MultipleChoice>

### Principal or Agent {/* #principal-or-agent */}

<Picture name="empty-warehouse" />

When another party is involved in providing goods to the customer, the seller must decide whether it is the **principal** (it controls the goods before they pass to the customer) or an **agent** (it arranges for another party to provide them). A principal reports revenue **gross**, at the full price the customer pays. An agent reports revenue **net**, at its fee or commission. Three indicators help decide control: primary responsibility for fulfilling the promise, inventory risk before and after transfer, and discretion in setting the price.

Polar Inc. runs an online store. In one product line, Polar Inc. buys goods from suppliers, stores them in its own warehouse, sets the retail price, handles customer complaints, and absorbs returned goods. It is the principal: on a \$100 sale of an item that cost \$80, it reports \$100 of revenue and \$80 of cost of sales. In another line, suppliers set the price, ship directly to customers, and handle returns, and Polar Inc. keeps a 20% fee. There, it is an agent and reports \$20 of revenue on a \$100 sale.

Brief physical possession, such as goods passing through a warehouse for a day, does not by itself establish control. Look for who bears the responsibility, the risk, and the pricing decision.

```drawing
# Principal vs. agent: same $20 profit, very different revenue
text: Side-by-side comparison of Polar Inc.'s $100 online sale under principal (gross) and agent (net) reporting. As principal controlling the goods before transfer (primary fulfillment responsibility, inventory and return risk, price discretion), Polar reports $100 revenue, $80 cost of sales, and $20 gross profit (20% margin). As agent arranging supplier fulfillment for a 20% fee, Polar reports $20 revenue, $0 cost of sales, and the same $20 gross profit (100% margin).
[left 52]
columns h=370 $
- (legend) green Revenue
- (legend) gray Cost of sales
- (legend) dark Gross profit
- Principal // (gross, controls goods) | 100 | 80 | 20
- Agent // (net, 20% fee) | 20 | 0 | 20
small Both lines earn $20 gross profit, but principal revenue is 5x larger.
[right]
buckets
- Principal ($100 gross) ;; Controls goods first
  - Primary responsibility to fulfill the order
  - Bears inventory risk and absorbs returns
  - Sets the retail price
- Agent ($20 net) ;; Arranges for supplier
  - Supplier fulfills and ships directly
  - Supplier bears inventory and return risk
  - Supplier sets price; Polar keeps 20% fee
[phone]
columns h=340 $
- (legend) green Revenue
- (legend) gray Cost of sales
- (legend) dark Gross profit
- Principal // (gross) | 100 | 80 | 20
- Agent // (net) | 20 | 0 | 20
buckets
- Principal ($100 gross) ;; Controls goods before transfer
  - Primary fulfillment responsibility, inventory risk, and pricing discretion
- Agent ($20 net) ;; Arranges supplier transfer
  - Supplier fulfills, sets price, and handles returns; Polar reports 20% fee
```

<MultipleChoice id="MCQ-BAR-00527">

Polar Inc. runs an online store with two product lines. In Year 1:

| Product line | Terms | Year 1 results |
|---|---|---|
| Outdoor gear | Polar buys the goods, holds them in its warehouse, sets the prices, and accepts returns | Sales to customers \$2,000,000; cost of the goods \$1,500,000 |
| Home goods | Suppliers set the prices, ship directly to customers, and handle returns; Polar keeps a 15% fee | Customers paid \$3,000,000 |

What amount of revenue should Polar report for Year 1?

- \$950,000
  > This reports both lines net. Polar controls the outdoor gear before it passes to customers, so it is the principal for that line and reports the full \$2,000,000.
- [o] \$2,450,000
  > Polar is the principal for the outdoor gear (\$2,000,000 gross) and an agent for the home goods (15% × \$3,000,000 = \$450,000).
- \$3,500,000
  > This reverses the two lines, reporting the outdoor gear net (\$500,000) and the home goods gross. Polar controls the outdoor gear but only arranges the home goods sales.
- \$5,000,000
  > This reports both lines gross. For the home goods, the suppliers have the inventory risk, set the price, and fulfill the order, so Polar is an agent and reports only its fee.

A principal controls the goods before they pass to the customer and reports revenue gross; an agent arranges for another party to provide them and reports its fee. For the outdoor gear, Polar has the inventory risk, sets the price, and is responsible for the goods, so it reports \$2,000,000 of revenue and \$1,500,000 of cost of sales. For the home goods, the suppliers do all three, so Polar reports its \$450,000 fee. Revenue is \$2,000,000 + \$450,000 = \$2,450,000.

</MultipleChoice>

### Nonrefundable Upfront Fees {/* #nonrefundable-upfront-fees */}

<Picture name="tilted-scale" />

Many contracts begin with a fee charged at or near inception: a joining fee at a health club, an activation fee for a phone plan, a setup fee for a data service. The question is whether the fee pays for a good or service the customer receives. Usually the activity it covers, such as setting up the customer's account, is an administrative task that transfers nothing to the customer. Then the fee is not revenue when it is charged, even though it is nonrefundable. It is an advance payment for the future goods or services in the contract and is recognized as those are provided.

The recognition period can run past the contract term. If the customer can renew without paying the fee again and that option is a material right, the fee also pays in part for the renewals, so it is recognized over the period the customer is expected to keep buying. If the activity the fee covers does transfer a distinct good or service, that is a separate performance obligation, and the transaction price is allocated to it in the usual way.

<Picture name="option-shares" />

Suppose Bear Co. charges Polar Inc. a nonrefundable \$24,000 setup fee plus \$5,000 a month for a two-year data service starting January 1, Year 1, with no renewal option. Setting up Polar's account transfers nothing to Polar, so Bear defers the fee and recognizes it over the 24 months, \$1,000 a month. Year 1 revenue is 12 × (\$5,000 + \$1,000) = \$72,000.

<MultipleChoice id="MCQ-BAR-00528">

On July 1, Year 1, Grizzly Inc. begins a one-year contract to process Kodiak Corp.'s payroll for \$4,000 a month plus a nonrefundable \$36,000 setup fee. The setup transfers no service to Kodiak. Kodiak may renew each year without paying the fee again, an option that Grizzly concludes is a material right, and Grizzly expects it to renew twice, for three years of service in all. What amount of revenue should Grizzly recognize for Year 1?

- \$24,000
  > This recognizes the monthly fees but none of the setup fee. The setup fee is an advance payment for the services, so part of it is recognized as the services are provided.
- [o] \$30,000
  > Six months of service at \$4,000 (\$24,000) plus six of the 36 months over which the setup fee is recognized (\$36,000 × 6/36 = \$6,000).
- \$42,000
  > This spreads the setup fee over the one-year initial term (\$18,000 for six months). Because the renewal option is a material right, the fee is recognized over the three years Kodiak is expected to buy the service.
- \$60,000
  > This recognizes the whole setup fee at signing. Setting up the account transfers no service to Kodiak, so the fee is not revenue when it is charged.

A nonrefundable upfront fee for an activity that transfers nothing to the customer is an advance payment for the future services. Because the option to renew without paying the fee again is a material right, the fee is recognized over the three years Kodiak is expected to buy the service, \$1,000 a month. Year 1 revenue for July through December is 6 × (\$4,000 + \$1,000) = \$30,000.

</MultipleChoice>

---

## Using Data Analytics to Detect Revenue Errors {/* #using-data-analytics-to-detect-revenue-errors */}

The second BAR task asks you to read **outputs from data analytic techniques** (reports, dashboards, and visualizations) and use them to find and resolve revenue errors. Each technique compares recorded revenue with something it should move with.

| Technique | What it reveals | Example |
| --- | --- | --- |
| **Trend analysis** | Unusual period-to-period changes | Q4 revenue jumps 40% with no increase in contracts signed |
| **Ratio analysis** | Accounts that stop moving together | Days sales outstanding rises while revenue grows, suggesting channel stuffing |
| **Cutoff testing** | Revenue recorded in the wrong period | Sales recorded on December 31 for goods shipped January 3 |
| **Contract-to-revenue reconciliation** | Revenue that does not match contract terms | Revenue recognized ratably on a contract that transfers control at delivery |
| **Outlier detection** | Transactions far outside normal ranges | One invoice is 60% of the quarter's revenue |

<Picture name="dashboard-inspector" />

Two ratios come up often. **Days sales outstanding (DSO)** shows how long receivables take to collect, and a sudden rise suggests revenue that customers have not accepted or are not obligated to pay yet. The **contract liability balance** (deferred revenue) should usually move with new billings; a sharp drop can mean revenue was released before the work was done. For a business that bills in advance, the link is simple arithmetic: the ending contract liability equals the beginning balance plus billings minus the revenue recognized from it. Revenue that outruns billings must therefore show up as a falling contract liability.

$$
\text{DSO} = \frac{\text{Accounts receivable}}{\text{Revenue for the period}} \times \text{Days in the period}
$$

For a year, multiply by 365; for a quarter, use the quarter's revenue and about 91 days.

<MultipleChoice id="MCQ-BAR-00529">

Grizzly Inc. reports Year 2 revenue of \$7,665,000, accounts receivable of \$1,365,000 at December 31, and days sales outstanding (DSO) of 65 days, up from 48 in Year 1. These include a \$365,000 sale billed on December 30, Year 2, but shipped on January 4, Year 3. Control passes on shipment, and the customer does not have to pay until delivery. Based on a 365-day year, what is Grizzly's Year 2 DSO after the error is corrected?

- 47.6 days
  > This removes the sale from receivables but not from revenue: \$1,000,000 ÷ \$7,665,000 × 365. The correction reduces both.
- [o] 50.0 days
  > Corrected receivables of \$1,000,000 divided by corrected revenue of \$7,300,000, times 365.
- 65.0 days
  > This is the DSO before the correction. Removing the cutoff error changes both receivables and revenue.
- 68.3 days
  > This removes the sale from revenue but not from receivables: \$1,365,000 ÷ \$7,300,000 × 365. The billing is reversed too, because the customer has no obligation to pay until delivery.

Control passed on January 4, Year 3, so the sale belongs in Year 3, and the correction removes \$365,000 from both revenue and receivables. Corrected DSO is \$1,000,000 ÷ \$7,300,000 × 365 = 50.0 days. The cutoff error explains 15 of the 17 days added since Year 1, because a sale billed at year-end sits entirely in receivables.

</MultipleChoice>

### Example: Reading Bear Co.'s Revenue Dashboard {/* #example-reading-bear-cos-revenue-dashboard */}

Bear Co.'s quarterly dashboard shows the following (dollar amounts in thousands):

| Metric | Q1 | Q2 | Q3 | Q4 |
| --- | --: | --: | --: | --: |
| Revenue | \$1,200 | \$1,250 | \$1,180 | \$1,890 |
| New contracts signed | 45 | 48 | 42 | 47 |
| DSO (days) | 38 | 40 | 39 | 62 |
| Contract liability balance | \$320 | \$310 | \$330 | \$180 |

Three things stand out. First, Q4 revenue is 60% higher than Q3, yet new contracts are about flat, so the extra revenue did not come from new business. Second, DSO jumped from about 39 days to 62, which means much of the Q4 revenue has not been collected; that pattern fits bill-and-hold sales, shipments to distributors ahead of demand (channel stuffing), or side agreements that extend payment terms. Third, the contract liability fell by \$150,000 without a matching increase in completed work, which suggests deferred revenue was recognized before the related performance obligations were satisfied.

The approach is the same for any data question: identify the anomaly, form a hypothesis about which revenue error would explain it, then trace it to source documents and correct it using the five-step model.

```mermaid
graph TD
    A["Run analytical<br/>procedures"] --> B["Identify anomalies<br/>such as outliers, trends, ratios"]
    B --> C["Trace to source documents<br/>such as contracts, shipping logs"]
    C --> D{"Does the documentation<br/>support recorded revenue?"}
    D -->|Yes| E["No adjustment<br/>needed"]
    D -->|No| F["Investigate and<br/>propose an adjustment"]
    F --> G["Recalculate revenue<br/>using the five-step model"]
    style E fill:#b4efbf,stroke:#333
    style F fill:#ffd2cc,stroke:#333
```

<MultipleChoice id="MCQ-BAR-00530">

Bear Co. sells one-year software subscriptions. It bills each subscription in full at the start of the term and recognizes the revenue evenly over the term. Its revenue dashboard shows the following (dollar amounts in thousands):

| Metric | Q3 | Q4 |
| --- | --: | --: |
| Billings | \$2,400 | \$2,450 |
| Revenue | \$2,300 | \$3,000 |
| Accounts receivable, end of quarter | \$1,200 | \$1,210 |
| Contract liability, end of quarter | \$4,800 | \$4,250 |
| New subscriptions signed | 410 | 415 |

Which of the following most likely explains the change in Q4?

- Billing customers earlier in each subscription term
  > Billing earlier would raise billings and the contract liability. Billings were about flat, and the contract liability fell.
- Granting customers longer payment terms
  > Longer terms would leave more of each quarter's billings uncollected, raising accounts receivable. Receivables barely moved.
- Recording next quarter's billings in this quarter
  > A billing cutoff error would raise billings, receivables, and the contract liability together. None of them rose.
- [o] Recognizing deferred revenue before it is earned
  > Revenue rose by \$700,000 while billings and new subscriptions were about flat, and the contract liability fell by \$550,000, so revenue was drawn out of deferred revenue faster than the service was provided.

For subscriptions billed in advance, billings flow into the contract liability, and revenue flows out of it evenly over each term. Revenue recognized ratably changes slowly, so with flat billings and flat new subscriptions, a 30% jump in one quarter does not fit. The contract liability confirms it: \$4,800,000 + \$2,450,000 - \$3,000,000 = \$4,250,000, a drop of \$550,000. The likely error is recognizing subscription revenue for service not yet provided, such as recording some annual subscriptions in full at the start of the term. The next step is to trace a sample of Q4 revenue entries to the subscription contracts, recompute the ratable amounts, and move any excess back to the contract liability.

</MultipleChoice>

### Reading Credit Memos After Year-End {/* #reading-credit-memos-after-year-end */}

<Picture name="calendar" />

Some of the best evidence about December revenue arrives in January. A report of credit memos issued in the first weeks of the new year, matched to the invoices they cancel or reduce, is a standard cutoff analytic. A cluster of January credit memos against late-December invoices suggests that some December revenue should never have been recorded, or should have been recorded at a lower amount. The usual explanations are goods shipped without an order, side agreements that let customers return goods they cannot sell, and price reductions promised at the time of sale.

The credit memo is only the signal. The correction depends on what the documents show about conditions at year-end. If the customer never ordered the goods, there was no contract, and the December revenue is reversed. If a side agreement gave the customer a right of return, the consideration was variable: revenue is recognized only for goods not expected to be returned, with a refund liability for the rest, and if the seller has no basis for estimating returns under such terms, the constraint excludes the revenue on those goods entirely. Returns under the seller's normal policy that its year-end estimate already covered need no further adjustment, and a credit for a problem that first arose in January, such as goods damaged in the customer's own warehouse after delivery, does not change December revenue.

Suppose Bear Co.'s report shows \$90,000 of January credit memos: \$60,000 for goods shipped on December 29 to a customer that had not ordered them, and \$30,000 for returns under Bear's normal policy, within the estimate Bear recorded at year-end. Bear reverses \$60,000 of December revenue and makes no adjustment for the other \$30,000.

<MultipleChoice id="MCQ-BAR-00531">

Polar Inc. records revenue net of its estimate of returns under its standard 30-day return policy. Its analytics report lists credit memos issued in January, Year 2, against December, Year 1, invoices. Tracing them to documents shows:

| Credit memo | Amount |
|---|---:|
| Goods shipped December 30 to a customer that had not ordered them, returned in January | \$120,000 |
| Goods returned by a distributor under a side letter, signed in December by a sales manager, that let it return any goods it could not resell; Polar has no basis for estimating returns under such terms | 80,000 |
| Returns under the standard 30-day policy, within the amount Polar estimated at year-end | 40,000 |

By what amount is Polar's Year 1 revenue overstated?

- \$0
  > This treats the credit memos as Year 2 events. They show that conditions existing at December 31 made some December revenue wrong.
- \$80,000
  > This corrects only the side-letter sale. The goods shipped without an order were never under a contract, so their revenue is reversed too.
- \$120,000
  > This corrects only the goods shipped without an order. The side letter gave the distributor a right of return that Polar cannot estimate, so the constraint excludes the revenue on those goods.
- [o] \$200,000
  > The unordered goods (\$120,000) and the side-letter goods (\$80,000). The standard returns were already covered by Polar's year-end estimate.

The January credit memos are evidence about December. The \$120,000 of goods shipped without an order never had a contract, so that revenue is reversed. The side letter gave the distributor a right to return unsold goods, which makes the consideration variable, and because Polar has no basis for estimating such returns, the constraint excludes the \$80,000 of revenue. The \$40,000 of standard returns fell within Polar's year-end estimate, so they need no adjustment. Revenue is overstated by \$120,000 + \$80,000 = \$200,000.

</MultipleChoice>

---

## Putting It Together: A Multi-Element Contract {/* #putting-it-together-a-multi-element-contract */}

<Picture name="self-appraisal" />

Bear Co. signs a contract with Polar Inc. for a fixed price of \$620,000 that includes:

- **Custom equipment** built to Polar Inc.'s specifications and delivered in 6 months. Bear Co. has an enforceable right to payment for work completed to date.
- **Installation**, a routine two-week job after delivery that other vendors could also perform.
- **Two years of maintenance**, with quarterly on-site inspections.
- A **performance bonus** of \$40,000 if the equipment reaches a specified output level within 90 days of installation.

**Step 1: Contract.** Both parties have signed, rights and payment terms are clear, the contract has commercial substance, and collection is probable.

**Step 2: Performance obligations.** All three deliverables are distinct. The equipment works without Bear Co.'s installation, the installation is routine and does not modify the equipment, and the maintenance is a standard service. The contract has **three** performance obligations.

**Step 3: Transaction price.** The bonus has two possible outcomes, so the most likely amount (\$40,000) is used. Bear Co. has met the output level on 9 of its last 10 similar contracts, so it is probable that a significant reversal will not occur, and the bonus is included. The transaction price is \$620,000 + \$40,000 = \$660,000.

**Step 4: Allocation.** The bonus depends only on how the equipment performs, so it is allocated entirely to the equipment. That treatment is allowed when a variable payment relates specifically to one performance obligation and the result is consistent with the allocation objective. The fixed \$620,000 is allocated by relative SSP:

| Obligation | SSP | Share | Fixed price allocated | Bonus | Total allocated |
| --- | --: | --- | --: | --: | --: |
| Equipment | \$450,000 | 60% | \$372,000 | \$40,000 | \$412,000 |
| Installation | \$75,000 | 10% | \$62,000 | | \$62,000 |
| Maintenance | \$225,000 | 30% | \$186,000 | | \$186,000 |
| **Total** | **\$750,000** | **100%** | **\$620,000** | **\$40,000** | **\$660,000** |

**Step 5: Recognition.** The equipment has no alternative use to Bear Co. and Bear Co. has a right to payment to date, so it is recognized over time (cost-to-cost). Installation and maintenance are also recognized over time, because Polar Inc. receives and consumes the benefits as Bear Co. performs.

When the equipment is 50% complete, Bear Co. has earned \$412,000 × 50% = \$206,000 on it:

```journal
Equipment, 50% complete
Dr. Contract Asset[a] 206,000
Cr. Revenue[r] 206,000
```

Installation revenue of \$62,000 is recognized over the two weeks of work. Maintenance revenue is recognized evenly over eight quarters, \$186,000 / 8 = \$23,250 per quarter. Assuming Bear Co. bills the maintenance quarterly as it performs, each quarter's entry is:

```journal
Each quarter of maintenance
Dr. Accounts Receivable[a] 23,250
Cr. Service Revenue[r] 23,250
```

<MultipleChoice id="MCQ-BAR-00532">

Kodiak Corp. sells Grizzly Inc. custom equipment, installation, and maintenance for \$900,000. They are distinct, with standalone selling prices of \$800,000, \$50,000, and \$150,000. Kodiak will also receive a \$60,000 bonus if the equipment reaches a target output, but it has never built such equipment and has no basis for a prediction. Kodiak recognizes the equipment using cost-to-cost. At December 31, Year 1, the equipment is 40% complete, and installation and maintenance have not begun. What amount of revenue should Kodiak recognize for Year 1?

- [o] \$288,000
  > The equipment's share of the \$900,000 price is 80% (\$800,000 of \$1,000,000), or \$720,000, and 40% of that is \$288,000.
- \$312,000
  > This adds the \$60,000 bonus to the equipment's allocation. With no experience on which to predict the outcome, Kodiak cannot conclude that a significant reversal is improbable, so the constraint excludes the bonus.
- \$320,000
  > This applies the 40% to the equipment's \$800,000 standalone selling price. The \$100,000 discount is allocated across all three obligations, leaving \$720,000 for the equipment.
- \$360,000
  > This applies the equipment's progress to the whole \$900,000 price. Installation and maintenance are separate obligations, and none of their work has been done.

Step 3 sets the transaction price at \$900,000, because the bonus is constrained: Kodiak has no experience on which to base a conclusion that a significant reversal will not occur. Step 4 allocates the price by relative standalone selling price, giving the equipment \$900,000 × 80% = \$720,000. Step 5 recognizes the equipment over time: \$720,000 × 40% = \$288,000. Installation and maintenance have not started, so they add nothing for Year 1.

</MultipleChoice>

---

## Summary {/* #summary */}

| Skill | What to do |
| --- | --- |
| Counting performance obligations | Apply both distinct tests; combine items that are integrated, customized, or highly interdependent |
| Variable consideration | Use expected value for many outcomes and most likely amount for two; then apply the constraint |
| Shares and options with customers | Granted to a customer: Topic 718 performance condition (ASU 2025-04). Received from a customer: Topic 606 noncash consideration (ASU 2025-07) |
| Timing | Over time if any of the three criteria is met; otherwise at the point control transfers |
| Modifications | Separate contract only if distinct goods are added at SSP; otherwise prospective or cumulative catch-up |
| Licenses | Functional IP at a point in time; symbolic IP over time; sales-based or usage-based royalties only as the sales or usage occur |
| Principal or agent | Control before transfer decides gross or net |
| Data analytics | Identify the anomaly, explain it with a revenue error, trace it to documents, correct it |

BAR revenue questions reward interpretation more than memorization. Read the contract, map each term to a step in the model, and be ready to explain why revenue belongs in a particular amount and period. When a dashboard and the contracts disagree, find the gap and say how to fix it.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00533">

For \$1,000,000, Bear Co. sells Polar Inc. a software license, implementation services that significantly customize the software, and two years of post-contract support (PCS), with standalone selling prices of \$600,000, \$300,000, and \$100,000. Bear delivers the license on October 1, Year 1, and recognizes the customized software over time using cost-to-cost. That work is 40% complete at December 31, Year 1, and the PCS begins in Year 2. What amount of revenue should Bear recognize for Year 1?

- [o] \$360,000
  > The license and implementation form one performance obligation with a \$900,000 allocation, and 40% of it is earned: \$900,000 × 40%.
- \$400,000
  > This applies the 40% to the whole \$1,000,000 price. The PCS is a separate performance obligation that has not begun.
- \$720,000
  > This treats the license as a distinct license of functional IP, recognized at delivery (\$600,000), plus 40% of the implementation. The customization makes the license and implementation one combined obligation.
- \$900,000
  > This recognizes the combined obligation in full when the license is delivered. Because the license is not distinct, the combined obligation follows the over-time criteria and is recognized as the work progresses.

The implementation significantly customizes the software, so the license and implementation are not separately identifiable and form one performance obligation, with standalone selling prices totaling \$900,000; the PCS is distinct. The price equals the total standalone selling prices, so the combined obligation is allocated \$900,000. A license that is not distinct follows the over-time or point-in-time criteria of the combined obligation, which here is satisfied over time: \$900,000 × 40% = \$360,000. The PCS adds nothing for Year 1.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00534">

Kodiak Corp. agrees to redesign Grizzly Inc.'s distribution network for a fixed fee of \$1,000,000 plus a success fee based on Grizzly's savings over the next year. Based on many similar contracts, Kodiak estimates the success fee as follows:

| Success fee | Probability |
|---:|---:|
| \$0 | 10% |
| 150,000 | 30% |
| 300,000 | 40% |
| 400,000 | 20% |

Kodiak concludes that it is probable that a significant reversal of cumulative revenue will not occur if it includes \$150,000 of the success fee, but not if it includes more. What transaction price should Kodiak use for the contract?

- [o] \$1,150,000
  > The fixed fee plus the \$150,000 of the success fee that the constraint allows.
- \$1,245,000
  > This includes the full expected value of the success fee (\$245,000). Variable consideration is included only to the extent it is probable that a significant reversal will not occur, here \$150,000.
- \$1,300,000
  > This includes the most likely success fee (\$300,000), and it also ignores the constraint. The constraint limits the amount included to \$150,000.
- \$1,400,000
  > This includes the maximum success fee. Variable consideration is estimated and then constrained, never included at its highest possible amount.

With many possible outcomes, the expected value of the success fee is \$0 × 10% + \$150,000 × 30% + \$300,000 × 40% + \$400,000 × 20% = \$245,000. The constraint then limits the variable consideration included to the amount for which a significant reversal of cumulative revenue is not probable, \$150,000. The transaction price is \$1,000,000 + \$150,000 = \$1,150,000, and Kodiak updates it as the uncertainty resolves.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00535">

In December, Year 1, Panda Industries sells and delivers \$800,000 of products to Polar Inc., a grocery chain, and gives consumers 100,000 coupons worth \$1 each. For each coupon redeemed, Panda will reimburse Polar \$1 plus a \$0.10 handling fee, which does not pay for a distinct good or service. Based on experience, Panda expects 30% of the coupons to be redeemed, and 10,000 had been redeemed by December 31, Year 1. What amount of revenue should Panda recognize on the sale for Year 1?

- [o] \$767,000
  > The sale less the expected payments to Polar for 30,000 coupons at \$1.10 each, \$33,000.
- \$770,000
  > This leaves out the handling fee. Like the coupon reimbursement, it is paid to the customer for no distinct good or service, so it reduces revenue.
- \$789,000
  > This deducts only the coupons redeemed by year-end (10,000 × \$1.10). The payments Panda expects to make are variable consideration, estimated when the sale is recognized.
- \$800,000
  > This treats the coupons as a marketing expense. Payments to a customer that do not buy a distinct good or service reduce the transaction price.

Coupons that Panda reimburses to Polar are consideration payable to a customer, and so is the handling fee, because neither buys a distinct good or service. The amount Panda expects to pay is variable consideration, estimated from its experience: 100,000 × 30% = 30,000 coupons at \$1.10, or \$33,000. Revenue is \$800,000 - \$33,000 = \$767,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00536">

Kodiak Corp. provides four services under separate contracts. For which of the following services does the customer simultaneously receive and consume the benefits of Kodiak's performance as Kodiak performs?

- Preparing a tax return delivered only when finished
  > If Kodiak stopped partway, another preparer would have to substantially redo the work, because the customer receives nothing until the finished return is delivered.
- Building a custom machine in Kodiak's own plant
  > The customer receives nothing while the machine is built in Kodiak's plant. Such a contract is satisfied over time only under the third criterion, if the machine has no alternative use and Kodiak has a right to payment for work to date.
- Licensing finished software for one year
  > Software is functional IP. A license to it is a right to use the software as it exists when granted, recognized at the point in time the customer can first use it.
- [o] Carrying a customer's freight across the country
  > If Kodiak stopped partway, another carrier would not have to redo the distance already covered, so the customer receives and consumes the benefit of the transport as Kodiak performs.

The first over-time criterion is met when the customer simultaneously receives and consumes the benefits as the seller performs. The test is whether another provider taking over the remaining work would have to substantially redo the work done so far. A carrier taking over a shipment midway would not, so transport is satisfied over time. Work whose benefit reaches the customer only at the end, such as a finished return or a machine built in the seller's plant, fails this criterion.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00537">

In Year 1, Panda Industries contracts to sell Grizzly Inc. 800 distinct units of a product at \$25 each, the standalone selling price, and delivers 300. On January 3, Year 2, the parties add 500 units at \$19 each, the standalone selling price for Grizzly's larger volumes. In Year 2, Panda delivers the other 500 original units and 100 of the added units. What amount of revenue should Panda recognize for Year 2?

- \$11,400
  > This prices all 600 units at the new \$19. The original units keep their \$25 price, because the added units are a separate contract.
- \$13,200
  > This spreads the remaining consideration over all 1,000 remaining units at \$22 each. That prospective approach applies when the added units are not priced at their standalone selling price.
- [o] \$14,400
  > The added units are a separate contract, so the 500 original units are recognized at \$25 (\$12,500) and the 100 added units at \$19 (\$1,900).
- \$15,000
  > This prices all 600 units at the original \$25. The added units carry their own price of \$19 under the separate contract.

A modification is a separate contract when it adds distinct goods at their standalone selling price. Panda's added units are distinct and priced at \$19, their standalone selling price for Grizzly's larger volumes, so the original contract continues unchanged and the added units form a new contract. Year 2 revenue is 500 × \$25 + 100 × \$19 = \$12,500 + \$1,900 = \$14,400.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00538">

On January 1, Year 1, Grizzly Inc. licensed its payroll software to Kodiak Corp. for three years for a fee paid at signing. The contract includes no updates or other services. On October 1, Year 3, Kodiak renewed the license for Years 4 and 5 and paid a \$100,000 renewal fee. When should Grizzly recognize the \$100,000 as revenue?

- On October 1, Year 3, when Kodiak signs the renewal
  > Revenue for a renewal of a license cannot be recognized before the renewal period begins, even though the fee is paid at signing.
- Evenly over Years 4 and 5, as the license period passes
  > This treats the software as symbolic IP. Software has standalone functionality, so a license to it is recognized at a point in time.
- On December 31, Year 5, when the renewal period ends
  > A right to use functional IP is recognized when the customer can first use and benefit from the license, not when the license expires.
- [o] On January 1, Year 4, when the renewal period begins
  > Software is functional IP, recognized at the point in time the customer can use and benefit from the license, and a renewal cannot be recognized before its period begins.

A license to software, which is functional IP, is a right to use the IP as it exists when the license is granted, recognized at a point in time. For a renewal, that point cannot come before the renewal period begins, because Kodiak cannot use and benefit from the renewed rights until then. Grizzly reports the \$100,000 as a contract liability from October 1, Year 3, and recognizes it on January 1, Year 4.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00539">

Grizzly Inc. reports fourth-quarter revenue of \$9,000,000 and gross profit of \$2,700,000, a gross margin of 30%, down from 36% in the third quarter. In the fourth quarter, it began selling furniture that suppliers price, ship directly to customers, and take back if returned. Grizzly keeps 10% of each sale. It recorded the \$2,000,000 customers paid as revenue and the \$1,800,000 it remitted to suppliers as cost of sales. What is Grizzly's fourth-quarter gross margin after the error is corrected?

- 30.0%
  > This is the gross margin before the correction. Reporting the furniture net changes revenue, though not gross profit.
- 35.7%
  > This removes the furniture line entirely, including Grizzly's \$200,000 fee (\$2,500,000 ÷ \$7,000,000). As an agent, Grizzly still reports its fee as revenue.
- [o] 37.5%
  > Revenue falls to \$7,200,000 (\$9,000,000 - \$2,000,000 + \$200,000), and gross profit stays \$2,700,000: \$2,700,000 ÷ \$7,200,000.
- 38.6%
  > This removes the \$2,000,000 of furniture sales but leaves Grizzly's \$200,000 fee out of revenue while keeping it in gross profit (\$2,700,000 ÷ \$7,000,000).

The suppliers set the price, fulfill the orders, and bear the inventory risk, so Grizzly is an agent for the furniture and reports only its \$200,000 fee as revenue. Corrected revenue is \$9,000,000 - \$2,000,000 + \$200,000 = \$7,200,000. Gross profit does not change, because the fee was already the difference between the \$2,000,000 and the \$1,800,000. The corrected gross margin is \$2,700,000 ÷ \$7,200,000 = 37.5%, above the third quarter's 36%, so all of the apparent drop came from reporting the agency sales gross.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00540">

Panda Industries bills one-year software subscriptions in advance and recognizes them evenly over the term. Its Year 2 ledger shows a contract liability of \$500,000 at January 1, billings of \$1,200,000, revenue of \$1,250,000, and a contract liability of \$450,000 at December 31. A recomputation shows that \$600,000 of the subscriptions billed is still unearned at December 31, Year 2. What amount of subscription revenue should Panda report for Year 2?

- [o] \$1,100,000
  > The beginning contract liability plus billings, less the \$600,000 still unearned at year-end: \$500,000 + \$1,200,000 - \$600,000.
- \$1,200,000
  > This reports the year's billings as revenue. Subscriptions billed in advance are revenue only as the service is provided over each term.
- \$1,250,000
  > This is the revenue recorded in the ledger. The recomputation shows that \$150,000 of it is for service not yet provided.
- \$1,300,000
  > This reverses the beginning and ending balances (\$600,000 + \$1,200,000 - \$500,000). Revenue is the beginning balance plus billings less the ending balance.

For a business that bills in advance, the ending contract liability equals the beginning balance plus billings minus the revenue recognized from it. With the correct ending balance of \$600,000, revenue is \$500,000 + \$1,200,000 - \$600,000 = \$1,100,000. Panda's ledger shows \$1,250,000 and an ending liability of \$450,000, so it recognized \$150,000 too much revenue and should move it back to the contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00541">

Bear Co. sells Kodiak Corp. custom equipment and two years of maintenance for \$760,000. They are distinct, with standalone selling prices of \$600,000 and \$200,000. Kodiak will also pay an \$80,000 bonus that depends only on how the equipment performs and that the constraint does not limit. Bear recognizes the equipment over time using cost-to-cost. At December 31, Year 1, it is 50% complete, and maintenance has not begun. What amount of revenue should Bear recognize for Year 1?

- \$285,000
  > This leaves out the bonus (\$570,000 × 50%). The constraint does not limit it, so it is part of the transaction price.
- \$315,000
  > This allocates the bonus by standalone selling price along with the fixed price ((\$760,000 + \$80,000) × 75% × 50%). A variable payment that relates only to the equipment is allocated entirely to it.
- [o] \$325,000
  > The equipment's 75% share of the fixed price (\$570,000) plus the whole \$80,000 bonus, times 50%.
- \$340,000
  > This uses the equipment's standalone selling price of \$600,000 instead of its allocated share of the discounted fixed price ((\$600,000 + \$80,000) × 50%).

The \$40,000 discount on the fixed price is spread over both obligations by standalone selling price, so the equipment receives \$760,000 × (\$600,000 ÷ \$800,000) = \$570,000. The bonus depends only on the equipment's performance, so it is allocated entirely to the equipment, giving \$650,000. The equipment is recognized over time, so Year 1 revenue is \$650,000 × 50% = \$325,000. Maintenance has not begun and adds nothing.

</MultipleChoice>
