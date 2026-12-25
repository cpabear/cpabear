---
number: 13.2
title: How the S election ends
subtitle: Three ways, and a different date for each
bear: hourglass
---

## A quiet sale (hook)

```screen
[left 44]
image ski-lodge 4:3 ;; A bear in a ski lodge, handing a stock certificate to a friend across a table, with snowy mountains in the window
[right]
# Nobody voted, and it ended for everybody
table October 1, 2027
- @sold Lena sells | Her 2%
- @to The buyer | A partnership
- @told The other owners | Never asked
text @stops The S election ends ==@stops+0.8 that day==
```

Grizzly Inc. runs a ski lodge, and it's been an S corporation for years. On October 1, 2027, [sold] one of the owners, Lena, sells her shares. It's just 2% of the stock. [to] The buyer is a small partnership that her friends own. [told] Nobody asks the other shareholders, and nobody votes. [stops] And on that day, Grizzly stops being an S corporation, for every one of them. [title] In this video, you'll see the three ways that an S election can end. Each one ends it on a different date, and the date is what the exam asks for.

## Three ways (ways)

```screen
# How it ends tells you when it ends
table What happens | The election ends
- @w1 Grizzly breaks a rule | That same day
- @w2 The owners revoke it | On a date that they can choose
- @w3 Too much passive income | At the start of year 4
```

Here are the three. [w1] The first is an accident, most of the time. Grizzly breaks one of the rules for being an S corporation, and the election ends that same day. [w2] The second is on purpose. The owners decide that they don't want it anymore, so they revoke it, and they get to choose the date. [w3] The third one takes three years. It's for a company that used to be a C corporation, and earns too much from passive income. Let's take them one at a time.

## Breaking a rule (rule)

```screen
# The year is cut where the rule broke
timeline 0..12 pad=110
- 0 January 1
- @oct 9 October 1 ;; Lena's sale
- 12 December 31
- @s span gray 0..9 S corporation
- @c span green 9..12 C corporation
table It would be the same if
- @a A nonresident alien buys a share
- @b A 101st shareholder appears
- @d Grizzly issues preferred stock
```

Start with Lena. A partnership can't own stock in an S corporation, so the sale broke a rule. [oct] It happened on October 1, and that's when the election ends. [s] Grizzly's S corporation year stops the day before, on September 30. [c] And on October 1, a C corporation year begins. So 2027 has two short years in it, and two tax returns. [a] It would've been the same if she'd sold to a nonresident alien. [b] Or if the number of shareholders went from 100 to 101. [d] Or if Grizzly issued preferred stock, since that's a second class. There's no grace period, and it doesn't wait for the end of the year.

## Taking a vote (vote)

```screen
# Count all of the shares, not only the votes
stack @v max=1000 Shares that can vote: 800
- @v1 green 440 440 ;; Want to revoke: 55%
- gray 360 360 ;; Do not
stack @all max=1000 All of the shares: 1,000
- @a1 green 440 440 ;; Want to revoke: 44%
- gray 560 560 ;; Everyone else
- (mark) @half 500 Half
```

Now the second way. The owners change their minds. How many of them have to agree? More than 50% of the shares, and you have to be careful about which shares. [v] Grizzly has 800 shares that can vote, and 200 that can't. [v1] Say that owners with 440 voting shares want out. That's 55% of the votes, so it sounds like enough. [all] But for this, nonvoting shares count, too. [a1] 440 out of 1,000 is only 44%. [half] They'd need more than 500, so nothing happens, and Grizzly stays an S corporation. It took everybody to start the election. It only takes more than half to end it.

## Which date? (dates)

```screen
# The date on the form beats the date it was filed
svg h=610
<text class="ax" x="470" y="36">2027</text><text class="ax" x="1070" y="36">2028</text>
<g data-at="r1"><text x="0" y="108" font-weight="500">Filed February 20</text><text class="ax" x="0" y="154">No date named</text></g>
<g data-at="r1c" data-fx="fade"><bar x="470" y="76" width="1200" class="green" /><text class="sm" x="470" y="196">C corporation from January 1, 2027</text></g>
<g data-at="r2"><text x="0" y="288" font-weight="500">Filed April 20</text><text class="ax" x="0" y="334">No date named</text></g>
<g data-at="r2" data-fx="fade"><bar x="470" y="256" width="582" class="gray" /></g>
<g data-at="r2c" data-fx="fade"><bar x="1070" y="256" width="600" class="green" /><text class="sm" x="1070" y="376">From January 1, 2028</text></g>
<g data-at="r3"><text x="0" y="468" font-weight="500">Filed February 20</text><text class="ax" x="0" y="514">Names August 1</text></g>
<g data-at="r3" data-fx="fade"><bar x="470" y="436" width="330" class="gray" /></g>
<g data-at="r3c" data-fx="fade"><bar x="820" y="436" width="850" class="green" /><text class="sm" x="820" y="556">From August 1, 2027</text></g>
```

Say that they get their votes, and file a revocation. When does it take effect? First, look for a date in it. If there isn't one, it works a lot like starting an election. [r1] File it by March 15, [r1c] and it goes back to January 1. Grizzly is a C corporation for all of 2027. [r2] File it after March 15, [r2c] and it waits until January 1 of the next year. [r3] But the owners can also write down a date in the future, such as August 1. [r3c] Then that's the date, and Grizzly has a short S year and a short C year. So if you see a date on the form, use it. The 15th of March only matters when there isn't one.

## Too much passive income (passive)

```screen
# Three years over 25%, and it ends
svg h=560
<path d="M0 441.5H1680" stroke="var(--text)" stroke-width="3" />
<column x="80" y="216" width="230" height="224" class="gray" data-at="p1" /><text data-at="p1" x="195" y="190" text-anchor="middle" font-weight="500">28%</text><text class="ax" x="195" y="498" text-anchor="middle">2024</text>
<column x="500" y="192" width="230" height="248" class="gray" data-at="p2" /><text data-at="p2" x="615" y="166" text-anchor="middle" font-weight="500">31%</text><text class="ax" x="615" y="498" text-anchor="middle">2025</text>
<column x="920" y="160" width="230" height="280" class="gray" data-at="p3" /><text data-at="p3" x="1035" y="134" text-anchor="middle" font-weight="500">35%</text><text class="ax" x="1035" y="498" text-anchor="middle">2026</text>
<g data-at="p4"><text x="1455" y="334" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">C corporation</text><text x="1455" y="380" text-anchor="middle" class="ax">From January 1</text></g><text class="ax" x="1455" y="498" text-anchor="middle">2027</text>
<path data-at="line" data-fx="fade" d="M0 240H1270" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text data-at="line" x="1290" y="253" font-weight="500">25%</text>
<text data-at="ep" class="ax" x="0" y="46">Passive income, as a share of gross receipts</text>
note @only Only with earnings from C corporation years ;; Always an S corporation? This cannot happen
```

The third way is slow. [ep] Suppose that Grizzly earns a lot from passive income. That means interest, dividends, rents, and royalties. [line] The line is at 25% of gross receipts. [p1] In 2024, it's 28%, so that's one year over the line. [p2] In 2025, 31%. That's two. [p3] In 2026, 35%. That's three in a row, [p4] and the election ends at the start of the fourth year. If any one of them had been 25% or less, the count would start again. But read this part twice. [only] It can only happen to a company that used to be a C corporation, and still has earnings and profits left from those years. If it's always been an S corporation, passive income can't end the election. The exam loves to leave that clue in the first sentence.

## Splitting the year (split)

```screen
# One year of income, cut in two
stack @all max=365 Grizzly's income for 2027: $365,000
- @s gray 273 273 days ;; $273,000 to the shareholders
- @c green 92 92 days ;; $92,000 taxed to Grizzly
table  | By the day | By the books
- @s S corporation | @s $273,000 | @bs2 $300,000
- @c C corporation | @c 92,000 | @bs2 65,000
- @dft Used | @dft By default | @who2 If every affected owner agrees
```

Back to Lena's sale, on October 1. Grizzly earned $365,000 in 2027. How much of it belongs to each short year? [all] By default, you spread it evenly over the days, so that's $1,000 a day. [s] January 1 through September 30 is 273 days, so $273,000 passes through to the shareholders. [c] The other 92 days are $92,000, and Grizzly pays corporate tax on that. [dft] That's what happens when nobody does anything. But a ski lodge doesn't earn the same amount every day. [bs2] Its books show $300,000 by the end of September. The company can close the books on the last day of the S year, and use the real numbers, [who2] if every affected shareholder consents. There's one time when it has to. If 50% or more of the stock is sold during the year, it must close the books, whether they like it or not.

## Getting it back (wait)

```screen
# After it ends, there is a long wait
blocks 5 ;; First tax year | Fifth tax year
- @five gray 5
text @elect Grizzly generally cannot elect again for **five tax years**
note @acc If it was an accident, there is a way out ;; The IRS can waive it, when the company fixes the problem quickly
```

Could Grizzly just elect again next year? [five] Not without permission. [elect] After an election ends, a corporation generally has to wait five tax years, unless the IRS lets it back in sooner. That's why Lena's sale is so serious. [acc] But she didn't mean to do any of this. When it's an accident, and the company fixes it quickly, the IRS can waive it. So Grizzly should get those shares back from the partnership right away, and ask the IRS.

## All of it on one screen (recap)

```screen
# When does the election end?
recap
- @r1 A rule is broken | @r1b That day
- @r2 Revoked, with a date | @r2b On that date
- @r3 Revoked by March 15, with no date | @r3b January 1 of this year
- @r4 Revoked later, with no date | @r4b January 1 of next year
- @r5 3 years of passive income over 25% | @r5b The start of year 4
```

So here's when it ends. [r1] If a rule is broken, [r1b] it's that day. [r2] If more than half of the shares revoke it, and name a date, [r2b] it's that date. [r3] If they don't name one, and file by March 15, [r3b] it goes back to January 1. [r4] If they file later than that, [r4b] it's the next January 1. [r5] And if a former C corporation has three years of too much passive income, [r5b] it's the start of the fourth year.

## Your turn (question)

Here's one from the book. The shareholders of Bear Co. file a revocation. There are a few dates in the story, and more than one of them looks right. Check that enough of them agreed, and then find the date that counts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The revocation names its own date
[left 50]
timeline 0..12 pad=90
- @file 2.3 ^ March 10 ;; Filed
- 0 January 1
- @name 6 July 1 ;; Named
- 12 December 31
- @s span gray 0..6 S corporation
- @c span green 6..12 C corporation
table
- @sh Shares that agreed | 60%
[right]
answers
- @x1 January 1, 2027 ;; Only with no date named
- @x2 March 10, 2027 ;; That is for a broken rule
- @ok July 1, 2027
- @x3 January 1, 2028 ;; Filed late, with no date
```

[sh] 60% of the shares is more than half, so the revocation is good. [file] They filed it on March 10, and that's before March 15. If you stopped there, you'd say January 1. [name] But the form names a date, July 1, so that's the one you use. [s] Bear is an S corporation through June 30, [c] [ok] and a C corporation from July 1. Now the wrong answers. [x1] January 1, 2027, is right only if no date was named. [x2] March 10 treats it like Lena's sale. That's how it works when a rule is broken, and nobody broke one here. [x3] And January 1, 2028, is for a revocation that comes in after March 15, with no date in it.

## Where to go next (outro)

So before you look at the calendar, ask how it ended. [links] The full chapter is free on cpabear.com, along with practice questions on all three ways. [next] In the next video, the election is safe, and it's time to do the tax return. We'll sort one company's income and expenses, and see what goes on page 1, and what each shareholder gets separately. [date] See you there.
