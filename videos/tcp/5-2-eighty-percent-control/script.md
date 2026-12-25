---
number: 5.2
title: The 80% test, // and stock for services
subtitle: Whose shares do you count?
bear: pie
links: C Corporations: the chapter, its practice questions, and a simulation
---

## One more share (hook)

```screen
[left 44]
image one-more-share 4:3 ;; Two people about to sign papers in a small office, one of them holding up a finger to ask for one more thing
[right]
# Otis asks for one more share
table | Puts in | Shares
- @m Marisol | Land | 200
- @o Otis | His work | 50
- (hl@ask2) @ask Otis, the day before | | +1
```

Here's Marisol again, with the same land. It's worth $200,000, and it cost her $60,000. [m] She's giving it to Polar for 200 shares of stock. There's no cash this time, and no mortgage. [o] Otis will run the company. He isn't putting in any money, so he gets 50 shares for the work that he's done to set it up. [ask] And then, the day before they sign, he asks for one more share. [ask2] It's worth $1,000. What's the harm? Well, that share would make Marisol pay tax on $140,000. [title] In this video, we'll see why. There's only one test, at 80%, and all of the work is in knowing whose shares you count.

## Whose shares count? (count)

```screen
# Exactly 80% is enough
svg h=250
<text x="0" y="34" style="font-size:1.22em">All of Polar's shares, right after the deal</text>
<bar x="0" y="66" width="1320" lines="74" class="green" data-at="m" />
<g data-at="m+0.35"><text x="0" y="192" font-weight="500">Marisol: 80%</text><text class="ax" x="0" y="236">200 shares, for land</text></g>
<bar x="1350" y="66" width="330" lines="19" class="gray" data-at="o" />
<g data-at="o+0.35"><text x="1350" y="192" font-weight="500">Otis: 20%</text><text class="ax" x="1350" y="236">50, for his work</text></g>
<g data-at="l"><path d="M1335 50V142" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1335" y="32" text-anchor="middle">80%</text></g>
list
- @e Count everybody who puts in property
- @c Cash is property, and work isn't
- @k A second class of stock? They need 80% of it, too
```

In the last video, Marisol's gain could wait because she controlled Polar right after the trade. But the rule doesn't ask about one person. It asks about [e] everybody who puts in property. So who are they, and how much do they have together? [m] Marisol puts in land, so her shares count. [c] They'd count if she put in cash, too, because cash is property. [o] Otis puts in his work, and work isn't property. So his shares are part of the total, but they don't help her. [l] Now draw a line at 80%. She has 200 shares out of 250, and that's 80%, right on the line. Is that enough? Yes. The rule says at least 80%. That's 80% of the votes. [k] And if there's a second class of stock, with no vote, it's 80% of those shares, too.

## He gets his share (fail)

```screen
# One share too many, and all of her gain is taxed
svg h=250
<text x="0" y="34" style="font-size:1.22em">With 51 shares for Otis</text>
<bar x="0" y="66" width="1320" lines="74" class="green" data-at="m1" />
<g data-at="m1+0.35"><text x="0" y="192" font-weight="500">Marisol: 79.7%</text><text class="ax" x="0" y="236">200 of 251</text></g>
<bar x="1350" y="66" width="330" lines="19" class="gray" />
<g><text x="1350" y="192" font-weight="500">Otis: 20.3%</text><text class="ax" x="1350" y="236">51 of 251</text></g>
<g data-at="m"><path d="M1343 50V142" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1343" y="32" text-anchor="middle">80%</text></g>
table | Otis has 50 | Otis has 51
- @g Marisol is taxed on | @g1 $0 | @g2 ==$140,000==
- @b The basis of her stock | @b1 $60,000 | @b2 $200,000
- @i Otis is taxed on | @i1 $50,000 | @i2 $51,000
```

Now give Otis his extra share. [m1] Marisol has 200 out of 251. [m] That's 79.7%. You can hardly see the difference, but the tax law can. She's under the line, so she doesn't have control. [g] [g1] The gain can't wait anymore. [g2] It's as if she'd sold the land, so she's taxed on all $140,000, and nobody gave her any cash to pay for it. [b] [b1] The only good news is her stock. [b2] Its basis is now $200,000, since the gain has been taxed. [i] And what about Otis? He got paid for his work, and he got paid in stock. So he has ordinary income for what the stock is worth. [i1] That's true if the test is passed, [i2] and it's true if it isn't. By the way, what if the land had lost value? When the test fails, a loss can count, too. But not for somebody who owns more than half of the stock, like Marisol.

## Reed joins in (group)

```screen
# Everybody who puts in property counts together
svg h=550
<text x="0" y="34" style="font-size:1.22em">Otis wants 60 shares</text>
<bar x="0" y="66" width="1266" lines="71" class="green" data-at="a" />
<g data-at="a+0.35"><text x="0" y="192" font-weight="500">Marisol: 76.9%</text><text class="ax" x="0" y="236">200 of 260</text></g>
<bar x="1296" y="66" width="384" lines="22" class="gray" data-at="a2" />
<g data-at="a2+0.35"><text x="1680" y="192" font-weight="500" text-anchor="end">Otis: 23.1%</text><text class="ax" x="1680" y="236" text-anchor="end">60 of 260</text></g>
<g data-at="l1"><path d="M1343 50V142" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1343" y="32" text-anchor="middle">80%</text></g>
<text x="0" y="334" style="font-size:1.22em" data-at="r">And Reed puts in $100,000 of cash</text>
<bar x="0" y="366" width="906" lines="51" class="green" data-at="b" />
<g data-at="b+0.35"><text x="0" y="492" font-weight="500">Marisol: 55.6%</text><text class="ax" x="0" y="536">200 of 360</text></g>
<bar x="936" y="366" width="438" lines="25" class="green" data-at="b2" />
<g data-at="b2+0.35"><text x="936" y="492" font-weight="500">Reed: 27.8%</text><text class="ax" x="936" y="536">100 of 360</text></g>
<bar x="1404" y="366" width="276" lines="16" class="gray" data-at="b3" />
<g data-at="b3+0.35"><text x="1680" y="492" font-weight="500" text-anchor="end">Otis: 16.7%</text><text class="ax" x="1680" y="536" text-anchor="end">60 of 360</text></g>
<g data-at="l2"><path d="M1343 350V442" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1343" y="332" text-anchor="middle">80%</text></g>
text @al Nobody needs ==@al+0.5 80% alone==
```

Otis isn't done. [a2] Now he wants 60 shares. [a] That would leave Marisol with 200 out of 260, [l1] and that's not even 77%. Can they save this deal? [r] Here's Reed. He puts in $100,000 of cash, and he gets 100 shares. [b2] Cash is property, so his shares count, and you add them to hers. [b] The two of them have 300 out of 360. [l2] That's 83%, so they pass, and her gain can wait. [b3] Otis still has his 60 shares, and he's still taxed on them. But look at Marisol's part. It went down, from 77% to 56%. By herself, she's nowhere near the line, and it doesn't matter. [al] Nobody needs 80% alone.

## A year later (later)

```screen
# A year later, the test starts over
table After Marisol adds a warehouse | Shares | Do they count?
- @m Marisol, old and new | 340 | @m1! Yes
- @r Reed | 100 | @r1! No, he puts in nothing
- @o Otis | 60 | @o1! No, he puts in nothing
- (total) @t All of the shares | 500 | @t1! 340 is only 68%
text @tr! An old owner counts only by ==@tr+1.2 putting something in, too==
```

The test comes back every time that somebody trades property for stock. It's a year later. Marisol has a warehouse that's worth $140,000, and she gives it to Polar for 140 new shares. [m] So she has 340 now, counting the 200 from before. [r] Reed has his 100, [o] and Otis has his 60. [t] That's 500 in all. Does her gain on the warehouse wait? [pause 2] Only Marisol puts in property this time. [m1] So you count all of her shares, the old ones and the new ones. [r1] But Reed isn't in this deal. He was in the last one, and that doesn't help. [o1] Neither is Otis. [t1] She has 340 out of 500, and that's 68%. She fails, and she's taxed on whatever gain is in that warehouse. [tr] This is the trap with a company that's already running. The other owners' shares don't count unless they put something in, too.

## A favor (token)

```screen
# Reed can help, but not with one share
table Reed puts in | Of his old stock | Does he count?
- @a $1,000 | @a1 1% | @a2 No, it's only a favor
- @b $10,000 | @b1 10% | @b2 Yes, with all of his shares
svg h=250
<text x="0" y="34" style="font-size:1.22em" data-at="c">With Reed's $10,000</text>
<bar x="0" y="66" width="1104" lines="62" class="green" data-at="c1" />
<g data-at="c1+0.35"><text x="0" y="192" font-weight="500">Marisol: 66.7%</text><text class="ax" x="0" y="236">340 of 510</text></g>
<bar x="1134" y="66" width="330" lines="19" class="green" data-at="c2" />
<g data-at="c2+0.35"><text x="1134" y="192" font-weight="500">Reed: 21.6%</text><text class="ax" x="1134" y="236">110 of 510</text></g>
<bar x="1494" y="66" width="186" lines="11" class="gray" data-at="c3" />
<g data-at="c3+0.35"><text x="1680" y="192" font-weight="500" text-anchor="end">Otis: 11.8%</text><text class="ax" x="1680" y="236" text-anchor="end">60 of 510</text></g>
<g data-at="l"><path d="M1343 50V142" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1343" y="32" text-anchor="middle">80%</text></g>
```

So could Reed do her a favor, and put something in at the same time? He could. But how much? [a] Say that he puts in $1,000, and takes one share. [a1] He already has $100,000 of stock, so that's 1% of it. [a2] That isn't an investment. He's only doing it to get her past the test, and a small amount like that doesn't count. [b] The IRS has a guideline. [b1] If he puts in at least 10% of what his stock is already worth, it isn't too small. So $10,000 will do. [b2] Then he's really in the deal, and all of his shares count, the old ones, too. [c] [c1] Marisol has 340, [c2] and Reed has 110. [l] That's 450 out of 510, or 88%. [c3] And they have to do it in the same deal. If Reed puts in his money a year from now, with nothing agreed to today, it's too late to help her.

## The whole thing (recap)

```screen
# Three questions, in this order
flow
- @a Did they put in property? | No > @a1 Leave out their shares | Yes
- @b At least 10% of their old stock? | No > @b1 Leave out their shares | Yes
- @c Do they have 80% together? | No > @c1 All of the gain is taxed | Yes
- @d (end) The gain waits
```

So here's how to work one of these. Go through the owners, one at a time. [a] Did they put in property, in this deal? [a1] If all they put in is work, or nothing at all, leave out their shares. [b] If they had stock before, is it more than a favor? Go by the 10%. [b1] If it's too small, leave out their shares again. [c] Then add up what's left, old and new. Is it at least 80%? [c1] If it isn't, the whole gain is taxed. [d] If it is, it waits. And if somebody was paid in stock, they have ordinary income, whatever the answer is.

## One from the book (question)

Here's one from the chapter. Alex and Blake are starting Grizzly Inc. Alex brings land. Blake brings something else. There are two amounts to find, one for each of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Alex is the only one who put in property
[left 54]
svg h=250
<text x="0" y="34" style="font-size:1.22em">Grizzly's shares</text>
<bar x="0" y="66" width="568" lines="32" class="green" data-at="a" />
<g data-at="a+0.35"><text x="0" y="192" font-weight="500">Alex: 70%</text><text class="ax" x="0" y="236">For land</text></g>
<bar x="598" y="66" width="242" lines="14" class="gray" data-at="b" />
<g data-at="b+0.35"><text x="840" y="192" font-weight="500" text-anchor="end">Blake: 30%</text><text class="ax" x="840" y="236" text-anchor="end">For his work</text></g>
<g data-at="l"><path d="M671 50V142" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="671" y="32" text-anchor="middle">80%</text></g>
table | Taxed on
- @a1 Alex: $140,000 - $60,000 | $80,000
- @b1 Blake: the value of his stock | $60,000
[right]
answers
- @x0 $0; $0 ;; Treats all of it as tax-free
- @x6 $0; $60,000 ;; Counts Blake's shares
- @x8 $80,000; $0 ;; Forgets that Blake was paid
- @ok $80,000; $60,000
```

[a] Alex put in land, so his 70 shares count. [b] Blake got his 30 shares for services, so his don't. [l] That leaves 70%, and it's under the line. [a1] So Alex is taxed on his whole gain, $140,000 less $60,000. That's $80,000. [b1] And Blake was paid in stock, so he has $60,000 of ordinary income. [ok] That's the last one. Now the others. [x0] Two zeros would mean that none of this is taxed, and stock for services always is. [x6] Zero and $60,000 gets Blake right, but it counts his shares toward the 80%. [x8] And $80,000 and zero gets Alex right, and forgets that Blake got paid.

## Where to go next (outro)

So before Otis gets that extra share, somebody should count. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, a company has made some money, and we'll find out how much of it the tax law thinks it could pay out. It isn't its taxable income. [date] See you there.
