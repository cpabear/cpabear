---
uid: aud-subsequent-events
description: "Subsequent events in an audit: the two types, required procedures, the report date, and dual dating. Free AUD chapter with practice questions."
---

# Subsequent Events

<Picture name="weigh-dates" />

The balance sheet captures one moment, but the auditor's report is usually dated weeks or months later, and business does not stop in between. A customer goes bankrupt, a lawsuit settles, a warehouse burns down. Some of these events tell us more about conditions that already existed at year-end; others are new. The first kind changes the numbers, the second kind may need to be disclosed, and the auditor has to look for both. This chapter explains the two types of subsequent events, the procedures the auditor performs to find them, how the report date limits the auditor's responsibility, what happens when the auditor learns of a fact after the report date, when to dual date the report, and how a registration statement extends the search.

Both AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers govern subsequent events and subsequently discovered facts, and their core concepts are the same.

---

## Two Types of Subsequent Events {/* #two-types-of-subsequent-events */}

**Subsequent events** are events that occur between the date of the financial statements and the date of the auditor's report. The accounting rules (FASB ASC 855) sort them by one question: **did the condition exist at the balance sheet date?**

<Picture name="closed-office" />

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

**Example:** Bear Co. has a \$2 million receivable at December 31, Year 1, from a customer that had been paying late for months. On January 20, Year 2, before the auditor's report is dated, the customer files for bankruptcy. The bankruptcy confirms that the receivable was impaired at year-end, so Bear Co. adjusts its allowance in the December 31 statements.

**Example:** On February 5, Year 2, a fire destroys Polar Inc.'s main warehouse. The warehouse was intact at December 31, so the Year 1 statements are not adjusted. Polar Inc. discloses the fire and an estimate of its financial effect.

```drawing
id: FIG-AUD-00316
# Bear's problem was there on December 31, and Polar's was not
text: A timeline from December of Year 1 to February of Year 2, under U.S. GAAP. The trouble of Bear Co.'s customer runs across December 31 to its bankruptcy on January 20, so Bear adjusts. Polar Inc.'s fire begins a new condition on February 5, so Polar discloses it.
slide: aud/12.1/test/2
timeline -20..60 pad=0 down=88
- year gray -20..0 Year 1
- year gray 0..60 Year 2
- -0.1 w=300 December 31 ;; Balance sheet date
- 20 w=300 January 20 ;; Bankruptcy
- 36 w=300 February 5 ;; Fire
- span green -20..20 Bear's customer pays late: __adjust__
- span gray 36..60 Polar's loss: __disclose__
```

<RealExample logos="starbucks" title="An arbitrator's order after year-end">

<Picture name="hot-coffee" />

A recognized event can take away a year's profit. Starbucks' fiscal 2013 ended on September 29, 2013, and on October 30 it [announced](https://www.sec.gov/Archives/edgar/data/829224/000082922413000039/sbux-9292013xexhibit991.htm) net earnings of about \$1.7 billion. On November 12, an arbitrator ordered it to pay Kraft, in a dispute over packaged coffee that had begun in 2010. The annual report was not out yet, and the dispute was already there at year-end, so Starbucks put the whole charge, about \$2.8 billion before tax, in fiscal 2013. Its [Form 10-K](https://www.sec.gov/Archives/edgar/data/829224/000082922413000044/sbux-9292013x10k.htm) of November 18 shows net earnings of \$8.3 million. Nothing had to be restated, because the first numbers were only in a press release.

</RealExample>

Under U.S. GAAP, the period over which management evaluates subsequent events depends on whether the entity is an SEC filer. **SEC filers** evaluate subsequent events through the date the financial statements are **issued** (widely distributed for general use and reliance in a form and format that complies with GAAP) and are not required to disclose that date in the notes. **Entities that are not SEC filers** evaluate subsequent events through the date the financial statements are **available to be issued** (complete in GAAP form and format, with all approvals required for issuance obtained). Because readers cannot otherwise tell how far a nonissuer's evaluation went, a non-SEC filer must disclose in the notes both the date through which subsequent events were evaluated and whether that date is the date the statements were **issued** or **available to be issued**, even if no subsequent events occurred. Meanwhile, the auditor's responsibility to actively search for subsequent events runs through the date of the auditor's report.

```drawing
id: FIG-AUD-00317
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

```drawing
id: FIG-AUD-00527
# Only one of the four was already true on December 31
text: A timeline. In Year 1, in December, one sale is recorded twice: adjust. In Year 2, a customer is injured in January, and a fire and a market decline follow in February: disclose, if material.
timeline -1..2 pad=0
- year gray -1..0 Year 1
- year gray 0..2 Year 2
- -0.5 w=300 December ;; One sale recorded twice
- 0.6 w=330 January ;; A customer is injured
- 1.5 w=420 February ;; Fire, and market decline
- span green -1..0 __Adjust__
- span gray 0..2 Disclose, if material
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00808">

At December 31, Year 1, Bear Co. accrued \$100,000 for a lawsuit over an October accident. Before its financial statements were issued, Bear settled the lawsuit for \$160,000 on February 10, Year 2, and a fire on February 20 destroyed uninsured inventory that cost \$80,000. What liability for the lawsuit should Bear report at December 31, Year 1?

- \$60,000
  > This is the increase in the accrual that Bear records, not the liability. The adjusted balance is the full settlement amount.
- \$100,000
  > This keeps the year-end estimate. The accident happened before year-end, so the settlement is better evidence about a condition that existed at the balance sheet date, and the accrual is adjusted to it.
- [o] \$160,000
  > The lawsuit arose from an accident before year-end, so the February settlement is a recognized subsequent event and the liability is adjusted to the settlement amount.
- \$240,000
  > This adds the fire loss. The fire arose after year-end, so it is a nonrecognized event that Bear discloses if material, and it is a loss of inventory, not a liability.

The test is whether the condition existed at the balance sheet date. The accident that caused the lawsuit occurred in October, Year 1, so the February settlement gives better evidence of the year-end liability: Bear increases the accrual by \$160,000 - \$100,000 = \$60,000 and reports a liability of \$160,000. The February fire is a condition that arose after year-end, so Bear does not adjust for it and discloses it if material.

```drawing
id: FIG-AUD-00528
# The accident came before year-end, and the fire after
text: A timeline. The accident happens in October, Year 1, and the claim from it is settled for $160,000 on February 10, Year 2. The fire on February 20, Year 2, is a new event, to disclose.
timeline -3..2.2 pad=0
- year gray -3..0 Year 1
- year gray 0..2.2 Year 2
- -2.5 w=300 October ;; Accident
- 1.35 w=300 February 10 ;; Settled for __$160,000__
- 1.7 ^ w=300 February 20 ;; Fire: disclose
- span green -2.5..1.35 The same claim, from accident to settlement
```

</MultipleChoice>

### Prices and Rates That Change After Year-End {/* #prices-and-rates-that-change-after-year-end */}

<Picture name="share-drop" />

Some balances are measured at a price or rate on the balance sheet date. Investments in equity securities are reported at their fair value on that date, receivables and payables in a foreign currency at that date's exchange rate, and deferred taxes at the tax rates enacted by that date. When the price or rate moves after year-end, the move is a new condition, not better evidence about the old one, so it is a nonrecognized event. A market decline in February does not reduce the December 31 fair values, a later exchange rate does not change the year-end measurement, and a tax rate enacted in February is reflected in the year that includes the enactment date, not in the year just ended. Each is disclosed if material.

Inventory works differently, because its year-end measurement is an estimate. Most inventory is carried at the lower of cost and net realizable value, and a sale after year-end at a price below cost can show what the goods were really worth on December 31. If the low price reflects a condition that existed at year-end, such as obsolescence or damage, the sale is a recognized event and the inventory is written down. If the price fell because of something new, such as a competitor's product launched in February, the event is nonrecognized.

<Picture name="old-heaters" />

**Example:** At December 31, Year 1, Bear Co. holds equity securities with a fair value of \$500,000 and obsolete inventory that cost \$80,000. In January, the securities fall to \$420,000 in a broad market decline, and the inventory sells for \$50,000, net of selling costs. Bear reports the securities at \$500,000, disclosing the decline if it is material, and writes the inventory down to \$50,000.

<MultipleChoice id="MCQ-AUD-00809">

At December 31, Year 1, Bear Co. held equity securities that cost \$350,000, with a fair value of \$400,000, and obsolete, discontinued models that cost \$90,000. In January, before its statements were issued, a broad market decline cut the securities' value to \$300,000, and the models sold for \$70,000, net of selling costs. What total should Bear report for both at December 31, Year 1?

- \$370,000
  > This uses the January fair value of \$300,000. The market decline arose after year-end, so it is a nonrecognized event: the securities stay at their December 31 fair value, and the decline is disclosed if material.
- \$420,000
  > This reports the securities at their \$350,000 cost. Equity securities are measured at their fair value on the balance sheet date, which was \$400,000.
- [o] \$470,000
  > The securities stay at their year-end fair value of \$400,000, and the inventory is written down to the \$70,000 net realizable value that the January sale confirmed.
- \$490,000
  > This keeps the inventory at its \$90,000 cost. The models were obsolete at year-end, so their sale below cost is evidence about their year-end value and is a recognized event.

The test for each event is whether the condition existed at the balance sheet date. The January market decline is a new condition, so it does not change the December 31 fair value of \$400,000. The obsolescence of the discontinued models existed at year-end, so their sale for \$70,000 shows that their net realizable value was below their \$90,000 cost, and Bear writes them down. \$400,000 + \$70,000 = \$470,000.

```drawing
id: FIG-AUD-00529
# The market fell in January, but the models were already old
text: A table. Securities, At December 31: $400,000; In January: $300,000: new decline; Reported: $400,000. Models, At December 31: Cost $90,000; In January: $70,000: old problem; Reported: 70,000. Total, Reported: $470,000.
table | At December 31 | In January | Reported
- Securities | $400,000 | $300,000: new decline | $400,000
- Models | Cost $90,000 | $70,000: old problem | 70,000
- (total) Total | | | __$470,000__
[phone]
table | In January | Reported
- Securities, $400,000 | New decline | $400,000
- Models, cost $90,000 | Old problem | 70,000
- (total) Total | | __$470,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00810">

Polar Inc. has a \$4,000,000 taxable temporary difference at December 31, Year 1, that will reverse in Year 3 and Year 4. On February 10, Year 2, before its statements are issued, a new law raises the tax rate for those years from 21% to 25%, a material change. What Year 1 liability should Polar report, and how should its notes treat the law, respectively?

- [o] \$840,000; disclosed
  > The liability is measured at the 21% rate enacted at year-end (\$4,000,000 × 21%). A rate change enacted after year-end is a nonrecognized event, which Polar discloses because its effect is material.
- \$840,000; not disclosed
  > The measurement is right, but a material nonrecognized event must be disclosed so that the statements are not misleading.
- \$1,000,000; disclosed
  > This applies the new 25% rate. The effect of a change in tax law is recognized in the period that includes the enactment date, which is Year 2.
- \$1,000,000; not disclosed
  > This treats the new law as a recognized event. The law was enacted after the balance sheet date, so the Year 1 liability stays at the rate enacted at year-end.

Deferred taxes are measured at the tax rates enacted by the balance sheet date, and the effect of a change in tax law is recognized in the period that includes the date the law is enacted. The February law is therefore a nonrecognized subsequent event for Year 1: the liability stays at \$4,000,000 × 21% = \$840,000, and because the \$160,000 effect of the new rate is material, Polar discloses the new law.

```drawing
id: FIG-AUD-00530
# The new rate came too late for the Year 1 liability
text: A bar. $4,000,000 at the new 25%: $1,000,000: $840,000 (at 21%: the liability) and $160,000 (in the notes).
stack max=1000000 $4,000,000 at the new 25%: $1,000,000
- green 840000 __$840,000__ ;; At 21%: the liability
- (hatch) 160000 $160,000 ;; In the notes
```

</MultipleChoice>

### Disclosing Nonrecognized Events {/* #disclosing-nonrecognized-events */}

For a nonrecognized event, disclosure is the only treatment, so the note has to tell readers enough. When an event is material enough that leaving it out would make the financial statements misleading, ASC 855 requires the entity to disclose the nature of the event and an estimate of its financial effect, or a statement that such an estimate cannot be made. Occasionally an event is so significant that the entity also presents pro forma financial data, giving effect to the event as if it had occurred on the balance sheet date.

<RealExample logos="las-vegas-sands" title="Casinos that closed after year-end">

<Picture name="closed-casino" />

Las Vegas Sands' annual report for 2019 had both parts. On February 4, 2020, the government of Macao, where the company runs casinos, announced that casinos there would close from the next day because of the coronavirus. The company filed its Form 10-K on February 7. Its 2019 numbers did not change. A [note](https://www.sec.gov/Archives/edgar/data/1300514/000130051420000011/R10.htm) described the closing and said that the effect "will be material, but cannot be reasonably estimated at this time."

</RealExample>

The auditor checks that the disclosure is there and complete. A note that describes the event but gives neither an estimate nor a statement that no estimate can be made is incomplete. If management will not include a required disclosure, the financial statements are misstated by the omission, and the auditor responds as it would to any uncorrected misstatement: a qualified opinion if the effect is material but not pervasive, or an adverse opinion if it is pervasive. An emphasis-of-matter paragraph is no substitute, because it can only draw attention to a matter that is already disclosed.

**Example:** On February 12, Year 2, a flood closes Grizzly Industries' main plant for an unknown period, and its insurer has not yet said how much it will pay. Grizzly does not adjust its Year 1 statements. Its subsequent events note describes the flood and states that its financial effect cannot yet be estimated, and the auditor's opinion is unmodified.

<MultipleChoice id="MCQ-AUD-00811">

On February 9, Year 2, before Polar Inc.'s Year 1 statements are issued, a fire destroys its largest distribution center. Polar cannot estimate the loss, which is material, until its insurer decides on coverage. Which of the following should the statements include about the fire?

- An accrued loss for management's best guess of the damage
  > The distribution center was intact at year-end, so the fire is a nonrecognized event. The Year 1 statements are not adjusted for a condition that arose after the balance sheet date.
- [o] A note on the fire, saying its effect cannot yet be estimated
  > A material nonrecognized event is disclosed with its nature and an estimate of its financial effect, or a statement that an estimate cannot be made. Polar can give that statement now.
- Nothing until the insurer decides and the loss can be estimated
  > Disclosure cannot wait for an estimate. When none can be made, the note says so, and the statements go out with that disclosure.
- An emphasis-of-matter paragraph in the auditor's report instead
  > An emphasis-of-matter paragraph can only draw attention to a matter already disclosed in the statements. It cannot take the place of a disclosure the framework requires.

The fire arose after year-end, so it is a nonrecognized subsequent event: Polar does not adjust its Year 1 statements, but because the loss is material, it must disclose the event. The note describes the nature of the event and gives an estimate of its financial effect or, as here, states that an estimate cannot be made. Polar's Year 1 net income is unaffected, because nothing is recorded for the fire.

```drawing
id: FIG-AUD-00531
# No estimate yet is something a note can say
text: Questions in order. Did the condition exist at year-end? If yes: Adjust the statements. Is the event material? If no: No note needed. Can its effect be estimated? If yes: Give the estimate in the note. At the end: Say that there is none yet.
fork
- Did the condition exist at year-end? | Yes > Adjust the statements
- Is the event material? | No > No note needed
- Can its effect be estimated? | Yes > Give the estimate in the note
- (end) Say that there is none yet
```

</MultipleChoice>

---

## Procedures to Identify Subsequent Events {/* #procedures-to-identify-subsequent-events */}

<Picture name="minutes-table" />

The auditor performs procedures designed to identify subsequent events that require adjustment or disclosure, covering the period from the date of the financial statements through the date of the auditor's report, or as close to it as practicable. Under AICPA auditing standards (GAAS) and PCAOB standards, these procedures include:

- obtaining an understanding of the procedures management has established to identify subsequent events;
- **inquiring of management** and, when appropriate, those charged with governance about whether any subsequent events have occurred;
- **reading the minutes** of meetings of the owners, management, and those charged with governance held after the balance sheet date, and asking about matters discussed at meetings for which minutes are not yet available; and
- **reading the entity's latest interim financial statements**, if any.

Two other procedures are timed to support the same period. The auditor's inquiry of the entity's **legal counsel** about litigation, claims, and assessments should be dated close to the report date, and management's **written representations** are dated as of the report date and include a representation that all subsequent events requiring adjustment or disclosure have been reflected.

<Picture name="review-talk" />

Inquiries of management typically cover whether there have been:

- new commitments, borrowings, or guarantees;
- sales or acquisitions of assets, or plans to make them;
- issuances of stock or debt, or agreements to merge or liquidate;
- assets destroyed or appropriated, for example by fire, flood, or government action;
- developments in contingencies or in significant estimates;
- unusual accounting adjustments made or contemplated; and
- events that call into question the accounting policies used or the entity's ability to continue as a going concern.

**Example:** While performing subsequent events procedures for Kodiak Partners, the auditor reads the January and February board minutes. They show that the board approved the acquisition of a competitor on January 15, Year 2. The acquisition is a nonrecognized subsequent event, so the auditor confirms that it is disclosed in the December 31, Year 1, financial statements.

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

```drawing
id: FIG-AUD-00532
# Only one procedure looks past December 31
text: A timeline. December 31. March 8: Report date. A period: Confirmations, cutoff, margins. A period: Asking about new adjustments.
timeline -3..2.25 pad=40
- 0 w=300 December 31
- 2.25 w=300 March 8 ;; Report date
- span gray -3..0 Confirmations, cutoff, margins
- span green 0..2.25 Asking about new adjustments
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00813">

The auditor of Polar Inc. expects to date its report on the Year 1 financial statements March 8, Year 2. Outside legal counsel's January 25 response to Polar's letter of inquiry describes two pending lawsuits. What should the auditor do about counsel's response?

- [o] Obtain an updated response from counsel dated close to March 8
  > The inquiry of legal counsel supports the subsequent events period, so the response should be dated close to the report date. A January 25 letter leaves six weeks of developments uncovered.
- Rely on the January 25 letter, since it covers the year-end balances
  > The letter speaks only through January 25. The search for subsequent events, including developments in the two lawsuits, runs to the report date.
- Ask counsel to make its response effective as of December 31, Year 1
  > A year-end response would miss developments after the balance sheet date, such as a settlement, which may be recognized subsequent events.
- Use management's representation on litigation in place of an update
  > Written representations support other evidence but do not replace it. Counsel's response is a separate piece of evidence that the auditor needs to be current.

Two procedures outside the core subsequent events list are timed to cover the same period: the inquiry of the entity's legal counsel about litigation, claims, and assessments should be dated close to the report date, and management's written representations are dated as of the report date. Counsel's January 25 response leaves a gap before March 8, so the auditor obtains an update dated close to March 8.

```drawing
id: FIG-AUD-00533
# Counsel's letter stops six weeks short of the report
text: A timeline. December 31. January 25: Counsel's response. March 8: Report date. A period: Covered. A period: Nothing from counsel.
timeline 0..67 pad=60
- 0 w=300 December 31
- 25 w=300 January 25 ;; Counsel's response
- 67 w=300 March 8 ;; Report date
- span green 0..25 Covered
- span gray 25..67 __=yellow Nothing from counsel__
```

</MultipleChoice>

---

## The Report Date Ends the Search {/* #the-report-date-ends-the-search */}

<Picture name="report" />

The auditor's report is dated **no earlier than** the date on which the auditor has obtained sufficient appropriate evidence to support the opinion, including evidence that the complete financial statements (with notes) have been prepared and that management has taken responsibility for them. That date matters because it marks the end of the auditor's responsibility to search for subsequent events. After the report date, the auditor has **no obligation to perform any audit procedures** on the financial statements. The auditor responds only to facts that come to the auditor's attention.

Those facts, known as **subsequently discovered facts**, are facts that become known to the auditor after the report date and that, had they been known at that date, might have caused the auditor to revise the report. How the auditor responds depends on whether the report has been released.

```drawing
id: FIG-AUD-00318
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

The auditor finished its fieldwork on February 26, Year 2. On March 4, Panda Industries' management took responsibility for the complete financial statements, and the auditor finished its work on the notes. The auditor released its report on March 8, and Panda issued the statements on March 15. What is the earliest date for the auditor's report?

- February 26, Year 2
  > Fieldwork was finished, but the complete financial statements, with notes, had not been prepared and management had not taken responsibility for them. The report cannot be dated before then.
- [o] March 4, Year 2
  > This is the first date on which the auditor had sufficient appropriate evidence, including evidence that the complete statements had been prepared and that management had taken responsibility for them.
- March 8, Year 2
  > This is the report release date, when the auditor gave permission to use the report. The report date depends on when the evidence was obtained, not when the report was released.
- March 15, Year 2
  > This is the date Panda issued its statements. The auditor's report date is not tied to issuance, and dating it this late would extend the search for subsequent events for no reason.

The auditor's report is dated no earlier than the date on which the auditor has obtained sufficient appropriate evidence to support the opinion, including evidence that the complete financial statements, with notes, have been prepared and that management has taken responsibility for them. Both conditions were met on March 4, Year 2. That date also ends the auditor's responsibility to search for subsequent events.

```drawing
id: FIG-AUD-00534
# Finished fieldwork is not yet finished evidence
text: A timeline. February 26: Fieldwork ends. March 4: Notes finished, statements accepted. March 8: Release. March 15: Issued. A period: Notes still open. A period: The report may have any of these dates.
timeline 0..17 pad=60
- 0 w=300 February 26 ;; Fieldwork ends
- 6 w=420 __March 4__ ;; Notes finished, statements accepted
- 10 w=240 March 8 ;; Release
- 17 w=300 March 15 ;; Issued
- span gray 0..6 Notes still open
- span green 6..17 The report may have any of these dates
```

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

```drawing
id: FIG-AUD-00535
# Old facts count after release, and new events do not
text: A timeline. December 31: Inventory too high. March 5: Report date. March 12: Release. April: Fire, lost customer, tariff. A period: Already true: respond. A period: New: no duty to act.
timeline 0..4 pad=40
- 0 w=300 December 31 ;; Inventory too high
- 2.15 w=260 March 5 ;; Report date
- 2.4 ^ w=260 March 12 ;; Release
- 3.4 w=400 April ;; Fire, lost customer, tariff
- span green 0..2.15 Already true: __respond__
- span gray 2.4..4 New: no duty to act
```

</MultipleChoice>

### Before the Report Is Released {/* #before-the-report-is-released */}

At this stage, the fact may be about year-end, or it may be a new event that the statements now have to disclose (the example under [Dual Dating](#dual-dating) is one). If such a fact comes to light after the report date but **before the report release date** (the date the auditor gives the entity permission to use the report), the auditor:

1. discusses the matter with management and, when appropriate, those charged with governance;
2. determines whether the financial statements need revision; and
3. if they do, asks how management intends to address the matter.

If management revises the financial statements, the auditor performs the necessary procedures on the revision and either dates the report as of a later date or dual dates it (both are explained below). If management does not make a revision the auditor believes is necessary, the auditor modifies the opinion before releasing the report.

<MultipleChoice id="MCQ-AUD-00816">

After dating but before releasing its report on Grizzly Industries, the auditor learns that a customer whose large balance was past due at year-end is bankrupt. The uncollectible amount is material but not pervasive, and management refuses to increase its allowance. What should the auditor do?

- Release the report as dated, because the auditor learned of the fact after the report date
  > The report date ends the search for new information, but a fact that comes to light before release, and that would have changed the report, must be dealt with before the report goes out.
- Dual date the report for the bankruptcy and release it with an unmodified opinion
  > Dual dating applies when management revises the statements for the new matter. Here management refuses, so the statements remain misstated.
- Release the report and then notify known users that they should not rely on it
  > Acting to prevent reliance is the response when management refuses to act after the report has been released. Before release, the auditor can still fix the report itself.
- [o] Modify the opinion before releasing the report
  > The customer's weakness existed at year-end, so the allowance is understated. If management will not revise the statements before release, the auditor modifies the opinion and then releases the report.

A fact that becomes known after the report date but before the report release date is handled before the report goes out. The auditor discusses it with management, decides whether the statements need revision, and, if management revises them, audits the revision and redates or dual dates the report. If management refuses a revision the auditor believes is necessary, the auditor modifies the opinion, here a qualified opinion because the misstatement is material but not pervasive. Notifying users to prevent reliance is reserved for refusals after the report has been released.

```drawing
id: FIG-AUD-00536
# Before release, the auditor can still change the opinion
text: Questions in order. Do the statements need a correction? If no: Release the report as dated. Does management refuse to make it? If no: Audit it, then change the date. Is the report still unreleased? If no: Act to prevent reliance on it. At the end: Modify the opinion, then release.
fork
- Do the statements need a correction? | No > Release the report as dated
- Does management refuse to make it? | No > Audit it, then change the date
- Is the report still unreleased? | No > Act to prevent reliance on it
- (end) Modify the opinion, then release
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00817">

After dating its report on Kodiak Partners March 4, Year 2, the auditor learns that a large receivable from a customer already in financial difficulty at year-end is uncollectible. Kodiak increases its allowance and revises the financial statements. What should the auditor do before releasing the report?

- [o] Audit the revision and dual date the report or date it later
  > When management revises the statements before release, the auditor performs the necessary procedures on the revision and either dual dates the report for it or dates the whole report as of a later date.
- Release the report as dated, because the search ended on March 4
  > The report date ends the search for new information, but the statements have changed since then. The auditor must cover the revision before the report goes out.
- Modify the opinion, because the statements were misstated on March 4
  > A modified opinion is the response when management refuses a necessary revision. Kodiak has revised the statements, so they are no longer misstated.
- Add an emphasis-of-matter paragraph that refers to the earlier report
  > Such a paragraph is for readers who may already have the original statements or report. Neither has been released, so there is no earlier report to explain.

When a fact comes to light after the report date but before release, the auditor discusses it with management, determines whether the statements need revision, and asks how management intends to address it. Kodiak's customer was already in difficulty at year-end, so the allowance needed revision, and management made it. The auditor then performs procedures on the revision and either dual dates the report, limiting its added responsibility to the revised matter, or dates the entire report later and extends its subsequent events procedures to that date.

```drawing
id: FIG-AUD-00537
# Two ways to date the report after the revision
text: A table. March 4, Two dates: Stays for the rest; One later date: No longer used. Later date, Two dates: Only the revised matter; One later date: The whole report. Search goes on?, Two dates: No; One later date: Yes, for every event.
table | Two dates | One later date
- March 4 | Stays for the rest | No longer used
- Later date | Only the revised matter | The whole report
- Search goes on? | No | Yes, for every event
```

</MultipleChoice>

### After the Report Is Released {/* #after-the-report-is-released */}

If the auditor learns of such a fact **after the report has been released**, the steps begin the same way: discuss the matter with management and those charged with governance, determine whether the financial statements need revision, and if so ask how management intends to address it.

<Picture name="aud/12.2/two-reports" />

If management **revises** the financial statements, the auditor performs the necessary procedures on the revision and issues a new report on the revised statements. When the revision corrects a material misstatement, the new report includes an **emphasis-of-matter paragraph** that says the statements have been restated to correct it and refers to the note that explains the correction. If the new opinion differs from the earlier one, an emphasis-of-matter or other-matter paragraph also gives the date of the earlier report, the type of opinion it expressed, the main reasons for the change, and the fact that the opinions differ. The auditor also assesses whether management's steps are timely and appropriate to inform anyone who received the original statements.

If management **does not take the necessary steps** (it neither revises the statements nor informs the people relying on them), the auditor notifies management and those charged with governance that the auditor will seek to prevent future reliance on the report. If they still do not act, the auditor takes appropriate action to prevent reliance, which may include notifying regulators and other known users, usually after consulting legal counsel.

**Example:** After Honey Entertainment's audited statements have been issued, the auditor learns that a large receivable was fictitious: a former employee fabricated it, and it never existed. Because the fact existed at the report date and would have changed the report, the auditor discusses it with management, which agrees to restate. The auditor audits the restatement, issues a new report on the revised statements, and confirms that management notifies the bank and other users who received the original statements.

<RealExample logos="norfolk-southern" title="A derailment on the day the report came out">

<Picture name="freight-train" />

A new event has a different result. On February 3, 2023, at 2:24 p.m., the SEC [received](https://www.sec.gov/Archives/edgar/data/702165/000070216523000010/0000702165-23-000010-index.html) Norfolk Southern's annual report for 2022, with its auditor's report in it. At about 8:54 that evening, one of the railroad's trains [derailed](https://www.ntsb.gov/investigations/AccidentReports/Reports/RIR2405%20CORRECTED.pdf) in East Palestine, Ohio. The derailment did not exist at the report date, so, as we read the rule, the auditor had no duty to do anything about the 2022 report. The company's [first charge](https://www.sec.gov/Archives/edgar/data/702165/000155278123000242/e23230_ex99-1.htm) for it, \$387 million, went into the first quarter of 2023, and the 2022 numbers did not change.

```drawing
id: FIG-AUD-00319
# After release, a fact has to pass two tests
text: Two questions in order. Did the fact exist at the report date? If not, there is no duty to act. Might it have changed the report? If not, there is no duty to act. After two yes answers, the auditor has to act.
slide: aud/12.2/after
stairs
- Did it exist at // the report date? | No > No duty to act
- Might it have // changed the report? | No > No duty to act
- (end) The auditor // has to act
```

</RealExample>

:::warning

Do not confuse this situation with ordinary subsequent events. After the report date, the auditor has no duty to search for new information. The duty to act arises only when something **comes to the auditor's attention**: before the report is released, any fact that might have changed it, and after release, only a fact that existed at the report date.

:::

<MultipleChoice id="MCQ-AUD-00818">

The auditor of Panda Industries learns, after releasing its report, that a \$900,000 year-end receivable was fictitious, which would have changed the report. Management refuses to revise the financial statements or to inform the bank and other users. What should the auditor do next?

- Take no further action, because its responsibility ended on the date of its report
  > The report date ends the auditor's duty to search for new information, not its duty to act. A fact that existed at the report date and has come to the auditor's attention must be dealt with.
- Extend its subsequent events procedures from the report date to the current date
  > After the report date, the auditor has no obligation to perform procedures on the financial statements. The problem is already known; what remains is how to respond to management's refusal.
- Reissue its report with a qualified opinion and send it to known users
  > Modifying the opinion is the response when management refuses to revise before the report is released. After release, the auditor responds to a refusal by acting to prevent reliance on the report it already issued.
- [o] Tell management and the board that it will act to prevent reliance on its report
  > When management will neither revise the statements nor inform users, the auditor notifies management and those charged with governance that it will seek to prevent future reliance on its report.

For a fact discovered after the report is released, the auditor first discusses it with management and those charged with governance and determines whether the financial statements need revision. If management revises them, the auditor audits the revision and issues a new report that refers to the revision. If management will neither revise the statements nor inform the people relying on them, the auditor notifies management and those charged with governance (here, Panda's board) that it will seek to prevent future reliance on its report. If they still do not act, the auditor takes appropriate action, which may include notifying regulators and known users, usually after consulting legal counsel.

```drawing
id: FIG-AUD-00538
# A refusal leads to a warning before the auditor acts
text: Questions in order. Would the fact have changed the report? If no: No revision needed. Does management act on it? If yes: Audit the revision, issue a new report. At the end: Warn management and the board. If they still do nothing, the auditor acts to prevent reliance.
fork
- Would the fact have changed the report? | No > No revision needed
- Does management act on it? | Yes > Audit the revision, issue a new report
- (end) Warn management and the board
small If they still do nothing, the auditor acts to prevent reliance.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00819">

After releasing its report on Bear Co., the auditor learns that year-end inventory included \$700,000 of goods held on consignment, which would have changed the report. Bear revises the statements and will notify users, and the auditor audits the revision. What should the auditor's new report include?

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

### Omitted Procedures and Engagement Deficiencies After Report Release {/* #omitted-procedures-discovered-after-the-report-release-date */}

A subsequently discovered fact is new information about the financial statements. Sometimes the problem is in the auditor's own work instead: a post-issuance inspection or peer review reveals that necessary audit work was missed or did not meet professional standards, even though nothing yet suggests that the financial statements are misstated. How the auditor responds depends on whether the engagement is a nonissuer audit under AICPA auditing standards (GAAS) or an issuer audit under PCAOB standards.

<Picture name="one-missed" />

For **nonissuers**, AICPA auditing standards (GAAS) focus on **omitted procedures** discovered after the report release date. The auditor has no duty to look back over released engagements for omissions; these steps apply once the auditor learns of one. First, the auditor assesses how important the omitted procedure is to its **present ability to support** the opinion it expressed. Other procedures may make up for the omission: if the team did not confirm receivables but traced cash received after year-end to the same accounts, the opinion may still be supported, and nothing more is needed. If the omission impairs the auditor's present ability to support the opinion, and the auditor believes people are relying, or likely to rely, on the report, it **promptly performs the omitted procedure or alternative procedures**. If that work reveals facts that existed at the report date and would have affected the report, the auditor follows the requirements for subsequently discovered facts described above. If the auditor cannot perform the procedures, it consults legal counsel about its responsibilities to the client, regulators, and the people relying on the report.

<Picture name="post-issuance-deficiency" />

For **issuers**, **PCAOB AS 2901**, *Responding to Engagement Deficiencies After Issuance of the Auditor's Report* (effective December 15, 2026), replaces the narrower omitted-procedures model with a broader framework covering **engagement deficiencies** discovered after the audit report is issued. An engagement deficiency goes beyond a skipped procedure: it includes omitted procedures, insufficient appropriate audit evidence, or any other failure to comply with PCAOB standards on the engagement. When a firm identifies an engagement deficiency after issuing its report, it must take prompt remedial action to assess whether the auditor's opinion is still supported, perform additional audit procedures as needed to address the deficiency, and document both its evaluation and its remedial actions. If the opinion cannot be supported or the additional work reveals that the financial statements were materially misstated, the auditor follows the post-issuance fact-discovery steps: notifying management, the audit committee, and the SEC as appropriate, and taking action to prevent further reliance on the report.

| Feature | Nonissuers (AICPA auditing standards / GAAS) | Issuers (PCAOB AS 2901, effective Dec. 15, 2026) |
|---|---|---|
| **Scope** | Omitted procedures considered necessary at the time of the audit | Broader **engagement deficiencies**: omitted procedures, insufficient appropriate audit evidence, or failure to follow PCAOB standards |
| **Initial response** | Assess whether other procedures compensate and whether the opinion is still supported | Take prompt remedial action to assess whether the opinion is still supported |
| **Required follow-up** | If support is impaired and users are relying (or likely to rely) on the report, promptly perform the omitted or alternative procedures | Perform additional audit procedures as needed and document the evaluation and remediation |
| **If the opinion is unsupported** | Follow post-issuance fact-discovery steps (or consult legal counsel if procedures cannot be performed) | Follow post-issuance fact-discovery steps: notify management, the audit committee, and the SEC as appropriate, and prevent further reliance |

```drawing
id: FIG-AUD-00320
# For a nonissuer, does the auditor have to go back?
text: Two questions in order for a nonissuer audit under AICPA auditing standards (GAAS). Does the omission weaken the support for the opinion? If not, other work covers it, and nothing more is needed. Is anyone relying on the report, or likely to? If not, the auditor does not have to go back. After two yes answers, the auditor promptly performs the procedure or an alternative.
slide: aud/12.2/skipped/2
fork
- Does the omission weaken the support for the opinion? | No > Other work covers it
- Is anyone relying on the report, or likely to? | No > No need to go back
- (end) Do it now, or an alternative
```

**Example:** A year after releasing its report on Ursa Security's statements (a nonissuer), the auditor's internal inspection finds that the team never tested the valuation of a material investment, and no other procedure covered it. Ursa's lender still relies on the report, so the auditor promptly obtains evidence about the investment's year-end value.

<MultipleChoice id="MCQ-AUD-00820">

After releasing its report on Kodiak Partners, on which a bank relies, an audit firm finds that it never sent the planned accounts receivable confirmations. The team had traced cash received after year-end to every large account with no exceptions. What should the firm do?

- [o] Assess whether the other tests still support the opinion
  > The first step for an omitted procedure is to assess its importance to the firm's present ability to support the opinion. Here the tests of cash received after year-end may make up for the missing confirmations.
- Send the confirmations now and dual date the report
  > Dual dating applies when statements are revised, and nothing here calls for a revision. And the firm performs an omitted procedure only if the omission impairs its present ability to support the opinion.
- Tell the bank not to rely on the report until confirmations are done
  > Acting to prevent reliance is a response to a subsequently discovered fact that management will not address. An omitted procedure, with no sign of misstatement, does not call for it.
- Take no action, since an auditor need not review released work
  > The auditor has no duty to search for omissions, but once it learns of one, it must assess what the omission means for its opinion.

When an auditor concludes after the report release date that a procedure considered necessary at the time of the audit was omitted, it assesses the importance of the omission to its present ability to support the opinion it expressed. The results of other procedures may compensate: tracing cash received after year-end to every large account is strong evidence that the receivables existed. If the firm concludes that the opinion is still supported, nothing more is required. Only if the omission impairs that support, and people such as Kodiak's bank rely on the report, does the firm promptly perform the omitted procedure or alternative procedures.

```drawing
id: FIG-AUD-00539
# First ask what the other tests already show
text: Questions in order. Is the opinion weaker without the procedure? (Every large account was traced to cash). If no: Nothing more is required. Does anyone rely on the report? If no: No need to go back. At the end: Do it now, or an alternative.
fork
- Is the opinion weaker without the procedure? ;; Every large account was traced to cash | No > __Nothing more is required__
- Does anyone rely on the report? | No > No need to go back
- (end) Do it now, or an alternative
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00821">

After releasing its report on Panda Industries, a nonissuer, an audit firm finds that it performed no procedures on the quantities of Panda's material inventory and can no longer support its opinion. Lenders rely on the report. Nothing suggests that inventory is misstated. What should the firm do?

- Withdraw the report and tell Panda's lenders not to rely on it
  > Preventing reliance is the response to a subsequently discovered fact that management will not address. Here no misstatement has been found; the firm needs evidence first.
- Test the inventory quantities in the Year 2 audit instead
  > Waiting for the next audit leaves the lenders relying on an opinion the firm cannot support. When people rely on the report, the firm acts promptly.
- Consult legal counsel before taking any other step
  > Consulting counsel is the step for when the firm cannot perform the omitted procedure or alternative procedures. Nothing suggests that it cannot test the inventory now.
- [o] Promptly perform the omitted or alternative procedures
  > When an omission impairs the auditor's present ability to support its opinion and people rely on the report, the auditor promptly performs the omitted procedure or alternative procedures.

AICPA auditing standards (GAAS) apply when the auditor of a nonissuer learns after the report release date that a necessary procedure was omitted. Because the firm concludes that it can no longer support its opinion, and Panda's lenders rely on the report, it promptly performs the omitted procedure or alternative procedures, such as counting the current inventory and testing the transactions between year-end and the count date. If that work shows that inventory was misstated at the report date, the firm follows the requirements for subsequently discovered facts. If it cannot do the work, it consults legal counsel.

```drawing
id: FIG-AUD-00540
# Quantities can still be tested, after the fact
text: A timeline. Year-end. Report released. Now: Count the inventory. A period: Test the transactions back to year-end.
timeline 0..10 pad=60
- 0 w=300 Year-end
- 5 w=300 Report released
- 10 w=300 Now ;; Count the inventory
- span green 0..10 Test the transactions back to year-end
```

</MultipleChoice>

---

## Dual Dating {/* #dual-dating */}

<Picture name="new-page" />

Suppose a subsequent event comes to the auditor's attention after the report date but before the report is released, and management revises the financial statements to reflect it. Under both AICPA auditing standards (GAAS) and PCAOB standards, the auditor has two choices for dating the report. The same two choices apply to the new report when statements are revised after the original report was released.

**Dual dating.** The report keeps its original date for everything except the revised matter, which receives a later date. For example: "March 5, Year 2, except for Note 15, as to which the date is March 22, Year 2." The auditor's procedures after the original date are limited to the revised matter, and so is the auditor's responsibility.

**A single later date.** The auditor redates the entire report as of the later date. This extends the auditor's responsibility for all subsequent events through the new date, so the auditor must extend the subsequent events procedures to that date.

| Approach | Report date | Auditor's responsibility after the original date |
|---|---|---|
| **Dual dating** | Original date, plus a later date for the specific matter | Limited to the specific matter |
| **Single later date** | Later date for the entire report | All subsequent events through the later date |

**Example:** Grizzly Industries' report was originally dated March 5, Year 2. On March 22, before the report is released, the auditor learns that a major lawsuit was filed on March 18 over an accident at one of Grizzly's plants on March 12. The condition arose after year-end, so Grizzly adds a disclosure in Note 15 rather than adjusting the statements. The auditor dual dates the report: "March 5, Year 2, except for Note 15, as to which the date is March 22, Year 2." The auditor's responsibility for other events still ends on March 5.

```drawing
id: FIG-AUD-00321
# How far the auditor's work reaches after March 5
text: A timeline of March, Year 2. The report date is March 5, the accident is March 12, the lawsuit is filed on March 18, and the auditor learns of it on March 22. With two dates, the auditor covers everything up to March 5 and only Note 15 up to March 22. With one later date, it covers everything up to March 22.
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

<RealExample logos="wk-kellogg" title="One report with two dates">

<Picture name="cereal" />

WK Kellogg, the cereal company, shows dual dating after the release. Its auditor's report on the 2024 statements was dated February 25, 2025. That summer, the company found that it had counted some manufacturing expenses twice, so cost of goods sold was \$11 million too high. On July 31, it told investors that the statements ["should no longer be relied upon"](https://www.sec.gov/Archives/edgar/data/1959348/000119312525170500/d14409d8k.htm). On August 7, it filed [restated statements](https://www.sec.gov/Archives/edgar/data/1959348/000162828025038568/klg-20241228.htm), with net income of \$81 million rather than \$72 million. The new report kept the date of February 25, 2025, except for the restatement and a related matter, "as to which the date is August 7, 2025."

</RealExample>

:::tip[Exam Tip]

Dual dating is usually preferred because it limits the auditor's added work and responsibility to one matter. Choosing a single later date is allowed, but it means extending all subsequent events procedures to the new date.

:::

<MultipleChoice id="MCQ-AUD-00822">

The auditor's report on Bear Co., released March 24, is dated "March 5, Year 2, except for Note 14, as to which the date is March 19, Year 2." Note 14 discloses a March 16 flood. After March 5, for which subsequent events is the auditor responsible?

- None, because the original report date ends the auditor's responsibility
  > The later date in a dual-dated report extends the auditor's responsibility for the matter it covers. The auditor performed procedures on Note 14 through March 19 and is responsible for that disclosure.
- [o] Only the flood described in Note 14, through March 19
  > Dual dating limits the added responsibility to the revised matter and the later date attached to it. For every other event, the auditor's responsibility still ends on March 5.
- All subsequent events through March 19
  > That is the effect of redating the whole report March 19. A single later date would require extending all subsequent events procedures to that date.
- All subsequent events through the date the report is released
  > The release date, March 24, does not extend the auditor's responsibility. Responsibility runs to the report date or dates, not to the date the report is delivered.

When the auditor learns of an event after the report date but before release and management revises the statements, the report can be dated in two ways. Dual dating keeps the original date for the report as a whole and gives the later date only to the note about the new matter, so the auditor's responsibility after March 5 covers only the flood, through March 19. Redating the entire report March 19 would extend responsibility for all subsequent events through that date. The flood is a nonrecognized subsequent event, so Bear discloses it rather than adjusting its year-end amounts.

```drawing
id: FIG-AUD-00541
# After March 5, the auditor answers for one note
text: A timeline. March 5: Report date. March 16: Flood. March 19: Note 14. March 24: Release. A period: All events. A period: The flood alone.
timeline -5..19 pad=40
- 0 w=300 March 5 ;; Report date
- 11 ^ w=300 March 16 ;; Flood
- 14 w=300 March 19 ;; Note 14
- 19 w=260 March 24 ;; Release
- span green -5..0 All events
- span green 0..14 __The flood alone__
```

</MultipleChoice>

### Updating Evidence for the Later Date {/* #updating-evidence-for-the-later-date */}

The date on a report tells readers how far the auditor's work reaches, so each way of dating a revised report needs evidence that reaches as far as its date. With **dual dating**, the auditor's work after the original date is limited to the revised matter. It performs the procedures needed on the revision and the note that describes it, and it repeats none of its other procedures, because the rest of the report still speaks as of the original date. What it asks management for depends on the client. For an issuer, the auditor considers whether to obtain a further written representation about that matter. For a nonissuer, it requests written representations as of the second date about two things: whether anything management represented earlier has to change, and whether any other event has occurred that the statements should reflect.

<Picture name="telescope" />

With a **single later date**, the whole report speaks as of the new date, so the evidence must reach that date too. The auditor extends its subsequent events procedures (inquiry of management, reading minutes and the latest interim statements) to the new date and requests written representations from management **as of the new report date**, since written representations are dated as of the date of the auditor's report. Because the response from the entity's legal counsel should be dated close to the report date, the auditor usually obtains an update from counsel as well.

**Example:** The report on Polar Inc., an issuer, was dated March 5, Year 2. On March 18, before the report was released, Polar completed a stock issuance and added Note 12 to disclose it. If the auditor dual dates the report "March 5, Year 2, except for Note 12, as to which the date is March 20, Year 2," its added work covers only the issuance, perhaps with a representation from management about Note 12. If it instead dates the whole report March 20, it extends its subsequent events procedures to March 20 and obtains written representations from management dated March 20.

<MultipleChoice id="MCQ-AUD-00823">

The auditor dated its report on Grizzly Industries March 5, Year 2, the date of management's representation letter. Before its release, Grizzly issued bonds on March 19 and disclosed them in Note 16, and the auditor redated the entire report March 22. Which written representations should the auditor obtain?

- A new letter dated March 19, the date the bonds were issued
  > Representations are dated as of the auditor's report date, not the date of the event. A March 19 letter would leave a gap before the March 22 report date.
- [o] A new letter dated March 22 that covers every representation
  > A single later date makes the whole report speak as of March 22, so the auditor requests written representations from management as of that date.
- A representation dated March 22 about the bonds alone
  > Limiting the added work to the revised matter belongs to dual dating. Redating the whole report needs updated representations on everything.
- No new representations, since management signed the letter on March 5
  > The March 5 letter does not reach the new report date. Representations must be dated as of the date of the auditor's report.

When the auditor redates the entire report instead of dual dating it, its responsibility for all subsequent events runs to the new date, March 22. It extends its subsequent events procedures to that date and requests written representations from management as of March 22, the new report date. Had the auditor dual dated the report instead, its procedures after March 5 would be limited to the bond issuance. The bond issuance is a nonrecognized subsequent event, so Grizzly discloses it rather than adjusting its year-end amounts.

```drawing
id: FIG-AUD-00542
# One new date moves everything to March 22
text: A timeline. March 5: First letter. March 19: Bonds. March 22: New date, new letter. A period: All events, and every representation.
timeline -5..18 pad=40
- 0 w=300 March 5 ;; First letter
- 14 ^ w=300 March 19 ;; Bonds
- 17 w=300 __March 22__ ;; New date, new letter
- span green -5..17 All events, and every representation
```

</MultipleChoice>

### Two Events, and What Each Date Covers {/* #two-events-and-what-each-date-covers */}

The choice between two dates and one is easiest to see when two things happen after the original date and the auditor hears about only one of them.

<Picture name="theater-deal" />

**Example.** Honey Entertainment, an issuer, runs movie theaters. The auditor's report on its Year 1 statements is dated March 4, Year 2, and is due to be released on March 21. On March 9, Honey signs an agreement to buy four theaters from a rival for \$9 million, and tells the auditor. The auditor had stopped looking for new events on March 4, but it cannot ignore one that it knows about. The purchase did not exist at year-end, so no amount in the statements changes. It is large enough, though, that readers would be misled without it, so Honey describes it in a new Note 14, which is finished on March 17. (If Honey had refused to add the note, the auditor would have modified its opinion.)

On March 13, a storm tears the roof off Honey's largest theater. Nobody mentions it to the auditor. Whether the auditor's work should have found the storm depends on the date that goes on the report:

- **With two dates,** "March 4, Year 2, except for Note 14, as to which the date is March 17, Year 2," the auditor's added work is about the purchase. It reads the signed agreement, agrees the price and the terms in the note to it, reads the minutes of the board meeting that approved the purchase, and may ask management for a written representation about it. The search for everything else ended on March 4, so the storm is outside the auditor's responsibility.
- **With one date,** March 17, the report says that the auditor looked for events of every kind up to that day. So it asks management again what has happened since year-end, reads the latest minutes and interim statements, asks Honey's lawyer for an update, and gets a new representation letter dated March 17. A simple question to management would probably have brought up the storm. An auditor that changed the date without asking would have claimed work that it did not do.

| | Two dates | One later date |
|---|---|---|
| **The purchase in Note 14** | Covered to March 17 | Covered to March 17 |
| **The storm on March 13** | Not covered | Covered |
| **The added work** | Note 14 alone | The whole search again |
| **Written representations** | About Note 14, if any | A new letter, dated March 17 |

```drawing
id: FIG-AUD-00322
# With two dates, the storm is outside the search
text: A timeline of March, Year 2. The report date is March 4, the deal is signed on March 9, the storm hits on March 13, and Note 14 is finished on March 17. With two dates, the auditor covers everything up to March 4 and only Note 14 up to March 17. With one later date, it covers everything up to March 17, the storm included.
slide: aud/12.9/choices/2
timeline -8..17 pad=0 down=88
- 0 w=300 March 4 ;; Report date
- 5 w=230 March 9 ;; Deal
- 9 w=230 March 13 ;; Storm
- 13 w=250 March 17 ;; Note 14
- span green -8..0 Two dates: all events
- span green 0..13 Two dates: Note 14 only
- span gray row=2 -8..13 One later date: all events
```

<Picture name="storm-theater" />

The dates decide what the auditor has to look for, not what it may ignore. If the auditor hears about the storm before the report is released, it has to act on it under either date, just as it did on the purchase.

For a nonissuer, two dates come with one more step. AICPA auditing standards (GAAS) require the auditor to request written representations as of the second date, and not only about the note: management says whether anything it represented earlier has to change, and whether any other event has happened that belongs in the statements. For issuers, PCAOB standards only direct the auditor to consider whether to ask for more. If Honey were a nonissuer, an honest answer would have brought up the storm, even with two dates.

<MultipleChoice id="MCQ-AUD-02047">

The auditor of Kodiak Partners, a nonissuer, dual dates its report: March 3, Year 2, except for Note 10, on a new loan, as to which the date is March 16, Year 2. What should the auditor ask management to represent in writing as of March 16?

- Nothing more, because the March 3 letter supports the whole report
  > The March 3 letter supports the first date. For a nonissuer, the second date calls for written representations of its own.
- Only that Note 10 describes the new loan completely and fairly
  > For a nonissuer, the representations as of the second date go beyond the note. Management also has to say whether its earlier representations still hold and whether anything else has happened.
- Everything again that it represented in its letter of March 3
  > A complete new letter fits a report whose single date moves to March 16. With two dates, the rest of the report still speaks as of March 3.
- [o] Whether earlier representations changed or other events occurred
  > For a nonissuer, the auditor requests representations as of the second date about whether any earlier representation has to change and whether any other event belongs in the statements.

With two dates, the auditor's procedures after March 3 are limited to the loan and Note 10. But for a nonissuer, AICPA auditing standards (GAAS) add one step: the auditor requests written representations as of the second date about whether any earlier representation has to change, and whether any other event has occurred that calls for an adjustment or a disclosure. For an issuer, PCAOB standards have the auditor only consider whether to obtain more representations. A complete new letter goes with a single later date for the whole report.

```drawing
id: FIG-AUD-00543
# Two dates call for an update, not a whole new letter
text: A table. Work after March 3, Two dates: Note 10; One later date: Every event. Written representations, Two dates: Any changes since; One later date: Everything again.
table | Two dates | One later date
- Work after March 3 | Note 10 | Every event
- Written representations | __Any changes since__ | Everything again
[phone]
table Report with | New representations
- Two dates | __Any changes since March 3__
- One later date | Everything again
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02048">

Before releasing its report on Bear Co., dated March 2, Year 2, the auditor plans to dual date it for a new note on a loan. It then hears that a March 11 flood destroyed Bear's main plant. Which of the following should the auditor do about the flood?

- [o] Discuss it with management and decide whether it needs a note
  > The auditor did not have to search for the flood, but it has heard of it before the release. The flood arose after year-end, so the question is whether Bear must disclose it.
- Have Bear write down the plant in its December 31, Year 1, statements
  > The plant was intact at year-end. The flood is a condition that arose afterward, so Bear discloses it if material and does not adjust.
- Nothing, because dual dating limits its responsibility to the loan
  > Dual dating limits what the auditor has to look for. It does not let the auditor ignore an event that it knows about before the report is released.
- Redate the whole report, because only one matter can have a later date
  > A report can carry a later date for more than one matter. A single later date for the whole report is allowed, but the flood does not require it.

After the report date, the auditor has no duty to search for new events, but it must act on a fact that comes to its attention before the report is released and might have changed the report. So it discusses the flood with management and decides whether the statements need revision. Because the condition arose after December 31, the answer is a disclosure at most, not an adjustment. If Bear adds a note, the auditor can give it a later date of its own, beside the one for the loan. If Bear refuses a disclosure that is needed, the auditor modifies its opinion.

```drawing
id: FIG-AUD-00544
# The flood can have a note and a date of its own
text: Questions in order. Might it have changed the report? If no: Nothing to add. Did the condition arise after year-end? If no: Adjust the statements. Does Bear add a note on it? If no: Modify the opinion. At the end: Give the note a date of its own.
fork
- Might it have changed the report? | No > Nothing to add
- Did the condition arise after year-end? | No > Adjust the statements
- Does Bear add a note on it? | No > Modify the opinion
- (end) Give the note a date of its own
```

</MultipleChoice>

### A New Date on a Report Already Issued {/* #a-new-date-on-a-report-already-issued */}

Statements that are already out are sometimes issued again with something changed. The report that goes with them gets a new date in one of the same two ways. The change may correct an error, as it did for WK Kellogg above, but it need not: a new event, or a new use for the statements, can call for new notes when nothing was wrong with the old ones.

<RealExample logos="norwegian-cruise-line" title="Three reports on the same 2019 numbers">

<Picture name="docked-ship" />

The auditor of Norwegian Cruise Line signed its report on the 2019 statements on February 27, 2020. Within weeks, COVID-19 had stopped the company's ships. [In May](https://www.sec.gov/Archives/edgar/data/1513761/000110465920056537/nclh-20200416xex991.htm), Norwegian issued the 2019 statements again with new notes: it had no voyages, debts were coming due, and there was substantial doubt about its ability to continue as a going concern. The report now carried two dates: February 27, "except with respect to our opinion on the consolidated financial statements insofar as it relates to the matters that raise substantial doubt" and the note about later events, "as to which the date is May 5, 2020." By July, the company had raised \$3.95 billion in debt and equity, before costs, and [issued the 2019 statements a third time](https://www.sec.gov/Archives/edgar/data/1513761/000155837020008069/nclh-20200708xex991.htm). The second date became July 8, 2020, for the matters "which have removed the substantial doubt." Each time, the company said that no other changes had been made to the statements. The date of February 27 still told readers when the search for everything else had ended.

| The report on the 2019 statements | Date for everything else | Date for the doubt |
|---|---|---|
| The first | February 27, 2020 | None |
| In May | February 27, 2020 | May 5, 2020 |
| In July | February 27, 2020 | July 8, 2020 |

</RealExample>

<RealExample logos="airbnb" title="Two later dates, and no bad news">

<Picture name="split-share" />

A report can carry more than two dates. Airbnb's auditor dated its report on the 2019 statements March 3, 2020, while the company was still private. To sell shares to the public, Airbnb had to add information that a private company does not have to give, such as its loss per share and its segments, and the report got a second date, August 19, for those additions. In October, Airbnb split its stock two for one. A split after year-end changes the share counts of the past years that the statements show, so the report got a third date: "except for the effects of the stock split discussed in Note 2 to the consolidated financial statements, as to which the date is [October 26, 2020](https://www.sec.gov/Archives/edgar/data/1559720/000119312520306257/d81668dex231.htm)." Each later date covers its own matter and nothing more.

```drawing
id: FIG-AUD-00323
# Airbnb's report had three dates
text: A timeline of 2020. The report on Airbnb's 2019 statements was dated March 3 for the audit, August 19 for the loss per share, segments, and other additions, and October 26 for the stock split.
slide: aud/12.9/three/2
timeline 0..12 pad=0
- year gray 0..12 2020
- 2 w=330 March 3 ;; The audit
- 7.6 w=400 August 19 ;; Loss per share // and segments
- 9.8 ^ w=400 October 26 ;; The stock split
```

</RealExample>

<MultipleChoice id="MCQ-AUD-02049">

Panda Industries, an issuer, issues its Year 1 statements again, and its auditor's report is now dated "February 20, Year 2, except for Note 15, as to which the date is June 5, Year 2." Note 15 describes an April fire. Which of the following do the two dates tell readers?

- That the auditor did no work on Note 15, which is unaudited
  > The later date says the reverse: the auditor finished its work on Note 15 on June 5. With an unaudited note, the report would keep its original date alone.
- That the original statements were misstated and had to be corrected
  > Statements can be issued again because of a new event. The fire arose after the original report date, so leaving it out in February was no error.
- [o] That the auditor's work after February 20 was limited to Note 15
  > The later date belongs to Note 15 alone. For everything else, the auditor's search for events ended on February 20.
- That the auditor searched for events of every kind through June 5
  > That is what a single date of June 5 would say. With two dates, only the work on Note 15 reaches June 5.

When statements that are already out are issued again with something changed, the report gets a new date in one of the same two ways as before its release. With two dates, the original date still marks the end of the search for everything but the changed matter. A later date does not mean that anything was wrong: the change may correct an error, but it may also add a note about a new event, as here. The April fire arose after year-end, so Note 15 discloses it and no year-end amount changes.

```drawing
id: FIG-AUD-00545
# The second date reaches one note and nothing else
text: A timeline of Year 2. The whole report is dated February 20. The fire comes in April, and the second date, June 5, is for Note 15 only.
timeline 0..5.6 pad=0
- year gray 0..5.6 Year 2
- 1.67 w=300 February 20 ;; First date
- 3.5 w=300 April ;; Fire
- 5.17 w=250 June 5 ;; Second date
- span green 0..1.67 The whole report
- span gray 1.67..5.17 Note 15 only
```

</MultipleChoice>

### Reissuing a Report With Its Original Date {/* #reissuing-a-report-with-its-original-date */}

Sometimes nothing in the statements changes at all. The client asks for another copy of the report for a bank, or puts the audited statements into a longer document. Under PCAOB standards, the auditor may **reissue** the report with its **original date**. Using that date tells readers that the auditor has not examined or reviewed anything that happened after it, so the auditor has no responsibility to ask about later events before it hands the report over. (Two cases have rules of their own: a report used in a registration statement, covered in the next section, and a report that a [predecessor auditor](./comparative-statements-and-consistency.md#a-predecessor-audited-the-prior-period) reissues.) For a nonissuer, the result is the same. AICPA auditing standards (GAAS) do not even call another copy a reissuance, and the auditor has no duty to ask about later events before it provides one.

It is different when the auditor has learned of an event since the original date. Then the statements should be adjusted or a disclosure added, and the revised report is dated in one of the two ways above. (An adjustment is rare by then. Under PCAOB standards, a later event does not change the amounts in statements that have been issued unless they need the correction of an error or another prior period adjustment.) For an event that needs disclosure only, both PCAOB standards and GAAS allow one more way: the company may describe it in a separate note labeled as unaudited, with a heading such as "Event (Unaudited) Subsequent to the Date of the Independent Auditor's Report." The auditor has done no work on that note, so the report keeps its original date.

| What the auditor knows | What happens to the statements | Date of the reissued report |
|---|---|---|
| Of no later event | Nothing changes | Original date |
| Of an event that calls for an adjustment | Adjusted, with a note | Two dates, or one later date |
| Of an event that calls for disclosure only | A note that the auditor audits | Two dates, or one later date |
| Of the same kind of event | A note marked "unaudited" | Original date |

<Picture name="another-copy" />

**Example.** The auditor of Polar Inc., an issuer, dated its report March 5, Year 2. In June, Polar asks for a copy to give to a lender. The auditor knows of nothing that has happened since, so it reissues the report, still dated March 5, and does no new work. If it dated the copy in June, it would be saying that it had searched for subsequent events for three more months.

```drawing
id: FIG-AUD-00324
# The copy tells the lender when the search ended
text: A timeline of Year 2. The search for events ran up to the report date, March 5. Nothing between then and June, when the lender gets its copy, was looked at, so the copy is still dated March 5.
slide: aud/12.9/copy/2
timeline -5..17 pad=0
- 0 w=260 March 5 ;; Report date
- 13 w=260 June ;; The copy
- span green -5..0 The search
- span gray 0..13 Nothing here was looked at
```

<MultipleChoice id="MCQ-AUD-02050">

In July, Year 2, Grizzly Industries, an issuer, asks its auditor for another copy of its report, dated March 8, to give to a lender. The Year 1 statements have not changed, and the auditor knows of no event since March 8. Which of the following should the auditor do?

- Ask management about events since March 8 before providing the report
  > When nothing has changed and the auditor knows of no later event, it has no duty to ask about events before it reissues the report with its original date.
- [o] Provide the report with its March 8 date and no new procedures
  > The original date tells the lender that the auditor has looked at nothing that happened after March 8, so no new work is needed to support it.
- Dual date the report, with the later date for the copy to the lender
  > A second date belongs to a matter that was revised in the statements. Nothing in Grizzly's statements was revised.
- Date the copy in July, when it gives the report to Grizzly
  > A July date would say that the auditor searched for subsequent events through July, which it did not do.

Under PCAOB standards, an auditor may reissue its report on unchanged statements with the original date. That date tells readers that the auditor has not examined or reviewed anything after it, so the auditor has no responsibility to ask about later events first. The result would differ if the auditor had learned of an event that calls for an adjustment or a disclosure, or if the report were going into a registration statement under the Securities Act of 1933.

```drawing
id: FIG-AUD-00546
# When a copy of the report needs more work
text: A table. Nothing: same statements, no known event: Gives the March 8 report. It knows of an event to adjust or disclose: Looks into the event first. The report goes into a Securities Act filing: Searches to the effective date.
table What is different | What the auditor does
- Nothing: same statements, no known event | __Gives the March 8 report__
- It knows of an event to adjust or disclose | Looks into the event first
- The report goes into a Securities Act filing | Searches to the effective date
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02051">

In June, Year 2, Polar Inc., an issuer, issues its Year 1 statements again with a new note, labeled unaudited, on its May sale of a division. The sale needs disclosure only. The auditor's original report was dated March 5. How should the reissued report be dated?

- [o] March 5, the original date
  > The auditor did no work on a note labeled unaudited, so its work still ends on March 5, and the report keeps that date.
- March 5, except for the note, dated in June
  > A second date fits a note that the auditor audited. It would claim work on this note that the auditor did not do.
- In May, on the date of the sale
  > A report date shows how far the auditor's work reached. It never comes from the date of an event.
- In June, when the statements are issued again
  > A June date for the whole report would say that the auditor searched for events of every kind up to then.

When the auditor learns of an event after the original date that calls for disclosure only, there are two ways to disclose it. The auditor can audit the note and give the report a later date, for the note alone or for the whole report. Or the company can put the event in a separate note labeled as unaudited, and then the report keeps its original date, because the auditor's work has not gone any further. The second way is open only for an event that needs no adjustment of the statements.

```drawing
id: FIG-AUD-00547
# Who stands behind the note decides the date
text: A table. Audited: A later date, for the note or for all. Labeled unaudited: March 5 stays.
table The note on the sale | Date of the report
- Audited | A later date, for the note or for all
- Labeled unaudited | __March 5 stays__
```

</MultipleChoice>

---

## Registration Statements Under the Securities Act of 1933 {/* #registration-statements-under-the-securities-act-of-1933 */}

There is one important exception to the rule that the search ends on the report date. When audited financial statements are included in a **registration statement** filed under the Securities Act of 1933, such as a Form S-1 for an initial public offering, the registration statement speaks as of its **effective date**, which can be weeks or months after the report date. The auditor can be liable for misleading statements as of that date unless it made a "reasonable investigation," so the auditor **extends its subsequent events procedures to the effective date**, or as close to it as is reasonable and practicable. This work is sometimes called an S-1 review.

<Picture name="shareholders" />

Both PCAOB standards (for issuers) and AICPA auditing standards (for nonissuers whose statements appear in a 1933 Act filing) set out the required procedures. At or near the effective date, the auditor performs the usual subsequent events procedures and also:

- reads the entire prospectus and other pertinent portions of the registration statement; and
- inquires of, and obtains written representations from, officers and other executives responsible for financial and accounting matters about whether any events have occurred, other than those already reflected or disclosed in the registration statement, that have a material effect on the audited statements or should be disclosed.

A **predecessor auditor** whose report on earlier years appears in the filing has a narrower duty. It reads the pertinent portions of the prospectus and registration statement and obtains a representation letter from the successor auditor stating whether the successor's audit revealed anything that might materially affect the earlier statements.

**Example:** Panda Industries' auditor dates its report on the December 31, Year 1, statements March 5, Year 2. Panda then files a registration statement for a stock offering, which becomes effective on May 20, Year 2. The auditor's subsequent events procedures now run to May 20: it reads the entire prospectus, reads the latest minutes and interim statements, and obtains written representations from Panda's CEO and CFO near the effective date. If these procedures reveal an event that requires adjustment or disclosure, the auditor responds as described earlier in this chapter.

```drawing
id: FIG-AUD-00325
# The stock offering takes Panda's auditor from March 5 to May 20
text: A timeline of Year 2. The usual search runs from December 31, Year 1, to the report date of March 5. Because the statements are in a registration statement under the 1933 Act, the search goes on to the effective date, May 20.
timeline 0..160 pad=0 down=88
- 0 w=400 December 31, Year 1 ;; Balance sheet date
- 64 w=400 March 5, Year 2 ;; Report date
- 140 w=400 May 20, Year 2 ;; Effective date
- span green 0..64 The usual search
- span gray 64..140 Added for the 1933 Act filing
```

<MultipleChoice id="MCQ-AUD-00824">

A registration statement of Panda Industries under the Securities Act includes its Year 1 financial statements, audited by a predecessor auditor, its Year 2 statements, audited by Honeycomb & Hollow LLP, and both reports. Before it becomes effective, what should the predecessor auditor do under PCAOB standards?

- Take no further action, because its responsibility ended at its report date
  > A Securities Act registration statement speaks as of its effective date, so a predecessor whose report is included has a duty to perform limited procedures before the filing becomes effective.
- [o] Read pertinent parts of the filing and obtain a letter from Honeycomb & Hollow
  > The predecessor reads the pertinent portions of the prospectus and registration statement and obtains a representation letter from the successor about whether its audit revealed anything that might materially affect the Year 1 statements.
- Perform the full set of subsequent events procedures through the effective date
  > Extending the full subsequent events procedures to the effective date is the duty of the auditor of the most recent statements, Honeycomb & Hollow, not the predecessor.
- Obtain written representations from Panda's officers as of the effective date
  > Representations from the officers near the effective date are part of the current auditor's procedures. The predecessor's representation letter comes from the successor auditor.

When audited statements appear in a Securities Act registration statement, the auditor of the latest statements extends its subsequent events procedures to the effective date: it reads the entire prospectus, performs the usual subsequent events procedures, and obtains written representations from officers. A predecessor auditor whose report on earlier years is included has a narrower duty. It reads the pertinent portions of the prospectus and registration statement and obtains a letter of representations from the successor auditor stating whether the successor's audit revealed any matters that might have a material effect on the statements the predecessor reported on.

```drawing
id: FIG-AUD-00548
# The predecessor has a shorter list
text: A table. Reads, Latest auditor: The entire prospectus; Predecessor: The pertinent parts. Usual procedures for events, Latest auditor: Yes; Predecessor: No. Representations from, Latest auditor: Panda's officers; Predecessor: Honeycomb & Hollow.
table | Latest auditor | Predecessor
- Reads | The entire prospectus | The pertinent parts
- Usual procedures for events | Yes | No
- Representations from | Panda's officers | __Honeycomb & Hollow__
[phone]
table | Latest | Predecessor
- Reads | All of it | Pertinent parts
- Usual procedures | Yes | No
- Letter from | The officers | __The new auditor__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00825">

Polar Inc.'s auditor dated its report March 5, Year 2. A registration statement that Polar filed under the Securities Act of 1933 on April 10 became effective on May 20, and the offering closed on June 3. Through what date should the auditor extend its subsequent events procedures?

- March 5, Year 2
  > The report date ends the search in an ordinary audit. A registration statement speaks as of its effective date, so the search must go further.
- April 10, Year 2
  > The filing date is not the date the registration statement speaks as of. Events between filing and effectiveness can still make it misleading.
- [o] May 20, Year 2
  > The registration statement speaks as of its effective date, so the auditor extends its subsequent events procedures to that date, or as close to it as is reasonable and practicable.
- June 3, Year 2
  > The closing of the offering comes after the effective date. The auditor's duty under the Securities Act is tied to the effective date.

Under the Securities Act of 1933, the auditor can be liable for misleading statements as of the registration statement's effective date unless it made a reasonable investigation. So the auditor extends its subsequent events procedures from the report date to the effective date, May 20, reading the entire prospectus and obtaining written representations from officers responsible for financial and accounting matters at or near that date.

```drawing
id: FIG-AUD-00549
# The effective date is the end, not the filing or the closing
text: A timeline. March 5: Report date. April 10: Filing. May 20: Effective. June 3: Closing. A period: Subsequent events procedures.
timeline 0..92 pad=60
- 0 w=300 March 5 ;; Report date
- 36 w=300 April 10 ;; Filing
- 76 w=250 __May 20__ ;; Effective
- 90 w=230 June 3 ;; Closing
- span green 0..76 Subsequent events procedures
```

</MultipleChoice>

### The Auditor's Consent {/* #the-auditors-consent */}

A company cannot put its auditor's report into a registration statement on its own. The Securities Act of 1933 requires the **written consent** of any accountant who is named as having audited statements used in it, and the company files that consent with the registration statement, usually as Exhibit 23. The same goes for a report that the filing only refers to, such as the one in the company's latest Form 10-K ("incorporated by reference"). Airbnb's consent, for example, identified the report by all three of its dates.

<Picture name="signs-report" />

Signing a consent is not a formality. An accountant who has consented to be named can be liable under Section 11 of the act if the audited statements in the filing are materially misleading on the effective date. So before consenting, the auditor completes the procedures described above. PCAOB standards also require the auditor to read the part of the prospectus that names its experts, to make sure that nothing there suggests it takes more responsibility than it means to. The statements are management's, not the auditor's.

If the auditor finds an event or a fact that calls for an adjustment or a disclosure and the company refuses to make it, the auditor considers **withholding its consent**, probably with advice from its lawyer. Without it, the company cannot use the report in the filing.

A review report on interim information is treated differently. Under SEC rules, it is not part of the registration statement for this purpose, so it needs no consent under the act, and the accountant does not have the same liability for it. When one is used, the accountant instead provides a letter that acknowledges it is aware of the use (Exhibit 15).

<MultipleChoice id="MCQ-AUD-02052">

Kodiak Corp. files a registration statement under the Securities Act of 1933 that includes its auditor's report on the Year 1 statements and the same firm's review report on first-quarter interim statements. What should the firm provide for the use of the audit report and the review report, respectively?

- A written consent; nothing
  > The first part is right, but the firm also provides a letter for its review report, which acknowledges that it is aware of the use.
- [o] A written consent; an awareness letter
  > The act requires the auditor's written consent to the use of its audit report. A review report on interim information needs no consent, so the firm acknowledges its use in a letter.
- A written consent; a written consent
  > Under SEC rules, a review report on interim information is not part of the registration statement for this purpose, so it needs no consent.
- An awareness letter; a written consent
  > This reverses the two. The audit report is the one that the act protects with a consent, and the one that brings liability under it.

The Securities Act of 1933 requires the written consent of an accountant who is named as having audited statements used in a registration statement, and the company files it with the registration statement. By consenting, the auditor accepts possible liability if the audited statements are materially misleading on the effective date. A review report on interim information is treated differently: it is not part of the registration statement for this purpose, so it needs no consent. The firm provides a letter that acknowledges it is aware of the use.

```drawing
id: FIG-AUD-00550
# An audited report needs consent, and a reviewed one does not
text: A table. Consent required by the Securities Act?, Audit report: Yes; Review report: No. The firm provides, Audit report: A written consent; Review report: An awareness letter.
table | Audit report | Review report
- Consent required by the Securities Act? | Yes | No
- (total) The firm provides | A written consent | __An awareness letter__
[phone]
table Report | Consent? | The firm gives
- Audit | Yes | A written consent
- Review | No | __Awareness letter__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02053">

Before Ursa Security's registration statement under the Securities Act of 1933 becomes effective, its auditor learns of a lawsuit, filed after the report date, that Ursa's audited statements must disclose. Ursa refuses to add the disclosure. Which of the following should the auditor consider?

- Consenting, because the lawsuit was filed after its report date
  > For a registration statement, the auditor's responsibility runs to the effective date, so an event after the report date still counts.
- Consenting, with an emphasis-of-matter paragraph on the lawsuit
  > An emphasis-of-matter paragraph can only point to something that the statements already disclose. It cannot take the place of a missing disclosure.
- Limiting its consent to the amounts in the financial statements
  > The opinion covers the statements as a whole, notes included. A consent cannot be cut down to leave out a disclosure that is missing.
- [o] Withholding its consent to the use of its report
  > The audited statements would be misleading without the disclosure. The company cannot use the report in the filing without the auditor's written consent, so the auditor considers refusing it.

A registration statement speaks as of its effective date, so the auditor's responsibility reaches a lawsuit filed after its report date. When an event calls for an adjustment or a disclosure and the company refuses to make it, the auditor considers withholding its consent, probably with advice from its lawyer. The Securities Act of 1933 requires that written consent before the report can be used, and an auditor that gives it can be liable if the audited statements are materially misleading on the effective date.

```drawing
id: FIG-AUD-00551
# Without the consent, the report cannot be used
text: Questions in order. Did it happen before the effective date? If no: Outside the auditor's work. Must the audited statements show it? If no: Consent as planned. Does Ursa refuse to add it? If no: Consent once it is added. At the end: Consider withholding consent.
fork
- Did it happen before the effective date? | No > Outside the auditor's work
- Must the audited statements show it? | No > Consent as planned
- Does Ursa refuse to add it? | No > Consent once it is added
- (end) Consider withholding consent
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Recognized (Type 1) events** | Condition existed at the balance sheet date: **adjust** |
| **Nonrecognized (Type 2) events** | Condition arose after the balance sheet date: **disclose** if material |
| **Evaluation period (U.S. GAAP)** | Through the **issued** date (SEC filers) or **available-to-be-issued** date (non-SEC filers, which must disclose the date and whether it is issued or available to be issued) |
| **Subsequent events procedures** | Inquiry of management, reading minutes and the latest interim statements, understanding management's procedures, plus legal letters and written representations dated near the report date |
| **Search period** | Balance sheet date through the date of the auditor's report |
| **After the report date** | No duty to search; respond to subsequently discovered facts that come to the auditor's attention |
| **After release, management cooperates** | Audit the revision and issue a new report, with an emphasis-of-matter paragraph if the revision corrects a material misstatement |
| **After release, management refuses** | Notify management and governance, then act to prevent reliance on the report |
| **Omitted procedures / engagement deficiencies after release** | Nonissuers (GAAS): assess omitted procedures and perform them if support is impaired and users rely; issuers (PCAOB standards): address broader engagement deficiencies promptly, document remediation, and act if the opinion cannot be supported |
| **Dual dating** | Extends responsibility only for the specific matter |
| **Single later date** | Extends responsibility for all matters through the later date |
| **Reissued report, nothing changed** | Keeps its original date, with no new work |
| **1933 Act registration statement** | Extend subsequent events procedures to the effective date; read the prospectus and obtain written representations from officers |
| **Auditor's consent** | Written, and filed with the registration statement; the auditor considers withholding it if a needed adjustment or disclosure is refused |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00826">

Kodiak Partners, which is not an SEC filer, approves its Year 1 financial statements on March 10, Year 2, when they are available to be issued, and will mail them to lenders on March 24. What must its notes disclose about subsequent events, whether or not any occurred?

- No date, because only SEC filers must disclose one
  > The rule runs the other way. An entity that is not an SEC filer must disclose the date through which it evaluated subsequent events; an SEC filer need not.
- The procedures its auditor used to find subsequent events
  > The auditor's procedures are part of the audit, not the entity's financial statements. The notes describe Kodiak's own evaluation.
- The date it will mail the statements to its lenders
  > A planned distribution date is not a required disclosure. The notes disclose how far Kodiak's evaluation of subsequent events reached.
- [o] The date through which it evaluated subsequent events
  > An entity that is not an SEC filer discloses the date through which it evaluated subsequent events and whether that is the date the statements were issued or available to be issued.

An entity evaluates subsequent events through the date its statements are issued (SEC filers) or available to be issued (other entities). Because readers of a nonissuer's statements cannot otherwise tell how far that evaluation went, an entity that is not an SEC filer must disclose the date through which it evaluated subsequent events, here March 10, Year 2, and whether that is the date the statements were issued or available to be issued. The disclosure is required even if no subsequent events occurred.

```drawing
id: FIG-AUD-00552
# The note tells lenders where the evaluation stopped
text: A timeline. December 31: Year-end. March 10: Available to be issued. March 24: Mailing. A period: Kodiak evaluates events. A period: Not covered.
timeline 0..83 pad=60
- 0 w=300 December 31 ;; Year-end
- 69 w=330 __March 10__ ;; Available to be issued
- 83 w=230 March 24 ;; Mailing
- span green 0..69 Kodiak evaluates events
- span gray 69..83 Not covered
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00827">

On February 3, Year 2, before the date of the auditor's report, Bear Co. acquires Polar Inc. Management refuses to disclose the acquisition in the Year 1 financial statements, an omission that is material but not pervasive. What opinion should the auditor express?

- Unmodified, because the acquisition occurred after year-end
  > The timing means Bear does not adjust its Year 1 amounts, but a material nonrecognized event must still be disclosed. Leaving it out misstates the statements.
- Unmodified, with an emphasis-of-matter paragraph on the acquisition
  > An emphasis-of-matter paragraph can only draw attention to a matter that is already disclosed. It cannot replace a disclosure that management left out.
- [o] Qualified, because a required disclosure is omitted
  > Omitting a required disclosure is a misstatement. Because its effect is material but not pervasive, the auditor expresses a qualified opinion.
- Adverse, because the year-end balances must be adjusted
  > A business combination completed after year-end is a nonrecognized event, so the year-end balances are not adjusted. And a misstatement that is not pervasive does not call for an adverse opinion.

The condition behind the acquisition arose after December 31, Year 1, so it is a nonrecognized subsequent event: Bear does not adjust its Year 1 statements, but it must disclose a material acquisition so that the statements are not misleading. When management refuses a required disclosure, the statements are misstated by the omission, and the auditor modifies the opinion as for any uncorrected misstatement. Because the effect is material but not pervasive, the opinion is qualified.

```drawing
id: FIG-AUD-00553
# The amounts are right, but the notes are not complete
text: A table. U.S. GAAP asks for, Year 1 amounts: No change; Notes: The acquisition. Bear's statements, Year 1 amounts: No change; Notes: Nothing. Result, Year 1 amounts: Correct; Notes: Misstated, so a qualified opinion.
table | Year 1 amounts | Notes
- U.S. GAAP asks for | No change | The acquisition
- Bear's statements | No change | __=yellow Nothing__
- (total) Result | Correct | Misstated, so a qualified opinion
[phone]
table | Amounts | Notes
- Required | No change | The acquisition
- Bear has | No change | __=yellow Nothing__
- (total) Result | Correct | Misstated
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00828">

In January, Year 2, Panda Industries issued \$5,000,000 of bonds. In February, before its December 31, Year 1, financial statements were issued, it accepted \$100,000 to settle a \$300,000 receivable from a customer already in financial difficulty at year-end. How should the statements treat these two material events, respectively?

- Adjust; adjust
  > The bonds were issued in January, Year 2. Issuing debt after year-end is a condition that arose after the balance sheet date, so Panda does not record it in Year 1.
- Adjust; disclose only
  > This reverses the two. The bond issuance is new after year-end, while the settlement is evidence about a receivable that was already impaired at year-end.
- [o] Disclose only; adjust
  > The bond issuance arose after year-end, so Panda discloses it. The customer's difficulty existed at year-end, so the settlement is evidence that the receivable was impaired, and Panda adjusts for it.
- Disclose only; disclose only
  > The settlement happened in February, but the condition behind it, the customer's financial difficulty, existed at the balance sheet date. That makes it a recognized event.

Each subsequent event is sorted by whether the condition existed at the balance sheet date. The \$5,000,000 bond issuance is new in January, Year 2, so it is a nonrecognized event that Panda discloses. The customer's financial difficulty existed at December 31, Year 1, so accepting \$100,000 for a \$300,000 receivable is evidence of a year-end impairment of \$200,000, and Panda adjusts its Year 1 statements.

```drawing
id: FIG-AUD-00554
# The customer was in trouble before year-end
text: A timeline across two years. The customer was already in financial difficulty in Year 1, so its February settlement, $100,000 for the $300,000 receivable, adjusts the Year 1 statements. The bonds issued in January, Year 2, are new debt, which is disclosed only.
timeline -2..2 pad=0
- year gray -2..0 Year 1
- year gray 0..2 Year 2
- 0.5 w=300 January ;; Bonds issued
- 1.5 w=420 February ;; $100,000 settles the $300,000
- span green -1.2..1.5 Financial difficulty: __adjust__
- span gray row=2 0.5..2 New debt: disclose
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00829">

After releasing its report on Ursa Security, on which a bank relies, an audit firm finds that it never sent an inquiry to Ursa's legal counsel. It sends one now, and counsel's reply describes a lawsuit, filed in November, Year 1, with a probable material loss that Ursa neither accrued nor disclosed. What should the firm do next?

- [o] Discuss it with management and decide whether revision is needed
  > The omitted procedure has revealed a fact that existed at the report date and would have changed the report, so the firm follows the steps for subsequently discovered facts, starting with management.
- Assess whether other procedures made up for the omitted inquiry
  > That assessment is the first step for an omitted procedure, and the firm has already moved past it: it performed the inquiry, and the inquiry found a problem.
- Notify the bank at once that it should stop relying on the report
  > Acting to prevent reliance comes only after management fails to revise the statements or inform users. The firm first discusses the matter with management.
- Dual date the report for the lawsuit and send it to the bank again
  > How to date a new report is a question for later, once management has revised the statements and the firm has audited the revision. The firm has not yet discussed the lawsuit with management.

When an omitted procedure is performed after the report release date and reveals facts that existed at the report date and would have affected the report, the auditor follows the requirements for subsequently discovered facts. The lawsuit was filed before year-end, and the probable loss was neither accrued nor disclosed, so the firm discusses the matter with management and those charged with governance, determines whether the statements need revision, and asks how management intends to address it. If management revises the statements, the firm audits the revision and issues a new report; if management does nothing, the firm takes steps to prevent reliance on the report.

```drawing
id: FIG-AUD-00555
# The late inquiry turns up an old fact
text: Questions in order. Did the late work reveal a fact? If no: Nothing to follow up. Did it exist at the report date? (Yes: filed in November, Year 1). If no: No duty to act. Might it have changed the report? If no: No duty to act. At the end: Discuss it with management.
fork
- Did the late work reveal a fact? | No > Nothing to follow up
- Did it exist at the report date? ;; Yes: filed in November, Year 1 | No > No duty to act
- Might it have changed the report? | No > No duty to act
- (end) Discuss it with management
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00830">

The auditor of Polar Inc. dated its report March 5, Year 2. Polar then filed a registration statement under the Securities Act of 1933 that includes its audited Year 1 statements and unaudited first-quarter statements. Which procedure should the auditor perform at or near the June 1 effective date?

- Audit the first-quarter interim statements in the prospectus
  > Reading the latest interim statements is a subsequent events procedure, but the auditor is not required to audit them.
- Send new confirmations of year-end receivable balances
  > Confirmations test year-end balances, which the audit already covered. They are not designed to find events after the report date.
- Audit Polar's transactions from March 5 through the effective date
  > The auditor extends its subsequent events procedures to the effective date. That is a search for events that affect the audited statements, not an audit of the later period.
- [o] Read the entire prospectus and pertinent parts of the filing
  > For a Securities Act registration statement, the auditor reads the entire prospectus and other pertinent portions of the registration statement, along with its other subsequent events procedures.

A registration statement speaks as of its effective date, so the auditor extends its subsequent events procedures from the March 5 report date to June 1, or as close to it as is reasonable and practicable. Besides the usual procedures (inquiring of management, reading minutes, and reading the latest interim statements), it reads the entire prospectus and other pertinent portions of the registration statement and obtains written representations from officers responsible for financial and accounting matters. It does not audit the later period or retest year-end balances.

```drawing
id: FIG-AUD-00556
# Up to June 1, read and ask, but do not audit again
text: A table. Read the entire prospectus: Yes. Ask management, read the minutes: Yes. Get representations from the officers: Yes. Audit the later months: No. Confirm year-end balances again: No.
table At or near the effective date | Needed?
- Read the entire prospectus | __Yes__
- Ask management, read the minutes | Yes
- Get representations from the officers | Yes
- Audit the later months | No
- Confirm year-end balances again | No
```

</MultipleChoice>
