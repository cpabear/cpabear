---
number: 10.1
title: The company you control // without owning it
subtitle: Look past the votes, to the power and the losses
bear: questions
question: MCQ-BAR-00636
links: Consolidated Financial Statements: the chapter, practice questions, and a simulation
---

## Off the books (hook)

```screen
# Chewco paid $383 million, and nearly all of it was borrowed
stack max=383 Where the money came from, in November 1997
- @own gray 132 $132 million ;; Lent by JEDI, the partnership // that it was buying into
- @bank green 240 $240 million ;; Borrowed, with Enron's guarantee
- @rest gray 11
eq @debt Added to the debt that Enron had reported for 2000: | @debt2 **$628 million**
small @src Enron, Form 8-K, November 8, 2001
```

In 1997, a partnership called Chewco paid $383 million for a share of another partnership, called {JEDI|Jedi}. [own] $132 million of that was a loan from {JEDI|Jedi} itself. [bank] And $240 million was borrowed, with Enron's guarantee. [rest] That leaves $11 million. Enron had invested in {JEDI|Jedi}, too, but it didn't put either one's debt on its own balance sheet. [debt] Four years later, it told the SEC that both of them should have been there all along, [debt2] and its debt for 2000 went up by $628 million. [src] The rules back then weren't the ones you'll be tested on. Those came later. [title] In this video, you'll learn today's rules, and how to tell when one company controls another that it hardly owns.

## Ten percent of the votes (den)

```screen
# Polar owns only 10% of Den Trucks
[left 70]
stack max=10000000 Den's money: $10,000,000
- @loan gray 9500000 $9,500,000 ;; A bank loan
- @eq green 500000 $500,000 ;; Its owners
table Den's owners | Put in | Votes
- @inv Outside investors | $450,000 | 90%
- @pol Polar Inc. | 50,000 | 10%
[right]
image bond 1:1 w=360
--- @fine
# Then you read the two contracts
svg h=520
<building x="0" y="20" width="440" height="340" green="gives" /><icon name="briefcase-business" x="220" y="184" size="120" />
<building x="1240" y="20" width="440" height="340" /><icon name="truck" x="1334" y="138" size="76" /><icon name="truck" x="1460" y="138" size="76" /><icon name="truck" x="1586" y="138" size="76" /><icon name="truck" x="1334" y="238" size="76" /><icon name="truck" x="1460" y="238" size="76" /><icon name="truck" x="1586" y="238" size="76" />
<text x="220" y="436" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="1460" y="436" text-anchor="middle" font-weight="500">Den Trucks LLC</text>
<g data-at="gives"><text x="840" y="82" text-anchor="middle" font-weight="500">Power</text></g><road y="126" from="500" to="1180" data-at="gives" />
<g data-at="gives+0.4"><text x="840" y="186" text-anchor="middle" class="ax">Trucks, customers, and prices</text></g>
<g data-at="takes"><text x="840" y="310" text-anchor="middle" font-weight="500">Losses</text></g><road y="354" from="1180" to="500" data-at="takes" />
<g data-at="takes+0.4"><text x="840" y="414" text-anchor="middle" class="ax">Polar guarantees the bank loan</text></g>
```

In FAR, control was about votes. Own more than half of them, and you consolidate. So try that here. Polar Inc. rents out trucks. It wants 100 more, but it doesn't want to show the debt. So a new company is set up, Den Trucks LLC. [loan] Den borrows $9.5 million from a bank, [eq] and its owners put in the other $500,000. [inv] Outside investors have 90% of the votes. [pol] Polar has 10%, so Den's debt stays off its books. Right? [fine] Now read the contracts. [gives] The first one says that Polar runs the place. It picks the trucks, the customers, and the prices, and the investors can't cancel it. [takes] In the second one, Polar guarantees the bank loan. If Den can't pay, Polar does.

## Who pays for a bad year? (loss)

```screen
# If the trucks lose $2,000,000, who pays?
[left 66]
stack max=2000000 By the votes, Polar pays 10%
- @v1 gray 1800000 $1,800,000 ;; The other owners
- @v2 green 200000 $200,000 ;; Polar
stack max=2000000 By the contracts, Polar pays most of it
- @r1 gray 450000 $450,000 ;; The other owners
- @r2 green 1550000 $1,550,000 ;; Polar: its $50,000, and $1,500,000 for the guarantee
[right]
image globe 1:1 w=380
```

Say that the trucks turn out to be worth $2 million less than Den paid. Who loses the money? [v1] If you go by the votes, the other owners lose most of it, [v2] and Polar loses 10%. But that isn't what happens. [r1] The other owners lose the $450,000 that they put in, and that's all. [r2] Polar loses its $50,000. Then the bank calls about the guarantee, and that's another $1.5 million. So the company with 10% of the votes pays for more than three quarters of the loss. When a company is set up like this, votes don't tell you who's in charge, or who takes the risk. So there's a second model, and it doesn't ask about votes.

## Which question comes first (order)

```screen
# The votes come last
flow
- @f1 A variable interest in Den? | No > Go by the votes
- @f2 Is Den a variable interest entity? | No > Go by the votes
- @f3 Is Polar the primary beneficiary? | No > Do not consolidate
- @f4 (end) Consolidate Den
```

It goes in three questions. [f1] First, does Polar have a variable interest in Den? That's anything whose value goes up and down along with Den's. Shares are one. So is a loan to it, or a guarantee of its debt. Polar has two of those. [f2] Second, is Den a variable interest entity? People call it a VIE. If it isn't, you go back to the votes, the way you did in FAR. [f3] And third, is Polar the one that has to consolidate it? That's called the primary beneficiary. [f4] Three yeses, and Den goes on Polar's books. So when a question gives you a percentage of the shares, don't start there. The votes only matter if it isn't a VIE.

## Four ways to be a VIE (vie)

```screen
# Something is missing in the ownership
[left 68]
table A VIE is missing one of these | What goes wrong
- (hl@den) @t1 Enough equity at risk | It cannot run without more support
- @t2 Owners who are in charge | They cannot direct what matters most
- @t3 Owners who win and lose | Their losses or gains go to others
- @t4 Votes that match the money | It works for someone with few votes
[right]
image working-capital-pipes 1:1 w=360
```

So what makes something a VIE? In a normal company, the owners put in real money, they're in charge, and they win or lose with the business. A VIE is missing part of that, and one missing part is enough. [t1] There might not be enough equity at risk, so it can't run without more support from somebody. [t2] Or the owners, as a group, can't direct the activities that matter most. [t3] Or they don't take the losses, or don't get the gains. If their return is capped, say, the gains go to someone else. [t4] Or the votes don't match the money, and nearly everything the company does is for an investor who has very few votes. [den] Den has trouble with more than one of these, but the first is the one that comes with a number, so let's measure it.

## Is it enough? (risk)

```screen
# Under 10% of total assets is presumed too little
stack max=1200000 Den's equity: 5% of $10,000,000
- @e1 green 500000 $500,000 ;; At risk
- (mark) @line 1000000 10%
stack max=1200000 What if the owners had put in $1,150,000?
- @w1 green 900000 $900,000 ;; At risk: 9%
- @w2 (hatch) gray 250000 $250,000 ;; Lent to an owner by Den
- (mark) @w0 1000000 10%
text @not Passing 10% **does not prove** that it is enough
```

Den has $500,000 of equity, and $10 million of total assets. [e1] That's 5%. [line] When equity at risk is under 10% of total assets, it's presumed to be too little. A company can try to show that it's enough, but Den needed a guarantee to borrow at all. So Den is a VIE. Now, watch the words "at risk." Say that the owners had put in $1,150,000. [w0] That looks like more than 10%. [w2] But one of them paid with $250,000 that was borrowed from Den itself. If Den's own money bought the equity, it can't absorb Den's losses, so take it out. [w1] That leaves $900,000, or 9%. What about shares with no vote? If they really share in the profits and losses, they count. [not] And passing 10% isn't proof. A company with risky assets may need more.

## Power, and money (pb)

```screen
# The primary beneficiary has both
table Who has | Power over what matters | Losses or gains that matter
- @p1 The outside investors | @p1b No | @p1c Yes
- @p2 The bank | @p2b No | @p2c Polar covers it
- (hl@so) @p3 Polar | @p3b Yes | @p3c Yes
note @so Polar consolidates Den ;; With 10% of the votes
```

So who has to consolidate Den? You're looking for two things in the same hands. One is power over the activities that matter most to how Den does. The other is losses or gains that could be significant to Den. [p1] Take the investors. [p1c] They could lose their money, [p1b] but they don't decide anything. [p2] The bank? [p2b] It doesn't run the trucks, [p2c] and Polar covers its loan. [p3] Now Polar. [p3b] It makes every decision about the trucks, [p3c] and it pays if they go wrong. [so] It has both, so it's the primary beneficiary. And notice that the 10% never came up.

## What it does to the balance sheet (books)

```screen
# All of Den comes in, not 10% of it
statement Polar Inc. ;; Balance sheet | By the votes | With Den
- @a Trucks | $40,000,000 | @a2 $50,000,000
- @a Investment in Den | 50,000 | @b2 0
- (total) @a Total assets | $40,050,000 | @b2 $50,000,000
- (hl@c3) @a Bank loans | $18,000,000 | @c2 $27,500,000
- @a Noncontrolling interest | 0 | @d2 450,000
- @a Polar's own equity | 22,050,000 | @e2 22,050,000
- (total) @a Total liabilities and equity | $40,050,000 | @e2 $50,000,000
```

Here's Polar's balance sheet. [a] On the left, it goes by the votes, and all you see of Den is a small investment. On the right, Polar is the primary beneficiary. [a2] All of the trucks come in, not 10% of them. [b2] The investment goes away, because now you can see what it bought. [c2] And all of the debt comes in. [c3] Polar's loans go from $18 million to $27.5 million. That's what it was trying not to show. [d2] The outside investors' $450,000 is a noncontrolling interest, in equity, like any other outside owners. [e2] And Polar's own equity doesn't change. It isn't any poorer. You can just see what it's responsible for.

## Change one fact (shared)

```screen
# What if there are two of them?
[left 42]
image keys 1:1 w=440
[right]
table Polar and Kodiak | Primary beneficiary
- @s1 Must agree on every decision | @s1b! Nobody
- @s2 Each do a different job | @s2b! Who has the job // that matters most
note @dis Not the primary beneficiary? ;; Disclose what you could lose
```

Now let's change one fact. Another company, Kodiak Corp., guarantees half of the loan. It isn't related to Polar. [s1] And every big decision needs a yes from both of them. So who's the primary beneficiary? [pause 1.5] [s1b] Nobody. Neither one has the power alone, so neither one consolidates Den. [s2] But what if they split the work? Polar picks the trucks and the customers, and Kodiak does the paperwork. That isn't shared power. [s2b] The trucks matter most, so it's Polar again. [dis] And if you have an interest in a VIE, but you aren't the primary beneficiary, you still have to disclose it, along with the most that you could lose.

## In the right order (recap)

```screen
# Ask these before you look at the votes
recap
- @r1 Do you win or lose with it? | @r1 Shares, a loan, a guarantee
- @r2 Is its ownership normal? | @r2 If not, it is a VIE
- @r3 Who has power, and losses or gains? | @r3 The one with both consolidates
- @r4 How much comes in? | @r4 All of it
```

So when you see very thin equity, and somebody else who runs the company or guarantees its debt, don't reach for the percentages. [r1] Ask who wins or loses with it. [r2] Ask if something's missing in the ownership. [r3] Then find the one who has both the power and the losses or gains. [r4] That company brings in all of it, even if it owns 10%.

## What else makes a VIE? (question)

Here's one from the book. This time, the company has enough equity at risk, so the 10% test won't help you. You're looking for one fact that would make it a VIE all by itself. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look for owners who are missing something
[left 40]
table Do Kodiak's owners | 
- @a Have enough at risk? | Yes
- @b (hl@ok) Direct it? | @b2 No
- @c Win and lose with it? | Yes
[right]
answers
- @ok Its equity holders as a group cannot direct its main activities
- @x1 One investor owns 70% of its voting shares and directs it ;; Control through votes
- @x2 Its largest equity holder has also made it a subordinated loan ;; A variable interest, not a VIE
- @x3 Its equity holders absorb its losses in proportion to their shares ;; What owners normally do
```

[a] The equity is enough, so cross off the first problem. What's left is power, losses and gains, and votes. [b] One choice says that the owners, as a group, can't direct the company's main activities. [b2] Then somebody else does, [ok] and that makes it a VIE, however much equity it has. [x1] One investor with 70% who directs it is just ordinary control. The votes work fine there. [x2] The loan from an owner is a variable interest, but having one doesn't make the company a VIE. That's the first question, not the second. [c] [x3] And owners who take the losses in proportion to their shares are doing what owners do.

## Where to go next (outro)

So the next time that somebody says, "That isn't our debt, we only own 10%," ask who guaranteed it, and who's running the place. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that sorts out several VIEs. [next] In the next video, the votes are back. We'll buy more of a company, sell some of it, and then lose control, and only one of those reaches net income. [date] See you there.
