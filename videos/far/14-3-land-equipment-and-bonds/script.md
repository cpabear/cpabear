---
number: 14.3
title: Consolidation 3: // land, equipment, and bonds
subtitle: What the books say, against what would be there with no sale
bear: camera
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
question: MCQ-FAR-00642
---

## One machine, two answers (hook)

```screen
# One machine, two sets of numbers
table On the day Grizzly sells it to Cub | Cub's books | The group
- @k The machine | $60,000 | @gk $40,000
- @d Depreciation each year, for 4 years | 15,000 | @gd 10,000
big @q As if it had never been sold
```

Grizzly Inc. owns 80% of Cub Entertainment, and it sells Cub a machine. [k] Cub puts it on the books at what it paid, $60,000, [d] and takes $15,000 of depreciation a year. That's the right thing to do. [gk] But in the group's statements, the same machine is reported at $40,000, [gd] and its depreciation is $10,000 a year. [q] That's because the group reports it as if it had never been sold. That one sentence is most of this video. [title] In it, you'll learn how to get from what the books say to what the group reports: first for land, then for equipment, and then for bonds.

## Land waits for a real buyer (land)

```screen
# Land stays at what the group paid
table Year 1 | As recorded | As if never sold
- @a1 Gain on the sale to Cub | $30,000 | @a2 $0
- @b1 Land | 110,000 | @b2 80,000
text @q Difference: **$30,000** in each
--- @entries
# The same entry, until the land leaves the group
journal Worksheet for Year 1
- @j1 Dr Gain on sale of land | 30,000
- @j2 Cr Land | 30,000
journal Worksheet for Year 2
- @re Dr Retained earnings (Grizzly), beginning | 30,000
- @re+0.5 Cr Land | 30,000
--- @sold
# The gain comes out when the land does
stack max=125000 Year 3: Cub sells the land to an outsider for $125,000
- @c gray 80000 $80,000 ;; What the group paid for it
- @w green 30000 $30,000 ;; Waiting since Year 1
- @n green 15000 $15,000 ;; Cub's gain
eq @g $125,000 - $80,000 | @g+1 **= $45,000 gain for the group**
```

Start with land, because it never depreciates. Grizzly bought some land for $80,000. In Year 1, it sells it to Cub for $110,000. [a1] Grizzly records a $30,000 gain, [b1] and Cub records the land at $110,000. Now, what if that sale had never happened? [a2] There'd be no gain, [b2] and the land would still be there at $80,000. [q] The difference is $30,000 in each, [entries] so the entry writes itself. [j1] Debit the gain, [j2] and credit the land. As long as Cub keeps the land, you repeat this every year. [re] Only, by Year 2, last year's gain is already in Grizzly's retained earnings, so that's what you debit. Or, if Grizzly uses the equity method, you debit its investment. [sold] Then comes Year 3, and Cub sells the land to somebody outside the group for $125,000. [n] Cub's own books show a gain of $15,000, because Cub paid $110,000. [c] But the group paid $80,000. [w] So the $30,000 that's been waiting since Year 1 is finally earned. [g] For the group, the gain is $45,000. If the question gives you a sale to an outsider, go back to the first cost.

## Equipment, step 1 (machine)

```screen
# Step 1: put the machine back
table The machine | As recorded by Cub | As if never sold
- @c1 Cost | $60,000 | @c2 $100,000
- @d1 Accumulated depreciation | 0 | @d2 (60,000)
- @b1 (total)(hl@net) Book value | $60,000 | @b2 $40,000
journal On the day of the sale
- @j1 Dr Gain on sale of equipment | 20,000
- @j2 Dr Equipment | 40,000
- @j3 Cr Accumulated depreciation | 60,000
```

Equipment needs one more step, because it wears out. Back to our machine. [c2] It cost Grizzly $100,000, [d2] and Grizzly has taken $60,000 of depreciation. [b2] So its book value is $40,000. [c1] Then Cub buys it for $60,000, [d1] and starts over, with no accumulated depreciation. [b1] Grizzly has a gain of $20,000. Step 1 puts the machine back the way it was. [j1] Take out the $20,000 gain. [j2] Bring the equipment up from $60,000 to its first cost of $100,000. That's $40,000. [j3] And put back the $60,000 of accumulated depreciation. It looks strange to raise the equipment when you're taking out a gain. But net it out: up $40,000, and down $60,000. [net] The machine goes down by $20,000, exactly the gain.

## Equipment, step 2 (depreciation)

```screen
# Step 2: every year, take out the extra depreciation
table | Cub | The group | Extra
- Book value at the sale | $60,000 | $40,000 | @s1 $20,000
- @x1 (hl@trap) One year of 4 | 15,000 | @x2 10,000 | @x3 $5,000
journal December 31, Year 1
- @j1 Dr Accumulated depreciation | 5,000
- @j2 Cr Depreciation expense | 5,000
```

Now a year goes by. The machine has four years left, and no salvage value. [x1] Cub depreciates the $60,000 it paid. That's $15,000 a year. [x2] The group depreciates $40,000, and that's $10,000. [x3] So Cub's expense is $5,000 too high for the group. [j1] Debit accumulated depreciation, [j2] and credit depreciation expense. There's a quicker way to the same number. [s1] Take the gain, and divide it by the years that are left: $20,000 over four years. [trap] And here's the trap. You take out the extra $5,000. You don't take out all $15,000. The group still owns this machine, and still uses it, so it still has depreciation.

## The gap closes (gap)

```screen
# The gain is earned a little each year
chart h=560 x=0..4 y=0..60000:20000 $ xt="0 Sale, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4"
- @g0 area green 0,60000 4,0 0,40000 at=0.12,51000 ;; Gain // still waiting
- @cub line gray 0,60000 4,0 at=1.55,47000 ;; Cub's books
- @grp line green 0,40000 4,0 at=0.35,13000 ;; The group
- @one dot green 1,30000 at=0.82,24500 ;; $30,000
eq Still waiting: $20,000, | @still then $15,000 after Year 1, | @g1 **and $0 after Year 4**
```

Look at it over the machine's whole life. [cub] Cub's books start at $60,000, and go down by $15,000 a year. [grp] The group starts at $40,000, and goes down by $10,000. [g0] At the start, the gap between them is $20,000, the whole gain. [still] After a year, it's $15,000. [g1] And after four years, both lines are at zero, and the gap is gone. That's how a gain on equipment gets earned. It doesn't wait for somebody outside to buy it. It comes a little at a time, as the group uses it. So if a question asks what the group carries the machine at, [one] follow the lower line. After one year, it's $30,000.

## Bonds: a debt to yourself (bonds)

```screen
# When Cub buys Grizzly's bonds, the group has retired them
eq @o $100,000 face - $4,000 discount **= $96,000**
stack max=96000 What the group owed on the bonds
- @p gray 91000 $91,000 ;; What Cub paid investors for them
- @g green 5000
eq @e $96,000 - $91,000 | @e+1 **= $5,000 gain**
text @rule At a price above $96,000, it would be a **loss**
--- @entry
# Neither company recorded this gain
journal On the worksheet
- @j1 Dr Bonds payable (Grizzly) | 100,000
- @j2 Cr Discount on bonds (Grizzly) | 4,000
- @j3 Cr Investment in bonds (Cub) | 91,000
- @j4 Cr Gain on constructive retirement | 5,000
small @part Only some of the bonds? Use only that part of the carrying amount.
```

Bonds look different, but it's the same idea. Grizzly has bonds outstanding, [o] with a face amount of $100,000 and a discount of $4,000. So it carries them at $96,000. Then Cub buys all of them from outside investors. [p] It pays $91,000. Grizzly still has a debt, and Cub has an investment. But as one company, the group now owes that money to itself. As far as outsiders are concerned, the debt is gone. [g] The group got rid of a $96,000 debt for $91,000, [e] so it has a $5,000 gain. It's called a constructive gain. It counts for the group, even though neither company recorded it. [rule] If Cub had paid more than $96,000, it would be a loss. [entry] The entry takes out both sides. [j1] Grizzly's bonds, at face, [j2] with their discount. [j3] Cub's investment. [j4] And the difference is the gain. This one's backward from the others. With land and equipment, you take out a gain that somebody recorded. With bonds, you put in one that nobody recorded. [part] And watch how much was bought. If Cub had bought only 40% of the bonds, you'd compare its price with 40% of the $96,000.

## The whole thing on one screen (recap)

```screen
# As if it had never been sold
recap
- @r1 Land | @r1b Back to the first cost
- @r2 When is the gain earned? | @r2b When an outsider buys it
- @r3 Equipment | @r3b Take out the gain, // then the extra depreciation
- @r4 When is the gain earned? | @r4b A little each year
- @r5 Bonds | @r5b Put in a gain or a loss
```

Here it is on one screen. [r1] Land goes [r1b] back to its first cost. [r2] The gain is earned [r2b] when an outsider buys it. [r3] For equipment, [r3b] take out the gain, and then, each year, take out the extra depreciation. [r4] That gain is earned [r4b] a little at a time. [r5] And for bonds, [r5b] put in the gain or the loss that nobody recorded.

## Your turn (question)

Now you try one from the book, about land. Bear Co. sold it to Polar Co., and two years later, Polar sold it to somebody outside the group. You want the group's gain in Year 3. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The group's gain is $50,000
[left 56]
table fit
- @a1 Sold to an outsider | $150,000
- @a2 First cost | (100,000)
- (double) @ok The group's gain | $50,000
stack @w max=50 Where the $50,000 comes from
- @w gray 30 $30,000 ;; Waiting since Year 1
- @n green 20 $20,000 ;; Polar's gain
[right]
answers
- @x1 $20,000 ;; Only Polar's own gain
- @x2 $30,000 ;; Only what was waiting
- @x3 $44,000 ;; Only 80% of what waited
- @ok $50,000
```

There's a sale to an outsider, so go back to the first cost. [a1] The land left the group for $150,000. [a2] And the group had paid $100,000 for it, back when Bear bought it. [ok] So the gain is $50,000. You can also build it from two parts. [w] Bear's $30,000 gain has been waiting since Year 1, and now it's earned. [n] Polar's books add $20,000 more. Now the wrong answers. [x1] $20,000 is only the gain in Polar's own books. [x2] $30,000 is only the part that was waiting. [x3] And $44,000 adds Polar's $20,000 to 80% of the $30,000. But when the land leaves the group, the whole gain is earned, so the 80% doesn't matter.

## Where to go next (outro)

That's land, equipment, and bonds. [links] The full chapter is free on cpabear.com, along with practice questions on all three. [next] In the next video, the group finally has its net income. But some of it belongs to the other owners. How much? [date] See you there.
