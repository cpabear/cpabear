---
uid: aud-forming-an-opinion-and-reporting
description: "How an auditor forms an opinion, the purpose and limits of an audit, and reporting in group audits. Free AUD chapter with practice questions."
---

# Forming an Opinion and Reporting

Everything in the audit, from planning to the last confirmation reply, leads to one decision: do the financial statements present fairly, in all material respects, in accordance with the applicable financial reporting framework? This chapter explains how the auditor makes that decision. It covers the two sets of standards, what an audit can and cannot promise, the general requirements that apply to every audit, the factors the auditor weighs in forming the opinion, and two reporting situations that call for special care: different opinions on different statements, and group audits that involve other auditors. The wording of the report itself is covered in [Audit Reports: Unmodified and Modified Opinions](./audit-reports-unmodified-and-modified-opinions.md).

---

## Two Sets of Standards {/* #two-sets-of-standards */}

| Client | Standard setter | Standards |
|---|---|---|
| **Nonissuers** (private companies, not-for-profits, governments) | AICPA Auditing Standards Board | Statements on Auditing Standards (SASs), codified as AU-C sections |
| **Issuers** (companies with securities registered with the SEC) | Public Company Accounting Oversight Board (PCAOB) | PCAOB auditing standards (AS sections), approved by the SEC |

The SASs are largely converged with the International Standards on Auditing. The PCAOB also registers and inspects the firms that audit issuers. Most concepts are shared, but report format, critical audit matters, and several independence and documentation rules differ, so exam questions state whether the entity is an issuer or a nonissuer.

**Example.** An audit of Bear Co., a private company, follows AICPA standards. An audit of Grizzly Industries, whose shares trade on a national exchange, follows PCAOB standards.

<MultipleChoice id="MCQ-AUD-00865">

Panda Industries' common stock is held by its founding family and is not traded. To finance a new plant, Panda sold bonds in a public offering registered with the SEC, and it now files annual reports with the SEC. Panda's bank loan agreement also requires audited financial statements. Which auditing standards govern the audit of Panda's financial statements?

- [o] PCAOB standards, because Panda has securities registered with the SEC
  > Securities registered with the SEC make Panda an issuer, whether those securities are stock or bonds. Audits of issuers follow PCAOB standards.
- AICPA standards, because Panda's common stock is not publicly traded
  > Issuer status does not depend on publicly traded stock. Panda's registered bonds make it an issuer.
- AICPA standards, because a bank loan agreement requires the audit
  > Who asks for the audit does not decide which standards apply. Panda's status as an issuer does.
- International Standards on Auditing, with which the SASs are converged
  > The SASs are largely converged with the International Standards on Auditing, but U.S. audits follow the SASs for nonissuers and the PCAOB standards for issuers.

The client's status decides the standards. An issuer, a company with securities registered with the SEC, is audited under the PCAOB's standards; a nonissuer is audited under the AICPA's SASs. Panda's stock is privately held, but its registered bonds make it an issuer, and the bank's requirement for audited statements does not change that. This is why exam questions state whether the entity is an issuer or a nonissuer.

</MultipleChoice>

### Reporting Under More Than One Set of Standards {/* #reporting-under-more-than-one-set-of-standards */}

<Picture name="shares" />

Two situations blur the line between the two sets of standards. The first is a company that is not an issuer but is still audited under PCAOB standards. Brokers and dealers registered with the SEC are the main example. The Dodd-Frank Act gave the PCAOB oversight of their audits, and SEC rules require those audits to follow PCAOB standards, even when the broker-dealer's shares are privately held and it has no securities registered with the SEC.

The second is an audit performed under two sets of standards at once. A nonissuer with foreign lenders or owners may ask for an audit that also follows the International Standards on Auditing (ISAs). The auditor's report may say that the audit was conducted in accordance with both GAAS and another set of auditing standards only if the auditor complied with **both sets in their entirety**. The SASs and the ISAs are converged but not identical, so meeting every GAAS requirement does not by itself meet every ISA requirement. If the audit fell short of any ISA requirement, the report refers to GAAS alone.

<Picture name="passport" />

**Example.** Kodiak Partners, a nonissuer, borrows from a lender in Germany that asks for an audit under both GAAS and the ISAs. Honeycomb & Hollow LLP plans the audit to meet every requirement of both sets, so its report can say that the audit was conducted in accordance with both. Sun Bear Securities, a broker-dealer registered with the SEC whose shares are owned by its founders, is not an issuer, but its audit follows PCAOB standards.

```drawing
id: FIG-AUD-00355
# Which standards an audit has to follow
text: Two questions in order. If the company has securities registered with the SEC, as Grizzly Industries does, its audit follows PCAOB standards. If not, but it is a broker or dealer registered with the SEC, such as Sun Bear Securities, its audit follows PCAOB standards too. Otherwise the audit follows AICPA standards, as for Bear Co. and Kodiak Partners.
fork
- Does it have securities registered with the SEC? | Yes > PCAOB standards ;; Grizzly Industries
- Is it a broker or dealer registered with the SEC? | Yes > PCAOB standards ;; Sun Bear Securities
- (end) AICPA standards, as for Bear Co.
```

<MultipleChoice id="MCQ-AUD-00866">

Polar Inc., a broker and dealer registered with the SEC, is owned by its founders and has no securities registered with the SEC. Which auditing standards govern the audit of the annual financial statements that Polar files with the SEC?

- AICPA standards, because Polar has no securities registered with the SEC
  > Registered securities make a company an issuer, but issuer status is not the only route to PCAOB standards. SEC rules require audits of registered brokers and dealers to follow PCAOB standards even when they are not issuers.
- Government Auditing Standards, because a federal agency regulates Polar
  > Government Auditing Standards apply when a law, regulation, or agreement calls for them, typically in audits of governments and of entities that receive government awards. Regulation by the SEC does not bring them in.
- PCAOB standards, but only if Polar chooses them in its engagement letter
  > A nonissuer may ask for an audit under PCAOB standards, but for a registered broker-dealer the choice is not Polar's to make. SEC rules require PCAOB standards.
- [o] PCAOB standards, because SEC rules require them for broker-dealer audits
  > The Dodd-Frank Act gave the PCAOB oversight of the audits of brokers and dealers registered with the SEC, and SEC rules require those audits to follow PCAOB standards.

Audits of issuers follow PCAOB standards, but issuers are not the only companies whose audits do. Brokers and dealers registered with the SEC are audited under PCAOB standards because SEC rules require it, whether or not their shares are publicly held. Polar has no registered securities, so it is not an issuer, but as a registered broker-dealer its audit still follows PCAOB standards.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00867">

The auditor of Cub Entertainment, a nonissuer, met every GAAS requirement but skipped a procedure that only the International Standards on Auditing (ISAs) require. May the auditor's report say that the audit was conducted in accordance with both GAAS and the ISAs?

- Yes, because the SASs are largely converged with the ISAs
  > Converged is not identical. Some ISA requirements have no GAAS counterpart, and complying with GAAS does not show that they were met.
- Yes, if the report identifies the ISA procedure that was not performed
  > Disclosing a shortfall does not cure it. A report may claim compliance with another set of standards only if the audit complied with that set in its entirety.
- [o] No, because the audit did not comply with the ISAs in their entirety
  > A report may refer to both GAAS and another set of standards only when the auditor complied with both sets in their entirety. Skipping one ISA requirement rules that out.
- No, because a nonissuer's report may refer only to GAAS
  > A nonissuer's report may also refer to another set of standards, such as the ISAs, when the auditor has complied with both sets in their entirety.

The auditor may say that an audit was conducted in accordance with GAAS and another set of auditing standards only if it complied with both sets in their entirety. The SASs and the ISAs are largely converged, but meeting every GAAS requirement does not meet every ISA requirement, and the firm skipped one. As things stand, the report may refer to GAAS alone.

</MultipleChoice>

---

## Purpose and Limits of an Audit {/* #purpose-and-limits-of-an-audit */}

The purpose of an audit is to **increase the confidence** that intended users can place in the financial statements, by expressing an opinion on whether they are fairly presented. The opinion addresses fair presentation, not perfect accuracy. It does not promise that the entity will survive or that management is running the business well.

The auditor provides **reasonable assurance**, a high but not absolute level of assurance, because every audit has inherent limitations:

- **Financial reporting involves judgment.** Estimates such as useful lives, credit losses, and fair values cannot be measured precisely, so even properly prepared statements carry some imprecision.
- **Audit procedures have limits.** The auditor tests on a sample basis, evidence is persuasive rather than conclusive, and fraud may be concealed through collusion, forgery, or management override.
- **An audit must be timely and cost-effective.** The auditor focuses effort on the areas of highest risk rather than examining everything.

Because of these limitations, an audit performed properly can still miss a material misstatement. What the standards demand is that the auditor plan and perform the audit to obtain reasonable assurance that the statements as a whole are free of material misstatement, whether due to fraud or error.

<MultipleChoice id="MCQ-AUD-00868">

Bear Co. learns that its controller and a supplier colluded, using forged documents, to overstate Year 1 inventory by a material amount. The audit, which led to an unmodified opinion, was planned and performed in accordance with GAAS. Which of the following is correct?

- The auditor breached GAAS, because the opinion guaranteed accuracy
  > An audit provides reasonable assurance, a high but not absolute level. The opinion says the statements are fairly presented in all material respects; it does not guarantee that they are.
- [o] Missing the fraud does not by itself show that GAAS was breached
  > Because of the inherent limitations of an audit, a material misstatement can go undetected even when the audit is properly planned and performed. Collusion and forgery are the kind of concealment that can defeat procedures performed in accordance with GAAS.
- The auditor should have examined every inventory purchase in Year 1
  > Audits test on a sample basis and focus effort where the risk is highest. Examining every transaction is not required for reasonable assurance, and it would not reliably reveal forged documents.
- An audit addresses errors, so detecting fraud is outside its scope
  > The auditor's objective is reasonable assurance that the statements are free of material misstatement, whether due to fraud or error. Fraud is within the scope of the audit, even though it is harder to detect.

An audit provides reasonable assurance, not absolute assurance, because of inherent limitations: financial reporting involves judgment, procedures test samples and yield persuasive rather than conclusive evidence, and fraud can be concealed through collusion, forgery, or management override. So the later discovery of a material misstatement, even one caused by fraud, does not by itself show that the audit failed to comply with GAAS. The question is whether the auditor planned and performed the audit properly and responded to the assessed risks, which the facts say it did.

</MultipleChoice>

---

## General Requirements of Every Audit {/* #general-requirements-of-every-audit */}

AICPA auditing standards (GAAS) set out general requirements that apply throughout every nonissuer audit, and PCAOB standards set similar requirements for issuer audits. A convenient memory aid is **SEJEC**:

| | Requirement | What it means |
|---|---|---|
| **S** | Professional **skepticism** | A questioning mind and a critical assessment of evidence, including evidence that contradicts management |
| **E** | **Ethics** | Compliance with relevant ethical requirements, including independence |
| **J** | Professional **judgment** | Applying training, knowledge, and experience to decisions about materiality, risk, procedures, and conclusions |
| **E** | Sufficient appropriate **evidence** | Enough evidence (sufficiency) of good enough quality (relevance and reliability) to reduce audit risk to an acceptably low level |
| **C** | **Compliance** with the standards | Following every AU-C section (or PCAOB standard) relevant to the engagement |

The [professional skepticism and judgment](../ethics-professional-responsibilities-and-general-principles/professional-skepticism-and-professional-judgment.md) chapter covers the first and third items in depth.

<MultipleChoice id="MCQ-AUD-00869">

In auditing Kodiak Partners, the auditor notices that sales in the last month of the year rose 40% over the prior December, although sales across Kodiak's industry were flat. Kodiak's sales manager, whose bonus depends on annual sales, explains that a new marketing campaign drove the increase. Which of the following responses by the auditor best demonstrates professional skepticism?

- [o] Seeking evidence that would corroborate or contradict the explanation
  > A questioning mind and a critical assessment of evidence mean testing the explanation, for example by examining shipping documents, customer orders, and January returns for the December sales.
- Accepting the explanation, because management was honest in past audits
  > Past experience with management's honesty does not relieve the auditor of the need for persuasive evidence. Skepticism does not assume management is honest.
- Documenting the manager's explanation as the cause of the increase
  > Recording the explanation without testing it accepts inquiry alone as evidence, from someone whose bonus depends on the number being explained.
- Treating the explanation as false and proposing to reverse the increase
  > Skepticism does not assume management is dishonest either. Proposing an adjustment with no evidence that the sales are misstated is as unsupported as accepting the explanation.

Professional skepticism is an attitude of a questioning mind and a critical assessment of audit evidence. It does not presume that management is honest or that it is dishonest. Here an unusual fluctuation, an explanation from a person with an incentive to inflate sales, and the presumed fraud risk in revenue recognition all call for corroboration. The auditor tests the explanation against evidence from sources other than the person who gave it, and weighs evidence that contradicts management as heavily as evidence that supports it.

</MultipleChoice>

---

## Factors the Auditor Considers in Forming the Opinion {/* #factors-the-auditor-considers-in-forming-the-opinion */}

<Picture name="audit" />

Near the end of the audit, the auditor steps back and asks whether the work done supports a conclusion. The main factors are:

- **Sufficiency and appropriateness of the evidence.** Did the procedures performed respond to the assessed risks, and does the evidence, taken together, support the conclusion? Evidence that contradicts management's assertions counts as much as evidence that supports them.
- **Uncorrected misstatements.** Are the misstatements management declined to correct material, individually or in the aggregate? (See [Misstatements and Internal Control Deficiencies](./misstatements-and-internal-control-deficiencies.md).)
- **Qualitative aspects of the entity's accounting practices**, including indicators of possible **bias** in management's judgments. A series of estimates that all lean in management's favor can make the statements misleading even if each estimate is individually reasonable.
- **Compliance with the framework.** Are the significant accounting policies appropriate and adequately disclosed? Are the estimates reasonable? Is the information presented relevant, reliable, comparable, and understandable? Do the disclosures let users understand the effect of material transactions and events? Do the statements adequately describe the framework they follow?
- **Fair presentation as a whole.** Do the overall presentation, structure, and content of the statements, including the notes, represent the underlying transactions and events in a manner that achieves fair presentation?
- **Overall analytical review.** The auditor performs analytical procedures near the end of the audit to confirm that the statements are consistent with the auditor's understanding of the entity. A fluctuation no one can explain at this stage sends the auditor back to work.
- **Completion matters**, such as the review of subsequent events, the evaluation of going concern, and the receipt of management's written representations.

If the auditor concludes that the statements are fairly presented and the evidence is sufficient, the opinion is unmodified. If not, the auditor decides between a qualified opinion, an adverse opinion, and a disclaimer, as described in the next chapter. For an integrated audit of an issuer, the auditor also forms a separate opinion on internal control over financial reporting (see [Reporting on Internal Control](./reporting-on-internal-control.md)).

<MultipleChoice id="MCQ-AUD-00870">

Each of Panda Industries' four significant accounting estimates falls within the auditor's reasonable range, but at the end that increases net income, which narrowly exceeded the target for managers' bonuses. Which of the following should the auditor do?

- Conclude that no further evaluation is needed, since each estimate is reasonable
  > Each estimate is reasonable on its own, but the auditor must also evaluate the qualitative aspects of the accounting practices, including indicators of possible bias. A consistent lean toward higher income is such an indicator.
- Treat each estimate's distance from the midpoint as a factual misstatement
  > An estimate within the auditor's range is not itself a misstatement, and a difference that depends on judgment about an estimate would never be factual. The concern is the pattern, not any single estimate.
- Express a qualified opinion because management's estimates show bias
  > Indicators of bias call for evaluation, not an automatic modification. The opinion is modified only if the auditor concludes that the statements are materially misstated.
- [o] Evaluate whether the pattern of bias makes the statements misleading
  > A series of estimates that all lean in management's favor can make the statements misleading even if each one is individually reasonable. The auditor evaluates the effect of the possible bias, together with any uncorrected misstatements, on the statements as a whole.

In forming the opinion, the auditor evaluates the qualitative aspects of the entity's accounting practices, including indicators of possible bias in management's judgments. Each of Panda's estimates is within the auditor's range, so none is a misstatement on its own. But four estimates that all lean toward higher income, in a year when a small margin decides management's bonuses, are an indicator of possible bias. The auditor considers whether the combined effect of that bias and any uncorrected misstatements makes the financial statements as a whole materially misleading, and also reconsiders whether its risk assessment and procedures for the estimates were adequate.

```drawing
id: FIG-AUD-01325
# Each estimate is acceptable, and all four lean one way
text: Four lines, one for each estimate, from the end of the auditor's range that gives lower net income to the end that gives higher net income. On every line, Panda's estimate is a dot at the end for higher net income.
svg w=1300 h=430
<text x="330" y="36" class="ax">Lower net income</text><text x="1180" y="36" class="ax" text-anchor="end">Higher net income</text>
<text x="0" y="114">Estimate 1</text><path d="M330 102H1180" stroke="var(--line)" stroke-width="10" /><circle cx="1150" cy="102" r="17" fill="var(--green)" />
<text x="0" y="204">Estimate 2</text><path d="M330 192H1180" stroke="var(--line)" stroke-width="10" /><circle cx="1120" cy="192" r="17" fill="var(--green)" />
<text x="0" y="294">Estimate 3</text><path d="M330 282H1180" stroke="var(--line)" stroke-width="10" /><circle cx="1160" cy="282" r="17" fill="var(--green)" />
<text x="0" y="384">Estimate 4</text><path d="M330 372H1180" stroke="var(--line)" stroke-width="10" /><circle cx="1135" cy="372" r="17" fill="var(--green)" />
[phone]
svg w=760 h=430
<text x="200" y="36" class="ax">Lower income</text><text x="750" y="36" class="ax" text-anchor="end">Higher income</text>
<text x="0" y="114">First</text><path d="M200 102H750" stroke="var(--line)" stroke-width="10" /><circle cx="725" cy="102" r="17" fill="var(--green)" />
<text x="0" y="204">Second</text><path d="M200 192H750" stroke="var(--line)" stroke-width="10" /><circle cx="700" cy="192" r="17" fill="var(--green)" />
<text x="0" y="294">Third</text><path d="M200 282H750" stroke="var(--line)" stroke-width="10" /><circle cx="732" cy="282" r="17" fill="var(--green)" />
<text x="0" y="384">Fourth</text><path d="M200 372H750" stroke="var(--line)" stroke-width="10" /><circle cx="712" cy="372" r="17" fill="var(--green)" />
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00871">

Analytical procedures near the end of the audit of Cub Entertainment show an unexplained rise in gross margin from 31% to 39%, although prices and product mix did not change. Earlier tests found no misstatements. Which of the following should the auditor do?

- Conclude that the statements are fairly presented, since the tests found no errors
  > Clean results from earlier tests do not explain the new finding. An unexplained fluctuation at this stage suggests that the earlier procedures may have missed something.
- Express a qualified opinion, because the change in gross margin is unexplained
  > An unexplained fluctuation is a reason to gather more evidence, not a misstatement in itself. The opinion is modified only if the auditor concludes that the statements are materially misstated or it cannot obtain sufficient evidence.
- [o] Investigate the increase and perform further procedures as needed
  > Final analytical procedures test whether the statements are consistent with the auditor's understanding of the entity. An unexpected result sends the auditor back to work: inquiry of management, evidence to corroborate the answer, and other procedures as needed.
- Accept management's written representation that the margin is accurate
  > Written representations support other evidence but cannot replace it, least of all for a change that the evidence does not explain.

The overall analytical review near the end of the audit asks whether the financial statements are consistent with the auditor's understanding of the entity. A gross margin that rose eight points with no change in prices or product mix is not, and the earlier tests did not explain it. The auditor investigates the difference by inquiring of management, obtaining evidence about the response, and performing other procedures as necessary, and it may need to revise its risk assessment. Only after that work can the auditor decide whether the evidence supports its opinion.

```drawing
id: FIG-AUD-01326
# Nothing in the business explains the last eight points
text: A bar. Gross margin of 39%: 31% (with the same prices and mix) and 8 points (investigate).
stack max=45 Gross margin of 39%
- gray 31 31% ;; With the same prices and mix
- green 8 __8 points__ ;; Investigate
```

</MultipleChoice>

---

## Different Opinions on Different Statements {/* #different-opinions-on-different-statements */}

<Picture name="boat-count" />

The auditor's report covers each statement presented, and the opinion need not be the same for all of them. The most common case arises in a first-year audit. If the auditor cannot obtain sufficient evidence about **opening inventory**, the ending balance sheet may still be fully supported, but cost of sales, net income, and cash flows from operations depend on the unverified opening amount. The auditor may then issue an unmodified opinion on the balance sheet and a qualified opinion or disclaimer on the statements of income, retained earnings, and cash flows.

```drawing
id: FIG-AUD-00356
# With opening inventory unverified, only the balance sheet is supported
text: A line for the first year audited, from January 1 to December 31. There is not enough evidence for opening inventory on January 1. The statements of income, retained earnings, and cash flows cover the whole year and depend on it, so they get a qualified opinion or a disclaimer. The balance sheet is as of December 31, when ending inventory is supported, so it can get an unmodified opinion.
svg h=370
<text x="0" y="36" font-weight="500">Income, retained earnings, and cash flows</text><text x="0" y="86">A qualified opinion or a disclaimer</text>
<bar x="30" y="118" width="1126" class="gray" />
<path d="M30 232H1180" stroke="var(--text)" stroke-width="4" />
<circle cx="30" cy="232" r="15" fill="var(--page)" stroke="var(--text)" stroke-width="6" /><circle cx="1180" cy="232" r="17" fill="var(--green)" />
<text x="0" y="306" font-weight="500">January 1</text><text x="0" y="356" class="ax">Opening inventory: unverified</text>
<text x="1180" y="306" text-anchor="middle" font-weight="500">December 31</text><text x="1180" y="356" text-anchor="middle" class="ax">Ending inventory: supported</text>
<text x="1230" y="150" font-weight="500">The balance sheet</text><text x="1230" y="200">An unmodified opinion</text>
[phone]
svg w=760 h=700
<path d="M30 40V600" stroke="var(--text)" stroke-width="4" />
<circle cx="30" cy="40" r="15" fill="var(--page)" stroke="var(--text)" stroke-width="6" /><circle cx="30" cy="600" r="17" fill="var(--green)" />
<text x="90" y="53" font-weight="500">January 1</text><text x="90" y="103" class="ax">Opening inventory: unverified</text>
<text x="90" y="230" font-weight="500">Income, retained earnings,</text><text x="90" y="278" font-weight="500">and cash flows</text><text x="90" y="328">A qualified opinion or a disclaimer</text><text x="90" y="378" class="ax">They cover the whole year</text>
<text x="90" y="533" font-weight="500">December 31</text><text x="90" y="583" class="ax">Ending inventory: supported</text>
<text x="90" y="643" font-weight="500">The balance sheet</text><text x="90" y="691">An unmodified opinion</text>
```

**Example.** Kodiak Outfitters Inc. hires its first auditor in March of Year 1. The auditor counts the ending inventory on December 31, but it cannot get evidence about the opening inventory. Suppose that the opening inventory is \$500,000 too high:

| Year 1 | In the books | It should be |
|---|---:|---:|
| Opening inventory | \$11,000,000 | \$10,500,000 |
| Purchases | 38,000,000 | 38,000,000 |
| Less: ending inventory | (12,000,000) | (12,000,000) |
| **Cost of goods sold** | **\$37,000,000** | **\$36,500,000** |

Cost of goods sold is \$500,000 too high, so income before taxes is \$500,000 too low. But retained earnings were \$500,000 too high on January 1, before taxes, and the year's income takes the same amount back out. By December 31, they are right again. That is why a problem in opening inventory can reach the statements that cover the whole year and leave the ending balance sheet alone.

What is not allowed is a **piecemeal opinion**. When the auditor expresses an adverse opinion or disclaims an opinion on the financial statements as a whole, the same report may not include an unmodified opinion on a single statement or on specific elements, accounts, or items of the statements. Such an opinion would contradict, and appear to outweigh, the overall conclusion. The first-year example above is different: there the auditor issues separate opinions on separate statements, and no opinion covers the statements as a whole.

<MultipleChoice id="MCQ-AUD-00872">

In its first audit of Panda Industries, the auditor obtained sufficient appropriate evidence for every December 31, Year 2, balance but not for opening inventory. The possible effects on the income statement are material but not pervasive. What opinions should the auditor express on the balance sheet and on the income statement, respectively?

- Unmodified; unmodified
  > Opening inventory enters cost of sales, so the unverified amount could misstate Year 2 net income. The income statement cannot receive a clean opinion.
- [o] Unmodified; qualified
  > The year-end balance sheet is fully supported, so its opinion is unmodified. The possible effect of opening inventory on cost of sales is material but not pervasive, so the opinion on the income statement is qualified.
- Unmodified; disclaimer
  > A disclaimer on the income statement would fit if the possible effects were pervasive. Here they are material but not pervasive, so a qualified opinion is the right response.
- Qualified; qualified
  > The limitation does not reach the balance sheet: the auditor supported every year-end amount. Different statements can receive different opinions.

The auditor's report covers each statement presented, and the opinions need not match. In a first-year audit, an unverified opening inventory affects the statements of income, retained earnings, and cash flows (through cost of sales and net income) but not the ending balance sheet, because an error in opening inventory reverses through net income by year-end. So the auditor may express an unmodified opinion on the balance sheet and a modified opinion on the other statements: qualified when the possible effects are material but not pervasive, as here, and a disclaimer when they are pervasive. This is not a piecemeal opinion, because no opinion covers the statements as a whole.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00873">

The auditor will disclaim an opinion on Sloth Security's financial statements because of missing records. Sloth asks that the same report express an unmodified opinion on cash and accounts payable, for which the evidence is sufficient. What should the auditor do?

- Include the opinion, since the evidence supports both accounts
  > Sufficient evidence about two accounts does not make an opinion on them acceptable here. In a report that disclaims on the statements as a whole, an opinion on specific accounts would appear to outweigh the disclaimer.
- Include the opinion, but in an other-matter paragraph after the disclaimer
  > Moving the opinion to an other-matter paragraph does not change what it is. The report would still contain an unmodified opinion on specific accounts beside a disclaimer.
- Replace the disclaimer with a qualified opinion that excepts the other accounts
  > The possible effects are pervasive, which calls for a disclaimer. A qualified opinion is for possible effects that are material but not pervasive.
- [o] Decline, because a piecemeal opinion is not permitted with a disclaimer
  > When the auditor disclaims an opinion on the statements as a whole, the same report may not include an unmodified opinion on specific elements, accounts, or items.

When the auditor expresses an adverse opinion or disclaims an opinion on the financial statements as a whole, the same report may not include an unmodified opinion on a single statement or on specific elements, accounts, or items of the statements. Such a piecemeal opinion would contradict the overall conclusion and appear to outweigh it. This differs from separate opinions on separate statements, such as an unmodified opinion on the balance sheet and a disclaimer on the income statement, where no opinion covers the statements as a whole.

```drawing
id: FIG-AUD-01327
# A part may not contradict the whole
text: A table. On the whole, What Sloth asks for: A disclaimer; Statement by statement: No opinion. On a part, What Sloth asks for: Unmodified, on cash; Statement by statement: Unmodified, on the balance sheet. In one report?, What Sloth asks for: No; Statement by statement: Yes.
table | What Sloth asks for | Statement by statement
- On the whole | A disclaimer | No opinion
- On a part | Unmodified, on cash | Unmodified, on the balance sheet
- (total) In one report? | __No__ | Yes
[phone]
table | Sloth's request | One by one
- The whole | A disclaimer | No opinion
- A part | Unmodified, on cash | Unmodified, on the balance sheet
- (total) One report? | __No__ | Yes
```

</MultipleChoice>

### Reporting on a Single Statement or Element {/* #reporting-on-a-single-statement-or-element */}

Sometimes the engagement itself covers less than a complete set of financial statements. A buyer may want only an audited balance sheet, or a licensor only an audited schedule of the royalties it is owed. AICPA auditing standards (GAAS) also govern audits of a **single financial statement** or of a **specific element, account, or item** of a financial statement. Such an engagement is not a scope limitation. If the auditor's access to the records is not limited and it performs every procedure it considers necessary, reporting on the balance sheet alone is simply a narrower reporting objective, and the opinion on that statement can be unmodified. Materiality is set for the statement or element being reported on, which is usually lower than materiality for the complete set, so an audit of one account often calls for more work on that account than the audit of the complete set did.

**Example.** Kodiak Outfitters Inc. pays rent on one store as a percentage of the store's sales, and the landlord wants those sales audited. For the complete set of statements, the auditor set materiality at \$200,000, which is 5% of income before taxes of \$4,000,000. For the store's sales, it uses 2% of \$1,200,000, or \$24,000. Now suppose that \$40,000 of orders picked up at the store were left out of its sales. In the audit of the complete set, that is not material. In the audit of the store's sales, it is. So the auditor has to look for much smaller misstatements, and it tests many more of the store's sales.

```drawing
id: FIG-AUD-01738
# A smaller audit looks for smaller mistakes
text: Two bars on one scale. Materiality for the complete set of statements is $200,000, which is 5% of income before taxes of $4,000,000. Materiality for the sales of one store is $24,000, which is 2% of its sales of $1,200,000.
slide: aud/14.6/mat
stack max=200000 The complete set of statements
- gray 200000 $200,000 ;; 5% of income before taxes of $4,000,000
stack max=200000 The sales of one store
- green 24000 __$24,000__ ;; 2% of its sales of $1,200,000
```

The harder case is an element of statements that received an adverse opinion or a disclaimer. The piecemeal rule above bars an unmodified opinion on any part of the statements in the same report. In a **separate** report, the auditor may still express an unmodified opinion on a specific element, but only if the report is not published together with the report containing the adverse opinion or disclaimer, the element is not a major portion of the complete set, and the element is not, and is not based on, stockholders' equity or net income. A bonus figured on net income fails the last test, since net income depends on nearly every account. A single financial statement is always treated as a major portion, so an unmodified opinion on, say, the balance sheet is not allowed even in a separate report.

**Example.** Honeycomb & Hollow LLP disclaims an opinion on the complete financial statements of Bear Co., a nonissuer. Bear's licensor asks for an audited schedule of the royalties Bear owes it on its sales, a small item in Bear's statements. The firm may audit the schedule and express an unmodified opinion on it in a separate report that is not published with the disclaimer. It may not issue a separate unmodified opinion on Bear's income statement.

```drawing
id: FIG-AUD-00357
# After a disclaimer, can a separate report on one part be unmodified? (AICPA)
text: Three questions under AICPA auditing standards (GAAS) about a separate report on one part of Bear's statements. If it is published together with the disclaimer, if the part is a major portion of the statements, as a single statement always is, or if the part is based on net income or equity, as a bonus on profit is, an unmodified opinion is not allowed. If the three answers are no, as for the royalty schedule, it is allowed.
fork
- Is it published with the disclaimer? | Yes > Not allowed
- Is it a major portion of the statements? | Yes > Not allowed, as for the income statement
- Is it based on net income or equity? | Yes > Not allowed, as for a bonus on profit
- (end) Allowed, as for the royalty schedule
```

<MultipleChoice id="MCQ-AUD-00874">

Kodiak Partners, a nonissuer, engages an auditor to audit only its balance sheet and related notes. The auditor has full access to Kodiak's records, performs every procedure it considers necessary, and finds no material misstatements. Which of the following opinions should the auditor express?

- [o] An unmodified opinion on the balance sheet
  > The engagement covers the balance sheet alone, the auditor's access was not limited, and the evidence supports the statement. A narrower reporting objective is not a scope limitation, so the opinion on the balance sheet is unmodified.
- A qualified opinion, because the other statements were not audited
  > Not auditing statements that the engagement does not cover is not a scope limitation. A scope limitation arises when the auditor cannot obtain the evidence it needs for what it reports on.
- An adverse opinion, because the other statements are not presented
  > A single financial statement with its notes can be presented fairly in accordance with GAAP. Leaving out statements that the engagement does not cover is not a departure from the framework.
- A disclaimer of opinion, because a complete set was not audited
  > A disclaimer is for a pervasive inability to obtain evidence. Nothing limited the auditor's access to evidence about the balance sheet it was engaged to audit.

An auditor may be engaged to audit a single financial statement, such as a balance sheet. Such an engagement has a limited reporting objective, not a scope limitation, as long as the auditor's access to the records is not limited and it performs all the procedures it considers necessary. Kodiak gave full access, the procedures were complete, and the audit found no material misstatements, so the auditor expresses an unmodified opinion on the balance sheet.

```drawing
id: FIG-AUD-01328
# Asked for less is not the same as shown less
text: A table. What is missing, Limited objective: The other statements; Scope limitation: Evidence. Access to records, Limited objective: Full, as at Kodiak; Scope limitation: Cut off. Opinion, Limited objective: Unmodified; Scope limitation: Modified, if material.
table | Limited objective | Scope limitation
- What is missing | The other statements | Evidence
- Access to records | Full, as at Kodiak | Cut off
- (total) Opinion | __Unmodified__ | Modified, if material
[phone]
table | Limited objective | Scope limitation
- Missing | Other statements | Evidence
- Records | All open | Cut off
- (total) Opinion | __Unmodified__ | Modified
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00875">

After an adverse opinion on Sloth Security's financial statements, the auditor separately audits accounts receivable, which are 7% of total assets, and finds no misstatements. A report on them would not be published with the adverse opinion. Which of the following may the auditor issue?

- An unmodified opinion on the balance sheet, in a separate report
  > A single financial statement is treated as a major portion of the complete set. After an adverse opinion on the complete set, an unmodified opinion on the balance sheet is not allowed, even in a separate report.
- [o] An unmodified opinion on the receivables, in a separate report
  > The receivables are not a major portion of the statements and are not based on equity or net income, and the report will not be published with the adverse opinion. All three conditions are met.
- An unmodified opinion on the receivables, in the existing report
  > An opinion on a specific element in the report that contains the adverse opinion would be a piecemeal opinion, which would contradict the overall conclusion and appear to outweigh it.
- No opinion on the receivables, in any report, after an adverse opinion
  > An adverse opinion on the complete set does not rule out every later opinion on its parts. A separate report on a specific element is allowed when the conditions are met.

After an adverse opinion or a disclaimer on the complete set, the same report may not include an unmodified opinion on any part of the statements. In a separate report, the auditor may express an unmodified opinion on a specific element only if the report is not published together with the report containing the adverse opinion, the element is not a major portion of the complete set, and the element is not, and is not based on, stockholders' equity or net income. Sloth's receivables, at 7% of total assets, are not a major portion, and the other two conditions are met. A single financial statement, such as the balance sheet, is always treated as a major portion, so it cannot receive an unmodified opinion even in a separate report.

</MultipleChoice>

---

## Group Audits and Other Auditors {/* #group-audits-and-other-auditors */}

Many entities prepare **group financial statements** that combine a parent with subsidiaries, divisions, or other **components**, and some components are audited by other firms. The AICPA revised its group audit standard for nonissuers for audits of group financial statements for periods ending on or after December 15, 2026.

:::note[2026 versus 2027]

The revised AICPA group audit standard is eligible for testing starting January 1, 2027. Candidates testing in 2026 are tested on the previous GAAS group audit standard, which identified "significant components," used "component auditor" for any other auditor whether or not on the engagement team, and called the no-reference approach "assuming responsibility."

:::

### Nonissuers (Revised Group Audit Standard) {/* #nonissuers-under-sas-149 */}

<Picture name="visits-store" />

The **group engagement partner** is responsible for the group audit and for the auditor's report on the group financial statements. The revised AICPA group audit standard takes a **risk-based approach**: instead of classifying components as "significant," the group auditor identifies and assesses the risks of material misstatement of the group financial statements and decides where audit work is needed to respond to them. To address **aggregation risk** (small misstatements at several components adding up to a material amount for the group), the group auditor sets **component performance materiality** lower than group performance materiality.

The group auditor then decides how to treat the work of another firm's auditors.

**Being involved in the work of component auditors.** A **component auditor** performs audit work on a component for the group audit and, under the revised AICPA standard, is a **member of the engagement team**. The group engagement partner directs, supervises, and reviews the component auditor's work, just as for the firm's own staff, under the AICPA's engagement quality management standard. The group auditor evaluates the component auditor's competence and independence, communicates the work to be done and the materiality to use, and receives two-way communications about significant matters, including fraud, related parties, and going concern. The group auditor's report does not mention the component auditor, because the group engagement partner takes responsibility for all of the work.

<Picture name="aud/8.11/two-reports" />

**Making reference to a referred-to auditor.** Alternatively, the group auditor may rely on another firm's own audit report on a component and **make reference** to it in the group report. That firm is a **referred-to auditor** and is **not** part of the engagement team. The group report states that the component's financial statements were audited by other auditors and indicates the portion of the group they represent (for example, a percentage of total assets and revenues). The referred-to auditor is not named unless that firm agrees and its report is presented with the group auditor's. Making reference divides responsibility; it is **not** a modification of the opinion. Before making reference, the group auditor confirms that the referred-to auditor is independent and competent, that its report is not restricted as to use, and that its audit was performed under standards that permit reference, such as GAAS or PCAOB standards. A component that uses a different financial reporting framework from the group's is not ruled out, but two more conditions apply: the framework's criteria for material items must be similar to the group's, and the group auditor must obtain enough evidence to evaluate the adjustments that convert the component's statements to the group's framework without being involved in the component audit. The group report then names the component's framework and states that the group auditor takes responsibility for those adjustments.

<Picture name="alarm-install" />

**Example.** Bear Co. owns Sloth Security, which another firm audits. If the group auditor involves Sloth's auditors in the group audit, directing their work, setting component performance materiality, and reviewing their documentation, the group report makes no mention of them. If the group auditor instead relies on the other firm's separate audit report on Sloth, the group report refers to that audit and states the share of consolidated total assets and revenues that Sloth represents.

Say that Sloth is 10% of consolidated total assets and 12% of consolidated revenues. The two reports would differ like this:

```drawing
id: FIG-AUD-00358
# What Bear's report says about Sloth's auditors (AICPA)
text: Bear's group report in two versions, under the revised AICPA group audit standard. When the group auditor is involved in the work of Sloth's auditors, the report covers Bear and its subsidiaries and says nothing about them, and the group engagement partner takes responsibility for all of the work. When it makes reference, the report says that the group auditor did not audit Sloth, which is 10 percent of consolidated total assets and 12 percent of consolidated revenues, and that as far as the opinion relates to Sloth, it is based solely on the report of the other auditors. The opinion is not modified in either one.
slide: aud/8.11/reports/2
[left 50]
doc Involved in their work ;; Independent Auditor's Report
- We have audited the consolidated financial statements of Bear Co. and its subsidiaries... |
note No mention of Sloth's auditors ;; The group engagement partner takes responsibility for all of the work
[right]
doc Making reference ;; Independent Auditor's Report
- We did not audit the financial statements of Sloth Security, which reflect 10 percent of consolidated total assets and 12 percent of consolidated revenues... |
- ...our opinion, insofar as it relates to the amounts included for Sloth Security, is based solely on the report of the other auditors. |
note Responsibility is divided ;; The opinion is not modified
```

<MultipleChoice id="MCQ-AUD-00876">

Kodiak Partners, a nonissuer, owns Cub Entertainment, whose financial statements another CPA firm audits under GAAS. In its audit of Kodiak's consolidated financial statements, Honeycomb & Hollow LLP decides to make reference to the other firm's audit report on Cub rather than involve that firm in the group audit. Which of the following statements is correct?

- The other firm becomes a member of the group audit's engagement team
  > A component auditor that the group auditor involves in the group audit is part of the engagement team. A referred-to auditor is not, because the group auditor relies on its separate report instead of directing its work.
- The group opinion is qualified because responsibility for the audit is divided
  > Making reference divides responsibility, but it is not a modification of the opinion. The opinion on Kodiak's statements can still be unmodified.
- [o] The group report states the portion of the group the other firm audited
  > When the group auditor makes reference, the report says that other auditors audited the component and indicates the magnitude of that portion, such as its share of total assets and revenues.
- The group report names the other firm, whether or not it consents
  > A referred-to auditor is not named unless it agrees and its report is presented together with the group auditor's report.

A group auditor can either involve another firm in the group audit, directing and reviewing its work as part of the engagement team, or make reference to that firm's separate audit report. Making reference divides responsibility: the group report states that other auditors audited the component and gives the portion of the group they audited, usually as percentages of total assets and revenues. It does not name the other firm without its permission, and it is not a qualification of the opinion. Before making reference, the group auditor confirms that the other firm is independent and competent and that its audit followed standards that permit reference, such as GAAS.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00877">

The group auditor of Bear Co., a nonissuer, will involve the auditors of a subsidiary, Sloth Security, in the group audit. Group performance materiality is \$400,000. Why does the group auditor set component performance materiality for Sloth lower, at \$150,000?

- Sloth's auditors are outside the engagement team, so their work is less reliable
  > Under the revised AICPA group audit standard, a component auditor that the group auditor involves in the group audit is a member of the engagement team, directed and reviewed like the firm's own staff.
- The group report must disclose the portion of the group that Sloth represents
  > The report states the portion audited by others only when the group auditor makes reference to a referred-to auditor. Here it involves Sloth's auditors instead, and the report does not mention them.
- [o] Misstatements at Sloth and other components could add up to a material amount
  > This is aggregation risk: misstatements that are small at each of several components can add up to a misstatement that is material to the group financial statements.
- Sloth's own financial statements must receive a separate unmodified opinion
  > The component work serves the group audit. Nothing in the group audit calls for a separate opinion on Sloth's own statements.

Under the revised AICPA group audit standard, the group auditor addresses aggregation risk, the risk that small misstatements at several components add up to an amount that is material to the group financial statements, by setting component performance materiality lower than group performance materiality. Component auditors that the group auditor involves are members of the engagement team, and the group report does not mention them. Stating the portion of the group audited by others applies only when the group auditor makes reference to a referred-to auditor.

```drawing
id: FIG-AUD-01329
# At $400,000 each, two components could miss too much
text: Bars to compare. Group performance materiality: $400,000. If two components were each tested to $400,000: Up to $400,000 (Sloth) and Up to $400,000 (another component). With Sloth at $150,000: $150,000 (Sloth) and Room for the others.
stack max=800000 Group performance materiality
- gray 400000 $400,000
stack max=800000 If two components were each tested to $400,000
- dark 400000 Up to $400,000 ;; Sloth
- dark 400000 Up to $400,000 ;; Another component
stack max=800000 With Sloth at $150,000
- green 150000 $150,000 ;; Sloth
- (hatch) 250000 Room for the others
```

</MultipleChoice>

### Issuers {/* #issuers */}

For issuer audits, PCAOB standards govern how the **lead auditor** plans and supervises the work of other auditors whose work it uses without making reference. PCAOB standards (effective for fiscal years ending on or after December 15, 2024) also govern **dividing responsibility** with a referred-to auditor: the lead auditor's report states the division of responsibility, names the referred-to auditor and refers to its report, and gives the magnitude of the portion that firm audited.

<RealExample logos="newmont" title="Two audit firms, and a report that divides the work">

<Picture name="gold-mine" />

Newmont's report for 2025 divides responsibility in this way. EY audits the gold company, and another firm audits the Nevada mines, of which Newmont owns 38.5%. [EY's report](https://s24.q4cdn.com/382246808/files/doc_earnings/2025/q4/filing/Q4-2025-10-K.pdf), dated February 19, 2026, says, "We did not audit the financial statements of Nevada Gold Mines LLC," gives the size of that part (13% of Newmont's assets and 16% of its sales), and states that its opinion on it "is based solely on the report of PricewaterhouseCoopers LLP." The opinion is still unqualified. Under the AICPA's rules, the other firm would be named only if it agreed and its report was presented too.

</RealExample>

#### Serving as Lead Auditor {/* #serving-as-lead-auditor */}

Before relying on other firms, the engagement partner on an issuer audit has to decide whether the partner's own firm is doing enough of the work to be the lead auditor at all. A firm that signs the report takes responsibility for the opinion, and it cannot do that credibly if other firms audit nearly everything that matters. Under PCAOB audit planning standards, the engagement partner determines whether the participation of the partner's firm is sufficient for it to carry out the responsibilities of a lead auditor and to report as such on the company's financial statements. In making that determination, the partner weighs the importance of the portion of the financial statements the firm audits, including the risks of material misstatement in that portion, against the portions that other auditors audit. If the firm's share falls short, it must take on more of the work itself before it can serve as lead auditor. When other firms perform significant parts of the audit, the auditor also tells the audit committee the basis for concluding that it can serve as lead auditor.

<Picture name="office" />

**Example.** Panda Industries, an issuer, has a small U.S. headquarters and three large foreign subsidiaries that hold 85% of its assets and carry its significant risks. If Honeycomb & Hollow LLP planned to audit only the headquarters and the consolidation, leaving the subsidiaries to three other firms, the engagement partner would have to question whether the firm's participation is sufficient. Performing the audit procedures at the largest subsidiary itself could give the firm a share that supports serving as lead auditor.

```drawing
id: FIG-AUD-00359
# Is Honeycomb's share of Panda large enough to lead? (PCAOB)
text: A bar for Panda Industries' assets under the first plan. Honeycomb & Hollow would audit the headquarters, 15% of the assets. Three other firms would audit the foreign subsidiaries, which hold 85% of the assets and carry the significant risks. Under PCAOB audit planning standards, the engagement partner has to decide whether the firm's participation is sufficient to serve as lead auditor.
slide: aud/8.11/public/4
stack max=100 Panda's assets
- green 15 15% ;; Honeycomb
- gray 85 85% ;; Three other firms, with the significant risks
```

<MultipleChoice id="MCQ-AUD-00878">

Honeycomb & Hollow LLP will audit the headquarters and consolidation of Grizzly Industries, an issuer, and other firms will audit subsidiaries that hold 70% of its assets. In deciding whether Honeycomb's participation is sufficient to serve as lead auditor, what should the engagement partner consider?

- The number of years Honeycomb has served as Grizzly's auditor
  > Tenure appears in an issuer's audit report, but it says nothing about how much of the current audit Honeycomb performs or how important that work is.
- [o] The risks and importance of the portion it audits, compared with the others
  > The engagement partner weighs the importance of the portion of the financial statements that Honeycomb audits, including its risks of material misstatement, against the portions that the other firms audit.
- Whether each other firm is registered with the PCAOB and independent of Grizzly
  > The other firms' registration and independence matter when Honeycomb plans to use their work, but they do not show whether Honeycomb's own share of the audit is enough to make it the lead auditor.
- Whether Grizzly's audit committee has approved the firm to serve as lead auditor
  > The audit committee appoints the auditor, but its approval does not show that the firm performs enough of the work to take responsibility for the opinion. The engagement partner must make that determination.

Under PCAOB audit planning standards, when other auditors take part in an issuer audit, the engagement partner determines whether the participation of the partner's firm is sufficient for it to carry out the responsibilities of a lead auditor and to report as such. The partner weighs the importance of the portion of the financial statements the firm audits, including its risks of material misstatement, against the portions the other firms audit. With 70% of the assets audited by others, the partner must consider whether the headquarters and consolidation work is important enough; if not, Honeycomb would need to take on more of the work itself. Tenure, the other firms' registration, and the audit committee's approval do not answer that question.

</MultipleChoice>

---

## Related Reporting Topics {/* #related-reporting-topics */}

Several reporting situations have their own chapters. Comparative financial statements, changes in auditors, and reports by predecessor auditors are covered in [Comparative Statements and Consistency](./comparative-statements-and-consistency.md). Emphasis-of-matter and other-matter paragraphs are covered in [Emphasis of Matter and Other Matter Paragraphs](./emphasis-of-matter-and-other-matter-paragraphs.md). Reports on cash, tax, regulatory, and contractual basis financial statements are covered in [Special-Purpose Frameworks](./special-purpose-frameworks.md).

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Two sets of standards** | Nonissuers follow AICPA auditing standards (GAAS); issuers and SEC-registered brokers and dealers follow PCAOB standards; citing two sets requires full compliance with both |
| **Reasonable assurance** | High but not absolute assurance due to inherent limitations (judgment in estimates, sampling and persuasive evidence, fraud concealment, timeliness and cost) |
| **General requirements (SEJEC)** | Professional **s**kepticism, **e**thics/independence, professional **j**udgment, sufficient appropriate **e**vidence, and **c**ompliance with standards |
| **Forming the opinion** | Weigh sufficiency/appropriateness of evidence, uncorrected misstatements, qualitative accounting practices and bias, framework compliance, overall fair presentation, final analytical review, and completion matters |
| **Different opinions vs. piecemeal opinions** | Separate opinions on separate statements (e.g., unmodified on balance sheet, qualified/disclaimer on income statement when opening inventory is unverified) are allowed; a **piecemeal opinion** alongside an adverse opinion or disclaimer in the same report is prohibited |
| **Single statement or element** | Narrower objective, not a scope limitation; after an adverse opinion or disclaimer, a separate unmodified opinion on an element is allowed only if not published together, not a major portion (a single statement is always a major portion), and not based on equity or net income |
| **Group audits (nonissuers)** | Risk-based approach with component performance materiality below group performance materiality; either involve a **component auditor** as part of the engagement team (no report reference) or divide responsibility by making reference to a **referred-to auditor** (not named unless it consents and its report is presented) |
| **Group audits (issuers)** | Lead auditor must verify its own participation is sufficient (weighing risks and importance); dividing responsibility names the referred-to auditor, refers to its report, and states the magnitude audited |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00879">

Bear Co., a nonissuer, has borrowed \$2 million from Polar Bank. Bear's Year 2 financial statements carry Honeycomb & Hollow LLP's unmodified opinion, and Bear's net income rose 12% from Year 1. A loan officer at Polar Bank says the opinion shows that the loan is safe. What does the unmodified opinion provide to the bank?

- Absolute assurance that the statements are fairly presented
  > An audit provides reasonable assurance, a high but not absolute level, because of its inherent limitations: judgment in financial reporting, testing on a sample basis, and fraud that may be concealed.
- Assurance that Bear's management has run the business efficiently
  > The opinion addresses the fair presentation of the financial statements. It does not evaluate how well management runs the business.
- Assurance that Bear will be able to repay its loan from Polar Bank when due
  > An audit opinion does not promise that the entity will survive or meet its obligations. It addresses only whether the statements are fairly presented.
- [o] Reasonable assurance that the statements are fairly presented
  > The purpose of an audit is to increase users' confidence in the statements by expressing an opinion, based on reasonable assurance, on whether they are presented fairly in all material respects.

An audit increases the confidence that users can place in the financial statements by expressing an opinion on whether they are presented fairly, in all material respects. Because of the inherent limitations of an audit, the opinion rests on reasonable assurance, not absolute assurance. It addresses fair presentation only: it does not promise that Bear will survive or repay its debts, and it does not say that management runs the business well. The bank still has to judge Bear's ability to repay for itself. The size of the loan and the rise in net income do not change what the opinion covers.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00880">

To test the existence of 40 of Panda Industries' customer balances, the auditor replaces an examination of customer statements printed by Panda's staff with confirmations received directly from the customers. How does the change affect the audit evidence about existence?

- [o] Its appropriateness improves, because outside evidence is more reliable
  > Appropriateness is the quality of evidence: its relevance and its reliability. Evidence the auditor obtains directly from independent outside parties is more reliable than documents produced by the client.
- Its sufficiency increases, because confirmations provide more evidence
  > Sufficiency is the quantity of evidence. The auditor tests the same 40 balances, so the quantity is unchanged; what changes is the quality.
- Its relevance improves, because confirmations test a different assertion
  > Both procedures address the existence of the same 40 balances, so relevance to that assertion does not change. The change is in the source of the evidence, which affects its reliability.
- It has no effect, because the auditor tests the same number of balances
  > Evidence is judged on its quality as well as its quantity. The source of the evidence changed, and with it the evidence's reliability.

Every audit requires sufficient appropriate evidence: enough of it (sufficiency) and of good enough quality (appropriateness, meaning relevance and reliability). Replacing client-printed copies with confirmations received directly from customers tests the same 40 balances for the same assertion, so the quantity of evidence and its relevance to existence are unchanged. Its reliability rises, because evidence obtained directly by the auditor from independent outside sources is more reliable than evidence produced by the client. So the change improves the appropriateness of the evidence.

```drawing
id: FIG-AUD-01330
# Only the reliability of the evidence changes
text: A table. How much evidence, Printed by Panda's staff: 40 balances; Sent by the customers: 40 balances. Relevant to, Printed by Panda's staff: Existence; Sent by the customers: Existence. Reliability, Printed by Panda's staff: Lower; Sent by the customers: Higher.
table | Printed by Panda's staff | Sent by the customers
- How much evidence | 40 balances | 40 balances
- Relevant to | Existence | Existence
- Reliability | Lower | __Higher__
[phone]
table | From Panda | From customers
- How much | 40 balances | 40 balances
- Relevant to | Existence | Existence
- Reliability | Lower | __Higher__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00881">

In its first audit of Kodiak Partners, for Year 2, the auditor could not verify opening inventory, and management declined to correct a \$140,000 overstatement of year-end accounts receivable and revenue. With materiality of \$100,000, the combined effects are material but not pervasive. What opinions should the auditor express on the balance sheet and on the income statement, respectively?

- Unmodified; qualified
  > This would be right if the only problem were the opening inventory, which affects the income statement but not the year-end balance sheet. The uncorrected overstatement of receivables misstates the balance sheet too.
- [o] Qualified; qualified
  > The \$140,000 overstatement of receivables materially misstates the balance sheet, and the income statement is affected both by the overstated revenue and by the unverified opening inventory. Each effect is material but not pervasive.
- Qualified; disclaimer
  > A disclaimer calls for possible effects of a scope limitation that are pervasive. The facts say the effects on the income statement are not pervasive, even taken together.
- Adverse; qualified
  > An adverse opinion is for misstatements that are material and pervasive. Management's refusal to correct a misstatement that is material but not pervasive leads to a qualified opinion.

In forming the opinion, the auditor evaluates whether uncorrected misstatements are material, and the report covers each statement, with opinions that need not match. The \$140,000 overstatement exceeds the \$100,000 materiality and is not pervasive, so it calls for a qualified opinion on each statement it misstates: the balance sheet, through receivables, and the income statement, through revenue. The unverified opening inventory affects Year 2 cost of sales but not the year-end balance sheet, and its possible effects are material but not pervasive, which is a second reason to qualify the opinion on the income statement. So both opinions are qualified.

```drawing
id: FIG-AUD-01331
# Two problems, and which statement each one reaches
text: A table. Receivables and revenue, $140,000 too high, Balance sheet: Misstated; Income statement: Misstated. Opening inventory, not verified, Balance sheet: No effect; Income statement: Not enough evidence. Opinion, Balance sheet: Qualified; Income statement: Qualified.
table | Balance sheet | Income statement
- Receivables and revenue, $140,000 too high | __Misstated__ | Misstated
- Opening inventory, not verified | No effect | Not enough evidence
- (total) Opinion | Qualified | Qualified
[phone]
table | Balance sheet | Income
- $140,000 too high | __Misstated__ | Misstated
- Opening inventory | No effect | No evidence
- (total) Opinion | Qualified | Qualified
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00882">

Honeycomb & Hollow LLP audits the group financial statements of Cub Entertainment, a nonissuer, under the AICPA's current standard for group audits. Cub has 12 subsidiaries. The two largest hold 40% and 18% of group assets, and the other ten are much smaller. How does the group auditor decide where audit work on the components is needed?

- By auditing the complete financial statements of every subsidiary
  > The standard does not call for a full audit of every component. The group auditor decides where work is needed to respond to the assessed risks for the group statements.
- By treating each subsidiary above 15% of group assets as significant
  > Classifying components as significant by size, for example above 15% of a chosen benchmark, was the approach of the previous GAAS group audit standard. The revised standard drops the concept of a significant component.
- [o] By assessing the group statements' risks of material misstatement
  > The revised AICPA group audit standard takes a risk-based approach: the group auditor identifies and assesses the risks of material misstatement of the group financial statements and plans work to respond to them, wherever in the group they arise.
- By letting each component auditor decide what work its component needs
  > The group engagement partner is responsible for the group audit and directs, supervises, and reviews the component auditors' work. Component auditors do not set the scope of the group audit.

The AICPA's revised standard for group audits replaced the earlier approach, which classified components as significant by size or risk, with a risk-based approach. The group auditor identifies and assesses the risks of material misstatement of the group financial statements and decides where audit work is needed to respond to them, setting component performance materiality below group performance materiality to address aggregation risk. The sizes of Cub's two largest subsidiaries matter only as they bear on those risks. The group engagement partner, not the component auditors, is responsible for the scope of the group audit.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00883">

Honeycomb & Hollow LLP audits Bear Co., a nonissuer. Another independent, competent CPA firm audits Bear's subsidiary, Panda Industries, whose bonds are registered with the SEC, and issues an unrestricted report. Both companies use the same financial reporting framework. Which of the following is correct?

- [o] Panda's audit follows PCAOB standards, and Honeycomb may make reference to it
  > Panda's registered bonds make it an issuer, so its audit follows PCAOB standards. An audit under PCAOB standards is one a group auditor may make reference to when the other conditions are met, as they are here.
- Panda's audit follows AICPA standards, because its parent is a nonissuer
  > Panda's own status decides the standards for its audit. Its registered bonds make it an issuer, whatever the status of the company that owns it.
- Panda's audit follows PCAOB standards, so Honeycomb may not make reference to it
  > Making reference does not require an audit under GAAS. An audit performed under PCAOB standards also permits reference.
- Panda's audit follows PCAOB standards, so Bear's audit must follow them as well
  > Bear has no securities registered with the SEC, so it is a nonissuer and its group audit follows GAAS. A subsidiary's status does not change its parent's.

The client's status decides the standards. Panda's bonds registered with the SEC make it an issuer, so its audit follows PCAOB standards, while Bear, a nonissuer, is audited under GAAS. In the group audit of Bear, Honeycomb may make reference to the other firm's audit of Panda if the conditions are met: the audit followed standards that permit reference, such as GAAS or PCAOB standards; the report is not restricted; and the other firm is independent and competent. Panda also uses Bear's framework, so the added conditions for a component on a different framework do not arise. All are met, so Honeycomb may make reference, stating in its report the portion of the group that Panda represents.

```drawing
id: FIG-AUD-01332
# Each company's own status picks its auditing standards
text: The Bear group: Bear: A nonissuer: GAAS, by Honeycomb; Panda: Registered bonds: PCAOB standards, by the other firm.
tree
- The Bear group
  - Bear ;; A nonissuer: GAAS, by Honeycomb
  - Panda ;; __Registered bonds__: PCAOB standards, by the other firm
```

</MultipleChoice>
