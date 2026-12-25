---
number: 6.2
title: Gifts and the // dual basis rule
subtitle: One gift, and two numbers for basis
bear: piggy
---

## A sale with two wrong answers (hook)

```screen
[left 44]
image gift-of-stock 4:3 ;; An older bear at a kitchen table, handing a younger bear an envelope tied with a ribbon
[right]
# What does Leo report?
table
- @a His aunt paid | $20,000
- @b Worth on the day of the gift | $14,000
- @c Leo sells it for | $17,000
list plain
- @g A $3,000 gain?
- @l A $3,000 loss?
- @n! **Neither one**
```

Leo's aunt gives him some Kodiak stock. [a] She paid $20,000 for it, years ago. [b] But on the day of the gift, it's worth only $14,000. [c] It goes up a little, and Leo sells it for $17,000. So what does he report? [g] It's worth $3,000 more than when he got it, so is that a gain? [l] It's $3,000 less than his aunt paid, so is that a loss? [n] It's neither. Leo reports nothing at all. [title] In this video, you'll see why a gift can have two numbers for its basis, and how to know which one to use.

## A gift that went up (up)

```screen
# A gift brings the donor's basis with it
stack @sold max=34000 The Panda stock, sold for $34,000
- @bas gray 20000 $20,000 ;; What his aunt paid
- @bef green 10000 $10,000 ;; Grew before the gift
- @aft green 4000 $4,000 ;; After
eq @calc $34,000 - ==@keep $20,000== | @gain **= $14,000 gain**
text @hold Her years count, too, so the gain is long-term
```

[sold] Start with the easy one. His aunt gives him some Panda stock, too. [bas] She paid $20,000 for it, but this one went up. [bef] On the day of the gift, it was worth $30,000. [aft] Later, Leo sells it for $34,000. [calc] So what's his basis? When a gift is worth at least the donor's basis, you just keep the donor's basis. [keep] For Leo, that's $20,000, the same as his aunt's. It's called a carryover basis. [gain] So he has a gain of $14,000. Look at where it came from. $10,000 of it happened before Leo ever owned the stock, and he still pays the tax on it. [hold] And along with her basis, he gets her holding period. His aunt had the stock for years, so the gain is long-term, even if Leo sells it the next week.

## If she paid gift tax (gifttax)

```screen
# Some of the gift tax can go into basis
stack @tg max=80000 A taxable gift of $80,000
- @gr green 60000 $60,000 ;; Growth: 75%
- gray 20000 $20,000 ;; The rest
table The land | Basis
- @lb Donor's basis | $40,000
- @c1 75% of the $16,000 gift tax | 12,000
- @c4 (total) Basis after the gift | $52,000
```

There's one thing that can raise that basis, and it's gift tax. [tg] Say that somebody gives away land that's worth $100,000, and assume that the taxable gift is $80,000. [lb] The donor's basis is $40,000, so the land [gr] grew by $60,000. And the donor pays $16,000 of gift tax. You don't add all of that tax to the basis. You add only the part that belongs to the growth. $60,000 is 75% of the taxable gift, [c1] so take 75% of the tax. That's $12,000. [c4] Add it to the donor's basis, and the new basis is $52,000.

## A gift that went down (down)

```screen
# There is a loss inside this gift
stack @paid max=20000 The Kodiak stock cost his aunt $20,000
- @worth gray 14000 $14,000 ;; Worth on the day of the gift
- @lost (hatch) 6000 $6,000 ;; Lost before the gift
text @no His aunt **cannot pass this loss** to Leo
--- @line
# So the basis depends on the sale price
timeline 8..26 pad=60
- @v1 14 $14,000 ;; Value at the gift
- @v2 20 $20,000 ;; His aunt's basis
- @los span dark 8..14 Loss
- @mid2 span gray 14..20 Nothing
- @gai span green 20..26 Gain
table If Leo sells for | His basis is
- @gai2 More than $20,000 | His aunt's basis
- @los2 Less than $14,000 | The value at the gift
- @mid A price in between | Neither one
```

Now the Kodiak stock. [paid] His aunt paid $20,000, [worth] and it's worth $14,000 when she gives it to Leo. [lost] So there's a loss of $6,000 in it that she never took. If Leo just kept her basis, he could sell the stock and take that loss himself. [no] The tax law doesn't let you do that. You can't give somebody else your loss. [line] So when a gift is worth less than the donor's basis, you wait, and see what it sells for. Picture every price on one line. [v1] Here's the value on the day of the gift, [v2] and here's his aunt's basis. [gai] If Leo sells for more than $20,000, he has a gain, [gai2] and he uses his aunt's basis. [los] If he sells for less than $14,000, he has a loss, [los2] and he uses the value on the day of the gift. [mid2] And in between, [mid] neither number works, so there's no gain, and no loss. That's the dual basis rule.

## Three sales (try)

```screen
# What does Leo report on each sale?
[left 58]
table
- @a His aunt's basis | $20,000
- @b Value at the gift | $14,000
- @s1 Sale 1 | $23,000
- @s2 Sale 2 | $11,000
- @s3 Sale 3 | $17,000
[right]
countdown
```

Let's try it with three prices. [a] The numbers are the same, $20,000 [b] and $14,000. What does Leo report if he sells the stock for [s1] $23,000? What about [s2] $11,000? And what about [s3] $17,000? [stop] Stop the video here, and work it out. [pause 8]

## The three sales, worked (sales)

```screen
# Find the zone first, then subtract
timeline 8..26 pad=60
- @one 11 ^ $11,000
- @three 17 ^ $17,000
- @two 23 ^ $23,000
- 14 $14,000
- 20 $20,000
- @start+0.3 span dark 8..14 Loss
- @start+0.3 span gray 14..20 Nothing
- @start+0.3 span green 20..26 Gain
table Leo sells for | He uses | Result
- @two $23,000 | $20,000 | @twor $3,000 gain
- @one $11,000 | $14,000 | @oner $3,000 loss
- @three $17,000 | Neither | $0
--- @why
# Why is there nothing in the middle?
table At $17,000, try | You get | But then
- @w1 His aunt's $20,000 | @w1a A loss | @w1b A loss has to use $14,000
- @w2 The value, $14,000 | @w2a A gain | @w2b A gain has to use $20,000
text @w3 Neither basis fits its own answer, so there is **no gain or loss**
```

[two] $23,000 is above his aunt's basis, so it's a gain. Use her $20,000, [twor] and the gain is $3,000. [one] $11,000 is below the value on the day of the gift, so it's a loss. Use the $14,000, [oner] and the loss is $3,000. Leo gets to take only what the stock lost while he owned it. [three] And $17,000 is in between, so he reports nothing. [why] Do you want to see why? Try it both ways. [w1] Use his aunt's $20,000, [w1a] and you get a loss. [w1b] But for a loss, you have to use $14,000. [w2] So use $14,000, [w2a] and now it's a gain. [w2b] But for a gain, you have to use $20,000. [w3] You'd go around in circles, so the answer is zero.

## Long-term or short-term (hold)

```screen
# The holding period follows the basis
timeline 0..10 pad=110
- @buy 0 Year 1 ;; His aunt buys
- @gift 7.4 October, Year 9 ;; The gift
- @sell 10 March, Year 10 ;; Leo sells
- @ga span row=2 green 0..10 If he uses her basis
- @lo span row=1 gray 7.4..10 The value
table If Leo uses | His time starts | Here, that makes it
- @ga2 His aunt's basis | When she bought it | A long-term gain
- @lo2 The value at the gift | On the day of the gift | A short-term loss
```

The exam likes to ask one more thing. Is it long-term, or short-term? It's long-term after more than one year, so when does Leo's time start? The holding period follows the basis. [buy] His aunt bought the stock in Year 1. [gift] She gave it to him in October of Year 9, [sell] and he sells it in March, five months later. [ga] If he has a gain, he's using her basis, so he gets her years, too. [ga2] It's a long-term gain. [lo] If he has a loss, he's using the value on the day of the gift, so his time starts on that day. [lo2] Five months is short-term.

## Between husband and wife (spouse)

```screen
# Between spouses, there is only one basis
text @b1 Ben's stock has a basis of $50,000, and it's worth $35,000
table He gives it | To his son | To his wife
- @b3 Sold later for | $32,000 | $32,000
- @b4 Basis for the loss | @b4b 35,000 | @b4a 50,000
- (total) @b5b Loss | @b5b $3,000 | @b5a $18,000
text @div The same goes for a former spouse, in a divorce
```

And here's the exception. None of this works between spouses. [b1] Ben has some stock with a basis of $50,000, and it's worth $35,000. [b3] Suppose that he gives it away, and it's sold later for $32,000. [b4] What's the basis? If Ben gave it to his son, that's an ordinary gift. [b4b] For a loss, the son uses the value on the day of the gift, $35,000. [b5b] So he has a loss of $3,000. But if it goes to Ben's wife, [b4a] she takes his $50,000, whatever the stock is worth. [b5a] So she gets the whole loss, $18,000. That's true even if she pays him for it, and Ben has no gain or loss when he hands it over. [div] It's the same for a former spouse, when the transfer is part of a divorce.

## All of it on one screen (recap)

```screen
# What is the basis of a gift?
recap
- @r1 Worth at least the donor's basis | @r1b The donor's basis
- @r2 Worth less, and sold at a gain | @r2b The donor's basis
- @r3 Worth less, and sold at a loss | @r3b The value at the gift
- @r4 Worth less, and sold in between | @r4b No gain or loss
- @r5 From a spouse | @r5b Always the spouse's basis
```

Here it is on one screen. [r1] If the gift is worth at least the donor's basis, [r1b] keep that basis, and add some of the gift tax, if the donor paid any. [r2] If it's worth less, look at the sale. Sold above the donor's basis, [r2b] use the donor's basis. [r3] Sold below the value on the day of the gift, [r3b] use that value. [r4] Sold in between, [r4b] there's nothing to report. [r5] And from a spouse, [r5b] it's always the spouse's basis. Then let the holding period follow the basis.

## Your turn (question)

Now you try one from the book. Sarah gets some stock from her uncle, and sells it a few months later. You need two things: the amount of her gain, and whether it's long-term or short-term. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sarah sold above her uncle's basis
[left 50]
table
- @v Value at the gift | $32,000
- @u Her uncle's basis | $50,000
- @s Sold for | $56,000
- (total) @g Gain | $6,000
timeline 2019..2027 pad=100
- @t1 2019 2019
- 2026 2026
- @t3 span green 2019..2026 More than one year
[right]
answers
- @ok $6,000; long-term
- @x1 $6,000; short-term ;; Starts her time at the gift
- @x2 $24,000; long-term ;; Uses the $32,000 value
- @x3 $24,000; short-term ;; Uses the rules for a loss
```

[v] The stock was worth $32,000 on the day of the gift, [u] and that's less than her uncle's $50,000. So there are two numbers, and you look at the price. [s] She sold for $56,000. That's above both of them, so it's a gain, and she uses her uncle's basis. [g] $56,000 less $50,000 is $6,000. [t1] And with his basis, she gets his holding period, which started in 2019. [t3] So it's long-term, [ok] even though she had the stock for only five months. [x1] The second answer gets the amount, but it starts her time on the day of the gift. [x2] $24,000 uses the value on the day of the gift, and that's only for a loss. [x3] And the last one uses both of the rules for a loss, on a sale with a gain.

## Where to go next (outro)

So before you subtract anything, ask what the gift was worth, and then ask what it sold for. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with gifts from an aunt and an uncle. [next] In the next video, the property comes from somebody who died, and all of these rules change. [date] See you there.
