---
number: 13.1
title: Who can be an S corporation, // and how to elect
subtitle: Check every name on the list, and then the calendar
bear: checklist
links: S Corporation: the chapter, its practice questions, and a simulation
---

## One percent (hook)

```screen
[left 44]
image climbing-gym 4:3 ;; Bears of all ages on a tall indoor climbing wall, and the owner at the front desk, looking over a list of names
[right]
# Can 1% stop the other 99%?
table Koala Inc.
- @six Shareholders | 6
- @ruby Ruby owns | 60%
- @marco Marco owns | 1%
text @spain Marco is a citizen of Spain, and lives there
```

Koala Inc. runs a climbing gym. [six] It has six shareholders, [ruby] and Ruby, who started it, owns 60%. They'd all like Koala to become an S corporation. [marco] That includes Marco, who owns just 1%. [spain] He's a citizen of Spain, and he lives there. He's happy to sign anything they need. So can Marco's 1% get in the way of everybody else? [title] It can stop the whole thing. In this video, you'll learn who can own an S corporation, and how to make the election on time, with the right signatures.

## What they get for it (why)

```screen
# One tax on the profit, not two
svg h=600
<text data-at="cc" x="0" y="122" font-weight="500">C corporation</text>
<trail y="110" stops="c1 520, c2 1010, c3 1500" />
<g data-at="c1"><icon name="coins" x="520" y="26" size="46" /><text class="sm" x="520" y="174" text-anchor="middle">Profit</text></g>
<g data-at="c2"><icon name="building-2" x="1010" y="26" size="46" /><text class="sm" x="1010" y="174" text-anchor="middle">The company<tspan x="1010" dy="42">pays tax</tspan></text></g>
<g data-at="c3"><icon name="users" x="1500" y="26" size="46" /><text class="sm" x="1500" y="174" text-anchor="middle">Shareholders pay<tspan x="1500" dy="42">tax on dividends</tspan></text></g>
<text data-at="ss" x="0" y="452" font-weight="500">S corporation</text>
<trail y="440" stops="s1 520, s2 1500" />
<g data-at="s1"><icon name="coins" x="520" y="356" size="46" /><text class="sm" x="520" y="504" text-anchor="middle">Profit</text></g>
<g data-at="s2"><icon name="users" x="1500" y="356" size="46" class="green" /><text class="sm" x="1500" y="504" text-anchor="middle">Shareholders pay<tspan x="1500" dy="42">tax on the profit</tspan></text></g>
```

First, why would they want this? [cc] Right now, Koala is a C corporation. [c1] When it makes a profit, [c2] the company pays tax on it. [c3] Then, when it pays a dividend, the shareholders pay tax on that. The same money gets taxed twice. [ss] An S corporation is still a corporation under state law, and it still protects its owners. But for federal income tax, [s1] the profit passes through to them, [s2] and they pay the tax. The company itself usually pays none. In exchange, Congress set strict rules about who can own it.

## The rules (rules)

```screen
# Koala has to pass every one of these
table tight The rule | At Koala
- @r1 A domestic corporation | Formed in Ohio
- @r2 No more than 100 shareholders | 6
- @r3 One class of stock | Common stock
- @r4 Not an insurance company, or a few others | A gym
- (hl@r5+0.6) @r5 Eligible shareholders only | Not sure yet
text @keep It has to pass them ==@keep+1.5 every day==, not only on the first
```

There are five rules, and Koala has to pass all of them. [r1] It has to be a domestic corporation. Koala was formed in Ohio, so that's fine. [r2] It can't have more than 100 shareholders. [r3] It can have only one class of stock. [r4] And it can't be an insurance company, or one of a few other kinds of business. So far, so good. [r5] The last rule is the one to slow down for. Every single shareholder has to be eligible. [keep] And these aren't rules for the first day only. The day that Koala breaks one, it stops being an S corporation.

## Name by name (names)

```screen
# Can each of them own the stock?
svg h=612
<rect x="0" y="0" width="1290" height="600" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="no5" data-fx="sweep" x="35" y="469.4" width="250" height="14.8" fill="var(--marker)" />
<rect data-at="no6" data-fx="sweep" x="35" y="545.4" width="112" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="66" font-weight="500">Koala Inc., list of shareholders</text><path class="gr" d="M40 100H1250" />
<g data-at="n1"><text x="40" y="178">Ruby</text><text x="430" y="178">U.S. citizen</text><text x="1250" y="178" text-anchor="end">60%</text></g>
<g data-at="n2"><text x="40" y="254">Theo</text><text x="430" y="254">U.S. resident</text><text x="1250" y="254" text-anchor="end">19%</text></g>
<g data-at="n3"><text x="40" y="330">June</text><text x="430" y="330">Her estate, since she died</text><text x="1250" y="330" text-anchor="end">10%</text></g>
<g data-at="n4"><text x="40" y="406">Kind Paws</text><text x="430" y="406">A 501(c)(3) charity</text><text x="1250" y="406" text-anchor="end">5%</text></g>
<g data-at="n5"><text x="40" y="482">Polar Partners</text><text x="430" y="482">A partnership</text><text x="1250" y="482" text-anchor="end">5%</text></g>
<g data-at="n6"><text x="40" y="558">Marco</text><text x="430" y="558">A nonresident alien</text><text x="1250" y="558" text-anchor="end">1%</text></g>
</g>
<text x="1370" y="66" font-weight="500">Eligible?</text>
<text data-at="n1+0.8" x="1370" y="178">Yes</text>
<text data-at="n2+0.8" x="1370" y="254">Yes</text>
<text data-at="n3+0.8" x="1370" y="330">Yes</text>
<text data-at="n4+0.8" x="1370" y="406">Yes</text>
<text data-at="no5!" x="1370" y="482" font-weight="500" style="fill:var(--green-text)">No</text>
<text data-at="no6!" x="1370" y="558" font-weight="500" style="fill:var(--green-text)">No</text>
```

So let's go down the list. [n1] Ruby is a U.S. citizen, so she's fine. [n2] Theo isn't a citizen, but he's a U.S. resident, and that's enough. [n3] June died last year, and her estate has her shares. An estate can own them. [n4] Kind Paws is a public charity, and that surprises people. A 501(c)(3) charity can own the stock. [n5] Polar Partners is a partnership. [no5] That's a no. It doesn't matter who the partners are. A corporation can't be a shareholder, either. [n6] And here's Marco. He isn't a citizen or a resident, so he's a nonresident alien. [no6] No. So before Koala can elect, both of them have to go. In December, Ruby buys their shares.

## Counting to 100 (count)

```screen
# A family counts as one shareholder
stack @all max=103 If 103 people owned shares
- @mem gray 95 95 ;; Gym members, not related
- @fam green 8 8 ;; Ruby's family
eq @sum 95 + ==@one 1== | @tot **= 96 shareholders**
note @who Who is in the family ;; One ancestor, up to six generations after her, and all of their spouses
```

Now the limit of 100. Say that one day, Ruby wants to sell shares to the people who climb there. [all] Could Koala have 103 owners? [mem] 95 of them are gym members, and they aren't related. [fam] The other eight are Ruby, her children, their spouses, and her grandchildren. [sum] A family counts as [one] one shareholder. [tot] So that's 96, and Koala is under the limit. [who] Start with one ancestor, go down as far as six generations, and include the spouses. The question will give you a crowd of people, and a lot of them will be one family.

## One class of stock (class)

```screen
# One class means the same money for each share
[left 50]
cap @ok Voting and nonvoting: one class
columns h=290 $
- @a1 Voting | 2
- @a2 Nonvoting | 2
[right]
cap @bad Preferred and common: two classes
columns h=290 $
- @b1 Preferred | 5
- @b2 Common | 2
[full]
note @loan Look closely at a "loan" ;; With no date to repay it, it can be a second class
```

One class of stock is about money, not about votes. [ok] Some of Koala's shares can vote, and some can't. That's allowed, [a1] as long as every share gets the same distribution, [a2] and the same amount if Koala closes down. [bad] But what if an investor wants preferred stock? [b1] That gets paid first, or gets paid more. [b2] Now two shares aren't equal, so there are two classes, and that breaks the rule. [loan] The exam has a quieter version. One shareholder puts in money and calls it a loan, but nobody says when it'll be paid back. If it isn't really a loan, it can count as a second class of stock.

## Some trusts (trusts)

```screen
# For a trust, ask who counts as the shareholder
table The trust | Who counts
- @t1 Grantor trust, such as a living trust | The person who set it up
- @t2 Gets the stock under a will | The estate, for 2 years
- @t3 Qualified subchapter S trust | Its one income beneficiary
- @t4 Electing small business trust | Everyone it could pay now
text @ira An IRA cannot own the stock at all
```

What about a trust? Most of them can't own S corporation stock, but these four can. And for each one, the law tells you who counts. [t1] In a grantor trust, such as a living trust, it's the person who set it up. [t2] A trust that gets the stock under a will is good for only two years. [t3] A qualified subchapter S trust has just one income beneficiary, a U.S. citizen or resident, who gets all of the income every year. [t4] And an electing small business trust can have several. Everyone that it could pay now counts toward the 100. [ira] And an IRA can't be a shareholder, even if its owner could.

## File it on time (form)

```screen
# File Form 2553 in time for 2027
timeline 0..24 pad=110
- @jan-0.6 0 January 2026
- @jan 12 January 2027
- @mar 14.5 ^ March 15, 2027
- 24 December 2027
- @ok span green 0..14.5 On time for 2027
- @late span gray 14.5..24 Starts in 2028
text @two 2 months and 15 days from the start of the year
--- @new
# A new corporation has a clock of its own
timeline 0..4 pad=130
- @inc 0 March 3 ;; Incorporated
- @sh 0.95 April 1 ;; First shareholders
- @op 2.25 May 10 ;; Opens for business
- @due 3.45 June 15 ;; Last day to file
- @win span green 0.95..3.45 2 months and 15 days
text @first It starts at the ==@first+1 first== of these: shareholders, assets, or business
```

Now the list is clean, so Koala can file. It uses Form 2553. When is that due? [jan] Koala uses the calendar year, and it wants to be an S corporation for all of 2027. [two] It has 2 months and 15 days from the start of the year, [mar] so that's March 15. [ok] A company can also file early, at any time in the year before. [late] If it files on March 16, the election waits for 2028, unless the IRS accepts a good reason for being late. [new] A brand-new corporation is different, because its year doesn't start on January 1. [inc] Say that a new gym is incorporated on March 3. [sh] It gets its first shareholders on April 1, [op] and it opens on May 10. When does the clock start? [first] It's the first day that it has shareholders, or has assets, or does business. Here, that's April 1. [win] Count 2 months and 15 days, [due] and the last day is June 15. The day that it was incorporated doesn't matter.

## Who has to sign (consent)

```screen
# One old owner can hold it up for a year
[left 50]
doc Form 2553 ;; Koala Inc., February 20, 2027
- @s1 Ruby | Signed
- @s2 June's estate | Signed
- @s3 Kind Paws | Signed
- (hl@no) @s4 Theo, who sold | @no Not signed
[right]
table Who has to consent
- @w1 Everyone who owns stock that day
- @w2 Anyone who sold it ==@w2+1 earlier that year==
note @res Without Theo's consent ;; Koala starts on January 1, 2028
```

And one more thing. Everybody has to agree. A majority isn't enough. [s1] [w1] Every shareholder on the day that you file has to consent. [s2] So that's Ruby, the estate, [s3] and the charity. Now, say that Theo sold his shares to Ruby on January 20, a month before Koala filed. [s4] He doesn't own anything anymore. Does he have to sign? [w2] He does. The election goes back to January 1, and Theo was still an owner then. [no] If he won't sign, the election isn't dead. [res] It just starts a year late, on January 1, 2028. The same thing would happen if Marco had kept his 1% into January.

## All of it on one screen (recap)

```screen
# Before you elect, check these
recap
- @r1 Who can own it | @r1b U.S. people, estates, some trusts
- @r2 Who cannot | @r2b Partnerships, corporations, nonresident aliens
- @r3 How many | @r3b Up to 100, and a family is one
- @r4 The stock | @r4b The same money for each share
- @r5 When to file | @r5b By March 15, or the year before
- @r6 Who signs | @r6b Every owner, and anyone who sold
```

Here's all of it. [r1] Who can own an S corporation? [r1b] U.S. citizens and residents, their estates, a few trusts, and certain charities. [r2] Who can't? [r2b] Partnerships, corporations, and nonresident aliens. [r3] You can have up to 100, [r3b] and a family counts as one. [r4] For the stock, votes can differ, [r4b] but the money can't. [r5] For a calendar year, file by March 15, [r5b] or in the year before. [r6] And everybody signs, [r6b] including anyone who sold earlier in the year.

## Your turn (question)

Now you try one from the book. Bear Co. has always been an S corporation. Four different things might happen to it, and only one of them would end its election. Hold each one up against the rules. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The new shareholder is not eligible
[left 44]
table The rule | At Bear
- (hl@a+0.5) @a Eligible owners | A nonresident alien
- @b One class of stock | Still one
- @c 100 shareholders | 41 at most
[right]
answers
- @ok Selling 5% of its stock to a nonresident alien
- @x1 Issuing nonvoting common stock... ;; Only the votes differ
- @x2 Earning passive income of 40%... ;; Only for a former C corporation
- @x3 Admitting a Section 501(c)(3)... ;; A charity can own it
```

It's Marco's problem again. [a] A nonresident alien can't be a shareholder, [ok] so the sale ends the election, and it doesn't matter that it's only 5%. [b] [x1] Nonvoting stock is fine. The votes are different, but the money's the same. [x3] The charity is fine, too. [c] It's an eligible shareholder, and it makes 41, a long way from 100. [x2] And the passive income is a real rule, but it's only for a corporation that has earnings left over from its years as a C corporation. Bear never was one.

## Where to go next (outro)

So read the list of owners first, and then the calendar. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on S corporations. [next] That's how the election starts. In the next video, we'll see the three ways that it ends, and what happens when it ends in the middle of a year. [date] See you there.
