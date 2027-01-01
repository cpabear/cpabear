---
uid: far-business-combinations
description: "The acquisition method for FAR: goodwill, bargain purchases, noncontrolling interest, and acquisition costs. Free FAR chapter with practice questions."
---

# Business Combinations

<Picture name="park-deal" />

Under **ASC 805**, a **business combination** occurs when one company, the **acquirer**, obtains control of a business. FAR tests consolidated financial statements, and every consolidation of an acquired subsidiary starts from numbers set on the acquisition date: the fair value of what was acquired, the noncontrolling interest, and goodwill. This chapter covers those foundations and the elimination entry they produce, which the [Consolidated Financial Statements](./consolidated-financial-statements.md) chapter then builds on. The topic as a whole, including business versus asset acquisitions, the consideration transferred, contingent consideration, and measurement period adjustments, is tested in the BAR section and covered in depth in the BAR [Business Combinations](../../bar/technical-accounting-combinations-and-reporting/business-combinations.md) chapter.

:::note[FAR vs. BAR scope]
Detailed acquisition-method accounting, including bargain purchases, measurement period adjustments, in-process research and development (IPR&D), acquisition-related costs, contingent consideration, and goodwill impairment testing, is tested on the **BAR** exam. **FAR** tests consolidation procedures (Blueprint Area I.A.6) that build on acquisition-date fair values, goodwill, and noncontrolling interests. Read this chapter as the foundation for [Consolidated Financial Statements](./consolidated-financial-statements.md), and consult BAR's [Business Combinations](../../bar/technical-accounting-combinations-and-reporting/business-combinations.md) if you are preparing for BAR.
:::

## The Acquisition Method {/* #the-acquisition-method */}

Under U.S. GAAP, every business combination is accounted for using the **acquisition method**. (The older pooling-of-interests method is no longer permitted.) The acquirer:

1. Identifies the **acquirer**
2. Determines the **acquisition date**, the date it obtains control
3. Recognizes and measures the **identifiable assets acquired**, the **liabilities assumed**, and any **noncontrolling interest (NCI)**
4. Recognizes and measures **goodwill** or a **gain from a bargain purchase**

In most FAR questions the acquirer is obvious: it is the company that pays for and gains control of the other. Harder cases, such as share exchanges in which the legal acquirer is not the accounting acquirer, and the updated GAAP rules for identifying the acquirer in acquisitions of variable interest entities (taking effect in 2027), are BAR topics.

The guiding idea is that the acquirer has bought the acquiree's assets and liabilities at current prices. Identifiable assets acquired and liabilities assumed are therefore measured at **fair value (FV)** on the acquisition date, with limited exceptions such as deferred taxes and employee benefits, which follow their own standards. The acquiree's old book values do not carry over.

<MultipleChoice id="MCQ-FAR-00618">

On January 1, Year 1, Bear Co. acquired 100% of the voting stock of Polar Co. for \$900,000 in cash. On that date, the two companies' land had the following values:

| | Carrying amount | Fair value |
|---|---:|---:|
| Bear Co. | \$400,000 | \$600,000 |
| Polar Co. | 200,000 | 350,000 |

Polar bought its land 10 years earlier. What amount should Bear report as land in its consolidated balance sheet immediately after the acquisition?

- \$600,000
  > This adds the two carrying amounts. The acquirer has bought Polar's land at its current price, so Polar's land enters the consolidated balance sheet at its \$350,000 fair value.
- [o] \$750,000
  > Bear's own land stays at its \$400,000 carrying amount, and Polar's land is measured at its \$350,000 acquisition-date fair value.
- \$800,000
  > This reverses the roles of the two companies, measuring Bear's land at fair value and Polar's at its carrying amount. Only the acquiree's assets are remeasured.
- \$950,000
  > This measures both companies' land at fair value. The acquisition method remeasures the assets acquired, not the acquirer's own assets, which stay at their carrying amounts.

The acquisition method treats Bear as having bought Polar's identifiable assets and assumed its liabilities at their acquisition-date fair values, so Polar's \$200,000 book value does not carry over. Bear has bought nothing of its own, so its land stays at \$400,000. Consolidated land is \$400,000 + \$350,000 = \$750,000. When Polar bought its land does not matter.

</MultipleChoice>

---

## Goodwill and Bargain Purchases {/* #goodwill-and-bargain-purchases */}

**Goodwill** is what the acquirer pays for that cannot be identified as a separate asset, such as an assembled workforce and expected synergies. It is measured as a residual:

$$
\text{Goodwill} = (\text{Consideration Transferred} + \text{NCI at FV}) - \text{FV of Identifiable Net Assets}
$$

Goodwill is recognized only in a business combination; internally generated goodwill is never capitalized. It is **not amortized**. Instead, it is tested for **impairment** at least annually at the reporting unit level. Private companies (and not-for-profit entities) may elect an alternative that amortizes goodwill straight-line over 10 years or less.

If the formula produces a negative number, the acquirer has made a **bargain purchase**: the fair value of the identifiable net assets exceeds the consideration plus the NCI. Because a bargain is unusual, the acquirer must first **reassess** whether it has identified and measured all assets acquired and liabilities assumed correctly, and **review** the procedures used to measure the fair values. If a bargain still exists, the acquirer recognizes the gain in **earnings** on the acquisition date.

Grizzly Inc. acquires 100% of Sloth Security for \$400,000. After the required reassessment, Sloth's identifiable net assets have a fair value of \$450,000, so Grizzly recognizes a \$50,000 bargain purchase gain:

```journal
Dr. Net identifiable assets[a]    450,000
    Cr. Cash[a]                        400,000
    Cr. Gain on bargain purchase[g]     50,000
```

<MultipleChoice id="MCQ-FAR-00619">

On January 1, Year 1, Grizzly Inc., a public business entity, acquired 70% of the voting stock of Kodiak Corp. for \$560,000 in cash. The fair value of the noncontrolling interest was \$240,000. Kodiak's identifiable net assets had a book value of \$500,000 and a fair value of \$650,000. Grizzly's annual impairment tests in Year 1 and Year 2 found no impairment. What amount should Grizzly report as goodwill in its December 31, Year 2, consolidated balance sheet?

- \$105,000
  > This compares Grizzly's \$560,000 price with only its 70% share of Kodiak's identifiable net assets, leaving out the noncontrolling interest's share of goodwill. U.S. GAAP measures the noncontrolling interest at fair value, so goodwill is recognized for all of Kodiak.
- \$120,000
  > This amortizes goodwill over 10 years. That is an accounting alternative for private companies and not-for-profit entities; a public business entity does not amortize goodwill.
- [o] \$150,000
  > The \$560,000 consideration plus the \$240,000 noncontrolling interest, less the \$650,000 fair value of Kodiak's identifiable net assets. With no impairment, goodwill is unchanged.
- \$300,000
  > This measures goodwill against the book value of Kodiak's net assets. Goodwill is the excess over their fair value; the \$150,000 by which fair value exceeds book value goes to the individual assets.

Goodwill is (\$560,000 + \$240,000) - \$650,000 = \$150,000. It is recorded in the consolidation worksheet each year as part of the investment elimination, and it stays at \$150,000: a public business entity does not amortize goodwill but tests it for impairment, and the tests found none. (Impairment testing itself is a BAR topic.)

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00620">

On January 1, Year 1, Grizzly Inc. acquired 80% of the voting stock of Sloth Security for \$340,000 in cash, when the fair value of the noncontrolling interest was \$85,000. Grizzly first measured Sloth's identifiable net assets, which had a carrying amount of \$380,000, at a fair value of \$540,000. On reassessment, it found a \$40,000 warranty obligation that Sloth had not recorded. What amount should Grizzly recognize as a gain on bargain purchase?

- [o] \$75,000
  > After the reassessment, the identifiable net assets are worth \$500,000, which exceeds the \$425,000 of consideration and noncontrolling interest by \$75,000.
- \$115,000
  > This uses the fair value before the reassessment. The warranty obligation is a liability assumed in the combination, so it reduces the identifiable net assets to \$500,000.
- \$120,000
  > This is the excess of the net assets' fair value over Sloth's carrying amount. That excess is the step-up to fair value; the gain compares fair value with the consideration plus the noncontrolling interest.
- \$160,000
  > This compares Grizzly's \$340,000 price with 100% of Sloth's identifiable net assets and leaves out the \$85,000 noncontrolling interest.

A bargain purchase arises when the fair value of the identifiable net assets exceeds the consideration transferred plus the fair value of the noncontrolling interest. Before recognizing a gain, the acquirer reassesses whether it has identified all assets acquired and liabilities assumed, and here it found an unrecorded \$40,000 obligation. Identifiable net assets are \$540,000 - \$40,000 = \$500,000, and the gain is \$500,000 - (\$340,000 + \$85,000) = \$75,000, recognized in earnings on the acquisition date. Sloth's carrying amount plays no part.

```drawing
id: FIG-FAR-01427
# The second look makes the gain smaller
text: A bar. Net assets, as first measured: $540,000: $425,000 (price and noncontrolling interest), $75,000 (gain) and $40,000 (warranty).
stack max=540000 Net assets, as first measured: $540,000
- gray 425000 $425,000 ;; Price and noncontrolling interest
- green 75000 $75,000 ;; Gain
- (hatch) 40000 $40,000 ;; Warranty
```

</MultipleChoice>

### Measuring the Noncontrolling Interest {/* #measuring-the-noncontrolling-interest */}

Under U.S. GAAP the noncontrolling interest enters the goodwill formula at its acquisition-date fair value. When the acquiree's shares trade in an active market, that fair value is usually the quoted price of the shares the acquirer did not buy, times the number of those shares. When they do not trade, the acquirer uses another valuation technique.

The fair value of a noncontrolling share is often lower than the price the acquirer paid per share. The acquirer's price includes a **control premium**, an amount paid for the power to direct the business, and a noncontrolling share carries no such power. So the noncontrolling interest is not found by grossing up the acquirer's price to 100% of the shares.

Panda Industries buys 90,000 of the 100,000 outstanding shares of Kodiak Corp. for \$12 per share, \$1,080,000 in total. On the acquisition date, Kodiak's remaining shares trade at \$10, and the fair value of its identifiable net assets is \$1,000,000. The noncontrolling interest is 10,000 × \$10 = \$100,000, and goodwill is (\$1,080,000 + \$100,000) - \$1,000,000 = \$180,000. Grossing up Panda's price would have valued the noncontrolling interest at \$120,000 and overstated goodwill by \$20,000.

```drawing
id: FIG-FAR-00283
# The control premium is in Panda's price alone
text: Two bars for one share of Kodiak Corp. Panda pays $12, which is the $10 that the share trades at and a control premium of $2. To another owner, a share is worth the $10 alone.
stack max=12 What Panda pays for one share: $12
- gray 10 $10 ;; The market price
- green 2 $2 ;; Control premium
stack max=12 What another owner's share is worth
- gray 10 $10 ;; The market price
```

<MultipleChoice id="MCQ-FAR-00621">

On January 1, Year 1, Bear Co. acquired 60,000 of the 80,000 outstanding shares of Polar Co.'s common stock for \$25 per share in cash. On that date, Polar's remaining shares traded in an active market at \$21 per share. The carrying amount of Polar's net assets was \$1,400,000, and the fair value of its identifiable net assets was \$1,700,000. What amount should Bear report as goodwill in its consolidated balance sheet immediately after the acquisition?

- [o] \$220,000
  > Bear's \$1,500,000 price plus the \$420,000 fair value of the 20,000 noncontrolling shares at their quoted price, less the \$1,700,000 fair value of Polar's identifiable net assets.
- \$225,000
  > This values the noncontrolling interest at its 25% share of the identifiable net assets, \$425,000. U.S. GAAP measures it at fair value, which here is the quoted price of the shares Bear did not buy.
- \$300,000
  > This grosses up Bear's \$25 price to all 80,000 shares, valuing the noncontrolling interest at \$500,000. Bear's price includes a control premium that the noncontrolling shares, quoted at \$21, do not carry.
- \$520,000
  > This measures goodwill against the \$1,400,000 carrying amount of Polar's net assets. Goodwill is the excess over the fair value of the identifiable net assets.

Bear paid 60,000 × \$25 = \$1,500,000. The noncontrolling interest is measured at its acquisition-date fair value, the quoted price of the 20,000 shares Bear did not buy: 20,000 × \$21 = \$420,000. Goodwill is (\$1,500,000 + \$420,000) - \$1,700,000 = \$220,000. The \$4 per share by which Bear's price exceeds the market price is the premium Bear paid for control, and it is not part of the noncontrolling interest's fair value.

</MultipleChoice>

---

## Example: Acquisition with a Noncontrolling Interest {/* #example-acquisition-with-a-noncontrolling-interest */}

Bear Co. acquires 80% of Polar Co. on January 1 for **\$640,000** of consideration. The fair value of the 20% NCI is **\$160,000**. Polar Co.'s balances at acquisition are:

| Account | Book Value | Fair Value |
|---|--:|--:|
| Total assets | \$700,000 | \$850,000 |
| Total liabilities | \$200,000 | \$200,000 |
| **Net assets** | **\$500,000** | **\$650,000** |

Polar Co.'s book equity consists of common stock of \$100,000, additional paid-in capital (APIC) of \$150,000, and retained earnings of \$250,000, a total of \$500,000.

Goodwill is:

$$
\text{Goodwill} = (\$640{,}000 + \$160{,}000) - \$650{,}000 = \$150{,}000
$$

The assets must also be stepped up from book value to fair value: \$850,000 - \$700,000 = \$150,000. Assume \$50,000 of that step-up is a customer relationship intangible that Polar never recorded (internally developed intangibles are not on the acquiree's books), and \$100,000 relates to Polar's equipment.

```drawing
id: FIG-FAR-00284
# Goodwill is what is left of Polar's $800,000
text: Two bars of $800,000, the value of all of Polar on the acquisition date. The first is $640,000 that Bear paid for 80% and $160,000 for the other 20%. The second is what is inside: $500,000 of net assets on Polar's books, a step-up of $150,000, and $150,000 of goodwill.
slide: far/14.1/bought/5
stack max=800000 What all of Polar is worth: $800,000
- gray 640000 $640,000 ;; Bear's price for 80%
- dark 160000 $160,000 ;; The other 20%
stack max=800000 What is inside
- gray 500000 $500,000 ;; Net assets on Polar's books
- (hatch) 150000 $150,000 ;; Step-up
- green 150000 $150,000 ;; Goodwill
```

<MultipleChoice id="MCQ-FAR-00622">

On January 1, Year 1, Bear Co. acquired 80% of the voting stock of Polar Co. for \$720,000 in cash. The fair value of the 20% noncontrolling interest was \$180,000. On that date, Bear's own equipment had a carrying amount of \$900,000, and Polar's equipment had a carrying amount of \$300,000 and a fair value of \$380,000. What amount should Bear report as equipment in its consolidated balance sheet immediately after the acquisition?

- \$1,200,000
  > This adds the two carrying amounts. Polar's equipment is measured at its acquisition-date fair value, not at Polar's book value.
- \$1,204,000
  > This includes only Bear's 80% share of Polar's equipment at fair value. Consolidation brings in all of a subsidiary's assets, and the noncontrolling interest's share is shown in equity.
- \$1,264,000
  > This steps Polar's equipment up for only Bear's 80% share of the \$80,000 excess over book value. Under U.S. GAAP, the subsidiary's assets are stepped up to 100% of fair value.
- [o] \$1,280,000
  > Bear's equipment at its \$900,000 carrying amount plus all of Polar's equipment at its \$380,000 fair value, even though Bear owns only 80% of Polar.

Because Bear controls Polar, the consolidated balance sheet includes all of Polar's assets, not 80% of them, and the acquisition method measures them at their full fair value. Polar's equipment is stepped up by \$80,000 to \$380,000, and consolidated equipment is \$900,000 + \$380,000 = \$1,280,000. The noncontrolling interest's 20% claim appears in equity at its \$180,000 fair value, which together with Bear's \$720,000 measures 100% of Polar.

</MultipleChoice>

### The Elimination Entry {/* #the-elimination-entry */}

In the consolidation workpapers, the parent's investment account is replaced with the subsidiary's assets and liabilities at fair value. The entry is often remembered as **CAR IN BIG**:

| Letter | Action | Side |
|---|---|---|
| **C** | Eliminate subsidiary **Common stock** | Debit |
| **A** | Eliminate subsidiary **APIC** | Debit |
| **R** | Eliminate subsidiary **Retained earnings** | Debit |
| **I** | Eliminate the parent's **Investment** account | Credit |
| **N** | Record the **Noncontrolling interest** at fair value | Credit |
| **B** | Adjust net assets from **Book value** to 100% fair value | Debit (credit if FV is below book) |
| **I** | Record **Identifiable intangibles** at fair value | Debit |
| **G** | Record **Goodwill** | Debit |

```journal
Dr. Common stock (Polar)[e]    100,000
Dr. APIC (Polar)[e]            150,000
Dr. Retained earnings (Polar)[e]  250,000
Dr. Equipment step-up[a]       100,000
Dr. Customer relationships[a]   50,000
Dr. Goodwill[a]                150,000
    Cr. Investment in Polar[a]         640,000
    Cr. Noncontrolling interest[e]     160,000
```

The debits total \$800,000, the **full (100%) fair value** of Polar: the parent's \$640,000 plus the NCI's \$160,000. That is also the fair value of the identifiable net assets (\$650,000) plus goodwill (\$150,000), a quick way to check your entry.

Because the entry removes all of Polar's equity accounts, the consolidated balance sheet on the acquisition date shows Bear's own equity (including any shares Bear issued to pay for Polar) plus the \$160,000 NCI, presented within equity. Consolidated retained earnings is Bear's alone: Polar's earnings before the acquisition were earned for its former owners, not for the group. U.S. GAAP measures the NCI at its acquisition-date fair value, so goodwill includes the NCI's share. IFRS also allows the NCI to be measured at its proportionate share of the identifiable net assets (here 20% × \$650,000 = \$130,000), which leaves the NCI's share of goodwill unrecorded.

<MultipleChoice id="MCQ-FAR-00623">

On January 1, Year 1, Bear Co. acquired 75% of the voting stock of Polar Co. for \$600,000 in cash. The fair value of the noncontrolling interest was \$200,000, and the fair value of Polar's identifiable net assets was \$700,000. Immediately before the acquisition, the stockholders' equity of the two companies was:

| | Bear Co. | Polar Co. |
|---|---:|---:|
| Common stock | \$500,000 | \$100,000 |
| Retained earnings | 900,000 | 300,000 |
| Total stockholders' equity | 1,400,000 | 400,000 |

What amount should Bear report as total equity in its consolidated balance sheet immediately after the acquisition?

- \$1,400,000
  > This is Bear's equity alone. The noncontrolling interest is the claim of Polar's other owners and is presented within consolidated equity, not as a liability or outside equity.
- \$1,575,000
  > This measures the noncontrolling interest at 25% of Polar's identifiable net assets (\$175,000), an option under IFRS. U.S. GAAP measures it at its \$200,000 acquisition-date fair value.
- [o] \$1,600,000
  > Bear's \$1,400,000 of equity plus the \$200,000 noncontrolling interest at fair value. Polar's own equity is eliminated against Bear's investment.
- \$1,800,000
  > This adds Polar's \$400,000 of book equity instead of the noncontrolling interest. The elimination entry removes all of the subsidiary's equity accounts.

Bear paid cash, so its own equity is unchanged at \$1,400,000. In consolidation, Polar's common stock and retained earnings are eliminated against Bear's \$600,000 investment, and the noncontrolling interest is recorded at its \$200,000 fair value, within equity. Consolidated equity is \$1,400,000 + \$200,000 = \$1,600,000, and consolidated retained earnings is Bear's \$900,000 alone. The elimination entry also steps Polar's net assets up by \$300,000 to fair value and records \$100,000 of goodwill (\$600,000 + \$200,000 - \$700,000):

```journal
Jan 1, Year 1
Dr. Common stock (Polar)[e] 100,000
Dr. Retained earnings (Polar)[e] 300,000
Dr. Net assets step-up[a] 300,000
Dr. Goodwill[a] 100,000
    Cr. Investment in Polar[a] 600,000
    Cr. Noncontrolling interest[e] 200,000
```

```drawing
id: FIG-FAR-01428
# Polar's own equity drops out
text: Bars to compare. Consolidated equity: $1,600,000: $1,400,000 (Bear's equity, unchanged) and $200,000 (noncontrolling). Polar's stock and retained earnings: $400,000 (eliminated).
stack max=1600000 Consolidated equity: $1,600,000
- gray 1400000 $1,400,000 ;; Bear's equity, unchanged
- green 200000 $200,000 ;; Noncontrolling
stack max=1600000 Polar's stock and retained earnings
- (hatch) 400000 $400,000 ;; Eliminated
```

</MultipleChoice>

### When Fair Value Reduces Net Assets {/* #when-fair-value-reduces-net-assets */}

<Picture name="sale" />

Polar's adjustments are all increases, but remeasurement to fair value works in both directions. An acquired asset worth less than its carrying amount, such as a building in a weak property market or inventory that has become hard to sell, is written down to fair value, so line B of the elimination entry credits that asset. Liabilities assumed are measured at fair value too. Fixed-rate debt is worth more than its carrying amount when market interest rates have fallen since it was issued, and less when they have risen, so the elimination entry records a premium or a discount on it.

A write-down of an asset and a write-up of a liability both reduce the fair value of the identifiable net assets. With the consideration and the noncontrolling interest unchanged, each one raises goodwill by the same amount.

Suppose instead that one of Polar's buildings had been worth \$30,000 less than its carrying amount and its notes payable \$20,000 more. Polar's identifiable net assets would be \$650,000 - \$30,000 - \$20,000 = \$600,000, and goodwill would be \$800,000 - \$600,000 = \$200,000. The elimination entry would add credits of \$30,000 to the building and \$20,000 to a premium on the notes, and its debit to goodwill would rise by \$50,000, so it would still balance.

```drawing
id: FIG-FAR-00285
# When the net assets are worth less, goodwill is more
text: Two bars of the same $800,000. In the original example, net assets of $650,000 leave goodwill of $150,000. With the building worth $30,000 less and the notes payable $20,000 more, net assets of $600,000 leave goodwill of $200,000.
stack max=800000 The original example: $800,000
- gray 650000 $650,000 ;; Net assets at fair value
- green 150000 $150,000 ;; Goodwill
stack max=800000 Building worth less, notes worth more: still $800,000
- gray 600000 $600,000 ;; Net assets at fair value
- green 200000 $200,000 ;; Goodwill
```

<MultipleChoice id="MCQ-FAR-00624">

On January 1, Year 1, Grizzly Inc. acquired 100% of the voting stock of Sloth Security for \$900,000 in cash. On that date, Sloth's balances were:

| | Carrying amount | Fair value |
|---|---:|---:|
| Current assets | \$250,000 | \$250,000 |
| Building | 600,000 | 540,000 |
| Equipment | 150,000 | 230,000 |
| Notes payable | 200,000 | 230,000 |

Sloth's notes bear interest at a fixed 8%, and market rates for similar notes have since fallen to 6%. What amount should Grizzly report as goodwill in its consolidated balance sheet immediately after the acquisition?

- \$50,000
  > This writes assets up but not down, leaving the building at its \$600,000 carrying amount. An asset worth less than its carrying amount is written down to fair value, which reduces the identifiable net assets.
- \$80,000
  > This leaves the notes payable at their \$200,000 carrying amount. Liabilities assumed are measured at fair value too, and the \$30,000 increase reduces the identifiable net assets.
- \$100,000
  > This measures goodwill against the \$800,000 carrying amount of Sloth's net assets. Goodwill is the excess over their fair value.
- [o] \$110,000
  > The \$900,000 price less the \$790,000 fair value of Sloth's identifiable net assets, with the building written down and the notes written up to fair value.

Sloth's identifiable net assets at fair value are \$250,000 + \$540,000 + \$230,000 - \$230,000 = \$790,000. The building's \$60,000 write-down and the notes' \$30,000 increase both reduce the net assets, and the equipment's \$80,000 step-up increases them, a net decrease of \$10,000 from their \$800,000 carrying amount. Goodwill is \$900,000 - \$790,000 = \$110,000.

</MultipleChoice>

### The Consolidated Balance Sheet on the Acquisition Date {/* #the-consolidated-balance-sheet-on-the-acquisition-date */}

<Picture name="three-books" />

A question that asks for consolidated amounts "immediately after the acquisition" needs only the elimination entry: the subsidiary has earned nothing for the group yet, and there are no intercompany transactions to remove. Start from the parent's own balance sheet after it has recorded the acquisition. The cash it paid has already left its books, any shares it issued are already in its equity, and its investment in the subsidiary is an asset. Then remove the investment, add all of the subsidiary's assets and liabilities at fair value (including identifiable intangibles the subsidiary never recorded), add goodwill, and add the noncontrolling interest to equity. The parent's own assets and liabilities stay at their carrying amounts.

Back in the original example, suppose Bear paid cash for its 80% of Polar, and after recording the payment, Bear's own balance sheet shows total assets of \$2,000,000, including the \$640,000 investment in Polar, liabilities of \$700,000, and equity of \$1,300,000. Consolidated total assets are \$2,000,000 - \$640,000 + \$850,000 of Polar's assets at fair value (including the customer relationships) + \$150,000 of goodwill = \$2,360,000. Consolidated liabilities are \$700,000 + \$200,000 = \$900,000, and consolidated equity is Bear's \$1,300,000 plus the \$160,000 noncontrolling interest, \$1,460,000. The two sides balance at \$2,360,000, a useful check on the work.

```drawing
id: FIG-FAR-00286
# The group's two sides balance at $2,360,000
text: Two bars of $2,360,000. The assets are $1,360,000 of Bear's own, without its investment in Polar, $850,000 of Polar's at fair value, and $150,000 of goodwill. The other side is $900,000 of liabilities, $1,300,000 of Bear's equity, and $160,000 of noncontrolling interest.
slide: far/14.1/sheet
stack max=2360000 Assets: $2,360,000
- gray 1360000 $1,360,000 ;; Bear's own, without // the investment
- dark 850000 $850,000 ;; Polar's, at // fair value
- green 150000 $150,000 ;; Goodwill
stack max=2360000 Liabilities and equity: $2,360,000
- gray 900000 $900,000 ;; Liabilities, // Bear's and Polar's
- dark 1300000 $1,300,000 ;; Bear's equity
- green 160000 $160,000 ;; NCI
```

<MultipleChoice id="MCQ-FAR-00625">

After it paid \$540,000 in cash for 90% of Polar Co.'s voting stock, Bear Co. had total assets of \$1,800,000, including the investment in Polar, and total liabilities of \$600,000. The fair value of the noncontrolling interest was \$60,000. Polar's assets had a carrying amount of \$520,000 and a fair value of \$620,000, and its liabilities had a fair value of \$150,000. What amount should Bear report as total assets in its consolidated balance sheet immediately after the acquisition?

- \$1,860,000
  > This adds Polar's \$470,000 of net assets at fair value instead of its \$620,000 of assets. The consolidated balance sheet reports all of the subsidiary's assets and all of its liabilities, each in full.
- \$1,880,000
  > This leaves out goodwill. Bear's \$540,000 price plus the \$60,000 noncontrolling interest exceeds the \$470,000 fair value of Polar's identifiable net assets by \$130,000, which is reported as goodwill.
- [o] \$2,010,000
  > Bear's assets without the \$540,000 investment, \$1,260,000, plus Polar's assets at their \$620,000 fair value, plus \$130,000 of goodwill.
- \$2,550,000
  > This keeps Bear's \$540,000 investment alongside Polar's assets and goodwill. The elimination entry replaces the investment with what it paid for, so keeping both counts Polar twice.

Goodwill is (\$540,000 + \$60,000) - (\$620,000 - \$150,000) = \$130,000. Bear's balance sheet already reflects the cash it paid, so the only change to its own assets is removing the \$540,000 investment. Consolidated total assets are \$1,800,000 - \$540,000 + \$620,000 + \$130,000 = \$2,010,000. As a check, consolidated liabilities are \$600,000 + \$150,000 = \$750,000, and consolidated equity is Bear's \$1,200,000 plus the \$60,000 noncontrolling interest, \$1,260,000, which together also total \$2,010,000.

```drawing
id: FIG-FAR-01429
# The investment goes out, and what it bought comes in
text: A running total: Bear's assets, $1,800,000; investment in Polar, minus $540,000; Polar's assets, plus $620,000; goodwill, plus $130,000; group assets, $2,010,000.
bridge h=360 min=1000000 $
- (start) Bear's // assets | 1800000
- Investment // in Polar | -540000
- Polar's // assets | +620000
- Goodwill | +130000
- (total) Group // assets | 2010000
small The columns start at $1,000,000.
[phone]
table | Amount
- Bear's assets | $1,800,000
- Investment in Polar | (540,000)
- Polar's assets | 620,000
- Goodwill | 130,000
- (total) Group assets | $2,010,000
```

</MultipleChoice>

### Fair Value Adjustments in Later Years {/* #fair-value-adjustments-in-later-years */}

<Picture name="ledger" />

The subsidiary keeps its own books at its old carrying amounts unless it elects pushdown accounting, so the fair value adjustments exist only in the consolidation worksheet. Each year the worksheet records them again and then records the expense they have caused, because a stepped-up asset costs the group more as it is used up than it cost the subsidiary.

Each adjustment is expensed the way its asset is used. An inventory step-up becomes cost of goods sold when the goods are sold, usually in the first year. A step-up on a building or equipment is depreciated over the asset's remaining useful life, and an identifiable intangible with a finite life, such as a customer list, is amortized over its useful life. A step-up on land is never depreciated. Indefinite-lived intangibles are not amortized, and neither is goodwill for a public business entity; both are tested for impairment instead. In each later year the worksheet reduces the step-ups by all the depreciation and amortization since the acquisition, not just the current year's.

```drawing
id: FIG-FAR-00287
# What happens to each amount later
text: Four pictures. The step-up on inventory is expensed when the goods are sold. The step-up on equipment is depreciated. The step-up on land is never depreciated. Goodwill is tested for impairment.
slide: far/14.1/later/3
cards h=200
- ![toys] Inventory ;; Expensed when // it is sold
- ![factory-machine] Equipment ;; Depreciated
- ![empty-lot] Land ;; __=yellow Never__ // depreciated
- ![layer-cake] Goodwill ;; Tested for // impairment
```

Panda Industries acquired all of Sloth Security on January 1, Year 1. Sloth's inventory was stepped up by \$40,000 and its equipment by \$150,000, with a remaining life of 5 years, and Panda recognized a customer list worth \$60,000 with a useful life of 6 years, plus goodwill. All of the inventory was sold in Year 1. The Year 1 worksheet adds \$80,000 of expense:

```journal
Dec 31, Year 1
Dr. Cost of goods sold[x] 40,000
Dr. Depreciation expense[x] 30,000
Dr. Amortization expense[x] 10,000
    Cr. Inventory[a] 40,000
    Cr. Accumulated depreciation[ca] 30,000
    Cr. Customer list[a] 10,000
```

In Year 2 only the depreciation and amortization recur, \$40,000 in all, and by December 31, Year 2, the equipment step-up has been reduced to \$90,000 and the customer list to \$40,000.

```drawing
id: FIG-FAR-00288
# What is left of Sloth's step-ups
text: Three bars. At the acquisition, January 1, Year 1, the step-ups are $150,000 for equipment, $60,000 for the customer list, and $40,000 for inventory, $250,000 in all. A year later, $120,000 and $50,000 are left, $170,000 in all. At the end of Year 2, $90,000 and $40,000 are left, $130,000 in all.
slide: far/14.1/later/2
stack max=250000 January 1, Year 1: $250,000
- gray 150000 $150,000 ;; Equipment
- green 60000 $60,000 ;; Customer list
- dark 40000 $40,000 ;; Inventory
stack max=250000 December 31, Year 1: $170,000
- gray 120000 $120,000 ;; Equipment
- green 50000 $50,000 ;; Customer list
stack max=250000 December 31, Year 2: $130,000
- gray 90000 $90,000 ;; Equipment
- green 40000 $40,000 ;; Customer list
```

<MultipleChoice id="MCQ-FAR-00626">

On January 1, Year 1, Grizzly Inc., a public business entity, acquired all of Kodiak Corp.'s voting stock and recognized \$120,000 of goodwill, which was not impaired. The fair values of Kodiak's assets exceeded their carrying amounts by \$40,000 for inventory, \$70,000 for land, and \$180,000 for a building with a 20-year remaining life and no residual value, depreciated straight-line. Three-quarters of the inventory was sold in Year 1 and the rest in Year 2. What total expense from these fair value adjustments should be included in Grizzly's Year 1 consolidated income statement?

- \$9,000
  > This records depreciation on the building step-up but leaves out the inventory step-up. The \$30,000 of it on the goods sold in Year 1 becomes cost of goods sold.
- [o] \$39,000
  > Cost of goods sold on the three-quarters of the inventory step-up sold in Year 1, \$30,000, plus a year's depreciation on the building step-up, \$9,000.
- \$42,500
  > This also depreciates the land step-up over 20 years. Land is not depreciated, so its step-up stays at \$70,000 for as long as the group holds the land.
- \$49,000
  > This expenses the whole inventory step-up in Year 1. A quarter of the goods were still on hand at year-end, so \$10,000 of the step-up stays in inventory until they are sold in Year 2.

The step-ups exist only in the consolidation worksheet, which expenses each one as its asset is used. Three-quarters of the inventory step-up, \$30,000, goes to cost of goods sold with the goods sold in Year 1. The building step-up is depreciated over its 20-year remaining life, \$180,000 ÷ 20 = \$9,000 a year. Land is not depreciated, and a public business entity does not amortize goodwill. The Year 1 expense is \$30,000 + \$9,000 = \$39,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00627">

On January 1, Year 1, Bear Co. acquired 80% of Polar Co.'s voting stock. Polar's equipment had a carrying amount of \$400,000, a fair value of \$500,000, and a 10-year remaining life with no residual value. Both companies use the straight-line method, neither has bought or sold equipment since, and Polar did not elect pushdown accounting. At December 31, Year 2, equipment, net, is \$1,000,000 in Bear's books and \$320,000 in Polar's. What amount should be reported as equipment, net, in the consolidated balance sheet at that date?

- [o] \$1,400,000
  > Bear's \$1,000,000, plus Polar's \$320,000 carrying amount, plus the \$100,000 step-up less the \$20,000 of depreciation on it for two years.
- \$1,410,000
  > This deducts only Year 2's \$10,000 of depreciation on the step-up. The step-up exists only in the worksheet, so each year's worksheet must also record the depreciation of earlier years.
- \$1,420,000
  > This adds the full \$100,000 step-up without depreciating it. The step-up is depreciated over the equipment's 10-year remaining life, \$10,000 a year.
- \$1,500,000
  > This carries Polar's equipment at its \$500,000 acquisition-date fair value. That amount is depreciated after the acquisition: Polar's own depreciation is in its books, and the step-up's is recorded in the worksheet.

Polar's books carry the equipment at its old basis, \$400,000 less two years of depreciation at \$40,000 a year, \$320,000. The \$100,000 step-up is added in the worksheet and depreciated over the same 10-year life, \$10,000 a year, so \$80,000 of it remains at the end of Year 2. Consolidated equipment is \$1,000,000 + \$320,000 + \$80,000 = \$1,400,000, which equals Bear's own equipment plus Polar's \$500,000 fair value less two years of depreciation at \$50,000 a year. Bear's 80% ownership does not change the amount: all of Polar's equipment is consolidated.

```drawing
id: FIG-FAR-01430
# The step-up wears out over the same 10 years
text: A bar. Equipment, net, after two years: $1,400,000: $1,000,000 (Bear's books), $320,000 (Polar's books) and $80,000 (step-up left). Two years of $10,000 have come off the $100,000 step-up.
stack max=1400000 Equipment, net, after two years: $1,400,000
- gray 1000000 $1,000,000 ;; Bear's books
- dark 320000 $320,000 ;; Polar's books
- green 80000 $80,000 ;; Step-up left
small Two years of $10,000 have come off the $100,000 step-up.
```

</MultipleChoice>

---

## Identifiable Intangible Assets {/* #identifiable-intangible-assets */}

The acquirer recognizes an intangible asset **separately from goodwill** if it meets either of two criteria:

- **Contractual-legal criterion:** the asset arises from contractual or legal rights, whether or not it can be separated from the business.
- **Separability criterion:** the asset can be sold, transferred, licensed, rented, or exchanged on its own.

| Intangible Asset | Criterion Met |
|---|---|
| Patents, trademarks, and registered trade names | Contractual-legal |
| Customer contracts and the related relationships | Contractual-legal |
| Non-compete agreements and licenses | Contractual-legal |
| Customer lists | Separability |
| Unpatented technology and databases | Separability |

In-process research and development acquired in a business combination is also recognized at fair value, as an indefinite-lived intangible until the project is completed or abandoned.

Items that meet neither criterion are not recognized separately; their value is part of goodwill. The most common are an **assembled workforce**, the **synergies** the acquirer expects from combining the businesses, and **potential contracts** the acquiree is still negotiating at the acquisition date.

<MultipleChoice id="MCQ-FAR-00628">

When Bear Co. acquired all of the stock of Polar Co., Polar had the following items, none of which it had recorded in its own books. Which of them should Bear report as an intangible asset separate from goodwill in its consolidated balance sheet?

- Polar's assembled and trained workforce of 200 employees
  > An assembled workforce is not an identifiable asset: it arises from no contract and cannot be sold on its own, so its value is part of goodwill.
- Cost savings Bear expects from combining the two companies
  > Expected synergies are a classic part of goodwill. They are not an asset Polar owns, and they cannot be separated from the combined business.
- Contracts Polar was negotiating with new customers at the acquisition date
  > Potential contracts are not assets at the acquisition date, so whatever value they have is part of goodwill.
- [o] Polar's list of customers, which could be sold or licensed
  > A customer list meets the separability criterion: it could be sold, licensed, or exchanged on its own, so it is recognized at fair value apart from goodwill.

In consolidation, an intangible asset of the acquiree is recognized separately from goodwill if it arises from contractual or legal rights or is separable. A customer list is separable, so it is recognized even though Polar never recorded it. An assembled workforce, expected synergies, and contracts still under negotiation meet neither criterion and are part of goodwill.

```drawing
id: FIG-FAR-01431
# Two ways to stand apart from goodwill
text: Questions in order. Does it rest on a contract or a legal right? If yes: Separate asset. Could it be sold or licensed on its own? If yes: The customer list. At the end: Part of goodwill.
fork
- Does it rest on a contract or a legal right? | Yes > Separate asset
- Could it be sold or licensed on its own? | Yes > __The customer list__
- (end) Part of goodwill
```

</MultipleChoice>

---

## Acquisition-Related Costs {/* #acquisition-related-costs */}

Costs incurred to complete the acquisition, such as finder's fees, advisory, legal, and accounting fees, and due diligence costs, are **expensed as incurred**. They are not part of the consideration transferred and never become part of goodwill.

Bear Co. pays \$25,000 of legal and advisory fees related to the acquisition:

```journal
Dr. Acquisition expense[x]      25,000
    Cr. Cash[a]                         25,000
```

The one exception is the cost of issuing the debt or equity securities used to pay for the acquisition. Those costs follow the related standard: debt issue costs reduce the carrying amount of the debt, and stock issue costs reduce APIC.

```drawing
id: FIG-FAR-00289
# Where each cost of the deal goes
text: Three pictures. Fees for lawyers and advisers are an expense right away. The cost of issuing bonds lowers the carrying amount of the debt. The cost of issuing stock lowers additional paid-in capital.
slide: far/14.1/costs/3
cards h=220
- ![lawyer] Lawyers and advisers ;; __An expense__, right away
- ![bond] Issuing bonds ;; Lowers the debt
- ![shares] Issuing stock ;; Lowers APIC
```

<MultipleChoice id="MCQ-FAR-00629">

On January 1, Year 1, Bear Co. acquired all of the outstanding stock of Polar Co. by issuing 20,000 shares of its \$1 par common stock, which had a fair value of \$40 per share. Bear paid \$35,000 of legal and advisory fees for the acquisition and \$15,000 to register and issue the shares. By what amount should Bear's additional paid-in capital increase as a result of the acquisition?

- \$730,000
  > This also deducts the \$35,000 of legal and advisory fees. Those are acquisition-related costs, expensed as incurred; only the costs of issuing the shares reduce additional paid-in capital.
- [o] \$765,000
  > The shares' \$800,000 fair value, less the \$20,000 of par value credited to common stock and the \$15,000 cost of issuing the shares.
- \$780,000
  > This ignores the registration and issue costs. Costs of issuing equity securities reduce additional paid-in capital; they are not an expense or part of the investment.
- \$785,000
  > This credits the shares' whole fair value, less the issue costs, to additional paid-in capital. The \$20,000 par value of the 20,000 shares is credited to common stock.

Bear records its investment at the \$800,000 fair value of the shares issued, crediting \$20,000 to common stock and \$780,000 to additional paid-in capital. The \$15,000 cost of registering and issuing the shares reduces additional paid-in capital to \$765,000. The \$35,000 of legal and advisory fees is an acquisition-related cost, expensed in Year 1 and never part of the investment or goodwill.

```journal
Jan 1, Year 1
Dr. Investment in Polar[a] 800,000
Dr. Acquisition expense[x] 35,000
    Cr. Common stock[e] 20,000
    Cr. Additional paid-in capital[e] 765,000
    Cr. Cash[a] 50,000
```

</MultipleChoice>

---

## Later Adjustments: A Preview of BAR {/* #later-adjustments-a-preview-of-bar */}

Two features of business combination accounting can change the acquisition-date numbers after the deal closes. They are covered fully in BAR, but the basic rules are short.

**Contingent consideration**, such as an earn-out tied to future revenue targets, is measured at **fair value** on the acquisition date and included in the consideration transferred. If it is classified as a liability, it is remeasured to fair value each period, with changes reported in **earnings**, not goodwill. If it is classified as equity, it is not remeasured.

**Measurement period adjustments** fix provisional amounts. The acquirer has up to **one year** from the acquisition date to finalize its accounting for facts and circumstances that existed at that date. An adjustment, for example discovering that an acquired building was undervalued, usually changes goodwill. It is recorded in the period it is determined, without restating prior periods, and includes any catch-up effect on earnings, such as extra depreciation since the acquisition date.

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00630">

On January 1, Year 1, Bear Co. acquired 100% of Polar Co.'s voting stock for \$1,000,000 in cash and paid \$30,000 of legal and advisory fees. Polar's identifiable assets had a carrying amount of \$900,000 and a fair value of \$1,050,000, and its liabilities had a carrying amount and fair value of \$250,000. Its balance sheet also showed \$70,000 of goodwill from its earlier acquisition of a supplier. What amount should Bear report as goodwill in its consolidated balance sheet immediately after the acquisition?

- [o] \$200,000
  > The \$1,000,000 price less the \$800,000 fair value of Polar's identifiable net assets. Polar's old goodwill is not an identifiable asset, and the fees are expensed.
- \$230,000
  > This adds the \$30,000 of legal and advisory fees to the price. Acquisition-related costs are expensed as incurred and never become part of goodwill.
- \$270,000
  > This carries over Polar's \$70,000 of old goodwill alongside the new goodwill. Polar's goodwill is not an identifiable asset, so it is not recognized; the new goodwill, measured as a residual, takes its place.
- \$350,000
  > This measures goodwill against the \$650,000 carrying amount of Polar's identifiable net assets. Goodwill is the excess over their fair value.

Goodwill is measured as a residual against the fair value of the identifiable net assets, \$1,050,000 - \$250,000 = \$800,000. Polar's \$70,000 of goodwill from its own earlier acquisition is not an identifiable asset: it arises from no contract and cannot be sold apart from Polar's business. Bear does not recognize it, and whatever value it still has is part of the new goodwill, \$1,000,000 - \$800,000 = \$200,000. The \$30,000 of legal and advisory fees is an acquisition-related cost, expensed in Year 1.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00631">

Bear Co. acquired 75% of Polar Co.'s voting stock for \$660,000 in cash, when the fair value of the noncontrolling interest was \$210,000. Bear's own liabilities then totaled \$1,100,000. Polar's liabilities were accounts payable of \$150,000 and bonds payable with a carrying amount of \$400,000 and, because market interest rates had risen, a fair value of \$380,000. What amount should Bear report as total liabilities in its consolidated balance sheet immediately after the acquisition?

- \$1,497,500
  > This includes only 75% of Polar's liabilities. Consolidation brings in all of a subsidiary's liabilities, whatever the parent's ownership share.
- [o] \$1,630,000
  > Bear's \$1,100,000, plus Polar's \$150,000 of accounts payable, plus its bonds at their \$380,000 fair value. The noncontrolling interest is equity.
- \$1,650,000
  > This carries Polar's bonds at their \$400,000 carrying amount. Liabilities assumed in a business combination are measured at their acquisition-date fair value.
- \$1,840,000
  > This reports the \$210,000 noncontrolling interest as a liability. It is the ownership interest of Polar's other shareholders and is presented within equity.

Consolidation includes all of the subsidiary's liabilities at their acquisition-date fair values and the parent's own liabilities at their carrying amounts. Polar's bonds are worth \$20,000 less than their carrying amount because rates have risen, so they enter at \$380,000, with the \$20,000 recorded as a discount in the elimination entry. Consolidated liabilities are \$1,100,000 + \$150,000 + \$380,000 = \$1,630,000. The noncontrolling interest is presented within equity, not with the liabilities.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00632">

On January 1, Year 1, Panda Industries acquired all of the voting stock of Sloth Security, whose research and development project in process had a fair value of \$300,000. Sloth had spent and expensed \$150,000 on the project before the acquisition and spent another \$120,000 on it during Year 1. It is still in process at year-end, and the product is expected to have a 5-year life. What amount should Panda report as in-process research and development in its December 31, Year 1, consolidated balance sheet?

- \$0
  > This expenses the project as research and development, the rule for an entity's own research. In-process research and development acquired in a business combination is recognized at fair value as an intangible asset.
- \$150,000
  > This uses what Sloth spent on the project before the acquisition. Assets acquired in a business combination are measured at their acquisition-date fair value, whatever the acquiree spent on them.
- \$240,000
  > This amortizes the asset over the product's expected 5-year life. In-process research and development is indefinite-lived until the project is completed or abandoned, so it is not amortized while still in process.
- [o] \$300,000
  > Its acquisition-date fair value, not amortized while the project is still in process. The \$120,000 spent after the acquisition is research and development expense.

In-process research and development acquired in a business combination is recognized at its acquisition-date fair value, \$300,000, even though Sloth expensed its own costs. It is an indefinite-lived intangible until the project is completed or abandoned, so it is not amortized in Year 1. Once the project is completed, Panda will amortize it over the product's useful life. The \$120,000 spent on the project after the acquisition is research and development expense in the consolidated income statement; it is not added to the asset.

```drawing
id: FIG-FAR-01432
# The purchase is an asset, and later spending is not
text: A timeline. January 1: Recorded at $300,000. December 31: Still $300,000. A period: Sloth's $150,000: expensed. A period: Panda's $120,000: expensed.
timeline 0..4
- 2 w=440 January 1 ;; Recorded at $300,000
- 4 w=440 December 31 ;; __Still $300,000__
- span gray 0..2 Sloth's $150,000: expensed
- span gray 2..4 Panda's $120,000: expensed
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00633">

On January 1, Year 1, Grizzly Inc., a public business entity, acquired all of the voting stock of Kodiak Corp. Grizzly measured the following items at their acquisition-date fair values. Kodiak had recorded none of them.

| Item | Fair value | Useful life |
|---|---:|---|
| Customer list | \$120,000 | 6 years |
| Noncompete agreement that bars Kodiak's former president from competing with it | 60,000 | 3 years |
| Registered trademark, renewable every 10 years at little cost, which Grizzly expects to use indefinitely | 200,000 | Indefinite |

Grizzly also recognized goodwill of \$300,000. No asset was impaired. What amount of amortization expense on these items and goodwill should Grizzly report in its Year 2 consolidated income statement?

- \$20,000
  > This treats the noncompete agreement as part of goodwill. It arises from a contract, so it meets the contractual-legal criterion and is recognized and amortized separately, \$20,000 a year.
- [o] \$40,000
  > A year's amortization of the customer list, \$20,000, and of the noncompete agreement, \$20,000. The trademark has an indefinite life, and a public business entity does not amortize goodwill.
- \$60,000
  > This also amortizes the trademark over its 10-year registration term. Because it can be renewed at little cost and Grizzly expects to use it indefinitely, its life is indefinite and it is not amortized.
- \$70,000
  > This also amortizes goodwill over 10 years, an alternative open to private companies and not-for-profit entities but not to a public business entity.

The consolidation worksheet expenses each acquisition-date fair value the way the asset is used up. The customer list and the noncompete agreement have finite lives, so they are amortized: \$120,000 ÷ 6 = \$20,000 and \$60,000 ÷ 3 = \$20,000 a year. The trademark has an indefinite life, and a public business entity tests goodwill for impairment rather than amortizing it, so neither is amortized. Year 2 amortization is \$20,000 + \$20,000 = \$40,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00634">

On January 1, Year 1, Bear Co. acquired all of the voting stock of Polar Co. in exchange for \$1,000,000 face amount of Bear's 10-year bonds, issued at their fair value, which equaled their face amount. Bear paid \$40,000 to register and issue the bonds and \$25,000 of legal and advisory fees for the acquisition. What amounts should Bear report as acquisition expense and as the carrying amount of the bonds immediately after the acquisition, respectively?

- \$0; \$960,000
  > This adds the \$25,000 of legal and advisory fees to the cost of the investment, where they would end up in goodwill. Acquisition-related costs are expensed as incurred.
- \$0; \$1,000,000
  > This adds both the fees and the bond issue costs to the cost of the investment. Neither is part of the consideration: the fees are expensed, and the issue costs reduce the bonds' carrying amount.
- [o] \$25,000; \$960,000
  > The legal and advisory fees are expensed, and the \$40,000 of issue costs reduces the bonds' carrying amount, as for any debt issue.
- \$25,000; \$1,000,000
  > This expenses the fees but adds the bond issue costs to the investment, leaving the bonds at face. Costs of issuing debt reduce the debt's carrying amount.

Acquisition-related costs such as legal and advisory fees are expensed as incurred, so Bear reports \$25,000 of acquisition expense. The exception is the cost of issuing the securities used to pay for the acquisition, which follows the related standard: debt issue costs reduce the carrying amount of the debt. The bonds are reported at \$1,000,000 - \$40,000 = \$960,000, and the \$40,000 is amortized to interest expense over their 10-year term. The investment, and the consideration used to measure goodwill, is the bonds' \$1,000,000 fair value.

```journal
Jan 1, Year 1
Dr. Investment in Polar[a] 1,000,000
Dr. Debt issue costs[cl] 40,000
Dr. Acquisition expense[x] 25,000
    Cr. Bonds payable[l] 1,000,000
    Cr. Cash[a] 65,000
```

</MultipleChoice>
