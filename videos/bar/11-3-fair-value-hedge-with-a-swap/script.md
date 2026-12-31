---
number: 11.3
title: Fair value hedge: // a fixed-rate note and a swap
subtitle: The debt that goes down without a payment
bear: scale
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## A smaller debt, and no payment (hook)

```screen
# Bear paid back nothing, and owes less
[left 44]
image banker 1:1 w=440
[right]
table Bear Co.'s note payable
- @a Borrowed, January 1, Year 1 | $1,000,000
- @b Paid back so far | $0
- (hl@c+0.8) @c On the balance sheet | $982,000
```

[a] On January 1, Bear Co. borrows $1,000,000. It has to pay the money back in three years. [b] By December 31, it hasn't paid back a dollar. Nobody has forgiven anything, either. [c] But Bear's balance sheet says that it owes $982,000. How did $18,000 of debt go away? [title] In this video, we'll follow a fixed-rate note and a swap through a year of entries. You'll find the $18,000, and you'll see why it didn't make Bear any richer.

## The payments stand still, the value moves (exposed)

```screen
# When rates go up, the old note is worth less
chart h=520 x=4..6 y=960000..1040000:20000 $ xt="4 Market rate 4%, 5 5%, 6 6%" right=280
- @line line green 4,1018861 4.5,1009363 5,1000000 5.5,990768 6,981666
- @at5 dot dark 5,1000000 at=5.04,1006500 ;; $1,000,000
- @up dot dark 6,981666 at=6.05,982500 ;; About $982,000
- @dn dot dark 4,1018861 at=4.05,1026000 ;; About $1,019,000
text @fix The interest is $50,000 a year, **whatever happens**
```

Bear's note is at a fixed 5%. [fix] So it pays $50,000 of interest a year, whatever happens to the market. The payments are safe. What isn't safe is what the note is worth. [line] Think about somebody who could take over this debt. [at5] When the market rate is 5%, a note that pays 5% is worth exactly $1,000,000. [up] If the market goes to 6%, this one pays too little, so with two years to go, it's worth about $982,000. [dn] And if the market falls to 4%, it's worth more. That's what worries Bear. If rates fall, it's stuck paying 5% while everybody else pays 4%. So Bear wants its interest to move with the market.

## The two 5%s cancel (swap)

```screen
# The swap turns a fixed rate into SOFR
svg h=480
<g data-at="n"><icon name="hand-coins" x="110" y="150" size="96" /><text x="110" y="312" text-anchor="middle" font-weight="500">Lenders</text></g>
<g><icon name="building-2" x="840" y="150" size="96" /><text x="840" y="312" text-anchor="middle" font-weight="500">Bear Co.</text></g>
<g data-at="s"><icon name="landmark" x="1570" y="150" size="96" /><text x="1570" y="312" text-anchor="middle" font-weight="500">Swap bank</text></g>
<g data-at="n+0.4" data-fx="fade"><text x="475" y="152" text-anchor="middle">Pays 5%</text></g><road y="198" from="700" to="250" data-at="n+0.4" />
<g data-at="r" data-fx="fade"><text x="1205" y="72" text-anchor="middle">Receives 5%</text></g><road y="118" from="1430" to="980" data-at="r" />
<g data-at="p" data-fx="fade"><text x="1205" y="312" text-anchor="middle" font-weight="500">Pays SOFR</text></g><road y="244" from="980" to="1430" class="green" data-at="p" />
text @net 5% out and 5% in, so what is left is **SOFR**
```

So Bear signs a swap with a bank, on the same $1,000,000, for the same three years. [n] Bear pays its lenders 5%, as before. [s] On the swap, [r] the bank pays Bear a fixed 5%, [p] and Bear pays the bank {SOFR|so-fer}, which follows the market. [net] The two 5%s cancel, and what's left is {SOFR|so-fer}. That's the direction to remember. You have a fixed-rate note, so you receive fixed and pay variable. On January 1, {SOFR|so-fer} is 5%, too. Neither side is ahead, so the swap is worth nothing, and there's no entry for it. Bear writes its memo on the same day, and it calls this a fair value hedge.

## Rates go up (up)

```screen
# The swap loses what the note gains
svg h=580
<path d="M200 292H1480" stroke="var(--text)" stroke-width="3" />
<g data-at="sw" data-fx="fade"><rect x="380" y="294" width="280" height="190" fill="var(--track)" /><rect x="380" y="479" width="280" height="5" fill="var(--quiet)" /></g>
<g data-at="nt" data-fx="fade"><rect x="1000" y="100" width="280" height="190" fill="var(--tint)" /><rect x="1000" y="100" width="280" height="5" fill="var(--green)" /></g>
<g data-at="sw"><text x="520" y="254" text-anchor="middle" font-weight="500">The swap</text><text x="700" y="382" font-weight="500">$18,000 loss</text><text x="700" y="432" class="ax">Bear pays more</text></g>
<g data-at="nt"><text x="1140" y="354" text-anchor="middle" font-weight="500">The note</text><text x="960" y="182" text-anchor="end" font-weight="500">$18,000 gain</text><text x="960" y="232" text-anchor="end" class="ax">Bear owes less</text></g>
text @net Together, they change earnings by **$0**
```

Year 1 is quiet. Bear pays $50,000 of interest, and on the swap, 5% in and 5% out come to nothing. But on December 31, {SOFR|so-fer} resets to 6%. Now, for each of the next two years, Bear will pay the bank 6%, and get 5%. That's $10,000 a year in the wrong direction. [sw] So the swap is a liability, worth about $18,000 today. That's a loss. But look at the other side. The market's at 6%, and Bear has a note at 5%. That's a good note to owe. [nt] It's worth $18,000 less, and when you owe less, that's a gain. [net] The same news did both, so they cancel.

## Two entries (entries)

```screen
# Both changes go to earnings, on one line
[left 50]
journal The swap
- @d1 Dr Loss on swap | 18,000
- @c1 Cr Swap liability | 18,000
[right]
journal The note
- (hl@hl) @d2 Dr Note payable | 18,000
- @c2 Cr Gain on note | 18,000
[full]
note @where Interest expense ;; The loss and the gain both go there, with the note's own interest
```

So there are two entries. First, the swap. [d1] Debit a loss for $18,000, [c1] and credit the swap, which is a liability now. Then, the note. [d2] Debit the note payable for $18,000, [c2] and credit a gain. [where] Both of them go in interest expense, the same line as the note's own interest. [hl] And there's our $18,000. Bear didn't pay it. It marked the debt down, to match what the swap did. Without the hedge, you'd never touch that note. You'd leave it at $1,000,000, and only the swap's loss would hit earnings. So when a question says that the carrying amount of the debt was adjusted, it's a fair value hedge.

## What Bear pays in Year 2 (year2)

```screen
# In Year 2, the debt costs 6%
[left 66]
stack max=60000 Interest cost for Year 2: $60,000
- @i gray 50000 $50,000 ;; To the lenders, at 5%
- @s green 10000 $10,000 ;; To the bank
text @six $60,000 ÷ $1,000,000 = **6%**, the market rate
[right]
image city-bond 1:1 w=380
```

Now let's see if the hedge did what Bear wanted. In Year 2, [i] it pays its lenders $50,000. [s] And it pays the bank the difference between 6% and 5%, which is another $10,000. [six] That's $60,000 on $1,000,000, or 6%. And that's just what {SOFR|so-fer} is. Maybe that doesn't look like a win, with rates going up. But Bear didn't buy a low rate. It bought a rate that moves with the market, and this one did.

## You try it the other way (try)

```screen
# What if SOFR had gone down to 4%?
[left 58]
table
- @f1 The note | $1,000,000, at 5%
- @f2 SOFR for Year 2 | 4%
- @f3 The swap's fair value | $19,000
list numbers
- @g1 Is the swap an asset or a liability?
- @g2 The note's carrying amount
- @g3 Bear's interest cost for Year 2
[right]
countdown
image bond 1:1 w=290
```

Now you try it the other way. It's the same note and the same swap. [f1] [f2] But on December 31, {SOFR|so-fer} goes down to 4%. [f3] The swap is worth $19,000, and the note moves by the same amount. [g1] Is the swap an asset now, or a liability? [g2] What's the note's carrying amount? [g3] And what does the debt cost Bear in Year 2? [stop] Stop the video here, and work it out. [pause 8]

## Everything turns around (down)

```screen
# Now the note goes up
[left 70]
table December 31, Year 1 | SOFR at 6% | SOFR at 4%
- @a The swap | Liability, $18,000 | @a2 Asset, $19,000
- (hl@b2+0.6) @b The note | $982,000 | @b2 $1,019,000
- @c Effect on earnings | $0 | @c2 $0
- @d Cost of Year 2 | $60,000 | @d2 $40,000
[right]
image currency-option-floor 1:1 w=360
```

At 4%, the bank pays 5% and gets only 4%, [a] so Bear is the one that's ahead. [a2] The swap is an asset of $19,000, and that's a gain. [b] And the note? Everybody else can borrow at 4%, so a note at 5% is a bad one to owe. [b2] It goes up to $1,019,000, and that's a loss. [c] [c2] They cancel again. [d] In Year 2, Bear pays its lenders $50,000, but it gets $10,000 from the bank. [d2] So the debt costs $40,000, or 4%. It follows the market both ways.

## If Bear ends the swap (stop)

```screen
# The $18,000 does not go back at once
chart h=520 x=1..3 y=970000..1005000:10000 $ xt="1 End of Year 1, 2 Year 2, 3 Year 3" right=250
- @go line green 1,982000 3,1000000
- @s dot dark 1,982000 at=1.06,976000 ;; $982,000
- @m dot dark 2,991000 at=2.06,986000 ;; $991,000
- @e dot dark 3,1000000 at=3.05,1000500 ;; $1,000,000
note @ie Amortized to earnings ;; $9,000 a year, over the two years that are left
```

One more question, and the exam likes it. Go back to the first story, where rates went up. Suppose that Bear ends the swap on December 31, Year 1. It pays the bank $18,000, and the hedge is over. What happens to the note? [s] It's sitting at $982,000. You stop adjusting it. But you don't put it back to $1,000,000, and you don't take the $18,000 to earnings that day. Bear still has to pay $1,000,000 at the end. So the $18,000 works like any other discount. [go] It comes out over the two years that are left, [ie] through interest expense. [m] Split evenly, that's $9,000 a year. [e] And by the day that the note is due, it's back to $1,000,000.

## A fair value hedge in five lines (recap)

```screen
# A fair value hedge in five lines
recap
- @k1 What moves | @k1b The value, not the payments
- @k2 The swap | @k2b Receive fixed, pay variable
- @k3 Its gain or loss | @k3b To earnings
- @k4 The note | @k4b Adjusted, to earnings on the same line
- @k5 If the hedge ends | @k5b Amortize the adjustment
```

Let's put it together. [k1] With a fixed-rate note, what moves is the value, [k1b] not the payments. [k2] So the swap goes the other way: [k2b] receive fixed, and pay variable. [k3] Its gain or loss [k3b] goes to earnings. [k4] And the note's carrying amount [k4b] gets adjusted, on the same line, in the same period. [k5] If the hedge ends, [k5b] the adjustment that's already there comes out over the rest of the note's life.

## One from the book (question)

Here's one from the book. This time it's Grizzly, and its note went up instead of down. Then it ends the swap, with three years left to go. What happens to the adjustment? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three years left, so three years to amortize
[left 50]
table December 31 | Still in the note
- @y0 Year 2 | $30,000
- @y1 Year 3 | 20,000
- @y2 Year 4 | 10,000
- (total) @y3 Year 5, note is due | $0
[right]
answers
- @x1 Recognize it in earnings at once, as a gain or loss ;; Ending the hedge does not release it
- @x2 Move it to AOCI ... ;; That is for a cash flow hedge
- @x3 Keep it in the carrying amount ... ;; It cannot sit there unchanged
- @ok Amortize it to earnings ...
```

[y0] Grizzly's note is $30,000 above what it'll have to pay back. That's just like a premium on a bond. [ok] So it's amortized to earnings over the note's remaining life, [y1] [y2] [y3] and by the time that the note is due, it's gone. [x1] It doesn't all go to earnings at once. Ending the hedge stops new adjustments, but the old ones are part of the note. [x2] AOCI is where gains wait in a cash flow hedge, not in this one. [x3] And if you just left it there, the note would come due at $2,030,000, and Grizzly only owes $2,000,000.

## Where to go next (outro)

So did Bear get rid of $18,000 of debt? Not really. It just moved the note to match the swap. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a hedge like this one. [next] In the next video, we'll turn it around. The loan has a variable rate, so the payments move, and the gain on the swap has to wait. [date] See you there.
