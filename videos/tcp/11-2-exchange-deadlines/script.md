---
number: 11.2
title: 45 days and 180 days
subtitle: Sell the old building first, and find the new one later
bear: hourglass
links: Nontaxable Disposition of Assets: the chapter, practice questions, and a simulation
---

## Land for a promise (hook)

```screen
[left 40]
image forest-lot 1:1 w=430
[right]
# Is this an exchange, or a sale?
table T. J. Starker | What he has
- @g May 31, 1967 | A credit of $1,502,500
- @p For up to five years | Crown's promise of land
- @l May 21, 1969 | The last of 12 parcels
- @c 1979 | A ruling: 10 of the 12 qualify
```

In 1967, T. J. Starker and his family had 1,843 acres of timberland in Oregon. That May, they deeded it to a company called Crown Zellerbach. [g] He didn't get any land for it that day, and he didn't get any cash. He got a credit on Crown's books, [p] and a promise. He could pick out land for the next five years, and Crown would buy it for him, or pay him whatever was left. [l] The last piece came almost two years later. Is that an exchange? The IRS said no, and taxed him. But [c] in 1979, the Ninth Circuit said that Section 1031 covered 10 of the 12 pieces. The other two had gone straight to his daughter. [title] So you don't have to trade on the same day. But later on, the law put a clock on it. In this video, we'll start that clock.

## Somebody else holds the money (qi)

```screen
# Somebody else has to hold the money
svg h=340
<g data-at="buy" data-fx="fade"><icon name="user-round" x="140" y="40" size="110" /><text x="140" y="220" text-anchor="middle" font-weight="500">The buyer</text></g>
<road y="95" from="250" to="700" data-at="pay" /><text class="ax" data-at="pay" x="475" y="50" text-anchor="middle">$600,000</text>
<g data-at="qi" data-fx="fade"><icon name="vault" x="840" y="40" size="110" /><text x="840" y="220" text-anchor="middle" font-weight="500">The intermediary</text><text class="ax" x="840" y="268" text-anchor="middle">Holds the cash</text></g>
<road y="95" from="1000" to="1360" data-at="new" /><text class="ax" data-at="new" x="1180" y="50" text-anchor="middle">Pays for it</text>
<g data-at="new" data-fx="fade"><icon name="store" x="1480" y="40" size="110" /><text x="1480" y="220" text-anchor="middle" font-weight="500">Elsa's next building</text></g>
note @own If the cash goes to Elsa's own account ;; It's a sale, and her ==@tax $360,000 gain is taxed==
```

Elsa has a warehouse with a basis of $240,000. [buy] She's found a buyer who'll pay $600,000. But she hasn't found the building that she wants next. So how does she do an exchange? The money has to go somewhere while she looks. [pay] The buyer pays, [qi] and it goes to somebody called a qualified intermediary, who holds it. [new] When she finds a building, the intermediary uses that money to buy it for her. You might've noticed that Elsa isn't in this picture. That's the whole point. She never touches the cash. [own] If it lands in her own bank account, even for a week, she's sold her warehouse. [tax] The whole $360,000 gain is taxed, no matter what she buys with it.

## The clock (clock)

```screen
# Both deadlines count from the same day
timeline 0..180 pad=120
- @s 0 November 16 ;; The warehouse is sold
- @w1 span green 0..45 45 days
- @w2 span gray 45..180 To day 180
- @n 45 December 31 ;; Named in writing
- @r 180 May 15 ;; She has it
text @one 180 days in all, ==@one+1 not 45 and then 180==
```

The clock starts on the day that her warehouse goes to the buyer. [s] That's November 16, 2026. [w1] She has 45 days to name the building that she wants, in writing. [n] So that's by December 31. She doesn't have to own it yet. She just has to say which one it is. [w2] Then she has to get it, [r] and that's by day 180. For her, it's May 15. [one] Look at where that second one starts. It's 180 days from the day she let go of the warehouse. You don't get 45 days, and then another 180.

## The third date (tax)

```screen
# There is a third date, and it can come first
timeline 0..180 pad=120
- @a0 0 November 16 ;; Day 0
- @a1 45 December 31 ;; Day 45
- @a2 150 ^ April 15 ;; Her 2026 return is due
- @a3 180 May 15 ;; Day 180
table Elsa's last day to get the building | 
- @b1 If she files on time | @c1! April 15, 2027
- @b2 If she extends to October 15 | @c2! ==@c2+0.5 May 15, 2027==
```

Now here's the date that people forget. [a0] [a1] [a3] She has 180 days, or until her tax return for that year is due, whichever comes first. [a2] She sold the warehouse in 2026, so it's her 2026 return, and it's due on April 15. That's day 150. [b1] So if she just files on time, what's her last day? [pause 2] [c1] April 15. She's lost a month. How does she get it back? [b2] She extends her return. Now it isn't due until October 15, so day 180 comes first again. [c2] May 15. An extension gives her the full 180 days, but it doesn't give her any more than that. When a question gives you a sale late in the year, look for the extension.

## The list (list)

```screen
# Up to three, or a limit on the total
table By December 31, Elsa names | Worth in all | Is it a good list?
- @l1 Three buildings | $4,000,000 | @m1 Yes, three at any value
- @l2 Four buildings | 1,500,000 | @m2! No, over the limit
note @lim! With more than three, the limit is 200% of what she sold ;; @two! 200% × $600,000 = $1,200,000
```

What if she can't decide? She can name more than one. [l1] She can put three buildings on her list, and it doesn't matter what they're worth. Even if they come to $4 million, that's a good list. [m1] She doesn't have to buy them all. [l2] But say that she puts down four. They're smaller, and they come to $1.5 million. Is that all right? [pause 1.5] [m2] No. [lim] Once she has more than three, they can't add up to more than twice what she sold. [two] For her, that's $1.2 million. So she can cross one off, and she's back to three. She has to do that by day 45, too, and in writing.

## The new building comes first (reverse)

```screen
# If the new building comes first, someone else holds it
timeline 0..180 pad=120
- @t0 0 Day 0 ;; New one bought
- @t1 45 Day 45 ;; Old one named
- @t2 180 Day 180 ;; Both deals done
table Who buys the new building first? | Does it work?
- @self Elsa, and she sells the warehouse later | No, that sale is taxed
- @u1 Her brother, to hold for her | No, he's related to her
- @u2 A titleholder, with a signed agreement | Yes, if it's signed in 5 business days
```

What if it happens the other way around? The perfect building comes up for sale today, and she doesn't have a buyer for her warehouse. If she buys it now, and sells the warehouse in the spring, [self] that's just a purchase and a sale. The gain's taxed. So she has somebody else buy it, and hold the title for her. That's called a reverse exchange. [t0] The clock starts on the day the titleholder buys it. [t1] By day 45, she names the property that she'll give up. [t2] By day 180, the warehouse has to be sold, and the new building has to be hers. So it's the same two numbers, turned around. [u1] And the titleholder has to be independent. It can't be her brother. [u2] They sign a written agreement within 5 business days of the purchase.

## When it's family (family)

```screen
# With a relative, nobody cashes out for two years
timeline 0..2 pad=120
- @y0 0 The swap ;; Elsa and Boyd trade
- @y1 span gray 0..2 Both have to keep what they got
- @y2 1.17 Month 14 ;; Boyd sells the warehouse
- @y3 2 Two years
table If the other owner is her brother | Elsa's $360,000 gain
- @z1 They both wait two years | Keeps waiting
- @z2 He sells it in month 14 | @v2! ==@v2+0.5 Taxed in the year he sells==
- @z3 Her intermediary pays him cash | @v3! Taxed in the year of her sale
```

And speaking of her brother. Boyd owns an office building, and it's worth $600,000, too. [y0] What if they just swap? [y1] They can. But when it's family, or a company that one of them controls, both of them have to keep what they got for two years. [z1] If they do, her gain keeps waiting. [y2] [y3] Now say that Boyd sells the warehouse in month 14. [z2] What happens to Elsa's gain? [pause 1.5] [v2] It's taxed, the whole $360,000, in the year that he sells. And she didn't do anything. Why so strict? Because one of them would've ended up with the cash from her warehouse, and her gain wouldn't have been taxed. [z3] So can she put an intermediary in the middle? Hers takes the $600,000, and pays it to Boyd for his building. [v3] That doesn't work, either. Boyd has the cash, so the exchange fails, and she's taxed in the year of her sale. There are a few exceptions to the two years. One is when somebody dies, and another one is a fire.

## The whole thing (recap)

```screen
# What to check in a deferred exchange
[left 66]
recap
- @r1 Day 45 | @r1b Name it, in writing
- @r2 Day 180 | @r2b Get it, or by the return's due date if sooner
- @r3 The list | @r3b Three, or up to 200% of what was sold
- @r4 The money | @r4b With an intermediary, never with you
- @r5 A relative | @r5b Both keep it for two years
[right]
image like-kind-bridge 1:1 w=360
```

Here it is on one screen. The clock starts on the day the old building goes. [r1] [r1b] By day 45, name the new one, in writing. [r2] By day 180, get it, [r2b] or by the day your return is due, if that's sooner. [r3] [r3b] You can name three, or more than three if they stay under 200%. [r4] [r4b] You don't touch the money. [r5] [r5b] And if it's a relative, both of you keep what you got for two years.

## One from the book (question)

Now one from the chapter. A company sells its building through an intermediary, and there are four lists of what it might buy. Only one of them is good. Check each one for three things: the day, the way it was done, and then the count or the total. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The limit is 200% × $900,000 = $1,800,000
[left 64]
answers
- @ok Five properties worth $1,600,000 in total, identified in writing on day 40
- @x1 Four properties worth $2,000,000 in total, identified in writing on day 30 ;; More than three, and over the limit
- @x2 Three properties of any total value, identified in writing on day 50 ;; Five days late
- @x3 Two properties worth $1,000,000 in total, identified by phone on day 20 ;; Not in writing
[right]
image exchange 1:1 w=380
```

Ursa's building was worth $900,000, so twice that is $1.8 million. Now go down the list. [ok] Five properties is more than three, so check the total. It's $1.6 million, and that's under the limit. It's in writing, and it's day 40. So that's the one. [x1] Four properties on day 30 is also more than three, but they come to $2 million, and that's over. [x2] Three properties would be fine at any value, but not on day 50. [x3] And the last one has the right number, at the right time, but it was a phone call.

## Where to go next (outro)

T. J. Starker waited almost two years for the last of his land. Today, he'd get 180 days at most. [links] There's a simulation on cpabear.com that gives you five of these exchanges, and asks you which ones work. It's free, and so is the chapter. [next] So far, everybody wanted to let go of their building. In the next video, somebody's machine burns up, and the insurance company sends a check. The clock on that one is a lot longer. [date] See you there.
