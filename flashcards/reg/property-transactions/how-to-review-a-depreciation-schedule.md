---
chapter: reg-how-to-review-a-depreciation-schedule
---

## schedule-roll-forward
title: Rolling the schedule forward
section: how-to-review-a-depreciation-schedule

When a reviewer rolls a depreciation schedule forward, how is ending cost computed, and to what is it agreed?

???

Beginning cost (from last year's final schedule) **+ additions - disposals = ending cost**, which should agree with the **book fixed-asset register**.

An asset sold during the year must come off. An asset on the books but missing from the tax schedule is a deduction nobody is taking.

## placed-in-service-date
title: Placed-in-service date
section: how-to-review-a-depreciation-schedule

Panda Industries orders a machine in September of Year 1, pays for it in October, and receives it in December. Installation and testing finish in January of Year 2. When is it placed in service?

???

**January of Year 2.** An asset is placed in service when it is ready and available for its specific use, not when it is ordered or paid for. Equipment that must be installed is not ready until installation and testing are complete.

An asset that is ready counts even if the business has not started using it.

## forty-percent-test-basis
title: Basis used in the 40% test
section: how-to-review-a-depreciation-schedule

When a reviewer runs the 40% test for the mid-quarter convention, at what amount does each addition count?

???

Its depreciable basis **after** any Section 179 deduction and any personal-use portion, but **before** bonus depreciation.

Leave out buildings, land, intangibles, and assets from earlier years.

## amortization-start-month
title: Month amortization begins
section: how-to-review-a-depreciation-schedule

From which month is a Section 197 intangible amortized, and from which month are start-up and organizational costs amortized?

???

- **Section 197 intangible:** the month it is **acquired**.
- **Start-up and organizational costs:** the month the **business begins**.

## form-4562-tie-out
title: Tying the schedule to the return
section: how-to-review-a-depreciation-schedule

The total on Form 4562 should equal which amounts on a C corporation's Form 1120? Where does amortization go?

???

The **depreciation line plus any depreciation included in cost of goods sold**. The Form 4562 total should also equal the schedule's depreciation and Section 179 total.

Amortization is totaled separately and deducted with **other deductions**.

## validation-check-vs-diagnostic
title: Validation check vs. diagnostic
section: validation-checks-and-diagnostics

In tax software, what is the difference between a validation check and a diagnostic?

???

- **Validation check:** tests whether the return agrees with itself, such as the schedule total against Form 4562.
- **Diagnostic:** flags an input that looks wrong, such as a missing placed-in-service date or a 39-year asset on a half-year convention.

## working-a-message
title: Resolving a software message
section: validation-checks-and-diagnostics

A reviewer traces a software message to the source document and finds a real error. What should the reviewer change, and what should they never do to clear the message?

???

Correct the **input** that caused the problem (the date, class, business-use percentage, or election) and rerun the schedule.

Never override a computed deduction or suppress the message. If the item is right as reported, leave it and write a workpaper note explaining why.

## section-179-last
title: When to correct Section 179
section: validation-checks-and-diagnostics

A depreciation schedule has several errors, one of them in the Section 179 deduction. When should the reviewer correct that one, and why?

???

**Last.** Its business income limit depends on every other deduction, so each other correction changes the limit.

## one-year-vs-two-year-error
title: Amended return vs. Form 3115
section: errors-from-earlier-years

A company never depreciated a machine. How does it correct the error if one return is wrong, and how if two or more consecutive returns are wrong?

???

- **One return:** generally an **amended return** for that year.
- **Two or more consecutive returns:** **Form 3115** with the current year's return. The impermissible method has become a method of accounting, so amending the old returns is not allowed.

## section-481a-timing
title: Section 481(a) adjustment timing
section: errors-from-earlier-years

When a taxpayer changes its depreciation method with Form 3115, over what period is the cumulative §481(a) adjustment taken into account?

???

- **Reduces income** (such as depreciation never claimed): deducted **in full in the year of the change**.
- **Increases income:** generally spread over **four years**.

## allowed-or-allowable
title: Gain after missed depreciation
section: errors-from-earlier-years

Bear Co. sells a machine for \$26,000 that cost \$50,000. It was entitled to \$30,000 of depreciation but claimed only \$18,000 and never corrected the error. What is its gain?

???

**\$6,000.** Basis falls by depreciation **allowed or allowable**: the amount claimed, but never less than the amount the taxpayer was entitled to. Basis is \$50,000 - \$30,000 = \$20,000.

Bear is taxed on depreciation it never deducted.

## missed-section-179
title: Asset not expensed in its first year
section: correcting-a-section-179-election

A company did not expense a machine under Section 179 in Year 1, when it was placed in service. In Year 2, it wishes it had. What can it do?

???

**Amend the Year 1 return**, while that year is still open. The deduction belongs only to the placed-in-service year, so it cannot be claimed on the Year 2 return.

The fix is not Form 3115.

## revoking-first-year-elections
title: Revoking first-year elections
section: correcting-a-section-179-election

Which needs the IRS's consent to revoke: a Section 179 election, or an election out of bonus depreciation?

???

The **election out of bonus depreciation**, which generally can be revoked only with consent.

A Section 179 election can be made, changed, or revoked on an amended return without consent while the year is open. Once revoked, though, it cannot be made again for that property.

## home-office-recovery-period
title: Home office depreciation
section: property-converted-from-personal-use

A sole proprietor converts a room of their home to a regular and exclusive business office. What recovery period and convention apply?

???

**39 years, straight-line, mid-month.** The business part of a home is nonresidential real property, even though the home is residential. The 27.5-year period is for buildings rented out as dwellings.

Depreciation starts from the date of conversion, not the date of purchase, and the land is split out.

## after-listed-property-recapture
title: After listed property recapture
section: business-use-that-falls-to-50-or-less

Business use of a listed vehicle falls to 50% or less, and the owner recaptures the excess depreciation. What happens to the vehicle's basis, and how is it depreciated from then on?

???

The recaptured amount is **added to basis**. From that year on, the vehicle is depreciated under **ADS straight-line**, as if ADS had applied from the start, on each year's own business-use percentage.

The recapture itself is ordinary income, figured on Form 4797.

## parking-lot-eligibility
title: First-year deductions for a parking lot
section: recovery-periods-and-eligibility

A company paves a new parking lot beside its warehouse. Is the cost eligible for bonus depreciation, for Section 179, or for both?

???

**Bonus depreciation only.** Land improvements are 15-year property, within the 20-year limit for bonus, but they do not qualify for Section 179.

## qip-definition
title: Qualified improvement property
section: recovery-periods-and-eligibility

What is qualified improvement property, and which three kinds of work are excluded from it?

???

An improvement to the **interior of a nonresidential building**, made after the building was first placed in service by anyone. It does not include:

1. An enlargement
2. An elevator or escalator
3. The internal structural framework

## section-179-purchase-requirement
title: Section 179 purchase requirement
section: section-179-property-must-be-purchased

Section 179 covers only property acquired by purchase. What four kinds of acquisition do not count as a purchase?

???

1. From certain related persons.
2. From another member of the same controlled group.
3. With a carryover basis, such as a gift or a tax-free contribution to a corporation or partnership.
4. From a decedent.

Used property qualifies, as long as it was purchased.

## section-179-family-members
title: Equipment bought from family
section: section-179-property-must-be-purchased

A sole proprietor buys a used mixer from her brother and a used oven from her mother. Which can she expense under Section 179?

???

**Only the mixer.** For this rule, an individual's family is a spouse, ancestors, and lineal descendants. Brothers and sisters are not on the list.

The oven gets regular MACRS, with no Section 179 and no bonus depreciation.

## covenant-amortization
title: Covenant not to compete
section: amortization-periods

Polar Co. buys a business, and the seller signs a five-year covenant not to compete. Over what period does Polar amortize the cost of the covenant?

???

**15 years.** A covenant signed in connection with buying a business is a Section 197 intangible, however short its own term.

## off-the-shelf-software
title: Off-the-shelf software computation
section: computer-software

In September, a calendar-year company buys off-the-shelf software for \$7,200. It elects out of bonus depreciation and makes no Section 179 election. What is its first-year deduction?

???

**\$800.** Off-the-shelf software is depreciated straight-line over **36 months**, from the month placed in service: \$7,200 ÷ 36 = \$200 a month × 4 months.

It is neither 5-year property nor a 15-year Section 197 intangible, even when it comes with a business.

## mid-quarter-disposition
title: Convention in the year of sale
section: year-of-disposition

A machine placed in service under the mid-quarter convention is sold in May of Year 3. A full third year's depreciation would be \$16,000, and Year 3's additions use the half-year convention. How much is deducted?

???

**\$6,000.** An asset keeps the convention it was placed in service under. A second-quarter disposal gets 4.5 months, or 37.5%: \$16,000 × 37.5%.

The shares for the four quarters are 12.5%, 37.5%, 62.5%, and 87.5%.

## same-year-purchase-and-sale
title: Bought and sold in the same year
section: assets-bought-and-sold-in-the-same-year

Kodiak buys equipment for \$45,000 in March and sells it for \$41,000 in October of the same year. What does Kodiak report?

???

**No depreciation and a \$4,000 loss.** An asset placed in service and disposed of in the same year gets no MACRS and no bonus depreciation, so its basis is still full cost.

It is also left out of the 40% test for the mid-quarter convention.

## idle-vs-abandoned
title: Idle vs. abandoned asset
section: idle-and-abandoned-assets

How does the current year's depreciation differ for a machine that is temporarily idle all year and one that is abandoned during the year?

???

- **Idle:** still in service, so depreciation continues for the full year.
- **Abandoned:** treated as disposed of, so depreciation is limited by its convention. Its remaining adjusted basis is then an **ordinary loss**, because an abandonment is not a sale or exchange.
