---
number: 2.2
title: Proof and foreign accounts: // records and the FBAR
subtitle: What a deduction needs, and who hears about an account abroad
bear: globe
links: Federal Tax Procedures: the chapter, its practice questions, and a simulation
---

## Three small accounts (hook)

```screen
# None of these accounts ever held $10,000
[left 46]
image three-bank-books 4:3 ;; A photographer, a bear with a camera, sits at a desk with three small bank books and a pile of hotel receipts
[right]
table Maya's accounts in Portugal | Highest
- @a Savings | $6,000
- @b Checking | 3,500
- @c Joint, with her sister | 2,000
text @q Does she have to tell anyone?
```

Maya takes wedding photos for a living. She lives in Chicago, but she grew up in Portugal, and she still has three small bank accounts there. [a] One never held more than $6,000. [b] One never held more than $3,500, [c] and the one she shares with her sister got up to $2,000. She's paid tax on every cent of the interest. [q] So does she have to tell anyone that the accounts exist? Yes, she does, and if she doesn't, it could cost her more than the accounts are worth. [title] In this video, you'll see what proof a deduction needs, and which report a foreign account needs.

## The proof is on her (proof)

```screen
# A true deduction can still be lost
[left 58]
doc Maya's trip to Denver ;; What her records show
- @amt Amount | $640
- @when Time and place | May 3, Denver
- @lod Hotel receipt | Yes
- @why Business purpose | @blank ==Nothing==
[right]
note @bur Whose job is it? ;; Hers, not the IRS's
note @est Can she estimate? ;; Not for travel, gifts, or a car
```

Let's start with something closer to home. In May, Maya flew to Denver to shoot a wedding, and she deducted the hotel. Then the IRS asks about it. [bur] The job of proving a deduction belongs to her. The IRS doesn't have to prove that she's wrong. And for travel, gifts, and a car, she needs good records. [amt] The amount, [when] and the time and place. [lod] She has the hotel receipt, so far so good. [why] Then the business purpose. [blank] Here, there's nothing. She remembers the wedding very well, but nothing she kept says why she was in Denver. For a gift, she'd also have to show who got it, and how they're connected to her business. [est] And she can't fill the hole with a good guess, because for these costs, estimates don't count. So she really did take the trip, and she can still lose the deduction.

## Which paper for which cost (papers)

```screen
# Three amounts decide which paper she needs
table If she has | She needs
- @a A hotel bill of any size | A receipt
- @b Another travel cost of $75 or more | A receipt
- @c A gift of $250 or more to a charity | A letter from the charity
- @d Donated property claimed at over $5,000 | Usually, an appraisal
```

How much paper does she need? There are a few amounts to know. [a] For a hotel, she needs a receipt, whatever it cost. [b] For her other travel costs, a receipt starts at $75. So she doesn't need one for a $12 sandwich, but she still writes it down. [c] If she gives $250 or more to a charity, a canceled check isn't enough. She needs a letter from the charity, and she needs it by the time she files, not three years later when somebody asks. [d] And if she donates property, like old cameras, and claims more than $5,000, then in most cases, she also needs an appraisal.

## Can the burden move? (shift)

```screen
# In court, the burden can move to the IRS
flow
- @a Did she bring believable evidence? | No > It stays with her
- @b Did she keep records and cooperate? | No > It stays with her
- @d (end) The IRS has to prove the fact
text @nw A company also needs ==@nw2 a net worth of $7 million or less==
```

There's one twist, and it only matters in court. On a question of fact, the burden can move over to the IRS, if she's done her part. [a] She has to bring believable evidence. [b] She needs the records, and she has to have cooperated along the way. [d] Then the IRS has to prove its side of that fact. [nw] A corporation, a partnership, or a trust has one more test. [nw2] Its net worth can't be more than $7 million. Notice who wins here. It's the person who kept the records, and that person didn't need much help to begin with.

## Add them together (fbar)

```screen
# The test looks at the total, not at each account
chart h=680 x=0..12 y=0..12500:5000 $ xt="0 January, 9 September, 12 December"
- @lim hline dark 10000
- @a line gray 0,2500 9,6000 12,3000 at=6.2,6300 ;; Savings
- @b line gray 0,1200 9,3500 12,1500 at=6.2,3950 ;; Checking
- @c line gray 0,800 9,2000 12,500 at=6.2,800 ;; Joint
- @sum line green 0,4500 9,11500 12,5000 at=1,8800 ;; All three together
- @pk dot green 9,11500 at=9.4,11800 ;; $11,500
```

Now, back to Portugal. Here's her year. [a] The savings account goes up to $6,000. [b] The checking account gets to $3,500, [c] and the joint one gets to $2,000. No single account is anywhere near [lim] $10,000. But that's not what the rule asks. [sum] It asks about all of them together. You take the highest balance of each account, and you add them up. $6,000, plus $3,500, plus $2,000. [pk] That's $11,500. And it only has to go over $10,000 at some time in the year. By December, she's down to $5,000, and it doesn't matter. She has to file.

## Two forms, two places (where)

```screen
# The FBAR does not go with the tax return
table  | FBAR | Form 8938
- @n What it is | FinCEN Form 114 | @n2 A tax form
- @w Where it goes | @w1 To FinCEN, online | @w2 To the IRS
- @l Where it starts | @l1 Over $10,000 in total | @l2 Higher amounts
- @d When it is due | @d1 April 15, or October 15 | @d2 With the return
text @both She may need ==@both2 one, the other, or both==
```

The report is called the FBAR. [n] Its real name is FinCEN Form 114. [w] And here's a trap that the exam likes. [w1] It isn't part of her tax return. It goes online to FinCEN, which is a different office in the Treasury. [l] It starts [l1] at more than $10,000 in total. [d] It's due [d1] on April 15, and if she misses that, she gets until October 15 without asking. [n2] Then there's Form 8938. That one is a tax form, [w2] so it goes to the IRS, [d2] with the return. [l2] It covers foreign assets, too, but it starts at higher amounts. [both] Filing one doesn't excuse her from the other. [both2] Some people need both.

## Not only the owner (who)

```screen
# You can owe an FBAR on money that is not yours
cards
- @a :user: The owner ;; Your name is on the account
- @b :store: Over 50% ;; Of the company that owns it
- @c :pen-line: The signer ;; You can move the money
note @boo Maya's bookkeeper in Chicago ;; Can sign checks, so ==@boo2 has to file, too==
```

Who has to file? It's any U.S. person, so that's a citizen, a resident, or a company formed here. And there's more than one way to be connected to an account. [a] The simple one is that your name is on it. [b] You also count if you own more than 50% of the company that has the account. [c] And you count if you can sign for it. That's the one that surprises people. [boo] Say Maya lets her bookkeeper in Chicago sign checks on the savings account. If it goes over $10,000 one year, [boo2] the bookkeeper has to file as well. Not one euro of it belongs to the bookkeeper, but the report isn't about who's rich. It's about who can move the money.

## The case of the 272 accounts (bittner)

```screen
# The Supreme Court counted reports, not accounts
table tight Alexandru Bittner | 
- @late Reports filed late | 5
- @acc Accounts in them, counted each year | 272
- @will On purpose? | No
svg h=300
<g data-at="gov"><text x="0" y="86">The government</text><bar x="360" y="44" width="1000" height="62" /><text x="1390" y="86">$2.72 million</text></g>
<g data-at="ct"><text x="0" y="226">The Court</text><bar x="360" y="184" width="18" height="62" class="green" /><text x="408" y="226" style="fill:var(--green-text)">$50,000 at most</text></g>
```

So what if she just didn't know? That happened to Alexandru Bittner. He was a citizen of both Romania and the United States, and he learned about the FBAR only after he moved back here. [late] He'd missed the deadline for five yearly reports. [acc] And if you count every account in every year, there were 272 of them. [will] Nobody said that he'd done it on purpose. [gov] The government asked for $10,000 for each one, which came to $2.72 million. In 2023, the Supreme Court said no. When it isn't willful, the limit is $10,000 for each report, not for each account. [ct] Five reports, so that's $50,000 at the most.

## If it's on purpose (willful)

```screen
# If she hides an account, the limit follows the money
table Her FBAR is missing | The most it can cost
- @a A good reason, and the balance was reported | Nothing
- @b She did not know | $10,000 for the report
- @c She did it on purpose | $100,000, or ==@c2 50% of the balance== if more
text @crim Hiding an account can also be a crime
```

Let's put the three cases side by side. [a] If she had a good reason, and the balance was properly reported, there's nothing to pay. [b] If she just didn't know, it's up to $10,000 for that year's report. [c] And if she did it on purpose, it's $100,000, [c2] or half of the balance in the account, whichever is more. So for Maya, the penalty could be much bigger than the money. [crim] And hiding an account can also be a crime, with fines and prison. The dollar amounts go up with inflation every year, so learn these round ones.

## All of it on one screen (recap)

```screen
# Proof at home, and accounts abroad
recap
- @r1 A travel cost | @r1b Amount, time, place, and purpose
- @r2 A gift of $250 or more | @r2b A letter from the charity
- @r3 Foreign accounts | @r3b Add the highest balances
- @r4 Over $10,000 at any time | @r4b File an FBAR with FinCEN
- @r5 Not willful | @r5b Per report, not per account
```

Here's all of it. [r1] For a travel cost, [r1b] write down the amount, the time and place, and the purpose. [r2] For a gift of $250 or more, [r2b] get the letter. [r3] For foreign accounts, [r3b] add up the highest balance of each one. [r4] If that's ever more than $10,000, [r4b] file an FBAR, and send it to FinCEN. [r5] And if you miss it without meaning to, [r5b] the penalty is for the report, not for each account.

## Your turn (question)

Here's one from the book. Alex has five foreign accounts and missed the FBAR for one year, but not on purpose. What's the most it can cost? Count carefully. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One missing report, one penalty
[left 46]
table tight
- @f Foreign accounts | 5
- @r Reports missed | 1
- @w On purpose? | No
- (total) @t The most it can cost | $10,000
[right]
answers
- @ok $10,000 ;; One report
- @x1 $50,000 ;; Counts each account
- @x2 $75,000 ;; Half of all the balances
- @x3 $100,000 ;; Only if it was willful
```

[f] There are five accounts, [r] but only one report covers all of them, so Alex missed one report. [w] And it wasn't on purpose. [t] So the most it can cost [ok] is $10,000. Now look at the others. [x1] $50,000 is $10,000 for each account. That's how the government counted, and it lost. [x2] $75,000 is half of the $150,000 in all five, [x3] and $100,000 is the other side of that same willful rule. Neither one fits somebody who made an honest mistake.

## Where to go next (outro)

So write it down on the day it happens, and add up the accounts before you say that they're too small to matter. [links] There's more on both of these on cpabear.com, in the free chapter, with practice questions, and a simulation on records and what they prove. [next] In the next video, somebody files a return two months late, and pays late, too. That's two penalties, and we'll see how they fit together. [date] See you there.
