---
uid: far-subsequent-events
description: "Subsequent events: recognized (Type I) and nonrecognized (Type II), the evaluation period, and disclosure. Free FAR chapter with practice questions."
---

# Subsequent Events

Financial statements describe the company at the balance sheet date, but they are not finished until weeks or months later. Things happen in that gap: a lawsuit settles, a customer goes bankrupt, a warehouse burns down. Some of these events tell us more about conditions that already existed at year-end, and some are entirely new. Accounting Standards Codification (ASC) 855 sorts them into two types. The first type changes the numbers in the statements; the second is at most disclosed. FAR asks you to identify a subsequent event, classify it, and compute any adjustment or disclosure. This chapter covers the evaluation period, the two types with examples, and what happens when statements are reissued.

```drawing
# Two questions about anything that happens after year-end
text: Two questions, in order. Did it happen before the statements were issued, or available to be issued? If not, it is not a subsequent event. Did its cause exist at the balance sheet date? If not, it is Type II, nonrecognized, and at most disclosed. If so, it is Type I, recognized, and it changes the numbers.
fork
- Did it happen before the statements were // issued, or available to be issued? | No > Not a subsequent event
- Did its cause exist at the // balance sheet date? | No > Type II, nonrecognized: // disclose it if it matters
- (end) Type I, recognized: adjust
```

## The Evaluation Period {/* #the-evaluation-period */}

**Subsequent events** are events or transactions that occur **after the balance sheet date** but **before the financial statements are issued** or **available to be issued**. Which end date applies depends on the entity:

| Entity Type | Evaluate Through | Disclose the Date? |
|---|---|---|
| Securities and Exchange Commission (SEC) filer | Date the financial statements are **issued** (filed with the SEC) | Not required |
| Most other entities | Date the financial statements are **available to be issued** | Required |

There is one narrow exception among the other entities. A state or local government sometimes issues bonds to finance a specific third party, such as a hospital, that must repay them. If those bonds trade in a public market, the third party (a **conduit bond obligor**) evaluates events through the date its statements are **issued**, even though it is not an SEC filer. It still discloses that date.

Financial statements are **available to be issued** when they are complete in a form and format that complies with generally accepted accounting principles (GAAP) and all approvals necessary for issuance have been obtained. An entity that is not an SEC filer must disclose the date through which it evaluated subsequent events and whether that date is the date the statements were issued or the date they were available to be issued.

The two end dates can be weeks apart. Say that a company's statements for the year ended December 31 are complete and approved on February 20 and are issued on March 1. A fire on February 25 is a subsequent event if the company files with the SEC. For most other companies, the evaluation ended on February 20, and the fire is not one.

```drawing
# The same fire is inside one window and outside the other
text: A timeline from December 31 to March 1. An SEC filer evaluates events until its statements are issued on March 1, so a fire on February 25 is a subsequent event. Most other entities stop on February 20, when the statements are available to be issued, so for them the fire is not one.
slide: far/13.3/window
timeline 0..60 pad=130
- 0 w=300 December 31 ;; The year ends
- 38 w=400 February 20 ;; Available to be issued
- 50 ^ w=300 February 25 ;; The fire
- 60 w=300 March 1 ;; Issued
- span row=1 gray 0..38 Most other entities
- span row=2 green 0..60 SEC filers
```

State and local governments follow a similar rule under GASB Statement No. 105 (eligible for testing since July 1, 2026): they evaluate events through the date the statements are available to be issued and disclose that date.

<MultipleChoice id="MCQ-FAR-00674">

Cub Entertainment is a privately held company that is not an SEC filer. Its financial statements for the year ended December 31, Year 1, were complete, in a form that complies with GAAP, and approved by its board on March 3, Year 2. Cub sent the statements to its bank on March 17, Year 2. Through what date should Cub evaluate subsequent events, and must it disclose that date in its financial statements, respectively?

- March 3, Year 2; no
  > The date is right, but the disclosure rule is the one for SEC filers. An entity that is not an SEC filer discloses the date through which it evaluated subsequent events and states that it is the date the statements were available to be issued.
- March 17, Year 2; no
  > This applies the SEC filer rule in full: evaluate through the date the statements are issued and do not disclose that date. Cub is not an SEC filer, so it uses the available-to-be-issued date and discloses it.
- March 17, Year 2; yes
  > The disclosure is right, but March 17 is the date the statements were issued to the bank. An entity that is not an SEC filer evaluates through the earlier date on which the statements were available to be issued.
- [o] March 3, Year 2; yes
  > On March 3 the statements were complete, complied with GAAP, and had every approval needed for issuance, so they were available to be issued. Cub evaluates events through that date and discloses it.

Under ASC 855, an SEC filer evaluates subsequent events through the date its financial statements are issued and need not disclose that date. Other entities, such as Cub, generally evaluate them through the date the statements are available to be issued, when they are complete in a form that complies with GAAP and all approvals for issuance have been obtained. They then disclose that date and whether it is the date the statements were issued or the date they were available to be issued. Cub's statements were available to be issued on March 3, Year 2, so its evaluation period ends on that date, and events after it fall outside these statements.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00675">

Polar Co. is an SEC filer with a December 31 year-end. Its board approved its Year 1 financial statements on February 20, Year 2, and Polar filed them with the SEC in its Form 10-K on March 1, Year 2. The statements include a \$90,000 accrued liability for a lawsuit over a customer's injury in November, Year 1. On February 25, Year 2, Polar settled the lawsuit for \$140,000. What amount should Polar report as its liability for the lawsuit in its December 31, Year 1, balance sheet?

- \$0
  > This treats the whole lawsuit as a Year 2 matter, as if Polar had no obligation until it settled. The injury happened in Year 1, so the obligation existed at the balance sheet date, and the settlement is evidence of its amount.
- \$50,000
  > This is the adjustment Polar records, not the liability it reports. Polar increases its \$90,000 accrual by \$50,000, so the balance sheet shows the full settlement amount.
- \$90,000
  > This ends the evaluation period on February 20, when the board approved the statements, which is how an entity that is not an SEC filer would find its available-to-be-issued date. An SEC filer evaluates events through the date its statements are issued, March 1.
- [o] \$140,000
  > Polar is an SEC filer, so it evaluates events through March 1, Year 2, when it filed its statements. The February 25 settlement falls in that window and confirms a Year 1 obligation of \$140,000.

An SEC filer evaluates subsequent events through the date its financial statements are issued, here the March 1, Year 2, filing date. The February 25 settlement falls inside that window, and because the injury happened in Year 1, it is a recognized subsequent event: Polar increases its accrual by \$140,000 - \$90,000 = \$50,000 and reports a \$140,000 liability. Board approval matters for an entity that is not an SEC filer, whose evaluation period ends when its statements are available to be issued.

</MultipleChoice>

---

## Type I: Recognized Subsequent Events {/* #type-i-recognized-subsequent-events */}

A **recognized** (Type I, or adjusting) subsequent event provides **additional evidence** about conditions that **existed at the balance sheet date**. The financial statements are **adjusted** to reflect it, because the event improves the estimate of an amount that belongs in those statements.

| Event | Why It Is Type I |
|---|---|
| Settlement of a lawsuit over an event that occurred before year-end | The obligation existed at the balance sheet date |
| Customer bankruptcy caused by financial difficulty that existed at year-end | The receivable was already impaired |
| Sale of inventory below cost, confirming a net realizable value (NRV) write-down | The decline in value existed at year-end |

Bear Co.'s fiscal year ends December 31. On February 10, before the financial statements are issued, a court rules that Bear Co. must pay \$250,000 to settle a lawsuit filed in October. Bear Co. had accrued \$150,000 at year-end.

Because the lawsuit existed at December 31, this is a **Type I event**. Bear Co. increases the accrual by \$100,000 (\$250,000 - \$150,000), so the year-end statements report the \$250,000 liability:

```journal
Dr. Loss from litigation[lo]  100,000
    Cr. Estimated liability[l]        100,000
```

What matters is when the event behind the claim happened, not when the suit was filed. A December accident that leads to a suit filed in January is still a Type I event.

<Logos of="morgan-stanley" />

Announcing the year's earnings does not end the evaluation period. Morgan Stanley announced its 2014 earnings on January 20, 2015. On February 25, before it had filed its Form 10-K, it raised its legal reserves by \$2.8 billion, mostly for a settlement with the Department of Justice over old mortgage business. That business was years old at December 31, 2014, so the cost went into 2014. It took \$2.7 billion, or \$1.35 a share, off the income that the company had already announced ([Form 10-K for 2014](https://www.sec.gov/Archives/edgar/data/895421/000119312515071980/R32.htm)).

<MultipleChoice id="MCQ-FAR-00676">

Panda Industries' financial statements for the year ended December 31, Year 1, will be issued on March 1, Year 2. Its draft Year 1 statements include a \$50,000 accrued liability for a lawsuit over a customer's injury in October, Year 1. In January and February, Year 2, these events occurred:

| Event | Amount |
|---|---:|
| The lawsuit is settled; Panda agrees to pay | \$90,000 |
| Inventory carried at its year-end cost of \$70,000 is sold, confirming that its net realizable value had fallen below cost by year-end; proceeds net of selling costs | 52,000 |
| A fire destroys an uninsured warehouse in February; carrying amount | 120,000 |

By what amount should Panda reduce the pretax income in its draft Year 1 income statement?

- \$40,000
  > This adjusts for the lawsuit but not the inventory. The January sale is evidence that the inventory's net realizable value had already fallen to \$52,000 at year-end, so the \$18,000 write-down belongs in Year 1.
- [o] \$58,000
  > The lawsuit needs \$40,000 more than the \$50,000 already accrued, and the inventory needs an \$18,000 write-down to net realizable value. The fire arose after year-end and is only disclosed.
- \$108,000
  > This records the whole \$90,000 settlement as a new loss, plus the \$18,000 inventory write-down. The draft statements already include the \$50,000 accrual, so only the \$40,000 increase is added.
- \$178,000
  > This also records the \$120,000 fire loss. The fire is a condition that arose after the balance sheet date, so it is a nonrecognized event: Panda discloses it but does not adjust Year 1.

The injury and the decline in the inventory's value both existed at December 31, Year 1, so the settlement and the sale are recognized subsequent events that improve the year-end estimates: \$90,000 - \$50,000 = \$40,000 more litigation loss, and \$70,000 - \$52,000 = \$18,000 of inventory write-down, \$58,000 in all. The warehouse fire is a new condition that arose in Year 2, so Panda discloses its nature and estimated effect if it is material.

```journal
Dr. Loss from litigation[lo] 40,000
    Cr. Estimated liability[l] 40,000
```

```journal
Dr. Cost of goods sold[x] 18,000
    Cr. Inventory[a] 18,000
```

</MultipleChoice>

---

## Type II: Nonrecognized Subsequent Events {/* #type-ii-nonrecognized-subsequent-events */}

A **nonrecognized** (Type II, or nonadjusting) subsequent event provides evidence about conditions that **arose after the balance sheet date**. The financial statements are **not adjusted**, because the event is a new development, not information about year-end. The event is **disclosed** if omitting it would make the financial statements misleading. The disclosure describes the nature of the event and an estimate of its financial effect, or states that an estimate cannot be made.

| Event | Why It Is Type II |
|---|---|
| Business combination after year-end | New transaction |
| Issuance of debt or equity after year-end | New financing activity |
| Loss from a fire or natural disaster after year-end | New event, not a condition at year-end |
| Customer bankruptcy caused by an event after year-end (for example, a fire) | New condition arising after the balance sheet date |
| Lawsuit over an accident that occurred after year-end | The event behind the claim arose after the balance sheet date |
| Decline in the market value of investments after year-end | New market conditions |
| Stock split or stock dividend declared after year-end | New corporate action |
| Settlement of an uncertain tax position, or a change in tax law enacted after year-end | Income taxes follow a special rule (see below) |

Income taxes are the trap in this list. A tax dispute about a prior-year position existed at year-end, so it looks like a Type I event. But ASC 740 measures tax positions and deferred taxes using the facts and the tax law in effect at the balance sheet date, and it records later changes in the period they occur. A settlement with the tax authority after year-end, or a new tax rate enacted after year-end, is therefore not recognized in the year-end statements; it is disclosed if significant.

On January 25, a fire destroys Polar Co.'s main warehouse, an uninsured loss of \$2,000,000. Polar Co.'s fiscal year ends December 31, and the financial statements have not yet been issued. The fire did not relate to conditions at December 31, so this is a **Type II event**. Polar Co. does **not** adjust its statements, but it **discloses** the event:

> _Subsequent Event Disclosure:_ On January 25, a fire destroyed the Company's main warehouse, resulting in an estimated uninsured loss of approximately \$2,000,000. This event occurred after the balance sheet date and is not reflected in the accompanying financial statements.

<Logos of="allstate" />

The size of the loss does not change the answer. In January 2025, wildfires destroyed or damaged thousands of homes and cars in southern California. Allstate, which insured some of them, had ended its year on December 31, 2024, and had not yet issued its statements. It estimated its losses at \$1.07 billion, after expected reinsurance, and disclosed them in a note rather than in its 2024 results ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/899051/000089905125000015/R11.htm)).

:::tip[Exam Tip]

Two customer bankruptcies after year-end can be treated differently. Ask **why** the customer failed. If the cause (a deteriorating financial condition) existed at year-end, adjust the allowance. If the cause arose afterward (a fire in January), disclose only.

:::

Take two ski shops that each owe Kodiak Corp. \$50,000 at December 31 and go bankrupt on January 20. One had lost money since the summer, so Kodiak adjusts its allowance at year-end. The other was doing well until a pipe burst in January and ruined its inventory, so Kodiak records nothing at year-end:

```drawing
# Two bankruptcies on the same day, two different answers
text: Two customers that go bankrupt on January 20. The first had lost money since the summer, so its problem existed at year-end, and Kodiak adjusts the allowance. At the second, a pipe burst in January, so nothing was wrong at year-end, and Kodiak only discloses it.
slide: far/13.3/test/2
buckets h=260
- ![quiet-shop] It had lost money // since the summer
  - The problem existed at year-end
  - Type I: __adjust the allowance__
- ![broken-pipe] A pipe burst // in January
  - At year-end, nothing was wrong
  - Type II: __=yellow disclose only__
```

<MultipleChoice id="MCQ-FAR-00677">

At December 31, Year 1, Bear Co. had a \$400,000 taxable temporary difference from depreciation that will reverse by \$100,000 in each of Years 2 through 5. At that date, the enacted income tax rate was 25% for Year 2 and 20% for Year 3 and later years. On February 10, Year 2, before Bear issued its Year 1 financial statements on March 15, Year 2, the legislature enacted a 30% rate for Year 3 and later years. Bear's taxable income for Year 1 was \$600,000. What amount should Bear report as its deferred tax liability in its December 31, Year 1, balance sheet?

- [o] \$85,000
  > The difference is measured at the rates enacted at December 31, Year 1, for the years in which it reverses: \$100,000 × 25% + \$300,000 × 20% = \$85,000.
- \$100,000
  > This applies the 25% rate to the whole difference. Deferred taxes use the enacted rate for each year in which the difference reverses, and the rate enacted at year-end for Year 3 and later was 20%.
- \$115,000
  > This applies the rate enacted in February, Year 2, to the reversals in Years 3 through 5: \$100,000 × 25% + \$300,000 × 30% = \$115,000. A change in tax law is recognized in the period that includes its enactment date, so the new rate affects Year 2, not Year 1.
- \$120,000
  > This applies the new 30% rate to the whole difference. The law was enacted after the balance sheet date, and even under the new law the Year 2 reversal is taxed at 25%.

Income taxes follow a special subsequent events rule. ASC 740 measures deferred taxes using the tax law enacted at the balance sheet date and recognizes the effect of a new law in the period that includes its enactment date. So the February rate change is a nonrecognized subsequent event: Bear measures the liability at the rates enacted at December 31, Year 1 (\$25,000 + \$60,000 = \$85,000) and discloses the change if it is significant. The effect of the new rate, \$300,000 × 10% = \$30,000, will be part of Bear's Year 2 income tax expense. Bear's taxable income determines its current tax, not its deferred tax liability.

</MultipleChoice>

### Pro Forma Financial Data {/* #pro-forma-financial-data */}

A note that describes a nonrecognized event in words is usually enough. Occasionally, though, an event after year-end is so significant that readers cannot judge it without numbers: a bond issue that doubles the company's debt, say, or an acquisition of a business larger than the company itself. For such an event, ASC 855 says the disclosure may best be made with **pro forma financial data**.

Pro forma data give effect to the event **as if it had occurred on the balance sheet date**. They are presented alongside the historical statements, not in place of them: the historical balance sheet still reports the company as it was at year-end, without the event. The entity may also consider supplementing the historical statements with full pro forma financial statements, often shown as an extra column beside the historical balance sheet.

On February 1, Year 2, Bear Co. issues \$5,000,000 of bonds for cash. At December 31, Year 1, Bear reported total liabilities of \$6,000,000 and cash of \$1,000,000. Bear's balance sheet still shows those amounts, because the bonds did not exist at year-end. If Bear judges the issue significant enough for pro forma data, it shows what the December 31, Year 1, balance sheet would have looked like had the bonds been issued that day: total liabilities of \$11,000,000 and cash of \$6,000,000.

```drawing
# The bonds would almost double Bear's liabilities
text: Two pairs of columns for December 31, Year 1, in millions of dollars. Cash is $1 million as reported and $6 million pro forma. Total liabilities are $6 million as reported and $11 million pro forma.
slide: far/13.3/disclose/4
columns h=380 $
- (legend) gray As reported
- (legend) green Pro forma, with the bonds
- Cash | 1 | 6
- Total liabilities | 6 | 11
small In millions of dollars, at December 31, Year 1
```

<MultipleChoice id="MCQ-FAR-00678">

On February 15, Year 2, Kodiak Corp. issued \$40,000,000 of bonds at face value, more than doubling its debt. Kodiak issued its Year 1 financial statements on March 20, Year 2. Kodiak concludes that the bond issue is so significant that it is best disclosed with pro forma financial data. How should Kodiak prepare the pro forma data?

- [o] As if the bonds had been issued on December 31, Year 1
  > Pro forma data for a nonrecognized subsequent event give effect to the event as if it had occurred on the balance sheet date.
- As if the bonds had been issued on January 1, Year 1
  > This gives effect to the bonds as of the start of the year. ASC 855 has pro forma data present the event as if it had occurred on the balance sheet date, December 31, Year 1.
- As if the bonds had been issued on March 20, Year 2
  > March 20, Year 2, is the date the statements were issued, the end of the evaluation period. Pro forma data are prepared as of the balance sheet date that the statements describe.
- As an adjustment to the December 31, Year 1, balance sheet
  > The bond issue is a nonrecognized subsequent event, so the historical statements are not adjusted. Pro forma data are presented alongside them.

The bonds were issued after the balance sheet date, so they are a nonrecognized subsequent event: Kodiak's December 31, Year 1, balance sheet does not include them. When an event is significant enough, ASC 855 says the disclosure may best be made with pro forma financial data that give effect to the event as if it had occurred on the balance sheet date. Kodiak's pro forma data therefore show the December 31, Year 1, balance sheet with \$40,000,000 more cash and \$40,000,000 more bonds payable, beside the unadjusted historical statements.

</MultipleChoice>

---

## Classifying Events in Practice {/* #classifying-events-in-practice */}

| Scenario | Type | Action |
|---|---|---|
| Grizzly Inc. settles a claim from an accident before year-end for \$80,000 (accrued at \$60,000) | Type I | Increase the accrual to \$80,000 |
| Sloth Security discovers a material fraud that occurred during the reporting period | Type I | Adjust the financial statements |
| Kodiak Partners acquires a competitor on January 15 | Type II | Disclose the acquisition |
| Cub Entertainment signs a major lease agreement in January | Type II | Disclose if material |
| Panda Industries declares a 10% stock dividend on January 20 | Type II | Disclose; also restate earnings per share (EPS) retroactively for the new shares |

The stock dividend is the one Type II event that changes a number in the statements. EPS for all periods presented is computed using the new share count, because a stock dividend or split changes the number of shares without changing the company's resources.

<MultipleChoice id="MCQ-FAR-00679">

Grizzly Inc.'s financial statements for the year ended December 31, Year 1, were issued on March 5, Year 2. Which of the following events in February, Year 2, should Grizzly recognize in its Year 1 financial statements?

- The issuance of bonds to finance a new production line
  > Issuing debt after year-end is a new financing transaction. It tells Grizzly nothing about conditions at December 31, Year 1, so it is disclosed if material and not recognized.
- [o] The settlement of a lawsuit over a Year 1 product injury
  > The injury happened before year-end, so the obligation existed at the balance sheet date. The settlement is better evidence of its amount, and Grizzly adjusts its Year 1 accrual to the settlement.
- A decline in the fair value of its equity investments
  > The decline reflects market conditions after year-end. The investments stay at their December 31, Year 1, fair value, and Grizzly discloses a significant decline.
- A customer's bankruptcy caused by a February warehouse fire
  > The customer could pay at year-end; it failed because of a fire after the balance sheet date. Grizzly discloses the loss if it is material but does not adjust its Year 1 receivables.

A subsequent event is recognized when it gives more evidence about a condition that existed at the balance sheet date. It is not recognized, though it is disclosed if leaving it out would make the statements misleading, when the condition arose after that date. Ask when the cause arose: the product injury in Year 1 is the only one of the four that existed at December 31, Year 1. The bond issue, the market decline, and the fire are new developments of Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00680">

Panda Industries had 200,000 shares of common stock outstanding throughout Year 1 and no other equity securities. It reported net income of \$660,000 for Year 1 and paid \$66,000 of cash dividends on its common stock during the year. On January 20, Year 2, Panda distributed a 10% stock dividend, and on February 15, Year 2, it sold 30,000 new shares for cash. Panda issued its Year 1 financial statements on March 1, Year 2. What amount should Panda report as basic earnings per share for Year 1?

- \$2.64
  > This also counts the 30,000 shares sold in February: \$660,000 ÷ 250,000. Selling shares after year-end is a new financing transaction that brings in resources, so it is disclosed but does not change the Year 1 share count.
- \$2.70
  > This subtracts the common dividends from net income: (\$660,000 - \$66,000) ÷ 220,000. Only preferred dividends reduce the income available to common shareholders; dividends on common stock are a distribution of that income.
- [o] \$3.00
  > The stock dividend is applied retroactively, so Year 1 EPS uses 220,000 shares: \$660,000 ÷ 220,000 = \$3.00.
- \$3.30
  > This uses the 200,000 shares outstanding during Year 1. A stock dividend distributed before the statements are issued is treated as if it had happened at the start of the year, so EPS uses the new share count.

The stock dividend and the share sale are both nonrecognized subsequent events, disclosed rather than recorded in Year 1. The stock dividend is the exception that still changes a number: it changes the share count without bringing in resources, so Year 1 EPS is computed on 200,000 × 1.10 = 220,000 shares. The February sale brought in cash, so it does not restate Year 1. Basic EPS is \$660,000 ÷ 220,000 = \$3.00.

</MultipleChoice>

### Gain Contingencies Resolved After Year-End {/* #gain-contingencies-resolved-after-year-end */}

The Type I rule has a one-sided limit. A lawsuit in which the company is the **defendant** is a loss contingency, and a settlement after year-end is evidence about an obligation that existed at the balance sheet date, so the accrual is adjusted. A lawsuit in which the company is the **plaintiff** is a gain contingency, and gain contingencies are not recognized until they are **realized**. A settlement reached after year-end is realized after year-end, so it is not recognized in the year-end statements, even though the suit existed at the balance sheet date. The company discloses it as a subsequent event, and the gain is recognized in the period of the settlement.

The asymmetry comes from ASC 450 itself: reflecting a gain contingency in the statements might recognize income before it is realized, while a loss that existed at year-end belongs in the year-end statements once its amount is known.

Grizzly Inc. sued a competitor in Year 1 for infringing its patent. On February 10, Year 2, before Grizzly's Year 1 statements are issued, the competitor agrees to pay Grizzly \$300,000 to settle. Grizzly records no receivable and no gain at December 31, Year 1. It discloses the settlement in its Year 1 statements and recognizes the \$300,000 gain in Year 2. Had Grizzly been the defendant and agreed to pay \$300,000, it would have adjusted its Year 1 accrual.

```drawing
# A loss goes back to Year 1, and a gain waits for Year 2
text: A timeline of two years. The parties settle for $300,000 on February 10, Year 2. If Grizzly pays, the loss is in Year 1. If Grizzly is paid, Year 1 has only a note, and the gain is in Year 2.
slide: far/13.3/trap/2
timeline 0..2 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- 1.22 w=620 February 10, Year 2 ;; They settle for $300,000
- span row=2 gray 0..1 If Grizzly pays: a loss
- span row=1 gray 0..1 If Grizzly is paid: only a note
- span row=1 green 1.22..2 Then the gain
```

<MultipleChoice id="MCQ-FAR-00681">

Bear Co.'s Year 1 financial statements will be issued on March 10, Year 2. In its draft statements, Bear accrued a \$50,000 loss for a customer's lawsuit over a product failure in November, Year 1. Bear is also the plaintiff in an unrelated patent suit against a competitor, and at year-end its counsel considered it probable that Bear would win about \$150,000. In February, Year 2, a court ordered Bear to pay the customer \$75,000, and Bear will not appeal. Later in February, the competitor agreed to pay Bear \$200,000 to settle the patent suit. What amounts should Bear report as litigation loss and litigation gain in its Year 1 income statement, respectively?

- \$50,000; \$0
  > The gain is handled correctly, but the loss is left at the original accrual. The court order is evidence about an obligation that existed at year-end, so Bear raises its Year 1 loss to \$75,000.
- \$50,000; \$200,000
  > This reverses the two rules. The customer's suit is a loss contingency that existed at year-end, so its resolution adjusts Year 1; the patent suit is a gain contingency, recognized only when realized in Year 2.
- [o] \$75,000; \$0
  > The court order confirms a Year 1 loss of \$75,000, a recognized subsequent event. The patent settlement is a gain realized in Year 2, so it is disclosed, not recognized in Year 1.
- \$75,000; \$200,000
  > The loss is right, but this also recognizes the patent settlement in Year 1. A gain contingency is recognized when it is realized, and the settlement came after year-end.

The customer's suit arose from a product failure in Year 1, so the February court order is a recognized subsequent event: Bear increases its accrual by \$25,000, and its Year 1 litigation loss is \$75,000. Bear's patent suit is a gain contingency. It was not realized at December 31, Year 1, however probable counsel thought it, and the February settlement does not reach back to Year 1. Bear discloses the settlement and recognizes the \$200,000 gain in Year 2, so its Year 1 litigation gain is \$0.

</MultipleChoice>

### Cash Dividends Declared After Year-End {/* #cash-dividends-declared-after-year-end */}

A cash dividend becomes a liability on the date the board **declares** it, not on the record date or the payment date. That date decides how a dividend near year-end is reported.

A dividend declared on or before the balance sheet date is a liability at that date, reported as dividends payable, even if the record and payment dates fall in the next year. A dividend declared **after** the balance sheet date is a nonrecognized subsequent event, even when it is declared before the statements are issued and is paid out of the past year's earnings. At year-end the company had no obligation to pay it, so the balance sheet shows no liability, and the company discloses the declaration if it is material. Unlike a stock dividend, a cash dividend does not change the number of shares, so it does not restate earnings per share. The same declaration test explains why dividends in arrears on cumulative preferred stock are disclosed rather than accrued: until the board declares them, nothing is owed.

Bear Co. has 200,000 shares outstanding. On December 12, Year 1, its board declares a dividend of \$0.40 a share, payable January 10, Year 2, so Bear reports \$80,000 of dividends payable at December 31, Year 1. On January 25, Year 2, before the statements are issued, the board declares another \$0.40 dividend. That \$80,000 is not a liability at December 31, Year 1; Bear discloses it.

```drawing
# At year-end, Bear owes one of the two dividends
text: A timeline from December of Year 1 to February of Year 2. The first dividend is declared on December 12 and paid on January 10, so it is an $80,000 liability at December 31. The second is declared on January 25, after year-end, so it is a liability only from that day.
slide: far/13.3/dividends
timeline 0..70 pad=0
- year gray 0..30 Year 1
- year gray 30..70 Year 2
- 11 w=320 December 12 ;; First declared
- 29.2 w=320 December 31 ;; Year-end
- 40 ^ w=320 January 10 ;; First paid
- 55 w=320 January 25 ;; Second declared
- span green 11..40 The first: $80,000 owed
- span gray 55..70 The second
```

<MultipleChoice id="MCQ-FAR-00682">

Panda Industries has 100,000 shares of common stock outstanding. It also has cumulative preferred stock on which \$20,000 of dividends were in arrears at December 31, Year 1. On December 10, Year 1, Panda's board declared a common dividend of \$0.50 a share, to shareholders of record on January 2, Year 2, payable January 15, Year 2. On January 20, Year 2, the board declared a common dividend of \$0.75 a share, payable February 25, Year 2. Panda issued its Year 1 financial statements on March 1, Year 2. What amount should Panda report as dividends payable in its December 31, Year 1, balance sheet?

- \$0
  > This waits for the record date. A cash dividend becomes a liability when the board declares it, so the December dividend is owed at December 31, Year 1.
- [o] \$50,000
  > Only the December 10 dividend was declared by year-end: 100,000 × \$0.50. The January dividend is a nonrecognized subsequent event, and the arrears are not owed until declared.
- \$70,000
  > This adds the \$20,000 of preferred dividends in arrears. Dividends in arrears are not a liability until the board declares them; Panda discloses them in the notes.
- \$125,000
  > This also accrues the dividend declared on January 20, Year 2. A dividend declared after the balance sheet date was not an obligation at year-end, so it is disclosed, not recorded in Year 1.

A cash dividend is a liability from its declaration date. The December 10 dividend was declared in Year 1, so Panda reports 100,000 × \$0.50 = \$50,000 of dividends payable at December 31, Year 1, even though the record and payment dates fall in Year 2. The January 20 dividend of \$75,000 was declared after the balance sheet date, so it is a nonrecognized subsequent event, disclosed if material. The \$20,000 of preferred dividends in arrears has never been declared, so it is disclosed, not accrued.

</MultipleChoice>

### Plans to Sell an Asset After Year-End {/* #plans-to-sell-an-asset-after-year-end */}

A long-lived asset is classified as held for sale only when a list of criteria is met, beginning with management's commitment to a plan to sell it. When the criteria are first met **after** the balance sheet date but before the statements are issued (or available to be issued), the decision is a new development, not evidence about year-end. ASC 360 therefore keeps the asset **held and used** in the year-end statements: it stays in property, plant, and equipment, is depreciated through year-end, and is not remeasured to fair value less costs to sell.

The plan is disclosed instead. The notes describe the facts and circumstances leading to the expected sale and its expected manner and timing. The asset is reclassified as held for sale in the period the criteria are met, when depreciation stops and the asset is measured at the lower of its carrying amount and its fair value less costs to sell.

Grizzly Inc. owns a warehouse with a carrying amount of \$900,000 at December 31, Year 1, and a fair value less costs to sell of \$750,000. On February 5, Year 2, before its Year 1 statements are issued, Grizzly's board commits to a plan to sell the warehouse, and all the held-for-sale criteria are met that day. Grizzly's December 31, Year 1, balance sheet reports the warehouse as held and used at \$900,000, and the notes describe the planned sale. Grizzly reclassifies the warehouse, and recognizes any write-down, in Year 2.

<MultipleChoice id="MCQ-FAR-00683">

Polar Co. issued its Year 1 financial statements on March 15, Year 2. On February 10, Year 2, Polar's board committed to a plan to sell one of its plants, and all the criteria for classifying it as held for sale were met that day. At December 31, Year 1, the plant's carrying amount was \$600,000, after Year 1 depreciation of \$60,000; its fair value was \$560,000, and the costs to sell it are \$40,000. The plant was not impaired under the test for assets held and used. How should Polar classify the plant, and at what amount should it report the plant, in its December 31, Year 1, balance sheet, respectively?

- Held for sale; \$520,000
  > This treats the board's February decision as evidence about year-end. Because the held-for-sale criteria were first met after the balance sheet date, the plant stays held and used in the Year 1 statements.
- Held and used; \$520,000
  > The classification is right, but this measures the plant at fair value less costs to sell, the measurement for assets held for sale. A plant held and used stays at its carrying amount unless it is impaired.
- Held and used; \$560,000
  > This writes the plant down to fair value. A plant held and used is written down only if it fails the impairment test, and this plant passed.
- [o] Held and used; \$600,000
  > The held-for-sale criteria were met after year-end, so the plant remains held and used at its \$600,000 carrying amount, and Polar discloses the planned sale.

When the criteria for held-for-sale classification are first met after the balance sheet date but before the statements are issued, the asset continues to be classified as held and used in those statements. Polar reports the plant at its \$600,000 carrying amount, which already reflects Year 1 depreciation, and discloses the facts behind the planned sale and its expected manner and timing. In Year 2, when the criteria are met, Polar reclassifies the plant as held for sale, stops depreciating it, and measures it at the lower of its carrying amount and its fair value less costs to sell.

</MultipleChoice>

---

## Reissued and Revised Financial Statements {/* #reissued-and-revised-financial-statements */}

Financial statements are sometimes **reissued** after they were first issued, for example when they are included in a later filing or presented again as comparative statements. In reissued statements, the entity does **not** recognize events that occurred between the original issuance date (or available-to-be-issued date) and the reissuance date, unless GAAP or regulatory requirements call for the adjustment.

Say that a company's statements for the year ended December 31 are issued on March 1 and reissued on September 1. The reissued statements still reflect the events through March 1, and they do not recognize what happened after it.

```drawing
# Reissuing the statements does not open the window again
text: A timeline. The year ends on December 31, the statements are issued on March 1, and they are issued again on September 1. Type I events from December 31 to March 1 are recognized. Events from March 1 to September 1 are not.
slide: far/13.3/again
timeline 0..8 pad=130
- 0 w=320 December 31 ;; The year ends
- 2 w=300 March 1 ;; Issued
- 8 w=320 September 1 ;; Reissued
- span green 0..2 Evaluated
- span gray 2..8 Not recognized in the reissued statements
```

**Revised** financial statements, such as statements corrected for an error or restated for the retrospective application of a new standard, are a form of reissued statements. An entity that is not an SEC filer discloses in the revised statements both the date through which subsequent events were evaluated in the original statements and the date through which they were evaluated in the revised statements.

<MultipleChoice id="MCQ-FAR-00684">

Grizzly Inc. issued its Year 1 financial statements on March 5, Year 2. They included a \$60,000 accrued liability for a lawsuit over an accident in Year 1, which was Grizzly's best estimate at that time. On June 10, Year 2, Grizzly settled the lawsuit for \$80,000. In September, Year 2, Grizzly reissued its Year 1 financial statements in a registration statement, and no GAAP or regulatory requirement calls for adjusting them. In which period should Grizzly recognize the additional \$20,000 loss?

- [o] Year 2, the period in which the lawsuit settled
  > The settlement came after the Year 1 statements were first issued, so the reissued statements do not recognize it. The extra \$20,000 is a change in estimate, recognized in Year 2.
- Year 1, by increasing the accrual in the reissued statements
  > This applies the rule for recognized subsequent events to an event after the original issuance date. Reissued statements do not recognize events between the original issuance and the reissuance unless GAAP or a regulator requires it.
- Year 1, as a correction of an error in the reissued statements
  > The \$60,000 accrual was Grizzly's best estimate when the statements were issued, so it was not an error. A later settlement for a different amount is new information.
- Year 2, as an adjustment to opening retained earnings
  > Adjusting opening retained earnings is how a company corrects an error in prior-period statements. A change in an estimate goes through income in the period of the change.

In reissued financial statements, an entity does not recognize events that occurred between the original issuance date and the reissuance date unless GAAP or regulatory requirements call for the adjustment. The June settlement therefore does not change the Year 1 statements, even when they are reissued in September. Because the original accrual was a reasonable estimate based on the information then available, the extra \$20,000 is a change in estimate, recognized as a loss in Year 2, the period of the settlement. Grizzly would disclose the settlement in the reissued statements if leaving it out would make them misleading.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00685">

Sloth Security is not an SEC filer. Its draft Year 1 financial statements include a \$100,000 accrued liability for a lawsuit over an accident in December, Year 1. On February 25, Year 2, Sloth settled the lawsuit for \$130,000. Its statements were complete, in a form that complies with GAAP, and approved for issuance on March 6, Year 2, and Sloth sent them to its bank on March 15, Year 2. On March 10, Year 2, a customer that owed Sloth \$50,000 filed for bankruptcy because of financial difficulty that existed at year-end; Sloth's allowance for credit losses included nothing for this customer. By what amount should Sloth reduce the pretax income in its draft Year 1 income statement?

- \$0
  > This treats the settlement as a new event because it came after year-end. The accident happened in December, Year 1, so the settlement is evidence about an obligation that existed at the balance sheet date.
- [o] \$30,000
  > The February 25 settlement falls within the evaluation period and raises the Year 1 accrual by \$30,000. The bankruptcy came after March 6, when the statements were available to be issued, so it falls outside the period.
- \$80,000
  > This also records the customer's bankruptcy, evaluating events through March 15, when the statements went to the bank. An entity that is not an SEC filer evaluates through the date its statements are available to be issued, March 6.
- \$130,000
  > This records the whole settlement as a new loss. The draft statements already include the \$100,000 accrual, so only the \$30,000 increase is added.

Sloth is not an SEC filer, so its evaluation period ends on March 6, Year 2, when the statements were available to be issued. The February 25 settlement falls within that period and relates to a Year 1 accident, so it is a recognized subsequent event: Sloth increases its accrual by \$130,000 - \$100,000 = \$30,000. The March 10 bankruptcy would have been a recognized event, since the customer's difficulty existed at year-end, but it occurred after the evaluation period ended, so it does not affect these statements.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00686">

Kodiak Partners will issue its Year 1 financial statements on March 1, Year 2. On February 5, Year 2, a customer that owed Kodiak \$80,000 at December 31, Year 1, filed for bankruptcy. The customer's financial difficulties began in the third quarter of Year 1, but Kodiak's allowance for credit losses included nothing for this customer. The bankruptcy trustee expects unsecured creditors, including Kodiak, to receive 25% of their claims. Kodiak's other receivables total \$600,000, and their \$30,000 allowance is adequate. By what amount should Kodiak increase its allowance for credit losses at December 31, Year 1?

- \$0
  > This treats the bankruptcy as a new event. The customer's difficulties existed at year-end, so the bankruptcy is evidence that the receivable was already impaired at December 31, Year 1.
- \$20,000
  > This is the amount Kodiak expects to recover. The allowance covers the part it does not expect to collect.
- [o] \$60,000
  > The bankruptcy confirms a condition that existed at year-end. Kodiak expects to collect only 25% of the \$80,000, so the allowance needs \$60,000 for this customer.
- \$80,000
  > This provides for the whole balance. The trustee expects creditors to recover 25%, so Kodiak expects to collect \$20,000 and provides for the other \$60,000.

A customer's bankruptcy after year-end caused by difficulties that existed at the balance sheet date is a recognized subsequent event: it gives better evidence of the receivable's collectibility at December 31, Year 1. Kodiak expects to collect \$80,000 × 25% = \$20,000, so it increases its allowance by \$80,000 - \$20,000 = \$60,000 and records \$60,000 of credit loss expense in Year 1. The other receivables are unaffected.

```journal
Dr. Credit loss expense[x] 60,000
    Cr. Allowance for credit losses[ca] 60,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00687">

At December 31, Year 3, Bear Co. reported a \$40,000 liability for unrecognized tax benefits from a tax position it took on its Year 1 return, which the taxing authority was examining. On February 15, Year 4, Bear settled the position with the taxing authority by agreeing to pay \$25,000. Bear issued its Year 3 financial statements on March 10, Year 4. What amount should Bear report as its liability for unrecognized tax benefits in its December 31, Year 3, balance sheet?

- \$0
  > This treats the position as settled at year-end. At December 31, Year 3, the examination was still open, so the liability stays on the Year 3 balance sheet.
- \$15,000
  > This is the reduction the settlement produces. That reduction is recognized in Year 4, the period of the settlement, not in the Year 3 balance sheet.
- \$25,000
  > This adjusts the liability to the settlement amount, as for a lawsuit that existed at year-end. Income taxes follow a special rule: a settlement after year-end is recognized in the period it occurs.
- [o] \$40,000
  > ASC 740 measures tax positions on the information available at the balance sheet date, so the February settlement does not change the Year 3 liability; Bear discloses it if significant.

Although the tax position existed at year-end, ASC 740 requires uncertain tax positions to be measured using the information available at the reporting date and the effect of a later settlement to be recognized in the period of the settlement. The February settlement is therefore a nonrecognized subsequent event. Bear reports the \$40,000 liability at December 31, Year 3, discloses the settlement if significant, and recognizes the \$15,000 benefit in its Year 4 income tax expense.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00688">

Grizzly Inc. will issue its Year 1 financial statements on March 5, Year 2. In February, Year 2, Grizzly learned two things. First, an employee had recorded \$45,000 of fictitious credit sales in December, Year 1, for which no goods were shipped and no cost of goods sold was recorded. Second, the fair value of the equity securities Grizzly holds had fallen \$30,000 since December 31, Year 1, because of a market decline in February. By what amount should Grizzly reduce the pretax income in its draft Year 1 income statement?

- \$0
  > This treats both discoveries as new events. The fictitious sales were recorded in Year 1, so they misstate the Year 1 statements, and finding them after year-end does not make them a Year 2 matter.
- \$30,000
  > This reverses the two rules. The market decline is a new condition that arose after the balance sheet date, so it is not recognized; the fraud existed at year-end and is.
- [o] \$45,000
  > The fictitious sales existed in the Year 1 records, so removing them is a recognized subsequent event. The February market decline is only disclosed if significant.
- \$75,000
  > This also records the February decline in the securities' fair value. The securities stay at their December 31, Year 1, fair value, because the decline reflects market conditions after year-end.

A fraud that occurred during the reporting period is a condition that existed at the balance sheet date, so discovering it before the statements are issued requires adjusting them: Grizzly reverses the \$45,000 of fictitious sales and the related receivables, reducing pretax income by \$45,000. The decline in the securities' fair value arose from market conditions in February, Year 2, so it is a nonrecognized subsequent event, disclosed if significant and recognized in Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00689">

Polar Co. is not an SEC filer. Its original Year 1 financial statements were available to be issued on March 3, Year 2. In August, Year 2, Polar found an error in those statements and prepared revised statements, which were available to be issued on August 20, Year 2. Which date or dates should Polar disclose in the revised statements as the dates through which it evaluated subsequent events?

- [o] Both March 3, Year 2, and August 20, Year 2
  > An entity that is not an SEC filer discloses, in revised statements, the date through which it evaluated subsequent events for the original statements and the date for the revised statements.
- Neither date, because Polar is not an SEC filer
  > This reverses the disclosure rule. SEC filers need not disclose the date; every other entity must.
- Only March 3, Year 2, the date of the original
  > This leaves out the evaluation of events for the revised statements. Polar discloses the revised date as well as the original one.
- Only August 20, Year 2, the date of the revision
  > This leaves out the date used for the original statements. In revised statements, Polar discloses both dates so readers can tell which events each set reflects.

An entity that is not an SEC filer evaluates subsequent events through the date its statements are available to be issued and discloses that date. Revised statements, such as statements corrected for an error, are a form of reissued statements, and in them the entity discloses both the date through which it evaluated subsequent events in the original statements, March 3, Year 2, and the date through which it evaluated them in the revised statements, August 20, Year 2.

</MultipleChoice>
