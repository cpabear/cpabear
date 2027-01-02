---
uid: tcp-trusts
description: "Simple, complex, and grantor trusts, distributable net income, and filing Form 1041. Free TCP chapter with practice questions."
---

# Trusts

<Picture name="giving" />

A trust is an arrangement in which a **grantor** transfers property to a **trustee**, who holds and manages it for one or more **beneficiaries**. For income tax purposes, most trusts are partial pass-through entities: income the trust distributes is taxed to the beneficiaries, and income it keeps is taxed to the trust. The tool that splits the income between them is **distributable net income (DNI)**. TCP tests the vocabulary (simple, complex, grantor, and revocable trusts, and the roles of the parties) and the computations: trust accounting income, DNI, the income distribution deduction, and the trust's taxable income. This chapter covers the types of trusts first, then works through one set of numbers from accounting income to taxable income, and ends with the filing rules for Form 1041.

<Picture name="rewritten-rate-table" />

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) made the current rate structure permanent and did not amend the rules for DNI or the income distribution deduction. It did rewrite §68, which starting in 2026 reduces the itemized deductions of a taxpayer whose income reaches the 37% bracket: by 2/37 of those deductions or, if it is less, 2/37 of the amount by which taxable income before them exceeds the start of that bracket. An earlier version of the limit exempted estates and trusts, and the new one does not. Which of a trust's deductions it reaches is still being debated, so the computations in this chapter leave it out.

---

## The Parties and the Corpus {/* #the-parties-and-the-corpus */}

| Role | Description |
|---|---|
| **Grantor** | The person who creates the trust and funds it with property (also called the settlor) |
| **Trustee** | The person or institution that manages the assets and makes distributions under the trust instrument |
| **Beneficiary** | A person or organization entitled to income, corpus, or both |
| **Corpus** | The trust's principal: the property transferred to it, plus items such as capital gains that the trust instrument or state law adds to principal |

Beneficiaries who receive the current income are **income beneficiaries**. Those who receive the corpus when the trust ends are **remaindermen**. Their interests can conflict, which is why the line between income and corpus matters so much.

<MultipleChoice id="MCQ-TCP-00441">

Alex transferred stock to the Bear Family Trust, an irrevocable trust managed by First Polar Bank. The bank must pay the trust's income to Alex's mother, Dana, for her life and, at Dana's death, distribute the trust property to Alex's daughter, Pat. Which of the following describes Pat?

- The grantor
  > Alex is the grantor: he created the trust and funded it with the stock.
- An income beneficiary
  > Dana is the income beneficiary, because she receives the trust's current income. Pat receives nothing until Dana dies.
- [o] A remainderman
  > Pat receives the corpus when the trust ends at Dana's death, so she is the remainderman.
- The trustee
  > First Polar Bank is the trustee: it holds and manages the stock and makes the distributions the instrument requires.

The grantor creates and funds a trust (Alex), the trustee manages it and makes distributions (First Polar Bank), and the beneficiaries are entitled to its income, its corpus, or both. Dana, who receives the income for her life, is the income beneficiary. Pat, who receives the corpus when the trust ends, is the remainderman.

```drawing
id: FIG-TCP-00609
# Dana has the income first, and Pat gets what remains
text: A timeline. Alex sets up the trust. Dana dies. A period: Dana: the income beneficiary. A period: Pat: the remainderman.
timeline 0..10 pad=60
- 0 w=420 Alex sets up // the trust
- 6 w=420 Dana dies
- span gray 0..6 Dana: the income beneficiary
- span green 6..10 Pat: the remainderman
```

</MultipleChoice>

---

## Types of Trusts {/* #types-of-trusts */}

### Simple and Complex Trusts {/* #simple-and-complex-trusts */}

<Picture name="will" />

A **simple trust** meets three conditions for the year: the trust instrument requires it to distribute all of its accounting income currently, it makes no charitable contributions, and it distributes no corpus. Any trust that is not simple is a **complex trust**. The test is applied each year, so a simple trust that distributes corpus in a given year is complex for that year.

The first condition looks at what the trust instrument requires, not at what the trustee happens to do. A trust whose trustee may accumulate income is complex even in a year when the trustee pays out every dollar of it. Keeping capital gains in corpus, on the other hand, does not make a trust complex, because capital gains allocated to corpus are not accounting income (see [Trust Accounting Income](#trust-accounting-income) below).

| Feature | Simple trust | Complex trust |
|---|---|---|
| **Income** | Must distribute all accounting income currently | May accumulate income |
| **Charitable contributions** | None | Allowed |
| **Corpus distributions** | None that year | Allowed |
| **Exemption** | **\$300** | **\$100**, or **\$300** if the instrument requires all income to be distributed currently |

The exemption follows the instrument rather than the label. Under §642(b), a trust that must distribute all of its income currently deducts \$300, even in a year when a corpus distribution or a gift to charity makes it complex. Every other trust deducts \$100. The exemptions are fixed in the Code and are not indexed. (A decedent's estate, which is taxed under the same rules, gets \$600.)

<MultipleChoice id="MCQ-TCP-01225">

The Sloth Family Trust must distribute all of its accounting income currently to Dana, and its instrument allocates capital gains to corpus. For 2026, it has \$24,000 of taxable interest, a \$10,000 long-term capital gain, and no expenses. It pays Dana the \$24,000 of income and, as the instrument allows, \$6,000 of corpus, but none of the gain. What is the trust's taxable income for 2026?

- \$3,700
  > This deducts the whole \$30,000 distributed. The distribution deduction is limited to DNI of \$24,000, because the capital gain stays in corpus and is taxed to the trust.
- \$9,400
  > This uses the \$600 exemption of a decedent's estate. A trust's exemption is \$300 or \$100, depending on what its instrument requires.
- [o] \$9,700
  > The instrument requires all income to be distributed currently, so the exemption is \$300, even though the corpus distribution makes the trust complex for 2026. The trust is taxed on the \$10,000 gain it keeps, less that \$300.
- \$9,900
  > This uses the \$100 exemption because the trust is complex for 2026. The exemption depends on what the instrument requires, not on the label, and this trust must distribute all of its income.

A trust is simple for a year only if it must distribute all of its accounting income currently, makes no charitable contributions, and distributes no corpus that year. The \$6,000 paid from corpus makes the trust complex for 2026. The exemption has a test of its own: a trust whose instrument requires it to distribute all of its income currently deducts \$300, even in a year when it also distributes corpus. Taxable income before the distribution deduction is \$24,000 + \$10,000 - \$300 = \$33,700, and DNI is \$33,700 + \$300 - \$10,000 = \$24,000. The deduction is the lesser of the \$30,000 distributed or DNI, so it is \$24,000, and taxable income is \$33,700 - \$24,000 = \$9,700.

</MultipleChoice>

### Grantor Trusts {/* #grantor-trusts */}

<Picture name="cash-chest" />

A **grantor trust** is one in which the grantor keeps enough control or benefit that the Code ignores the trust for income tax purposes. All of its income, deductions, and credits are taxed to the **grantor**, not to the trust or the beneficiaries. The trust reports the items to the grantor, either through a Form 1041 that serves as an information return or through an optional reporting method. Powers or interests that create grantor trust status include:

| Power or interest | IRC section |
|---|---|
| A **reversionary interest** worth more than 5% of the trust | §673 |
| Power to control **beneficial enjoyment** (decide who gets income or corpus) | §674 |
| Certain **administrative powers**, such as the power to deal with trust assets for less than adequate consideration, to borrow without adequate interest or security, or to swap trust assets for other property of equal value (when held in a nonfiduciary capacity) | §675 |
| Power to **revoke** the trust | §676 |
| Income that is or may be paid to, or accumulated for, the **grantor or the grantor's spouse** | §677 |

```drawing
id: FIG-TCP-00088
# Who pays the tax depends on the kind of trust
text: Three kinds of trusts and who pays the tax on their income. In a grantor trust, the grantor pays, because the grantor keeps control or a benefit. In a simple trust, the beneficiaries pay on the income, which the trust must pay out to them. In a complex trust, the beneficiaries pay on what they receive, and the trust pays on what it keeps.
cards h=220
- ![retired] Grantor trust ;; The grantor pays, // having kept control
- ![family] Simple trust ;; The beneficiaries pay // on what they receive
- ![locked-fund] Complex trust ;; The trust pays // on what it keeps
```

Any one of these powers is enough, and the word "irrevocable" in the trust's name does not settle the question: it rules out only the power to revoke. And because the Code ignores the trust, a payment to a beneficiary has no effect on anyone's income. The trust has no distribution deduction, and the payment is treated as the grantor's own transfer.

> **Example:** Nora sets up the Pine Family Trust for her adult children, Tessa and Leo, and keeps the power to revoke it. In 2026, it earns \$24,000 of taxable interest and \$12,000 of qualified dividends, and has a \$10,000 long-term capital gain that is allocated to corpus. The trustee pays \$20,000 to Tessa.
>
> | | Cash received | Gross income |
> |---|---:|---:|
> | Nora | \$0 | \$46,000 |
> | Tessa | 20,000 | 0 |
> | The trust | | 0 |
>
> Nora reports the interest as interest, the dividends as qualified dividends, and the gain as a long-term gain, although all of the cash went to somebody else.

<MultipleChoice id="MCQ-TCP-00443">

Alex transferred securities to the irrevocable Cub Trust, keeping the power to decide each year which of his children receives its income and corpus. For 2026, the trust has \$12,000 of taxable interest, \$8,000 of qualified dividends, \$3,000 of tax-exempt interest, and a \$5,000 long-term capital gain allocated to corpus and pays \$15,000 to his daughter, Dana. What amount of the trust's income must Alex include in gross income for 2026?

- \$0
  > This treats the trust as a separate taxpayer. Alex's power to decide who benefits makes it a grantor trust under §674, so the Code ignores the trust and taxes him on its income.
- \$10,000
  > This subtracts the \$15,000 paid to Dana as if it were a distribution deduction. A grantor trust has no distribution deduction; the payment is treated as Alex's own transfer to Dana and does not reduce his income.
- \$20,000
  > This leaves out the capital gain because it is allocated to corpus. Alex's power reaches corpus as well as income, so every item of the trust, including the gain, is taxed to him.
- [o] \$25,000
  > Alex reports the interest, dividends, and capital gain as if he held the securities himself, and he excludes the tax-exempt interest just as he would on his own investments.

Because Alex can decide who enjoys the trust's income and corpus, the trust is a grantor trust under §674, and Alex is treated as owning its assets. He reports \$12,000 + \$8,000 + \$5,000 = \$25,000 of gross income, each item keeping its character (the dividends are qualified and the gain is long-term), and he excludes the \$3,000 of tax-exempt interest. The \$15,000 paid to Dana does not change his income, Dana reports nothing, and the trust itself pays no income tax.

</MultipleChoice>

### Revocable Trusts {/* #revocable-trusts */}

A **revocable trust** (often called a living trust) is the most common grantor trust. The grantor can amend or revoke it at any time.

| Stage | Treatment |
|---|---|
| **During the grantor's life** | A grantor trust: all income is taxed to the grantor |
| **At the grantor's death** | Becomes **irrevocable** and a separate taxpayer (simple or complex under its terms); because the assets are included in the grantor's estate, they get a basis equal to FMV at death |
| **Planning effect** | Avoids probate, but does **not** remove the assets from the gross estate |

The year of the grantor's death is split in two. Income earned through the date of death goes on the grantor's final Form 1040, and income earned after it goes on the trust's own Form 1041.

> **Example:** Nora's trust earns \$3,000 of interest and dividends a month, and she dies on March 31, 2027. Her final return includes \$3,000 × 3 = **\$9,000**. The trust earns \$3,000 × 9 = \$27,000 in the rest of the year. If the trustee may accumulate income and pays nothing out, the trust is complex, and its taxable income is \$27,000 - \$100 = **\$26,900**.

Staying in the gross estate has an upside: the basis of the property starts over at its value on the date of death. A lifetime gift to a trust in which the grantor keeps nothing removes the property from the estate but leaves it with the old basis.

> **Example:** The trust also holds stock that cost Nora \$60,000 and is worth \$150,000 when she dies. Ten months later, the trustee sells it for \$165,000. The gain is \$165,000 - \$150,000 = **\$15,000**, and it is long-term, because property acquired from a decedent is treated as held for more than one year. If Nora had given the stock away for good while she was alive, its basis would have stayed at \$60,000, and the gain would have been **\$105,000**.

```drawing
id: FIG-TCP-01171
# The $90,000 gain of Nora's lifetime is never taxed
text: Two sales of the same stock for $165,000. From the revocable trust, the basis is $150,000, its value at Nora's death, and the gain is $15,000. After a lifetime gift, the basis is still the $60,000 that she paid, and the gain is $105,000.
stack max=165000 Kept in her revocable trust
- gray 150000 $150,000 ;; Basis
- green 15000 $15,000 ;; Gain
stack max=165000 Given away for good in her lifetime
- gray 60000 $60,000 ;; Basis
- dark 105000 $105,000 ;; Gain
```

<MultipleChoice id="MCQ-TCP-00444">

Four trusts had the following terms and activity for 2026. None of them made a charitable contribution.

| Trust | Terms and activity for 2026 |
|---|---|
| Bear Trust | Must distribute all accounting income currently; paid all of it out; trustee fees were charged half to corpus |
| Kodiak Trust | Must distribute all accounting income currently; paid all of it out; kept a \$20,000 capital gain allocated to corpus |
| Panda Trust | The grantor may revoke it at any time; paid all of its income to the grantor |
| Polar Trust | The trustee may accumulate income or pay it out; paid all of its accounting income out |

Which trust is a complex trust for 2026?

- Bear Trust
  > Charging part of the trustee fees to corpus is an allocation of expenses, not a distribution of corpus. The trust must distribute all of its income and did, so it is a simple trust.
- Kodiak Trust
  > A capital gain allocated to corpus is not accounting income, so keeping it does not break the requirement to distribute all income. The trust is a simple trust that pays tax on the gain itself.
- Panda Trust
  > A trust the grantor can revoke is a grantor trust under §676. Its income is taxed to the grantor, and it is not taxed as a simple or a complex trust.
- [o] Polar Trust
  > The trust instrument does not require all income to be distributed currently. A trust whose trustee may accumulate income is complex, even in a year when it pays everything out.

A trust is simple for a year only if its instrument requires all accounting income to be distributed currently, and it makes no charitable contributions and distributes no corpus that year. Bear Trust and Kodiak Trust meet all three conditions: fees charged to corpus and capital gains kept in corpus are not distributions of corpus. Polar Trust fails the first condition, because its trustee has discretion to accumulate, so it is complex and its exemption is \$100. Panda Trust is a revocable grantor trust, so its income is reported by the grantor.

```drawing
id: FIG-TCP-00612
# Only Polar's trustee may choose to keep income
text: Questions in order. Can the grantor revoke it? If yes: Panda: a grantor trust. Must it pay out all its income? If no: Polar: complex. Did it pay out corpus or give to charity? If yes: Complex. At the end: Bear and Kodiak: simple.
fork
- Can the grantor revoke it? | Yes > Panda: a grantor trust
- Must it pay out all its income? | No > __Polar: complex__
- Did it pay out corpus or give to charity? | Yes > Complex
- (end) Bear and Kodiak: simple
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00445">

In 2018, Sam transferred stock that cost him \$40,000 to a revocable trust he created. Sam died on March 1, 2026, when the stock was worth \$100,000, and the trust became irrevocable. No alternate valuation election is made for Sam's estate. In November 2026, the trustee sells the stock for \$110,000. What gain does the trust recognize on the sale?

- \$0
  > This treats the trust's assets as passing free of any further income tax. Avoiding probate does not exempt a later sale: the trust takes a \$100,000 basis and is taxed on the appreciation after Sam's death.
- [o] \$10,000
  > The stock is included in Sam's gross estate, so its basis becomes the \$100,000 FMV at his death, and the sale for \$110,000 produces a \$10,000 gain.
- \$60,000
  > This is the appreciation during Sam's life. The step-up in basis at his death means that gain is never taxed.
- \$70,000
  > This uses Sam's \$40,000 cost as a carryover basis, as for a gift. Property in a revocable trust is included in the grantor's gross estate, so its basis steps up to FMV at death.

While Sam was alive, the trust was a grantor trust and he was treated as owning the stock. Because he could revoke the trust, the stock is included in his gross estate, and under §1014 its basis becomes its \$100,000 FMV on the date of death. The trust, now a separate taxpayer, recognizes \$110,000 - \$100,000 = \$10,000 of gain. The gain is long-term even though the trust sold the stock within a year of Sam's death, because property acquired from a decedent is treated as held for more than one year.

```drawing
id: FIG-TCP-00613
# Sam's death wipes out the gain up to that day
text: A bar. The sale price: $110,000: $40,000 (Sam's cost), $60,000 (growth until Sam's death, never taxed) and $10,000 (taxed).
stack max=110000 The sale price: $110,000
- gray 40000 $40,000 ;; Sam's cost
- (hatch) 60000 $60,000 ;; Growth until Sam's death, never taxed
- green 10000 $10,000 ;; Taxed
```

</MultipleChoice>

#### The §645 Election {/* #the-645-election */}

<Picture name="estate" />

After the grantor's death, a revocable trust often does the work a probate estate would otherwise do, but the tax law treats estates more generously than trusts. An estate may choose a fiscal year and deducts a \$600 exemption; a trust must use the calendar year and deducts \$300 or \$100. Section 645 lets the trustee and the executor elect to treat a **qualified revocable trust**, one that was a grantor trust because the decedent could revoke it, as part of the decedent's estate for income tax purposes. The trust's income is then reported on the estate's Form 1041 under the estate's rules.

The election is made on Form 8855 by the due date, including extensions, of the estate's first income tax return, and it cannot be revoked. If no estate tax return is required, the election period ends the day before the second anniversary of the date of death; if one is required, it ends the day before the later of that anniversary or the date six months after the estate tax liability is finally determined. It ends sooner if the trust and the estate have distributed all their assets. When the election period ends, the trust is taxed as a separate trust again.

> **Example:** Sam's revocable trust becomes irrevocable at his death on March 1, 2026, and his estate needs no estate tax return. If the executor and the trustee make the §645 election, the trust's income can be reported on the estate's return for a fiscal year ending February 28, 2027, with a \$600 exemption. Without the election, the trust files its own Form 1041 for the period from Sam's death through December 31, 2026, and deducts \$300 or \$100.

<MultipleChoice id="MCQ-TCP-00446">

Sam died on March 1, 2026, and the revocable trust he had created and funded became irrevocable. His estate needs no estate tax return. Sam's executor and the trustee make a timely election to treat the trust as part of Sam's estate. Which of the following is a result of the election?

- The trust's assets take a basis equal to their value at Sam's death
  > This happens with or without the election. The trust's assets are included in Sam's gross estate, so their basis steps up under §1014 either way.
- The trust's assets are removed from Sam's gross estate
  > The election is an income tax rule. Assets in a trust the decedent could revoke stay in the gross estate, election or not.
- [o] The trust's income can be reported for a fiscal year
  > Treated as part of Sam's estate, the trust can use the estate's fiscal year, ending as late as February 28, 2027, and the estate's \$600 exemption.
- The trust's income is taxed on Sam's final Form 1040
  > Sam's final return reports income only up to his death. After that, the trust's income is reported on a Form 1041.

The §645 election treats a trust that was a grantor trust because the decedent could revoke it as part of the decedent's estate for income tax purposes. The main benefits are the estate's rules: a fiscal year, which a trust cannot use, and the \$600 exemption. Because Sam's estate needs no estate tax return, the election period ends on February 29, 2028, the day before the second anniversary of his death. The basis step-up and the inclusion of the trust's assets in Sam's gross estate do not depend on the election.

</MultipleChoice>

### The Trust as a Conduit {/* #the-trust-as-a-conduit */}

A non-grantor trust is taxed only on income it keeps. It deducts what it distributes, and the beneficiaries report that income on their own returns from Schedule K-1 (Form 1041).

```mermaid
%% FIG-TCP-00089
flowchart TD
    A[Trust Receives Income] --> B{"Income Distributed to Beneficiaries?"}
    B -->|Yes| C["Taxed to Beneficiaries (via K-1)"]
    B -->|No| D[Taxed to Trust at Compressed Rates]
    C --> E["Trust Claims Income Distribution Deduction"]
```

<Picture name="tax-bracket-steep-stairs" />

Keeping income in the trust is expensive. The trust brackets use four of the individual rates, 10%, 24%, 35%, and 37%, but they are compressed: for 2026 the 37% rate applies to taxable income over \$16,000 (\$16,500 for 2027; the bracket amounts are indexed). Undistributed net investment income above that same point is also subject to the 3.8% net investment income tax. Distributing income to beneficiaries in lower brackets therefore saves tax. A complex trust can even elect to treat distributions made within the first **65 days** of the next year as made on the last day of the current year, which lets the trustee fine-tune the deduction after year-end. The election can cover no more than the trust's accounting income or its DNI for the year, whichever is greater, less the amounts already paid or required to be paid for that year.

<MultipleChoice id="MCQ-TCP-00447">

The Panda Family Trust, a complex trust that uses the calendar year, has DNI of \$50,000 for 2026, all of it taxable interest. It distributes \$20,000 to its beneficiary, Pat, during 2026, then \$12,000 on February 20, 2027, and \$8,000 on March 20, 2027. The trustee makes the 65-day election for 2026. What is the trust's income distribution deduction for 2026?

- \$20,000
  > This counts only the payments made during 2026. With the 65-day election, payments made through March 6, 2027, are treated as made on December 31, 2026.
- [o] \$32,000
  > The \$12,000 paid on February 20 falls within the first 65 days of 2027, so it is treated as paid in 2026 and added to the \$20,000 paid during the year.
- \$40,000
  > This also counts the March 20 payment. The 65th day of 2027 is March 6, so that payment counts only for 2027.
- \$50,000
  > This deducts all of DNI. DNI caps the deduction, but the trust deducts only what it distributed, or is treated as distributing, for 2026.

The 65-day election lets a complex trust treat distributions made within the first 65 days of the next year as made on the last day of the current year. In 2027 the 65th day is March 6 (31 days in January, 28 in February, and 6 in March), so the \$12,000 paid on February 20 counts for 2026 and the \$8,000 paid on March 20 does not. Distributions for 2026 are \$20,000 + \$12,000 = \$32,000, less than DNI, so the deduction is \$32,000. The trust is taxed on the \$18,000 it kept, less its \$100 exemption, and the February payment cannot be counted again for 2027.

```drawing
id: FIG-TCP-00615
# February's payment is in time, and March's is not
text: A timeline. January 1. February 20: $12,000, for 2026. March 6: Day 65. March 20: $8,000, for 2027. A period: Counts as paid in 2026. With the $20,000 paid in 2026, the deduction is $32,000.
timeline 0..90 pad=60
- 0 w=300 January 1
- 51 w=420 February 20 ;; $12,000, for 2026
- 65 ^ w=420 __March 6__ ;; Day 65
- 79 w=420 March 20 ;; $8,000, for 2027
- span green 0..65 Counts as paid in 2026
small With the $20,000 paid in 2026, the deduction is $32,000.
```

</MultipleChoice>

---

## Income and Deductions {/* #income-and-deductions */}

### Trust Accounting Income {/* #trust-accounting-income */}

**Trust accounting income** (also called fiduciary accounting income) is the amount available to the income beneficiaries. It is set by the **trust instrument** first and by **state law** (usually a version of the Uniform Principal and Income Act) where the instrument is silent. It is not the same as taxable income. Typical allocations are:

| Item | Usually goes to | Note |
|---|---|---|
| Interest, dividends, and rents | Income | Includes tax-exempt interest |
| Capital gains | Corpus | Unless the trust instrument allocates them to income |
| Stock dividends and stock splits | Corpus | They are part of the principal investment |
| Trustee fees | Split between income and corpus | Often half each under state law, unless the instrument says otherwise |
| Depreciation | Set by the instrument or state law | A trustee may reserve income to cover it |

<Picture name="rent-and-orchard-income" />

> **Example:** The Bear Family Trust receives \$60,000 of taxable interest, \$20,000 of dividends, and a \$35,000 long-term capital gain. The trust instrument allocates capital gains to corpus and requires all income to be paid currently to the beneficiary, Dana, so it is a simple trust. Its accounting income is \$60,000 + \$20,000 = **\$80,000**. The \$35,000 gain stays in corpus.

<MultipleChoice id="MCQ-TCP-00448">

The Cub Family Trust's instrument allocates capital gains and stock dividends to corpus and charges trustee fees half to income and half to corpus. For 2026 the trust has the following items:

| Item | Amount |
|---|---:|
| Taxable interest | \$40,000 |
| Tax-exempt interest | 6,000 |
| Cash dividends | 14,000 |
| Stock dividend received, at fair value | 5,000 |
| Long-term capital gain | 20,000 |
| Trustee fees | 8,000 |

What is the trust's accounting income for 2026?

- [o] \$56,000
  > Interest of \$46,000, taxable and tax-exempt, plus \$14,000 of cash dividends, less the \$4,000 of fees charged to income, is \$56,000.
- \$60,000
  > This leaves out the half of the trustee fees charged to income. Expenses charged to income reduce what is available to the income beneficiaries.
- \$61,000
  > This counts the stock dividend as income. The instrument allocates stock dividends to corpus, because they are part of the principal investment.
- \$76,000
  > This includes the capital gain, which the instrument allocates to corpus.

Accounting income is the amount the trust instrument, or state law where it is silent, makes available to the income beneficiaries; it is not taxable income. It includes the \$40,000 of taxable interest, the \$6,000 of tax-exempt interest, and the \$14,000 of cash dividends, and it bears half of the \$8,000 of fees: \$40,000 + \$6,000 + \$14,000 - \$4,000 = \$56,000. The capital gain, the stock dividend, and the other \$4,000 of fees belong to corpus.

```drawing
id: FIG-TCP-00616
# Each item goes to income or to corpus
text: A table. Interest of both kinds, Income: $46,000. Cash dividends, Income: 14,000. Capital gain, Corpus: $20,000. Stock dividend, Corpus: 5,000. Trustee fees, half each, Income: (4,000); Corpus: (4,000). Total, Income: $56,000; Corpus: $21,000.
table | Income | Corpus
- Interest of both kinds | $46,000 |
- Cash dividends | 14,000 |
- Capital gain | | $20,000
- Stock dividend | | 5,000
- Trustee fees, half each | (4,000) | (4,000)
- (total) Total | __$56,000__ | $21,000
```

</MultipleChoice>

### Distributable Net Income {/* #distributable-net-income */}

**DNI** does three jobs:

1. It **caps the income distribution deduction**: the trust cannot deduct more than DNI.
2. It **caps what beneficiaries report**: they are not taxed on more than their share of DNI.
3. It **sets the character** of what they report: each distribution carries out a proportionate share of each kind of income in DNI.

| Step | Adjustment |
|---|---|
| Start with | The trust's taxable income **before** the income distribution deduction |
| Add | The exemption (\$300 or \$100) |
| Add | Tax-exempt interest, net of the expenses allocable to it |
| Subtract | Capital gains allocated to **corpus** (unless they are distributed or required to be distributed) |
| Add | Any net capital loss deducted (losses allocated to corpus stay out of DNI) |
| = | **DNI** |

Deductible expenses reduce DNI whether the trustee charges them to income or to corpus. Trustee fees and other costs that arise only because property is held in trust are deductible under §67(e), so the permanent repeal of miscellaneous itemized deductions does not reach them. The part of any expense that is allocable to tax-exempt income is not deductible.

> **Example:** The Kodiak Family Trust, a complex trust, has the following items for the year. Fees that are not tied to one kind of income are allocated in part to tax-exempt income, usually in proportion to its share of the trust's income. Here \$1,000 of the fees is allocated to the tax-exempt interest (an exam question gives this amount or the ratio to compute it), so that \$1,000 is not deductible.
>
> | Item | Amount |
> |---|---|
> | Taxable interest | \$50,000 |
> | Dividends | \$30,000 |
> | Long-term capital gain (allocated to corpus) | \$25,000 |
> | Tax-exempt interest | \$10,000 |
> | Trustee fees (\$8,000 charged to income, \$2,000 to corpus) | \$10,000 |
>
> | Step | Amount |
> |---|---|
> | Taxable income before the distribution deduction: \$50,000 + \$30,000 + \$25,000 - \$9,000 deductible fees - \$100 exemption | \$95,900 |
> | Add: exemption | \$100 |
> | Add: tax-exempt interest net of allocable fees (\$10,000 - \$1,000) | \$9,000 |
> | Subtract: capital gain allocated to corpus | (\$25,000) |
> | **DNI** | **\$80,000** |

```drawing
id: FIG-TCP-00090
# DNI leaves out the gain that stays in corpus
text: From the Kodiak Family Trust's taxable income before the distribution deduction to its DNI. It starts at $95,900. Adding back the $100 exemption and $9,000 of net tax-exempt interest, and taking out the $25,000 capital gain, leaves DNI of $80,000.
bridge h=400 $
- (start) Taxable // income | 95900
- Exemption | +100
- Tax-exempt // interest | +9000
- Capital // gain | -25000
- (total) green DNI | 80000
[phone]
table From taxable income to DNI | Amount
- Taxable income | $95,900
- Exemption | 100
- Tax-exempt interest | 9,000
- Capital gain | (25,000)
- (total) DNI | $80,000
```

<MultipleChoice id="MCQ-TCP-00449">

The Polar Family Trust, a complex trust, has the following items for 2026:

| Item | Amount |
|---|---:|
| Taxable interest | \$30,000 |
| Qualified dividends | 20,000 |
| Tax-exempt interest | 10,000 |
| Long-term capital gain, allocated to corpus | 15,000 |
| Trustee fees | 6,000 |

Of the trustee fees, \$1,000 is allocable to the tax-exempt interest. The trustee distributes \$25,000 to the beneficiary, Sam. What is the trust's distributable net income for 2026?

- [o] \$54,000
  > Taxable interest and dividends of \$50,000, plus \$9,000 of tax-exempt interest net of its fees, less \$5,000 of deductible fees, gives \$54,000.
- \$55,000
  > This adds all \$10,000 of tax-exempt interest without taking out the \$1,000 of fees allocable to it. Those fees are not deductible, but they still reduce the tax-exempt income that goes into DNI.
- \$59,900
  > This is taxable income before the distribution deduction, the starting point. DNI adds back the exemption and the net tax-exempt interest and removes the capital gain allocated to corpus.
- \$69,000
  > This keeps the \$15,000 capital gain in DNI. Capital gains allocated to corpus and not distributed stay out of DNI and are taxed to the trust.

Taxable income before the distribution deduction is \$30,000 + \$20,000 + \$15,000 - \$5,000 of deductible fees - \$100 exemption = \$59,900. DNI adds back the \$100 exemption and the \$9,000 of tax-exempt interest net of its allocable fees, and subtracts the \$15,000 capital gain allocated to corpus: \$59,900 + \$100 + \$9,000 - \$15,000 = \$54,000. The \$25,000 distribution does not change DNI; DNI is what limits the trust's deduction for it.

```drawing
id: FIG-TCP-00617
# Tax-exempt interest goes into DNI, and the gain stays out
text: A running total: Interest and dividends, $50,000; deductible fees, minus $5,000; tax-exempt, less its fees, plus $9,000; DNI, $54,000. Neither the gain nor the $25,000 distribution changes it.
bridge h=360 $
- (start) Interest and // dividends | 50000
- Deductible // fees | -5000
- Tax-exempt, // less its fees | +9000
- (total) DNI | 54000
small Neither the gain nor the $25,000 distribution changes it.
[phone]
table | Amount
- Interest and dividends | $50,000
- Deductible fees | (5,000)
- Tax-exempt, less its fees | 9,000
- (total) DNI | $54,000
small Neither the gain nor the $25,000 distribution changes it.
```

</MultipleChoice>

#### When Capital Gains Are Part of DNI {/* #when-capital-gains-are-part-of-dni */}

<Picture name="coin-sprout" />

DNI leaves out capital gains allocated to corpus because the income beneficiaries never receive them, so the trust pays the tax on them. When the beneficiaries do receive the gains, the gains belong in DNI, carry out to the beneficiaries, and keep their character on the beneficiaries' returns. Under the regulations, that happens in three situations:

1. The trust instrument, or state law where the instrument is silent, allocates capital gains to **income**.
2. The gains are allocated to corpus, but the trustee, using discretion that the instrument or state law gives it, actually **distributes** them to a beneficiary or consistently treats them as part of a distribution.
3. The trust **terminates** and distributes everything it holds, so the gains realized in its final year are actually distributed.

> **Example:** The Polar Income Trust must distribute all of its accounting income currently to Dana, and its instrument allocates capital gains to income. For 2026 it has \$30,000 of taxable interest and a \$20,000 long-term capital gain, and it pays Dana its \$50,000 of accounting income. It is still a simple trust, because the gain is income, not corpus.
>
> 1. **Taxable income before the distribution deduction:** \$50,000 - \$300 = \$49,700
> 2. **DNI:** \$49,700 + \$300 = **\$50,000**, with nothing subtracted for the gain
> 3. **Distribution deduction:** \$50,000, so the trust has no taxable income
> 4. **Dana's income:** \$30,000 of interest and a \$20,000 long-term capital gain

<MultipleChoice id="MCQ-TCP-00450">

The Sloth Income Trust's instrument requires it to distribute all of its accounting income currently to Pat, allocates capital gains to income, and charges all trustee fees to income. For 2026 it has \$40,000 of taxable interest, \$10,000 of qualified dividends, a \$25,000 long-term capital gain, and \$5,000 of trustee fees. What is the trust's distributable net income for 2026?

- \$45,000
  > This subtracts the capital gain, the usual step for gains allocated to corpus. This instrument allocates gains to income, so the gain stays in DNI.
- \$69,700
  > This is taxable income before the distribution deduction, the starting point. DNI adds back the trust's \$300 exemption.
- [o] \$70,000
  > The gain is part of accounting income, so nothing is subtracted for it: \$75,000 of income less \$5,000 of fees.
- \$75,000
  > This leaves out the trustee fees. They are deductible, and deductible expenses reduce DNI.

Accounting income is \$40,000 + \$10,000 + \$25,000 - \$5,000 = \$70,000, and the trust must distribute all of it, so it is a simple trust with a \$300 exemption. Taxable income before the distribution deduction is \$75,000 - \$5,000 - \$300 = \$69,700. DNI adds back the exemption, and because the instrument allocates the gain to income, nothing is subtracted for it, so DNI is \$70,000. The trust deducts the \$70,000 it distributes and has no taxable income, and Pat is taxed on all of it, including the long-term capital gain.

```drawing
id: FIG-TCP-00618
# A gain that belongs to income belongs in DNI
text: Bars to compare. This trust's DNI: $70,000: $45,000 (interest and dividends, less fees) and $25,000 (gain). If the gain belonged to corpus: $45,000 (DNI) and $25,000 (taxed to the trust).
stack max=70000 This trust's DNI: $70,000
- gray 45000 $45,000 ;; Interest and dividends, less fees
- green 25000 $25,000 ;; Gain
stack max=70000 If the gain belonged to corpus
- gray 45000 $45,000 ;; DNI
- (hatch) 25000 $25,000 ;; Taxed to the trust
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00451">

The Grizzly Family Trust ends in December 2026, when its sole beneficiary, Sam, turns 35, and distributes all of its property, worth \$600,000, to him. Its instrument allocates capital gains to corpus. For 2026, the trust has a \$50,000 long-term capital gain, \$20,000 of taxable interest, and no other income or expenses. What amount of long-term capital gain does Sam report for 2026?

- \$0
  > This applies the usual rule that a gain allocated to corpus is taxed to the trust. In the final year the trust distributes everything, gains included, so the gain is part of DNI and carries out to Sam.
- [o] \$50,000
  > The gain is actually distributed in the trust's final year, so it is part of the \$70,000 of DNI, and it keeps its long-term character in Sam's hands.
- \$70,000
  > This treats all of DNI as capital gain. Each class of income keeps its character, so \$20,000 of what Sam reports is interest.
- \$580,000
  > This taxes everything Sam receives other than the interest. A beneficiary is taxed only on DNI; the rest of the \$600,000 is a tax-free distribution of corpus.

In its final year the trust distributes all of its property, so the gain realized that year is actually distributed and is included in DNI, even though the instrument allocates gains to corpus. DNI is the \$20,000 of interest plus the \$50,000 gain, or \$70,000, and Sam's \$600,000 distribution carries out all of it: \$20,000 of interest and \$50,000 of long-term capital gain. The other \$530,000 is corpus and is tax-free to him, and the trust's \$70,000 distribution deduction leaves it with no taxable income.

```drawing
id: FIG-TCP-00619
# In the final year, the gain goes out with the property
text: A bar. What Sam receives: $600,000: $530,000 (corpus: tax-free) and $70,000 (DNI: a $50,000 gain and $20,000 of interest).
stack max=600000 What Sam receives: $600,000
- gray 530000 $530,000 ;; Corpus: tax-free
- green 70000 $70,000 ;; DNI: a $50,000 gain and $20,000 of interest
```

</MultipleChoice>

### Income Distribution Deduction {/* #income-distribution-deduction */}

The **income distribution deduction** is how the trust avoids being taxed on income the beneficiaries report.

| Trust type | Deduction |
|---|---|
| **Simple trust** | The accounting income required to be distributed, but not more than DNI, minus the tax-exempt income included in it |
| **Complex trust** | The **lesser of** (1) income required to be distributed plus other amounts properly paid, or (2) DNI; either way minus the tax-exempt income included |

The trust's taxable income is then:

$$\text{Trust taxable income} = \text{Gross income} - \text{Deductions} - \text{Income distribution deduction} - \text{Exemption}$$

> **Example (simple trust):** The Bear Family Trust above has no tax-exempt income and no expenses.
>
> - Taxable income before the distribution deduction: \$60,000 + \$20,000 + \$35,000 - \$300 = \$114,700
> - DNI: \$114,700 + \$300 - \$35,000 capital gain = **\$80,000**
> - Income distribution deduction: the \$80,000 required distribution, limited to \$80,000 of DNI = **\$80,000**
> - Trust taxable income: \$115,000 - \$80,000 - \$300 = **\$34,700**, the capital gain less the exemption
>
> Dana reports \$60,000 of interest and \$20,000 of dividends. For a simple trust that distributes all of its income, the trust's taxable income is usually just its corpus capital gains less the exemption.

```drawing
id: FIG-TCP-00091
# Dana is taxed on what the trust pays out to her
text: The Bear Family Trust's $115,000 of income in two bars. It earns $60,000 of interest, $20,000 of dividends, and a $35,000 capital gain. Dana is taxed on the $80,000 of interest and dividends, which the trust pays to her and deducts. The trust is taxed on the $35,000 gain that it keeps, less its $300 exemption.
stack max=115000 What the trust earns: $115,000
- gray 60000 $60,000 ;; Interest
- gray 20000 $20,000 ;; Dividends
- gray 35000 $35,000 ;; Capital gain
stack max=115000 Who is taxed on it
- green 80000 $80,000 ;; Dana
- dark 35000 $35,000 ;; The trust, less $300
```

<MultipleChoice id="MCQ-TCP-00452">

The Bruin Family Trust must distribute all of its accounting income currently to its beneficiary, Dana. Its instrument allocates capital gains to corpus and charges all trustee fees to corpus. For 2026 it has \$40,000 of taxable interest, \$10,000 of tax-exempt interest, a \$15,000 long-term capital gain, and \$5,000 of trustee fees, of which \$1,000 is allocable to the tax-exempt interest. It distributes its \$50,000 of accounting income to Dana. What is the trust's income distribution deduction for 2026?

- [o] \$36,000
  > DNI of \$45,000 caps the deduction below the \$50,000 distributed, and the \$9,000 of net tax-exempt interest in DNI comes out, leaving \$36,000.
- \$41,000
  > This takes the net tax-exempt interest out of the \$50,000 distributed without first limiting the distribution to DNI. Fees charged to corpus still reduce DNI, so DNI of \$45,000 is the cap.
- \$45,000
  > This is DNI, the cap, but it still includes \$9,000 of tax-exempt interest, which is never part of the deduction.
- \$50,000
  > This deducts the whole distribution. The deduction is limited to DNI and excludes the tax-exempt income included in it.

Taxable income before the distribution deduction is \$40,000 + \$15,000 - \$4,000 of deductible fees - \$300 exemption = \$50,700. DNI adds back the \$300 exemption and the \$9,000 of tax-exempt interest net of its fees, and removes the \$15,000 gain allocated to corpus: \$50,700 + \$300 + \$9,000 - \$15,000 = \$45,000. The deduction is the \$50,000 required distribution, limited to \$45,000 of DNI, less the \$9,000 of tax-exempt income: \$36,000. Dana reports \$36,000 of taxable interest and excludes \$9,000, and the trust's taxable income is \$50,700 - \$36,000 = \$14,700, the capital gain less the exemption.

```drawing
id: FIG-TCP-00620
# The trust deducts only what Dana is taxed on
text: A bar. Paid to Dana: $50,000: $36,000 (deducted, and taxed to Dana), $9,000 (tax-exempt) and $5,000 (above DNI).
stack max=50000 Paid to Dana: $50,000
- green 36000 $36,000 ;; Deducted, and taxed to Dana
- gray 9000 $9,000 ;; Tax-exempt
- (hatch) 5000 $5,000 ;; Above // DNI
```

</MultipleChoice>

#### Distributions of Property in Kind {/* #distributions-of-property-in-kind */}

<Picture name="trustee-gives-painting" />

A trustee can make a distribution in property instead of cash, such as shares of stock. Under §643(e), the beneficiary takes the trust's **basis** in the property, the trust recognizes **no gain or loss**, and the amount that counts as distributed, both for the trust's distribution deduction and for what the beneficiary reports, is the **lesser of** the property's basis or its fair market value. A trust that distributes appreciated property therefore deducts only its basis, and the beneficiary inherits the built-in gain.

The trustee can instead elect under §643(e)(3) to treat the property as sold to the beneficiary at fair market value. The trust then recognizes the gain, the distribution counts at fair market value, and the beneficiary's basis is fair market value. The election is made on the trust's return and covers every in-kind distribution the trust makes that year. Neither rule applies to a gift of specific property that the trust instrument directs, which carries out no DNI at all.

<Picture name="scale" />

Both rules assume that the trustee chose to make the distribution. When property satisfies a beneficiary's right to a fixed dollar amount, or to income that must be distributed currently, the trust is treated as having sold it at fair market value, with or without the election, and recognizes the gain.

> **Example:** The Panda Family Trust, a complex trust with \$50,000 of DNI, all taxable interest, distributes to Sam stock with a basis of \$20,000 and a fair market value of \$35,000. Without the election, the distribution counts as \$20,000: the trust deducts \$20,000, Sam reports \$20,000 of interest, and his basis in the stock is \$20,000. With the election, the trust recognizes a \$15,000 gain, the distribution counts as \$35,000, Sam reports \$35,000 of interest, and his basis in the stock is \$35,000.

<MultipleChoice id="MCQ-TCP-00453">

The Cub Family Trust, a complex trust, has DNI of \$60,000 for 2026, all of it taxable interest. Its only distribution for the year is stock it gives Pat, with an adjusted basis to the trust of \$18,000 and a fair market value of \$30,000. The trustee does not make the election available for property distributed in kind. What amount of interest does Pat report from the distribution, and what is her basis in the stock, respectively?

- [o] \$18,000; \$18,000
  > Without the election, the distribution counts at the lesser of the stock's basis or its value, \$18,000, and Pat takes the trust's \$18,000 basis.
- \$18,000; \$30,000
  > This gives Pat a basis equal to the stock's value. Without the election, the trust recognizes no gain, so Pat takes the trust's basis.
- \$30,000; \$18,000
  > This counts the distribution at the stock's value. Without the election, it counts at the lesser of basis or value, here the \$18,000 basis.
- \$30,000; \$30,000
  > This is the result if the trustee elects under §643(e)(3) to recognize the gain. Without the election, both amounts are the \$18,000 basis.

Under §643(e), a distribution in kind counts at the lesser of the property's basis or its fair market value, and the beneficiary takes the trust's basis. The stock counts as an \$18,000 distribution, which carries out \$18,000 of DNI, so Pat reports \$18,000 of interest, the trust deducts \$18,000, and Pat's basis in the stock is \$18,000. The \$12,000 of appreciation is not taxed to the trust; Pat will be taxed on it when she sells the stock.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00454">

The Kodiak Family Trust, a complex trust, has DNI of \$80,000 for 2026, all of it taxable interest, not counting any gain on the land described below. The trustee distributes \$10,000 of cash to Dana and, to Sam, land with an adjusted basis of \$12,000 and a fair market value of \$30,000, and makes the election available for property distributed in kind. What gain does the trust recognize on the land, and what is its distribution deduction, respectively?

- \$0; \$22,000
  > This is the result without the election: no gain, and the land counts at its \$12,000 basis, so the deduction is \$10,000 + \$12,000 = \$22,000.
- \$0; \$40,000
  > This counts the land at its value without recognizing the gain. With the election, the trust is treated as selling the land to Sam, so it recognizes the \$18,000 gain.
- \$18,000; \$22,000
  > This recognizes the gain but still counts the land at its old \$12,000 basis, for a deduction of \$10,000 + \$12,000 = \$22,000. With the election, the land counts at its \$30,000 value.
- [o] \$18,000; \$40,000
  > The election treats the land as sold to Sam for \$30,000, so the trust recognizes \$18,000 of gain, and the land counts at \$30,000 along with Dana's \$10,000.

With the §643(e)(3) election, the trust recognizes gain as if it sold the land to Sam at its \$30,000 fair market value: \$30,000 - \$12,000 = \$18,000. The land then counts as a \$30,000 distribution, so total distributions are \$30,000 + \$10,000 = \$40,000. That is less than DNI, which is at least \$80,000 whether or not the gain on the land adds to it, so the distribution deduction is \$40,000. Sam's basis in the land is \$30,000, and the election applies to every in-kind distribution the trust makes in 2026.

```drawing
id: FIG-TCP-00622
# With the election, the land counts at its full value
text: A bar. The distribution deduction: $40,000: $10,000 (cash to Dana), $12,000 (the land's basis) and $18,000 (gain, taxed to the trust).
stack max=40000 The distribution deduction: $40,000
- gray 10000 $10,000 ;; Cash to Dana
- gray 12000 $12,000 ;; The land's basis
- green 18000 $18,000 ;; Gain, taxed to the trust
```

</MultipleChoice>

### Character of Distributions {/* #character-of-distributions */}

Distributions carry out each class of income in DNI in proportion to its share of DNI, so a beneficiary who receives a distribution of a trust's tax-exempt interest keeps the exemption.

> **Example (complex trust):** The Kodiak Family Trust distributes \$60,000 to its beneficiary, Sam. Its \$80,000 of DNI is made up of \$50,000 of interest, \$21,000 of dividends (the trustee charged the \$9,000 of deductible fees against dividends), and \$9,000 of net tax-exempt interest. Sam's \$60,000 is 75% of DNI, so it carries out:
>
> | Class | Share of DNI | Carried out to Sam |
> |---|---|---|
> | Taxable interest | \$50,000 | \$37,500 |
> | Dividends | \$21,000 | \$15,750 |
> | Tax-exempt interest | \$9,000 | \$6,750 |
> | **Total** | **\$80,000** | **\$60,000** |
>
> Sam reports \$37,500 + \$15,750 = **\$53,250** and excludes the \$6,750. The trust's distribution deduction is the lesser of \$60,000 or \$80,000, minus the \$6,750 of tax-exempt interest, which is **\$53,250**, matching what Sam reports. The trust's taxable income is \$95,900 - \$53,250 = **\$42,650**: the \$25,000 capital gain plus the \$17,750 of interest and dividends it kept, less the \$100 exemption.

```drawing
id: FIG-TCP-00092
# Sam gets three-quarters of each kind of income
text: The kinds of income in the Kodiak Family Trust's $80,000 of DNI, and in the $60,000 that Sam receives, which is 75% of it. Interest is $50,000 of DNI and $37,500 of Sam's part. Dividends are $21,000 and $15,750. Tax-exempt interest is $9,000 and $6,750, and he does not pay tax on it.
columns h=360 $
- (legend) gray The trust's DNI
- (legend) green Sam's 75%
- Interest | 50000 | 37500
- Dividends | 21000 | 15750
- Tax-exempt // interest | 9000 | 6750
[phone]
columns h=360 $
- (legend) gray The trust's DNI
- (legend) green Sam's 75%
- Interest | 50 | 37.5
- Dividends | 21 | 15.75
- Tax-exempt // interest | 9 | 6.75
small In thousands
```

**Several beneficiaries.** When a complex trust's distributions exceed DNI, DNI is carried out first to income that must be distributed currently (the **first tier**), and any DNI left is shared pro rata among all other distributions (the **second tier**), such as discretionary payments and distributions of corpus. A beneficiary never reports more than the DNI assigned to him or her; the rest of the distribution carries out no income and is tax-free.

> **Example:** Suppose instead that the Kodiak Family Trust must pay Dana \$50,000 of income each year, and this year it also makes a \$60,000 discretionary distribution to Sam. Dana's first-tier \$50,000 carries out \$50,000 of the \$80,000 of DNI. Only \$30,000 of DNI is left for the second tier, so Sam's \$60,000 carries out \$30,000 of DNI, and the other \$30,000 reaches him tax-free.

```drawing
id: FIG-TCP-00093
# Dana's required income uses the trust's DNI first
text: The Kodiak Family Trust's $80,000 of DNI and Sam's payment, on one scale. Dana's required $50,000 uses DNI first, which leaves $30,000. Sam receives $60,000, so $30,000 of it is taxed and the other $30,000 is tax-free.
stack max=80000 The trust's DNI: $80,000
- gray 50000 $50,000 ;; Dana, first tier
- green 30000 $30,000 ;; Left for Sam
stack max=80000 Sam's payment: $60,000
- green 30000 $30,000 ;; Taxed
- (hatch) 30000 $30,000 ;; Tax-free
```

<MultipleChoice id="MCQ-TCP-00455">

The Grizzly Family Trust has DNI of \$60,000 for 2026, all of it taxable interest. Its trust instrument requires it to pay Dana \$40,000 of income each year and lets the trustee distribute income or corpus to Sam and Pat at its discretion. For 2026 the trust pays Dana \$40,000 and makes discretionary distributions of \$30,000 to Sam and \$10,000 to Pat. What amount of taxable interest does Sam's distribution carry out to him?

- [o] \$15,000
  > Dana's first-tier \$40,000 uses \$40,000 of DNI, and Sam's \$30,000 is three-quarters of the \$40,000 of second-tier distributions, so he gets three-quarters of the \$20,000 of DNI left.
- \$20,000
  > This gives Sam all of the DNI left after the first tier, as if second-tier distributions were filled in order. The DNI left is shared pro rata among all second-tier distributions.
- \$22,500
  > This shares DNI pro rata among all \$80,000 of distributions. Income required to be distributed currently carries out DNI before any discretionary distribution does.
- \$30,000
  > This treats all of Sam's distribution as income. A beneficiary reports no more than the DNI assigned to him; the rest of the distribution carries out no income and is tax-free.

The trust's distributions of \$80,000 exceed its \$60,000 of DNI, so the tier rules decide who is taxed. Dana's required \$40,000 is first tier and carries out \$40,000 of DNI. The remaining \$20,000 of DNI is shared by the second-tier distributions in proportion to their size: \$15,000 to Sam (\$30,000 of \$40,000) and \$5,000 to Pat. Sam reports \$15,000 of taxable interest, and the other \$15,000 he received is tax-free.

```drawing
id: FIG-TCP-00623
# Dana goes first, and Sam and Pat share what is left
text: Bars to compare. DNI: $60,000: $40,000 (Dana, required), $15,000 (Sam) and $5,000 (Pat). Sam's payment: $30,000: $15,000 (taxed) and $15,000 (tax-free).
stack max=60000 DNI: $60,000
- gray 40000 $40,000 ;; Dana, required
- green 15000 $15,000 ;; Sam
- gray 5000 $5,000 ;; Pat
stack max=60000 Sam's payment: $30,000
- green 15000 $15,000 ;; Taxed
- (hatch) 15000 $15,000 ;; Tax-free
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00456">

For 2026, the Panda Family Trust, a complex trust, has DNI of \$80,000: \$40,000 of taxable interest, \$24,000 of qualified dividends, and \$16,000 of tax-exempt interest. It also has a \$20,000 long-term capital gain allocated to corpus. It distributes \$40,000 to its only beneficiary, Sam, and its instrument says nothing about the character of distributions. What amount of qualified dividends does Sam report for 2026?

- \$0
  > This carries out the taxable interest first, so the \$40,000 never reaches the dividends. A distribution carries out each class of income in proportion to its share of DNI.
- [o] \$12,000
  > Sam's \$40,000 is half of the \$80,000 of DNI, so it carries out half of each class, including half of the \$24,000 of dividends.
- \$15,000
  > This shares the distribution among the taxable classes only. Tax-exempt interest is part of DNI and takes its own proportionate share of the distribution.
- \$24,000
  > This carries out the dividends first. No class of income comes out ahead of another; each is carried out in proportion to its share of DNI.

A distribution carries out a proportionate share of each class of income in DNI. Sam's \$40,000 is \$40,000 / \$80,000 = 50% of DNI, so he reports \$20,000 of taxable interest and \$12,000 of qualified dividends and excludes \$8,000 of tax-exempt interest. The capital gain allocated to corpus is not part of DNI, so none of it is carried out to Sam; the trust pays tax on it. The trust's distribution deduction is \$40,000 - \$8,000 = \$32,000, matching the taxable income Sam reports.

```drawing
id: FIG-TCP-00624
# Half of the DNI brings half of each kind of income
text: Bars to compare. The trust's DNI: $80,000: $40,000 (interest), $24,000 (dividends) and $16,000 (tax-exempt). Sam's $40,000: $20,000 (interest), $12,000 (dividends) and $8,000 (tax-exempt).
stack max=80000 The trust's DNI: $80,000
- gray 40000 $40,000 ;; Interest
- green 24000 $24,000 ;; Dividends
- dark 16000 $16,000 ;; Tax-exempt
stack max=80000 Sam's $40,000
- gray 20000 $20,000 ;; Interest
- green 12000 $12,000 ;; Dividends
- dark 8000 $8,000 ;; Tax-exempt
```

</MultipleChoice>

### Other Deduction Rules {/* #other-deduction-rules */}

| Deduction | Rule |
|---|---|
| **Charitable contributions** | Deductible with no percentage limit if paid out of gross income under the terms of the trust instrument (simple trusts cannot make them) |
| **Depreciation** | Divided between the trust and the beneficiaries in proportion to the accounting income allocated to each, unless the instrument requires a depreciation reserve |
| **Expenses allocable to tax-exempt income** | Not deductible |

<MultipleChoice id="MCQ-TCP-00457">

The Polar Rental Trust, a complex trust, owns a rental building. The trust instrument says nothing about depreciation, and state law does not require a reserve for it. For 2026 the trust's accounting income is \$80,000; the trustee distributes \$60,000 of it to the beneficiary, Sam, and accumulates \$20,000. Depreciation on the building is \$16,000. What amount of the depreciation deduction is allocated to Sam?

- \$0
  > This leaves all of the depreciation with the trust because it owns the building. Without a reserve, depreciation is divided between the trust and the beneficiaries in proportion to the accounting income allocated to each.
- \$4,000
  > This is the trust's share, based on the \$20,000 of income it kept, one-quarter of the accounting income.
- [o] \$12,000
  > Sam receives \$60,000 of the \$80,000 of accounting income, or 75%, so 75% of the \$16,000 of depreciation is allocated to him.
- \$16,000
  > This gives all of the depreciation to Sam because he receives most of the income. It is divided in proportion, so the trust keeps the share that matches the income it accumulated.

Under §167(d), when the instrument does not require a depreciation reserve, the depreciation deduction is divided between the trust and its beneficiaries in proportion to the accounting income allocated to each. Sam is allocated \$16,000 × \$60,000 / \$80,000 = \$12,000, which he deducts on his own return, and the trust deducts the other \$4,000. If the instrument required the trustee to set aside income as a reserve for depreciation, the deduction would go first to the trust, up to the amount of the reserve.

</MultipleChoice>

#### Charitable Contributions From Gross Income {/* #charitable-contributions-from-gross-income */}

<Picture name="university" />

A complex trust deducts a charitable contribution only if its instrument authorizes the gift and the amount is paid out of the trust's gross income. Two more rules matter in computations. First, when the instrument does not say which income a gift comes from, the gift is treated as paid proportionately from each class of the trust's income, and the part treated as paid from tax-exempt income is not deductible. Second, the charitable deduction is taken in figuring taxable income before the distribution deduction, so it reduces DNI. A charity is not treated as a beneficiary: a contribution carries out no DNI and takes no part in the tier rules. The trustee may also elect to treat a contribution paid in the following year as paid in the current year.

> **Example:** The Bear Charitable Trust, a complex trust, has \$80,000 of taxable interest and \$20,000 of tax-exempt interest. Its instrument lets the trustee give income to charity, and the trustee pays \$10,000 of the year's income to Polar University without specifying its source. Because 20% of the trust's income is tax-exempt, \$2,000 of the gift is treated as paid from tax-exempt interest and is not deductible, so the charitable deduction is **\$8,000**.

<MultipleChoice id="MCQ-TCP-00458">

The Kodiak Charitable Trust, a complex trust, has \$90,000 of taxable interest, \$30,000 of tax-exempt interest, and no expenses for 2026. Its instrument lets the trustee pay income to charity, and the trustee pays \$24,000 of the year's income to Bruin Community Foundation, a public charity, without saying which income it comes from. What is the trust's charitable contribution deduction for 2026?

- \$6,000
  > This is the part of the gift treated as paid from tax-exempt interest, which is the part that is not deductible.
- \$16,000
  > This measures the tax-exempt share against the taxable interest alone, one-third. The share is tax-exempt income over all of the trust's income, \$30,000 of \$120,000, or 25%.
- [o] \$18,000
  > A quarter of the trust's income is tax-exempt, so a quarter of the \$24,000 gift, \$6,000, is treated as paid from it and is not deductible.
- \$24,000
  > This deducts the whole gift. When the instrument does not specify the source, the gift comes proportionately from each class of income, and the tax-exempt part is not deductible.

A complex trust deducts, with no percentage limit, a charitable contribution its instrument authorizes and that it pays out of gross income. Because the instrument does not specify the source, the \$24,000 is treated as paid proportionately from each class of income: \$30,000 / \$120,000 = 25% from tax-exempt interest. That \$6,000 is not deductible, so the deduction is \$24,000 - \$6,000 = \$18,000. The deduction reduces the trust's DNI, and the charity is not a beneficiary, so the payment carries out no DNI.

```drawing
id: FIG-TCP-00626
# A quarter of the gift comes from tax-exempt interest
text: Bars to compare. The trust's income: $120,000: $90,000 (taxable: 75%) and $30,000 (tax-exempt: 25%). The gift: $24,000: $18,000 (deducted) and $6,000 (not deducted).
stack max=120000 The trust's income: $120,000
- gray 90000 $90,000 ;; Taxable: 75%
- dark 30000 $30,000 ;; Tax-exempt: 25%
stack max=120000 The gift: $24,000
- green 18000 $18,000 ;; Deducted
- dark 6000 $6,000 ;; Not deducted
```

</MultipleChoice>

---

## Filing Form 1041 {/* #filing-form-1041 */}

A non-grantor trust reports its income, deductions, and income distribution deduction on **Form 1041**, and gives each beneficiary a Schedule K-1 showing the share of each class of income carried out.

| Item | Rule |
|---|---|
| **Who must file** | Any trust with taxable income, gross income of \$600 or more, or a beneficiary who is a nonresident alien |
| **Tax year** | A calendar year (an estate may choose a fiscal year) |
| **Due date** | The 15th day of the 4th month after the year ends (April 15 for a calendar year), with an automatic 5½-month extension available |
| **Estimated tax** | Generally required on the same basis as for individuals |

<MultipleChoice id="MCQ-TCP-00459">

Four trusts each have \$500 of taxable interest for 2026 and no other income. None of them is a grantor trust or has a beneficiary who is a nonresident alien. Which of the following must file Form 1041 for 2026?

- A simple trust that distributes all \$500 of its interest
  > Its \$500 distribution deduction leaves no taxable income, and its gross income is under \$600, so it does not have to file.
- A complex trust that distributes all \$500 of its interest
  > Its \$500 distribution deduction leaves no taxable income, and its gross income is under \$600.
- A complex trust that distributes \$450 and keeps \$50
  > The \$50 it keeps is less than its \$100 exemption, so it has no taxable income, and its gross income is under \$600.
- [o] A complex trust that accumulates all \$500 of its interest
  > With no distribution deduction, its \$500 of interest less the \$100 exemption leaves \$400 of taxable income, and any taxable income requires a return.

A trust must file Form 1041 if it has any taxable income, gross income of \$600 or more, or a beneficiary who is a nonresident alien. Each trust's gross income is \$500, below \$600, so taxable income decides. The two trusts that distribute everything deduct all \$500, and the trust that keeps \$50 has it covered by its \$100 exemption, so none of them has taxable income. The trust that accumulates all \$500 has \$500 - \$100 = \$400 of taxable income and must file.

```drawing
id: FIG-TCP-00627
# The $100 exemption does not cover $500
text: Questions in order. Is gross income $600 or more? (Each trust has $500). If yes: Must file. Is there any taxable income? ($500 kept, less $100, leaves $400). If yes: Must file. Is a beneficiary a nonresident alien? If yes: Must file. At the end: The other three need not file.
fork
- Is gross income $600 or more? ;; Each trust has $500 | Yes > Must file
- Is there any taxable income? ;; $500 kept, less $100, leaves $400 | Yes > __Must file__
- Is a beneficiary a nonresident alien? | Yes > Must file
- (end) The other three need not file
```

</MultipleChoice>

### Terminating a Trust {/* #terminating-a-trust */}

<Picture name="case-closed" />

A trust ends when its purpose is complete, typically when the income beneficiary dies or a beneficiary reaches a stated age, and the trustee distributes the corpus. In the final year, everything the trust holds is distributed, so capital gains realized that year are carried out to the beneficiaries through DNI (see [When Capital Gains Are Part of DNI](#when-capital-gains-are-part-of-dni) above), and the distribution deduction usually leaves the trust with no taxable income.

Tax benefits the trust can no longer use pass to the beneficiaries who receive its property, in proportion to their shares (§642(h)). An unused **capital loss carryover** or **net operating loss carryover** passes to them, keeps its character, and can be used on their returns for the year the trust ends and later years. If the trust's deductions in its final year exceed its gross income, the **excess deductions** pass to them too, but only for their tax year in which the trust ends, and each deduction keeps its character: trustee fees of a kind incurred only because property is held in trust are deducted in arriving at adjusted gross income. Neither the trust's exemption nor its charitable deduction counts toward the excess.

> **Example:** The Cub Family Trust terminates in 2026, when its income beneficiary dies, and distributes all of its property to Pat, the remainderman. It has a \$12,000 long-term capital loss carryover from earlier years that it never used. Pat reports the \$12,000 as a long-term capital loss carryover on her own 2026 return, where it offsets her capital gains and up to \$3,000 of ordinary income, with the rest carried forward.

When the trust has gains in its last year, they go out with everything else. Compare that with an ordinary year, when a gain allocated to corpus stays in the trust and the trust pays the tax on it.

> **Example:** The Pine Family Trust ends in 2031, when Leo turns 30, and the trustee distributes all \$500,000 of its property equally to Tessa and Leo. In that year, the trust has \$20,000 of taxable interest and a \$60,000 long-term capital gain. Its DNI is \$80,000, not \$20,000, because the gain is distributed too.
>
> | Each child's half | Amount | Taxable? |
> |---|---:|---|
> | Taxable interest | \$10,000 | Yes |
> | Long-term capital gain | 30,000 | Yes |
> | The rest of the property | 210,000 | No |
> | **Total received** | **\$250,000** | **\$40,000 is taxable** |
>
> Suppose instead that the last year goes badly: the trust has a \$24,000 long-term capital loss carryover, \$10,000 of gross income, and \$22,000 of trustee fees.
>
> 1. **Excess deductions:** \$22,000 - \$10,000 = **\$12,000**, without the trust's \$100 exemption
> 2. **Each child's share:** \$12,000 of the capital loss and \$6,000 of the excess deductions
> 3. **The capital loss** can wait. If Tessa never has a capital gain, she deducts \$3,000 a year from 2031 through 2034.
> 4. **The excess deductions** cannot. Whatever part of her \$6,000 Tessa cannot use in 2031 is lost.

```drawing
id: FIG-TCP-00094
# A trust's last tax items go with its property
text: What the beneficiaries take over when a trust ends. The gains of the final year are taxed to them through DNI. Unused loss carryovers, such as Pat's $12,000 capital loss from the Cub Family Trust, carry forward on their returns. Excess deductions count only in the year in which the trust ends.
cards h=220
- ![coins] Final gains ;; Taxed to them // through DNI
- ![coins-down] Unused losses ;; Carry forward on // their returns
- ![receipts] Excess deductions ;; Count only in // the final year
```

<MultipleChoice id="MCQ-TCP-00460">

The Sun Bear Family Trust terminates in 2026 and distributes all of its property equally to its two remaindermen, Sam and Pat. At termination it has a \$16,000 long-term capital loss carryover that it never used. In its final year, its deductible trustee fees exceed its gross income by \$6,000, and it is entitled to a \$100 exemption. What total amount of the carryover and the excess deductions passes to Sam?

- \$8,000
  > This passes only Sam's half of the capital loss carryover. Final-year deductions in excess of gross income pass to the beneficiaries too.
- [o] \$11,000
  > Sam receives half of the trust's property, so he takes half of the \$16,000 carryover and half of the \$6,000 of excess deductions.
- \$11,050
  > This counts the \$100 exemption as an excess deduction. The exemption does not pass to the beneficiaries.
- \$22,000
  > This gives Sam all of both items. They pass to the beneficiaries who receive the trust's property, in proportion to their shares, so Sam takes half.

When a trust terminates, an unused capital loss carryover and the excess of its final-year deductions over its gross income pass to the beneficiaries who receive its property, in proportion to their shares, and the exemption is not counted (§642(h)). Sam takes half of each: \$8,000 of long-term capital loss carryover, which he can use on his 2026 return and carry forward, and \$3,000 of excess deductions, which he can use only on his 2026 return. In total, \$11,000 passes to Sam.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Simple trust | Distributes all income; no charitable gifts; no corpus distributions that year; \$300 exemption |
| Complex trust | Any other trust; may accumulate, give to charity, or distribute corpus; \$100 exemption, or \$300 if it must distribute all income currently |
| Grantor trust | Grantor keeps powers or benefits (§§673-677); all income taxed to the grantor |
| Revocable trust | Grantor trust during life; irrevocable at death; avoids probate but stays in the gross estate |
| Accounting income | Set by the instrument, then state law; capital gains usually go to corpus |
| DNI | Taxable income before the distribution deduction + exemption + net tax-exempt interest - corpus capital gains |
| Distribution deduction | Lesser of amounts distributed (or required) or DNI, minus tax-exempt income carried out |
| Character | Each distribution carries out a pro rata share of each class of income in DNI; required (first-tier) distributions absorb DNI before other (second-tier) distributions |
| Form 1041 | Required with any taxable income or \$600 of gross income; calendar year; due April 15 |
| Rates | Four of the individual rates (10%, 24%, 35%, 37%), but the 37% rate starts at a low, indexed amount; the 65-day election helps time distributions |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00461">

In 2026, Alex transfers income-producing securities to an irrevocable trust and names First Polar Bank, which has no interest in the trust, as trustee. In which of the following arrangements is the trust's income taxed to Alex?

- [o] Income may be accumulated and later paid to Alex's wife
  > Income that may be paid to, or accumulated for, the grantor's spouse without an adverse party's consent makes the trust a grantor trust under §677.
- Alex keeps a reversion worth 3% of the trust's value
  > A reversionary interest creates grantor trust status under §673 only if it is worth more than 5% of the trust.
- All income must be paid currently to Alex's adult son
  > Income paid to an adult child goes to someone other than the grantor or the grantor's spouse, so this term alone does not make the trust a grantor trust.
- The bank may sell trust assets and reinvest the proceeds
  > A trustee's ordinary investment powers do not create grantor trust status. The administrative powers in §675 involve dealing with the trust for less than adequate consideration or borrowing without adequate interest or security.

A trust is a grantor trust when the grantor keeps one of the powers or interests in §§673-677. Income that the bank, a party with no interest in the trust, may accumulate for Alex's wife falls under §677, so Alex is taxed on the trust's income. A reversion worth 5% or less of the trust, a required payout to an adult child, and a trustee's normal investment powers do not create grantor trust status, so in those arrangements the trust and its beneficiaries are taxed under the usual rules.

```drawing
id: FIG-TCP-00629
# Income that may go to the grantor's spouse is the grantor's
text: Questions in order. May income go to Alex or Alex's wife? If yes: Taxed to Alex. Does Alex keep more than 5% of the trust? If yes: Taxed to Alex. Does Alex keep a power over it? (The bank's normal powers do not count). If yes: Taxed to Alex. At the end: Taxed to the trust and its beneficiaries.
fork
- May income go to Alex or Alex's wife? | Yes > __Taxed to Alex__
- Does Alex keep more than 5% of the trust? | Yes > Taxed to Alex
- Does Alex keep a power over it? ;; The bank's normal powers do not count | Yes > Taxed to Alex
- (end) Taxed to the trust and its beneficiaries
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00462">

Sam's revocable trust, whose trustee may accumulate income for his grandchildren, became irrevocable at his death on March 1, 2026. Its bonds paid \$6,000 of taxable interest in 2026 before Sam's death and \$30,000 from his death through December 31, none of it distributed. No election is made to treat the trust as part of Sam's estate. What is the trust's taxable income for 2026?

- \$29,400
  > This uses the \$600 exemption of an estate. Without a §645 election, the trust is taxed as a trust, and its exemption is \$300 or \$100.
- \$29,700
  > This uses the \$300 exemption of a simple trust. A trust whose trustee may accumulate income is a complex trust, with a \$100 exemption.
- [o] \$29,900
  > The trust is taxed only on the \$30,000 earned after Sam's death, less the \$100 exemption of a complex trust.
- \$35,900
  > This includes the \$6,000 of interest paid before Sam's death. Until then the trust was a grantor trust, so that interest belongs on Sam's final Form 1040.

Until Sam's death, the trust was a grantor trust, so the \$6,000 of interest paid before then is reported on Sam's final individual return. At his death the trust became irrevocable and a separate taxpayer. Because the trustee may accumulate income, it is a complex trust with a \$100 exemption, and without a §645 election it cannot use an estate's \$600 exemption. It distributed nothing, so its taxable income is \$30,000 - \$100 = \$29,900.

```drawing
id: FIG-TCP-00630
# Sam's return ends, and the trust's begins, on March 1
text: A timeline. March 1: Sam dies. December 31. A period: Sam: $6,000. A period: The trust: $30,000. Less its $100 exemption, the trust's taxable income is $29,900.
timeline 0..12 pad=60
- 2 w=420 __March 1__ ;; Sam dies
- 12 w=420 December 31
- span gray 0..2 Sam: $6,000
- span green 2..12 The trust: $30,000
small Less its $100 exemption, the trust's taxable income is $29,900.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00463">

The Polar Family Trust, a complex trust with 2026 DNI of \$40,000, all taxable interest, distributes \$20,000 to Pat in 2026 and another \$15,000 on February 10, 2027. The trustee extends the 2026 Form 1041 and makes the 65-day election on it. What is its extended due date, and for which year does Pat report the \$15,000, respectively?

- September 15, 2027; 2026
  > This uses the extended due date of a calendar-year partnership or S corporation return. A trust's return is due April 15, and its 5½-month extension runs to September 30.
- [o] September 30, 2027; 2026
  > The automatic 5½-month extension moves the April 15, 2027, due date to September 30, and the election treats the February payment as made on December 31, 2026.
- September 30, 2027; 2027
  > This taxes the payment in the year Pat receives it. The 65-day election treats it as made on the last day of 2026, so it carries out 2026 DNI.
- October 15, 2027; 2026
  > This uses the extended due date of an individual's Form 1040. A trust's automatic extension is 5½ months, to September 30.

A trust's Form 1041 is due on the 15th day of the 4th month after its year ends, April 15, 2027, for 2026, and the automatic 5½-month extension moves the due date to September 30, 2027. The \$15,000 paid on February 10 falls within the first 65 days of 2027, so the election treats it as paid on December 31, 2026. Distributions for 2026 are then \$35,000, less than the \$40,000 of DNI, so the payment carries out 2026 DNI, and Pat reports it as 2026 income along with the \$20,000 paid during the year.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00464">

The Kodiak Rental Trust owns an apartment building. Its instrument allocates capital gains to corpus, charges trustee fees half to income and half to corpus, and requires the trustee to set aside from income a reserve equal to each year's depreciation. For 2026 the trust has the following items:

| Item | Amount |
|---|---:|
| Rents | \$90,000 |
| Repairs, property taxes, and insurance | 30,000 |
| Depreciation | 15,000 |
| Taxable interest | 10,000 |
| Tax-exempt interest | 10,000 |
| Long-term capital gain | 25,000 |
| Trustee fees | 5,000 |

What is the trust's accounting income for 2026?

- \$52,500
  > This leaves out the tax-exempt interest. Accounting income is not taxable income, and tax-exempt interest is available to the income beneficiaries like any other interest.
- \$60,000
  > This charges all of the trustee fees to income. The instrument charges only half of them, \$2,500, to income.
- [o] \$62,500
  > Rents less operating expenses and the required reserve, plus both kinds of interest, less half of the fees: \$90,000 - \$30,000 - \$15,000 + \$20,000 - \$2,500.
- \$77,500
  > This ignores the depreciation reserve. The instrument requires the trustee to set aside \$15,000 of income for depreciation, so it is not available to the income beneficiaries.

Accounting income is what the trust instrument, or state law where it is silent, makes available to the income beneficiaries. The rents count net of the operating expenses, and all of the interest counts, taxable and tax-exempt. The instrument requires a \$15,000 depreciation reserve out of income and charges half of the \$5,000 of fees to income, while the \$25,000 capital gain and the other half of the fees belong to corpus. Accounting income is \$90,000 - \$30,000 - \$15,000 + \$10,000 + \$10,000 - \$2,500 = \$62,500.

```drawing
id: FIG-TCP-00632
# What the trust's income is after its share of the charges
text: A running total: Rents, $90,000; operating expenses, minus $30,000; depreciation reserve, minus $15,000; interest of both kinds, plus $20,000; half of the fees, minus $2,500; accounting income, $62,500. The gain and the other half of the fees belong to corpus.
bridge h=360 $
- (start) Rents | 90000
- Operating // expenses | -30000
- Depreciation // reserve | -15000
- Interest of // both kinds | +20000
- Half of // the fees | -2500
- (total) Accounting // income | 62500
small The gain and the other half of the fees belong to corpus.
[phone]
table | Amount
- Rents | $90,000
- Operating expenses | (30,000)
- Depreciation reserve | (15,000)
- Interest of both kinds | 20,000
- Half of the fees | (2,500)
- (total) Accounting income | $62,500
small The gain and the other half of the fees belong to corpus.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00465">

The Bear Discretionary Trust is a complex trust whose trustee may accumulate income. For 2026 it has the following items:

| Item | Amount |
|---|---:|
| Qualified dividends | \$40,000 |
| Taxable interest | 20,000 |
| Tax-exempt interest | 20,000 |
| Long-term capital gain, allocated to corpus | 30,000 |
| Trustee fees | 8,000 |

Of the trustee fees, \$2,000 is allocable to the tax-exempt interest. The trustee distributes \$50,000 to Sam. What is the trust's taxable income for 2026?

- \$29,900
  > This deducts all \$54,000 of the taxable income in DNI, as if the trust had distributed all of its DNI. The deduction starts from the \$50,000 actually distributed.
- \$33,900
  > This deducts the whole \$50,000 distribution. The part of it that carries out tax-exempt interest, \$12,500, is not deductible.
- \$46,200
  > This uses the \$300 exemption of a simple trust. A trust whose trustee may accumulate income is complex, with a \$100 exemption.
- [o] \$46,400
  > The distribution deduction is \$50,000 less the \$12,500 of tax-exempt interest it carries out, or \$37,500, and \$83,900 - \$37,500 = \$46,400.

Taxable income before the distribution deduction is \$40,000 + \$20,000 + \$30,000 - \$6,000 of deductible fees - \$100 = \$83,900. DNI adds back the \$100 exemption and the \$18,000 of tax-exempt interest net of its fees and removes the \$30,000 gain allocated to corpus: \$83,900 + \$100 + \$18,000 - \$30,000 = \$72,000. The \$50,000 distribution is less than DNI and carries out \$50,000 / \$72,000 of each class, including \$12,500 of the net tax-exempt interest, so the deduction is \$50,000 - \$12,500 = \$37,500. Taxable income is \$83,900 - \$37,500 = \$46,400: the \$30,000 gain plus the \$16,500 of dividends and interest the trust kept, less the \$100 exemption.

```drawing
id: FIG-TCP-00633
# The trust is taxed on the gain and on what it keeps
text: Bars to compare. The trust's DNI: $72,000: $50,000 (to Sam), $16,500 (kept: taxable) and $5,500 (exempt). Taxed to the trust: $30,000 (capital gain) and $16,500 (kept: taxable). Less the $100 exemption, that is $46,400.
stack max=72000 The trust's DNI: $72,000
- gray 50000 $50,000 ;; To Sam
- green 16500 $16,500 ;; Kept: taxable
- (hatch) 5500 $5,500 ;; Exempt
stack max=72000 Taxed to the trust
- dark 30000 $30,000 ;; Capital gain
- green 16500 $16,500 ;; Kept: taxable
small Less the $100 exemption, that is $46,400.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00466">

The Honey Family Trust must pay Dana \$40,000 of income each year, and its trustee may also distribute corpus to Sam. Because its trustee fees are charged to corpus, its DNI for 2026 is \$36,000, less than its \$40,000 of accounting income: \$27,000 of qualified dividends and \$9,000 of tax-exempt interest, each net of allocable expenses. The trust pays Dana \$40,000 and makes a \$20,000 discretionary distribution to Sam. What amount of qualified dividends does Sam report for 2026?

- [o] \$0
  > Dana's required \$40,000 is a first-tier distribution and carries out all \$36,000 of DNI, so none is left for Sam's second-tier distribution.
- \$9,000
  > This shares DNI pro rata between the two distributions, giving Sam a third of it, \$12,000, three-quarters of it dividends. Income required to be distributed carries out DNI first.
- \$12,000
  > This shares DNI pro rata between the distributions and treats Sam's whole share as dividends. Required income carries out DNI first, and here it takes all of it.
- \$20,000
  > This taxes Sam's whole distribution as dividends. A beneficiary reports no more than the DNI assigned to him, and none is assigned to Sam.

When distributions exceed DNI, DNI goes first to income required to be distributed currently. Dana's required \$40,000 exceeds the \$36,000 of DNI, so it carries out all of it: she reports \$27,000 of qualified dividends and excludes \$9,000 of tax-exempt interest, and the other \$4,000 she receives is tax-free. No DNI is left for the second tier, so Sam's \$20,000 is a tax-free distribution of corpus, and he reports no dividends.

```drawing
id: FIG-TCP-00634
# Dana's required payment uses up all of the DNI
text: Bars to compare. Dana's required payment: $40,000: $36,000 (all of the DNI) and $4,000 (tax-free). Sam's payment: $20,000: $20,000 (tax-free: no DNI is left).
stack max=40000 Dana's required payment: $40,000
- green 36000 $36,000 ;; All of the DNI
- (hatch) 4000 $4,000 ;; Tax-free
stack max=40000 Sam's payment: $20,000
- (hatch) 20000 $20,000 ;; Tax-free: no DNI is left
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00467">

The Cub Charitable Trust, a complex trust, has \$60,000 of taxable interest, \$20,000 of qualified dividends, a \$15,000 long-term capital gain allocated to corpus, and \$5,000 of deductible trustee fees for 2026, and no tax-exempt income. As its instrument permits, the trustee pays \$10,000 of the year's income to Polar University, a Section 501(c)(3) organization. What is the trust's distributable net income for 2026?

- \$64,900
  > This removes the capital gain from taxable income before the distribution deduction but does not add back the \$100 exemption.
- [o] \$65,000
  > Interest and dividends of \$80,000, less \$5,000 of fees and the \$10,000 charitable deduction, give DNI of \$65,000; the corpus gain stays out.
- \$75,000
  > This ignores the charitable deduction. A contribution paid from gross income is deducted before DNI is figured, so it reduces DNI.
- \$80,000
  > This leaves the capital gain in DNI. A gain allocated to corpus and not distributed is excluded from DNI and taxed to the trust.

Taxable income before the distribution deduction is \$60,000 + \$20,000 + \$15,000 - \$5,000 - \$10,000 - \$100 = \$79,900. DNI adds back the \$100 exemption and removes the \$15,000 gain allocated to corpus: \$79,900 + \$100 - \$15,000 = \$65,000. The charitable deduction reduces DNI, and the payment to Polar University carries out none of it, because a charity is not a beneficiary for this purpose.

</MultipleChoice>
