---
uid: aud-litigation-claims-and-assessments
description: "Auditing litigation and claims: the letter of audit inquiry, the lawyer's reply, and the report. Free AUD chapter with practice questions."
---

# Litigation, Claims, and Assessments

<Picture name="gavel" />

A pending lawsuit can turn into a large liability or vanish when the case is dismissed, and management is often the party least eager to talk about it. The auditor's task is to find out what litigation, claims, and assessments exist, to evaluate their likely outcome, and to decide whether the financial statements account for and disclose them properly. The governing standards are AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers, and they work the same way in substance. This chapter starts with the accounting the auditor is evaluating, then covers the procedures that detect legal matters, the letter of inquiry to the client's lawyers, and the effect on the auditor's report.

---

## What the Auditor Is Evaluating {/* #what-the-auditor-is-evaluating */}

Litigation creates a **loss contingency** under ASC 450-20, and the accounting depends on how likely an unfavorable outcome is:

| Likelihood of loss | Meaning | Accounting |
|---|---|---|
| **Probable** | Likely to occur | **Accrue** if the amount can be reasonably estimated, and disclose. If it cannot be estimated, disclose the nature of the matter and say an estimate cannot be made |
| **Reasonably possible** | More than remote but less than likely | **Disclose** the nature and an estimate of the possible loss or range (or say an estimate cannot be made); no accrual |
| **Remote** | Slight | Generally no disclosure (certain guarantees are an exception) |

When a probable loss is estimated as a range and no amount in the range is a better estimate than any other, the entity accrues the **minimum** of the range and discloses the possible additional loss. If Bear Co.'s lawyers and management conclude that a class-action product liability suit will probably result in a loss of \$3,000,000 to \$8,000,000, with no amount more likely than another, Bear Co. accrues \$3,000,000 and discloses the range. The accounting rules are in FAR's [Contingencies](../../far/liabilities/contingencies.md#loss-contingencies) chapter, and an exercise that works from a lawyer's letter and other year-end documents is in [Commitments and Warranties](../../far/liabilities/commitments-and-warranties.md#exercise-grizzly-inc).

```drawing
id: FIG-AUD-00304
# Bear accrues the low end and discloses the rest
text: A bar of $8,000,000, the high end of Bear Co.'s range. The first $3,000,000 is accrued. The other $5,000,000 is a possible additional loss, which goes in the notes.
slide: aud/11.6/back/2
stack max=8000000 The class action: a probable loss of up to $8,000,000
- green 3000000 $3,000,000 ;; Accrued
- (hatch) 5000000 $5,000,000 ;; In the notes, as a possible additional loss
```

<RealExample logos="crowdstrike, delta" title="A lawsuit whose loss could not be estimated">

<Picture name="stuck-travelers" />

A loss that is only reasonably possible looks different. In July 2024, a faulty update from CrowdStrike, a security software company, crashed computers around the world, and Delta Air Lines sued it that October. At October 31, 2026, the case was still open. CrowdStrike's [note on the lawsuits](https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/R18.htm) over the incident said that a loss was reasonably possible and that "it is not possible to estimate the amount of any loss." An auditor does not have to know how such a case will end. The auditor checks that the note tells readers what is known, and that management has not described a probable loss as only a possible one.

</RealExample>

To evaluate this accounting, the auditor needs evidence about three things for each matter: the period in which the underlying cause occurred (a matter that arose from events before year-end can require an accrual even if the suit was filed later), the likelihood of an unfavorable outcome, and the amount or range of the potential loss.

<MultipleChoice id="MCQ-AUD-00774">

On February 10, Year 2, before Bear Co.'s Year 1 financial statements are issued, a customer sues it for \$600,000 over an injury from its product in December, Year 1. Bear's lawyer considers a loss probable and estimates it at \$250,000. What should the auditor conclude?

- No accrual or disclosure is needed, because the suit was filed after year-end
  > The filing date does not decide the period. The injury occurred in Year 1, so the underlying cause existed at year-end.
- Disclosure is needed, but no accrual, because the suit was filed after year-end
  > Disclosure without accrual fits an event whose cause arose after year-end. Here the cause arose in Year 1, and the loss is probable and can be estimated.
- [o] An accrual of \$250,000 is needed, because the cause arose before year-end
  > A matter that arose from events before year-end can require an accrual even if the suit was filed later. The loss is probable and reasonably estimable, so Bear accrues \$250,000 and discloses the suit.
- An accrual of \$600,000 is needed, because that is the amount the customer seeks
  > The amount claimed is not the measure of the loss. Bear accrues its reasonable estimate, \$250,000, based on the lawyer's evaluation.

For each legal matter, the auditor needs evidence about the period in which the underlying cause occurred, the likelihood of an unfavorable outcome, and the amount or range of the potential loss. The injury occurred in Year 1, so the lawsuit, though filed in February, gives evidence about a liability that existed at December 31, Year 1. Because the loss is probable and can be reasonably estimated before the statements are issued, Bear should accrue \$250,000 and disclose the matter. If Bear refused, the auditor would consider the effect on the opinion.

```drawing
id: FIG-AUD-01243
# The injury decides the year, not the lawsuit
text: A timeline. December: The injury. February 10: The lawsuit. Later: Statements issued. A period: $250,000 goes back to Year 1.
timeline -1.2..3.4 pad=0
- year gray -1.2..0 Year 1
- year gray 0..3.4 Year 2
- -0.5 w=300 December ;; The injury
- 1.4 w=300 February 10 ;; The lawsuit
- 2.8 w=380 Later ;; Statements issued
- span green -0.5..2.8 __$250,000__ goes back to Year 1
```

</MultipleChoice>

### Unasserted Claims and Assessments {/* #unasserted-claims-and-assessments */}

<Picture name="cracked-bottle" />

Some exposures have not turned into claims yet. An **unasserted claim** is one that no one has made, such as a product defect the entity knows about but no customer has complained of, or a sales tax the entity should have collected but the state has not yet asked about. When the potential claimant has shown no awareness of the claim, ASC 450 adds a first question: is it **probable that the claim will be asserted**?

- If assertion is **not probable**, nothing is accrued or disclosed, however large the potential loss.
- If assertion is probable, the matter is evaluated like any other loss contingency: accrued if a loss is probable and can be reasonably estimated, and disclosed if a loss is at least reasonably possible.

So an unasserted claim is disclosed only when assertion is probable and an unfavorable outcome is at least reasonably possible. The rule keeps an entity from having to announce claims that no one may ever make, which is also why the letter of audit inquiry treats unasserted claims so carefully, as described below.

**Example.** Polar Inc. learns in December that a batch of its heaters has a wiring defect. No customer has complained yet, but Polar has started a recall and expects buyers who suffered damage to come forward, so assertion is probable. Its lawyers consider a loss reasonably possible and estimate it at \$200,000 to \$500,000. Polar discloses the matter and the range but accrues nothing. Had Polar no reason to expect anyone to come forward, it would disclose nothing.

```drawing
id: FIG-AUD-00305
# Polar's defect goes in the notes after two yes answers
text: Two questions in order. Will buyers probably make a claim? If not, say nothing. Is a loss at least reasonably possible? If not, say nothing. Polar Inc. answers yes to both, so it discloses the range of $200,000 to $500,000.
slide: aud/11.6/claims/2
stairs
- Will buyers // probably claim? | No > Say nothing
- Is a loss at least // reasonably possible? | No > Say nothing
- (end) Disclose $200,000 // to $500,000
```

<MultipleChoice id="MCQ-AUD-00775">

Bear Co.'s management gives its auditor the following list of unasserted claims at December 31, Year 1. No potential claimant has yet shown any awareness of the claims, and Bear's lawyers agree with management's assessments.

| Matter | Likelihood of assertion | Likelihood of loss if asserted | Estimated loss |
|---|---|---|---:|
| Possible patent infringement | Probable | Reasonably possible | \$400,000 |
| Possible environmental fine | Remote | Probable | 900,000 |
| Possible warranty class action | Probable | Probable | 250,000 |

What total amount should Bear accrue for these matters in its December 31, Year 1, balance sheet?

- \$0
  > This treats an unasserted claim as never accrued. Once assertion is probable, the claim is evaluated like any loss contingency, and a probable, estimable loss is accrued.
- [o] \$250,000
  > Only the warranty claim is both probable of assertion and probable of loss, with an estimate, so it alone is accrued.
- \$650,000
  > This also accrues the patent claim. Its assertion is probable, but a loss is only reasonably possible, so it is disclosed, not accrued.
- \$1,150,000
  > This also accrues the \$900,000 environmental fine because a loss would be probable if it were asserted. Assertion is remote, so the fine is neither accrued nor disclosed.

For an unasserted claim, the first question is whether assertion is probable. The environmental fine fails that test, so it is neither accrued nor disclosed. The other two pass it and are evaluated like any loss contingency: the warranty claim's loss is probable and estimated at \$250,000, so it is accrued, and the patent claim's loss is reasonably possible, so it is disclosed with its \$400,000 estimate but not accrued.

</MultipleChoice>

### Settlements and Rulings After Year-End {/* #settlements-and-rulings-after-year-end */}

<Picture name="appeals-table" />

Legal matters often move between the balance sheet date and the date the statements are issued, and the auditor's subsequent events review is how it learns of the change. Which way the matter moves decides the accounting.

When a lawsuit that was pending at year-end **settles** before the statements are issued, the settlement is evidence about a condition that existed at year-end: the lawsuit. It is a recognized subsequent event, so the entity adjusts its year-end accrual to the settlement amount. Bear Co., for example, accrued \$300,000 at December 31 for a suit it expected to lose. In February, before its statements are issued, it settles for \$420,000, so it reports a \$420,000 liability at December 31.

```drawing
id: FIG-AUD-00306
# February's settlement changes December's liability
text: A timeline. Bear Co. accrued $300,000 at December 31 for a suit that was pending. It settled for $420,000 in February, before the statements were issued, so the balance sheet at December 31 shows $420,000.
slide: aud/11.6/moves
timeline 0..12 pad=0 down=132
- year gray 0..5.6 Year 1
- year gray 5.6..12 Year 2
- 1.6 w=300 The suit is filed
- 5.58 w=340 December 31 ;; Accrued $300,000, // and reports __$420,000__
- 8.6 w=300 February ;; Settles for $420,000
- 11 w=300 Statements // issued
```

A **gain contingency** follows a different rule. When the entity is the plaintiff, ASC 450-30 does not let it recognize a gain before the gain is realized, because doing so could recognize income that is never received. A favorable verdict that the defendant is appealing is still a gain contingency, even if the verdict comes before the statements are issued. The entity discloses it, taking care to avoid misleading implications about the likelihood of collecting. Here the auditor's concern runs the other way from losses: management may want to record such a gain too early.

<MultipleChoice id="MCQ-AUD-00776">

At December 31, Year 1, Kodiak Corp. accrued \$300,000 for a suit seeking \$1,000,000 over a Year 1 shipment. On February 20, Year 2, before its statements were issued, it settled for \$450,000. What liability should Kodiak report for the suit at December 31, Year 1?

- \$0
  > This treats the settlement as a Year 2 event. The suit existed at year-end, and a loss was probable then, so a liability belongs in the Year 1 balance sheet.
- \$300,000
  > This keeps the year-end estimate. A settlement before the statements are issued is better evidence of the amount owed at year-end, so the accrual is adjusted to it.
- [o] \$450,000
  > The settlement is a recognized subsequent event: it gives evidence about a liability that existed at year-end, so Kodiak adjusts its accrual to the settlement amount.
- \$1,000,000
  > The amount the plaintiff sought is not the measure of the loss. The settlement fixes the amount Kodiak owes.

The lawsuit arose from a Year 1 shipment and was pending at December 31, Year 1, so the settlement in February provides additional evidence about a condition that existed at the balance sheet date. That makes it a recognized subsequent event, and Kodiak adjusts the liability from its \$300,000 estimate to the \$450,000 settlement. The auditor learns of the settlement through its subsequent events procedures and an updated response from counsel.

```drawing
id: FIG-AUD-01244
# The settlement replaces the estimate
text: A bar. The suit: $1,000,000 sought: $300,000 (accrued), $150,000 (to add) and $550,000 (sought, but never owed). The settlement of $450,000 is the liability at December 31.
stack max=1000000 The suit: $1,000,000 sought
- gray 300000 $300,000 ;; Accrued
- green 150000 $150,000 ;; To add
- (hatch) 550000 $550,000 ;; Sought, but never owed
small The settlement of $450,000 is the liability at December 31.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00777">

Before Panda Industries' Year 1 financial statements were issued, a jury awarded it \$2,000,000 in a patent suit. The competitor has appealed, but Panda's lawyer believes the award will probably be upheld. Management wants to record the gain in Year 1. What should the auditor conclude?

- [o] Panda should not record the gain but should disclose the contingency
  > The award is a gain contingency while the appeal is pending. Panda discloses it, taking care not to imply that collection is assured, and recognizes nothing.
- Panda should record the gain, because the lawyer expects the award to stand
  > A probable gain is still a gain contingency. A gain is not recognized until it is realized, whatever the lawyer's view of the appeal.
- Panda should record the gain, because the verdict came before issuance
  > A ruling after year-end can confirm a loss that existed at year-end, but gains follow a different rule: an award under appeal is not realized, so it is not recognized.
- Panda should neither record nor mention the award in its statements
  > Gain contingencies are not recognized, but they are disclosed, with care to avoid misleading implications about the likelihood of realization.

ASC 450-30 does not allow a gain contingency to be recognized before it is realized, because doing so could recognize income that is never received. A jury award under appeal remains a gain contingency, even when the verdict comes before the statements are issued and the lawyer expects it to stand. Panda discloses the award and the appeal, carefully, and records the gain when it is realized. The auditor watches for exactly this: management may be eager to recognize gains early even while it is slow to recognize losses.

```drawing
id: FIG-AUD-01245
# A gain waits until nobody can take it away
text: A timeline. Jury's verdict: $2,000,000. Statements issued: Disclosed in the notes. Gain realized: Recorded then. A period: Under appeal: a gain contingency.
timeline 0..2 pad=150
- 0 w=420 Jury's verdict ;; $2,000,000
- 1 w=420 Statements issued ;; __Disclosed in the notes__
- 2 w=420 Gain realized ;; Recorded then
- span gray 0..2 Under appeal: a gain contingency
```

</MultipleChoice>

---

## Procedures to Detect Litigation {/* #procedures-to-detect-litigation */}

<Picture name="review-talk" />

Because management may not volunteer unfavorable legal matters, the auditor combines several procedures:

- **Inquire of management**, including in-house legal counsel, about pending or threatened litigation, claims, and assessments, and about the entity's process for identifying and evaluating them. Frame the questions broadly: management may not think of a regulatory investigation, a tax dispute, or a demand letter from a former employee as "litigation."
- **Obtain from management a description and evaluation** of each matter that existed at the balance sheet date or arose afterward, along with management's representation that the list is complete.
- **Read minutes** of meetings of the board, the audit committee, and other committees for reports from counsel, settlement authorizations, and discussions of investigations.
- **Examine legal expense accounts and lawyers' invoices.** An invoice from a firm the auditor did not know about identifies a lawyer who should receive an inquiry letter, and the invoice descriptions often name the matters.
- **Read contracts, loan agreements, and correspondence** with regulators and taxing authorities for guarantees, penalties, indemnifications, and disputed assessments. Bank confirmations may also report guarantees and other contingent liabilities.

```drawing
id: FIG-AUD-00307
# Three places where a matter that nobody mentioned can turn up
text: Three pictures. Minutes of the board and its committees: reports from counsel and settlements. Contracts and letters from regulators: guarantees, penalties, and disputes. Legal bills: a law firm that nobody named.
slide: aud/11.6/find/2
cards h=210
- ![board] Minutes ;; Reports from counsel, settlements
- ![contract] Contracts and letters ;; Guarantees, penalties, disputes
- ![bills] Legal bills ;; A law firm that nobody named
```

<MultipleChoice id="MCQ-AUD-00778">

Kodiak Partners' management gives its auditor a list of the outside lawyers it consulted during Year 1, and the auditor plans to send each of them a letter of audit inquiry. The auditor is concerned that Kodiak also used a law firm that is not on the list. Which of the following procedures would most likely identify such a firm?

- [o] Examining the invoices charged to legal expense during the year
  > Invoices come from every firm that billed Kodiak, so an invoice from a firm not on the list identifies a lawyer who should also receive an inquiry letter. The invoice descriptions often name the matters too.
- Sending letters of audit inquiry to the lawyers on management's list
  > The letters go only to lawyers the auditor already knows about. They corroborate the matters those lawyers handle but cannot reach a firm left off the list.
- Obtaining management's written representation about litigation
  > The representation comes from the same management that prepared the list. It supplements the other evidence but is not an independent check on whether the list is complete.
- Reading the litigation note in Kodiak's draft financial statements
  > Management prepares the note from the same information as the list, so a matter handled by an omitted firm is likely to be missing from the note as well.

Management may leave out unfavorable legal matters, so the auditor does not rely only on management's list of lawyers. The legal expense accounts and lawyers' invoices are a record of every firm that worked for the entity during the year, whatever management chose to list, which makes them the natural place to find a missing firm. Reading minutes, contracts, and correspondence with regulators helps identify the matters themselves. Once a new firm turns up, the auditor asks management about it and sends that firm a letter of audit inquiry too.

</MultipleChoice>

---

## The Letter of Audit Inquiry {/* #the-letter-of-audit-inquiry */}

<Picture name="letter-desk" />

The **letter of audit inquiry** (often called the attorney letter or legal letter) is the auditor's primary means of corroborating management's information. Unless the other procedures show that no actual or potential legal matters exist, the auditor seeks direct communication with each external lawyer the entity consulted about litigation, claims, or assessments. **Management prepares** the letter, on its own letterhead, because the attorney-client relationship belongs to the client. Under AICPA auditing standards (GAAS) the auditor then sends it; under PCAOB standards the auditor asks management to send it. Either way, the letter asks the lawyer to reply **directly to the auditor**, so the response does not pass through management's hands.

```drawing
id: FIG-AUD-00308
# The client writes the letter, and the lawyer answers the auditor
text: Four steps on a line. The client prepares the letter. Under AICPA auditing standards (GAAS) the auditor sends it, and under PCAOB standards the client does. The lawyer writes the reply, and it goes straight to the auditor.
slide: aud/11.6/send
svg h=422
<trail y="220" stops="170, 600, 1060, 1490" />
<picture name="pen-change" x="170" y="160" width="160" height="160" /><text x="170" y="308" text-anchor="middle" font-weight="500">Prepared</text><text x="170" y="356" text-anchor="middle">By the client</text>
<picture name="postbox" x="600" y="160" width="160" height="160" /><text x="600" y="308" text-anchor="middle" font-weight="500">Sent</text><text x="600" y="356" text-anchor="middle">AICPA: by the auditor</text><text x="600" y="404" text-anchor="middle">PCAOB: by the client</text>
<picture name="lawyer" x="1060" y="160" width="160" height="160" /><text x="1060" y="308" text-anchor="middle" font-weight="500">Answered</text><text x="1060" y="356" text-anchor="middle">By the lawyer</text>
<picture name="letter" x="1490" y="160" width="160" height="160" /><text x="1490" y="308" text-anchor="middle" font-weight="500">Received</text><text x="1490" y="356" text-anchor="middle">By the auditor</text>
[phone]
list numbers
- The client prepares it
- It is sent ;; By the auditor (AICPA), // or by the client (PCAOB)
- The lawyer writes the reply
- The auditor gets it, straight from the lawyer
```

<MultipleChoice id="MCQ-AUD-00779">

Bear Co., a nonissuer, consulted an outside law firm during Year 1 about a pending lawsuit, and Bear's auditor plans to obtain a letter of audit inquiry from the firm. Who should prepare the letter, and to whom should the lawyer send the response, respectively?

- The auditor; the auditor
  > The response does go to the auditor, but management prepares the letter, because the attorney-client relationship belongs to the client.
- The auditor; Bear's management
  > This reverses both roles. Management prepares the letter, and the response must not pass through management's hands.
- Bear's management; Bear's management
  > Management prepares the letter, but a response routed through management could be altered or withheld. The lawyer replies directly to the auditor.
- [o] Bear's management; the auditor
  > Management prepares the letter on its own letterhead, because the attorney-client relationship is Bear's, and the lawyer replies directly to the auditor.

The letter of audit inquiry is the auditor's primary means of corroborating management's information about litigation, claims, and assessments. Management prepares it, on its own letterhead, because the attorney-client relationship belongs to the client. Under AICPA auditing standards (GAAS) the auditor then sends it; under PCAOB standards the auditor asks management to send it. Either way, the lawyer is asked to reply directly to the auditor, so the response does not pass through management's hands.

</MultipleChoice>

### What the Letter Contains {/* #what-the-letter-contains */}

A typical inquiry letter includes:

- **Management's list of pending or threatened litigation, claims, and assessments** for which the lawyer has been engaged, with management's evaluation of each. The lawyer is asked to describe the nature and progress of each matter, the likelihood of an unfavorable outcome, and an estimate of the potential loss or range of loss, and to **identify any pending or threatened matters missing from the list** (or state that the list is complete).
- **Management's list of unasserted claims** that it considers probable of assertion and that, if asserted, would have at least a reasonable possibility of an unfavorable outcome. The lawyer is asked to comment where the lawyer's views differ from management's.
- **A statement about unasserted claims the lawyer knows of.** The lawyer is not asked to list them for the auditor, since disclosing a claim no one has made yet could breach confidentiality and invite the claim. Instead, the letter asks the lawyer to confirm the client's understanding that whenever the lawyer concludes that an unasserted claim requires disclosure, the lawyer will advise the client of that and consult with the client about it.
- **A request to explain any limitation** on the lawyer's response.
- **The date as of which the response is effective**, which should be close to the date of the auditor's report. If significant time passes before the report is dated, the auditor obtains an update.

<MultipleChoice id="MCQ-AUD-00780">

Honeycomb & Hollow LLP audits Panda Industries. Panda's management prepares a letter of audit inquiry to its outside counsel that lists the pending litigation and the unasserted claims that management considers probable of assertion. How should the letter deal with unasserted claims that the lawyer knows of but management has not listed?

- It asks the lawyer to list each such claim and estimate the possible loss from it
  > Listing unasserted claims for the auditor could breach client confidentiality and invite a claim that no one has made yet. Lawyers will not do it, and the letter does not ask.
- [o] It asks the lawyer to confirm that it will advise Panda when one needs disclosure
  > The letter asks the lawyer to confirm the client's understanding that whenever the lawyer concludes an unasserted claim requires disclosure, the lawyer will advise the client and consult with it about the disclosure.
- It asks the lawyer to describe any such claims directly to the auditor in confidence
  > Describing unasserted claims to the auditor would still take confidential information outside the attorney-client relationship, which is exactly what the standard wording avoids.
- It leaves them out, relying on management's written representations instead
  > Management's representations do cover unasserted claims, but the letter addresses them too, through the lawyer's confirmation of its duty to advise the client.

Unasserted claims are handled delicately because the attorney-client privilege belongs to the client, and disclosing a possible claim could prompt someone to assert it. The letter lists the unasserted claims that management considers probable of assertion and asks the lawyer to comment where the lawyer's views differ. For claims management has not listed, the lawyer is not asked to name them. Instead, the letter asks the lawyer to confirm that whenever the lawyer concludes that an unasserted claim requires disclosure, the lawyer will advise the client and consult with it. That gives the auditor comfort that an unlisted claim needing disclosure would come to management's attention.

```drawing
id: FIG-AUD-01246
# The auditor never gets the names of the unlisted claims
text: Claims that nobody has made yet: On management's list: Lawyer comments to the auditor; Known only to the lawyer: Lawyer advises Panda.
tree
- Claims that nobody has made yet
  - On management's list ;; Lawyer comments to the auditor
  - Known only to the lawyer ;; __Lawyer advises Panda__
```

</MultipleChoice>

### Limits on the Lawyer's Response {/* #limits-on-the-lawyers-response */}

<Picture name="missing-names-in-list" />

Before reading what the lawyer says about each matter, the auditor reads the top of the reply and compares the reply with management's list. Did it come straight to the auditor? As of what date does it speak? Which matters does it cover? A matter on the list that the reply never mentions is not good news, only an open question. Another firm may be handling it, it may fall below an agreed amount, or the lawyer may not want to discuss it, and each of those answers leads somewhere else: to a letter to the other firm, to nothing more, or to a scope limitation.

Lawyers may limit their responses for legitimate reasons, and not every limit is a problem. A lawyer may respond only about matters to which the lawyer has given substantive attention. The lawyer and auditor may agree on a materiality threshold, so that only matters above a stated amount are covered. A lawyer may also say that a matter's outcome is too uncertain to evaluate. That last case is an **inherent uncertainty**, not a limitation on the audit; the auditor evaluates whether the financial statements disclose it adequately.

<Picture name="leaving" />

When in-house counsel is responsible for the entity's legal matters, the auditor also sends a similar letter of inquiry to in-house counsel. That evidence helps, but it does not replace direct communication with outside counsel. If the auditor learns that the entity has changed law firms or that its lawyer has resigned, the auditor considers asking why, since a lawyer may be required to resign when the client disregards the lawyer's advice on accounting for or disclosing a legal matter. When a matter is complex or management and the lawyer disagree, the auditor may meet with the lawyer, with management's permission and usually with a member of management present.

RPM, which makes Rust-Oleum paint, shows why the auditor wants to hear from outside counsel too. The SEC said that the company's own lawyer knew how a government investigation of its contracts was going and did not tell the other executives or the audit committee, so nothing was recorded or disclosed on time. RPM agreed to pay \$2 million in [December 2020](https://www.sec.gov/litigation/litreleases/lr-24994), without admitting or denying the allegations.

<MultipleChoice id="MCQ-AUD-00781">

Grizzly Industries is a defendant in several lawsuits. Its outside counsel responds to the letter of audit inquiry, and the auditor cannot obtain the information in question by other means. Which of the following responses is a limitation on the scope of the audit sufficient to preclude an unmodified opinion?

- The lawyer limits the response to matters above an amount agreed with the auditor
  > A materiality threshold that the lawyer and the auditor have agreed on is a normal feature of a response, not a scope limitation.
- The lawyer comments only on matters to which the lawyer has given substantive attention
  > Lawyers routinely limit their responses this way, and the inquiry letter itself asks only about such matters. It is not a scope limitation.
- [o] The lawyer declines to give any information about a pending lawsuit on management's list
  > A lawyer's refusal to furnish the requested information, in writing or orally, is a scope limitation. With no other way to get the evidence, the auditor cannot issue an unmodified opinion.
- The lawyer states that a pending lawsuit is at too early a stage to evaluate its outcome
  > This is an inherent uncertainty about the case, not a limitation on the audit. The auditor evaluates whether the financial statements disclose the uncertainty adequately.

Not every limit in a lawyer's response restricts the audit. Limits to matters given substantive attention and to amounts above an agreed threshold are normal, and a lawyer's inability to predict an outcome is an uncertainty to be disclosed, not a gap in the evidence. A refusal to provide the requested information is different: it takes away the corroboration the letter exists to provide. When other procedures cannot fill the gap, the auditor expresses a qualified opinion or disclaims an opinion, depending on how pervasive the possible effects are.

</MultipleChoice>

### Example: Grizzly Industries {/* #example-grizzly-industries */}

Grizzly Industries is defending two lawsuits: a patent infringement claim seeking \$2,000,000 and a personal injury claim seeking \$150,000. The lawyer's response assesses the patent claim as **reasonably possible**, with a possible loss of \$500,000 to \$2,000,000, and the injury claim as **probable**, with an estimated loss of \$120,000. The auditor checks that Grizzly has **accrued** \$120,000 for the injury claim and **disclosed** the patent claim and its range in the notes, without an accrual.

<MultipleChoice id="MCQ-AUD-00782">

The response from Kodiak Corp.'s outside counsel describes three matters pending at December 31, Year 1:

| Matter | Lawyer's assessment | Estimated loss |
|---|---|---|
| Breach of contract suit seeking \$1,200,000 | Probable | \$400,000 to \$1,000,000 |
| Environmental claim by a state agency | Reasonably possible | \$250,000 |
| Customer suit seeking \$2,000,000 | Remote | Not estimated |

For the breach of contract suit, no amount in the range is a better estimate than any other. Management agrees with each assessment. What total amount should the auditor expect Kodiak to accrue for these matters in its December 31, Year 1, balance sheet?

- [o] \$400,000
  > The probable suit's range has no better estimate, so Kodiak accrues the minimum, \$400,000, and discloses the possible additional loss. The other two matters are not accrued.
- \$650,000
  > This also accrues the reasonably possible environmental claim. A reasonably possible loss is disclosed, with its estimate, but not accrued.
- \$700,000
  > This accrues the midpoint of the range. When no amount in the range is a better estimate than any other, the entity accrues the minimum.
- \$1,000,000
  > This accrues the top of the range. The amount above the minimum is disclosed as a possible additional loss, not accrued.

A loss that is probable and can be reasonably estimated is accrued; when the estimate is a range with no better amount in it, the accrual is the minimum of the range. A reasonably possible loss is disclosed but not accrued, and a remote one generally needs no disclosure. The auditor checks that Kodiak accrues \$400,000, discloses the contract suit with the possible additional loss of up to \$600,000, and discloses the environmental claim with its \$250,000 estimate. The amounts the plaintiffs seek are not the measure of the loss.

```drawing
id: FIG-AUD-01247
# Each lawyer's word has its own treatment
text: A table. Contract suit, Chance of loss: Probable; In the statements: Accrue $400,000. Environmental claim, Chance of loss: Reasonably possible; In the statements: Disclose $250,000. Customer suit, Chance of loss: Remote; In the statements: Nothing.
table Matter | Chance of loss | In the statements
- Contract suit | Probable | __Accrue $400,000__
- Environmental claim | Reasonably possible | Disclose $250,000
- Customer suit | Remote | Nothing
[phone]
list
- Contract suit: probable ;; __Accrue $400,000__
- Environmental claim: reasonably possible ;; Disclose $250,000
- Customer suit: remote ;; Nothing
```

</MultipleChoice>

### Reading the Lawyer's Evaluation {/* #reading-the-lawyers-evaluation */}

<Picture name="tightrope" />

Lawyers choose their words carefully, and not every comment in a response is an evaluation the auditor can use. To accept that a loss is **remote**, the auditor needs wording that says so clearly, for example: "We are of the opinion that this action will not result in any liability to the company," or "We believe that the plaintiff's case against the company is without merit." The word "remote" does not have to appear. "We believe the company will be able to defend this action successfully" is clear too, and so is an opinion that the possible liability is "nominal in amount", which means too small to matter.

Other common phrases sound reassuring but say much less. A statement that the company "will be able to assert meritorious defenses" means only that its defenses are substantial enough not to be dismissed out of hand, not that it will win. "A substantial chance of prevailing" or "a reasonable opportunity to succeed" admits more uncertainty than an opinion that the company will prevail. "The action can be settled for less than the damages claimed" says nothing about whether a loss is likely. Neither does a statement that the case "is being defended vigorously", which describes what the company is doing and not how the case will end. None of these supports treating a matter as remote.

Two questions about each sentence sort most of them out: who is speaking, and does the sentence say who will win? The first question catches a common trap. A lawyer may write, "We are unable to express an opinion as to the merits of the litigation at this time. The company believes there is absolutely no merit to the litigation." The strong words are the company's own view, which the lawyer only repeats. The lawyer's view is that there is no opinion yet, and if the company's own lawyer cannot conclude that a loss is remote, it is unlikely that management can. The second question catches a sentence that points both ways: the plaintiff "will have serious problems" proving its case, but "if the plaintiff is successful, the award may be substantial."

```drawing
id: FIG-AUD-00309
# Only one of these supports a remote loss
text: Four phrases from lawyers' letters. That the plaintiff's case is without merit supports a remote loss. Meritorious defenses, a substantial chance of prevailing, and that the action can be settled for less than the damages claimed do not.
slide: aud/11.6/careful/3
table What the lawyer writes | Remote?
- "...the plaintiff's case against the company is without merit" | __Yes__
- "...will be able to assert meritorious defenses" | No
- "...a substantial chance of prevailing" | No
- "...can be settled for less than the damages claimed" | No
```

<Picture name="lawyer-reply-scales" />

When the evaluation is unclear, the auditor asks the lawyer to clarify it, in a follow-up letter or in a meeting that includes management, and documents the result. If the lawyer still cannot give a clear evaluation, the matter is an inherent uncertainty, as described above: the auditor evaluates whether it is adequately disclosed, rather than treating it as remote and leaving it out.

<MultipleChoice id="MCQ-AUD-00783">

Grizzly Industries' outside counsel responds to the letter of audit inquiry about four pending lawsuits. Management has evaluated each suit as remote and plans no accrual or disclosure for any of them. For which of the following suits does the lawyer's wording support management's evaluation?

- "Grizzly will be able to assert meritorious defenses to this action."
  > Meritorious defenses are defenses substantial enough not to be dismissed out of hand. The phrase does not say that Grizzly will win, so it does not support remote.
- "Grizzly has a substantial chance of prevailing in this action."
  > A substantial chance of prevailing admits more uncertainty than an opinion that Grizzly will prevail. It does not support treating the suit as remote.
- "We believe this action can be settled for less than the damages claimed."
  > This speaks to the amount of a settlement, not the likelihood of a loss. If anything, it suggests that Grizzly may pay something.
- [o] "We believe that the plaintiff's case against Grizzly is without merit."
  > An opinion that the plaintiff's case is without merit is a clear evaluation that an unfavorable outcome is remote, so it supports management's conclusion.

The auditor can rely on a lawyer's evaluation that a loss is remote only when the wording is clear, as in a statement that the plaintiff's case is without merit or that the action will not result in any liability. Phrases such as "meritorious defenses", "a substantial chance of prevailing", and "can be settled for less than the damages claimed" leave the likelihood open. For those three suits, the auditor asks the lawyer to clarify the evaluation and does not accept management's conclusion of remote until the evidence supports it.

</MultipleChoice>

---

## Management's Written Representations {/* #managements-written-representations */}

The management representation letter states that management has disclosed all known actual or possible litigation and claims whose effects should be considered in preparing the financial statements, and that they have been accounted for and disclosed in accordance with the framework. The representations **supplement** the lawyer's response; they do not replace it. Management's word and the lawyer's independent corroboration serve different purposes, and the auditor needs both.

<RealExample logos="healthcare-services-group" title="Letters that did not match what management said">

<Picture name="clean-and-cook" />

When the two do not match, the mismatch is what the auditor follows up. The [SEC found](https://www.sec.gov/files/litigation/admin/2021/33-10967.pdf) that in June 2015, Healthcare Services Group agreed to the outline of a settlement, for up to \$8 million, with workers who had sued over their pay. Its lawyers' letters told the auditor of settlement talks, and the auditor's papers recorded management saying that nothing significant had changed. The company accrued nothing and reported \$0.23 a share for the quarter. With the settlement, it would have been \$0.17. In August 2021, it paid \$6 million to settle, without admitting or denying the findings.

</RealExample>

**Example.** During the subsequent events review, the auditor of Honey Entertainment learns of a \$5,000,000 lawsuit filed in mid-January over products sold in November. The matter appears in neither management's list nor the lawyer's response. The auditor asks management why it was omitted and obtains an updated response from counsel. Because the suit arises from sales made before year-end, the auditor evaluates whether information available before the financial statements are issued shows that a loss is probable and estimable, which would require an accrual, or whether disclosure is enough. The auditor also considers what the omission says about the reliability of management's other representations.

<MultipleChoice id="MCQ-AUD-00784">

Grizzly Industries' management signs a representation letter stating that it has disclosed all known actual or possible litigation and claims and that they are properly accounted for and disclosed. Grizzly's outside counsel, who handles its pending lawsuits, has not yet replied to the letter of audit inquiry. How should the auditor regard management's representation?

- As a replacement for the lawyer's reply if the lawyer does not respond
  > Management's word cannot substitute for independent corroboration. If the lawyer does not reply, the auditor follows up, and a refusal to furnish the information is a scope limitation.
- [o] As a supplement to the lawyer's reply that does not replace it
  > Management's representation and the lawyer's independent corroboration serve different purposes, and the auditor needs both.
- As needed only if the lawyer's reply reports a probable loss
  > The representation is obtained in every audit and covers all known actual or possible litigation and claims, whatever their likely outcome.
- As unnecessary once the lawyer's reply has been received
  > The lawyer's reply covers only the matters that lawyer handles. Management's representation covers every known matter and is obtained whether or not the lawyer replies.

The management representation letter states that management has disclosed all known actual or possible litigation and claims and that they have been accounted for and disclosed in accordance with the framework. The representation supplements the lawyer's response but does not replace it: management's word and the lawyer's independent corroboration serve different purposes, and the auditor needs both before dating the report.

</MultipleChoice>

---

## Effect on the Auditor's Report {/* #effect-on-the-auditors-report */}

| Situation | Effect on the report |
|---|---|
| Management **refuses to send** the inquiry letter, or will not let the auditor communicate with the lawyer | A scope limitation imposed by management: when alternative procedures cannot provide sufficient appropriate evidence, a **qualified opinion** (if material, not pervasive) or a **disclaimer of opinion** (or withdrawal, when practicable, if material and pervasive) |
| The lawyer **refuses to furnish** the requested information, in writing or orally | A scope limitation sufficient to preclude an unmodified opinion (when alternative procedures cannot provide the evidence): a **qualified opinion** (if material, not pervasive) or a **disclaimer of opinion** (if material and pervasive) |
| The lawyer limits the response to an **agreed materiality threshold** | Not a scope limitation |
| The lawyer **cannot evaluate** the outcome because of inherent uncertainty | Not a scope limitation; the auditor evaluates the disclosure |

The last two rows are not always the end of the matter. When the lawyer cannot tell how a case will end and management leaves it out of the notes, the auditor has the evidence, and the statements are what is wrong. That is a departure from the framework, which leads to a qualified opinion, or to an **adverse** one if the effect is pervasive. When the lawyer will not say, it is the auditor's evidence that is missing, which leads to a qualified opinion or to a **disclaimer**.

```drawing
id: FIG-AUD-01737
# A missing note is not the same as missing evidence
text: A table with two columns. When the lawyer can't say how a case will end, the note could be missing: a qualified opinion if the effect is material, or an adverse opinion if it is pervasive. When the lawyer won't say, the evidence is missing: a qualified opinion if the possible effect is material, or a disclaimer if it is pervasive.
slide: aud/11.13/early/3
table The lawyer | Can't say | Won't say
- What could be missing? | The note | The evidence
- If it's material | Qualified | Qualified
- If it's pervasive | __Adverse__ | __Disclaimer__
```

A significant lawsuit that is properly accounted for and disclosed does not change the opinion. If the auditor believes users should pay particular attention to it, the auditor may add an **emphasis-of-matter paragraph** (an emphasis paragraph for issuers) that points to the disclosure. When litigation is serious enough to threaten the entity's survival, the auditor also evaluates going concern.

<Picture name="empty-mailbox" />

**Example.** Polar Inc. is the subject of a \$50,000,000 government fraud investigation, and its outside counsel refuses to respond to the inquiry letter about it. The auditor cannot obtain sufficient appropriate evidence about the potential liability by other means. Because the possible effect is both material and pervasive, the auditor issues a **disclaimer of opinion**. A smaller matter with a material but not pervasive effect would lead to a qualified opinion instead.

<MultipleChoice id="MCQ-AUD-00785">

Management of Cub Entertainment, a nonissuer, gives a written representation about a lawsuit but refuses to let the auditor communicate with outside counsel. The auditor cannot obtain the evidence by other means, and the possible effects are material and pervasive. What type of opinion should the auditor express?

- An unmodified opinion, relying on management's written representation
  > Management's representations supplement the lawyer's response; they do not replace it. Without independent corroboration, the auditor lacks sufficient appropriate evidence.
- An unmodified opinion with an emphasis-of-matter paragraph on the lawsuit
  > An emphasis-of-matter paragraph points to a matter that is properly presented and supported by evidence. It cannot make up for evidence the auditor was not allowed to obtain.
- A qualified opinion because of a scope limitation imposed by management
  > A qualified opinion fits a scope limitation whose possible effects are material but not pervasive. The auditor concluded that these possible effects are pervasive.
- [o] A disclaimer of opinion because of the scope limitation
  > Management's refusal is a scope limitation it imposed, and the possible effects are material and pervasive. An auditor that does not withdraw disclaims an opinion.

The letter of audit inquiry is the auditor's primary means of corroborating management's information about litigation, and management's written representations cannot take its place. When management will not let the auditor communicate with its lawyer, the limitation is imposed by management, and AICPA auditing standards (GAAS) require the auditor to modify the opinion if alternative procedures cannot supply the evidence. With possible effects that are material and pervasive, the auditor disclaims an opinion or, where practicable, withdraws. If the possible effects were material but not pervasive, the opinion would be qualified.

```drawing
id: FIG-AUD-01248
# How a blocked letter turns into a disclaimer
text: Questions in order. Can other procedures supply the evidence? If yes: Unmodified opinion. Are the possible effects pervasive? If no: Qualified opinion. At the end: Disclaimer of opinion.
fork
- Can other procedures supply the evidence? | Yes > Unmodified opinion
- Are the possible effects pervasive? | No > Qualified opinion
- (end) Disclaimer of opinion
```

</MultipleChoice>

### Issuers {/* #issuers */}

For issuers, the procedures under PCAOB standards are the same, and an integrated audit adds a controls dimension: the auditor tests the company's controls over identifying, evaluating, accruing, and disclosing legal matters, and evaluates whether any deficiency in them is a significant deficiency or material weakness. A large, judgmental litigation reserve is also a common **critical audit matter** in an issuer's report.

<MultipleChoice id="MCQ-AUD-00786">

Polar Inc., an issuer, is the defendant in several lawsuits, and Honeycomb & Hollow LLP performs an integrated audit of its financial statements and internal control over financial reporting. Compared with an audit of a nonissuer's financial statements, what additional work does the auditor perform on Polar's legal matters?

- Sending the letter of audit inquiry itself instead of through management
  > This reverses the two standards. Under PCAOB standards the auditor asks management to send the letter; under AICPA auditing standards (GAAS) the auditor sends it. Either way, the lawyer replies directly to the auditor.
- Obtaining a legal opinion from the firm's own counsel on each lawsuit
  > Neither standard calls for the auditor's own legal opinion on the lawsuits. The auditor corroborates management's information through the company's lawyers.
- [o] Testing Polar's controls over identifying and accruing legal matters
  > An integrated audit adds a controls dimension: the auditor tests the company's controls over identifying, evaluating, accruing, and disclosing legal matters, and evaluates any deficiencies found.
- Relying on management's representations in place of a lawyer's letter
  > Under both standards, management's representations supplement the lawyer's response; they never replace it.

For issuers, the procedures under PCAOB standards are the same in substance as those under AICPA auditing standards (GAAS). An integrated audit adds the controls dimension: the auditor tests the company's controls over identifying, evaluating, accruing, and disclosing legal matters, and evaluates whether any deficiency in them is a significant deficiency or material weakness. A large, judgmental litigation reserve is also a common critical audit matter in an issuer's report.

</MultipleChoice>

### Litigation That Threatens Going Concern {/* #litigation-that-threatens-going-concern */}

A lawsuit or claim large enough to exceed the entity's resources is one of the conditions that can raise substantial doubt about its ability to continue as a going concern for a reasonable period, which under U.S. GAAP is one year after the date the financial statements are issued (or available to be issued). The auditor then applies the going concern auditing standards alongside the litigation standards. It considers management's plans, such as insurance coverage, a settlement, or new financing, and whether they alleviate the doubt.

<Picture name="coin-jar" />

Two separate questions then shape the report. The litigation question is whether the contingency is properly accounted for and disclosed and whether the auditor has the evidence it needs. The going concern question is whether substantial doubt remains after management's plans. If substantial doubt remains and the notes disclose it adequately, the opinion is unmodified, and the report includes a separate section headed "Substantial Doubt About the Entity's Ability to Continue as a Going Concern". A lawyer's inability to predict the outcome does not turn this into a scope limitation; it is the uncertainty that the section describes. If the disclosure is inadequate, the opinion is qualified or adverse for a departure from the framework.

**Example.** Sloth Security faces a suit seeking more than its total assets, and its lawyer cannot predict the outcome. Its insurer has denied coverage, and its lender will not extend credit. The auditor concludes that substantial doubt remains, finds the notes adequate, and issues an unmodified opinion with a going concern section.

<MultipleChoice id="MCQ-AUD-00787">

The lawyer for Cub Entertainment, a nonissuer, responds fully to the letter of audit inquiry but cannot evaluate the outcome of a lawsuit. The auditor concludes that substantial doubt about Cub's ability to continue as a going concern remains but that the suit and the doubt are adequately disclosed. How should the auditor report?

- [o] An unmodified opinion with a separate going concern section
  > The lawsuit is properly disclosed, so there is no misstatement, and the lawyer's inability to predict the outcome is an uncertainty, not a scope limitation. Substantial doubt that remains calls for the separate going concern section.
- An unmodified opinion with an emphasis-of-matter paragraph only
  > Under current AICPA standards, substantial doubt is reported in its own going concern section, not in an emphasis-of-matter paragraph.
- A qualified opinion because of the uncertain outcome of the suit
  > An uncertainty that is properly accounted for and disclosed is not a departure from GAAP, so it does not call for a qualified opinion.
- A disclaimer because the lawyer cannot evaluate the outcome
  > A lawyer's inability to evaluate the outcome is an inherent uncertainty, not a refusal to provide information. The auditor has the evidence it needs about the suit.

Litigation large enough to threaten Cub's survival is a condition that can raise substantial doubt about going concern, so the auditor evaluates it under the going concern auditing standards as well as the litigation standards. The lawyer answered the inquiry, so there is no scope limitation; the outcome is simply uncertain. With the suit and the going concern matter adequately disclosed, the opinion is unmodified, and because substantial doubt remains, the report includes a separate section headed "Substantial Doubt About the Entity's Ability to Continue as a Going Concern". Inadequate disclosure would instead lead to a qualified or adverse opinion.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00788">

The response from Panda Industries' outside counsel describes three lawsuits pending at December 31, Year 1, and management agrees with each assessment:

| Lawsuit | Lawyer's assessment | Estimated loss |
|---|---|---|
| Product liability suit | Probable | \$200,000 to \$600,000, with \$350,000 the best estimate |
| Employment suit | Probable | Cannot be reasonably estimated |
| Supplier contract suit | Reasonably possible | \$150,000 |

What total amount should the auditor expect Panda to accrue for these lawsuits in its December 31, Year 1, balance sheet?

- \$200,000
  > This accrues the minimum of the range. The minimum applies only when no amount in the range is a better estimate than any other; here \$350,000 is the best estimate.
- [o] \$350,000
  > The product liability loss is probable, and \$350,000 is the best estimate within the range, so it is accrued. The other two suits are disclosed, not accrued.
- \$500,000
  > This also accrues the reasonably possible supplier suit. A reasonably possible loss is disclosed, with its estimate, but not accrued.
- \$600,000
  > This accrues the top of the range. The accrual is the best estimate when one exists, and any reasonably possible additional loss is disclosed.

A probable loss that can be reasonably estimated is accrued at the best estimate within the range; only when no amount is better than another does the entity accrue the minimum. The product liability suit is accrued at \$350,000. The employment suit's loss is probable but cannot be estimated, so Panda discloses the suit and states that an estimate cannot be made. The supplier suit is reasonably possible, so it is disclosed with its \$150,000 estimate. The total accrual is \$350,000.

```drawing
id: FIG-AUD-01249
# A best estimate takes the place of the low end
text: Columns. Low end: $200,000. Best estimate: $350,000. High end: $600,000. Estimates of the product liability loss. The low end is for a range with no best estimate.
columns h=360 $
- gray Low end | 200000
- green Best estimate | 350000
- gray High end | 600000
small Estimates of the product liability loss. The low end is for a range with no best estimate.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00789">

In October, Year 1, Kodiak Partners received a notice from its state tax department proposing a \$400,000 assessment of additional sales tax. Kodiak has disputed the assessment itself and has not consulted a lawyer about it. Management left the matter off its list of legal matters. Which of the following procedures would most likely bring the assessment to the auditor's attention?

- Sending letters of audit inquiry to the outside lawyers Kodiak consulted
  > The letters reach only lawyers Kodiak consulted, and no lawyer has worked on this matter, so no response would mention it.
- Examining the invoices charged to legal expense during the year
  > Legal invoices identify lawyers and the matters they handled. With no lawyer involved, no invoice would refer to the assessment.
- [o] Reading Kodiak's correspondence with taxing authorities
  > The notice of proposed assessment is correspondence from a taxing authority. Reading that correspondence finds disputed assessments that never reached a lawyer.
- Obtaining a bank confirmation of Kodiak's deposits and loans
  > A bank confirmation may report guarantees and other contingent liabilities involving the bank, but a state tax dispute is not one of them.

The letter of audit inquiry and the legal expense invoices are aimed at matters lawyers have handled. An assessment that management is disputing on its own never reaches a lawyer, so the auditor finds it by reading correspondence with regulators and taxing authorities, reading minutes, and framing inquiries of management broadly enough to cover tax disputes, which management may not think of as litigation. Once the auditor finds it, it evaluates whether a loss is probable or reasonably possible and how the assessment should be accrued or disclosed.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00790">

Outside counsel's response to the letter of audit inquiry, effective February 1, Year 2, reports no changes in Bear Co.'s pending lawsuits. The auditor will not obtain sufficient appropriate evidence for the opinion until March 25, Year 2. What should the auditor do about the response?

- Date the report February 1, Year 2, to match the response
  > The report is dated when the auditor has obtained sufficient appropriate evidence for the opinion, not on the date of one piece of that evidence.
- Rely on management's representations for the period after February 1
  > Management's representations supplement the lawyer's response; they do not replace the lawyer's corroboration for the weeks the response does not cover.
- Accept the response, because it reported no changes in the lawsuits
  > A response covers matters only through its effective date. Developments between February 1 and March 25 are not covered.
- [o] Obtain an updated response from the lawyer close to March 25
  > The response should be effective close to the date of the auditor's report. When significant time passes before the report is dated, the auditor obtains an update.

The letter asks the lawyer to state the date as of which the response is effective, which should be close to the date of the auditor's report. Nearly two months separate Bear's response from the report date, so the auditor obtains an updated response, often by a short letter asking whether anything has changed since February 1. Management's representations, dated with the report, supplement that corroboration but cannot replace it, and the report itself is dated when the auditor has sufficient appropriate evidence, March 25.

```drawing
id: FIG-AUD-01250
# The lawyer's answer stops two months before the report
text: A timeline. February 1: Response effective. March 25: Report date. A period: Covered by the response. A period: Needs an update.
timeline -1.3..3.3 pad=0
- year gray -1.3..0 Year 1
- year gray 0..3.3 Year 2
- 1 w=380 February 1 ;; Response effective
- 2.8 w=300 March 25 ;; Report date
- span gray -1.3..1 Covered by the response
- span green 1..2.8 __Needs an update__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00791">

During the audit of Polar Inc.'s Year 1 financial statements, the auditor learns that the law firm that had handled Polar's product liability litigation for years resigned in November, Year 1, and that a new firm now handles the cases. Management says the change was routine. What should the auditor most likely do?

- [o] Inquire about the reasons the former law firm resigned
  > A lawyer may be required to resign when the client disregards the lawyer's advice on accounting for or disclosing a legal matter, so the auditor considers asking why the firm left.
- Send the letter of audit inquiry only to the new law firm
  > The new firm knows only what it has handled since November. The former firm handled the cases for most of the year, and the reason it left may matter more than anything the new firm can report.
- Treat the resignation as a scope limitation on the audit
  > A resignation is not a refusal to provide information. It is a signal to investigate, not a limit on the evidence the auditor can obtain.
- Rely on management's representation that the change was routine
  > Management's explanation is what the auditor needs to corroborate. Representations supplement other evidence; they do not replace the auditor's own inquiry.

When the auditor learns that the entity has changed law firms or that its lawyer has resigned, it considers asking why, because a lawyer may be required to resign when the client disregards the lawyer's advice on accounting for or disclosing a legal matter. A resignation over such a disagreement would point to a litigation matter that is misstated or left out. Management's assurance that the change was routine does not settle the question, and the resignation by itself does not limit the scope of the audit.

```drawing
id: FIG-AUD-01251
# The new firm can speak for only the last weeks
text: A timeline. November: The firm resigns. A period: The former firm handled the cases: ask why it left. A period: New firm.
timeline 0..12 pad=0
- year gray 0..12 Year 1
- 10.5 w=360 November ;; The firm resigns
- span green 0..10.5 The former firm handled the cases: __ask why it left__
- span gray 10.5..12 New firm
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00792">

Grizzly Industries, an issuer but not an emerging growth company, has a material litigation reserve that involved especially subjective auditor judgment and was discussed with the audit committee. The accounting and disclosure are appropriate and supported by sufficient appropriate evidence. How does the litigation affect the auditor's report?

- A qualified opinion, because the reserve rests on subjective estimates
  > Subjective judgment is not a misstatement or a lack of evidence. The accounting and disclosure are appropriate and supported, so the opinion is not modified.
- [o] An unqualified opinion with a critical audit matter on the reserve
  > The reserve was communicated to the audit committee, is material, and involved especially subjective judgment, so it is a critical audit matter, reported in the critical audit matters section of an unqualified report.
- An unqualified opinion with an emphasis paragraph on the reserve
  > An emphasis paragraph is optional and does not take the place of a required critical audit matter. A matter that meets the definition is communicated in the critical audit matters section.
- A disclaimer of opinion, because the outcome cannot be predicted
  > An uncertain outcome is not a scope limitation. The auditor obtained sufficient appropriate evidence, so there is no basis for a disclaimer.

For an issuer that is not an emerging growth company, the report must communicate critical audit matters (CAMs). PCAOB standards define a critical audit matter as "any matter arising from the audit of the financial statements that was communicated or required to be communicated to the audit committee and that: (1) relates to accounts or disclosures that are material to the financial statements; and (2) involved especially challenging, subjective, or complex auditor judgment." A large, judgmental litigation reserve is a common CAM. Because the reserve is properly accounted for and disclosed and the auditor has the evidence it needs, the opinion is unqualified; the CAM section identifies the reserve, describes why it was a CAM and how it was addressed, and refers to the litigation note.

```drawing
id: FIG-AUD-01252
# It takes three yeses to be a critical audit matter
text: Questions in order. Discussed with the audit committee? If no: Stays out. Material to the statements? If no: Stays out. Especially hard to judge? If no: Stays out. At the end: Critical audit matter.
stairs
- Discussed with the // audit committee? | No > Stays out
- Material to the // statements? | No > Stays out
- Especially hard // to judge? | No > Stays out
- (end) Critical // audit matter
```

</MultipleChoice>
