---
number: 11.1
title: Boot and mortgages // in a like-kind exchange
subtitle: Two buildings, two loans, and one tax bill
bear: dancing
links: Nontaxable Disposition of Assets: the chapter, practice questions, and a simulation
---

## Two owners trade buildings (hook)

```screen
[left 38]
image like-kind-bridge 1:1 w=430
[right]
# Ravi and Elsa trade buildings
table | Ravi's apartments | Elsa's offices
- @v Worth | $900,000 | $700,000
- @l Loan | (400,000) | (250,000)
- @c Cash | | 50,000
- (total) @e Total | $500,000 | $500,000
```

Ravi has an apartment building, and Elsa has an office building. They've decided to trade. [v] Ravi's is worth more, [l] but he owes more on it, too. So here's the deal. Each of them takes over the other one's loan, [c] and Elsa adds $50,000 in cash. [e] That makes it even. So Ravi goes home with a new building, and $50,000. And he's taxed on a gain of $200,000. Where did the rest of that come from? [title] In this video, we'll find it. Then we'll work out what each of them has for a basis when it's all over.

## Why a trade can wait (rule)

```screen
# He still has a building to rent out
svg h=330
<g data-at="had" data-fx="fade"><icon name="building" x="420" y="30" size="130" /><text x="420" y="240" text-anchor="middle" font-weight="500">Apartments</text><text class="ax" x="420" y="290" text-anchor="middle">He rented them out</text></g>
<road y="95" from="560" to="1120" data-at="has" />
<g data-at="has" data-fx="fade"><icon name="building-2" x="1260" y="30" size="130" /><text x="1260" y="240" text-anchor="middle" font-weight="500">Offices</text><text class="ax" x="1260" y="290" text-anchor="middle">He'll rent them out</text></g>
list plain
- @u Most trades are taxed like a sale
- @wait He hasn't cashed in, so ==@wait+1.2 this gain can wait==
--- @list
# Real estate for real estate, and not to live in
[left 68]
table If Ravi trades his apartments for | Can the gain wait?
- @r1 Vacant land, to hold as an investment | @a1 Yes
- @r3 A delivery truck | @a3 No, it isn't real estate
- @r4 A house that he'll live in | @a4 No, it's personal
- @r5 An office building in Canada | @a5 No, it's outside the U.S.
note @give What he gives up has to pass, too ;; Not his home, and not lots that he sells to customers
[right]
image exchange 1:1 w=360
```

[had] Ravi had a building to rent out, [has] and he still does. So is that a sale? [u] Usually, it would be. When you trade one thing for another, you're taxed as if you'd sold it. In REG, that's what happened with digital coins. But real estate has a rule of its own, Section 1031. It's called a like-kind exchange. [wait] The idea is that Ravi hasn't cashed in, so his gain can wait. What kind of trade does it take, though? [list] [r1] He could take vacant land. [a1] That's fine, and it doesn't have to look like what he had. [r3] A delivery truck isn't fine, [a3] because this only works for real estate. [r4] A house to live in is out, too. [a4] It has to be for a business, or for investment. [r5] [a5] And you can't trade a building here for one in another country. [give] The building that he gives up has to pass the same test.

## The loans cross (net)

```screen
# The loans cross, and the difference counts as cash
svg h=400
<g data-at="c" data-fx="fade"><icon name="building" x="80" y="118" size="104" /><text class="sm" x="80" y="282" text-anchor="middle">Ravi</text></g>
<g data-at="c" data-fx="fade"><icon name="building-2" x="1600" y="118" size="104" /><text class="sm" x="1600" y="282" text-anchor="middle">Elsa</text></g>
<road y="50" from="220" to="1460" around="700 840 980" data-at="a" /><text data-at="a" x="840" y="65" text-anchor="middle">His loan: $400,000</text>
<road y="180" from="1460" to="220" around="700 840 980" data-at="b" /><text data-at="b" x="840" y="195" text-anchor="middle">Her loan: $250,000</text>
<road y="310" from="1460" to="220" around="700 840 980" data-at="c" /><text data-at="c" x="840" y="325" text-anchor="middle">Cash: $50,000</text>
eq @a2 $400,000 | @n - $250,000 | @c2 + $50,000 | @s ==@s+0.6 = $200,000 of boot==
```

So the gain waits, as long as he gets real estate. If he gets anything else, that part's called boot, just like in Section 351. [c] The $50,000 of cash is boot, for sure. But there's one big difference. In Section 351, a mortgage usually didn't count. Here, it does. [a] Elsa takes over Ravi's loan. [a2] That's $400,000 that he'll never have to pay, so it's as good as cash. [b] But he takes over her loan, [n] and he will have to pay that one. So you net the two. He's $150,000 better off, and that's boot. [c2] Then add the cash. [s] $200,000. So that's where it came from. He did cash in $200,000. He just never saw most of it.

## Cash in his pocket (cash)

```screen
# Change her building, and his boot changes
table If Elsa's building is | Net debt relief | Cash | Boot
- @d1 Worth $700,000, with $250,000 owed | $150,000 | $50,000 | $200,000
- @d2 Worth $800,000, with $250,000 owed | @n2 150,000 | @m2 (50,000) | @b2 100,000
- @d3 Worth $1,100,000, with $650,000 owed | @n3 0 | @m3 50,000 | @b3! ==@b3+0.5 50,000==
small @sm Ravi owes $400,000 on his building every time
```

Now there's a trap here, so let's try some other buildings. [d1] This is the deal we just did. [sm] In all of these, Ravi still owes $400,000. [d2] Say that hers is worth $800,000, with the same loan. Now Ravi's the one who comes up short, so he pays her $50,000. [n2] He still gets rid of $150,000 of debt. [m2] But he paid cash to do it, so take that off. [b2] His boot is $100,000. [d3] And here's a big one. It's worth $1.1 million, and she owes $650,000. [n3] Ravi ends up with more debt than he had before, so his debt relief is zero. [m3] And she still pays him $50,000. What's his boot? [pause 2] [b3] It's $50,000. You might want to cancel that against all the new debt. You can't. New debt cancels old debt. It never cancels cash that goes in his pocket.

## Taxed now, or later (gain)

```screen
# The rest of the gain moves into the new building
[left 66]
stack max=900 Ravi's apartments: worth $900,000
- @g1 gray 380 $380,000 ;; His basis
- @g2 green 200 $200,000 ;; Taxed now
- @g3 gray 320 $320,000 ;; Waits
stack @h max=900 Elsa's offices: worth $700,000
- @h1! gray 380 $380,000 ;; His new basis
- @h2 gray 320 $320,000 ;; Waits
[right]
image bridge 1:1 w=370
```

Let's go back to the first deal. [g1] After depreciation, Ravi's basis in the apartments is $380,000. They're worth $900,000. So his whole gain is $520,000. [g2] The boot is $200,000, and that part's taxed now. The limit is the one you know: he's taxed on the boot or the gain, whichever is smaller. [g3] The other $320,000 waits. But where? [h] It's in his new building. That one's worth $700,000. [h2] If he sold it tomorrow, the $320,000 should turn up. So what does his basis have to be? [pause 2] [h1] $380,000.

## Two ways to the basis (basis)

```screen
# Two ways to the same basis
[left 54]
table Build it up | Ravi
- @b1 His old basis | $380,000
- @b2 The loan that is gone | (400,000)
- @b3 The cash he got | (50,000)
- @b4 The loan he took on | 250,000
- @b5 The gain taxed now | 200,000
- (total) @b6 His new basis | $380,000
[right]
table Or work back | Ravi
- @k1 What it is worth | $700,000
- @k2 The gain that waits | (320,000)
- (total) @k3 His new basis | $380,000
```

You can also build it up, and that's the formula in the book. [b1] Start with his old basis. [b2] Take off what he got: the loan that's gone, [b3] and the cash. [b4] Add what he gave: that's the loan he took on. [b5] Then add the gain that he's taxed on, so it isn't taxed twice. [b6] $380,000. Or you can work back. [k1] Take what the new building is worth, [k2] and subtract the gain that waits. [k3] It's the same number. On the exam, do it one way, and check it the other way. And one more thing comes along with the basis. The new building keeps his old holding period, too.

## Now do Elsa's side (try)

```screen
# Now look at it from Elsa's side
[left 60]
table tight Elsa | Gives | Gets
- @f1 Building | $700,000 | $900,000
- @f2 Loan on it | 250,000 | 400,000
- @f3 Cash | 50,000 |
- @f4 Her old basis | 310,000 |
[right]
countdown Her tax, and her basis?
image forest-lot 1:1 w=280
```

Now you do Elsa. [f1] She gives up the offices, and she gets the apartments. [f2] Ravi takes over her loan, and she takes over his. [f3] And she's the one who pays the cash. [f4] Her basis in the offices is $310,000. How much is she taxed on, and what's her basis in the apartments? [stop] Stop the video here, and work it out. [pause 8]

## Elsa's side (solved)

```screen
# Elsa gets no net boot, so nothing is taxed
[left 54]
table Build it up | Elsa
- @e1 Her old basis | $310,000
- @e2 The loan that is gone | (250,000)
- @e3 The loan she took on | 400,000
- @e4 The cash she paid | 50,000
- @e5 The gain taxed now | 0
- (total) @e6 Her new basis | $510,000
[right]
table Or work back | Elsa
- @j1 What it is worth | $900,000
- @j2 The gain that waits | (390,000)
- (total) @j3 Her new basis | $510,000
```

Did she get any boot? She took on more debt than she got rid of, and she paid cash. So no, not on net. She only gave it, and she isn't taxed on anything. Now her basis. [e1] Start with $310,000. [e2] Take off the loan that's gone. [e3] Add the one she took on, [e4] and the cash she paid. [e5] There's no gain to add. [e6] $510,000. Now check it. [j1] The apartments are worth $900,000. [j2] Her offices were worth $700,000, and her basis was $310,000, so she has $390,000 of gain, and all of it waits. [j3] It matches.

## The whole thing (recap)

```screen
# Find the boot first
[left 66]
recap
- @r1 What qualifies | @r1b Real estate, for business or investment
- @r2 The loans | @r2b Net them, less any cash you pay
- @r3 Cash you get | @r3b Boot, however much you owe
- @r4 Taxed now | @r4b The smaller of the boot and the gain
- @r5 New basis | @r5b What it is worth, less the gain that waits
[right]
image section-351-control 1:1 w=360
```

So here's the way to work these. [r1] [r1b] First, make sure it's real estate, for a business or an investment, on both sides. [r2] Net the loans. [r2b] If you paid cash, that comes off, too. [r3] If you got cash, that's boot, [r3b] no matter how much debt you took on. [r4] Then you're taxed on the boot or the gain, [r4b] whichever is smaller. [r5] And your basis [r5b] is what the new building's worth, less the gain that's still waiting.

## One from the book (question)

Here's one from the practice set. Two companies trade buildings, each with a mortgage, and there's no cash this time. Find the boot, and then find the gain. Don't stop after the first one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The gain is smaller than the boot
[left 54]
table tight Bear Co. | Amount
- @a1 The warehouse it gets | $400,000
- @a2 The mortgage that is gone | 300,000
- @a3 The mortgage it takes on | (200,000)
- @a4 Its old basis | (440,000)
- (total) @a5 Its whole gain | $60,000
text @a6 Boot is $100,000, so **all $60,000** is taxed
[right]
answers
- @x1 $0 ;; Calls it an even trade
- @ok $60,000
- @x2 $100,000 ;; Taxes more than the gain
- @x3 $260,000 ;; Skips the mortgage it takes on
```

Start with the boot. Bear gets rid of $300,000 of debt and takes on $200,000, so that's $100,000. Now the gain. [a1] Bear gets a warehouse that's worth $400,000, [a2] it gets rid of its mortgage, [a3] and it takes on the other one. That comes to $500,000. [a4] Take off its basis, [a5] and the gain is only $60,000. [a6] That's smaller than the boot, so it's all taxed. [ok] $60,000. Now the wrong answers. [x1] If you got zero, you saw that each side is worth $200,000 after its mortgage, so you called it even. It's even, but Bear still has less debt. [x2] $100,000 taxes the boot, even where there's no gain. [x3] And $260,000 leaves out the mortgage that Bear takes on.

## Where to go next (outro)

So the next time somebody says that no cash changed hands, ask about the loans. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] Ravi and Elsa traded on the same day, and most exchanges don't work that way. In the next video, we'll sell one building first and find the other one later, and there'll be a clock running. [date] See you there.
