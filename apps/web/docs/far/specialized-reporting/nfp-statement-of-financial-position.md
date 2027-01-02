---
uid: far-nfp-statement-of-financial-position
description: "A worked not-for-profit statement of financial position, from the facts and adjusting entries to the finished page. Free FAR chapter with practice questions."
---

# Worked Example: NFP Statement of Financial Position

<Picture name="nature-center" />

A not-for-profit's statement of financial position looks like a business balance sheet with one important change: where a business reports owners' equity, a nongovernmental not-for-profit entity (NFP) reports **net assets**, split by whether donors have restricted them (**ASC 958**). The FAR blueprint asks you to prepare one from a trial balance and supporting documents, adjust it to correct errors, and spot amounts that disagree with the source records, which is the shape of a task-based simulation. This chapter works one from start to finish: a short recap of what the statement must show, a trial balance and eight supporting documents for a wildlife sanctuary, an adjusting entry for each error, the finished statement and its liquidity note, and the checks and traps that catch candidates. The underlying rules are in [Not-for-Profit Accounting](./not-for-profit-financial-statements.md).

---

## What the Statement Must Show {/* #what-the-statement-must-show */}

The statement of financial position gives donors, grantors, creditors, and other readers information about the NFP's **liquidity**, its **financial flexibility**, and the relationship between its assets and liabilities. It focuses on the organization as a whole, so it reports total assets, total liabilities, and **total net assets**, with net assets in two classes:

- **Net assets without donor restrictions**, including any amounts the governing board has designated for a purpose. A board designation is an internal decision the board can reverse, so it never moves resources into the restricted class. Designations may be shown on the face of the statement or in the notes.
- **Net assets with donor restrictions**, including purpose restrictions, time restrictions (such as the implied time restriction on a pledge due in a later period), and perpetual endowments. The nature and amounts of the restrictions are disclosed on the face or in the notes.

<RealExample logos="wikipedia, american-heart-association" title="With and without donor restrictions">

The mix depends on the donors, as two statements dated June 30, 2026, show.

The Wikimedia Foundation, the nonprofit behind Wikipedia, had [about \$329 million of net assets](https://upload.wikimedia.org/wikipedia/foundation/b/b3/Wikimedia_Foundation_FY26_Audit_Report_Final.pdf), nearly all of it without donor restrictions.

The American Heart Association had [about \$1.59 billion](https://www.heart.org/-/media/Annual-Report/2025-2026-Annual-Report-Files/FY_25_26_American_Heart_Association_Audited_Financial_Statements.pdf?sc_lang=en), and more than half of it came with donor restrictions.

The percentages are our own arithmetic:

```drawing
id: FIG-FAR-00320
# Two nonprofits, and two different mixes
text: Two bars of net assets on June 30, 2026. At the Wikimedia Foundation, 99% is without donor restrictions and 1% is with them. At the American Heart Association, 43% is without donor restrictions and 57% is with them.
slide: far/15.1/classes/5
stack max=100 The Wikimedia Foundation
- gray 99 99% ;; Without donor restrictions
- green 1 1% ;; With donor restrictions
stack max=100 The American Heart Association
- gray 43 43% ;; Without donor restrictions
- green 57 57% ;; With donor restrictions
```

</RealExample>

<Picture name="cash" />

Liquidity shows up in two places. The statement or its notes show how near each asset is to cash and each liability to payment: most NFPs sequence assets and liabilities in that order, and some classify them as current and noncurrent instead. Cash and other assets that donors have limited to long-term purposes, such as an endowment gift, are kept apart from cash available for current use. Then every NFP discloses, in the notes, qualitative information on how it manages its liquid resources and quantitative information on the financial assets available to meet cash needs for general expenditures within one year of the balance sheet date.

<MultipleChoice id="MCQ-FAR-00749">

Polar University is a nongovernmental, not-for-profit entity. Which of the following must Polar report on the face of its statement of financial position, rather than in the notes?

- [o] The amount of each class of net assets and of total net assets
  > The statement focuses on the organization as a whole and must show total assets, total liabilities, and total net assets, with amounts for net assets with and without donor restrictions.
- A classification of its assets and liabilities as current and noncurrent
  > Classification is optional. Polar may instead sequence assets by nearness to cash and liabilities by nearness to payment, or give the liquidity information in the notes.
- The amounts of net assets its board has designated for specific uses
  > Board designations may be shown on the face of the statement or disclosed in the notes. Either way, they remain part of net assets without donor restrictions.
- The nature and amount of each type of donor restriction on net assets
  > The nature and amounts of donor restrictions may be presented on the face of the statement or in the notes.

U.S. GAAP for not-for-profit entities requires the statement of financial position to report total assets, total liabilities, and total net assets, and to split net assets into the two classes, with and without donor restrictions. Several other items must be reported but may go either on the face or in the notes: the nature and amounts of donor restrictions, the amounts and purposes of board designations, and information about liquidity, which can come from sequencing, from a current and noncurrent classification, or from the notes.

</MultipleChoice>

---

## The Facts {/* #the-facts */}

Grizzly Wildlife Fund runs a sanctuary that rescues and rehabilitates injured bears. It is a nongovernmental NFP with a December 31 year-end. Its bookkeeper has posted the year's transactions and prepared the unadjusted trial balance below. Revenue and expense accounts have not been closed. The two net asset accounts hold the January 1 balances plus two entries posted directly to them during 2026: a \$70,000 release of restrictions for the rescue program, which was correct, and the board designation described in document 8, which was not.

**Grizzly Wildlife Fund: Unadjusted Trial Balance, December 31, 2026**

| Account | Debit | Credit |
|---|---:|---:|
| Cash and cash equivalents | \$614,000 | |
| Accounts receivable | 30,000 | |
| Pledges receivable | 300,000 | |
| Prepaid expenses | 15,000 | |
| Investments | 900,000 | |
| Land | 250,000 | |
| Buildings and equipment | 1,400,000 | |
| Accumulated depreciation | | \$480,000 |
| Accounts payable and accrued expenses | | 85,000 |
| Note payable | | 400,000 |
| Net assets without donor restrictions | | 2,010,000 |
| Net assets with donor restrictions | | 220,000 |
| Contributions without donor restrictions | | 820,000 |
| Contributions with donor restrictions | | 340,000 |
| Membership dues | | 186,000 |
| Program service fees | | 220,000 |
| Investment return | | 28,000 |
| Program services expense | 980,000 | |
| Management and general expense | 190,000 | |
| Fundraising expense | 110,000 | |
| **Totals** | **\$4,789,000** | **\$4,789,000** |

<Picture name="level-but-wrong" />

A balanced trial balance proves only that debits equal credits. The year-end file holds eight documents, and each one reveals a problem:

1. **Pledge agreement.** On December 31, 2026, Panda Industries signed an unconditional pledge of \$300,000 toward a new bear enclosure, payable \$100,000 on each December 31 from 2027 through 2029. The bookkeeper debited pledges receivable and credited contributions with donor restrictions for \$300,000. The controller expects 5% of the pledge to go uncollected and discounts pledges at 5%. The present value factors at 5% are 0.9524, 0.9070, and 0.8638 for one, two, and three years, or 2.7232 in total.
2. **Broker statement.** The investments, none of them donor-restricted, cost \$900,000 and have a fair value of \$960,000 at December 31. The trial balance carries them at cost.
3. **Deed and appraisal.** In October a neighboring rancher donated 40 acres of land next to the sanctuary, with no conditions or restrictions. An independent appraisal puts its fair value at \$180,000. Nothing was recorded.
4. **Grant letter.** Kodiak Foundation awarded a \$120,000 grant for general operations, payable only if Grizzly earns accreditation from the national sanctuary accrediting body by June 30, 2027. Any amount advanced must be returned if Grizzly does not. Kodiak advanced \$60,000 in November, and the bookkeeper credited contributions without donor restrictions.
5. **Membership records.** Members pay dues for the calendar year and receive free admission, a quarterly magazine, and gift shop discounts worth about what they pay. In December, members paid \$36,000 of dues for 2027, which the bookkeeper credited to membership dues.
6. **Gift agreement.** On December 22, the Ursa Family Trust gave \$200,000 in cash to establish a permanent endowment, with the investment return to be used for animal care. The cash sits in Grizzly's bank account awaiting investment, and the bookkeeper credited contributions without donor restrictions.
7. **Equipment invoice.** A \$50,000 gift received in 2025, still included in net assets with donor restrictions, was restricted to buying a digital X-ray unit. In September 2026 Grizzly bought one for \$58,000 and placed it in service. The bookkeeper recorded the purchase but no release of the restriction.
8. **Board minutes.** In June the board designated \$150,000 of investments as a reserve for buying more land. The bookkeeper recorded the designation by debiting net assets without donor restrictions and crediting net assets with donor restrictions.

<Picture name="jar-tagged" />

Apart from these items, net assets with donor restrictions consist of \$20,000 left from a gift for the rescue program and a \$40,000 gift for education programs received in 2026. Both are unspent and held in cash.

Before reading on, try the adjustments yourself: for each document, decide what is wrong, which accounts change, and which class of net assets is affected.

---

## Adjusting Entries {/* #adjusting-entries */}

The entries follow the statement's own order: assets first, then liabilities, then the split of net assets between the two classes.

```drawing
id: FIG-FAR-00321
# Eight documents, and three questions
text: The eight documents, sorted by the question that each one raises. Is it the right amount? The pledge agreement, the broker statement, and the deed and appraisal. Is it revenue yet? The grant letter and the membership records. Is it in the right class? The gift agreement, the equipment invoice, and the board minutes.
slide: far/15.6/trial/4
buckets h=190
- ![calculator-tape] Right amount?
  - 1. Pledge agreement
  - 2. Broker statement
  - 3. Deed and appraisal
- ![hourglass] Revenue yet?
  - 4. Grant letter
  - 5. Membership records
- ![signpost] Right class?
  - 6. Gift agreement
  - 7. Equipment invoice
  - 8. Board minutes
```

### 1. Discount and Allowance on the Multi-Year Pledge {/* #1-discount-and-allowance-on-the-multi-year-pledge */}

An unconditional promise to give is recognized when it is made. One that will be collected over several years is measured at the present value of the cash the NFP expects to receive. Grizzly expects to collect 95% of each installment, or \$95,000 a year, so the pledge is worth \$258,704 today (\$95,000 × 2.7232). The receivable stays at its \$300,000 face amount, reduced by a \$15,000 allowance for uncollectible pledges (5% of \$300,000) and a \$26,296 discount (\$285,000 of expected collections less their \$258,704 present value). The bookkeeper chose the right class: the cash arrives in later years and is restricted to the enclosure, so the revenue is with donor restrictions. Only the amount was wrong.

```drawing
id: FIG-FAR-00322
# The later the installment, the less it is worth today
text: Three stacked columns, one for each $100,000 installment. The first is worth $90,478 today, after $4,522 of discount and $5,000 that Grizzly does not expect to collect. The second is worth $86,165, after $8,835 and $5,000. The third is worth $82,061, after $12,939 and $5,000. Together they are worth $258,704.
slide: far/15.6/pledge/2
columns h=460 $ stacked
- (legend) green Present value: $258,704
- (legend) gray Discount: $26,296
- (legend) dark Not expected: $15,000
- Due in // 2027 | 90478 | 4522 | 5000
- Due in // 2028 | 86165 | 8835 | 5000
- Due in // 2029 | 82061 | 12939 | 5000
[phone]
stack max=100000 $100,000 due in 2027
- green 90478 $90,478 ;; Present value
- gray 9522 $9,522 ;; Discount and allowance
stack max=100000 $100,000 due in 2028
- green 86165 $86,165 ;; Present value
- gray 13835 $13,835 ;; Discount and allowance
stack max=100000 $100,000 due in 2029
- green 82061 $82,061 ;; Present value
- gray 17939 $17,939 ;; Discount and allowance
```

```journal
Dr. Contributions with donor restrictions[r] 41,296
    Cr. Allowance for uncollectible pledges[ca] 15,000
    Cr. Discount on pledges receivable[ca] 26,296
```

<MultipleChoice id="MCQ-FAR-00750">

On December 31, Year 1, Kodiak Corp. unconditionally promised Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, \$240,000 for a visitor center, payable \$80,000 on each December 31 of Years 2, 3, and 4. Grizzly expects to collect 95% of each installment and discounts pledges at 6%. Present value factors at 6% for three periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 2.673012 |
| Present value of an annuity due of \$1 | 2.833393 |

What amount should Grizzly report as pledges receivable, net, in its December 31, Year 1, statement of financial position?

- \$201,841
  > This discounts the full installments (\$213,841) and then subtracts an undiscounted 5% allowance of \$12,000. The pledge is measured at the present value of the cash Grizzly expects to collect, so the 5% comes out before discounting.
- [o] \$203,149
  > Grizzly expects to collect \$76,000 (95% of \$80,000) at the end of each of the next three years: \$76,000 × 2.673012 = \$203,149.
- \$213,841
  > This discounts all \$240,000 of installments and ignores the 5% that Grizzly does not expect to collect.
- \$215,338
  > This uses the annuity due factor, as if the first installment were due at once. The first installment is due a year after the promise, so the ordinary annuity factor applies.

An unconditional promise collected over several years is measured at the present value of the cash the NFP expects to receive. Grizzly expects \$228,000 in all (95% of \$240,000), worth \$203,149 today. On the face of the statement, Grizzly can show the \$240,000 face amount less an allowance of \$12,000 and a discount of \$24,851 (\$228,000 - \$203,149). The revenue is with donor restrictions, both for the visitor center and because the cash arrives in later years.

```drawing
id: FIG-FAR-01596
# What the $240,000 promise is worth today
text: A bar. Promised over three years: $240,000: $203,149 (pledges receivable, net) and $24,851 (discount). The last piece is the $12,000 that Grizzly does not expect to collect.
stack max=240000 Promised over three years: $240,000
- green 203149 $203,149 ;; Pledges receivable, net
- gray 24851 $24,851 ;; Discount
- dark 12000
small The last piece is the $12,000 that Grizzly does not expect to collect.
```

</MultipleChoice>

#### Pledges Due Within One Year {/* #pledges-due-within-one-year */}

<Picture name="pledge-promise" />

Discounting matters for a pledge collected over several years. For a pledge the NFP expects to collect within one year, the standards allow a simpler measure: **net realizable value**, the amount the NFP expects to collect, without discounting, because for so short a period that amount is a reasonable estimate of fair value. The allowance for uncollectible amounts still applies; only the discount is dropped.

Suppose that on December 15, Year 1, a donor makes an unconditional pledge of \$20,000 to Bruin Community Foundation for general operations, payable March 31, Year 2, and Bruin expects to collect 95% of it. Bruin can record:

```journal
Dec 15, Year 1
Dr. Pledges receivable[a] 20,000
    Cr. Allowance for uncollectible pledges[ca] 1,000
    Cr. Contributions with donor restrictions[r] 19,000
```

The revenue is with donor restrictions even though the donor named no purpose: the cash arrives in a later period, so the pledge carries an implied time restriction until the payment is due. Panda's pledge to Grizzly is collected over three years, so it is measured at present value, as entry 1 shows.

<MultipleChoice id="MCQ-FAR-00751">

In Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, received two unconditional pledges: \$60,000 from Polar Co., due March 31, Year 2, of which it expects to collect 95%, and \$100,000 from Kodiak Corp. for a reading center, due December 31, Year 3, which it expects to collect in full. Bruin measures pledges due within one year at net realizable value and discounts others at 5%. Present value factors at 5% are:

| Periods | Present value of \$1 |
|---|---:|
| 1 | 0.952381 |
| 2 | 0.907029 |

What amount should Bruin report as pledges receivable, net, in its December 31, Year 1, statement of financial position?

- \$144,989
  > This also discounts the Polar pledge, with the one-year factor. Bruin measures pledges due within one year at net realizable value, so the Polar pledge is not discounted.
- [o] \$147,703
  > The Polar pledge at net realizable value (\$60,000 × 95% = \$57,000) plus the present value of the Kodiak pledge (\$100,000 × 0.907029 = \$90,703).
- \$150,703
  > This leaves the Polar pledge at its face amount. Net realizable value is the amount Bruin expects to collect, after the 5% it does not.
- \$157,000
  > This leaves the Kodiak pledge undiscounted. A pledge due in more than one year is measured at the present value of the cash Bruin expects to receive.

Bruin measures the Polar pledge, due within one year, at net realizable value: \$60,000 × 95% = \$57,000. The Kodiak pledge is due in two years, so it is measured at present value: \$100,000 × 0.907029 = \$90,703. Pledges receivable, net, total \$57,000 + \$90,703 = \$147,703. Both pledges are with donor restrictions: Kodiak's for the reading center and its timing, and Polar's because its cash arrives in Year 2.

```drawing
id: FIG-FAR-01597
# Only the later pledge is worth discounting
text: A timeline. December 31, Year 1: Both: $147,703. March 31, Year 2: 95% of $60,000: $57,000. December 31, Year 3: $100,000, worth $90,703 in Year 1. A period: Two years of discount, at 5%.
timeline 0..24 pad=150
- 0 w=340 December 31, Year 1 ;; Both: __$147,703__
- 3.5 ^ w=460 March 31, Year 2 ;; 95% of $60,000: $57,000
- 24 w=380 December 31, Year 3 ;; $100,000, worth // $90,703 in Year 1
- span green 0..24 Two years of discount, at 5%
```

</MultipleChoice>

### 2. Investments at Fair Value {/* #2-investments-at-fair-value */}

NFPs report investments in debt securities, and in equity securities with readily determinable fair values, at fair value. An NFP has no other comprehensive income, so the \$60,000 unrealized gain goes to investment return in the statement of activities. It is without donor restrictions because no donor restricted these investments.

```journal
Dr. Investments[a] 60,000
    Cr. Investment return[g] 60,000
```

<MultipleChoice id="MCQ-FAR-00752">

In Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, bought securities with resources that no donor had restricted. It intends to hold the debt securities to maturity. At December 31, Year 1:

| Investment | Cost | Fair value |
|---|---:|---:|
| Debt securities | \$300,000 | \$290,000 |
| Equity securities | 200,000 | 218,000 |

These investments earned \$14,000 of interest and dividends in Year 1. Bruin's donor-restricted permanent endowment appreciated \$25,000 in Year 1, none of which has been appropriated for spending. What amount should Bruin report as investment return without donor restrictions for Year 1?

- \$14,000
  > This reports only the interest and dividends, as if the securities were carried at cost. An NFP measures these investments at fair value and reports the unrealized gain and loss in investment return.
- [o] \$22,000
  > Interest and dividends of \$14,000, plus the \$18,000 unrealized gain on the equity securities, less the \$10,000 unrealized loss on the debt securities.
- \$32,000
  > This leaves out the \$10,000 loss on the debt securities, as a business could for debt securities held to maturity or available for sale. An NFP measures all its debt securities at fair value and has no other comprehensive income.
- \$47,000
  > This adds the \$25,000 of endowment appreciation. Return on a donor-restricted endowment stays in net assets with donor restrictions until it is appropriated for spending.

An NFP reports debt securities, and equity securities with readily determinable fair values, at fair value, whatever it intends to do with them. It has no other comprehensive income, so unrealized gains and losses go to investment return in the statement of activities. Return on investments no donor restricted is without donor restrictions: \$14,000 + \$18,000 - \$10,000 = \$22,000. The endowment's \$25,000 of appreciation is investment return with donor restrictions.

```drawing
id: FIG-FAR-01598
# Both changes in value go straight into the return
text: A running total: Interest and dividends, $14,000; gain on equity securities, plus $18,000; loss on debt securities, minus $10,000; investment return, $22,000. The endowment's $25,000 belongs to the other class.
bridge h=360 $
- (start) Interest and // dividends | 14000
- Gain on equity // securities | +18000
- Loss on debt // securities | -10000
- (total) Investment // return | 22000
small The endowment's $25,000 belongs to the other class.
[phone]
table | Amount
- Interest and dividends | $14,000
- Gain on equity securities | 18,000
- Loss on debt securities | (10,000)
- (total) Investment return | $22,000
small The endowment's $25,000 belongs to the other class.
```

</MultipleChoice>

### 3. Contributed Land {/* #3-contributed-land */}

A contributed nonfinancial asset is recognized at its fair value on the date of the gift. Unless the donor says how long a long-lived asset must be used, the gift is without donor restrictions. The statement of activities reports it on its own line, apart from contributions of cash and other financial assets.

```journal
Dr. Land[a] 180,000
    Cr. Contributions of nonfinancial assets[r] 180,000
```

<MultipleChoice id="MCQ-FAR-00753">

In Year 1, a rancher gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, land with no conditions and no restrictions on its use or sale. Bruin's board plans to build a reading center on it. The rancher paid \$60,000 for the land, the county assesses it at \$150,000 for property taxes, and an independent appraiser values it at \$180,000. What amount should Bruin report as contribution revenue from the gift, and in which class of net assets, respectively?

- \$60,000; without donor restrictions
  > The donor's cost is not the measure. A contributed nonfinancial asset is recognized at its fair value on the date of the gift.
- \$150,000; without donor restrictions
  > An assessed value for property taxes is set for a different purpose and is not fair value. The independent appraisal is the best evidence of fair value here.
- \$180,000; with donor restrictions
  > The board's plan to build on the land is an internal decision, and the donor imposed no restriction. A gift of a long-lived asset is without donor restrictions unless the donor says how long it must be used.
- [o] \$180,000; without donor restrictions
  > The land is recognized at its \$180,000 fair value. With no donor restriction on its use or sale, the gift is without donor restrictions, whatever the board plans.

A contributed nonfinancial asset is recognized at fair value on the date of the gift and presented in the statement of activities on its own line, apart from gifts of cash and other financial assets. A long-lived asset given with no donor stipulation about how long it must be used is a contribution without donor restrictions; only a donor can impose a restriction.

```journal
Dr. Land[a] 180,000
    Cr. Contributions of nonfinancial assets[r] 180,000
```

</MultipleChoice>

### 4. Conditional Grant Received in Advance {/* #4-conditional-grant-received-in-advance */}

Kodiak's promise contains both a **barrier** (accreditation by a set date) and a **right of return** of the money advanced, so it is a conditional contribution. Nothing is revenue until Grizzly overcomes the barrier, and cash received before then is a **refundable advance**, a liability. The unpaid \$60,000 is not recorded at all; Grizzly discloses it in the notes as a conditional promise.

```journal
Dr. Contributions without donor restrictions[r] 60,000
    Cr. Refundable advance[l] 60,000
```

<Picture name="far/15.8/art-museum" />

A conditional promise can be large and still not be on the books. In its 2025 fiscal year, the Art Institute of Chicago was promised \$75.0 million for the future construction of its campus, if it meets certain targets. Until it does, none of that is revenue. The note in its [June 30, 2026, financial statements](https://www.artic.edu/files/08b5946c-3681-4e37-bb18-c39f30c16606/2026TheArtInstituteofChicago1FS.pdf) tells readers about promises like this one, which "have not yet been recorded as revenue, since the donor-imposed conditions have not yet been met." That is the same treatment as Kodiak's unpaid \$60,000: nothing in the statements, and a description in the notes.

<MultipleChoice id="MCQ-FAR-00754">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, received two promises in Year 1. Kodiak Corp. unconditionally promised \$50,000 for Bruin's literacy program, payable in March, Year 2, which Bruin expects to collect in full. Panda Industries promised \$90,000, payable only if Bruin opens a second reading center by June 30, Year 2, and advanced \$30,000 of it, to be returned if Bruin does not. The center had not opened by year-end. What amount should Bruin report as contribution revenue from the promises in Year 1?

- \$0
  > This treats Kodiak's restricted pledge as if it were conditional. A restriction limits how the money may be used, but it does not delay recognition: an unconditional promise is revenue, with donor restrictions, when it is made.
- \$30,000
  > This records the cash Panda advanced and ignores Kodiak's pledge. The advance is a refundable advance, a liability, until the barrier is overcome, while Kodiak's pledge is revenue now even though the cash arrives in Year 2.
- [o] \$50,000
  > Kodiak's promise is unconditional, so it is revenue with donor restrictions in Year 1. Panda's promise has a barrier and a right of return, so none of it is revenue yet.
- \$80,000
  > This adds Panda's \$30,000 advance. Until Bruin opens the center, the advance is a liability, however likely it is that Bruin will succeed.

Conditional and restricted are different things. Kodiak's pledge is unconditional and restricted: Bruin recognizes \$50,000 of contributions with donor restrictions now and releases them when it spends the money on the literacy program. Panda's promise is conditional: Bruin records the \$30,000 it received as a refundable advance, discloses Panda's conditional promise in the notes, and recognizes revenue only when the center opens.

```journal
Dr. Pledges receivable[a] 50,000
    Cr. Contributions with donor restrictions[r] 50,000
```

```journal
Dr. Cash[a] 30,000
    Cr. Refundable advance[l] 30,000
```

```drawing
id: FIG-FAR-01599
# First ask about a condition, then about a restriction
text: Questions in order. Must Bruin clear a barrier, or give it back? If yes: Panda: $30,000 is a liability. Did the donor limit the use or the time? If no: Without donor restrictions. At the end: Kodiak: $50,000, restricted.
fork
- Must Bruin clear a barrier, or give it back? | Yes > Panda: $30,000 is a liability
- Did the donor limit the use or the time? | No > Without donor restrictions
- (end) Kodiak: $50,000, restricted
```

</MultipleChoice>

#### When the Barrier Is Overcome {/* #when-the-barrier-is-overcome */}

A conditional promise becomes revenue in the period the NFP overcomes the barrier, and then the whole promise is recognized at once. The refundable advance moves from liabilities to contribution revenue, and any amount the donor has not yet paid becomes a receivable. If Grizzly earns its accreditation in May 2027 and Kodiak pays the rest of the grant in June, Grizzly records in May:

```journal
Dr. Refundable advance[l] 60,000
Dr. Grants receivable[a] 60,000
    Cr. Contributions without donor restrictions[r] 120,000
```

```drawing
id: FIG-FAR-00323
# At year-end, Kodiak's $60,000 is still a liability
text: A timeline from November 2026 to June 2027. Kodiak advances $60,000 in November 2026, and it is a refundable advance, a liability, at December 31, 2026, and until May 2027. In May 2027, Grizzly is accredited and has $120,000 of revenue. In June 2027, Kodiak pays the other $60,000.
slide: far/15.2/advance
timeline 0.3..9 pad=0
- year gray 0.3..3 2026
- year gray 3..9 2027
- 1.5 w=340 November ;; $60,000 arrives
- 7.3 w=340 May ;; __$120,000 of revenue__
- 8.7 w=240 June ;; The other // $60,000
- span gray 1.5..7.3 Refundable advance, a liability
```

Meeting the condition settles the timing of the revenue, not its class. Once a promise is unconditional, its class follows the same rules as any other gift. Kodiak's grant is for general operations, so it is without donor restrictions. Had Kodiak limited the grant to a new rehabilitation clinic, the \$120,000 would be contributions with donor restrictions in 2027, released as Grizzly spent it on the clinic. And an unpaid balance that the donor will pay in a later year carries an implied time restriction until the payment is due, like any other pledge.

<MultipleChoice id="MCQ-FAR-00755">

In Year 1, Polar Co. promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$150,000 for general operations, payable only if Bruin's literacy program earns accreditation by September 30, Year 2. In December, Year 1, Polar advanced \$50,000, to be returned if the program does not. Bruin earned the accreditation on April 20, Year 2, and Polar paid the remaining \$100,000 on January 15, Year 3. What amount should Bruin report as contribution revenue from the promise for Year 2?

- \$0
  > This waits until Polar pays the rest in Year 3. Once the barrier is overcome, the promise is unconditional and is recognized in full, paid or not.
- \$50,000
  > This recognizes only the advance Bruin already held. Overcoming the barrier also makes the unpaid \$100,000 an unconditional promise, recognized as a receivable and revenue.
- \$100,000
  > This recognizes only the unpaid part, as if the advance had been revenue in Year 1. The advance was a refundable advance, a liability, until April 20, Year 2.
- [o] \$150,000
  > When Bruin overcame the barrier on April 20, Year 2, the \$50,000 refundable advance became revenue, and the \$100,000 still to be paid became a receivable and revenue.

A conditional promise is recognized in full when its barrier is overcome. Until April 20, Year 2, the \$50,000 advance was a refundable advance, and the rest of the promise was only disclosed. On that date the whole \$150,000 became contribution revenue. The \$50,000 is without donor restrictions, because the gift is for general operations, and the \$100,000 receivable is with donor restrictions until it is due, because its payment comes in Year 3.

```drawing
id: FIG-FAR-01600
# The revenue comes in a year with no cash at all
text: Columns. Year 1: $50,000 (Cash received), $0 (Contribution revenue). Year 2: $0 (Cash received), $150,000 (Contribution revenue). Year 3: $100,000 (Cash received), $0 (Contribution revenue).
columns h=360 $
- (legend) gray Cash received
- (legend) green Contribution revenue
- Year 1 | 50000 | 0
- Year 2 | 0 | 150000
- Year 3 | 100000 | 0
[phone]
table | Cash | Revenue
- Year 1 | $50,000 | $0
- Year 2 | 0 | __150,000__
- Year 3 | 100,000 | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00756">

In Year 1, the Ursa Family Trust promised Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, \$80,000 to open a clinic. The trust is released from its promise if Grizzly does not obtain a state license for the clinic. Grizzly obtained the license in March, Year 2, received the \$80,000 in April, and spent \$30,000 of it on the clinic by December 31, Year 2. What amount should Grizzly report as contribution revenue with donor restrictions from the promise for Year 2?

- \$0
  > This reports the gift as without donor restrictions, as if meeting the condition also met the restriction. The license was the barrier; the clinic is a separate purpose restriction.
- \$30,000
  > This counts only the amount spent on the clinic. Spending releases part of the restriction, but the release is reported separately; the revenue is the whole gift.
- \$50,000
  > This reports the revenue net of the \$30,000 released. The release is a separate reclassification that leaves \$50,000 restricted at year-end; contribution revenue is the full \$80,000.
- [o] \$80,000
  > Once Grizzly obtained the license, the promise became unconditional, and because the donor limited it to the clinic, all \$80,000 is revenue with donor restrictions.

A conditional promise is recognized when its barrier is overcome, here in March, Year 2. Its class then follows any donor restriction: the gift is for the clinic, so all \$80,000 is contributions with donor restrictions. As Grizzly spends on the clinic, it releases the restriction, \$30,000 in Year 2, leaving \$50,000 in net assets with donor restrictions at year-end.

```drawing
id: FIG-FAR-01601
# First the condition falls, then the restriction
text: A timeline. The promise: No revenue. March: the license: $80,000 of revenue. December 31: $30,000 released, $50,000 left. A period: Conditional. A period: With donor restrictions.
timeline 0..24 pad=60
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 6 w=300 The promise ;; No revenue
- 14.5 w=380 March: the license ;; __$80,000 of revenue__
- 23.5 w=340 December 31 ;; $30,000 released, // $50,000 left
- span gray 6..14.5 Conditional
- span green 14.5..23.5 With donor restrictions
```

</MultipleChoice>

### 5. Membership Dues Received in Advance {/* #5-membership-dues-received-in-advance */}

Dues that buy benefits of roughly equal value are an exchange transaction, not a contribution, so they follow the revenue recognition standard for contracts with customers and are earned over the membership year (not-for-profit accounting rules explain how to tell the two apart). None of the 2027 membership year has passed, so the \$36,000 is a contract liability.

```journal
Dr. Membership dues[r] 36,000
    Cr. Dues received in advance[l] 36,000
```

<MultipleChoice id="MCQ-FAR-00757">

On October 1, Year 1, 400 people joined Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, each paying \$150 for a 12-month membership. Members receive free admission, a magazine, and gift shop discounts worth about what they pay. What amounts should Grizzly report as membership dues revenue for Year 1 and as dues received in advance at December 31, Year 1, respectively?

- \$0; \$60,000
  > This waits until the membership year ends. Grizzly provides the benefits evenly over the 12 months, so it has earned a quarter of the dues by December 31.
- [o] \$15,000; \$45,000
  > The \$60,000 of dues (400 × \$150) is earned over 12 months. Three months have passed, so \$15,000 is revenue and \$45,000 is still owed to members in benefits.
- \$45,000; \$15,000
  > This reverses the two amounts. Only three of the 12 months, October through December, have passed by year-end.
- \$60,000; \$0
  > This treats the dues as a contribution, recognized when received. Members receive benefits worth about what they pay, so the dues are an exchange transaction earned over the membership year.

Dues that buy benefits of roughly equal value are an exchange transaction under the revenue recognition standard, earned as Grizzly provides the benefits over the membership year. By December 31, Year 1, three months have passed: \$60,000 × 3/12 = \$15,000 of revenue, and the other \$45,000 is a contract liability, dues received in advance. Had the dues been well above the value of the benefits, the excess would have been a contribution.

```drawing
id: FIG-FAR-01602
# Three of the twelve months fall in Year 1
text: A timeline. October 1: $60,000 received. A period: $15,000. A period: $45,000 still to be earned.
timeline 0..24
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 9 w=420 October 1 ;; $60,000 received
- span green 9..12 $15,000
- span gray 12..21 $45,000 still to be earned
```

</MultipleChoice>

#### Dues That Exceed the Value of Benefits {/* #dues-that-exceed-the-value-of-benefits */}

<Picture name="far/15.6/members-gate" />

Grizzly's dues buy benefits worth about what members pay, so they are entirely an exchange. Many NFPs also sell higher levels of membership whose price is well above the value of what members receive. Those dues are part exchange and part contribution, and the NFP splits them. The part equal to the fair value of the benefits is exchange revenue, earned over the membership period under the revenue recognition standard. The excess is a contribution, recognized when it is received, and it is without donor restrictions unless the member restricts it.

Suppose Bruin Community Foundation sells a patron membership for \$500 a year whose benefits are worth about \$100. When 40 patrons join on July 1, Year 1, Bruin receives \$20,000:

```journal
Jul 1, Year 1
Dr. Cash[a] 20,000
    Cr. Contributions without donor restrictions[r] 16,000
    Cr. Dues received in advance[l] 4,000
```

By December 31, Year 1, half of the membership year has passed, so \$2,000 of the advance has become membership dues revenue, and the other \$2,000 is still a contract liability.

<MultipleChoice id="MCQ-FAR-00758">

On October 1, Year 1, 200 people joined the art museum of Polar University, a nongovernmental, not-for-profit entity, as patron members, each paying \$400 for a 12-month membership. A patron membership provides free admission, a members' magazine, and shop discounts with a fair value of about \$100 a year. What amount should Polar report as revenue from the patron memberships, including any contribution revenue, in its Year 1 statement of activities?

- \$20,000
  > This treats all \$80,000 as dues earned over the year (\$80,000 × 3/12). Only the \$100 value of the benefits is an exchange; the other \$300 a member is a contribution, recognized when received.
- \$60,000
  > This recognizes the contribution part but none of the dues. Three months of the membership year have passed, so \$5,000 of the \$20,000 exchange part has been earned.
- [o] \$65,000
  > The \$60,000 contribution part (\$300 × 200), recognized when received, plus \$5,000 of the \$20,000 exchange part for the three months that have passed.
- \$80,000
  > This treats the whole payment as a contribution. Members receive benefits worth \$100, and that part is an exchange, earned over the membership year.

Dues worth more than the benefits they buy are part exchange and part contribution. Of the \$80,000 received, \$20,000 (200 × \$100) pays for benefits and is earned evenly over the 12 months: by December 31, \$5,000 is dues revenue and \$15,000 is dues received in advance, a contract liability. The other \$60,000 is contribution revenue without donor restrictions, recognized on October 1: \$60,000 + \$5,000 = \$65,000.

```drawing
id: FIG-FAR-01603
# Most of each payment is a gift
text: A bar. Received on October 1: $80,000: $60,000 (a gift: revenue at once) and $15,000 (benefits still to come). The short piece is $5,000, for three months of benefits.
stack max=80000 Received on October 1: $80,000
- green 60000 $60,000 ;; A gift: revenue at once
- green 5000
- (hatch) 15000 $15,000 ;; Benefits // still to come
small The short piece is $5,000, for three months of benefits.
```

</MultipleChoice>

### 6. Perpetual Endowment {/* #6-perpetual-endowment */}

<Picture name="coin-sprout" />

A gift that the donor requires to be held in perpetuity is a contribution with donor restrictions in the year it is received, however the cash is later invested. Two entries fix the error. The first moves the revenue to the right class. The second separates the cash, because cash that a donor has limited to a long-term purpose may not be reported with cash available for current use.

```journal
Dr. Contributions without donor restrictions[r] 200,000
    Cr. Contributions with donor restrictions[r] 200,000
```

```journal
Dr. Cash restricted for endowment[a] 200,000
    Cr. Cash and cash equivalents[a] 200,000
```

Once the money is invested, its return will also stay in net assets with donor restrictions until the board appropriates it for spending, as state law allows.

<MultipleChoice id="MCQ-FAR-00759">

On January 2, Year 1, a donor gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$500,000 as a permanent endowment, with the return to be spent only on scholarships. In Year 1, the endowment earned \$15,000 of dividends and \$25,000 of net appreciation, and the board appropriated \$20,000 of it, which Bruin spent on scholarships. The board also set aside \$100,000 of other cash as a quasi-endowment. What amount should Bruin report as net assets with donor restrictions for the gift at December 31, Year 1?

- \$495,000
  > This leaves out the \$25,000 of appreciation, as if it went to other comprehensive income. An NFP has no other comprehensive income; appreciation is investment return in the statement of activities.
- \$500,000
  > This counts only the gift. The return on a donor-restricted endowment stays with donor restrictions until it is appropriated and spent for its purpose, here scholarships.
- [o] \$520,000
  > The \$500,000 gift, plus the \$40,000 return, less the \$20,000 appropriated and spent on scholarships, which is released from restriction.
- \$540,000
  > This keeps the \$20,000 spent on scholarships in the restricted class. Spending it for the donor's purpose satisfies the restriction, so it is released to net assets without donor restrictions.

The gift is a contribution with donor restrictions that must be held in perpetuity. Its return is also restricted, both by the donor's scholarship purpose and because endowment return stays with donor restrictions until the board appropriates it. Once the board appropriated \$20,000 and Bruin spent it on scholarships, that amount was released: \$500,000 + \$15,000 + \$25,000 - \$20,000 = \$520,000. The quasi-endowment is a board designation and stays in net assets without donor restrictions.

```drawing
id: FIG-FAR-01604
# The gift stays whole, and the return waits to be spent
text: A running total: The gift, $500,000; dividends, plus $15,000; appreciation, plus $25,000; spent on scholarships, minus $20,000; December 31, $520,000.
bridge h=360 min=450000 $
- (start) The gift | 500000
- Dividends | +15000
- Appreciation | +25000
- Spent on // scholarships | -20000
- (total) December 31 | 520000
small The columns start at $450,000.
[phone]
table | Amount
- The gift | $500,000
- Dividends | 15,000
- Appreciation | 25,000
- Spent on scholarships | (20,000)
- (total) December 31 | $520,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00760">

On December 28, Year 1, a donor gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$200,000 in cash for a permanent endowment. At year-end, the cash was awaiting investment in Bruin's checking account, with \$350,000 of cash available for operations. How should Bruin present the \$200,000 in its December 31, Year 1, statement of financial position?

- Within cash and cash equivalents, with a note describing the endowment
  > Cash that a donor has limited to a long-term purpose may not be reported with cash available for current use. Combining them would overstate the cash Bruin can spend.
- As investments, because the donor requires the cash to be invested
  > The cash has not been invested yet, so it is still cash. Bruin reports it as cash restricted for the endowment until it buys investments with it.
- As a liability to the donor until the cash has been invested
  > An unconditional gift is a contribution, not a liability. The donor's restriction puts it in net assets with donor restrictions and limits how the cash is presented, but Bruin owes the donor nothing.
- [o] As an asset kept apart from cash available for current use
  > Cash that a donor has limited to a long-term purpose is reported apart from cash available for current use, for example as cash restricted for endowment.

A perpetual endowment gift is a contribution with donor restrictions when it is received. Because the donor has limited the cash to a long-term purpose, Bruin may not include it in cash available for current use: it reports \$350,000 of cash and cash equivalents and, on a separate line, \$200,000 of cash restricted for endowment. Once the cash is invested, the investments are reported at fair value and stay with the endowment.

</MultipleChoice>

#### Term Endowments {/* #term-endowments */}

Not every endowment is permanent. In a **term endowment**, the donor requires the gift to be invested for a stated period, or until a stated event, after which the principal may be spent, either for any purpose or for one the donor names. Until the term ends, the gift is in net assets with donor restrictions. Like a permanent endowment, it is kept apart from cash available for current use and left out of the financial assets available for general expenditures, and its investment return stays with donor restrictions until the board appropriates it for spending.

<Picture name="calendar" />

When the term ends, the restriction on the principal expires. The principal is released to net assets without donor restrictions, unless the donor named a purpose for it, in which case it stays restricted until it is spent for that purpose. Suppose a donor gives Bruin Community Foundation \$100,000 on January 1, Year 1, to be invested for five years, after which Bruin may use it for any purpose. Bruin reports a \$100,000 contribution with donor restrictions in Year 1 and releases the \$100,000 on January 1, Year 6, when the five years are up.

<MultipleChoice id="MCQ-FAR-00761">

In December, Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, received three gifts:

| Gift | Amount |
|---|---:|
| Cash to be invested for ten years, after which the principal may be used for any purpose | \$250,000 |
| Cash to be held as a permanent endowment, with the return to be spent on scholarships | 400,000 |
| Cash with no donor restrictions, which the board designated as a quasi-endowment | 150,000 |

The gifts had earned no investment return by year-end. What amount should Bruin report as net assets with donor restrictions at December 31, Year 1?

- \$400,000
  > This leaves out the term endowment because its principal will be free for any use in ten years. Until the term ends, the donor's restriction keeps it in net assets with donor restrictions.
- \$550,000
  > This counts the quasi-endowment instead of the term endowment. A board designation never creates a donor restriction, while the term endowment is restricted by its donor.
- [o] \$650,000
  > The \$250,000 term endowment and the \$400,000 permanent endowment are both restricted by their donors. The board's quasi-endowment is not.
- \$800,000
  > This also counts the quasi-endowment. The board can undo its own designation, so the quasi-endowment stays in net assets without donor restrictions.

Only donors impose restrictions. The term endowment is with donor restrictions until its ten years end, even though its principal will then be free for any use, and the permanent endowment is with donor restrictions in perpetuity: \$250,000 + \$400,000 = \$650,000. The quasi-endowment is a board designation and stays in net assets without donor restrictions.

```drawing
id: FIG-FAR-01605
# Donors' limits bind, and the board can lift its own
text: A timeline. Year 1: The gifts. Ten years later: $250,000 is free to use. A period: Donor: $250,000, for ten years. A period: Donor: $400,000, for good. A period: Board: $150,000, for as long as it likes.
timeline 0..15 pad=60
- 0 w=300 Year 1 ;; The gifts
- 10 w=420 Ten years later ;; $250,000 is free to use
- span row=1 green 0..10 Donor: $250,000, for ten years
- span row=2 green 0..15 Donor: $400,000, for good
- span row=3 gray 0..15 Board: $150,000, for as long as it likes
```

</MultipleChoice>

### 7. Release for the X-Ray Unit {/* #7-release-for-the-x-ray-unit */}

A purpose restriction on a gift for buying a long-lived asset expires when the asset is placed in service, unless the donor says how long it must be used. Grizzly placed the unit in service in September, so the \$50,000 restriction has been met. The release is limited to the restricted gift: the other \$8,000 of cost came from unrestricted resources, and there is no restriction on it to release.

```journal
Dr. Net assets with donor restrictions[e] 50,000
    Cr. Net assets without donor restrictions[e] 50,000
```

<MultipleChoice id="MCQ-FAR-00762">

At January 1, Year 2, Bruin Community Foundation, a nongovernmental, not-for-profit entity, held two gifts: \$80,000 restricted to buying a van and \$30,000 restricted to its summer reading program. In Year 2, it spent \$15,000 on the program. On October 1, it bought a van for \$90,000 and placed it in service. The van has a five-year useful life, and the donor did not say how long it must be used. What amount should Bruin report as net assets released from restrictions in Year 2?

- \$19,000
  > This releases the van gift as the van is depreciated, \$80,000 ÷ 5 × 3/12 = \$4,000, plus the \$15,000 program release. Unless the donor says how long the asset must be used, the restriction expires when the van is placed in service.
- \$80,000
  > This releases the van gift but not the \$15,000 spent on the summer program. Spending restricted money for its purpose releases that much of the restriction.
- [o] \$95,000
  > The \$80,000 van gift is released when the van is placed in service, and \$15,000 of the program gift is released as it is spent.
- \$105,000
  > This releases the van's full \$90,000 cost. Only the \$80,000 the donor restricted can be released; the other \$10,000 came from resources without donor restrictions.

A purpose restriction expires when the NFP spends the money for the purpose. For a gift restricted to buying a long-lived asset, that happens when the asset is placed in service, unless the donor says how long it must be used, so the whole \$80,000 is released on October 1, Year 2. The summer program gift is released as it is spent: \$15,000 in Year 2, with the other \$15,000 still restricted. Total releases are \$95,000.

```drawing
id: FIG-FAR-01606
# One gift is released whole, and the other as it is spent
text: Bars to compare. Van gift: $80,000, with the van in service: $80,000 (released). Reading program gift: $30,000: $15,000 (released) and $15,000 (not spent yet).
stack max=80000 Van gift: $80,000, with the van in service
- green 80000 $80,000 ;; Released
stack max=80000 Reading program gift: $30,000
- green 15000 $15,000 ;; Released
- (hatch) 15000 $15,000 ;; Not spent yet
```

</MultipleChoice>

#### When the Donor Says How Long {/* #when-the-donor-says-how-long */}

<Picture name="nature-truck" />

The placed-in-service rule applies only when the donor is silent about how long the asset must be used. If the donor requires the asset, or an asset bought with the gift, to be used for a stated period, the restriction does not expire when the asset goes into service. It expires over the period the donor named, so the NFP releases part of it each year. When that period matches the asset's useful life, each year's release equals the year's depreciation on the restricted amount, so the depreciation, an expense of the without donor restrictions class, is matched by an equal release.

Suppose the donor of the X-ray gift had required Grizzly to use the unit in its rescue program for its whole ten-year useful life. Grizzly would release \$5,000 a year, a tenth of the \$50,000 gift, starting with the few months the unit was in service in 2026. Entry 7 would release only those months' share instead of all \$50,000, and most of the gift would still be in net assets with donor restrictions at December 31, 2026.

```drawing
id: FIG-FAR-00324
# How long the $50,000 stays restricted
text: A line chart of the part of the $50,000 gift that is still in net assets with donor restrictions. If the donor is silent, all $50,000 is released in September 2026, when the unit is placed in service. If the donor requires ten years of use, $5,000 a year is released, and the last of it in September 2036.
chart h=500 x=2026..2037 y=0..60000:20000 $ xt="2026.7 In service, 2031.7 5 years later, 2036.7 10 years later" right=60
- line dark 2026,50000 2026.7,50000 2026.7,0 2037,0 at=2027.2,8000 ;; The donor is silent
- line green 2026.7,50000 2036.7,0 at=2031.9,36000 ;; The donor requires ten years
[phone]
chart h=480 x=2026..2037 y=0..60000:20000 $ xt="2026.7 In service, 2036.7 10 years later" right=30
- line dark 2026,50000 2026.7,50000 2026.7,0 2037,0 at=2028.4,10000 ;; Donor is silent
- line green 2026.7,50000 2036.7,0 at=2030,46000 ;; Donor says ten years
```

<MultipleChoice id="MCQ-FAR-00763">

On January 2, Year 1, Kodiak Corp. gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, a delivery van with a fair value of \$90,000. Kodiak required Bruin to use the van in its mobile library program for the van's full six-year useful life. Bruin depreciates the van on the straight-line basis with no salvage value. What amount should Bruin report as net assets with donor restrictions for the van at December 31, Year 2?

- \$0
  > This releases the whole restriction when the van is placed in service, the rule when a donor is silent about how long an asset must be used. Kodiak named a period, so the restriction expires over it.
- [o] \$60,000
  > The restriction expires over the six years Kodiak required, \$15,000 a year, so two years' releases leave \$90,000 - \$30,000 = \$60,000.
- \$75,000
  > This releases only one year's share. By December 31, Year 2, two of the six years have passed.
- \$90,000
  > This keeps the whole gift restricted until the six years are over. The restriction expires as the van is used over the required period, so part of it is released each year.

A gift of a long-lived asset that the donor requires to be used for a stated period is a contribution with donor restrictions. The restriction expires over that period, here the van's six-year life, so Bruin releases \$90,000 ÷ 6 = \$15,000 a year, matching depreciation. After two years, \$60,000 remains in net assets with donor restrictions.

```drawing
id: FIG-FAR-01607
# Two of the six years are behind Bruin
text: A timeline. January 2, Year 1: A van worth $90,000. December 31, Year 2. End of Year 6: Nothing restricted. A period: $30,000 released. A period: $60,000 still restricted.
timeline 0..6 pad=150
- 0 w=340 January 2, Year 1 ;; A van worth $90,000
- 2 w=340 December 31, Year 2
- 6 w=340 End of Year 6 ;; Nothing restricted
- span gray 0..2 $30,000 released
- span green 2..6 $60,000 still restricted
```

</MultipleChoice>

#### When Other Money Paid the Bill {/* #when-other-money-paid-the-bill */}

<Picture name="check" />

The invoice in entry 7 was easy to match with its gift. Often there is no such match, because the NFP paid the bill from its general account while the gift sat in an account of its own. The restriction can still be met. When an NFP incurs an expense for a purpose, and net assets with and without donor restrictions are both available for that purpose, the expense meets the donor's restriction, up to the amount of the expense. Which bank account paid does not matter. There are two limits:

- **Another outside source paid for it.** An expense that is directly attributable to another specific source of outside revenue, such as a state grant that covers those same costs, does not release the gift.
- **The gift is for a later time.** Money with a time restriction is not available until that time comes. An expense in Year 1 does not release a gift that the donor gave for Year 2.

```drawing
id: FIG-FAR-00325
# The bill is paid. Is the gift released?
text: Three questions in order. Was the expense for the purpose that the donor named? Has the time that the donor named come? Did the NFP itself bear the cost, rather than another outside source, such as a state grant? If the answer to any of them is no, the gift is still restricted. If all are yes, the gift is released, up to the amount of the expense.
stairs
- For the purpose // the donor named? | No > Still restricted
- Has the donor's // time come? | No > Still restricted
- Did the NFP itself // bear the cost? | No > Still restricted
- (end) Released
```

Suppose a donor gives Bruin Community Foundation \$20,000 for library books in Year 1. Bruin buys \$12,000 of books that year and pays for them from its general account. It releases \$12,000, and \$8,000 stays in net assets with donor restrictions, although the donor's \$20,000 has not left the bank.

<MultipleChoice id="MCQ-FAR-01512">

In Year 1, a donor gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$50,000 for its tutoring program. Bruin put the cash in a separate account, where it still was at year-end. The program's Year 1 expenses were \$70,000: a state grant reimbursed \$45,000 of them, and Bruin paid the other \$25,000 from its general account. What amount should Bruin report as released from the donor's restriction in Year 1?

- \$0
  > This looks at which bank account paid. An expense for the donor's purpose meets the restriction even when the NFP pays it from general cash and has not touched the gift.
- [o] \$25,000
  > Bruin bore \$25,000 of tutoring expenses itself, so that much of the restriction is met. The \$45,000 that the state grant reimbursed does not count.
- \$45,000
  > This releases the gift for the costs that the state paid. Expenses covered by another specific outside source are the ones that do not release it.
- \$50,000
  > This releases the whole gift because the \$70,000 of expenses is larger. The \$45,000 that the state grant reimbursed cannot also be used to meet the donor's restriction.

When an NFP incurs an expense for a purpose, and it has net assets with and without donor restrictions available for that purpose, the expense meets the donor's restriction, up to the amount of the expense. Which bank account paid does not matter. The exception is an expense that is directly attributable to another specific source of outside revenue, such as a grant that covers those same costs. Of the \$70,000, the state covered \$45,000, so \$70,000 - \$45,000 = \$25,000 meets the restriction. The other \$25,000 of the gift stays in net assets with donor restrictions.

```journal
Dr. Net assets with donor restrictions[e] 25,000
    Cr. Net assets without donor restrictions[e] 25,000
```

```drawing
id: FIG-FAR-01608
# The gift covers only what the state did not
text: Bars to compare. Program expenses: $70,000: $45,000 (paid by the state grant) and $25,000 (meets the restriction). The donor's gift: $50,000: $25,000 (released) and $25,000 (still restricted).
stack max=70000 Program expenses: $70,000
- gray 45000 $45,000 ;; Paid by the state grant
- green 25000 $25,000 ;; Meets the restriction
stack max=70000 The donor's gift: $50,000
- green 25000 $25,000 ;; Released
- (hatch) 25000 $25,000 ;; Still restricted
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01513">

In Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, paid the following bills from its general account. No grant or other outside source covered any of them, and Bruin kept each donor's gift in a separate account. Which bill allows Bruin to release a donor's restriction in Year 1?

- Roof repairs, for which its board had set aside general money
  > Only a donor can impose a restriction, so there is none to release. Money that the board sets aside is already in net assets without donor restrictions.
- Year 1 camp costs, for which it held a gift for the Year 2 camp
  > The gift has a time restriction as well as a purpose. It is not available until Year 2, so costs of Year 1 do not release it.
- Office rent, paid while it held an unspent gift for library books
  > Rent is not the purpose that the donor named. The gift stays restricted until Bruin has an expense for library books.
- [o] Tutors' pay, for which it held an unspent gift for tutoring
  > The expense is for the donor's purpose, the gift was available in Year 1, and no other outside source paid, so the restriction is met up to the amount of the bill.

An expense releases a donor's gift when it is for the purpose the donor named, the time the donor named (if any) has come, and no other specific outside source paid for it. The account that paid the bill does not matter. Only the tutors' pay passes: the camp gift is for a later year, the rent is for a different purpose, and the roof reserve is the board's own limit, not a donor's. Bruin releases the tutoring gift up to the amount of the tutors' pay, although the donor's cash is still in its own account.

```drawing
id: FIG-FAR-01609
# Three bills fail a test, and one passes them all
text: Questions in order. Did a donor set the limit? If no: Roof repairs: the board did. Is the bill for the donor's purpose? If no: Rent: the gift is for books. Has the donor's time come? If no: Camp: the gift is for Year 2. At the end: Tutors' pay: the gift is released.
fork
- Did a donor set the limit? | No > Roof repairs: the board did
- Is the bill for the donor's purpose? | No > Rent: the gift is for books
- Has the donor's time come? | No > Camp: the gift is for Year 2
- (end) Tutors' pay: the gift is released
```

</MultipleChoice>

### 8. Board Designation {/* #8-board-designation */}

Only a donor, or a law, can impose a restriction. The land reserve stays in net assets without donor restrictions, shown on the face of Grizzly's statement as board-designated. The entry reverses the bookkeeper's.

```journal
Dr. Net assets with donor restrictions[e] 150,000
    Cr. Net assets without donor restrictions[e] 150,000
```

After the nine entries, the trial balance still balances, now at \$5,029,000 on each side.

<MultipleChoice id="MCQ-FAR-00764">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, had no net assets with donor restrictions at January 1, Year 1. During Year 1:

| Item | Amount |
|---|---:|
| Cash gift restricted by the donor to the literacy program | \$75,000 |
| Literacy program expenses paid from that gift | 25,000 |
| Unconditional pledge with no stipulation about its use, payable in Year 2, expected to be collected in full | 30,000 |
| Promise to give if Bruin raises \$100,000 of matching gifts in Year 2 (the donor is released if it does not) | 50,000 |
| Unrestricted cash the board designated as a quasi-endowment | 120,000 |

What amount should Bruin report as net assets with donor restrictions at December 31, Year 1?

- [o] \$80,000
  > The \$50,000 of the literacy gift not yet spent, plus the \$30,000 pledge, which is time-restricted because its cash arrives in Year 2.
- \$105,000
  > This leaves the \$25,000 spent on the literacy program in the restricted class. Spending a gift for its purpose releases that amount to net assets without donor restrictions.
- \$130,000
  > This counts the matching promise. A promise with a barrier and a right of release is conditional, so nothing is recognized until Bruin raises the matching gifts.
- \$200,000
  > This counts the board's quasi-endowment. Only a donor can impose a restriction; a board designation stays in net assets without donor restrictions.

Net assets with donor restrictions hold what donors, not the board, have restricted: \$75,000 - \$25,000 = \$50,000 left of the literacy gift, plus the \$30,000 pledge, which carries an implied time restriction because it is payable in Year 2, \$80,000 in all. The matching promise is conditional and is not recognized. The quasi-endowment stays in net assets without donor restrictions, where Bruin may show it as board-designated.

</MultipleChoice>

---

## Effect on Net Assets {/* #effect-on-net-assets */}

Before building the statement, find each class's ending balance. A statement built straight from the unadjusted trial balance would close the revenue and expense accounts into their classes and show net assets without donor restrictions of \$1,984,000 (\$2,010,000 + \$1,254,000 of revenue - \$1,280,000 of expenses) and net assets with donor restrictions of \$560,000 (\$220,000 + \$340,000). The adjustments change those figures as follows:

| Adjustment | Without donor restrictions | With donor restrictions | Total |
|---|---:|---:|---:|
| Balances before adjustments | \$1,984,000 | \$560,000 | \$2,544,000 |
| 1. Pledge discount and allowance | 0 | (41,296) | (41,296) |
| 2. Investments to fair value | 60,000 | 0 | 60,000 |
| 3. Contributed land | 180,000 | 0 | 180,000 |
| 4. Conditional grant | (60,000) | 0 | (60,000) |
| 5. Dues received in advance | (36,000) | 0 | (36,000) |
| 6. Perpetual endowment | (200,000) | 200,000 | 0 |
| 7. X-ray release | 50,000 | (50,000) | 0 |
| 8. Board designation | 150,000 | (150,000) | 0 |
| **Adjusted balances** | **\$2,128,000** | **\$518,704** | **\$2,646,704** |

The total column is a useful check. Only adjustments that change an asset or a liability can change total net assets; the last three only move resources between classes, so their totals are zero. Closing the adjusted trial balance gives the same answer from the other direction: \$2,210,000 + \$1,198,000 of revenue and gains - \$1,280,000 of expenses = \$2,128,000 without donor restrictions, and \$20,000 + \$498,704 = \$518,704 with donor restrictions.

<MultipleChoice id="MCQ-FAR-00765">

A bookkeeper for Bruin Community Foundation, a nongovernmental, not-for-profit entity, made four errors in Year 1. Correcting which of the following errors changes Bruin's total net assets?

- Recording a board-designated reserve as donor-restricted
  > The correction moves net assets from one class to the other. Total net assets stay the same, because no asset or liability changes.
- Recording a perpetual endowment gift as unrestricted
  > The gift belongs in net assets with donor restrictions, but moving it there leaves total net assets unchanged.
- Omitting the release of a purpose restriction that was met
  > Recording the release shifts net assets from with donor restrictions to without donor restrictions. The total does not change.
- [o] Crediting a conditional grant advance to revenue
  > The advance is a refundable advance, a liability, until Bruin overcomes the barrier. Moving it from revenue to a liability lowers total net assets.

Total net assets equal total assets minus total liabilities, so only a correction that changes an asset or a liability can change them. Moving the conditional advance from contribution revenue to a refundable advance adds a liability and reduces net assets without donor restrictions. The other three corrections only reclassify resources between the two classes of net assets, so their effect on the total is zero.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00766">

Before correcting its errors, Bruin Community Foundation, a nongovernmental, not-for-profit entity, computed net assets without donor restrictions of \$800,000 at December 31, Year 1. A review found four errors:

| Error | Amount |
|---|---:|
| A gift the donor requires to be held as a permanent endowment was credited to contributions without donor restrictions | \$90,000 |
| A donor-restricted gift was spent on the program the donor specified, but no release of the restriction was recorded | 30,000 |
| Investments that no donor restricted are carried at cost; the unrealized gain to fair value was not recorded | 20,000 |
| A board-designated reserve for equipment was recorded by debiting net assets without donor restrictions and crediting net assets with donor restrictions | 50,000 |

What amount should Bruin report as net assets without donor restrictions at December 31, Year 1, after correcting the errors?

- \$760,000
  > This leaves the board's reserve in net assets with donor restrictions. A board designation stays without donor restrictions, so the \$50,000 moves back.
- \$780,000
  > This leaves out the \$30,000 release. Spending a restricted gift on its purpose moves that amount to net assets without donor restrictions, where the program expense is reported.
- \$790,000
  > This leaves the investments at cost. An NFP reports them at fair value, and the \$20,000 unrealized gain is investment return without donor restrictions.
- [o] \$810,000
  > \$800,000, less \$90,000 for the endowment gift, plus \$30,000 for the release, \$20,000 for the gain, and \$50,000 for the board designation.

Work through each correction's effect on the class. Moving the endowment gift to the restricted class removes \$90,000, and the release, the unrealized gain, and the reversal of the board designation add \$30,000, \$20,000, and \$50,000: \$800,000 - \$90,000 + \$30,000 + \$20,000 + \$50,000 = \$810,000. Only the gain changes total net assets, because it is the only correction that changes an asset or a liability.

```drawing
id: FIG-FAR-01610
# Only one correction changes the total
text: A table. Endowment gift, moved, Without donor restrictions: -90; With donor restrictions: +90; Total: 0. Release, recorded, Without donor restrictions: +30; With donor restrictions: -30; Total: 0. Gain, recorded, Without donor restrictions: +20; With donor restrictions: 0; Total: +20. Board's reserve, moved back, Without donor restrictions: +50; With donor restrictions: -50; Total: 0. Change, Without donor restrictions: +10; With donor restrictions: +10; Total: +20.
table In thousands | Without donor // restrictions | With donor // restrictions | Total
- Endowment gift, moved | -90 | +90 | 0
- Release, recorded | +30 | -30 | 0
- Gain, recorded | +20 | 0 | __+20__
- Board's reserve, moved back | +50 | -50 | 0
- (total) Change | +10 | +10 | +20
[phone]
table Restrictions | Without | With | Total
- Endowment | -90 | +90 | 0
- Release | +30 | -30 | 0
- Gain | +20 | 0 | __+20__
- Reserve | +50 | -50 | 0
- (total) Change | +10 | +10 | +20
small In thousands
```

</MultipleChoice>

---

## The Finished Statement {/* #the-finished-statement */}

Grizzly sequences assets by nearness to cash and liabilities by nearness to payment, as the FASB's illustrative NFP statements do. Property is shown net, and the pledge is shown net with its allowance and discount stated.

```statement
Grizzly Wildlife Fund
Statement of Financial Position
December 31, 2026

| Amount
# Assets
Cash and cash equivalents | $414,000
Accounts receivable | 30,000
Pledges receivable, net of allowance of $15,000 and discount of $26,296 | 258,704
Prepaid expenses | 15,000
Investments, at fair value | 960,000
Cash restricted for endowment | 200,000
Land, buildings, and equipment, net | 1,350,000
---
  Total assets | $3,227,704
===

# Liabilities and Net Assets
Accounts payable and accrued expenses | $85,000
Dues received in advance | 36,000
Refundable advance | 60,000
Note payable | 400,000
---
  Total liabilities | 581,000

Net assets:
  Without donor restrictions:
    Undesignated | 1,978,000
    Board-designated for land acquisition | 150,000
---
      Total without donor restrictions | 2,128,000
  With donor restrictions | 518,704
---
    Total net assets | 2,646,704
---
  Total liabilities and net assets | $3,227,704
===
```

<Picture name="forest-lot" />

Land, buildings, and equipment are \$430,000 of land (including the donated acres) plus \$1,400,000 of buildings and equipment, less \$480,000 of accumulated depreciation. If Grizzly classified its statement as current and noncurrent instead, the present value of the 2027 installment it expects to collect (\$95,000 × 0.9524 = \$90,478) would be a current asset and the other \$168,226 of the pledge noncurrent.

The notes describe the donor restrictions behind the \$518,704:

```statement
Grizzly Wildlife Fund
Note: Net assets with donor restrictions
December 31, 2026

| Amount
Rescue program | $20,000
Education programs | 40,000
New bear enclosure (Panda Industries pledge, also time-restricted) | 258,704
Perpetual endowment for animal care | 200,000
---
Total | $518,704
===
```

<MultipleChoice id="MCQ-FAR-00767">

On December 31, Year 1, Panda Industries unconditionally promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$150,000 for its literacy program, payable \$50,000 on each December 31 of Years 2, 3, and 4. Bruin expects to collect the full amount and discounts pledges at 5%. The present value factors at 5% are 0.9524, 0.9070, and 0.8638 for one, two, and three years. What amount should Bruin report as the current portion of pledges receivable in its classified December 31, Year 1, statement of financial position?

- [o] \$47,620
  > The current portion is the present value of the installment due within a year: \$50,000 × 0.9524 = \$47,620.
- \$50,000
  > This is the undiscounted installment. A pledge collected over several years is measured at present value, including the part due within a year.
- \$88,540
  > This is the noncurrent portion, the present value of the installments due in Years 3 and 4 (\$45,350 + \$43,190). Only the Year 2 installment will be collected within a year.
- \$136,160
  > This is the present value of the whole pledge. The installments due in Years 3 and 4 will not be collected within a year, so they are noncurrent.

The pledge is measured at the present value of the cash Bruin expects to collect: \$50,000 × (0.9524 + 0.9070 + 0.8638) = \$136,160. In a classified statement, the present value of the installment due within the next year, \$47,620, is a current asset, and the other \$88,540 is noncurrent. The whole \$136,160 is in net assets with donor restrictions, both for the literacy program and because the cash arrives in later years.

```drawing
id: FIG-FAR-01611
# Current means the present value of the next payment
text: A bar. The pledge, at present value: $136,160: $47,620 (due in Year 2: current), $45,350 (due in Year 3) and $43,190 (due in Year 4).
stack max=136160 The pledge, at present value: $136,160
- green 47620 $47,620 ;; Due in Year 2: current
- gray 45350 $45,350 ;; Due in Year 3
- gray 43190 $43,190 ;; Due in Year 4
```

</MultipleChoice>

---

## Liquidity and Availability Note {/* #liquidity-and-availability-note */}

<Picture name="nfp-liquidity-jar" />

The quantitative part of the note starts with **financial assets**, not total assets, so prepaid expenses and property never enter it. It then subtracts the financial assets that are not available for general expenditures within the next year: those that donors or the board have put out of reach, and those that will not turn into cash within the year, such as a pledge installment due in a later year, whatever class of net assets they belong to. A board designation is subtracted even though it leaves the net assets without donor restrictions, because it is an internal limit on spending.

A few amounts are easy to put on the wrong side:

- **A pledge due within the year stays in** when its only restriction is time. It will turn into cash in time to be spent, on anything. If a donor promised it for one purpose, it comes out.
- **A term endowment comes out** until its term ends, even though its principal may be spent later.
- **Endowment return that the board has appropriated for next year stays in** when it may be spent on general needs. The appropriation makes it available, while the rest of the endowment and its return come out.

```statement
Grizzly Wildlife Fund
Note: Liquidity and availability
December 31, 2026

| Amount
Financial assets:
  Cash and cash equivalents | $414,000
  Cash restricted for endowment | 200,000
  Accounts receivable | 30,000
  Pledges receivable, net | 258,704
  Investments | 960,000
---
    Total financial assets | 1,862,704

Less amounts not available for general expenditures within one year:
  Perpetual endowment | (200,000)
  Pledge restricted for the bear enclosure | (258,704)
  Cash restricted by donors for the rescue and education programs | (60,000)
  Board-designated land reserve | (150,000)
---
Financial assets available for general expenditures within one year | $1,194,000
===
```

Set against the \$3,227,704 of total assets on the statement, that is a little more than a third:

```drawing
id: FIG-FAR-00326
# A little more than a third of the assets is available
text: A bar of Grizzly's $3,227,704 of total assets, in three parts. $1,194,000 is available for general expenditures within one year. $668,704 is limited by donors or by the board. $1,365,000 is not financial assets: property and prepaid expenses.
slide: far/15.6/finished/4
stack max=3227704 Total assets: $3,227,704
- green 1194000 $1,194,000 ;; Available within one year
- gray 668704 $668,704 ;; Limited by donors // or by the board
- (hatch) 1365000 $1,365,000 ;; Not financial assets: // property and prepaid expenses
```

<Picture name="university" />

The gap can be far wider. On June 30, 2026, Yale University had \$69.5 billion of assets and an endowment of \$53.3 billion. Donors had restricted \$43.2 billion of the endowment. The other \$10.1 billion was money that Yale's own board had chosen to treat as endowment, and nearly all of it is reported without donor restrictions. The liquidity note in [its audited statements](https://your.yale.edu/media/4641/download?inline) puts the financial assets available for general expenditures within one year at \$4.7 billion.

The qualitative part explains the policy behind the numbers. Grizzly aims to keep financial assets available equal to at least six months of expenses, about \$640,000 (half of \$1,280,000), and it invests any excess in liquid securities. The note also says that the board could release its \$150,000 land reserve by a vote if Grizzly needed the money, which is why that amount is labeled a designation, not a restriction.

<MultipleChoice id="MCQ-FAR-00768">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, reports the following assets at December 31, Year 1:

| Asset | Amount |
|---|---:|
| Cash and cash equivalents | \$180,000 |
| Accounts receivable, due within 30 days | 40,000 |
| Pledge receivable, due in Year 3 | 60,000 |
| Investments of a donor's perpetual endowment | 500,000 |
| Other marketable investments | 320,000 |
| Prepaid expenses | 15,000 |
| Land, buildings, and equipment, net | 900,000 |

The board has designated \$100,000 of the other investments as a quasi-endowment. No endowment return has been appropriated for spending in Year 2. What amount should Bruin disclose as financial assets available to meet cash needs for general expenditures within one year of the balance sheet date?

- [o] \$440,000
  > Financial assets total \$1,100,000. Subtract the perpetual endowment (\$500,000), the pledge due in Year 3 (\$60,000), and the board's quasi-endowment (\$100,000).
- \$455,000
  > This adds the prepaid expenses. They are not financial assets: they will be used up, not turned into cash.
- \$500,000
  > This keeps the pledge due in Year 3. Bruin will not collect it within one year, so it cannot meet cash needs in that period.
- \$540,000
  > This keeps the board-designated investments. The designation leaves them in net assets without donor restrictions, but it is an internal limit, so the note subtracts them and may explain that the board could undo it.

The note starts from financial assets: cash, receivables, pledges, and investments, \$1,100,000 in all. Prepaid expenses and property never enter it. It subtracts what donors or the board have put out of reach and what will not become cash within a year: \$1,100,000 - \$500,000 - \$60,000 - \$100,000 = \$440,000.

```drawing
id: FIG-FAR-01612
# Less than half of the financial assets can be spent
text: Bars to compare. Financial assets: $1,100,000: $440,000 (available), $500,000 (endowment) and $160,000 (quasi-endowment and Year 3 pledge). Never in the count: $915,000 (property and prepaid expenses).
stack max=1100000 Financial assets: $1,100,000
- green 440000 $440,000 ;; Available
- gray 500000 $500,000 ;; Endowment
- dark 160000 $160,000 ;; Quasi-endowment // and Year 3 pledge
stack max=1100000 Never in the count
- (hatch) 915000 $915,000 ;; Property and prepaid expenses
```

</MultipleChoice>

### Lines of Credit {/* #lines-of-credit */}

An NFP's ability to meet its cash needs does not rest on its financial assets alone. Many keep an unused bank line of credit for a lean month, and a board-designated reserve could be freed by a vote. These resources belong in the **qualitative** part of the note, which explains how the NFP manages its liquidity, and not in the quantitative total. The total counts only financial assets that exist at the balance sheet date and will be available within a year. An undrawn line of credit is not an asset at all, only the bank's commitment to lend, and drawing on it would bring an equal liability along with the cash.

Suppose Grizzly also had an unused \$250,000 line of credit with its bank. Its financial assets available for general expenditures within one year would still be \$1,194,000. The qualitative part of the note would add that the line is available to meet unexpected needs, beside its explanation that the board could release the \$150,000 land reserve.

<MultipleChoice id="MCQ-FAR-00769">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, reports the following at December 31, Year 1:

| Item | Amount |
|---|---:|
| Cash and cash equivalents | \$250,000 |
| Accounts receivable, due within 30 days | 30,000 |
| Pledge with no purpose restriction, due April 1, Year 2 | 40,000 |
| Cash a donor restricted to building a new reading center | 100,000 |
| Investments, including \$150,000 the board has designated as a quasi-endowment | 400,000 |
| Unused bank line of credit | 200,000 |

What amount should Bruin disclose as financial assets available to meet cash needs for general expenditures within one year of the balance sheet date?

- [o] \$570,000
  > Financial assets total \$820,000. Subtract the cash restricted to the reading center (\$100,000) and the board's quasi-endowment (\$150,000).
- \$670,000
  > This keeps the cash restricted to the reading center. The donor limited it to a building, so it is not available for general expenditures.
- \$720,000
  > This keeps the quasi-endowment. The designation leaves it in net assets without donor restrictions, but it is an internal limit, so the note subtracts it.
- \$770,000
  > This adds the unused line of credit. It is not a financial asset, only the bank's commitment to lend, so it belongs in the qualitative part of the note.

The note starts from financial assets: \$250,000 + \$30,000 + \$40,000 + \$100,000 + \$400,000 = \$820,000. The pledge stays in, because it will be collected within the year and its only restriction is time. The note subtracts the cash restricted to the reading center and the board's quasi-endowment: \$820,000 - \$100,000 - \$150,000 = \$570,000. The line of credit is described in the qualitative part of the note.

</MultipleChoice>

---

## Checks and Common Traps {/* #checks-and-common-traps */}

<Picture name="magnifier" />

**Make everything tie.** Total assets must equal total liabilities plus total net assets (\$3,227,704). The restriction detail in the notes must add to net assets with donor restrictions, and the liquidity table must start from the financial assets on the face of the statement. On a simulation, a mismatch between any two of these is usually the discrepancy you are meant to find.

**Board-designated is still without donor restrictions.** A board vote, however formal, is an internal limit. If an answer choice puts a quasi-endowment or a building reserve in net assets with donor restrictions, it is wrong. The reverse error matters just as much: a donor's endowment gift recorded as unrestricted overstates resources the board can spend.

**Report total net assets.** An NFP has no owners' equity, retained earnings, or other comprehensive income. The statement must show each class and the total, and unrealized gains on investments run through the statement of activities.

<Picture name="hurdles" />

**Conditional is not the same as restricted.** A condition needs a barrier plus a right of return or release, and cash received before the barrier is met is a refundable advance, a liability. A restriction only limits how or when the money is used; it changes the class of net assets but not the timing of the revenue. Panda's pledge is unconditional and restricted; Kodiak's grant is conditional and, once earned, unrestricted.

**Dues paid in advance are a liability, not a restriction.** Exchange revenue received before it is earned is a contract liability under the revenue recognition standard. Recording it as net assets with donor restrictions is a common error: no donor has restricted anything, and Grizzly still owes its members a year of benefits.

**Discount accretion is contribution revenue, not interest.** As time passes, the discount on Panda's pledge unwinds, and the increase is reported as contribution revenue in the pledge's original class. At the end of 2027, the accretion is 5% of the \$258,704 carrying amount:

```journal
Dec 31, 2027
Dr. Discount on pledges receivable[ca] 12,935
    Cr. Contributions with donor restrictions[r] 12,935
```

<MultipleChoice id="MCQ-FAR-00770">

On December 31, Year 1, Polar Co. made an unconditional promise to give Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, \$100,000 on each December 31 of Years 2, 3, and 4 for Grizzly's education program. Grizzly expects to collect the full \$300,000 and recorded the pledge at its present value at 6%, \$267,301 (\$100,000 × 2.673012). What amount should Grizzly recognize in Year 2 for accretion of the discount, and how should it report the accretion, respectively?

- \$10,900; contribution revenue with donor restrictions
  > This spreads the \$32,699 discount evenly over three years. The discount is accreted with the interest method: 6% of the pledge's carrying amount.
- \$16,038; investment return without donor restrictions
  > The amount is right, but accretion on a pledge is not interest or investment income. It is reported as contribution revenue in the class of the original pledge.
- [o] \$16,038; contribution revenue with donor restrictions
  > Accretion is 6% of the \$267,301 carrying amount for Year 2. It is contribution revenue, with donor restrictions like the education pledge itself.
- \$18,000; contribution revenue with donor restrictions
  > This applies 6% to the \$300,000 face amount. Accretion is based on the pledge's present value, the amount Grizzly has recognized so far.

The discount on a multi-year pledge unwinds as the payment dates approach. Grizzly accretes it with the interest method, \$267,301 × 6% = \$16,038 for Year 2, and reports the increase as contribution revenue, not interest income, in the pledge's original class: with donor restrictions, because the gift is for the education program.

```journal
Dec 31, Year 2
Dr. Discount on pledges receivable[ca] 16,038
    Cr. Contributions with donor restrictions[r] 16,038
```

</MultipleChoice>

### Worked Example: A Food Bank's Draft and Six Papers {/* #a-food-banks-draft-and-six-papers */}

A draft can add up and still be wrong, so the way to check one is to go from the papers to the draft: read each paper, find its line, and compare the amount, the line, and the class. The bookkeeper of Honey Valley Food Bank, a nongovernmental, not-for-profit entity, prepared this draft:

```statement
Honey Valley Food Bank
Draft Statement of Financial Position
December 31, Year 1

| Year 1
# Assets
Cash | $500,000
Pledge receivable | 30,000
Food inventory | 130,000
Building and trucks, net | 540,000
---
  Total assets | $1,200,000
===
# Liabilities and Net Assets
Accounts payable | $80,000
Net assets without donor restrictions | 700,000
Net assets with donor restrictions | 420,000
---
  Total liabilities and net assets | $1,200,000
===
```

Six papers in the folder do not agree with it:

| Paper | What it says | What the draft did |
|---|---|---|
| 1. Grant letter | In December, the county paid \$90,000 for 6,000 boxes of food that Honey Valley is to give out in Year 2. It must return the money for boxes it does not give out. None went out in Year 1. | A contribution with donor restrictions |
| 2. Pledge card | A donor will give \$30,000 on June 30, Year 2, with no conditions. It may be used for anything. | A contribution without donor restrictions |
| 3. Board minutes | The board set aside \$100,000 of general money for emergencies. | Net assets with donor restrictions |
| 4. Receiving report | On December 30, a grocer gave canned food with a fair value of \$60,000 and no limits on its use. None was given out by year-end. | Nothing |
| 5. Receipts | A donor gave \$50,000 in Year 1 for school lunches. The food bank paid \$40,000 for them, from its general account. | All \$50,000 still in net assets with donor restrictions |
| 6. Bank letter | The \$500,000 is in two accounts: \$320,000 in the general account, and \$180,000 in one named Freezer Warehouse Gift. A donor gave that \$180,000, and it can be used only to build a freezer warehouse. | One line for cash (the gift is in net assets with donor restrictions, as it should be) |

**1. The grant is conditional.** The 6,000 boxes are a barrier, and the county has a right of return. How likely Honey Valley is to give them out does not matter. Until it does, the cash is a refundable advance:

```journal
Dr. Contributions with donor restrictions[r] 90,000
    Cr. Refundable advance[l] 90,000
```

**2. The pledge has a time restriction.** It is unconditional, so it is revenue in Year 1. Because it will be paid in a later year, and the donor did not say that it was for Year 1, it stays in net assets with donor restrictions until the time comes:

```journal
Dr. Contributions without donor restrictions[r] 30,000
    Cr. Contributions with donor restrictions[r] 30,000
```

**3. The board's reserve is not donor-restricted.** The board set the limit, and the board can undo it:

```journal
Dr. Net assets with donor restrictions[e] 100,000
    Cr. Net assets without donor restrictions[e] 100,000
```

**4. The food was never recorded.** No line of the draft looks wrong, which is why you cannot find this mistake by reading the draft alone:

```journal
Dr. Food inventory[a] 60,000
    Cr. Contributions of nonfinancial assets, without donor restrictions[r] 60,000
```

**5. Part of the lunch gift has been used.** The lunches met the restriction, whichever account paid for them, so \$40,000 is released and \$10,000 stays:

```journal
Dr. Net assets with donor restrictions[e] 40,000
    Cr. Net assets without donor restrictions[e] 40,000
```

**6. The warehouse cash needs its own line.** Cash that a donor limits to a long-term purpose is not reported with cash that is available for current use. Net assets do not change:

```journal
Dr. Cash restricted to a freezer warehouse[a] 180,000
    Cr. Cash[a] 180,000
```

The corrections change the two classes like this:

| | Without donor restrictions | With donor restrictions | Total |
|---|---:|---:|---:|
| Draft | \$700,000 | \$420,000 | \$1,120,000 |
| 1. Grant | - | (90,000) | (90,000) |
| 2. Pledge | (30,000) | 30,000 | - |
| 3. Board's reserve | 100,000 | (100,000) | - |
| 4. Food | 60,000 | - | 60,000 |
| 5. School lunches | 40,000 | (40,000) | - |
| 6. Warehouse cash | - | - | - |
| **Corrected** | **\$870,000** | **\$220,000** | **\$1,090,000** |

```drawing
id: FIG-FAR-00327
# Six corrections, and what each one changes
text: The six corrections in three groups. Two change total net assets: the grant takes off $90,000, and the food adds $60,000. Three change only the class: the pledge, the board's reserve, and the school lunches. One changes only the line: the warehouse cash.
buckets h=200
- ![donated-food] Total net assets
  - Grant: $90,000 lower
  - Food: $60,000 higher
- ![three-folders] Only the class
  - Pledge
  - Board's reserve
  - School lunches
- ![bank] Only the line
  - Warehouse cash
```

Only the grant and the food change total net assets, because only they change total assets or total liabilities. The other four move an amount to another class or another line.

Then prove the restricted class from the papers, as you would support any balance. Every dollar in it should belong to a donor's limit that is still in force:

```drawing
id: FIG-FAR-00328
# Every restricted dollar has a paper
text: The $220,000 of net assets with donor restrictions, in three parts. $180,000 is for the warehouse, supported by the bank letter. $30,000 is due in June, supported by the pledge card. $10,000 is left for school lunches, supported by the receipts.
slide: far/15.8/proof/3
cards h=240
- ![bank] $180,000 ;; The warehouse: // a bank letter
- ![envelope] $30,000 ;; Due in June: // a pledge card
- ![receipts] $10,000 ;; School lunches: // receipts
big With donor restrictions: __$220,000__
```

The bank letter proves that the warehouse cash is there. What proves the limit on it is the donor's own letter, so a complete file has that one too.

The corrected statement balances too, at a total that is \$60,000 higher:

```statement
Honey Valley Food Bank
Statement of Financial Position
December 31, Year 1

| Corrected | Draft
# Assets
Cash | $320,000 | $500,000
Pledge receivable | 30,000 | 30,000
Food inventory | 190,000 | 130,000
Cash restricted to a freezer warehouse | 180,000 | -
Building and trucks, net | 540,000 | 540,000
---
  Total assets | $1,260,000 | $1,200,000
===
# Liabilities and Net Assets
Accounts payable | $80,000 | $80,000
Refundable advance | 90,000 | -
---
  Total liabilities | 170,000 | 80,000
Net assets:
  Without donor restrictions:
    Undesignated | 770,000 | 700,000
    Designated by the board for emergencies | 100,000 | -
  With donor restrictions | 220,000 | 420,000
---
    Total net assets | 1,090,000 | 1,120,000
---
  Total liabilities and net assets | $1,260,000 | $1,200,000
===
```

<MultipleChoice id="MCQ-FAR-01514">

The draft December 31, Year 1, statement of financial position of Bruin Community Foundation, a nongovernmental, not-for-profit entity, shows total assets of \$2,000,000. Three papers do not agree with it:

| Paper | In the draft |
|---|---|
| On December 29, a grocer gave food with a fair value of \$40,000 and no limits on its use. It is still on hand. | Not recorded |
| A donor will give \$25,000 only if Bruin opens a clinic in Year 2. Nothing has been received. | A pledge receivable |
| A county advanced \$70,000 for meals in Year 2. Bruin must return the money for any meals it does not serve. | Cash and contribution revenue |

What amount should Bruin report as total assets?

- \$1,945,000
  > This also takes off the \$70,000 advance. Bruin holds the cash, so it is an asset; what is wrong is the revenue, which should be a refundable advance, a liability.
- \$1,975,000
  > This removes the clinic promise but leaves out the donated food. A gift of food is recognized at its fair value when it is received, whether or not it has been given out.
- [o] \$2,015,000
  > The food adds \$40,000, and the clinic promise, which is conditional, comes off for \$25,000. The county's advance changes a liability, not an asset.
- \$2,040,000
  > This adds the food but keeps the clinic promise. The donor owes nothing unless Bruin opens a clinic, so the promise is conditional and is not yet a receivable.

Take each paper to its line. The food is a contribution of nonfinancial assets, recorded at fair value on December 29: \$40,000 more inventory. The clinic promise has a barrier and releases the donor if it is not met, so it is conditional. It is only disclosed, and the \$25,000 receivable comes off. The county's advance is conditional too, but the cash is in the bank, so the correction moves \$70,000 from revenue to a refundable advance and leaves assets alone. Total assets are \$2,000,000 + \$40,000 - \$25,000 = \$2,015,000.

```drawing
id: FIG-FAR-01613
# Each paper lands on a different line
text: A table. Food, recorded, Assets: +$40,000; Liabilities: $0; Net assets: +$40,000. Clinic promise, removed, Assets: -$25,000; Liabilities: $0; Net assets: -$25,000. County's advance, moved, Assets: $0; Liabilities: +$70,000; Net assets: -$70,000. Change, Assets: +$15,000; Liabilities: +$70,000; Net assets: -$55,000.
table Correction | Assets | Liabilities | Net assets
- Food, recorded | +$40,000 | $0 | +$40,000
- Clinic promise, removed | -$25,000 | $0 | -$25,000
- County's advance, moved | __$0__ | +$70,000 | -$70,000
- (total) Change | +$15,000 | +$70,000 | -$55,000
[phone]
table In thousands | Assets | Owed | Net
- Food | +40 | 0 | +40
- Clinic | -25 | 0 | -25
- County | __0__ | +70 | -70
- (total) Change | +15 | +70 | -55
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01515">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, reports \$240,000 of cash for a new clinic in net assets with donor restrictions. Which of the following documents best supports reporting the amount in that class?

- [o] The donor's letter that limits the gift to building a clinic
  > Only a donor, or a law, can impose a restriction, so the donor's own words are what prove it.
- The bank's letter that shows \$240,000 in a Clinic Fund account
  > This proves that the cash exists. Bruin chose the account's name, and a name does not show that a donor limited the money.
- The board's minutes that set aside \$240,000 for a new clinic
  > A board can reverse its own decision, so the minutes would support a board designation, which is in net assets without donor restrictions.
- The builder's contract that sets a \$240,000 price for a clinic
  > The contract shows what Bruin plans to spend. It says nothing about where the money came from or whether a donor limited its use.

Every dollar in net assets with donor restrictions should trace to a limit that a donor set and that is still in force. The donor's letter shows who set the limit and what it is. The bank's letter supports a different claim, that the cash is there, and a complete file has both. Board minutes and a builder's contract show Bruin's own plans, and plans never create a donor restriction.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00771">

At December 31, Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, reports total assets of \$3,200,000 and total liabilities of \$700,000. Its net assets with donor restrictions are \$900,000, including a \$600,000 permanent endowment. The board has designated \$250,000 of investments without donor restrictions as a reserve for building repairs. What amount should Bruin report as total net assets without donor restrictions?

- \$1,000,000
  > This subtracts the \$600,000 endowment a second time, as if perpetual restrictions were a third class. The \$900,000 of net assets with donor restrictions already includes the endowment.
- \$1,350,000
  > This leaves out the board's reserve. A board designation is an internal decision, so the reserve stays in net assets without donor restrictions, where Bruin may show it as board-designated.
- [o] \$1,600,000
  > Total net assets of \$2,500,000 (\$3,200,000 - \$700,000) less the \$900,000 with donor restrictions. The board's reserve is part of this amount.
- \$2,500,000
  > This is total net assets. It includes the \$900,000 that donors have restricted, which is reported as the other class.

The statement reports total assets, total liabilities, and total net assets, split into two classes. Total net assets are \$3,200,000 - \$700,000 = \$2,500,000. Net assets with donor restrictions, \$900,000, include the endowment as well as the other restricted gifts, so net assets without donor restrictions are \$2,500,000 - \$900,000 = \$1,600,000, including the \$250,000 board-designated reserve.

```drawing
id: FIG-FAR-01614
# Take off the debts, then what donors have limited
text: A bar. Total assets: $3,200,000: $700,000 (liabilities), $900,000 (with donor restrictions) and $1,600,000 (without donor restrictions, the board's $250,000 included).
stack max=3200000 Total assets: $3,200,000
- gray 700000 $700,000 ;; Liabilities
- dark 900000 $900,000 ;; With donor // restrictions
- green 1600000 $1,600,000 ;; Without donor restrictions, // the board's $250,000 included
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00772">

On December 31, Year 1, Kodiak Corp. unconditionally promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$300,000 for its literacy program, payable \$100,000 on each December 31 of Years 2, 3, and 4. Bruin expects to collect the full amount and measured the pledge at its present value at 5%. Kodiak paid the Year 2 installment on time. Present value factors at 5% are:

| Periods | Present value of \$1 |
|---|---:|
| 1 | 0.952381 |
| 2 | 0.907029 |
| 3 | 0.863838 |

What amount should Bruin report as pledges receivable, net, in its December 31, Year 2, statement of financial position?

- \$172,325
  > This subtracts the \$100,000 collected from the original present value of \$272,325 but records no accretion. The discount unwinds by 5% of the carrying amount, \$13,616, in Year 2.
- \$177,087
  > This discounts the two remaining installments for two and three years, as on the date of the promise. At December 31, Year 2, they are due in one and two years.
- [o] \$185,941
  > The original present value of \$272,325, plus \$13,616 of accretion, less the \$100,000 collected. It equals the remaining installments discounted for one and two years.
- \$200,000
  > This is the face amount of the two remaining installments. A multi-year pledge is carried at present value, and \$14,059 of discount remains.

Bruin recorded the pledge at \$100,000 × (0.952381 + 0.907029 + 0.863838) = \$272,325. In Year 2 the discount accretes by \$272,325 × 5% = \$13,616, reported as contribution revenue with donor restrictions, and Kodiak's payment reduces the receivable: \$272,325 + \$13,616 - \$100,000 = \$185,941. That is also the present value of the two installments still due: \$100,000 × (0.952381 + 0.907029) = \$185,941.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00773">

In Year 1, a local dealer gave Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, a pickup truck with a fair value of \$35,000 and no donor restrictions. Grizzly also received \$400,000 of cash gifts with no donor restrictions. How should Grizzly present the gift of the truck in its Year 1 statement of activities?

- Combined with the cash gifts in one contributions line
  > Contributions of nonfinancial assets are presented apart from contributions of cash and other financial assets, so readers can see how much support came in kind.
- As a gain, outside contributions, because nothing was paid
  > A gift of an asset is a contribution, recognized at fair value. Nothing was paid because the dealer gave the truck, which is what makes it a contribution.
- Only in the notes, because no cash changed hands
  > A contributed nonfinancial asset is recognized at its fair value on the date of the gift. Noncash gifts are revenue, not just a disclosure.
- [o] On its own line, as contributions of nonfinancial assets
  > Grizzly recognizes the truck at its \$35,000 fair value and presents it on a separate line from contributions of cash and other financial assets.

A contributed nonfinancial asset is recognized at its fair value on the date of the gift, here \$35,000 of contributions without donor restrictions, because the dealer placed no restriction on the truck. The statement of activities presents contributions of nonfinancial assets on their own line, apart from contributions of cash and other financial assets.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00774">

At December 31, Year 1, the records of Bruin Community Foundation, a nongovernmental, not-for-profit entity, show the following:

| Item | Amount |
|---|---:|
| Accounts payable to vendors | \$45,000 |
| Cash advanced by a foundation under a grant payable only if Bruin opens a reading center by June 30, Year 2, and refundable if it does not | 40,000 |
| Dues received in December for Year 2 memberships whose benefits are worth about what members pay | 25,000 |
| Cash received in December to be held as a permanent endowment | 100,000 |
| Unconditional pledge for the literacy program, payable in Year 2 | 30,000 |

What amount should Bruin report as total liabilities in its December 31, Year 1, statement of financial position?

- \$70,000
  > This leaves out the grant advance. Until Bruin overcomes the barrier by opening the center, the cash it received is a refundable advance, a liability.
- [o] \$110,000
  > Accounts payable of \$45,000, the \$40,000 refundable advance, and \$25,000 of dues received in advance.
- \$140,000
  > This adds the pledge as if it were deferred revenue until its cash arrives. An unconditional pledge is revenue with donor restrictions when it is made; it is a receivable, not a liability.
- \$210,000
  > This adds the endowment gift. A permanent endowment is a contribution with donor restrictions, and Bruin owes the donor nothing.

Only amounts Bruin owes are liabilities: accounts payable, the conditional grant advance, which is a refundable advance until Bruin opens the center, and dues paid for Year 2, a contract liability for benefits it has yet to provide: \$45,000 + \$40,000 + \$25,000 = \$110,000. The endowment gift and the pledge are contributions with donor restrictions. A restriction changes the class of net assets; it does not create a liability.

```drawing
id: FIG-FAR-01615
# Three parties that Bruin still owes something
text: A table. Vendors, What: Payment of their bills; Amount: $45,000. The foundation, What: A center, or its money back; Amount: 40,000. Members, What: Benefits in Year 2; Amount: 25,000. Liabilities, Amount: $110,000.
table Owed to | What | Amount
- Vendors | Payment of their bills | $45,000
- The foundation | A center, or its money back | 40,000
- Members | Benefits in Year 2 | 25,000
- (total) Liabilities | | $110,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00775">

During Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, received three gifts. None of the donors said how long an asset must be used.

| Gift and what Bruin did with it | Amount |
|---|---:|
| Restricted to buying a book-sorting machine; Bruin bought the machine on December 15, Year 1, and placed it in service on January 10, Year 2 | \$70,000 |
| Restricted to the tutoring program; Bruin spent \$10,000 of it on the program in Year 1 | 25,000 |
| Restricted to buying computers; Bruin bought computers for \$46,000 and placed them in service in June, Year 1 | 40,000 |

What amount should Bruin report as net assets with donor restrictions at December 31, Year 1?

- \$15,000
  > This releases the machine gift when the machine is bought. The restriction expires when the machine is placed in service, on January 10, Year 2.
- [o] \$85,000
  > The \$70,000 machine gift is still restricted because the machine was not yet in service, and \$15,000 of the tutoring gift is unspent. The computer gift has been released.
- \$95,000
  > This keeps the \$10,000 spent on tutoring in the restricted class. Spending a gift for its purpose releases that amount.
- \$125,000
  > This keeps the computer gift restricted. A gift for buying a long-lived asset is released when the asset is placed in service, unless the donor says how long it must be used.

A purpose restriction on a gift for buying a long-lived asset expires when the asset is placed in service, so the computer gift was released in June, Year 1, while the machine gift stays restricted until January 10, Year 2. The tutoring gift is released as it is spent. Net assets with donor restrictions are \$70,000 + (\$25,000 - \$10,000) = \$85,000.

```drawing
id: FIG-FAR-01616
# Buying the machine does not release the gift
text: A timeline. December 15: Bought. December 31: Year 1 ends. January 10: In service. A period: The $70,000 is still restricted. With $15,000 left of the tutoring gift, $85,000 is restricted at year-end.
timeline 0..28 pad=150
- 0 w=300 December 15 ;; Bought
- 16 w=340 December 31 ;; Year 1 ends
- 26 w=300 January 10 ;; __In service__
- span green 0..26 The $70,000 is still restricted
small With $15,000 left of the tutoring gift, $85,000 is restricted at year-end.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00776">

In Year 1, a bookkeeper for Bruin Community Foundation, a nongovernmental, not-for-profit entity, credited contributions without donor restrictions for a \$50,000 cash gift that the donor had restricted to the summer reading program. Bruin spent \$20,000 of the gift on the program, recording the expense but no release of restriction. What is the effect of correcting the records on net assets without donor restrictions and on total net assets at December 31, Year 1, respectively?

- [o] Decrease of \$30,000; no effect
  > Moving the gift to the restricted class removes \$50,000, and recording the release for the \$20,000 spent returns \$20,000. No asset or liability changes.
- Decrease of \$50,000; no effect
  > This moves the gift but records no release. The \$20,000 spent on the program satisfied that much of the restriction, so it is released.
- Decrease of \$30,000; decrease of \$30,000
  > The corrections only move resources between the two classes of net assets. Total net assets change only when an asset or a liability changes.
- Increase of \$20,000; no effect
  > This records the release but leaves the gift in the wrong class. The gift belongs in contributions with donor restrictions, which removes \$50,000 from the without donor restrictions class.

Two entries correct the records. Moving the gift to contributions with donor restrictions reduces net assets without donor restrictions by \$50,000, and recording the release for the \$20,000 spent on the program moves \$20,000 back. The net effect is a \$30,000 decrease in net assets without donor restrictions and an equal increase in net assets with donor restrictions. Neither entry changes an asset or a liability, so total net assets do not change.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00777">

Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, reports the following at December 31, Year 1:

| Item | Amount |
|---|---:|
| Cash and cash equivalents | \$500,000 |
| Cash restricted for a perpetual endowment | 300,000 |
| Accounts receivable, due within 30 days | 40,000 |
| Pledges receivable, net, all due in Year 2 and restricted by the donor to building a new bear enclosure | 180,000 |
| Investments without donor restrictions | 700,000 |
| Prepaid expenses | 20,000 |

The board has designated \$200,000 of the investments for buying land. What amount should Grizzly disclose as financial assets available to meet cash needs for general expenditures within one year of the balance sheet date?

- [o] \$1,040,000
  > Financial assets of \$1,720,000, less the endowment (\$300,000), the pledges restricted to the enclosure (\$180,000), and the board's land reserve (\$200,000).
- \$1,060,000
  > This adds the prepaid expenses. They are not financial assets: they will be used up, not turned into cash.
- \$1,220,000
  > This keeps the pledges because they are due within a year. They will become cash in Year 2, but the donor restricted that cash to building the enclosure, not to general expenditures.
- \$1,240,000
  > This keeps the board-designated investments. A board designation is an internal limit, so the note subtracts it even though it stays in net assets without donor restrictions.

The note starts from financial assets: \$500,000 + \$300,000 + \$40,000 + \$180,000 + \$700,000 = \$1,720,000. Prepaid expenses are not financial assets. It then subtracts what donors or the board have put out of reach for general expenditures: \$1,720,000 - \$300,000 - \$180,000 - \$200,000 = \$1,040,000.

</MultipleChoice>
