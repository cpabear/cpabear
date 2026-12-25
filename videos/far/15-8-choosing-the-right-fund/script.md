---
number: 15.8
title: Governments 2: choosing the right fund
subtitle: Three questions that find it
bear: flag
strip: Whose money is it? | Do customers pay? | What is it for?
---

## One tax bill, one check (hook)

```screen
[left 46]
doc Property tax bill ;; Year 1
- @county Grizzly County | $1,200
- @school School district | $1,800
- @due (total) Total due | $3,000
[right]
big @q Which fund gets the $3,000?
list
- @gen The general fund?
- @part Only for $1,200 of it
```

Here's a property tax bill from Grizzly County. [county] $1,200 is for the county, [school] and $1,800 is for the school district. [due] The homeowner writes one check, for $3,000. [q] So which fund does the county put it in? [gen] The general fund? [part] That's right for $1,200 of it. The rest belongs in a completely different kind of fund. [title] There are eleven types of funds in all. In this video, you'll learn three questions that lead you to the right one.

## Money with strings attached (map)

```screen
# Grizzly County's money comes with strings attached
svg h=570
<g data-at="start+0.4" data-fx="fade">
<path class="gr" d="M22 282C300 240 540 324 860 290S1400 250 1658 292" fill="none" style="stroke:var(--track);stroke-width:44;stroke-linecap:round" />
<path class="gr" d="M400 15C420 110 385 190 405 280M836 292C856 400 826 460 846 555M1212 15C1196 110 1232 190 1214 268" fill="none" style="stroke:var(--track);stroke-width:30;stroke-linecap:round" />
<path class="gr" d="M22 282C300 240 540 324 860 290S1400 250 1658 292" fill="none" style="stroke:#ffffff;stroke-width:4;stroke-dasharray:22 20" />
</g>
<g data-at="police"><g class="icon" transform="translate(153 4) scale(3.5)" style="stroke-width:1.4"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></g><text x="195" y="130" text-anchor="middle" font-weight="500">Police</text></g>
<g data-at="court"><g class="icon" transform="translate(568 4) scale(3.5)" style="stroke-width:1.4"><path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" /></g><text x="610" y="130" text-anchor="middle" font-weight="500">New courthouse</text></g>
<g data-at="school"><g class="icon" transform="translate(988 4) scale(3.5)" style="stroke-width:1.4"><path d="M14 21v-3a2 2 0 0 0-4 0v3" /><path d="M18 4.933V21" /><path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" /><path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" /><path d="M6 4.933V21" /><circle cx="12" cy="9" r="2" /></g><text x="1030" y="130" text-anchor="middle" font-weight="500">School taxes</text></g>
<g data-at="pension"><g class="icon" transform="translate(1408 4) scale(3.5)" style="stroke-width:1.4"><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" /></g><text x="1450" y="130" text-anchor="middle" font-weight="500">Retirement plan</text></g>
<g data-at="roads"><g class="icon" transform="translate(153 366) scale(3.5)" style="stroke-width:1.4"><path d="M16.05 10.966a5 2.5 0 0 1-8.1 0" /><path d="m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04" /><path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" /><path d="M9.194 6.57a5 2.5 0 0 0 5.61 0" /></g><text x="195" y="492" text-anchor="middle" font-weight="500">Road repairs</text></g>
<g data-at="motor"><g class="icon" transform="translate(568 366) scale(3.5)" style="stroke-width:1.4"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></g><text x="610" y="492" text-anchor="middle" font-weight="500">Motor pool</text></g>
<g data-at="cemetery"><g class="icon" transform="translate(988 366) scale(3.5)" style="stroke-width:1.4"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" /><path d="M7 16v6" /><path d="M13 19v3" /><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" /></g><text x="1030" y="492" text-anchor="middle" font-weight="500">Cemetery</text></g>
<g data-at="water"><g class="icon" transform="translate(1408 366) scale(3.5)" style="stroke-width:1.4"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" /><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" /></g><text x="1450" y="492" text-anchor="middle" font-weight="500">Water utility</text></g>
text @fund A **fund** is a self-balancing set of accounts for one pool of money
```

Why does a county need so many funds? Because its money comes with strings attached. [police] Taxes pay for the police. [court] Bonds pay for a new courthouse. [school] The county collects taxes for the school district, [pension] and it looks after its employees' retirement plan. [roads] A state gas tax can be spent only on roads. [motor] The motor pool rents cars to the other departments. [cemetery] A gift takes care of the cemetery. [water] And the water utility sends a bill to every home. [fund] So each pool of money gets a set of books of its own, that has to balance by itself. That's a fund. It's how the county shows that the money went where it was supposed to go.

## Eleven types, three groups (groups)

```screen
# Eleven types of funds, in three groups
buckets
- @fid Fiduciary ;; Held for others ;; @aid CIPPOE
  - **C**ustodial
  - **I**nvestment trust
  - **P**rivate-purpose trust
  - **P**ension and **O**ther **E**mployee benefit trust
- @pro Proprietary ;; Paid for by customers ;; @aid SE
  - Internal **S**ervice
  - **E**nterprise
- @gov Governmental ;; From taxes and grants ;; @aid GRaSPP
  - **G**eneral
  - Special **R**evenue
  - Debt **S**ervice
  - Capital **P**rojects
  - **P**ermanent
```

The eleven types come in three groups. [fid] Fiduciary funds hold money for somebody else. [pro] Proprietary funds run like a business, and their customers pay. [gov] And governmental funds do the government's general work, mostly with taxes and grants. [aid] The bold letters spell the usual memory aids, if you like those. But the exam usually describes an activity, and asks you for its fund. So let's take the groups in this order, with one question for each.

## Question 1: whose money is it? (whose)

```screen
strip 1
strip done 1 @fidu Someone else's: fiduciary
# One check, two funds
stack max=3000 The $3,000 check
- @own gray 1200 $1,200 ;; General fund
- @held green 1800 $1,800 ;; Custodial fund
list
- @never The $1,800 was never the county's money ;; So it is not the county's revenue
- @gw Fiduciary funds stay out of the government-wide statements
--- @trustq
# If there is a trust, ask who it is for
table What it holds | In a trust? | Fund
- @trustq Taxes for the school district | No | Custodial
- @t1 Employees' pensions | Yes | Pension trust
- @t2 Unclaimed property | Yes | Private-purpose trust
- @t3 Other governments' investments | Yes | Investment trust
```

Question one. Whose money is it? Go back to that check. [own] $1,200 is the county's own tax money, and it goes in the general fund. [held] But the other $1,800 belongs to the school district, which is a separate government. The county only holds it until it sends it on. [fidu] That makes it fiduciary, and the fund is a custodial fund. [never] Notice that the $1,800 isn't revenue for the county. [gw] And fiduciary funds are left out of the government-wide statements altogether, because the money belongs to somebody else. [trustq] A custodial fund is for money that isn't held in a trust. If there is a trust, ask who it's for. [t1] For employees' pensions, it's a pension trust fund. [t2] For the owners of unclaimed property, it's a private-purpose trust fund. [t3] And for other governments that share an investment pool, it's an investment trust fund.

## Question 2: do customers pay for it? (customers)

```screen
strip 2
strip done 2 @prop Yes: proprietary
# Who are the customers?
cards
- @water :droplets: Enterprise fund ;; Sells to the public ;; @util The water utility
- @motor :car: Internal service fund ;; Sells to other departments ;; @pool The motor pool
--- @both
# If there are both kinds, the main customer decides
stack max=100 Printing office: internal service fund
- @in green 70 70% ;; County departments
- @in+0.8 gray 30 30% ;; Towns nearby
stack @shift max=100 If the towns buy most of it: enterprise fund
- @shift gray 40 40% ;; County departments
- @shift+0.8 green 60 60% ;; Towns nearby
--- @must
# When it must be an enterprise fund
text Charging the public makes it a choice. Any one of these makes it a rule:
list numbers
- @c1 Its debt is secured only by its own net revenues
- @c2 The law says its fees must recover its costs
- @c3 Its pricing policy sets fees to recover its costs
note @cap Costs include capital costs ;; @golf A golf course whose fees cover only operating costs has a choice.
```

If the money is the county's own, go to question two. Do customers pay for it? If they do, [prop] you're looking at a proprietary fund, and all that's left is to ask who the customers are. [water] If they're the public, it's an enterprise fund. [util] The water utility is one. [motor] If they're the county's other departments, it's an internal service fund. [pool] That's the motor pool, which charges them just enough to recover its costs. [both] What if it's both? Say the county's printing office starts printing for the towns nearby. [in] As long as the county itself is the main customer, which the standards call the predominant participant, it's still an internal service fund. [shift] But if the towns come to buy most of the work, it's an enterprise fund, even if they only pay what it costs. [must] Here's another point the exam tests. When an activity charges the public, a government may use an enterprise fund. When does it have to? When any one of three things is true. [c1] The activity's debt is secured only by its own net revenues. [c2] The law says its fees have to recover its costs. [c3] Or its own pricing policy sets the fees to do that. [cap] And here, costs include capital costs. [golf] So a golf course with fees that cover only its operating costs can go either way.

## Question 3: what is it for? (purpose)

```screen
strip 3
strip done 3 @govt General work: governmental
# What may the money be spent on?
table Purpose | In Grizzly County | Fund
- @cap Building or buying capital assets | New courthouse | Capital projects
- @debt Principal and interest on debt | Courthouse bonds | Debt service
- @other One other purpose | Gas tax for roads | Special revenue
- @gen Anything else | Police | General
--- @two
# One courthouse, two funds
timeline 0..10
- @build span row=2 gray 0..3 Capital projects
- @repay span row=1 green 0..10 Debt service
- @two 0 Bonds issued
- @build+1 3 Courthouse done
- @repay+1.5 10 Bonds repaid
text @asset Neither fund reports the building. The government-wide statements do.
--- @assess
# When the neighbors pay for the sidewalk
text @bld Building it is still a capital projects fund. But who owes the bonds?
flow
- @ob Is the county obligated? ;; In some manner, for the bonds | @no No > Custodial fund ;; It only passes the money on | Yes
- @yes (end) Debt service fund
```

If neither of those fits, [govt] it's a governmental fund, and question three is what the money may be spent on. [cap] Building or buying capital assets, like the courthouse? Capital projects fund. [debt] Principal and interest on general long-term debt? Debt service fund. [other] A specific revenue that's restricted or committed to some other purpose, like the gas tax for roads? Special revenue fund. [gen] And if nothing calls for a separate fund, it's the general fund. That's the default, and every government has exactly one. [two] Watch out for the courthouse, though, because there are two answers. [build] The bond money that builds it goes in a capital projects fund. [repay] The money set aside to pay the bondholders goes in a debt service fund. So read whether the question is about building it, or paying for the bonds. [asset] And neither fund reports the building itself. That's only in the government-wide statements. [assess] Now one twist. Some projects help a single neighborhood, like a new sidewalk, so the owners there repay the bonds, through special assessments on their property. [bld] Building the sidewalk still goes in a capital projects fund. For the bonds, [ob] ask whether the county is obligated in some manner. Does it have to step in if the owners don't pay? [no] If it's not obligated at all, it's only passing money along to the bondholders, so it's a custodial fund. [yes] If it is, it's a debt service fund.

## The gift, and the trap (gift)

```screen
# A gift to the county is the county's own money
[left 46]
doc Gift agreement ;; To Grizzly County
- @gift Investments | $500,000
- @keep (hl@keep) Principal | Keep intact
- @earn Earnings | Cemetery upkeep
small @old A gift for scholarships works the same way
[right]
table What may be spent | Fund
- @perm Only the earnings | Permanent
- @spend The gift itself | Special revenue
note @trap Not a private-purpose trust ;; @never A gift to a government is never fiduciary.
```

That leaves the cemetery, and it's an easy one to get wrong. [gift] Someone gives the county $500,000 of investments. [keep] The principal has to stay intact. [earn] Only the earnings can be spent, on looking after the cemetery. [perm] When only the earnings may be spent, on one of the government's own programs, it's a permanent fund. [spend] If the county could spend the gift itself on the cemetery, it'd be a special revenue fund. [trap] Now, it sounds like a trust, so a private-purpose trust fund looks tempting. But go back to question one. The county received a gift, so it's the county's own money. [never] Under GASB 84, a gift like this is never fiduciary. [old] Older books use a scholarship gift as their example of a private-purpose trust. Don't follow them. It gets the same two answers you see here.

## The whole county on one screen (recap)

```screen
# Name each fund before it appears
svg h=570
<g data-at="start+0.4" data-fx="fade">
<path class="gr" d="M22 282C300 240 540 324 860 290S1400 250 1658 292" fill="none" style="stroke:var(--track);stroke-width:44;stroke-linecap:round" />
<path class="gr" d="M400 15C420 110 385 190 405 280M836 292C856 400 826 460 846 555M1212 15C1196 110 1232 190 1214 268" fill="none" style="stroke:var(--track);stroke-width:30;stroke-linecap:round" />
<path class="gr" d="M22 282C300 240 540 324 860 290S1400 250 1658 292" fill="none" style="stroke:#ffffff;stroke-width:4;stroke-dasharray:22 20" />
</g>
<g><g class="icon" transform="translate(153 4) scale(3.5)" style="stroke-width:1.4"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></g><text class="ax" x="195" y="130" text-anchor="middle">Police</text><g data-at="police" data-hide="1"><text x="195" y="174" text-anchor="middle" font-weight="500">General</text></g></g>
<g><g class="icon" transform="translate(568 4) scale(3.5)" style="stroke-width:1.4"><path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" /></g><text class="ax" x="610" y="130" text-anchor="middle">New courthouse</text><g data-at="court" data-hide="1"><text x="610" y="174" text-anchor="middle" font-weight="500">Capital projects,</text><text x="610" y="218" text-anchor="middle" font-weight="500">then debt service</text></g></g>
<g><g class="icon" transform="translate(988 4) scale(3.5)" style="stroke-width:1.4"><path d="M14 21v-3a2 2 0 0 0-4 0v3" /><path d="M18 4.933V21" /><path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" /><path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" /><path d="M6 4.933V21" /><circle cx="12" cy="9" r="2" /></g><text class="ax" x="1030" y="130" text-anchor="middle">School taxes</text><g data-at="school" data-hide="1"><text x="1030" y="174" text-anchor="middle" font-weight="500">Custodial</text></g></g>
<g><g class="icon" transform="translate(1408 4) scale(3.5)" style="stroke-width:1.4"><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" /></g><text class="ax" x="1450" y="130" text-anchor="middle">Retirement plan</text><g data-at="pension" data-hide="1"><text x="1450" y="174" text-anchor="middle" font-weight="500">Pension trust</text></g></g>
<g><g class="icon" transform="translate(153 366) scale(3.5)" style="stroke-width:1.4"><path d="M16.05 10.966a5 2.5 0 0 1-8.1 0" /><path d="m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04" /><path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" /><path d="M9.194 6.57a5 2.5 0 0 0 5.61 0" /></g><text class="ax" x="195" y="492" text-anchor="middle">Road repairs</text><g data-at="roads" data-hide="1"><text x="195" y="536" text-anchor="middle" font-weight="500">Special revenue</text></g></g>
<g><g class="icon" transform="translate(568 366) scale(3.5)" style="stroke-width:1.4"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></g><text class="ax" x="610" y="492" text-anchor="middle">Motor pool</text><g data-at="motor" data-hide="1"><text x="610" y="536" text-anchor="middle" font-weight="500">Internal service</text></g></g>
<g><g class="icon" transform="translate(988 366) scale(3.5)" style="stroke-width:1.4"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" /><path d="M7 16v6" /><path d="M13 19v3" /><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" /></g><text class="ax" x="1030" y="492" text-anchor="middle">Cemetery</text><g data-at="cemetery" data-hide="1"><text x="1030" y="536" text-anchor="middle" font-weight="500">Permanent</text></g></g>
<g><g class="icon" transform="translate(1408 366) scale(3.5)" style="stroke-width:1.4"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" /><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" /></g><text class="ax" x="1450" y="492" text-anchor="middle">Water utility</text><g data-at="water" data-hide="1"><text x="1450" y="536" text-anchor="middle" font-weight="500">Enterprise</text></g></g>
```

Here's the county again. Try to name each fund before I do. Whose money is it? [school] The school taxes: custodial. [pension] The retirement plan: pension trust. Do customers pay for it? [water] The water utility: enterprise. [motor] The motor pool: internal service. And what is it for? [court] The courthouse: capital projects while they build it, and debt service for the bonds. [roads] The gas tax for roads: special revenue. [cemetery] The cemetery gift: permanent. [police] And the police: general.

## Your turn (question)

Now you try one from the book. Somebody gives Bear City $1,500,000 of investments, and there's an agreement that says how the city can use them. Which fund does the gift go in? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear City: a permanent fund
[left 50]
table Question | Answer
- @w Whose money is it? | The city's own
- @c Do customers pay? | No
- @s What is it for? | Library books
- @p May the gift itself be spent? | No, only the earnings
[right]
answers
- @ok Permanent fund ;; Only the earnings may be spent
- @x1 Private-purpose trust fund ;; The money is not held for others
- @x2 Special revenue fund ;; Only if the gift could be spent
- @x3 General fund ;; Only if no other fund is called for
```

Take the questions in order. [w] Whose money is it? The city received a gift, so it's the city's own. [x1] That rules out the private-purpose trust fund. [c] Do customers pay for it? No. [s] So what is it for? Books for the city's library. [p] And the city can't spend the principal, only the earnings. [ok] That's a permanent fund. [x2] A special revenue fund would be right if the city could spend the gift itself on books. [x3] And the general fund is only for money that doesn't have to be in another fund. This gift does.

## Where to go next (outro)

That's how you find the right fund. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a whole county to sort into funds. [next] In the next video, we'll leave governments behind, and look at what public companies have to file with the SEC. [date] See you there.
