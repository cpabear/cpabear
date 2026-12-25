---
number: 11.6
title: Related parties: // find the deal behind the deal
subtitle: Follow a strange sale back to a family name
bear: aud
links: Auditing Related Parties: the chapter, practice questions, and simulations
---

## Forty old projectors (hook)

```screen
# Who would pay this much?
[left 50]
image projectors 4:3 ;; A dusty storage room behind a movie theater, with rows of old film projectors under sheets, and an auditor with a clipboard lifting one corner
[right]
doc The projector sale ;; Cub Entertainment
- @what Sold for | $600,000
- @book On the books at | 150,000
- (total) @gain Gain | $450,000
```

Cub Entertainment owns some movie theaters. It had forty old projectors in a storage room, and nobody had used them in years. [what] Then somebody bought all of them, for $600,000. [book] They were on the books at $150,000, [gain] so that's a gain of $450,000. Good for Cub. But if you're the auditor, you should have a question. Who pays that much for forty old projectors? [title] In this video, we'll follow that sale until we find out who the buyer is. It's a good story, and it's also how you audit related parties.

## What the sale did (why)

```screen
# One sale turned a loss into a profit
bridge h=440 $
- @b1 (start) Before the sale | -250,000
- @b2 The gain | +450,000
- @b3 (total) Reported profit | 200,000
note @bank Cub's bank wants to see a profit ;; So somebody at Cub may have needed this sale.
```

First, look at what that sale did. [b1] Without it, Cub lost $250,000 this year. [b2] Add the gain, [b3] and it made $200,000. One deal did that, and it had nothing to do with showing movies. [bank] Cub also has a bank loan, and the bank wants to see a profit. None of that proves anything. Companies sell old equipment all the time. But when one deal matters this much, we want to know why it happened.

## Read it like a stranger (paper)

```screen
# Would two strangers make this deal?
svg h=580
<rect x="0" y="0" width="860" height="562" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Sale agreement</text><path class="gr" d="M40 104H820" />
<g data-at="c1"><text x="40" y="178">Date</text><text x="820" y="178" text-anchor="end">December 29</text></g>
<g data-at="c2"><text x="40" y="262">Price</text><text x="820" y="262" text-anchor="end">$600,000</text></g>
<g data-at="c3"><text x="40" y="346">Payment</text><text x="820" y="346" text-anchor="end">In 18 months, no interest</text></g>
<g data-at="c4"><text x="40" y="430">Buyer</text><text x="820" y="430" text-anchor="end">Juniper LLC</text></g>
<g data-at="c5"><text x="40" y="514">Signed for Cub</text><text x="820" y="514" text-anchor="end">Rosa Vega, CEO</text></g>
</g>
<text data-at="d1" x="960" y="178">Two days before year-end</text>
<text data-at="d2" x="960" y="262">A dealer would pay $200,000</text>
<text data-at="d3" x="960" y="346">Nobody has paid anything yet</text>
<text data-at="d4" x="960" y="430">It started in November</text>
<text data-at="d5" x="960" y="514">Nobody else approved it</text>
```

So we get the agreement, and we read it. For each line, we ask if two strangers would've done it this way. [c1] It's dated December 29. [d1] That's two days before the year ended. [c2] The price is $600,000. [d2] We call a dealer, who'd give us about $200,000. [c3] And look at the payment. [d3] Juniper doesn't have to pay for 18 months, and there's no interest. So Cub hasn't been paid anything yet. [c4] We look up Juniper, [d4] and it was less than two months old when it bought the projectors. It doesn't have a website, or any employees that we can find. [c5] And Rosa Vega signed for Cub. She's the CEO, [d5] and we can't find anyone else who approved it. A deal like this is called a significant unusual transaction. It might be fine. But we need to understand what it's for.

## Same street, same number (match)

```screen
# We asked, and then we kept looking
[left 50]
doc State record ;; Juniper LLC
- @s1 Started | November 6
- @s2 (hl@same) Address | 14 Alder Lane
[right]
doc Rosa's questionnaire ;; From last year's audit file
- @r1 Brother | Leo Vega
- @r2! (hl@same) His address | 14 Alder Lane
[full]
note @list Juniper was not on Cub's list of related parties ;; Asking is only the start.
```

We ask Rosa if she knows the buyer. She says no, it's just a company that wanted some projectors. [list] We'd already asked Cub for a list of its related parties, and Juniper isn't on it. You always start by asking. But you can't stop there, because the thing you're worried about is that they'll leave something out. So we get the state's record for Juniper. [s1] It started in November, [s2] and there's an address. Then somebody on the team remembers a form in last year's file. Every year, Cub's officers fill out a questionnaire about their outside interests, and Cub's form asks about their families, too. [r1] Rosa wrote that she has a brother, Leo, [r2] and where he lives. [same] It's the same address. This time, it was an old form. It could just as easily be the board minutes, or a bank confirmation, or a guarantee on a loan.

## The line you couldn't see (map)

```screen
# Now look at the same deal again
svg h=520
<g data-at="cub"><icon name="building" x="300" y="372" size="72" /><text x="300" y="496" text-anchor="middle" font-weight="500">Cub Entertainment</text></g>
<g data-at="jun"><icon name="building" x="1380" y="372" size="72" /><text x="1380" y="496" text-anchor="middle" font-weight="500">Juniper LLC</text></g>
<g data-at="sale"><path d="M380 408H1300" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><text class="ax" x="840" y="382" text-anchor="middle">Sale, $600,000</text></g>
<g data-at="rosa" data-hide="1" data-fx="fade"><icon name="user" x="300" y="66" size="72" /><text x="300" y="36" text-anchor="middle" font-weight="500">Rosa</text></g>
<g data-at="leo" data-hide="1" data-fx="fade"><icon name="user" x="1380" y="66" size="72" /><text x="1380" y="36" text-anchor="middle" font-weight="500">Leo</text></g>
<g data-at="rosa+0.3" data-hide="1" data-fx="fade"><path d="M300 160V350" stroke="var(--green)" stroke-width="6" /><text x="330" y="268">Runs it, and owns 60%</text></g>
<g data-at="leo+0.3" data-hide="1" data-fx="fade"><path d="M364 102H1316" stroke="var(--green)" stroke-width="6" /><text x="840" y="76" text-anchor="middle">Sister and brother</text></g>
<g data-at="own" data-hide="1" data-fx="fade"><path d="M1380 160V350" stroke="var(--green)" stroke-width="6" /><text x="1350" y="268" text-anchor="end">Owns all of it</text></g>
note @legal It is legal ;; But the reader has a right to know.
```

Here's what Cub showed us. [cub] There's a company, [jun] there's a buyer, [sale] and there's a sale between them. Now put in what we found. [rosa] Rosa runs Cub, and she owns 60% of it. [leo] Leo is her brother. [own] And Juniper's ownership records say that Leo owns all of it. So it wasn't two strangers after all. It was one family, on both sides. Is that illegal? [legal] No. A company can do business with the owner's brother. But they might not bargain the way that strangers would, so the people who read the financial statements have a right to know.

## Who counts? (who)

```screen
# Which of these are related to Cub?
[left 68]
list plain
- @q1 The bank that lends it money, on normal terms
- @q2 The company that sells it nearly all its popcorn
- @q3 A shareholder with 12% of the votes
- @q4 The employees' pension plan, which Cub manages
[right]
countdown
--- @done
# Related means influence, not importance
table | Related? | Why?
- @a1 The bank | No | <An ordinary loan
- @a2 The popcorn supplier | No | <Important, but it has no influence
- @a3 The shareholder | [g:Yes] | <More than 10% of the votes
- @a4 The pension plan | [g:Yes] | <Cub's management runs it
```

So who else would count as a related party? Here are four. [q1] The bank that lends money to Cub, on normal terms. [q2] The company that sells Cub nearly all of its popcorn. [q3] A shareholder with 12% of the votes. [q4] And the employees' pension plan, which Cub manages. [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The bank isn't. It's just a loan. [a2] The popcorn is the one that gets people. Cub really needs that supplier. But being important isn't the same as having influence, so it isn't related. [a3] The shareholder is, because the line is more than 10%. [a4] And so is the pension plan, because Cub's own management controls it. So are the managers themselves, and their immediate families. That's how Leo gets in.

## What we do now (respond)

```screen
# A party they did not tell us about
svg h=330
<trail y="150" stops="e1 210, e2 630, e3 1050, e4 1470" />
<g data-at="e1"><icon name="users" x="210" y="60" size="52" /><text class="sm" x="210" y="214" text-anchor="middle">Tell our team</text><text class="sm ax" x="210" y="262" text-anchor="middle">Right away</text></g>
<g data-at="e2"><icon name="files" x="630" y="60" size="52" /><text class="sm" x="630" y="214" text-anchor="middle">Get every deal</text><text class="sm ax" x="630" y="262" text-anchor="middle">Not just this one</text></g>
<g data-at="e3"><icon name="search" x="1050" y="60" size="52" /><text class="sm" x="1050" y="214" text-anchor="middle">Ask what failed</text><text class="sm ax" x="1050" y="262" text-anchor="middle">Why wasn't it listed?</text></g>
<g data-at="e4"><icon name="wallet" x="1470" y="60" size="52" /><text class="sm" x="1470" y="214" text-anchor="middle">Test them</text><text class="sm ax" x="1470" y="262" text-anchor="middle">Can Juniper pay?</text></g>
note @lie Did Rosa hide it on purpose? ;; Then consider fraud, and doubt what else she told us.
```

Now, this is a serious problem, and it isn't because Leo is her brother. It's because nobody told us. [e1] We tell the rest of the team right away, because they might've seen the name somewhere else. [e2] We ask Cub for every deal with Juniper, and not just this one. [e3] We ask why its controls didn't catch it. [e4] And we test the deals. We read them, we ask Juniper to confirm the terms, and we find out if it can pay. Juniper sends us its financial statements, and it has $4,000 in the bank. [lie] And if Rosa hid this on purpose, we have to think about fraud. We also have to go back over the other things that she told us.

## What the note has to say (note)

```screen
# The note says how the buyer is related
[left 56]
doc Note 9 ;; Related party transactions
- @n1 Buyer | Owned by the CEO's brother
- @n2 What was sold | 40 used projectors
- @n3 Amount | $600,000
- @n4 Still owed | $600,000
- @n5 ~~@cut Terms~~ | ~~@cut Same as for anyone~~
[right]
note @prove Can Cub prove it? ;; If not, and the line stays, our opinion is qualified or adverse.
```

So what does Cub have to tell people? [n1] It has to say how the buyer is related to Cub, [n2] what the deal was, [n3] how much it was for, [n4] and how much is still owed. And Cub wants to add one more line. [n5] It says that Juniper got the same terms as anyone would. That's called an arm's-length claim. [prove] Cub can only say it if it can back it up. We have a dealer who'd pay $200,000. [cut] So it has to come out. If Cub won't take it out, that's a departure from GAAP, and our opinion is qualified or adverse. And a good note doesn't fix a bad number. Juniper has $4,000. If it can't pay the rest, that $600,000 receivable is too high, whatever the note says.

## Before you answer (recap)

```screen
# Ask, and then look for yourself
recap
- @r1 Read the strange deals | Timing, price, terms, and buyer
- @r2 Look past the list | Minutes, files, and ownership records
- @r3 Ask who has influence | Being important is not enough
- @r4 Check the note | Arm's length has to be proved
```

[r1] Read the deals that look strange, and ask if strangers would've made them. [r2] Get the client's list, and then look for the names that aren't on it. [r3] A party is related if it has influence, and not just because it's important. [r4] And nobody gets to say "arm's length" unless they can prove it. Cub isn't an issuer, so we used AU-C 550. For an issuer, it's AS 2410, and you'd also look closely at what the company pays and lends to its top executives.

## One from the book (question)

Here's one from the book. Grizzly has four kinds of deals, and one of them could be a sign of a related party that nobody mentioned. Don't look for the biggest one, or the most important one. Look for the one that two strangers wouldn't make. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one would strangers not make?
[left 36]
table Grizzly's deals | Strange?
- @a The sales, loan, and supplies | No
- @b The equipment | ==@b+0.6 Yes==
[right]
answers
- @ok Equipment bought from a new company at twice the market price ;; Who pays double, and why?
- @x1 Recurring sales to a major customer... ;; Important, on normal terms
- @x2 A bank loan at a market rate... ;; An ordinary loan
- @x3 Purchases from a sole supplier... ;; Grizzly pays what everyone pays
```

[a] Three of these are on normal terms. [b] One of them isn't. [ok] It's the equipment. Grizzly paid double, to a company that just started. It's Cub's deal the other way around. This time, the money is going out, and we'd want to know who's on the other end. [x1] The customer is a big one, but it buys on the same terms as everybody else. [x2] The loan is at a market rate, and it's normal for a bank to want collateral. [x3] And there's only one supplier, so Grizzly depends on it. But it pays the published price, the same as anyone. Depending on somebody doesn't make them related.

## Where to go next (outro)

So when a deal doesn't make sense, find out who's on the other side. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you go through a company's records and look for the names it left out. [next] In the next video, the year is over, but things keep happening. We'll sort out which ones change the financial statements. [date] See you there.
