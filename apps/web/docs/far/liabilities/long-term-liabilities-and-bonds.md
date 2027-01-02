---
uid: far-long-term-liabilities-and-bonds
description: "Notes and bonds payable: present value, discounts and premiums, effective interest, covenants, and restructuring. Free FAR chapter with practice questions."
---

# Long-Term Liabilities and Bonds Payable

<Picture name="bond" />

A **long-term liability** is an obligation the entity does not expect to settle within one year or the operating cycle, whichever is longer. Notes and bonds payable (governed under **ASC 470**) are the main examples, and they are where FAR tests long-term debt most heavily: you will price a bond, build an amortization schedule, compute interest expense with discounts, premiums, and issue costs, check whether a borrower has met its debt covenants, and account for debt that is changed, restructured, or retired early. Everything rests on one idea, present value, so the chapter starts there and then moves from notes, to bonds, to what happens when the terms of debt change.

## Time Value of Money Review {/* #time-value-of-money-review */}

A dollar received today is worth more than a dollar received in the future, because today's dollar can earn a return. Debt is therefore recorded at the **present value (PV)** of the payments it requires, discounted at the market rate of interest on the date the debt is issued.

<RealExample logos="powerball" title="One lottery prize, two amounts">

A lottery prize shows the difference between a total and a present value. On December 24, 2025, a ticket sold in Arkansas won a Powerball jackpot [advertised at \$1.817 billion](https://www.powerball.com/1.817-billion-powerball-jackpot-won-in-arkansas). That figure is the sum of 30 payments, one right away and then one a year for 29 years, each 5% larger than the one before. The winner could take \$834.9 million at once instead, which is less than half. Both amounts are before taxes, and both are the same prize: one adds up the future payments, and the other is about what they are worth in one sum today. A borrower's liability is an amount of the second kind, never the first.

</RealExample>

Two formulas cover almost every case:

$$
\text{Present Value of a Single Sum} = \frac{FV}{(1 + r)^n}
$$

$$
\text{Present Value of an Ordinary Annuity} = PMT \times \frac{1 - (1 + r)^{-n}}{r}
$$

Here $FV$ is the future value, $PMT$ is the periodic payment, $r$ is the interest rate per period, and $n$ is the number of periods. A bond combines the two: its price is the PV of the face value (a single sum) plus the PV of the interest payments (an annuity).

On the exam, a problem usually gives you the **present value factors** instead, so that you multiply rather than work out the formula. The factor for a single sum is what \$1 due in $n$ periods is worth today. The factor for an annuity is what \$1 a period, for $n$ periods, is worth today, so it is the sum of the single-sum factors. At 10%:

| Periods | Present value of \$1 | Present value of an ordinary annuity of \$1 |
|---|---:|---:|
| 1 | 0.909091 | 0.909091 |
| 2 | 0.826446 | 1.735537 |
| 3 | 0.751315 | 2.486852 |

Multiply the annuity factor by **one** payment, not by the total of the payments. Three payments of \$100,000 are worth \$100,000 × 2.486852 = \$248,685. A candidate who multiplies the \$300,000 total by the same factor gets \$746,056, three times too much. The annuity factor works only for equal payments that are equally far apart. When the payments differ, discount each one on its own with the single-sum factors, and add up the results.

An **ordinary annuity** has payments at the **end** of each period (such as bond interest payments), while an **annuity due** has payments at the **beginning** of each period (such as many lease payments). Because every payment in an annuity due arrives one period earlier, its present value is one period of interest larger:

$$
\text{PV of Annuity Due} = \text{PV of Ordinary Annuity} \times (1 + r)
$$

In the 10%, three-year example below, if the three \$100,000 payments arrived at the start of each year rather than the end, their present value would be \$248,685 × 1.10 = \$273,554.

**Semiannual and other compounding periods.** Always match both $r$ and $n$ to the payment frequency. For **semiannual** payments, **halve the annual interest rate** ($r = \text{annual rate} \div 2$) and **double the number of periods** ($n = \text{years} \times 2$): an 8% annual rate over 5 years becomes 4% per half-year for 10 periods. Quarterly payments divide the annual rate by 4 and multiply the number of years by 4.

<Picture name="first-payment" />

Each payment is divided by $1 + r$ once for every period it is away, so the later it comes, the less it is worth today. At 10%, \$100,000 due in one year is worth \$90,909 today, \$100,000 due in two years is worth \$82,645, and \$100,000 due in three years is worth \$75,131. A company that promises all three payments records a liability for their total, \$248,685, not for \$300,000:

```drawing
id: FIG-FAR-00169
# Each payment is brought back to today
text: A line from today to Year 3, with a payment of $100,000 at the end of each year. At 10%, the first is divided by 1.10 once and is worth $90,909 today, the second twice and is worth $82,645, and the third three times and is worth $75,131. The total is $248,685.
slide: far/8.1/back
svg h=590
<path d="M190 330H1500" stroke="var(--text)" stroke-width="4" />
<path d="M190 317V343M600 317V343M1010 317V343M1420 317V343" stroke="var(--text)" stroke-width="4" />
<text x="190" y="392" text-anchor="middle" font-weight="500">Today</text><text x="600" y="392" text-anchor="middle" font-weight="500">Year 1</text><text x="1010" y="392" text-anchor="middle" font-weight="500">Year 2</text><text x="1420" y="392" text-anchor="middle" font-weight="500">Year 3</text>
<text x="600" y="296" text-anchor="middle">$100,000</text><text x="1010" y="296" text-anchor="middle">$100,000</text><text x="1420" y="296" text-anchor="middle">$100,000</text>
<path d="M600 242C600 130 240 130 240 288" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M226 270L240 292L254 270" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text x="600" y="452" text-anchor="middle">÷ 1.10 once</text>
<path d="M1010 242C1010 75 190 75 190 288" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M176 270L190 292L204 270" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text x="1010" y="452" text-anchor="middle">÷ 1.10 twice</text>
<path d="M1420 242C1420 -20 140 -20 140 288" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" /><path d="M126 270L140 292L154 270" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><text x="1420" y="452" text-anchor="middle">÷ 1.10 three times</text>
<text x="600" y="512" text-anchor="middle" font-weight="500">$90,909</text><text x="1010" y="512" text-anchor="middle" font-weight="500">$82,645</text><text x="1420" y="512" text-anchor="middle" font-weight="500">$75,131</text>
<text x="190" y="512" text-anchor="middle">Worth today:</text>
[phone]
columns h=340 $
- Year 1 | 90909
- Year 2 | 82645
- Year 3 | 75131
small What each year's $100,000 is worth today, at 10%
```

To see that \$248,685 is the right amount, put it in an account that earns 10% and make the three payments out of it. The account reaches zero with the last payment:

| Year | Beginning Balance | Interest Earned (10%) | Paid Out | Ending Balance |
|---|--:|--:|--:|--:|
| 1 | \$248,685 | \$24,869 | \$100,000 | \$173,554 |
| 2 | 173,554 | 17,355 | 100,000 | 90,909 |
| 3 | 90,909 | 9,091 | 100,000 | 0 |

At 10%, then, \$248,685 today and \$100,000 a year for three years are worth the same. The borrower's books follow the same table from the other side: the liability starts at \$248,685, and the other \$51,315 of the payments is interest expense, \$24,869 in Year 1, \$17,355 in Year 2, and \$9,091 in Year 3.

<RealExample logos="los-angeles-dodgers" title="$700 million, most of it ten years later">

The longer the wait, the less a payment is worth. In December 2023, the baseball player Shohei Ohtani signed with the Los Angeles Dodgers for \$700 million over 10 seasons. He is paid \$2 million a year from 2024 to 2033, and the other \$680 million comes later, at \$68 million a year from 2034 to 2043, [with no interest](https://www.tsn.ca/mlb/dodgers-shohei-ohtani-got-creative-with-700-million-deal-but-both-sides-still-have-some-risk-1.2049703). Major League Baseball, which needed a value for its payroll tax, put the contract at [a "present-day value of roughly \$460 million"](https://www.mlb.com/news/shohei-ohtani-dodgers-deal-deferrals-explained). That is the league's figure for its own rules, not an amount from anyone's financial statements, but the idea is the one in this section.

</RealExample>

**The stated rate and the market rate.** Debt can have two rates, and each has one job. The **stated rate** is written in the contract and sets the cash interest. The **market rate** is what lenders charge today for similar debt, and it is the one that discounts the payments. A three-year, \$100,000 note with a stated rate of 8%, paid once a year, always pays \$8,000 of interest a year and \$100,000 at the end, but what those payments are worth depends on the market rate:

| Market rate | PV of the \$100,000 | PV of the \$8,000 a year | Worth today |
|---|--:|--:|--:|
| 6% | \$83,962 | \$21,384 | \$105,346 |
| 8% | \$79,383 | \$20,617 | \$100,000 |
| 10% | \$75,131 | \$19,895 | \$95,026 |

When the two rates are equal, the note is worth its face amount. When the market rate is higher than the stated rate, it is worth less, and when the market rate is lower, it is worth more. The rest of this chapter uses that one fact again and again.

---

## Notes Payable at Present Value {/* #notes-payable-at-present-value */}

Long-term notes payable are recorded at the **present value** of their future cash flows, discounted at the market rate at issuance. When the note's stated rate equals the market rate, the PV equals the face amount.

Bear Co. issues a 3-year, \$100,000 note at 8% annual interest when the market rate is also 8%:

$$
\text{PV} = \$100{,}000 \times \frac{1}{(1.08)^3} + \$8{,}000 \times \frac{1 - (1.08)^{-3}}{0.08} = \$100{,}000
$$

```journal
Dr. Cash[a]                   100,000
    Cr. Notes payable[l]              100,000
```

### Noninterest-Bearing Notes {/* #noninterest-bearing-notes */}

A **noninterest-bearing note** has no stated interest rate, but no lender actually lends for free. The interest is built into the face amount, so a market rate must be **imputed** to find the note's present value. The difference between face value and PV is recorded as a **discount** and amortized to interest expense over the note's life.

Polar Co. issues a 2-year, \$50,000 noninterest-bearing note for cash when the market rate is 10%:

$$
\text{PV} = \frac{\$50{,}000}{(1.10)^2} = \$41{,}322
$$

```journal
Dr. Cash[a]                    41,322
Dr. Discount on notes payable[cl]   8,678
    Cr. Notes payable[l]               50,000
```

Year 1 interest expense is \$41,322 × 10% = \$4,132:

```journal
Dr. Interest expense[x]         4,132
    Cr. Discount on notes payable[cl]   4,132
```

Year 2's expense is the rest of the discount, \$4,546, which is about 10% of the \$45,454 that Polar then owes. No cash leaves in either year. The interest builds up in the debt instead, and the debt reaches the \$50,000 face amount on the day it is due:

```drawing
id: FIG-FAR-00170
# The interest builds up inside the debt
text: What Polar owes, net of the discount. It starts at $41,322, grows by $4,132 of interest in Year 1 and by $4,546 in Year 2, and is $50,000 when the note is due.
slide: far/8.2/grow
bridge h=360 $
- (start) On day one | 41322
- (green) Year 1's interest | +4132
- (green) Year 2's interest | +4546
- (total) When it is due | 50000
```

On the balance sheet, the discount is a contra-liability, deducted from the note. On the statement of cash flows, the interest expense that used no cash is added back to net income under the indirect method, and a note given directly for an asset is a noncash investing and financing activity, which is disclosed and not shown as a cash flow.

<RealExample logos="t-mobile" title="Interest in a phone plan that states none">

Lenders take the interest out of such a note too. T-Mobile lets customers pay for a phone in monthly installments, and [its annual report](https://www.sec.gov/Archives/edgar/data/1283699/000128369926000010/R11.htm) says that "there is no stated rate of interest on the receivables". When a plan is longer than 12 months, T-Mobile still imputes interest and records the receivable at its present value. At the end of 2025, customers owed it [about \$8.63 billion on these plans](https://www.sec.gov/Archives/edgar/data/1283699/000128369926000010/R14.htm), and it had taken off \$0.57 billion of interest that it had not earned yet, which left \$8.06 billion before the allowance for credit losses. T-Mobile is the lender here. A borrower with a note like this has the mirror image: a payable, less a discount.

</RealExample>

<Picture name="truck-deal" />

A note given in exchange for property, goods, or services follows the same idea. When the note bears no interest, or a rate that is unreasonably low, the note and the asset are recorded at the **fair value of the property, goods, or services** or at the **market value of the note**, whichever is more clearly determinable. A cash price for the asset is usually the clearer measure. Only when neither amount can be determined does the buyer impute an interest rate, one close to what an independent lender would charge it, and record the present value of the note. Grizzly Inc. gives a 2-year, \$60,000 noninterest-bearing note for a truck with a cash price of \$50,000. The truck and the note are recorded at \$50,000, and the \$10,000 discount is amortized to interest expense over the two years using the effective interest method:

```journal
Dr. Truck[a] 50,000
Dr. Discount on notes payable[cl] 10,000
    Cr. Notes payable[l] 60,000
```

A seller's **list price** is not a cash price. It is what the seller asks, and buyers may pay less, so it does not measure the asset or the note.

**A rate that is far too low.** A note that pays some interest, but much less than a lender would charge, gets the same treatment as a note that pays none. Polar Co. buys machines with a 3-year, \$100,000 note that pays 3% each December 31. An independent lender would charge Polar 10%, and neither the machines nor the note has a known fair value. Both parts of the note are discounted at 10%:

- **The face amount:** \$100,000 × 0.751315 = \$75,131
- **The interest:** \$100,000 × 3% = \$3,000 a year, and \$3,000 × 2.486852 = \$7,461
- **The machines and the net debt:** \$75,131 + \$7,461 = **\$82,592**, with a discount of \$17,408

After that, each rate has its own job. The imputed 10% gives the expense, \$82,592 × 10% = \$8,259, and the stated 3% gives the cash, \$3,000. The difference comes out of the discount:

```journal
Dec 31, Year 1
Dr. Interest expense[x] 8,259
    Cr. Discount on notes payable[cl] 5,259
    Cr. Cash[a] 3,000
```

<MultipleChoice id="MCQ-FAR-00418">

On January 1, Year 1, Bear Co. bought a machine by giving the seller a \$150,000 noninterest-bearing note due December 31, Year 3. The machine's cash price was \$118,000, and the seller's list price was \$125,000. Bear's incremental borrowing rate is 9%, and the present value of \$1 at 9% for three periods is 0.772183. At what amount should Bear record the machine?

- \$115,827
  > This imputes the 9% rate (\$150,000 × 0.772183). A rate is imputed only when neither the fair value of the property nor the market value of the note can be determined, and here the machine's cash price is known.
- [o] \$118,000
  > The machine's cash price is its fair value, the more clearly determinable amount, so the machine and the note are both recorded at \$118,000.
- \$125,000
  > This uses the list price. A list price is an asking price, not necessarily what buyers pay; the \$118,000 cash price is the machine's fair value.
- \$150,000
  > This records the machine at the note's face amount. The face includes interest for three years, which is separated as a discount and charged to interest expense over the note's life.

A noninterest-bearing note exchanged for property is recorded at the fair value of the property or the market value of the note, whichever is more clearly determinable. The cash price gives the machine's fair value, so Bear records the machine and the note at \$118,000. The other \$32,000 of the face amount is interest: Bear records it as a discount and amortizes it by the effective interest method over the three years, at the rate implicit in the exchange (about 8.3%).

```journal
Jan 1, Year 1
Dr. Machine[a] 118,000
Dr. Discount on notes payable[cl] 32,000
    Cr. Notes payable[l] 150,000
```

</MultipleChoice>

### Installment Notes {/* #installment-notes */}

Many notes are repaid in equal installments, like a car loan or a mortgage, rather than in one payment at maturity. Each installment is part interest and part principal. The interest part is the note's carrying amount at the start of the period times the market rate at issuance, and the rest of the payment reduces the principal. Because the balance falls with every payment, the interest part of each installment shrinks and the principal part grows.

<Picture name="payment-parts" />

The same split decides classification. At each balance sheet date, the principal to be repaid within the next year is a current liability, and the rest of the note is noncurrent. The current portion is the principal part of the next installment, not the whole installment: the interest in it has not been incurred yet, so it is not yet a liability.

The size of the equal payment comes from the present value of an annuity, turned around. The loan is the payment times the annuity factor, so the payment is the **loan divided by the factor**.

On January 1, Year 1, Panda Industries borrows \$331,000 at 10% and agrees to repay it in three equal installments, due each December 31. Each one is \$331,000 ÷ 2.486852 = \$133,100:

| Year | Beginning Balance | Payment | Interest (10%) | Principal | Ending Balance |
|---|--:|--:|--:|--:|--:|
| 1 | \$331,000 | \$133,100 | \$33,100 | \$100,000 | \$231,000 |
| 2 | 231,000 | 133,100 | 23,100 | 110,000 | 121,000 |
| 3 | 121,000 | 133,100 | 12,100 | 121,000 | 0 |

```journal
Dec 31, Year 1
Dr. Interest expense[x] 33,100
Dr. Notes payable[l] 100,000
    Cr. Cash[a] 133,100
```

At December 31, Year 1, Panda reports the \$231,000 balance in two parts: \$110,000, the principal in the Year 2 installment, as a current liability, and \$121,000 as a noncurrent liability.

```drawing
id: FIG-FAR-00171
# Three equal payments of $133,100, and what is in each
text: Of the $133,100 payment in Year 1, $33,100 is interest and $100,000 is principal. Year 2 has $23,100 of interest and $110,000 of principal, which is the current liability at the end of Year 1. Year 3 has $12,100 of interest and $121,000 of principal, which is noncurrent at the end of Year 1.
slide: far/8.2/equal/3
stack max=133100 Year 1
- green 33100 $33,100 ;; Interest
- gray 100000 $100,000 ;; Principal
stack max=133100 Year 2
- green 23100 $23,100 ;; Interest
- gray 110000 $110,000 ;; Principal: __current__ at the end of Year 1
stack max=133100 Year 3
- green 12100 $12,100 ;; Interest
- gray 121000 $121,000 ;; Principal: __noncurrent__ at the end of Year 1
```

Three other amounts look right and are not. The whole next installment, \$133,100, counts \$23,100 of interest for Year 2, a year that has not started. The \$100,000 of principal in the Year 1 installment has been paid already. And an equal share of the balance, \$231,000 ÷ 2 = \$115,500, overlooks that the principal parts are never equal: each one is larger than the one before.

**Monthly payments.** Car loans and mortgages are usually paid every month, and the same two rules apply. The current portion is the principal in the **next 12 payments**, added up from the payment schedule. If the last payment came before the balance sheet date, the interest since then is owed already, so it is accrued as interest payable, a current liability of its own.

Market rates may move after the note is signed. The schedule does not: the note keeps the rate that was fixed at issuance, unless the company chose the fair value option or the note has a variable rate.

<MultipleChoice id="MCQ-FAR-00419">

On January 1, Year 1, Kodiak Corp. borrowed \$405,800 from its bank at 8% to buy equipment with a 10-year useful life. Kodiak repays the loan in three equal installments of \$157,464, due each December 31 from Year 1 through Year 3. What amount should Kodiak report as interest expense on the loan for Year 2?

- \$19,867
  > This reduces the balance by the whole first installment, as if none of it were interest. Of the \$157,464 paid in Year 1, \$32,464 was interest, so the principal fell by only \$125,000.
- \$22,197
  > This spreads the \$66,592 of total interest (\$472,392 of payments less the \$405,800 borrowed) evenly over the three years. Interest is the rate times the balance outstanding, which falls every year.
- [o] \$22,464
  > The first installment repaid \$125,000 of principal, leaving a balance of \$280,800 for Year 2, and \$280,800 × 8% = \$22,464.
- \$32,464
  > This is Year 1 interest, on the full \$405,800. By Year 2, the first installment has repaid \$125,000 of principal, so interest is charged on a smaller balance.

Each installment pays the interest on the balance outstanding during the year, and the rest repays principal. Year 1 interest is \$405,800 × 8% = \$32,464, so the first installment repays \$157,464 - \$32,464 = \$125,000 of principal and leaves \$280,800. Year 2 interest is \$280,800 × 8% = \$22,464:

```journal
Dec 31, Year 2
Dr. Interest expense[x] 22,464
Dr. Notes payable[l] 135,000
    Cr. Cash[a] 157,464
```

The equipment's useful life affects its depreciation, not the interest on the loan.

```drawing
id: FIG-FAR-00468
# The same payment, but less of it is interest each year
text: A table. Owed on January 1, Year 1: $405,800; Year 2: $280,800. Installment, Year 1: 157,464; Year 2: 157,464. Interest, at 8%, Year 1: 32,464; Year 2: 22,464. Principal repaid, Year 1: 125,000; Year 2: 135,000. Owed on December 31, Year 1: $280,800; Year 2: $145,800.
table | Year 1 | Year 2
- Owed on January 1 | $405,800 | $280,800
- Installment | 157,464 | 157,464
- Interest, at 8% | 32,464 | __22,464__
- Principal repaid | 125,000 | 135,000
- (total) Owed on December 31 | $280,800 | $145,800
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00420">

On January 1, Year 1, Grizzly Inc. signed a \$464,100, 10% note payable, due in four equal installments of \$146,410 each December 31 from Year 1 through Year 4. Grizzly made the Year 1 payment on time. What amount of the note should Grizzly report as a current liability in its December 31, Year 1, balance sheet, when the market rate for similar loans is 8%?

- [o] \$110,000
  > Year 2 interest will be \$36,410 (10% of the \$364,100 balance), so the Year 2 installment repays \$110,000 of principal, the amount due within the next year.
- \$121,367
  > This divides the \$364,100 balance evenly over the three remaining installments. The installments are equal, but the principal in each one grows as the balance falls.
- \$146,410
  > This is the whole Year 2 installment. Its \$36,410 of interest has not been incurred at December 31, Year 1, so only the principal part is a liability now.
- \$254,100
  > This is the balance that will remain after the Year 2 installment, which is the noncurrent portion. The current portion is the principal due within the next year.

Year 1 interest was \$464,100 × 10% = \$46,410, so the first installment repaid \$100,000 of principal and left \$364,100. In Year 2, interest will be \$364,100 × 10% = \$36,410, so the installment will repay \$146,410 - \$36,410 = \$110,000 of principal. Grizzly reports \$110,000 as a current liability and the other \$254,100 as noncurrent. The fall in market rates changes nothing: the note is carried at amortized cost, using the rate at issuance.

```drawing
id: FIG-FAR-00469
# Only the principal due in Year 2 is current
text: A bar. The $464,100 note, by when its principal is paid: $100,000 (paid in Year 1), $110,000 (Year 2: current) and $254,100 (later: noncurrent).
stack max=464100 The $464,100 note, by when its principal is paid
- (hatch) 100000 $100,000 ;; Paid in Year 1
- green 110000 $110,000 ;; Year 2: __current__
- gray 254100 $254,100 ;; Later: noncurrent
```

</MultipleChoice>

---

## Bonds Payable {/* #bonds-payable */}

A **bond** is a formal debt instrument in which the issuer promises to pay the holder the **face (par) value** at maturity, typically \$1,000 per bond, plus periodic **interest payments** (coupons) at the **stated (coupon) rate**. Bonds come in several forms:

| Type            | Description                                   |
| --------------- | --------------------------------------------- |
| **Debenture**   | Unsecured; backed only by issuer's credit     |
| **Secured**     | Backed by specific collateral                 |
| **Convertible** | Can be converted into common stock            |
| **Callable**    | Issuer can retire early at a call price       |
| **Zero-coupon** | No periodic interest; issued at deep discount |
| **Serial**      | Principal matures in installments over several dates rather than all at once |

The stated rate fixes the cash interest. The **effective (market or yield) rate** is the return investors demand, and it sets the price. When the two differ, the bond sells at whatever price makes its yield equal the market rate:

| Coupon vs. Market | Issued At | Carrying Value |
|---|---|---|
| Coupon = Market | **Par** | Face value |
| Coupon > Market | **Premium** | Above face value |
| Coupon < Market | **Discount** | Below face value |

<MultipleChoice id="MCQ-FAR-00421">

On January 1, Year 1, Polar Co. issued \$500,000 of 10-year bonds with a stated interest rate of 9%, payable each December 31. On that date, the market rate for bonds of similar risk and maturity was 8%. Did Polar issue the bonds at a premium or at a discount, and what amount of interest will it pay in cash each December 31, respectively?

- Discount; \$40,000
  > This swaps the roles of the two rates, as if the coupon were 8% and investors demanded 9%. The stated rate fixes the cash interest, and the market rate sets the price.
- Discount; \$45,000
  > The cash interest is right, but the direction is backward. A bond that pays more than the market rate is worth more than its face value, so it sells at a premium.
- Premium; \$40,000
  > The bonds do sell at a premium, but the cash interest comes from the stated rate, not the market rate: \$500,000 × 9% = \$45,000.
- [o] Premium; \$45,000
  > The 9% coupon is above the 8% market rate, so investors pay more than face value, and Polar pays the stated 9% on the face amount each year.

The stated rate and the face amount fix the cash Polar pays: \$500,000 × 9% = \$45,000 each December 31, whatever the bonds sold for. The market rate sets the price. Investors who can earn only 8% on similar bonds will pay more than \$500,000 for bonds that pay 9%, so the bonds sell at a premium, and their carrying value starts above face value.

```drawing
id: FIG-FAR-00470
# Bonds that pay more than the market sell for more
text: Bars to compare. Polar's bonds pay 9% of $500,000 a year: $45,000. Similar bonds pay 8%: $40,000 and Why buyers pay a premium.
stack max=45000 Polar's bonds pay 9% of $500,000 a year
- green 45000 $45,000
stack max=45000 Similar bonds pay 8%
- gray 40000 $40,000
- (hatch) 5000 Why buyers pay a premium
```

</MultipleChoice>

### Bond Pricing {/* #bond-pricing */}

<Picture name="many-lenders" />

A bond's issue price is the PV of its face value plus the PV of its interest payments, both discounted at the **market rate**.

Grizzly Inc. issues \$500,000 of 5-year, 8% bonds with semiannual interest payments when the market rate is 10%.

- Semiannual coupon: \$500,000 × 8% ÷ 2 = \$20,000
- Periods: 5 × 2 = 10
- Market rate per period: 10% ÷ 2 = 5%

$$
\text{PV of face} = \frac{\$500{,}000}{(1.05)^{10}} = \$306{,}956.63
$$

$$
\text{PV of interest payments} = \$20{,}000 \times \frac{1 - (1.05)^{-10}}{0.05} = \$154{,}434.70
$$

$$
\text{Issue price} = \$306{,}956.63 + \$154{,}434.70 = \$461{,}391.33 \approx \$461{,}391
$$

The coupon rate is below the market rate, so the bonds are issued at a **discount** of \$38,609 (\$500,000 - \$461,391).

```journal
Dr. Cash[a]                   461,391
Dr. Discount on bonds payable[cl]  38,609
    Cr. Bonds payable[l]              500,000
```

The discount is not a loss. It is interest that Grizzly pays at maturity instead of along the way. Over the five years, Grizzly pays \$200,000 of coupons and \$500,000 of face value, \$700,000 in all, and it received \$461,391. The other \$238,609 is the interest on the bonds: the \$200,000 of coupons plus the \$38,609 discount.

Two wrong prices look right. Discounting the payments at the 8% coupon rate always gives the face value, \$500,000, whatever the market rate is. And annual factors with one \$40,000 payment a year give \$462,092, which is close, but ignores that half of each year's interest comes six months sooner.

**A premium.** If the market rate were 6% instead, the same payments would be discounted at 3% a period and would be worth \$542,651. Investors pay more than face value because the bonds pay more than others do, and the extra \$42,651 is a premium:

```journal
Dr. Cash[a] 542,651
    Cr. Bonds payable[l] 500,000
    Cr. Premium on bonds payable[l] 42,651
```

**Serial bonds.** Unlike a term bond, whose entire face value matures on one date, a **serial bond** issue matures in installments over several dates. Its issue price is the **sum of the present values** of its separate maturities: each maturity tranche is priced like its own bond by discounting its principal and its periodic interest payments at the market rate (or the market yield applicable to each maturity).

<MultipleChoice id="MCQ-FAR-00422">

On January 1, Year 1, Panda Industries issued \$200,000 of five-year, 10% bonds that pay interest each June 30 and December 31. The market rate for similar bonds was 8%. Present value factors are:

| Factor | 4%, 10 periods | 8%, 5 periods |
|---|---:|---:|
| Present value of \$1 | 0.675564 | 0.680583 |
| Present value of an ordinary annuity of \$1 | 8.110896 | 3.992710 |
| Present value of an annuity due of \$1 | 8.435332 | 4.312127 |

What amount did Panda receive for the bonds?

- \$200,000
  > This treats the bonds as issued at par, which happens only when the coupon rate equals the market rate. Both the face amount and the coupons are discounted at the 8% market rate, and a 10% coupon makes the bonds worth more than face.
- \$215,971
  > This uses annual factors (8% for five periods) and a \$20,000 annual coupon: \$200,000 × 0.680583 + \$20,000 × 3.992710 = \$215,971. Interest is paid semiannually, so the bonds have 10 periods at 4%, with a \$10,000 coupon each period.
- [o] \$216,222
  > The face amount is worth \$135,113 (\$200,000 × 0.675564) and the ten \$10,000 coupons \$81,109 (\$10,000 × 8.110896), both discounted at 4% per half-year.
- \$219,466
  > This values the coupons with the annuity due factor, as if each were paid at the start of a period: \$135,113 + \$10,000 × 8.435332 = \$219,466. Bond interest is paid at the end of each period, so the ordinary annuity factor applies.

With semiannual payments, the 8% market rate becomes 4% per period over 10 periods, and each coupon is \$200,000 × 10% ÷ 2 = \$10,000. The issue price is the present value of the face amount plus the present value of the coupons: \$135,113 + \$81,109 = \$216,222. The 10% coupon is above the 8% market rate, so the bonds sell at a premium of \$16,222:

```journal
Jan 1, Year 1
Dr. Cash[a] 216,222
    Cr. Bonds payable[l] 200,000
    Cr. Premium on bonds payable[l] 16,222
```

```drawing
id: FIG-FAR-00471
# The price is the face amount and the coupons, at 4%
text: Bars to compare. Worth today: $216,222: $135,113 (the $200,000 face amount) and $81,109 (ten coupons of $10,000). Face amount: $200,000 and $16,222 (premium).
stack max=216222 Worth today: $216,222
- gray 135113 $135,113 ;; The $200,000 face amount
- dark 81109 $81,109 ;; Ten coupons of $10,000
stack max=216222 Face amount
- gray 200000 $200,000
- green 16222 $16,222 ;; Premium
```

</MultipleChoice>

### Carrying Value and Issue Costs {/* #carrying-value-and-issue-costs */}

The bonds' **carrying value** is face value minus any unamortized discount, or plus any unamortized premium. It moves toward face value as the discount or premium is amortized, and it equals face value at maturity.

Grizzly's bonds start at \$461,391. If the market rate had been 6% instead of 10%, the same bonds would have sold for \$542,651, at a premium. Either way, they end at the \$500,000 that Grizzly has to pay back:

```drawing
id: FIG-FAR-00172
# With a discount or a premium, it ends at face value
text: The carrying value of Grizzly's bonds over their ten half-years. With a discount, it rises from $461,391 to $500,000. With a premium, it falls from $542,651 to $500,000.
slide: far/8.3/premium/4
chart h=540 x=0..10 y=440..560:20 $ xt="0 Issued, 10 Maturity" right=190
- line dark 0,542.7 1,538.9 2,535.1 3,531.2 4,527.1 5,522.9 6,518.6 7,514.1 8,509.6 9,504.9 10,500 at=2.4,552 ;; With a premium
- line green 0,461.4 1,464.5 2,467.7 3,471.1 4,474.6 5,478.4 6,482.3 7,486.4 8,490.7 9,495.2 10,500 at=2.4,449 ;; With a discount
- ring 10,500
small Carrying value, in thousands of dollars
```

**When the market rate moves later.** The market rate is fixed for the accounting on the day of issue. If it rises afterward, the price of the bonds falls in the market, because their payments do not change. The issuer's books do not follow that price: unless the issuer chose the fair value option, the bonds stay at amortized cost, at the original market rate, and the notes to the financial statements disclose their fair value.

<RealExample logos="apple" title="$78 billion on the books, $64 billion in the market">

Apple sold many of its bonds when interest rates were very low, and market rates rose after that. At September 26, 2026, its balance sheet had [about \$78 billion of term debt](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/R68.htm), close to the amount that it has to pay back. The [fair value of its fixed-rate notes](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/R66.htm) was \$64.0 billion, which Apple gives in the notes to its statements. The difference is not a gain on its income statement: Apple still owes every payment.

</RealExample>

<Picture name="lawyer" />

**Debt issue costs** (legal, accounting, and underwriting fees) are presented as a **direct deduction** from the carrying amount of the debt, just like a discount, not as a deferred asset. They are amortized to interest expense over the life of the debt using the effective interest method, so they raise the effective rate of the borrowing. If Grizzly Inc. pays \$12,000 of fees to issue its bonds, it records:

```journal
Dr. Debt issue costs[cl]       12,000
    Cr. Cash[a]                        12,000
```

The bonds' net carrying amount is then \$449,391 (\$461,391 - \$12,000). The effective rate becomes the rate that discounts the bond payments to that amount, about 5.332% per half-year instead of 5%, so first-period interest expense is \$23,962 (\$449,391 × 5.332%) rather than the \$23,070 computed below, with \$3,962 of combined discount and issue-cost amortization raising the carrying amount to \$453,353. To keep the numbers simple, the rest of the Grizzly example ignores issue costs.

**Line-of-credit exception.** Upfront fees paid to establish a revolving line of credit often arise before any funds are drawn, leaving no debt balance to offset. Under U.S. GAAP, an entity may present debt issue costs for line-of-credit arrangements as an **asset** and amortize them ratably over the term of the arrangement, regardless of whether there are any outstanding borrowings.

<RealExample logos="apple" title="A bond discount, and the banks' fee">

Bond prices are quoted as a percentage of face value. On April 30, 2013, Apple sold \$3 billion of 30-year bonds [at 99.418% of face](https://www.sec.gov/Archives/edgar/data/320193/000119312513191849/d527270d424b2.htm), or about \$2,982.5 million, so the discount was about \$17.5 million. The banks that sold the bonds kept \$21 million more, which left Apple with about \$2,961.5 million. The banks' fee is called an "underwriting discount", but it is an issue cost, not part of the bond discount. Under current GAAP, both are deducted from the debt.

</RealExample>

<MultipleChoice id="MCQ-FAR-00423">

On January 1, Year 1, Kodiak Corp. issued \$400,000 of 10-year, 6% bonds that pay interest each June 30 and December 31, when the market rate for similar bonds was 8%. Kodiak paid \$8,000 of underwriting and legal fees to issue the bonds. Present value factors at 4% for 20 periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.456387 |
| Present value of an ordinary annuity of \$1 | 13.590326 |
| Present value of an annuity due of \$1 | 14.133939 |

What amount should Kodiak report as the carrying amount of the bonds immediately after issuance?

- [o] \$337,639
  > The bonds sell for \$345,639 (\$400,000 × 0.456387 + \$12,000 × 13.590326), and the \$8,000 of issue costs is deducted directly from that carrying amount.
- \$344,162
  > This values the coupons with the annuity due factor, as if each were paid at the start of a period, before deducting the issue costs: \$182,555 + \$169,607 (\$12,000 × 14.133939) - \$8,000 = \$344,162. Bond interest is paid at the end of each period, so the ordinary annuity factor applies.
- \$345,639
  > This is the issue price before issue costs. Debt issue costs are presented as a direct deduction from the carrying amount of the debt, like a discount, not as a separate asset.
- \$392,000
  > This treats the bonds as issued at par and deducts the issue costs (\$400,000 - \$8,000). The 6% coupon is below the 8% market rate, so the bonds sell at a discount: both the face amount and the coupons are discounted at the market rate.

The issue price is the present value of the face amount plus the present value of the 20 semiannual coupons of \$12,000 (\$400,000 × 6% ÷ 2), both at the market rate of 4% per half-year: \$182,555 + \$163,084 = \$345,639. Debt issue costs reduce the carrying amount, so the bonds start at \$345,639 - \$8,000 = \$337,639. The discount and the issue costs are both amortized to interest expense by the effective interest method, at a rate a little above 4% per half-year.

```journal
Jan 1, Year 1
Dr. Cash[a] 337,639
Dr. Discount on bonds payable[cl] 54,361
Dr. Debt issue costs[cl] 8,000
    Cr. Bonds payable[l] 400,000
```

```drawing
id: FIG-FAR-00472
# Issue costs come off the price, like more discount
text: A running total: Face amount, worth today, $182,555; 20 coupons, worth today, plus $163,084; issue costs, minus $8,000; carrying amount, $337,639.
bridge h=360 $
- (start) Face amount, // worth today | 182555
- 20 coupons, // worth today | +163084
- Issue costs | -8000
- (total) Carrying // amount | 337639
[phone]
table | Amount
- Face amount, worth today | $182,555
- 20 coupons, worth today | 163,084
- Issue costs | (8,000)
- (total) Carrying amount | $337,639
```

</MultipleChoice>

### Amortizing a Discount or Premium {/* #amortizing-a-discount-or-premium */}

GAAP requires the **effective interest method**. It applies a constant rate (the market rate at issuance) to the carrying value each period, so interest expense always reflects the true cost of the borrowing:

$$
\text{Interest Expense} = \text{Carrying Value} \times \text{Market Rate per Period}
$$

$$
\text{Amortization} = \text{Interest Expense} - \text{Cash Interest Paid}
$$

Each of the bond's two rates goes with an amount of its own. For Grizzly's first half-year:

```drawing
id: FIG-FAR-00173
# Two rates, and two jobs
text: The stated rate, 4% for a half-year, goes with the $500,000 face value and gives the $20,000 of cash interest. The market rate, 5% for a half-year, goes with the $461,391 carrying value and gives the $23,070 of interest expense.
slide: far/8.4/rates/2
buckets h=190
- ![cash] Stated rate: 4% a half-year
  - Times the __face value__, $500,000
  - Cash paid: $20,000
- ![ledger] Market rate: 5% a half-year
  - Times the __carrying value__, $461,391
  - Interest expense: $23,070
```

**Period 1 for Grizzly Inc.:**

$$
\text{Interest Expense} = \$461{,}391 \times 5\% = \$23{,}070
$$

$$
\text{Amortization} = \$23{,}070 - \$20{,}000 = \$3{,}070
$$

```journal
Dr. Interest expense[x]        23,070
    Cr. Discount on bonds payable[cl]   3,070
    Cr. Cash[a]                        20,000
```

New carrying value = \$461,391 + \$3,070 = \$464,461. The schedule continues the same way:

| Period | Beginning Carrying Value | Interest Expense (5%) | Cash Paid (4%) | Discount Amortized | Ending Carrying Value |
|---|--:|--:|--:|--:|--:|
| 1 | \$461,391 | \$23,070 | \$20,000 | \$3,070 | \$464,461 |
| 2 | \$464,461 | \$23,223 | \$20,000 | \$3,223 | \$467,684 |
| 3 | \$467,684 | \$23,384 | \$20,000 | \$3,384 | \$471,068 |

The carrying value keeps rising until it reaches the \$500,000 face value at maturity. Because the carrying value grows, interest expense on a **discount** bond **increases** each period. For a **premium** bond the pattern reverses: the carrying value shrinks, so interest expense **decreases**.

**On the Year 1 statements.** Year 1 has two periods, so Grizzly's interest expense is \$23,070 + \$23,223 = \$46,293, and the bonds are on the December 31 balance sheet at \$467,684. Only \$40,000 was paid in cash. Under the indirect method, the \$6,293 of discount amortized in the year is added back to net income.

**The same four steps with a premium.** If the market rate had been 6%, Grizzly would have received \$542,651. The expense for the first period is \$542,651 × 3% = \$16,280, which is less than the \$20,000 of cash. The other \$3,720 reduces the premium, so the carrying value falls to \$538,931:

```journal
Dr. Interest expense[x] 16,280
Dr. Premium on bonds payable[l] 3,720
    Cr. Cash[a] 20,000
```

Interest expense goes up with a discount and down with a premium, but the amount amortized grows from period to period in both cases, because the expense moves further and further from the fixed cash payment:

```drawing
id: FIG-FAR-01697
# Either way, the amount amortized grows
text: Interest expense and cash for each of the ten periods, in thousands of dollars. The cash paid is $20,000 every period. With a discount, the expense rises from $23,070 to $24,762. With a premium, it falls from $16,280 to $15,146. The gap between the expense and the cash is the amount amortized, and it gets wider both ways.
slide: far/8.4/premium/4
chart h=560 x=1..10 y=14..26:2 $ xt="1 Period 1, 10 Period 10" right=190
- line gray 1,20 10,20 at=2.6,21.1 ;; Cash paid, $20,000
- line green 1,23.07 2,23.22 3,23.38 4,23.55 5,23.73 6,23.92 7,24.11 8,24.32 9,24.54 10,24.76 at=5.5,25.3 ;; Expense, with a discount
- line dark 1,16.28 2,16.17 3,16.05 4,15.94 5,15.81 6,15.69 7,15.56 8,15.42 9,15.29 10,15.15 at=5.5,17.5 ;; Expense, with a premium
- line green 10,20 10,24.76
- line dark 10,15.15 10,20
- note 8.6,22.2 ;; Amortized
- note 8.6,18.9 ;; Amortized
small Thousands of dollars for each half-year
[phone]
table | Period 1 | Period 10
- Cash paid | $20,000 | $20,000
- Expense, with a discount | 23,070 | 24,762
- (total) Amortized | $3,070 | __$4,762__
table | Period 1 | Period 10
- Cash paid | $20,000 | $20,000
- Expense, with a premium | 16,280 | 15,146
- (total) Amortized | $3,720 | __$4,854__
```

<RealExample logos="apple" title="A stated rate of 3.85%, and a cost of 3.91%">

Companies give both rates for each of their bonds. [Apple's debt note for fiscal 2013](https://www.sec.gov/Archives/edgar/data/320193/000119312513416534/R56.htm) lists its \$3 billion of bonds due in 2043 with a stated rate of 3.85% and an effective rate of 3.91%. The stated rate sets the cash that Apple pays. The effective rate sets its interest expense, and it is a little higher because Apple received a little less than face value.

</RealExample>

The **straight-line method**, which allocates the same amount of discount or premium to each period, is permitted only if the results are **not materially different** from the effective interest method. For Grizzly Inc., straight-line amortization would be \$38,609 ÷ 10 = \$3,861 per period, giving interest expense of \$23,861 every period. That is \$791 too high in the first period and \$901 too low in the last, although the ten periods add up to the same \$238,609 either way.

<MultipleChoice id="MCQ-FAR-00424">

On January 1, Year 1, Polar Co. issued \$1,000,000 of five-year, 8% bonds for \$924,184, a price that yields 10%. Interest is payable each December 31. Polar amortizes the discount using the effective interest method. What amount should Polar report as interest expense on the bonds for Year 2?

- [o] \$93,660
  > Year 1 amortization of \$12,418 (\$92,418 - \$80,000) raises the carrying amount to \$936,602, and 10% of that is \$93,660.
- \$95,026
  > This applies 10% to the carrying amount at the end of Year 2 (\$950,262). Interest for a year accrues on the balance outstanding during it, which is the carrying amount at the start of the year.
- \$95,163
  > This is straight-line amortization: \$80,000 of cash interest plus one-fifth of the \$75,816 discount. Straight-line is allowed only when it is not materially different from the effective interest method, and Polar uses the effective interest method.
- \$100,000
  > This applies the 10% market rate to the \$1,000,000 face amount. The effective interest method applies the market rate to the carrying amount, which is below face while a discount remains.

Under the effective interest method, interest expense is the carrying amount at the start of the period times the market rate. Year 1 expense is \$92,418 (\$924,184 × 10%), of which \$80,000 is paid in cash and \$12,418 amortizes the discount, so the carrying amount at December 31, Year 1, is \$936,602. Year 2 expense is \$936,602 × 10% = \$93,660:

```journal
Dec 31, Year 2
Dr. Interest expense[x]        93,660
    Cr. Discount on bonds payable[cl]   13,660
    Cr. Cash[a]                        80,000
```

Because the carrying amount of a discount bond rises each year, so does its interest expense.

```drawing
id: FIG-FAR-00473
# The bonds grow, and so does their interest
text: Bars to compare. Year 1: 10% of $924,184 is $92,418: $80,000 (paid in cash) and $12,418 (added to the bonds). Year 2: 10% of $936,602 is $93,660: $80,000 (paid in cash) and $13,660 (added to the bonds).
stack max=93660 Year 1: 10% of $924,184 is $92,418
- gray 80000 $80,000 ;; Paid in cash
- green 12418 $12,418 ;; Added to the bonds
stack max=93660 Year 2: 10% of $936,602 is __$93,660__
- gray 80000 $80,000 ;; Paid in cash
- green 13660 $13,660 ;; Added to the bonds
```

</MultipleChoice>

### Bonds Issued with Detachable Warrants {/* #bonds-issued-with-detachable-warrants */}

<Picture name="warrant-loose" />

Some bonds are sold with **stock warrants**, which give the holder the right to buy the issuer's common stock at a fixed price for a set period. The warrants make the bonds more attractive, so the issuer can pay a lower coupon. When the warrants are **detachable**, they can be traded apart from the bonds, so the issuer has really sold two securities: bonds, which are a liability, and warrants, which are usually equity. The proceeds are split between them in proportion to their **relative fair values** at the issue date, the fair value of the bonds without the warrants and the fair value of the warrants. The amount allocated to the warrants is credited to additional paid-in capital. The difference between the amount allocated to the bonds and their face value is a discount or premium, amortized like any other.

When the warrants are **nondetachable**, the holder must surrender the bonds to exercise them, so the two cannot be held apart. Such bonds are treated like convertible bonds: all of the proceeds are recorded as debt, and nothing is allocated to equity.

Bear Co. issues 1,000 of its \$1,000 bonds at 104, for \$1,040,000, with one detachable warrant attached to each bond. Just after issuance, the bonds alone trade at 98 (\$980,000 for the issue) and the warrants at \$20 each (\$20,000). Of the \$1,000,000 total fair value, the bonds make up 98% and the warrants 2%, so the bonds receive \$1,040,000 × 98% = \$1,019,200 and the warrants \$1,040,000 × 2% = \$20,800:

```journal
Dr. Cash[a] 1,040,000
    Cr. Bonds payable[l] 1,000,000
    Cr. Premium on bonds payable[l] 19,200
    Cr. Additional paid-in capital, warrants[e] 20,800
```

Bonds sold above face value can still carry a discount once the warrants have their share. If Bear had sold the same issue at 101, for \$1,010,000, with the bonds alone at 96 (\$960,000) and the warrants at \$40 each (\$40,000), the bonds would get 96% of the price, \$969,600. That is \$30,400 less than face value, a discount.

<RealExample logos="bank-of-america, berkshire-hathaway" title="One price for two securities">

The same split applies when another security is sold with detachable warrants. In 2011, Berkshire Hathaway paid Bank of America \$5.0 billion for preferred stock that came with warrants to buy the bank's common stock. Bank of America's [statement of changes in equity](https://www.sec.gov/Archives/edgar/data/70858/000007085812000155/R5.htm) shows \$2,918 million of the money in preferred stock and the other \$2,082 million in common stock and additional paid-in capital.

</RealExample>

**Incremental method.** If the fair value of **only one** security is known at issuance, the issuer assigns that known fair value to that security and allocates the remainder of the proceeds to the other. If only the fair value of Bear Co.'s bonds without the warrants (\$980,000) were known, Bear would record the bonds at \$980,000 (a \$20,000 discount) and allocate the remaining \$60,000 (\$1,040,000 - \$980,000) to the warrants:

```journal
Dr. Cash[a] 1,040,000
Dr. Discount on bonds payable[cl] 20,000
    Cr. Bonds payable[l] 1,000,000
    Cr. Additional paid-in capital, warrants[e] 60,000
```

**Exercise and expiration.** Suppose each of Bear Co.'s 1,000 detachable warrants (allocated \$20,800 under the relative fair value method above) lets the holder buy 10 shares of Bear's \$1 par common stock for \$25 per share. If all 1,000 warrants are exercised, holders pay \$250,000 (10,000 shares × \$25), and Bear closes the warrant balance into common stock (\$10,000 par) and additional paid-in capital (\$250,000 + \$20,800 - \$10,000 = \$260,800):

```journal
At exercise
Dr. Cash[a] 250,000
Dr. Additional paid-in capital, warrants[e] 20,800
    Cr. Common stock[e] 10,000
    Cr. Additional paid-in capital, common stock[e] 260,800
```

If the warrants expire unexercised, no gain or loss is recognized; Bear reclassifies the balance within paid-in capital:

```journal
At expiration
Dr. Additional paid-in capital, warrants[e] 20,800
    Cr. Additional paid-in capital, expired warrants[e] 20,800
```

<MultipleChoice id="MCQ-FAR-00425">

On January 1, Year 1, Polar Co. issued 500 of its \$1,000, 10-year, 7% bonds at 102, for \$510,000. Each bond carried 10 detachable warrants, each allowing the holder to buy one share of Polar's \$1 par common stock for \$30. Just after issuance, the bonds alone traded at 96 and the warrants at \$4 each. What amount should Polar report as the carrying amount of the bonds immediately after issuance?

- \$480,000
  > This records the bonds at their own fair value and gives the warrants the rest of the proceeds. When the fair values of both securities are known, the proceeds are split in proportion to them.
- [o] \$489,600
  > The bonds' \$480,000 fair value is 96% of the \$500,000 total fair value of the two securities, so they receive 96% of the \$510,000 proceeds.
- \$490,000
  > This gives the warrants their own \$20,000 fair value and the bonds the rest. The proceeds are allocated by relative fair values, so the warrants receive \$20,400.
- \$510,000
  > This records all of the proceeds as debt, which is the treatment for nondetachable warrants. Detachable warrants are a separate equity security, so part of the proceeds goes to them.

The bonds alone are worth 500 × \$1,000 × 96% = \$480,000, and the 5,000 warrants are worth \$20,000, a total of \$500,000. The bonds receive \$510,000 × (\$480,000 ÷ \$500,000) = \$489,600, and the warrants receive \$510,000 × (\$20,000 ÷ \$500,000) = \$20,400:

```journal
Jan 1, Year 1
Dr. Cash[a] 510,000
Dr. Discount on bonds payable[cl] 10,400
    Cr. Bonds payable[l] 500,000
    Cr. Additional paid-in capital, warrants[e] 20,400
```

The bonds start at a \$10,400 discount, which Polar amortizes to interest expense over their 10-year life. The \$30 exercise price matters only when the warrants are exercised.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00426">

On January 1, Year 1, Kodiak Corp. issued \$800,000 face amount of 10-year bonds at 101, for \$808,000. Each bond carries warrants to buy Kodiak's common stock, which a holder can exercise only by surrendering the bond. An investment banker estimates that the bonds would have sold at 97 without the warrants and that the warrants are worth \$40,000. What amount should Kodiak report as the carrying amount of the bonds immediately after issuance?

- \$768,392
  > This splits the proceeds by relative fair values, as for detachable warrants. Warrants that can be exercised only by surrendering the bonds cannot be separated from them, so nothing is allocated to equity.
- \$776,000
  > This records the bonds at their estimated value without the warrants. With nondetachable warrants, the bonds and warrants form one security, recorded at the full proceeds.
- \$800,000
  > This records the bonds at face value and leaves out the \$8,000 premium. The bonds sold at 101, so they start above face.
- [o] \$808,000
  > Nondetachable warrants make the bonds, in substance, convertible debt, so all of the proceeds are debt: the face value plus an \$8,000 premium.

Warrants that can be exercised only by surrendering the bonds cannot be held or sold apart from them, so the bonds and warrants are a single security, accounted for like convertible bonds. Kodiak records all \$808,000 as debt, with an \$8,000 premium, and allocates nothing to additional paid-in capital. The banker's estimates would matter only if the warrants were detachable.

```drawing
id: FIG-FAR-00475
# A warrant that is tied to the bond gets no amount
text: A table. Can be sold alone, Detachable: Yes; Tied to the bond: No. How many securities, Detachable: Two; Tied to the bond: One. The $808,000, Detachable: Split between them; Tied to the bond: All debt.
table Warrants | Detachable | Tied to the bond
- Can be sold alone | Yes | No
- How many securities | Two | One
- (total) The $808,000 | Split between them | __All debt__
```

</MultipleChoice>

---

## Bonds Issued Between Interest Dates {/* #bonds-issued-between-interest-dates */}

<Picture name="bond-sale" />

When bonds are issued between interest payment dates, the buyer pays the issuer **accrued interest** from the last interest date to the issue date. The issuer then pays a full interest payment on the next interest date, so the buyer gets its money back and ends up with interest only for the time it actually held the bond.

Kodiak Partners issues \$200,000 of 6% bonds (interest paid semiannually on January 1 and July 1) at par on March 1. Accrued interest is \$200,000 × 6% × 2/12 = \$2,000:

```journal
Dr. Cash[a]                   202,000
    Cr. Bonds payable[l]              200,000
    Cr. Interest payable[l]             2,000
```

On July 1, Kodiak Partners pays the full semiannual interest of \$6,000. Only \$4,000 (four months) is interest expense:

```journal
Dr. Interest payable[l]         2,000
Dr. Interest expense[x]         4,000
    Cr. Cash[a]                         6,000
```

The buyers held the bonds for four of the six months, so \$4,000 is what they keep, and the other \$2,000 is their own money coming back:

```drawing
id: FIG-FAR-00174
# Two months came before the sale
text: The bonds are sold on March 1, two months after the last interest date, and the buyers pay $2,000 for those two months. The $4,000 for March through June is Kodiak's interest expense. On July 1, Kodiak pays all $6,000.
slide: far/8.5/dates/2
timeline 0..6 pad=140
- 0 January 1 ;; Last interest date
- 2 w=340 March 1 ;; The bonds are sold
- 6 July 1 ;; Kodiak pays $6,000
- span gray 0..2 $2,000 from the buyers
- span green 2..6 $4,000 of interest expense
```

The accrued interest does not depend on the price of the bonds. Had Kodiak Partners sold them at 103, the buyers would have paid \$206,000 for the bonds and the same \$2,000 of accrued interest, \$208,000 in all. The two extras go to different places. The \$6,000 is a premium, which is part of the debt and is amortized over the life of the bonds. The \$2,000 is interest payable, and it is gone on July 1.

<MultipleChoice id="MCQ-FAR-00427">

On April 1, Year 1, Polar Co. issued 500 of its \$1,000, 6% bonds at 103 plus accrued interest. The bonds are dated January 1, Year 1, mature in 10 years, and pay interest each January 1 and July 1. What amount of cash did Polar receive from the bond issue?

- \$507,500
  > This adds the accrued interest to the face amount but leaves out the premium. The bonds sold at 103% of face, \$515,000.
- \$515,000
  > This is the price of the bonds alone. Because they were sold between interest dates, the buyers also paid three months of accrued interest, which Polar returns to them in the July 1 payment.
- [o] \$522,500
  > The buyers paid the \$515,000 price (103% of \$500,000) plus \$7,500 of interest accrued from January 1 to April 1 (\$500,000 × 6% × 3/12).
- \$530,000
  > This adds a full six months of interest (\$15,000). The buyers pay only the interest accrued from the last interest date, January 1, to the date of sale, which is three months.

Bonds sold between interest dates are priced as a percentage of face, and the buyers also pay the interest accrued since the last interest date, because Polar will pay a full six months of interest on July 1. Polar receives \$515,000 + \$7,500 = \$522,500:

```journal
Apr 1, Year 1
Dr. Cash[a] 522,500
    Cr. Bonds payable[l] 500,000
    Cr. Premium on bonds payable[l] 15,000
    Cr. Interest payable[l] 7,500
```

</MultipleChoice>

## Year-End Accrual {/* #year-end-accrual */}

If the fiscal year-end falls between interest payment dates, accrue interest from the last payment date to year-end. Bear Co. has \$300,000 of 8% bonds (interest paid semiannually on April 1 and October 1) and a December 31 year-end. Accrued interest from October 1 to December 31 (3 months):

$$
\$300{,}000 \times 8\% \times \frac{3}{12} = \$6{,}000
$$

```journal
Dr. Interest expense[x]         6,000
    Cr. Interest payable[l]             6,000
```

If the bonds were issued at a premium or discount, the issuer also records amortization for the three months. The amortization schedule goes by interest period, so a year-end in the middle of a period takes that share of the period's line. Suppose Grizzly Inc. had sold its \$500,000 of 8% bonds for the same \$461,391 on October 1, Year 1, with interest due each April 1 and October 1. At December 31, half of the first period has passed, so Grizzly records half of each amount on the schedule's first line:

```journal
Dec 31, Year 1
Dr. Interest expense[x] 11,535
    Cr. Discount on bonds payable[cl] 1,535
    Cr. Interest payable[l] 10,000
```

On April 1, Year 2, it records the other half and pays the coupon:

```journal
Apr 1, Year 2
Dr. Interest expense[x] 11,535
Dr. Interest payable[l] 10,000
    Cr. Discount on bonds payable[cl] 1,535
    Cr. Cash[a] 20,000
```

Interest expense for all of Year 2 then comes from three lines of the schedule:

| Months in Year 2 | Part of the schedule | Interest expense |
|---|---|---:|
| January to March | The other half of period 1, \$23,070 ÷ 2 | \$11,535 |
| April to September | All of period 2 | 23,223 |
| October to December | Half of period 3, \$23,384 ÷ 2 | 11,692 |
| **Total** | | **\$46,450** |

A company that forgets the December entry understates its interest expense and its liabilities, and overstates its income before taxes, each by \$11,535.

<MultipleChoice id="MCQ-FAR-00428">

On March 1, Year 1, Bear Co. issued \$400,000 of 6% bonds at par. The bonds are dated March 1, Year 1, mature in 10 years, and pay interest each March 1 and September 1. Bear's fiscal year ends December 31. What amount should Bear report as interest expense on the bonds for Year 1?

- \$8,000
  > This is only the interest accrued from September 1 to December 31. Year 1 expense also includes the six months of interest Bear paid on September 1.
- \$12,000
  > This is the cash Bear paid on September 1. The four months of interest from September 1 to December 31 have been incurred but not paid, so Bear accrues them at year-end.
- [o] \$20,000
  > The bonds were outstanding for ten months of Year 1: \$12,000 paid on September 1 plus \$8,000 accrued for September through December.
- \$24,000
  > This is a full year of interest. The bonds were issued on March 1, so Year 1 bears only ten months of it.

Bear pays \$400,000 × 6% × 6/12 = \$12,000 on September 1 for March through August. At December 31, four more months of interest have accrued, \$400,000 × 6% × 4/12 = \$8,000, and Bear records it:

```journal
Dec 31, Year 1
Dr. Interest expense[x] 8,000
    Cr. Interest payable[l] 8,000
```

Year 1 interest expense is \$12,000 + \$8,000 = \$20,000, and the \$8,000 is reported as interest payable. The bonds were issued at par, so there is no premium or discount to amortize.

```drawing
id: FIG-FAR-00477
# Ten months of interest, whether paid yet or not
text: A timeline. March 1: Bonds issued. September 1: Pays $12,000. December 31: Year ends. A period: $12,000 paid. A period: $8,000 accrued.
timeline 0..10
- 0 March 1 ;; Bonds issued
- 6 September 1 ;; Pays $12,000
- 10 December 31 ;; Year ends
- span gray 0..6 $12,000 paid
- span green 6..10 $8,000 accrued
```

</MultipleChoice>

---

## Debt Covenants {/* #debt-covenants */}

<Picture name="height-bar" />

Lenders protect themselves with **covenants**, which are conditions written into the debt agreement. Some limit what the borrower may do (for example, pay dividends above a set amount). Others require the borrower to maintain financial ratios, such as a minimum current ratio or a maximum debt-to-equity ratio. Violating a covenant is a **technical default**, even if every payment has been made on time.

Checking compliance is a calculation exercise: compute each ratio using the **definitions in the agreement**, which may differ from textbook definitions, and compare it with the required level.

Bear Co.'s loan agreement requires a current ratio of at least 1.5, a debt-to-equity ratio of no more than 2.0, and times interest earned of at least 3.0. At year-end, Bear Co. reports current assets of \$900,000, current liabilities of \$500,000, total liabilities of \$1,800,000, total equity of \$1,000,000, earnings before interest and taxes of \$300,000, and interest expense of \$120,000.

| Covenant | Calculation | Result | Required | Met? |
|---|---|---|---|---|
| Current ratio | \$900,000 ÷ \$500,000 | 1.8 | At least 1.5 | Yes |
| Debt-to-equity | \$1,800,000 ÷ \$1,000,000 | 1.8 | No more than 2.0 | Yes |
| Times interest earned | \$300,000 ÷ \$120,000 | 2.5 | At least 3.0 | No |

<Picture name="alarm-loan" />

Bear Co. has violated the interest coverage covenant. A violation matters for classification when it makes the debt **callable** by the lender. In that case the entire debt is reclassified as a **current liability**, unless one of two exceptions applies:

1. **Waiver.** Before the financial statements are issued (or available to be issued), the lender waives or loses its right to demand repayment for more than one year from the balance sheet date.
2. **Grace period.** The agreement gives the borrower a grace period to cure the violation, and it is probable that the borrower will cure it within that period.

Three related classification rules are frequently tested alongside those two exceptions:

- **Subsequent 12-month compliance test (with a waiver).** If a debt agreement requires periodic covenant testing during the next 12 months (for example, quarterly measurement dates), obtaining a waiver for the year-end violation is not always enough by itself. The borrower also looks at the same covenant's later test dates, or those of a more restrictive one. Under U.S. GAAP, the debt stays noncurrent **unless it is probable that the borrower will fail** the covenant at a measurement date within the next 12 months. If another breach in that time is probable and the waiver does not cover it, the debt is classified as current. The test turns on a probable failure: a borrower that might fail, but probably will not, keeps the debt noncurrent.
- **Post-balance-sheet-date covenant breach.** If the borrower is in compliance at the balance sheet date and violates a covenant only **after** year-end (before the financial statements are issued), the breach is a **nonrecognized subsequent event**. The debt remains **noncurrent** on the year-end balance sheet, with footnote disclosure of the subsequent violation and its expected impact.
- **Subjective acceleration clauses.** Some long-term debt agreements permit the lender to accelerate repayment based on a subjective judgment, such as a "material adverse change" in the borrower's business, rather than an objective ratio test. Classification depends on the likelihood that the lender will exercise the clause:
  - **Remote:** classify the debt as **noncurrent**; no disclosure of the clause is required.
  - **Reasonably possible:** classify the debt as **noncurrent** and **disclose** the clause and circumstances in the notes.
  - **Probable:** reclassify the debt as a **current liability**.

<RealExample logos="irobot" title="A waiver that did not last long enough">

A waiver of a few weeks is not enough. In March 2025, the auditor's report on iRobot, which makes the Roomba, raised doubt about its ability to continue as a going concern, and that broke a covenant of its term loan. The lenders waived the breach, but only until May 6, 2025. In its next balance sheet, at March 29, 2025, iRobot [moved the whole loan to current liabilities](https://www.sec.gov/Archives/edgar/data/1159167/000115916725000051/irbt-20250329.htm), and the total of its current liabilities went from about \$218 million three months earlier to about \$428 million:

```drawing
id: FIG-FAR-00175
# When does the waiver end?
text: A timeline from iRobot's balance sheet date, March 29, 2025. A waiver that ends within a year, by March 29, 2026, leaves the loan current, and iRobot's ended on May 6, 2025. Only a waiver that ends later would keep the loan noncurrent.
slide: far/8.7/waive/2
timeline 0..18 pad=100
- 0 w=330 March 29, 2025 ;; Balance sheet date
- 1.25 ^ w=330 May 6, 2025 ;; iRobot's waiver ends
- 12 w=330 March 29, 2026 ;; One year later
- span gray 0..12 Ends in here: the loan is __current__
- span green 12..18 Ends in here: __noncurrent__
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00429">

At December 31, Year 1, a covenant violation made Bear Co.'s \$2,000,000 long-term note payable callable by the lender. Bear will issue its Year 1 statements on March 15, Year 2. Which of the following would allow Bear to report the note as a noncurrent liability at December 31, Year 1?

- A waiver, signed February 20, Year 2, of the lender's right to demand repayment until December 1, Year 2
  > The waiver must cover more than one year from the balance sheet date. Through December 1, Year 2, is only 11 months, so the note is still a current liability.
- A waiver, signed April 10, Year 2, of the lender's right to demand repayment until April 1, Year 3
  > This waiver runs long enough, but it was signed after Bear issued its statements. Only a waiver obtained before the statements are issued can change the classification.
- A 60-day grace period to cure the violation, which Bear does not expect to be able to cure in time
  > A grace period keeps the debt noncurrent only if it is probable that the borrower will cure the violation within it.
- [o] A waiver, signed February 20, Year 2, of the lender's right to demand repayment until April 1, Year 3
  > The lender gave up its right to demand repayment for more than one year from December 31, Year 1, and did so before the statements were issued.

Debt that is callable at the balance sheet date because of a covenant violation is a current liability unless, before the statements are issued, the lender waives or loses its right to demand repayment for more than one year from the balance sheet date, or the agreement provides a grace period in which a cure is probable. Only the waiver signed February 20, Year 2, and running to April 1, Year 3, meets the test: Bear obtained it before March 15, Year 2, and it covers 15 months from December 31, Year 1.

```drawing
id: FIG-FAR-00478
# Signed in time, and long enough
text: A timeline. December 31, Year 1: Balance sheet date. February 20, Year 2: Signed before the statements are issued. December 31, Year 2: One year later. April 1, Year 3: The waiver ends.
timeline 0..16 pad=170
- 0 w=340 December 31, Year 1 ;; Balance sheet date
- 2 ^ w=620 February 20, Year 2 ;; Signed before the statements are issued
- 12 w=340 December 31, Year 2 ;; One year later
- 15 ^ w=400 April 1, Year 3 ;; __The waiver ends__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00430">

Kodiak Corp.'s loan agreement requires times interest earned of at least 3.0, defined as earnings before interest and taxes divided by interest expense. For Year 1, Kodiak reported net income of \$180,000 after deducting income tax expense of \$60,000 and interest expense of \$80,000. Kodiak also paid dividends of \$50,000 during Year 1, and its current ratio at December 31, Year 1, was 1.6. What is Kodiak's times interest earned for Year 1 under the agreement?

- 2.25
  > This divides net income by interest expense. The agreement uses earnings before interest and taxes, so both the interest and the income tax expense are added back first.
- 3.00
  > This divides pretax income (\$180,000 + \$60,000) by interest expense. Pretax income is already after interest, so the \$80,000 of interest must be added back as well.
- 3.25
  > This adds back the interest but not the income tax expense. Earnings before interest and taxes is before both.
- [o] 4.00
  > Earnings before interest and taxes are \$320,000 (\$180,000 + \$60,000 + \$80,000), and \$320,000 ÷ \$80,000 = 4.00.

Compliance is measured with the definitions in the agreement. Earnings before interest and taxes are net income plus income tax expense plus interest expense: \$180,000 + \$60,000 + \$80,000 = \$320,000. Times interest earned is \$320,000 ÷ \$80,000 = 4.00, above the required 3.0, so Kodiak meets the covenant. A candidate who divided net income by interest (2.25) would wrongly conclude that the covenant was violated and the debt might be callable. The dividends and the current ratio do not enter this calculation.

```drawing
id: FIG-FAR-00479
# Earnings before interest cover the interest four times
text: Bars to compare. Earnings before interest and taxes: $320,000: $180,000 (net income), $60,000 (income tax) and $80,000 (interest). Interest expense: $80,000.
stack max=320000 Earnings before interest and taxes: $320,000
- gray 180000 $180,000 ;; Net income
- dark 60000 $60,000 ;; Income tax
- green 80000 $80,000 ;; Interest
stack max=320000 Interest expense
- green 80000 $80,000
```

</MultipleChoice>

---

## Changing the Terms of Debt {/* #changing-the-terms-of-debt */}

Borrowers and lenders often renegotiate debt: a lower rate, a longer maturity, a smaller principal. The accounting depends on two questions, asked in order. First, is the change a **troubled debt restructuring**? If not, is it a **modification** or an **extinguishment**?

```drawing
id: FIG-FAR-00176
# Two questions, in this order
text: If the debtor is in financial difficulty and the lender granted a concession, the change is a troubled debt restructuring. If not, it is an extinguishment when the present value of the payments changes by 10% or more, and a modification when it changes by less.
slide: far/8.6/order/2
fork
- Is the debtor in financial difficulty, // and did the lender grant a concession? | Yes > Troubled debt restructuring
- Does the present value of the payments // change by 10% or more? | Yes > Extinguishment
- (end) Modification
```

### Troubled Debt Restructuring {/* #troubled-debt-restructuring */}

<Picture name="melted" />

A **troubled debt restructuring (TDR)** occurs when the creditor, because of the debtor's **financial difficulty**, grants a **concession** it would not otherwise consider. Both elements are required. Signs of financial difficulty include a current or probable default, bankruptcy proceedings, substantial doubt about the debtor's ability to continue as a going concern, and an inability to obtain funds elsewhere at market rates. A concession exists when the debtor's effective borrowing rate on the restructured debt is **lower** than the effective rate on the old debt. The debtor follows troubled debt restructuring rules, and the method depends on how the debt is settled or changed.

<MultipleChoice id="MCQ-FAR-00431">

Which of the following is a troubled debt restructuring for the borrower?

- A borrower with a strong credit rating has its rate lowered to the market rate
  > A lower rate alone is not enough. The borrower must also be in financial difficulty, and a borrower with strong credit is not; the change is tested as a modification or an extinguishment instead.
- [o] A borrower in default has its rate lowered below the old note's effective rate
  > Both elements are present: a default is a sign of financial difficulty, and an effective rate lower than on the old debt is a concession.
- A borrower in default has its maturity extended at a higher effective rate
  > The borrower is in financial difficulty, but the lender grants no concession: the effective rate on the restructured debt is higher than on the old debt, not lower.
- A borrower in default repays the note with a market-rate loan from another bank
  > The original lender is repaid in full and grants nothing, and a borrower that can borrow elsewhere at market rates has received no concession. The old note is simply extinguished.

A troubled debt restructuring requires both financial difficulty on the debtor's part and a concession by the creditor that it would not otherwise grant. The concession test compares the debtor's effective borrowing rate on the restructured debt with the effective rate on the old debt: a lower rate is a concession. Only the borrower in default whose rate is cut below the old effective rate has both elements, so only that change is accounted for as a troubled debt restructuring. Changes that are not troubled debt restructurings go to the test for modification or extinguishment.

```drawing
id: FIG-FAR-00480
# It takes both trouble and a concession
text: Questions in order. Is the borrower in financial difficulty? If no: Strong credit: not troubled. Is the new effective rate below the old one? If no: No concession. At the end: A troubled debt restructuring.
fork
- Is the borrower in financial difficulty? | No > Strong credit: not troubled
- Is the new effective rate below the old one? | No > No concession
- (end) A troubled debt restructuring
```

</MultipleChoice>

#### Transfer of Assets {/* #transfer-of-assets */}

The debtor first adjusts the transferred asset to fair value, recognizing an ordinary gain or loss on disposition. It then recognizes a **gain on restructuring** for the excess of the debt's carrying amount over the asset's fair value.

Panda Industries settles a \$500,000 note by transferring land with a book value of \$300,000 and a fair value of \$350,000:

- Gain on disposition of land: \$350,000 - \$300,000 = \$50,000
- Gain on restructuring: \$500,000 - \$350,000 = \$150,000

```journal
Dr. Notes payable[l]          500,000
    Cr. Land[a]                       300,000
    Cr. Gain on disposition of land[g]    50,000
    Cr. Gain on restructuring[g]      150,000
```

It helps to think of two events. First Panda sells the land for what it is worth, and then it uses the \$350,000 to settle a \$500,000 debt. The two gains are separate lines, and both are in income from continuing operations. If the land were worth less than its book value, the first line would be a loss.

<MultipleChoice id="MCQ-FAR-00432">

Panda Industries is in financial difficulty and owes its bank a \$600,000 note plus \$60,000 of accrued interest. The bank agrees to accept land in full settlement of the debt. Panda carries the land at \$350,000, and its fair value is \$480,000. What amount should Panda report as a gain on restructuring?

- \$120,000
  > This compares the land's fair value with the \$600,000 principal alone. The carrying amount of the debt settled also includes the \$60,000 of accrued interest.
- \$130,000
  > This is the gain on disposing of the land (\$480,000 - \$350,000), which Panda reports separately. The gain on restructuring is the excess of the debt's carrying amount over the land's fair value.
- [o] \$180,000
  > The \$660,000 carrying amount of the debt, including accrued interest, exceeds the \$480,000 fair value of the land by \$180,000.
- \$310,000
  > This is Panda's total gain, measured against the land's book value. Panda first adjusts the land to fair value, which produces a separate \$130,000 gain on disposition, and only the rest is a gain on restructuring.

When a debtor settles debt by transferring an asset, it first remeasures the asset to fair value and recognizes the \$130,000 gain on disposition. It then recognizes a gain on restructuring for the excess of the debt's carrying amount, including accrued interest, over that fair value: \$660,000 - \$480,000 = \$180,000.

```journal
Dr. Notes payable[l] 600,000
Dr. Interest payable[l] 60,000
    Cr. Land[a] 350,000
    Cr. Gain on disposition of land[g] 130,000
    Cr. Gain on restructuring[g] 180,000
```

</MultipleChoice>

#### Equity Transfer {/* #equity-transfer */}

If the debtor issues equity instead, it records the shares at fair value. The difference between the carrying amount of the debt and the fair value of the shares is a gain on restructuring.

Had Panda settled the same \$500,000 note with 20,000 shares of its \$1 par common stock, worth \$18 each, the shares would go on the books at \$360,000, and the gain would be \$140,000. There is only one gain this time, because a company never has a gain or loss on issuing its own stock:

```journal
Dr. Notes payable[l] 500,000
    Cr. Common stock[e] 20,000
    Cr. Additional paid-in capital[e] 340,000
    Cr. Gain on restructuring[g] 140,000
```

#### Modification of Terms {/* #modification-of-terms */}

<Picture name="pen-change" />

When the terms are modified, the debtor compares the **total undiscounted future cash payments** under the new terms with the **carrying amount** of the debt (including accrued interest):

- **Future payments exceed the carrying amount:** no gain is recognized. The debtor computes a new effective interest rate that equates the future payments with the carrying amount and applies it prospectively.
- **Future payments are less than the carrying amount:** the debtor recognizes a gain for the difference and reduces the carrying amount to the total future payments. Every later payment then reduces the liability, so no interest expense is recognized for the rest of the term.

Sloth Security owes a \$500,000 note plus \$50,000 of accrued interest. Because Sloth is in financial difficulty, the lender reduces the principal to \$400,000, forgives the accrued interest, and lowers the rate to 5% for the remaining 2 years. Future payments total \$440,000 (\$400,000 principal + 2 × \$20,000 interest), which is less than the \$550,000 carrying amount, so Sloth recognizes a \$110,000 gain:

```journal
Dr. Notes payable[l]          500,000
Dr. Interest payable[l]        50,000
    Cr. Restructured note payable[l]  440,000
    Cr. Gain on restructuring[g]      110,000
```

The test adds up every payment still to come, the interest included, and discounts none of them:

```drawing
id: FIG-FAR-00177
# What Sloth will never pay is its gain
text: A bar of the $550,000 on Sloth's books. It will still pay $400,000 of principal and $40,000 of interest. The other $110,000 will never be paid and is the gain.
slide: far/8.6/forgive/3
stack max=550000 The debt on Sloth's books: $550,000
- gray 400000 $400,000 ;; Principal still to pay
- dark 40000 $40,000 ;; Interest
- (hatch) 110000 $110,000 ;; Never to be paid: // __the gain__
```

Sloth's new note already has all of its interest in it, so the payments only bring it down. The \$20,000 that Sloth pays at the end of the first year leaves \$420,000, and the \$420,000 that it pays at the end of the second leaves nothing. Interest expense is \$0 in both years, although the new terms say 5%.

A real company's numbers show how odd that can look. In September 2016, holders of \$710.2 million of the notes of W&T Offshore, an oil and gas company, exchanged them for \$301.8 million of new notes and 60.4 million shares of its stock, and W&T took a new \$75.0 million loan as part of the same deal. It was a troubled debt restructuring, so W&T [measured the new debt](https://www.sec.gov/Archives/edgar/data/0001288403/000156459016027223/wti-10q_20160930.htm) "using all future undiscounted payments (principal and interest)". It recorded a gain of \$124.0 million, and for the quarter it recorded no interest expense on the new debt.

**When there is no gain.** Suppose instead that the lender had reduced Sloth's principal only to \$520,000, with the same 5% rate and two years, and forgiven the accrued interest. The future payments are \$520,000 + 2 × \$26,000 = \$572,000, more than the \$550,000 on the books. There is no gain, and the debt stays at \$550,000. The extra \$22,000 is interest, spread over the two years at the rate that makes the payments worth \$550,000 today, about 2.03%:

| Year | Beginning Balance | Interest (about 2.03%) | Payment | Ending Balance |
|---|--:|--:|--:|--:|
| 1 | \$550,000 | \$11,151 | \$26,000 | \$535,151 |
| 2 | 535,151 | 10,849 | 546,000 | 0 |

<Picture name="troubled-debt-handshake" />

Creditors no longer apply separate TDR accounting. U.S. GAAP eliminated separate creditor TDR recognition and measurement guidance for entities that apply the current expected credit loss (CECL) model. A creditor now accounts for the change under the general loan modification guidance and measures credit losses under CECL. The rules above are for the **debtor**.

<MultipleChoice id="MCQ-FAR-00433">

At December 31, Year 1, Grizzly Inc. owes its bank an \$800,000 note plus \$80,000 of accrued interest. Because Grizzly is in financial difficulty, the bank agrees on that date to forgive the accrued interest, reduce the principal to \$600,000, and lower the interest rate to 6%, payable each December 31, for the remaining three years. The current market rate for similar loans is 10%. What amount should Grizzly report as a gain on restructuring for Year 1?

- \$92,000
  > This compares the \$708,000 of future payments with the \$800,000 principal alone. The carrying amount of the debt also includes the \$80,000 of accrued interest.
- [o] \$172,000
  > The \$880,000 carrying amount, including accrued interest, exceeds the \$708,000 of total future payments (\$600,000 of principal plus three payments of \$36,000) by \$172,000.
- \$200,000
  > This is only the reduction in principal. The gain compares the whole carrying amount, including the forgiven interest, with all the payments still due, including interest.
- \$280,000
  > This compares the carrying amount with the new \$600,000 principal and leaves out the \$108,000 of interest still to be paid, which is part of the future cash payments.

In a troubled debt restructuring by modification of terms, Grizzly compares the total undiscounted future cash payments under the new terms with the carrying amount of the debt. The future payments are \$600,000 + 3 × \$36,000 = \$708,000, less than the \$880,000 carrying amount, so Grizzly recognizes a \$172,000 gain and carries the restructured debt at \$708,000. Each later payment reduces that liability, so Grizzly recognizes no interest expense for the rest of the term. The 10% market rate is not used, because the test uses undiscounted payments.

```journal
Dec 31, Year 1
Dr. Notes payable[l] 800,000
Dr. Interest payable[l] 80,000
    Cr. Restructured note payable[l] 708,000
    Cr. Gain on restructuring[g] 172,000
```

```drawing
id: FIG-FAR-00482
# The gain is what Grizzly will never have to pay
text: Bars to compare. On the books: $880,000: $800,000 (note) and $80,000 (interest). Payments under the new terms: $708,000: $600,000 (new principal), $108,000 (interest) and $172,000 (the gain).
stack max=880000 On the books: $880,000
- gray 800000 $800,000 ;; Note
- dark 80000 $80,000 ;; Interest
stack max=880000 Payments under the new terms: $708,000
- gray 600000 $600,000 ;; New principal
- dark 108000 $108,000 ;; Interest
- (hatch) 172000 __$172,000__ ;; The gain
```

</MultipleChoice>

#### Combination of Types {/* #combination-of-types */}

A restructuring often mixes the methods: the creditor accepts an asset or shares for part of the debt and modifies the terms of the rest. The debtor takes two steps, in order. First, it reduces the carrying amount of the debt by the **fair value** of the assets transferred or equity granted, after adjusting any transferred asset to fair value and recognizing the gain or loss on disposition. This step produces no gain on restructuring. Second, it applies the modification-of-terms test to the carrying amount that remains: a gain on restructuring is recognized only if that remaining amount exceeds the total undiscounted future payments under the new terms.

<Picture name="empty-lot" />

Bear Co. owes a \$600,000 note plus \$40,000 of accrued interest. Because Bear is in financial difficulty, the lender accepts land with a carrying amount of \$170,000 and a fair value of \$200,000, forgives the accrued interest, and reduces the remaining principal to \$380,000, due in two years with 5% interest paid annually. The land reduces the \$640,000 carrying amount of the debt to \$440,000. Future payments are \$380,000 + 2 × \$19,000 = \$418,000, less than \$440,000, so Bear recognizes a \$22,000 gain on restructuring, in addition to the \$30,000 gain on the land:

```journal
Dr. Notes payable[l] 600,000
Dr. Interest payable[l] 40,000
    Cr. Land[a] 170,000
    Cr. Gain on disposition of land[g] 30,000
    Cr. Restructured note payable[l] 418,000
    Cr. Gain on restructuring[g] 22,000
```

Had the future payments exceeded \$440,000, Bear would have recognized no gain on restructuring, carried the note at \$440,000, and applied a new effective rate prospectively.

<MultipleChoice id="MCQ-FAR-00434">

At December 31, Year 2, Kodiak Corp., which is in financial difficulty, owes its bank a \$900,000 note plus \$90,000 of accrued interest. The bank agrees to accept 20,000 shares of Kodiak's \$1 par common stock, worth \$15 each, forgive the interest, and reduce the remaining principal to \$500,000, due in three years with 4% annual interest. The market rate is 9%. What amount should Kodiak report as a gain on restructuring for Year 2?

- [o] \$130,000
  > The shares' \$300,000 fair value leaves \$690,000 of the \$990,000 carrying amount, which exceeds the \$560,000 of future payments (\$500,000 plus three \$20,000 interest payments) by \$130,000.
- \$190,000
  > This compares the remaining carrying amount with the new \$500,000 principal alone. The test uses all future cash payments, including the \$60,000 of interest still to be paid.
- \$410,000
  > This reduces the debt by the shares' \$20,000 par value. Shares granted in a restructuring are measured at their fair value, \$300,000.
- \$690,000
  > This treats the shares as settling the whole debt. They settle only \$300,000 of it; the rest stays outstanding under the new terms and produces a gain only to the extent it exceeds the future payments.

Kodiak first reduces the \$990,000 carrying amount of the debt, including accrued interest, by the \$300,000 fair value of the shares (20,000 × \$15), leaving \$690,000. The new terms call for future payments of \$500,000 + 3 × \$20,000 = \$560,000, less than \$690,000, so Kodiak recognizes a \$130,000 gain on restructuring and carries the restructured note at \$560,000. The 9% market rate is not used, because the test uses undiscounted payments.

```journal
Dec 31, Year 2
Dr. Notes payable[l] 900,000
Dr. Interest payable[l] 90,000
    Cr. Common stock[e] 20,000
    Cr. Additional paid-in capital[e] 280,000
    Cr. Restructured note payable[l] 560,000
    Cr. Gain on restructuring[g] 130,000
```

</MultipleChoice>

### Modification or Extinguishment {/* #modification-or-extinguishment */}

If the change is not a TDR, debt modification and extinguishment rules ask whether the new terms are **substantially different** from the old ones. They are if the present value of the cash flows under the new terms differs by **at least 10%** from the present value of the remaining cash flows under the original terms, with both discounted at the **original effective interest rate**.

| | Extinguishment (difference of 10% or more) | Modification (difference under 10%) |
|---|---|---|
| Old debt | Derecognized | Kept on the books |
| New debt | Recorded at fair value | Carrying amount continues; a new effective rate is applied prospectively |
| Gain or loss | Recognized now | None |
| Fees paid to the lender | Included in the gain or loss | Amortized as an adjustment of interest expense |
| Third-party costs | Treated as issue costs of the new debt | Expensed as incurred |
| Pre-existing unamortized issue costs | Written off in the gain or loss | Kept on the books and amortized over the new term |

**Fees in the 10% test and pre-existing issue costs.** When running the 10% present value test, **fees paid between the borrower and the lender** (paid to or received from the lender) are included in the new cash flows, because they change the economic cash flows of the debt. **Third-party costs** (such as legal or investment-banking fees paid to outside advisers) are excluded from the 10% test. Once the test determines the accounting, the two types of fees follow opposite rules:

- In an **extinguishment**, lender fees enter the immediate gain or loss, third-party costs are capitalized as debt issue costs of the new debt (reducing its carrying amount), and any **pre-existing unamortized debt issue costs** (along with unamortized discount or premium) from the old debt are written off in the gain or loss.
- In a **modification**, lender fees are deferred and amortized over the remaining term through the new effective interest rate alongside any **pre-existing unamortized debt issue costs**, while third-party costs are expensed as incurred.

For example, if the remaining cash flows on Grizzly Inc.'s note have a present value of \$1,000,000 and the cash flows under the proposed new terms have a present value of \$880,000 (both at the original rate), the 12% difference makes the change an extinguishment.

**The whole test, from the payments to the entry.** Kodiak Foods owes its bank \$1,000,000, due in five years, with 10% interest paid once a year. Kodiak is healthy, and market rates have fallen, so the bank agrees to lower the rate to 7%. There is no financial difficulty, so this is not a TDR, and the 10% test comes next. At the old rate of 10%, the old payments are worth just what Kodiak owes, \$1,000,000. The new payments, at the same 10%, are worth:

- **The interest:** \$70,000 × 3.790787 = \$265,355
- **The principal:** \$1,000,000 × 0.620921 = \$620,921
- **Together:** \$886,276, which is \$113,724, or **11.4%**, less than \$1,000,000

A fee can change the answer, and it matters who gets it:

| | Kodiak pays \$20,000 to its lawyer | Kodiak pays \$20,000 to the bank |
|---|---|---|
| New payments in the test | \$886,276 | \$886,276 + \$20,000 = \$906,276 |
| Difference | 11.4% | 9.4% |
| Result | Extinguishment | Modification |
| New carrying amount | \$940,073 | \$980,000 |
| Gain now | \$39,927 | None |

With the lawyer's fee, the old loan comes off the books and the new one goes on at its fair value. Fair value uses today's market rate, not the old 10%. If that is 8%, the new payments are worth \$70,000 × 3.992710 + \$1,000,000 × 0.680583 = \$960,073. The lawyer's \$20,000 is an issue cost of the new loan, so the loan starts at \$940,073:

```journal
Dr. Notes payable, old loan[l] 1,000,000
Dr. Debt issue costs[cl] 20,000
    Cr. Notes payable, new loan[l] 960,073
    Cr. Gain on extinguishment[g] 39,927
    Cr. Cash[a] 20,000
```

With the bank's fee, it is the same loan as before. There is no gain or loss. The fee brings the carrying amount down to \$980,000, and a new effective rate, about 7.49%, spreads it over the five years. Interest expense in the first year is \$980,000 × 7.49% = about \$73,400, of which \$70,000 is paid in cash.

<RealExample logos="amc" title="A theater chain's debt exchange">

<Picture name="cinema" />

One exchange can have both answers. In 2020, the movie theater chain AMC exchanged old notes for new ones due in 2026 and [judged the change lender by lender](https://www.sec.gov/Archives/edgar/data/1411579/000155837022002577/R17.htm). For about \$1.8 billion of the old notes, AMC was in financial difficulty and the lenders granted a concession, so that part was a troubled debt restructuring. The other \$235 million or so was not, and its cash flows changed by less than 10% in present value, so that part was a modification. AMC recognized no gain on either. In the restructuring, about \$1.3 billion of new notes took the place of the \$1.8 billion, but a smaller principal is not a gain by itself.

</RealExample>

<RealExample logos="carvana" title="A profit that came from the debt">

An extinguishment can decide whether a year has a profit. In September 2023, Carvana, which sells used cars online, exchanged [about \$5.5 billion of its old notes](https://www.sec.gov/Archives/edgar/data/1690820/000169082024000093/R18.htm) for about \$4.2 billion of new secured notes and some cash. It found that "a majority of the Offers were a debt extinguishment and the remainder of the Offers were a debt modification", and it recorded a gain of \$878 million. Its [income before taxes for 2023](https://www.sec.gov/Archives/edgar/data/1690820/000169082024000093/R5.htm) was \$175 million, so without the gain the year would have been a loss of about \$703 million. The gain is not simply the old principal less the new: the cash, the issue costs written off, and the new notes' fair value are all in it.

</RealExample>

<MultipleChoice id="MCQ-FAR-00435">

On January 1, Year 3, Grizzly Inc., which is not in financial difficulty, and its lender agree to lower the rate on a \$1,000,000, 9% note, issued at par, to 6.5% for its remaining four years, with no fees. The new cash flows have a present value of \$919,000 at 9% and a fair value of \$983,000 at the 7% market rate. What amount, if any, should Grizzly recognize as a gain on the change in terms?

- [o] \$0
  > The present value of the new cash flows at the original rate is 8.1% below the \$1,000,000 present value of the old ones, short of 10%, so the change is a modification: no gain, and a new effective rate applies from now on.
- \$17,000
  > This treats the change as an extinguishment and records the new note at its \$983,000 fair value. Extinguishment accounting applies only when the present values differ by at least 10%.
- \$81,000
  > This is the difference in present values at the original rate. That difference decides whether the terms are substantially different; it is never itself recorded as a gain.
- \$100,000
  > This is the undiscounted interest Grizzly will save (2.5% × \$1,000,000 × 4 years). In a modification, the lower interest shows up over the remaining term through a new effective rate, not as a gain now.

Because Grizzly is not in financial difficulty, the change is not a troubled debt restructuring, so the 10% test decides between modification and extinguishment. The note was issued at par, so the remaining cash flows under the original terms are worth \$1,000,000 at 9%. The new cash flows are worth \$919,000 at the same rate, a difference of \$81,000, or 8.1%. That is less than 10%, so the terms are not substantially different. Grizzly keeps the note at its \$1,000,000 carrying amount, recognizes no gain, and from now on uses the effective rate that equates the new payments with that amount (here 6.5%). The note's fair value would matter only in an extinguishment.

```drawing
id: FIG-FAR-00484
# A change of 8.1% leaves the old note in place
text: Bars to compare. The old payments, at 9%: $1,000,000. The new payments, at 9%: $919,000 and 10% less.
stack max=1100000 The old payments, at 9%
- gray 1000000 $1,000,000
stack max=1100000 The new payments, at 9%
- green 919000 $919,000
- (hatch) 81000
- (mark) 900000 10% less
```

</MultipleChoice>

---

## Extinguishment of Debt {/* #extinguishment-of-debt */}

When bonds are retired before maturity (called, or repurchased on the open market), the difference between the **reacquisition price** and the **net carrying amount** is a gain or loss. The net carrying amount is face value plus any unamortized premium, or minus any unamortized discount and issue costs.

$$
\text{Gain (Loss)} = \text{Net Carrying Amount} - \text{Reacquisition Price}
$$

Cub Entertainment retires \$100,000 face value bonds (carrying value \$97,200) at 102:

- Reacquisition price = \$100,000 × 102% = \$102,000
- Unamortized discount = \$100,000 - \$97,200 = \$2,800
- Loss = \$97,200 - \$102,000 = \$4,800

```journal
Dr. Bonds payable[l]          100,000
Dr. Loss on extinguishment[lo]  4,800
    Cr. Discount on bonds payable[cl]   2,800
    Cr. Cash[a]                       102,000
```

The gain or loss is reported in **income from continuing operations**. The extraordinary item classification no longer exists. On the statement of cash flows, the price paid for the bonds is a **financing** outflow. The gain or loss is not cash, so the indirect method adds a loss back to net income and subtracts a gain.

Had market rates gone up since the issue, the bonds might have traded at 95. Cub would then pay \$95,000 for bonds carried at \$97,200, a gain of \$2,200. So high market rates tend to go with gains, and low ones with losses.

<RealExample logos="ford" title="$9.3 billion to retire $7.6 billion of bonds">

In 2021, Ford bought back or redeemed [\$7.6 billion of its bonds for \$9.3 billion](https://www.sec.gov/Archives/edgar/data/37996/000003799622000013/R27.htm), a price that included the costs of the deal and interest that had not been paid yet. It recorded a loss of \$1.7 billion before taxes. Why pay so much? Many of these bonds had high stated rates, so they traded far above face value. For one issue, with 9% interest and due in 2025, [Ford paid \$1,225.87 for each \$1,000 of principal](https://www.sec.gov/Archives/edgar/data/37996/000110465921141895/0001104659-21-141895.txt). The loss came all at once in 2021, and the interest on those bonds stopped.

</RealExample>

<MultipleChoice id="MCQ-FAR-00436">

On July 1, Year 3, immediately after paying semiannual interest, Polar Co. called all \$500,000 face amount of its outstanding bonds at 101. On that date, the unamortized discount on the bonds was \$12,000, the unamortized debt issue costs were \$3,000, and the bonds were trading at 99. What amount should Polar report as a loss on extinguishment of debt for Year 3?

- \$5,000
  > This compares the call price with face value. The loss is measured against the net carrying amount, which is below face by the unamortized discount and issue costs.
- \$8,000
  > This deducts the issue costs but not the \$12,000 unamortized discount in computing the net carrying amount.
- \$17,000
  > This deducts the discount but not the \$3,000 of unamortized issue costs, which are presented as a direct deduction from the debt, like a discount.
- [o] \$20,000
  > The reacquisition price of \$505,000 exceeds the net carrying amount of \$485,000 (\$500,000 - \$12,000 - \$3,000) by \$20,000.

The reacquisition price is \$500,000 × 101% = \$505,000. The net carrying amount is face value less the unamortized discount and debt issue costs: \$500,000 - \$12,000 - \$3,000 = \$485,000. The \$20,000 difference is a loss, reported in income from continuing operations. The market price of 99 is not used, because Polar paid the call price.

```journal
Jul 1, Year 3
Dr. Bonds payable[l] 500,000
Dr. Loss on extinguishment[lo] 20,000
    Cr. Discount on bonds payable[cl] 12,000
    Cr. Debt issue costs[cl] 3,000
    Cr. Cash[a] 505,000
```

</MultipleChoice>

### Retirements Between Interest Dates and Partial Retirements {/* #retirements-between-interest-dates-and-partial-retirements */}

<Picture name="buys-back" />

Bonds are often called or bought back between interest dates. Before measuring the gain or loss, the issuer brings the bonds up to date: it records interest expense and amortizes the discount, premium, and issue costs from the last interest date to the retirement date, so the carrying amount is current. Holders who give up their bonds between interest dates are also paid the interest accrued since the last interest date. That payment settles interest payable. It is not part of the reacquisition price, so it does not enter the gain or loss.

When only part of an issue is retired, the issuer removes only that part's share of the face value and of the unamortized discount, premium, and issue costs. The rest stays on the books and continues to be amortized.

Grizzly Inc. has \$200,000 of 8% bonds that pay interest each June 30 and December 31 and were issued to yield 10% (5% per half-year). After the interest payment on December 31, Year 4, their carrying amount is \$192,000. On April 1, Year 5, Grizzly buys back all of the bonds at 98 plus accrued interest. First it records three months of interest, \$192,000 × 5% × 3/6 = \$4,800, of which \$4,000 is accrued interest payable (\$200,000 × 8% × 3/12) and \$800 amortizes the discount, raising the carrying amount to \$192,800:

```journal
Apr 1, Year 5
Dr. Interest expense[x] 4,800
    Cr. Discount on bonds payable[cl] 800
    Cr. Interest payable[l] 4,000
```

Grizzly then pays \$196,000 for the bonds and \$4,000 for the accrued interest. The \$196,000 price exceeds the \$192,800 carrying amount by \$3,200, a loss:

```journal
Apr 1, Year 5
Dr. Bonds payable[l] 200,000
Dr. Interest payable[l] 4,000
Dr. Loss on extinguishment[lo] 3,200
    Cr. Discount on bonds payable[cl] 7,200
    Cr. Cash[a] 200,000
```

**A part of the issue, between interest dates.** Grizzly Logistics Inc. has \$1,000,000 of 8% bonds that pay interest each June 30 and December 31 and cost it 10% a year. On April 1, Year 3, it buys back 40% of them at 101 plus accrued interest. Start with 40% of every line at the last interest date:

| December 31, Year 2 | All the bonds | The 40% |
|---|--:|--:|
| Face value | \$1,000,000 | \$400,000 |
| Less unamortized discount | (30,000) | (12,000) |
| Less unamortized issue costs | (10,000) | (4,000) |
| **Carrying amount** | **\$960,000** | **\$384,000** |

Then work on the 40% alone:

- **Interest expense for three months:** \$384,000 × 5% × 3/6 = \$9,600
- **Interest owed to the holders:** \$400,000 × 8% × 3/12 = \$8,000
- **Amortization:** \$9,600 - \$8,000 = \$1,600, of which three quarters (\$1,200) is discount and one quarter (\$400) is issue costs, in the same proportion as the balances
- **Carrying amount on April 1:** \$384,000 + \$1,600 = \$385,600
- **Price:** \$400,000 × 101% = \$404,000
- **Loss:** \$404,000 - \$385,600 = **\$18,400**

```journal
Apr 1, Year 3
Dr. Interest expense[x] 9,600
    Cr. Discount on bonds payable[cl] 1,200
    Cr. Debt issue costs[cl] 400
    Cr. Interest payable[l] 8,000
```

```journal
Apr 1, Year 3
Dr. Bonds payable[l] 400,000
Dr. Interest payable[l] 8,000
Dr. Loss on extinguishment[lo] 18,400
    Cr. Discount on bonds payable[cl] 10,800
    Cr. Debt issue costs[cl] 3,600
    Cr. Cash[a] 412,000
```

```drawing
id: FIG-FAR-01698
# The loss uses the price, and not the whole check
text: On April 1, the 40% of the bonds is on the books at $385,600. The price at 101 is $404,000, which is $18,400 more, the loss. Grizzly Logistics Inc. pays $412,000 in all, because $8,000 of it is interest that it owed since December 31.
stack max=412000 On the books, April 1
- gray 385600 $385,600
- (hatch) 18400 __$18,400__ ;; The loss
stack max=412000 The check: $412,000
- dark 404000 $404,000 ;; The price, at 101
- gray 8000 $8,000 ;; Interest
```

Two wrong losses come from skipping a step. Leaving out the three months of amortization gives \$404,000 - \$384,000 = \$20,000, and counting the interest as part of the price gives \$412,000 - \$385,600 = \$26,400. On the statement of cash flows, the \$404,000 is a financing outflow, and the \$8,000 of interest is an operating one.

The other 60% is not touched. It stays on the books at \$960,000 × 60% = \$576,000, and on June 30 it has its own ordinary interest entry: \$576,000 × 5% = \$28,800 of expense, \$24,000 of cash, and \$4,800 of amortization.

<MultipleChoice id="MCQ-FAR-00437">

Bear Co.'s \$400,000 of 6% bonds pay interest each June 30 and December 31 and yield 8% (4% per half-year) under the effective interest method. The bonds' carrying amount at December 31, Year 2, was \$380,000. On April 1, Year 3, Bear called all of the bonds at 102 plus accrued interest. What amount should Bear report as a loss on extinguishment of debt for Year 3?

- \$8,000
  > This compares the call price with face value. The loss is measured against the carrying amount, which is still below face by the unamortized discount.
- [o] \$26,400
  > Three months of amortization (\$7,600 of interest expense less \$6,000 of accrued interest) raises the carrying amount to \$381,600, and the \$408,000 call price exceeds it by \$26,400.
- \$28,000
  > This uses the carrying amount at December 31, Year 2. Before measuring the loss, Bear amortizes the discount for January through March, which raises the carrying amount by \$1,600.
- \$32,400
  > This adds the \$6,000 of accrued interest to the call price. That payment settles interest payable and is not part of the reacquisition price.

Bear first brings the bonds up to date. Interest expense for January through March is \$380,000 × 4% × 3/6 = \$7,600, of which \$6,000 (\$400,000 × 6% × 3/12) is accrued interest and \$1,600 amortizes the discount, so the carrying amount on April 1 is \$381,600. The reacquisition price is \$400,000 × 102% = \$408,000, and the loss is \$408,000 - \$381,600 = \$26,400. Bear pays \$414,000 in all, but the \$6,000 for accrued interest settles interest payable.

```drawing
id: FIG-FAR-00486
# First bring the bonds up to April 1
text: A running total: Carrying amount, December 31, $380,000; discount for three months, plus $1,600; carrying amount, April 1, $381,600; loss, plus $26,400; call price, at 102, $408,000.
bridge h=360 min=370000 $
- (start) Carrying amount, // December 31 | 380000
- Discount for // three months | +1600
- (total) Carrying amount, // April 1 | 381600
- Loss | +26400
- (total) Call price, // at 102 | 408000
small The columns start at $370,000.
[phone]
table | Amount
- Carrying amount, December 31 | $380,000
- Discount for three months | 1,600
- (total) Carrying amount, April 1 | $381,600
- Loss | 26,400
- (total) Call price, at 102 | $408,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00438">

Panda Industries has \$1,000,000 face amount of bonds outstanding. On June 30, Year 5, immediately after paying interest and recording amortization, Panda had an unamortized premium of \$30,000 and unamortized debt issue costs of \$10,000 on the bonds. On that date, Panda bought \$300,000 face amount of the bonds on the open market at 99 and retired them. What amount should Panda report as a gain on the repurchase?

- [o] \$9,000
  > The bonds retired carry 30% of the issue's \$1,020,000 net carrying amount, or \$306,000, and Panda paid \$297,000 for them.
- \$12,000
  > This leaves out the retired bonds' \$3,000 share of the unamortized issue costs, which are a direct deduction from the carrying amount, like a discount.
- \$15,000
  > This adds the retired bonds' \$3,000 share of the issue costs to their carrying amount. Issue costs reduce the carrying amount; they do not increase it.
- \$23,000
  > This removes all of the unamortized premium and issue costs. Only the 30% share that belongs to the bonds retired is removed; the rest stays with the bonds still outstanding.

The net carrying amount of the issue is \$1,000,000 + \$30,000 - \$10,000 = \$1,020,000. The bonds retired are 30% of the issue, so their carrying amount is \$306,000: \$300,000 of face value, plus \$9,000 of premium, less \$3,000 of issue costs. Panda paid \$300,000 × 99% = \$297,000, so it recognizes a \$9,000 gain in income from continuing operations:

```journal
Jun 30, Year 5
Dr. Bonds payable[l] 300,000
Dr. Premium on bonds payable[l] 9,000
    Cr. Debt issue costs[cl] 3,000
    Cr. Cash[a] 297,000
    Cr. Gain on extinguishment[g] 9,000
```

```drawing
id: FIG-FAR-00487
# Retire 30% of the bonds, and 30% of what goes with them
text: A table. Face amount, Whole issue: $1,000,000; The 30% retired: $300,000. Premium, Whole issue: 30,000; The 30% retired: 9,000. Issue costs, Whole issue: (10,000); The 30% retired: (3,000). Carrying amount, Whole issue: $1,020,000; The 30% retired: $306,000. Panda pays $297,000 for them, so the gain is $9,000.
table | Whole issue | The 30% retired
- Face amount | $1,000,000 | $300,000
- Premium | 30,000 | 9,000
- Issue costs | (10,000) | (3,000)
- (total) Carrying amount | $1,020,000 | $306,000
small Panda pays $297,000 for them, so the gain is $9,000.
```

</MultipleChoice>

### In-Substance Defeasance {/* #in-substance-defeasance */}

A liability comes off the balance sheet only when it is **extinguished**, and U.S. GAAP recognizes two ways that can happen: the debtor pays the creditor and is relieved of the obligation, or the debtor is legally released from being the primary obligor, by the creditor or by a court. Buying back its own bonds counts as paying the creditor, even if the debtor holds them as treasury bonds rather than canceling them.

<Picture name="locked-box" />

An **in-substance defeasance** does neither. The debtor places cash or risk-free securities, such as U.S. Treasury securities, in an irrevocable trust whose earnings and principal will pay the interest and principal on the debt as they come due. In economic terms the debt is covered, but the creditor has not been paid and has not released the debtor. So the debt stays on the balance sheet, the trust's assets stay among the debtor's assets, and no gain or loss is recognized. The same is true when a buyer of the debtor's business agrees to make the payments but the creditor does not release the debtor.

Polar Co. deposits \$530,000 of Treasury securities in an irrevocable trust dedicated to paying its \$500,000 of bonds, whose carrying amount is \$490,000. Polar continues to report bonds payable of \$490,000, reports the securities in the trust as a noncurrent asset, and records no gain or loss.

<MultipleChoice id="MCQ-FAR-00439">

During Year 3, Bear Co. took each of the following actions involving its \$1,000,000 of outstanding bonds. Which of them extinguished the bonds for financial reporting purposes?

- Depositing Treasury securities in an irrevocable trust that will pay the bonds
  > This is an in-substance defeasance. The bondholders have not been paid and have not released Bear, so the bonds stay on its balance sheet.
- Selling a division to a buyer that assumed the bonds, with Bear still liable on them
  > The bondholders did not release Bear, which still owes them if the buyer fails to pay, so the debt is not extinguished.
- Obtaining a committed bank line of credit large enough to repay all of the bonds
  > A line of credit gives Bear the means to pay the bonds, but until it pays them, the bonds remain outstanding.
- [o] Buying back the bonds on the open market and holding them as treasury bonds
  > Reacquiring its own bonds pays the bondholders, which extinguishes the debt even though Bear has not canceled the bonds.

A liability is extinguished only when the debtor pays the creditor and is relieved of the obligation, or is legally released as the primary obligor by the creditor or a court. Reacquiring the bonds is payment, whether Bear cancels them or holds them as treasury bonds, so Bear removes their carrying amount and recognizes any gain or loss. A trust that will pay the bonds, a buyer's promise to pay them, and a source of cash to pay them all leave the bondholders' claim against Bear in place.

</MultipleChoice>

---

## Convertible Bonds and Induced Conversions {/* #convertible-bonds-and-induced-conversions */}

<Picture name="bond-machine" />

**Convertible bonds** let the holder exchange the bonds for a fixed number of the issuer's common shares. For most convertible debt, the issuer records the entire proceeds as a single liability, exactly like ordinary bonds. (The main exceptions are a conversion feature that must be separated as a derivative and debt issued at a substantial premium.) When holders convert under the original terms, the issuer moves the carrying amount of the debt, including any unamortized discount or premium, into equity. **No gain or loss** is recognized.

Polar Co. has \$1,000,000 of convertible bonds with a carrying amount of \$980,000, and each \$1,000 bond converts into 20 shares of \$1 par common stock. If all 1,000 bonds are converted under those terms, Polar issues 20,000 shares. Common stock gets their \$20,000 of par value, and additional paid-in capital gets the rest of the \$980,000, whatever the stock is trading for that day:

```journal
Dr. Bonds payable[l] 1,000,000
    Cr. Discount on bonds payable[cl] 20,000
    Cr. Common stock[e] 20,000
    Cr. Additional paid-in capital[e] 960,000
```

<RealExample logos="gamestop" title="Convertible notes that pay no interest">

Investors accept a lower rate in return for the right to convert, sometimes no interest at all. In 2025, GameStop borrowed \$4.2 billion with convertible notes that [pay no regular interest](https://www.sec.gov/Archives/edgar/data/1326380/000132638026000013/R22.htm). Its [balance sheet](https://www.sec.gov/Archives/edgar/data/1326380/000132638026000013/R3.htm) at January 31, 2026, shows about \$4.16 billion of long-term debt: all of the money borrowed, less only the unamortized issue costs. None of it went to equity for the right to convert.

</RealExample>

<Picture name="far/8.5/extra-share" />

Sometimes an issuer wants holders to convert early, so it sweetens the deal for a limited time, for example by offering more shares than the original terms require. This is an **induced conversion**. The issuer recognizes an **expense** equal to the fair value of all securities and other consideration transferred in excess of the fair value of the securities issuable under the original conversion terms, measured on the date the holder accepts the offer.

Take Polar's bonds again, before anyone has converted: \$1,000,000 of face value, a carrying amount of \$980,000, and 20 shares of \$1 par common stock for each \$1,000 bond. To induce conversion, Polar offers 25 shares per bond, and all holders accept when the stock's fair value is \$60 per share.

- Shares under the original terms: 1,000 bonds × 20 = 20,000 shares
- Shares issued: 1,000 bonds × 25 = 25,000 shares
- Induced conversion expense: 5,000 extra shares × \$60 = \$300,000

```journal
Dr. Bonds payable[l]              1,000,000
Dr. Induced conversion expense[x]   300,000
    Cr. Discount on bonds payable[cl]       20,000
    Cr. Common stock[e]                     25,000
    Cr. Additional paid-in capital[e]    1,255,000
```

Only the five extra shares per bond go through income. The 20 that were promised from the start are recorded as in any conversion, out of the carrying amount of the bonds. If the stock traded at \$55 when Polar made the offer and at \$60 when the holders accepted, the expense uses the \$60.

<RealExample logos="dicks-sporting-goods" title="$23.3 million to convert early">

Dick's Sporting Goods had \$575 million of convertible notes. During fiscal 2022, it made deals with holders to [exchange \$515.9 million of them early](https://www.sec.gov/Archives/edgar/data/1089063/000108906323000023/R19.htm). What it gave them beyond the original terms came to \$23.3 million, which it recorded as an inducement charge, within interest expense. The principal itself was paid in cash, and the rest of what the notes were worth was settled in shares.

</RealExample>

U.S. GAAP clarifies which settlements qualify as induced conversions. A settlement is accounted for as an induced conversion only if the offer gives the holder at least the consideration, in form and amount, issuable under the existing conversion privileges, tested on the date the holder accepts. If the conversion terms were changed within the past year in a modification that was not accounted for as an extinguishment, the comparison uses the terms that existed one year earlier. The guidance also applies to debt with cash conversion features and to debt that is not currently convertible, as long as the conversion feature was substantive both when the debt was issued and when the offer is accepted. A settlement that fails the test is accounted for as a debt extinguishment.

<MultipleChoice id="MCQ-FAR-00440">

On July 1, Year 4, immediately after an interest payment, the holders of all \$500,000 face amount of Polar Co.'s convertible bonds converted them under the original terms. Each \$1,000 bond converts into 30 shares of Polar's \$5 par common stock. On that date, the unamortized discount on the bonds was \$12,000, and Polar's stock traded at \$40 per share. What amount should Polar credit to additional paid-in capital for the conversion?

- [o] \$413,000
  > Polar moves the bonds' \$488,000 carrying amount (\$500,000 - \$12,000) into equity: \$75,000 to common stock for the par value of the 15,000 shares and \$413,000 to additional paid-in capital.
- \$425,000
  > This moves the \$500,000 face amount into equity and ignores the unamortized discount: \$500,000 - \$75,000 = \$425,000. The amount transferred is the carrying amount of the bonds.
- \$488,000
  > This credits the whole carrying amount to additional paid-in capital. The \$75,000 par value of the 15,000 shares issued goes to common stock.
- \$525,000
  > This measures the 15,000 shares at their \$600,000 market value (15,000 × \$40) and credits \$600,000 - \$75,000 = \$525,000, which would require recognizing a loss. A conversion under the original terms is recorded at the bonds' carrying amount, with no gain or loss.

When convertible bonds are converted under their original terms, the issuer removes the bonds' carrying amount, including any unamortized discount or premium, and records the shares at that amount. No gain or loss is recognized, and the stock's market price is not used. Polar issues 500 × 30 = 15,000 shares with a par value of \$75,000, so additional paid-in capital is \$488,000 - \$75,000 = \$413,000.

```journal
Jul 1, Year 4
Dr. Bonds payable[l] 500,000
    Cr. Discount on bonds payable[cl] 12,000
    Cr. Common stock[e] 75,000
    Cr. Additional paid-in capital[e] 413,000
```

```drawing
id: FIG-FAR-00489
# The carrying amount moves from debt to equity
text: Bars to compare. Bonds: a carrying amount of $488,000: $488,000 and Discount. 15,000 shares, at the same $488,000: $75,000 (par value) and $413,000 (additional paid-in capital).
stack max=500000 Bonds: a carrying amount of $488,000
- gray 488000 $488,000
- (hatch) 12000 Discount
stack max=500000 15,000 shares, at the same $488,000
- dark 75000 $75,000 ;; Par value
- green 413000 $413,000 ;; Additional paid-in capital
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00441">

Kodiak Corp. has \$2,000,000 of convertible bonds with a carrying amount of \$1,950,000. Each \$1,000 bond converts into 40 shares of its \$1 par common stock. On March 1, Year 2, when the stock traded at \$25, Kodiak offered 45 shares per bond for a limited time. All holders accepted on April 1, Year 2, when the stock traded at \$30. What amount should Kodiak recognize as induced conversion expense?

- \$250,000
  > This values the 10,000 extra shares at the \$25 price on the date of the offer. The expense is measured at fair value on the date the holders accept, when the stock was \$30.
- [o] \$300,000
  > The holders received 10,000 shares more than the original terms required (2,000 bonds × 5 shares), and those shares were worth \$30 each when the holders accepted.
- \$700,000
  > This compares the \$2,700,000 fair value of all 90,000 shares issued (90,000 × \$30) with the bonds' \$2,000,000 face amount. The expense is only the fair value of what was transferred beyond the shares issuable under the original terms.
- \$750,000
  > This compares the fair value of all 90,000 shares issued with the bonds' \$1,950,000 carrying amount, as if the conversion were a settlement at a loss. Only the sweetener is expensed.

Under the original terms, the 2,000 bonds would convert into 2,000 × 40 = 80,000 shares. Kodiak issues 2,000 × 45 = 90,000 shares, so the inducement is 10,000 shares. Induced conversion expense is the fair value of that excess on the date the holders accept: 10,000 × \$30 = \$300,000. The bonds' carrying amount and the expense go to equity:

```journal
Apr 1, Year 2
Dr. Bonds payable[l] 2,000,000
Dr. Induced conversion expense[x] 300,000
    Cr. Discount on bonds payable[cl] 50,000
    Cr. Common stock[e] 90,000
    Cr. Additional paid-in capital[e] 2,160,000
```

```drawing
id: FIG-FAR-00490
# Only the extra shares are an expense
text: A bar. The 90,000 shares that Kodiak issues: 80,000 (owed under the original terms) and 10,000 (extra). 10,000 extra shares at $30, the price when holders accepted, are $300,000.
stack max=90000 The 90,000 shares that Kodiak issues
- gray 80000 80,000 ;; Owed under the original terms
- green 10000 10,000 ;; Extra
small 10,000 extra shares at $30, the price when holders accepted, are $300,000.
```

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00442">

On January 1, Year 1, Bear Co. bought a machine with a \$200,000 note due December 31, Year 3, with 2% interest payable each December 31. Neither the machine nor the note has an established market price. Present value factors for three periods at 10%, Bear's incremental borrowing rate, are 0.751315 for \$1 and 2.486852 for an ordinary annuity of \$1. What amount should Bear report as interest expense on the note for Year 1?

- \$4,000
  > This is only the 2% interest paid in cash, as if the note were recorded at face value. A note with an unreasonably low rate is recorded at its present value, and interest expense is the market rate times that amount.
- \$15,026
  > This applies 10% to the present value of the face amount alone (\$150,263). The note's present value also includes the three \$4,000 interest payments, worth \$9,947.
- [o] \$16,021
  > The note's present value at 10% is \$160,210 (\$150,263 for the face amount plus \$9,947 for the interest payments), and \$160,210 × 10% = \$16,021.
- \$20,000
  > This applies 10% to the \$200,000 face amount. The effective interest method applies the rate to the note's carrying amount, which starts at its present value.

Neither the machine's fair value nor the note's market value can be determined, so Bear imputes its 10% borrowing rate and records the machine and the note at the note's present value: \$200,000 × 0.751315 + \$4,000 × 2.486852 = \$150,263 + \$9,947 = \$160,210. The \$39,790 discount is amortized by the effective interest method. Year 1 interest expense is \$160,210 × 10% = \$16,021, of which \$4,000 is paid in cash and \$12,021 amortizes the discount:

```journal
Dec 31, Year 1
Dr. Interest expense[x] 16,021
    Cr. Discount on notes payable[cl] 12,021
    Cr. Cash[a] 4,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00443">

On January 1, Year 1, Grizzly Inc. issued \$400,000 of four-year, 9% bonds that pay interest each June 30 and December 31. The bonds sold for \$413,465, a price that yields 8%, and Grizzly amortizes the premium by the effective interest method. What amount should Grizzly report as interest expense on the bonds for Year 1?

- \$16,539
  > This is interest for the first half-year only. The bonds pay interest twice a year, so Year 1 bears the expense for both periods.
- \$32,000
  > This applies the 8% market rate to the \$400,000 face amount. The effective interest method applies the rate to the carrying amount, which is above face while a premium remains.
- \$32,634
  > This is straight-line amortization: \$36,000 of cash interest less one-fourth of the \$13,465 premium. Straight-line is allowed only when it is not materially different, and Grizzly uses the effective interest method.
- [o] \$33,019
  > Interest is \$16,539 for the first half-year (\$413,465 × 4%) and \$16,480 for the second (\$412,004 × 4%), after the first period's amortization lowered the carrying amount.

With semiannual payments, the market rate is 4% per period and each coupon is \$400,000 × 9% ÷ 2 = \$18,000. The first period's interest expense is \$413,465 × 4% = \$16,539, so \$18,000 - \$16,539 = \$1,461 of premium is amortized and the carrying amount falls to \$412,004. The second period's expense is \$412,004 × 4% = \$16,480. Year 1 interest expense is \$16,539 + \$16,480 = \$33,019. Because the carrying amount of a premium bond falls each period, so does its interest expense.

```drawing
id: FIG-FAR-00492
# Each half-year has its own carrying amount
text: A table. Carrying amount at the start, First half: $413,465; Second half: $412,004. Interest expense, at 4%, First half: 16,539; Second half: 16,480. Coupon paid, First half: 18,000; Second half: 18,000. Premium amortized, First half: $1,461; Second half: $1,520. Year 1 interest expense is $16,539 + $16,480 = $33,019.
table | First half | Second half
- Carrying amount at the start | $413,465 | $412,004
- Interest expense, at 4% | 16,539 | 16,480
- Coupon paid | 18,000 | 18,000
- (total) Premium amortized | $1,461 | $1,520
small Year 1 interest expense is $16,539 + $16,480 = $33,019.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00444">

On October 1, Year 1, Panda Industries issued \$600,000 of 10-year, 7% bonds dated October 1, Year 1, for \$559,229, a price that yields 8%. Interest is payable each April 1 and October 1, and Panda's fiscal year ends December 31. Panda amortizes the discount by the effective interest method. What amount should Panda report as interest expense on the bonds for Year 1?

- \$10,500
  > This is only the interest accrued at the 7% stated rate. Panda also amortizes the discount for the three months, which adds \$685 of expense.
- [o] \$11,185
  > Three months of interest at the 8% yield on the \$559,229 carrying amount: \$559,229 × 4% × 3/6.
- \$12,000
  > This applies the 8% yield to the \$600,000 face amount for three months: \$600,000 × 8% × 3/12 = \$12,000. The effective interest method applies it to the carrying amount.
- \$22,369
  > This is a full six months of interest: \$559,229 × 4% = \$22,369. Only October through December falls in Year 1.

The bonds were outstanding for three months of Year 1, half of the first semiannual period. Interest expense is \$559,229 × 4% × 3/6 = \$11,185. Of that, \$10,500 (\$600,000 × 7% × 3/12) is interest payable at year-end, and \$685 amortizes the discount:

```journal
Dec 31, Year 1
Dr. Interest expense[x] 11,185
    Cr. Discount on bonds payable[cl] 685
    Cr. Interest payable[l] 10,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00445">

Polar Co.'s loan agreement limits its debt-to-equity ratio to 1.5, with debt defined as total liabilities in its balance sheet. At December 31, Year 2, Polar has current liabilities of \$300,000, a deferred tax liability of \$80,000, \$1,000,000 face amount of bonds with an unamortized discount of \$40,000 and debt issue costs of \$20,000, and total equity of \$900,000. Its Year 2 net income was \$150,000. What is Polar's debt-to-equity ratio, rounded to two decimal places?

- [o] 1.47
  > Total liabilities are \$1,320,000, with the bonds at their \$940,000 net carrying amount, and \$1,320,000 ÷ \$900,000 = 1.47.
- 1.49
  > This deducts the discount but not the debt issue costs, so the bonds are \$960,000 and total liabilities \$1,340,000: \$1,340,000 ÷ \$900,000 = 1.49. Issue costs are a direct deduction from the carrying amount of the bonds, so the balance sheet reports the bonds at \$940,000.
- 1.51
  > This adds the debt issue costs to the bonds instead of deducting them, so the bonds are \$980,000 and total liabilities \$1,360,000: \$1,360,000 ÷ \$900,000 = 1.51. Issue costs reduce the carrying amount, like a discount.
- 1.53
  > This uses the bonds' \$1,000,000 face amount, so total liabilities are \$1,380,000: \$1,380,000 ÷ \$900,000 = 1.53. The balance sheet reports the bonds net of the unamortized discount and issue costs, and the agreement uses balance sheet amounts.

The agreement defines debt as total liabilities in the balance sheet, where the bonds appear at face value less the unamortized discount and the unamortized debt issue costs: \$1,000,000 - \$40,000 - \$20,000 = \$940,000. Total liabilities are \$300,000 + \$80,000 + \$940,000 = \$1,320,000, and \$1,320,000 ÷ \$900,000 = 1.47, within the 1.5 limit. Measured at face value, the ratio would be 1.53, and Polar would wrongly appear to be in violation. Net income does not enter this ratio.

```drawing
id: FIG-FAR-00494
# At face value, the bonds would seem to break the limit
text: Bars to compare. As reported: 1.47: $380,000 (other liabilities), $940,000 (bonds) and Limit. At face value: 1.53: $380,000 (other liabilities), $1,000,000 (bonds) and Limit.
stack max=1500000 As reported: 1.47
- gray 380000 $380,000 ;; Other liabilities
- green 940000 $940,000 ;; Bonds
- (mark) 1350000 Limit
stack max=1500000 At face value: 1.53
- gray 380000 $380,000 ;; Other liabilities
- dark 1000000 $1,000,000 ;; Bonds
- (mark) 1350000 Limit
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00446">

Panda Industries is in financial difficulty and owes its bank a \$750,000 note plus \$50,000 of accrued interest. The bank agrees to accept 40,000 shares of Panda's \$5 par common stock in full settlement of the debt. On the settlement date, the shares have a fair value of \$16 per share; a year earlier, they traded at \$25. What amount should Panda report as a gain on restructuring?

- \$0
  > This records the shares at the debt's carrying amount, as in a conversion of convertible bonds. In a troubled debt restructuring settled with equity, the shares are recorded at fair value, and the excess of the debt over that amount is a gain.
- \$110,000
  > This compares the shares' fair value with the \$750,000 principal alone. The carrying amount of the debt settled also includes the \$50,000 of accrued interest.
- [o] \$160,000
  > The \$800,000 carrying amount of the debt, including accrued interest, exceeds the \$640,000 fair value of the shares (40,000 × \$16) by \$160,000.
- \$600,000
  > This records the shares at their \$200,000 par value. Shares issued in a restructuring are recorded at fair value; par value only splits that amount between common stock and additional paid-in capital.

When a debtor settles debt by issuing equity, it records the shares at their fair value on the settlement date, 40,000 × \$16 = \$640,000, and the excess of the debt's carrying amount, including accrued interest, over that fair value is a gain on restructuring: \$800,000 - \$640,000 = \$160,000. The price a year earlier does not matter.

```journal
Dr. Notes payable[l] 750,000
Dr. Interest payable[l] 50,000
    Cr. Common stock[e] 200,000
    Cr. Additional paid-in capital[e] 440,000
    Cr. Gain on restructuring[g] 160,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00447">

On January 1, Year 4, Bear Co., which is not in financial difficulty, and its lender agree to new terms for a \$2,000,000, 8% note issued at par. Bear pays a \$30,000 fee to the lender and \$10,000 to its attorneys. At 8%, the new cash flows, including the fee, have a present value of \$1,750,000. The new note's fair value is \$1,820,000. What amount should Bear recognize as a gain on the change in terms?

- \$0
  > This treats the change as a modification. The present value of the new cash flows is 12.5% below that of the old ones, so the terms are substantially different and the old note is extinguished.
- \$140,000
  > This also deducts the \$10,000 paid to Bear's attorneys. In an extinguishment, costs paid to third parties are issue costs of the new note, not part of the gain or loss.
- [o] \$150,000
  > The old note's \$2,000,000 carrying amount exceeds the new note's \$1,820,000 fair value plus the \$30,000 fee paid to the lender by \$150,000.
- \$180,000
  > This leaves out the \$30,000 fee. In an extinguishment, fees paid to the lender are included in the gain or loss.

Because Bear is not in financial difficulty, the 10% test decides between modification and extinguishment. The note was issued at par, so its remaining cash flows are worth \$2,000,000 at 8%. The new cash flows, including the fee, are worth \$1,750,000, a difference of \$250,000, or 12.5%. That is at least 10%, so the old note is extinguished and the new note is recorded at its \$1,820,000 fair value. The gain is the old carrying amount less the new note's fair value and the fee paid to the lender: \$2,000,000 - \$1,820,000 - \$30,000 = \$150,000. The \$10,000 of attorneys' fees is an issue cost of the new note, deducted from its carrying amount and amortized over its term.

```drawing
id: FIG-FAR-00496
# The old note goes, and the new one comes at fair value
text: A running total: Old note, $2,000,000; new note, at fair value, minus $1,820,000; fee to the lender, minus $30,000; gain, $150,000. The terms changed by 12.5%, past the 10% line.
bridge h=360 $
- (start) Old note | 2000000
- New note, at // fair value | -1820000
- Fee to // the lender | -30000
- (total) Gain | 150000
small The terms changed by 12.5%, past the 10% line.
[phone]
table | Amount
- Old note | $2,000,000
- New note, at fair value | (1,820,000)
- Fee to the lender | (30,000)
- (total) Gain | $150,000
small The terms changed by 12.5%, past the 10% line.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00448">

Kodiak Corp. has \$1,000,000 of convertible bonds with a carrying amount of \$1,020,000. Each \$1,000 bond converts into 25 shares of its \$2 par common stock. To induce early conversion, Kodiak offered \$50 in cash for each bond converted within 30 days, and holders of 800 bonds accepted when the stock traded at \$45 per share. What amount should Kodiak recognize as induced conversion expense?

- \$0
  > This treats the cash as part of an ordinary conversion. Consideration beyond what the original conversion terms provide is an inducement, expensed when the holders accept.
- [o] \$40,000
  > The holders of 800 bonds received the 20,000 shares the original terms provide plus \$50 per bond in cash, and only the cash is extra.
- \$50,000
  > This applies the \$50 to all 1,000 bonds. Only the 800 bonds converted under the offer received it.
- \$124,000
  > This measures the 20,000 shares at their \$900,000 market value and expenses their excess over the converted bonds' \$816,000 carrying amount, along with the cash. Shares issued under the original terms are recorded at the bonds' carrying amount, with no gain or loss.

The offer gives the holders at least the shares issuable under the original terms, so the settlement is an induced conversion. The expense is the fair value of the consideration transferred beyond those shares: 800 × \$50 = \$40,000. The converted bonds' carrying amount, 80% × \$1,020,000 = \$816,000, goes to equity: \$40,000 to common stock for the par value of 20,000 shares (800 × 25) and \$776,000 to additional paid-in capital.

```journal
Dr. Bonds payable[l] 800,000
Dr. Premium on bonds payable[l] 16,000
Dr. Induced conversion expense[x] 40,000
    Cr. Common stock[e] 40,000
    Cr. Additional paid-in capital[e] 776,000
    Cr. Cash[a] 40,000
```

</MultipleChoice>
