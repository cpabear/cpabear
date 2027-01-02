---
uid: bar-consolidated-financial-statements
description: "Voting interests and VIEs, noncontrolling interest, ownership changes, and foreign subsidiaries. Free BAR chapter with practice questions."
---

# Consolidated Financial Statements

<Picture name="parent-child" />

Consolidated statements present a parent and the entities it controls as if they were one company. FAR covers the mechanics of combining and eliminating (see the FAR [Consolidated Financial Statements](../../far/special-topics-and-transactions/consolidated-financial-statements.md) chapter). BAR asks the question that comes before them: **when** must an entity consolidate another, under the voting interest model or the variable interest entity model? The 2027 BAR blueprint (Area II, Group G) asks you to recall the basic consolidation terms (controlling interest, noncontrolling interest, primary beneficiary, and variable interest entity). This chapter covers ASC 810: the two routes to control, the noncontrolling interest, and how changes in the parent's ownership are accounted for, and it ends with a short note on foreign subsidiaries. The same blueprint group also tests the functional currency and foreign currency translation adjustments, which have chapters of their own, [Foreign Currency Translation](./foreign-currency-translation.md) and [Foreign Currency Remeasurement and Consolidation](./foreign-currency-remeasurement-and-consolidation.md).

---

## Two Ways to Have Control {/* #two-ways-to-have-control */}

ASC 810 requires a reporting entity to consolidate any entity in which it has a **controlling financial interest**. There are two routes to that conclusion. Most companies are controlled through votes, so the **voting interest model** asks who holds a majority of the voting shares. Some entities are designed so that votes do not tell you who is really in charge or who bears the risks, and for them the **variable interest entity (VIE) model** looks past the votes to power and economic exposure. The VIE analysis comes first: if the other entity is a VIE, the voting interest model does not apply to it.

```mermaid
%% FIG-BAR-00133
graph TD
    A["Does the entity have a<br/>variable interest in<br/>another entity?"] -->|Yes| B{"Is the other entity<br/>a VIE?"}
    A -->|No| C["Apply voting<br/>interest model"]
    B -->|Yes| D["Apply VIE model"]
    B -->|No| C
    C --> E{"Does the entity own<br/>more than 50% of the<br/>voting shares?"}
    E -->|Yes| F["Consolidate"]
    E -->|No| G["Do not consolidate<br/>use equity method<br/>or fair value"]
    D --> H{"Is the entity the<br/>primary beneficiary?"}
    H -->|Yes| F
    H -->|No| G
    style F fill:#b4efbf,stroke:#333
    style G fill:#ffd2cc,stroke:#333
```

Enron shows what is at stake. In 1997, a partnership called Chewco paid \$383 million for an interest in another partnership, JEDI, in which Enron was also an investor. JEDI itself lent Chewco \$132 million of that price, and Chewco borrowed another \$240 million with Enron's guarantee. Enron did not put either partnership's debt on its balance sheet. Four years later, [Enron told the SEC](https://www.sec.gov/Archives/edgar/data/1024401/000095012901503835/h91831e8-k.txt) that both should have been consolidated from November 1997, which added \$628 million to the debt that it had reported for the end of 2000. The rules of that time were not today's VIE model, which came later, but the clues are the same ones to look for now: very little money of the owners' own, and a guarantee from somebody else.

A few terms recur throughout. The **parent** holds a controlling financial interest in a **subsidiary**. The **noncontrolling interest (NCI)** is the part of a subsidiary's equity not owned by the parent. **Elimination entries** remove intercompany balances and transactions so the consolidated statements show only dealings with outsiders.

<MultipleChoice id="MCQ-BAR-00632">

Bear Co. owns 60% of the voting shares of Sun Bear Leasing LLC, a variable interest entity. Kodiak Corp. owns none of Sun Bear's equity, but it makes the leasing and financing decisions under a management agreement that the equity holders cannot cancel, and it guarantees all of Sun Bear's debt. How should Bear account for its interest in Sun Bear?

- Consolidate Sun Bear, since Bear owns most of its voting shares
  > This applies the voting interest model. Because Sun Bear is a variable interest entity, the VIE model applies instead, and a majority of the votes does not decide who consolidates.
- Consolidate Sun Bear, since Bear absorbs losses through its 60% equity
  > Exposure to losses is only half of the test. The primary beneficiary must also have the power to direct the activities that most affect Sun Bear's performance, and Kodiak has that power.
- [o] Do not consolidate Sun Bear, since Kodiak is its primary beneficiary
  > Kodiak directs the leasing and financing decisions and is exposed to significant losses through its guarantee, so Kodiak, not Bear, consolidates Sun Bear.
- Consolidate Sun Bear, since Kodiak holds none of its equity
  > A party with no equity can be the primary beneficiary. Ownership percentages do not decide it; power and economic exposure do.

The VIE analysis comes first: if the other entity is a VIE, the voting interest model does not apply to it. Sun Bear is a VIE, so the question is which party is its primary beneficiary, the one with both the power to direct the activities that most significantly affect its economic performance and exposure to losses or benefits that could be significant. Kodiak has both, through the management agreement and the debt guarantee. Bear does not consolidate Sun Bear, despite its 60% of the votes; it accounts for its interest without consolidation and discloses its involvement with the VIE.

```drawing
id: FIG-BAR-01335
# The votes do not decide who consolidates Sun Bear
text: A table. Share of the votes, Bear: 60%; Kodiak: None. Decides on leasing and financing, Bear: No; Kodiak: Yes. Guarantees the debt, Bear: No; Kodiak: Yes. Consolidates Sun Bear, Bear: No; Kodiak: Yes.
table | Bear | Kodiak
- Share of the votes | 60% | None
- Decides on leasing and financing | No | Yes
- Guarantees the debt | No | Yes
- (total) Consolidates Sun Bear | No | __Yes__
```

</MultipleChoice>

---

## The Voting Interest Model {/* #the-voting-interest-model */}

<Picture name="shareholders" />

Under the voting interest model, a parent consolidates an entity in which it owns **more than 50%** of the outstanding voting shares. Exactly 50% is not enough; a 50-50 joint venture is usually accounted for by the equity method. Below the consolidation threshold, the usual guide is that 20% to 50% gives significant influence (equity method) and less than 20% does not (fair value), although the facts can rebut either presumption. Even a majority owner does not consolidate if control does not actually rest with it, for example when the subsidiary is in legal reorganization or bankruptcy.

Consolidating means four things:

1. **Combine** 100% of the subsidiary's assets, liabilities, revenues, and expenses with the parent's, even if the parent owns less than 100%.
2. **Eliminate** 100% of intercompany balances and transactions, whatever the ownership percentage.
3. **Present the NCI** as a separate component of equity.
4. **Attribute** consolidated net income and comprehensive income between the parent and the NCI.

<MultipleChoice id="MCQ-BAR-00633">

Bear Co. owns 60% of the voting shares of Polar Co. and controls it. For Year 2, Bear reports revenue of \$2,400,000, including \$300,000 of sales to Polar, and Polar reports revenue of \$1,000,000, including \$100,000 of sales to Bear. All of the goods were resold to outside customers before December 31, Year 2. Net income attributable to the noncontrolling interest is \$48,000. What amount should Bear report as revenue in its Year 2 consolidated income statement?

- [o] \$3,000,000
  > Combined revenue of \$3,400,000 less all \$400,000 of intercompany sales, in both directions, regardless of the 60% ownership.
- \$3,100,000
  > This eliminates only Bear's \$300,000 of sales to Polar. Upstream sales from the subsidiary to the parent are intercompany too, and they are eliminated in full.
- \$3,160,000
  > This eliminates only 60% of the intercompany sales (\$240,000). Intercompany transactions are eliminated in full, whatever the parent's ownership percentage.
- \$3,400,000
  > This combines the two companies' revenue without eliminating the intercompany sales. Consolidated revenue includes only sales to outsiders.

Consolidation combines 100% of the subsidiary's revenues and expenses with the parent's and eliminates 100% of intercompany transactions, even when the parent owns less than 100%. Revenue is \$2,400,000 + \$1,000,000 - \$300,000 - \$100,000 = \$3,000,000. The noncontrolling interest affects only how net income is attributed, not the revenue line, and because all the goods were resold to outsiders, there is no unrealized intercompany profit to defer.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00634">

Bear Co. holds voting shares in four companies. None of them is a variable interest entity, and Bear has no other arrangements with any of them. Which of the following should Bear consolidate under the voting interest model?

- Grizzly Inc., in which Bear owns 50% of the voting shares
  > Consolidation requires more than 50% of the voting shares, and a 50% stake does not give Bear control of Grizzly through its votes. A 50% investment is usually accounted for by the equity method.
- [o] Panda Industries, in which Bear owns 55% of the voting shares
  > Owning more than 50% of the outstanding voting shares gives Bear a controlling financial interest under the voting interest model, so Bear consolidates Panda.
- Polar Inc., in which Bear owns 45% and has significant influence
  > Significant influence without control calls for the equity method. Under the voting interest model, consolidation requires more than 50% of the voting shares.
- Kodiak Corp., in which Bear owns 70% but which is in bankruptcy
  > Control does not rest with a majority owner when the subsidiary is in legal reorganization or bankruptcy, so even 70% of the votes does not lead to consolidation.

Under the voting interest model, a parent consolidates an entity in which it owns more than 50% of the outstanding voting shares, unless control does not actually rest with it, as when the entity is in bankruptcy. Only Panda meets the test: Grizzly is exactly 50%, Polar is below 50%, and Kodiak is in bankruptcy.

</MultipleChoice>

### Participating and Protective Rights {/* #participating-and-protective-rights */}

Owning more than 50% of the votes creates a presumption of control, and rights held by the noncontrolling owners can overcome it. ASC 810 sorts those rights into two kinds.

**Protective rights** let the noncontrolling owners block fundamental changes that could hurt their investment, but they do not let them run the business. Examples are the right to approve amendments to the articles of incorporation, a sale of significant assets outside the ordinary course of business, a merger or liquidation, the issuance or repurchase of equity, and the pricing of transactions between the majority owner and the entity. Protective rights do not prevent the majority owner from consolidating.

**Substantive participating rights** let the noncontrolling owners block or take part in the significant financial and operating decisions made in the ordinary course of business: selecting, firing, and setting the pay of management, and approving the operating and capital budgets. A majority owner whose partners hold such rights does not control the entity alone, so it does not consolidate it and usually applies the equity method instead. A right that is not substantive, such as one that is very unlikely to be exercised because of its cost or other barriers, is ignored.

For example, Bear Co. owns 60% of Polar Co., and an unrelated investor owns the rest. If the investor's approval is needed only to sell Polar or change its charter, Bear Co. consolidates Polar. If the investor must also approve Polar's annual operating budget and the hiring and pay of its senior managers, Bear Co. does not.

<MultipleChoice id="MCQ-BAR-00635">

Grizzly Inc. owns 65% of the voting shares of Cub Leasing Co., which is not a variable interest entity. An unrelated investor owns the other 35%. Which of the following rights, if held by that investor under the shareholder agreement, would prevent Grizzly from consolidating Cub?

- [o] Approving Cub's annual operating and capital budgets
  > Approving the operating and capital budgets lets the investor take part in Cub's ordinary-course decisions. A substantive participating right overcomes the presumption that Grizzly's 65% gives it control.
- Approving any sale of substantially all of Cub's assets
  > Approving a sale of substantially all of the assets is a protective right. It guards the investor's stake against a fundamental change but gives it no say in running Cub.
- Approving amendments to Cub's articles of incorporation
  > Approving charter amendments is a protective right, which does not prevent the majority owner from consolidating.
- Approving any new issue or repurchase of Cub's shares
  > Approving the issuance or repurchase of equity is a protective right. It protects the investor's stake without letting it take part in Cub's ordinary-course decisions.

Under the voting interest model, a majority owner is presumed to control, but substantive participating rights held by the noncontrolling owners overcome the presumption. Participating rights let the minority block or take part in significant decisions made in the ordinary course of business, such as approving budgets or selecting and paying management. Protective rights, such as approving charter amendments, sales of substantially all of the assets, and equity issuances, only guard the minority's investment. Only the budget approval right is participating, so it alone would prevent Grizzly from consolidating Cub.

</MultipleChoice>

---

## The Variable Interest Entity Model {/* #the-variable-interest-entity-model */}

### Variable Interests and VIEs {/* #variable-interests-and-vies */}

<Picture name="bank-umbrella" />

A **variable interest** is a contractual, ownership, or other financial interest whose value changes as the entity's net assets change in value. Equity investments, loans and subordinated debt, guarantees of the entity's debt, residual value guarantees, and some fee arrangements can all be variable interests.

An entity is a **VIE** if any of the following is true:

| Condition | What it means |
| --- | --- |
| **Insufficient equity at risk** | The equity at risk is not enough to finance the entity's activities without additional subordinated financial support |
| **Equity holders lack power** | The equity holders as a group cannot direct the activities that most significantly affect the entity's economic performance |
| **Equity holders lack economics** | The equity holders as a group do not absorb the entity's expected losses or receive its expected residual returns |
| **Nonsubstantive voting rights** | Some investors' voting rights are out of proportion to their economic interests, and substantially all of the entity's activities involve or are conducted on behalf of an investor with disproportionately few votes |

<MultipleChoice id="MCQ-BAR-00636">

The equity at risk of Kodiak Ventures LLC is sufficient to finance its activities without additional subordinated financial support. Which of the following, by itself, would make Kodiak a variable interest entity?

- [o] Its equity holders as a group cannot direct its main activities
  > When the equity holders as a group lack the power to direct the activities that most significantly affect the entity's economic performance, the entity is a VIE, whatever the amount of its equity.
- One investor owns 70% of its voting shares and directs it
  > This is ordinary control through votes, so the voting interest model applies. An entity whose equity holders can direct its activities through their votes is not a VIE on that account.
- Its largest equity holder has also made it a subordinated loan
  > A subordinated loan is a variable interest, but holding variable interests does not make an entity a VIE. With sufficient equity at risk and equity holders who have power and economics, Kodiak is not a VIE.
- Its equity holders absorb its losses in proportion to their shares
  > This is how equity normally works. An entity is a VIE when its equity holders as a group do not absorb its expected losses or receive its expected residual returns.

An entity is a VIE if its equity at risk is insufficient, if its equity holders as a group lack the power to direct its most significant activities, if they lack the obligation to absorb its expected losses or the right to receive its expected residual returns, or if voting rights are nonsubstantive. With sufficient equity at risk, only the equity holders' lack of power among these choices makes Kodiak a VIE.

</MultipleChoice>

#### Measuring Equity at Risk {/* #measuring-equity-at-risk */}

<Picture name="friend-loan" />

The first condition in the table turns on how much **equity investment at risk** the entity has, and not all equity counts. Equity at risk includes equity investments that participate significantly in the entity's profits and losses, even if they carry no votes. It excludes amounts that the entity itself, or another party involved with it, provided to the equity investor, such as fees or other payments, and amounts financed for the investor, such as a loan from the entity. Money the entity hands to its own investors so they can buy its equity does not absorb the entity's losses, so it is not at risk.

Equity at risk of less than 10% of the entity's total assets is presumed insufficient unless the entity can show otherwise, for example that it has at least as much equity as similar entities that operate without additional subordinated financial support, or that its equity exceeds its expected losses. Ten percent or more is not automatically sufficient, either: an entity with risky assets may need more.

Suppose Den Holdings LLC has total assets of \$10,000,000 and equity of \$1,200,000, but Den lent \$400,000 of that amount to one of its investors to buy the equity. Its equity at risk is \$800,000, or 8% of its total assets, so its equity is presumed insufficient, and Den is a VIE unless it can show otherwise.

```drawing
id: FIG-BAR-00134
# A loan to its own investor leaves Den short
text: Den Holdings has $1,200,000 of equity, but Den lent $400,000 of it to the investor. That leaves $800,000 at risk. Equity at risk is presumed too small when it is less than 10% of the $10,000,000 of assets, which is $1,000,000.
stack max=1200000 Equity on Den's books: $1,200,000
- green 800000 $800,000 ;; At risk
- (hatch) 400000 $400,000 ;; Lent by Den
stack max=1200000 10% of Den's assets
- gray 1000000 $1,000,000 ;; Less than this is presumed too little
```

<MultipleChoice id="MCQ-BAR-00637">

Kodiak Ventures LLC has total assets of \$25,000,000. Bear Co. paid \$1,200,000 for voting common units of Kodiak. A second investor paid \$800,000 for nonvoting preferred units that share significantly in Kodiak's profits and losses. A third investor paid \$400,000 for voting common units, \$250,000 of which it borrowed from Kodiak itself. What is Kodiak's equity investment at risk?

- \$1,350,000
  > This leaves out the preferred units because they carry no votes. Equity investments that participate significantly in profits and losses are at risk even without voting rights.
- \$2,000,000
  > This excludes all of the third investor's \$400,000. Only the \$250,000 financed by Kodiak is excluded; the \$150,000 the investor paid with its own money is at risk.
- [o] \$2,150,000
  > Bear's \$1,200,000, the preferred investor's \$800,000, and the \$150,000 of the third investor's payment that it did not borrow from Kodiak.
- \$2,400,000
  > This includes the \$250,000 the third investor borrowed from Kodiak. Amounts the entity finances for its own equity investors are not at risk.

Equity investment at risk includes equity that participates significantly in profits and losses, voting or not, and excludes amounts the entity financed for its investors. Kodiak's equity at risk is \$1,200,000 + \$800,000 + (\$400,000 - \$250,000) = \$2,150,000, which is 8.6% of its \$25,000,000 of total assets. Equity below 10% of total assets is presumed insufficient, so Kodiak is presumed to be a variable interest entity unless it can show that its equity is enough.

</MultipleChoice>

### The Primary Beneficiary {/* #the-primary-beneficiary */}

<Picture name="in-charge" />

A VIE is consolidated by its **primary beneficiary**, the party that has **both**:

1. **Power**: the power to direct the activities that most significantly affect the VIE's economic performance, and
2. **Economics**: the obligation to absorb losses of, or the right to receive benefits from, the VIE that could potentially be significant to it.

```mermaid
%% FIG-BAR-00135
graph LR
    P["Power to direct the<br/>most significant activities"] --- PB["Primary<br/>beneficiary"]
    E["Exposure to significant<br/>losses or benefits"] --- PB
    PB --> C["Consolidates<br/>the VIE"]
    style PB fill:#c2e2ff,stroke:#333
    style C fill:#b4efbf,stroke:#333
```

Only one party can be the primary beneficiary. Ownership percentages do not decide it, and a small equity holder can be required to consolidate.

The primary beneficiary consolidates all of the VIE's assets and liabilities, not a percentage of them, and presents the other parties' equity in the VIE as a noncontrolling interest. A party that holds a variable interest but is not the primary beneficiary does not consolidate; it discloses the nature of its involvement with the VIE and its maximum exposure to loss.

When the primary beneficiary first consolidates a VIE that is a business, it applies the acquisition method described in [Business Combinations](./business-combinations.md). If the VIE is not a business, the primary beneficiary still measures the VIE's identifiable assets and liabilities and the NCI at fair value, but it recognizes **no goodwill**: any difference is a gain or loss.

Private companies may elect not to apply the VIE guidance to a legal entity when both it and the private company are under common control and certain other conditions are met. Not-for-profit entities and employee benefit plans are outside the VIE guidance altogether.

<MultipleChoice id="MCQ-BAR-00638">

Polar Co. pays \$200,000 for 20% of the equity of Den Holdings LLC, a variable interest entity that is not a business, and becomes its primary beneficiary. Den's identifiable assets have a fair value of \$3,000,000 and a carrying amount of \$2,800,000, and its liabilities have a fair value and a carrying amount of \$2,100,000. The other investors' 80% interest has a fair value of \$760,000. What amount of loss, if any, should Polar recognize when it first consolidates Den?

- \$0
  > This records the \$60,000 as goodwill, as when the VIE is a business. When the VIE is not a business, the primary beneficiary recognizes no goodwill, and the difference is a loss.
- \$20,000
  > This measures the noncontrolling interest at 80% of the identifiable net assets (\$720,000). The primary beneficiary measures the noncontrolling interest at fair value, \$760,000.
- [o] \$60,000
  > The \$200,000 paid plus the \$760,000 fair value of the noncontrolling interest exceeds the \$900,000 fair value of Den's identifiable net assets by \$60,000.
- \$260,000
  > This uses the carrying amount of Den's assets, so identifiable net assets are \$700,000. The VIE's identifiable assets and liabilities are measured at fair value.

When a primary beneficiary first consolidates a VIE that is not a business, it measures the VIE's identifiable assets and liabilities and the noncontrolling interest at fair value but recognizes no goodwill. Identifiable net assets are \$3,000,000 - \$2,100,000 = \$900,000. The consideration paid plus the fair value of the noncontrolling interest is \$200,000 + \$760,000 = \$960,000, so Polar recognizes a \$60,000 loss rather than goodwill.

```drawing
id: FIG-BAR-01336
# With no business in Den, the excess is a loss, not goodwill
text: Bars to compare. Price, and value of the others' 80%: $200,000 (Polar pays) and $760,000 (the other investors' interest). Where the $960,000 goes: $900,000 (Den's net assets, at fair value) and $60,000 (loss).
stack max=960000 Price, and value of the others' 80%
- dark 200000 $200,000 ;; Polar pays
- gray 760000 $760,000 ;; The other investors' interest
stack max=960000 Where the $960,000 goes
- gray 900000 $900,000 ;; Den's net assets, at fair value
- green 60000 $60,000 ;; Loss
```

</MultipleChoice>

#### When Power Is Shared {/* #when-power-is-shared */}

<Picture name="three-signers" />

Sometimes two or more unrelated parties hold the power together. Power is **shared** when decisions about the activities that most significantly affect the VIE's economic performance require the consent of each of those parties. No single party then has the power, so **no party is the primary beneficiary**, and none of them consolidates the VIE. Each accounts for its own interest and makes the disclosures required of a party that holds a variable interest.

Shared power is different from power split among parties who each direct **different** activities. In that case, the party that directs the activities that most significantly affect the VIE's economic performance has the power, and if it also has significant economic exposure, it is the primary beneficiary.

For example, Bear Co. and Polar Co., which are unrelated, each own half of Den Holdings LLC, a VIE, and each guarantees half of its debt. If every decision about Den's purchasing, leasing, and financing needs both companies' approval, power is shared, and neither consolidates Den. If Bear Co. instead makes Den's leasing decisions, which drive most of its returns, while Polar Co. handles only routine administration, Bear Co. is the primary beneficiary.

<MultipleChoice id="MCQ-BAR-00639">

Kodiak Corp. and Grizzly Inc., which are unrelated, each hold half of the equity of Den Energy LLC, a variable interest entity, and each has guaranteed half of its debt. The decisions that most significantly affect Den's economic performance require the approval of both companies. Which of the following describes how Kodiak and Grizzly should account for Den?

- Each consolidates half of Den's assets and liabilities
  > Consolidation is never proportionate. A primary beneficiary consolidates all of a VIE, and here no party is the primary beneficiary.
- Each consolidates Den, since each has significant exposure
  > Exposure is only half of the test, and only one party can be the primary beneficiary. Because every significant decision needs both companies' approval, neither has the power on its own.
- Each applies the voting interest model to its 50% stake
  > Den is a VIE, so the VIE model applies instead of the voting interest model. Under the VIE model, power is shared here, so neither company consolidates.
- [o] Neither consolidates Den, since power over it is shared
  > When decisions about the activities that most significantly affect a VIE require the consent of each of two unrelated parties, power is shared, and no party is the primary beneficiary.

A VIE is consolidated by the party that has both the power to direct the activities that most significantly affect its economic performance and significant economic exposure. When those decisions require the consent of each of two or more unrelated parties, power is shared, no party has it alone, and no party is the primary beneficiary. Kodiak and Grizzly each account for their own interest in Den without consolidating it and make the disclosures required of a variable interest holder.

</MultipleChoice>

### Example: Bear Co. and Kodiak Receivables {/* #example-bear-co-and-kodiak-receivables */}

<Picture name="aging-piles" />

Kodiak Receivables LLC was formed to buy and collect a portfolio of receivables. Its equity is only 5% of its total assets, and the rest is borrowed. Bear Co. owns 30% of the equity, guarantees 80% of Kodiak's debt, and decides which receivables Kodiak buys and how they are collected.

| Question | Answer |
| --- | --- |
| Is there sufficient equity at risk? | No. Equity of 5% of assets needs the guarantee to support it |
| Is Kodiak a VIE? | Yes |
| Does Bear Co. have the power to direct the most significant activities? | Yes. It controls purchasing and collections |
| Is Bear Co. exposed to potentially significant losses? | Yes. It guarantees 80% of the debt |
| Is Bear Co. the primary beneficiary? | Yes |

Bear Co. consolidates Kodiak even though it owns only 30% of the equity. On the exam, a VIE fact pattern usually features thin equity plus one party that supplies guarantees or management. Find the party that has both power and exposure.

```drawing
id: FIG-BAR-00136
# Power and exposure count, not the 30%
text: Kodiak Receivables and Bear Co. Bear decides which receivables Kodiak buys and how they are collected, and it guarantees 80% of Kodiak's debt. So Bear consolidates Kodiak although it owns only 30% of the equity.
cards
- ![control-panel] Power ;; Decides what Kodiak // buys and collects
- ![who-pays-if-it-fails] Exposure ;; Guarantees 80% // of Kodiak's debt
- ![stake] Ownership ;; Only 30%, and Bear // __still consolidates__
```

:::note[2027 update: acquiring a VIE]

Under ASU 2025-03 (eligible for testing starting January 1, 2027), when a VIE that is a business is acquired mainly by exchanging equity interests, the primary beneficiary is no longer automatically the accounting acquirer. The parties weigh the general factors for identifying the acquirer, so some of these deals become reverse acquisitions. See [Business Combinations](./business-combinations.md).

:::

<MultipleChoice id="MCQ-BAR-00640">

Cub Leasing LLC is a variable interest entity because its equity at risk, 4% of its total assets, is insufficient. Polar Co. owns 25% of that equity, has made Cub a subordinated loan equal to 40% of its total assets, and, under a management agreement, directs its buying and leasing of equipment. An unrelated investor owns the other 75% and has no say in those decisions. How should Polar account for its interest in Cub?

- [o] Consolidate Cub as its primary beneficiary
  > Polar has the power to direct the activities that most affect Cub's performance (buying and leasing equipment) and is exposed to potentially significant losses through its equity and its subordinated loan. Having both makes it the primary beneficiary.
- Apply the equity method to its 25% interest
  > This applies the voting interest model, under which 25% would usually mean significant influence. For a VIE, the VIE model applies instead, and ownership percentages do not decide who consolidates.
- Disclose its involvement with Cub but not consolidate
  > Disclosure without consolidation is for a party that holds a variable interest but is not the primary beneficiary. Polar has both the power and the economic exposure, so it consolidates.
- Consolidate 25% of Cub's assets and liabilities
  > Consolidation is never proportionate. The primary beneficiary consolidates all of Cub's assets and liabilities and presents the other investor's 75% as a noncontrolling interest.

Because Cub's equity at risk is insufficient, Cub is a VIE, and the VIE model applies rather than the voting interest model. The primary beneficiary is the one party with both the power to direct the activities that most significantly affect the VIE's economic performance and the obligation to absorb losses, or the right to receive benefits, that could be significant to it. Polar directs Cub's purchasing and leasing and is exposed to potentially significant losses through its equity and its subordinated loan, while the 75% investor has no power. Polar therefore consolidates 100% of Cub and reports the other investor's 75% as a noncontrolling interest, even though Polar owns only a quarter of the equity.

</MultipleChoice>

### Example: Polar Inc. and Den Trucks {/* #example-polar-inc-and-den-trucks */}

Polar Inc. rents out trucks and wants 100 more of them, but it does not want to show the debt. So a new company, Den Trucks LLC, buys the trucks for \$10,000,000. It borrows \$9,500,000 from a bank, and its owners put in \$500,000: outside investors pay \$450,000 for 90% of the votes, and Polar pays \$50,000 for 10%. Two contracts come with the deal. In the first, Polar chooses the trucks, the customers, and the prices, and the investors cannot cancel it. In the second, Polar guarantees the bank loan.

By the votes, Polar would bear only 10% of a loss. The contracts say something else. Suppose that the trucks turn out to be worth \$2,000,000 less than Den Trucks paid. The investors lose the \$450,000 that they put in and nothing more. Polar loses its own \$50,000, and the guarantee costs it the other \$1,500,000.

```drawing
id: FIG-BAR-01533
# 10% of the votes, and most of the loss
text: Two bars show who would bear a $2,000,000 loss. By the votes, the outside investors would bear $1,800,000 and Polar Inc. $200,000. By the contracts, the investors bear $450,000, which is all that they put in, and Polar bears $1,550,000: its own $50,000 and $1,500,000 for the guarantee.
slide: bar/10.1/loss/2
stack max=2000000 By the votes
- gray 1800000 $1,800,000 ;; Investors
- green 200000 $200,000 ;; Polar
stack max=2000000 By the contracts
- gray 450000 $450,000 ;; Investors
- green 1550000 $1,550,000 ;; Polar
```

The three questions, in order:

1. **Does Polar have a variable interest?** Yes, it has two: its shares and its guarantee.
2. **Is Den Trucks a VIE?** Yes. Its equity at risk is 5% of its total assets, and it could not borrow without the guarantee. Its owners as a group also lack power, because a contract gave the decisions away.
3. **Is Polar the primary beneficiary?** Yes. It directs the activities that matter most, and it bears losses that could be significant. The investors have exposure but no power, and the bank has neither, since Polar stands behind its loan.

So Polar consolidates all of Den Trucks, not 10% of it. Its investment of \$50,000 is eliminated, and the investors' \$450,000 becomes a noncontrolling interest. Here is Polar's balance sheet under each model:

```statement
Polar Inc.
Balance Sheets
Under each consolidation model

| By the votes | Den Trucks consolidated
Trucks | $40,000,000 | $50,000,000
Investment in Den Trucks | 50,000 | -
---
  Total assets | $40,050,000 | $50,000,000
===

Bank loans | $18,000,000 | $27,500,000
Noncontrolling interest | - | 450,000
Polar Inc.'s equity | 22,050,000 | 22,050,000
---
  Total liabilities and equity | $40,050,000 | $50,000,000
===
```

Polar's own equity does not change, but \$9,500,000 of debt that the votes kept out of sight is now in view. Two details follow from the rules above. Den Trucks holds only trucks and a loan, so it is not a business, and no goodwill can arise when Polar first consolidates it. And because Polar guaranteed the loan, the bank does have recourse to Polar's general credit, so the loan is not among the VIE liabilities that the next section says to show separately.

### Reassessment and Presentation of a VIE {/* #reassessment-and-presentation-of-a-vie */}

<Picture name="magnifier" />

The two VIE questions are revisited on different schedules. Whether an entity is a VIE is decided when the reporting entity first becomes involved with it and is **reconsidered only when a specified event occurs**: the entity's governing documents or contractual arrangements change in a way that changes the adequacy or characteristics of its equity at risk; some or all of the equity investment is returned to the investors, leaving other interests exposed to the entity's expected losses; the entity takes on additional activities or assets that increase its expected losses; it receives additional equity at risk or curtails its activities in a way that reduces its expected losses; or the equity holders as a group lose the power to direct its most significant activities. Losses that exceed the entity's expected losses and wear away its equity are not, by themselves, a reason to reconsider. Who the **primary beneficiary** is, by contrast, is reassessed **on an ongoing basis**, because power and exposure can shift as facts change.

The primary beneficiary also presents a consolidated VIE in a particular way. On the face of its balance sheet, it shows separately the VIE's assets that can be used only to settle the VIE's own obligations and the VIE's liabilities whose creditors have no recourse to the primary beneficiary's general credit. Readers can then see which assets are not available to the parent's own creditors and which debts the parent does not owe.

<MultipleChoice id="MCQ-BAR-00641">

Bear Co. holds equity in Grizzly Storage LLC and has made loans to it. When Bear first became involved with Grizzly, it concluded that Grizzly's equity at risk was sufficient and that Grizzly was not a variable interest entity. Which of the following events would require Bear to reconsider whether Grizzly is a VIE?

- Grizzly's losses exceed expected losses and reduce its equity
  > Losses that exceed the entity's expected losses and reduce its equity are not, by themselves, a reason to reconsider whether it is a VIE.
- Bear prepares its next quarterly financial statements
  > The primary beneficiary is reassessed on an ongoing basis, but whether an entity is a VIE is reconsidered only when a specified event occurs.
- Grizzly's equity holders vote to replace its managers
  > Equity holders using their votes to replace managers shows that they still have power. It does not call the earlier conclusion into question.
- [o] Grizzly returns part of its equity to its investors
  > A return of all or part of the equity investment, which leaves other interests exposed to the entity's expected losses, is one of the events that require reconsideration.

Whether an entity is a VIE is decided when a reporting entity becomes involved with it and is reconsidered only when a specified event occurs, such as a change in its governing documents that affects its equity at risk, a return of equity to its investors, new activities or assets that increase its expected losses, or the equity holders' loss of power. Losses in excess of expected losses are not such an event, and a new reporting date matters only for the separate, ongoing reassessment of the primary beneficiary. Of the choices, only the return of equity requires Bear to reconsider.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00642">

Polar Co. is the primary beneficiary of Cub Leasing LLC, a variable interest entity, and consolidates it. Cub's leased equipment can be used only to settle Cub's bank loans, and the banks have no recourse to Polar's general credit. How should Polar present Cub's equipment and bank loans in its consolidated balance sheet?

- [o] Separately on its face, as assets and debts of the VIE
  > A primary beneficiary presents separately on the face of its balance sheet a consolidated VIE's assets that can be used only to settle its obligations and its liabilities whose creditors have no recourse to the primary beneficiary.
- Combined with Polar's own equipment and bank loans
  > Consolidation includes all of Cub's assets and liabilities, but these must be shown separately, because the equipment is not available to Polar's own creditors and the banks cannot look to Polar for payment.
- Netted in one line, as an equity method investment
  > Netting into one line is the equity method, which a primary beneficiary does not use. Polar consolidates all of Cub's assets and liabilities.
- Left off the balance sheet and described only in the notes
  > A primary beneficiary consolidates the VIE rather than leaving its assets and liabilities off the balance sheet. Disclosure alone is for variable interest holders that are not the primary beneficiary.

The primary beneficiary consolidates all of a VIE's assets and liabilities. On the face of the balance sheet, it presents separately the VIE's assets that can be used only to settle the VIE's obligations and the VIE's liabilities whose creditors have no recourse to its general credit. Cub's equipment and bank loans meet both descriptions, so Polar shows them on separate lines.

</MultipleChoice>

---

## Noncontrolling Interest {/* #noncontrolling-interest */}

When a subsidiary is not wholly owned, the outside shareholders' stake is presented as follows:

| Statement | NCI presentation |
| --- | --- |
| **Balance sheet** | A separate line in equity, apart from the parent's equity (not a liability). The exception is an SEC registrant's redeemable NCI, which its holders can make the group buy: it goes in temporary (mezzanine) equity, between liabilities and equity |
| **Income statement** | Consolidated net income, then the amounts attributable to the NCI and to the parent, shown on the face |
| **Statement of comprehensive income** | Comprehensive income attributable to the NCI and to the parent |

Losses are attributed to the NCI even if that drives the NCI balance below zero.

### Example: Attributing Net Income {/* #example-attributing-net-income */}

Bear Co. owns 80% of Sloth Security. This year, Bear Co.'s own operations earn \$500,000 and Sloth earns \$200,000, with no intercompany items. The NCI's share is 20% × \$200,000 = \$40,000.

| | Amount |
| --- | --: |
| Consolidated net income | \$700,000 |
| Less: net income attributable to the NCI | (\$40,000) |
| **Net income attributable to Bear Co.** | **\$660,000** |

```drawing
id: FIG-BAR-00137
# Outsiders share Sloth's profit, not Bear's
text: Two bars. Bear Co.'s own operations earn $500,000, and all of it belongs to Bear's owners. Sloth Security earns $200,000, of which $160,000 belongs to Bear and $40,000, or 20%, to the noncontrolling interest. Bear's part comes to $660,000.
stack max=500000 Bear's own profit
- gray 500000 $500,000 ;; All Bear's
stack max=500000 Sloth's profit: $200,000
- gray 160000 $160,000 ;; Bear's 80%
- green 40000 $40,000 ;; Others' 20%
```

<MultipleChoice id="MCQ-BAR-00643">

Bear Co. owns 80% of Sloth Security. At January 1, Year 2, the noncontrolling interest in Sloth is carried at \$30,000 in Bear's consolidated balance sheet. For Year 2, Bear's own operations earn \$400,000, and Sloth reports a net loss of \$250,000. There are no intercompany transactions, and Sloth paid no dividends. What amount should Bear report as net income attributable to Bear Co. for Year 2?

- \$150,000
  > This is consolidated net income. The NCI's 20% share of Sloth's loss is attributed to it, so net income attributable to Bear is higher than the consolidated total.
- \$180,000
  > This stops attributing losses to the NCI once its \$30,000 balance reaches zero and charges the other \$20,000 to Bear. Losses are attributed to the NCI even when that drives its balance below zero.
- [o] \$200,000
  > Consolidated net income of \$150,000 plus the NCI's \$50,000 share of Sloth's loss, which is attributed to the NCI.
- \$350,000
  > This charges Bear with only 20% of Sloth's loss. Bear's 80% share (\$200,000) reduces its income, and the NCI bears the other 20%.

Consolidated net income is \$400,000 - \$250,000 = \$150,000. The NCI's share is 20% × \$250,000 = a \$50,000 loss, so net income attributable to Bear is \$150,000 + \$50,000 = \$200,000, which equals Bear's \$400,000 less its 80% share of the loss. The NCI's balance falls to \$30,000 - \$50,000, a \$20,000 deficit reported in equity, because losses are attributed to the NCI even when that makes its balance negative.

```drawing
id: FIG-BAR-01337
# The outside owners' interest goes below zero
text: A running total: January 1, $30,000; 20% of Sloth's loss, minus $50,000; december 31, $20,000. Bear takes only its own 80% of the loss, $200,000.
bridge h=360 $
- (start) January 1 | 30000
- 20% of // Sloth's loss | -50000
- (total) December 31 | -20000
small Bear takes only its own 80% of the loss, $200,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00644">

Bear Co. owns 80% of Sloth Security. For Year 2, Bear's own operations earn net income of \$500,000 and have no other comprehensive income. Sloth reports net income of \$200,000 and other comprehensive income of \$50,000 from unrealized gains on available-for-sale debt securities. There are no intercompany transactions. What amount should Bear report as comprehensive income attributable to Bear Co. for Year 2?

- \$660,000
  > This is net income attributable to Bear. Comprehensive income attributable to Bear also includes its 80% share of Sloth's other comprehensive income.
- [o] \$700,000
  > Bear's own \$500,000 plus 80% of Sloth's \$250,000 of comprehensive income (\$200,000 of net income and \$50,000 of other comprehensive income).
- \$710,000
  > This attributes all of Sloth's other comprehensive income to Bear. Comprehensive income, like net income, is attributed between the parent and the NCI, so the NCI takes 20% of it.
- \$750,000
  > This is consolidated comprehensive income. The NCI's 20% share of Sloth's comprehensive income, \$50,000, is attributed to the NCI.

Consolidated comprehensive income is \$500,000 + \$200,000 + \$50,000 = \$750,000. The NCI's share is 20% of Sloth's \$250,000 of comprehensive income, or \$50,000, so comprehensive income attributable to Bear is \$700,000. Of that, \$660,000 is net income attributable to Bear and \$40,000 is its share of Sloth's other comprehensive income.

```drawing
id: FIG-BAR-01338
# Each owner shares in both kinds of Sloth's income
text: A table. Bear's own income, Bear: $500,000. Sloth's net income, Bear: 160,000; Other owners: $40,000. Sloth's unrealized gains, Bear: 40,000; Other owners: 10,000. Comprehensive income, Bear: $700,000; Other owners: $50,000.
table | Bear | Other owners
- Bear's own income | $500,000 |
- Sloth's net income | 160,000 | $40,000
- Sloth's unrealized gains | 40,000 | 10,000
- (total) Comprehensive income | $700,000 | $50,000
```

</MultipleChoice>

---

## Changes in the Parent's Ownership Interest {/* #changes-in-the-parents-ownership-interest */}

Once a parent controls a subsidiary, it may buy more shares from the noncontrolling owners or sell some of its own. The accounting turns on one question: does the parent still have control afterward?

### Control Is Kept: An Equity Transaction {/* #control-is-kept-an-equity-transaction */}

<Picture name="buy-back" />

If the parent keeps control, the purchase or sale is a transaction between the owners of the consolidated group, not a sale of a business. The parent adjusts the NCI's carrying amount for the change in ownership and records any difference between the price and that adjustment in **additional paid-in capital**. There is **no gain or loss**, and goodwill and the subsidiary's net assets do not change.

For example, Bear Co. owns 80% of Sloth Security. In the consolidated statements, Sloth's net assets (including goodwill) are \$1,000,000, and the NCI's carrying amount is \$200,000. Bear Co. sells 10% of Sloth to outside investors for \$130,000, keeping 70% and control. The NCI grows by 10% × \$1,000,000 = \$100,000, and the \$30,000 excess of the price over that amount goes to APIC:

```journal
Dr. Cash[a] 130,000
Cr. Noncontrolling Interest[e] 100,000
Cr. Additional Paid-In Capital[e] 30,000
```

A purchase of shares from the NCI works the same way in reverse: debit the NCI for the carrying amount of the shares bought, and the difference from the price paid goes to APIC.

<MultipleChoice id="MCQ-BAR-00645">

Polar Co. owns 70% of Kodiak Corp. On March 1, Year 3, Kodiak's net assets, including goodwill, are carried at \$1,500,000 in Polar's consolidated statements, and the noncontrolling interest is carried at \$450,000. On that date, Polar buys half of the noncontrolling shares, 15% of Kodiak, from the outside owners for \$270,000 in cash, raising its stake to 85%. An appraisal values Kodiak as a whole at \$1,900,000. How should Polar report the purchase in its consolidated statements?

- A \$45,000 loss in consolidated net income
  > A purchase of shares from the NCI while the parent keeps control is a transaction between owners, so it produces no gain or loss in net income.
- [o] A \$45,000 decrease in additional paid-in capital
  > The NCI falls by the carrying amount of the shares bought (\$225,000), and the \$45,000 Polar paid above that amount reduces additional paid-in capital.
- A \$45,000 increase in consolidated goodwill
  > Goodwill is measured once, when control is obtained. Buying more shares after that is an equity transaction and does not change goodwill or the subsidiary's net assets.
- A \$15,000 increase in additional paid-in capital
  > This measures the shares bought at 15% of the \$1,900,000 appraisal (\$285,000). The NCI is reduced by its carrying amount, not by fair value, so Polar paid \$45,000 more than the amount removed.

Because Polar controls Kodiak before and after the purchase, the purchase is an equity transaction. Polar reduces the NCI by the carrying amount of the shares it bought, half of \$450,000 (equivalently, 15% × \$1,500,000), or \$225,000, and records the \$45,000 difference from the \$270,000 price in additional paid-in capital. The appraisal is not used.

```journal
Mar 1, Year 3
Dr. Noncontrolling Interest[e] 225,000
Dr. Additional Paid-In Capital[e] 45,000
Cr. Cash[a] 270,000
```

</MultipleChoice>

#### Shares Issued by the Subsidiary {/* #shares-issued-by-the-subsidiary */}

<Picture name="unequal-shares" />

The parent's ownership can also change without the parent buying or selling anything: the subsidiary itself may issue new shares to outside investors. If the parent keeps control, this too is an equity transaction. The subsidiary's net assets grow by the cash it receives, the NCI is adjusted to its new percentage of those net assets, and the difference between the cash and the change in the NCI goes to the parent's additional paid-in capital. No gain or loss is recognized.

Suppose Bear Co. holds 80,000 of Sloth Security's 100,000 shares, Sloth's net assets (including goodwill) are \$1,000,000 in the consolidated statements, and the NCI is \$200,000. Sloth issues 25,000 new shares to outside investors for \$300,000. Bear Co. now owns 80,000 of 125,000 shares, or 64%, of net assets of \$1,300,000. The NCI becomes 36% × \$1,300,000 = \$468,000, an increase of \$268,000, and the other \$32,000 of the cash increases Bear Co.'s APIC. Bear Co.'s share of Sloth rose from \$800,000 to 64% × \$1,300,000 = \$832,000, because the new shares were sold for more than their share of Sloth's carrying amount.

```journal
Dr. Cash[a] 300,000
Cr. Noncontrolling Interest[e] 268,000
Cr. Additional Paid-In Capital[e] 32,000
```

Had Sloth sold the shares for less than their share of its carrying amount, Bear Co.'s APIC would have decreased instead.

<MultipleChoice id="MCQ-BAR-00646">

Polar Co. owns 75,000 of the 100,000 outstanding shares of Kodiak Corp. Kodiak's net assets, including goodwill, are carried at \$2,000,000 in Polar's consolidated statements, and the noncontrolling interest is carried at \$500,000. On April 1, Year 3, Kodiak issues 20,000 new shares to outside investors for \$600,000 in cash. Polar buys none of them and keeps control. What amount should Polar credit to additional paid-in capital because of the issue?

- \$0
  > This credits all \$600,000 to the noncontrolling interest. The NCI is adjusted to its new 37.5% share of Kodiak's net assets, \$475,000 more than before, and the rest of the cash belongs to Polar's equity.
- [o] \$125,000
  > The \$600,000 of cash less the \$475,000 increase in the NCI, which becomes 37.5% of Kodiak's \$2,600,000 of net assets (\$975,000).
- \$350,000
  > This adjusts the NCI to 37.5% of Kodiak's net assets before the issue (\$750,000). The NCI's new share is of the net assets after the issue, which include the \$600,000 of cash.
- \$375,000
  > This is Polar's 62.5% share of the \$600,000 of cash. It ignores that Polar's share of Kodiak's existing \$2,000,000 of net assets fell from 75% to 62.5%, a decrease of \$250,000.

Kodiak's issue of shares to outsiders reduces Polar's stake from 75% to 75,000 / 120,000 = 62.5%, but Polar keeps control, so the issue is an equity transaction with no gain or loss. Kodiak's net assets become \$2,600,000. The NCI is adjusted to 37.5% × \$2,600,000 = \$975,000, an increase of \$475,000, and the other \$125,000 of the cash is credited to Polar's additional paid-in capital. Equivalently, Polar's share of Kodiak rises from \$1,500,000 to 62.5% × \$2,600,000 = \$1,625,000.

```drawing
id: FIG-BAR-01339
# A smaller share of a larger company, and worth more
text: Bars to compare. Kodiak before: $2,000,000: $1,500,000 (Polar's 75%) and $500,000 (others). Kodiak after: $2,600,000: $1,625,000 (Polar's 62.5%) and $975,000 (others). Polar's part grows by $125,000, which goes to paid-in capital.
stack max=2600000 Kodiak before: $2,000,000
- green 1500000 $1,500,000 ;; Polar's 75%
- gray 500000 $500,000 ;; Others
stack max=2600000 Kodiak after: $2,600,000
- green 1625000 $1,625,000 ;; Polar's 62.5%
- gray 975000 $975,000 ;; Others
small Polar's part grows by $125,000, which goes to paid-in capital.
```

</MultipleChoice>

### Control Is Lost: Deconsolidation {/* #control-is-lost-deconsolidation */}

If the parent loses control, it **deconsolidates** the subsidiary: it removes the subsidiary's assets, liabilities (including goodwill), and NCI from the consolidated balance sheet and recognizes a **gain or loss in net income**:

$$
\text{Gain or loss} = (\text{FV of consideration received} + \text{FV of any retained investment} + \text{Carrying amount of NCI}) - \text{Carrying amount of subsidiary's net assets}
$$

<Picture name="control-let-go" />

The retained investment is remeasured to fair value, which becomes its starting carrying amount (for example, under the equity method). Amounts in AOCI that relate to the subsidiary, such as the cumulative translation adjustment of a foreign subsidiary (see [Releasing the Cumulative Translation Adjustment](./foreign-currency-translation.md#releasing-the-cumulative-translation-adjustment)), are reclassified into the gain or loss.

Selling shares is the usual way to lose control, but not the only one. The subsidiary may issue so many new shares that the parent's part falls too low, a contract that gave the parent control may end, or a court or a government may take over the subsidiary, as in a bankruptcy. The accounting is the same: the parent deconsolidates on the day that it loses control, and the gain or loss goes to net income. Until that day, the subsidiary's revenues and expenses stay in the consolidated income statement.

Return to the original facts: Bear Co. owns 80% of Sloth Security, with net assets of \$1,000,000 and an NCI of \$200,000. Bear Co. sells 60% of Sloth for \$900,000 in cash and keeps 20%, which gives it significant influence. The retained 20% has a fair value of \$300,000. The gain is (\$900,000 + \$300,000 + \$200,000) - \$1,000,000 = \$400,000:

```journal
Dr. Cash[a] 900,000
Dr. Investment in Sloth Security[a] 300,000
Dr. Noncontrolling Interest[e] 200,000
Cr. Net Assets of Sloth Security[a] 1,000,000
Cr. Gain on Deconsolidation[g] 400,000
```

The gain has two parts: \$300,000 on the shares sold (\$900,000 - 60% × \$1,000,000) and \$100,000 from remeasuring the retained 20% (\$300,000 - 20% × \$1,000,000). The contrast with the first example is the exam point: selling shares while keeping control never produces a gain or loss in net income, but losing control is treated as a sale, with the gain or loss in net income.

```drawing
id: FIG-BAR-00138
# The gain comes from the part sold and the part kept
text: Bear Co. sells 60% of Sloth Security for $900,000, and that part's carrying amount is $600,000, for a gain of $300,000. It keeps 20%, which is worth $300,000 and has a carrying amount of $200,000, for a gain of $100,000. The whole gain is $400,000.
stack max=900000 The 60% that Bear sells for $900,000
- gray 600000 $600,000 ;; Carrying amount
- green 300000 $300,000 ;; Gain
stack max=900000 The 20% that Bear keeps, worth $300,000
- gray 200000 $200,000 ;; Carrying amount
- green 100000 $100,000 ;; Gain
```

Set side by side, the two kinds of sales differ in every line:

| | Control is kept | Control is lost |
|---|---|---|
| The difference from the carrying amount | Additional paid-in capital | Net income |
| Shares that the parent keeps | No change | Remeasured to fair value |
| Goodwill | No change | Removed with the other net assets |
| NCI | Adjusted at its carrying amount | Removed |
| Related AOCI | Stays in equity; part may move to the NCI | Reclassified into the gain or loss |
| Cash from the sale | Financing activities | Investing activities |

The cash flow line follows the same logic: a trade between owners is financing, like an issue or a repurchase of the company's own shares, while giving up a business is investing, like the sale of any other long-term asset. An appraisal of the subsidiary matters only in the last column, and there only for the shares that the parent keeps.

<MultipleChoice id="MCQ-BAR-00647">

On July 1, Year 3, Polar Co. sells 45% of the shares of Kodiak Corp., its 75%-owned subsidiary, for \$1,170,000 in cash. The 30% it keeps has a fair value of \$780,000 and gives it significant influence but not control. Polar's consolidated statements carry Kodiak's net assets, including goodwill, at \$2,000,000 and the noncontrolling interest at \$500,000. Kodiak has no accumulated other comprehensive income. What amount of gain should Polar report in its Year 3 net income on the transaction?

- \$0
  > This treats the sale as a transaction between owners, recorded in additional paid-in capital. That treatment applies only when the parent keeps control, and Polar's remaining 30% gives it significant influence, not control.
- \$180,000
  > This is only the gain from remeasuring the retained 30% to fair value (\$780,000 - 30% × \$2,000,000). It leaves out the gain on the shares sold.
- \$270,000
  > This is only the gain on the shares sold (\$1,170,000 - 45% × \$2,000,000). On a loss of control, the retained investment is remeasured to fair value, and that gain is part of the result too.
- [o] \$450,000
  > The cash received, the fair value of the retained 30%, and the carrying amount of the NCI total \$2,450,000, which exceeds Kodiak's \$2,000,000 carrying amount by \$450,000.

Selling 45% takes Polar from 75% to 30%, so it loses control and deconsolidates Kodiak. The gain is (\$1,170,000 + \$780,000 + \$500,000) - \$2,000,000 = \$450,000, reported in net income: \$270,000 on the shares sold and \$180,000 from remeasuring the retained interest. The \$780,000 fair value becomes the starting carrying amount of Polar's equity method investment.

```journal
Jul 1, Year 3
Dr. Cash[a] 1,170,000
Dr. Investment in Kodiak Corp.[a] 780,000
Dr. Noncontrolling Interest[e] 500,000
Cr. Net Assets of Kodiak Corp.[a] 2,000,000
Cr. Gain on Deconsolidation[g] 450,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00648">

On September 30, Year 3, Bear Co. sells 80% of the shares of Kodiak SA, its 100%-owned French subsidiary, for \$2,600,000 in cash. The 20% it keeps has a fair value of \$650,000 and gives it significant influence but not control. Bear's consolidated statements carry Kodiak's net assets, including goodwill, at \$3,000,000, and AOCI includes a \$120,000 credit balance of cumulative translation adjustment for Kodiak. What amount of gain should Bear report in its Year 3 net income on the transaction?

- \$130,000
  > This subtracts the cumulative translation adjustment. A credit balance is an accumulated translation gain, so reclassifying it into net income increases the gain.
- \$250,000
  > This leaves the cumulative translation adjustment in AOCI. Amounts in AOCI that relate to the subsidiary are reclassified into the gain or loss when control is lost.
- \$320,000
  > This leaves out the \$50,000 gain from remeasuring the retained 20% to fair value (\$650,000 - 20% × \$3,000,000). On a loss of control, the retained investment is remeasured, and that gain is part of the result.
- [o] \$370,000
  > The cash and the fair value of the retained 20% (\$3,250,000) exceed Kodiak's \$3,000,000 carrying amount by \$250,000, and reclassifying the \$120,000 credit from AOCI adds to the gain.

Bear goes from 100% to 20%, so it loses control and deconsolidates Kodiak. With no noncontrolling interest, the gain before reclassification is (\$2,600,000 + \$650,000) - \$3,000,000 = \$250,000: \$200,000 on the shares sold and \$50,000 from remeasuring the retained interest. The \$120,000 of cumulative translation adjustment relates to Kodiak, so it is reclassified from AOCI into the gain, which becomes \$370,000. The \$650,000 fair value becomes the starting carrying amount of Bear's equity method investment.

```drawing
id: FIG-BAR-01340
# The gain comes from three places
text: A running total: The 80% sold, $200,000; the 20% kept, at fair value, plus $50,000; translation gains out of equity, plus $120,000; gain in net income, $370,000.
bridge h=360 $
- (start) The 80% sold | 200000
- The 20% kept, // at fair value | +50000
- Translation gains // out of equity | +120000
- (total) Gain in // net income | 370000
[phone]
table | Amount
- The 80% sold | $200,000
- The 20% kept, at fair value | 50,000
- Translation gains out of equity | 120,000
- (total) Gain in net income | $370,000
```

</MultipleChoice>

---

## Foreign Subsidiaries {/* #foreign-subsidiaries */}

<Picture name="foreign-branch-globe" />

A foreign subsidiary's statements must be expressed in the parent's reporting currency before they can be consolidated. How depends on the subsidiary's **functional currency**, the currency of the primary economic environment in which it operates: if that is its local currency, the statements are **translated** at current rates and the translation adjustment goes to other comprehensive income, while if it is the parent's currency, or the economy is highly inflationary, they are **remeasured** and the gain or loss goes to net income. Translation comes before the intercompany eliminations, and the noncontrolling interest shares in the translation adjustment. [Foreign Currency Translation](./foreign-currency-translation.md) covers the functional currency indicators, the current rate method, the presentation of the adjustment in comprehensive income, and its release into net income on a sale, and [Foreign Currency Remeasurement and Consolidation](./foreign-currency-remeasurement-and-consolidation.md) covers the temporal method and translation in consolidation.

---

## Summary {/* #summary */}

| Topic | Key rule |
| --- | --- |
| Voting interest model | Consolidate with more than 50% of the voting shares, unless control does not rest with the majority owner |
| VIE model | Evaluated first; the primary beneficiary (power plus significant economic exposure) consolidates |
| Noncontrolling interest | Separate component of equity; income and losses attributed even if NCI goes negative |
| Ownership change, control kept | Equity transaction: adjust the NCI, difference to APIC, no gain or loss |
| Loss of control | Deconsolidate; gain or loss in net income; any retained investment remeasured to fair value |
| Foreign subsidiaries | Translated (adjustment to OCI) or remeasured (gain or loss to net income) into the reporting currency before the eliminations; see [Foreign Currency Translation](./foreign-currency-translation.md) and [Foreign Currency Remeasurement and Consolidation](./foreign-currency-remeasurement-and-consolidation.md) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00649">

Bear Co. owns 70% of the voting shares of Polar Co. and controls it, with no goodwill or fair value adjustments. At December 31, Year 2, Bear's own balance sheet shows total assets of \$5,000,000, including its \$840,000 investment in Polar and a \$100,000 receivable from Polar. Polar's shows total assets of \$2,000,000 and equity of \$1,200,000. What amount should Bear report as total assets in its December 31, Year 2, consolidated balance sheet?

- \$5,460,000
  > This includes only 70% of Polar's assets. Consolidation combines 100% of the subsidiary's assets, and the noncontrolling interest's share appears in equity.
- [o] \$6,060,000
  > Bear's \$5,000,000 plus Polar's \$2,000,000, less the \$840,000 investment, which is eliminated against Polar's equity, and the \$100,000 intercompany receivable.
- \$6,160,000
  > This leaves in the \$100,000 receivable from Polar. Intercompany balances are eliminated in full, because the group cannot owe money to itself.
- \$6,900,000
  > This keeps Bear's investment in Polar alongside Polar's own assets. The investment is eliminated against Polar's equity, or Polar's net assets would be counted twice.

Consolidation combines 100% of Polar's assets with Bear's, even though Bear owns 70%, and eliminates intercompany balances and the parent's investment. Total assets are \$5,000,000 + \$2,000,000 - \$840,000 - \$100,000 = \$6,060,000. The noncontrolling interest's 30% share of Polar's equity, \$360,000, is presented in equity rather than by leaving out part of Polar's assets.

```drawing
id: FIG-BAR-01341
# All of Polar's assets come in, and two of Bear's go out
text: A running total: Bear's assets, $5,000,000; Polar's assets, plus $2,000,000; investment in Polar, minus $840,000; receivable from Polar, minus $100,000; consolidated, $6,060,000.
bridge h=380 min=4000000 $
- (start) Bear's // assets | 5000000
- Polar's // assets | +2000000
- Investment // in Polar | -840000
- Receivable // from Polar | -100000
- (total) Consolidated | 6060000
small The columns start at $4,000,000.
[phone]
table | Amount
- Bear's assets | $5,000,000
- Polar's assets | 2,000,000
- Investment in Polar | (840,000)
- Receivable from Polar | (100,000)
- (total) Consolidated | $6,060,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00650">

Den Storage LLC's equity at risk is sufficient to finance its activities, which its equity holders direct through their votes. Den's governing documents cap the equity holders' return at 6% a year, and all returns above that go by agreement to Polar Co., which holds no equity in Den. Which of the following describes Den?

- [o] A VIE, since its equity holders' returns are capped
  > Equity holders whose return is capped do not have the right to receive the entity's expected residual returns, which is one of the conditions that make an entity a VIE.
- Not a VIE, since its equity at risk is sufficient
  > Sufficient equity at risk avoids only one of the conditions. An entity is also a VIE if its equity holders as a group lack the right to its expected residual returns, as Den's do.
- Not a VIE, since its equity holders direct it by vote
  > Power through votes avoids only one of the conditions. Den's equity holders lack the right to its residual returns, so Den is a VIE anyway.
- A VIE, since Polar holds a variable interest in Den
  > Holding a variable interest in an entity does not make it a VIE. Den is a VIE because its equity holders' returns are capped.

An entity is a VIE if any of the conditions applies: insufficient equity at risk, equity holders who lack power, equity holders who lack the obligation to absorb expected losses or the right to receive expected residual returns, or nonsubstantive voting rights. Den's equity is sufficient and its equity holders have power, but their return is capped at 6%, so they do not receive its expected residual returns. Den is therefore a VIE, and the VIE model, not the voting interest model, decides who consolidates it.

```drawing
id: FIG-BAR-01342
# Above 6%, everything Den earns goes to Polar
text: A line chart of who gets Den's return. The equity holders get all of it up to 6% a year and nothing more after that. Polar gets nothing up to 6% and everything above it.
chart h=420 x=0..11 y=0..8:10 xt="0 No return, 6 6% a year, 11 11% a year"
- line gray 0,0 6,6 11,6 at=7.6,6.9 ;; Equity holders: capped
- line green 0,0 6,0 11,5 at=8.9,1.6 ;; Polar: the rest
small What each gets, by how much Den earns
[phone]
chart h=420 x=0..11 y=0..8:10 xt="0 None, 6 6%, 10.4 11%"
- line gray 0,0 6,6 11,6 at=7,7.2 ;; Equity holders
- line green 0,0 6,0 11,5 at=8,0.8 ;; Polar
small What each gets, by how much Den earns in a year
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00651">

Grizzly Inc. has guaranteed the debt of Den Leasing LLC, a variable interest entity, but it has no say over Den's activities. Another investor directs Den's leasing and financing decisions and holds most of Den's subordinated debt, which makes that investor Den's primary beneficiary. Under the VIE guidance, how should Grizzly report its involvement with Den?

- Consolidate Den, since its guarantee exposes it to losses
  > Exposure to losses is only half of the test. The primary beneficiary must also have the power to direct the activities that most affect Den, and the other investor has that power.
- Consolidate the share of Den's debt it has guaranteed
  > Consolidation is never partial. Only the primary beneficiary consolidates, and it consolidates all of Den's assets and liabilities.
- Apply the equity method, since it has significant influence
  > Nothing in the facts gives Grizzly significant influence; it has no say over Den's activities. A party with a variable interest that is not the primary beneficiary discloses its involvement.
- [o] Disclose its involvement and its maximum exposure to loss
  > A party that holds a variable interest in a VIE but is not its primary beneficiary does not consolidate it; it discloses the nature of its involvement and its maximum exposure to loss.

Only one party can be a VIE's primary beneficiary: the one with both the power to direct the activities that most significantly affect the VIE's economic performance and significant economic exposure. The other investor has both and consolidates all of Den. Grizzly's guarantee is a variable interest that exposes it to losses, but without power Grizzly is not the primary beneficiary, so it does not consolidate Den; it discloses the nature of its involvement with Den and its maximum exposure to loss.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00652">

Bear Co. owns 30% of the units of Kodiak Receivables LLC, a variable interest entity, and is its primary beneficiary because it directs Kodiak's purchasing and collections and guarantees most of its debt. Kodiak's equity holders share its profits in proportion to their units. For Year 2, Bear's own operations earn net income of \$1,000,000, Kodiak reports net income of \$200,000, and there are no intercompany transactions. What amount should Bear report as net income attributable to Bear Co. for Year 2?

- \$1,000,000
  > This leaves out Kodiak's income entirely. Bear consolidates Kodiak, and its 30% share of Kodiak's income is part of the net income attributable to Bear.
- [o] \$1,060,000
  > Consolidated net income of \$1,200,000 less the \$140,000 attributed to the other equity holders' 70% interest.
- \$1,140,000
  > This attributes 70% of Kodiak's income to Bear. Bear holds 30% of the units, and the other 70% belongs to the noncontrolling interest.
- \$1,200,000
  > This is consolidated net income. Consolidating all of Kodiak does not give Bear all of Kodiak's income; the other investors' 70% share is attributed to the noncontrolling interest.

As primary beneficiary, Bear consolidates all of Kodiak's revenues and expenses, so consolidated net income is \$1,000,000 + \$200,000 = \$1,200,000. The other equity holders' 70% interest is a noncontrolling interest, and because Kodiak's profits are shared by units, 70% × \$200,000 = \$140,000 is attributed to it. Net income attributable to Bear is \$1,060,000: its own \$1,000,000 plus its 30% share of Kodiak's income.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00653">

Bear Co. owns 90% of Kodiak Corp. Its consolidated statements carry Kodiak's net assets, including goodwill, at \$1,000,000 and the noncontrolling interest at \$100,000. On January 1, Year 3, Bear sells 20% of Kodiak for \$260,000 and keeps control. On January 1, Year 4, it sells another 40% for \$560,000 and keeps 30%, which has a fair value of \$420,000 and gives it significant influence. Kodiak's carrying amount does not change between the sales, and it has no accumulated other comprehensive income. What total amount should Bear report in net income for Years 3 and 4 from the two sales?

- \$80,000
  > This uses the \$100,000 noncontrolling interest from before the Year 3 sale. That sale raised the NCI to \$300,000, which is the carrying amount removed when control is lost.
- \$160,000
  > This is only the gain on the shares sold in Year 4 (\$560,000 - 40% × \$1,000,000). On a loss of control, the retained 30% is also remeasured to fair value, adding \$120,000.
- [o] \$280,000
  > The Year 3 sale keeps control, so it affects only equity. The Year 4 sale loses control: \$560,000 + \$420,000 + \$300,000 - \$1,000,000 = \$280,000.
- \$340,000
  > This also puts the \$60,000 from the Year 3 sale in net income. A sale that leaves the parent in control is an equity transaction, recorded in additional paid-in capital.

In Year 3, Bear keeps control, so the sale is an equity transaction: the NCI rises by 20% × \$1,000,000 = \$200,000, to \$300,000, and the other \$60,000 goes to additional paid-in capital, with nothing in net income. In Year 4, Bear loses control and deconsolidates Kodiak, recognizing a gain of (\$560,000 + \$420,000 + \$300,000) - \$1,000,000 = \$280,000 in net income: \$160,000 on the shares sold and \$120,000 from remeasuring the retained 30%.

```drawing
id: FIG-BAR-01343
# Only the sale that gives up control reaches net income
text: A timeline. January 1, Year 3: $60,000 to paid-in capital. January 1, Year 4: $280,000 gain. A period: Bear owns 90%. A period: 70%: still in control. A period: 30%: control is lost.
timeline 0..3
- 1 w=420 January 1, Year 3 ;; $60,000 to paid-in capital
- 2 w=420 January 1, Year 4 ;; __$280,000 gain__
- span gray 0..1 Bear owns 90%
- span gray 1..2 70%: still in control
- span green 2..3 30%: control is lost
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00654">

Polar Co. owns 80% of Kodiak SA, a French subsidiary whose functional currency is the euro. For Year 2, translating Kodiak's financial statements into U.S. dollars produces a translation adjustment of \$50,000, a gain. Kodiak's net income in dollars is \$300,000, and Polar has no other comprehensive income of its own. What amount of other comprehensive income should be attributed to Polar Co. in its Year 2 consolidated statement of comprehensive income?

- \$0
  > This treats the adjustment as a remeasurement gain in net income. Kodiak's functional currency is its local currency, so its statements are translated, and the adjustment goes to other comprehensive income.
- \$10,000
  > This is the noncontrolling interest's 20% share. Polar's share is the other 80%.
- [o] \$40,000
  > Polar's 80% share of the \$50,000 translation adjustment, which is reported in other comprehensive income and shared with the noncontrolling interest.
- \$50,000
  > This attributes the whole adjustment to Polar. The noncontrolling interest shares in the translation adjustment, so 20% of it is attributed to the NCI.

Because Kodiak's functional currency is the euro, its local currency, its statements are translated at current rates and the translation adjustment goes to other comprehensive income. Comprehensive income is attributed between the parent and the noncontrolling interest, and the NCI shares in the translation adjustment: \$10,000 (20%) to the NCI and \$40,000 (80%) to Polar. Kodiak's \$300,000 of net income does not affect the answer.

</MultipleChoice>
