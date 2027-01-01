---
uid: far-conceptual-framework
description: "The FASB Conceptual Framework: qualitative characteristics, elements, recognition, and measurement. Free FAR chapter with practice questions."
---

# Conceptual Framework for Financial Reporting

<Picture name="old-contract" />

The **FASB Conceptual Framework** is the set of objectives and fundamental concepts that the Financial Accounting Standards Board (FASB) uses to develop accounting standards. Think of it as the constitution of financial reporting: it does not prescribe specific rules, but every topic in the Accounting Standards Codification (ASC) is built on it, and preparers can use it to reason through transactions that no standard addresses. On the exam, the framework shows up in direct definition questions and, more quietly, as the logic behind classification answers. This chapter follows the framework's own order: the objective of reporting, the qualities that make information useful, the elements, recognition and measurement, and finally the assumptions and principles that sit underneath them.

## The Concepts Statements {/* #the-concepts-statements */}

The framework is published in the FASB's **Concepts Statements** (officially *Statements of Financial Accounting Concepts*). Since 2010, the FASB has modernized and consolidated its older Concepts Statements into a single unified Conceptual Framework, finishing the measurement guidance in 2024. The current framework covers eight core areas:

| Framework area | What it addresses |
|---|---|
| **Objective of general purpose financial reporting** | Who the primary users are and what decisions financial reports support |
| **Qualitative characteristics** | The fundamental and enhancing qualities that make financial information useful |
| **Elements of financial statements** | Definitions of the ten building blocks, from assets and liabilities to comprehensive income |
| **Recognition and derecognition** | The three criteria for recording an item in the financial statements, and when to remove it |
| **Measurement** | The entry price and exit price systems for assigning dollar amounts to items |

Three additional parts of the framework address the **reporting entity**, **presentation**, and **notes to financial statements**, summarized later in this chapter.

<Picture name="law-books" />

Concepts Statements are **not** authoritative GAAP (generally accepted accounting principles). The FASB has also removed references to them from the Codification itself, which underlines that they guide standard setting rather than govern individual transactions. When no Codification topic addresses a transaction, an entity first looks for guidance on similar transactions within authoritative GAAP, and only then considers nonauthoritative sources such as the Concepts Statements, widely followed industry practice, and textbooks. Even then, a Concepts Statement helps the entity reason; it does not become GAAP. The Concepts Statements are still testable: the FAR blueprint lists the FASB Concepts Statements among its references.

```drawing
id: FIG-FAR-00022
# Where to look for an answer, in order
text: Three places to look, in order. If authoritative GAAP has a rule on the transaction, follow it. If not, and it has a rule on similar transactions, apply that one. If it has neither, consider nonauthoritative sources, such as the Concepts Statements, industry practice, and textbooks.
slide: far/1.4/what/2
stairs
- Does GAAP // cover it? | Yes > Follow it | No
- Does it cover // something similar? | Yes > Apply that one | No
- (end) Nonauthoritative // sources
```

<MultipleChoice id="MCQ-FAR-00013">

Grizzly Inc. enters into a transaction that U.S. GAAP does not address, and the FASB's authoritative guidance includes nothing on similar transactions. Grizzly's controller turns to the FASB's Concepts Statements for help. Which of the following statements about the Concepts Statements is correct?

- [o] They guide the FASB in setting standards but are not authoritative GAAP.
  > The Concepts Statements set out the objectives and concepts the FASB uses to develop standards. Grizzly may consider them as nonauthoritative guidance, but they do not become GAAP.
- They are authoritative GAAP and override any conflicting FASB standards.
  > Apart from SEC rules for registrants, the Codification is the source of authoritative nongovernmental GAAP. A Concepts Statement never overrides it.
- They become authoritative GAAP for transactions that no standard addresses.
  > When the Codification is silent, an entity looks first to authoritative guidance on similar transactions and then to nonauthoritative sources, which include the Concepts Statements. They stay nonauthoritative.
- They apply only to public business entities that file with the SEC.
  > The framework underlies all of the FASB's standards, for public and private entities alike. Nothing in it limits it to SEC filers.

The Concepts Statements are the FASB's tools for setting standards, and they are not authoritative GAAP in any situation. When no topic addresses a transaction, Grizzly first considers authoritative guidance for similar transactions, then nonauthoritative sources such as the Concepts Statements, which help it reason toward an answer without becoming GAAP themselves.

</MultipleChoice>

---

## Objective of General Purpose Financial Reporting {/* #objective-of-general-purpose-financial-reporting */}

The objective of general purpose financial reporting is to provide **financial information about the reporting entity that is useful to existing and potential investors, lenders, and other creditors** in making decisions about providing resources to the entity.

To make those decisions, users need to assess the entity's prospects for future net cash inflows and how well management has discharged its stewardship of the entity's resources. That in turn requires information about the entity's economic resources and the claims against them (financial position) and about changes in those resources and claims (financial performance).

<Picture name="banker" />

The key word is **decision-usefulness**, and the key audience is **capital providers**: investors and creditors, not managers, regulators, or the general public. Exam questions often offer one of those other groups as a distractor.

Consider Polar Co., which is deciding whether to extend a \$500,000 line of credit to Panda Industries. Polar will look at whether Panda has enough assets to cover its existing obligations, whether its revenue trends suggest it can repay, and whether its operating cash flow is positive and stable. That is exactly the kind of decision the framework is designed to support.

<MultipleChoice id="MCQ-FAR-00014">

Under the FASB's conceptual framework, which of the following is a primary user of Panda Industries' general purpose financial statements?

- Panda's chief financial officer, who prepares the annual budget
  > Management can get the information it needs internally, so it does not need to rely on general purpose reports. It is not the audience they are directed to.
- A state agency that regulates Panda's factory emissions
  > Regulators may find the reports useful, but the reports are not primarily directed to them. The framework aims at those who provide resources to the entity.
- [o] A bank deciding whether to renew Panda's line of credit
  > Lenders are capital providers. General purpose reports are meant to help existing and potential investors, lenders, and other creditors decide whether to provide resources to the entity.
- A local newspaper writing about Panda's hiring plans
  > Members of the public may read the reports, but the framework does not direct them to the general public. Its audience is capital providers.

The objective of general purpose financial reporting is to provide financial information that is useful to existing and potential investors, lenders, and other creditors in making decisions about providing resources to the entity. A bank deciding whether to renew a line of credit is making exactly that decision. Management, regulators, and the public may use the reports too, but they are not the primary users.

```drawing
id: FIG-FAR-01012
# Primary users are the ones who provide the money
text: Provides resources to Panda: The bank, with a line of credit. Uses the reports for something else: The chief financial officer; The state regulator; The local newspaper.
buckets
- Provides resources to Panda
  - __The bank, with a line of credit__
- Uses the reports for something else
  - The chief financial officer
  - The state regulator
  - The local newspaper
```

</MultipleChoice>

### Limits of General Purpose Reports {/* #limits-of-general-purpose-reports */}

The Conceptual Framework is just as clear about what general purpose financial reports cannot do, and some exam questions turn on these limits.

First, the reports do not and cannot provide all of the information that investors, lenders, and other creditors need. Users also have to consider information from other sources, such as general economic conditions, political events, and the outlook for the industry and the company.

<Picture name="share-price" />

Second, the reports are **not designed to show the value of the reporting entity**. They provide information that helps users estimate that value. Many assets are reported at cost or depreciated cost rather than at current prices, and some sources of value, such as a reputation built up over many years or a skilled workforce, are not recognized at all. So the equity on a balance sheet rarely matches the market value of the entity's shares, and a gap between the two is not a sign of an error.

Third, the reports rest to a large extent on **estimates, judgments, and models** rather than exact depictions. Information can be useful even though it is an estimate, as long as it is faithfully represented.

For example, Panda Industries reports total stockholders' equity of \$4,000,000 at a date when the market value of its shares is \$10,000,000. Panda's statements can be entirely correct. The \$6,000,000 difference reflects investors' own estimates of Panda's value, which the statements help them make but were never meant to report.

```drawing
id: FIG-FAR-00023
# Panda's equity on the books is not its market value
text: Two bars on one scale. Panda's stockholders' equity on the balance sheet is $4,000,000. The market value of its shares is $10,000,000, which is $6,000,000 more.
slide: far/1.4/who/3
stack max=10000000 Stockholders' equity on the balance sheet
- gray 4000000 $4,000,000
stack max=10000000 Market value of the shares
- gray 4000000 $4,000,000
- green 6000000 $6,000,000 ;; What investors see beyond the books
```

<MultipleChoice id="MCQ-FAR-00015">

Polar Co.'s December 31, Year 2, balance sheet reports total stockholders' equity of \$3,000,000. On that date, the market value of Polar's outstanding common stock is \$8,000,000. Polar's auditor has issued an unmodified opinion on the statements. Under the FASB's conceptual framework, which of the following best explains the difference between the two amounts?

- Polar's statements do not faithfully represent its financial position
  > Faithful representation means depicting what the statements purport to depict, under GAAP's measurement attributes. They do not purport to show market value, so a gap between equity and market value is not evidence of a misstatement.
- Polar should have remeasured all of its assets at fair value
  > GAAP uses several measurement attributes. Many assets, such as inventory and equipment, stay at cost or depreciated cost, and nothing in the framework calls for remeasuring everything to fair value.
- [o] General purpose reports are not designed to show Polar's value
  > The reports provide information that helps investors estimate an entity's value, but they do not report that value. The market price of the shares reflects investors' own estimates.
- Polar's equity includes only the amounts its owners have invested
  > Equity is the residual interest, assets minus liabilities. It includes retained earnings and accumulated other comprehensive income as well as owners' investments, so this does not explain the gap.

The framework says that general purpose financial reports are not designed to show the value of a reporting entity; they provide information that helps users estimate it. Because many assets are measured at cost and some sources of value, such as reputation, are not recognized at all, equity on the balance sheet usually differs from the market value of the shares. The auditor's unmodified opinion fits that conclusion: the difference is no sign of an error.

```drawing
id: FIG-FAR-01013
# The balance sheet does not try to show what Polar is worth
text: A bar. Market value of Polar's stock: $8,000,000: $3,000,000 (on the balance sheet) and $5,000,000 (assets kept at cost, and value that is never recognized).
stack max=8000000 Market value of Polar's stock: $8,000,000
- green 3000000 $3,000,000 ;; On the balance sheet
- (hatch) 5000000 $5,000,000 ;; Assets kept at cost, and value // that is never recognized
```

</MultipleChoice>

---

## Qualitative Characteristics of Useful Information {/* #qualitative-characteristics-of-useful-information */}

The Conceptual Framework describes the qualities that make financial information useful. They come in two tiers. The **fundamental** characteristics, relevance and faithful representation, are required: information without both is not useful. The **enhancing** characteristics make information that is already relevant and faithfully represented more useful.

```mermaid
%% FIG-FAR-00024
graph LR
    A["Useful<br/>information"] --> B["Fundamental"]
    A --> C["Enhancing"]
    B --> D["Relevance"]
    B --> E["Faithful<br/>representation"]
    D --> D1["Predictive<br/>value"]
    D --> D2["Confirmatory<br/>value"]
    D --> D3["Materiality"]
    E --> E1["Complete"]
    E --> E2["Neutral"]
    E --> E3["Free from<br/>error"]
    C --> F["Comparability"]
    C --> G["Verifiability"]
    C --> H["Timeliness"]
    C --> I["Understandability"]
```

### Relevance {/* #relevance */}

<Picture name="telescope" />

Information is **relevant** if it can make a difference in a user's decision. It does so by having **predictive value** (it helps users form expectations about future outcomes), **confirmatory value** (it gives feedback on earlier evaluations), or both.

**Materiality** is discussed alongside relevance, because both turn on what makes a difference to a decision maker, but the two can be distinguished: relevance is about what type of information is useful, while materiality is entity specific. Under the current Conceptual Framework, an omission or misstatement is material if, in light of the surrounding circumstances, its size makes it probable that the judgment of a reasonable person relying on the report would have been changed or influenced by including or correcting it. Because materiality depends on the entity's own circumstances, there is no universal dollar threshold: an amount that is material for a small company like Kodiak Partners may be immaterial for a large public company.

<MultipleChoice id="MCQ-FAR-00016">

Under the FASB's current conceptual framework, which of the following statements about materiality is correct?

- It is an enhancing qualitative characteristic, like comparability.
  > The enhancing characteristics are comparability, verifiability, timeliness, and understandability. Materiality is discussed with relevance, a fundamental characteristic.
- It applies to recognition decisions but not to disclosure decisions.
  > Materiality applies to an omission or misstatement anywhere in the financial report, including the notes. Both recognition and disclosure are subject to it.
- It is any amount equal to at least 5% of pretax income.
  > Percentages like this are rules of thumb used in practice. The framework sets no percentage, because what is material depends on the entity's circumstances.
- [o] It is entity specific, with no uniform quantitative threshold.
  > Materiality depends on the nature and size of the item in light of the entity's own circumstances, so the framework cannot set a single threshold for everyone.

An omission or misstatement is material if, in light of the surrounding circumstances, its size makes it probable that the judgment of a reasonable person relying on the report would have been changed or influenced. Relevance concerns what type of information is useful; materiality is specific to the entity, so the FASB does not prescribe a quantitative threshold.

</MultipleChoice>

### Faithful Representation {/* #faithful-representation */}

<Picture name="half-story" />

Information **faithfully represents** an economic phenomenon when it is **complete** (it includes everything a user needs to understand the phenomenon), **neutral** (it is free from bias in selection or presentation), and **free from error** (the description has no errors or omissions). Free from error does not mean perfectly precise. An estimate can be free from error if it is clearly described as an estimate and the process used to make it was applied without error.

<RealExample logos="under-armour" title="Orders moved forward, and nothing said">

An SEC case shows why "complete" is on the list. In 2021, the [SEC found](https://www.sec.gov/news/press-release/2021-78) that, from the third quarter of 2015 through the end of 2016, Under Armour had asked customers to take orders early that they had wanted in the next quarter. It had moved about \$408 million of orders forward this way over six quarters. It kept telling investors why its sales were growing, and it did not tell them about this. The SEC found that leaving it out was misleading, and Under Armour paid \$9 million without admitting or denying the findings. The SEC's order made [no finding](https://www.sec.gov/files/litigation/admin/2021/33-10940.pdf) that the revenue was recorded wrongly. The problem was what a reader was not told.

</RealExample>

"Faithful representation" replaced the older term "reliability" when the FASB updated the Conceptual Framework. Expect the newer term on the exam.

<MultipleChoice id="MCQ-FAR-00017">

Each year, Kodiak Corp. picks from several acceptable estimates of its warranty liability the one that meets the earnings target in its executive bonus plan, and it accurately describes the amount in the notes as an estimate. Under the FASB's conceptual framework, which of the following does this practice most directly impair?

- [o] Neutrality, a component of faithful representation
  > A neutral depiction is free from bias in the selection or presentation of information. Choosing among acceptable estimates to hit a bonus target is bias in selection, even when each estimate is honestly labeled.
- Predictive value, a component of relevance
  > Predictive value concerns whether information helps users form expectations about future outcomes. The problem here is not the kind of information reported but the slant in choosing it.
- Freedom from error, a component of faithful representation
  > Free from error means the description has no errors and the estimation process was applied without error. Kodiak describes each estimate accurately as an estimate, so the defect is bias, not error.
- Verifiability, an enhancing qualitative characteristic
  > Verifiability is an enhancing characteristic: independent observers could agree that a depiction is faithful. The practice most directly fails a fundamental characteristic, through bias in what is selected.

Faithful representation has three components: complete, neutral, and free from error. Neutrality means no bias in the selection or presentation of information, so picking among acceptable estimates to produce a desired result fails it even if every estimate is described accurately. Because faithful representation is a fundamental characteristic, information that lacks it is not useful, however relevant it is.

```drawing
id: FIG-FAR-01014
# Each estimate is acceptable, but the choice is biased
text: A table. Complete: Yes: the notes describe it. Free from error: Yes: an acceptable estimate. Neutral: No: picked to hit a target.
table Faithful representation | Kodiak's warranty estimate
- Complete | Yes: the notes describe it
- Free from error | Yes: an acceptable estimate
- Neutral | __No: picked to hit a target__
```

</MultipleChoice>

#### Neutrality and Conservatism {/* #neutrality-and-conservatism */}

<Picture name="too-careful" />

Older study materials often present **conservatism** (also called prudence) as a guiding principle: when in doubt, choose the estimate that reports lower assets and lower income. The current framework does not include conservatism or prudence among the qualitative characteristics, and it does not treat it as a constraint either. The FASB's reasoning is that a deliberate tilt toward understatement is still a bias, so including conservatism would be inconsistent with neutrality. An understatement also tends to reverse: assets or income understated this year usually mean income overstated in a later year, when the item is used up, sold, or settled.

That does not make every GAAP rule symmetrical. Some standards treat gains and losses differently on purpose. A loss contingency is accrued when a loss is probable and can be reasonably estimated, but a gain contingency is usually not recognized until it is realized, and inventory is written down below cost but never written up above it. Those are choices the FASB made in specific standards. They are not a general license for preparers to lean toward the lower number.

<Picture name="tilted-scale" />

For example, suppose Grizzly Inc.'s best estimate of its warranty obligation at year-end is \$100,000. If its controller records \$150,000 "to be safe," this year's income is understated by \$50,000, and a later year's income will be overstated by the same amount when the excess turns out not to be needed. Neutral reporting records the best estimate.

Say that Grizzly's income would be \$200,000 in each of the two years with the best estimate. With the extra \$50,000, it reports \$150,000 and then \$250,000. Income seems to grow by two thirds, though nothing about the business changed:

```drawing
id: FIG-FAR-00025
# Playing it safe only moves income to a later year
text: Grizzly's income in two years. With the best estimate, it is $200,000 in both years. With $50,000 too much warranty expense in the first year, it is $150,000 and then $250,000. The two years add up to $400,000 either way.
slide: far/1.4/padding/3
columns h=280 $
- (legend) gray With the best estimate
- (legend) green With $50,000 extra
- This year | 200,000 | 150,000
- A later year | 200,000 | 250,000
[phone]
text With the best estimate
columns h=230 max=250000 $
- This year | 200,000
- A later year | 200,000
text With $50,000 extra
columns h=230 max=250000 $
- green This year | 150,000
- green A later year | 250,000
```

<MultipleChoice id="MCQ-FAR-00018">

Bear Co.'s chief financial officer says that, whenever two estimates of an amount are equally well supported, the FASB's conceptual framework requires Bear to report the one that produces lower assets and lower net income. Bear's controller disagrees. Which of the following statements is consistent with the current framework?

- Conservatism is part of faithful representation, so the CFO is right
  > The framework lists three components of faithful representation: complete, neutral, and free from error. Conservatism is not one of them.
- Conservatism is an enhancing characteristic, so lower estimates are preferred
  > The enhancing characteristics are comparability, verifiability, timeliness, and understandability. Conservatism is not among them.
- Conservatism is a constraint on reporting, like the cost constraint
  > Some older materials list conservatism as a constraint. In the current framework, cost is the only pervasive constraint on what is reported.
- [o] Leaning toward the lower estimate is a bias that impairs neutrality
  > Neutral information is free from bias in selection or presentation, in either direction. A policy of always picking the lower of two equally supported estimates is a bias toward understatement.

The current framework does not include conservatism or prudence as a qualitative characteristic or a constraint, because a deliberate tilt toward understatement would be inconsistent with neutrality. When two estimates are equally well supported, nothing in the framework favors the lower one. The asymmetric rules that do exist, such as not recognizing gain contingencies until they are realized, come from specific standards, not from a general principle of conservatism.

</MultipleChoice>

### Enhancing Characteristics {/* #enhancing-characteristics */}

| Characteristic | Description |
|---|---|
| **Comparability** | Users can identify similarities and differences between entities or periods |
| **Verifiability** | Different knowledgeable and independent observers could reach consensus that the information is faithfully represented |
| **Timeliness** | Information is available to decision makers before it loses its capacity to influence decisions |
| **Understandability** | Information is classified, characterized, and presented clearly and concisely |

<MultipleChoice id="MCQ-FAR-00019">

Grizzly Inc. estimates its liability for cleaning up a contaminated site at \$2,000,000, using an engineering model. Its auditor's specialist and an outside engineering firm, working independently from the same site data, each arrive at an estimate within 2% of Grizzly's. Under the FASB's conceptual framework, which of the following qualitative characteristics do these results most directly demonstrate?

- Comparability, an enhancing characteristic
  > Comparability lets users identify similarities and differences between entities or periods. Nothing here compares Grizzly with another entity or another year.
- Confirmatory value, a component of relevance
  > Confirmatory value is feedback on earlier evaluations, such as actual results compared with a forecast. Here independent parties reproduce a current estimate.
- [o] Verifiability, an enhancing characteristic
  > Different knowledgeable and independent observers reached consensus, though not complete agreement, that the estimate faithfully represents the liability.
- Neutrality, a component of faithful representation
  > Neutrality is the absence of bias in selecting or presenting information. Independent observers agreeing on an amount shows that it can be verified, a separate quality.

Verifiability means that different knowledgeable and independent observers could reach consensus that a depiction is faithful. It may be direct (observing or counting) or indirect (checking the inputs of a model and recalculating the outputs with the same method), as the specialist and the engineering firm did here. It is an enhancing characteristic: it makes information that is already relevant and faithfully represented more useful.

</MultipleChoice>

#### Comparability and Consistency {/* #comparability-and-consistency */}

Comparability is the one qualitative characteristic that never applies to a single item. A comparison needs at least two: two entities, or two periods of the same entity. Comparable information lets users see both the similarities and the differences.

**Consistency** is related, but it is not the same thing. It means using the same methods for the same items, either from period to period within one entity or in a single period across entities. Comparability is the goal, and consistency helps achieve it. Comparability is also not **uniformity**. For information to be comparable, like things must look alike and different things must look different; forcing unlike items into one method would make them look alike when they are not. On the other hand, permitting different methods for the same kind of item makes comparison harder.

Because consistency serves comparability, GAAP does not let an entity switch methods at will. An entity may change an accounting principle only when a new standard requires it or the new principle is preferable, and it generally applies the change retrospectively, so that every period presented uses the same method. The chapter on accounting changes covers the details.

For example, Polar Co. has costed its inventory under first-in, first-out (FIFO) every year since it began operations, so its own statements are consistent from year to year. Grizzly Inc., a competitor, uses the weighted-average method for similar inventory. A reader comparing the two companies' cost of goods sold has to allow for that difference, which is why each discloses its inventory method in its accounting policies note.

```drawing
id: FIG-FAR-00026
# Consistent is not the same as comparable
text: Two comparisons. Within one company, Polar uses FIFO every year, so it is consistent. Between two companies, Polar uses FIFO and Grizzly uses weighted average, which makes them harder to compare, so each names its method in its notes.
slide: far/1.4/better/3
buckets h=190
- ![three-folders] One company, every year
  - Polar: always FIFO
  - This is __consistent__
- ![two-forms] Two companies, side by side
  - Polar: FIFO. Grizzly: weighted average
  - They are __harder to compare__
```

<RealExample logos="hershey, mondelez" title="LIFO at Hershey, average cost at Mondelez">

<Picture name="chocolate-line" />

Two chocolate makers give a reader the same work.

For about 72% of its inventories at the end of 2025, Hershey assumed that the newest costs are sold first ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/47111/000162828026008586/R10.htm)).

Mondelez, the maker of Oreo and Toblerone, uses the average cost ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1103982/000162828026005345/R10.htm)).

GAAP allows both. When the price of cocoa jumps, though, the two methods give a different cost for the same bar, so a reader checks the notes before comparing the two companies.

</RealExample>

<MultipleChoice id="MCQ-FAR-00020">

Panda Industries has depreciated its delivery vehicles on the straight-line method since it was formed, and it discloses that policy each year. Kodiak Corp., a competitor of similar size, depreciates similar vehicles on the double-declining-balance method. Under the FASB's conceptual framework, which of the following statements is correct?

- The two companies' statements are comparable, because each company is consistent
  > Consistency within each company makes each company's own periods comparable. It does not make Panda comparable with Kodiak when the two use different methods for similar vehicles.
- Comparability requires Kodiak to adopt the straight-line method next year
  > Comparability is not uniformity. GAAP permits either method, and comparability does not require every entity to use the same one.
- Consistency is the goal, and comparability is a means of achieving it
  > This reverses the relationship. The framework calls comparability the goal and consistency a means of achieving it.
- [o] Panda is consistent, but its statements are harder to compare with Kodiak's
  > Panda uses the same method from period to period, which is consistency. Because Kodiak uses a different method for similar vehicles, a reader comparing the two must allow for the difference.

Consistency means using the same methods for the same items, from period to period within an entity or across entities in a single period. Panda's unchanged policy makes its own statements consistent. Comparability is the goal that consistency serves, and permitting different methods for similar items diminishes it, so a reader comparing Panda with Kodiak must adjust for the two depreciation methods. Because comparability does not mean uniformity, neither company is required to change.

```drawing
id: FIG-FAR-01015
# The same every year, but not the same as Kodiak
text: A table. Year 1, Panda: Straight-line; Kodiak: Double-declining. Year 2, Panda: Straight-line; Kodiak: Double-declining. Year 3, Panda: Straight-line; Kodiak: Double-declining. Down Panda's column: consistent. Across a row: harder to compare.
table | Panda | Kodiak
- Year 1 | Straight-line | Double-declining
- Year 2 | Straight-line | Double-declining
- Year 3 | Straight-line | Double-declining
small Down Panda's column: consistent. Across a row: harder to compare.
```

</MultipleChoice>

### The Cost Constraint {/* #the-cost-constraint */}

The benefits of reporting financial information should justify the costs of providing and using it. This **cost constraint** applies to all financial reporting. It is a constraint on useful reporting, not a qualitative characteristic.

---

## Elements of Financial Statements {/* #elements-of-financial-statements */}

The framework defines **ten elements**, the building blocks of every financial statement, updated by the FASB in 2021.

```drawing
id: FIG-FAR-00027
# Ten elements, in three groups
text: The ten elements. Three are on the balance sheet: assets, liabilities, and equity. Four are on the income statement: revenues, expenses, gains, and losses. The other three are comprehensive income, investments by owners, and distributions to owners.
slide: far/1.4/elements
buckets h=170
- ![assets] Balance sheet
  - Assets
  - Liabilities
  - Equity
- ![register] Income statement
  - Revenues and expenses
  - Gains and losses
- ![shareholders] Other elements
  - Comprehensive income
  - Investments by owners
  - Distributions to owners
```

### Balance Sheet Elements {/* #balance-sheet-elements */}

| Element | Definition |
| --- | --- |
| **Assets** | A present right of an entity to an economic benefit |
| **Liabilities** | A present obligation of an entity to transfer an economic benefit |
| **Equity (Net Assets)** | The residual interest in the assets of an entity after deducting its liabilities: $\text{Equity} = \text{Assets} - \text{Liabilities}$ |

These definitions replaced the older framework versions, which described assets and liabilities as "probable" future economic benefits and sacrifices. You may still see the older wording in some study materials.

<MultipleChoice id="MCQ-FAR-00021">

Under the FASB's current conceptual framework, which of the following is the definition of an asset?

- Probable future economic benefits obtained or controlled as a result of past events
  > This is the older wording, which the current Conceptual Framework replaced. The current definition drops the word "probable."
- [o] A present right of an entity to an economic benefit
  > This is the current Conceptual Framework definition. It looks at a right that exists now; how likely the benefit is affects recognition and measurement, not the definition.
- The residual interest in an entity's assets after deducting its liabilities
  > This defines equity (net assets), the element that remains after liabilities are subtracted from assets.
- A resource to which the entity holds legal title
  > Legal title is neither required nor enough. A lessee has an asset in its right to use leased property without owning it, and title to something with no economic benefit is not an asset.

The current FASB Conceptual Framework defines an asset as a present right of an entity to an economic benefit, and a liability as a present obligation of an entity to transfer an economic benefit. The older definitions spoke of "probable" future benefits and sacrifices, and that wording still appears in some study materials. Whether an asset is recognized, and at what amount, are separate questions of recognition and measurement.

```drawing
id: FIG-FAR-01016
# The current definitions dropped the word "probable"
text: A table. Asset, Older wording: Probable future benefits; Current wording: A present right to a benefit. Liability, Older wording: Probable future sacrifices; Current wording: A present obligation.
table | Older wording | Current wording
- Asset | Probable future benefits | __A present right__ to a benefit
- Liability | Probable future sacrifices | A present obligation
[phone]
table | Older | Current
- Asset | Probable benefits | __A present right__
- Liability | Probable sacrifices | A present obligation
```

</MultipleChoice>

#### When an Obligation Is Present {/* #when-an-obligation-is-present */}

<Picture name="contract" />

The word **present** in the asset and liability definitions does a lot of work. A liability exists only if, at the balance sheet date, the entity already has an obligation to transfer an economic benefit, usually because of something that has already happened: goods or services received, money borrowed, cash collected in advance, a dividend declared. A plan, a budget, or an expectation of future spending is not enough, because the entity can still change course and avoid the outflow. The same test applies to assets: hoping that a new advertising campaign will bring in sales is not a present right to an economic benefit.

The obligation does not have to be due immediately, and its amount can be an estimate. What matters is that it exists now. Consider Bear Co. at December 31, Year 1:

| Item | Liability at December 31? |
|---|---|
| Wages employees earned in late December, payable January 5 | Yes: the employees have already done the work |
| A \$40,000 deposit from a customer for goods to ship in February | Yes: Bear must deliver the goods or return the cash |
| A Year 2 advertising budget of \$200,000 approved by the board | No: Bear can cancel or change the budget |
| Losses expected from operating a store in Year 2 | No: future operating losses are not a present obligation |

<MultipleChoice id="MCQ-FAR-00022">

Polar Co. has the following items at December 31, Year 2:

| Item | Amount |
|---|---:|
| Interest accrued since October 1 on a note payable, payable with the principal next year | \$6,000 |
| Cash received from a customer for services Polar will perform in Year 3 | 18,000 |
| Cash dividend declared on December 15, Year 2, payable on January 10, Year 3 | 10,000 |
| Warehouse roof repairs approved by the board for Year 3; no contract has been signed | 40,000 |
| Operating losses expected from a new store in Year 3 | 30,000 |

What total amount should Polar report as liabilities for these items in its December 31, Year 2, balance sheet?

- \$16,000
  > This leaves out the customer's advance, counting only \$6,000 + \$10,000. Polar has not yet performed the services, so it owes the customer either the services or a refund, which is unearned revenue, a liability.
- [o] \$34,000
  > The accrued interest, the customer's advance, and the declared dividend are each a present obligation to transfer an economic benefit: \$6,000 + \$18,000 + \$10,000.
- \$64,000
  > This includes the expected store losses: \$34,000 + \$30,000. Future operating losses are not an obligation that exists at the balance sheet date, so they are never accrued.
- \$74,000
  > This includes the approved roof repairs: \$34,000 + \$40,000. No work has been done and Polar can still cancel the plan, so it has no present obligation.

A liability is a present obligation of an entity to transfer an economic benefit. The accrued interest (\$6,000), the customer's advance (\$18,000), and the declared dividend (\$10,000) are all obligations that exist at December 31, Year 2, for a total of \$34,000. The approved roof repairs and the expected store losses are future spending that Polar can still avoid, so neither is a liability yet.

```drawing
id: FIG-FAR-01017
# Plans that Polar can still drop are not liabilities
text: Bars to compare. Owed on December 31: $34,000: $6,000 (interest), $18,000 (advance) and $10,000 (dividend). Only expected in Year 3: $70,000: $40,000 (roof repairs) and $30,000 (store losses).
stack max=70000 Owed on December 31: $34,000
- green 6000 $6,000 ;; Interest
- green 18000 $18,000 ;; Advance
- green 10000 $10,000 ;; Dividend
stack max=70000 Only expected in Year 3: $70,000
- (hatch) 40000 $40,000 ;; Roof repairs
- (hatch) 30000 $30,000 ;; Store losses
```

</MultipleChoice>

### Income Statement Elements {/* #income-statement-elements */}

| Element      | Definition |
| ------------ | ---------- |
| **Revenues** | Inflows or other enhancements of assets (or settlements of liabilities) from delivering or producing goods, rendering services, or carrying out other activities |
| **Expenses** | Outflows or other using up of assets (or incurrences of liabilities) from delivering or producing goods, rendering services, or carrying out other activities |
| **Gains**    | Increases in equity from transactions and other events and circumstances, except those that result from revenues or investments by owners |
| **Losses**   | Decreases in equity from transactions and other events and circumstances, except those that result from expenses or distributions to owners |

The updated Conceptual Framework dropped two phrases from the older definitions: "ongoing major or central operations" for revenues and expenses, and "peripheral or incidental" for gains and losses. Gains and losses are now defined by what they are not. The older phrases still appear in many study materials, and the Codification's revenue recognition guidance still refers to an entity's ongoing major or central operations, so the familiar distinction holds. The difference between revenue and a gain is the nature of the activity, not the effect on net assets. For Bear Co., a retailer, selling merchandise produces **revenue**, while selling a delivery truck at a profit produces a **gain**.

<MultipleChoice id="MCQ-FAR-00023">

Panda Industries manufactures and sells kitchen appliances, and it also installs and repairs the appliances it sells. Which of the following should Panda report as a gain rather than as revenue?

- Amounts billed for installing appliances in customers' homes
  > Installation is one of the services Panda provides as part of its central operations, so the amounts billed are revenue.
- Fees for repairing appliances under service contracts
  > Repair services are one of Panda's regular activities, so the fees are revenue.
- [o] Profit on selling a forklift used in its warehouse
  > Selling equipment is not one of Panda's central operations. The excess of the price over the forklift's carrying amount is a gain, reported net.
- Proceeds from selling toasters to retail stores
  > Selling appliances is Panda's main business, so these proceeds are revenue.

The difference between revenue and a gain is the nature of the activity, not its effect on net assets. Revenues come from delivering goods, rendering services, or other activities that make up the entity's ongoing major or central operations; gains are increases in equity from other transactions and events. For Panda, selling, installing, and repairing appliances produce revenue, while selling a warehouse forklift at a profit produces a gain, reported as the net amount.

```drawing
id: FIG-FAR-01018
# Selling a forklift is not what Panda is in business to do
text: Panda's business: revenue: Selling toasters; Installing appliances; Repairing appliances. Something else: a gain: Selling a used forklift.
buckets
- Panda's business: revenue
  - Selling toasters
  - Installing appliances
  - Repairing appliances
- Something else: a gain
  - __Selling a used forklift__
```

</MultipleChoice>

### Other Elements {/* #other-elements */}

| Element | Definition |
| --- | --- |
| **Comprehensive Income** | The change in equity during a period from nonowner sources. It includes net income plus other comprehensive income (OCI) items, such as unrealized gains and losses on available-for-sale (AFS) debt securities, foreign currency translation adjustments, and pension adjustments |
| **Investments by Owners** | Increases in equity from transfers of assets to the entity by owners |
| **Distributions to Owners** | Decreases in equity from transfers of assets from the entity to owners (dividends) |

Together these elements account for every change in equity. Equity changes either through transactions with owners (investments by owners and distributions to owners, such as dividends and purchases of treasury stock) or through comprehensive income, so comprehensive income can be found as the change in equity with the owner transactions taken out.

<MultipleChoice id="MCQ-FAR-00024">

Kodiak Corp.'s total stockholders' equity was \$800,000 at January 1, Year 2, and \$950,000 at December 31, Year 2. During Year 2, Kodiak issued common stock for \$120,000 in cash, purchased treasury stock for \$30,000, and declared cash dividends of \$40,000, of which \$10,000 was unpaid at year-end. Kodiak's net income for Year 2 was \$85,000. What was Kodiak's comprehensive income for Year 2?

- \$70,000
  > This does not add back the treasury stock purchase: \$150,000 - \$120,000 + \$40,000. Paying cash to owners to buy back their shares is a distribution to owners, which reduced equity without being a loss.
- \$85,000
  > This is net income alone. Comprehensive income also includes other comprehensive income, which here is the \$15,000 of nonowner changes in equity beyond net income.
- \$90,000
  > This adds back only the \$30,000 of dividends paid: \$150,000 - \$120,000 + \$30,000 + \$30,000. Equity falls when a dividend is declared, so all \$40,000 declared is a distribution to owners.
- [o] \$100,000
  > The \$150,000 increase in equity, less the \$120,000 invested by owners, plus the \$70,000 distributed to owners through treasury stock (\$30,000) and dividends (\$40,000).

Comprehensive income is the change in equity from nonowner sources: \$950,000 - \$800,000 - \$120,000 + \$30,000 + \$40,000 = \$100,000. Of that, \$85,000 is net income, so other comprehensive income was \$15,000. Whether the dividends have been paid does not matter, because the declaration is what reduces equity.

```drawing
id: FIG-FAR-01019
# The part of the change that did not come from the owners
text: A running total: January 1, $800,000; stock issued, plus $120,000; treasury stock, minus $30,000; dividends declared, minus $40,000; comprehensive income, plus $100,000; December 31, $950,000.
bridge h=360 min=700000 $
- (start) January 1 | 800000
- Stock // issued | +120000
- Treasury // stock | -30000
- Dividends // declared | -40000
- __Comprehensive // income__ | +100000
- (total) December 31 | 950000
small The columns start at $700,000.
[phone]
table | Amount
- January 1 | $800,000
- Stock issued | 120,000
- Treasury stock | (30,000)
- Dividends declared | (40,000)
- __Comprehensive income__ | 100,000
- (total) December 31 | $950,000
```

</MultipleChoice>

---

## Recognition and Derecognition {/* #recognition-and-derecognition */}

<Picture name="report" />

**Recognition** means depicting an item in the financial statements in both words and numbers, with the amount included in the statement totals. Disclosing an amount in the notes is not a substitute for recognizing it.

The current Conceptual Framework (updated in 2023) sets out **three recognition criteria**. An item is recognized when:

1. **Definitions**: it meets the definition of an element of financial statements.
2. **Measurability**: it is measurable and has a relevant measurement attribute.
3. **Faithful representation**: it can be depicted and measured with faithful representation.

All three criteria are subject to the cost constraint and to materiality.

```drawing
id: FIG-FAR-00028
# It takes three yeses to be recognized
text: Three questions in order. Is it an element? Can it be measured, with a relevant attribute? Can it be shown faithfully? If the answer to any of them is no, the item is not recognized. If all three are yes, it is.
slide: far/1.4/record
stairs
- Is it // an element? | No > Not recognized
- Can you // measure it? | No > Not recognized
- Can you show // it faithfully? | No > Not recognized
- (end) Recognized
```

The older Conceptual Framework listed four criteria, with relevance as a separate one. The current framework drops relevance as a separate test, because an item that meets the three criteria is already relevant. If your study materials list four recognition criteria, they are out of date.

**Derecognition** is the reverse: removing an asset, liability, or equity item from the statements. It occurs when an item no longer meets any one of the three recognition criteria. For example, a receivable that has been collected no longer meets the definition of an asset.

<MultipleChoice id="MCQ-FAR-00025">

Under the FASB's current conceptual framework, which of the following is one of the criteria an item must meet to be recognized in the financial statements?

- It is relevant to the decisions of investors and creditors
  > Relevance was a separate criterion in the older list of four. The current framework drops it as a separate test, because an item that meets the three current criteria is already relevant.
- It is probable that economic benefits will flow to or from the entity
  > Probability is not one of the current criteria. The word "probable" came from the older framework's definitions of assets and liabilities, which the current framework replaced.
- It is verifiable by independent observers
  > Verifiability is an enhancing qualitative characteristic, not a recognition criterion. Enhancing characteristics make useful information more useful; an item need not have them to be recognized.
- [o] It is measurable and has a relevant measurement attribute
  > This is the measurability criterion. The other two are that the item meets the definition of an element and that it can be depicted and measured with faithful representation.

The current FASB Conceptual Framework lists three recognition criteria: the item meets the definition of an element, it is measurable with a relevant measurement attribute, and it can be depicted and measured with faithful representation. All three are subject to the cost constraint and materiality. Study materials that list four criteria, including relevance, describe the superseded framework.

</MultipleChoice>

---

## Measurement {/* #measurement */}

<Picture name="scale" />

The Conceptual Framework's measurement guidance (issued in 2024) says that measurement is anchored in **prices**. When an exchange takes place, the price is an entry price to one party and an exit price to the other:

- An **entry price** is the price paid to acquire an asset or received to assume a liability.
- An **exit price** is the price received to sell an asset or paid to transfer or settle a liability.

From these prices come two measurement systems. Both record entry prices when an item is acquired and exit prices when it is sold or settled. They differ in what happens at each reporting date in between.

| | Entry price system | Exit price system |
|---|---|---|
| **Initial amount** | Cost (entry price) | Cost (entry price) |
| **At later reporting dates** | Cost is allocated over the benefit or obligation period, for example through depreciation, amortization, or interest accretion | The item is remeasured to its current exit price |
| **Most relevant when** | The entity's exit price is unique to it (for example, inventory or equipment used with other assets) | Entities would realize the same price for the item (for example, a commodity or a traded security) |
| **GAAP examples** | PP&E at depreciated cost; inventory at cost; bonds payable at amortized cost | Trading debt securities and equity securities at fair value |

Say that Bear Co. pays \$50,000 for a machine that it will use for five years, with no salvage value, and \$50,000 for shares of a listed company. The machine's cost is spread over its years of use, whatever such machines sell for. The shares are remeasured to their price at each year-end, up or down:

```drawing
id: FIG-FAR-00029
# The same $50,000 cost, measured in two ways
text: The carrying amounts of a machine and of listed shares that each cost $50,000. The machine goes down by $10,000 a year, to $40,000, $30,000, and $20,000. The shares follow their price, to $56,000, $47,000, and $61,000.
columns h=300
- (legend) gray The machine: an entry price
- (legend) green The shares: an exit price
- Cost | 50,000 | 50,000
- End of // Year 1 | 40,000 | 56,000
- End of // Year 2 | 30,000 | 47,000
- End of // Year 3 | 20,000 | 61,000
[phone]
text The machine: an entry price
columns h=230 max=61000
- Cost | 50,000
- Year 1 | 40,000
- Year 2 | 30,000
- Year 3 | 20,000
text The shares: an exit price
columns h=230 max=61000
- green Cost | 50,000
- green Year 1 | 56,000
- green Year 2 | 47,000
- green Year 3 | 61,000
```

Both systems rest on a common premise: an asset should not be reported above what is recoverable through use or sale, and a liability should not be reported below what it would take to settle it. That premise explains the write-downs you will see in later chapters, such as inventory written down to net realizable value and impaired long-lived assets.

In the Codification, these systems appear as specific **measurement attributes**:

| Attribute | Description | Example |
|---|---|---|
| **Historical cost** | Original transaction price | Property, plant, and equipment (PP&E) at acquisition cost |
| **Fair value** | Exit price in an orderly transaction between market participants | Trading debt securities, equity securities |
| **Net realizable value (NRV)** | Expected selling price less costs to complete and sell (for receivables, the amount expected to be collected) | Inventory under the lower of cost and NRV rule; accounts receivable (net of allowance) |
| **Current cost (replacement cost)** | Cost to acquire an equivalent asset today | "Market" in the lower of cost or market rule (used with last-in, first-out or the retail inventory method) |
| **Present value of future cash flows** | Discounted value of expected cash flows, used to estimate a price when none is observable | Long-term notes receivable and bonds payable at issuance |

Fair value measurement is covered in its own chapter. In brief, it ranks inputs in a three-level hierarchy: Level 1 (quoted prices in active markets for identical items), Level 2 (other observable inputs), and Level 3 (unobservable inputs). Level 3 requires the most judgment.

<MultipleChoice id="MCQ-FAR-00026">

At December 31, Year 2, Bear Co. holds the following assets:

| Asset | Cost | Other information |
|---|---:|---|
| Merchandise inventory, first-in, first-out (FIFO) | \$50,000 | Net realizable value \$46,000; replacement cost \$44,000 |
| Equity securities with readily determinable fair values | 30,000 | Fair value \$34,000 |
| Equipment bought two years ago | 100,000 | Accumulated depreciation \$40,000; appraised value \$70,000 |

What total amount should Bear report for these three assets in its December 31, Year 2, balance sheet?

- \$138,000
  > This carries inventory at replacement cost: \$44,000 + \$34,000 + \$60,000. Replacement cost was "market" under the lower of cost or market rule, which now applies only to last-in, first-out (LIFO) and the retail inventory method; FIFO inventory uses net realizable value.
- [o] \$140,000
  > Inventory at net realizable value (\$46,000), the equity securities at fair value (\$34,000), and the equipment at cost less accumulated depreciation (\$60,000).
- \$144,000
  > This carries inventory at its \$50,000 cost: \$50,000 + \$34,000 + \$60,000. Net realizable value is below cost, so the inventory is written down to \$46,000.
- \$150,000
  > This carries the equipment at its appraised value: \$46,000 + \$34,000 + \$70,000. Equipment stays at historical cost less accumulated depreciation, an entry price system, and is not written up when its value rises.

Each asset uses its own measurement attribute: FIFO inventory at the lower of cost and net realizable value, \$46,000; equity securities with readily determinable fair values at fair value, \$34,000 (an exit price system); and equipment at depreciated historical cost, \$100,000 - \$40,000 = \$60,000. The total is \$140,000.

```drawing
id: FIG-FAR-01020
# Three assets, three ways to measure
text: A table. Inventory, Measured at: Net realizable value, below cost; Amount: $46,000. Equity securities, Measured at: Fair value; Amount: 34,000. Equipment, Measured at: Cost less depreciation; Amount: 60,000. Total, Amount: $140,000.
table Asset | Measured at | Amount
- Inventory | Net realizable value, below cost | $46,000
- Equity securities | Fair value | 34,000
- Equipment | Cost less depreciation | 60,000
- (total) Total | | $140,000
```

</MultipleChoice>

---

## Underlying Assumptions {/* #underlying-assumptions */}

Four assumptions underlie financial reporting under GAAP.

**Economic entity.** The activities of the business are separate from those of its owners and other entities. Bear Co.'s financial statements do not include its CEO's personal expenses.

<Picture name="factory" />

**Going concern.** The entity is assumed to continue operating long enough to carry out its existing commitments. This assumption justifies reporting assets at cost rather than at liquidation value. Under GAAP, management must evaluate whether there is **substantial doubt** about the entity's ability to continue as a going concern within one year after the date the financial statements are issued (or available to be issued). If substantial doubt exists, management considers whether its plans alleviate it. Disclosure is required either way. If the plans alleviate the doubt, the entity discloses the conditions and the plans. If they do not, the entity must also state that there is substantial doubt.

**Monetary unit.** Financial statements are expressed in a stable monetary unit, such as U.S. dollars, and ignore changes in purchasing power. A \$100,000 building purchased twenty years ago is still reported at its \$100,000 cost less accumulated depreciation.

**Periodicity.** The life of a business can be divided into artificial time periods (months, quarters, years). This assumption makes interim and annual reporting possible.

<MultipleChoice id="MCQ-FAR-00027">

At December 31, Year 1, Panda Industries' management identifies conditions that raise substantial doubt about Panda's ability to continue as a going concern. Management plans to sell a division and refinance its debt. The plans are probable of being effectively implemented and, once implemented, will alleviate the substantial doubt. What should Panda disclose in its Year 1 financial statements?

- [o] The conditions, management's evaluation, and its plans
  > When management's plans alleviate the doubt, the notes still describe the principal conditions, management's evaluation of their significance, and the plans that alleviate the doubt.
- Nothing, because management's plans alleviate the substantial doubt
  > Disclosure is required whenever conditions raise substantial doubt, whether or not the plans alleviate it. Only the content of the disclosure changes.
- A statement that there is substantial doubt about Panda's ability to continue
  > That explicit statement is required only when the plans do not alleviate the substantial doubt. Here they do.
- The conditions alone, because plans are disclosed only if doubt remains
  > Management's plans are part of the disclosure in both cases. When they alleviate the doubt, they are the reason no explicit statement of substantial doubt is needed.

Under GAAP, management evaluates whether conditions raise substantial doubt about the entity's ability to continue as a going concern within one year after the date the statements are issued (or available to be issued). If they do, disclosure is required either way. When management's plans alleviate the doubt, Panda discloses the principal conditions, management's evaluation of them, and the plans. Only if the plans do not alleviate the doubt must the notes also state that there is substantial doubt.

```drawing
id: FIG-FAR-01021
# Plans can remove the doubt, but not the disclosure
text: Questions in order. Do conditions raise substantial doubt? If no: No disclosure. Will management's plans probably remove the doubt? If no: Also say that there is substantial doubt. At the end: Disclose the conditions and plans.
fork
- Do conditions raise substantial doubt? | No > No disclosure
- Will management's plans probably remove the doubt? | No > Also say that there is substantial doubt
- (end) Disclose the conditions and plans
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00028">

Bear Co. reports a warehouse it bought many years ago at its original cost of \$400,000 less accumulated depreciation, although general price levels have more than doubled since the purchase. Which of the following assumptions underlying financial reporting explains why Bear makes no adjustment for the change in the dollar's purchasing power?

- Economic entity
  > The economic entity assumption separates the business from its owners and other entities. It says nothing about changes in purchasing power.
- Going concern
  > Going concern explains why assets are reported at cost rather than at liquidation value. It does not address changes in the value of the dollar.
- Periodicity
  > Periodicity lets the entity divide its life into reporting periods. It does not explain why inflation is ignored.
- [o] Monetary unit
  > Financial statements are expressed in a stable monetary unit and ignore changes in its purchasing power, so the warehouse stays at its original cost less depreciation.

The monetary unit assumption treats the dollar as a stable unit of measure. That is why Bear still reports the warehouse at its \$400,000 cost less accumulated depreciation, with no adjustment for inflation. Going concern explains why Bear uses cost rather than liquidation value, but only the monetary unit assumption explains why it ignores the change in purchasing power.

```drawing
id: FIG-FAR-01022
# Bear's books ignore what a dollar buys today
text: Bars to compare. The warehouse's original cost: $400,000 (what Bear depreciates). The same cost in today's dollars: $400,000 and $400,000 or more (inflation: no entry).
stack max=800000 The warehouse's original cost
- green 400000 $400,000 ;; What Bear depreciates
stack max=800000 The same cost in today's dollars
- gray 400000 $400,000
- (hatch) 400000 $400,000 or more ;; Inflation: no entry
```

</MultipleChoice>

### Evaluating Substantial Doubt {/* #evaluating-substantial-doubt */}

<Picture name="hourglass" />

GAAP gives the going concern evaluation a defined threshold and a defined horizon. **Substantial doubt** exists when conditions and events, considered in the aggregate, indicate that it is **probable** that the entity will be unable to meet its obligations as they become due within **one year after the date the financial statements are issued** (or available to be issued). Probable means likely to occur, as in the contingencies guidance. Management makes this evaluation for every annual and interim reporting period.

The horizon runs from the issuance date, not from the balance sheet date. Suppose Bear Co.'s December 31, Year 1, statements are issued on March 15, Year 2. Management looks ahead through March 15, Year 3, so a \$2,000,000 loan that matures on February 28, Year 3, falls inside the period even though it is due more than a year after the balance sheet date.

```drawing
id: FIG-FAR-00030
# The year starts when the statements are issued
text: A line from Year 1 to Year 3. The balance sheet date is December 31, Year 1. The statements are issued on March 15, Year 2, and the year that management looks at runs from there to March 15, Year 3. The $2,000,000 loan is due on February 28, Year 3, inside that year.
slide: far/1.4/assume/2
timeline pad=0 0..20
- year gray 0..2 Year 1
- year gray 2..14 Year 2
- year gray 14..20 Year 3
- 1.999 December 31 ;; Year-end
- 4.5 ^ March 15 ;; Statements are issued
- 16 w=420 February 28 ;; The $2,000,000 loan is due
- 16.5 ^ w=490 March 15 ;; The last day that counts
- span green 4.5..16.5 The year that management looks at
```

Management's plans count only if two things are both probable: that the plans will be **effectively implemented** within that period, and that, once implemented, they will **mitigate** the conditions. Generally, a plan must have been approved before the statements are issued to be considered probable of being implemented, so a hoped-for stock offering with no approval and no committed investors does not count. When the plans fail either test, the doubt is not alleviated, and the notes must state that there is substantial doubt about the entity's ability to continue as a going concern.

Substantial doubt does not change the basis of accounting. The statements are still prepared on the going concern basis; only when liquidation becomes imminent does an entity switch to the liquidation basis of accounting.

<MultipleChoice id="MCQ-FAR-00029">

Polar Co., an SEC filer, issues its December 31, Year 1, financial statements on March 10, Year 2. In evaluating whether there is substantial doubt about its ability to continue as a going concern, through what date must management consider whether Polar can meet its obligations as they become due?

- March 10, Year 2, the issuance date
  > The issuance date is where Polar's evaluation of subsequent events ends. The going concern evaluation looks a full year beyond it.
- March 31, Year 2, the end of the next quarter
  > Polar will evaluate going concern again for its quarterly statements, but each evaluation covers a full year after that set of statements is issued.
- December 31, Year 2, one year after year-end
  > This measures the year from the balance sheet date. GAAP measures it from the date the statements are issued, which here adds more than two months.
- [o] March 10, Year 3, one year after issuance
  > Management looks ahead one year after the date the financial statements are issued, so obligations due through March 10, Year 3, are part of the evaluation.

Under GAAP, substantial doubt exists when it is probable that the entity will be unable to meet its obligations as they become due within one year after the date the financial statements are issued (or available to be issued). Polar is an SEC filer, so the issuance date, March 10, Year 2, starts the period, and management must look through March 10, Year 3.

```drawing
id: FIG-FAR-01023
# The one year starts when Polar issues the statements
text: A timeline. December 31, Year 1: Balance sheet date. March 10, Year 2: Statements are issued. December 31, Year 2: Too early to stop. March 10, Year 3: The last day that counts. A period: The year that management looks at.
timeline -0.5..16 pad=60
- 0 w=300 December 31, Year 1 ;; Balance sheet date
- 2.3 ^ w=320 March 10, Year 2 ;; Statements are issued
- 12 ^ w=300 December 31, Year 2 ;; Too early to stop
- 14.3 w=320 __March 10, Year 3__ ;; The last day that counts
- span green 2.3..14.3 The year that management looks at
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00030">

At December 31, Year 2, \$4,000,000 of debt due in Year 3 raises substantial doubt about Kodiak Corp.'s ability to continue as a going concern. When the statements are issued, management plans a \$5,000,000 share offering, but the board has not approved it and no investor has committed to it. Which of the following should the notes include?

- [o] The conditions, the plans, and a statement of substantial doubt
  > The offering would cover the debt if it happened, but with no approval and no committed investors it is not probable of being effectively implemented, so it cannot alleviate the doubt. The notes must say that substantial doubt exists.
- The conditions and the plans, with no statement of substantial doubt
  > This is the disclosure when management's plans alleviate the doubt. Plans count only if it is probable that they will be effectively implemented, and this offering is not.
- A statement that Kodiak has adopted the liquidation basis of accounting
  > Substantial doubt does not change the basis of accounting. The statements stay on the going concern basis unless liquidation is imminent.
- Nothing, because the planned offering would cover the maturing debt
  > Disclosure is required whenever conditions raise substantial doubt. And because the offering is not probable of being implemented, it cannot be counted in deciding whether the doubt is alleviated.

Management's plans can alleviate substantial doubt only if it is probable both that they will be effectively implemented within one year after the statements are issued and that they will mitigate the conditions. Generally, a plan must be approved before the statements are issued to meet the first test. Kodiak's offering has neither approval nor committed investors, so the doubt is not alleviated. The notes describe the principal conditions, management's evaluation of them, and its plans, and state that there is substantial doubt about Kodiak's ability to continue as a going concern. The statements are still prepared on the going concern basis.

```drawing
id: FIG-FAR-01024
# A plan that nobody has approved does not remove the doubt
text: Questions in order. Will the share offering probably happen? If no: Not approved: the doubt stays. Would it probably solve the problem? If no: The doubt stays. At the end: The doubt is removed. Either way, the notes describe the conditions and the plans.
fork
- Will the share offering probably happen? | No > __Not approved: the doubt stays__
- Would it probably solve the problem? | No > The doubt stays
- (end) The doubt is removed
small Either way, the notes describe the conditions and the plans.
```

</MultipleChoice>

### Economic Entity Versus Legal Entity {/* #economic-entity-versus-legal-entity */}

The economic entity assumption draws a boundary around an economic unit, and that boundary does not always match the legal one.

<Picture name="two-wallets" />

It can be narrower than the legal person. A **sole proprietorship** has no legal existence apart from its owner, who is personally liable for its debts, yet for accounting it is a separate entity. When the owner uses business cash for personal costs, the payment is a **withdrawal** (often recorded in a drawing account), a distribution to the owner rather than a business expense. It reduces the owner's capital, not net income. Likewise, an asset the owner moves into the business is an investment by the owner, not revenue or a gain.

It can also be wider than one legal entity. A parent and the subsidiaries it controls are separate corporations, but they operate as one economic unit, so the parent presents **consolidated financial statements** that combine them as a single reporting entity. Sales, loans, and balances between members of the group are eliminated, because a single entity cannot earn revenue from itself or owe money to itself. The chapter on consolidated financial statements covers the mechanics.

For example, Logan owns Brown Bear Landscaping, a sole proprietorship. During Year 1 the business earned \$250,000 of revenue and incurred \$140,000 of business expenses. It also paid \$12,000 of rent on Logan's apartment. The business reports net income of \$110,000, and the \$12,000 is a withdrawal that reduces Logan's capital.

<MultipleChoice id="MCQ-FAR-00031">

Logan owns Brown Bear Landscaping, a sole proprietorship. His capital account was \$80,000 at January 1, Year 2. During Year 2, the business had the following:

| Item | Amount |
|---|---:|
| Revenue from landscaping services | \$300,000 |
| Wages, fuel, and other business expenses | 135,000 |
| Rent on Logan's apartment, paid from the business bank account | 9,000 |
| Cash Logan withdrew for living expenses | 40,000 |
| Fair value of a truck Logan moved from personal use into the business | 20,000 |

What amount should Brown Bear Landscaping report as net income for Year 2?

- \$116,000
  > This treats the apartment rent and the cash withdrawn as business expenses: \$165,000 - \$9,000 - \$40,000. Both are withdrawals by the owner, which reduce his capital but not net income.
- \$156,000
  > This deducts the apartment rent: \$165,000 - \$9,000. The rent is Logan's personal cost, so paying it from the business account is a withdrawal, not a business expense.
- [o] \$165,000
  > Revenue of \$300,000 less business expenses of \$135,000. Logan's personal costs, withdrawals, and contributed truck are transactions with the owner.
- \$185,000
  > This counts the truck as income: \$165,000 + \$20,000. An asset the owner contributes is an investment by the owner, which increases his capital but is neither revenue nor a gain.

Under the economic entity assumption, the business is accounted for separately from Logan, even though a sole proprietorship is not a separate legal entity. Net income is revenue less business expenses: \$300,000 - \$135,000 = \$165,000. The apartment rent and the cash withdrawn (\$49,000 in total) are withdrawals that reduce Logan's capital, and the truck is an investment by the owner that increases it. The \$80,000 opening capital balance does not affect net income.

```drawing
id: FIG-FAR-01025
# Logan's own dealings never reach net income
text: A table. Revenue, Net income: $300,000. Business expenses, Net income: (135,000). Apartment rent, Logan's capital only: ($9,000). Cash withdrawn, Logan's capital only: (40,000). Truck put in, Logan's capital only: 20,000. Net income, Net income: $165,000.
table | Net income | Logan's capital only
- Revenue | $300,000 |
- Business expenses | (135,000) |
- Apartment rent | | ($9,000)
- Cash withdrawn | | (40,000)
- Truck put in | | 20,000
- (total) Net income | __$165,000__ |
[phone]
table | Income | Capital only
- Revenue | $300,000 |
- Expenses | (135,000) |
- Apartment rent | | ($9,000)
- Cash withdrawn | | (40,000)
- Truck put in | | 20,000
- (total) Net income | __$165,000__ |
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00032">

Panda Industries owns 100% of Polar Co. At December 31, Year 2, Panda's separate balance sheet reports notes receivable of \$500,000, including a \$200,000, 6% note from Polar. Polar's separate balance sheet reports notes receivable of \$150,000, all from outside parties, and the \$200,000 note payable to Panda. What amount should Panda report as notes receivable in its December 31, Year 2, consolidated balance sheet?

- \$300,000
  > This reports only Panda's notes from outside parties: \$500,000 - \$200,000. Consolidated statements combine the parent with its subsidiary, so Polar's \$150,000 of notes from outside parties are included too.
- [o] \$450,000
  > The two companies' notes receivable, \$500,000 + \$150,000, less the \$200,000 note that one member of the group owes another.
- \$500,000
  > This is Panda's separate balance. It still includes the \$200,000 note from Polar and leaves out Polar's own notes from outside parties.
- \$650,000
  > This adds the two balances without eliminating the intercompany note: \$500,000 + \$150,000. A single economic entity cannot have a receivable from itself.

Consolidated statements present Panda and Polar as one economic entity, although they are separate legal entities. The \$200,000 intercompany note is eliminated against Polar's note payable: \$500,000 + \$150,000 - \$200,000 = \$450,000. The 6% interest rate does not affect the answer; the interest income and expense on the loan are eliminated as well.

```drawing
id: FIG-FAR-01026
# A group cannot owe money to itself
text: Bars to compare. Panda's notes receivable: $500,000: $300,000 (from outsiders) and $200,000 (from Polar: eliminated). Polar's notes receivable: $150,000 (from outsiders).
stack max=500000 Panda's notes receivable: $500,000
- green 300000 $300,000 ;; From outsiders
- (hatch) 200000 $200,000 ;; From Polar: eliminated
stack max=500000 Polar's notes receivable
- green 150000 $150,000 ;; From outsiders
```

</MultipleChoice>

## Principles of Financial Reporting {/* #principles-of-financial-reporting */}

### Historical Cost {/* #historical-cost */}

Assets and liabilities are initially recorded at their **original transaction price**, the entry price described above. GAAP then permits or requires fair value for certain items, such as trading securities and derivatives.

Grizzly Inc. buys equipment for \$80,000. It records the equipment at \$80,000, regardless of its appraised value:

```journal
Dr. Equipment[a]               80,000
    Cr. Cash[a]                    80,000
```

### Revenue Recognition {/* #revenue-recognition-asc-606 */}

<Picture name="packages" />

Revenue is recognized when (or as) the entity satisfies a **performance obligation** by transferring a promised good or service to a customer. GAAP applies a five-step model:

1. Identify the contract with a customer.
2. Identify the performance obligations in the contract.
3. Determine the transaction price.
4. Allocate the transaction price to the performance obligations.
5. Recognize revenue when (or as) each performance obligation is satisfied.

Cub Entertainment sells a \$120 annual streaming subscription on July 1 and collects the cash up front:

```journal
July 1
Dr. Cash[a]                    120
    Cr. Unearned Revenue[l]        120
```

It recognizes \$10 of revenue each month as it delivers the service:

```journal
July 31
Dr. Unearned Revenue[l]        10
    Cr. Service Revenue[r]         10
```

<MultipleChoice id="MCQ-FAR-00033">

On October 1, Year 1, Cub Entertainment sold 600 annual streaming subscriptions at \$120 each and collected the cash. Each subscription runs for 12 months from October 1, and Cub provides the service evenly over that period. Cub spent \$9,000 on the marketing campaign that sold the subscriptions. What amounts should Cub report as subscription revenue for Year 1 and as unearned revenue at December 31, Year 1, respectively?

- \$0; \$72,000
  > This recognizes no revenue until the subscriptions end. Cub satisfies its performance obligation as it provides the service each month, so revenue is recognized over time.
- [o] \$18,000; \$54,000
  > Three of the twelve months, October through December, have passed: \$72,000 × 3/12 = \$18,000 earned, and \$54,000 is still owed in service.
- \$54,000; \$18,000
  > This reverses the two amounts, recognizing the nine months still to come as revenue. Only the months of service already provided are earned.
- \$72,000; \$0
  > This recognizes revenue when the cash is collected. Under GAAP, revenue is recognized as the performance obligation is satisfied, not when the customer pays.

Cub collects \$72,000 (600 × \$120) and records it as unearned revenue, then recognizes \$6,000 a month as it provides the service. By December 31, Year 1, three months have passed, so Year 1 revenue is \$18,000 and the remaining \$54,000 is unearned revenue, a liability. The \$9,000 of marketing costs is an expense; it does not change the revenue.

```drawing
id: FIG-FAR-01027
# Three months of streaming are done, and nine are owed
text: A timeline. October 1: Collects $72,000. December 31: Year-end. September 30: Subscriptions end. A period: $18,000 earned. A period: $54,000 unearned.
timeline 0..12 pad=40
- 0 w=320 October 1 ;; Collects $72,000
- 3 w=320 December 31 ;; Year-end
- 12 w=320 September 30 ;; Subscriptions end
- span green 0..3 $18,000 earned
- span gray 3..12 $54,000 unearned
```

</MultipleChoice>

### Expense Recognition (Matching) {/* #expense-recognition-matching */}

Expenses are recognized in the **same period** as the revenues they help generate, so the income statement shows the cost of earning each period's revenue. There are three ways to do this:

| Approach | When Used | Example |
|---|---|---|
| **Direct association (cause and effect)** | A direct link exists between the cost and revenue | Cost of goods sold matched to sales revenue |
| **Systematic and rational allocation** | The cost benefits multiple periods | Depreciation of equipment over its useful life |
| **Immediate recognition** | The cost has no future benefit or cannot be reasonably allocated | Advertising expense, CEO salary |

<MultipleChoice id="MCQ-FAR-00034">

Under the expense recognition (matching) principle, which of the following costs should Bear Co. recognize as expense through systematic and rational allocation?

- Sales commissions on merchandise sold during the year
  > Commissions vary directly with the sales that earn them, so they are matched to that revenue by direct association (cause and effect).
- Salaries of the corporate accounting staff
  > Administrative salaries have no direct link to particular revenue and no future benefit that can be allocated, so they are recognized immediately.
- The cost of a television advertising campaign aired this year
  > Advertising is expensed as incurred or when the advertising first takes place, because its future benefit cannot be reasonably measured or allocated.
- [o] A premium paid in advance for a two-year insurance policy
  > The policy provides coverage over two years, so the premium is recorded as prepaid insurance and allocated to expense over the coverage period.

Costs that benefit several periods without a direct link to particular revenue, such as insurance, rent, and depreciation, are spread over those periods by systematic and rational allocation. Costs tied to specific revenue, such as cost of goods sold and sales commissions, are matched to that revenue. Costs with no measurable future benefit, such as advertising and administrative salaries, are expensed immediately.

```drawing
id: FIG-FAR-01028
# What a cost is tied to decides when it is expensed
text: A table. Sales commissions, Tied to: Particular sales; Expensed: With those sales. Two years of insurance, Tied to: The passing of time; Expensed: Spread over two years. Advertising, office salaries, Tied to: Nothing later; Expensed: Right away.
table Cost | Tied to | Expensed
- Sales commissions | Particular sales | With those sales
- Two years of insurance | The passing of time | __Spread over two years__
- Advertising, office salaries | Nothing later | Right away
[phone]
table Cost | Tied to | Expense
- Commissions | Certain sales | With them
- Insurance | Two years | __Spread__
- Advertising, salaries | Nothing later | Right away
```

</MultipleChoice>

### Full Disclosure {/* #full-disclosure */}

Financial statements should include all information needed to keep them from being misleading, whether on the face of the statements, in the notes, or in supplementary schedules. The notes are an integral part of the financial statements, not optional appendices. The first note typically describes significant accounting policies.

---

## Accrual Basis vs. Cash Basis {/* #accrual-basis-vs-cash-basis */}

<Picture name="cash" />

Under the **accrual basis**, which GAAP requires, transactions are recognized when the economic event occurs, regardless of when cash changes hands. Revenue is recognized when a performance obligation is satisfied, and expenses are recognized when incurred. Under the **cash basis**, revenue is recognized when cash is received and expenses when cash is paid.

The cash basis is not GAAP, and the exam assumes the accrual basis unless a question says otherwise. Converting from one basis to the other, though, is a very common exam task.

Sloth Security collected \$300,000 in cash from customers during the year. Additional information:

| Item | Beginning of Year | End of Year |
|---|--:|--:|
| Accounts receivable (AR) | \$40,000 | \$55,000 |
| Unearned revenue | \$10,000 | \$6,000 |

Accrual-basis revenue is:

$$\text{Revenue} = \text{Cash collected} + \text{Increase in AR} + \text{Decrease in unearned revenue}$$

$$\text{Revenue} = \$300{,}000 + (\$55{,}000 - \$40{,}000) + (\$10{,}000 - \$6{,}000) = \$319{,}000$$

The \$15,000 increase in AR is revenue earned this year but not yet collected. The \$4,000 decrease in unearned revenue is cash collected in an earlier year and earned this year. Both are added to cash collections.

Expenses convert the same way, from the other side of the balance sheet. Start with cash paid, add the increase in accrued liabilities (costs incurred this year but not yet paid), and subtract the increase in prepaid expenses (cash paid this year for costs of later years):

$$\text{Expense} = \text{Cash paid} + \text{Increase in accrued liabilities} - \text{Increase in prepaid expenses}$$

A decrease in either balance works in the opposite direction: a decrease in accrued liabilities means some of this year's payments settled last year's expenses, and a decrease in prepaid expenses means last year's prepayments were used up this year.

:::tip[Reason from first principles]

When an exam question describes an unfamiliar item, walk through the framework in order. Does the item meet the definition of an element? Can it be measured with a relevant attribute? Can it be depicted faithfully? If the answer to any of these is no, the item is not recognized, though it may still need disclosure.

:::

<MultipleChoice id="MCQ-FAR-00035">

Polar Co. keeps its books on the cash basis. During Year 2, it paid \$250,000 in cash for operating expenses and collected \$410,000 from customers. Its records show the following balances:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Prepaid expenses | \$12,000 | \$18,000 |
| Accrued expenses payable | 5,000 | 9,000 |

What amount should Polar report as operating expenses for Year 2 under the accrual basis?

- \$240,000
  > This subtracts the \$4,000 increase in accrued expenses: \$250,000 - \$6,000 - \$4,000. Costs incurred in Year 2 but not yet paid are Year 2 expenses, so an increase in accrued expenses is added to cash paid.
- [o] \$248,000
  > Cash paid of \$250,000, less the \$6,000 increase in prepaid expenses (cash paid for later periods), plus the \$4,000 increase in accrued expenses (Year 2 costs not yet paid).
- \$252,000
  > This reverses both adjustments: it adds the increase in prepaid expenses and subtracts the increase in accrued expenses, \$250,000 + \$6,000 - \$4,000. Prepayments still unused at year-end are assets, and costs incurred but unpaid are expenses.
- \$260,000
  > This adds the \$6,000 increase in prepaid expenses: \$250,000 + \$6,000 + \$4,000. Cash spent on prepayments that are still unused at year-end is an asset, not a Year 2 expense, so the increase is subtracted.

Accrual-basis expense is cash paid, adjusted for the changes in the related prepaid and accrued balances: \$250,000 - (\$18,000 - \$12,000) + (\$9,000 - \$5,000) = \$248,000. The \$410,000 collected from customers relates to revenue, not expenses, and is not used.

```drawing
id: FIG-FAR-01029
# Paid ahead is not expense yet, and owed already is
text: A running total: Cash paid, $250,000; paid ahead for Year 3, minus $6,000; used, and not yet paid, plus $4,000; operating expenses, $248,000.
bridge h=340 min=235000 $
- (start) Cash paid | 250000
- Paid ahead // for Year 3 | -6000
- Used, and // not yet paid | +4000
- (total) Operating // expenses | 248000
small The columns start at $235,000.
[phone]
table | Amount
- Cash paid | $250,000
- Paid ahead for Year 3 | (6,000)
- Used, and not yet paid | 4,000
- (total) Operating expenses | $248,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00036">

Kodiak Partners keeps its books on the cash basis. During Year 2, it collected \$500,000 from customers and paid \$300,000 for operating expenses. Its records show the following balances:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Accounts receivable | \$60,000 | \$45,000 |
| Unearned revenue | 8,000 | 20,000 |

What amount should Kodiak report as revenue for Year 2 under the accrual basis?

- [o] \$473,000
  > Cash collected of \$500,000, less the \$15,000 decrease in receivables (cash for revenue earned in Year 1) and the \$12,000 increase in unearned revenue (cash for services not yet performed).
- \$497,000
  > This adds the \$12,000 increase in unearned revenue: \$500,000 - \$15,000 + \$12,000. Cash collected for services Kodiak has not yet performed is a liability, not revenue, so the increase is subtracted.
- \$503,000
  > This adds the \$15,000 decrease in receivables: \$500,000 + \$15,000 - \$12,000. Part of the cash collected in Year 2 paid for revenue earned in Year 1, so a decrease in receivables is subtracted.
- \$527,000
  > This reverses both adjustments, adding the decrease in receivables and the increase in unearned revenue: \$500,000 + \$15,000 + \$12,000. Both changes mean some of the Year 2 cash was not Year 2 revenue, so both are subtracted.

Accrual-basis revenue is cash collected plus the increase in accounts receivable plus the decrease in unearned revenue. Here receivables fell by \$15,000 and unearned revenue rose by \$12,000, so both adjustments are subtracted: \$500,000 - \$15,000 - \$12,000 = \$473,000. The \$300,000 paid for operating expenses relates to expenses, not revenue.

```drawing
id: FIG-FAR-01030
# Some of the cash was for other years' work
text: A running total: Cash collected, $500,000; for Year 1's work, minus $15,000; for Year 3's work, minus $12,000; Year 2 revenue, $473,000. The net changes.
bridge h=340 min=440000 $
- (start) Cash // collected | 500000
- For Year 1's // work | -15000
- For Year 3's // work | -12000
- (total) Year 2 // revenue | 473000
small The net changes. The columns start at $440,000.
[phone]
table | Amount
- Cash collected | $500,000
- For Year 1's work | (15,000)
- For Year 3's work | (12,000)
- (total) Year 2 revenue | $473,000
small The net changes. 
```

</MultipleChoice>

---

## Reporting Entity, Presentation, and Notes {/* #reporting-entity-presentation-and-notes */}

Three additional parts of the Conceptual Framework guide how the FASB draws boundaries around an entity, organizes items on the face of the statements, and decides what belongs in the notes.

**The Reporting Entity.** A **reporting entity** is a circumscribed area of economic activities that can be represented by general purpose financial reports useful to existing and potential investors, lenders, and other resource providers. The framework identifies three features of a reporting entity: economic activities have been conducted, those activities can be distinguished from those of other entities, and the financial information in general purpose reports faithfully represents those activities and is useful in making resource-allocation decisions. A reporting entity does not have to be a single legal entity. It can be a portion of a legal entity (such as a division or branch), a single legal entity, or two or more entities combined in consolidated or combined financial statements. When one entity controls another, consolidated financial statements are generally most likely to provide useful information, while combined financial statements may be appropriate for entities under common control.

**Presentation.** Presentation governs how recognized items are grouped into line items, subtotals, and totals on the face of the financial statements so users can assess the amount, timing, and uncertainty of future net cash flows. The framework directs the FASB to group items with similar characteristics into homogeneous lines and separate items that respond differently to economic events, such as operating versus nonoperating items, recurring versus unusual or infrequent items, and current versus noncurrent balances. Useful presentation balances summarization against keeping detail that matters to users, and shows clear relationships across statements (such as linking net income to equity and operating cash flows).

**Notes to Financial Statements.** Notes explain and supplement recognized line items, provide information about unrecognized items (such as loss contingencies and commitments), and describe events or conditions affecting the entity's prospects for future cash flows. Two guardrails matter on FAR. First, **disclosure is not a substitute for recognition**: an item that meets the recognition criteria must be recorded on the face of the statements, not merely described in a note. Second, notes focus on past events, current conditions, and existing plans or assumptions underlying recognized amounts; they generally exclude general economic or industry information available outside the entity and speculative predictions about matters outside management's knowledge or control.

---

## Summary {/* #summary */}

| Concept                   | Key Points |
| ------------------------- | ---------- |
| **Objective**             | Provide decision-useful information to investors, lenders, and other creditors |
| **Fundamental qualities** | Relevance (predictive value, confirmatory value, materiality) and faithful representation (complete, neutral, free from error) |
| **Enhancing qualities**   | Comparability, verifiability, timeliness, understandability |
| **Elements**              | Assets, liabilities, equity, revenues, expenses, gains, losses, comprehensive income, investments by owners, distributions to owners |
| **Recognition**           | Meets an element definition, is measurable with a relevant attribute, and can be faithfully represented |
| **Measurement**           | Entry price system (cost, then allocation) or exit price system (remeasurement each period) |
| **Entity, presentation, and notes** | Reporting entity boundary, homogeneous grouping and subtotals, and notes supplementing, never replacing, recognition |
| **Assumptions**           | Economic entity, going concern, monetary unit, periodicity |
| **Principles**            | Historical cost, revenue recognition, matching (expense recognition), full disclosure |
| **Constraint**            | Cost-benefit |
| **Basis**                 | Accrual basis is GAAP; cash basis is not |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00037">

Grizzly Inc. reported Year 2 sales of \$5,000,000. The analysts who follow Grizzly compare that figure with their earlier forecast of \$4,800,000 and use it to project Year 3 sales. Under the FASB's conceptual framework, which of the following describes the reported Year 2 sales figure?

- It has predictive value but not confirmatory value
  > The figure also lets the analysts check their earlier forecast, which is confirmatory value. Using it to project Year 3 is only half of its relevance.
- It has confirmatory value but not predictive value
  > A report of past results can still help users form expectations about the future. The analysts are using the Year 2 figure to project Year 3, so it has predictive value too.
- [o] It has both predictive and confirmatory value
  > It confirms or corrects the analysts' earlier forecast, and it helps them form expectations for Year 3. The same information often has both.
- It lacks relevance, because it reports only past events
  > Information about the past can be relevant. Past results make a difference to decisions by confirming earlier expectations and informing new ones.

Information is relevant if it can make a difference in users' decisions, through predictive value, confirmatory value, or both. The reported sales figure gives feedback on the analysts' \$4,800,000 forecast (confirmatory value) and is an input to their Year 3 projection (predictive value). Information does not have to be a forecast itself to have predictive value.

```drawing
id: FIG-FAR-01031
# One number looks back and looks ahead
text: A timeline. Earlier forecast: $4,800,000. Year 2 sales: $5,000,000. Year 3 projection: Still to come. A period: Tests the forecast: confirmatory. A period: Shapes the next one: predictive.
timeline 0..2 pad=80
- 0 w=420 Earlier forecast ;; $4,800,000
- 1 w=420 Year 2 sales ;; $5,000,000
- 2 w=420 Year 3 projection ;; Still to come
- span gray 0..1 Tests the forecast: confirmatory
- span green 1..2 Shapes the next one: predictive
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00038">

Bear Co. has a written policy of expensing any piece of equipment that costs less than \$1,000 when it is bought, even though most such items last several years. During Year 2, these purchases totaled \$12,000. Bear's Year 2 pretax income was \$4,000,000, and its total assets were \$30,000,000. Which of the following concepts best justifies the policy?

- [o] Materiality, because the amounts are too small to affect decisions
  > Capitalizing and depreciating each small item would not change a reasonable user's judgment about Bear, whose pretax income is \$4,000,000, so expensing them is acceptable.
- Matching, because the cost is allocated to the periods the items benefit
  > Systematic and rational allocation would capitalize the items and depreciate them over the several years they are used. The policy departs from that pattern.
- Conservatism, because expensing the items reports lower assets
  > The current framework does not include conservatism, and reporting lower assets for its own sake would conflict with neutrality.
- Periodicity, because the items are used up within a single period
  > The items last several years, so they are not used up in one period. Periodicity divides the entity's life into reporting periods; it does not justify expensing long-lived items.

Under the matching principle, an item that benefits several years would normally be capitalized and depreciated. But an omission or misstatement matters only if it is material, that is, if it would probably change or influence the judgment of a reasonable person relying on the report. Expensing \$12,000 of small items against \$4,000,000 of pretax income would not, so the policy rests on materiality. The cost constraint points the same way: tracking and depreciating each small item would cost more than the information is worth.

```drawing
id: FIG-FAR-01032
# Too small to change anyone's decision
text: Bars to compare. Bear's pretax income: $4,000,000. Small equipment expensed right away: $12,000.
stack max=4000000 Bear's pretax income
- gray 4000000 $4,000,000
stack max=4000000 Small equipment expensed right away
- green 12000 $12,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00039">

Kodiak Corp. is a defendant in a material lawsuit. At December 31, Year 2, its attorneys conclude that it will probably have to pay damages. The amount cannot be reasonably estimated, even as a range. How should Kodiak report the lawsuit in its Year 2 financial statements?

- Recognize a liability at management's best guess, because a loss is probable
  > A probable obligation is recognized only if it can also be measured. With no reasonable estimate, the item cannot be measured with faithful representation, so it fails the recognition criteria.
- Recognize a liability, because a note cannot substitute for recognition
  > Disclosure cannot replace recognition for an item that meets the recognition criteria. This one does not meet them, so disclosure is the right treatment.
- [o] Do not recognize a liability, but describe the lawsuit in the notes
  > The obligation cannot be measured with faithful representation, so it is not recognized. Because it is material, full disclosure requires the notes to describe it.
- Neither recognize nor disclose it until the amount can be estimated
  > An item that is not recognized may still need disclosure. Leaving out a material lawsuit would make the statements misleading.

An item is recognized only when it meets the definition of an element, is measurable with a relevant measurement attribute, and can be depicted and measured with faithful representation. Kodiak's probable obligation may meet the definition of a liability, but with no reasonable estimate of the amount it fails the measurement criteria, so no liability is recognized. Under the full disclosure principle, a material item that is not recognized still belongs in the notes; the contingencies guidance requires Kodiak to describe the lawsuit and state that an estimate cannot be made.

```drawing
id: FIG-FAR-01033
# Without an amount, the loss goes in the notes alone
text: Questions in order. Will Kodiak probably have to pay? If no: No liability. Can it estimate the amount, even as a range? If no: No liability, but a note. At the end: Recognize a liability.
fork
- Will Kodiak probably have to pay? | No > No liability
- Can it estimate the amount, even as a range? | No > __No liability, but a note__
- (end) Recognize a liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00040">

During Year 2, Polar Co. had the following:

| Item | Amount |
|---|---:|
| Increase in the fair value of equity securities with readily determinable fair values | \$10,000 |
| Write-down of FIFO inventory from cost to its lower net realizable value | 4,000 |
| Proceeds from selling a delivery truck with a carrying amount of \$15,000 | 22,000 |
| Increase in the appraised value of land held for a future plant | 20,000 |

By what amount do these items increase Polar's Year 2 pretax income?

- \$3,000
  > This leaves the equity securities at cost: -\$4,000 + \$7,000. They are measured under an exit price system, remeasured to fair value at each reporting date, with the \$10,000 increase in net income.
- [o] \$13,000
  > The \$10,000 increase in the securities' fair value, less the \$4,000 inventory write-down, plus the \$7,000 gain on the truck.
- \$17,000
  > This leaves out the inventory write-down: \$10,000 + \$7,000. An asset should not be reported above what it can recover, so FIFO inventory is written down to net realizable value, and the \$4,000 reduces income.
- \$33,000
  > This writes the land up to its appraised value: \$13,000 + \$20,000. Land stays at historical cost, an entry price system, so the \$20,000 increase is not recognized.

Each item follows its own measurement attribute. Equity securities with readily determinable fair values are remeasured to fair value, with the change in net income: +\$10,000. FIFO inventory is written down to net realizable value: -\$4,000. The truck sale is a gain, reported net: \$22,000 - \$15,000 = +\$7,000. The land stays at cost, so its appraisal is ignored. The net increase is \$10,000 - \$4,000 + \$7,000 = \$13,000.

```drawing
id: FIG-FAR-01034
# Three items change income, and the appraisal does not
text: A running total: Securities, fair value, $10,000; inventory, written down, minus $4,000; gain on the truck, plus $7,000; increase in income, $13,000. The land stays at cost.
bridge h=340 $
- (start) Securities, // fair value | 10000
- Inventory, // written down | -4000
- Gain on // the truck | +7000
- (total) Increase // in income | 13000
small The land stays at cost.
[phone]
table | Amount
- Securities, fair value | $10,000
- Inventory, written down | (4,000)
- Gain on the truck | 7,000
- (total) Increase in income | $13,000
small The land stays at cost.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00041">

On January 1, Year 2, Grizzly Inc. sold land with a carrying amount of \$70,000 for a \$100,000 noninterest-bearing note due December 31, Year 3. Neither the land nor the note has a readily determinable fair value, and the market rate of interest for such a note is 10%. Present value factors at 10% are:

| Periods | Present value of \$1 | Present value of an ordinary annuity of \$1 |
|---:|---:|---:|
| 1 | 0.909091 | 0.909091 |
| 2 | 0.826446 | 1.735537 |

What amount, if any, should Grizzly report as a gain on the sale in Year 2?

- \$0
  > This waits until the note is collected, as the cash basis would. Under the accrual basis, the gain is recognized when the land is sold, measured using the present value of the note.
- [o] \$12,645
  > The note is measured at the present value of its single payment, \$100,000 × 0.826446 = \$82,645 (rounded), and the gain is the excess over the land's \$70,000 carrying amount.
- \$20,909
  > This discounts the note for one period: \$100,000 × 0.909091 = \$90,909, less \$70,000. The \$100,000 is due two years after the sale, so the two-period factor applies.
- \$30,000
  > This measures the note at its face amount: \$100,000 - \$70,000. A noninterest-bearing note due in two years is worth less than its face; the difference is interest Grizzly will earn over the two years.

When no price is observable for the land or the note, the note is measured at the present value of its future cash flow at the market rate: \$100,000 × 0.826446 = \$82,645 (rounded). The gain is that amount less the land's carrying amount: \$82,645 - \$70,000 = \$12,645. The remaining \$17,355 of the face amount is interest income, earned over Year 2 and Year 3 as the discount is amortized. The annuity factors do not apply, because the note has one payment.

```drawing
id: FIG-FAR-01035
# The note hides interest inside its face amount
text: A bar. Face amount of the note: $100,000: $70,000 (carrying amount of the land), $12,645 (gain) and $17,355 (interest, later).
stack max=100000 Face amount of the note: $100,000
- gray 70000 $70,000 ;; Carrying amount of the land
- green 12645 $12,645 ;; Gain
- (hatch) 17355 $17,355 ;; Interest, // later
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00042">

Grizzly Inc. issues quarterly financial statements. On October 1, Year 2, it paid \$12,000 for a one-year insurance policy, and it reported \$3,000 of insurance expense in its statements for the quarter ended December 31, Year 2. Which of the following underlying assumptions creates the need to divide the premium among reporting periods?

- [o] Periodicity, because Grizzly reports on artificial time periods
  > Dividing Grizzly's life into quarters and years is what requires the premium to be split among the periods the policy covers.
- Going concern, because Grizzly expects to operate for the full policy term
  > Going concern supports carrying the unexpired premium as an asset, but it is the division of time into reporting periods that requires the allocation.
- Monetary unit, because the premium is measured in stable dollars
  > The monetary unit assumption explains why amounts are not adjusted for changes in purchasing power. It has nothing to do with dividing a cost among periods.
- Economic entity, because the policy is Grizzly's and not its owners'
  > The economic entity assumption decides whose transactions are reported. The policy is clearly Grizzly's; the question is how to spread its cost over time.

The periodicity assumption divides an entity's life into artificial time periods, such as quarters and years, so that it can report regularly. Because Grizzly reports quarterly, it must decide how much of the \$12,000 premium belongs to each period: \$1,000 a month, or \$3,000 for the quarter ended December 31, Year 2, with \$9,000 left as prepaid insurance. Without separate reporting periods, there would be nothing to allocate.

```drawing
id: FIG-FAR-01036
# Reporting each quarter forces Grizzly to split the premium
text: A timeline. October 1: Pays $12,000. December 31: Quarter ends. September 30: Coverage ends. A period: $3,000. A period: $3,000. A period: $3,000. A period: $3,000.
timeline 0..12 pad=40
- 0 w=320 October 1 ;; Pays $12,000
- 3 w=320 December 31 ;; Quarter ends
- 12 w=320 September 30 ;; Coverage ends
- span green 0..3 $3,000
- span gray 3..6 $3,000
- span gray 6..9 $3,000
- span gray 9..12 $3,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00043">

Panda Industries had the following costs in Year 2:

| Date | Cost | Amount |
|---|---|---:|
| April 1 | Rent paid in advance for three years on a warehouse, starting that day | \$36,000 |
| July 1 | Equipment bought for cash; five-year useful life, no residual value, straight-line method | 50,000 |
| September | Booth at a trade show held that month | 8,000 |

What total amount of expense should Panda recognize for these costs in Year 2?

- [o] \$22,000
  > Nine months of rent (\$9,000), six months of depreciation (\$5,000), and the trade show booth (\$8,000).
- \$25,000
  > This charges a full year of rent, \$12,000 + \$5,000 + \$8,000. The lease started on April 1, so only nine months, \$9,000, belong to Year 2.
- \$27,000
  > This takes a full year of depreciation, \$9,000 + \$10,000 + \$8,000. The equipment was bought on July 1, so Year 2 has six months, \$5,000.
- \$49,000
  > This expenses all \$36,000 of rent when it is paid: \$36,000 + \$5,000 + \$8,000. Rent paid for later periods is a prepaid asset, allocated to the months it covers.

Costs that benefit several periods are allocated in a systematic and rational way: rent of \$36,000 × 9/36 = \$9,000, and depreciation of \$50,000 / 5 × 6/12 = \$5,000. The trade show booth has no benefit beyond the September show, so its \$8,000 is expensed immediately. Total expense is \$9,000 + \$5,000 + \$8,000 = \$22,000.

```drawing
id: FIG-FAR-01037
# How much of each cost did Year 2 use?
text: A table. Rent, It lasts: 36 months; In Year 2: 9 months; Expense: $9,000. Equipment, It lasts: 60 months; In Year 2: 6 months; Expense: 5,000. Trade show booth, It lasts: September; In Year 2: All of it; Expense: 8,000. Total, Expense: $22,000.
table Cost | It lasts | In Year 2 | Expense
- Rent | 36 months | 9 months | $9,000
- Equipment | 60 months | 6 months | 5,000
- Trade show booth | September | All of it | 8,000
- (total) Total | | | $22,000
[phone]
table Cost | In Year 2 | Expense
- Rent | 9 of 36 months | $9,000
- Equipment | 6 of 60 months | 5,000
- Booth | All of it | 8,000
- (total) Total | | $22,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00044">

Sloth Security keeps its books on the cash basis. During Year 2, it collected \$420,000 from customers, paid \$290,000 for operating expenses, and paid \$50,000 of dividends. Its records show the following balances:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Accounts receivable | \$30,000 | \$45,000 |
| Unearned revenue | 10,000 | 4,000 |
| Accrued expenses payable | 12,000 | 20,000 |

What amount should Sloth report as net income for Year 2 under the accrual basis?

- \$130,000
  > This is cash-basis income, \$420,000 - \$290,000. The accrual basis adjusts both revenue and expenses for the changes in the related balances.
- \$137,000
  > This leaves out the \$6,000 decrease in unearned revenue: (\$420,000 + \$15,000) - \$298,000. Cash collected in Year 1 for services performed in Year 2 is Year 2 revenue.
- [o] \$143,000
  > Accrual revenue of \$441,000 (\$420,000 + \$15,000 + \$6,000) less accrual expenses of \$298,000 (\$290,000 + \$8,000).
- \$159,000
  > This subtracts the \$8,000 increase in accrued expenses: \$441,000 - (\$290,000 - \$8,000). Costs incurred in Year 2 but not yet paid are Year 2 expenses, so the increase is added to cash paid.

Accrual revenue is cash collected plus the increase in accounts receivable plus the decrease in unearned revenue: \$420,000 + \$15,000 + \$6,000 = \$441,000. Accrual expense is cash paid plus the increase in accrued expenses: \$290,000 + \$8,000 = \$298,000. Net income is \$441,000 - \$298,000 = \$143,000. The \$50,000 of dividends is a distribution to owners, not an expense.

```drawing
id: FIG-FAR-01038
# Earned and owed are not the same as collected and paid
text: A table. Revenue, Cash basis: $420,000; Change: +$21,000; Accrual basis: $441,000. Expenses, Cash basis: 290,000; Change: +8,000; Accrual basis: 298,000. Net income, Accrual basis: $143,000.
table | Cash basis | Change | Accrual basis
- Revenue | $420,000 | +$21,000 | $441,000
- Expenses | 290,000 | +8,000 | 298,000
- (total) Net income | | | $143,000
[phone]
table | Cash | Accrual
- Revenue | $420,000 | $441,000
- Expenses | 290,000 | 298,000
- (total) Net income | | $143,000
```

</MultipleChoice>
