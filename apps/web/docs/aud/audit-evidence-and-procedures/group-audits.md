---
uid: aud-group-audits
description: "Group audits: scoping by risk, component performance materiality, component auditors, and making reference. Free AUD chapter with practice questions."
---

# Group Audits

<Picture name="office" />

A **group audit** is an audit of financial statements that include the financial information of more than one **component**, such as subsidiaries, divisions, or branches. The **group engagement partner** is responsible for the group audit and for the auditor's report on the group financial statements.

Under AICPA auditing standards (updated by **SAS 149** for 2027 exams), group audits take a risk-based approach and put component auditors on the engagement team rather than treating them as outsiders.

This chapter covers the key ideas in group audits, how a group audit is planned, the two ways to work with another auditor, how the work is carried out, and what to do when a component auditor falls short. It ends with the PCAOB's rules for issuers beside the AICPA's for nonissuers. [Using the Work of Others](./using-the-work-of-others.md) covers internal auditors, specialists, and IT auditors.

---

## Key Ideas in Group Audits {/* #key-ideas-in-sas-149 */}

- **Risk-based scoping.** The group auditor decides what work to perform, and where, based on the assessed risks of material misstatement of the group financial statements rather than dividing entities into rigid "significant" and "non-significant" buckets.
- **Component auditors are on the engagement team.** A component auditor performs audit work on a component for the group audit and is subject to the group engagement partner's **direction, supervision, and review**, like any other team member.
- **Aggregation risk and component performance materiality.** Misstatements that are small in each component can add up to a material amount for the group. To address that **aggregation risk**, component performance materiality is set **lower than group performance materiality**.
- **Two-way communication.** The group auditor tells component auditors what work is required and shares what matters to it, and component auditors report back what they find, throughout the audit.

**Example:** Throughout this chapter, we follow **Moon Bear Chocolate Inc.**, a nonissuer with group materiality of \$800,000 and group performance materiality of \$600,000. Suppose three of its operating units (its factory, its retail shops, and its Ecuador subsidiary) each overstate income by \$300,000. None of the three misstatements is material to the group on its own, yet together they come to \$900,000, which is material. Setting component performance materiality below \$600,000 for each tested component ensures the work is planned closely enough to catch misstatements before they add up across the group.

```drawing
id: FIG-AUD-00217
# Three small misstatements add up to a material one
text: A bar in three equal parts, for a $300,000 misstatement at each of three units of Moon Bear Chocolate: the factory, the 40 shops, and Moon Bear Ecuador. Each part alone is far below group materiality of $800,000. Together they reach $900,000, past it. That is the aggregation risk that component performance materiality addresses.
slide: aud/8.11/small
stack max=1000000 Total: $900,000 | phone: stack max=1150000 Total: $900,000
- gray 300000 $300,000 ;; The factory
- gray 300000 $300,000 ;; The 40 shops
- green 300000 $300,000 ;; Moon Bear Ecuador
- (mark) 800000 $800,000 is material
```

<MultipleChoice id="MCQ-AUD-00591">

In the group audit of Cub Entertainment, a nonissuer, group materiality is \$900,000 and group performance materiality is \$675,000. In a stand-alone audit of Cub's largest subsidiary, materiality would be \$750,000. Which amount could the group auditor set as component performance materiality for the subsidiary?

- [o] \$400,000
  > This is below group performance materiality, which AICPA auditing standards require so that misstatements across components do not add up to a material amount for the group.
- \$675,000
  > This equals group performance materiality. Component performance materiality must be lower than group performance materiality, not equal to it, to address aggregation risk.
- \$750,000
  > This is materiality for a stand-alone audit of the subsidiary. For the group audit, the group auditor sets component performance materiality with the group in mind, below group performance materiality.
- \$900,000
  > This is group materiality for the financial statements as a whole. Using it for one component would leave no room for misstatements elsewhere in the group.

Misstatements that are small in each component can add up to a material amount for the group. To address that aggregation risk, AICPA auditing standards require the group auditor to set component performance materiality lower than group performance materiality, here below \$675,000. Of the choices, only \$400,000 qualifies. The subsidiary's own pretax income would drive materiality in a separate audit of the subsidiary, but not in the group audit.

```drawing
id: FIG-AUD-00937
# The amount for one component must be below the group's
text: Two amounts for the group: materiality of $900,000 and performance materiality of $675,000. Component performance materiality has to be lower than $675,000, and $400,000 is.
stack max=900000 For the group: performance materiality
- gray 675000 $675,000
stack max=900000 For the subsidiary
- green 400000 $400,000 ;; __Lower, as it must be__
```

</MultipleChoice>

## Planning a Group Audit {/* #planning-a-group-audit */}

<Picture name="chocolate-shop" />

Here is the full picture of **Moon Bear Chocolate Inc.** for the year ended December 31, Year 1. Moon Bear makes chocolate at a factory in Ohio and sells some of it in 40 shops of its own. In May of Year 1, it bought a company in Ecuador that buys cocoa beans from farmers, stores them, and exports them. One office in Ohio, the service center, pays the suppliers and the employees of the whole group. Moon Bear also owns 30% of Acorn Cartons, which makes its boxes and has an auditor of its own. Honeycomb & Hollow LLP is the group auditor.

### What Counts as a Component {/* #what-counts-as-a-component */}

**Group financial statements** include the financial information of more than one entity or business unit through a **consolidation process**. That covers the consolidation of subsidiaries, the equity method, combined statements of entities under common control or common management, and the adding up of branches or divisions that keep their own records. A group audit does not need a second audit firm, either: a firm that audits a parent and its only subsidiary by itself still follows AICPA group audit standards.

<Picture name="pay-window" />

A **component** is an entity, a business unit, a function, a business activity, or some combination of them, that the **group auditor determines** for the purpose of planning and performing the audit. The list is the auditor's decision, and it need not match the client's organization chart:

- **Several entities can be one component.** Three subsidiaries in the same line of business and the same place, with the same managers and a common system of internal control, may be planned and tested as one.
- **A function can be a component.** A shared service center that keeps the payables or the payroll for the whole group is one example, even though it sells nothing.
- **An investment under the equity method is part of the group.** The investee is not controlled, but its results come into the statements through the consolidation process.

However the group auditor draws the lines, it identifies and assesses risks for **every** entity and business unit in the statements, including those where it will do no work.

| Moon Bear's Component | What It Does | Share of Group Revenue |
|---|---|---:|
| **The factory** | Makes chocolate and sells it to supermarkets | 70% |
| **The 40 shops**, as one component | Sell chocolate, with one sales system and one manager | 25% |
| **Moon Bear Ecuador** | Buys, stores, and exports cocoa beans | 5% |
| **The service center** | Pays suppliers and employees for the whole group | None |
| **30% of Acorn Cartons** | Makes boxes; accounted for by the equity method | None |

<MultipleChoice id="MCQ-AUD-02054">

In planning the group audit of Bear Co., a nonissuer, the group auditor treats Bear's shared payroll center as a component. The center is not a legal entity and earns no revenue. Which of the following best supports the decision?

- [o] A component may be a function that the group auditor identifies
  > The group auditor determines the components for planning and performing the audit, and one can be an entity, a business unit, a function, or a business activity.
- Bear's organization chart shows the center as a separate department
  > The components are the group auditor's decision. They may follow the client's organization chart, but they need not, and the chart does not decide.
- The center's costs are higher than group performance materiality
  > No amount makes something a component. Size matters later, as one factor in deciding where to work.
- Every department with its own manager must be treated as a component
  > No such rule exists. The group auditor may combine several units into one component, even when each has a manager.

Under AICPA auditing standards, a component is an entity, a business unit, a function, a business activity, or some combination of them, that the group auditor determines for the purpose of planning and performing the group audit. It need not be a legal entity, bring in revenue, or match a box on the client's organization chart. A payroll center that serves the whole group is a sensible choice, because an error there would run through every company that it pays for, and the work on it can be done in one place.

```drawing
id: FIG-AUD-00938
# One error in the payroll center reaches every company
text: Payroll center: No revenue, not a legal entity: Company; Company; Company.
tree
- __Payroll center__ ;; No revenue, not a legal entity
  - Company
  - Company
  - Company
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02055">

Honeycomb & Hollow LLP audits the consolidated financial statements of Polar Inc., a nonissuer, and its only subsidiary. The two companies keep separate records, and no other audit firm takes part. Which of the following statements about the engagement is correct?

- It is not a group audit, because no other audit firm takes part
  > A group audit does not need a second firm. What counts is that the statements combine the information of more than one entity.
- It is not a group audit, because Polar has only one subsidiary
  > A parent and one subsidiary are two entities, and that is enough for group financial statements.
- [o] It is a group audit, because the statements combine two entities
  > Consolidated statements include the financial information of more than one entity through a consolidation process, so they are group financial statements.
- It is a group audit only if the subsidiary also gets its own report
  > A separate report on the subsidiary is not part of the definition. The group audit covers the consolidated statements.

Group financial statements include the financial information of more than one entity or business unit through a consolidation process, and an audit of them is a group audit. The number of audit firms has nothing to do with it. Honeycomb audits both companies itself and still follows AICPA group audit standards: it assesses risks for both entities, plans the work by those risks, and tests the consolidation. What it does not need here are the rules on component auditors from other firms and referred-to auditors.

```drawing
id: FIG-AUD-00939
# Count the companies, not the audit firms
text: Consolidated statements: Two entities: a group audit: Polar: Audited by Honeycomb; Its subsidiary: Audited by Honeycomb.
tree
- Consolidated statements ;; __Two entities: a group audit__
  - Polar ;; Audited by Honeycomb
  - Its subsidiary ;; Audited by Honeycomb
```

</MultipleChoice>

### Accepting the Group Audit {/* #accepting-the-group-audit */}

Before accepting or continuing a group audit, the group engagement partner determines whether the group auditor can reasonably expect to obtain **sufficient appropriate audit evidence** for an opinion on the whole group. That can be harder to conclude when referred-to auditors will audit a large part of the group.

<Picture name="locked-files" />

In the terms of the engagement, group management agrees to give the engagement team three things: access to all the information it knows of that is relevant to the group financial statements, any further information the team asks for, and **unrestricted access to people within the group** whom the team needs to question.

What happens when access is blocked depends on who blocks it:

| Who Restricts Access | What the Partner Does |
|---|---|
| **Group management**, and the limit would lead to a disclaimer of opinion | Does not accept a new engagement, or withdraws from a continuing one where the law allows it. If the law requires the entity to have an audit, performs what it can and disclaims an opinion |
| **Something outside management's control**, such as a foreign privacy law or an investee that the group does not control | Considers the effect on the audit, and looks for another way to get the evidence |

There often is another way. The group auditor can ask group management to use its rights under a joint venture agreement, talk to the group's own representative on an investee's board, or use the investee's published financial statements. If a foreign law keeps a component auditor's working papers in their own country, the group auditor can go there and read them, read them remotely where the law allows it, or have the component auditor write a memorandum on the work and then discuss it. If none of this gives enough evidence, there is a scope limitation, with a qualified opinion or a disclaimer.

<MultipleChoice id="MCQ-AUD-02056">

Before accepting the group audit of Grizzly Inc., a nonissuer, Honeycomb & Hollow LLP learns that management will not allow access to Grizzly's largest subsidiary. The limit would lead to a disclaimer of opinion. No law requires Grizzly to have an audit. What should Honeycomb do?

- Accept the audit, and disclaim an opinion on the group statements
  > That is the response when the law requires the entity to have an audit. Here, no law does.
- Accept the audit, and qualify the opinion for the subsidiary
  > A qualified opinion does not fit a limit that would lead to a disclaimer, and management imposed this one before the audit began.
- Accept the audit, and describe the limit in an other-matter paragraph
  > An other-matter paragraph cannot replace missing evidence. Without access to the largest subsidiary, there is no basis for an opinion on the group.
- [o] Decline the audit, because management itself restricts the access
  > When group management imposes a limit that would lead to a disclaimer, the group engagement partner does not accept a new engagement.

What the group engagement partner does about blocked access depends on who blocks it. When group management does, and the limit would lead to a disclaimer of opinion, the partner does not accept a new engagement, or withdraws from a continuing one where the law allows it. If the law requires the entity to have an audit, the auditor performs what it can and disclaims an opinion. When the cause is outside management's control, such as a foreign privacy law, the auditor looks for another way to get the evidence.

```drawing
id: FIG-AUD-00940
# It depends on who blocks the way
text: Questions in order. Does management restrict the access? If no: Look for another way. Would it lead to a disclaimer? If no: May accept the audit. Does the law require an audit? If yes: Do what you can, and disclaim. At the end: Decline the audit.
fork
- Does management restrict the access? | No > Look for another way
- Would it lead to a disclaimer? | No > May accept the audit
- Does the law require an audit? | Yes > Do what you can, and disclaim
- (end) Decline the audit
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02057">

In the group audit of Panda Industries, a nonissuer, a foreign law keeps a component auditor from sending its working papers out of the country. Panda's management has restricted nothing. Which of the following should the group engagement partner do first?

- Withdraw from the audit, because access to the evidence is restricted
  > Withdrawal is for a limit that group management imposes and that would lead to a disclaimer. The law, not Panda, is the cause here.
- [o] Look for another way to review the work, such as a visit to the firm
  > The group auditor may be able to read the papers in that country, or read them remotely where the law allows it.
- Disclaim an opinion, because the working papers cannot be obtained
  > A scope limitation comes only when no other way gives enough evidence. The partner has not looked for one yet.
- Accept the firm's conclusions, because the law prevents any review
  > The law keeps the papers in the country. It does not prevent every review, and the group auditor stays responsible for the work.

A restriction outside management's control is a problem to work around before it is a reason to modify the opinion. If a law keeps the working papers in the component auditor's country, the group auditor can go there and read them, read them remotely where the law allows it, or have the component auditor write a memorandum on the work and then discuss it. Only if none of this gives sufficient appropriate evidence is there a scope limitation, which leads to a qualified opinion or a disclaimer.

```drawing
id: FIG-AUD-00941
# The papers cannot leave, but the auditor can travel
text: Questions in order. Can the auditor read them there, or remotely? If yes: Review them. Can the firm write a memo and discuss it? If yes: Use the memo. At the end: Scope limitation.
stairs
- Can the auditor read them there, or remotely? | Yes > __Review them__
- Can the firm write a memo and discuss it? | Yes > Use the memo
- (end) Scope limitation
```

</MultipleChoice>

### Scoping by Risk {/* #scoping-by-risk */}

<Picture name="audit" />

**Scoping** decides which components get audit work, and what kind. Under AICPA auditing standards, it starts from the risks of material misstatement of the group financial statements. Size still matters, since a large balance can hold a large misstatement, but it is one factor among several. The group auditor considers:

- **Events and conditions at the component:** whether it is newly formed or acquired, has changed significantly, has significant transactions with related parties or unusual transactions, or shows abnormal fluctuations in the group auditor's analytical procedures
- **Size and nature:** how the group's significant classes of transactions, account balances, and disclosures are spread over the components
- **Coverage:** whether the planned work will give enough evidence on every significant class, balance, and disclosure of the group
- **History:** misstatements and control deficiencies found at the component in earlier audits
- **Common controls and shared activities:** whether the same controls run across components, and whether work can be done in one place for all of them

For Moon Bear, the risks lead Honeycomb & Hollow to a plan that the sizes alone would not:

| Component | Share of Revenue | What Could Go Wrong | The Work |
|---|---:|---|---|
| **The factory** | 70% | Sales recorded too early, chocolate that cannot be sold, and most of the group's other balances | All of its financial information, by the group auditor |
| **The 40 shops** | 25% | Little at any one shop: small sales, one system, no changes | Sales tested centrally, as one population, by the group auditor |
| **Moon Bear Ecuador** | 5% | Bought in May; \$2,700,000 of cocoa beans in a warehouse; no one on the group team has seen it | Inventory, by a component auditor in Ecuador |
| **The service center** | None | An error in payables or payroll there would run through the whole group | Payables and payroll, by the group auditor |
| **30% of Acorn Cartons** | None | The investment and the share of its income could be wrong | Its audited statements (see [An Investee With Its Own Auditor](#an-investee-with-its-own-auditor)) |

The shops bring in five times the revenue of Moon Bear Ecuador and get less attention, because their risks are low and alike. Ecuador gets a firm of its own, because the business is new, its inventory is large for the group, and existence is a real question.

<RealExample logos="unilever" title="584 components, and audit work at 42 of them">

<Picture name="soap-jar" />

[KPMG's report on Unilever for 2025](https://www.unilever.com/files/unilever-annual-report-and-accounts-2025.pdf), dated March 4, 2026, prints its scoping. KPMG divided the maker of Dove soap and Hellmann's mayonnaise into 584 components and did audit work at 42: 2 because of their size, 10 because of a particular risk, such as customer rebates or indirect tax in Brazil, and 30 more because of other risks. Component auditors worked on all 42. Materiality for the group was 500 million euros, and each component got a lower amount, from 5 million to 340 million euros. The group auditor visited component teams in countries such as India, the United States, and China and inspected their work papers. The audit followed the international standards used in the United Kingdom, not the AICPA's, though the international group audit standard takes the same risk-based approach as U.S. standards.

```drawing
id: FIG-AUD-00218
# Unilever's 584 components, and the 42 that got audit work
text: 584 small squares, one for each component in KPMG's 2025 audit of Unilever, with 42 of them in green for the components where it did audit work. Of the 42, 2 were chosen for their size, 10 for a particular risk, and 30 for other risks.
slide: aud/8.12/hook
svg h=320
<many name="square" count="584" across="73" x="0" y="0" size="17" step="21.4" green="42" />
<text x="0" y="240" font-weight="500">42 of 584 got audit work</text>
<text class="ax" x="0" y="294">2 for their size, 10 for a particular risk, and 30 for other risks</text>
[phone]
svg w=760 h=640
<many name="square" count="584" across="32" x="0" y="0" size="19" step="24" green="42" />
<text x="0" y="516" font-weight="500">42 of 584 got audit work</text>
<text class="ax" x="0" y="566">2 for their size, 10 for a particular risk,</text>
<text class="ax" x="0" y="610">and 30 for other risks</text>
```

</RealExample>

Many small components can add up to a material amount, so the group auditor does not forget the ones that get no work of their own. It may test them centrally, perform substantive analytical procedures on their combined numbers, or visit a few, changing which ones from year to year. That **element of unpredictability** helps with the risk of fraud.

<MultipleChoice id="MCQ-AUD-02058">

Honeycomb & Hollow LLP is scoping the group audit of Cub Entertainment, a nonissuer. Which of the following facts about a component that earns 4% of group revenue would most likely lead Honeycomb to plan audit work on that component alone?

- [o] It was acquired during the year and has unusual transactions
  > A new acquisition and unusual transactions raise the risk of material misstatement, and risk decides where the group auditor works.
- It shares its system and its controls with the other components
  > Common controls and a common system point toward testing several components together, in one place, not toward work on this one alone.
- It had no misstatements or control deficiencies in earlier audits
  > A clean history points to a lower risk, and so to less work.
- It reported results in line with the group auditor's expectations
  > Results that match the group auditor's analytical procedures raise no question. Abnormal fluctuations would.

Under AICPA auditing standards, scoping starts from the risks of material misstatement of the group financial statements. Size is one factor among several. Others are events and conditions at the component, such as a recent acquisition, significant changes, transactions with related parties, or unusual transactions; the spread of the group's balances over the components; misstatements and deficiencies found earlier; and controls that several components share. A component with 4% of revenue can need more attention than one with 40%, if something there could go materially wrong.

```drawing
id: FIG-AUD-00942
# Small, but something there could go wrong
text: One bar for group revenue. The component earns 4% of it, and the rest of the group 96%. It still gets work of its own, because it was acquired this year and has unusual transactions.
stack max=100 Group revenue
- gray 96 96%
- green 4 4%
small The 4%: __new, with unusual transactions__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02059">

Kodiak Partners, a nonissuer, owns 90 small stores. None poses much risk by itself, but together they earn 30% of group revenue. Which of the following is the best approach to the stores in the group audit?

- Leave them out, because no single store can be material to the group
  > Many small components can add up to a material amount. At 30% of revenue, the stores together cannot be ignored.
- Perform a full audit of each store, because together they are material
  > No rule calls for a full audit of every component. Low and similar risks can be covered with far less work.
- [o] Analyze their combined results, and visit a few that change each year
  > Analytical procedures on the total address the stores as a group, and changing the visits keeps the work unpredictable.
- Visit the same ten stores every year, so that results can be compared
  > A fixed list lets the other 80 stores know that no one will come. Unpredictable choices respond better to the risk of fraud.

The group auditor does not forget the components that get no work of their own, because many small misstatements can add up. It may test them centrally, perform substantive analytical procedures on their combined numbers, or visit a few. Changing which ones it visits from year to year adds an element of unpredictability, which helps with the risk of fraud: a manager who cannot tell whether the auditor will come has less room to hide something.

```drawing
id: FIG-AUD-00943
# No store can tell whether the auditor will come
text: The 90 stores as small squares, once for each of three years. In each year, a few different stores are green: those that the auditor visits.
svg h=246
<text x="0" y="36">Year 1</text><rect x="0" y="60" width="23" height="23" fill="var(--line)" /><rect x="30" y="60" width="23" height="23" fill="var(--line)" /><rect x="60" y="60" width="23" height="23" fill="var(--line)" /><rect x="90" y="60" width="23" height="23" fill="var(--line)" /><rect x="120" y="60" width="23" height="23" fill="var(--line)" /><rect x="150" y="60" width="23" height="23" fill="var(--line)" /><rect x="180" y="60" width="23" height="23" fill="var(--line)" /><rect x="210" y="60" width="23" height="23" fill="var(--green)" /><rect x="240" y="60" width="23" height="23" fill="var(--line)" /><rect x="270" y="60" width="23" height="23" fill="var(--line)" /><rect x="300" y="60" width="23" height="23" fill="var(--line)" /><rect x="330" y="60" width="23" height="23" fill="var(--line)" /><rect x="360" y="60" width="23" height="23" fill="var(--line)" /><rect x="390" y="60" width="23" height="23" fill="var(--line)" /><rect x="420" y="60" width="23" height="23" fill="var(--line)" /><rect x="0" y="90" width="23" height="23" fill="var(--line)" /><rect x="30" y="90" width="23" height="23" fill="var(--line)" /><rect x="60" y="90" width="23" height="23" fill="var(--line)" /><rect x="90" y="90" width="23" height="23" fill="var(--line)" /><rect x="120" y="90" width="23" height="23" fill="var(--line)" /><rect x="150" y="90" width="23" height="23" fill="var(--line)" /><rect x="180" y="90" width="23" height="23" fill="var(--line)" /><rect x="210" y="90" width="23" height="23" fill="var(--line)" /><rect x="240" y="90" width="23" height="23" fill="var(--line)" /><rect x="270" y="90" width="23" height="23" fill="var(--line)" /><rect x="300" y="90" width="23" height="23" fill="var(--line)" /><rect x="330" y="90" width="23" height="23" fill="var(--line)" /><rect x="360" y="90" width="23" height="23" fill="var(--line)" /><rect x="390" y="90" width="23" height="23" fill="var(--line)" /><rect x="420" y="90" width="23" height="23" fill="var(--line)" /><rect x="0" y="120" width="23" height="23" fill="var(--line)" /><rect x="30" y="120" width="23" height="23" fill="var(--line)" /><rect x="60" y="120" width="23" height="23" fill="var(--line)" /><rect x="90" y="120" width="23" height="23" fill="var(--green)" /><rect x="120" y="120" width="23" height="23" fill="var(--line)" /><rect x="150" y="120" width="23" height="23" fill="var(--line)" /><rect x="180" y="120" width="23" height="23" fill="var(--line)" /><rect x="210" y="120" width="23" height="23" fill="var(--line)" /><rect x="240" y="120" width="23" height="23" fill="var(--line)" /><rect x="270" y="120" width="23" height="23" fill="var(--line)" /><rect x="300" y="120" width="23" height="23" fill="var(--line)" /><rect x="330" y="120" width="23" height="23" fill="var(--line)" /><rect x="360" y="120" width="23" height="23" fill="var(--line)" /><rect x="390" y="120" width="23" height="23" fill="var(--line)" /><rect x="420" y="120" width="23" height="23" fill="var(--line)" /><rect x="0" y="150" width="23" height="23" fill="var(--line)" /><rect x="30" y="150" width="23" height="23" fill="var(--line)" /><rect x="60" y="150" width="23" height="23" fill="var(--line)" /><rect x="90" y="150" width="23" height="23" fill="var(--line)" /><rect x="120" y="150" width="23" height="23" fill="var(--line)" /><rect x="150" y="150" width="23" height="23" fill="var(--line)" /><rect x="180" y="150" width="23" height="23" fill="var(--line)" /><rect x="210" y="150" width="23" height="23" fill="var(--green)" /><rect x="240" y="150" width="23" height="23" fill="var(--line)" /><rect x="270" y="150" width="23" height="23" fill="var(--line)" /><rect x="300" y="150" width="23" height="23" fill="var(--line)" /><rect x="330" y="150" width="23" height="23" fill="var(--line)" /><rect x="360" y="150" width="23" height="23" fill="var(--line)" /><rect x="390" y="150" width="23" height="23" fill="var(--line)" /><rect x="420" y="150" width="23" height="23" fill="var(--line)" /><rect x="0" y="180" width="23" height="23" fill="var(--line)" /><rect x="30" y="180" width="23" height="23" fill="var(--line)" /><rect x="60" y="180" width="23" height="23" fill="var(--line)" /><rect x="90" y="180" width="23" height="23" fill="var(--line)" /><rect x="120" y="180" width="23" height="23" fill="var(--line)" /><rect x="150" y="180" width="23" height="23" fill="var(--line)" /><rect x="180" y="180" width="23" height="23" fill="var(--line)" /><rect x="210" y="180" width="23" height="23" fill="var(--line)" /><rect x="240" y="180" width="23" height="23" fill="var(--line)" /><rect x="270" y="180" width="23" height="23" fill="var(--line)" /><rect x="300" y="180" width="23" height="23" fill="var(--line)" /><rect x="330" y="180" width="23" height="23" fill="var(--line)" /><rect x="360" y="180" width="23" height="23" fill="var(--line)" /><rect x="390" y="180" width="23" height="23" fill="var(--line)" /><rect x="420" y="180" width="23" height="23" fill="var(--line)" /><rect x="0" y="210" width="23" height="23" fill="var(--line)" /><rect x="30" y="210" width="23" height="23" fill="var(--line)" /><rect x="60" y="210" width="23" height="23" fill="var(--line)" /><rect x="90" y="210" width="23" height="23" fill="var(--line)" /><rect x="120" y="210" width="23" height="23" fill="var(--line)" /><rect x="150" y="210" width="23" height="23" fill="var(--green)" /><rect x="180" y="210" width="23" height="23" fill="var(--line)" /><rect x="210" y="210" width="23" height="23" fill="var(--line)" /><rect x="240" y="210" width="23" height="23" fill="var(--line)" /><rect x="270" y="210" width="23" height="23" fill="var(--line)" /><rect x="300" y="210" width="23" height="23" fill="var(--line)" /><rect x="330" y="210" width="23" height="23" fill="var(--line)" /><rect x="360" y="210" width="23" height="23" fill="var(--line)" /><rect x="390" y="210" width="23" height="23" fill="var(--line)" /><rect x="420" y="210" width="23" height="23" fill="var(--line)" /><text x="600" y="36">Year 2</text><rect x="600" y="60" width="23" height="23" fill="var(--line)" /><rect x="630" y="60" width="23" height="23" fill="var(--line)" /><rect x="660" y="60" width="23" height="23" fill="var(--line)" /><rect x="690" y="60" width="23" height="23" fill="var(--line)" /><rect x="720" y="60" width="23" height="23" fill="var(--line)" /><rect x="750" y="60" width="23" height="23" fill="var(--line)" /><rect x="780" y="60" width="23" height="23" fill="var(--line)" /><rect x="810" y="60" width="23" height="23" fill="var(--line)" /><rect x="840" y="60" width="23" height="23" fill="var(--line)" /><rect x="870" y="60" width="23" height="23" fill="var(--line)" /><rect x="900" y="60" width="23" height="23" fill="var(--line)" /><rect x="930" y="60" width="23" height="23" fill="var(--line)" /><rect x="960" y="60" width="23" height="23" fill="var(--line)" /><rect x="990" y="60" width="23" height="23" fill="var(--line)" /><rect x="1020" y="60" width="23" height="23" fill="var(--green)" /><rect x="600" y="90" width="23" height="23" fill="var(--line)" /><rect x="630" y="90" width="23" height="23" fill="var(--line)" /><rect x="660" y="90" width="23" height="23" fill="var(--line)" /><rect x="690" y="90" width="23" height="23" fill="var(--line)" /><rect x="720" y="90" width="23" height="23" fill="var(--line)" /><rect x="750" y="90" width="23" height="23" fill="var(--line)" /><rect x="780" y="90" width="23" height="23" fill="var(--line)" /><rect x="810" y="90" width="23" height="23" fill="var(--line)" /><rect x="840" y="90" width="23" height="23" fill="var(--line)" /><rect x="870" y="90" width="23" height="23" fill="var(--line)" /><rect x="900" y="90" width="23" height="23" fill="var(--line)" /><rect x="930" y="90" width="23" height="23" fill="var(--green)" /><rect x="960" y="90" width="23" height="23" fill="var(--line)" /><rect x="990" y="90" width="23" height="23" fill="var(--line)" /><rect x="1020" y="90" width="23" height="23" fill="var(--line)" /><rect x="600" y="120" width="23" height="23" fill="var(--line)" /><rect x="630" y="120" width="23" height="23" fill="var(--line)" /><rect x="660" y="120" width="23" height="23" fill="var(--line)" /><rect x="690" y="120" width="23" height="23" fill="var(--line)" /><rect x="720" y="120" width="23" height="23" fill="var(--line)" /><rect x="750" y="120" width="23" height="23" fill="var(--line)" /><rect x="780" y="120" width="23" height="23" fill="var(--line)" /><rect x="810" y="120" width="23" height="23" fill="var(--line)" /><rect x="840" y="120" width="23" height="23" fill="var(--line)" /><rect x="870" y="120" width="23" height="23" fill="var(--line)" /><rect x="900" y="120" width="23" height="23" fill="var(--line)" /><rect x="930" y="120" width="23" height="23" fill="var(--line)" /><rect x="960" y="120" width="23" height="23" fill="var(--line)" /><rect x="990" y="120" width="23" height="23" fill="var(--line)" /><rect x="1020" y="120" width="23" height="23" fill="var(--line)" /><rect x="600" y="150" width="23" height="23" fill="var(--line)" /><rect x="630" y="150" width="23" height="23" fill="var(--line)" /><rect x="660" y="150" width="23" height="23" fill="var(--line)" /><rect x="690" y="150" width="23" height="23" fill="var(--line)" /><rect x="720" y="150" width="23" height="23" fill="var(--line)" /><rect x="750" y="150" width="23" height="23" fill="var(--line)" /><rect x="780" y="150" width="23" height="23" fill="var(--line)" /><rect x="810" y="150" width="23" height="23" fill="var(--line)" /><rect x="840" y="150" width="23" height="23" fill="var(--line)" /><rect x="870" y="150" width="23" height="23" fill="var(--line)" /><rect x="900" y="150" width="23" height="23" fill="var(--line)" /><rect x="930" y="150" width="23" height="23" fill="var(--line)" /><rect x="960" y="150" width="23" height="23" fill="var(--line)" /><rect x="990" y="150" width="23" height="23" fill="var(--line)" /><rect x="1020" y="150" width="23" height="23" fill="var(--line)" /><rect x="600" y="180" width="23" height="23" fill="var(--line)" /><rect x="630" y="180" width="23" height="23" fill="var(--green)" /><rect x="660" y="180" width="23" height="23" fill="var(--line)" /><rect x="690" y="180" width="23" height="23" fill="var(--line)" /><rect x="720" y="180" width="23" height="23" fill="var(--line)" /><rect x="750" y="180" width="23" height="23" fill="var(--line)" /><rect x="780" y="180" width="23" height="23" fill="var(--line)" /><rect x="810" y="180" width="23" height="23" fill="var(--line)" /><rect x="840" y="180" width="23" height="23" fill="var(--line)" /><rect x="870" y="180" width="23" height="23" fill="var(--line)" /><rect x="900" y="180" width="23" height="23" fill="var(--line)" /><rect x="930" y="180" width="23" height="23" fill="var(--line)" /><rect x="960" y="180" width="23" height="23" fill="var(--line)" /><rect x="990" y="180" width="23" height="23" fill="var(--line)" /><rect x="1020" y="180" width="23" height="23" fill="var(--line)" /><rect x="600" y="210" width="23" height="23" fill="var(--line)" /><rect x="630" y="210" width="23" height="23" fill="var(--line)" /><rect x="660" y="210" width="23" height="23" fill="var(--line)" /><rect x="690" y="210" width="23" height="23" fill="var(--line)" /><rect x="720" y="210" width="23" height="23" fill="var(--line)" /><rect x="750" y="210" width="23" height="23" fill="var(--line)" /><rect x="780" y="210" width="23" height="23" fill="var(--line)" /><rect x="810" y="210" width="23" height="23" fill="var(--line)" /><rect x="840" y="210" width="23" height="23" fill="var(--line)" /><rect x="870" y="210" width="23" height="23" fill="var(--line)" /><rect x="900" y="210" width="23" height="23" fill="var(--line)" /><rect x="930" y="210" width="23" height="23" fill="var(--line)" /><rect x="960" y="210" width="23" height="23" fill="var(--line)" /><rect x="990" y="210" width="23" height="23" fill="var(--green)" /><rect x="1020" y="210" width="23" height="23" fill="var(--line)" /><text x="1200" y="36">Year 3</text><rect x="1200" y="60" width="23" height="23" fill="var(--line)" /><rect x="1230" y="60" width="23" height="23" fill="var(--line)" /><rect x="1260" y="60" width="23" height="23" fill="var(--line)" /><rect x="1290" y="60" width="23" height="23" fill="var(--green)" /><rect x="1320" y="60" width="23" height="23" fill="var(--line)" /><rect x="1350" y="60" width="23" height="23" fill="var(--line)" /><rect x="1380" y="60" width="23" height="23" fill="var(--line)" /><rect x="1410" y="60" width="23" height="23" fill="var(--line)" /><rect x="1440" y="60" width="23" height="23" fill="var(--line)" /><rect x="1470" y="60" width="23" height="23" fill="var(--line)" /><rect x="1500" y="60" width="23" height="23" fill="var(--line)" /><rect x="1530" y="60" width="23" height="23" fill="var(--line)" /><rect x="1560" y="60" width="23" height="23" fill="var(--line)" /><rect x="1590" y="60" width="23" height="23" fill="var(--line)" /><rect x="1620" y="60" width="23" height="23" fill="var(--line)" /><rect x="1200" y="90" width="23" height="23" fill="var(--line)" /><rect x="1230" y="90" width="23" height="23" fill="var(--line)" /><rect x="1260" y="90" width="23" height="23" fill="var(--line)" /><rect x="1290" y="90" width="23" height="23" fill="var(--line)" /><rect x="1320" y="90" width="23" height="23" fill="var(--line)" /><rect x="1350" y="90" width="23" height="23" fill="var(--line)" /><rect x="1380" y="90" width="23" height="23" fill="var(--line)" /><rect x="1410" y="90" width="23" height="23" fill="var(--line)" /><rect x="1440" y="90" width="23" height="23" fill="var(--line)" /><rect x="1470" y="90" width="23" height="23" fill="var(--line)" /><rect x="1500" y="90" width="23" height="23" fill="var(--line)" /><rect x="1530" y="90" width="23" height="23" fill="var(--line)" /><rect x="1560" y="90" width="23" height="23" fill="var(--line)" /><rect x="1590" y="90" width="23" height="23" fill="var(--line)" /><rect x="1620" y="90" width="23" height="23" fill="var(--line)" /><rect x="1200" y="120" width="23" height="23" fill="var(--line)" /><rect x="1230" y="120" width="23" height="23" fill="var(--line)" /><rect x="1260" y="120" width="23" height="23" fill="var(--line)" /><rect x="1290" y="120" width="23" height="23" fill="var(--line)" /><rect x="1320" y="120" width="23" height="23" fill="var(--line)" /><rect x="1350" y="120" width="23" height="23" fill="var(--line)" /><rect x="1380" y="120" width="23" height="23" fill="var(--line)" /><rect x="1410" y="120" width="23" height="23" fill="var(--line)" /><rect x="1440" y="120" width="23" height="23" fill="var(--line)" /><rect x="1470" y="120" width="23" height="23" fill="var(--line)" /><rect x="1500" y="120" width="23" height="23" fill="var(--line)" /><rect x="1530" y="120" width="23" height="23" fill="var(--line)" /><rect x="1560" y="120" width="23" height="23" fill="var(--line)" /><rect x="1590" y="120" width="23" height="23" fill="var(--line)" /><rect x="1620" y="120" width="23" height="23" fill="var(--line)" /><rect x="1200" y="150" width="23" height="23" fill="var(--green)" /><rect x="1230" y="150" width="23" height="23" fill="var(--line)" /><rect x="1260" y="150" width="23" height="23" fill="var(--line)" /><rect x="1290" y="150" width="23" height="23" fill="var(--line)" /><rect x="1320" y="150" width="23" height="23" fill="var(--line)" /><rect x="1350" y="150" width="23" height="23" fill="var(--line)" /><rect x="1380" y="150" width="23" height="23" fill="var(--line)" /><rect x="1410" y="150" width="23" height="23" fill="var(--line)" /><rect x="1440" y="150" width="23" height="23" fill="var(--line)" /><rect x="1470" y="150" width="23" height="23" fill="var(--line)" /><rect x="1500" y="150" width="23" height="23" fill="var(--line)" /><rect x="1530" y="150" width="23" height="23" fill="var(--line)" /><rect x="1560" y="150" width="23" height="23" fill="var(--green)" /><rect x="1590" y="150" width="23" height="23" fill="var(--line)" /><rect x="1620" y="150" width="23" height="23" fill="var(--line)" /><rect x="1200" y="180" width="23" height="23" fill="var(--line)" /><rect x="1230" y="180" width="23" height="23" fill="var(--line)" /><rect x="1260" y="180" width="23" height="23" fill="var(--line)" /><rect x="1290" y="180" width="23" height="23" fill="var(--line)" /><rect x="1320" y="180" width="23" height="23" fill="var(--line)" /><rect x="1350" y="180" width="23" height="23" fill="var(--line)" /><rect x="1380" y="180" width="23" height="23" fill="var(--line)" /><rect x="1410" y="180" width="23" height="23" fill="var(--line)" /><rect x="1440" y="180" width="23" height="23" fill="var(--line)" /><rect x="1470" y="180" width="23" height="23" fill="var(--line)" /><rect x="1500" y="180" width="23" height="23" fill="var(--line)" /><rect x="1530" y="180" width="23" height="23" fill="var(--line)" /><rect x="1560" y="180" width="23" height="23" fill="var(--green)" /><rect x="1590" y="180" width="23" height="23" fill="var(--line)" /><rect x="1620" y="180" width="23" height="23" fill="var(--line)" /><rect x="1200" y="210" width="23" height="23" fill="var(--line)" /><rect x="1230" y="210" width="23" height="23" fill="var(--line)" /><rect x="1260" y="210" width="23" height="23" fill="var(--line)" /><rect x="1290" y="210" width="23" height="23" fill="var(--line)" /><rect x="1320" y="210" width="23" height="23" fill="var(--line)" /><rect x="1350" y="210" width="23" height="23" fill="var(--line)" /><rect x="1380" y="210" width="23" height="23" fill="var(--line)" /><rect x="1410" y="210" width="23" height="23" fill="var(--line)" /><rect x="1440" y="210" width="23" height="23" fill="var(--line)" /><rect x="1470" y="210" width="23" height="23" fill="var(--line)" /><rect x="1500" y="210" width="23" height="23" fill="var(--line)" /><rect x="1530" y="210" width="23" height="23" fill="var(--line)" /><rect x="1560" y="210" width="23" height="23" fill="var(--line)" /><rect x="1590" y="210" width="23" height="23" fill="var(--line)" /><rect x="1620" y="210" width="23" height="23" fill="var(--line)" />
small In green, the stores that the auditor visits.
[phone]
svg h=264
<text x="0" y="36">Year 1</text><rect x="0" y="60" width="17" height="17" fill="var(--line)" /><rect x="22" y="60" width="17" height="17" fill="var(--line)" /><rect x="44" y="60" width="17" height="17" fill="var(--line)" /><rect x="66" y="60" width="17" height="17" fill="var(--line)" /><rect x="88" y="60" width="17" height="17" fill="var(--line)" /><rect x="110" y="60" width="17" height="17" fill="var(--line)" /><rect x="132" y="60" width="17" height="17" fill="var(--line)" /><rect x="154" y="60" width="17" height="17" fill="var(--green)" /><rect x="176" y="60" width="17" height="17" fill="var(--line)" /><rect x="198" y="60" width="17" height="17" fill="var(--line)" /><rect x="0" y="82" width="17" height="17" fill="var(--line)" /><rect x="22" y="82" width="17" height="17" fill="var(--line)" /><rect x="44" y="82" width="17" height="17" fill="var(--line)" /><rect x="66" y="82" width="17" height="17" fill="var(--line)" /><rect x="88" y="82" width="17" height="17" fill="var(--line)" /><rect x="110" y="82" width="17" height="17" fill="var(--line)" /><rect x="132" y="82" width="17" height="17" fill="var(--line)" /><rect x="154" y="82" width="17" height="17" fill="var(--line)" /><rect x="176" y="82" width="17" height="17" fill="var(--line)" /><rect x="198" y="82" width="17" height="17" fill="var(--line)" /><rect x="0" y="104" width="17" height="17" fill="var(--line)" /><rect x="22" y="104" width="17" height="17" fill="var(--line)" /><rect x="44" y="104" width="17" height="17" fill="var(--line)" /><rect x="66" y="104" width="17" height="17" fill="var(--line)" /><rect x="88" y="104" width="17" height="17" fill="var(--line)" /><rect x="110" y="104" width="17" height="17" fill="var(--line)" /><rect x="132" y="104" width="17" height="17" fill="var(--line)" /><rect x="154" y="104" width="17" height="17" fill="var(--line)" /><rect x="176" y="104" width="17" height="17" fill="var(--line)" /><rect x="198" y="104" width="17" height="17" fill="var(--line)" /><rect x="0" y="126" width="17" height="17" fill="var(--line)" /><rect x="22" y="126" width="17" height="17" fill="var(--line)" /><rect x="44" y="126" width="17" height="17" fill="var(--line)" /><rect x="66" y="126" width="17" height="17" fill="var(--green)" /><rect x="88" y="126" width="17" height="17" fill="var(--line)" /><rect x="110" y="126" width="17" height="17" fill="var(--line)" /><rect x="132" y="126" width="17" height="17" fill="var(--line)" /><rect x="154" y="126" width="17" height="17" fill="var(--line)" /><rect x="176" y="126" width="17" height="17" fill="var(--line)" /><rect x="198" y="126" width="17" height="17" fill="var(--line)" /><rect x="0" y="148" width="17" height="17" fill="var(--line)" /><rect x="22" y="148" width="17" height="17" fill="var(--line)" /><rect x="44" y="148" width="17" height="17" fill="var(--line)" /><rect x="66" y="148" width="17" height="17" fill="var(--line)" /><rect x="88" y="148" width="17" height="17" fill="var(--line)" /><rect x="110" y="148" width="17" height="17" fill="var(--line)" /><rect x="132" y="148" width="17" height="17" fill="var(--line)" /><rect x="154" y="148" width="17" height="17" fill="var(--line)" /><rect x="176" y="148" width="17" height="17" fill="var(--line)" /><rect x="198" y="148" width="17" height="17" fill="var(--line)" /><rect x="0" y="170" width="17" height="17" fill="var(--line)" /><rect x="22" y="170" width="17" height="17" fill="var(--line)" /><rect x="44" y="170" width="17" height="17" fill="var(--green)" /><rect x="66" y="170" width="17" height="17" fill="var(--line)" /><rect x="88" y="170" width="17" height="17" fill="var(--line)" /><rect x="110" y="170" width="17" height="17" fill="var(--line)" /><rect x="132" y="170" width="17" height="17" fill="var(--line)" /><rect x="154" y="170" width="17" height="17" fill="var(--line)" /><rect x="176" y="170" width="17" height="17" fill="var(--line)" /><rect x="198" y="170" width="17" height="17" fill="var(--line)" /><rect x="0" y="192" width="17" height="17" fill="var(--line)" /><rect x="22" y="192" width="17" height="17" fill="var(--line)" /><rect x="44" y="192" width="17" height="17" fill="var(--line)" /><rect x="66" y="192" width="17" height="17" fill="var(--line)" /><rect x="88" y="192" width="17" height="17" fill="var(--line)" /><rect x="110" y="192" width="17" height="17" fill="var(--line)" /><rect x="132" y="192" width="17" height="17" fill="var(--line)" /><rect x="154" y="192" width="17" height="17" fill="var(--line)" /><rect x="176" y="192" width="17" height="17" fill="var(--line)" /><rect x="198" y="192" width="17" height="17" fill="var(--line)" /><rect x="0" y="214" width="17" height="17" fill="var(--line)" /><rect x="22" y="214" width="17" height="17" fill="var(--line)" /><rect x="44" y="214" width="17" height="17" fill="var(--line)" /><rect x="66" y="214" width="17" height="17" fill="var(--line)" /><rect x="88" y="214" width="17" height="17" fill="var(--line)" /><rect x="110" y="214" width="17" height="17" fill="var(--line)" /><rect x="132" y="214" width="17" height="17" fill="var(--line)" /><rect x="154" y="214" width="17" height="17" fill="var(--line)" /><rect x="176" y="214" width="17" height="17" fill="var(--line)" /><rect x="198" y="214" width="17" height="17" fill="var(--line)" /><rect x="0" y="236" width="17" height="17" fill="var(--green)" /><rect x="22" y="236" width="17" height="17" fill="var(--line)" /><rect x="44" y="236" width="17" height="17" fill="var(--line)" /><rect x="66" y="236" width="17" height="17" fill="var(--line)" /><rect x="88" y="236" width="17" height="17" fill="var(--line)" /><rect x="110" y="236" width="17" height="17" fill="var(--line)" /><rect x="132" y="236" width="17" height="17" fill="var(--line)" /><rect x="154" y="236" width="17" height="17" fill="var(--line)" /><rect x="176" y="236" width="17" height="17" fill="var(--line)" /><rect x="198" y="236" width="17" height="17" fill="var(--line)" /><text x="270" y="36">Year 2</text><rect x="270" y="60" width="17" height="17" fill="var(--line)" /><rect x="292" y="60" width="17" height="17" fill="var(--line)" /><rect x="314" y="60" width="17" height="17" fill="var(--line)" /><rect x="336" y="60" width="17" height="17" fill="var(--line)" /><rect x="358" y="60" width="17" height="17" fill="var(--line)" /><rect x="380" y="60" width="17" height="17" fill="var(--line)" /><rect x="402" y="60" width="17" height="17" fill="var(--line)" /><rect x="424" y="60" width="17" height="17" fill="var(--line)" /><rect x="446" y="60" width="17" height="17" fill="var(--line)" /><rect x="468" y="60" width="17" height="17" fill="var(--line)" /><rect x="270" y="82" width="17" height="17" fill="var(--line)" /><rect x="292" y="82" width="17" height="17" fill="var(--line)" /><rect x="314" y="82" width="17" height="17" fill="var(--line)" /><rect x="336" y="82" width="17" height="17" fill="var(--line)" /><rect x="358" y="82" width="17" height="17" fill="var(--green)" /><rect x="380" y="82" width="17" height="17" fill="var(--line)" /><rect x="402" y="82" width="17" height="17" fill="var(--line)" /><rect x="424" y="82" width="17" height="17" fill="var(--line)" /><rect x="446" y="82" width="17" height="17" fill="var(--line)" /><rect x="468" y="82" width="17" height="17" fill="var(--line)" /><rect x="270" y="104" width="17" height="17" fill="var(--line)" /><rect x="292" y="104" width="17" height="17" fill="var(--line)" /><rect x="314" y="104" width="17" height="17" fill="var(--line)" /><rect x="336" y="104" width="17" height="17" fill="var(--line)" /><rect x="358" y="104" width="17" height="17" fill="var(--line)" /><rect x="380" y="104" width="17" height="17" fill="var(--line)" /><rect x="402" y="104" width="17" height="17" fill="var(--green)" /><rect x="424" y="104" width="17" height="17" fill="var(--line)" /><rect x="446" y="104" width="17" height="17" fill="var(--line)" /><rect x="468" y="104" width="17" height="17" fill="var(--line)" /><rect x="270" y="126" width="17" height="17" fill="var(--line)" /><rect x="292" y="126" width="17" height="17" fill="var(--line)" /><rect x="314" y="126" width="17" height="17" fill="var(--line)" /><rect x="336" y="126" width="17" height="17" fill="var(--line)" /><rect x="358" y="126" width="17" height="17" fill="var(--line)" /><rect x="380" y="126" width="17" height="17" fill="var(--line)" /><rect x="402" y="126" width="17" height="17" fill="var(--line)" /><rect x="424" y="126" width="17" height="17" fill="var(--line)" /><rect x="446" y="126" width="17" height="17" fill="var(--line)" /><rect x="468" y="126" width="17" height="17" fill="var(--line)" /><rect x="270" y="148" width="17" height="17" fill="var(--line)" /><rect x="292" y="148" width="17" height="17" fill="var(--line)" /><rect x="314" y="148" width="17" height="17" fill="var(--line)" /><rect x="336" y="148" width="17" height="17" fill="var(--line)" /><rect x="358" y="148" width="17" height="17" fill="var(--line)" /><rect x="380" y="148" width="17" height="17" fill="var(--line)" /><rect x="402" y="148" width="17" height="17" fill="var(--line)" /><rect x="424" y="148" width="17" height="17" fill="var(--line)" /><rect x="446" y="148" width="17" height="17" fill="var(--line)" /><rect x="468" y="148" width="17" height="17" fill="var(--line)" /><rect x="270" y="170" width="17" height="17" fill="var(--line)" /><rect x="292" y="170" width="17" height="17" fill="var(--line)" /><rect x="314" y="170" width="17" height="17" fill="var(--line)" /><rect x="336" y="170" width="17" height="17" fill="var(--line)" /><rect x="358" y="170" width="17" height="17" fill="var(--line)" /><rect x="380" y="170" width="17" height="17" fill="var(--line)" /><rect x="402" y="170" width="17" height="17" fill="var(--line)" /><rect x="424" y="170" width="17" height="17" fill="var(--line)" /><rect x="446" y="170" width="17" height="17" fill="var(--line)" /><rect x="468" y="170" width="17" height="17" fill="var(--line)" /><rect x="270" y="192" width="17" height="17" fill="var(--line)" /><rect x="292" y="192" width="17" height="17" fill="var(--green)" /><rect x="314" y="192" width="17" height="17" fill="var(--line)" /><rect x="336" y="192" width="17" height="17" fill="var(--line)" /><rect x="358" y="192" width="17" height="17" fill="var(--line)" /><rect x="380" y="192" width="17" height="17" fill="var(--line)" /><rect x="402" y="192" width="17" height="17" fill="var(--line)" /><rect x="424" y="192" width="17" height="17" fill="var(--line)" /><rect x="446" y="192" width="17" height="17" fill="var(--line)" /><rect x="468" y="192" width="17" height="17" fill="var(--line)" /><rect x="270" y="214" width="17" height="17" fill="var(--line)" /><rect x="292" y="214" width="17" height="17" fill="var(--line)" /><rect x="314" y="214" width="17" height="17" fill="var(--line)" /><rect x="336" y="214" width="17" height="17" fill="var(--line)" /><rect x="358" y="214" width="17" height="17" fill="var(--line)" /><rect x="380" y="214" width="17" height="17" fill="var(--line)" /><rect x="402" y="214" width="17" height="17" fill="var(--line)" /><rect x="424" y="214" width="17" height="17" fill="var(--line)" /><rect x="446" y="214" width="17" height="17" fill="var(--line)" /><rect x="468" y="214" width="17" height="17" fill="var(--line)" /><rect x="270" y="236" width="17" height="17" fill="var(--line)" /><rect x="292" y="236" width="17" height="17" fill="var(--line)" /><rect x="314" y="236" width="17" height="17" fill="var(--line)" /><rect x="336" y="236" width="17" height="17" fill="var(--line)" /><rect x="358" y="236" width="17" height="17" fill="var(--line)" /><rect x="380" y="236" width="17" height="17" fill="var(--line)" /><rect x="402" y="236" width="17" height="17" fill="var(--line)" /><rect x="424" y="236" width="17" height="17" fill="var(--line)" /><rect x="446" y="236" width="17" height="17" fill="var(--green)" /><rect x="468" y="236" width="17" height="17" fill="var(--line)" /><text x="540" y="36">Year 3</text><rect x="540" y="60" width="17" height="17" fill="var(--line)" /><rect x="562" y="60" width="17" height="17" fill="var(--line)" /><rect x="584" y="60" width="17" height="17" fill="var(--line)" /><rect x="606" y="60" width="17" height="17" fill="var(--green)" /><rect x="628" y="60" width="17" height="17" fill="var(--line)" /><rect x="650" y="60" width="17" height="17" fill="var(--line)" /><rect x="672" y="60" width="17" height="17" fill="var(--line)" /><rect x="694" y="60" width="17" height="17" fill="var(--line)" /><rect x="716" y="60" width="17" height="17" fill="var(--line)" /><rect x="738" y="60" width="17" height="17" fill="var(--line)" /><rect x="540" y="82" width="17" height="17" fill="var(--line)" /><rect x="562" y="82" width="17" height="17" fill="var(--line)" /><rect x="584" y="82" width="17" height="17" fill="var(--line)" /><rect x="606" y="82" width="17" height="17" fill="var(--line)" /><rect x="628" y="82" width="17" height="17" fill="var(--line)" /><rect x="650" y="82" width="17" height="17" fill="var(--line)" /><rect x="672" y="82" width="17" height="17" fill="var(--line)" /><rect x="694" y="82" width="17" height="17" fill="var(--line)" /><rect x="716" y="82" width="17" height="17" fill="var(--line)" /><rect x="738" y="82" width="17" height="17" fill="var(--line)" /><rect x="540" y="104" width="17" height="17" fill="var(--line)" /><rect x="562" y="104" width="17" height="17" fill="var(--line)" /><rect x="584" y="104" width="17" height="17" fill="var(--line)" /><rect x="606" y="104" width="17" height="17" fill="var(--line)" /><rect x="628" y="104" width="17" height="17" fill="var(--line)" /><rect x="650" y="104" width="17" height="17" fill="var(--line)" /><rect x="672" y="104" width="17" height="17" fill="var(--line)" /><rect x="694" y="104" width="17" height="17" fill="var(--line)" /><rect x="716" y="104" width="17" height="17" fill="var(--line)" /><rect x="738" y="104" width="17" height="17" fill="var(--line)" /><rect x="540" y="126" width="17" height="17" fill="var(--line)" /><rect x="562" y="126" width="17" height="17" fill="var(--line)" /><rect x="584" y="126" width="17" height="17" fill="var(--line)" /><rect x="606" y="126" width="17" height="17" fill="var(--line)" /><rect x="628" y="126" width="17" height="17" fill="var(--line)" /><rect x="650" y="126" width="17" height="17" fill="var(--line)" /><rect x="672" y="126" width="17" height="17" fill="var(--line)" /><rect x="694" y="126" width="17" height="17" fill="var(--line)" /><rect x="716" y="126" width="17" height="17" fill="var(--line)" /><rect x="738" y="126" width="17" height="17" fill="var(--line)" /><rect x="540" y="148" width="17" height="17" fill="var(--line)" /><rect x="562" y="148" width="17" height="17" fill="var(--line)" /><rect x="584" y="148" width="17" height="17" fill="var(--line)" /><rect x="606" y="148" width="17" height="17" fill="var(--line)" /><rect x="628" y="148" width="17" height="17" fill="var(--line)" /><rect x="650" y="148" width="17" height="17" fill="var(--green)" /><rect x="672" y="148" width="17" height="17" fill="var(--line)" /><rect x="694" y="148" width="17" height="17" fill="var(--line)" /><rect x="716" y="148" width="17" height="17" fill="var(--line)" /><rect x="738" y="148" width="17" height="17" fill="var(--line)" /><rect x="540" y="170" width="17" height="17" fill="var(--line)" /><rect x="562" y="170" width="17" height="17" fill="var(--line)" /><rect x="584" y="170" width="17" height="17" fill="var(--line)" /><rect x="606" y="170" width="17" height="17" fill="var(--line)" /><rect x="628" y="170" width="17" height="17" fill="var(--line)" /><rect x="650" y="170" width="17" height="17" fill="var(--line)" /><rect x="672" y="170" width="17" height="17" fill="var(--line)" /><rect x="694" y="170" width="17" height="17" fill="var(--green)" /><rect x="716" y="170" width="17" height="17" fill="var(--line)" /><rect x="738" y="170" width="17" height="17" fill="var(--line)" /><rect x="540" y="192" width="17" height="17" fill="var(--line)" /><rect x="562" y="192" width="17" height="17" fill="var(--line)" /><rect x="584" y="192" width="17" height="17" fill="var(--line)" /><rect x="606" y="192" width="17" height="17" fill="var(--line)" /><rect x="628" y="192" width="17" height="17" fill="var(--line)" /><rect x="650" y="192" width="17" height="17" fill="var(--line)" /><rect x="672" y="192" width="17" height="17" fill="var(--line)" /><rect x="694" y="192" width="17" height="17" fill="var(--line)" /><rect x="716" y="192" width="17" height="17" fill="var(--line)" /><rect x="738" y="192" width="17" height="17" fill="var(--line)" /><rect x="540" y="214" width="17" height="17" fill="var(--line)" /><rect x="562" y="214" width="17" height="17" fill="var(--line)" /><rect x="584" y="214" width="17" height="17" fill="var(--green)" /><rect x="606" y="214" width="17" height="17" fill="var(--line)" /><rect x="628" y="214" width="17" height="17" fill="var(--line)" /><rect x="650" y="214" width="17" height="17" fill="var(--line)" /><rect x="672" y="214" width="17" height="17" fill="var(--line)" /><rect x="694" y="214" width="17" height="17" fill="var(--line)" /><rect x="716" y="214" width="17" height="17" fill="var(--line)" /><rect x="738" y="214" width="17" height="17" fill="var(--line)" /><rect x="540" y="236" width="17" height="17" fill="var(--line)" /><rect x="562" y="236" width="17" height="17" fill="var(--line)" /><rect x="584" y="236" width="17" height="17" fill="var(--line)" /><rect x="606" y="236" width="17" height="17" fill="var(--line)" /><rect x="628" y="236" width="17" height="17" fill="var(--line)" /><rect x="650" y="236" width="17" height="17" fill="var(--line)" /><rect x="672" y="236" width="17" height="17" fill="var(--line)" /><rect x="694" y="236" width="17" height="17" fill="var(--line)" /><rect x="716" y="236" width="17" height="17" fill="var(--line)" /><rect x="738" y="236" width="17" height="17" fill="var(--line)" />
small In green, the stores that the auditor visits.
```

</MultipleChoice>

### How Much Work at a Component {/* #how-much-work-at-a-component */}

Further audit procedures at a component come in three sizes:

| Size of the Work | When It Fits | Moon Bear |
|---|---|---|
| **The entire financial information** of the component | Evidence is needed on all or most of the component, or it has a pervasive risk, such as a threat to the group's ability to continue as a going concern | The factory |
| **One or more classes of transactions, account balances, or disclosures** | The risks sit in a few places, such as a component that holds most of the group's land | Inventory at Moon Bear Ecuador; payables and payroll at the service center |
| **Specific procedures** | Evidence is needed on one or two assertions only, such as the existence of one asset or the valuation of one legal claim | A count of the chocolate that the factory keeps in a public warehouse in Canada |

Some work is best done **centrally**, on several components at once. That fits when records are kept in one place, the components share the same controls, and their transactions are alike, so that they can be tested as **one population**. The 40 shops qualify on all three counts.

<MultipleChoice id="MCQ-AUD-02060">

One subsidiary holds 90% of the land owned by Grizzly Inc., a nonissuer. The subsidiary's other balances are minor, and the group auditor has identified no other risks there. Which scope of work at the subsidiary fits best?

- All of the subsidiary's financial information
  > That scope fits when evidence is needed on all or most of a component, or when it has a pervasive risk. Here, only the land matters to the group.
- [o] The land and the disclosures about it
  > The risk sits in one account balance, so the group auditor audits that balance and its disclosures, and leaves the minor ones alone.
- The existence of the largest parcel of land
  > A specific procedure like this one fits when evidence is needed on one or two assertions. The group needs evidence on 90% of its land, including rights and value.
- No work, because the other balances are minor
  > The small balances do not make the land small. Without work here, the group auditor would have evidence on only 10% of the group's land.

Further audit procedures at a component come in three sizes: its entire financial information; one or more classes of transactions, account balances, or disclosures; or specific procedures on one or two assertions. The group auditor chooses by asking where in the component the risks of the group are. When they sit in one balance, such as land that makes up most of what the group owns, the work covers that balance. A full audit would spend time on amounts that do not matter to the group.

```drawing
id: FIG-AUD-00944
# The risk sits in one balance, so the work does too
text: Two bars for what Grizzly's largest landowner holds. It has 90% of the group's land, and the group's other companies have 10%. The work at the subsidiary covers the land and the disclosures about it.
stack max=100 The group's land
- green 90 90% ;; This subsidiary: __test the land__
- gray 10 10%
```

</MultipleChoice>

### Setting Component Performance Materiality {/* #setting-component-performance-materiality */}

To keep **aggregation risk** (the probability that uncorrected and undetected misstatements add up above group materiality) at an acceptably low level, AICPA auditing standards set clear boundaries for component performance materiality and leave the exact amounts to auditor judgment:

| What the Standards Require | What the Standards Leave to Judgment |
|---|---|
| Component performance materiality is **lower than group performance materiality** | What percentage to use. There is no formula |
| The **group auditor** determines it, for each component where it or a component auditor tests information that is split across components | Whether every component gets the same amount (they need not) |
| The group auditor sets a **threshold for communicating misstatements**, no higher than what is clearly trivial to the group | Whether the component amounts add up to group performance materiality. They are not slices of it, and their total may be **higher** |
| The group auditor communicates both amounts to the component auditor | No amount is needed for a component whose auditor the report refers to; that referred-to auditor sets its own |

<Picture name="coin-grate" />

The more the numbers are split across components, the lower the amount goes. A component that makes up most of the group can have an amount closer to the group's, and a component where the auditor expects more or larger misstatements, because of unusual risks or its record in earlier audits, gets a lower one.

**Example:** Moon Bear has revenue of \$80,000,000, and Honeycomb & Hollow sets materiality for the group at 1% of it.

- **Group materiality:** \$80,000,000 × 1% = \$800,000
- **Group performance materiality:** \$800,000 × 75% = \$600,000
- **The factory:** \$450,000. It is most of the group, so its amount is the closest to \$600,000.
- **Moon Bear Ecuador:** \$250,000. It is new to the group, and no one knows yet how good its records are.
- **Threshold for communicating misstatements:** \$800,000 × 5% = **\$40,000**

The percentages are the firm's judgment, not a formula in the standards. The two component amounts total \$700,000, more than the \$600,000 for the group, and that is allowed. The shops' sales are tested as one population, so nothing is split up, and Honeycomb uses the group's \$600,000 for them.

```drawing
id: FIG-AUD-00219
# Component amounts are not slices of the group's
text: A bar in two parts: component performance materiality of $450,000 for the factory and $250,000 for Moon Bear Ecuador, $700,000 in all. A mark at $600,000 shows group performance materiality. Each part is lower than $600,000, as AICPA auditing standards require, and together they go past it, which the standards allow.
slide: aud/8.12/limit/2
stack max=800000 Total: $700,000 | phone: stack max=900000 Total: $700,000
- green 450000 $450,000 ;; The factory
- gray 250000 $250,000 ;; Moon Bear Ecuador
- (mark) 600000 $600,000 for the group
```

Any misstatement above \$40,000 that the auditor in Ecuador finds goes to Honeycomb, whether or not local management corrects it.

<MultipleChoice id="MCQ-AUD-02061">

In the group audit of Panda Industries, a nonissuer, group performance materiality is \$900,000. The group auditor sets component performance materiality at \$500,000, \$400,000, and \$300,000 for Panda's three subsidiaries. Which of the following statements about these amounts is correct?

- They are too high, because together they exceed \$900,000
  > Component amounts are not slices of the group amount. Their total, here \$1,200,000, may be higher than group performance materiality.
- They are improper, because each component must get the same amount
  > No rule asks for equal amounts. They differ with the risks, the size, and the history of each component.
- They are acceptable only if the component auditors chose them
  > The group auditor determines component performance materiality and communicates it to the component auditors.
- [o] They are acceptable, because each one is lower than \$900,000
  > AICPA auditing standards require each component's amount to be lower than group performance materiality. They give no formula and set no limit on the total.

To address aggregation risk, the group auditor sets component performance materiality lower than group performance materiality. All three amounts meet that requirement. The standards have no formula beyond it: the amounts need not be equal, and they need not add up to the group's. Each amount is a limit for planning the tests in one place, not a share of \$900,000, so a total of \$1,200,000 is not a flaw. The group auditor uses judgment for each one, with a lower amount where it expects more or larger misstatements.

```drawing
id: FIG-AUD-00945
# Each one has only the group's amount to stay under
text: Four bars. Group performance materiality is $900,000. Component performance materiality is $500,000, $400,000, and $300,000 for the three subsidiaries, each of them lower.
stack max=900000 The group
- gray 900000 $900,000
stack max=900000 First subsidiary
- green 500000 $500,000
stack max=900000 Second
- green 400000 $400,000
stack max=900000 Third
- green 300000 $300,000
small Their total, $1,200,000, does not matter.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02062">

The group auditor of Bear Co., a nonissuer, will involve a component auditor at Bear's Mexican subsidiary and will make reference to Birch & Burrow CPAs' audit of its Canadian subsidiary. For which subsidiary, if any, does the group auditor determine component performance materiality?

- [o] The Mexican subsidiary only
  > The component auditor works for the group audit, so the group auditor determines the amount and communicates it.
- The Canadian subsidiary only
  > This reverses the two. Birch & Burrow is a referred-to auditor, performs its own audit, and sets its own materiality.
- Both subsidiaries
  > No amount is needed for a component whose auditor the report refers to. That audit is not performed under the group auditor's direction.
- Neither subsidiary
  > A component auditor does not choose its own amount. The group auditor sets it, below group performance materiality, to address aggregation risk.

Component performance materiality is a tool for work that is done for the group audit. The component auditor in Mexico is on the engagement team, so the group auditor determines the amount for that subsidiary, lower than group performance materiality, and communicates it with the threshold for reporting misstatements. Birch & Burrow is a referred-to auditor. It audits the Canadian subsidiary's own financial statements and issues its own report, so it sets its own materiality, and the group auditor does not direct its audit.

```drawing
id: FIG-AUD-00946
# Who sets the limit for the tests?
text: A table. Its auditor is, Mexican subsidiary: A component auditor; Canadian subsidiary: A referred-to auditor. On the team?, Mexican subsidiary: Yes; Canadian subsidiary: No. Limit set by, Mexican subsidiary: Bear's group auditor; Canadian subsidiary: Birch & Burrow.
table | Mexican subsidiary | Canadian subsidiary
- Its auditor is | A component auditor | A referred-to auditor
- On the team? | Yes | No
- Limit set by | __Bear's group auditor__ | Birch & Burrow
[phone]
table | Mexico | Canada
- On the team? | Yes | No
- In the report? | No | Yes
- Limit set by | __Group auditor__ | Birch & Burrow
```

</MultipleChoice>

## Two Ways to Work With Another Auditor {/* #two-ways-to-work-with-another-auditor */}

| Approach | Who Is Involved | Effect on the Report |
|---|---|---|
| **Being involved in the work of component auditors** (formerly "assuming responsibility") | Component auditors, as members of the engagement team | No mention of the component auditor; the group engagement partner takes full responsibility |
| **Making reference** to the audit of a **referred-to auditor** | A referred-to auditor, who audits a component's financial statements and is **not** on the engagement team | The report says that part of the group was audited by another auditor and gives its size (dollar amounts or percentages); the opinion on that part rests on the other auditor's report |

Either way, the other firm must be independent and competent. Using a component auditor requires direction, supervision, and review, as [Carrying Out the Group Audit](#carrying-out-the-group-audit) shows. Making reference is a choice, not an obligation, and is available only when the specific conditions in [Making Reference: The Conditions in Full](#making-reference-conditions-in-full) are met. Under AICPA auditing standards, the report may name a referred-to auditor only with its permission and when its report is presented with the group auditor's report.

<Picture name="passport" />

**Example:** In Moon Bear Chocolate's group audit, Honeycomb & Hollow uses a local firm in Ecuador as a **component auditor** to test Moon Bear Ecuador's inventory. That firm joins the engagement team: Honeycomb evaluates its competence and independence, sets component performance materiality (\$250,000), sends instructions, and reviews its working papers, and the group report does not mention the firm. Acorn Cartons, Moon Bear's 30% equity-method investee, is audited by a separate firm that issues its own unrestricted audit report. If all conditions are met and Honeycomb chooses to divide responsibility for Acorn Cartons, that firm is a **referred-to auditor**: it is not on the engagement team, and the group report refers to its audit and states the size of that portion.

```drawing
id: FIG-AUD-00220
# Two auditors in one group, Moon Bear Chocolate
text: Moon Bear Chocolate's group audit under AICPA auditing standards. Moon Bear Ecuador is audited by a component auditor, which is on the engagement team, and the group report does not mention it. Acorn Cartons, the box maker, has its own auditor: if the group auditor chooses to make reference, that firm is a referred-to auditor, not on the team, and the group report refers to its audit.
slide: aud/8.12/parts
svg h=700
<picture name="chocolate-shop" x="840" y="215" width="250" height="215" />
<text x="1000" y="100" font-weight="500">Moon Bear Chocolate</text>
<text x="1000" y="150" class="ax">The group auditor signs the report</text>
<path d="M840 236V282H400V322M840 282H1280V322" fill="none" stroke="var(--text)" stroke-width="3" />
<picture name="ecuador-store" x="400" y="530" width="230" height="195" />
<text x="400" y="584" text-anchor="middle" font-weight="500">Moon Bear Ecuador</text>
<text x="400" y="634" text-anchor="middle">A component auditor, on the team</text>
<text x="400" y="684" text-anchor="middle" class="ax">The report does not mention it</text>
<picture name="box-maker" x="1280" y="530" width="230" height="195" />
<text x="1280" y="584" text-anchor="middle" font-weight="500">Acorn Cartons</text>
<text x="1280" y="634" text-anchor="middle">A referred-to auditor, not on the team</text>
<text x="1280" y="684" text-anchor="middle" class="ax">The report refers to its audit</text>
[phone]
svg w=760 h=880
<picture name="chocolate-shop" x="110" y="195" width="215" height="190" />
<text x="250" y="80" font-weight="500">Moon Bear Chocolate</text>
<text x="250" y="130" class="ax">The group auditor</text><text x="250" y="176" class="ax">signs the report</text>
<path d="M30 215V750M30 400H70M30 750H70" fill="none" stroke="var(--text)" stroke-width="3" />
<picture name="ecuador-store" x="185" y="490" width="190" height="180" />
<text x="310" y="360" font-weight="500">Moon Bear Ecuador</text>
<text x="310" y="410">A component auditor,</text><text x="310" y="456">on the team</text>
<text x="310" y="506" class="ax">Not in the report</text>
<picture name="box-maker" x="185" y="840" width="190" height="180" />
<text x="310" y="690" font-weight="500">Acorn Cartons</text>
<text x="310" y="750">A referred-to auditor,</text><text x="310" y="796">not on the team</text>
<text x="310" y="846" class="ax">The report refers to it</text>
```

**For an issuer,** PCAOB standards offer the same two ways: the lead auditor that signs supervises the other auditors who take part in the audit, or it **divides responsibility** by making reference to the audit of another accounting firm.

<RealExample logos="booking" title="A second firm that the report does not mention">

Supervised auditors go unmentioned in an issuer's report, but not in the PCAOB's records. Deloitte's U.S. firm signed [Booking Holdings' report for 2025](https://www.sec.gov/Archives/edgar/data/1075531/000107553126000009/bkng-20251231.htm), which mentions no other auditor. For an issuer, the firm that signs also files Form AP with the PCAOB, and [the form for that audit](https://pcaobus.org/resources/auditorsearch) says that Deloitte's Dutch firm did between 40% and 50% of the total audit hours. The Dutch auditors worked under the firm that signed, so it takes responsibility for all of the work.

</RealExample>

<MultipleChoice id="MCQ-AUD-00592">

The group engagement partner for Panda Industries, a nonissuer, uses a Canadian firm as a component auditor to perform work on a subsidiary. How should the auditor's report on Panda's group financial statements refer to the Canadian firm?

- It states that another auditor audited the subsidiary and gives the subsidiary's share of the group
  > That is making reference, which is available only for a referred-to auditor that has audited the component's financial statements and is not on the engagement team.
- It names the Canadian firm, provided the firm gives its permission
  > A firm is named only when the group auditor makes reference to its audit, with its permission, and its report is presented too. A component auditor on the engagement team is not named.
- [o] It makes no reference to the Canadian firm or its work
  > The component auditor is a member of the engagement team, directed, supervised, and reviewed by the group engagement partner, who takes full responsibility for the opinion.
- It describes the Canadian firm's work in an other-matter paragraph
  > An other-matter paragraph is not a way to credit or share responsibility with a member of the engagement team. The report says nothing about the component auditor.

Under AICPA auditing standards, a component auditor performs work on a component for the group audit and is part of the engagement team, so the report does not mention it and the group engagement partner is fully responsible. The only way to divide responsibility is to make reference to a referred-to auditor, a firm outside the engagement team that has issued its own audit report on the component's financial statements, and only when the conditions for making reference are met.

```drawing
id: FIG-AUD-00947
# The firm is on the team, so the report leaves it out
text: Questions in order. Is the firm part of the engagement team? (A component auditor is). If yes: No reference. Are the conditions for a reference met? If no: Do the work another way. At the end: May refer to its audit.
fork
- Is the firm part of the engagement team? ;; A component auditor is | Yes > __No reference__
- Are the conditions for a reference met? | No > Do the work another way
- (end) May refer to its audit
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00593">

The group engagement partner for Grizzly Inc., a nonissuer that reports under U.S. GAAP, has evaluated the competence and independence of Birch & Burrow CPAs, which audits a subsidiary and is not on the engagement team. In which of the following situations may the partner make reference to its audit?

- Birch & Burrow reviewed the subsidiary's statements under SSARS and issued a review report
  > Making reference requires an audit of the component's financial statements under GAAS or PCAOB standards. A review provides only limited assurance.
- Birch & Burrow's audit report on the subsidiary is restricted to use by the subsidiary's lender
  > The referred-to auditor's report must not be restricted, so a report limited to the lender cannot support making reference.
- [o] Birch & Burrow audited the subsidiary's statements under GAAS and issued an unrestricted report
  > The conditions are met: an audit of the component's statements under GAAS, an unrestricted report, the same framework as the group, and a satisfactory evaluation of the firm's competence and independence.
- Birch & Burrow audited the subsidiary's IFRS statements, and no one evaluated the adjustments to U.S. GAAP
  > The component must use the same framework as the group, or the group auditor must evaluate the adjustments. Neither is true here.

Making reference is a choice, available only when conditions are met. Generally, the referred-to auditor must have audited the component's financial statements under GAAS or PCAOB standards and issued a report that is not restricted, and the component's statements must use the same financial reporting framework as the group, or the group auditor must evaluate the adjustments. The group auditor still evaluates the referred-to auditor's competence and independence. A review report, a restricted report, or an unevaluated difference in framework rules out making reference, and the partner would instead be involved in work on the component.

```drawing
id: FIG-AUD-00948
# Each of the other three fails one test
text: Questions in order. Was it an audit, under GAAS or PCAOB standards? If no: Only a review. Is the report unrestricted? If no: For the lender only. Is it under U.S. GAAP, or the change evaluated? If no: IFRS, not evaluated. At the end: May make reference.
fork
- Was it an audit, under GAAS or PCAOB standards? | No > Only a review
- Is the report unrestricted? | No > For the lender only
- Is it under U.S. GAAP, or the change evaluated? | No > IFRS, not evaluated
- (end) May make reference
```

</MultipleChoice>

### Making Reference: The Conditions in Full {/* #making-reference-conditions-in-full */}

<Picture name="aud/8.11/two-reports" />

Before the group engagement partner makes reference to another firm's audit, AICPA auditing standards require all of the following conditions to be met:

1. **Ethics and independence.** The referred-to auditor understands and will comply with the ethical requirements that apply to the group audit, including independence.
2. **Competence.** The partner determines that the firm has the appropriate competence and capabilities. Serious concerns about the first or the second point rule out making reference.
3. **The consolidation.** The group auditor understands whether it will be able to get the information it needs for the consolidation process from group management or from the firm.
4. **An audit, under the right standards.** The firm audited the component's financial statements in accordance with the relevant requirements of GAAS or with PCAOB standards.
5. **An unrestricted report.** The firm's report is not restricted as to use.
6. **The framework.** If the component uses a different financial reporting framework, its criteria for all material items must be similar to the group's, and the group auditor must be able to get enough evidence on the conversion adjustments without being involved in the component's audit. AICPA auditing standards expect that to be rare.

An audit under other standards, such as the international ones, can still qualify if the firm performed the additional procedures needed to meet the relevant requirements of GAAS. The group report then names the standards that were used and says that the additional procedures were performed. If the framework is different, the group report names it and says that the group auditor takes responsibility for evaluating the adjustments.

<Picture name="phonecall" />

The choice is made **component by component**, and making reference still takes some work. The group auditor:

- Tells the referred-to auditor which ethical requirements apply and which related parties matter to its work
- Asks it to confirm that it will cooperate and has complied with those requirements, to identify the financial information that it reports on, and to report any related parties that were not known
- **Reads** the component's financial statements and the firm's report, to identify significant matters
- Checks that the financial information in that report is what went into the group financial statements

It does not direct, supervise, or review the firm's audit, or set the firm's materiality.

If the referred-to auditor's opinion is modified, or its report has an emphasis-of-matter paragraph, an other-matter paragraph, or a going concern section, the group auditor decides what that means for the group report. A misstatement that is material to a subsidiary may be immaterial to the group, and then the group opinion can stay unmodified.

<MultipleChoice id="MCQ-AUD-02063">

The group auditor of Cub Entertainment, a nonissuer, wants to make reference to a foreign firm's audit of a subsidiary. The firm followed international auditing standards, and all of the conditions about the firm, its report, and the framework are met. What else must be true?

- The firm's report must be presented with the group auditor's report
  > That is one of the two conditions for naming the firm. The group auditor can make reference without naming it.
- [o] The firm must have done any extra work that GAAS requires
  > An audit under other standards can qualify if the firm performed the additional procedures needed to meet the relevant requirements of GAAS.
- The subsidiary must be less than 10% of the group's total assets
  > AICPA auditing standards set no such limit. The report gives the size of the part, whatever it is.
- The group auditor must direct and review the foreign firm's work
  > That is how the group auditor works with a component auditor on its own team. It does not direct or review a referred-to auditor's audit.

To make reference, the group auditor needs an audit that met the relevant requirements of GAAS or that followed PCAOB standards. An audit under international standards can still qualify if the firm performed the additional procedures that GAAS calls for. The group report then names the standards that were used and says that the additional procedures were performed. The other conditions concern the firm's independence and competence, the information for the consolidation, an unrestricted report, and the financial reporting framework.

```drawing
id: FIG-AUD-00949
# An international audit can qualify, with some extra work
text: Questions in order. Did the audit follow GAAS or PCAOB standards? (It followed international ones). If yes: May make reference. Did the firm do the extra work that GAAS requires? If no: No reference. At the end: May make reference. The report then says that the firm did the extra work.
fork
- Did the audit follow GAAS or PCAOB standards? ;; It followed international ones | Yes > May make reference
- Did the firm do the extra work that GAAS requires? | No > No reference
- (end) May make reference
small The report then says that the firm did the extra work.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02064">

The group auditor of Grizzly Inc., a nonissuer, has decided to make reference to Birch & Burrow CPAs' audit of a subsidiary, and all of the conditions are met. Which of the following should the group auditor do?

- Determine the performance materiality for Birch & Burrow's audit
  > A referred-to auditor sets its own materiality. The group auditor sets it only for work that is done for the group audit.
- Direct Birch & Burrow's work on the subsidiary's significant risks
  > Direction and supervision are for component auditors, who are on the engagement team. A referred-to auditor is not.
- [o] Read the subsidiary's statements and Birch & Burrow's report
  > The group auditor reads both, to identify significant matters and to check that the same financial information went into the group statements.
- Review Birch & Burrow's working papers on the subsidiary
  > The opinion on that part rests on the firm's report. AICPA auditing standards do not have the group auditor review a referred-to auditor's audit.

Making reference takes less work than supervising a component auditor, but it takes some. The group auditor tells the referred-to auditor which ethical requirements apply and which related parties matter, asks it to confirm its cooperation and compliance, reads the component's financial statements and the firm's report, and checks that the information in that report is what went into the group statements. It does not direct, supervise, or review the audit, or set its materiality.

```drawing
id: FIG-AUD-00950
# Less than supervising, but more than nothing
text: With a reference: Tell the firm which ethics rules apply; Read the statements and its report; Match them to the consolidation. Only for a component auditor: Direct the work; Set its materiality; Review its papers.
buckets
- __With a reference__
  - Tell the firm which ethics rules apply
  - Read the statements and its report
  - Match them to the consolidation
- Only for a component auditor
  - Direct the work
  - Set its materiality
  - Review its papers
```

</MultipleChoice>

### An Investee With Its Own Auditor {/* #an-investee-with-its-own-auditor */}

<Picture name="shares" />

The group does not control an investee under the equity method, so the group auditor may have no right to walk in and test anything. But the investee often has audited financial statements. Under AICPA auditing standards, the overall group audit strategy includes deciding whether to use those statements **as audit evidence** about the investee's results.

If the group auditor intends to do so, it:

- **Obtains and reads** the statements and the auditor's report on them, and determines whether they are satisfactory for the purpose
- Considers **different period-ends.** If the investee's year ends on another date and the difference could be material, it determines whether management has dealt with the lack of comparability, and what that means for the auditor's report
- Obtains evidence on any material **difference between the carrying amount** of the investment and the group's share of the investee's equity, and whether the framework allows it

If that is not enough, the group auditor can look into the other firm's professional reputation, talk with it about its procedures and results, read its audit plan and working papers, ask group management about the investee's results, or read the investee's interim statements. When the conditions are met, making reference to the investee's auditor is also possible.

<Picture name="box-maker" />

**Example:** Moon Bear carries its 30% of Acorn Cartons at \$2,400,000. Acorn's audited balance sheet at December 31, Year 1, shows equity of \$7,000,000, so Moon Bear's share is \$7,000,000 × 30% = \$2,100,000. The auditor's report on Acorn is unmodified, and the year-ends match. But the investment is **\$300,000** higher than the share of equity. Honeycomb & Hollow finds that Moon Bear paid that much more than its share of Acorn's book value because Acorn owns land worth more than its cost. It checks the price paid and the land's appraisal, and concludes that U.S. GAAP allows the difference.

<MultipleChoice id="MCQ-AUD-02065">

Polar Inc., a nonissuer, carries its 40% investment in Sloth Security at \$3,650,000 under the equity method. Sloth's audited balance sheet at the same date shows equity of \$8,000,000. What difference, if any, between the carrying amount and Polar's share of Sloth's equity should Polar's group auditor obtain evidence about?

- \$0
  > An audit of Sloth supports Sloth's equity. It says nothing about why Polar carries the investment at more than its share of that equity.
- \$180,000
  > This takes 40% of the \$450,000 difference. The share of equity has the 40% in it already.
- [o] \$450,000
  > Polar's share of Sloth's equity is \$8,000,000 × 40% = \$3,200,000, and the investment is carried at \$450,000 more.
- \$4,350,000
  > This compares the investment with all of Sloth's equity. Polar owns only 40% of it.

A group auditor that intends to use an investee's audited statements as evidence compares the carrying amount of the investment with the group's share of the investee's equity. Polar's share is \$8,000,000 × 40% = \$3,200,000, so the difference is \$3,650,000 - \$3,200,000 = \$450,000. If it is material, the auditor obtains evidence on what caused it and on whether the framework allows it. An investor may have paid more than book value, for example because the investee owned land worth more than its cost.

```drawing
id: FIG-AUD-00951
# The carrying amount is more than Polar's share
text: Two bars. Polar carries the investment at $3,650,000. Its 40% share of Sloth's $8,000,000 of equity is $3,200,000. The difference is $450,000.
stack max=3650000 Carrying amount
- gray 3650000 $3,650,000
stack max=3650000 40% of Sloth's $8,000,000 of equity
- gray 3200000 $3,200,000
- green 450000 __$450,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02066">

Bear Co., a nonissuer with a December 31 year-end, owns 30% of an investee whose latest audited statements are for the year ended June 30. The effect of the six months could be material. If Bear's group auditor intends to use those statements as evidence, what should it do about the dates?

- Nothing, since the investee's auditor issued an unmodified opinion
  > That opinion covers the investee's statements at June 30. It says nothing about what happened between then and December 31.
- Reject the statements, since the two year-ends have to be the same
  > Different year-ends do not rule out the use of the statements. They raise a question that the group auditor has to answer.
- Have the investee's auditor perform a second audit at December 31
  > Bear does not control the investee, and the standard does not call for a second audit.
- [o] Determine whether management has dealt with the difference
  > When the periods differ and the effect could be material, the group auditor determines whether management has dealt with the lack of comparability, and what that means for the report.

The group does not control an investee under the equity method, so it cannot choose the investee's year-end. If the group auditor uses the audited statements as evidence, it considers whether the difference in periods could be material. If so, it determines whether management has dealt with the lack of comparability, such as by adjusting for significant events in the six months. If management has not, the group auditor considers what that means for its report.

```drawing
id: FIG-AUD-00952
# Six months that the investee's audit does not cover
text: A timeline. June 30: Investee's audited statements. December 31: Bear's year-end. A period: What happened in these months?
timeline 0..12 pad=60
- 0 w=420 June 30 ;; Investee's audited statements
- 12 w=420 December 31 ;; Bear's year-end
- span green 0..12 What happened in these months?
```

</MultipleChoice>

### Dividing Responsibility Under PCAOB Standards {/* #dividing-responsibility-under-as-1206 */}

For an issuer, PCAOB standards cover the same decision, with rules of their own. The **lead auditor**, which signs the report, may divide responsibility with a **referred-to auditor** only if:

- The referred-to auditor has represented that it performed its audit and issued its report **under PCAOB standards**. An audit under GAAS alone is not enough.
- The lead auditor has determined that the firm knows the relevant requirements of the financial reporting framework, the PCAOB's standards, and the SEC's rules.
- The firm is **registered with the PCAOB** if its role in the group's audit is substantial, or if the unit it audits is itself an issuer, a broker, or a dealer.
- When the frameworks differ, one of the two auditors has audited the conversion adjustments, and the lead auditor's report says which.

The lead auditor tells the referred-to auditor **in writing** that it plans to divide responsibility, and it obtains written representations that the firm is independent under the PCAOB's and the SEC's rules and is licensed to practice. If it cannot divide responsibility, it performs the procedures itself, qualifies or disclaims an opinion, or withdraws.

The report shows the division in both the Opinion on the Financial Statements section and the Basis for Opinion section. It **names the referred-to auditor**, refers to its report, and gives the size of its part in dollars or percentages. Newmont's report, in [Issuers](../completing-the-audit-and-reporting/forming-an-opinion-and-reporting.md#issuers), shows the wording.

<MultipleChoice id="MCQ-AUD-02067">

The lead auditor of Grizzly Industries, an issuer, wants to divide responsibility with Birch & Burrow CPAs, which audits a subsidiary. Which of the following must be true of Birch & Burrow's audit?

- [o] It was performed and reported on under PCAOB standards
  > The lead auditor of an issuer may divide responsibility only if the other firm represents that it performed the audit and issued its report under PCAOB standards.
- It was performed under either GAAS or PCAOB standards
  > Either one is enough in a nonissuer's group audit. For an issuer, an audit under GAAS alone does not qualify.
- It was planned with a materiality that the lead auditor set
  > The lead auditor sets amounts for auditors that it supervises. A referred-to auditor performs its own audit.
- It was supervised and reviewed by the lead auditor
  > Supervision is the other way to work with another firm. When responsibility is divided, the opinion on that part rests on the other firm's report.

PCAOB standards let the lead auditor of an issuer divide responsibility with a referred-to auditor only under certain conditions. The first is the other firm's representation that it performed the audit and issued its report under PCAOB standards. The firm must also know the relevant requirements of the framework, the PCAOB, and the SEC, be registered with the PCAOB in some cases, and be independent and licensed. The AICPA's rule for a nonissuer is wider: an audit that met GAAS or PCAOB standards can support a reference.

```drawing
id: FIG-AUD-00953
# For an issuer, only one kind of audit will do
text: A table. PCAOB standards, Parent is an issuer: Yes; Parent is a nonissuer: Yes. GAAS alone, Parent is an issuer: No; Parent is a nonissuer: Yes. Can the parent's auditor refer to it?
table The other firm's audit followed | Parent is an issuer | Parent is a nonissuer
- PCAOB standards | __Yes__ | Yes
- GAAS alone | __=yellow No__ | Yes
small Can the parent's auditor refer to it?
[phone]
table Followed | Issuer | Nonissuer
- PCAOB standards | __Yes__ | Yes
- GAAS alone | __=yellow No__ | Yes
small Can the parent's auditor refer to it?
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02068">

The auditor of Panda Industries, an issuer, divides responsibility with Birch & Burrow CPAs, which audited a subsidiary. How should the auditor's report identify Birch & Burrow?

- By name, but only with its permission and with its report presented
  > Those are the AICPA's conditions for naming a referred-to auditor in a nonissuer's report. The PCAOB requires the name.
- [o] By name, with a reference to its report and the size of its part
  > The report names the firm, refers to its report, and gives the size of the part it audited, in dollars or percentages.
- As "other auditors", with the size of its part but without its name
  > This is what a nonissuer's report says when the conditions for naming the firm are not met. An issuer's report always names it.
- It should not mention Birch & Burrow at all
  > Silence is right for another auditor that the lead auditor supervises. Dividing responsibility has to show in the report.

When the lead auditor of an issuer divides responsibility, its report shows the division in both the Opinion on the Financial Statements section and the Basis for Opinion section. It names the referred-to auditor, refers to that firm's report, and gives the size of its part of the financial statements in dollars or percentages. A nonissuer's report also gives the size, but it names the firm only with the firm's permission and when the firm's report is presented too.

```drawing
id: FIG-AUD-00954
# An issuer's report always names the other firm
text: A table. The size of its part, Issuer: Yes; Nonissuer: Yes. The firm's name, Issuer: Yes; Nonissuer: Only with its permission and report.
table The report gives | Issuer | Nonissuer
- The size of its part | Yes | Yes
- The firm's name | __Yes__ | Only with its permission and report
[phone]
table It gives | Issuer | Nonissuer
- Size of its part | Yes | Yes
- Its name | __Yes__ | Sometimes
small A nonissuer's report needs the firm's permission, and the firm's report beside it.
```

</MultipleChoice>

## Carrying Out the Group Audit {/* #carrying-out-the-group-audit */}

The group engagement partner is responsible for the direction and supervision of every component auditor and for the review of its work, and gives more of all three where the work is on a significant risk, calls for significant judgment, or is done by a firm that the partner has not worked with before.

### What the Two Auditors Tell Each Other {/* #what-the-two-auditors-tell-each-other */}

Communication starts at planning and runs through the audit. If the component auditor in Ecuador found far more misstatements than anyone expected, Honeycomb & Hollow would want to know that week, since its materiality for the component rested on those expectations.

| The Group Auditor Tells the Component Auditor | The Component Auditor Tells the Group Auditor |
|---|---|
| Its responsibilities, the work to do, and when | That it will cooperate, and whether the work was done as asked |
| The ethical requirements for the group audit, including independence | Whether it complied with them |
| Significant risks and other matters that bear on its own risk assessment | Risks that the group auditor did not know of |
| Related parties that are known | Related parties that were **not** known |
| Events or conditions that may raise substantial doubt about going concern | Any that it finds at the component |
| Component performance materiality and the threshold for communicating misstatements | Corrected **and** uncorrected misstatements above the threshold |
| A request to report subsequent events | Subsequent events that may call for adjustment or disclosure |
| | Signs of management bias, fraud or suspected fraud, noncompliance with laws, and control deficiencies |
| | Which financial information it worked on, and its overall findings and conclusions |

The group auditor checks that the financial information the component auditor worked on is the **same information** that went into the consolidation. Work on a trial balance that was changed afterward is not evidence about the final numbers.

<Picture name="ecuador-store" />

**Example:** Honeycomb & Hollow's instructions to the auditor in Ecuador fit on one page. The work is inventory: attend the count on December 31, choose the lots to count, and trace the counts to the list. Performance materiality for the component is \$250,000, and misstatements above \$40,000 are reported. One related party is known, a farm that belongs to the warehouse manager's family. The report is due on February 10.

<MultipleChoice id="MCQ-AUD-02069">

The group auditor of Cub Entertainment, a nonissuer, sets \$30,000 as the threshold for communicating misstatements. At a subsidiary, the component auditor finds misstatements of \$18,000, \$45,000, and \$70,000. Local management corrects only the \$45,000 one. What total amount of misstatements should the component auditor communicate to the group auditor?

- \$70,000
  > This leaves out the \$45,000, because it was corrected. Corrected misstatements above the threshold are communicated too.
- \$88,000
  > This adds the two uncorrected misstatements. The \$18,000 one is below the threshold, and the corrected one is missing.
- [o] \$115,000
  > The \$45,000 and the \$70,000 are both above the threshold. The component auditor communicates both, corrected or not.
- \$133,000
  > This includes all three. The \$18,000 one is below the threshold that the group auditor set.

The component auditor communicates corrected and uncorrected misstatements above the threshold that the group auditor set. That gives \$45,000 + \$70,000 = \$115,000. The \$18,000 is below \$30,000, so it stays out. The corrected one matters even though the numbers are now right: it tells the group auditor that the subsidiary's own controls did not stop the error, and the same error may have occurred at other components.

```drawing
id: FIG-AUD-00955
# Over the threshold, corrected or not
text: Three bars with a mark at the threshold of $30,000. The $18,000 misstatement is below it. The $45,000 one, which was corrected, and the $70,000 one are above it, so the component auditor communicates $115,000.
stack max=80000 First
- gray 18000 $18,000
- (mark) 30000 Threshold: $30,000
stack max=80000 Second, corrected
- green 45000 $45,000
stack max=80000 Third
- green 70000 $70,000
small Communicate $45,000 + $70,000 = $115,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02070">

A component auditor tested the trial balance of a subsidiary of Bear Co., a nonissuer. The subsidiary then recorded several more entries, and the changed balances went into Bear's consolidation. What does this mean for the group auditor?

- The work still stands, since it was finished on time and as asked
  > The work was done as asked, but on other numbers. What matters is whether it supports the ones in the group statements.
- The component auditor becomes responsible for the changed balances
  > The group engagement partner is responsible for the group audit, including the evidence on the final numbers.
- The auditor's report on the group should describe the later entries
  > The auditor's report is not the place for this. The group auditor needs evidence on the changed balances.
- [o] The work may not support the balances in the group statements
  > The component auditor's evidence is about the earlier trial balance. The entries recorded since then have not been tested.

The group auditor checks that the financial information on which the component auditor worked is the same information that went into the consolidation. Here it is not. Evidence about a trial balance that was changed afterward does not cover the final numbers, so someone has to test the later entries. They deserve attention for another reason as well: an entry that is recorded after the auditor has finished is one that nobody expected the auditor to see.

```drawing
id: FIG-AUD-00956
# The tests stopped before the numbers did
text: A timeline. Trial balance. Tests end. More entries: Not tested. Consolidation. A period: Covered by the work.
timeline 0..3 pad=60
- 0 w=300 Trial balance
- 1 w=300 Tests end
- 2 w=300 More entries ;; __=yellow Not tested__
- 3 w=300 Consolidation
- span green 0..1 Covered by the work
```

</MultipleChoice>

### Testing the Consolidation {/* #testing-the-consolidation */}

Every component can be right and the group still wrong, because the consolidation has risks of its own. The group auditor is responsible for testing it:

- **Is everyone in?** The group auditor evaluates whether all the entities and business units that the framework requires are included, such as a company bought during the year.
- **Are the adjustments right?** It evaluates whether consolidation adjustments and reclassifications are appropriate, complete, and accurate. Many are made in a spreadsheet, after the usual systems and controls have done their work, so an error there may meet no control at all.
- **Is anyone leaning on the numbers?** It evaluates whether management's judgments show signs of bias, and it responds to the risk of fraud. A late adjustment at headquarters is an easy place to move earnings.
- **Do the policies and dates match?** If a component uses other accounting policies or another year-end, the group auditor evaluates whether its numbers were adjusted properly.
- **Is the group's business with itself out?** Sales between members of the group, the balances they owe each other, and the profit on goods that have not yet left the group must be eliminated.

<Picture name="warehouse" />

**Example:** Since May, Moon Bear Ecuador has sold beans to the factory at a price that includes a gross profit of 20%. On December 31, the factory still holds \$600,000 of them, unused. To the group, those beans have only moved from one of its warehouses to another, so the profit on them has not been earned: \$600,000 × 20% = \$120,000. Moon Bear's spreadsheet eliminates the sales between the two companies but not this profit, so the group's inventory and profit are both overstated by **\$120,000**. Each company's own books are right, so only a test of the consolidation finds it.

```drawing
id: FIG-AUD-00221
# To the group, the beans only moved
text: Moon Bear Ecuador sold cocoa beans to the factory at a gross profit of 20%, and on December 31 the factory still holds $600,000 of them. The group has not sold them to anyone outside, so $120,000 of profit has not been earned and has to be eliminated.
slide: aud/8.12/add
svg h=440
<picture name="beans" x="250" y="240" width="250" height="230" />
<picture name="chocolate-line" x="1330" y="240" width="250" height="230" />
<road y="140" from="430" to="1150" around="790" />
<text x="790" y="152" text-anchor="middle">$600,000</text>
<text x="250" y="300" text-anchor="middle" font-weight="500">Moon Bear Ecuador</text>
<text class="ax" x="250" y="346" text-anchor="middle">Sold them at a 20% profit</text>
<text x="1330" y="300" text-anchor="middle" font-weight="500">The factory</text>
<text class="ax" x="1330" y="346" text-anchor="middle">Still holds them</text>
<text x="790" y="420" text-anchor="middle">$600,000 × 20% = $120,000 not earned yet</text>
[phone]
svg w=760 h=560
<picture name="beans" x="160" y="230" width="220" height="210" />
<picture name="chocolate-line" x="600" y="230" width="220" height="210" />
<road y="120" from="290" to="480" />
<text x="160" y="290" text-anchor="middle" font-weight="500">Moon Bear</text>
<text x="160" y="334" text-anchor="middle" font-weight="500">Ecuador</text>
<text x="600" y="290" text-anchor="middle" font-weight="500">The factory</text>
<text class="ax" x="600" y="334" text-anchor="middle">Holds $600,000</text>
<text x="0" y="440">$600,000 × 20% = $120,000</text>
<text class="ax" x="0" y="490">Profit that the group has not earned yet</text>
```

<MultipleChoice id="MCQ-AUD-02071">

During the year, a subsidiary of Panda Industries, a nonissuer, sold goods to its parent for \$2,000,000, at a gross profit of 25% of the selling price. At year-end, the parent still holds \$560,000 of them. Management eliminated the sales but no profit. By what amount is the group's inventory overstated?

- \$112,000
  > This reads the 25% as a markup on cost: \$560,000 × 25/125. The profit is stated as a percentage of the selling price.
- [o] \$140,000
  > The profit in the goods still on hand is \$560,000 × 25% = \$140,000, and the group has not earned it yet.
- \$500,000
  > This is the profit on all of the sales, \$2,000,000 × 25%. The goods that the parent has sold to customers are no longer in inventory.
- \$560,000
  > This removes all of the goods. They belong in the group's inventory, at what they cost the group.

To the group, goods that a subsidiary sold to its parent have only moved from one place to another. Until the parent sells them to someone outside, the subsidiary's profit has not been earned, and it must be eliminated from inventory. The parent holds goods with a transfer price of \$560,000, of which 25%, or \$140,000, is profit, so they cost the group \$420,000. The books of the subsidiary and of the parent can both be right, so only a test of the consolidation finds this error.

```drawing
id: FIG-AUD-00957
# A quarter of the goods' price is unearned profit
text: A bar. Goods the parent still holds: $560,000: $420,000 (what they cost the group) and $140,000 (profit to eliminate).
stack max=560000 Goods the parent still holds: $560,000
- gray 420000 $420,000 ;; What they cost the group
- green 140000 $140,000 ;; __Profit to eliminate__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02072">

Which of the following procedures best addresses the risk that a company bought during the year was left out of the consolidated statements of Kodiak Partners, a nonissuer?

- [o] Comparing purchase agreements with the list of included entities
  > The agreements come from outside the consolidation, so a company that was bought but is missing from the list will show up.
- Recomputing the eliminations between the entities that are included
  > This tests the accuracy of adjustments for entities that are already in. It cannot find one that is missing.
- Agreeing the consolidated totals to the draft financial statements
  > The totals and the statements would agree with each other even if both left the company out.
- Reviewing the component auditors' reports on their subsidiaries
  > Those reports cover the components that the group auditor knew about. No one was asked to report on a company that was missed.

The group auditor evaluates whether all of the entities and business units that the framework requires are included in the group statements. The risk is one of completeness, so the test has to start outside the consolidation, from a source that would show the purchase, such as agreements, minutes, or payments, and end at the list of consolidated entities. A test that starts from the consolidation itself can show that what is there is right, but not that something is missing.

```drawing
id: FIG-AUD-00958
# A missing company shows only from outside the list
text: Two lists. The purchase agreements include one for a company that is not among the consolidated entities. Going from the agreements to the list finds it. Starting from the list never would.
svg h=350
<text x="0" y="38" font-weight="600">Purchase agreements</text><path d="M0 58H560" stroke="var(--text)" stroke-width="3" /><text x="1120" y="38">Consolidated entities</text><path d="M1120 58H1680" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="560" height="40" fill="var(--line)" /><rect x="1120" y="78" width="560" height="40" fill="var(--line)" /><path d="M574 98H1106M1092 86L1106 98L1092 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="560" height="40" fill="var(--line)" /><rect x="1120" y="134" width="560" height="40" fill="var(--line)" /><path d="M574 154H1106M1092 142L1106 154L1092 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="560" height="40" fill="var(--green)" /><rect x="1122" y="192" width="556" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><path d="M574 210H1106M1092 198L1106 210L1092 222" fill="none" stroke="var(--green)" stroke-width="4" /><rect x="0" y="246" width="560" height="40" fill="var(--line)" /><rect x="1120" y="246" width="560" height="40" fill="var(--line)" /><path d="M574 266H1106M1092 254L1106 266L1092 278" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="302" width="560" height="40" fill="var(--line)" /><rect x="1120" y="302" width="560" height="40" fill="var(--line)" /><path d="M574 322H1106M1092 310L1106 322L1092 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small Starting from the consolidation, no one would look for the missing one.
[phone]
svg h=350
<text x="0" y="38" font-weight="600">Purchase agreements</text><path d="M0 58H290" stroke="var(--text)" stroke-width="3" /><text x="470" y="38">Consolidated entities</text><path d="M470 58H760" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="290" height="40" fill="var(--line)" /><rect x="470" y="78" width="290" height="40" fill="var(--line)" /><path d="M304 98H456M442 86L456 98L442 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="290" height="40" fill="var(--line)" /><rect x="470" y="134" width="290" height="40" fill="var(--line)" /><path d="M304 154H456M442 142L456 154L442 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="290" height="40" fill="var(--green)" /><rect x="472" y="192" width="286" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><path d="M304 210H456M442 198L456 210L442 222" fill="none" stroke="var(--green)" stroke-width="4" /><rect x="0" y="246" width="290" height="40" fill="var(--line)" /><rect x="470" y="246" width="290" height="40" fill="var(--line)" /><path d="M304 266H456M442 254L456 266L442 278" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="302" width="290" height="40" fill="var(--line)" /><rect x="470" y="302" width="290" height="40" fill="var(--line)" /><path d="M304 322H456M442 310L456 322L442 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small Starting from the consolidation, no one would look for the missing one.
```

</MultipleChoice>

### Reviewing a Component Auditor's Work {/* #reviewing-a-component-auditors-work */}

The group auditor does not simply file the component auditor's report. It discusses the significant findings with the component auditor, component management, or group management. It evaluates whether the communications are adequate for its purposes. And it determines whether, and how far, to **review more of the component auditor's working papers**. Three things drive that decision:

- The nature, timing, and extent of the work that the component auditor performed
- Its competence and capabilities
- The direction, supervision, and review that it has had so far

At the end, the group auditor adds up all the uncorrected misstatements, those found by component auditors, by its own team, and in the consolidation, and evaluates them against materiality for the **group**, not for any component. It also considers whether there is any place where it could not get enough evidence.

<MultipleChoice id="MCQ-AUD-02073">

Which of the following facts would most likely lead the group auditor of Bear Co., a nonissuer, to review more of a component auditor's working papers?

- The firm tested a routine balance that calls for little judgment
  > Simple work on a low risk leaves less that could go wrong, so it calls for less review.
- The firm's work was supervised closely while it was being done
  > Direction and supervision that have already happened reduce what is left to review at the end.
- The firm did sound work for the group in several earlier audits
  > Proven competence is a reason to review less, not more.
- [o] The firm is new to the group and tested a significant estimate
  > The group auditor has no experience of the firm's work, and an estimate takes judgment. Both point to more review.

The group auditor determines whether, and how far, to review more of a component auditor's working papers. Three things drive the decision: the nature, timing, and extent of the work that the component auditor performed; its competence and capabilities; and the direction, supervision, and review that it has had so far. A firm that nobody on the team has worked with, on a matter that calls for significant judgment, scores high on two of the three.

```drawing
id: FIG-AUD-00959
# Three things that call for a closer look
text: A table. The work, Less review: A routine balance; More review: A significant estimate. The firm, Less review: Known for sound work; More review: New to the group. Supervision so far, Less review: Close; More review: Little.
table What drives it | Less review | More review
- The work | A routine balance | __A significant estimate__
- The firm | Known for sound work | __New to the group__
- Supervision so far | Close | Little
[phone]
table | Less | More
- The work | Routine | __An estimate__
- The firm | Known | __New__
- Supervision | Close | Little
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02074">

In the group audit of Sloth Security, a nonissuer, group materiality is \$600,000, group performance materiality is \$450,000, and component performance materiality is \$300,000. Income is overstated by \$260,000 at one subsidiary, \$210,000 at another, and \$180,000 in the consolidation, and none of it is corrected. Which conclusion is appropriate?

- Not material, since neither subsidiary's amount exceeds \$300,000
  > Component performance materiality is for planning the work at a component. It is not the measure for the group statements.
- Not material, since the two subsidiaries' total is below \$600,000
  > The two come to \$470,000, but this leaves out the \$180,000 that was found in the consolidation.
- [o] Material, since the total of all three amounts exceeds \$600,000
  > The three come to \$650,000, which is above materiality for the group as a whole.
- Material, since the two subsidiaries' total exceeds \$450,000
  > Performance materiality is set for planning the tests. Uncorrected misstatements are evaluated against materiality, and all of them are counted.

At the end of the audit, the group auditor adds up all of the uncorrected misstatements, whether a component auditor, its own team, or a test of the consolidation found them, and evaluates them against materiality for the group. Here, \$260,000 + \$210,000 + \$180,000 = \$650,000, which exceeds \$600,000, so the statements are materially misstated unless management corrects enough of it. No single amount is material. Only the total shows the problem, which is why the group auditor needs to hear of each one.

```drawing
id: FIG-AUD-00960
# Only the third amount takes the total past the line
text: A bar. Total: $650,000: $260,000 (one subsidiary), $210,000 (another), $180,000 (consolidation) and $600,000 is material.
stack max=720000 Total: $650,000 | phone: stack max=860000 Total: $650,000
- gray 260000 $260,000 ;; One subsidiary
- gray 210000 $210,000 ;; Another
- green 180000 $180,000 ;; Consolidation
- (mark) 600000 $600,000 is material
```

</MultipleChoice>

### Documenting the Group Audit {/* #documenting-the-group-audit */}

<Picture name="three-folders" />

An experienced auditor with no connection to the audit should be able to understand the work done, the evidence obtained, and the conclusions reached. For a group audit, the file also includes:

- Significant restrictions on access to people or information, and how they were dealt with
- The basis for determining the components, component performance materiality, and the threshold
- The basis for concluding that each component auditor has the competence, capabilities, and time for its work
- The direction and supervision of component auditors and the review of their work: what was done, when, and how much
- Communications with component auditors, and the group auditor's evaluation of findings that could be material to the group
- For a referred-to auditor, the component's financial statements, the firm's report on them, the basis for making reference, and the communications with the firm

The component auditor's own working papers ordinarily do not have to be copied into the group auditor's file.

<Picture name="board" />

The group auditor also gives **those charged with governance** of the group an overview of the work at the components, how it plans to be involved in the component auditors' work, and the basis for any decision to make reference. Later, it tells them about any concern over the quality of a component auditor's work, any limit on the audit such as blocked access, and fraud involving group or component management.

<MultipleChoice id="MCQ-AUD-02075">

A component auditor took part in the group audit of Grizzly Inc., a nonissuer. Which of the following should the group auditor's documentation include?

- [o] The basis for choosing the components and their performance materiality
  > Both are judgments that shape the whole audit, so the file has to show the reasons for them.
- A complete copy of the working papers that the component auditor prepared
  > The component auditor's own working papers ordinarily do not have to be copied into the group auditor's file.
- The component auditor's own opinion on Grizzly's group financial statements
  > Only the group auditor expresses an opinion on the group. A component auditor reports its findings and conclusions on the work it did.
- The component auditor's agreement to share responsibility for the opinion
  > A component auditor never shares responsibility for the opinion. It is on the engagement team, and the group engagement partner takes full responsibility.

An experienced auditor with no connection to the audit should be able to understand the work, the evidence, and the conclusions from the file. In a group audit, that includes the basis for determining the components, component performance materiality, and the threshold for misstatements; the basis for concluding that each component auditor is competent; the direction, supervision, and review of its work; the communications with it; and any significant restrictions on access. The component auditor's own papers stay in its own file.

```drawing
id: FIG-AUD-00961
# Two auditors, and a file for each
text: The group auditor's file: Why these components; Each one's performance materiality; How the work was supervised. The component auditor's file: Its working papers.
buckets
- __The group auditor's file__
  - Why these components
  - Each one's performance materiality
  - How the work was supervised
- The component auditor's file
  - Its working papers
```

</MultipleChoice>

## When a Component Auditor Falls Short {/* #when-a-component-auditor-falls-short */}

Before involving a component auditor, the group engagement partner determines whether it understands and will comply with the ethical requirements that apply to the group audit, including independence, and whether it has the competence and capabilities the work calls for. The two kinds of shortfall are handled differently.

A lack of independence cannot be cured by more involvement. If a component auditor is not independent under the requirements that apply to the group audit, and the ethics rules offer no satisfactory way to address the breach, the group auditor cannot use its work, and it cannot make reference to that firm's audit either. It obtains the evidence on the component another way, with its own team or with a different component auditor that is independent.

<Picture name="visits-store" />

Concerns about competence depend on how serious they are. Serious concerns also rule out using the component auditor's work. Less serious concerns, such as a firm with little experience in the component's industry, can often be overcome by more involvement: more detailed instructions, more frequent communication, visits to the component auditor, and review of more of its working papers. The group auditor can also perform more of the procedures itself.

**Example:** When selecting a component auditor in Ecuador for Moon Bear Chocolate's newly acquired subsidiary, Honeycomb & Hollow evaluates two local firms. The first firm holds shares of Moon Bear Chocolate, which impairs its independence for the group audit, so Honeycomb cannot use its work or refer to its audit. The second firm is independent and capable but has never audited a cocoa-exporting business, a less serious concern that Honeycomb addresses by sending more detailed instructions and reviewing more of its working papers.

```drawing
id: FIG-AUD-00222
# Which component auditors can be used
text: Two questions about a component auditor under AICPA auditing standards. If it is not independent, the group auditor cannot use its work or refer to its audit, as with the first local firm in Ecuador that holds shares of Moon Bear Chocolate. If it is independent but there are serious concerns about its competence, the group auditor cannot use its work either. Less serious concerns, such as those about the second firm, which has never audited a cocoa exporter, call for more involvement.
slide: aud/8.11/check
fork
- Is it independent? | No > Cannot use or refer to its work ;; First local firm
- Are there serious concerns about its competence? | Yes > Cannot use its work
- (end) Use its work, as for the second local firm
small With more involvement in its work if needed
[phone]
fork
- Is it independent? | No > Cannot use its work ;; First local firm
- Are there serious concerns about its competence? | Yes > Cannot use its work
- (end) Use its work: second local firm
small With more involvement in its work if needed
```

<MultipleChoice id="MCQ-AUD-00594">

The group engagement partner for Panda Industries, a nonissuer, planned to use a Mexican firm as the component auditor for a subsidiary but learns that the firm's direct financial interest in Panda impairs its independence. Which of the following should the group auditor do?

- Use the firm's work after reviewing all of its working papers on the subsidiary
  > More involvement can address less serious concerns about competence, not a lack of independence. Reviewing every working paper does not make the firm independent.
- Use the firm's work and disclose the impairment in the group auditor's report
  > The report does not mention component auditors, and disclosing the problem would not cure it. A component auditor that is not independent cannot be used.
- Make reference to the firm's audit of the subsidiary in the group auditor's report
  > Making reference also requires the other firm to be independent. A lack of independence rules out both using the firm's work and making reference to its audit.
- [o] Obtain evidence on the subsidiary without using the firm's work
  > A lack of independence cannot be cured by direction, supervision, or review, so the group auditor obtains the evidence another way, with its own team or an independent component auditor.

The group engagement partner determines whether each component auditor understands and will comply with the ethical requirements that apply to the group audit, including independence. A lack of independence cannot be overcome by directing, supervising, and reviewing the work, and it also rules out making reference. The group auditor therefore obtains evidence on the Mexican subsidiary another way, with its own team or a different component auditor that is independent.

```drawing
id: FIG-AUD-00962
# A firm that is not independent is out both ways
text: The Mexican firm owns part of Panda: Cannot use its work: As a component auditor; Cannot refer to it: As a referred-to auditor.
tree
- The Mexican firm owns part of Panda
  - __=yellow Cannot use its work__ ;; As a component auditor
  - __=yellow Cannot refer to it__ ;; As a referred-to auditor
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00595">

The group engagement partner for Bear Co., a nonissuer, finds that a Canadian component auditor is independent and experienced but has never audited an entity in the subsidiary's industry. The partner concludes that this concern is not serious. Which of the following responses is most appropriate?

- [o] Become more involved in its work, such as by reviewing more of its working papers
  > Less serious concerns about a component auditor's competence, such as a lack of industry experience, can often be overcome by more involvement: more detailed instructions, more frequent communication, and review of more of its work.
- Replace the firm, because any concern about competence rules out using its work
  > Only serious concerns about competence, or a lack of independence, rule out using a component auditor's work. A less serious concern can be addressed through more involvement.
- Make reference to the firm in the group auditor's report on Bear's statements
  > A component auditor is part of the engagement team and is not mentioned in the report. Making reference applies only to a referred-to auditor that has issued its own audit report on the component's statements.
- Let the firm set component performance materiality equal to group performance materiality
  > The group auditor sets component performance materiality, and it must be lower than group performance materiality to address aggregation risk. Raising it would not respond to a competence concern anyway.

The group auditor evaluates whether each component auditor has the competence and capabilities the work calls for. A lack of independence or a serious concern about competence rules out using the firm's work, but a less serious concern, such as no experience in the component's industry, can often be overcome by more involvement: more detailed instructions, more frequent communication, visits, and review of more of the component auditor's working papers. The component auditor stays on the engagement team, so the report does not mention it.

```drawing
id: FIG-AUD-00963
# More involvement can cure a small doubt
text: Questions in order. Is the firm independent? If no: Do not use its work. Is the doubt about its competence serious? If yes: Do not use its work. At the end: Use it, and review more.
fork
- Is the firm independent? | No > Do not use its work
- Is the doubt about its competence serious? | Yes > Do not use its work
- (end) Use it, and review more
```

</MultipleChoice>

### When the Work Is Not Adequate {/* #when-the-work-is-not-adequate */}

A firm can be independent, competent, and still hand in work that does not hold up. If the group auditor concludes that a component auditor's work is **not adequate for its purposes**, it determines what additional procedures are needed and who performs them, the component auditor or the group auditor itself. The group auditor cannot accept the work and mention its weakness in the report, and it cannot turn the component auditor into a referred-to auditor to get out of the problem. A referred-to auditor is one that audited the component's financial statements and issued its own report.

<Picture name="picks-lots" />

**Example:** On February 10, the component auditor in Ecuador reports no misstatements in Moon Bear Ecuador's cocoa beans, which are on the books at \$2,700,000, or 4,500 sacks at \$600. The conclusion is clean, but a senior manager at Honeycomb & Hollow reviews the working papers and sees that the warehouse manager chose the 40 lots that were counted and also filled in the count sheets. Someone who wants to hide missing sacks would do exactly that, so the count is not evidence that the beans exist.

Honeycomb decides on a new count, with its own staff there and lots that its own staff choose. Working back from the date of the new count to December 31, it finds that only 3,600 sacks were in the warehouse at year-end:

- **Missing sacks:** 4,500 - 3,600 = 900
- **Overstatement of inventory and profit:** 900 × \$600 = **\$540,000**

That is more than twice the component's performance materiality, and it changes the answer for the group:

| Uncorrected Overstatement of Profit | With the First Count | With the New Count |
|---|---:|---:|
| **The factory:** sales recorded too early | \$160,000 | \$160,000 |
| **The consolidation:** profit still in inventory | 120,000 | 120,000 |
| **Moon Bear Ecuador:** missing beans | 0 | 540,000 |
| **Total** | **\$280,000** | **\$820,000** |
| Group materiality | \$800,000 | \$800,000 |

```drawing
id: FIG-AUD-00223
# The same group, with the first count and with the new one
text: Two bars on one scale, with a mark at group materiality of $800,000. With the first count, the misstatements are $160,000 at the factory and $120,000 in the consolidation, $280,000 in all, far below the mark. With the new count, $540,000 of missing beans is added, and the total of $820,000 passes it.
slide: aud/8.12/add/4
stack max=950000 With the first count: $280,000 | phone: stack max=1000000 With the first count: $280,000
- gray 160000 $160,000 ;; Factory
- gray 120000 $120,000 ;; Profit
- (mark) 800000 $800,000
stack max=950000 With the new count: $820,000 | phone: stack max=1000000 With the new count: $820,000
- gray 160000 $160,000 ;; Factory
- gray 120000 $120,000 ;; Profit
- green 540000 $540,000 ;; Missing beans
- (mark) 800000 $800,000
```

Without the review, Honeycomb would have compared \$280,000 with \$800,000 and stopped. With it, the total is material, although no single misstatement is. Honeycomb asks management to correct all three. It also asks who took the beans, because missing inventory and count sheets filled in by the person responsible for it are signs of possible fraud, and it tells those charged with governance.

<RealExample logos="deloitte" title="The clients picked the samples">

<Picture name="checklist" />

Deloitte's U.S. firm audits American companies that do business in China, and it had Deloitte's firm in China perform the audit work on those parts. In [an order of September 29, 2022](https://www.sec.gov/files/litigation/admin/2022/34-95938.pdf), the SEC found that people at the Chinese firm had asked clients to choose the items to be tested and to fill in the documents that showed the testing, "creating the risk that clients could strategically choose only supported samples." It found this in 12 audits, 9 of them component audits for the U.S. firm. In one of the 9, it happened at least 21 times, across 18 accounts. The Chinese firm agreed to pay \$20 million, without admitting or denying the findings. The testing was performed again, and it turned up no material misstatements. These were audits of issuers under PCAOB standards, and the lesson carries over to every group audit: a sample that the client picks is evidence of very little.

</RealExample>

<MultipleChoice id="MCQ-AUD-02076">

The group auditor of Panda Industries, a nonissuer, concludes that a component auditor's tests of a subsidiary's receivables are not adequate for the group audit. The component auditor is independent and competent. Which of the following should the group auditor do?

- Accept the tests, because the firm is independent and competent
  > Those qualities decide whether the group auditor can use the firm at all. They do not make a particular piece of work adequate.
- [o] Decide which further procedures are needed and who performs them
  > The group auditor determines what else is needed, and either the component auditor or its own team does it.
- Make reference to the component auditor in the report on the group
  > A referred-to auditor is one that audited the component's financial statements and issued its own report. A component auditor cannot be turned into one to get out of a problem.
- Use the tests, and state their limits in the report on the group
  > The report does not mention component auditors, and a disclosure does not replace missing evidence.

When a component auditor's work is not adequate for the group auditor's purposes, the evidence has to be completed. The group auditor determines what additional procedures are needed and whether the component auditor or the group auditor performs them. The group engagement partner takes full responsibility for the opinion, so the gap cannot be passed on to the component auditor or to the reader. If the evidence cannot be obtained at all, there is a scope limitation.

```drawing
id: FIG-AUD-00964
# A good firm can still leave a gap
text: Questions in order. Is the work adequate for the group audit? (The tests of receivables are not). If yes: Use it. Can more procedures fill the gap? If no: Scope limitation. At the end: Decide which, and who performs them.
fork
- Is the work adequate for the group audit? ;; The tests of receivables are not | Yes > Use it
- Can more procedures fill the gap? | No > Scope limitation
- (end) Decide which, and who performs them
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02077">

The group auditor of Cub Entertainment, a nonissuer, reviews a component auditor's confirmations of a subsidiary's receivables. Which of the following facts casts the most doubt on them as evidence?

- The component auditor mailed the requests from its own office
  > Keeping control of the requests makes confirmations more reliable. The client had no chance to change or hold back a letter.
- Two customers disagreed with their balances before the tests ended
  > Differences are a normal result. What matters is whether the component auditor followed them up.
- The component auditor sent a second request to customers who were silent
  > Following up on customers who do not reply is what the auditor should do.
- [o] The subsidiary's controller picked the customers to be confirmed
  > A controller with something to hide would leave out the balances that are wrong, so a clean result shows very little.

The auditor, not the client, chooses the items to test. If the person who is responsible for the balances picks the sample, that person can steer it away from the ones that do not exist, and the test can come out clean while the balance is wrong. The working papers may look complete, so the group auditor finds the problem only by asking how the items were chosen. The confirmations are not adequate, and the group auditor decides on further procedures, starting with a new selection.

```drawing
id: FIG-AUD-00965
# The controller can steer the test away from the bad ones
text: Small squares for the subsidiary's customers. Some have dashed outlines: they do not exist. The controller picks only from the real ones, so the test comes out clean.
svg h=190
<text x="0" y="56">Customers</text><text x="0" y="158">The controller's picks</text><rect x="460" y="10" width="72" height="72" fill="var(--line)" /><rect x="460" y="112" width="72" height="72" fill="var(--green)" /><rect x="560" y="10" width="72" height="72" fill="var(--line)" /><rect x="662" y="12" width="68" height="68" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="760" y="10" width="72" height="72" fill="var(--line)" /><rect x="760" y="112" width="72" height="72" fill="var(--green)" /><rect x="860" y="10" width="72" height="72" fill="var(--line)" /><rect x="960" y="10" width="72" height="72" fill="var(--line)" /><rect x="960" y="112" width="72" height="72" fill="var(--green)" /><rect x="1062" y="12" width="68" height="68" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="1160" y="10" width="72" height="72" fill="var(--line)" /><rect x="1260" y="10" width="72" height="72" fill="var(--line)" /><rect x="1260" y="112" width="72" height="72" fill="var(--green)" /><rect x="1362" y="12" width="68" height="68" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="1460" y="10" width="72" height="72" fill="var(--line)" /><rect x="1560" y="10" width="72" height="72" fill="var(--line)" /><rect x="1560" y="112" width="72" height="72" fill="var(--green)" />
small Dashed: customers that do not exist. None of them gets a request.
[phone]
svg h=224
<text x="0" y="40">Customers</text><text x="0" y="154">The controller's picks</text><rect x="0" y="56" width="48" height="48" fill="var(--line)" /><rect x="0" y="170" width="48" height="48" fill="var(--green)" /><rect x="62" y="56" width="48" height="48" fill="var(--line)" /><rect x="126" y="58" width="44" height="44" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="186" y="56" width="48" height="48" fill="var(--line)" /><rect x="186" y="170" width="48" height="48" fill="var(--green)" /><rect x="248" y="56" width="48" height="48" fill="var(--line)" /><rect x="310" y="56" width="48" height="48" fill="var(--line)" /><rect x="310" y="170" width="48" height="48" fill="var(--green)" /><rect x="374" y="58" width="44" height="44" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="434" y="56" width="48" height="48" fill="var(--line)" /><rect x="496" y="56" width="48" height="48" fill="var(--line)" /><rect x="496" y="170" width="48" height="48" fill="var(--green)" /><rect x="560" y="58" width="44" height="44" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="620" y="56" width="48" height="48" fill="var(--line)" /><rect x="682" y="56" width="48" height="48" fill="var(--line)" /><rect x="682" y="170" width="48" height="48" fill="var(--green)" />
small Dashed: customers that do not exist. None of them gets a request.
```

</MultipleChoice>

## Group Audits Under AICPA and PCAOB Standards {/* #group-audits-under-aicpa-and-pcaob-standards */}

<Picture name="law-books" />

For issuers, PCAOB standards address multi-location audits across their planning, materiality, supervision, and dividing-responsibility rules rather than in a single group audit standard. The core risk-based approach is much the same as under AICPA auditing standards, with different terminology and firmer requirements around written two-way communications, lead-auditor participation limits, PCAOB registration, and naming referred-to auditors in the report.

| Topic | AICPA (Nonissuers) | PCAOB (Issuers) |
|---|---|---|
| **The firm that signs** | Group auditor | Lead auditor |
| **A firm on the engagement team** | Component auditor | Other auditor |
| **A firm that the report refers to** | Referred-to auditor | Referred-to auditor |
| **The parts of the group** | Components, determined by the group auditor | Locations and business units |
| **Where to work** | By assessed risk | By the risk of material misstatement tied to each location or business unit |
| **Materiality for a part** | Component performance materiality, lower than group performance materiality | Tolerable misstatement for the location, lower than materiality for the financial statements as a whole |
| **Can this firm lead the audit?** | Partner determines whether enough evidence can reasonably be expected | Partner determines whether the firm's own participation is **sufficient to be lead auditor**. It ordinarily is not if referred-to auditors audit more than 50% of the company's assets or revenues |
| **Instructions and replies** | Two-way communication throughout the audit, not necessarily in writing | Specific items **in writing**, both ways |
| **Registration** | None | The other firm must be registered with the PCAOB if it plays a substantial role |
| **Naming the firm when making reference** | Only with its permission, and with its report presented | Always |

PCAOB supervision rules spell out what goes back and forth between the lead auditor and another auditor. The lead auditor tells the other auditor **in writing** the scope of its work, the identified risks of material misstatement that matter to it, its tolerable misstatement, and the amount below which misstatements are clearly trivial, if one is set. It gets a **written description** of the procedures that the other auditor plans, reviews it, and discusses any changes. At the end, it gets a **written affirmation** that the other auditor did the work as instructed or, if not, a description of what was not done and why. It reviews the working papers it asked for, and it decides whether more evidence is needed.

Before the work starts, PCAOB planning standards also require the lead auditor to get a written description of the other auditor's relationships with the company that could bear on independence, and written affirmations about its independence policies and about the knowledge, skill, and ability of the people assigned.

<MultipleChoice id="MCQ-AUD-02078">

In the audit of Grizzly Industries, an issuer, Honeycomb & Hollow LLP plans to divide responsibility with two other firms. One audits subsidiaries with 35% of Grizzly's assets, and the other audits subsidiaries with 22%. What do these percentages suggest about Honeycomb as lead auditor?

- [o] Its participation is ordinarily not sufficient, because 57% exceeds half
  > The referred-to auditors are counted together: 35% + 22% = 57%. Above 50% of assets or revenues, the firm's own participation is ordinarily not sufficient.
- Its participation is sufficient, because neither firm audits more than half
  > The PCAOB's test adds the referred-to auditors together. Each one alone is below 50%, but the two together are not.
- Its participation is sufficient, because both firms will be named in the report
  > Naming the firms is required when responsibility is divided. It adds nothing to Honeycomb's own share of the audit.
- Its participation is not sufficient unless it audits every subsidiary itself
  > PCAOB standards allow a lead auditor to divide responsibility. They ask whether its own part is large enough, not whether it is the whole.

For an issuer, the engagement partner determines whether the firm's participation is sufficient for it to be the lead auditor. Under PCAOB standards, it ordinarily is not if the referred-to auditors together audit more than 50% of the company's assets or revenues. Here they audit 57% of the assets, which leaves Honeycomb with 43%. To lead the audit, it would have to do more itself, or supervise one of the firms in place of dividing responsibility with it. The AICPA has no such percentage for a nonissuer.

```drawing
id: FIG-AUD-00966
# Honeycomb would audit less than half
text: A bar. Grizzly's assets: 43% (Honeycomb), 35% (one firm), 22% (other firm) and Half. The other two audit 35% + 22% = 57%.
stack max=100 Grizzly's assets
- green 43 43% ;; Honeycomb
- gray 35 35% ;; One firm
- gray 22 22% ;; Other firm
- (mark) 50 Half
small The other two audit 35% + 22% = 57%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02079">

Which of the following does the PCAOB require when the auditor of an issuer supervises another firm's work, although the AICPA does not require it for a component auditor in a nonissuer's group audit?

- An evaluation of whether the other firm is independent
  > Both sets of standards require this. A firm that is not independent cannot take part under either one.
- A limit for the other firm's tests that is below group materiality
  > Both have one. The AICPA calls it component performance materiality, and the PCAOB calls it tolerable misstatement for the location.
- [o] A written affirmation that the other firm did the work as instructed
  > PCAOB standards call for this affirmation in writing. The AICPA requires two-way communication, but not necessarily in writing.
- Direction and review of the other firm's work by the auditor that signs
  > Both require it. Under either set of standards, the firm that signs is responsible for the work.

The two approaches are much the same, but the PCAOB is firmer about paper. Under PCAOB standards, the lead auditor gives another auditor its instructions in writing, gets a written description of the procedures it plans, and at the end gets a written affirmation that it did the work as instructed or, if not, a description of what was not done and why. Under AICPA auditing standards, the group auditor and component auditors communicate in both directions throughout the audit, but not everything has to be in writing.

```drawing
id: FIG-AUD-00967
# The same steps, but the PCAOB wants them on paper
text: A table. Instructions to the firm, PCAOB: Yes; AICPA: Not always. The firm's planned procedures, PCAOB: Yes; AICPA: Not always. Affirmation at the end, PCAOB: Yes; AICPA: No.
table In writing | PCAOB | AICPA
- Instructions to the firm | Yes | Not always
- The firm's planned procedures | Yes | Not always
- Affirmation at the end | __Yes__ | No
[phone]
table In writing | PCAOB | AICPA
- Instructions | Yes | Not always
- Planned tests | Yes | Not always
- Affirmation | __Yes__ | No
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| **Group audit framework** | Risk-based; component auditors are engagement team members; component performance materiality is set below group performance materiality |
| **Components** | Entities, business units, or functions, as the group auditor determines; several can be one component |
| **Scoping** | By risk first; size is one factor among several |
| **Component performance materiality** | Set by the group auditor, below the group's; no formula; the total for all components may exceed the group's |
| **Consolidation** | The group auditor tests it: who is included, adjustments, policies and year-ends, and eliminations |
| **Inadequate work** | More procedures, by the component auditor or the group auditor; never a mention in the report |
| **Making reference** | To a referred-to auditor (under AICPA or PCAOB standards); the only way to divide responsibility |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00600">

Cub Entertainment's group engagement partner uses a component auditor, a member of the engagement team, to perform audit work on a subsidiary for the group audit of Cub, a nonissuer. Which of the following should the component auditor communicate to the group auditor?

- The component performance materiality it has chosen for the subsidiary
  > The group auditor sets component performance materiality, below group performance materiality, and communicates it to the component auditor, not the other way around.
- Its opinion on whether the group financial statements are fairly presented
  > The group engagement partner is responsible for the group audit and the report on the group statements. A component auditor performs work on a component and does not opine on the group.
- [o] The misstatements it identified in the subsidiary's financial information
  > Component auditors report back their findings, such as misstatements, control deficiencies, and fraud, so the group auditor can evaluate them for the group.
- The related parties that group management has identified across the group
  > Related parties identified by group management flow the other way: the group auditor shares them with component auditors so they can perform their work.

AICPA auditing standards call for two-way communication in a group audit. The group auditor tells component auditors what work is required, including the component performance materiality it has set below group performance materiality, and shares matters relevant to their work, such as related parties and events or conditions that may raise substantial doubt about going concern. Component auditors report back their findings, such as misstatements, control deficiencies, and fraud. The group engagement partner alone is responsible for the opinion on the group statements.

```drawing
id: FIG-AUD-00968
# What goes down to the component, and what comes back
text: From the group auditor: The work required; Component performance materiality; Related parties. From the component auditor: Misstatements; Control deficiencies; Fraud.
buckets
- From the group auditor
  - The work required
  - Component performance materiality
  - Related parties
- __From the component auditor__
  - Misstatements
  - Control deficiencies
  - Fraud
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02080">

Polar Inc., a nonissuer, accounts for its 25% investment in Sloth Security by the equity method. Another firm audits Sloth. Which of the following statements about the audit of Polar's group financial statements is correct?

- Sloth is outside the group audit, because Polar does not control it
  > Control decides whether Polar consolidates Sloth. The equity method also brings Sloth's results into the statements, so they are part of the group audit.
- [o] Sloth's results enter the statements, although Polar has no control
  > The equity method is part of the consolidation process, so the investment and Polar's share of Sloth's income are covered by the group audit.
- Sloth's auditor becomes a member of the engagement team for the group
  > An investee's auditor is on the team only if it performs work for the group audit. It audits Sloth for Sloth's own purposes.
- Polar's report must make reference to the audit of Sloth by the other firm
  > Making reference is a choice, and only when the conditions are met. The group auditor can use Sloth's audited statements as evidence instead.

Group financial statements include information that comes in through a consolidation process, and that covers the equity method as well as the consolidation of subsidiaries. So the group auditor needs evidence on Polar's investment and on its share of Sloth's income. Since Polar does not control Sloth, the group auditor may have no right to test Sloth's records. It can use Sloth's audited statements as evidence, if it reads them and the auditor's report and finds them satisfactory, or make reference to that audit when the conditions are met.

```drawing
id: FIG-AUD-00969
# No control, but its income is in Polar's statements
text: A bar. Sloth's income: 25% (in Polar's statements) and 75% (other owners).
stack max=100 Sloth's income
- green 25 25% ;; __In Polar's statements__
- gray 75 75% ;; Other owners
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00601">

The report on the group financial statements of Grizzly Inc., a nonissuer, will make reference to Birch & Burrow CPAs' audit of a subsidiary. Birch & Burrow has agreed to be named, but its report will not be presented with the group report. How should the group report refer to that audit?

- It should name Birch & Burrow, because the firm has given its permission
  > Permission is one of two conditions. A referred-to auditor is named only if it agrees and its report is presented with the group auditor's report.
- It should not mention the subsidiary's audit, since the opinion is unmodified
  > Silence fits a component auditor on the engagement team. Once the partner makes reference, the report must say that another auditor audited part of the group and give the size of that part.
- It should qualify the opinion on the portion of the group audited by Birch & Burrow
  > Making reference divides responsibility; it is not a modification of the opinion. The opinion on that part rests on the other auditor's report.
- [o] It should state that another auditor audited the subsidiary, and give its size
  > Making reference requires the report to say that part of the group was audited by another auditor and to give the size of that part, in dollar amounts or percentages. Without its report presented, Birch & Burrow is not named.

When the group auditor makes reference, its report says that part of the group was audited by another auditor and gives the size of that part, in dollar amounts or percentages, and the opinion on that part rests on the other auditor's report. Making reference divides responsibility, the one exception to the auditor's sole responsibility, but it does not modify the opinion. The referred-to auditor is named only when it gives permission and its report is presented with the group auditor's report. Here the second condition fails, so the report refers to another auditor without naming Birch & Burrow.

```drawing
id: FIG-AUD-00970
# The firm's name needs both conditions
text: Questions in order. Has the firm given its permission? (Birch & Burrow has). If no: "Another auditor". Is its report presented too? (It is not). If no: "Another auditor". At the end: Name the firm.
fork
- Has the firm given its permission? ;; Birch & Burrow has | No > "Another auditor"
- Is its report presented too? ;; It is not | No > __"Another auditor"__
- (end) Name the firm
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02081">

Birch & Burrow CPAs audited Sloth Security under GAAS and issued an unrestricted report. Every condition that does not depend on the auditing standards is met. For what kind of parent, if any, could the parent's auditor make reference to that audit?

- No parent, whether an issuer or not
  > An audit under GAAS supports a reference in a nonissuer's group audit.
- Only a parent that is an issuer
  > This reverses the two kinds of parent. The PCAOB's condition is the stricter one.
- [o] Only a parent that is a nonissuer
  > The AICPA accepts an audit under GAAS or PCAOB standards. For an issuer, the other firm has to have followed PCAOB standards.
- Any parent, whether an issuer or not
  > An audit under GAAS alone is not enough when the parent is an issuer.

The two sets of standards differ on which audit can support a reference. For a nonissuer, AICPA auditing standards accept one that met the relevant requirements of GAAS or that followed PCAOB standards. For an issuer, PCAOB standards let the lead auditor divide responsibility only if the referred-to auditor represents that it performed its audit and issued its report under PCAOB standards. If Sloth's parent is an issuer, its auditor has to perform the necessary procedures itself, qualify or disclaim an opinion, or withdraw, unless Sloth is audited under PCAOB standards.

```drawing
id: FIG-AUD-00971
# A GAAS report works for one kind of parent
text: Birch & Burrow's GAAS report: Nonissuer parent: Its auditor may refer to it; Issuer parent: Needs an audit under PCAOB standards.
tree
- Birch & Burrow's GAAS report
  - __Nonissuer parent__ ;; Its auditor may refer to it
  - Issuer parent ;; Needs an audit under PCAOB standards
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02082">

A component auditor reports that a subsidiary of Kodiak Partners, a nonissuer, overstated its inventory by \$240,000. The group auditor finds that Kodiak holds \$900,000 of goods bought from another subsidiary at a price that includes a 30% gross profit, which was not eliminated. If neither error is corrected, what total overstatement of profit should the group auditor evaluate?

- \$240,000
  > This counts only what the component auditor reported. Errors in the consolidation belong in the total as well.
- \$270,000
  > This counts only the profit that was not eliminated, \$900,000 × 30%. The subsidiary's own error overstates the group's profit too.
- [o] \$510,000
  > The subsidiary's error of \$240,000 and the unearned profit of \$270,000 both overstate the group's profit.
- \$1,140,000
  > This adds the full \$900,000 of goods. Only the 30% that is profit within the group has to be eliminated.

The group auditor adds up all of the uncorrected misstatements, whoever found them, and evaluates the total against materiality for the group. The first is the \$240,000 overstatement of inventory, which overstates profit as well. The second comes from the consolidation: Kodiak has not sold the goods outside the group, so the profit in them, \$900,000 × 30% = \$270,000, has not been earned. Together, \$240,000 + \$270,000 = \$510,000.

```drawing
id: FIG-AUD-00972
# One error below, and one in the consolidation
text: A bar. Profit overstated by $510,000: $240,000 (the subsidiary's inventory) and $270,000 (30% of $900,000).
stack max=510000 Profit overstated by $510,000
- gray 240000 $240,000 ;; The subsidiary's inventory
- green 270000 $270,000 ;; __30% of $900,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02083">

Component auditors in three countries work on the group audit of Sloth Security, a nonissuer. Which of the following should the group auditor communicate to those charged with governance of the group?

- The number of items that each component auditor will test
  > Details like this can make the audit predictable. Those charged with governance get an overview of the work.
- The misstatements that are clearly trivial to the group
  > Clearly trivial misstatements do not have to be communicated, even by a component auditor to the group auditor.
- The working papers of each component auditor
  > Working papers belong to the auditors who prepare them. They are not a communication to the client.
- [o] A concern about the quality of a component auditor's work
  > The group auditor tells those charged with governance about any such concern, since it bears on the audit that they oversee.

The group auditor gives those charged with governance of the group an overview of the work at the components, how it plans to be involved in the component auditors' work, and the basis for any decision to make reference. Later, it tells them about any concern over the quality of a component auditor's work, any limit on the audit, such as blocked access, and fraud that involves group or component management. It gives them what they need to oversee the audit, not the details of the tests.

```drawing
id: FIG-AUD-00973
# What the board needs, and what stays in the files
text: Tell those in charge: Doubts about a firm's work; Limits on the audit; Fraud. Leave out: Sample sizes; Trivial misstatements; Working papers.
buckets
- __Tell those in charge__
  - Doubts about a firm's work
  - Limits on the audit
  - Fraud
- Leave out
  - Sample sizes
  - Trivial misstatements
  - Working papers
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02084">

Birch & Burrow CPAs issued an unrestricted GAAS report on a subsidiary of Grizzly Inc., a nonissuer. The group engagement partner has serious concerns about the firm's competence. Which of the following may the group auditor do about the subsidiary?

- [o] Obtain the evidence itself, without using the firm's work
  > Serious concerns about competence rule out both using the firm as a component auditor and making reference to its audit.
- Make reference to the firm's audit, since its report is unrestricted
  > An unrestricted GAAS report meets two of the conditions. The partner also has to determine that the firm is competent.
- Use the firm as a component auditor, and review more of its work
  > More involvement is for concerns that are less serious, such as a lack of experience in the industry.
- Make reference to the firm's audit, and name the firm in the report
  > Naming the firm depends on its permission and on presenting its report. It does not cure a firm that is not competent.

Whichever way the group auditor works with another firm, the firm has to be independent and competent. Less serious concerns about a component auditor's competence can often be overcome by more involvement in its work, but serious ones cannot. They rule out making reference as well, even if the firm's report meets the conditions on standards and restrictions. The group auditor then obtains the evidence on the subsidiary another way, with its own team or with a different component auditor that is capable.

```drawing
id: FIG-AUD-00974
# A serious doubt closes both ways of using the firm
text: Questions in order. Is the firm independent? If no: Neither use nor refer. Is the doubt about its competence serious? (Here it is). If yes: Neither use nor refer. At the end: Use its work, or refer to its audit.
fork
- Is the firm independent? | No > Neither use nor refer
- Is the doubt about its competence serious? ;; Here it is | Yes > __Neither use nor refer__
- (end) Use its work, or refer to its audit
```

</MultipleChoice>
