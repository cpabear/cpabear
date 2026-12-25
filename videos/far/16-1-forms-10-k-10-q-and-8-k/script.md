---
number: 16.1
title: Forms 10-K, 10-Q, // and 8-K
subtitle: What a public company files, and when
bear: checklist
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## News that cannot wait (hook)

```screen
# Grizzly Inc. fires its auditor
timeline 6..12 pad=200
- @fired 7.7 ^ August ;; Fires its auditor
- @next 10.3 November ;; Next regular report
- @wait span green 7.7..10.3
big @q Can the news wait until November?
```

It's a Thursday in late August, [fired] and Grizzly Inc. fires its auditor. Grizzly is a public company, so investors will want to know. [next] But its next regular report isn't due until November. [q] So can the news wait until then? [wait] That's more than two months. It can't. Grizzly has less than a week. [title] In this video, you'll learn the three forms that a public company files, what goes in each one, and how long it has to file it.

## Two rule makers, three forms (forms)

```screen
# Two groups write the rules
buckets
- @fasb FASB ;; How to do the accounting
  - @f1 Revenue, leases, EPS, and so on
- @sec SEC ;; What to report, and when
  - @s1 **Regulation S-X**: the financial statements
  - @s2 **Regulation S-K**: everything else in the filing
--- @year
# One year of filings
timeline 0..12 pad=150
- @k 2.5 10-K ;; Last year
- @q1 4.35 10-Q ;; Quarter 1
- @q2 7.3 10-Q ;; Quarter 2
- @q3 10.3 10-Q ;; Quarter 3
- @e 7.7 ^ 8-K ;; Fires its auditor
text @no4 There is no 10-Q for the fourth quarter. The 10-K covers it.
```

First, who makes these rules? [fasb] The accounting rules come from the FASB. [f1] The SEC has the legal power to set them for public companies, but it has long relied on the FASB to do it. [sec] What the SEC does set is what companies report to investors, and when. [s1] Regulation S-X covers the financial statements. [s2] Regulation S-K covers the rest, like the description of the business and the risks it faces. [year] Now look at one year for Grizzly. Its fiscal year ends on December 31. [k] In March, it files a 10-K. That's the annual report, and it covers all of last year. [q1] Then it files a 10-Q after the first quarter, [q2] after the second, [q3] and after the third. [no4] But not after the fourth. The next 10-K covers that one. [e] And whenever something big happens in between, it files an 8-K.

## The 10-K (annual)

```screen
# The 10-K gives the whole picture
doc Form 10-K ;; Grizzly Inc., Year 2
- @biz Business, risk factors, and cybersecurity
- (hl@hl) @i7 Item 7. MD&A | @i7b Management's own story
- (hl@hl) @i7a Item 7A. Market risk | @i7c Interest rates, currencies, prices
- (hl@hl) @i8 Item 8. Financial statements | @i8b Audited, with notes
- @ic Management's report on internal control
--- @sort
# Name the item before I do
table What it says | Where it goes
- @p1 Why sales fell this year | @a1! **Item 7**, MD&A
- @p2 The auditor's opinion | @a2! **Item 8**, financial statements
- @p3 What a rise in interest rates // would cost Grizzly | @a3! **Item 7A**, market risk
- @p4 A trend that could // use up its cash | @a4! **Item 7**, MD&A
```

Start with the 10-K, because it's the most complete. [biz] It describes the business, its risks, and how it manages threats like hackers. [ic] It has a report from management on the company's internal control. [hl] But for FAR, know these three items. [i7] Item 7 is management's discussion and analysis, or MD&A. It's the story behind the numbers, [i7b] in management's own words: how the year went, and whether there's enough cash for what's ahead. [i7a] Item {7A|7 A} is about market risk. What happens to Grizzly [i7c] if interest rates, exchange rates, or prices move against it? [i8] And Item 8 is the financial statements, with their notes and the auditor's report. [i8b] These are audited. [sort] Let's see if they stick. I'll describe something, and you name the item. [p1] An explanation of why sales fell this year. [pause 1.5] [a1] Item 7. Explaining is management's job. [p2] The auditor's opinion. [pause 1.5] [a2] Item 8, right beside the statements. [p3] What a rise in interest rates would cost Grizzly. [pause 1.5] [a3] Item {7A|7 A}. [p4] And a trend that could use up its cash. [pause 1.5] [a4] That's Item 7 again. Trends, uncertainties, and liquidity all belong in MD&A.

## What depends on size (size)

```screen
# Smaller companies can give less
table In the 10-K | Most companies | Smaller reporting // companies
- @b Balance sheets | 2 years | 2 years
- @o The other statements | @o1 3 years | @o2 **2 years**
- @m Item 7A, market risk | Yes | @m2 **May omit it**
--- @control
# Two reports on internal control
buckets
- @control Management's report
  - @c1 Every company, after its first 10-K
- @att The auditor's attestation
  - @c2 Only accelerated and large accelerated filers
```

How many years go in a 10-K? [b] Two for the balance sheet. [o] For the other statements, [o1] generally three. [o2] But a smaller reporting company gives two years of everything. [m] It can also [m2] leave out Item {7A|7 A} altogether. It can't leave out MD&A or the statements. [control] There's one more size rule, and it's about internal control. Management has to report on it [c1] in every 10-K after the company's first. [att] The auditor's own report on it is called an attestation, [c2] and only the bigger companies need that: accelerated and large accelerated filers. We'll get to what those are in a minute.

## The 10-Q (quarterly)

```screen
# The 10-Q is a shorter version
table | 10-K, Part II | 10-Q, Part I
- @r1 Financial statements | Item 8 | @t1 **Item 1**
- @r2 MD&A | Item 7 | @t2 **Item 2**
- @r3 Market risk | Item 7A | @t3 **Item 3**
- @r4 The auditor's work | Audit | @t4 ==@rev Review==
--- @periods
# What a third-quarter 10-Q compares
timeline 0..21 pad=150
- @bs1 12 December 31, // Year 1
- @bs1 21 September 30, // Year 2
- @is1 span row=1 green 18..21 Quarter
- @is2 span row=2 gray 12..21 Year to date
- @py span row=1 green 6..9 Quarter
- @py+0.4 span row=2 gray 0..9 Year to date
table tight
- @is1 Income statement | Quarter and year to date, against last year's
- @cf Cash flows | Year to date, against last year's
- @bs1 Balance sheet | September 30, against ==@bshl the last year-end==
```

The 10-Q is a shorter version of the same thing. [r1] The statements come first here, [t1] so they're Item 1. They're condensed. [r2] MD&A is Item 2, [t2] and it covers what's changed since the last annual report. [r3] Market risk is Item 3. [t3] [r4] And the auditor does less work. [t4] A 10-Q isn't audited. [rev] It's reviewed. So if an answer says that a 10-Q is audited, cross it out. [periods] Now, what does a 10-Q compare? Take Grizzly's third quarter. [is1] The income statement shows the quarter, [is2] and the nine months to date. [py] Beside them, it shows the same periods last year. [cf] The cash flow statement shows only the nine months. [bs1] But the balance sheet is different. You'd expect last September. It's compared with [bshl] December 31, the end of last year, because that's the last one that was audited.

## How long do they have? (deadlines)

```screen
# Bigger companies file sooner
table Filer | Public float | 10-K | 10-Q
- @l Large accelerated | $700 million or more | @l1 60 days | @l2 40 days
- (hl@us) @a Accelerated | $75 million up to $700 million | @a1 75 days | @a2 40 days
- @n Non-accelerated | Under $75 million | @n1 90 days | @n2 45 days
note @float Public float ;; The market value of the common shares that outsiders hold, at the end of the second quarter
--- @rev
# Low revenue can change the category
flow
- @rev1 Is revenue under $100 million? | @rev1+1 No > Go by the float
- @rev3 Is the float under $700 million? | @rev3+1 No > Go by the float
- @rev2 (end) Non-accelerated, even above $75 million
text @src Smaller reporting company: this same revenue test, // or a float under $250 million
```

How long do they have? It depends on size, and [float] size means public float. That's the market value of the common shares in the hands of outsiders, so leave out what the officers and directors own. [l] With $700 million or more, you're a large accelerated filer. [a] From $75 million up to there, accelerated. [n] Below that, non-accelerated. Now the days, counted from the end of the period. [l1] For the 10-K, it's 60, [a1] 75, [n1] and 90. The biggest companies get the least time, because they have the most resources to do the work. [l2] For the 10-Q, it's 40, [a2] 40, [n2] and 45. [us] Grizzly has a float of $500 million, so it's accelerated: 75 days, and then 40. [rev] One exception. [rev1] If annual revenue is below $100 million, [rev3] and the float is below $700 million, [rev2] the company is a non-accelerated filer, even if its float is over $75 million. So when a question gives you revenue, it's there for a reason. [src] That same test also makes it a smaller reporting company. The other way to be one is a float under $250 million.

## The 8-K (current)

```screen
# An 8-K is for events, not periods
buckets
- @yes File an 8-K
  - @y1 A new auditor
  - @y2 A big acquisition or a bankruptcy
  - @y3 A director or top officer leaves
  - @y4 Old statements cannot be relied on
- @no Do not
  - @n1 A regional manager is hired
  - @n2 The stock price falls
  - @n3 The quarter is reviewed
--- @clock
# Four business days, and weekends do not count
timeline 0..6 pad=150
- @clock 0 Thursday ;; Fires its auditor
- @d1 1 Friday ;; 1
- @we span gray 1.6..3.4 Weekend
- @d2 4 Monday ;; 2
- @d3 5 Tuesday ;; 3
- @d4 6 Wednesday ;; **4: due**
note @cyber A cyberattack is different ;; @cy2 The four days start when the company decides that it is material.
```

That leaves the 8-K, and Grizzly's auditor. An 8-K doesn't cover a period. It reports a material event, so investors don't have to wait. [yes] What counts? [y1] A change of auditor. [y2] A big acquisition, or a bankruptcy. [y3] A director or a top officer who leaves. [y4] Or finding out that statements it already issued can't be relied on. [no] What doesn't? [n1] Hiring a regional manager, [n2] a drop in the stock price, [n3] or the auditor's routine review of a quarter. [clock] The deadline is generally four business days after the event. Grizzly acted on a Thursday, [d1] so Friday is day one. [we] Skip the weekend. [d2] Monday, two. [d3] Tuesday, three. [d4] And on Wednesday, it's due. So no, the news can't wait until November. [cyber] There's one event with a different clock. When a company is hacked, it may not know right away how bad it is. [cy2] So the four days start when it decides that the attack is material, not when it finds it. But it can't put off deciding. It has to do that without unreasonable delay.

## The whole thing on one screen (recap)

```screen
# Three forms, side by side
table Form | Covers | Auditor | Due
- @r1 10-K | The year | Audit | 60, 75, or 90 days
- @r2 10-Q | Each of the first // three quarters | Review | 40, 40, or 45 days
- @r3 8-K | A material event | @r3b Usually no statements | @r3c 4 business days
```

Here are all three on one screen. [r1] The 10-K covers the year, it's audited, and it's due in 60, 75, or 90 days. [r2] The 10-Q covers each of the first three quarters, it's reviewed, and it's due in 40 or 45. [r3] And the 8-K covers a material event. [r3b] It usually has no financial statements, [r3c] and it's due in four business days.

## Your turn (question)

Now you try one from the book. Polar Co. is hit by ransomware. You'll see three dates, and only one of them starts the clock. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The clock starts on May 6
timeline 0..71 pad=170
- @t1 0 w=360 April 20 ;; Finds the attack
- @t2 16 w=360 May 6 ;; Calls it material
- @ok 22 ^ 8-K due ;; 4 business days later
- @t3 71 June 30 ;; Quarter ends
answers
- @x1 Within four business days after April 20 ;; Discovery does not start the clock
- @x2 In the 10-Q for the quarter ending June 30 ;; Investors cannot wait that long
- @ok Within four business days after May 6
- @x3 In the cybersecurity item of its next 10-K ;; That item describes how risk is managed
```

Put the three dates in a row. [t1] On April 20, Polar discovers the attack. [t2] On May 6, it decides that the attack is material. [t3] And on June 30, the quarter ends. A cyberattack goes on an 8-K, and the four days start when the company decides that it's material. [ok] So the 8-K is due four business days after May 6. Now the wrong answers. [x1] April 20 is when Polar found the attack, and it still had to work out how serious it was. [x2] The 10-Q would make investors wait for months. [x3] And the 10-K does have a cybersecurity item, but it describes how Polar manages that kind of risk in general. It isn't where a new attack gets reported.

## Where to go next (outro)

Those are the three forms. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll take the one number that every public company has to put on its income statement: earnings per share. [date] See you there.
