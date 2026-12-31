---
number: 8.4
title: Winning an exemption // and keeping it
subtitle: Two tests, one letter, and what can void it
bear: flag
links: Tax-Exempt Organizations: the chapter, its practice questions, and a simulation
---

## A school loses its exemption (hook)

```screen
# Why did this school lose its exemption?
[left 66]
doc Bob Jones University v. United States ;; U.S. Supreme Court, 1983
- @d1 What it was | A religious school
- @d2 Its rule for students | No interracial dating
- @d3 The IRS, in 1976 | Took away its exemption
- @d4 The Court | The IRS was right
- (hl@d5+1) @d5! The reason | Racial discrimination
[right]
image banker 1:1 w=360
```

This is a real case. [d1] Bob Jones University was a religious school, and religion and education are both on the list of things that an exempt organization can be for. [d2] But it banned interracial dating and marriage. [d3] In 1976, the IRS took away its tax exemption. The university went to court, and in 1983, the case was decided by the Supreme Court. [d4] It said that the IRS was right. [d5] The ban was a form of racial discrimination. And to be exempt, an institution has to serve a public purpose, and it can't be contrary to established public policy. [title] So being on the list isn't enough. In this video, you'll learn how an organization wins its exemption, and what can take it away.

## Two tests (tests)

```screen
# What the papers say, and what it really does
[left 44]
image paper-mill 1:1 w=430
[right]
list plain
- @o **The organizational test**
- @o1 The articles limit its purpose
- @o2 If it closes, the assets go to an exempt purpose
list plain
- @p **The operational test**
- @p1 It operates exclusively for that purpose
- @p2 In practice, all but a small part
```

Sam wants to turn an old mill into the Bear Creek Museum, and he wants it to be a {501(c)(3)|five oh one, c, three}. You know the list of purposes from REG, and a museum is education, so that part's easy. But there are two tests to pass. [o] The first one is about the papers. [o1] The articles have to limit the museum to its exempt purpose. [o2] And they have to say that if it ever closes, whatever's left goes to an exempt purpose, too. Sam's first draft said that the collection would go to his family. That fails, even if the museum never closes. [p] The second test is about what the museum really does. [p1] The law says that it has to be operated exclusively for its purpose. In practice, [p2] only a small part of what it does can be for something else.

## Twenty-seven months to apply (apply)

```screen
# Apply in time, and it counts from the first day
timeline 0..32 pad=150 w=420
- @i 0.7 March 10, 2026 ;; The museum is formed
- @f 14 ^ May 2027 ;; Sam files Form 1023
- @m3 28 June 30, 2028 ;; The last day to file
- @b span green 0.7..32 Exempt from March 10, 2026
eq @m March 31, 2026 | @m2 + 27 months | @m3 = June 30, 2028
small @n No need to apply: churches, and public charities that normally take in $5,000 or less
```

Next, he has to ask for it. [i] Say that the museum is formed on March 10, 2026. He applies on Form 1023, or on the shorter 1023-EZ, if the museum's small enough. He has 27 months, but watch where the count begins. [m] It starts at the end of the month, so that's March 31. [m2] Add 27 months, [m3] and he has until June 30, 2028. [f] He sends it in May of 2027, so he's in time. [b] And that means the exemption goes all the way back to March 10, 2026. If he were late, it usually wouldn't. [n] Churches don't have to apply at all, and neither do public charities that normally take in $5,000 or less.

## Is the public behind it? (support)

```screen
# A charity has to show that it is public
[left 68]
table What it can show | What it is
- @k1 It is a church, a school, or a hospital | Public charity
- @k2 At least one-third of its support is from the public | Public charity
- @k3 At least 10% is, and other facts back it up | Public charity
- @k4 None of these | Usually a private foundation
[right]
image charitable-floor-lanes 1:1 w=360
--- @sup
# Most of Ruth's gift is not public support
stack max=600 Five years of support: $600,000
- @r1 gray 300 $300,000 ;; Ruth
- @r2 dark 148 $148,000 ;; Small gifts
- @r3 dark 80 $80,000 ;; Town
- @r4 gray 72 $72,000 ;; Investments
stack max=600 What counts as public
- @p2! green 148 $148,000 ;; Small gifts
- @p3! green 80 $80,000 ;; Town
- @q2! green 12 $12,000 ;; Ruth
eq @q! 2% × $600,000 = $12,000 for any one person
eq @w! $240,000 ÷ $600,000 | @w2! **= 40%, and one-third is enough**
```

You saw in REG that a private foundation has stricter rules, so Sam wants a public charity. [k1] Some are public because of what they are, like a church, a school, or a hospital. [k2] Most of the others show that at least one-third of their support comes from the public. [k3] With 10% or more, a charity can still make it, if other facts show that the public's behind it. [k4] If it can't show any of these, it's usually a private foundation. [sup] Let's add up the museum's first five years. [r1] One person, Ruth, gave $300,000. [r2] Hundreds of neighbors gave $148,000, in small amounts. [r3] The town gave a grant of $80,000. [r4] And there's $72,000 of interest and dividends. That's $600,000. Now, how much of it is public? [q] Any one person's gifts only count up to 2% of the total. [q2] So out of Ruth's $300,000, only $12,000 counts. [p2] The small gifts all count, [p3] and so does the town's grant, because a government has no limit. The interest doesn't count. That's $240,000, [w] and out of $600,000, [w2] it's 40%. The museum passes.

## What can void the letter (void)

```screen
# This letter is worth protecting
[left 66]
doc IRS determination letter ;; Bear Creek Museum
- @l1 Exempt under | Section 501(c)(3)
- @l2 Effective | March 10, 2026
- @l3 Status | Public charity
[right]
image donation 1:1 w=360
--- @v0
# What can void the letter?
[left 68]
table If the museum does this | How much is allowed
- @v1 Takes part in a campaign | ==@v1b None==
- @v2 Lets insiders have its earnings | ==@v2b None==
- @v3 Lobbies for a law | Not a substantial part
- @v4 Runs an unrelated business | Not its primary activity
- @v5 Skips its annual return | Not 3 years in a row
[right]
image donation-jar 1:1 w=360
```

When the IRS agrees, it sends a determination letter. [l1] The museum is exempt, [l2] back to the day that it was formed, [l3] and it's a public charity. Now, what can void that letter? [v0] For each one, ask how much is allowed. [v1] A friend of Sam's is running for mayor, and wants to use the museum's mailing list for free. Sam has to say no. A 501(c)(3) can't take any part in a campaign, for or against a candidate, [v1b] and there's no amount that's small enough. [v2] The same goes for letting its earnings go to insiders, like Sam or the board. That's called private inurement, [v2b] and there's no safe amount of that, either. [v3] Lobbying is different, because it's about a law, and not a candidate. The museum can do some, as long as it isn't a substantial part of what it does. Or it can elect a test with a dollar limit. [v4] It can run a business on the side, but if that turns into its primary activity, it fails that second test. [v5] And the last one is just paperwork, but it takes away a lot of letters.

## The return that everybody forgets (file)

```screen
# Exempt from tax, but not from filing
table Form | Who files it
- @f1 990-N, a postcard online | Receipts are normally $50,000 or less
- @f2 990-EZ | Receipts under $200,000, and assets under $500,000
- @f3 990 | Everybody bigger, by either one
- @f4 990-PF | Private foundations, of any size
eq @s Receipts of $120,000, and assets of $650,000: | @s2! **Form 990**
note @three Three years missed in a row ;; The exemption ends automatically
```

The museum still has to send in a return every year, and its size decides which one. [f1] If it normally takes in $50,000 or less, it's just a postcard online. [f2] For the 990-EZ, there are two limits, and it has to be under both. [f3] Over either one, it's the full Form 990. [f4] And a private foundation has its own form, no matter how small it is. [s] So say that the museum takes in $120,000, and it has $650,000 of assets. Which one is it? [pause 1.5] [s2] It's the full 990, because of the assets. [three] And if it misses three years in a row, the exemption ends, automatically. The museum would have to apply all over again. Churches are the exception here, too. They don't have to file one.

## When only a tax is due (pay)

```screen
# The tax falls on people, not on the museum
[left 50]
table Sam's pay | Amount
- @a What he gets | $140,000
- @b What it is worth | (90,000)
- (total) @x Excess benefit | $50,000
small @ins It could also cost the letter, since Sam is an insider
[right]
table Who owes what | Tax
- @t1 Sam, 25% | $12,500
- @t2 Sam, if he keeps it, 200% | 100,000
- @t3 A board member who knew, 10% | 5,000
- @t4 The museum | ==@t4+0.6 0==
```

Now let's look at something that usually only costs a tax. [a] The board pays Sam $140,000 a year to run the museum. [b] But the job's worth $90,000. [x] So there's an excess benefit of $50,000. [ins] That's an insider getting the museum's money, so it could cost them the letter. But then a whole town would lose its museum, over one salary. So the law has a step in between, and it's a tax on the person. [t1] Sam owes 25% of the excess, and that's $12,500. [t2] If he doesn't give the $50,000 back in time, he owes another 200%. That's $100,000. [t3] And a board member who approved it, and knew that it was too much, owes 10%. Here that's $5,000, and it can't go over $20,000. [t4] The museum itself doesn't pay any of it.

## All of it on one screen (recap)

```screen
# Win it, and keep it
recap
- @h1 Two tests | @h1b The papers, and what it does
- @h2 27 months to apply | @h2b Exempt from the first day
- @h3 One-third from the public | @h3b One person counts up to 2%
- @h4 Campaigns and insiders | @h4b No amount is allowed
- @h5 No return for 3 years | @h5b The exemption ends
- @h6 An overpaid insider | @h6b A 25% tax on the insider
```

So here's all of it. [h1] There are two tests, [h1b] one for the papers, and one for what it really does. [h2] Apply within 27 months, [h2b] and it counts from the first day. [h3] To be a public charity, it usually needs one-third from the public, [h3b] and one person only counts up to 2%. [h4] For campaigns and for insiders, [h4b] no amount is allowed. [h5] Miss the return three years in a row, [h5b] and it's gone. [h6] And if an insider is overpaid, [h6b] the tax is on the insider.

## One from the book (question)

Here's one from the chapter. A public charity might do four different things. Three are allowed, and the other one can take away its exemption, even if it only happens once. For each of them, ask how much is allowed. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one has no safe amount?
[left 64]
answers
- @ok Publishing a statement that endorses a candidate ;; Any part in a campaign is too much
- @x1 Lobbying for a state literacy bill with 2% of its budget ;; A small part is allowed
- @x2 Selling advertising in its monthly magazine ;; Taxed, but it keeps the exemption
- @x3 Paying its director what similar charities pay ;; That is fair pay for the work
[right]
image museum-cafe 1:1 w=380
```

It's the endorsement. [ok] That's taking part in a campaign, and one statement is enough. [x1] The bill is lobbying, and it's only 2% of the budget. That isn't a substantial part, so it's fine. [x2] Selling ads is a business, and the charity will probably pay tax on it. But it's a side business, so it keeps its exemption. [x3] And there's nothing wrong with paying a director. It's only a problem when it's more than the job is worth.

## Where to go next (outro)

So if somebody asks what an organization can get away with, start with how much is allowed. For a couple of things, it's none. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you check a memo about five organizations. [next] In the next video, the museum starts to make money in other ways, like a gift shop, and a parking lot. When does a charity pay tax like a business? [date] See you there.
