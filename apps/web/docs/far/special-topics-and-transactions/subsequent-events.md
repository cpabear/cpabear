---
uid: far-subsequent-events
description: "Subsequent events: recognized (Type I) and nonrecognized (Type II), the evaluation period, and disclosure. Free FAR chapter with practice questions."
---

# Subsequent Events

<Picture name="courthouse" />

Financial statements describe the company at the balance sheet date, but they are not finished until weeks or months later. Things happen in that gap: a lawsuit settles, a customer goes bankrupt, a warehouse burns down. Some of these events tell us more about conditions that already existed at year-end, and some are entirely new. U.S. GAAP subsequent events rules (**ASC 855**) sort them into two types. The first type changes the numbers in the statements; the second is at most disclosed. FAR asks you to identify a subsequent event, classify it, and compute any adjustment or disclosure. This chapter covers the evaluation period, the two types with examples, and what happens when statements are reissued.

```drawing
id: FIG-FAR-00261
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

<Picture name="send-reports" />

Financial statements are **available to be issued** when they are complete in a form and format that complies with generally accepted accounting principles (GAAP) and all approvals necessary for issuance have been obtained. An entity that is not an SEC filer must disclose the date through which it evaluated subsequent events and whether that date is the date the statements were issued or the date they were available to be issued.

The two end dates can be weeks apart. Say that a company's statements for the year ended December 31 are complete and approved on February 20 and are issued on March 1. A fire on February 25 is a subsequent event if the company files with the SEC. For most other companies, the evaluation ended on February 20, and the fire is not one.

```drawing
id: FIG-FAR-00262
# The same fire is inside one window and outside the other
text: A timeline from December 31 to March 1. An SEC filer evaluates events until its statements are issued on March 1, so a fire on February 25 is a subsequent event. Most other entities stop on February 20, when the statements are available to be issued, so for them the fire is not one.
slide: far/13.5/window
timeline 0..60 pad=130
- 0 w=300 December 31 ;; The year ends
- 38 w=400 February 20 ;; Available to be issued
- 50 ^ w=300 February 25 ;; The fire
- 60 w=300 March 1 ;; Issued
- span row=1 gray 0..38 Most other entities
- span row=2 green 0..60 SEC filers
```

State and local governments follow a similar rule under GASB subsequent events rules (eligible for testing since July 1, 2026): they evaluate events through the date the statements are available to be issued and disclose that date.

<MultipleChoice id="MCQ-FAR-00674">

Cub Entertainment is privately held and is not an SEC filer. Its December 31, Year 1, financial statements were complete, in a form that complies with GAAP, and approved by its board on March 3, Year 2, and sent to its bank on March 17, Year 2. Through what date should Cub evaluate subsequent events, and must it disclose that date, respectively?

- March 3, Year 2; no
  > The date is right, but the disclosure rule is the one for SEC filers. An entity that is not an SEC filer discloses the date through which it evaluated subsequent events and states that it is the date the statements were available to be issued.
- March 17, Year 2; no
  > This applies the SEC filer rule in full: evaluate through the date the statements are issued and do not disclose that date. Cub is not an SEC filer, so it uses the available-to-be-issued date and discloses it.
- March 17, Year 2; yes
  > The disclosure is right, but March 17 is the date the statements were issued to the bank. An entity that is not an SEC filer evaluates through the earlier date on which the statements were available to be issued.
- [o] March 3, Year 2; yes
  > On March 3 the statements were complete, complied with GAAP, and had every approval needed for issuance, so they were available to be issued. Cub evaluates events through that date and discloses it.

Under subsequent events rules, an SEC filer evaluates subsequent events through the date its financial statements are issued and need not disclose that date. Other entities, such as Cub, generally evaluate them through the date the statements are available to be issued, when they are complete in a form that complies with GAAP and all approvals for issuance have been obtained. They then disclose that date and whether it is the date the statements were issued or the date they were available to be issued. Cub's statements were available to be issued on March 3, Year 2, so its evaluation period ends on that date, and events after it fall outside these statements.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00675">

Polar Co., an SEC filer, accrued \$90,000 at December 31, Year 1, for a lawsuit over a customer's injury in November, Year 1. The board approved the Year 1 financial statements on February 20, Year 2. Polar settled the lawsuit for \$140,000 on February 25 and filed the statements in its Form 10-K on March 1, Year 2. What amount should Polar report as its liability for the lawsuit in its December 31, Year 1, balance sheet?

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

<Picture name="gavel" />

Bear Co.'s fiscal year ends December 31. On February 10, before the financial statements are issued, a court rules that Bear Co. must pay \$250,000 to settle a lawsuit filed in October. Bear Co. had accrued \$150,000 at year-end.

Because the lawsuit existed at December 31, this is a **Type I event**. Bear Co. increases the accrual by \$100,000 (\$250,000 - \$150,000), so the year-end statements report the \$250,000 liability:

```journal
Dr. Loss from litigation[lo]  100,000
    Cr. Estimated liability[l]        100,000
```

What matters is when the event behind the claim happened, not when the suit was filed. A December accident that leads to a suit filed in January is still a Type I event.

<RealExample logos="morgan-stanley" title="A cost added after the earnings were announced">

Announcing the year's earnings does not end the evaluation period. Morgan Stanley announced its 2014 earnings on January 20, 2015. On February 25, before it had filed its Form 10-K, it raised its legal reserves by \$2.8 billion, mostly for a settlement with the Department of Justice over old mortgage business. That business was years old at December 31, 2014, so the cost went into 2014. It took \$2.7 billion, or \$1.35 a share, off the income that the company had already announced ([Form 10-K for 2014](https://www.sec.gov/Archives/edgar/data/895421/000119312515071980/R32.htm)).

</RealExample>

<Picture name="new-roof" />

The rule is not only for lawsuits. Subsequent events rules also cover assets that turn out to be worth less, such as inventory, and **estimated liabilities** that are settled after year-end, when the settlement is the end of something that was already going on before it. The adjustment can go either way. Suppose that Bear Co. accrued \$50,000 at year-end for repairs done in December, and the final bill arrives in February for \$45,000. The liability at year-end, and the expense, both come down by \$5,000.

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

<MultipleChoice id="MCQ-FAR-01506">

Kodiak Corp. accrued \$60,000 at December 31, Year 1, for legal work done in November and \$85,000 for machine repairs finished in December. Before it issued its Year 1 financial statements, the final bills arrived: \$72,000 for the legal work and \$78,000 for the machines. Kodiak also paid \$15,000 to repair a truck damaged on January 9, Year 2. What amount of accrued liabilities for legal work and repairs should it report at December 31, Year 1?

- \$145,000
  > This leaves both estimates as they were at year-end. The bills are evidence of what Kodiak owed on December 31 for work already done, so the estimates change to match them.
- [o] \$150,000
  > Both bills are for work done in Year 1, so each accrual changes to its final amount, one up and one down: \$72,000 + \$78,000.
- \$157,000
  > This raises the accrual for the legal work but leaves the repairs at \$85,000. A recognized subsequent event can lower an estimated liability as well as raise it.
- \$165,000
  > This adds the \$15,000 for the truck. The truck was damaged in January, Year 2, so Kodiak owed nothing for it at December 31, Year 1.

A liability that is estimated at year-end and settled before the statements are issued is adjusted to the settlement when it is for something that had already happened by year-end. The legal work and the machine repairs were both finished in Year 1, so the final bills are recognized subsequent events. The adjustment goes either way: the legal accrual rises by \$12,000 and the repair accrual falls by \$7,000, for a total of \$72,000 + \$78,000 = \$150,000. The truck was damaged after year-end, so its repair is an expense of Year 2.

```journal
Dr. Legal expense[x] 12,000
    Cr. Accrued liabilities[l] 12,000
```

```journal
Dr. Accrued liabilities[l] 7,000
    Cr. Repairs expense[x] 7,000
```

```drawing
id: FIG-FAR-01485
# The final bills move the estimates both ways
text: A running total: Accrued, $145,000; legal work, plus $12,000; machine repairs, minus $7,000; reported, $150,000. The truck is not here: it was damaged in Year 2.
bridge h=360 min=130000 $
- (start) Accrued | 145000
- Legal work | +12000
- Machine // repairs | -7000
- (total) Reported | 150000
small The columns start at $130,000. The truck is not here: it was damaged in Year 2.
[phone]
table | Amount
- Accrued | $145,000
- Legal work | 12,000
- Machine repairs | (7,000)
- (total) Reported | $150,000
small The truck is not here: it was damaged in Year 2.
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

Income taxes are the trap in this list. A tax dispute about a prior-year position existed at year-end, so it looks like a Type I event. But income tax accounting rules measure tax positions and deferred taxes using the facts and the tax law in effect at the balance sheet date, and they record later changes in the period they occur. A settlement with the tax authority after year-end, or a new tax rate enacted after year-end, is therefore not recognized in the year-end statements; it is disclosed if significant.

<Picture name="ski-warehouse" />

On January 25, a fire destroys Polar Co.'s main warehouse, an uninsured loss of \$2,000,000. Polar Co.'s fiscal year ends December 31, and the financial statements have not yet been issued. The fire did not relate to conditions at December 31, so this is a **Type II event**. Polar Co. does **not** adjust its statements, but it **discloses** the event:

> _Subsequent Event Disclosure:_ On January 25, a fire destroyed the Company's main warehouse, resulting in an estimated uninsured loss of approximately \$2,000,000. This event occurred after the balance sheet date and is not reflected in the accompanying financial statements.

Move the same fire to December 28, and it is not a subsequent event at all. It happened before the year ended, so Polar Co. records the \$2,000,000 loss in that year, like any other loss of the year.

<RealExample logos="allstate" title="Wildfires just after year-end">

The size of the loss does not change the answer. In January 2025, wildfires destroyed or damaged thousands of homes and cars in southern California. Allstate, which insured some of them, had ended its year on December 31, 2024, and had not yet issued its statements. It estimated its losses at \$1.07 billion, after expected reinsurance, and disclosed them in a note rather than in its 2024 results ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/899051/000089905125000015/R11.htm)).

</RealExample>

<RealExample logos="1-800-flowers" title="A fire after year-end, and a note with no amount">

A company does not wait until it knows the amount. The year of 1-800-Flowers.com ended on June 28, 2026. On July 29, a fire at its building in Hebron, Ohio, damaged property, equipment, and inventory. Its report, signed on September 11, tells readers about the fire in a note, which gives no amount for the loss. The balance sheet did not change: "Because the event occurred after the balance-sheet date, no loss related to the fire has been recognized" ([Form 10-K for the year ended June 28, 2026](https://www.sec.gov/Archives/edgar/data/1084869/000108486926000029/R26.htm)).

</RealExample>

:::tip[Exam Tip]

Two customer bankruptcies after year-end can be treated differently. Ask **why** the customer failed. If the cause (a deteriorating financial condition) existed at year-end, adjust the allowance. If the cause arose afterward (a fire in January), disclose only.

:::

Take two ski shops that each owe Kodiak Corp. \$50,000 at December 31 and go bankrupt on January 20. One had lost money since the summer, so Kodiak adjusts its allowance at year-end. The other was doing well until a pipe burst in January and ruined its inventory, so Kodiak records nothing at year-end:

```drawing
id: FIG-FAR-00263
# Two bankruptcies on the same day, two different answers
text: Two customers that go bankrupt on January 20. The first had lost money since the summer, so its problem existed at year-end, and Kodiak adjusts the allowance. At the second, a pipe burst in January, so nothing was wrong at year-end, and Kodiak only discloses it.
slide: far/13.5/test/2
buckets h=260
- ![quiet-shop] It had lost money // since the summer
  - The problem existed at year-end
  - Type I: __adjust the allowance__
- ![broken-pipe] A pipe burst // in January
  - At year-end, nothing was wrong
  - Type II: __=yellow disclose only__
```

<RealExample logos="kodak" title="A customer failed in January, and the loss is December's">

<Picture name="failed-store" />

Kodak sold to Kmart on credit. Kmart [filed for bankruptcy](https://sec.gov/Archives/edgar/data/56824/000095012402001856/k69258e10-k.txt) on January 22, 2002, three weeks after Kodak's year had ended. Kodak's [report for 2001](https://www.sec.gov/Archives/edgar/data/0000031235/000003123502000002/ek10-k2001.txt) was not out yet: it is dated March 20. Kodak put a charge of \$20 million into the last quarter of 2001, "to provide for the potential uncollectible amounts due from Kmart". The case is older than today's rules for expected credit losses, but the question is the same: was the customer already in trouble at year-end?

</RealExample>

The subsequent events guidance itself no longer lists a customer's bankruptcy among its examples of recognized events. The [expected credit losses standard](https://storage.fasb.org/ASU%202016-13.pdf) took the example out. The answer for a customer like Kmart stays as it was: facts about that customer that were already there at year-end, such as falling sales or late payments, still go into the year-end allowance, even if the company learns of them later ([SEC staff remarks](https://www.sec.gov/news/speech/speech-vaughn-121018), December 2018). A change in expected losses that comes from something new after year-end does not.

<MultipleChoice id="MCQ-FAR-00677">

At December 31, Year 1, Bear Co. had a \$400,000 taxable temporary difference that will reverse by \$100,000 in each of Years 2 through 5. Enacted tax rates at that date were 25% for Year 2 and 20% for later years. On February 10, Year 2, before Bear issued its Year 1 financial statements, a 30% rate was enacted for Year 3 and later years. What amount should Bear report as its deferred tax liability in its December 31, Year 1, balance sheet?

- [o] \$85,000
  > The difference is measured at the rates enacted at December 31, Year 1, for the years in which it reverses: \$100,000 × 25% + \$300,000 × 20% = \$85,000.
- \$100,000
  > This applies the 25% rate to the whole difference. Deferred taxes use the enacted rate for each year in which the difference reverses, and the rate enacted at year-end for Year 3 and later was 20%.
- \$115,000
  > This applies the rate enacted in February, Year 2, to the reversals in Years 3 through 5: \$100,000 × 25% + \$300,000 × 30% = \$115,000. A change in tax law is recognized in the period that includes its enactment date, so the new rate affects Year 2, not Year 1.
- \$120,000
  > This applies the new 30% rate to the whole difference. The law was enacted after the balance sheet date, and even under the new law the Year 2 reversal is taxed at 25%.

Income taxes follow a special subsequent events rule. Income tax accounting rules measure deferred taxes using the tax law enacted at the balance sheet date and recognize the effect of a new law in the period that includes its enactment date. So the February rate change is a nonrecognized subsequent event: Bear measures the liability at the rates enacted at December 31, Year 1 (\$25,000 + \$60,000 = \$85,000) and discloses the change if it is significant. The effect of the new rate, \$300,000 × 10% = \$30,000, will be part of Bear's Year 2 income tax expense.

```drawing
id: FIG-FAR-01486
# The new tax rate waits for the year it is enacted
text: A bar. Tax on the $400,000 difference: $25,000 (Year 2, at 25%), $60,000 (years 3 to 5, at 20%) and $30,000 (new rate: Year 2 expense).
stack max=115000 Tax on the $400,000 difference
- gray 25000 $25,000 ;; Year 2, at 25%
- green 60000 $60,000 ;; Years 3 to 5, at 20%
- (hatch) 30000 $30,000 ;; New rate: Year 2 expense
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01507">

In February, Year 2, before issuing its Year 1 financial statements, Polar Co. received news about four customers that owed it money at December 31, Year 1. All four had paid Polar on time until then. Which of the following facts should change Polar's December 31, Year 1, allowance for credit losses?

- A customer's only factory was ruined by a flood on January 20, Year 2
  > The flood is a new event. It says nothing about the customer at December 31, Year 1, so any loss belongs to Year 2, and Polar discloses it if it is material.
- A customer lost its largest contract to a rival on February 2, Year 2
  > The contract was still in place at year-end. Losing it is a new development of Year 2, so it does not change what Polar should have expected to collect on December 31.
- A customer borrowed heavily on February 5, Year 2, to buy a competitor
  > The new debt may make the customer riskier, but it did not exist at December 31, Year 1. The change in expected losses belongs to Year 2.
- [o] A customer had been losing money and customers since July, Year 1
  > The trouble was there at December 31, Year 1, although Polar did not know it. Facts that existed at year-end go into the year-end allowance, even when the company learns of them later.

For the allowance, as for other estimates, ask when the condition arose, not when the company heard of it. A fact about a customer that already existed at the balance sheet date, such as falling sales or late payments to others, goes into the year-end allowance if the company learns of it before the statements are issued. The customer that had been losing money since July was in trouble at December 31, whether or not it was still paying Polar on time. The flood, the lost contract, and the new debt all arose in Year 2, so a change in expected losses that comes from them is recognized in Year 2 and disclosed in the Year 1 statements if material.

</MultipleChoice>

### Pro Forma Financial Data {/* #pro-forma-financial-data */}

<Picture name="bond" />

A note that describes a nonrecognized event in words is usually enough. Occasionally, though, an event after year-end is so significant that readers cannot judge it without numbers: a bond issue that doubles the company's debt, say, or an acquisition of a business larger than the company itself. For such an event, U.S. GAAP says the disclosure may best be made with **pro forma financial data**.

Pro forma data give effect to the event **as if it had occurred on the balance sheet date**. They are presented alongside the historical statements, not in place of them: the historical balance sheet still reports the company as it was at year-end, without the event. The entity may also consider supplementing the historical statements with full pro forma financial statements, often shown as an extra column beside the historical balance sheet.

On February 1, Year 2, Bear Co. issues \$5,000,000 of bonds for cash. At December 31, Year 1, Bear reported total liabilities of \$6,000,000 and cash of \$1,000,000. Bear's balance sheet still shows those amounts, because the bonds did not exist at year-end. If Bear judges the issue significant enough for pro forma data, it shows what the December 31, Year 1, balance sheet would have looked like had the bonds been issued that day: total liabilities of \$11,000,000 and cash of \$6,000,000.

```drawing
id: FIG-FAR-00264
# The bonds would almost double Bear's liabilities
text: Two pairs of columns for December 31, Year 1, in millions of dollars. Cash is $1 million as reported and $6 million pro forma. Total liabilities are $6 million as reported and $11 million pro forma.
slide: far/13.5/disclose/4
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
  > This gives effect to the bonds as of the start of the year. U.S. GAAP has pro forma data present the event as if it had occurred on the balance sheet date, December 31, Year 1.
- As if the bonds had been issued on March 20, Year 2
  > March 20, Year 2, is the date the statements were issued, the end of the evaluation period. Pro forma data are prepared as of the balance sheet date that the statements describe.
- As an adjustment to the December 31, Year 1, balance sheet
  > The bond issue is a nonrecognized subsequent event, so the historical statements are not adjusted. Pro forma data are presented alongside them.

The bonds were issued after the balance sheet date, so they are a nonrecognized subsequent event: Kodiak's December 31, Year 1, balance sheet does not include them. When an event is significant enough, U.S. GAAP says the disclosure may best be made with pro forma financial data that give effect to the event as if it had occurred on the balance sheet date. Kodiak's pro forma data therefore show the December 31, Year 1, balance sheet with \$40,000,000 more cash and \$40,000,000 more bonds payable, beside the unadjusted historical statements.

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

The stock dividend is the one Type II event in the table that changes a number in the statements. EPS for all periods presented is computed using the new share count, because a stock dividend or split changes the number of shares without changing the company's resources.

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

Panda Industries had 200,000 shares of common stock, its only equity securities, outstanding throughout Year 1, when it reported net income of \$660,000 and paid dividends of \$66,000. Before issuing its Year 1 financial statements on March 1, Year 2, Panda distributed a 10% stock dividend on January 20 and sold 30,000 new shares for cash on February 15. What amount should Panda report as basic earnings per share for Year 1?

- \$2.64
  > This also counts the 30,000 shares sold in February: \$660,000 ÷ 250,000. Selling shares after year-end is a new financing transaction that brings in resources, so it is disclosed but does not change the Year 1 share count.
- \$2.70
  > This subtracts the common dividends from net income: (\$660,000 - \$66,000) ÷ 220,000. Only preferred dividends reduce the income available to common shareholders; dividends on common stock are a distribution of that income.
- [o] \$3.00
  > The stock dividend is applied retroactively, so Year 1 EPS uses 220,000 shares: \$660,000 ÷ 220,000 = \$3.00.
- \$3.30
  > This uses the 200,000 shares outstanding during Year 1. A stock dividend distributed before the statements are issued is treated as if it had happened at the start of the year, so EPS uses the new share count.

The stock dividend and the share sale are both nonrecognized subsequent events, disclosed rather than recorded in Year 1. The stock dividend is the exception that still changes a number: it changes the share count without bringing in resources, so Year 1 EPS is computed on 200,000 × 1.10 = 220,000 shares. The February sale brought in cash, so it does not restate Year 1. Basic EPS is \$660,000 ÷ 220,000 = \$3.00.

```drawing
id: FIG-FAR-01487
# Free shares count back, and sold shares do not
text: A bar. Shares for Year 1 earnings per share: 220,000: 200,000 (outstanding in Year 1), 20,000 (stock dividend) and 30,000 (sold for cash).
stack max=250000 Shares for Year 1 earnings per share: 220,000
- gray 200000 200,000 ;; Outstanding in Year 1
- green 20000 20,000 ;; Stock // dividend
- (hatch) 30000 30,000 ;; Sold for // cash
```

</MultipleChoice>

### Gain Contingencies Resolved After Year-End {/* #gain-contingencies-resolved-after-year-end */}

<Picture name="handshake" />

The Type I rule has a one-sided limit. A lawsuit in which the company is the **defendant** is a loss contingency, and a settlement after year-end is evidence about an obligation that existed at the balance sheet date, so the accrual is adjusted. A lawsuit in which the company is the **plaintiff** is a gain contingency, and gain contingencies are not recognized until they are **realized**. A settlement reached after year-end is realized after year-end, so it is not recognized in the year-end statements, even though the suit existed at the balance sheet date. The company discloses it as a subsequent event, and the gain is recognized in the period of the settlement.

The asymmetry comes from the contingency rules themselves: reflecting a gain contingency in the statements might recognize income before it is realized, while a loss that existed at year-end belongs in the year-end statements once its amount is known.

Grizzly Inc. sued a competitor in Year 1 for infringing its patent. On February 10, Year 2, before Grizzly's Year 1 statements are issued, the competitor agrees to pay Grizzly \$300,000 to settle. Grizzly records no receivable and no gain at December 31, Year 1. It discloses the settlement in its Year 1 statements and recognizes the \$300,000 gain in Year 2. Had Grizzly been the defendant and agreed to pay \$300,000, it would have adjusted its Year 1 accrual.

```drawing
id: FIG-FAR-00265
# A loss goes back to Year 1, and a gain waits for Year 2
text: A timeline of two years. The parties settle for $300,000 on February 10, Year 2. If Grizzly pays, the loss is in Year 1. If Grizzly is paid, Year 1 has only a note, and the gain is in Year 2.
slide: far/13.5/trap/2
timeline 0..2 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- 1.22 w=620 February 10, Year 2 ;; They settle for $300,000
- span row=2 gray 0..1 If Grizzly pays: a loss
- span row=1 gray 0..1 If Grizzly is paid: only a note
- span row=1 green 1.22..2 Then the gain
```

<MultipleChoice id="MCQ-FAR-00681">

In February, Year 2, before Bear Co. issued its Year 1 financial statements, a court ordered it to pay a customer \$75,000 in a lawsuit over a product failure in November, Year 1. Bear will not appeal, and its draft statements accrue \$50,000 for the lawsuit. That month, a competitor agreed to pay Bear \$200,000 to settle a patent suit that Bear's counsel, at year-end, considered a probable win. What amounts should Bear report as litigation loss and litigation gain in its Year 1 income statement, respectively?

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

<Picture name="shareholders" />

A cash dividend becomes a liability on the date the board **declares** it, not on the record date or the payment date. That date decides how a dividend near year-end is reported.

A dividend declared on or before the balance sheet date is a liability at that date, reported as dividends payable, even if the record and payment dates fall in the next year. A dividend declared **after** the balance sheet date is a nonrecognized subsequent event, even when it is declared before the statements are issued and is paid out of the past year's earnings. At year-end the company had no obligation to pay it, so the balance sheet shows no liability, and the company discloses the declaration if it is material. Unlike a stock dividend, a cash dividend does not change the number of shares, so it does not restate earnings per share. The same declaration test explains why dividends in arrears on cumulative preferred stock are disclosed rather than accrued: until the board declares them, nothing is owed.

Bear Co. has 200,000 shares outstanding. On December 12, Year 1, its board declares a dividend of \$0.40 a share, payable January 10, Year 2, so Bear reports \$80,000 of dividends payable at December 31, Year 1. On January 25, Year 2, before the statements are issued, the board declares another \$0.40 dividend. That \$80,000 is not a liability at December 31, Year 1; Bear discloses it.

```drawing
id: FIG-FAR-00266
# At year-end, Bear owes one of the two dividends
text: A timeline from December of Year 1 to February of Year 2. The first dividend is declared on December 12 and paid on January 10, so it is an $80,000 liability at December 31. The second is declared on January 25, after year-end, so it is a liability only from that day.
slide: far/13.5/dividends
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

At December 31, Year 1, Panda Industries has 100,000 shares of common stock outstanding and \$20,000 of cumulative preferred dividends in arrears. Its board declared common dividends of \$0.50 a share on December 10, Year 1, to shareholders of record on January 2, Year 2, and of \$0.75 a share on January 20, Year 2, before the Year 1 statements were issued. What amount should Panda report as dividends payable in its December 31, Year 1, balance sheet?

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

<Picture name="handover" />

A long-lived asset is classified as held for sale only when a list of criteria is met, beginning with management's commitment to a plan to sell it. When the criteria are first met **after** the balance sheet date but before the statements are issued (or available to be issued), the decision is a new development, not evidence about year-end. U.S. GAAP therefore keeps the asset **held and used** in the year-end statements: it stays in property, plant, and equipment, is depreciated through year-end, and is not remeasured to fair value less costs to sell.

The plan is disclosed instead. The notes describe the facts and circumstances leading to the expected sale and its expected manner and timing. The asset is reclassified as held for sale in the period the criteria are met, when depreciation stops and the asset is measured at the lower of its carrying amount and its fair value less costs to sell.

Grizzly Inc. owns a warehouse with a carrying amount of \$900,000 at December 31, Year 1, and a fair value less costs to sell of \$750,000. On February 5, Year 2, before its Year 1 statements are issued, Grizzly's board commits to a plan to sell the warehouse, and all the held-for-sale criteria are met that day. Grizzly's December 31, Year 1, balance sheet reports the warehouse as held and used at \$900,000, and the notes describe the planned sale. Grizzly reclassifies the warehouse, and recognizes any write-down, in Year 2.

<MultipleChoice id="MCQ-FAR-00683">

On February 10, Year 2, before Polar Co. issued its Year 1 financial statements, its board committed to a plan to sell a plant, which met all the held-for-sale criteria that day. The plant had a carrying amount of \$600,000, a fair value of \$560,000, and costs to sell of \$40,000 at year-end and was not impaired under the test for assets held and used. What classification and amount should Polar report for the plant in its December 31, Year 1, balance sheet, respectively?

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

### Shares Issued After Year-End {/* #shares-issued-after-year-end */}

New shares can appear after year-end in two ways, and only one of them reaches back into last year's statements.

<Picture name="split-share" />

In a **stock split** or a **stock dividend**, nobody pays for the new shares. The same company is cut into more pieces, so EPS is restated for every period presented, as if the shares had always been there. A company that files with the SEC also gives the change retroactive effect in its balance sheet, which shows the new number of shares, and a note explains it and gives its date (under [SEC staff guidance](https://www.sec.gov/interps/account/sabcodet4.htm)).

In a **sale of shares**, the buyers bring in cash. That is new financing, a nonrecognized event. The year-end balance sheet shows neither the cash nor the shares, and the new shares are not in the year's EPS. The company discloses the sale if it matters.

<RealExample logos="amc" title="More new shares in January than there were in December">

The size of a sale does not change that. AMC Entertainment closed its books for 2020 on December 31. In January 2021, it sold 187 million new Class A shares for about \$597 million before fees. It had 173 million Class A shares outstanding at year-end, so it sold more than there had been. None of it is in the balance sheet for 2020. It is in a note called Subsequent Events ([Form 10-K for 2020](https://investor.amctheatres.com/sec-filings/all-sec-filings/content/0001411579-21-000006/0001411579-21-000006.pdf), Note 17).

```drawing
id: FIG-FAR-00267
# AMC sold more shares in a month than it had
text: Two columns of AMC's Class A shares, in millions. It had 173 million outstanding at December 31, 2020, and it sold 187 million in January 2021.
slide: far/13.6/shares/5
columns h=300
- (legend) gray Class A shares, in millions
- gray Outstanding, // December 31, 2020 | 173
- green Sold in // January 2021 | 187
```

</RealExample>

<MultipleChoice id="MCQ-FAR-01508">

Cub Entertainment, an SEC filer, had 500,000 shares of common stock outstanding throughout Year 1. On January 22, Year 2, it split its stock three for one, and on February 12, Year 2, it sold 200,000 new shares for cash. It issued its Year 1 financial statements on March 4, Year 2. What number of common shares outstanding should Cub report in its December 31, Year 1, balance sheet?

- 500,000 shares
  > This ignores the split because it came after year-end. An SEC filer gives a split that happens before the statements are issued retroactive effect in the balance sheet, so the old count is no longer used.
- 700,000 shares
  > This adds the shares sold in February and ignores the split, which is backward. The sale is new financing of Year 2, while the split only cuts the same company into more pieces.
- [o] 1,500,000 shares
  > The split is shown as if it had already happened at year-end: 500,000 × 3. The shares sold in February are left out, because the sale is a new transaction of Year 2.
- 1,700,000 shares
  > This also counts the 200,000 shares sold in February. Buyers paid cash for them after year-end, so neither the cash nor the shares are in the Year 1 balance sheet.

New shares reach back into the year-end statements only when nobody pays for them. In a stock split or a stock dividend, the company has the same resources in more pieces, so a company that files with the SEC shows the new count in its year-end balance sheet, explains the change in a note, and restates EPS for every period presented. A sale of shares brings in cash. It is a nonrecognized subsequent event, disclosed if material. Cub reports 500,000 × 3 = 1,500,000 shares at December 31, Year 1.

</MultipleChoice>

### Debt Refinanced or a Covenant Waived After Year-End {/* #debt-refinanced-or-waived-after-year-end */}

<Picture name="note-swap" />

Two events after year-end can change **where** a debt is shown in the year-end balance sheet, though not how much is owed. They have debt classification rules of their own, which are explained with [current liabilities](../liabilities/current-liabilities.md#current-vs-non-current-classification) and [debt covenants](../liabilities/long-term-liabilities-and-bonds.md#debt-covenants):

- **A short-term note is refinanced.** If the company replaces the note with long-term debt before the statements are issued (or available to be issued), the amount refinanced is noncurrent at year-end, although the new loan did not exist then. Any part paid from the company's own cash stays current.
- **A broken covenant is waived.** If the company broke a covenant by year-end, so that the lender could demand its money, the loan is current. It stays noncurrent if, before the statements are issued, the lender gives up that right for more than a year from the balance sheet date.

The end of the evaluation period is the deadline for both. A note refinanced the day after the statements are issued, with no financing agreement signed before then, was a current liability in them, and it stays one.

<MultipleChoice id="MCQ-FAR-01509">

At December 31, Year 1, Polar Co. owed a \$300,000 note due in February, Year 2, and a \$500,000 loan due in Year 6 that a broken covenant had made callable. Before issuing its Year 1 financial statements, Polar paid the note with \$220,000 from a new four-year loan and \$80,000 of its own cash, and the bank waived its right to call the \$500,000 loan until February 28, Year 3. What amount of the two debts is noncurrent at December 31, Year 1?

- \$220,000
  > This leaves the \$500,000 loan in current liabilities, as if the waiver did not count. The bank gave up its right to call the loan before the statements were issued, and for more than a year from the balance sheet date, so the loan stays noncurrent.
- \$500,000
  > This leaves the whole note in current liabilities, as if a refinancing after year-end never counted. Long-term debt replaced \$220,000 of the note before the statements were issued, so that part is noncurrent.
- [o] \$720,000
  > The \$220,000 of the note that long-term debt replaced, plus the \$500,000 loan, whose waiver runs for more than a year from the balance sheet date.
- \$800,000
  > This moves the whole note to noncurrent. Polar paid \$80,000 of it with its own cash, a current asset, so that part was not refinanced and stays current.

Two events after year-end can change where a debt is shown in the year-end balance sheet, though not how much is owed. A short-term note that is refinanced with long-term debt before the statements are issued is noncurrent, up to the amount refinanced: \$220,000. A loan that a broken covenant made callable stays noncurrent if, before the statements are issued, the lender waives its right to demand repayment for more than one year from the balance sheet date. The waiver runs to February 28, Year 3, about 14 months, so the \$500,000 is noncurrent. Polar reports \$720,000 as noncurrent and \$80,000 as current, and it still owes \$800,000 at year-end.

```drawing
id: FIG-FAR-01488
# Only the part paid in cash is current
text: A bar. The two debts: $800,000: $500,000 loan (waived for 14 months), $220,000 of the note (refinanced) and $80,000 (paid in cash).
stack max=800000 The two debts: $800,000
- green 500000 $500,000 loan ;; Waived for 14 months
- green 220000 $220,000 of the note ;; Refinanced
- gray 80000 $80,000 ;; Paid in cash
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01510">

Sloth Security, an SEC filer, owed a \$400,000 note due March 20, Year 2. On March 6, Year 2, the day after it issued its Year 1 financial statements, it replaced the note with a four-year loan. It had intended to do so since November but had signed no financing agreement. How should Sloth classify the note in its December 31, Year 1, balance sheet?

- [o] Current, because it was replaced after the statements were issued
  > The deadline is the day the statements are issued. By March 5, Sloth had neither replaced the note nor signed a financing agreement, so it had not shown that it could refinance the note.
- Current, because no event after year-end can change a classification
  > The classification is right, but the reason is not. A refinancing after year-end does make a note noncurrent when it happens before the statements are issued.
- Noncurrent, because it was replaced before the date it was due
  > The due date is not the deadline. What counts is whether the note was refinanced before the statements were issued, and this one was refinanced a day too late.
- Noncurrent, because Sloth intended at year-end to replace it
  > Intent alone is not enough. Sloth also has to show, before the statements are issued, that it is able to refinance the note, by doing it or by signing a qualifying financing agreement.

A short-term note is noncurrent at year-end if the company intends to refinance it on a long-term basis and shows that it can, either by refinancing it or by signing a qualifying financing agreement, before the statements are issued (or available to be issued). Sloth had the intent, but on March 5, Year 2, when it issued its statements, it had done neither. The loan of March 6 falls outside the evaluation period, so the note was a current liability in the Year 1 statements, and it stays one.

```drawing
id: FIG-FAR-01489
# One day too late to make the note noncurrent
text: A timeline. November: Plans to refinance. December 31: Year-end. March 5: Statements issued. March 6: Refinances. March 20: The note is due. A period: Time to refinance or sign for it.
timeline 0..4 pad=130
- 0 w=300 November ;; Plans to refinance
- 1 w=300 December 31 ;; Year-end
- 2 w=300 March 5 ;; Statements issued
- 3 w=300 March 6 ;; __=yellow Refinances__
- 4 w=300 March 20 ;; The note is due
- span green 0..2 Time to refinance or sign for it
```

</MultipleChoice>

### Worked Example: Ten Events After Year-End {/* #ten-events-after-year-end */}

Panda Industries makes bicycles and files with the SEC. Its year ends on December 31, and it issues its Year 1 statements on March 12, Year 2. The draft shows net income of \$990,000, current assets of \$1,665,000, and current liabilities of \$1,425,000. Panda had 225,000 shares outstanding all year and no preferred stock. Ignore income taxes.

```drawing
id: FIG-FAR-00268
# Ten events, and the day the statements are issued
text: A timeline from December 31 to March 31. A bike shop fails on January 8, a store burns down on January 15, old bikes are sold on January 22, and a lawsuit is settled on January 30. A bill for repairs comes on February 3, the stock is split on February 10, new shares are sold on February 17, and a new loan replaces a note on February 24. The bank gives up a right on March 5, and the statements are issued on March 12. Another lawsuit is settled on March 31, after that.
slide: far/13.6/plan/2
timeline 0..11 pad=130
- 0 w=230 December 31 ;; Year-end
- 1 ^ w=250 January 8 ;; A bike shop fails
- 2 w=230 January 15 ;; A store burns down
- 3 ^ w=250 January 22 ;; Old bikes are sold
- 4 w=230 January 30 ;; A lawsuit is settled
- 5 ^ w=250 February 3 ;; A bill for repairs
- 6 w=230 February 10 ;; A stock split
- 7 ^ w=250 February 17 ;; New shares are sold
- 8 w=230 February 24 ;; A new loan
- 9 ^ w=250 March 5 ;; The bank gives up a right
- 10 w=230 March 12 ;; __Statements issued__
- 11 ^ w=230 March 31 ;; Another lawsuit
```

| | Event | What Panda does with Year 1 |
|---:|---|---|
| 1 | January 8: A bike shop that had been behind on its payments since the summer files for bankruptcy. It owes \$50,000, and Panda expects to collect none of it. The allowance has \$10,000 for it. | Adjust: \$40,000 more credit loss |
| 2 | January 15: A fire destroys the store of another customer, which had always paid on time. It owes \$70,000 and cannot pay. | Disclose |
| 3 | January 22: Panda sells last year's bicycles for \$65,000, net of selling costs. They cost \$90,000, and their price had been dropping since September. | Adjust: write inventory down by \$25,000 |
| 4 | January 30: A lawsuit over a rider's injury in October is settled for \$130,000. Panda had accrued \$100,000. | Adjust: \$30,000 more loss |
| 5 | February 3: The final bill for repairs to the roof in December is \$45,000. Panda had accrued \$50,000. | Adjust: \$5,000 less expense |
| 6 | February 10: Panda splits its stock two for one. | Disclose, and restate EPS and the number of shares |
| 7 | February 17: Panda sells 100,000 new shares for \$3,000,000. | Disclose |
| 8 | February 24: Panda borrows \$250,000, all due in five years. With that and \$50,000 of its own cash, it pays a \$300,000 note that was due on March 1. | Move \$250,000 of the note to noncurrent |
| 9 | March 5: The bank gives up, until March 31, Year 3, its right to call a \$400,000 loan due in Year 5. Panda had broken a covenant at year-end, so the draft shows the loan as current. | Move the loan back to noncurrent |
| 10 | March 31: A second lawsuit, over a crash in November, is settled for \$35,000. Panda had accrued \$20,000, its best estimate. | Nothing: the statements are out |

Four events change the income statement. Each one is evidence about something that was already there on December 31. (If the price of the bicycles had first dropped in January, that loss would belong to Year 2.)

```journal
Dec 31, Year 1
Dr. Credit loss expense[x] 40,000
    Cr. Allowance for credit losses[ca] 40,000
```

```journal
Dec 31, Year 1
Dr. Cost of goods sold[x] 25,000
    Cr. Inventory[a] 25,000
```

```journal
Dec 31, Year 1
Dr. Loss from litigation[lo] 30,000
    Cr. Estimated liability[l] 30,000
```

```journal
Dec 31, Year 1
Dr. Accrued liabilities[l] 5,000
    Cr. Repairs expense[x] 5,000
```

Net income is \$990,000 - \$40,000 - \$25,000 - \$30,000 + \$5,000 = **\$900,000**.

The fire, the split, and the new shares go into the notes, in words such as these:

> _Subsequent events:_ On January 15, Year 2, a fire destroyed the store of a customer that owed the Company \$70,000 at December 31, Year 1. The Company does not expect to collect that amount. On February 17, Year 2, the Company sold 100,000 shares of common stock for \$3,000,000 in cash. Neither event is reflected in the accompanying financial statements.
>
> _Stock split:_ On February 10, Year 2, the Company split its common stock two for one. All share and per-share amounts reflect the split.

<Picture name="bank-waits" />

The notes about debt say what happened there too: the terms of the new loan, and the amount and the length of the bank's waiver.

The last lawsuit is the same kind of event as the first one. Only the date is different. It was settled after the statements were issued, so the extra \$15,000 is a change in estimate, a loss of Year 2. It is not an error, because \$20,000 was the best estimate that Panda could make with what it knew.

```drawing
id: FIG-FAR-00269
# The same kind of lawsuit, on two sides of one date
text: A timeline from Year 1 to March 31, Year 2. The first rider is hurt in October and the lawsuit is settled on January 30, before the statements are issued on March 12, so the rest of the loss goes in Year 1. The second rider is hurt in November and the lawsuit is settled on March 31, after that date, so the rest of the loss goes in Year 2.
timeline 0..10 pad=130
- 0 w=260 October ;; The first rider is hurt
- 1.6 ^ w=260 November ;; The second rider is hurt
- 3.4 w=240 December 31 ;; Year-end
- 5.2 ^ w=300 January 30 ;; The first is settled: __Year 1__
- 7.6 w=260 March 12 ;; Statements issued
- 10 ^ w=300 March 31 ;; The second is settled: __=yellow Year 2__
```

Here is what the events did to the draft:

| | Draft | Final |
|---|---:|---:|
| Net income | \$990,000 | \$900,000 |
| Shares in basic EPS | 225,000 | 450,000 |
| Basic EPS | \$4.40 | \$2.00 |
| Current assets | \$1,665,000 | \$1,600,000 |
| Current liabilities | \$1,425,000 | \$800,000 |
| Current ratio | 1.17 | 2.00 |

- **EPS:** \$900,000 ÷ 450,000 = \$2.00. The split doubles the shares, and the 100,000 shares sold in February are left out. Counting them would give \$900,000 ÷ 550,000 = \$1.64.
- **Current assets:** \$1,665,000 - \$40,000 of receivables - \$25,000 of inventory = \$1,600,000.
- **Current liabilities:** \$1,425,000 - \$250,000 of the note - \$400,000 of the loan + \$30,000 for the lawsuit - \$5,000 for the roof = \$800,000.

```drawing
id: FIG-FAR-00270
# Most of the fall in current liabilities is the two debts
text: A bridge of current liabilities at December 31, Year 1. The draft has $1,425,000. The part of the note that was refinanced takes off $250,000, and the bank's loan takes off $400,000. The lawsuit adds $30,000, and the repairs take off $5,000. The final amount is $800,000.
slide: far/13.6/result/3
bridge h=400 $
- (start) Draft | 1425000
- The note | -250000
- The bank's loan | -400000
- Lawsuit | +30000
- Repairs | -5000
- (total) Final | 800000
[phone]
stack max=1425000 In the draft: $1,425,000
- gray 250000 $250,000 ;; The note
- gray 400000 $400,000 ;; The loan
- green 775000 $775,000 ;; The rest
stack max=1425000 In the end: $800,000
- green 800000 $800,000 ;; The rest, with the lawsuit and the repairs
```

<MultipleChoice id="MCQ-FAR-01511">

Panda Industries' draft December 31, Year 1, balance sheet shows current assets of \$900,000 and current liabilities of \$600,000. In February, Year 2, before the statements were issued, a customer that had been failing since August went bankrupt, owing \$60,000 that Panda will not collect and had not allowed for. Panda also replaced a \$200,000 note due in March with a five-year loan and sold new shares for \$500,000. What amount of working capital should Panda report at year-end?

- \$240,000
  > This leaves the \$200,000 note in current liabilities. Long-term debt replaced it before the statements were issued, so it is noncurrent at year-end.
- [o] \$440,000
  > Current assets fall by the \$60,000 receivable to \$840,000, and current liabilities fall by the refinanced \$200,000 to \$400,000. The sale of shares changes nothing at year-end.
- \$500,000
  > This leaves the customer's \$60,000 in receivables. The customer was already failing at year-end, so the bankruptcy is evidence of a loss that belongs in Year 1.
- \$940,000
  > This adds the \$500,000 from the new shares. Panda received that cash in February, Year 2, so it was not an asset at December 31, Year 1.

Each event needs its own answer. The customer's trouble began in August, so its bankruptcy is a recognized subsequent event, and Panda raises its allowance by \$60,000: \$900,000 - \$60,000 = \$840,000 of current assets. The note was refinanced with long-term debt before the statements were issued, so it moves to noncurrent liabilities: \$600,000 - \$200,000 = \$400,000 of current liabilities. The sale of shares is new financing of Year 2, which is disclosed if material. Working capital is \$840,000 - \$400,000 = \$440,000.

```drawing
id: FIG-FAR-01490
# Two of the three events change working capital
text: A table. Draft, Current assets: $900,000; Current liabilities: $600,000. Bankrupt customer, Current assets: (60,000). Note refinanced, Current liabilities: (200,000). New shares, Current assets: None; Current liabilities: None. Year-end, Current assets: $840,000; Current liabilities: $400,000.
table | Current assets | Current liabilities
- Draft | $900,000 | $600,000
- Bankrupt customer | (60,000) |
- Note refinanced | | (200,000)
- New shares | None | None
- (total) Year-end | $840,000 | $400,000
[phone]
table Current | Assets | Liabilities
- Draft | $900,000 | $600,000
- Bankruptcy | (60,000) |
- New loan | | (200,000)
- New shares | None | None
- (total) Year-end | $840,000 | $400,000
```

</MultipleChoice>

---

## Reissued and Revised Financial Statements {/* #reissued-and-revised-financial-statements */}

<Picture name="weigh-dates" />

Financial statements are sometimes **reissued** after they were first issued, for example when they are included in a later filing or presented again as comparative statements. In reissued statements, the entity does **not** recognize events that occurred between the original issuance date (or available-to-be-issued date) and the reissuance date, unless GAAP or regulatory requirements call for the adjustment.

Say that a company's statements for the year ended December 31 are issued on March 1 and reissued on September 1. The reissued statements still reflect the events through March 1, and they do not recognize what happened after it.

```drawing
id: FIG-FAR-00271
# Reissuing the statements does not open the window again
text: A timeline. The year ends on December 31, the statements are issued on March 1, and they are issued again on September 1. Type I events from December 31 to March 1 are recognized. Events from March 1 to September 1 are not.
slide: far/13.5/again
timeline 0..8 pad=130
- 0 w=320 December 31 ;; The year ends
- 2 w=300 March 1 ;; Issued
- 8 w=320 September 1 ;; Reissued
- span green 0..2 Evaluated
- span gray 2..8 Not recognized in the reissued statements
```

**Revised** financial statements, such as statements restated to correct an error or retrospectively adjusted for a change in accounting principle, are a form of reissued statements. Under U.S. GAAP, disclosure of subsequent-events evaluation dates for reissued or revised financial statements follows the same SEC versus non-SEC split:

- **Non-SEC entities:** When financial statements are revised and reissued, an entity that is not an SEC filer must disclose **both** (1) the date through which subsequent events were evaluated for the **original** financial statements (stating whether that was the issued or available-to-be-issued date) and (2) the date through which subsequent events were evaluated for the **revised or reissued** financial statements. For example, if a private company's original Year 1 statements were available to be issued on March 1, Year 2, and revised statements correcting an error were available to be issued on September 1, Year 2, the revised statements disclose both March 1 and September 1.
- **SEC filers:** An SEC filer does **not** disclose the date through which subsequent events were evaluated in either its original financial statements or its reissued or revised financial statements.

<MultipleChoice id="MCQ-FAR-00684">

Grizzly Inc.'s Year 1 financial statements, issued on March 5, Year 2, included a \$60,000 accrual, its best estimate, for a lawsuit over a Year 1 accident. On June 10, Year 2, Grizzly settled the lawsuit for \$80,000. In September, it reissued the statements, which no GAAP or regulatory requirement calls for adjusting. In which period should Grizzly recognize the additional \$20,000 loss?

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

Sloth Security, which is not an SEC filer, accrued \$100,000 in its draft Year 1 financial statements for a lawsuit over an accident in December, Year 1, and settled it for \$130,000 on February 25, Year 2. The statements were complete under GAAP and approved for issuance on March 6, Year 2, and sent to its bank on March 15. On March 10, a customer that owed \$50,000, with no allowance, filed for bankruptcy because of difficulty that existed at year-end. By what amount should Sloth reduce its draft Year 1 pretax income?

- \$0
  > This treats the settlement as a new event because it came after year-end. The accident happened in December, Year 1, so the settlement is evidence about an obligation that existed at the balance sheet date.
- [o] \$30,000
  > The February 25 settlement falls within the evaluation period and raises the Year 1 accrual by \$30,000. The bankruptcy came after March 6, when the statements were available to be issued, so it falls outside the period.
- \$80,000
  > This also records the customer's bankruptcy, evaluating events through March 15, when the statements went to the bank. An entity that is not an SEC filer evaluates through the date its statements are available to be issued, March 6.
- \$130,000
  > This records the whole settlement as a new loss. The draft statements already include the \$100,000 accrual, so only the \$30,000 increase is added.

Sloth is not an SEC filer, so its evaluation period ends on March 6, Year 2, when the statements were available to be issued. The February 25 settlement falls within that period and relates to a Year 1 accident, so it is a recognized subsequent event: Sloth increases its accrual by \$130,000 - \$100,000 = \$30,000. The March 10 bankruptcy would have been a recognized event, since the customer's difficulty existed at year-end, but it occurred after the evaluation period ended, so it does not affect these statements.

```drawing
id: FIG-FAR-01491
# The bankruptcy comes after the window has closed
text: A timeline. December 31: Year-end. February 25: Settles: $30,000 more. March 6: Available to be issued. March 10: Customer's bankruptcy. March 15: Sent to the bank. A period: Events that count.
timeline 0..4 pad=130
- 0 w=300 December 31 ;; Year-end
- 1 w=300 February 25 ;; Settles: $30,000 more
- 2 w=300 March 6 ;; Available to be issued
- 3 w=300 March 10 ;; Customer's bankruptcy
- 4 w=300 March 15 ;; Sent to the bank
- span green 0..2 Events that count
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00686">

On February 5, Year 2, before Kodiak Partners issued its Year 1 financial statements, a customer that owed it \$80,000 at year-end filed for bankruptcy because of difficulties that began in the third quarter of Year 1. The trustee expects unsecured creditors, including Kodiak, to receive 25% of their claims. Kodiak's \$30,000 allowance for credit losses is adequate for its other receivables of \$600,000 but includes nothing for this customer. By what amount should Kodiak increase the allowance at December 31, Year 1?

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

At December 31, Year 3, Bear Co. had a \$40,000 liability for unrecognized tax benefits from a Year 1 tax position under examination. On February 15, Year 4, Bear settled the position with the taxing authority for \$25,000, and on March 10, Year 4, it issued its Year 3 financial statements. What amount should Bear report as its liability for unrecognized tax benefits in its December 31, Year 3, balance sheet?

- \$0
  > This treats the position as settled at year-end. At December 31, Year 3, the examination was still open, so the liability stays on the Year 3 balance sheet.
- \$15,000
  > This is the reduction the settlement produces. That reduction is recognized in Year 4, the period of the settlement, not in the Year 3 balance sheet.
- \$25,000
  > This adjusts the liability to the settlement amount, as for a lawsuit that existed at year-end. Income taxes follow a special rule: a settlement after year-end is recognized in the period it occurs.
- [o] \$40,000
  > Income tax accounting rules measure tax positions on the information available at the balance sheet date, so the February settlement does not change the Year 3 liability; Bear discloses it if significant.

Although the tax position existed at year-end, income tax accounting rules require uncertain tax positions to be measured using the information available at the reporting date and the effect of a later settlement to be recognized in the period of the settlement. The February settlement is therefore a nonrecognized subsequent event. Bear reports the \$40,000 liability at December 31, Year 3, discloses the settlement if significant, and recognizes the \$15,000 benefit in its Year 4 income tax expense.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00688">

In February, Year 2, before issuing its Year 1 financial statements, Grizzly Inc. learned that an employee had recorded \$45,000 of fictitious credit sales, with no cost of goods sold, in December, Year 1. A market decline that month reduced the fair value of its equity securities \$30,000 below their December 31, Year 1, value. By what amount should Grizzly reduce its draft Year 1 pretax income?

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

Polar Co. is not an SEC filer. Its Year 1 financial statements were available to be issued on March 3, Year 2, and revised statements correcting an error were available to be issued on August 20, Year 2. In the revised statements, which date or dates should Polar disclose as those through which it evaluated subsequent events?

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
