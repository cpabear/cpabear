---
number: 8.5
title: When a charity // runs a business
subtitle: Two buckets, and what gets lifted back out
bear: painting
links: Tax-Exempt Organizations: the chapter, its practice questions, and a simulation
---

## A tax bill for a charity (hook)

```screen
[left 44]
image museum-cafe 1:1 w=430
[right]
# Why does a charity owe income tax?
table Bear Creek Museum | This year
- @a Is it exempt? | Yes, a 501(c)(3)
- @b Where its profits go | Free classes for kids
- @c Its income tax | ==@c+0.8 $12,600==
```

[a] The Bear Creek Museum has its letter from the IRS, so it's exempt. [b] It doesn't pay its profits out to anybody. They go to free history classes for kids. [c] And this year, it still owes $12,600 of income tax. Why? [title] It isn't about where the money goes. It's about where the money came from. In this video, you'll sort everything that a museum takes in, and work out that tax.

## Three questions (three)

```screen
# It takes three yeses to be taxed
[left 64]
list numbers
- @q1 Is it a trade or business? ;; Selling goods or services for income
- @q2 Is it carried on regularly? ;; About as often as a competitor would
- @q3 Is it unrelated to the mission? ;; Look at the activity itself
text @no Where the profits go ==@no+1.4 is not on the list==
[right]
image banker 1:1 w=380
```

Say that the museum runs a parking lot, and the lot across the street pays tax on what it makes. That isn't fair, so there's a tax on unrelated business income. It takes a yes to three questions. [q1] Is it a trade or business? That's selling something, to bring in money. [q2] Is it carried on regularly, the way that a competitor would do it? [q3] And is it unrelated to the mission? For that one, look at the activity itself, and ask if it does something important for the museum's purpose. [no] Paying for the kids' classes doesn't count, and that's the mistake that most people make.

## Two buckets (buckets)

```screen
# Sort the activities into two buckets
svg h=560
<path d="M0 20 L44 440 H596 L640 20" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M820 20 L864 440 H1636 L1680 20" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="m1"><icon name="ticket" x="210" y="130" size="80" class="green" /><text x="210" y="254" text-anchor="middle" font-weight="500">Tickets</text></g>
<g data-at="m2!"><icon name="book-open" x="430" y="130" size="80" class="green" /><text x="430" y="254" text-anchor="middle" font-weight="500">Books</text></g>
<g data-at="b1!"><icon name="coffee" x="960" y="60" size="80" /><text x="960" y="184" text-anchor="middle" font-weight="500">Mugs</text></g>
<g data-at="b2"><icon name="square-parking" x="1150" y="60" size="80" /><text x="1150" y="184" text-anchor="middle" font-weight="500">Parking lot</text></g>
<g data-at="b3"><icon name="megaphone" x="1345" y="60" size="80" /><text x="1345" y="184" text-anchor="middle" font-weight="500">Ads</text></g>
<g data-at="b4"><icon name="utensils" x="1530" y="60" size="80" /><text x="1530" y="184" text-anchor="middle" font-weight="500">Dinner</text></g>
<g data-at="b5"><icon name="shirt" x="1020" y="250" size="80" /><text x="1020" y="374" text-anchor="middle" font-weight="500">Thrift shop</text></g>
<g data-at="b6"><icon name="handshake" x="1250" y="250" size="80" /><text x="1250" y="374" text-anchor="middle" font-weight="500">Sponsor</text></g>
<g data-at="b7"><icon name="cake-slice" x="1470" y="250" size="80" /><text x="1470" y="374" text-anchor="middle" font-weight="500">Bake sale</text></g>
<g data-at="m"><text x="320" y="500" text-anchor="middle" font-weight="500">Its mission</text><text class="ax" x="320" y="548" text-anchor="middle">Not taxed</text></g>
<g data-at="b"><text x="1250" y="500" text-anchor="middle" font-weight="500">Its business</text><text class="ax" x="1250" y="548" text-anchor="middle">Taxed, unless there is an exception</text></g>
```

So let's take two buckets. [m] One's for the mission, and that isn't taxed. [b] The other one's for business. [m1] People buy tickets to see the museum. That's the mission. Next is the gift shop, and it sells books about the old mills, and mugs with bears on them. It's the same shop, and the same cash register. So is it the same bucket? [pause 1.5] No. [m2] The books teach people about history, so they're mission. [b1] The mugs don't, so they're business. You test each kind of thing on its own. [b2] The museum owns a lot downtown, and its own staff parks cars there for commuters. Business. [b3] It sells ads in its magazine, and that's business, too, even if the articles are about history. [b4] Then there's a harvest dinner, [b5] a thrift shop, [b6] a bank that sponsors an exhibit, [b7] and a bake sale every Saturday. For now, put them all in the business bucket.

## Lift these back out (lift)

```screen
# These four come back out
svg h=560
<g data-at="x1"><icon name="utensils" x="50" y="10" size="80" class="green" /><text x="140" y="42" font-weight="500">The harvest dinner</text><text class="ax" x="140" y="90">One night a year is not regular</text></g>
<g data-at="x2"><icon name="shirt" x="50" y="150" size="80" class="green" /><text x="140" y="182" font-weight="500">The thrift shop</text><text class="ax" x="140" y="230">Everything in it was donated</text></g>
<g data-at="x3"><icon name="handshake" x="50" y="290" size="80" class="green" /><text x="140" y="322" font-weight="500">The sponsor</text><text class="ax" x="140" y="370">The museum only says thank you</text></g>
<g data-at="x4"><icon name="cake-slice" x="50" y="430" size="80" class="green" /><text x="140" y="462" font-weight="500">The Saturday bake sale</text><text class="ax" x="140" y="510">Volunteers do nearly all the work</text></g>
<path d="M960 130 L1004 440 H1636 L1680 130" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="s1"><icon name="coffee" x="1130" y="210" size="80" /><text x="1130" y="334" text-anchor="middle" font-weight="500">Mugs</text></g>
<g data-at="s2"><icon name="square-parking" x="1330" y="210" size="80" /><text x="1330" y="334" text-anchor="middle" font-weight="500">Parking lot</text></g>
<g data-at="s3"><icon name="megaphone" x="1530" y="210" size="80" /><text x="1530" y="334" text-anchor="middle" font-weight="500">Ads</text></g>
<g data-at="s"><text x="1320" y="500" text-anchor="middle" font-weight="500">Still taxed</text></g>
--- @ban
# A thank-you comes out, but an ad may not
[left 70]
table What the bank's banner says | It is | Taxed?
- @n1 Thank you to Black Bear Bank | A thank-you | No
- @n2 Its logo and web address | A thank-you | No
- @n3 The best rates in town | An ad | ==@n3+1 It can be==
- @n4 $50 off your first loan | An ad | ==@n4+1 It can be==
[right]
image check 1:1 w=340
```

But some of these don't stay there. [x1] The harvest dinner is one night a year. That isn't regular, so it's a no on question two. [x2] The thrift shop is open every day, but everything in it was donated, and there's an exception for that. [x3] The sponsor comes out if all the museum does is say thank you. [x4] And the bake sale is every week, but volunteers do nearly all of the work, so that's out, too. There are a few more, like bingo, if it's legal there, or a cafeteria for the people who work there. [s] What's left is [s1] the mugs, [s2] the parking lot, [s3] and the ads. [ban] Be careful with the sponsor. It depends on the words on the banner. [n1] If it thanks the bank by name, [n2] or shows its logo and its web address, that's fine. [n3] But if it says that the bank has the best rates in town, [n4] or offers a deal, that's an ad. Then it isn't a sponsor's gift anymore, and it can be taxed.

## Investment income (passive)

```screen
# Investment income is out, with a few exceptions
[left 68]
table What it gets | Is it taxed?
- @p1 Dividends, interest, and royalties | No
- @p3 Rent from a building | No
- @p4 A gain on an investment | No
- @u2 Interest, rent, or royalties from a company it controls | It can be
- @u3 Income from S corporation stock | Yes
- @u1 Income from something it borrowed to buy | ==@u1 The debt's share==
[right]
image paper-mill 1:1 w=360
--- @debt
# The debt is 40% of the building's basis
[left 66]
stack max=500 The building's average basis for the year: $500,000
- @own gray 300 $300,000 ;; The rest
- @owe green 200 $200,000 ;; Average debt
eq @d1 $200,000 ÷ $500,000 | @d2 **= 40%**
eq @d3 $30,000 of rent - $10,000 of costs = $20,000
eq @d4 $20,000 × 40% | @d5 **= $8,000 taxed**
[right]
image estate 1:1 w=370
```

Next is investment income. A museum with some savings isn't competing with anybody. [p1] So dividends, interest, and royalties are out. [p3] So is rent from a building, [p4] and a gain on an investment. But there are a few exceptions. [u2] If it owns more than half of a company, then interest, rent, or royalties from that company can be taxed. [u3] If it owns stock in an S corporation, all of that income is taxed. [u1] And the big one is debt. If it borrowed to buy something, the debt's share of the income is taxed. [debt] The museum owns a small office building, and rents it to a law firm. Normally, that rent isn't taxed. [own] But the museum borrowed to buy it, and it still owes some of that loan. The building's average basis this year is $500,000, [owe] and the average debt is $200,000. [d1] [d2] That's 40%. [d3] The rent is $30,000, and its costs are $10,000. That leaves $20,000, [d4] and 40% of it is taxed. [d5] That's $8,000.

## Work out the tax (compute)

```screen
# Every business stands on its own
[left 66]
table Business | Receipts | Costs | Counted
- @c1 Mugs | $48,000 | ($33,000) | @c1b $15,000
- @c2 Parking lot | 88,000 | (50,000) | @c2b 38,000
- @c3 Rent, at 40% | 12,000 | (4,000) | @c3b 8,000
- @c4 Ads | 20,000 | (26,000) | @c4b! ==@c4b+0.5 0==
- (total) @t All of them | | | @t! $61,000
[right]
cap @s1 The tax
text @s1! $61,000 - $1,000
text @s2! = $60,000
text @s3! $60,000 × 21%
text @s4! **= $12,600**
```

Now we can work out the tax. For each business, take its receipts, and take off the costs that are directly connected to it. [c1] The mugs brought in $48,000, and they cost $33,000. [c1b] That's $15,000. [c2] The parking lot [c2b] made $38,000. [c3] For the building, it's 40% of the rent, and 40% of the expenses, [c3b] and that's our $8,000. [c4] And the ads lost $6,000. So do you take that off the rest? [pause 1.5] [c4b] No. Every business stands on its own, so a loss counts as zero. The museum carries it forward, and it can only use it against ads. [t] That's $61,000. [s1] Then there's one deduction of $1,000 for all of it, [s2] so it's $60,000. [s3] The museum's a corporation, so the rate is 21%, [s4] and there's the $12,600. It goes on Form {990-T|nine ninety, T}, which a charity files once it takes in $1,000 or more from businesses like these.

## All of it on one screen (recap)

```screen
# Sort it, lift it out, then tax it
[left 66]
recap
- @r1 Business, regular, unrelated | @r1b All three, or no tax
- @r2 Lift these out | @r2b Volunteers, donations, a thank-you
- @r3 Investment income | @r3b Out, but look for debt
- @r4 A loss | @r4b Only against that same business
- @r5 One deduction | @r5b $1,000 for everything
[right]
image family-papers 1:1 w=360
```

So here's the order. [r1] Ask the three questions. It has to be a business, it has to be regular, and it has to be unrelated. [r1b] If one's missing, there's no tax. [r2] Then lift out the exceptions, [r2b] like volunteers, donated goods, and a simple thank-you. [r3] Investment income is out, too, [r3b] but check how it was paid for. [r4] A loss can only be used [r4b] against that same business. [r5] And there's one $1,000 deduction [r5b] for everything.

## One from the book (question)

Here's one from the chapter. It's about a different museum, and it raises money in four ways. None of them has anything to do with education, so question three is already a yes. Try the other two, and then look for an exception. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Regular, paid, and unrelated
[left 64]
answers
- @ok A weekly car wash run by paid staff to fund scholarships ;; Yes to all three, and no exception
- @x1 A weekly car wash staffed entirely by unpaid volunteers ;; Volunteers do the work
- @x2 A car wash held by paid staff on one weekend each year ;; Not carried on regularly
- @x3 Rent from leasing its parking lot to a car wash operator ;; Rent, and there is no debt
[right]
image family 1:1 w=380
```

It's the weekly car wash with paid staff. [ok] It's a business, it's there every week, and it has nothing to do with education. The scholarships are nice, but that's just where the profits go. [x1] This one's every week, too, but it's all volunteers, so it comes out. [x2] One weekend a year isn't regular. [x3] And in the last one, somebody else runs the car wash. The museum just gets rent for its land, and the question says that it has no debt, so that's out, too.

## Where to go next (outro)

So the next time that a charity makes some money, don't ask where it goes. Ask where it came from. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a nature center's whole year to sort. [next] In the next video, we'll go back to businesses that want a profit. How much does the tax change if it's a C corporation, or a pass-through? [date] See you there.
