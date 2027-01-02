---
uid: reg-pass-through-entity-reporting
description: "Where Schedule K-1 items go on Form 1040, guaranteed payments, and self-employment tax. Free REG chapter with practice questions."
---

# Pass-Through Entity Reporting for Individuals

Much of the business income in the United States is never taxed at the entity level. A partnership or S corporation computes its income but generally pays no federal income tax; instead, its income, deductions, gains, losses, and credits **pass through** to the owners, who report them on their own returns. A sole proprietorship or single-member LLC goes further, with no separate return at all.

<Picture name="mailbox" />

On the exam, this shows up as a translation task: given a **Schedule K-1** or a disregarded entity's results, put each item in the right place on Form 1040. This chapter explains which entities pass items through, why some items are separately stated, where each item goes, and the self-employment tax and timing rules that come with them. The entity-level rules are covered in the entity chapters, such as [General Partnership](../taxation-of-entities/general-partnership.md) and [S Corporation](../taxation-of-entities/s-corporation.md).

---

## Types of Pass-Through Entities {/* #types-of-pass-through-entities */}

| Entity | Entity Return | What the Owner Receives | Where the Owner Reports |
|---|---|---|---|
| **Sole proprietorship** | None | Nothing; the owner keeps the books | Schedule C |
| **Single-member LLC** (disregarded entity) | None | Nothing; treated like a sole proprietorship | Schedule C (or Schedule E for rentals) |
| **Partnership** (including a multi-member LLC) | Form 1065 (information return) | Schedule K-1 (Form 1065) | Schedule E and other schedules by item |
| **S corporation** | Form 1120-S (information return) | Schedule K-1 (Form 1120-S) | Schedule E and other schedules by item |

A **disregarded entity** is a single-member LLC that has not elected to be taxed as a corporation. It files no income tax return of its own, and all of its income and expenses appear on the owner's return. Each activity goes where it would go if the owner ran it directly: a business on Schedule C, subject to self-employment tax, and rental real estate on Schedule E, which is not self-employment income.

<MultipleChoice id="MCQ-REG-00501">

Ursa owns Polar Rentals LLC, a single-member LLC that has not elected to be taxed as a corporation. Its apartment building has \$40,000 of net rental income for 2026. Ursa is not a real estate dealer, and the LLC provides no hotel-type services. How should Ursa report the net rental income?

- On Schedule C, subject to self-employment tax
  > A single-member LLC reports a business on Schedule C, but ordinary rental real estate goes on Schedule E, and its income is not self-employment income.
- On Form 1065, with a Schedule K-1 issued to Ursa as the owner
  > A partnership return is required only when an LLC has two or more members. A single-member LLC is disregarded unless it elects corporate status.
- On Form 1120, taxed at the 21% corporate rate
  > The LLC would file Form 1120 only if it elected to be taxed as a corporation, which Polar Rentals has not done.
- [o] On Schedule E, not subject to self-employment tax
  > A disregarded LLC's rental real estate is reported as if Ursa owned the building directly, on Schedule E, and rental income from real estate is excluded from self-employment income.

A single-member LLC that does not elect corporate status is a disregarded entity: it files no return, and its activities appear on the owner's return as if the owner carried them on directly. Rental real estate goes on Schedule E, Part I, and rents from real estate are excluded from net earnings from self-employment unless the owner is a dealer or provides substantial services, as a hotel does. Ursa's \$40,000 is subject to income tax (and possibly the net investment income tax) but not self-employment tax.

```drawing
id: FIG-REG-01278
# Ursa's rent falls through to Schedule E
text: Questions in order. Did the LLC elect to be a corporation? If yes: A return of its own. Is it a business, not a rental? If yes: Schedule C. Does it give hotel-type services? If yes: Schedule C. At the end: Schedule E, with no SE tax.
fork
- Did the LLC elect to be a corporation? | Yes > A return of its own
- Is it a business, not a rental? | Yes > Schedule C
- Does it give hotel-type services? | Yes > Schedule C
- (end) Schedule E, with no SE tax
```

</MultipleChoice>

---

## Why Items Are Separately Stated {/* #why-items-are-separately-stated */}

The K-1 is the bridge between the entity's return and the owner's Form 1040. It reports two kinds of figures. **Ordinary business income (loss)** is the net of everything that is treated the same way for every owner: sales, cost of goods sold, salaries, rent, and regular depreciation. **Separately stated items** are reported one by one because they can affect owners differently: a capital gain is taxed at a preferential rate, a charitable contribution depends on the owner's AGI, and a §179 deduction is subject to owner-level limits.

> **Example:** Grizzly Partners earns \$200,000 of ordinary business income and \$30,000 of long-term capital gain. The capital gain is separately stated, because each partner taxes it at preferential rates and nets it against his or her own capital losses.

```drawing
id: FIG-REG-00153
# What is netted, and what is not
text: Two columns. Sales, cost of goods sold, salaries, rent, and regular depreciation are netted into ordinary business income. A capital gain, a charitable contribution, and a Section 179 deduction each get a line of their own.
slide: reg/9.7/why
buckets h=200
- ![register] Netted into one number
  - Sales, less cost of goods sold
  - Salaries and rent
  - Regular depreciation
- ![signpost] Each on its own line
  - Capital gains
  - Charitable contributions
  - The §179 deduction
```

<Picture name="sorting" />

Common separately stated items include rental real estate income, interest, dividends, capital gains and losses, §1231 gains and losses, charitable contributions, the §179 deduction, tax-exempt income, foreign taxes paid, and (for partnerships) guaranteed payments and self-employment earnings. Distributions also appear on the K-1, but they are not income; they reduce the owner's basis. The owner is taxed on his or her share of the entity's income whether or not any cash is distributed. That share follows the partnership agreement for a partner, and is strictly pro rata by shares owned and days held for an S corporation shareholder. When a shareholder sells his or her entire interest during the year, the S corporation spreads the year's items evenly over every day of the year, and the seller counts the day of the sale. The only alternative is to close the books on the date of the sale and allocate the items actually earned before and after it, which requires the agreement of the corporation and every affected shareholder (the seller and the buyers).

<RealExample logos="enterprise-products" title="Income to report, with or without cash">

An owner can owe tax without getting any cash. Enterprise Products Partners runs pipelines, and it is a partnership whose units trade on the New York Stock Exchange. It generally pays no federal income tax itself, and each of its owners gets a K-1. For 2024, it declared \$2.10 of cash a unit, but its [2024 letter to investors](https://enterpriseproducts.com/media-library/epd/2562a37b-fee6-4334-bccf-5627b532b793.pdf) says that unitholders have to report their share of its income "whether or not any cash distributions are paid."

</RealExample>

Cedar Fair, which ran amusement parks such as Cedar Point, was another partnership whose units traded on the New York Stock Exchange, until July 2024. In 2023, it [paid \$1.20 a unit](https://www.sec.gov/Archives/edgar/data/811532/000081153224000035/fun-20231231.htm) in cash. Its [tax booklet for that year](https://s204.q4cdn.com/155295784/files/doc_downloads/2023-cedar-fair-l-p-k-1-instruction-booklet-gg-irs.pdf) told the owners that each would get a K-1, and that the cash distributions "are not treated as dividends."

> **Example:** Ingrid is a partner in a business that pays her \$54,000 of cash in 2026: \$24,000 for her work and \$30,000 of distributions. Her K-1 shows \$40,000 of ordinary business income, \$24,000 of guaranteed payments, \$2,000 of interest and dividends, \$6,000 of capital gains, and a \$5,000 Section 179 deduction. Those add \$40,000 + \$24,000 + \$2,000 + \$6,000 - \$5,000 = **\$67,000** to her AGI, before she deducts half of her self-employment tax. The \$30,000 of distributions is not in the sum. It lowers her basis instead.

<MultipleChoice id="MCQ-REG-00502">

Kodiak Inc., a calendar-year S corporation, has \$365,000 of ordinary business income for 2026, including \$100,000 earned from January 1 through May 26. On May 26, after receiving a \$30,000 distribution, Lee sells all of his 40% of the stock to Mia and is treated as having held it for 146 days. No election is made to close the books. What amount of Kodiak's ordinary business income should Lee report for 2026?

- \$30,000
  > This reports the cash Lee received. Distributions are not income to the shareholder; he is taxed on his share of the corporation's income whether or not it is distributed.
- \$40,000
  > This is 40% of the income actually earned before the sale, the result of closing the books. Without that election, income is allocated evenly to each day of the year.
- [o] \$58,400
  > Lee's share is 40% of \$365,000, allocated to the 146 days he held the stock: \$365,000 × 40% × 146/365.
- \$146,000
  > This gives Lee 40% of the full year's income. He reports only the part allocated to the days he owned the shares; Mia reports the rest.

S corporation items are allocated per share, per day. Kodiak's \$365,000 of ordinary income works out to \$1,000 a day, and Lee's 40% share for 146 days is \$1,000 × 40% × 146 = \$58,400. Closing the books would have given him 40% of the \$100,000 actually earned through May 26, but that method requires the agreement of the corporation and both Lee and Mia. The \$30,000 distribution reduces Lee's stock basis; it is not income.

```drawing
id: FIG-REG-01279
# Lee owns 40% of the stock for 40% of the year
text: A rectangle stands for the year's $365,000 of income: 365 days across, and all of the stock from bottom to top. Lee's part is 146 days wide and 40% tall, which is $58,400. The rest is Mia's and the other shareholders'.
svg h=580
<text x="0" y="36" font-weight="500">The year's income: $365,000</text>
<bar x="0" y="70" width="1680" height="380" class="gray" />
<rect x="0" y="298" width="672" height="152" fill="var(--page)" />
<bar x="0" y="298" width="672" height="152" class="green" />
<text x="0" y="510" font-weight="500">Lee: $58,400</text>
<text class="ax" x="0" y="560">40% of the stock, for 146 days</text>
<text class="ax" x="1680" y="510" text-anchor="end">365 days</text>
[phone]
svg h=580
<text x="0" y="36" font-weight="500">The year's income: $365,000</text>
<bar x="0" y="70" width="820" height="380" class="gray" />
<rect x="0" y="298" width="328" height="152" fill="var(--page)" />
<bar x="0" y="298" width="328" height="152" class="green" />
<text x="0" y="510" font-weight="500">Lee: $58,400</text>
<text class="ax" x="0" y="560">40% of the stock, for 146 days</text>
<text class="ax" x="820" y="510" text-anchor="end">365 days</text>
```

</MultipleChoice>

### Netting Section 1231 Items at the Owner Level {/* #netting-section-1231-items-at-the-owner-level */}

<Picture name="deed" />

Section 1231 items show why separate statement matters. A gain or loss on business property held more than a year does not get its character until all of the taxpayer's §1231 items for the year are netted: a net gain is taxed as long-term capital gain, and a net loss is an ordinary loss, deductible in full. If the entity folded its §1231 items into ordinary business income, its owners could not net them with their own. So the K-1 reports the entity's net §1231 gain or loss on its own line, and each owner combines it on Form 4797 with the §1231 gains and losses from his or her own businesses and other K-1s.

The netting also brings in the owner's own history. A net §1231 gain is ordinary income to the extent of the owner's net §1231 losses from the five preceding years that have not yet been recaptured this way. Owners of the same entity can have different histories, so only the owner can apply this lookback.

> **Example:** Sven's K-1 from Grizzly Partners reports a net §1231 gain of \$12,000, and his own sole proprietorship sold equipment at a §1231 loss of \$20,000. On Form 4797 he nets them to an \$8,000 net §1231 loss, which he deducts in full as an ordinary loss. Had the K-1 shown a \$20,000 gain and his own loss been \$12,000, he would have an \$8,000 net §1231 gain, taxed as long-term capital gain unless he had unrecaptured §1231 losses from the past five years.

```drawing
id: FIG-REG-00154
# Sven's own loss uses up the gain on his K-1
text: Two bars. The $12,000 Section 1231 gain on Sven's K-1 is canceled by $12,000 of the $20,000 loss from his own business. The other $8,000 of his loss is an ordinary loss.
slide: reg/9.7/why/4
stack max=20000 The gain on his K-1: $12,000
- (hatch) 12000 $12,000 ;; Canceled
stack max=20000 His own loss: $20,000
- (hatch) 12000 $12,000 ;; Canceled
- dark 8000 $8,000 ;; An ordinary loss
```

<MultipleChoice id="MCQ-REG-00503">

Opal's 2026 Schedule K-1 from Kodiak Partners reports \$40,000 of ordinary business income and a \$15,000 net Section 1231 gain. Her sole proprietorship sold a van at a \$9,000 Section 1231 loss. She deducted a \$4,000 net Section 1231 loss in 2024, none of it since recaptured, and had no other Section 1231 items from 2021 through 2025. What amount of Opal's 2026 Section 1231 gains is taxed as long-term capital gain?

- [o] \$2,000
  > Opal nets the K-1 gain with her own van loss for a \$6,000 net §1231 gain, and the first \$4,000 of it is ordinary income under the five-year lookback.
- \$6,000
  > This nets the K-1 gain with the van loss but skips the lookback. Opal's unrecaptured \$4,000 net §1231 loss from 2024 turns that much of the gain into ordinary income.
- \$11,000
  > This applies the lookback to the K-1 gain but leaves the van loss out of the netting. Opal combines the K-1 gain with her own §1231 items on Form 4797.
- \$15,000
  > This treats the partnership's net §1231 gain as a long-term capital gain on its own. Its character is decided only after Opal nets it with her own §1231 items and applies her lookback.

The K-1 states the \$15,000 net §1231 gain separately so that Opal can net it with her own §1231 items: \$15,000 - \$9,000 = \$6,000 of net §1231 gain. Because she deducted a \$4,000 net §1231 loss in 2024 that has not been recaptured, \$4,000 of the gain is ordinary income, and the other \$2,000 is long-term capital gain. The \$40,000 of ordinary business income is ordinary income in any case.

```drawing
id: FIG-REG-01280
# Two losses come off before any of it is capital gain
text: A bar. The gain on Opal's K-1: $15,000: $9,000 (canceled by her own 2026 loss), $4,000 (ordinary: the 2024 loss) and $2,000 (long-term).
stack max=15000 The gain on Opal's K-1: $15,000
- (hatch) 9000 $9,000 ;; Canceled by her own 2026 loss
- dark 4000 $4,000 ;; Ordinary: the 2024 loss
- green 2000 __$2,000__ ;; Long-term
```

</MultipleChoice>

---

## Where K-1 Items Go on Form 1040 {/* #where-k-1-items-go-on-form-1040 */}

| K-1 Item | Where It Is Reported |
|---|---|
| Ordinary business income (loss) | **Schedule E, Part II** |
| Rental real estate income (loss) | **Schedule E, Part II** (passive activity rules apply) |
| Guaranteed payments | **Schedule E, Part II**, and Schedule SE for services |
| Interest income | **Schedule B** |
| Dividends (ordinary and qualified) | **Schedule B** |
| Short-term and long-term capital gains and losses | **Schedule D** |
| §1231 gains and losses | **Form 4797**, then Schedule D if a net gain |
| Charitable contributions | **Schedule A** if itemizing; starting in 2026, qualifying **cash** contributions also qualify for the non-itemizer deduction (up to \$1,000, or \$2,000 MFJ) |
| §179 deduction | **Form 4562**, then Schedule E |
| Foreign taxes paid | **Form 1116** (credit) or Schedule A (deduction) |
| Tax-exempt interest | **Form 1040, line 2a** (reported but not taxed) |
| Self-employment earnings | **Schedule SE** |
| QBI information (QBI, W-2 wages, UBIA, SSTB status) | **Form 8995 or 8995-A** for the QBI deduction |

> **Example:** Salmon Entertainment, an S corporation, sends shareholder Dana a K-1 showing \$80,000 of ordinary business income, \$5,000 of qualified dividends, \$12,000 of cash charitable contributions, and a \$3,000 short-term capital loss. Dana reports the \$80,000 on Schedule E, the dividends on Schedule B, and the capital loss on Schedule D. She reports the \$12,000 of contributions on Schedule A if she itemizes (subject to the 0.5%-of-AGI floor starting in 2026); if she takes the standard deduction in 2026 or later, up to \$1,000 (\$2,000 MFJ) of qualifying cash contributions flowing through on a K-1 still qualifies for the non-itemizer charitable deduction, whereas noncash property contributions require itemizing on Schedule A.

```drawing
id: FIG-REG-00155
# Where each line of Dana's K-1 goes
text: Dana's Schedule K-1 with a pointer from each line to where it goes. The $80,000 of ordinary business income goes to Schedule E, the $5,000 of qualified dividends to Schedule B, the $12,000 of contributions to Schedule A if she itemizes (or up to $1,000 as a non-itemizer cash deduction starting in 2026), and the $3,000 short-term loss to Schedule D.
slide: reg/9.7/send/3
svg h=500
<rect x="2" y="2" width="880" height="490" rx="10" fill="none" stroke="var(--line)" stroke-width="4" />
<g><text x="48" y="70" font-weight="500">Schedule K-1</text><text class="ax" x="836" y="70" text-anchor="end">Dana</text></g>
<g><text x="48" y="180">Ordinary business income</text><text x="836" y="180" text-anchor="end">80,000</text></g>
<g><text x="48" y="270">Qualified dividends</text><text x="836" y="270" text-anchor="end">5,000</text></g>
<g><text x="48" y="360">Charitable contributions</text><text x="836" y="360" text-anchor="end">12,000</text></g>
<g><text x="48" y="450">Short-term capital loss</text><text x="836" y="450" text-anchor="end">(3,000)</text></g>
<pointer from="930 168" to="1070 168" class="green" bend="0" /><g><text x="1110" y="180" font-weight="500">Schedule E</text></g>
<pointer from="930 258" to="1070 258" class="green" bend="0" /><g><text x="1110" y="270" font-weight="500">Schedule B</text></g>
<pointer from="930 348" to="1070 348" class="green" bend="0" /><g><text x="1110" y="360" font-weight="500">Schedule A</text><text class="ax" x="1340" y="360">Or 2026 cash limit</text></g>
<pointer from="930 438" to="1070 438" class="green" bend="0" /><g><text x="1110" y="450" font-weight="500">Schedule D</text></g>
[phone]
svg h=690 w=820
<rect x="2" y="2" width="450" height="680" rx="10" fill="none" stroke="var(--line)" stroke-width="4" />
<g><text x="36" y="66" font-weight="500">Dana's K-1</text></g>
<g><text x="36" y="166">Ordinary income</text><text class="ax" x="36" y="216">$80,000</text></g>
<g><text x="36" y="306">Qualified dividends</text><text class="ax" x="36" y="356">$5,000</text></g>
<g><text x="36" y="446">Contributions</text><text class="ax" x="36" y="496">$12,000</text></g>
<g><text x="36" y="586">Short-term loss</text><text class="ax" x="36" y="636">$3,000</text></g>
<pointer from="480 154" to="570 154" class="green" bend="0" /><g><text x="600" y="166" font-weight="500">Schedule E</text></g>
<pointer from="480 294" to="570 294" class="green" bend="0" /><g><text x="600" y="306" font-weight="500">Schedule B</text></g>
<pointer from="480 434" to="570 434" class="green" bend="0" /><g><text x="600" y="446" font-weight="500">Schedule A</text></g>
<pointer from="480 574" to="570 574" class="green" bend="0" /><g><text x="600" y="586" font-weight="500">Schedule D</text></g>
```

A return often has more than one K-1 to place. For 2023, partnerships sent [about 24.5 million of them](https://www.irs.gov/pub/irs-pdf/p5385.pdf) to about 12.1 million individuals, or about two each, and S corporations sent about 8.8 million to about 7.3 million.

:::tip[Exam Tip]

**Tax-exempt income** passed through from an entity keeps its character: it is not taxed, but it **does increase** the owner's basis. Otherwise, the owner would be taxed on it later when selling the interest. Watch for it in basis questions.

:::

<Picture name="pay-stubs" />

The QBI deduction is figured on the owner's return, not the entity's. The K-1 supplies each business's QBI, W-2 wages, and UBIA so the owner can apply the limits described in [Adjustments and Deductions](./adjustments-and-deductions.md). Guaranteed payments to a partner and reasonable compensation paid to an S corporation shareholder are not QBI. Neither are investment items that pass through on the K-1, such as interest, dividends, and capital gains, and distributions are never income at all.

<MultipleChoice id="MCQ-REG-00504">

Rene is a general partner in Grizzly Partners, a manufacturing business that is not a specified service trade or business. Rene's 2026 Schedule K-1 reports the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$80,000 |
| Guaranteed payments for services | 30,000 |
| Interest income | 2,000 |
| Net long-term capital gain | 5,000 |
| Cash distributions | 40,000 |

Ignore any deductions on Rene's own return that are attributable to the business, such as the deduction for half of self-employment tax. What amount of qualified business income from Grizzly should Rene use in computing the QBI deduction?

- [o] \$80,000
  > Only the ordinary business income is QBI. Guaranteed payments, investment income such as interest and capital gains, and distributions are all excluded.
- \$82,000
  > This adds the interest income. Interest that is not properly allocable to the business is investment income, not QBI.
- \$110,000
  > This adds the guaranteed payments. Guaranteed payments for services are excluded from QBI, much as an S corporation shareholder's salary is.
- \$120,000
  > This adds the cash distributions. A distribution is a withdrawal that reduces basis; it is not income, let alone QBI.

QBI is the net income from a qualified trade or business, which for a partner is the share of ordinary business income: \$80,000. Guaranteed payments are excluded by statute, and so are investment items such as interest not allocable to the business and capital gains. Distributions are not income. On a full return, Rene's own deductions attributable to the business, such as the deduction for half of self-employment tax, would also reduce QBI; the question sets them aside. Because Grizzly is not an SSTB, the \$80,000 is QBI however high Rene's taxable income is, although the W-2 wage and property limit can still cap the deduction at higher incomes.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00505">

Dana owns shares of Salmon Entertainment, an S corporation. Her 2026 Schedule K-1 reports \$4,000 of tax-exempt interest in addition to her share of ordinary business income. How should Dana treat the tax-exempt interest on her return and in her stock basis?

- [o] Report it on Form 1040, line 2a, and increase her stock basis by it
  > Tax-exempt interest keeps its character: it is reported on line 2a but not taxed, and it increases basis so that it is not taxed later when Dana sells her shares.
- Report it on Form 1040, line 2a, and leave her stock basis unchanged
  > This misses the basis increase. Without it, the exempt interest would be taxed later, as extra gain when Dana sells her shares.
- Report it on Schedule B as taxable interest and increase her stock basis
  > Tax-exempt interest keeps its character when it passes through, so it is not taxable interest on Schedule B.
- Leave it off Form 1040 and leave her stock basis unchanged
  > This ignores the item because it is not taxed. Tax-exempt interest is still reported on line 2a, and it increases basis.

Each K-1 item keeps its character on the owner's return. Tax-exempt interest goes on Form 1040, line 2a, where it is reported but not taxed. It also increases Dana's stock basis, just as her share of taxable income does; otherwise the \$4,000 would come back as extra gain, or a smaller loss, when she sells her shares, and exempt income would end up taxed after all.

</MultipleChoice>

### Deductions That Reduce Qualified Business Income {/* #deductions-that-reduce-qualified-business-income */}

The QBI shown on a K-1 or a Schedule C is not always the amount the owner uses. Some deductions that the owner takes on his or her own return come from the business, and they reduce QBI too: the deduction for half of self-employment tax, the self-employed health insurance deduction, and the deduction for contributions to a SEP, SIMPLE, or other qualified retirement plan, each to the extent it is attributable to the business. They are adjustments to income on Schedule 1, so they never appear on Schedule C or the K-1, and a return that takes QBI straight from those forms overstates the deduction. An owner with more than one business spreads each of these deductions over the businesses in proportion to the income from each that went into figuring it.

> **Example:** Bo makes furniture through a single-member LLC and reports \$100,000 of net profit on Schedule C. His SE tax is \$14,130, so he deducts half of it, \$7,065. He also deducts \$6,000 of self-employed health insurance and a \$15,000 contribution to his SEP. His QBI is \$100,000 - \$7,065 - \$6,000 - \$15,000 = **\$71,935**, and if his taxable income is below the threshold, his QBI deduction is the lesser of 20% of that, \$14,387, or 20% of taxable income before the deduction.

```drawing
id: FIG-REG-00156
# Three deductions come off Bo's QBI
text: A running total. Bo's net profit of $100,000, less $7,065 for half of his SE tax, $6,000 of health insurance, and $15,000 for his SEP, leaves $71,935 of QBI.
bridge h=440 $
- (start) Net profit | 100000
- Half of SE tax | -7065
- Health plan | -6000
- SEP | -15000
- (total) green QBI | 71935
[phone]
svg h=724
<g><text x="0" y="36" font-weight="500">Net profit</text><text x="820" y="36" text-anchor="end" font-weight="500">$100,000</text><bar x="0" y="56" width="820" height="56" class="gray" /></g>
<g><text x="0" y="182">Half of SE tax</text><text x="820" y="182" text-anchor="end">-$7,065</text><bar x="762" y="202" width="58" height="56" class="gray" /></g>
<g><text x="0" y="328">Health plan</text><text x="820" y="328" text-anchor="end">-$6,000</text><bar x="713" y="348" width="49" height="56" class="gray" /></g>
<g><text x="0" y="474">SEP</text><text x="820" y="474" text-anchor="end">-$15,000</text><bar x="590" y="494" width="123" height="56" class="gray" /></g>
<g><text x="0" y="620" font-weight="500">QBI</text><text x="820" y="620" text-anchor="end" font-weight="500">$71,935</text><bar x="0" y="640" width="590" height="56" class="green" /></g>
```

<MultipleChoice id="MCQ-REG-00506">

In 2026, Rhea runs a landscaping business as a sole proprietor and reports \$80,000 of net profit on Schedule C. Her self-employment tax is \$11,304, and she pays \$9,000 of health insurance premiums for herself that qualify for the self-employed health insurance deduction. She also has \$2,000 of interest from her personal savings account and no other business. What amount of qualified business income should Rhea use in computing her QBI deduction?

- \$59,696
  > This subtracts all of the self-employment tax. Only the half that Rhea deducts as an adjustment to income, \$5,652, reduces QBI.
- [o] \$65,348
  > QBI is the \$80,000 of net profit less the deduction for half of SE tax (\$5,652) and the self-employed health insurance deduction (\$9,000), both attributable to the business.
- \$71,000
  > This subtracts the health insurance deduction but not the deduction for half of SE tax, which also comes from the business and reduces QBI.
- \$80,000
  > This takes QBI straight from Schedule C. Deductions on Schedule 1 that are attributable to the business, such as half of SE tax and self-employed health insurance, reduce QBI.

QBI starts with the business's net profit, \$80,000, and is reduced by the owner's deductions that are attributable to the business: half of the \$11,304 of SE tax, \$5,652, and the \$9,000 self-employed health insurance deduction. \$80,000 - \$5,652 - \$9,000 = \$65,348. The interest on her savings is investment income, not QBI.

</MultipleChoice>

---

## Guaranteed Payments {/* #guaranteed-payments */}

A **guaranteed payment** is a payment to a partner for services or for the use of capital that is determined without regard to partnership income.

| Party | Treatment |
|---|---|
| **Partner** | Ordinary income on Schedule E, included in the partner's tax year in which the partnership's year ends; a payment for services is also self-employment income |
| **Partnership** | Deductible in computing ordinary business income (or capitalized, if for a capital item) |

> **Example:** Jordan, a general partner in Grizzly Partners, receives a \$60,000 guaranteed payment for managing the business, and the partnership also allocates Jordan \$40,000 of ordinary income. Jordan reports \$100,000 on Schedule E, and all \$100,000 is self-employment income on Schedule SE (where the 92.35% factor then applies).

Guaranteed payments for services are self-employment income for every partner, including a limited partner, regardless of how much the partner participates. Students often forget this.

<Picture name="ingrid-works" />

Because the partnership deducts a guaranteed payment before it figures ordinary business income, a large guaranteed payment can turn a profit into a loss. The partner who receives the payment then reports the full guaranteed payment as income and also his or her share of the partnership's loss.

Say that Heidi is one of two equal partners and gets a \$60,000 guaranteed payment for her work. In a poor year, the partnership earns only \$40,000 before it pays her, so it ends with a \$20,000 ordinary loss. Heidi reports her \$60,000 of pay and a \$10,000 share of the loss, or \$50,000 in all. The other partner reports a \$10,000 loss.

```drawing
id: FIG-REG-00157
# Heidi's pay turns the year's profit into a loss
text: Two bars. Of Heidi's $60,000 payment, the year's profit covers $40,000, and the other $20,000 is the partnership's loss. Of the $60,000 on her own return, her $10,000 half of that loss comes off, which leaves $50,000.
slide: reg/12.3/poor/2
stack max=60000 What the partnership pays Heidi: $60,000
- gray 40000 $40,000 ;; The year's profit
- (hatch) 20000 $20,000 ;; Its loss
stack max=60000 What Heidi reports
- green 50000 $50,000 ;; Her income
- (hatch) 10000 $10,000 ;; Half of the loss
```

<MultipleChoice id="MCQ-REG-00507">

Ravi, a general partner with a 40% interest in the profits and losses of Kodiak Partners, works full time in its business. For 2026, Kodiak has ordinary business income of \$30,000 before deducting his \$50,000 guaranteed payment for services, and no other items. Ravi has enough basis and amount at risk to deduct any loss. What net amount of ordinary income from Kodiak should Ravi report for 2026?

- \$12,000
  > This treats the guaranteed payment as a distribution of profits. It is income to Ravi and a deduction to the partnership, so Ravi's share is figured after it.
- [o] \$42,000
  > Ravi reports the \$50,000 guaranteed payment and his 40% share of the partnership's \$20,000 loss after deducting it: \$50,000 - \$8,000.
- \$50,000
  > This reports the guaranteed payment but not Ravi's share of the loss that the payment creates. Kodiak's ordinary loss is \$20,000, and 40% of it is Ravi's.
- \$62,000
  > This adds 40% of the \$30,000 of income before the guaranteed payment. The partnership deducts the payment, so it has a \$20,000 loss, not \$30,000 of income.

Kodiak deducts the \$50,000 guaranteed payment in figuring ordinary business income, so it has an ordinary loss of \$50,000 - \$30,000 = \$20,000, and Ravi's 40% share is an \$8,000 loss. Ravi reports the guaranteed payment of \$50,000 as ordinary income whether or not the partnership has income, and his share of the loss offsets it: \$42,000 net, all of it self-employment income for a general partner. The other partners report the remaining \$12,000 of the loss.

</MultipleChoice>

---

## Self-Employment Tax by Entity {/* #self-employment-tax-by-entity */}

| Owner | What Is Self-Employment Income |
|---|---|
| **Sole proprietor or owner of a disregarded entity** | All net profit on Schedule C |
| **General partner** | Distributive share of ordinary business income plus guaranteed payments |
| **Limited partner** | Only guaranteed payments for services, unless the partner plays a significant role in running the business ([Limited Partnership](../taxation-of-entities/limited-partnership.md)) |
| **S corporation shareholder** | None; flow-through income is not SE income, but a shareholder who works for the corporation must receive **reasonable compensation** as W-2 wages subject to payroll taxes |

:::caution

The IRS scrutinizes S corporation shareholder-employees who pay themselves an unreasonably low salary and take the rest as distributions to avoid payroll taxes. If it succeeds, the distributions are recharacterized as wages.

:::

<MultipleChoice id="MCQ-REG-00508">

Jordan is a general partner in Kodiak Partners and works full time in its business. For 2026, Jordan's Schedule K-1 reports the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$50,000 |
| Guaranteed payments for services | 18,000 |
| Interest income | 2,000 |
| Net Section 1231 gain | 5,000 |
| Cash distributions | 30,000 |

What are Jordan's net earnings from self-employment from the partnership, before the 92.35% factor?

- \$18,000
  > This counts only the guaranteed payments, which is the rule for a limited partner. A general partner's distributive share of ordinary business income is also self-employment income.
- \$50,000
  > This omits the guaranteed payments for services, which are self-employment income for every partner.
- [o] \$68,000
  > A general partner's self-employment income is the distributive share of ordinary business income (\$50,000) plus guaranteed payments for services (\$18,000).
- \$75,000
  > This adds the interest and the §1231 gain. Investment income and gains on the sale of business property are excluded from self-employment income.

For a general partner, net earnings from self-employment are the distributive share of ordinary business income plus guaranteed payments for services: \$50,000 + \$18,000 = \$68,000. Interest, dividends, and gains from selling property, including §1231 gains, are excluded, and distributions are not income at all; they reduce basis. Schedule SE then multiplies the \$68,000 by 92.35%.

</MultipleChoice>

---

## Disregarded Entities on Schedule C {/* #disregarded-entities-on-schedule-c */}

The owner of a single-member LLC (or a sole proprietor) reports the business directly:

| Item | Where Reported |
|---|---|
| Gross receipts | Schedule C, line 1 |
| Cost of goods sold | Schedule C, line 4 |
| Business expenses | Schedule C, Part II |
| Net profit (loss) | Schedule C, line 31, which flows to Schedule 1 |
| Self-employment tax | Schedule SE |

> **Example:** Maria operates her consulting practice as a single-member LLC. She earns \$150,000 of revenue and has \$30,000 of deductible expenses. She reports \$120,000 of net profit on Schedule C and pays self-employment tax on it through Schedule SE.

<MultipleChoice id="MCQ-REG-00509">

Rita makes and sells furniture through a single-member LLC that has not elected to be taxed as a corporation. For 2026, the LLC's records show the following:

| Item | Amount |
|---|---:|
| Gross receipts | \$150,000 |
| Cost of goods sold | 40,000 |
| Rent, supplies, and advertising | 30,000 |
| Cash Rita withdrew for personal use | 50,000 |
| Rita's estimated federal income tax payments, paid from the LLC's account | 12,000 |
| Premiums for Rita's own health insurance, paid from the LLC's account | 6,000 |

What amount of net profit should Rita report on Schedule C?

- \$30,000
  > This deducts Rita's withdrawals. Cash an owner takes out of a disregarded entity is not a business expense and does not affect net profit.
- \$68,000
  > This deducts the estimated tax payments. Federal income tax is the owner's personal liability, not a business expense; the payments are credited against her tax.
- \$74,000
  > This deducts the health insurance premiums on Schedule C. A self-employed owner's own health insurance is an adjustment to income on Schedule 1, not a business expense.
- [o] \$80,000
  > Net profit is gross receipts less cost of goods sold and business expenses: \$150,000 - \$40,000 - \$30,000.

A disregarded LLC files no return of its own, so Rita reports the business on Schedule C as if she ran it directly: \$150,000 of gross receipts, less \$40,000 of cost of goods sold and \$30,000 of business expenses, is \$80,000 of net profit, which flows to Schedule 1 and to Schedule SE. Her withdrawals and her income tax payments are not expenses of the business. Her health insurance premiums may be deductible, but as an adjustment to income on Schedule 1, not on Schedule C, so they do not reduce self-employment income.

```drawing
id: FIG-REG-01281
# Rita is taxed on the profit, wherever it goes
text: Bars to compare. Gross receipts: $150,000: $70,000 (cost of goods sold and expenses) and $80,000 (net profit). Where the profit went: $68,000 (to Rita, for herself, her tax, and her insurance) and $12,000 (still in the LLC).
stack max=150000 Gross receipts: $150,000
- gray 70000 $70,000 ;; Cost of goods sold and expenses
- green 80000 __$80,000__ ;; Net profit
stack max=150000 Where the profit went
- dark 68000 $68,000 ;; To Rita, for herself, her tax, and her insurance
- (hatch) 12000 $12,000 ;; Still in the LLC
```

</MultipleChoice>

### Spouses Who Own a Business Together {/* #spouses-who-own-a-business-together */}

A business that a married couple owns and runs together is generally a partnership, with a Form 1065 to file and a K-1 for each spouse. Spouses can avoid that by electing to treat the business as a **qualified joint venture**, if they file a joint return, are its only owners, and both materially participate in it. The business then files no partnership return. Each spouse reports his or her share of its income and expenses, in proportion to ownership, on a separate Schedule C, and each files a Schedule SE, so each earns Social Security credit for his or her share. The election is not available for a business held through a state law entity such as an LLC, which files as a partnership; in a community property state, though, spouses who own an LLC as community property may treat it as a disregarded entity instead.

> **Example:** Kai and Ana file jointly and own a bakery 50-50 as an unincorporated business, not through an LLC. Both work in it full time, and it earns \$90,000 of net profit. If they elect to treat it as a qualified joint venture, each reports \$45,000 on his or her own Schedule C and pays self-employment tax on it on his or her own Schedule SE. Without the election, the bakery files Form 1065.

<MultipleChoice id="MCQ-REG-00510">

Max and Joy, who file jointly, own 60% and 40%, respectively, of a pet grooming shop, not through an LLC or other state law entity. Both work in it full time, and they elect to treat it as a qualified joint venture. For 2026, the shop has \$90,000 of net profit, and Joy also earns \$12,000 of wages from Polar Co. What amount of net earnings from self-employment, before the 92.35% factor, should Joy report on Schedule SE?

- \$0
  > This reports the whole business on one spouse's schedules. With the qualified joint venture election, each spouse reports his or her own share on a separate Schedule C and Schedule SE.
- [o] \$36,000
  > Joy reports her 40% share of the \$90,000 net profit on her own Schedule C and carries it to her own Schedule SE.
- \$45,000
  > This splits the profit equally. A qualified joint venture divides its items between the spouses in proportion to their ownership, here 60% and 40%.
- \$48,000
  > This adds Joy's wages. Wages are not self-employment income, although they would use up part of her Social Security wage base.

A qualified joint venture files no partnership return. Each spouse reports his or her share of the business, by ownership, as a sole proprietor: Joy reports 40% × \$90,000 = \$36,000 on her Schedule C and Schedule SE, and Max reports \$54,000 on his. Each then applies the 92.35% factor on his or her own Schedule SE, and each earns Social Security credit for his or her share.

</MultipleChoice>

---

## Timing: Entity Year vs. Owner Year {/* #timing-entity-year-vs-owner-year */}

Partners and S corporation shareholders report their share of entity items in the **owner's tax year in which the entity's tax year ends**.

| Entity Year Ends | Calendar-Year Owner Reports On |
|---|---|
| December 31, 2026 | 2026 return |
| January 31, 2027 (fiscal-year partnership) | 2027 return |

An S corporation generally must use a calendar year. A partnership generally must use the tax year of its majority partners. Either one may elect a fiscal year without a business purpose, limited to a three-month deferral and conditioned on a required payment.

<MultipleChoice id="MCQ-REG-00511">

Grizzly Partners has elected to use a fiscal year ending September 30. Morgan, a calendar-year partner, receives guaranteed payments of \$5,000 a month for the partnership year from October 1, 2025, through September 30, 2026, and \$6,000 a month starting October 1, 2026. What amount of guaranteed payments should Morgan report on the 2026 return?

- \$45,000
  > This counts only the January through September 2026 payments. Morgan reports the payments for the whole partnership year that ends in 2026, including October through December 2025.
- [o] \$60,000
  > Morgan reports the guaranteed payments for the partnership year ended September 30, 2026, which ends within Morgan's 2026 year: 12 × \$5,000 = \$60,000.
- \$63,000
  > This reports the payments received during calendar 2026 (\$45,000 + \$18,000). A partner reports guaranteed payments for the partnership year that ends within the partner's year, not as received.
- \$72,000
  > This uses the new \$6,000 rate for 12 months. Payments at that rate belong to the partnership year ending September 30, 2027, which Morgan reports in 2027.

A partner reports guaranteed payments, like the distributive share, in the partner's tax year in which the partnership's tax year ends. Grizzly's year ended September 30, 2026, falls within Morgan's 2026 year, so Morgan reports the twelve \$5,000 payments for that year, \$60,000, including the three made in late 2025. The October through December 2026 payments belong to Grizzly's year ending September 30, 2027, and go on Morgan's 2027 return.

```drawing
id: FIG-REG-01282
# Morgan's 2026 return takes Grizzly's year, not 2026
text: A timeline. October 1. September 30. A period: 12 payments of $5,000: $60,000. A period: 2027's return.
timeline pad=0 0..15
- year gray 0..3 2025
- year gray 3..15 2026
- 0 w=260 October 1
- 12 w=260 September 30
- span green 0..12 12 payments of $5,000: __$60,000__
- span gray 12..15 2027's return
```

</MultipleChoice>

### When a Partner's Entire Interest Ends {/* #when-a-partners-entire-interest-ends */}

<Picture name="handshake" />

The timing rule has an exception for a partner who leaves. A partnership's tax year closes for a partner whose entire interest ends, whether by sale, liquidation, or death. That partner's share of the partnership's items for the short period ending on that date goes on the partner's return for the year that includes the date, without waiting for the partnership's year to end. With a fiscal-year partnership, this can put more than 12 months of partnership income on one return.

The year does not close for a partner who sells or gives away only part of an interest, or whose share shrinks when a new partner joins. That partner keeps reporting on the partnership's normal schedule, in the year in which the partnership's year ends.

> **Example:** Grizzly Partners uses a fiscal year ending September 30. Nell, a calendar-year partner, sells her entire interest on December 31, 2026. Her 2026 return includes her share for Grizzly's year ended September 30, 2026, and her share for October 1 through December 31, 2026, because the partnership's year closed for her on the sale: 15 months of income on one return. Had she sold only half of her interest, the year would not have closed for her, and her share for October through December would go on her 2027 return, with the rest of Grizzly's year ending September 30, 2027.

```drawing
id: FIG-REG-00158
# Nell's 2026 return gets 15 months of income
text: A timeline from October 1, 2025 to December 31, 2026. Grizzly's full year ends on September 30, 2026, and Nell's short period runs from October 1 to December 31, 2026, when she sells her interest. Both end in 2026, so both go on her 2026 return.
timeline pad=0 0..15
- year gray 0..3 2025
- year gray 3..15 2026
- 0 w=300 October 1
- 12 w=300 September 30
- 15 w=300 December 31 ;; Nell sells
- span green 0..12 Grizzly's year: 12 months
- span dark 12..15 3 months
```

<MultipleChoice id="MCQ-REG-00512">

Kodiak Partners has elected to use a fiscal year ending October 31. Pia, a calendar-year individual, is a partner. Her distributive share of Kodiak's ordinary business income is \$48,000 for the year ended October 31, 2026, and \$10,000 for November 1 through December 31, 2026. She received \$20,000 of distributions during 2026, and on December 31, 2026, she sold her entire interest to Quinn. What amount of Kodiak's ordinary business income should Pia report on her 2026 return?

- \$10,000
  > This reports only the short period that ended with the sale. Pia also reports her share for Kodiak's year ended October 31, 2026, which ended within her 2026 year.
- \$20,000
  > This reports the cash Pia received. Distributions are not income; she reports her distributive share whether or not it was distributed.
- \$48,000
  > This reports only Kodiak's year ended October 31, 2026. The sale of Pia's entire interest closed the partnership's year for her on December 31, so her share for November and December also goes on her 2026 return.
- [o] \$58,000
  > Pia reports her share for Kodiak's year ended October 31, 2026, and, because she sold her entire interest, her share for the short period ending December 31, 2026.

The partnership year ended October 31, 2026, falls within Pia's 2026 year, so she reports her \$48,000 share for it. Because she sold her entire interest on December 31, Kodiak's year also closed for her on that date, and her \$10,000 share for November and December goes on the same return: \$58,000 in all. The distributions reduce her basis, which in turn affects her gain or loss on the sale.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00513">

Grizzly Partners uses a fiscal year ending September 30. Rob, a calendar-year partner, gives one-third of his interest to his son on December 1, 2026, and keeps the rest. Rob's share of Grizzly's ordinary business income is \$36,000 for the year ended September 30, 2026, and \$8,000 for October 1 through December 1, 2026. What amount of Grizzly's ordinary business income should Rob report on his 2026 return?

- \$8,000
  > This reports only the period from October 1 through the gift. Rob's share for that period belongs to Grizzly's year ending September 30, 2027, and his share for the year ended September 30, 2026, is reported in 2026.
- \$24,000
  > This applies the two-thirds interest Rob kept to the year ended September 30, 2026. He owned his whole interest for that year, so his full \$36,000 share is reported.
- [o] \$36,000
  > Rob reports his share for Grizzly's year ended September 30, 2026. A gift of part of an interest does not close the partnership's year for him.
- \$44,000
  > This closes the partnership's year for Rob at the gift. The year closes only for a partner whose entire interest ends; Rob still owns two-thirds of his.

Rob reports his share for the partnership year that ends within his tax year: \$36,000 for the year ended September 30, 2026. Because he gave away only part of his interest, Grizzly's year did not close for him on December 1, so his \$8,000 share for October 1 through December 1 is part of Grizzly's year ending September 30, 2027, and goes on his 2027 return.

```drawing
id: FIG-REG-01283
# A partial gift does not close Grizzly's year
text: A timeline. September 30, 2026. December 1: Rob gives away a third. September 30, 2027. A period: $36,000: 2026 return. A period: $8,000 and the rest: 2027 return.
timeline 0..24 pad=60
- 12 w=300 September 30, 2026
- 14 ^ w=300 December 1 ;; Rob gives away a third
- 24 w=300 September 30, 2027
- span green 0..12 $36,000: 2026 return
- span gray 12..24 $8,000 and the rest: 2027 return
```

</MultipleChoice>

---

## Passive Activity Considerations {/* #passive-activity-considerations */}

<Picture name="shares" />

Each pass-through item is also classified as **passive** or **nonpassive** on the owner's return. Income or loss from a business is passive if the owner does not **materially participate**, and rental activities are generally passive regardless of participation (with an exception for real estate professionals). Passive losses can offset only passive income. See [Loss Limitations](./loss-limitations.md) for the material participation tests and the full ordering of the basis, at-risk, passive, and excess business loss rules.

> **Example:** Taylor owns 30% of Kodiak Inc., an S corporation, but does not work in the business. Taylor's \$25,000 share of its ordinary loss (assuming enough basis and amount at risk) is a **passive loss** that can offset only Taylor's passive income from other sources.

<MultipleChoice id="MCQ-REG-00514">

Uma owns 30% of the stock of Kodiak Inc., an S corporation, and is a limited partner in Grizzly Partners. She does not participate in either business. For 2026, her share of Kodiak's ordinary loss, within her stock basis and amount at risk, is \$25,000, and her share of Grizzly's ordinary income is \$8,000. She also has \$90,000 of wages and \$4,000 of dividends. What amount of the Kodiak loss is suspended for 2026?

- \$0
  > This treats the loss as nonpassive because Uma owns 30% of the stock. Ownership is not participation, and without material participation the loss is passive.
- \$13,000
  > This lets the loss offset the dividends too. Dividends are investment income, not passive income, so passive losses cannot offset them.
- [o] \$17,000
  > The passive loss can offset only Uma's \$8,000 of passive income from Grizzly Partners, so \$17,000 of it is suspended.
- \$25,000
  > This overlooks the income from Grizzly. Uma does not participate in that business either, so its income is passive, and the Kodiak loss may offset it.

Uma does not materially participate in Kodiak, so her \$25,000 share of its loss is passive, however much stock she owns. Passive losses offset only passive income. Her share of Grizzly's income is passive for the same reason, but her wages and dividends are not. She deducts \$8,000 of the loss against the Grizzly income and suspends \$17,000, which carries forward until she has more passive income or disposes of her Kodiak stock.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Pass-through taxation | The entity generally pays no income tax; owners report their shares |
| Schedule K-1 | Reports each owner's share of ordinary income and separately stated items |
| Separately stated items | Items that can affect owners differently (capital gains, charitable contributions, §179, and so on) |
| Disregarded entities | Reported on the owner's Schedule C, like a sole proprietorship |
| Guaranteed payments | Ordinary income (and SE income, if for services) to the partner; deductible by the partnership |
| SE tax | Sole proprietors and general partners pay it on business income; S corporation flow-through income is exempt |
| QBI | Computed by the owner from K-1 information |
| Timing | Report in the owner's year in which the entity's year ends |
| Passive activities | Material participation decides passive or nonpassive treatment |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00515">

Which of the following owners reports the activity's income on Schedule E, Part II?

- The sole member of an LLC that rents out an office building
  > A single-member LLC that has not elected corporate status is disregarded, so its rental real estate goes on Schedule E, Part I, as if the owner held the building directly.
- The sole member of an LLC that runs a bakery
  > A disregarded LLC's business is reported on the owner's Schedule C, like a sole proprietorship. There is no K-1.
- A sole proprietor who runs a bakery
  > A sole proprietor reports the business on Schedule C. Schedule E, Part II is for income passed through on a K-1.
- [o] A shareholder of an S corporation that runs a bakery
  > An S corporation files Form 1120-S and gives each shareholder a K-1, and the ordinary business income on it goes on Schedule E, Part II.

Partnerships and S corporations file their own information returns and report each owner's share on a Schedule K-1, and ordinary business income from a K-1 goes on Schedule E, Part II. A single-member LLC that has not elected to be a corporation is disregarded: a business it runs goes on the owner's Schedule C, and rental real estate goes on Schedule E, Part I, just as if the owner ran it directly.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00516">

Wes is a partner in Grizzly Partners. His 2026 Schedule K-1 reports the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$30,000 |
| Interest income | 2,000 |
| Qualified dividends | 3,000 |
| Net long-term capital gain | 4,000 |
| Charitable contributions | 1,000 |
| Cash distributions | 20,000 |

Wes has no other capital gains or losses. By what amount do these items increase Wes's AGI for 2026?

- \$30,000
  > This counts only the ordinary business income on Schedule E. The separately stated interest, dividends, and capital gain are also income, reported on Schedules B and D.
- \$38,000
  > This subtracts the charitable contributions. They pass through as a separately stated item and are deducted below AGI (on Schedule A if Wes itemizes, or under the 2026 non-itemizer deduction for qualifying cash gifts), so they do not reduce AGI.
- [o] \$39,000
  > AGI includes the ordinary business income (\$30,000), interest (\$2,000), dividends (\$3,000), and capital gain (\$4,000). Charitable contributions are deducted below AGI, and distributions are not income.
- \$59,000
  > This adds the cash distributions. A distribution reduces Wes's basis; he is taxed on his share of income whether or not it is distributed.

Each K-1 item goes where it would go if Wes had earned it directly. The \$30,000 of ordinary business income goes on Schedule E, the \$2,000 of interest and \$3,000 of dividends on Schedule B, and the \$4,000 capital gain on Schedule D, so AGI rises by \$39,000. The \$1,000 of charitable contributions is a below-the-line deduction after AGI (on Schedule A if Wes itemizes, or under the non-itemizer charitable deduction starting in 2026 for qualifying cash gifts; noncash property gifts require itemizing), so it does not reduce AGI. The \$20,000 of distributions only reduces his basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00517">

Lia is a limited partner in Kodiak Partners. She invested cash and takes no part in running the business, but under a separate arrangement she designed the partnership's website, for which Kodiak paid her a \$24,000 guaranteed payment for services. Her 2026 Schedule K-1 also reports \$36,000 of ordinary business income, \$3,000 of interest income, and \$10,000 of cash distributions. What are Lia's net earnings from self-employment from Kodiak, before the 92.35% factor?

- \$0
  > This treats all of a limited partner's income as exempt from SE tax. Guaranteed payments for services are self-employment income for every partner, including a limited partner.
- [o] \$24,000
  > A limited partner's self-employment income is limited to guaranteed payments for services. Her distributive share of ordinary business income is excluded.
- \$36,000
  > This counts the distributive share instead of the guaranteed payment. For a limited partner who takes no part in running the business, the rule is the reverse.
- \$60,000
  > This applies the rule for a general partner, who adds the distributive share of ordinary business income to guaranteed payments for services.

A limited partner's distributive share of partnership income is not self-employment income, but guaranteed payments for services actually rendered are. Lia's net earnings from self-employment are the \$24,000 guaranteed payment, which she also reports as ordinary income on Schedule E. The \$36,000 distributive share is income but not self-employment income, the interest is investment income, and the distributions are not income at all.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00518">

Bea owns all of the stock of Grizzly Inc., an S corporation, and works full time in its business. For 2026, Grizzly pays her a salary of \$70,000, reported on Form W-2, and her Schedule K-1 reports \$110,000 of ordinary business income and \$2,000 of interest income. Grizzly also distributes \$50,000 to her. What amount of Bea's income from Grizzly is subject to self-employment tax?

- [o] \$0
  > An S corporation shareholder has no self-employment income from the corporation. Her salary bears payroll taxes, and her share of the corporation's income bears neither.
- \$70,000
  > This treats the salary as self-employment income. Wages paid by the S corporation bear Social Security and Medicare taxes through payroll withholding, with the corporation paying the employer's share, not SE tax.
- \$110,000
  > This treats the K-1 income like a general partner's distributive share. Income that passes through from an S corporation is not self-employment income.
- \$180,000
  > This treats both the salary and the K-1 income as self-employment income. The salary bears payroll taxes instead, and the flow-through income bears neither.

A shareholder who works for an S corporation is its employee. Bea's \$70,000 salary is reported on Form W-2 and bears Social Security and Medicare taxes through payroll, half paid by Grizzly, so it is not self-employment income. Her \$110,000 share of ordinary business income is reported on Schedule E but is not self-employment income at all, which is why the IRS insists on reasonable compensation before distributions. The \$50,000 distribution reduces her stock basis.

```drawing
id: FIG-REG-01284
# Only Bea's salary pays into Social Security
text: A bar. What Bea earns from Grizzly's business: $180,000: $70,000 (salary: payroll taxes) and $110,000 (her share: no payroll tax, and no SE tax).
stack max=180000 What Bea earns from Grizzly's business: $180,000
- gray 70000 $70,000 ;; Salary: payroll taxes
- green 110000 $110,000 ;; Her share: no payroll tax, and no SE tax
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00519">

Bruin Partners is formed in 2026, and all of its partners are calendar-year individuals. It has no business purpose for using a fiscal year, but it wants one, so it makes the fiscal-year election available to a partnership without a business purpose. Which of the following tax years may Bruin adopt?

- A year ending January 31
  > A year ending January 31 defers 11 months of income for calendar-year partners. The fiscal-year election allows a deferral of no more than three months.
- A year ending February 28
  > A year ending February 28 defers 10 months of income for calendar-year partners, far beyond the three-month limit of the fiscal-year election.
- A year ending August 31
  > A year ending August 31 defers four months (September through December), one more than the fiscal-year election allows.
- [o] A year ending October 31
  > A year ending October 31 defers two months of income for calendar-year partners, within the three-month limit of the fiscal-year election.

A partnership generally must use the tax year of its majority partners, here the calendar year. It may elect a fiscal year without a business purpose only if the deferral, the months between the fiscal year-end and December 31, is three months or less, and it must make a required payment that offsets the benefit of the deferral. A year ending September 30, October 31, or November 30 qualifies; the others defer too much.

```drawing
id: FIG-REG-01285
# A year may end at most three months early
text: A timeline. January 31. February 28. August 31. October 31. December 31. A period: Too much deferral. A period: Allowed.
timeline 0..12 pad=60
- 1 ^ w=240 January 31
- 2 w=240 February 28
- 8 ^ w=240 August 31
- 10 ^ w=240 __October 31__
- 12 w=240 December 31
- span gray 0..9 Too much deferral
- span green 9..12 Allowed
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00520">

Ned owns 20% of Bear Lofts LLC, which is taxed as a partnership and rents out an apartment building. He works about 600 hours a year for it and 2,000 as an engineer, so he is not a real estate professional. How is the \$15,000 rental real estate loss on his 2026 Schedule K-1 classified?

- [o] Passive, because it comes from a rental activity
  > Rental activities are passive regardless of how much the owner participates, unless the owner is a real estate professional, which Ned is not.
- Nonpassive, because Ned works more than 500 hours in it
  > The 500-hour test shows material participation in a business. Rental activities are passive even with material participation, unless the owner is a real estate professional.
- Nonpassive, because Ned owns at least 10% of the LLC
  > Ownership is not participation, and a rental activity is passive whatever the owner's share. Owning 10% matters only for a special allowance that lets some rental losses be deducted.
- Portfolio income, because it is reported on a K-1
  > Portfolio income is interest, dividends, and similar investment income. A share of a rental activity's loss keeps its character as a rental item when it passes through.

Each K-1 item is classified as passive or nonpassive on the owner's return. Income or loss from a business is passive if the owner does not materially participate, but rental activities are passive whatever the owner's participation, with an exception for real estate professionals. Ned's 600 hours would show material participation in a business, but not here, so the \$15,000 is a passive loss. Whether any of it can be deducted in 2026 depends on the passive activity loss rules.

```drawing
id: FIG-REG-01286
# Ned's 600 hours never get tested
text: Questions in order. Is it a rental activity? If no: Test his 600 hours. Is he a real estate professional? If yes: Test his 600 hours. At the end: A passive loss.
fork
- Is it a rental activity? | No > Test his 600 hours
- Is he a real estate professional? | Yes > Test his 600 hours
- (end) A passive loss
```

</MultipleChoice>
