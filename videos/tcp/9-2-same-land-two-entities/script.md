---
number: 9.2
title: The same land, // two entities
subtitle: One deed, one mortgage, and one blank to fill in
bear: bicycle
links: Formation and Liquidation of Business Entities: the chapter and its practice questions
---

## A blank on the deed (hook)

```screen
[left 44]
image land-deal 1:1 w=430
[right]
# Tara and Quinn each put in $200,000
table What goes into Bear Co. | Amount
- @l Tara's land, at today's value | $320,000
- @m The mortgage on it | (120,000)
- (total) @t Tara, after the mortgage | $200,000
- @q Quinn's cash | $200,000
--- @deed
# One blank is left on the deed
[left 66]
doc Deed ;; One lot on the river
- From | Tara
- To | Bear Co.
- Mortgage that Bear takes over | $120,000
- (hl@b) @b Bear Co. is a | ____________
[right]
image boat 1:1 w=360
```

Tara's boatyard hasn't opened yet, and it's getting a second owner. She's putting in some land on the river. [l] It's worth $320,000, [m] and she still owes $120,000 on it. [t] So that's $200,000 from her. [q] And her friend Quinn is putting in $200,000 of cash, so they'll each own half. [deed] The lawyer has the deed ready, except for one blank. [b] What is Bear Co.? Is it a corporation, or a partnership? [title] If they write one of those, Tara owes tax this year. If they write the other, she doesn't. In this video, we'll fill it in both ways, and we'll see what it does to her, to Quinn, and to the company.

## What is the same (same)

```screen
# Either way, the land's growth can wait
svg h=440
<icon name="file-pen" x="840" y="110" size="72" /><text class="ax sm" x="840" y="232" text-anchor="middle">Tara's deed</text>
<road y="146" from="750" to="470" around="" data-at="c" /><road y="146" from="930" to="1210" around="" data-at="p" />
<g data-at="c"><building x="0" y="10" width="420" height="260" /><icon name="sailboat" x="210" y="170" size="72" /><text x="210" y="330" text-anchor="middle" font-weight="500">A corporation, C or S</text></g>
<text class="ax sm" data-at="c2" x="210" y="378" text-anchor="middle">Section 351: 80% control</text><text class="ax sm" data-at="f" x="210" y="426" text-anchor="middle">Form 2553, to be an S</text>
<g data-at="p"><building x="1260" y="10" width="420" height="260" /><icon name="sailboat" x="1470" y="170" size="72" /><text x="1470" y="330" text-anchor="middle" font-weight="500">A partnership</text></g>
<text class="ax sm" data-at="p2" x="1470" y="378" text-anchor="middle">Section 721: no control test</text>
text @g Tara paid $100,000, so ==@g+2 $220,000 of gain can wait==
```

Start with what's the same. [g] Tara paid $100,000 for the land, so it's gone up by $220,000. If she sold it, she'd be taxed on that. But when she trades it for a piece of the company, the gain can wait. [c] It can wait in a corporation. [c2] The rule is Section 351, and the people who put in property need 80% of the stock. Cash counts as property, so Tara and Quinn have all of it between them, and they're fine. [f] An S corporation follows the same rule on the way in. The election is a separate step, on Form 2553, and it's due 2 months and 15 days into the year. [p] It can wait in a partnership, too, [p2] and there's no test for who's in control. So if there weren't a mortgage, this would be a tie.

## Whose debt is it now? (debt)

```screen
# A partner keeps a share of the debt
stack max=120 In the corporation, all of it leaves Tara
- (mark) @m1 100 Her basis: $100,000
- @c1 green 120 $120,000 ;; Now it is Bear's debt
stack @pp max=120 In the partnership, half of it stays with her
- (mark) @m2 100 Her basis: $100,000
- @p1 green 60 $60,000 ;; Now it is Quinn's share
- @p2 gray 60 $60,000 ;; Still Tara's share
```

Here's where they split. When somebody else takes over your debt, it's a lot like getting cash. So you ask how much debt Tara really got rid of, [m1] and you compare that with her basis, $100,000. A corporation's debt belongs to the corporation. [c1] So all $120,000 is gone from Tara's side. That goes past her basis by $20,000, and she's taxed on that part. [pp] Now the partnership. A partnership's debt belongs to the partners. Say that Tara and Quinn share losses equally, and they'd both have to pay if Bear didn't. [p1] Then half of the mortgage moves to Quinn. [p2] The other half is still hers. So she only got rid of $60,000. [m2] That's less than her basis, and there's no gain.

## Fill in both columns (fill)

```screen
# Tara's side, line by line
table | Corporation | Partnership
- @a Her basis in the land | $100,000 | $100,000
- @b Mortgage that Bear takes over | (120,000) | (120,000)
- @c Her share of Bear's debt | @c1 0 | @c2 60,000
- @d Gain that she is taxed on | @d1 20,000 | @d2 0
- (total) @e Her basis in Bear | @e1 $0 | @e2 $40,000
```

Put both of them on one schedule. [a] They start at the same place, her $100,000 basis in the land. [b] They both take off the whole mortgage. [c] Then a partner adds back her share of what the company owes. [c2] That's $60,000. [c1] A shareholder gets nothing back, and that's true for an S corporation, too. [d] Next, add any gain that she's taxed on. [d1] For the corporation, that's the $20,000. [d2] For the partnership, there isn't any. [e] So what's her basis in the business? [e1] It's zero if she has stock, [e2] and $40,000 if she's a partner.

## Quinn and the company (others)

```screen
# The same blank changes two more numbers
[left 70]
table | Corporation | Partnership
- @q Quinn's basis in Bear | @q1 $200,000 | @q2 $260,000
- @b Bear's basis in the land | @b1 $120,000 | @b2 $100,000
note @n Why does Quinn care? ;; @n2 A bigger basis leaves more room for early losses
[right]
image open-gate 1:1 w=340
```

Tara isn't the only one who should look at that blank. [q] Quinn put in $200,000 of cash. [q1] If Bear's a corporation, that's the basis of his stock. [q2] If it's a partnership, his half of the mortgage counts, too, so he has $260,000. [n] Why would he care? A new boatyard may lose money for a year or two. [n2] In a partnership or an S corporation, those losses go to the owners, but they can't deduct more than their basis. And in a partnership, the bank's money helps. [b] Now look at the company. [b1] The corporation takes Tara's basis, plus the gain that she was taxed on. That's $120,000. [b2] The partnership takes her $100,000 just as it is.

## A bigger mortgage (try)

```screen
[left 60]
# What if she owed twice as much?
table tight Only these two facts change | Amount
- @f1 The mortgage on Tara's land | $240,000
- @f2 Quinn's cash, to match | 80,000
- (label) @f3 These stay the same
- @f4 Her basis in the land | $100,000
- @f5 Each owner's share | Half
[right]
countdown How much is she taxed on, both ways?
image section-351-control 1:1 w=280
```

Now you try one. [f1] Say that Tara owed $240,000 on the land. [f2] After the mortgage, she's only putting in $80,000, so Quinn puts in $80,000 to match. [f3] [f4] Her basis is still $100,000, [f5] and they still share everything equally. How much is she taxed on if Bear's a corporation, and if it's a partnership? [stop] Stop the video here, and work it out. [pause 8]

## Two lines (solved)

```screen
# In a corporation, her gain starts sooner and climbs faster
chart h=600 x=0..300 y=0..200000:100000 $ xt="0 No mortgage, 100 $100K, 200 $200K, 300 $300K of debt" right=300
- @c line gray 0,0 100,0 300,200000 ;; Corporation
- @d1 dot gray 240,140000 at=186,152000 ;; $140,000
- @p line green 0,0 200,0 300,50000 ;; Partnership
- @d2 dot green 240,20000 at=196,40000 ;; $20,000
```

Let's draw it, for a mortgage of any size. [c] In a corporation, nothing happens until the mortgage goes over her basis, $100,000. After that, every dollar counts. [d1] So with $240,000 of debt, she's taxed on $140,000. [p] In this partnership, only half of the mortgage leaves her. So it takes $200,000 of debt before anything happens, and then only half of each dollar counts. [d2] With $240,000, she's taxed on $20,000. So a partnership isn't always free. But you can see why land with a big mortgage is usually easier to put into one.

## Three more facts (facts)

```screen
# Three facts that change the answer
table | Corporation | Partnership
- @a She joins later | @a1 Taxed on $220,000 | @a2 No gain
- @b She gets cash, too | @b1 Taxed, up to her gain | @b2 May be a disguised sale
- @c Her share is for work | @c1 Income | @c2 Income, except a profits interest
```

Go back to the first mortgage, and we'll change three more facts, one at a time. [a] Say that Bear's already running without her, and Tara brings in her land a year later, for half. [a1] In a corporation, she's the only one putting in property now, and she only gets 50%. That isn't 80%, so she's taxed on the whole $220,000. [a2] In a partnership, it doesn't matter when she joins. [b] What if Bear gives her some cash with her share? [b1] In a corporation, that's boot, and it's taxed up to her gain. [b2] In a partnership, cash soon after the land goes in may be a sale in disguise. We'll get to that in unit 10. [c] And if she gets her share for work, and not for property, [c1] it's income to her, at what it's worth. [c2] That's true in a partnership, too, unless all she gets is a share of future profits. That's called a profits interest, and it usually isn't taxed when she gets it.

## The whole thing (recap)

```screen
# Before you fill in the blank
table | Corporation, C or S | Partnership
- @r1 Control | 80%, right afterward | No test
- @r2 A mortgage | All of it leaves her | Her share stays
- @r3 It makes a gain when | It tops her basis | The part that left tops it
- @r4 Bank debt in her basis | Never | Her share
- @r5 The company's basis | Hers, plus her gain | Hers
```

So here's what to check before you fill in the blank. [r1] A corporation has a control test, and a partnership doesn't. [r2] In a corporation, the whole mortgage leaves her. In a partnership, her share stays with her. [r3] So she's taxed when what she got rid of is more than her basis. [r4] After that, the bank's loans never add to a shareholder's basis, but a partner gets her share. [r5] And the company takes her old basis, but a corporation adds her gain.

## One from the book (question)

Now one from the chapter. It's a building this time, and there are three partners, not two. The question wants Pat's basis, so be careful how much of the mortgage she takes back. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Pat takes back a third of the mortgage
[left 54]
table Pat's outside basis | Amount
- @a1 Her basis in the building | $180,000
- @a2 Mortgage taken over | (90,000)
- @a3 One third of it | 30,000
- (total) @a4 Outside basis | $120,000
[right]
answers
- @ok $120,000
- @x8 $180,000 ;; Leaves out the mortgage
- @x1 $210,000 ;; Never takes it off
- @x4 $240,000 ;; Starts at the value
```

It's a partnership, so use the right-hand column. [a1] Start with Pat's basis in the building, $180,000. [a2] Take off the whole mortgage, $90,000. [a3] Then give back a third of it, because there are three partners. That's $30,000. [a4] [ok] And you get $120,000. She let go of only $60,000 of debt, far less than her basis, so there's no gain to add. Now the wrong answers. [x8] $180,000 leaves out the mortgage. [x1] $210,000 adds her share of it, but never takes off the $90,000. [x4] And $240,000 is what the building's worth, less the mortgage. The value doesn't start a basis here.

## Where to go next (outro)

So when there's a big mortgage on the land, ask what the company is before you sign the deed. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, an owner closes her company and takes everything home. We'll do it three times, as a C corporation, an S corporation, and a partnership. [date] See you there.
