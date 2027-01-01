---
uid: tcp-consolidated-returns
description: "Consolidated tax returns: affiliated groups, consolidated taxable income, and NOL limits. Free TCP chapter with practice questions."
---

# Consolidated Returns

<Picture name="one-basket" />

A parent corporation and its subsidiaries are separate taxpayers, and each could file its own Form 1120. If the parent owns at least 80% of each subsidiary, the group can choose instead to file one **consolidated return** and pay tax on the income of the group as a whole. One member's loss then offsets another member's income in the same year, and a profit earned by selling to another member is not taxed until the group deals with an outsider. In exchange, the group accepts a long set of regulations, a binding election, and joint responsibility for the tax.

The TCP blueprint tests consolidated returns in two tasks. At the **Remembering and Understanding** level: "Recall the requirements for filing a consolidated federal Form 1120" (the U.S. Corporation Income Tax Return). At the **Application** level: "Calculate taxable income for a consolidated federal Form 1120 ... including elimination of intercompany transactions." Expect a multiple-choice question about which corporations can join a group, and a simulation that hands you each member's results and a list of intercompany transactions and asks for consolidated taxable income.

This chapter covers who may file and what the election commits the group to, then the order of the computation and the items the group computes once, on its combined totals. It then turns to consolidated NOLs, including the limits on losses a member brings into the group, and closes with a summary, common traps, and practice questions. The intercompany transaction rules, a worked case that follows a parent and two subsidiaries through 2026 and 2027, and the parent's basis in its subsidiaries' stock are in [Intercompany Transactions in Consolidated Returns](./intercompany-transactions-in-consolidated-returns.md). The single-corporation rules the computation builds on (the DRD, the charitable limits, capital losses, and NOLs) are in REG's [C Corporation](../../reg/taxation-of-entities/c-corporation.md) chapter and TCP's [C Corporations](./c-corporations.md) chapter.

---

## Who May File {/* #who-may-file */}

### The Affiliated Group {/* #the-affiliated-group */}

<Picture name="parent-child" />

Only an **affiliated group** may file a consolidated return. Under §1504(a), an affiliated group is one or more chains of **includible corporations** connected through stock ownership with a **common parent** that is itself an includible corporation, where:

1. The common parent **directly** owns stock with at least **80% of the total voting power and at least 80% of the total value** of at least one other includible corporation.
2. Every other member is owned at the same 80% vote **and** value level by one or more of the other members, directly.

Both tests must be met. Owning 80% of the votes but only 75% of the value is not enough. Plain nonvoting preferred stock is left out of the count, so issuing it to outsiders does not break affiliation. To be left out, the stock must meet all four statutory tests: it is not entitled to vote; it is limited and preferred as to dividends and does not share significantly in the corporation's growth; its redemption and liquidation rights do not exceed its issue price plus a reasonable premium; and it is not convertible into another class of stock. Preferred stock that fails any of them counts in the vote and value tests like common stock.

<Picture name="company-adds" />

Ownership can be combined. If Bear Co. owns 60% of Den Builders Inc. and Cub Supply, a Bear Co. subsidiary, owns another 25%, the members together own 85% and Den Builders is a member. What cannot be combined is ownership by **individuals**. Two corporations owned by the same person are a brother-sister controlled group, but there is no parent corporation, so they cannot file a consolidated return.

An **includible corporation** is any corporation except those listed in §1504(b): tax-exempt organizations, life insurance companies (unless the group elects to include them), **foreign corporations**, RICs and REITs, DISCs, and **S corporations**. A wholly owned foreign subsidiary therefore stays outside the group, although its earnings may still reach the parent through the CFC rules in [C Corporations](./c-corporations.md#controlled-foreign-corporations).

```drawing
id: FIG-TCP-00052
# Den Builders is in, because the members' shares add up
text: Who owns Den Builders Inc. Bear Co. owns 60% and Cub Supply, another member of the group, owns 25%. Together the members own 85%, which passes the 80% mark. Outsiders own the other 15%.
stack max=100 Who owns Den Builders
- (mark) 80 80% needed
- green 60 60% ;; Bear Co.
- green 25 25% ;; Cub Supply
- (hatch) 15 15% ;; Outsiders
```

<MultipleChoice id="MCQ-TCP-00263">

Grizzly Inc., a domestic corporation, owns all of the stock of Cub Supply Inc., also a domestic corporation, and the two file a consolidated return. Grizzly also holds stock in four other corporations, none of which has any preferred stock. Which of the following can be included in the group's consolidated return?

- [o] Den Builders Inc., owned 45% by Grizzly and 40% by Cub Supply
  > Grizzly and Cub Supply are both members, and together they own 85% of Den Builders' vote and value. Ownership by members is combined for the 80% test.
- Salmon Logistics Inc., in which Grizzly holds 85% of the vote and 75% of the value
  > Both tests must be met. Grizzly's 85% of the vote is enough, but 75% of the value falls short of 80%.
- Grizzly GmbH, a German corporation wholly owned by Grizzly
  > Foreign corporations are not includible corporations, however much of their stock the group owns.
- Honey Supply Inc., owned 50% by Grizzly and 50% by Grizzly's sole shareholder
  > Stock owned by an individual never counts toward the 80% test. Members of the group own only 50% of Honey Supply.

An affiliated group is a common parent and the includible corporations that it and the other members own at 80% of both vote and value. Den Builders qualifies because Grizzly (45%) and Cub Supply (40%), both members, together own 85%. Salmon Logistics fails the value test, Grizzly GmbH is a foreign corporation and not includible, and the 50% of Honey Supply held by Grizzly's shareholder is ownership by an individual, which cannot be combined with Grizzly's.

```drawing
id: FIG-TCP-00396
# Shares held by two members add up to 85%
text: A table. Den Builders, Members own: 45% and 40%: 85%; In the group?: Yes. Salmon Logistics, Members own: 85% of votes, 75% of value; In the group?: No. Grizzly GmbH, Members own: 100%, but it is foreign; In the group?: No. Honey Supply, Members own: 50%; In the group?: No.
table Corporation | Members own | In the group?
- Den Builders | 45% and 40%: 85% | __Yes__
- Salmon Logistics | 85% of votes, 75% of value | No
- Grizzly GmbH | 100%, but it is foreign | No
- Honey Supply | 50% | No
[phone]
table Corporation | Owned | In?
- Den Builders | 45% + 40% | __Yes__
- Salmon Logistics | 75% of value | No
- Grizzly GmbH | Foreign | No
- Honey Supply | 50% | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00264">

Bear Co. owns all of the common stock of Den Builders Inc. The common stock has all of the votes and 75% of the value. Unrelated investors own the rest, nonvoting preferred stock. Which of the following terms of the preferred stock would keep Den Builders out of Bear Co.'s affiliated group?

- [o] A right to convert into Den Builders common stock
  > Stock that can be converted into another class is not plain preferred stock. It counts, so Bear Co. owns only 75% of the value, short of 80%.
- A 6% cumulative dividend, paid before any common dividend
  > A fixed, preferred dividend is what makes the stock limited and preferred as to dividends, one of the tests for leaving it out.
- A liquidation preference equal to its issue price
  > Liquidation rights up to the issue price, plus a reasonable premium, are allowed. The stock can still be left out.
- Redemption at its issue price plus a small premium
  > A redemption price that does not exceed the issue price plus a reasonable premium is allowed. The stock can still be left out.

Preferred stock is ignored in the 80% tests only if it is nonvoting, limited and preferred as to dividends without a real share in growth, limited on redemption and liquidation to its issue price plus a reasonable premium, and not convertible. A conversion right lets the holders share in Den Builders' growth, so the stock counts, and Bear Co.'s 75% of the value fails the test. With the other three terms, the preferred stock is left out, Bear Co. owns 100% of the counted stock, and Den Builders is a member.

```drawing
id: FIG-TCP-00397
# A right to convert makes the preferred stock count
text: Bars to compare. Value, if the preferred stock can be converted: 80% needed, 75% (Bear Co.) and 25% (other investors). Value, if it is plain preferred stock, which is ignored: 100% (Bear Co.).
stack max=100 Value, if the preferred stock can be converted
- (mark) 80 80% needed
- green 75 75% ;; Bear Co.
- (hatch) 25 25% ;; Other investors
stack max=100 Value, if it is plain preferred stock, which is ignored
- green 100 100% ;; Bear Co.
```

</MultipleChoice>

### The Election and What It Commits the Group To {/* #the-election-and-what-it-commits-the-group-to */}

Filing a consolidated return is an election that the group makes by filing one. The rules are in the regulations under §1502:

| Requirement | Rule |
|---|---|
| **Consent** | Every corporation that was a member during any part of the first consolidated year must consent. Each subsidiary consents by signing **Form 1122**, Authorization and Consent of Subsidiary Corporation To Be Included in a Consolidated Income Tax Return. Form 1122 is attached only for the first year. A subsidiary that joins the group in a later year is included without one, because the group filed a consolidated return for the year before |
| **Return** | The common parent files one Form 1120 for the group, checks the consolidated return box, and attaches **Form 851**, Affiliations Schedule, every year. Form 851 lists each member, its ownership, and its share of the estimated tax payments |
| **Deadline** | The first consolidated return must be filed by the parent's due date, including extensions. It cannot be withdrawn after that date |
| **Tax year** | Every member uses the **common parent's tax year**. A subsidiary with a different year changes to the parent's year when it joins |
| **Continuing** | Once the group files a consolidated return, it must keep filing them. It can stop only with IRS permission, which is granted for good cause, such as a change in the law with a substantial adverse effect on the group |
| **Agent** | The common parent is the **sole agent** for every member in all matters relating to the group's tax for the year: it files, signs, requests extensions, receives notices, and claims refunds |
| **Liability** | Each corporation that was a member during any part of the year is **severally liable** for the group's entire tax for that year. An agreement among the members cannot reduce that liability |
| **Estimated tax** | After two consecutive consolidated years, the group pays estimated tax as a single corporation |

The Form 1120 shows group totals, net of eliminations, with supporting schedules for each member.

:::tip[Exam Tip]

Remember the two forms by when they are used. **Form 851** goes with every consolidated return. **Form 1122** is a subsidiary's one-time consent, attached only in the group's first consolidated year.

:::

<MultipleChoice id="MCQ-TCP-00265">

Bear Co. and its two wholly owned domestic subsidiaries, Cub Supply Inc. and Kodiak Realty Inc., have always filed separate returns. They file their first consolidated return for 2026. Which forms must Bear Co. attach to the group's 2026 Form 1120?

- Form 851 only
  > Form 851 is needed every year, but in the first consolidated year each subsidiary must also consent on Form 1122.
- Form 1122 for each subsidiary only
  > Each subsidiary's Form 1122 is required in the first year, but so is Form 851, the affiliations schedule, which goes with every consolidated return.
- Form 851, plus Form 1122 for each of the three corporations
  > The common parent does not file Form 1122. It consents by filing the consolidated return; only subsidiaries sign Form 1122.
- [o] Form 851, plus Form 1122 for each subsidiary
  > The first consolidated return needs the affiliations schedule (Form 851) and a consent (Form 1122) from each subsidiary, here Cub Supply and Kodiak Realty.

The group makes the election by filing a consolidated return by Bear Co.'s due date, including extensions. Form 851, which lists the members, their ownership, and their shares of the estimated tax payments, goes with every consolidated return. Form 1122 is each subsidiary's consent, and in the group's first year every subsidiary signs one. For 2027, the group must file a consolidated return again, with Form 851 but without new Forms 1122 for Cub Supply and Kodiak Realty.

```drawing
id: FIG-TCP-00398
# Consent is given once, and the list goes in every year
text: A table. What it is, Form 851: List of the members; Form 1122: A subsidiary's consent. How many, Form 851: One; Form 1122: One for each subsidiary. 2026, the first year, Form 851: Yes; Form 1122: Yes. 2027, Form 851: Yes; Form 1122: No.
table | Form 851 | Form 1122
- What it is | List of the members | A subsidiary's consent
- How many | One | One for each subsidiary
- 2026, the first year | Yes | __Yes__
- 2027 | Yes | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00266">

The IRS assesses a \$120,000 deficiency on the Bear Co. group's 2026 consolidated return. Kodiak Realty Inc. was a member of the group for all of 2026, and its items made up 15% of the group's consolidated taxable income. Under the group's tax-sharing agreement, Kodiak Realty bears 10% of the group's tax. Bear Co., the common parent, has few assets. What is the most the IRS can collect from Kodiak Realty?

- \$0
  > This confuses the parent's role as agent with liability. Bear Co. files and deals with the IRS for the group, but every member is liable for the tax.
- \$12,000
  > This is Kodiak Realty's share under the tax-sharing agreement, 10% × \$120,000. An agreement among members binds them, not the IRS, and cannot reduce a member's liability.
- \$18,000
  > This is Kodiak Realty's share of the group's income, 15% × \$120,000. Liability is not divided by income; each member is liable for the whole tax.
- [o] \$120,000
  > Each corporation that was a member during any part of the year is severally liable for the group's entire tax for that year.

Under the consolidated return regulations, every corporation that was a member of the group during any part of the consolidated return year is severally liable for the group's whole tax for that year. The IRS can collect the full \$120,000 from Kodiak Realty, whatever the tax-sharing agreement says and however much of the group's income Kodiak Realty produced. The agreement matters only between the members, for example to give Kodiak Realty a claim against Bear Co. for the excess.

```drawing
id: FIG-TCP-00399
# An agreement between the members does not bind the IRS
text: Bars to compare. Kodiak Realty's 10% under the agreement: $12,000. Its 15% of the group's income: $18,000. What the IRS can collect from it: $120,000 (all of the deficiency).
stack max=120000 Kodiak Realty's 10% under the agreement
- gray 12000 $12,000
stack max=120000 Its 15% of the group's income
- gray 18000 $18,000
stack max=120000 What the IRS can collect from it
- green 120000 $120,000 ;; All of the deficiency
```

</MultipleChoice>

#### Every Member Is Included {/* #every-member-is-included */}

<Picture name="team" />

The election is made for the group, not corporation by corporation. Once the group files a consolidated return, every includible corporation that is a member at any time during a later year is part of that year's return for the time it is a member. The group cannot leave out a subsidiary because it would rather keep that subsidiary's losses for the subsidiary's own future income, or because a profitable member's income would use up the other members' losses. A corporation that the group buys during the year comes in on the terms in [Members Joining and Leaving](#members-joining-and-leaving) below, from the day after it is bought.

Filing a separate return does not get a member out. If a member of a group that must file a consolidated return files its own return instead, or its income is simply left off the group's return, the member's tax is still computed on a consolidated basis, and whatever was assessed or paid on its separate return is treated as assessed or paid on the consolidated return. A member gets out only by ceasing to be a member, and the group as a whole can stop filing consolidated returns only with the IRS permission described in the table above.

<MultipleChoice id="MCQ-TCP-00267">

The Bear Co. group files calendar-year consolidated returns. At the end of the day on March 31, 2026, Bear Co. buys all of the stock of Sloth Security Inc., a domestic corporation that expects a \$75,000 operating loss for April through December 2026. Which of the following is true?

- Sloth Security may file separately for 2026 and join the group in 2027
  > This lets a new member choose when to join. A corporation becomes a member at the end of the day it is bought, and from the next day its items belong on the group's return.
- Sloth Security may file separately if the IRS consents to its request
  > IRS permission is what a group needs to stop filing consolidated returns altogether. A single member cannot stay out of a group that files them, with or without consent.
- Sloth Security may file separately if it pays its own share of the tax
  > How the members share the tax is a matter for a tax-sharing agreement among them. It does not let a member leave the return, and a separate return would still be taxed on a consolidated basis.
- [o] Sloth Security's loss from April 1 goes on the group's 2026 return
  > A group that files consolidated returns must include every member for the time it is a member, so the loss offsets the other members' 2026 income.

Once the Bear Co. group files consolidated returns, every includible corporation that becomes a member is part of the return from the day after it joins. Sloth Security becomes a member at the end of the day on March 31, so its \$75,000 loss for April through December is included in the group's 2026 return and offsets the other members' income. Its results for January through March go on its own separate return for the short year that ends when it joins. If Sloth Security filed a separate return for April through December anyway, its tax would still be computed on a consolidated basis.

```drawing
id: FIG-TCP-00400
# From the day after it joins, its loss is the group's
text: A timeline. January 1. March 31: Bear Co. buys it. December 31. A period: Own return. A period: Group's return: $75,000 loss.
timeline 0..12
- 0 w=420 January 1
- 3 w=420 __March 31__ ;; Bear Co. buys it
- 12 w=420 December 31
- span gray 0..3 Own return
- span green 3..12 Group's return: $75,000 loss
```

</MultipleChoice>

#### Extensions and Estimated Tax {/* #extensions-and-estimated-tax */}

<Picture name="calendar" />

Two more administrative rules follow from treating the group as one taxpayer.

**Extensions.** The common parent extends the consolidated return for the whole group by filing one Form 7004, Application for Automatic Extension of Time To File Certain Business Income Tax, Information, and Other Returns, by the return's original due date, with a list of every member's name, address, and employer identification number attached. The extension is automatic and runs 6 months, so a calendar-year group's return, due April 15, is extended to October 15. It extends only the time to file: tax not paid by April 15 still bears interest and penalties. A member that must file its own return for a short period, such as a subsidiary that left the group during the year, is not covered by the parent's Form 7004. Its return is due on its own due date, and the member extends that date only with a Form 7004 of its own. There is one exception: if the group files its consolidated return by that due date (including any extension the member obtained), the member's separate return is instead due by the consolidated return's due date, including extensions (Reg. §1.1502-76(c)).

**Estimated tax.** For its first two consolidated return years, a group may pay estimated tax either on a consolidated basis or member by member. Once it has filed consolidated returns for two consecutive years, it must pay estimated tax as if it were a single corporation for each later year, until it returns to separate returns. A group that first files a consolidated return for 2026 may therefore pay either way for 2026 and 2027, and it pays on a consolidated basis from 2028.

<MultipleChoice id="MCQ-TCP-00268">

On August 31, 2026, Bear Co. sells all of the stock of Kodiak Realty Inc., a member of its calendar-year consolidated group. Bear Co. files the group's Form 7004 on April 12, 2027, and its return on September 20, 2027. Kodiak Realty keeps the calendar year and requests no extension. What are the due dates of the group's 2026 return and Kodiak Realty's separate return for September through December 2026, respectively?

- April 15, 2027; April 15, 2027
  > This treats the group's return as unextended, as if each member had to file its own Form 7004. One Form 7004 from the common parent, with the list of members, extends the consolidated return.
- September 15, 2027; April 15, 2027
  > September 15 is the extended due date for a calendar-year partnership or S corporation. A calendar-year C corporation's 6-month extension for a 2026 return runs from April 15 to October 15.
- [o] October 15, 2027; April 15, 2027
  > Bear Co.'s Form 7004 extends the consolidated return 6 months. Kodiak Realty's separate return is not covered by it, Kodiak Realty filed no extension of its own, and the consolidated return was not filed by April 15.
- October 15, 2027; October 15, 2027
  > This lets the parent's extension cover Kodiak Realty's separate return. A member that files its own return for a short period needs its own Form 7004, unless the group files its consolidated return by the member's due date, which Bear Co. did not.

Bear Co., as common parent, extends the group's consolidated return by filing one Form 7004 by the original due date with the list of members, so the 2026 consolidated return, which includes Kodiak Realty's results through August 31, is due October 15, 2027. Kodiak Realty's separate return for September 1 through December 31, 2026, is a short-period return outside the group. The parent's extension does not cover it, and Kodiak Realty filed none, so it is due on its original date, April 15, 2027. Its due date would have moved to the consolidated return's only if the group had filed that return by April 15, 2027; filed on September 20, it was not.

```drawing
id: FIG-TCP-00401
# The group's extension does not cover the member that left
text: A table. Months on the return, The group: Through August; Kodiak Realty: September on. Form 7004, The group: Filed April 12; Kodiak Realty: None. Due in 2027, The group: October 15; Kodiak Realty: April 15.
table | The group | Kodiak Realty
- Months on the return | Through August | September on
- Form 7004 | Filed April 12 | __None__
- (total) Due in 2027 | October 15 | April 15
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00269">

Panda Industries and its wholly owned subsidiary, Panda Retail, filed separate returns through 2025 and will file consolidated returns beginning with 2026. For which years may the group pay its estimated tax member by member rather than on a consolidated basis?

- No year
  > This requires consolidated payments from the start. For its first two consolidated return years, a group may pay either way.
- 2026 only
  > This allows only the first year. The choice covers each of the group's first two consolidated return years.
- [o] 2026 and 2027
  > These are the group's first two consolidated return years. Once it has filed consolidated returns for both, it must pay on a consolidated basis from 2028.
- 2026, 2027, and 2028
  > This adds a third year. After two consecutive consolidated returns, for 2026 and 2027, the payments for every later year must be consolidated.

For its first two consolidated return years, 2026 and 2027, the Panda group may pay estimated tax either on a consolidated basis or separately by member. Having filed consolidated returns for two consecutive years, it must make consolidated payments for 2028 and every later year until it returns to separate returns.

```drawing
id: FIG-TCP-00402
# After two consolidated years, the choice is gone
text: A timeline. January 1, 2026: First consolidated year. January 1, 2028: Third consolidated year. A period: By member, or together. A period: Together only.
timeline 0..4
- 0 w=420 January 1, 2026 ;; First consolidated year
- 2 w=420 January 1, 2028 ;; Third consolidated year
- span green 0..2 By member, or together
- span gray 2..4 Together only
```

</MultipleChoice>

### Members Joining and Leaving {/* #members-joining-and-leaving */}

<Picture name="revolving-door" />

A corporation becomes or stops being a member **at the end of the day** its ownership changes, and its tax year ends at that point. Its income for the part of the year before it joins goes on its own separate return (or another group's consolidated return), and its income from the next day on goes on the group's return. The same split happens in reverse when a member leaves. Unless the parties elect to allocate the year's items ratably by day, each part of the year uses the member's actual results. A new member whose tax year differs from the parent's files a separate return for the short year that ends on the day it joins, and from the next day it uses the common parent's tax year.

<Picture name="leaving" />

Leaving has three further consequences:

- **Deferred intercompany items come due.** Any gain or loss deferred on transactions between the departing member and the rest of the group is taken into account immediately before the member leaves, on the group's return (the acceleration rule, in [Intercompany Transactions in Consolidated Returns](./intercompany-transactions-in-consolidated-returns.md#the-acceleration-rule)).
- **The member takes its share of the losses.** Consolidated NOLs and capital losses that are attributable to the departing member and not used by the group in the year of departure go with it to its separate returns.
- **It cannot come back quickly.** A corporation that leaves generally cannot rejoin the same group's consolidated return until the 61st month beginning after the end of its tax year in which it stopped being a member, unless the IRS waives the rule.

A corporation that joins brings its own NOLs with it, but the group's use of those losses is limited (see [Losses Brought Into the Group](#losses-brought-into-the-group-srly-and-382) below).

```drawing
id: FIG-TCP-00053
# The day a member leaves splits its year in two
text: A member's year when it leaves the group. From January 1 through the end of the day it leaves, its income goes on the group's return, and deferred intercompany items come due. From the next day on, it files its own return. It cannot rejoin the group's return until the 61st month after that tax year, unless the IRS waives the rule.
timeline 0..12 pad=100
- span green 0..4 On the group's return
- span gray 4..12 On its own return
- 0 January 1
- 4 w=440 The day it leaves ;; Deferred items come due
- 12 w=380 The 61st month ;; It may join again
```

<MultipleChoice id="MCQ-TCP-00270">

On September 30, 2026, Bear Co. sells all of the stock of Cub Supply Inc., a member of its calendar-year consolidated group, to an unrelated buyer. Cub Supply still holds land that Bear Co. sold it in 2025 at a \$40,000 gain. Its taxable income is \$90,000 for January 1 through September 30 and \$30,000 for October 1 through December 31, with no ratable allocation election. What total amount of this income and gain is included in the group's 2026 return?

- \$40,000
  > This leaves all of Cub Supply's 2026 income off the group's return. Cub Supply was a member through the end of the day on September 30, so its income through that day belongs on the group's return.
- \$90,000
  > This leaves out the deferred gain. When Cub Supply leaves the group, the matching rule can no longer work, so Bear Co. takes the \$40,000 into account immediately before Cub Supply leaves.
- [o] \$130,000
  > The group's return includes Cub Supply's \$90,000 of income through September 30 and Bear Co.'s \$40,000 deferred gain, accelerated because Cub Supply leaves the group.
- \$160,000
  > This includes Cub Supply's income for the whole year. Its income from October 1 on goes on its own separate return.

Cub Supply stops being a member at the end of the day on September 30, so its year splits there: \$90,000 goes on the group's 2026 return and \$30,000 on Cub Supply's separate return for October through December. Because the member holding the land is leaving the group, Bear Co.'s deferred \$40,000 gain is taken into account immediately before Cub Supply leaves, on the group's return. The group reports \$90,000 + \$40,000 = \$130,000 of these items.

```drawing
id: FIG-TCP-00403
# The day it leaves, the old $40,000 gain comes due
text: A timeline. January 1. September 30: Bear Co.'s $40,000 gain. December 31. A period: Group's return: $90,000. A period: Own: $30,000.
timeline 0..12
- 0 w=420 January 1
- 9 w=420 __September 30__ ;; Bear Co.'s $40,000 gain
- 12 w=420 December 31
- span green 0..9 Group's return: $90,000
- span gray 9..12 Own: $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00271">

On April 30, 2026, Bear Co., whose group files calendar-year consolidated returns, buys all of the stock of Sloth Security Inc., which has a June 30 tax year. Sloth Security's 2026 taxable income is \$40,000 for January 1 through April 30, \$20,000 for May 1 through June 30, and \$70,000 for July 1 through December 31, with no ratable allocation election. What amount of it is included in the group's 2026 return?

- \$20,000
  > This keeps Sloth Security on its June 30 year, so only May and June fall in the group's 2026 return. A member must use the common parent's tax year from the day after it joins.
- \$70,000
  > This starts Sloth Security's membership with its next fiscal year, on July 1. It becomes a member at the end of the day it is bought, so its income from May 1 on is included.
- [o] \$90,000
  > Sloth Security joins at the end of the day on April 30, so its income from May 1 through December 31, \$20,000 + \$70,000, goes on the group's calendar-year return.
- \$130,000
  > This includes Sloth Security's income for all of calendar 2026. Its income through April 30 goes on its own separate return for the short year that ends that day.

A corporation becomes a member at the end of the day its ownership changes, and its tax year ends then. Sloth Security files a separate return for July 1, 2025, through April 30, 2026, which includes the \$40,000 earned in January through April 2026. From May 1 it uses Bear Co.'s calendar year, so the group's 2026 return includes \$20,000 + \$70,000 = \$90,000 of its income.

```drawing
id: FIG-TCP-00404
# From May 1, Sloth Security keeps the group's calendar
text: A timeline. July 1, 2025. April 30, 2026: Joins the group. December 31, 2026. A period: Own return. A period: Group: $20,000 + $70,000.
timeline 0..18
- 0 w=420 July 1, 2025
- 10 w=420 __April 30, 2026__ ;; Joins the group
- 18 w=420 December 31, 2026
- span gray 0..10 Own return
- span green 10..18 Group: $20,000 + $70,000
```

</MultipleChoice>

#### Allocating the Year Ratably {/* #allocating-the-year-ratably */}

<Picture name="weigh-dates" />

Splitting a member's year at the day it joins or leaves normally means closing its books on that day: its actual income through that day goes on one return and its actual income after it on the other. The regulations offer a simpler choice. The member and the common parent of each group involved may make an irrevocable election to allocate the member's items **ratably**. The items for the member's whole original tax year are spread evenly over its days, and each return gets the days that belong to it. The election is available only if the member is not required to change its tax year or its accounting method because it joined or left. Sloth Security in the question above, which had to give up its June 30 year, closes its books instead.

**Extraordinary items** are never spread. Each goes to the day it occurs. They include gains and losses from selling capital assets and §1231 property, income from the discharge of debt, items from settling a tort claim, and compensation deductions connected with the change in membership.

> **Example:** Cub Supply leaves the Bear Co. group at the end of the day on June 30, 2026, and keeps the calendar year, and the parties make the ratable election. Cub Supply's ordinary income for 2026 is \$365,000, or \$1,000 a day. The group's return includes its first 181 days, \$181,000, and Cub Supply's separate return the other 184 days, \$184,000, whatever its actual results were in each part of the year. Cub Supply also sold equipment at a \$50,000 §1231 gain on March 1. That gain is an extraordinary item, so all of it goes on the group's return.

```drawing
id: FIG-TCP-00054
# Income is spread over the days, but the gain is not
text: Cub Supply leaves the Bear Co. group at the end of June 30, 2026. Its $365,000 of ordinary income is spread over the year at $1,000 a day, so $181,000, for 181 days, goes on the group's return and $184,000, for 184 days, goes on its own. Its $50,000 gain of March 1 is never spread: all of it goes on the group's return.
stack max=365000 Ordinary income, at $1,000 a day
- green 181000 $181,000 ;; Group's return, 181 days
- gray 184000 $184,000 ;; Own return, 184 days
stack max=365000 The gain of March 1
- green 50000 $50,000 ;; Group's return, all of it
```

<MultipleChoice id="MCQ-TCP-00272">

On May 31, 2026, Bear Co. sells all of the stock of Kodiak Realty Inc., a member of its calendar-year consolidated group, to an unrelated buyer. Kodiak Realty keeps the calendar year, and its 2026 taxable income, all from ordinary rental operations, is \$73,000, \$36,000 of it earned from January through May. The parties elect to allocate its items ratably. What amount of its income is included in the group's 2026 consolidated return?

- [o] \$30,200
  > With the ratable election, \$73,000 / 365 = \$200 a day, and Kodiak Realty was a member for the 151 days from January 1 through May 31.
- \$36,000
  > This uses Kodiak Realty's actual income through May 31, which is the result without the election. The ratable election spreads the year's items evenly by day.
- \$42,800
  > This is the share for the 214 days from June 1 through December 31, which goes on Kodiak Realty's own separate return.
- \$73,000
  > This includes Kodiak Realty's income for the whole year. It stopped being a member at the end of the day on May 31.

Kodiak Realty stops being a member at the end of the day on May 31, so its 2026 is split into 151 days in the group and 214 days outside it. It keeps the calendar year, so the ratable election is available, and with it the year's \$73,000 of ordinary income is spread at \$200 a day. The group's return includes 151 × \$200 = \$30,200, and Kodiak Realty's separate return includes 214 × \$200 = \$42,800.

```drawing
id: FIG-TCP-00405
# The election counts days, not when the rent was earned
text: Bars to compare. With the election, at $200 a day: $30,200 (group: 151 days) and $42,800 (own return: 214 days). Without it, as earned: $36,000 (group) and $37,000 (own return).
stack max=73000 With the election, at $200 a day
- green 30200 $30,200 ;; Group: 151 days
- gray 42800 $42,800 ;; Own return: 214 days
stack max=73000 Without it, as earned
- gray 36000 $36,000 ;; Group
- gray 37000 $37,000 ;; Own return
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00273">

On April 30, 2026, Grizzly Inc., the parent of a calendar-year consolidated group, buys all of the stock of Salmon Logistics Inc., a calendar-year domestic corporation, and they elect to allocate its items ratably. For 2026, Salmon Logistics has \$365,000 of ordinary operating income and a \$73,000 long-term capital gain on stock sold on November 15. What total amount of these is included in the group's 2026 consolidated return?

- \$120,000
  > This gives the group the 120 days from January 1 through April 30, and so leaves out the November gain too. That is the part of the year before Salmon Logistics joined, which goes on its own separate return.
- \$245,000
  > This leaves out the capital gain. An extraordinary item is not spread, but it still goes on the return that covers the day it occurs.
- \$294,000
  > This spreads the capital gain over the year with the ordinary income. A gain from selling a capital asset is an extraordinary item, assigned to the day it occurs.
- [o] \$318,000
  > The group gets 245 days of ordinary income at \$1,000 a day, plus the whole \$73,000 gain, because the sale took place after Salmon Logistics joined.

Salmon Logistics joins at the end of the day on April 30, so the group's return covers May 1 through December 31, 245 days. Its ordinary income is spread at \$365,000 / 365 = \$1,000 a day, so the group includes \$245,000. The capital gain is an extraordinary item, so it is not spread; it goes to November 15, a day in the group's period. The group includes \$245,000 + \$73,000 = \$318,000, and Salmon Logistics' separate return for January through April includes the other \$120,000.

```drawing
id: FIG-TCP-00406
# The gain goes to one day, and the income to all of them
text: A timeline. January 1. April 30: Joins the group. November 15: $73,000 gain. December 31. A period: Own: $120,000. A period: Group: 245 days, $245,000.
timeline 0..365
- 0 w=420 January 1
- 120 w=420 April 30 ;; Joins the group
- 319 ^ w=420 __November 15__ ;; $73,000 gain
- 365 w=420 December 31
- span gray 0..120 Own: $120,000
- span green 120..365 Group: 245 days, $245,000
```

</MultipleChoice>

### Advantages and Disadvantages {/* #advantages-and-disadvantages */}

<Picture name="scale" />

Most groups that qualify do elect, because the main benefits are large and current:

- **Losses offset income now.** One member's operating loss reduces another member's income in the same year, instead of waiting until the loss member is profitable. One member's capital loss offsets the others' capital gains.
- **Intercompany gains are deferred** until the group sells outside, depreciates the asset, or the member leaves.
- **Intercompany dividends are simply excluded.** (Filing separately, most would get a 100% DRD anyway.)
- **Limits are measured on group income.** The charitable floor and cap, the DRD limit, the §163(j) interest limit, and the 80% NOL limit are computed once, on consolidated amounts, which helps a member with little income of its own.
- **Stock basis tracks the subsidiary's income**, so selling a subsidiary does not tax the same income twice.

The costs are real:

- **The election is binding** and can be dropped only with IRS permission.
- **Intercompany losses are deferred too**, on the same terms as gains.
- **Every member must use the parent's tax year**, and the group must track intercompany items and stock basis for years.
- **Every member is liable for the whole group's tax**, which matters to a buyer of a subsidiary.
- **Acquired losses are restricted** by the SRLY rules and §382, and a member that leaves takes its share of the group's losses with it.

<MultipleChoice id="MCQ-TCP-00274">

Bear Co. and its wholly owned subsidiary Kodiak Realty Inc. have always filed separately. For 2026, Kodiak Realty expects a \$200,000 operating loss, and Bear Co. plans to sell it land with a \$300,000 basis and a \$250,000 value. Which of the following is true if they file a consolidated return for 2026?

- [o] Kodiak Realty's 2026 loss offsets Bear Co.'s 2026 income
  > Filing together lets one member's current loss reduce another member's income in the same year, the main benefit of the election.
- Bear Co. deducts its loss on the land sale in 2026
  > An intercompany loss is deferred, just like a gain, until Kodiak Realty sells the land outside the group or another event triggers it.
- Each member applies the charitable limits to its own income
  > The charitable floor and cap are computed once, on the group's adjusted CTI, not member by member.
- The group may return to separate returns in 2027 at will
  > The election is binding. The group must keep filing consolidated returns unless the IRS permits it to stop.

Consolidation lets Kodiak Realty's 2026 operating loss offset Bear Co.'s 2026 income now, instead of carrying forward as an NOL that only Kodiak Realty could use. The other statements are false for a consolidated return: Bear Co.'s \$50,000 loss on the intercompany land sale is deferred until the land leaves the group, the charitable limits are applied once to group income, and the group must keep filing consolidated returns unless the IRS consents to a change.

```drawing
id: FIG-TCP-00407
# Filing together puts Kodiak Realty's loss to work now
text: A table. Kodiak Realty's $200,000 loss, Separate: Waits for its own income; Consolidated: Offsets Bear Co.'s in 2026. Charitable limits, Separate: For each corporation; Consolidated: Once, for the group. Return for 2027, Separate: Free to choose; Consolidated: Consolidated again.
table | Separate | Consolidated
- Kodiak Realty's $200,000 loss | Waits for its own income | __Offsets Bear Co.'s in 2026__
- Charitable limits | For each corporation | Once, for the group
- Return for 2027 | Free to choose | Consolidated again
[phone]
table | Separate | Together
- $200,000 loss | Waits | __Used now__
- Charitable limits | One each | One in all
- 2027 return | Free choice | Together again
```

</MultipleChoice>

---

## Computing Consolidated Taxable Income {/* #computing-consolidated-taxable-income */}

### The Order of the Computation {/* #the-order-of-the-computation */}

<Picture name="layer-cake" />

The regulations build **consolidated taxable income (CTI)** in layers. Think of it as adding up the members, cleaning out what happened inside the group, and then computing the items that have group-wide limits once, on the totals.

1. **Compute each member's separate taxable income** under the normal corporate rules, but leave out the items in step 3: capital gains and losses, §1231 gains and losses, charitable contributions, the DRD, and NOL deductions.
2. **Adjust for intercompany transactions.** Defer gains and losses on property still inside the group, take into account items deferred in earlier years whose time has come, and exclude intercompany dividends. Intercompany interest, rent, and service fees need no adjustment because the income and deduction offset.
3. **Compute the consolidated items on group totals**: the consolidated net §1231 gain or loss, consolidated capital gain net income, the charitable deduction, the DRD for dividends from corporations outside the group, and the NOL deduction.
4. **Apply the 21% rate** to CTI, and claim credits against the group's tax.

<Picture name="two-books" />

If you studied consolidated financial statements for FAR, steps 1 and 2 will look familiar: the intercompany profit in ending inventory and on land is eliminated in much the same way (see [Consolidated Financial Statements](../../far/special-topics-and-transactions/consolidated-financial-statements.md#intercompany-land-and-depreciable-assets)). The tax rules differ in three ways. The threshold is 80% of vote and value rather than control. There is no noncontrolling interest: a subsidiary that is 85% owned is included in full. And the tax rules defer an intercompany gain by changing when the selling member reports it, not by restating the buyer's basis.

```drawing
id: FIG-TCP-00055
# The limits come last, on the group's totals
text: Four steps to the tax on a consolidated return. First, each member's income is computed by itself. Second, dealings inside the group come out. Third, the charitable, dividend, and loss limits are applied once, to the group's totals. Fourth, the result is taxed at 21%.
svg h=380
<picture name="office" x="190" y="160" width="160" height="160" /><picture name="coin-swap" x="623" y="160" width="160" height="160" /><picture name="three-gates" x="1057" y="160" width="160" height="160" /><picture name="government" x="1490" y="160" width="160" height="160" />
<trail y="220" stops="190, 623, 1057, 1490" />
<text x="190" y="308" text-anchor="middle"><tspan x="190" font-weight="500">Each member</tspan><tspan class="ax" x="190" dy="46">By itself</tspan></text>
<text x="623" y="308" text-anchor="middle"><tspan x="623" font-weight="500">Inside dealings</tspan><tspan class="ax" x="623" dy="46">Come out</tspan></text>
<text x="1057" y="308" text-anchor="middle"><tspan x="1057" font-weight="500">Items with limits</tspan><tspan class="ax" x="1057" dy="46">Once, for the group</tspan></text>
<text x="1490" y="308" text-anchor="middle"><tspan x="1490" font-weight="500">Tax</tspan><tspan class="ax" x="1490" dy="46">At 21%</tspan></text>
[phone]
cards h=190
- ![office] Each member ;; By itself
- ![coin-swap] Inside dealings ;; Come out
- ![three-gates] Items with limits ;; Once, for the group
- ![government] Tax ;; At 21%
```

<MultipleChoice id="MCQ-TCP-00275">

Grizzly Inc. owns 85% of the vote and value of Den Builders Inc.; unrelated individuals own the rest. The two domestic corporations file a consolidated return for 2026. Computed as if each filed alone, Grizzly's taxable income is \$500,000 and Den Builders' is \$200,000. Grizzly's figure includes \$25,000 of interest on a loan to Den Builders, which Den Builders deducted. There are no other intercompany transactions and no consolidated items. What is the group's 2026 CTI?

- \$670,000
  > This includes only 85% of Den Builders' income, as consolidated financial statements would before a noncontrolling interest. A consolidated return includes each member's income in full.
- \$675,000
  > This removes Grizzly's interest income but keeps Den Builders' deduction. Intercompany interest cancels out by itself, so neither side is removed.
- [o] \$700,000
  > Both members' income is included in full, and the intercompany interest needs no adjustment because Grizzly's income and Den Builders' deduction offset.
- \$725,000
  > This adds back Den Builders' interest deduction but keeps Grizzly's interest income. Removing only one side of an intercompany payment misstates CTI.

A consolidated return has no noncontrolling interest: an 85%-owned member's taxable income is included in full, even though outsiders own 15% of it. Intercompany interest is income to Grizzly and a deduction to Den Builders in the same year, so the two cancel without any entry. CTI is \$500,000 + \$200,000 = \$700,000.

```drawing
id: FIG-TCP-00408
# All of Den Builders' income counts, outsiders' 15% too
text: A bar. The group's CTI: $700,000: $500,000 (Grizzly), $170,000 (Grizzly's 85% of Den Builders) and $30,000 (the 15%).
stack max=760000 The group's CTI: $700,000
- gray 500000 $500,000 ;; Grizzly
- green 170000 $170,000 ;; Grizzly's 85% of // Den Builders
- green 30000 $30,000 ;; The 15%
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00276">

Cub Supply Inc. files a consolidated return for 2026 with its parent, Bear Co. Cub Supply has \$300,000 of operating income, a \$40,000 dividend from Polar Inc., a domestic corporation in which it owns 25%, a \$15,000 Section 1231 gain, and \$12,000 of charitable contributions, none involving another member. In the first step of the consolidated computation, what is Cub Supply's separate taxable income?

- \$300,000
  > This leaves out the dividend. Only the DRD waits for the group computation; the dividend itself is gross income and belongs in separate taxable income.
- \$314,000
  > This subtracts the 65% DRD on the Polar dividend, \$26,000. The DRD is a consolidated item, computed in step 3 on group totals.
- \$328,000
  > This deducts the \$12,000 of contributions. The members' contributions are added together and deducted on group totals, against the group's floor and cap.
- [o] \$340,000
  > Operating income plus the \$40,000 dividend. The §1231 gain, the contributions, and the DRD are left out until step 3.

Separate taxable income is computed under the normal corporate rules, but without the items that have group-wide limits: capital and §1231 gains and losses, charitable contributions, the DRD, and NOL deductions. The dividend is ordinary gross income, so it stays in; only the DRD on it waits. Cub Supply's separate taxable income is \$300,000 + \$40,000 = \$340,000. In step 3, its §1231 gain is netted with the other members' §1231 items, its contributions join the group's charitable computation, and the group claims the 65% DRD on the Polar dividend.

```drawing
id: FIG-TCP-00409
# Items with limits wait for the group's totals
text: A table. Operating income, Step 1: $300,000. Polar dividend, Step 1: 40,000. Deduction for it, 65%, Later: ($26,000). Section 1231 gain, Later: 15,000. Contributions, Later: (12,000). Separate taxable income, Step 1: $340,000.
table Cub Supply's items | Step 1 | Later
- Operating income | $300,000 |
- Polar dividend | 40,000 |
- Deduction for it, 65% | | ($26,000)
- Section 1231 gain | | 15,000
- Contributions | | (12,000)
- (total) Separate taxable income | $340,000 |
```

</MultipleChoice>

### Items Computed for the Group as a Whole {/* #items-computed-for-the-group-as-a-whole */}

| Item | How the group computes it |
|---|---|
| **§1231 gains and losses** | All members' §1231 items are netted. A net gain is treated as long-term capital gain (subject to the 5-year lookback on the group's prior net §1231 losses); a net loss is ordinary |
| **Capital gains and losses** | All members' capital gains and losses, plus any net §1231 gain, are netted. A consolidated net capital loss cannot offset ordinary income; it carries back 3 years and forward 5 as short-term |
| **Charitable contributions** | All members' contributions are added together and deducted above a **1% floor** and up to a **10% cap** of adjusted CTI |
| **DRD** | Dividends from corporations outside the group get the usual 50% or 65% DRD, with the taxable income limit measured on CTI |
| **NOL deduction** | Consolidated NOL carryforwards are deducted up to **80%** of CTI computed before the NOL deduction |

**Adjusted CTI**, the base for the charitable floor and cap, is CTI computed before the charitable deduction, the DRD, and any NOL or capital loss carryback. A carryforward is not left out, so a consolidated NOL carryforward reduces the base. The 1% floor comes from the One Big Beautiful Bill Act (OBBBA, P.L. 119-21) and applies to tax years beginning after December 31, 2025. The regulation for groups applies the corporate charitable percentage limits, which now contain both the floor and the cap, to adjusted CTI, so a group meets its floor once, on its combined income. The single-corporation versions of these rules, with examples, are in REG's [C Corporation](../../reg/taxation-of-entities/c-corporation.md#charitable-contributions) chapter, including [the order in which the charitable deduction and the DRD are computed](../../reg/taxation-of-entities/c-corporation.md#putting-it-together).

Two other OBBBA changes reach a consolidated computation. The **§163(j)** limit on business interest is computed once for the group, on consolidated adjusted taxable income, which for tax years beginning after 2024 again adds back depreciation and amortization; interest on loans between members is ignored for this purpose. And while OBBBA made **100% bonus depreciation** permanent for property acquired after January 19, 2025, a member that buys used property from another member cannot claim it, because property acquired from a member of the same controlled group does not qualify.

<MultipleChoice id="MCQ-TCP-00277">

Panda Industries and its wholly owned subsidiary Panda Retail file a consolidated return for 2026. The group's adjusted CTI is \$1,800,000: Panda Industries' items contribute \$1,900,000, and Panda Retail's items are a \$100,000 loss. Panda Industries gives \$90,000 in cash to public charities, and Panda Retail gives \$40,000. What is the group's 2026 charitable contribution deduction?

- \$71,000
  > This applies the limits member by member: Panda Industries deducts \$90,000 less a \$19,000 floor, and Panda Retail, with a loss, deducts nothing. A group applies the limits once, to adjusted CTI.
- [o] \$112,000
  > The group's \$130,000 of contributions is below the \$180,000 cap (10% of adjusted CTI), and the floor is 1% of \$1,800,000, or \$18,000.
- \$121,000
  > This subtracts a 0.5% floor of \$9,000. That is the individual floor; a corporation's floor is 1% of taxable income, here of adjusted CTI.
- \$130,000
  > This leaves out the 1% floor that applies to corporations starting in 2026.

Charitable contributions are a consolidated item. The members' gifts are added together (\$130,000) and tested against limits based on the group's adjusted CTI of \$1,800,000: a 1% floor of \$18,000 and a 10% cap of \$180,000. The contributions are under the cap, so the group deducts \$130,000 - \$18,000 = \$112,000. Panda Retail's loss does not keep its gifts from counting, because the limits look at the group's income, not the member's.

```drawing
id: FIG-TCP-00410
# One floor and one cap for the whole group
text: Bars to compare. Gifts of both members: $130,000: $18,000 (1% floor) and $112,000 (deducted). The cap: 10% of $1,800,000: $180,000.
stack max=180000 Gifts of both members: $130,000
- (hatch) 18000 $18,000 ;; 1% floor
- green 112000 $112,000 ;; Deducted
stack max=180000 The cap: 10% of $1,800,000
- gray 180000 $180,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00278">

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026. Their ordinary taxable income is \$400,000, \$200,000, and \$0, respectively. Bear Co. also has a \$30,000 long-term capital loss, Cub Supply a \$10,000 long-term capital gain, and Kodiak Realty a \$15,000 Section 1231 loss, all with outside parties. The group has no carryovers. What is the group's 2026 CTI?

- \$565,000
  > This deducts the group's \$20,000 net capital loss against ordinary income. A consolidated net capital loss cannot offset ordinary income; it carries back 3 years and forward 5.
- [o] \$585,000
  > The \$15,000 net §1231 loss is ordinary and reduces CTI, and the group's capital items net to a \$20,000 loss that is not deductible: \$600,000 - \$15,000.
- \$595,000
  > This nets capital items member by member, so Cub Supply's \$10,000 gain is taxed while Bear Co.'s loss is not deducted. The group nets all members' capital gains and losses together.
- \$600,000
  > This treats the §1231 loss as a capital loss. A net §1231 loss is ordinary, so it reduces ordinary income.

Capital and §1231 items are consolidated items, netted across all members. The group's only §1231 item is Kodiak Realty's \$15,000 loss, a net §1231 loss and therefore ordinary. The capital items net to a \$20,000 loss (\$10,000 - \$30,000), which absorbs Cub Supply's gain but cannot reduce ordinary income; it carries back 3 years and forward 5 as a short-term capital loss. CTI is \$400,000 + \$200,000 - \$15,000 = \$585,000.

```drawing
id: FIG-TCP-00411
# The Section 1231 loss counts now, and the capital loss waits
text: A table. Bear Co., Ordinary: $400,000; Capital: ($30,000). Cub Supply, Ordinary: 200,000; Capital: 10,000. Kodiak Realty, Ordinary: (15,000); Capital: 0. Group, Ordinary: $585,000; Capital: ($20,000). The $20,000 carries back 3 years and forward 5.
table | Ordinary | Capital
- Bear Co. | $400,000 | ($30,000)
- Cub Supply | 200,000 | 10,000
- Kodiak Realty | __(15,000)__ | 0
- (total) Group | $585,000 | ($20,000)
small The $20,000 carries back 3 years and forward 5.
```

</MultipleChoice>

#### The Business Interest Limit {/* #the-business-interest-limit */}

<Picture name="height-bar" />

The §163(j) limit works for a group the way the charitable limits do: it is computed once, on group totals, rather than member by member. First, the group decides whether the limit applies at all. The small business exemption turns on average annual gross receipts, and the receipts of all the members are combined for that test, so a group cannot escape the limit by spreading its business among small subsidiaries.

If the limit applies, the group may deduct business interest expense up to its **business interest income plus 30% of its adjusted taxable income (ATI)**. Each figure is the total for all members, and interest on loans between members is left out of all three: it is neither business interest expense nor business interest income, and it does not change ATI. ATI is, broadly, CTI computed without business interest expense or income, the NOL deduction, depreciation, and amortization. Interest that the limit disallows carries forward indefinitely and is treated as business interest expense in the next year.

> **Example:** The Panda group's 2026 ATI is \$2,000,000. Panda Retail pays \$700,000 of interest to a bank and \$100,000 to Panda Industries on an intercompany loan, and Panda Industries earns \$20,000 of interest on customer installment accounts. The intercompany \$100,000 is ignored on both sides. The limit is \$20,000 + 30% × \$2,000,000 = \$620,000, so the group deducts \$620,000 of the bank interest and carries forward the other \$80,000.

<MultipleChoice id="MCQ-TCP-00279">

The Bear Co. group, which is subject to the business interest expense limitation, has 2026 ATI of \$1,500,000, including \$200,000 from Kodiak Realty Inc. Kodiak Realty pays interest of \$480,000 to a bank and \$40,000 to Bear Co. The group's only other interest is \$10,000 that Bear Co. earns on customer accounts receivable. What amount of business interest expense may the group deduct for 2026?

- \$60,000
  > This applies the limit to Kodiak Realty alone, 30% × \$200,000. The group computes one limit on the totals for all members.
- \$450,000
  > This leaves out the \$10,000 of business interest income, which is added to 30% of ATI in the limit.
- [o] \$460,000
  > The limit is \$10,000 + 30% × \$1,500,000, which is less than the \$480,000 of interest the group pays to the bank.
- \$500,000
  > This counts the \$40,000 intercompany interest as both business interest expense and business interest income. Interest between members is ignored on both sides.

The group computes one §163(j) limit. The intercompany interest is ignored, so the group's business interest expense is the \$480,000 paid to the bank and its business interest income is Bear Co.'s \$10,000. The limit is \$10,000 + 30% × \$1,500,000 = \$460,000, so the group deducts \$460,000 and carries the other \$20,000 forward to 2027. Kodiak Realty's own ATI does not matter, because the limit is computed on the group's totals.

```drawing
id: FIG-TCP-00412
# One limit, on the group's totals
text: Bars to compare. Limit: $460,000: $450,000 (30% of ATI of $1,500,000) and $10,000 (interest earned). Interest to the bank: $480,000: $460,000 (deducted) and $20,000 (to 2027). The $40,000 that Kodiak Realty pays Bear Co. is ignored.
stack max=520000 Limit: $460,000
- gray 450000 $450,000 ;; 30% of ATI of $1,500,000
- gray 10000 $10,000 ;; Interest // earned
stack max=520000 Interest to the bank: $480,000
- green 460000 $460,000 ;; Deducted
- (hatch) 20000 $20,000 ;; To 2027
small The $40,000 that Kodiak Realty pays Bear Co. is ignored.
```

</MultipleChoice>

---

## Consolidated Net Operating Losses {/* #consolidated-net-operating-losses */}

### The CNOL and the 80% Limit {/* #the-cnol-and-the-80-limit */}

<Picture name="waiting-suitcase" />

If the group's deductions exceed its income, the result is a **consolidated net operating loss (CNOL)**. It follows the single-corporation NOL rules in [C Corporations](./c-corporations.md#net-operating-losses): for a loss arising after 2017, no carryback (except for farming losses), an indefinite carryforward, and a deduction limited to **80% of CTI** computed before the NOL deduction (see [Carryforward and the 80% Limit](./c-corporations.md#carryforward-and-the-80-limit)).

The CNOL belongs to the group, but it is also **attributed to the members** that produced it, in proportion to their separate losses. The attribution matters when a member leaves, because the departing member takes its share with it.

> **Example:** In 2025, Panda Industries has \$100,000 of income and its subsidiary Panda Retail has a \$500,000 loss, so the Panda group has a **\$400,000** CNOL. Panda Retail is the only member with a loss, so the whole CNOL is attributed to it. In 2026, the group's CTI before the NOL deduction is \$300,000. The deduction is limited to 80% × \$300,000 = **\$240,000**, so CTI is \$60,000 and the tax is \$12,600. The remaining **\$160,000** carries forward to 2027. If Panda Industries sold Panda Retail's stock, Panda Retail would take whatever part of the \$160,000 the group had not used in the year of the sale.

```drawing
id: FIG-TCP-00056
# A $400,000 loss still leaves $60,000 to tax
text: The Panda group's $400,000 loss of 2025 and its $300,000 of income in 2026, on one scale. The loss may cover 80% of the income, or $240,000, so $60,000 is taxed. The other $160,000 of the loss carries forward to 2027.
stack max=400000 The loss of 2025: $400,000
- green 240000 $240,000 ;; Deducted in 2026
- (hatch) 160000 $160,000 ;; Carried to 2027
stack max=400000 The income of 2026: $300,000
- green 240000 $240,000 ;; Covered by the loss
- dark 60000 $60,000 ;; Taxed
```

When more than one member has a loss, the CNOL is split among them by their **separate NOLs**, each computed from that member's own items as if it were the only member. A member with income gets no share, and its income does not reduce any one member's portion; it reduces the CNOL as a whole.

<MultipleChoice id="MCQ-TCP-00280">

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026, the group's first loss year. Bear Co. has \$120,000 of taxable income, and Cub Supply and Kodiak Realty have operating losses of \$300,000 and \$100,000. On December 31, 2026, Bear Co. sells all of the Cub Supply stock to an unrelated buyer. What amount of the 2026 CNOL does Cub Supply carry to 2027?

- \$140,000
  > This splits the \$280,000 CNOL equally between the two loss members. It is apportioned by their separate losses, 3 to 1.
- \$180,000
  > This nets all of Bear Co.'s income against Cub Supply's loss. Bear Co.'s income reduces the CNOL as a whole, which is then shared by the loss members in proportion to their separate losses.
- [o] \$210,000
  > The CNOL is \$120,000 - \$300,000 - \$100,000 = (\$280,000), and Cub Supply's share is \$300,000 / \$400,000 of it.
- \$300,000
  > This is Cub Supply's whole separate loss. Part of it was absorbed by Bear Co.'s income in the consolidated computation, so only its share of the \$280,000 CNOL remains.

The group's 2026 CNOL is \$280,000. It is attributed to the members with separate NOLs in proportion to them: Cub Supply \$300,000 / \$400,000 × \$280,000 = \$210,000, and Kodiak Realty \$70,000. The group cannot use a 2026 loss in 2026, and a post-2017 CNOL cannot be carried back, so when Cub Supply leaves at the end of 2026, it takes its full \$210,000 share to its separate return years, starting with 2027.

```drawing
id: FIG-TCP-00413
# Bear Co.'s income takes the same share of both losses
text: Bars to compare. Cub Supply's loss: $300,000: $90,000 (offsets Bear Co.'s income) and $210,000 (goes with Cub Supply). Kodiak Realty's loss: $100,000: $30,000 (offset too) and $70,000 (stays).
stack max=300000 Cub Supply's loss: $300,000
- (hatch) 90000 $90,000 ;; Offsets Bear Co.'s income
- green 210000 $210,000 ;; Goes with Cub Supply
stack max=300000 Kodiak Realty's loss: $100,000
- (hatch) 30000 $30,000 ;; Offset // too
- gray 70000 $70,000 ;; Stays
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00281">

Panda Industries and its wholly owned subsidiary Panda Retail have filed consolidated returns every year since 2015. The group has a \$600,000 CNOL from 2024, all of it attributed to Panda Retail. In 2026, the group's CTI before the NOL deduction is \$350,000, of which Panda Retail's items contribute \$25,000. What is the group's 2026 NOL deduction?

- \$20,000
  > This limits the deduction to 80% of Panda Retail's own contribution to CTI, the SRLY rule. That rule applies to losses a member brings into the group, not to a CNOL the group itself incurred.
- \$25,000
  > This limits the deduction to Panda Retail's own income. A CNOL belongs to the group and offsets all members' income; attribution matters when a member leaves.
- [o] \$280,000
  > The CNOL is a group loss, deducted against the group's CTI up to the 80% limit: 80% × \$350,000.
- \$350,000
  > This leaves out the 80% limit. A CNOL arising after 2017 can offset only 80% of CTI computed before the NOL deduction.

The 2024 loss arose while Panda Retail was a member, so it is the group's CNOL. Attributing it to Panda Retail matters only if Panda Retail leaves; while it stays, the CNOL offsets the income of every member. The deduction is limited to 80% of CTI before the NOL deduction, 80% × \$350,000 = \$280,000. CTI is \$70,000, and \$320,000 of the CNOL carries forward to 2027.

```drawing
id: FIG-TCP-00414
# While Panda Retail stays, its loss covers everyone's income
text: Bars to compare. 2026 income, by member: $350,000: $325,000 (Panda Industries) and $25,000 (Retail). What the 2024 loss covers: 80% of all of it: $280,000 (deducted) and $70,000 (taxed).
stack max=350000 2026 income, by member: $350,000
- gray 325000 $325,000 ;; Panda Industries
- dark 25000 $25,000 ;; Retail
stack max=350000 What the 2024 loss covers: 80% of all of it
- green 280000 $280,000 ;; Deducted
- gray 70000 $70,000 ;; Taxed
```

</MultipleChoice>

### Losses Brought Into the Group: SRLY and §382 {/* #losses-brought-into-the-group-srly-and-382 */}

<Picture name="moving" />

A group cannot buy a loss corporation and use its old NOLs freely against the group's income. Two rules limit losses that a member brings with it.

The **separate return limitation year (SRLY)** rule applies to a loss that arose in a year when the member was not part of the group. The group may deduct that loss only to the extent of the loss member's own **cumulative contribution** to CTI since it joined, in effect only against income the loss member itself earns inside the group. For a loss arising after 2017, the 80% limit applies to that contribution too.

**Section 382** applies when a loss corporation has an **ownership change**, an increase of more than 50 percentage points in ownership by 5% shareholders within three years. It caps the annual use of pre-change losses at the value of the loss corporation's stock times the long-term tax-exempt rate (see [Section 382](./c-corporations.md#section-382-nols-after-an-ownership-change)).

When a group buys 80% or more of a loss corporation at once, the purchase is both a SRLY event and an ownership change. Under the **overlap rule**, if the corporation joins the group within six months of an ownership change, only §382 applies. SRLY matters on its own mainly when a corporation joins the group without an ownership change, for example when a parent that has long held a majority stake buys enough more to reach 80%.

> **Example:** Grizzly Inc. has owned 70% of Sun Bear Sporting Inc. since 2019. At the close of December 31, 2025, it buys another 15%, so Sun Bear Sporting joins the Grizzly group for 2026. Grizzly's ownership rose only 15 points within three years, so there is no ownership change and §382 does not apply. Sun Bear Sporting has a \$300,000 NOL from 2024, a SRLY.
>
> In 2026, the Grizzly group's CTI before the NOL deduction is \$900,000, of which Sun Bear Sporting's items contribute \$100,000. The SRLY limit is 80% × \$100,000 = **\$80,000**. The group's own 80% limit (\$720,000) is not the constraint. The group deducts \$80,000 of Sun Bear Sporting's NOL, so CTI is \$820,000 and the tax is \$172,200. The other **\$220,000** carries forward, still usable only against future income from Sun Bear Sporting.

```drawing
id: FIG-TCP-00057
# Only its own income can use the loss it brought
text: Sun Bear Sporting's $100,000 of income in the Grizzly group in 2026 and its $300,000 loss of 2024, on one scale. The group may deduct the old loss only up to 80% of Sun Bear Sporting's own income, or $80,000. The other $20,000 of its income is taxed, and $220,000 of the loss carries forward.
stack max=300000 What it earns in the group: $100,000
- green 80000 $80,000 ;; 80%, the limit
- gray 20000 $20,000 ;; Taxed
stack max=300000 The loss it brought: $300,000
- green 80000 $80,000 ;; Deducted
- (hatch) 220000 $220,000 ;; Carried forward
```

<MultipleChoice id="MCQ-TCP-00282">

Panda Industries has owned 75% of Honey Supply Inc. since 2020. At the close of December 31, 2025, it buys another 10%, and Honey Supply joins the Panda group for 2026. Panda's ownership rose only 10 points within three years, so there is no ownership change. Honey Supply brings a \$400,000 NOL from 2024. In 2026, the group's CTI before the NOL deduction is \$1,000,000, of which Honey Supply's items contribute \$150,000. What is the group's 2026 CTI?

- \$600,000
  > This deducts the whole \$400,000 NOL as if it were the group's own loss. Honey Supply's NOL arose before it joined the group, so it is a SRLY loss.
- \$680,000
  > This deducts 80% of the NOL, \$320,000. The 80% limit applies to income, here Honey Supply's \$150,000 contribution to CTI, not to the loss.
- \$850,000
  > This limits the deduction to Honey Supply's \$150,000 contribution but leaves out the 80% limit, which applies to that contribution for a loss arising after 2017.
- [o] \$880,000
  > The SRLY limit is 80% × \$150,000 = \$120,000, well under the group's own 80% limit of \$800,000, so CTI is \$1,000,000 - \$120,000.

Because Honey Supply joined without an ownership change, the SRLY rule, not §382, limits its NOL. The group can deduct the loss only against Honey Supply's own contribution to CTI, \$150,000, and only 80% of it because the loss arose after 2017: \$120,000. CTI is \$880,000, and the other \$280,000 of the NOL carries forward, still usable only against Honey Supply's future income in the group.

```drawing
id: FIG-TCP-00415
# Honey Supply's old loss reaches only its own income
text: Bars to compare. The NOL from 2024: $400,000: $120,000 (deducted) and $280,000 (carried to 2027). Honey Supply's 2026 income: $150,000: $120,000 (80%, at most) and $30,000 (taxed). The other members' $850,000 is out of its reach.
stack max=400000 The NOL from 2024: $400,000
- green 120000 $120,000 ;; Deducted
- (hatch) 280000 $280,000 ;; Carried to 2027
stack max=400000 Honey Supply's 2026 income: $150,000
- green 120000 $120,000 ;; 80%, at most
- gray 30000 $30,000 ;; Taxed
small The other members' $850,000 is out of its reach.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00283">

At the close of December 31, 2025, Grizzly Inc. buys all of the stock of Salmon Logistics Inc., which joins the Grizzly group for 2026. Salmon Logistics has a \$900,000 NOL from 2023. Its stock was worth \$4,000,000 immediately before the purchase, and the long-term tax-exempt rate is 3.5%. In 2026, the group's CTI before the NOL deduction is \$1,000,000, of which Salmon Logistics' items contribute \$100,000. What is the group's 2026 CTI?

- [o] \$860,000
  > The purchase is an ownership change, and Salmon Logistics joined at the same time, so only §382 applies: \$4,000,000 × 3.5% = \$140,000, under the group's 80% limit of \$800,000.
- \$888,000
  > This takes 80% of the \$140,000 §382 limitation. The 80% limit applies to income, here the group's \$1,000,000, not to the §382 amount.
- \$900,000
  > This limits the deduction to Salmon Logistics' \$100,000 contribution to CTI, a SRLY limit, and leaves out the 80% limit as well. Under the overlap rule, the SRLY limit does not apply at all.
- \$920,000
  > This applies the SRLY limit, 80% × \$100,000. Because Salmon Logistics joined the group within six months of an ownership change, the overlap rule turns off the SRLY limit, and only §382 applies.

Buying all of Salmon Logistics' stock is both an ownership change under §382 and a SRLY event. Because the two happen within six months of each other, the overlap rule applies only §382. The §382 limitation is \$140,000, less than 80% of the group's CTI, so the group deducts \$140,000, more than the \$80,000 the SRLY limit would have allowed. CTI is \$1,000,000 - \$140,000 = \$860,000, and \$760,000 of the NOL carries forward.

```drawing
id: FIG-TCP-00416
# Both events on one day leave only the Section 382 limit
text: Questions in order. Was there an ownership change? If no: SRLY limit: $80,000. Did it come within 6 months of joining? If no: Both limits apply. At the end: Section 382 limit: $140,000.
fork
- Was there an ownership change? | No > SRLY limit: $80,000
- Did it come within 6 months of joining? | No > Both limits apply
- (end) Section 382 limit: $140,000
```

</MultipleChoice>

#### Capital Loss Carryovers Brought Into the Group {/* #capital-loss-carryovers-brought-into-the-group */}

<Picture name="locked-fund" />

The SRLY rule also reaches a **net capital loss carryover** that a member brings into the group. The group may use it only against the loss member's own contribution to the group's capital gain net income, computed from that member's capital and §1231 gains and losses alone and added up over all the years it has been a member. Other members' gains cannot absorb it, even though the members' current capital gains and losses are netted together. The 80% limit plays no part, because it applies to NOLs, not capital losses, and the carryover keeps the 5-year carryforward period a corporation's capital loss always has. As with NOLs, if the member joins within six months of an ownership change, the overlap rule applies the §382 limit (through §383) instead of the SRLY rule.

> **Example:** Suppose Sun Bear Sporting, in the example above, also brings a \$50,000 net capital loss from 2024. In 2026, Grizzly has a \$70,000 long-term capital gain and Sun Bear Sporting a \$20,000 long-term capital gain. The group's capital gain net income before the carryover is \$90,000, but only Sun Bear Sporting's \$20,000 can absorb its carryover. The group uses \$20,000, its capital gain net income is \$70,000, and the other \$30,000 carries forward. It can be used through 2029, still only against Sun Bear Sporting's own net gains.

<MultipleChoice id="MCQ-TCP-00284">

On December 31, 2025, Bear Co., which has owned 70% of Den Builders Inc. since 2018, buys another 15%, which is not an ownership change. Den Builders joins its consolidated group with a \$60,000 net capital loss carryover from 2024. The group's only 2026 capital or Section 1231 items are long-term capital gains of \$100,000 for Bear Co. and \$25,000 for Den Builders and a \$5,000 long-term capital loss for Cub Supply Inc. What is the group's 2026 capital gain net income?

- \$60,000
  > This deducts the whole \$60,000 carryover against the group's gains. Den Builders' carryover arose in a separate return year, so only Den Builders' own gain can absorb it.
- [o] \$95,000
  > The members' items net to \$120,000, and the SRLY limit lets Den Builders' carryover absorb only its own \$25,000 gain: \$120,000 - \$25,000.
- \$100,000
  > This applies the 80% limit to Den Builders' gain and uses only \$20,000 of the carryover. The 80% limit applies to NOLs, not to capital loss carryovers.
- \$120,000
  > This uses none of the carryover, as if a capital loss from a separate return year could never enter the group. The SRLY rule limits it to Den Builders' own gains; it does not bar it.

The members' 2026 capital items net to \$100,000 + \$25,000 - \$5,000 = \$120,000. Den Builders' \$60,000 carryover is a SRLY loss, and it joined without an ownership change, so the SRLY rule applies: the carryover can absorb only Den Builders' own \$25,000 of capital gain net income. The 80% limit does not apply to capital losses. The group's capital gain net income is \$120,000 - \$25,000 = \$95,000, and the other \$35,000 of the carryover carries forward to 2027.

```drawing
id: FIG-TCP-00417
# The old loss reaches only Den Builders' own gain
text: Bars to compare. The group's net gains for 2026: $120,000: $25,000 (Den Builders) and $95,000 (still counted). Den Builders' loss from 2024: $60,000: $25,000 (used) and $35,000 (to 2027).
stack max=120000 The group's net gains for 2026: $120,000
- green 25000 $25,000 ;; Den Builders
- gray 95000 $95,000 ;; Still counted
stack max=120000 Den Builders' loss from 2024: $60,000
- green 25000 $25,000 ;; Used
- (hatch) 35000 $35,000 ;; To 2027
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Affiliated group | Common parent directly owns 80% of vote **and** value of at least one includible corporation; each other member is 80% owned by members |
| Not includible | Exempt organizations, life insurance companies, foreign corporations, RICs, REITs, DISCs, S corporations |
| Election | Form 1122 consent from each subsidiary in the first year only; Form 851 every year; binding until the IRS permits a change |
| Administration | Parent's tax year for all members; parent is sole agent; every member severally liable for the whole tax |
| Joining and leaving | End-of-day rule splits the year; leaving accelerates deferred items and takes the member's share of losses; 5-year wait to rejoin |
| Computation | Separate taxable incomes, intercompany adjustments, then §1231, capital, charitable, DRD, and NOL items on group totals, taxed at 21% |
| Charitable contributions | 1% floor and 10% cap of adjusted CTI (from 2026) |
| CNOL | Indefinite carryforward, limited to 80% of CTI; attributed to the members that produced it |
| SRLY and §382 | SRLY losses usable only against the loss member's own contribution to CTI; §382 alone applies if the member joins within six months of an ownership change |

## Common Traps {/* #common-traps */}

- **Brother-sister corporations.** Two corporations owned by the same individual cannot file together. A consolidated return needs a parent **corporation**.
- **Vote and value.** 80% of the vote with 79% of the value fails. Plain nonvoting preferred stock is ignored in both tests.
- **Group-level limits.** Apply the charitable floor and cap, capital loss netting, §1231 netting, the DRD limit, and the 80% NOL limit to group totals, not member by member. A net capital loss still cannot reduce ordinary income.
- **One-sided eliminations.** Intercompany interest, rent, and fees cancel out by themselves. Removing only one side misstates CTI.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-TCP-00007 */} Grizzly Inc. owns 90% of the vote and value of Den Builders Inc. Den Builders owns 50% of the stock of Salmon Logistics Inc., and Grizzly owns another 35%. Grizzly also owns 100% of Grizzly GmbH, a German corporation, and 75% of Honey Supply Inc. Which corporations can join Grizzly in a consolidated return?

2. {/* #PRB-TCP-00008 */} Bear Co. and its two subsidiaries will file their first consolidated return for 2026. Which forms are required, and by when must the return be filed? What changes for 2027?

3. {/* #PRB-TCP-00009 */} A consolidated group has adjusted CTI of \$2,000,000 in 2026. The parent contributes \$150,000 to charity and a subsidiary contributes \$80,000. What is the group's charitable deduction, and how much carries forward?

4. {/* #PRB-TCP-00010 */} A consolidated group carries a \$500,000 CNOL from 2024 into 2026, when its CTI before the NOL deduction is \$450,000. Compute the NOL deduction, CTI, tax, and carryforward.

5. {/* #PRB-TCP-00011 */} At the close of December 31, 2025, Bear Co. buys all of the stock of Sloth Security, which has a \$600,000 NOL. Sloth's stock is worth \$2,000,000, and the long-term tax-exempt rate is 3.5%. In 2026, the Bear group's CTI before the NOL deduction is \$500,000, of which Sloth contributes \$300,000. Which limitation applies, and how much of Sloth's NOL can the group deduct?

:::tip[Answers]

1. **Den Builders and Salmon Logistics.** Grizzly directly owns 90% of Den Builders, which meets the parent test. Members together own 85% of Salmon Logistics (50% + 35%), which is enough. Grizzly GmbH is a foreign corporation and is not includible, and 75% of Honey Supply is below 80%.

2. The common parent files Form 1120 for the group with **Form 851** attached and a **Form 1122** from each subsidiary, by Bear Co.'s due date, including extensions (April 15, 2027, or October 15, 2027, if extended). For 2027, the group must file a consolidated return again, with Form 851. No Form 1122 is needed, even for a subsidiary that joins, because the group filed a consolidated return for 2026.

3. **\$180,000 deduction; \$50,000 carryforward.** Contributions total \$230,000. The floor is \$20,000 and the cap is \$200,000, so the deduction is \$200,000 - \$20,000. The \$30,000 above the cap carries forward, and because the cap was exceeded, so does the \$20,000 below the floor.

4. **Deduction \$360,000; CTI \$90,000; tax \$18,900; carryforward \$140,000.** The deduction is limited to 80% × \$450,000.

5. **Section 382 only.** The purchase is an ownership change, and Sloth joined the group within six months of it, so the overlap rule turns off the SRLY limit. The SRLY limit, which would have been 80% × \$300,000 = \$240,000, does not apply. The §382 limit is \$2,000,000 × 3.5% = **\$70,000**, less than the group's 80% limit of \$400,000, so the group deducts \$70,000 and CTI is \$430,000. The other \$530,000 carries forward.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00285">

Polar Inc., an S corporation, owns all of the stock of two domestic C corporations, Den Builders Inc. and Honey Supply Inc. Den Builders owns all of the stock of Cub Supply Inc., another domestic C corporation. Which of these corporations may file a consolidated return together?

- [o] Den Builders and Cub Supply
  > Den Builders is an includible corporation that directly owns all of Cub Supply, so it can be the common parent of an affiliated group of its own.
- Den Builders, Cub Supply, and Honey Supply
  > This links Den Builders and Honey Supply through their common owner. Polar is not includible, so the two are like brother-sister corporations, and Honey Supply has no includible parent.
- All four corporations, with Polar as common parent
  > An S corporation is not an includible corporation, so it cannot be the common parent or any other member of an affiliated group.
- None of them, because their owner is an S corporation
  > Polar's status keeps Polar itself out, but it does not stop the C corporations below it from forming a group. Den Builders owns 100% of Cub Supply and can be a common parent.

An affiliated group needs a common parent that is itself an includible corporation, and S corporations are not includible. Polar therefore cannot be in any consolidated return, and its ownership cannot tie Den Builders and Honey Supply together. Den Builders, a C corporation, directly owns all of Cub Supply, so the two form an affiliated group with Den Builders as common parent and may file a consolidated return. Honey Supply has no includible corporation above it and files its own return.

```drawing
id: FIG-TCP-00418
# An S corporation cannot tie its two companies together
text: Polar Inc.: An S corporation: in no group: Den Builders: The common parent; Cub Supply: In its group; Honey Supply: Files alone.
tree
- Polar Inc. ;; An S corporation: in no group
  - Den Builders ;; The common parent
    - Cub Supply ;; In its group
  - Honey Supply ;; Files alone
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00286">

Bear Co. owns all of the stock of Cub Supply Inc., 50% of Polar Inc., and 15% each of Honey Supply Inc. and Den Builders Inc. Cub Supply owns 65% of Honey Supply, and Polar owns 70% of Den Builders. All are domestic C corporations with one class of stock. Which of them can join Bear Co. in a consolidated return?

- Cub Supply only
  > This counts only stock that one member owns 80% of by itself. Stock held by several members is combined, so Cub Supply's 65% and Bear Co.'s 15% of Honey Supply make 80%.
- Cub Supply, Honey Supply, and Den Builders
  > This counts Polar's 70% of Den Builders. Polar is only 50% owned, so it is not a member, and its stock does not count toward the 80% test; members own only 15% of Den Builders.
- Cub Supply, Honey Supply, Den Builders, and Polar Inc.
  > This treats Polar as a member because Bear Co. owns half of it. A member must be owned 80% by vote and value; a 50% stake is not enough.
- [o] Cub Supply and Honey Supply
  > Bear Co. owns all of Cub Supply directly, and the two members together own 80% of Honey Supply. Neither Polar nor Den Builders is 80% owned by members.

Every member other than the common parent must be owned at the 80% level, by vote and value, by other members. Bear Co. owns 100% of Cub Supply. Honey Supply is owned 65% by Cub Supply and 15% by Bear Co., 80% in all, which is enough. Polar is only 50% owned, so it is not a member, and the 70% of Den Builders that Polar holds does not count; members own only Bear Co.'s 15% of Den Builders. The group is Bear Co., Cub Supply, and Honey Supply.

```drawing
id: FIG-TCP-00419
# Only shares held by members count
text: A table. Cub Supply, Held by members: Bear Co. 100%; 80%?: Yes. Honey Supply, Held by members: Bear Co. 15%, Cub Supply 65%; 80%?: Yes. Polar, Held by members: Bear Co. 50%; 80%?: No. Den Builders, Held by members: Bear Co. 15%; 80%?: No. Polar is not a member, so its 70% of Den Builders does not count.
table Corporation | Held by members | 80%?
- Cub Supply | Bear Co. 100% | __Yes__
- Honey Supply | Bear Co. 15%, Cub Supply 65% | __Yes__
- Polar | Bear Co. 50% | No
- Den Builders | Bear Co. 15% | No
small Polar is not a member, so its 70% of Den Builders does not count.
[phone]
table Corporation | Members own | 80%?
- Cub Supply | 100% | __Yes__
- Honey Supply | 15% + 65% | __Yes__
- Polar | 50% | No
- Den Builders | 15% | No
small Polar is not a member, so its 70% does not count.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00287">

On June 1, 2027, after extending the 2026 return with Form 7004, Bear Co. files its calendar-year group's first consolidated return. On August 1, 2027, it concludes that separate returns would have produced less tax for 2026. Which of the following is true?

- [o] The group may switch to separate returns by October 15, 2027
  > A consolidated return cannot be withdrawn after its due date, including extensions, but until then the group may change the basis of its return. The extended due date is October 15, 2027.
- The group is bound to the consolidated return once it is filed
  > The election becomes binding at the due date, including extensions, not on the day the return is filed.
- The group may switch to separate returns only with IRS permission
  > IRS permission is what a group needs to stop filing consolidated returns for a later year. Before the extended due date of this return, it needs no permission.
- The group may switch to separate returns by amending within three years
  > Once the due date, including extensions, has passed, the consolidated return cannot be withdrawn, so an amended return cannot replace it with separate returns.

The group makes the election by filing a consolidated return by Bear Co.'s due date, including extensions. For a calendar-year 2026 return extended with Form 7004, that date is October 15, 2027. Until then, the group may change the basis of its return and file separate returns instead. After it, the consolidated return cannot be withdrawn, and the group must keep filing consolidated returns unless the IRS permits it to stop.

```drawing
id: FIG-TCP-00420
# Until the extended due date, the choice can be undone
text: A timeline. June 1, 2027: Consolidated return filed. August 1: Bear Co. thinks again. October 15: Extended due date. A period: May still switch. A period: Bound.
timeline 0..7
- 0 w=420 June 1, 2027 ;; Consolidated return filed
- 2 ^ w=420 August 1 ;; Bear Co. thinks again
- 4.5 w=420 __October 15__ ;; Extended due date
- span green 0..4.5 May still switch
- span gray 4.5..7 Bound
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00288">

The IRS examines the Bear Co. group's 2026 consolidated return and proposes a deficiency that arises entirely from depreciation deducted by Kodiak Realty Inc., a member for all of 2026. With whom does the IRS deal during the examination, and to whom does it send the notice of deficiency?

- [o] Bear Co., as the agent for every member of the group
  > The common parent is the sole agent for each member in all matters relating to the group's tax for the year, including examinations and notices.
- Kodiak Realty, whose deductions gave rise to the deficiency
  > The member whose items caused the adjustment does not deal with the IRS about the group's return. The common parent acts for every member, though Kodiak Realty stays liable for the whole tax.
- Each member, for the share of the deficiency it caused
  > This mixes up agency with a tax-sharing agreement. The IRS deals only with the common parent, and each member is liable for the whole tax, not a share.
- Bear Co. and Kodiak Realty, each acting for itself
  > Members do not act for themselves in matters relating to the group's return. Bear Co. is the sole agent for all of them.

The common parent is the sole agent for every member in all matters relating to the group's tax for a consolidated return year: it files, signs, requests extensions, deals with the IRS in examinations, receives notices, and claims refunds. The IRS therefore deals with Bear Co. and sends it the notice of deficiency. Kodiak Realty does not act for itself, but it remains severally liable for the group's entire 2026 tax.

```drawing
id: FIG-TCP-00421
# Bear Co. speaks for all, but both owe the whole tax
text: A table. Deals with the IRS, Bear Co.: Yes; Kodiak Realty: No. Gets the notice, Bear Co.: Yes; Kodiak Realty: No. Owes the 2026 tax, Bear Co.: All of it; Kodiak Realty: All of it.
table | Bear Co. | Kodiak Realty
- Deals with the IRS | __Yes__ | No
- Gets the notice | __Yes__ | No
- Owes the 2026 tax | All of it | All of it
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00289">

On June 30, 2026, Kodiak Realty Inc., a wholly owned member of Bear Co.'s calendar-year consolidated group, issues common stock with limited voting rights to unrelated investors, leaving Bear Co. with 88% of the voting power and 76% of the value. Kodiak Realty's taxable income is \$30,000 for January 1 through June 30 and \$90,000 for July 1 through December 31. No ratable allocation election is made. What amount of this income is included in the group's 2026 return?

- [o] \$30,000
  > Kodiak Realty stops being a member at the end of the day on June 30, when Bear Co.'s share of the value falls below 80%, so only its income through that day is included.
- \$60,000
  > This splits the year's \$120,000 evenly between its two halves. Without the ratable election, each part of the year uses Kodiak Realty's actual results.
- \$90,000
  > This is the income for the part of the year after Kodiak Realty left. Its income from July 1 on goes on its own separate return.
- \$120,000
  > This treats Bear Co.'s 88% of the vote as enough to keep Kodiak Realty in the group. The 80% test must be met for both vote and value, and 76% of the value fails.

Affiliation requires 80% of both the total voting power and the total value of the stock, and the new shares are common stock, so they count in both tests. After the issuance, Bear Co. holds 88% of the vote but only 76% of the value, so Kodiak Realty stops being a member at the end of the day on June 30, and its tax year ends then. The \$30,000 earned from January through June goes on the group's return, and the \$90,000 earned from July through December goes on Kodiak Realty's separate return.

```drawing
id: FIG-TCP-00422
# Enough of the votes, but not enough of the value
text: Bars to compare. Votes after June 30: 80% needed, 88% (Bear Co.) and 12% (investors). Value after June 30: 80% needed, 76% (Bear Co.) and 24% (investors). Only the $30,000 earned through June 30 is the group's.
stack max=100 Votes after June 30
- (mark) 80 80% needed
- green 88 88% ;; Bear Co.
- (hatch) 12 12% ;; Investors
stack max=100 Value after June 30
- (mark) 80 80% needed
- gray 76 __=yellow 76%__ ;; Bear Co.
- (hatch) 24 24% ;; Investors
small Only the $30,000 earned through June 30 is the group's.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00290">

On December 31, 2026, Bear Co. sells all of the stock of Kodiak Realty Inc., a member of its consolidated group, to an unrelated buyer. On March 1, 2028, it buys the stock back. The IRS has granted no waiver. Which of the following is true?

- Kodiak Realty rejoins the group the day after the repurchase
  > That is the rule for a corporation joining for the first time. A corporation that has left a group generally cannot be included in its consolidated return again for about five years.
- Kodiak Realty rejoins the group as of January 1, 2028
  > This ignores the five-year bar and also backdates membership. Even a first-time member joins only at the end of the day it is bought.
- Kodiak Realty may choose each year whether to be in the group's return
  > Membership is not elective member by member. Once the bar ends, a corporation that meets the 80% test must be included.
- [o] Kodiak Realty cannot rejoin the group for about five years
  > Under the consolidated return rules, a corporation that leaves a group generally cannot rejoin it for about five years, until the 61st month, unless the IRS waives the rule.

A corporation that leaves a consolidated group generally cannot be included in that group's consolidated return again for about five years unless the IRS waives the rule. The bar keeps a group from moving a subsidiary in and out of its return to suit each year's results. Kodiak Realty files separate returns after the repurchase until the bar ends, even though Bear Co. again owns all of its stock.

```drawing
id: FIG-TCP-00423
# Buying the stock back does not end the wait
text: A timeline. December 31, 2026: Sold. March 1, 2028: Bought back. About 5 years on: May rejoin. A period: Files its own returns.
timeline 2027..2033
- 2027 w=420 December 31, 2026 ;; Sold
- 2028.2 ^ w=420 March 1, 2028 ;; Bought back
- 2032 w=420 About 5 years on ;; May rejoin
- span green 2027..2032 Files its own returns
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00291">

The Bear Co. group has filed consolidated returns since 2018. In 2026, it has \$600,000 of ordinary income, no Section 1231 items, and, on stock of unrelated companies, a \$50,000 long-term capital loss of Bear Co. and a \$20,000 long-term capital gain of Cub Supply Inc. Its capital gain net income was \$12,000 for 2023, \$10,000 for 2024, and \$0 for 2025, none of it already offset. What amount of the 2026 consolidated net capital loss carries forward to 2027?

- \$0
  > This deducts what is left after the carrybacks against 2026 ordinary income. A consolidated net capital loss cannot offset ordinary income.
- [o] \$8,000
  > The \$30,000 net capital loss carries back 3 years, where \$12,000 and \$10,000 of capital gain net income absorb \$22,000 of it.
- \$20,000
  > This carries the loss back only two years, to 2024 and 2025. A corporation's net capital loss carries back three years, starting with 2023.
- \$30,000
  > This carries the whole loss forward, as for an NOL arising after 2017. A corporation's net capital loss is still carried back 3 years first.

Capital gains and losses are netted across the group: \$20,000 - \$50,000 is a \$30,000 consolidated net capital loss, which cannot reduce the \$600,000 of ordinary income. It is carried back 3 years, earliest year first: \$12,000 is absorbed in 2023 and \$10,000 in 2024, and 2025 has no gain to absorb any. The remaining \$8,000 carries forward 5 years, to 2027 through 2031, as a short-term capital loss.

```drawing
id: FIG-TCP-00424
# Old gains absorb all but $8,000 of the loss
text: A bar. The 2026 net capital loss: $30,000: $12,000 (back to 2023), $10,000 (back to 2024) and $8,000 (forward to 2027).
stack max=30000 The 2026 net capital loss: $30,000
- gray 12000 $12,000 ;; Back to 2023
- gray 10000 $10,000 ;; Back to 2024
- green 8000 $8,000 ;; Forward to 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00292">

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. have filed consolidated returns since 2018. The group has a \$500,000 CNOL from 2025, all of it attributed to Cub Supply. In 2026, the group's CTI before the NOL deduction is \$400,000. At the end of the day on December 31, 2026, Bear Co. sells all of the Cub Supply stock to an unrelated buyer. What amount of the CNOL does Cub Supply carry to its separate return for 2027?

- \$0
  > This leaves the whole unused CNOL with the group. A CNOL is attributed to the members that produced it, and a departing member takes its unused share.
- \$100,000
  > This lets the group deduct \$400,000 in 2026. The NOL deduction is limited to 80% of CTI before the deduction.
- [o] \$180,000
  > The group first uses \$320,000 of the CNOL in 2026, the year Cub Supply leaves, and Cub Supply takes the \$180,000 that remains.
- \$500,000
  > This lets Cub Supply take its whole share before the group uses any of it. The group uses the CNOL in the year of departure first.

A member that leaves takes the part of the CNOL attributed to it that the group has not used by the end of the year it leaves. In 2026, the group deducts 80% × \$400,000 = \$320,000 of the CNOL, all of it Cub Supply's. The remaining \$500,000 - \$320,000 = \$180,000 goes with Cub Supply to its separate returns, starting with 2027, and the Bear Co. group has no CNOL left.

```drawing
id: FIG-TCP-00425
# Cub Supply leaves with what the group did not use
text: A bar. The CNOL from 2025: $500,000: $320,000 (used by the group: 80% of $400,000) and $180,000 (goes with Cub Supply).
stack max=500000 The CNOL from 2025: $500,000
- gray 320000 $320,000 ;; Used by the group: 80% of $400,000
- green 180000 $180,000 ;; Goes with Cub Supply
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00293">

Panda Industries has owned 72% of Sloth Security Inc. since 2017. At the close of December 31, 2025, it buys another 10%, and Sloth Security joins the Panda group for 2026. Panda's ownership rose only 10 points within three years, so there is no ownership change. Sloth Security brings a \$200,000 NOL from 2024. In 2026, Sloth Security's items produce a \$50,000 loss, and the other members' items produce \$600,000 of income. What is the group's 2026 CTI?

- \$350,000
  > This deducts the whole \$200,000 NOL as if it were the group's own loss. It arose before Sloth Security joined, so it is a SRLY loss, usable only against Sloth Security's own contribution to CTI.
- \$390,000
  > This deducts 80% of the NOL. The SRLY limit turns on Sloth Security's contribution to CTI, which is a loss, so none of the NOL can be used.
- [o] \$550,000
  > Sloth Security's 2026 loss offsets the other members' income, but its contribution to CTI is negative, so none of its SRLY loss can be deducted.
- \$600,000
  > This also holds back Sloth Security's 2026 loss. The SRLY rule limits losses from before it joined; a loss it incurs as a member offsets the group's income at once.

Sloth Security joined without an ownership change, so the SRLY rule limits its \$200,000 NOL to its own cumulative contribution to CTI. In 2026, its items produce a \$50,000 loss, so it contributes nothing and the group can deduct none of the old NOL. Its 2026 loss is a current loss of the group, though, so CTI is \$600,000 - \$50,000 = \$550,000. The \$200,000 NOL carries forward, still usable only against Sloth Security's future income in the group.

```drawing
id: FIG-TCP-00426
# This year's loss is the group's, and the old one is not
text: A table. Arose, 2026 loss: In the group; 2024 NOL: Before joining. Can offset, 2026 loss: Anyone's income; 2024 NOL: Only its own. Its own income in 2026, 2026 loss: Not needed; 2024 NOL: None. Deducted, 2026 loss: $50,000; 2024 NOL: $0.
table Sloth Security's | 2026 loss | 2024 NOL
- Arose | In the group | Before joining
- Can offset | Anyone's income | Only its own
- Its own income in 2026 | Not needed | __None__
- (total) Deducted | $50,000 | $0
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00294">

At the close of December 31, 2025, Panda Industries buys all of the stock of Den Builders Inc., which joins the Panda group for 2026. Den Builders has a \$500,000 NOL from 2024. Its stock was worth \$6,000,000 immediately before the purchase, and the long-term tax-exempt rate is 3.5%. In 2026, the group's CTI before the NOL deduction is \$250,000, of which Den Builders' items contribute \$20,000. What is the group's 2026 CTI?

- \$40,000
  > This deducts the full \$210,000 §382 limitation. The group's NOL deduction is also limited to 80% of its CTI before the deduction, \$200,000.
- [o] \$50,000
  > Only §382 applies under the overlap rule, and the 80% limit, \$200,000, is lower than the \$210,000 §382 limitation, so it controls.
- \$230,000
  > This limits the deduction to Den Builders' \$20,000 contribution to CTI, the SRLY limit, which the overlap rule turns off when a member joins within six months of an ownership change.
- \$234,000
  > This applies the SRLY limit, 80% × \$20,000. Because Den Builders joined at the time of its ownership change, only §382 applies.

Buying all of Den Builders' stock is both an ownership change and a SRLY event, so under the overlap rule only §382 applies. The §382 limitation is \$6,000,000 × 3.5% = \$210,000. The NOL deduction is also limited to 80% of the group's CTI before the deduction, 80% × \$250,000 = \$200,000, which is the lower of the two. CTI is \$250,000 - \$200,000 = \$50,000, and \$300,000 of the NOL carries forward.

```drawing
id: FIG-TCP-00427
# This time the 80% limit is the lower one
text: Bars to compare. Section 382 limit: $210,000. 80% of the group's $250,000: $200,000 and $50,000 (taxed).
stack max=250000 Section 382 limit
- gray 210000 $210,000
stack max=250000 80% of the group's $250,000
- green 200000 __$200,000__
- dark 50000 $50,000 ;; Taxed
```

</MultipleChoice>
