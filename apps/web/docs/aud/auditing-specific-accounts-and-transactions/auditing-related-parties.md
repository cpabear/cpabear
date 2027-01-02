---
uid: aud-auditing-related-parties
description: "Auditing related parties: finding them and their transactions, responding to the risk, and reporting. Free AUD chapter with practice questions."
---

# Auditing Related Parties

<Picture name="sibling-deal" />

A related party transaction is a deal between an entity and someone who can influence it, such as an owner, an officer, or a company they control. Such deals are legal and often ordinary, but they may not be negotiated at arm's length, and they can be used to dress up results: a sale to a company owned by the CEO looks like revenue even if it will never be collected. The auditing difficulty is that management knows its related parties far better than the auditor does and may not volunteer them. This chapter follows AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers. It covers who counts as a related party, how the auditor identifies relationships and transactions, how the auditor responds to the transactions found, and the reporting and representation issues that follow.

---

## Who Is a Related Party {/* #who-is-a-related-party */}

Under ASC 850, related parties include the entity's affiliates and equity method investees, trusts for the benefit of employees (such as pension plans managed by management), **principal owners** (owners of more than 10% of the voting interests) and their immediate families, **management** and their immediate families, and any other party that can significantly influence the entity's policies, or be significantly influenced by it, so that one party might be prevented from fully pursuing its own interests.

<Picture name="banker" />

Importance alone does not make a party related. A customer that buys much of the entity's output, a bank that lends to it on ordinary terms, and a shareholder that owns 10% or less of the voting interests and has no other means of influence are not related parties unless they can significantly influence the entity's policies. Heavy dependence on one customer is a concentration that may call for disclosure under other guidance, not a related party relationship. A company that a member of management controls is different: that person's influence over both companies could keep them from dealing at arm's length, so the company is a related party.

```drawing
id: FIG-AUD-00310
# Being important does not make a party related
text: Four pictures. A customer that buys much of the output is not related, and neither is a bank that lends on ordinary terms. An owner with 12% of the votes is related, and so is the pension plan that management runs.
slide: aud/11.7/who
cards h=200
- ![supermarket] A big customer ;; Not related
- ![bank] The bank ;; Not related
- ![shares] An owner with 12% ;; __Related__
- ![retired] The pension plan ;; __Related__
```

The financial statements must disclose material related party transactions: the nature of the relationship, a description of the transactions, the dollar amounts, and the balances owed at year-end. A disclosure may say that a transaction was made on terms equivalent to an arm's-length transaction only if management can substantiate that claim.

Suppose that Bear Co. buys \$2,000,000 of parts during the year from a supplier that its CEO owns, and still owes \$300,000 of it at year-end:

```drawing
id: FIG-AUD-00311
# Bear's note gives four facts
text: A page from Bear Co.'s notes, with four lines. The relationship: a supplier that Bear's CEO owns. The transactions: purchases of parts. The amount: $2,000,000. The balance owed at year-end: $300,000.
slide: aud/11.7/note
[left 62]
doc Note 9: Related parties ;; Bear Co.
- Relationship | A supplier that the CEO owns
- Transactions | Purchases of parts
- Amount | $2,000,000
- Owed at year-end | $300,000
[right]
image notes 1:1 w=320
[phone]
doc Note 9: Related parties ;; Bear Co.
- Relationship | A supplier that the CEO owns
- Transactions | Purchases of parts
- Amount | $2,000,000
- Owed at year-end | $300,000
```

<MultipleChoice id="MCQ-AUD-00793">

During the audit of Bear Co.'s Year 1 financial statements, the auditor identifies the following parties that did business with Bear during the year. Which of them is a related party of Bear Co.?

- [o] A supplier wholly owned by Bear's chief financial officer
  > Bear's CFO is part of management and controls the supplier, so the CFO's influence over both companies could keep them from dealing at arm's length. Material purchases from it are related party transactions.
- A customer that buys 40% of Bear's output under annual contracts
  > Economic dependence on a major customer does not make the customer a related party. It is a concentration that may need disclosure under other guidance.
- An investor that holds 8% of Bear's voting stock and has no board seat
  > A principal owner holds more than 10% of the voting interests. An 8% holder with no other means of influence is not a related party.
- A bank that holds Bear's only long-term loan, made at market rates
  > A lender dealing with Bear on ordinary terms is not a related party, however large the loan. The loan is disclosed in the debt note, not as a related party transaction.

ASC 850 defines related parties by control and influence: affiliates, equity method investees, employee benefit trusts managed by management, principal owners (more than 10% of the voting interests), management and the immediate families of owners and management, and other parties that can significantly influence the entity or be significantly influenced by it. A supplier owned by Bear's CFO belongs in that group. The size or importance of a relationship does not by itself make a party related, so the major customer, the lender, and the 8% shareholder are not related parties.

</MultipleChoice>

### Disclosure Exceptions and Control Relationships {/* #disclosure-exceptions-and-control-relationships */}

Two rules adjust the disclosure requirement at its edges, one in each direction.

Some related party transactions need no disclosure. In consolidated financial statements, transactions between the parent and its subsidiaries are eliminated, so they are not disclosed there: a sale from Bear Co. to its wholly owned subsidiary never reaches the consolidated income statement. ASC 850 also excludes compensation arrangements, expense allowances, and similar items in the ordinary course of business, such as officers' salaries and travel reimbursements, although PCAOB standards still require an issuer's auditor to understand the company's arrangements with its executive officers, as the next section explains. Transactions with an equity method investee are not eliminated this way, so material ones are disclosed.

<RealExample logos="skechers" title="Relatives on the payroll">

<Picture name="sneakers" />

An issuer's proxy statement follows a rule of its own, and pay is not left out of it. The SEC requires a company to tell shareholders about dealings of more than \$120,000 with its executives and their families, and a relative's job can be one. In March 2024, the [SEC found](https://www.sec.gov/files/litigation/admin/2024/34-99693.pdf) that Skechers, the shoe company, had not reported several family ties, including a relative who earned \$486,790 in 2021. The SEC did not say that the pay was too high, only that shareholders should have been told. Skechers paid \$1.25 million, without admitting or denying the findings.

</RealExample>

Other relationships need disclosure even without transactions. When the entity and another company are under common ownership or management control, and that control could make the entity's results or financial position significantly different from what they would be if the two were independent, the notes disclose the nature of the control relationship even if the two companies did no business with each other during the year. The owner could, for example, steer customers or opportunities from one company to the other at any time.

**Example.** Grizzly Industries and Kodiak Partners are both wholly owned by the same investor, who also runs both companies. They had no transactions in Year 1, but the investor could shift work between them at any time. Grizzly's notes disclose that the two companies are under common control.

<MultipleChoice id="MCQ-AUD-00794">

Bear Co. prepares consolidated financial statements that include its wholly owned subsidiary, Cub Entertainment. During Year 1, Bear had each of the following material transactions. Which of them is exempt from related party disclosure in Bear's consolidated statements?

- Purchases of raw materials from Polar Inc., a 30% equity method investee
  > Transactions with an equity method investee are not eliminated in consolidation, and the investee is a related party, so material transactions with it are disclosed.
- A two-year, interest-free loan to Bear's chief operating officer
  > A loan to an officer is not an ordinary compensation arrangement, and its terms are far from market. It is a related party transaction that must be disclosed.
- Rent paid on a warehouse owned by Bear's chief executive officer
  > The CEO is part of management, so a lease from the CEO is a related party transaction, and the rent is disclosed whatever its terms.
- [o] Sales of finished goods to Cub at Bear's normal selling prices
  > Sales to a consolidated subsidiary are eliminated in preparing the consolidated statements, and transactions eliminated in consolidation need not be disclosed in those statements.

ASC 850 requires disclosure of material related party transactions, with two exceptions: transactions eliminated in preparing consolidated or combined statements, and compensation arrangements, expense allowances, and similar items in the ordinary course of business. Bear's sales to Cub are eliminated, so its consolidated statements need not disclose them, whatever the prices. Transactions with an equity method investee are not eliminated, and a loan to an officer and rent paid to the CEO are not ordinary compensation, so all three are disclosed.

```drawing
id: FIG-AUD-01253
# Sales to Cub disappear when the two are combined
text: A dashed frame stands for Bear's consolidated statements. Bear and Cub are both inside it, so the sales between them are eliminated. Polar, the CEO, and the chief operating officer are outside it, so Bear's transactions with each of them are disclosed.
svg h=560
<rect x="4" y="4" width="860" height="470" rx="8" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="14 10" />
<picture name="office" x="190" y="330" width="230" height="230" /><text x="190" y="400" text-anchor="middle" font-weight="500">Bear Co.</text>
<picture name="theater" x="680" y="330" width="230" height="230" /><text x="680" y="400" text-anchor="middle" font-weight="500">Cub</text>
<path d="M310 250H560" stroke="var(--quiet)" stroke-width="5" /><text x="435" y="222" text-anchor="middle">Eliminated</text>
<text class="ax" x="434" y="536" text-anchor="middle">Consolidated statements</text>
<path d="M1000 70V406" stroke="var(--green)" stroke-width="5" /><path d="M868 238H1000" stroke="var(--green)" stroke-width="5" />
<text x="1036" y="84">Materials bought from Polar</text><text x="1036" y="252">Rent paid to the CEO</text><text x="1036" y="420">Loan to an officer</text>
<text class="ax" x="1036" y="536">Left in, so disclosed</text>
[phone]
buckets
- Inside the consolidated group
  - Sales to Cub: eliminated
- Outside the group: __disclosed__
  - Materials bought from Polar
  - Rent paid to the CEO
  - Loan to an officer
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00795">

One individual owns all of Polar Inc. and Panda Industries and could significantly change Polar's results by moving customers and contracts between them. The companies did no business with each other during Year 1. What should Polar's Year 1 notes disclose about Panda?

- Nothing, because Polar and Panda had no transactions during the year
  > Disclosure of a control relationship does not depend on transactions. Common control that could significantly affect Polar's results is disclosed even when the companies did no business together.
- [o] The nature of the control relationship between the two companies
  > When common ownership or management control could make Polar's results or financial position significantly different from those of an independent company, the nature of the relationship is disclosed even without transactions.
- Panda's revenue, net income, and total assets for the year
  > Related party disclosures describe the relationship and any transactions with the related party. They do not require the related party's own financial results.
- A pro forma estimate of Polar's results as an independent company
  > ASC 850 requires disclosure of the nature of the control relationship, not an estimate of what Polar's results would have been without it.

Under ASC 850, when the reporting entity and another entity are under common ownership or management control, and that control could make the reporting entity's results or financial position significantly different from what they would be if the entities were autonomous, the nature of the control relationship is disclosed even though there are no transactions between them. The owner's ability to move business between the companies is exactly that kind of influence. The disclosure describes the relationship; it does not quantify its effects or report Panda's results.

</MultipleChoice>

---

## Identifying Related Parties and Their Transactions {/* #identifying-related-parties-and-their-transactions */}

<Picture name="boss" />

The auditor's work starts in risk assessment. The engagement team discusses how the entity could use related party transactions to misstate its financial statements or commit fraud. The auditor then asks management to identify its related parties, the nature of each relationship, and the transactions during the year, and obtains an understanding of the controls management uses to identify, authorize, approve, and record related party transactions.

Inquiry alone is not enough, because the risk is precisely that management will leave something out. Throughout the audit, the auditor stays alert for evidence of relationships management did not mention.

| Source | What it may reveal |
|---|---|
| **Board and committee minutes** | Approval of transactions with officers, directors, or affiliates |
| **Contracts, loan agreements, and guarantees** | Guarantees of an officer's personal debt, leases with entities owned by management |
| **Bank and legal confirmations** | Guarantees, pledged assets, or litigation involving related parties |
| **Conflict-of-interest questionnaires** | Officers' and directors' outside business interests |
| **Proxy statements and other SEC filings** (issuers) | Beneficial ownership and transactions with directors and officers |
| **Tax returns and ownership records** | Affiliated entities and owners |
| **Prior-year audit files and the predecessor auditor** | Related parties identified in earlier years |

Two kinds of transactions deserve special attention. **Significant unusual transactions** are those outside the normal course of business or otherwise unusual because of their timing, size, or nature, such as a large sale in the last week of the year with extended payment terms. The auditor evaluates their business purpose, because a transaction with no sensible business rationale may involve an undisclosed related party or be designed to misstate the financial statements. Under PCAOB standards, the auditor must also obtain an understanding of the company's financial relationships and transactions with its **executive officers**, such as employment and bonus arrangements, loans, and special perquisites, by reading employment contracts and the proxy statement, for example.

<Picture name="forgotten-tool" />

Other warning signs include prices or terms far from market (a loan to an officer at no interest, a purchase at twice the going rate), complex structures or entities with no apparent economic substance, and sales to or purchases from parties that share an address, owner, or officer with the entity.

Suppose that Cub Entertainment, which runs movie theaters, sells 40 old projectors to a company called Juniper LLC for \$600,000. They were on its books at \$150,000, so the sale adds a gain of \$450,000. The auditor reads the agreement line by line and asks whether a stranger would have signed it:

```drawing
id: FIG-AUD-00312
# Every line of Cub's sale raises a question
text: A sale agreement with five lines and a remark beside each. The date is December 29, two days before year-end. The price is $600,000, when a dealer would pay about $200,000. Payment is due in 18 months with no interest, so nobody has paid yet. The buyer is Juniper LLC, which was formed in November. Rosa Vega, the CEO, signed, and nobody else approved it.
slide: aud/11.7/strange
svg h=580
<rect x="10" y="2" width="820" height="562" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="50" y="70" font-weight="500">Sale agreement</text><path d="M50 104H790" stroke="var(--line)" stroke-width="3" />
<text x="50" y="178">Date</text><text x="790" y="178" text-anchor="end">December 29</text>
<text x="50" y="262">Price</text><text x="790" y="262" text-anchor="end">$600,000</text>
<text x="50" y="346">Payment</text><text x="790" y="346" text-anchor="end">In 18 months, no interest</text>
<text x="50" y="430">Buyer</text><text x="790" y="430" text-anchor="end">Juniper LLC</text>
<text x="50" y="514">Signed by</text><text x="790" y="514" text-anchor="end">Rosa Vega, CEO</text>
<text x="900" y="178">Two days before year-end</text>
<text x="900" y="262">A dealer would pay about $200,000</text>
<text x="900" y="346">Nobody has paid anything yet</text>
<text x="900" y="430">Formed in November</text>
<text x="900" y="514">Nobody else approved it</text>
[phone]
list
- December 29 ;; Two days before year-end
- A price of $600,000 ;; A dealer would pay about $200,000
- Payment in 18 months, no interest ;; Nobody has paid anything yet
- The buyer is Juniper LLC ;; Formed in November
- Signed by Rosa Vega, CEO ;; Nobody else approved it
```

<Picture name="related-party-hidden-string" />

Juniper is not on management's list of related parties, and Rosa Vega describes it as just a buyer. But Juniper's address in the state's records (14 Alder Lane) is also the address that Rosa gave for her brother, Leo Vega, on last year's conflict-of-interest questionnaire. Leo owns all of Juniper, while Rosa runs Cub and owns 60% of it, so Cub has sold to a related party that nobody told the auditor about:

```drawing
id: FIG-AUD-00313
# The buyer looks like a stranger until you ask who owns it
text: Cub Entertainment sold 40 projectors to Juniper LLC for $600,000. Above the two companies are two people. Rosa Vega runs Cub and owns 60% of it, and her brother Leo Vega owns all of Juniper. The two are siblings, so the companies are related.
slide: aud/11.7/behind
svg h=620
<picture name="theater" x="330" y="560" width="230" height="200" /><text x="330" y="610" text-anchor="middle" font-weight="500">Cub Entertainment</text>
<picture name="mailbox" x="1350" y="560" width="230" height="190" /><text x="1350" y="610" text-anchor="middle" font-weight="500">Juniper LLC</text>
<path d="M480 480H1210" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><text class="ax" x="845" y="534" text-anchor="middle">40 projectors, $600,000</text>
<picture name="brown-portrait" x="330" y="210" width="160" height="150" /><text x="330" y="36" text-anchor="middle" font-weight="500">Rosa Vega, CEO</text>
<path d="M330 226V350" stroke="var(--green)" stroke-width="6" /><text x="362" y="302">Runs it, owns 60%</text>
<picture name="brown-clerk" x="1350" y="210" width="160" height="150" /><text x="1350" y="36" text-anchor="middle" font-weight="500">Leo Vega</text>
<path d="M430 140H1250" stroke="var(--green)" stroke-width="6" /><text x="840" y="114" text-anchor="middle">Siblings</text>
<path d="M1350 226V350" stroke="var(--green)" stroke-width="6" /><text x="1318" y="302" text-anchor="end">Owns all of it</text>
[phone]
svg h=650
<picture name="theater" x="170" y="556" width="210" height="180" /><text x="170" y="606" text-anchor="middle" font-weight="500">Cub</text>
<picture name="mailbox" x="650" y="556" width="210" height="174" /><text x="650" y="606" text-anchor="middle" font-weight="500">Juniper LLC</text>
<path d="M300 476H530" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><text class="ax" x="410" y="526" text-anchor="middle">$600,000</text>
<picture name="brown-portrait" x="170" y="196" width="146" height="138" /><text x="170" y="36" text-anchor="middle" font-weight="500">Rosa Vega</text>
<path d="M170 212V364" stroke="var(--green)" stroke-width="6" /><text x="202" y="302">Runs it, 60%</text>
<picture name="brown-clerk" x="650" y="196" width="146" height="138" /><text x="650" y="36" text-anchor="middle" font-weight="500">Leo Vega</text>
<path d="M262 132H558" stroke="var(--green)" stroke-width="6" /><text x="410" y="112" text-anchor="middle">Siblings</text>
<path d="M650 212V364" stroke="var(--green)" stroke-width="6" /><text x="618" y="302" text-anchor="end">Owns it</text>
```

A deal with a stranger can hide one too. In October 2005, Refco, a broker, [announced](https://www.sec.gov/Archives/edgar/data/0001321746/000110465905048112/a05-17426_1ex99d2.htm) that it had been owed about \$430 million by a company that its own chief executive controlled. The balance had not shown at the end of its quarters and years. The [SEC said](https://www.sec.gov/litigation/litreleases/lr-20460) that just before those dates, short-term loans moved the debt to somebody else, and that a few days later they were reversed. The chief executive pleaded guilty to criminal charges in 2008. A large loan to an unknown company that begins just before year-end and is undone just after it has no obvious business purpose. That is the reason to ask who is behind it, and to look at the days on both sides of year-end.

**Example.** While auditing Grizzly Industries, the auditor learns from inquiry that the CEO's brother owns Panda Industries, which supplies promotional materials. The proxy statement shows that a director owns 15% of Cub Entertainment, a major customer. The prior-year file notes purchases from Kodiak Partners, a company co-owned by Grizzly's CFO. The auditor obtains a list of all transactions and year-end balances with all three companies and tests them as described below.

<MultipleChoice id="MCQ-AUD-00796">

During the audit of Grizzly Industries, the auditor reviews significant transactions for signs of related parties that management has not identified. Which of the following would most likely indicate an undisclosed related party?

- Recurring sales to a major customer on Grizzly's standard terms
  > A major customer buying on ordinary terms is a concentration, not a sign of a related party. Nothing about the terms departs from what unrelated parties would agree to.
- A bank loan at a market rate, secured by Grizzly's receivables
  > A loan at a market rate with ordinary collateral is what an unrelated lender would offer. The terms give no hint of outside influence.
- [o] Equipment bought from a new company at twice the market price
  > Paying twice the going price to a newly formed company is far from market terms and has no apparent business reason. Terms that unrelated parties would not accept, with a counterparty of little substance, suggest that someone with influence over Grizzly may be on the other side.
- Purchases from a sole supplier at its published list prices
  > Dependence on a single supplier is a concentration. Buying at published list prices is consistent with an arm's-length relationship.

Because management may not volunteer its related parties, the auditor stays alert for transactions whose terms or counterparties suggest one: prices or terms far from market, entities with no apparent economic substance, transactions with no sensible business purpose, and parties that share an address, owner, or officer with the entity. A large or important relationship on ordinary terms is not a warning sign by itself. When the auditor finds such a sign, it finds out who owns the counterparty, for example from ownership records, and asks management about the relationship.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00797">

Polar Inc., an issuer, pays its chief executive officer a salary, an annual bonus based on reported earnings, and perquisites that include personal use of the company aircraft. Polar's proxy statement describes these arrangements. Under PCAOB standards, what must Polar's auditor do with respect to them?

- Determine whether the CEO's total pay is reasonable compared with peer companies
  > The PCAOB requires the auditor to understand these arrangements, not to judge whether the compensation is reasonable or appropriate.
- [o] Obtain an understanding of Polar's financial relationships with the CEO
  > Under PCAOB standards, the auditor obtains an understanding of the company's financial relationships and transactions with its executive officers, such as employment and bonus arrangements and special perquisites, by reading employment contracts and the proxy statement, for example.
- Recalculate the personal income tax due on the CEO's perquisites
  > The CEO's personal tax is not part of the audit of Polar's financial statements. The auditor's concern is the arrangements' effect on the risks of material misstatement.
- Confirm the bonus amount in writing directly with the CEO
  > The CEO has a personal interest in the bonus, so a reply from the CEO is not independent evidence. The auditor reads the contracts and the proxy statement instead.

For issuers, PCAOB standards require the auditor to obtain an understanding of the company's financial relationships and transactions with its executive officers, including employment and bonus arrangements, loans, and special perquisites. The point is to identify risks of material misstatement: a bonus based on reported earnings, for example, gives the CEO an incentive to manage earnings. The procedures are not an evaluation of whether the pay is reasonable.

</MultipleChoice>

### Related Parties with Dominant Influence {/* #related-parties-with-dominant-influence */}

<Picture name="quiet-board" />

A related party with **dominant influence** over the entity, such as a founder who owns a controlling stake and still runs the company, raises the risk of fraud, because one person can push through transactions that no one else reviews. AICPA auditing standards (GAAS) require the auditor to take this into account: when the auditor identifies fraud risk factors, including a related party with dominant influence, it considers them in identifying and assessing the risks of material misstatement due to fraud.

Ownership alone does not show dominance; behavior does. Signs that a related party exercises dominant influence include:

- It has vetoed significant business decisions made by management or those charged with governance.
- Significant transactions are referred to it for final approval.
- Management and the board engage in little or no debate about business proposals it initiates.
- Transactions involving it, or a close member of its family, are rarely reviewed and approved independently.

Dominant influence is not wrongdoing in itself, and many owner-managed companies are run honestly. But it weakens the controls that would otherwise check the related party's transactions, so the auditor responds, for example with more detailed testing of the transactions the party initiated and a closer reading of board minutes.

<MultipleChoice id="MCQ-AUD-00798">

Kodiak Corp., a nonissuer, was founded by its chief executive officer, who owns 60% of its voting stock. During risk assessment for the Year 1 audit, the auditor notes the following facts. Which of them most clearly indicates that the CEO exercises dominant influence over Kodiak?

- The CEO's employment contract sets a bonus based on Kodiak's net income
  > An earnings-based bonus is an incentive to manage earnings, a fraud risk factor in its own right. It does not show that others defer to the CEO on decisions.
- Kodiak buys supplies at list prices from a company owned by the CEO's brother
  > This is a related party transaction to identify, test, and disclose. Buying at list prices does not show that the CEO's proposals escape review.
- [o] The board routinely approves the CEO's proposals without any debate
  > Little or no debate among management and the board about proposals the CEO initiates is a sign of dominant influence: the CEO's transactions escape independent review.
- Kodiak's audit committee is made up of two independent directors
  > Independent directors on an audit committee are a check on a dominant owner, not a sign of dominance.

Dominant influence shows in how decisions are made: a related party that has vetoed significant decisions, has significant transactions referred to it for final approval, faces little or no debate on its proposals, or has its transactions rarely reviewed independently. A board that approves the CEO's proposals without debate is one of those signs. Under AICPA auditing standards (GAAS), the auditor considers a related party with dominant influence, like other fraud risk factors, when it identifies and assesses the risks of material misstatement due to fraud. The 60% stake makes the CEO a principal owner, but behavior, not ownership alone, shows dominance.

</MultipleChoice>

---

## Responding to Related Party Transactions {/* #responding-to-related-party-transactions */}

<Picture name="contract" />

For each significant related party transaction identified, the auditor:

- **Reads the underlying agreements** and evaluates whether the transaction has a business purpose (or lacks one), whether its terms match management's explanation, and whether it was properly authorized and approved.
- **Evaluates the accounting and disclosure**, including whether the amounts and balances in the notes are complete and accurate.
- **Considers confirming** the amounts and terms with the related party, or with intermediaries such as banks or guarantors, when the evidence from the entity alone is not enough.
- For a large balance owed by a related party, **considers the related party's ability to pay**, for example by obtaining its financial statements.

A related party that management never disclosed is a serious finding. The auditor shares the information with the engagement team promptly, asks management to identify every transaction with that party, asks why the entity's controls failed to identify it, and performs substantive procedures on the transactions. The auditor also reconsiders whether other undisclosed related parties may exist. If the nondisclosure appears intentional, the auditor evaluates the implications for fraud and for the reliability of management's other representations.

```drawing
id: FIG-AUD-00314
# What the auditor does about a related party that nobody disclosed
text: Four steps on a line. Tell the engagement team promptly. Ask management for every transaction with that party. Ask why the controls did not identify it. Test the transactions with substantive procedures.
slide: aud/11.7/hidden
svg h=422
<trail y="220" stops="180, 620, 1060, 1480" />
<picture name="team" x="180" y="160" width="160" height="160" /><text x="180" y="308" text-anchor="middle" font-weight="500">Tell the team</text><text x="180" y="356" text-anchor="middle">Promptly</text>
<picture name="handshake" x="620" y="160" width="160" height="160" /><text x="620" y="308" text-anchor="middle" font-weight="500">Get every deal</text><text x="620" y="356" text-anchor="middle">From management</text>
<picture name="magnifier" x="1060" y="160" width="160" height="160" /><text x="1060" y="308" text-anchor="middle" font-weight="500">Ask what failed</text><text x="1060" y="356" text-anchor="middle">Why did controls miss it?</text>
<picture name="checklist" x="1480" y="160" width="160" height="160" /><text x="1480" y="308" text-anchor="middle" font-weight="500">Test the deals</text><text x="1480" y="356" text-anchor="middle">Substantively</text>
[phone]
list numbers
- Tell the team ;; Promptly
- Get every deal ;; From management
- Ask what failed ;; Why did the controls miss it?
- Test the deals ;; With substantive procedures
```

**Example.** The bank's reply about Grizzly Properties Inc. mentions a guarantee that nobody had told the auditor about: the company has promised to repay a \$900,000 loan if the borrower, Cedar Crest LLC, does not. Cedar Crest belongs to the spouse of Grizzly Properties' CEO. Nothing in the ledger shows a promise like this, so the auditor needs evidence for each question about it:

- **What did the company promise?** Read the guarantee agreement.
- **Who approved it?** Read the minutes, and look for a vote by somebody other than the CEO.
- **Is that the whole deal?** Ask the bank to confirm the terms.
- **Will the company have to pay?** Obtain Cedar Crest's financial statements, and judge whether it can repay the loan.

A search of everything that the company paid also turns up a \$480,000 bill from Cedar Crest for advice, of which \$360,000 was paid by year-end. That deal has two amounts to test: the whole expense and the \$120,000 still owed.

:::warning[Arm's-Length Claims]

The auditor generally cannot confirm that a related party transaction was on the same terms as one with an unrelated party. If management's disclosure claims arm's-length terms, the auditor needs evidence to support that claim. If the evidence is not available and management will not remove or revise the statement, the auditor evaluates the effect on the opinion. Because ASC 850 allows the claim only when management can substantiate it, an unsupported claim is a departure from GAAP in the disclosures, so the auditor expresses a qualified or adverse opinion, depending on how material and pervasive the effect is.

:::

<MultipleChoice id="MCQ-AUD-00799">

Bear Co., a nonissuer, states in Note 11 that purchases from its CEO's company were on arm's-length terms. Management cannot support the statement and refuses to remove it. The effect is material but not pervasive. What type of opinion should the auditor express?

- An unmodified opinion with an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph can point only to a matter that is appropriately disclosed. A note that makes an unsupported arm's-length claim is not, so a paragraph cannot cure it.
- [o] A qualified opinion because of a departure from GAAP
  > ASC 850 permits the arm's-length statement only if management can substantiate it. An unsupported claim left in the notes misstates the disclosures, and because the effect is material but not pervasive, the opinion is qualified.
- An adverse opinion because of a departure from GAAP
  > An adverse opinion is for misstatements that are material and pervasive. The unsupported claim affects one disclosure, and the auditor judged it not pervasive.
- A disclaimer of opinion because of a scope limitation
  > The problem is not missing evidence about the amounts in the financial statements. GAAP forbids the claim unless it is substantiated, so leaving it in is a departure from the framework, a misstatement rather than a scope limitation.

Related party transactions often are not negotiated at arm's length, so ASC 850 lets a disclosure say they were made on terms equivalent to arm's-length transactions only when management can substantiate the claim. The auditor asks for that support. If management has none and will not remove or revise the statement, the disclosure departs from GAAP, and the auditor modifies the opinion for a misstatement: qualified when the effect is material but not pervasive, as here, and adverse when it is pervasive.

```drawing
id: FIG-AUD-01254
# One unsupported sentence can change the opinion
text: Questions in order. Can management support the claim? If yes: It may stay in the note. Will management take it out? If yes: Unmodified opinion. Is the effect pervasive? If yes: Adverse opinion. At the end: Qualified opinion.
fork
- Can management support the claim? | Yes > It may stay in the note
- Will management take it out? | Yes > Unmodified opinion
- Is the effect pervasive? | Yes > Adverse opinion
- (end) Qualified opinion
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00800">

During the audit of Kodiak Corp., a nonissuer, a bank confirmation reports that Kodiak guarantees a loan the bank made to a company owned by Kodiak's president. Management did not identify that company as a related party, and Kodiak's records show purchases from it during the year. What should the auditor do?

- Add the company to the related party list and continue as planned
  > An undisclosed related party is a serious finding. Adding it to the list skips the follow-up the auditor needs: finding all the transactions, learning why controls missed the party, and reconsidering whether there are others.
- Withdraw from the engagement because management omitted the company
  > Withdrawal is premature. The auditor first investigates; if the nondisclosure proves intentional, the auditor then evaluates the implications for fraud and for management's other representations.
- Qualify the opinion because a related party was not disclosed to the auditor
  > Nothing yet prevents the auditor from obtaining evidence about the transactions. A modified opinion would follow only from a misstatement or an evidence problem the auditor cannot resolve.
- [o] Ask management to identify all transactions with the company
  > When the auditor finds a related party management did not disclose, it asks management to identify every transaction with that party and performs substantive procedures on them.

A related party that management never disclosed calls for prompt follow-up. The auditor shares the information with the engagement team, asks management to identify every transaction with the party, asks why the entity's controls failed to identify it, performs substantive procedures on the transactions, including the guarantee and the purchases, and reconsiders whether other undisclosed related parties may exist. If the nondisclosure appears intentional, the auditor evaluates the implications for fraud and for the reliability of management's other representations.

</MultipleChoice>

### Effect on the Auditor's Report {/* #effect-on-the-auditors-report */}

Related party findings affect the report in one of three ways, depending on what kind of problem the auditor has.

If the relationships and transactions are properly accounted for and disclosed, the opinion is unmodified, however large the transactions are. The auditor may add an emphasis-of-matter paragraph (an emphasis paragraph for issuers) to point readers to the disclosure when the transactions are significant to understanding the statements.

If the statements are misstated, for example because a material related party transaction is not disclosed or a note claims arm's-length terms that management cannot support, the problem is a departure from the framework. The opinion is qualified or adverse, depending on whether the effect is pervasive.

<RealExample logos="adelphia, deloitte" title="A debt that the related-party note left out">

<Picture name="cable-tv" />

Finding the related party is not enough if the note stays wrong. The founding family of Adelphia, a cable company, owned other companies that borrowed together with it, so Adelphia could have to repay what they owed. That was \$1.6 billion at the end of 2000, and the notes did not say so. The [SEC found](https://www.sec.gov/litigation/admin/34-51606.pdf) that its auditor, Deloitte, had copies of the loan agreements and put the amount "in at least six drafts" of the annual report, that management resisted, and that the amount was dropped. The opinion was unqualified. In 2005, Deloitte paid \$50 million to settle, without admitting or denying the findings.

</RealExample>

If the auditor cannot obtain sufficient appropriate evidence, the problem is a scope limitation. That happens, for example, when management will not provide the records of transactions with a company the CEO owns and the auditor cannot get the evidence another way. The opinion is qualified or disclaimed, depending on whether the possible effects are pervasive. Because the limitation is imposed by management, the auditor also tells those charged with governance and considers what the refusal says about management's integrity and its other representations; when the possible effects are pervasive, withdrawing from the engagement may be appropriate where practicable.

```drawing
id: FIG-AUD-00315
# Two questions decide the opinion
text: Two questions in order. Does the auditor have enough evidence about the related party transactions? If not, the opinion is qualified or a disclaimer. Are the accounting and the notes right? If not, the opinion is qualified or adverse. After two yes answers, it is unmodified.
slide: aud/11.7/report
stairs
- Is there enough // evidence? | No > Qualified, or a disclaimer
- Are the accounting // and the notes right? | No > Qualified, or adverse
- (end) Unmodified // opinion
```

**Example.** Bear Co. made 40% of its purchases from a supplier owned by its CEO and disclosed the relationship, the purchases, and the year-end balance in full. The opinion is unmodified, and the auditor may add an emphasis-of-matter paragraph pointing to the note.

<MultipleChoice id="MCQ-AUD-00801">

Panda Industries, a nonissuer, disclosed equipment purchases from its CEO's company. Management refuses to provide the contracts and invoices, no other evidence is available, and the possible effects are material but not pervasive. What type of opinion should the auditor express?

- [o] A qualified opinion because of a scope limitation
  > The auditor cannot obtain sufficient appropriate evidence about the purchases, and the possible effects are material but not pervasive, so the opinion is qualified.
- A qualified opinion because of a departure from GAAP
  > Management disclosed the relationship and the purchases, and the auditor has not found a misstatement. The problem is missing evidence, which is a scope limitation.
- A disclaimer of opinion because of a scope limitation
  > A disclaimer fits a scope limitation whose possible effects are pervasive. The auditor judged these material but not pervasive.
- An unmodified opinion with an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph points to a matter that is properly presented and supported by evidence. It cannot make up for evidence management would not let the auditor obtain.

A related party finding leads to one of three outcomes. Proper accounting and disclosure leaves the opinion unmodified; a misstatement, such as an undisclosed transaction or an unsupported arm's-length claim, leads to a qualified or adverse opinion; and an inability to obtain evidence leads to a qualified opinion or a disclaimer. Panda's refusal to provide the contracts and invoices is a scope limitation imposed by management, and with possible effects that are material but not pervasive, the opinion is qualified. The auditor also communicates the limitation to those charged with governance and considers its implications for management's integrity.

</MultipleChoice>

---

## Representations and Communications {/* #representations-and-communications */}

<Picture name="signs-report" />

Management's written representations include a statement that management has disclosed to the auditor the identity of all related parties and all related party relationships and transactions of which it is aware, and that those relationships and transactions have been appropriately accounted for and disclosed.

The auditor communicates significant matters about related parties to those charged with governance. For issuers, PCAOB standards require the auditor to communicate its evaluation of the company's identification of, accounting for, and disclosure of related party relationships and transactions, along with other significant matters such as related parties that management did not disclose and significant unusual transactions.

<MultipleChoice id="MCQ-AUD-00802">

Bear Co.'s management identified two related parties, and the auditor has tested Bear's transactions with both. Which of the following should management's written representations include about related parties?

- [o] That management disclosed all related parties it is aware of
  > Management represents that it has disclosed to the auditor the identity of all related parties and all related party relationships and transactions of which it is aware, and that they are appropriately accounted for and disclosed.
- That all related party transactions were on arm's-length terms
  > Related party transactions often are not at arm's length, and a claim that they were needs evidence, not just management's word. It is not a standard representation.
- That the auditor's procedures found every related party of Bear
  > Representations are management's statements about its own knowledge and the financial statements. Management cannot vouch for the results of the auditor's work.
- That each related party is able to pay the balance it owes Bear
  > A related party's ability to pay is evaluated with evidence, such as the party's financial statements, not with a representation from Bear's management.

Because the risk with related parties is that management leaves something out, the written representations include management's statement that it has disclosed the identity of all related parties and all related party relationships and transactions of which it is aware, and that they have been appropriately accounted for and disclosed. The auditor also communicates significant related party matters to those charged with governance; for issuers, that includes its evaluation of the company's identification of, accounting for, and disclosure of related party relationships and transactions.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00803">

During the Year 1 audit of Polar Inc., the auditor reads Polar's stockholder records and the minutes of its board meetings. Which of the following is a related party of Polar?

- The brother of an investor that owns 6% of Polar's voting stock
  > A principal owner holds more than 10% of the voting interests. A 6% holder is not one, so the holder's family members are not related parties on that account.
- [o] The spouse of an investor that owns 12% of Polar's voting stock
  > A 12% holder is a principal owner, and the immediate family of a principal owner are related parties, because family members may influence or be influenced by the owner.
- A distributor that sells 45% of Polar's products on standard terms
  > Heavy dependence on one distributor is a concentration, not a related party relationship. Nothing suggests the distributor can influence Polar's policies.
- A supplier that employs the cousin of a Polar warehouse clerk
  > A warehouse clerk is neither management nor a principal owner, so the clerk's family ties do not make the supplier a related party.

ASC 850 treats principal owners, those owning more than 10% of the voting interests, and their immediate families as related parties, along with management and its families, affiliates, equity method investees, and other parties that can significantly influence the entity. The 12% investor is a principal owner, so the investor's spouse is a related party. The family of a 6% holder, a large distributor dealing on standard terms, and a supplier connected only to a clerk are not, however important they are to Polar.

```drawing
id: FIG-AUD-01255
# Only one of the two investors is over the line
text: Columns. Brother's investor: 6%. The line: more than: 10%. Spouse's investor: 12%. Share of the voting stock. Family counts only with an investor over the line.
columns h=340 %
- gray Brother's // investor | 6%
- dark The line: // more than | 10%
- green Spouse's // investor | 12%
small Share of the voting stock. Family counts only with an investor over the line.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00804">

During Year 1, Bear Co., a nonissuer, sold \$500,000 of goods to Kodiak Partners, a company owned by Bear's chief financial officer. At December 31, Year 1, Kodiak owed Bear \$200,000. Management cannot substantiate that the terms of the sales were equivalent to arm's-length terms. Which of the following disclosures should the auditor expect in Bear's Year 1 notes?

- [o] The relationship, the sales and their amount, and the \$200,000 owed
  > The notes disclose the nature of the relationship, a description of the transactions, their dollar amounts for the year, and the amounts due at year-end.
- The relationship and the \$200,000 owed at year-end, but not the sales
  > ASC 850 requires the dollar amounts of the transactions for the period as well as the balances owed at year-end.
- The sales and a statement that they were made on arm's-length terms
  > An arm's-length statement is allowed only if management can substantiate it, which Bear's cannot. The disclosure must also describe the relationship and the year-end balance.
- No disclosure, because the sales were in the ordinary course of business
  > The ordinary-course exception covers compensation arrangements, expense allowances, and similar items. Sales to a company the CFO owns are related party transactions, and material ones are disclosed.

Kodiak is owned by a member of Bear's management, so it is a related party, and material transactions with it are disclosed: the nature of the relationship, a description of the transactions, the dollar amounts (\$500,000 of sales), and the amount owed at year-end (\$200,000). Because management cannot substantiate arm's-length terms, the note may not claim them; if it did and management refused to remove the claim, the auditor would modify the opinion for a departure from GAAP.

```drawing
id: FIG-AUD-01256
# The note gives the year's sales and what is still owed
text: A bar. Sales to the CFO's company in Year 1: $500,000: $200,000 (still owed at December 31) and $300,000 (not owed at year-end).
stack max=500000 Sales to the CFO's company in Year 1: $500,000
- green 200000 $200,000 ;; Still owed at December 31
- gray 300000 $300,000 ;; Not owed at year-end
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00805">

In the last week of Year 1, Grizzly Industries sold land to a newly formed company, whose owners are unknown, at a \$3,000,000 gain, taking a note with no payments due for five years. Grizzly's board approved the sale. What should the auditor do first?

- Accept the gain, because Grizzly's board approved the sale
  > Approval shows that the sale was authorized, not that it was made at arm's length. It does not answer who owns the buyer or why the terms are so unusual.
- Confirm the note's balance and terms with the buyer, then accept the gain
  > A confirmation would show that the buyer agrees it owes the note. It would not show who owns the buyer or whether the sale has a business purpose.
- [o] Find out who owns the buyer and evaluate the sale's business purpose
  > A large sale at year-end to a new company, on extended terms, is a significant unusual transaction and a sign of a possible undisclosed related party. The auditor investigates the counterparty and the rationale before accepting the gain.
- Disclaim an opinion, because the buyer's owners are not yet known
  > A disclaimer is premature. The auditor investigates first; a modified opinion would follow only from a misstatement or from evidence the auditor cannot obtain.

A significant unusual transaction, here a year-end sale to a newly formed company at a large gain with no payments for five years, calls for the auditor to evaluate its business purpose, because a transaction with no sensible rationale may involve an undisclosed related party or be designed to misstate the statements. Terms far from market and a counterparty of little substance are warning signs. The auditor finds out who owns the buyer, for example from ownership records, and asks management about any relationship. If the buyer proves to be a related party, the auditor follows up as for any related party that management did not disclose.

```drawing
id: FIG-AUD-01257
# The gain comes now, and the cash five years later
text: A timeline. Last week of Year 1: $3,000,000 gain. End of Year 6: First payment due. A period: No payments from a buyer whose owners are unknown.
timeline 0..5.6 pad=40
- 0.3 w=420 Last week of Year 1 ;; $3,000,000 gain
- 5.3 w=420 End of Year 6 ;; First payment due
- span green 0.3..5.3 No payments from a buyer whose owners are unknown
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00806">

Polar Inc. is an issuer. Its auditor has completed the related party procedures, found no related parties that management failed to disclose, and concluded that Polar's related party disclosures are appropriate. Under PCAOB standards, which of the following must the auditor communicate to Polar's audit committee?

- An opinion on whether each related party transaction was at arm's length
  > The auditor generally cannot determine that a related party transaction was on arm's-length terms, and no standard asks for such an opinion.
- A list of every related party transaction, with its amount and terms
  > The communication is the auditor's evaluation of how the company identified, accounted for, and disclosed related party matters, not a schedule of every transaction.
- A statement that management disclosed all related parties to the auditor
  > That is management's written representation to the auditor, not a communication from the auditor to the audit committee.
- [o] Its evaluation of how Polar identified and accounted for related parties
  > PCAOB standards require the auditor to communicate its evaluation of the company's identification of, accounting for, and disclosure of related party relationships and transactions.

For issuers, PCAOB standards require the auditor to communicate to the audit committee its evaluation of the company's identification of, accounting for, and disclosure of its related party relationships and transactions, along with other significant matters such as related parties that management did not disclose and significant unusual transactions. Management's representation that it disclosed all related parties runs from management to the auditor, not from the auditor to the committee, and the auditor neither lists every transaction nor gives an opinion on arm's-length terms.

```drawing
id: FIG-AUD-01258
# Two different statements go to two different readers
text: Two arrows. Management gives the auditor a representation that it disclosed every related party it knows of. The auditor gives the audit committee its evaluation of how Polar identified, accounted for, and disclosed related parties.
svg h=250
<text x="0" y="34" font-weight="500">Management</text><text x="840" y="34" text-anchor="middle" font-weight="500">Auditor</text><text x="1680" y="34" text-anchor="end" font-weight="500">Audit committee</text>
<arrow x="0" y="66" width="800" class="gray" text="A representation" />
<arrow x="880" y="66" width="800" class="green" text="An evaluation" />
<text class="ax" x="0" y="190">Every related party it knows of</text><text class="ax" x="880" y="190">How Polar handled related parties</text>
[phone]
list
- Management to the auditor ;; A representation that it disclosed every related party it knows of
- __Auditor to the audit committee__ ;; An evaluation of how Polar handled its related parties
```

</MultipleChoice>
