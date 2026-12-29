---
uid: aud-subsequent-events
description: "Subsequent events in an audit: the two types, required procedures, the report date, and dual dating. Free AUD chapter with practice questions."
---

# Subsequent Events

The balance sheet captures one moment, but the auditor's report is usually dated weeks or months later, and business does not stop in between. A customer goes bankrupt, a lawsuit settles, a warehouse burns down. Some of these events tell us more about conditions that already existed at year-end; others are new. The first kind changes the numbers, the second kind may need to be disclosed, and the auditor has to look for both. This chapter explains the two types of subsequent events, the procedures the auditor performs to find them, how the report date limits the auditor's responsibility, what happens when the auditor learns of a fact after the report date, when to dual date the report, and how a registration statement extends the search.

For nonissuers, the standard is **AU-C 560**, *Subsequent Events and Subsequently Discovered Facts*. For issuers, the corresponding standards are **AS 2801**, *Subsequent Events*, and **AS 2905**, *Subsequent Discovery of Facts Existing at the Date of the Auditor's Report*. The concepts are the same.

---

## Two Types of Subsequent Events {/* #two-types-of-subsequent-events */}

**Subsequent events** are events that occur between the date of the financial statements and the date of the auditor's report. The accounting rules (FASB ASC 855) sort them by one question: **did the condition exist at the balance sheet date?**

**Recognized subsequent events** (often called Type 1) provide additional evidence about conditions that **existed at the balance sheet date**. Because the condition was already there, the financial statements are **adjusted** to reflect the better information. Examples include:

- a customer that owed money at year-end files for bankruptcy because of financial problems that had been building before year-end;
- a lawsuit over an event that happened before year-end settles for an amount different from what was accrued; and
- the discovery of an error or fraud that already existed in the year-end balances.

**Nonrecognized subsequent events** (Type 2) relate to conditions that **arose after the balance sheet date**. The financial statements are **not adjusted**, but material events are **disclosed** so that the statements are not misleading. Examples include:

- a fire, flood, or other casualty after year-end;
- issuing stock or debt after year-end;
- a business combination completed after year-end;
- a decline in the market value of investments after year-end; and
- a lawsuit arising from an event that occurred after year-end.

The same kind of event can fall on either side of the line. A customer's bankruptcy is usually a recognized event, because the customer's weak finances existed at year-end. But if a customer that was healthy at year-end goes bankrupt because its only plant burned down in February, the condition arose after year-end and the event is nonrecognized.

| Feature | Recognized (Type 1) | Nonrecognized (Type 2) |
|---|---|---|
| Did the condition exist at the balance sheet date? | Yes | No |
| Treatment | **Adjust** the financial statements | **Disclose** if material; do not adjust |
| Example | Bankruptcy of a customer already in financial trouble at year-end | Fire that destroys a warehouse in February |

**Example:** Bear Co. has a \$2 million receivable at December 31, 20X4 from a customer that had been paying late for months. On January 20, 20X5, before the auditor's report is dated, the customer files for bankruptcy. The bankruptcy confirms that the receivable was impaired at year-end, so Bear Co. adjusts its allowance in the December 31 statements.

**Example:** On February 5, 20X5, a fire destroys Polar Inc.'s main warehouse. The warehouse was intact at December 31, so the 20X4 statements are not adjusted. Polar Inc. discloses the fire and an estimate of its financial effect.

```drawing
# Bear's problem was there on December 31, and Polar's was not
text: A timeline from December 20X4 to February 20X5, under U.S. GAAP. The trouble of Bear Co.'s customer runs across December 31 to its bankruptcy on January 20, so Bear adjusts. Polar Inc.'s fire begins a new condition on February 5, so Polar discloses it.
slide: aud/12.1/test/2
timeline -20..60 pad=0 down=88
- year gray -20..0 20X4
- year gray 0..60 20X5
- -0.1 w=300 December 31 ;; Balance sheet date
- 20 w=300 January 20 ;; Bankruptcy
- 36 w=300 February 5 ;; Fire
- span green -20..20 Bear's customer pays late: __adjust__
- span gray 36..60 Polar's loss: __disclose__
```

<Logos of="starbucks" />

A recognized event can take away a year's profit. Starbucks' fiscal 2013 ended on September 29, 2013, and on October 30 it [announced](https://www.sec.gov/Archives/edgar/data/829224/000082922413000039/sbux-9292013xexhibit991.htm) net earnings of about \$1.7 billion. On November 12, an arbitrator ordered it to pay Kraft, in a dispute over packaged coffee that had begun in 2010. The annual report was not out yet, and the dispute was already there at year-end, so Starbucks put the whole charge, about \$2.8 billion before tax, in fiscal 2013. Its [Form 10-K](https://www.sec.gov/Archives/edgar/data/829224/000082922413000044/sbux-9292013x10k.htm) of November 18 shows net earnings of \$8.3 million. Nothing had to be restated, because the first numbers were only in a press release.

The entity evaluates subsequent events through the date its financial statements are issued (for SEC filers) or available to be issued (for other entities, which must also disclose that date). The auditor's responsibility to search for them runs through the date of the auditor's report.

```drawing
# Two searches, under two sets of rules
text: A timeline from year-end. Under AICPA and PCAOB standards, the auditor searches from year-end to the report date. Under U.S. GAAP, management evaluates events from year-end until the statements are issued, for an SEC filer, or available to be issued, for another entity.
slide: aud/12.1/weeks/2
timeline 0..80 pad=0 down=88
- 0 w=300 Year-end
- 56 w=300 Report date
- 72 w=400 Issued, or available // to be issued
- span green 0..56 The auditor searches (AICPA and PCAOB)
- span gray row=2 0..72 Management evaluates events (U.S. GAAP)
```

<MultipleChoice id="MCQ-AUD-00807">

Kodiak Partners, a nonissuer, is preparing its financial statements for the year ended December 31, Year 1, and Honeycomb & Hollow LLP expects to date its report March 5, Year 2. Each of the following occurs in February, Year 2, and is material. Which of them requires Kodiak to adjust its Year 1 financial statements?

- A customer that was current at year-end goes bankrupt after a February fire destroys its only plant
  > The customer's problems began with the February fire, after the balance sheet date. The bankruptcy is a nonrecognized event that Kodiak discloses but does not record.
- Kodiak's investments in equity securities lose 20% of their market value in February
  > A decline in market value after year-end reflects conditions that arose after the balance sheet date. It may need disclosure, but the year-end measurement stands.
- [o] Kodiak's controller finds that a December, Year 1, sale was recorded twice
  > The error existed in the year-end balances, so its discovery is evidence about conditions at the balance sheet date and calls for adjusting the Year 1 statements.
- A customer sues Kodiak over an injury from a product it bought in January, Year 2
  > The injury, and so the claim, arose after year-end. A lawsuit about an event after the balance sheet date is a nonrecognized subsequent event.

The test for every subsequent event is whether the condition existed at the balance sheet date. A sale recorded twice in December is an error in the year-end balances, so its discovery is a recognized subsequent event and the statements are adjusted. The customer's fire, the market decline, and the January injury all arose after December 31, Year 1, so they are nonrecognized events: Kodiak discloses them if they are material but does not adjust for them. A customer's bankruptcy is usually recognized only when its financial weakness already existed at year-end.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00808">

At December 31, Year 1, Bear Co., a nonissuer, accrued \$100,000 for a lawsuit over an October, Year 1, accident at its plant, its best estimate of a probable loss. On February 10, Year 2, Bear settled the lawsuit for \$160,000. On February 20, Year 2, a fire destroyed uninsured inventory that cost \$80,000. Bear's financial statements will be available to be issued on March 10, Year 2, the date Honeycomb & Hollow LLP expects to date its report. What amount should Bear report as its liability for the lawsuit in its December 31, Year 1, balance sheet?

- \$60,000
  > This is the increase in the accrual that Bear records, not the liability. The adjusted balance is the full settlement amount.
- \$100,000
  > This keeps the year-end estimate. The accident happened before year-end, so the settlement is better evidence about a condition that existed at the balance sheet date, and the accrual is adjusted to it.
- [o] \$160,000
  > The lawsuit arose from an accident before year-end, so the February settlement is a recognized subsequent event and the liability is adjusted to the settlement amount.
- \$240,000
  > This adds the fire loss. The fire arose after year-end, so it is a nonrecognized event that Bear discloses if material, and it is a loss of inventory, not a liability.

The test is whether the condition existed at the balance sheet date. The accident that caused the lawsuit occurred in October, Year 1, so the February settlement gives better evidence of the year-end liability: Bear increases the accrual by \$160,000 - \$100,000 = \$60,000 and reports a liability of \$160,000. The February fire is a condition that arose after year-end, so Bear does not adjust for it and discloses it if material.

</MultipleChoice>

### Prices and Rates That Change After Year-End {/* #prices-and-rates-that-change-after-year-end */}

Some balances are measured at a price or rate on the balance sheet date. Investments in equity securities are reported at their fair value on that date, receivables and payables in a foreign currency at that date's exchange rate, and deferred taxes at the tax rates enacted by that date. When the price or rate moves after year-end, the move is a new condition, not better evidence about the old one, so it is a nonrecognized event. A market decline in February does not reduce the December 31 fair values, a later exchange rate does not change the year-end measurement, and a tax rate enacted in February is reflected in the year that includes the enactment date, not in the year just ended. Each is disclosed if material.

Inventory works differently, because its year-end measurement is an estimate. Most inventory is carried at the lower of cost and net realizable value, and a sale after year-end at a price below cost can show what the goods were really worth on December 31. If the low price reflects a condition that existed at year-end, such as obsolescence or damage, the sale is a recognized event and the inventory is written down. If the price fell because of something new, such as a competitor's product launched in February, the event is nonrecognized.

**Example:** At December 31, 20X4, Bear Co. holds equity securities with a fair value of \$500,000 and obsolete inventory that cost \$80,000. In January, the securities fall to \$420,000 in a broad market decline, and the inventory sells for \$50,000, net of selling costs. Bear reports the securities at \$500,000, disclosing the decline if it is material, and writes the inventory down to \$50,000.

<MultipleChoice id="MCQ-AUD-00809">

Honeycomb & Hollow LLP is evaluating subsequent events in its audit of Bear Co.'s financial statements for the year ended December 31, Year 1, and expects to date its report March 4, Year 2. At year-end, Bear held equity securities with a fair value of \$400,000, which had cost \$350,000, and discontinued models in inventory that cost \$90,000. In January, Year 2, the securities fell to a fair value of \$300,000 in a broad market decline, and Bear sold the discontinued models, which were already obsolete at year-end, for \$70,000, net of selling costs. What total amount should Bear report for the equity securities and the inventory in its December 31, Year 1, balance sheet?

- \$370,000
  > This uses the January fair value of \$300,000. The market decline arose after year-end, so it is a nonrecognized event: the securities stay at their December 31 fair value, and the decline is disclosed if material.
- \$420,000
  > This reports the securities at their \$350,000 cost. Equity securities are measured at their fair value on the balance sheet date, which was \$400,000.
- [o] \$470,000
  > The securities stay at their year-end fair value of \$400,000, and the inventory is written down to the \$70,000 net realizable value that the January sale confirmed.
- \$490,000
  > This keeps the inventory at its \$90,000 cost. The models were obsolete at year-end, so their sale below cost is evidence about their year-end value and is a recognized event.

The test for each event is whether the condition existed at the balance sheet date. The January market decline is a new condition, so it does not change the December 31 fair value of \$400,000. The obsolescence of the discontinued models existed at year-end, so their sale for \$70,000 shows that their net realizable value was below their \$90,000 cost, and Bear writes them down. \$400,000 + \$70,000 = \$470,000.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00810">

Polar Inc. has a \$4,000,000 taxable temporary difference at December 31, Year 1, that will reverse in Year 3 and Year 4. At year-end, the enacted income tax rate for those years was 21%. On February 10, Year 2, before Honeycomb & Hollow LLP dated its report on Polar's Year 1 financial statements, a new law raised the rate for Year 3 and later years to 25%. The effect of the change is material, and Polar's Year 1 pretax income was \$1,500,000. What amount should Polar report as its deferred tax liability at December 31, Year 1, and how should its notes treat the new law, respectively?

- [o] \$840,000; disclosed
  > The liability is measured at the 21% rate enacted at year-end (\$4,000,000 × 21%). A rate change enacted after year-end is a nonrecognized event, which Polar discloses because its effect is material.
- \$840,000; not disclosed
  > The measurement is right, but a material nonrecognized event must be disclosed so that the statements are not misleading.
- \$1,000,000; disclosed
  > This applies the new 25% rate. The effect of a change in tax law is recognized in the period that includes the enactment date, which is Year 2.
- \$1,000,000; not disclosed
  > This treats the new law as a recognized event. The law was enacted after the balance sheet date, so the Year 1 liability stays at the rate enacted at year-end.

Deferred taxes are measured at the tax rates enacted by the balance sheet date, and the effect of a change in tax law is recognized in the period that includes the date the law is enacted. The February law is therefore a nonrecognized subsequent event for Year 1: the liability stays at \$4,000,000 × 21% = \$840,000, and because the \$160,000 effect of the new rate is material, Polar discloses the new law. Pretax income does not enter the calculation.

</MultipleChoice>

### Disclosing Nonrecognized Events {/* #disclosing-nonrecognized-events */}

For a nonrecognized event, disclosure is the only treatment, so the note has to tell readers enough. When an event is material enough that leaving it out would make the financial statements misleading, ASC 855 requires the entity to disclose the nature of the event and an estimate of its financial effect, or a statement that such an estimate cannot be made. Occasionally an event is so significant that the entity also presents pro forma financial data, giving effect to the event as if it had occurred on the balance sheet date.

<Logos of="las-vegas-sands" />

Las Vegas Sands' annual report for 2019 had both parts. On February 4, 2020, the government of Macao, where the company runs casinos, announced that casinos there would close from the next day because of the coronavirus. The company filed its Form 10-K on February 7. Its 2019 numbers did not change. A [note](https://www.sec.gov/Archives/edgar/data/1300514/000130051420000011/R10.htm) described the closing and said that the effect "will be material, but cannot be reasonably estimated at this time."

The auditor checks that the disclosure is there and complete. A note that describes the event but gives neither an estimate nor a statement that no estimate can be made is incomplete. If management will not include a required disclosure, the financial statements are misstated by the omission, and the auditor responds as it would to any uncorrected misstatement: a qualified opinion if the effect is material but not pervasive, or an adverse opinion if it is pervasive. An emphasis-of-matter paragraph is no substitute, because it can only draw attention to a matter that is already disclosed.

**Example:** On February 12, 20X5, a flood closes Grizzly Industries' main plant for an unknown period, and its insurer has not yet said how much it will pay. Grizzly does not adjust its 20X4 statements. Its subsequent events note describes the flood and states that its financial effect cannot yet be estimated, and the auditor's opinion is unmodified.

<MultipleChoice id="MCQ-AUD-00811">

Polar Inc., a nonissuer, is preparing its financial statements for the year ended December 31, Year 1, and Honeycomb & Hollow LLP expects to date its report March 6, Year 2. On February 9, Year 2, a fire destroyed Polar's largest distribution center. The loss is material, Polar's insurer has not yet decided how much of it is covered, and management cannot yet estimate Polar's net loss. Polar reported net income of \$2,400,000 for Year 1. What should Polar's Year 1 financial statements include about the fire?

- An accrued loss for management's best guess of the damage
  > The distribution center was intact at year-end, so the fire is a nonrecognized event. The Year 1 statements are not adjusted for a condition that arose after the balance sheet date.
- [o] A note on the fire, saying its effect cannot yet be estimated
  > A material nonrecognized event is disclosed with its nature and an estimate of its financial effect, or a statement that an estimate cannot be made. Polar can give that statement now.
- Nothing until the insurer decides and the loss can be estimated
  > Disclosure cannot wait for an estimate. When none can be made, the note says so, and the statements go out with that disclosure.
- An emphasis-of-matter paragraph in the auditor's report instead
  > An emphasis-of-matter paragraph can only draw attention to a matter already disclosed in the statements. It cannot take the place of a disclosure the framework requires.

The fire arose after December 31, Year 1, so it is a nonrecognized subsequent event: Polar does not adjust its Year 1 statements, but because the loss is material, it must disclose the event. The note describes the nature of the event and gives an estimate of its financial effect or, as here, states that an estimate cannot be made. Polar's Year 1 net income of \$2,400,000 is unaffected, because nothing is recorded for the fire.

</MultipleChoice>

---

## Procedures to Identify Subsequent Events {/* #procedures-to-identify-subsequent-events */}

The auditor performs procedures designed to identify subsequent events that require adjustment or disclosure, covering the period from the date of the financial statements through the date of the auditor's report, or as close to it as practicable. Under AU-C 560, these procedures include:

- obtaining an understanding of the procedures management has established to identify subsequent events;
- **inquiring of management** and, when appropriate, those charged with governance about whether any subsequent events have occurred;
- **reading the minutes** of meetings of the owners, management, and those charged with governance held after the balance sheet date, and asking about matters discussed at meetings for which minutes are not yet available; and
- **reading the entity's latest interim financial statements**, if any.

Two other procedures are timed to support the same period. The auditor's inquiry of the entity's **legal counsel** about litigation, claims, and assessments should be dated close to the report date, and management's **written representations** are dated as of the report date and include a representation that all subsequent events requiring adjustment or disclosure have been reflected.

Inquiries of management typically cover whether there have been:

- new commitments, borrowings, or guarantees;
- sales or acquisitions of assets, or plans to make them;
- issuances of stock or debt, or agreements to merge or liquidate;
- assets destroyed or appropriated, for example by fire, flood, or government action;
- developments in contingencies or in significant estimates;
- unusual accounting adjustments made or contemplated; and
- events that call into question the accounting policies used or the entity's ability to continue as a going concern.

**Example:** While performing subsequent events procedures for Kodiak Partners, the auditor reads the January and February board minutes. They show that the board approved the acquisition of a competitor on January 15, 20X5. The acquisition is a nonrecognized subsequent event, so the auditor confirms that it is disclosed in the December 31, 20X4 financial statements.

Not every procedure the auditor performs after year-end is a subsequent events procedure. Confirming year-end balances and testing sales and purchases cutoff also use replies and documents dated after the balance sheet date, but they test the year-end balances themselves. Subsequent events procedures look for new information about the period after the balance sheet date.

<MultipleChoice id="MCQ-AUD-00812">

Honeycomb & Hollow LLP is completing its audit of Polar Inc.'s financial statements for the year ended December 31, Year 1, and expects to date its report March 8, Year 2. Which of the following procedures would the auditor most likely perform to identify subsequent events?

- [o] Ask management about unusual accounting adjustments made since year-end
  > Inquiring of management about unusual adjustments made or contemplated after the balance sheet date is one of the standard inquiries designed to find subsequent events.
- Confirm the December 31, Year 1, balances of a sample of customer accounts
  > Confirmation tests whether the receivables existed at year-end. It is a substantive test of a year-end balance, not a search for events after the balance sheet date.
- Vouch late December sales to shipping documents to test sales cutoff
  > A cutoff test checks that sales were recorded in the right period. It looks at transactions around year-end, not at new events after it.
- Compare Year 1 gross margin with the prior year's to find unusual changes
  > This is an analytical procedure on the year's results. It can point to misstatements in Year 1 but is not designed to find events after year-end.

Subsequent events procedures cover the period from the balance sheet date to the report date. They include understanding management's procedures for identifying subsequent events, inquiring of management and those charged with governance (about new commitments, borrowings, asset sales, unusual accounting adjustments, and the like), reading minutes of meetings held after year-end, and reading the latest interim financial statements. Confirmations, cutoff tests, and analytical procedures on the year's results test the year-end balances instead.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00813">

Honeycomb & Hollow LLP expects to date its report on Polar Inc.'s Year 1 financial statements March 8, Year 2. In January, Polar sent its outside legal counsel a letter of inquiry about litigation, claims, and assessments, and counsel replied in a letter dated January 25, Year 2, describing two pending lawsuits. Polar's management will sign a representation letter that covers litigation. What should the auditor do about counsel's response?

- [o] Obtain an updated response from counsel dated close to March 8
  > The inquiry of legal counsel supports the subsequent events period, so the response should be dated close to the report date. A January 25 letter leaves six weeks of developments uncovered.
- Rely on the January 25 letter, since it covers the year-end balances
  > The letter speaks only through January 25. The search for subsequent events, including developments in the two lawsuits, runs to the report date.
- Ask counsel to make its response effective as of December 31, Year 1
  > A year-end response would miss developments after the balance sheet date, such as a settlement, which may be recognized subsequent events.
- Use management's representation on litigation in place of an update
  > Written representations support other evidence but do not replace it. Counsel's response is a separate piece of evidence that the auditor needs to be current.

Two procedures outside the core subsequent events list are timed to cover the same period: the inquiry of the entity's legal counsel about litigation, claims, and assessments should be dated close to the report date, and management's written representations are dated as of the report date. Counsel's January 25 response leaves a gap before March 8, so the auditor obtains an update dated close to March 8.

</MultipleChoice>

---

## The Report Date Ends the Search {/* #the-report-date-ends-the-search */}

The auditor's report is dated **no earlier than** the date on which the auditor has obtained sufficient appropriate evidence to support the opinion, including evidence that the complete financial statements (with notes) have been prepared and that management has taken responsibility for them. That date matters because it marks the end of the auditor's responsibility to search for subsequent events. After the report date, the auditor has **no obligation to perform any audit procedures** on the financial statements. The auditor responds only to facts that come to the auditor's attention.

Those facts, known as **subsequently discovered facts**, are facts that become known to the auditor after the report date and that, had they been known at that date, might have caused the auditor to revise the report. How the auditor responds depends on whether the report has been released.

```drawing
# Two dates change what the auditor has to do
text: A timeline with a report date and a release date. Up to the report date, the auditor searches for events. Between the two dates, the auditor does not search but acts on any fact that comes to it and might change the report, old or new. After the release, the auditor acts only on facts that existed at the report date.
slide: aud/12.2/periods/2
timeline 0..30 pad=0 down=44
- 0 w=300 Year-end
- 10 w=400 Report date
- 20 w=400 Release date
- span green 0..10 Searches for events
- span gray 10..20 Acts on old or new facts
- span gray 20..30 Acts on old facts only
text An old fact is one that existed at the report date.
```

<MultipleChoice id="MCQ-AUD-00814">

Honeycomb & Hollow LLP audits the financial statements of Panda Industries, a nonissuer, for the year ended December 31, Year 1. The auditor finished its fieldwork on February 26, Year 2. Panda's management finished the notes and approved the complete set of financial statements, taking responsibility for them, on March 4, and the auditor completed its work on the notes that day. The auditor gave Panda permission to use its report on March 8, and Panda issued the financial statements on March 15. What is the earliest date the auditor may date its report?

- February 26, Year 2
  > Fieldwork was finished, but the complete financial statements, with notes, had not been prepared and management had not taken responsibility for them. The report cannot be dated before then.
- [o] March 4, Year 2
  > This is the first date on which the auditor had sufficient appropriate evidence, including evidence that the complete statements had been prepared and that management had taken responsibility for them.
- March 8, Year 2
  > This is the report release date, when the auditor gave permission to use the report. The report date depends on when the evidence was obtained, not when the report was released.
- March 15, Year 2
  > This is the date Panda issued its statements. The auditor's report date is not tied to issuance, and dating it this late would extend the search for subsequent events for no reason.

The auditor's report is dated no earlier than the date on which the auditor has obtained sufficient appropriate evidence to support the opinion, including evidence that the complete financial statements, with notes, have been prepared and that management has taken responsibility for them. Both conditions were met on March 4, Year 2. That date also ends the auditor's responsibility to search for subsequent events.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00815">

Honeycomb & Hollow LLP dated its report on the Year 1 financial statements of Grizzly Industries, a nonissuer, March 5, Year 2, and released it March 12. In April, Year 2, the auditor learns of each of the following matters, and each is material. Which of them is a subsequently discovered fact that the auditor must respond to?

- A fire on April 2 destroyed Grizzly's main warehouse
  > The fire occurred after the report date, so it did not exist when the report was dated and could not have changed the report. The auditor has no duty to act on it.
- Grizzly lost its largest customer to a competitor in April
  > The loss of the customer is a new event after the report date. It is not a fact that existed at the report date.
- A new tariff in April raised the cost of Grizzly's main materials
  > The tariff is a condition that arose after the report date, so it is not a subsequently discovered fact about the audited statements.
- [o] Year-end inventory included goods already sold and shipped
  > This error existed at the report date, and had the auditor known of it then, it might have caused the auditor to revise the report. That makes it a subsequently discovered fact.

Subsequently discovered facts are facts that become known to the auditor after the report date and that, had they been known at that date, might have caused the auditor to revise the report. Once the report has been released, as it was here on March 12, the auditor must respond only to a fact that existed at the report date. An inventory overstatement in the year-end balances qualifies, so the auditor discusses it with management and determines whether the statements need revision. New events after the release, such as the fire, the lost customer, and the tariff, do not, and the auditor has no duty to search for or act on them.

</MultipleChoice>

### Before the Report Is Released {/* #before-the-report-is-released */}

At this stage, the fact may be about year-end, or it may be a new event that the statements now have to disclose (the example under [Dual Dating](#dual-dating) is one). If such a fact comes to light after the report date but **before the report release date** (the date the auditor gives the entity permission to use the report), the auditor:

1. discusses the matter with management and, when appropriate, those charged with governance;
2. determines whether the financial statements need revision; and
3. if they do, asks how management intends to address the matter.

If management revises the financial statements, the auditor performs the necessary procedures on the revision and either dates the report as of a later date or dual dates it (both are explained below). If management does not make a revision the auditor believes is necessary, the auditor modifies the opinion before releasing the report.

<MultipleChoice id="MCQ-AUD-00816">

Honeycomb & Hollow LLP dates its report on the Year 1 financial statements of Grizzly Industries, a nonissuer, March 5, Year 2, and plans to release it March 12. On March 9, the auditor learns that a customer whose large balance was past due at December 31, Year 1, filed for bankruptcy on March 3 because of financial problems that had been building for more than a year. The uncollectible amount is material but not pervasive, and Grizzly's management refuses to increase its allowance for credit losses. What should the auditor do?

- Release the report as dated, because the auditor learned of the fact after the report date
  > The report date ends the search for new information, but a fact that comes to light before release, and that would have changed the report, must be dealt with before the report goes out.
- Dual date the report for the bankruptcy and release it with an unmodified opinion
  > Dual dating applies when management revises the statements for the new matter. Here management refuses, so the statements remain misstated.
- Release the report and then notify known users that they should not rely on it
  > Acting to prevent reliance is the response when management refuses to act after the report has been released. Before release, the auditor can still fix the report itself.
- [o] Modify the opinion before releasing the report
  > The customer's weakness existed at year-end, so the allowance is understated. If management will not revise the statements before release, the auditor modifies the opinion and then releases the report.

A fact that becomes known after the report date but before the report release date is handled before the report goes out. The auditor discusses it with management, decides whether the statements need revision, and, if management revises them, audits the revision and redates or dual dates the report. If management refuses a revision the auditor believes is necessary, the auditor modifies the opinion, here a qualified opinion because the misstatement is material but not pervasive. Notifying users to prevent reliance is reserved for refusals after the report has been released.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00817">

Honeycomb & Hollow LLP dated its report on the Year 1 financial statements of Kodiak Partners, a nonissuer, March 4, Year 2, and has not yet released it. On March 10, the auditor learns that a large year-end receivable from a customer already in financial difficulty at December 31, Year 1, is uncollectible. Kodiak's management increases its allowance for credit losses and revises the statements and the related note. What should the auditor do before releasing the report?

- [o] Audit the revision and dual date the report or date it later
  > When management revises the statements before release, the auditor performs the necessary procedures on the revision and either dual dates the report for it or dates the whole report as of a later date.
- Release the report as dated, because the search ended on March 4
  > The report date ends the search for new information, but the statements have changed since then. The auditor must cover the revision before the report goes out.
- Modify the opinion, because the statements were misstated on March 4
  > A modified opinion is the response when management refuses a necessary revision. Kodiak has revised the statements, so they are no longer misstated.
- Add an emphasis-of-matter paragraph that refers to the earlier report
  > Such a paragraph is for readers who may already have the original statements or report. Neither has been released, so there is no earlier report to explain.

When a fact comes to light after the report date but before release, the auditor discusses it with management, determines whether the statements need revision, and asks how management intends to address it. Kodiak's customer was already in difficulty at year-end, so the allowance needed revision, and management made it. The auditor then performs procedures on the revision and either dual dates the report, limiting its added responsibility to the revised matter, or dates the entire report later and extends its subsequent events procedures to that date.

</MultipleChoice>

### After the Report Is Released {/* #after-the-report-is-released */}

If the auditor learns of such a fact **after the report has been released**, the steps begin the same way: discuss the matter with management and those charged with governance, determine whether the financial statements need revision, and if so ask how management intends to address it.

If management **revises** the financial statements, the auditor performs the necessary procedures on the revision and issues a new report on the revised statements. When the revision corrects a material misstatement, the new report includes an **emphasis-of-matter paragraph** that says the statements have been restated to correct it and refers to the note that explains the correction. If the new opinion differs from the earlier one, an emphasis-of-matter or other-matter paragraph also gives the date of the earlier report, the type of opinion it expressed, the main reasons for the change, and the fact that the opinions differ. The auditor also assesses whether management's steps are timely and appropriate to inform anyone who received the original statements.

If management **does not take the necessary steps** (it neither revises the statements nor informs the people relying on them), the auditor notifies management and those charged with governance that the auditor will seek to prevent future reliance on the report. If they still do not act, the auditor takes appropriate action to prevent reliance, which may include notifying regulators and other known users, usually after consulting legal counsel.

**Example:** After Honey Entertainment's audited statements have been issued, the auditor learns that a large receivable was fictitious: a former employee fabricated it, and it never existed. Because the fact existed at the report date and would have changed the report, the auditor discusses it with management, which agrees to restate. The auditor audits the restatement, issues a new report on the revised statements, and confirms that management notifies the bank and other users who received the original statements.

<Logos of="norfolk-southern" />

A new event has a different result. On February 3, 2023, at 2:24 p.m., the SEC [received](https://www.sec.gov/Archives/edgar/data/702165/000070216523000010/0000702165-23-000010-index.html) Norfolk Southern's annual report for 2022, with its auditor's report in it. At about 8:54 that evening, one of the railroad's trains [derailed](https://www.ntsb.gov/investigations/AccidentReports/Reports/RIR2405%20CORRECTED.pdf) in East Palestine, Ohio. The derailment did not exist at the report date, so, as we read the rule, the auditor had no duty to do anything about the 2022 report. The company's [first charge](https://www.sec.gov/Archives/edgar/data/702165/000155278123000242/e23230_ex99-1.htm) for it, \$387 million, went into the first quarter of 2023, and the 2022 numbers did not change.

```drawing
# After release, a fact has to pass two tests
text: Two questions in order. Did the fact exist at the report date? If not, there is no duty to act. Might it have changed the report? If not, there is no duty to act. After two yes answers, the auditor has to act.
slide: aud/12.2/after
stairs
- Did it exist at // the report date? | No > No duty to act
- Might it have // changed the report? | No > No duty to act
- (end) The auditor // has to act
```

:::warning

Do not confuse this situation with ordinary subsequent events. After the report date, the auditor has no duty to search for new information. The duty to act arises only when something **comes to the auditor's attention**: before the report is released, any fact that might have changed it, and after release, only a fact that existed at the report date.

:::

<MultipleChoice id="MCQ-AUD-00818">

Honeycomb & Hollow LLP dated its report on Panda Industries' Year 1 financial statements March 6, Year 2, and released it March 12. Panda is a nonissuer. In June, Year 2, the auditor learns that a \$900,000 receivable included in Panda's year-end balance sheet was fictitious. The fact existed at the report date, and the report would have been different had the auditor known of it. The auditor discusses the matter with management and the board of directors, but management refuses to revise the financial statements or to inform the bank and others who received them. What should the auditor do next?

- Take no further action, because its responsibility ended on the date of its report
  > The report date ends the auditor's duty to search for new information, not its duty to act. A fact that existed at the report date and has come to the auditor's attention must be dealt with.
- Extend its subsequent events procedures from the report date to the current date
  > After the report date, the auditor has no obligation to perform procedures on the financial statements. The problem is already known; what remains is how to respond to management's refusal.
- Reissue its report with a qualified opinion and send it to known users
  > Modifying the opinion is the response when management refuses to revise before the report is released. After release, the auditor responds to a refusal by acting to prevent reliance on the report it already issued.
- [o] Tell management and the board that it will act to prevent reliance on its report
  > When management will neither revise the statements nor inform users, the auditor notifies management and those charged with governance that it will seek to prevent future reliance on its report.

For a fact discovered after the report is released, the auditor first discusses it with management and those charged with governance and determines whether the financial statements need revision. If management revises them, the auditor audits the revision and issues a new report that refers to the revision. If management will neither revise the statements nor inform the people relying on them, the auditor notifies management and those charged with governance (here, Panda's board) that it will seek to prevent future reliance on its report. If they still do not act, the auditor takes appropriate action, which may include notifying regulators and known users, usually after consulting legal counsel.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00819">

Honeycomb & Hollow LLP released its report on the Year 1 financial statements of Bear Co., a nonissuer, in March, Year 2. In May, the auditor learns that Bear's year-end inventory included \$700,000 of goods it held on consignment for another company, a fact that existed at the report date and would have changed the report. Bear's management agrees to revise the statements and to notify the bank and others who received them, and the auditor audits the revision. What should the auditor's new report on the revised statements include?

- No new report, because the original report has already been released to users
  > Once management revises the statements, the auditor issues a new report on them. The original report covers statements that are no longer the ones Bear presents.
- [o] An emphasis-of-matter paragraph citing the note on the restatement
  > Because the revision corrects a material misstatement, the new report includes an emphasis-of-matter paragraph that says the statements have been restated and refers to the note that explains the correction.
- The original report's wording, redated to the date of the revision
  > Redating alone would not tell readers that the statements were restated. The new report must say so and refer to the note that explains the correction.
- A qualified opinion, because the original statements were misstated
  > The revised statements correct the misstatement, so a qualified opinion is not warranted. The earlier problem is explained, not held against the corrected statements.

When a subsequently discovered fact leads management to revise statements that have already been released, the auditor performs the necessary procedures on the revision, issues a new report on the revised statements, and assesses whether management's steps to inform those who received the original statements are timely and appropriate. Bear's revision corrects a material misstatement, so the new report includes an emphasis-of-matter paragraph that says the statements have been restated and refers to the note that explains the correction. A paragraph describing the earlier report itself would be needed only if the new opinion differed from the earlier one.

</MultipleChoice>

### Omitted Procedures Discovered After the Report Release Date {/* #omitted-procedures-discovered-after-the-report-release-date */}

A subsequently discovered fact is new information about the financial statements. Sometimes the problem is in the auditor's own work instead: a post-issuance inspection or a peer review finds that a procedure the auditor considered necessary at the time of the audit was never performed, though nothing suggests that the statements are misstated. AU-C 585, *Consideration of Omitted Procedures After the Report Release Date* (AS 2901 for issuers), covers this case. The auditor has no duty to look back over released engagements for omissions; these steps apply once it learns of one.

The auditor first assesses how important the omitted procedure is to its **present ability to support** the opinion it expressed. Other procedures may make up for the omission. If the team did not confirm receivables but traced cash received after year-end to the same accounts, the opinion may still be supported, and nothing more is needed. If the omission does impair the auditor's present ability to support the opinion, and the auditor believes people are relying, or likely to rely, on the report, it **promptly performs the omitted procedure or alternative procedures**. If that work reveals facts that existed at the report date and would have affected the report, the auditor follows the requirements for subsequently discovered facts described above. If the auditor cannot perform the procedures, it consults legal counsel about its responsibilities to the client, regulators, and the people relying on the report.

```drawing
# Does the auditor have to go back?
text: Two questions in order, the same under AU-C 585 and AS 2901. Does the omission weaken the support for the opinion? If not, other work covers it, and nothing more is needed. Is anyone relying on the report, or likely to? If not, the auditor does not have to go back. After two yes answers, the auditor promptly performs the procedure or an alternative.
slide: aud/12.2/skipped/2
fork
- Does the omission weaken the support for the opinion? | No > Other work covers it
- Is anyone relying on the report, or likely to? | No > No need to go back
- (end) Do it now, or an alternative
```

**Example:** A year after releasing its report on Ursa Security's statements, the auditor's internal inspection finds that the team never tested the valuation of a material investment, and no other procedure covered it. Ursa's lender still relies on the report, so the auditor promptly obtains evidence about the investment's year-end value.

<MultipleChoice id="MCQ-AUD-00820">

Six months after Honeycomb & Hollow LLP released its report on the Year 1 financial statements of Kodiak Partners, a nonissuer, the firm's internal inspection finds that the engagement team never sent the confirmations of year-end accounts receivable that its audit plan called for. The audit file shows that the team traced cash received in January and February, Year 2, to every large year-end account and found no exceptions. Kodiak's bank relies on the report. What should the firm do?

- [o] Assess whether the other tests still support the opinion
  > The first step for an omitted procedure is to assess its importance to the firm's present ability to support the opinion. Here the tests of cash received after year-end may make up for the missing confirmations.
- Send the confirmations now and dual date the report
  > Dual dating applies when statements are revised, and nothing here calls for a revision. And the firm performs an omitted procedure only if the omission impairs its present ability to support the opinion.
- Tell the bank not to rely on the report until confirmations are done
  > Acting to prevent reliance is a response to a subsequently discovered fact that management will not address. An omitted procedure, with no sign of misstatement, does not call for it.
- Take no action, since an auditor need not review released work
  > The auditor has no duty to search for omissions, but once it learns of one, it must assess what the omission means for its opinion.

When an auditor concludes after the report release date that a procedure considered necessary at the time of the audit was omitted, it assesses the importance of the omission to its present ability to support the opinion it expressed. The results of other procedures may compensate: tracing cash received after year-end to every large account is strong evidence that the receivables existed. If the firm concludes that the opinion is still supported, nothing more is required. Only if the omission impairs that support, and people such as Kodiak's bank rely on the report, does the firm promptly perform the omitted procedure or alternative procedures.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00821">

Honeycomb & Hollow LLP released its report on the Year 1 financial statements of Panda Industries, a nonissuer, in March, Year 2. In September, a peer reviewer finds that the engagement team did not observe Panda's year-end physical inventory count and performed no other procedures on inventory quantities. Inventory is material, the firm concludes that it can no longer support its opinion, and Panda's lenders rely on the report. Nothing suggests that inventory is misstated. What should the firm do?

- Withdraw the report and tell Panda's lenders not to rely on it
  > Preventing reliance is the response to a subsequently discovered fact that management will not address. Here no misstatement has been found; the firm needs evidence first.
- Test the inventory quantities in the Year 2 audit instead
  > Waiting for the next audit leaves the lenders relying on an opinion the firm cannot support. When people rely on the report, the firm acts promptly.
- Consult legal counsel before taking any other step
  > Consulting counsel is the step for when the firm cannot perform the omitted procedure or alternative procedures. Nothing suggests that it cannot test the inventory now.
- [o] Promptly perform the omitted or alternative procedures
  > When an omission impairs the auditor's present ability to support its opinion and people rely on the report, the auditor promptly performs the omitted procedure or alternative procedures.

AU-C 585 applies when the auditor learns after the report release date that a necessary procedure was omitted. Because the firm concludes that it can no longer support its opinion, and Panda's lenders rely on the report, it promptly performs the omitted procedure or alternative procedures, such as counting the current inventory and testing the transactions between year-end and the count date. If that work shows that inventory was misstated at the report date, the firm follows the requirements for subsequently discovered facts. If it cannot do the work, it consults legal counsel.

</MultipleChoice>

---

## Dual Dating {/* #dual-dating */}

Suppose a subsequent event comes to the auditor's attention after the report date but before the report is released, and management revises the financial statements to reflect it. The auditor has two choices for dating the report (AU-C 560; for issuers, AS 3110, *Dating of the Independent Auditor's Report*). The same two choices apply to the new report when statements are revised after the original report was released.

**Dual dating.** The report keeps its original date for everything except the revised matter, which receives a later date. For example: "March 5, 20X5, except for Note 15, as to which the date is March 22, 20X5." The auditor's procedures after the original date are limited to the revised matter, and so is the auditor's responsibility.

**A single later date.** The auditor redates the entire report as of the later date. This extends the auditor's responsibility for all subsequent events through the new date, so the auditor must extend the subsequent events procedures to that date.

| Approach | Report date | Auditor's responsibility after the original date |
|---|---|---|
| **Dual dating** | Original date, plus a later date for the specific matter | Limited to the specific matter |
| **Single later date** | Later date for the entire report | All subsequent events through the later date |

**Example:** Grizzly Industries' report was originally dated March 5, 20X5. On March 22, before the report is released, the auditor learns that a major lawsuit was filed on March 18 over an accident at one of Grizzly's plants on March 12. The condition arose after year-end, so Grizzly adds a disclosure in Note 15 rather than adjusting the statements. The auditor dual dates the report: "March 5, 20X5, except for Note 15, as to which the date is March 22, 20X5." The auditor's responsibility for other events still ends on March 5.

```drawing
# How far the auditor's work reaches after March 5
text: A timeline of March 20X5. The report date is March 5, the accident is March 12, the lawsuit is filed on March 18, and the auditor learns of it on March 22. With two dates, the auditor covers everything up to March 5 and only Note 15 up to March 22. With one later date, it covers everything up to March 22.
slide: aud/12.2/dates/2
timeline -9..24 pad=0 down=88
- 0 w=300 March 5 ;; Report date
- 7 w=300 March 12 ;; Accident
- 13 w=250 March 18 ;; Lawsuit
- 17 w=230 March 22 ;; Auditor learns
- span green -9..0 Two dates: all events
- span green 0..17 Two dates: Note 15 only
- span gray row=2 -9..17 One later date: all events
```

<Logos of="wk-kellogg" />

WK Kellogg, the cereal company, shows dual dating after the release. Its auditor's report on the 2024 statements was dated February 25, 2025. That summer, the company found that it had counted some manufacturing expenses twice, so cost of goods sold was \$11 million too high. On July 31, it told investors that the statements ["should no longer be relied upon"](https://www.sec.gov/Archives/edgar/data/1959348/000119312525170500/d14409d8k.htm). On August 7, it filed [restated statements](https://www.sec.gov/Archives/edgar/data/1959348/000162828025038568/klg-20241228.htm), with net income of \$81 million rather than \$72 million. The new report kept the date of February 25, 2025, except for the restatement and a related matter, "as to which the date is August 7, 2025."

:::tip[Exam Tip]

Dual dating is usually preferred because it limits the auditor's added work and responsibility to one matter. Choosing a single later date is allowed, but it means extending all subsequent events procedures to the new date.

:::

<MultipleChoice id="MCQ-AUD-00822">

Honeycomb & Hollow LLP completed its audit of Bear Co.'s Year 1 financial statements and dated its report March 5, Year 2. On March 16, a flood destroyed one of Bear's warehouses. The auditor learned of the flood on March 19, before releasing the report, and Bear added Note 14 to disclose it. The auditor dated the report "March 5, Year 2, except for Note 14, as to which the date is March 19, Year 2," and released it on March 24. After March 5, for which subsequent events is the auditor responsible?

- None, because the original report date ends the auditor's responsibility
  > The later date in a dual-dated report extends the auditor's responsibility for the matter it covers. The auditor performed procedures on Note 14 through March 19 and is responsible for that disclosure.
- [o] Only the flood described in Note 14, through March 19
  > Dual dating limits the added responsibility to the revised matter and the later date attached to it. For every other event, the auditor's responsibility still ends on March 5.
- All subsequent events through March 19
  > That is the effect of redating the whole report March 19. A single later date would require extending all subsequent events procedures to that date.
- All subsequent events through the date the report is released
  > The release date, March 24, does not extend the auditor's responsibility. Responsibility runs to the report date or dates, not to the date the report is delivered.

When the auditor learns of an event after the report date but before release and management revises the statements, the report can be dated in two ways. Dual dating keeps the original date for the report as a whole and gives the later date only to the note about the new matter, so the auditor's responsibility after March 5 covers only the flood, through March 19. Redating the entire report March 19 would extend responsibility for all subsequent events through that date. The flood is a nonrecognized subsequent event, so Bear discloses it rather than adjusting its Year 1 statements.

</MultipleChoice>

### Updating Evidence for the Later Date {/* #updating-evidence-for-the-later-date */}

The date on a report tells readers how far the auditor's work reaches, so each way of dating a revised report needs evidence that reaches as far as its date. With **dual dating**, the auditor's work after the original date is limited to the revised matter. It performs the procedures needed on the revision and the note that describes it, and it may obtain a written representation from management about that matter. Nothing else is updated, because the rest of the report still speaks as of the original date.

With a **single later date**, the whole report speaks as of the new date, so the evidence must reach that date too. The auditor extends its subsequent events procedures (inquiry of management, reading minutes and the latest interim statements) to the new date and requests written representations from management **as of the new report date**, since written representations are dated as of the date of the auditor's report. Because the response from the entity's legal counsel should be dated close to the report date, the auditor usually obtains an update from counsel as well.

**Example:** Polar Inc.'s report was dated March 5, 20X5. On March 18, before the report was released, Polar completed a stock issuance and added Note 12 to disclose it. If the auditor dual dates the report "March 5, 20X5, except for Note 12, as to which the date is March 20, 20X5," its added work covers only the issuance, perhaps with a representation from management about Note 12. If it instead dates the whole report March 20, it extends its subsequent events procedures to March 20 and obtains written representations from management dated March 20.

<MultipleChoice id="MCQ-AUD-00823">

Honeycomb & Hollow LLP dated its report on Grizzly Industries' Year 1 financial statements March 5, Year 2, and management signed its representation letter that day. On March 19, before the report was released, Grizzly issued \$10,000,000 of bonds and added Note 16 to disclose the issuance. Rather than dual dating, the auditor dated the entire report March 22, Year 2, the day it finished its added work. Which written representations should the auditor obtain?

- A new letter dated March 19, the date the bonds were issued
  > Representations are dated as of the auditor's report date, not the date of the event. A March 19 letter would leave a gap before the March 22 report date.
- [o] A new letter dated March 22 that covers every representation
  > A single later date makes the whole report speak as of March 22, so the auditor requests written representations from management as of that date.
- A representation dated March 22 about the bonds alone
  > A representation limited to the revised matter fits dual dating, where the auditor's added work covers only that matter. Redating the whole report needs updated representations on everything.
- No new representations, since management signed the letter on March 5
  > The March 5 letter does not reach the new report date. Representations must be dated as of the date of the auditor's report.

When the auditor redates the entire report instead of dual dating it, its responsibility for all subsequent events runs to the new date, March 22. It extends its subsequent events procedures to that date and requests written representations from management as of March 22, the new report date. A representation about Note 16 alone would be enough only if the auditor dual dated the report, because then its procedures after March 5 would be limited to the bond issuance. The \$10,000,000 issuance is a nonrecognized subsequent event, so Grizzly discloses it rather than adjusting its Year 1 statements.

</MultipleChoice>

---

## Registration Statements Under the Securities Act of 1933 {/* #registration-statements-under-the-securities-act-of-1933 */}

There is one important exception to the rule that the search ends on the report date. When audited financial statements are included in a **registration statement** filed under the Securities Act of 1933, such as a Form S-1 for an initial public offering, the registration statement speaks as of its **effective date**, which can be weeks or months after the report date. The auditor can be liable for misleading statements as of that date unless it made a "reasonable investigation," so the auditor **extends its subsequent events procedures to the effective date**, or as close to it as is reasonable and practicable. This work is sometimes called an S-1 review.

The requirements are in **AS 4101** for issuers and **AU-C 925** for nonissuers whose statements appear in a 1933 Act filing. At or near the effective date, the auditor performs the usual subsequent events procedures and also:

- reads the entire prospectus and other pertinent portions of the registration statement; and
- inquires of, and obtains written representations from, officers and other executives responsible for financial and accounting matters about whether any events have occurred, other than those already reflected or disclosed in the registration statement, that have a material effect on the audited statements or should be disclosed.

A **predecessor auditor** whose report on earlier years appears in the filing has a narrower duty. It reads the pertinent portions of the prospectus and registration statement and obtains a representation letter from the successor auditor stating whether the successor's audit revealed anything that might materially affect the earlier statements.

**Example:** Panda Industries' auditor dates its report on the December 31, 20X4 statements March 5, 20X5. Panda then files a registration statement for a stock offering, which becomes effective on May 20, 20X5. The auditor's subsequent events procedures now run to May 20: it reads the entire prospectus, reads the latest minutes and interim statements, and obtains written representations from Panda's CEO and CFO near the effective date. If these procedures reveal an event that requires adjustment or disclosure, the auditor responds as described earlier in this chapter.

```drawing
# The stock offering takes Panda's auditor from March 5 to May 20
text: A timeline of 20X5. The usual search runs from December 31, 20X4, to the report date of March 5. Because the statements are in a registration statement under the 1933 Act, the search goes on to the effective date, May 20.
timeline 0..160 pad=0 down=88
- 0 w=400 December 31, 20X4 ;; Balance sheet date
- 64 w=400 March 5, 20X5 ;; Report date
- 140 w=400 May 20, 20X5 ;; Effective date
- span green 0..64 The usual search
- span gray 64..140 Added for the 1933 Act filing
```

<MultipleChoice id="MCQ-AUD-00824">

Panda Industries, an issuer, files a registration statement under the Securities Act that includes its financial statements for Year 1 and Year 2. Honeycomb & Hollow LLP audited Year 2. Panda's predecessor auditor audited Year 1, and its report on the Year 1 statements is also included in the filing. Before the registration statement becomes effective, what should the predecessor auditor do?

- Take no further action, because its responsibility ended at its report date
  > A Securities Act registration statement speaks as of its effective date, so a predecessor whose report is included has a duty to perform limited procedures before the filing becomes effective.
- [o] Read pertinent parts of the filing and obtain a letter from Honeycomb & Hollow
  > The predecessor reads the pertinent portions of the prospectus and registration statement and obtains a representation letter from the successor about whether its audit revealed anything that might materially affect the Year 1 statements.
- Perform the full set of subsequent events procedures through the effective date
  > Extending the full subsequent events procedures to the effective date is the duty of the auditor of the most recent statements, Honeycomb & Hollow, not the predecessor.
- Obtain written representations from Panda's officers as of the effective date
  > Representations from the officers near the effective date are part of the current auditor's procedures. The predecessor's representation letter comes from the successor auditor.

When audited statements appear in a Securities Act registration statement, the auditor of the latest statements extends its subsequent events procedures to the effective date: it reads the entire prospectus, performs the usual subsequent events procedures, and obtains written representations from officers. A predecessor auditor whose report on earlier years is included has a narrower duty. It reads the pertinent portions of the prospectus and registration statement and obtains a letter of representations from the successor auditor stating whether the successor's audit revealed any matters that might have a material effect on the statements the predecessor reported on.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00825">

Honeycomb & Hollow LLP dated its report on the Year 1 financial statements of Polar Inc. March 5, Year 2. Polar filed a registration statement under the Securities Act of 1933 for a stock offering on April 10, Year 2. The registration statement became effective on May 20, and the offering closed on June 3. Through what date should the auditor extend its subsequent events procedures?

- March 5, Year 2
  > The report date ends the search in an ordinary audit. A registration statement speaks as of its effective date, so the search must go further.
- April 10, Year 2
  > The filing date is not the date the registration statement speaks as of. Events between filing and effectiveness can still make it misleading.
- [o] May 20, Year 2
  > The registration statement speaks as of its effective date, so the auditor extends its subsequent events procedures to that date, or as close to it as is reasonable and practicable.
- June 3, Year 2
  > The closing of the offering comes after the effective date. The auditor's duty under the Securities Act is tied to the effective date.

Under the Securities Act of 1933, the auditor can be liable for misleading statements as of the registration statement's effective date unless it made a reasonable investigation. So the auditor extends its subsequent events procedures from the report date to the effective date, May 20, reading the entire prospectus and obtaining written representations from officers responsible for financial and accounting matters at or near that date.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Recognized (Type 1) events** | Condition existed at the balance sheet date: **adjust** |
| **Nonrecognized (Type 2) events** | Condition arose after the balance sheet date: **disclose** if material |
| **Subsequent events procedures** | Inquiry of management, reading minutes and the latest interim statements, understanding management's procedures, plus legal letters and written representations dated near the report date |
| **Search period** | Balance sheet date through the date of the auditor's report |
| **After the report date** | No duty to search; respond to subsequently discovered facts that come to the auditor's attention |
| **After release, management cooperates** | Audit the revision and issue a new report, with an emphasis-of-matter paragraph if the revision corrects a material misstatement |
| **After release, management refuses** | Notify management and governance, then act to prevent reliance on the report |
| **Dual dating** | Extends responsibility only for the specific matter |
| **Single later date** | Extends responsibility for all matters through the later date |
| **1933 Act registration statement** | Extend subsequent events procedures to the effective date; read the prospectus and obtain written representations from officers |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00826">

Kodiak Partners, a nonissuer that is not an SEC filer, completes its Year 1 financial statements. Management approves them on March 10, Year 2, the date they are available to be issued, and Honeycomb & Hollow LLP dates its report the same day. Kodiak plans to mail the statements to its lenders on March 24. What must Kodiak's notes disclose about subsequent events, whether or not any occurred?

- No date, because only SEC filers must disclose one
  > The rule runs the other way. An entity that is not an SEC filer must disclose the date through which it evaluated subsequent events; an SEC filer need not.
- The procedures its auditor used to find subsequent events
  > The auditor's procedures are part of the audit, not the entity's financial statements. The notes describe Kodiak's own evaluation.
- The date it will mail the statements to its lenders
  > A planned distribution date is not a required disclosure. The notes disclose how far Kodiak's evaluation of subsequent events reached.
- [o] The date through which it evaluated subsequent events
  > An entity that is not an SEC filer discloses the date through which it evaluated subsequent events and whether that is the date the statements were issued or available to be issued.

An entity evaluates subsequent events through the date its statements are issued (SEC filers) or available to be issued (other entities). Because readers of a nonissuer's statements cannot otherwise tell how far that evaluation went, an entity that is not an SEC filer must disclose the date through which it evaluated subsequent events, here March 10, Year 2, and whether that is the date the statements were issued or available to be issued. The disclosure is required even if no subsequent events occurred.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00827">

Honeycomb & Hollow LLP is auditing the Year 1 financial statements of Bear Co., a nonissuer. On February 3, Year 2, before the auditor's report is dated, Bear completes its \$30,000,000 acquisition of Polar Inc. Bear's management refuses to disclose the acquisition, saying it happened after year-end and does not change any Year 1 amount. The auditor concludes that the omission is material but not pervasive. What opinion should the auditor express on Bear's Year 1 financial statements?

- Unmodified, because the acquisition occurred after year-end
  > The timing means Bear does not adjust its Year 1 amounts, but a material nonrecognized event must still be disclosed. Leaving it out misstates the statements.
- Unmodified, with an emphasis-of-matter paragraph on the acquisition
  > An emphasis-of-matter paragraph can only draw attention to a matter that is already disclosed. It cannot replace a disclosure that management left out.
- [o] Qualified, because a required disclosure is omitted
  > Omitting a required disclosure is a misstatement. Because its effect is material but not pervasive, the auditor expresses a qualified opinion.
- Adverse, because the year-end balances must be adjusted
  > A business combination completed after year-end is a nonrecognized event, so the year-end balances are not adjusted. And a misstatement that is not pervasive does not call for an adverse opinion.

The condition behind the acquisition arose after December 31, Year 1, so it is a nonrecognized subsequent event: Bear does not adjust its Year 1 statements, but it must disclose a material acquisition so that the statements are not misleading. When management refuses a required disclosure, the statements are misstated by the omission, and the auditor modifies the opinion as for any uncorrected misstatement. Because the effect is material but not pervasive, the opinion is qualified.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00828">

While reading the minutes of Panda Industries' board meetings held after December 31, Year 1, Honeycomb & Hollow LLP finds two matters, both material. On January 20, Year 2, Panda issued \$5,000,000 of bonds. On February 14, Year 2, Panda accepted \$100,000 in full settlement of a \$300,000 receivable from a customer that was already in financial difficulty at year-end, with payments past due since September, Year 1. The auditor expects to date its report March 6, Year 2. How should Panda treat the bond issuance and the receivable settlement in its Year 1 financial statements, respectively?

- Adjust; adjust
  > The bonds were issued in January, Year 2. Issuing debt after year-end is a condition that arose after the balance sheet date, so Panda does not record it in Year 1.
- Adjust; disclose only
  > This reverses the two. The bond issuance is new after year-end, while the settlement is evidence about a receivable that was already impaired at year-end.
- [o] Disclose only; adjust
  > The bond issuance arose after year-end, so Panda discloses it. The customer's difficulty existed at year-end, so the settlement is evidence that the receivable was impaired, and Panda adjusts for it.
- Disclose only; disclose only
  > The settlement happened in February, but the condition behind it, the customer's financial difficulty, existed at the balance sheet date. That makes it a recognized event.

Reading minutes of meetings held after year-end is one of the auditor's procedures to identify subsequent events, and each event it finds is sorted by whether the condition existed at the balance sheet date. The \$5,000,000 bond issuance is new in January, Year 2, so it is a nonrecognized event that Panda discloses. The customer's financial difficulty existed at December 31, Year 1, so accepting \$100,000 for a \$300,000 receivable is evidence of a year-end impairment of \$200,000, and Panda adjusts its Year 1 statements.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00829">

Honeycomb & Hollow LLP released its report on the Year 1 financial statements of Ursa Security, a nonissuer, in March, Year 2. In August, the firm finds that the engagement team never sent a letter of inquiry to Ursa's legal counsel, and no other procedure covered litigation. Because Ursa's bank relies on the report, the firm sends the inquiry now. Counsel's response describes a lawsuit filed against Ursa in November, Year 1, that will probably result in a material loss, which Ursa neither accrued nor disclosed. What should the firm do next?

- [o] Discuss it with management and decide whether revision is needed
  > The omitted procedure has revealed a fact that existed at the report date and would have changed the report, so the firm follows the steps for subsequently discovered facts, starting with management.
- Assess whether other procedures made up for the omitted inquiry
  > That assessment is the first step for an omitted procedure, and the firm has already moved past it: it performed the inquiry, and the inquiry found a problem.
- Notify the bank at once that it should stop relying on the report
  > Acting to prevent reliance comes only after management fails to revise the statements or inform users. The firm first discusses the matter with management.
- Dual date the report for the lawsuit and send it to the bank again
  > How to date a new report is a question for later, once management has revised the statements and the firm has audited the revision. The firm has not yet discussed the lawsuit with management.

When an omitted procedure is performed after the report release date and reveals facts that existed at the report date and would have affected the report, the auditor follows the requirements for subsequently discovered facts. The lawsuit was filed before year-end, and the probable loss was neither accrued nor disclosed, so the firm discusses the matter with management and those charged with governance, determines whether the statements need revision, and asks how management intends to address it. If management revises the statements, the firm audits the revision and issues a new report; if management does nothing, the firm takes steps to prevent reliance on the report.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00830">

Honeycomb & Hollow LLP dated its report on the Year 1 financial statements of Polar Inc. March 5, Year 2. Polar then filed a registration statement under the Securities Act of 1933 that includes those audited statements and its unaudited statements for the first quarter of Year 2. The registration statement is expected to become effective on June 1. Which procedure should the auditor perform at or near the effective date?

- Audit the first-quarter interim statements in the prospectus
  > Reading the latest interim statements is a subsequent events procedure, but the auditor is not required to audit them.
- Send new confirmations of year-end receivable balances
  > Confirmations test year-end balances, which the audit already covered. They are not designed to find events after the report date.
- Audit Polar's transactions from March 5 through the effective date
  > The auditor extends its subsequent events procedures to the effective date. That is a search for events that affect the audited statements, not an audit of the later period.
- [o] Read the entire prospectus and pertinent parts of the filing
  > For a Securities Act registration statement, the auditor reads the entire prospectus and other pertinent portions of the registration statement, along with its other subsequent events procedures.

A registration statement speaks as of its effective date, so the auditor extends its subsequent events procedures from the March 5 report date to June 1, or as close to it as is reasonable and practicable. Besides the usual procedures (inquiring of management, reading minutes, and reading the latest interim statements), it reads the entire prospectus and other pertinent portions of the registration statement and obtains written representations from officers responsible for financial and accounting matters. It does not audit the later period or retest year-end balances.

</MultipleChoice>
