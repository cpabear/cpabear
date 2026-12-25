---
number: 5.6
title: Directors' duties, derivative suits, // and piercing the veil
subtitle: Who answers for a bad deal, and to whom
bear: reg
---

## A director's warehouse (hook)

```screen
[left 46]
image warehouse-deal 4:3 ;; A sly bear in a suit handing over the keys of an old warehouse to a cheerful bear with a briefcase full of cash
[right]
# Koala buys Victor's warehouse
table tight
- @a Koala paid | $850,000
- @b It was worth | $600,000
- (total) @c Too much | $250,000
text @w Rita sues, and wins. ==@get What does she get?==
```

Koala Inc. needs a warehouse, and Victor has one to sell. [a] Koala pays him $850,000. [b] It's worth $600,000. [c] So Koala paid $250,000 too much. And here's the thing. Victor is on Koala's board of directors. Now, Rita owns 10% of Koala's stock, and she's angry. [w] She sues Victor, and she wins the whole $250,000. [get] How much of it does she get? [pause 1.5] [title] Nothing. Not even her 10%. In this video, you'll see why, and what a director owes the company in the first place.

## Who does what (roles)

```screen
# Rita owns part of it, but she doesn't run it
svg h=610
<path d="M90 110V214M90 330V434" stroke="var(--line)" stroke-width="4" fill="none" />
<g data-at="sh"><icon name="users" x="90" y="6" size="88" /><text x="200" y="42" font-weight="500">Shareholders</text><text class="ax" x="200" y="88">Elect the directors, and vote on the biggest changes</text></g>
<g data-at="bd"><icon name="landmark" x="90" y="228" size="88" class="green" /><text x="200" y="264" font-weight="500">Board of directors</text><text class="ax" x="200" y="310">Sets policy, picks the officers, and declares dividends</text></g>
<g data-at="of"><icon name="briefcase" x="90" y="450" size="88" /><text x="200" y="486" font-weight="500">Officers</text><text class="ax" x="200" y="532">Run the company from day to day</text></g>
```

First, let's see who does what. [sh] Rita's a shareholder. Shareholders own the company, and they elect the directors. They also vote on the biggest changes, like a merger. But they don't manage it. If Rita thinks that Koala should open a store in Denver, she can't make it happen. [bd] The board makes the big decisions. It sets policy, it declares dividends, and it picks the officers. [of] And the officers, like the CEO, run things from day to day. So when Koala bought that warehouse, it was the board's decision. Can the directors get in trouble for it?

## When a decision goes bad (judgment)

```screen
# A bad result does not make it a bad decision
flow
- @q1 Did the directors have a stake in it? | Yes > @n1 Not protected
- @q2 Were they informed, and honest? | No > @n2 Not protected
- @q3 (end) The business judgment rule protects them
--- @try
# Which of these decisions is protected?
table What Koala's directors did | Protected? | The duty
- @a1 Studied a new store and opened it, but it failed | @a2! Yes | @a2! None broken
- @b1 Bought a company, and nobody read the reports | @b2! No | @b3! Care
- @c1 Bought Victor's warehouse, with Victor's vote | @c2! No | @c3! Loyalty
```

Just losing money isn't enough. If it were, nobody would ever take a chance on anything. So the law gives directors something called the business judgment rule, and it comes down to a few questions. [q1] Did they have their own stake in the deal? [n1] If so, it won't protect them. [q2] If not, did they do their homework, and honestly believe that it was best for the company? [n2] If they didn't, they aren't protected, either. [q3] But if they did, a court won't second-guess them, even if it all went wrong. [try] Let's try three. [a1] The board spends months studying a new store. It opens, and it fails. Can the directors be liable? [pause 1.5] [a2] No. It was a bad result, but they were careful. [b1] Next, they buy a company, and nobody reads the reports. [pause 1] [b2] No protection. [b3] Directors have a duty of care, so they've got to be informed. [c1] And then there's Victor. He voted for his own deal. [pause 1] [c2] No protection for him. [c3] He has a duty of loyalty, so Koala has to come first. And there's one more, the duty of good faith. It just means that you act honestly.

## Can a director ever sell to the company? (safe)

```screen
# A director's deal can stand, in any one of three ways
table What would save the deal | Koala's warehouse
- @a1 Directors with no stake approve it, knowing everything | @a2 Victor kept it quiet
- @b1 Shareholders with no stake approve it, knowing everything | @b2 Nobody asked them
- @c1 The deal is fair to the company | @c2 $250,000 too much
text @d Victor's deal has ==@none none of the three==
```

So can a director never sell anything to the company? He can. Maybe Victor had the best warehouse in town. The deal can stand if any one of three things is true. [a1] One, the directors who don't have a stake in it approve the deal, after he tells them everything. [b1] Two, the shareholders who don't have a stake in it approve it, and they know everything, too. [c1] Or three, the deal was fair to the company. Now look at Victor. [a2] He never told the other directors that the building was his. [b2] Nobody asked the shareholders. [c2] And $250,000 too much isn't fair. [d] He only needed one, [none] and he's got none of them. So Victor owes for the harm. But who does he owe?

## Who was hurt? (suit)

```screen
# Rita's suit goes around the board
svg h=440
<g data-at="r"><icon name="user" x="150" y="206" size="110" /><text x="150" y="374" text-anchor="middle" font-weight="500">Rita</text><text class="ax" x="150" y="420" text-anchor="middle">Owns 10%</text></g>
<g data-at="b"><icon name="landmark" x="780" y="206" size="110" /><text x="780" y="374" text-anchor="middle" font-weight="500">Koala's board</text><text class="ax" x="780" y="420" text-anchor="middle">Should sue for Koala</text></g>
<g data-at="v"><icon name="user" x="1410" y="206" size="110" /><text x="1410" y="374" text-anchor="middle" font-weight="500">Victor</text><text class="ax" x="1410" y="420" text-anchor="middle">Owes $250,000</text></g>
<road y="261" from="240" to="690" data-at="ask" />
<g data-at="ask"><text x="465" y="226" text-anchor="middle">Written demand</text></g>
<g data-at="no" data-fx="fade"><path d="M870 261H1040" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g>
<g data-at="no+0.3" data-fx="fade"><circle cx="1076" cy="261" r="24" fill="var(--quiet)" /><path d="M1067 252L1085 270M1085 252L1067 270" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /><text x="1076" y="226" text-anchor="middle">Refuses</text></g>
<path data-at="go" d="M150 180V110Q150 70 190 70H1370Q1410 70 1410 110V180M1394 164L1410 180L1426 164" fill="none" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" />
<g data-at="go"><text x="780" y="42" text-anchor="middle" font-weight="500">A derivative suit, for Koala</text></g>
--- @win
# The money goes to whoever was hurt
table Rita wins | It goes to
- (hl@g1) @g1 $250,000 from Victor | Koala
- @g2 $0 | Rita
- @g3 Her reasonable expenses, if the court orders it | Rita, paid by Koala
text @g4 If Koala had blocked ==@g5 Rita's own vote==, her suit would be **direct**
```

Ask who was hurt. Whose money was it? It was Koala's. So this claim belongs to Koala, [b] and Koala's board is supposed to sue [v] Victor. But they're his friends. [r] So Rita has to push. [ask] She makes a written demand, and asks the board to sue. [no] They say no. [go] And now she can go around them, and sue Victor herself, on behalf of the company. That's called a derivative suit. [win] And that's why she doesn't get the money. She's suing for Koala. [g1] So the $250,000 goes to Koala, [g2] and Rita gets nothing. Her shares may be worth a little more, but that's all. [g3] If the suit really helped Koala, the court can make Koala pay her reasonable expenses, like her lawyer. And what if she'd been the one who got hurt? [g4] Say that Koala hadn't let her vote at the meeting. That's [g5] her own right. Then she'd file a direct suit, in her own name, and whatever she won would be hers.

## Before she can sue (steps)

```screen
# Rita has to ask first, and then wait
timeline 0..10 pad=20
- @s0 1 January ;; Rita buys her shares
- @s1 3 March ;; Koala buys the warehouse
- @s2 5.5 May 1 ;; She makes a written demand
- @s3 8.5 July 30 ;; She can sue
- @s4 span green 5.5..8.5 90 days
note @s5 She can sue sooner in two cases ;; The board says no, or waiting would do harm to Koala that cannot be undone
```

Rita can't just walk into court, though. There are three steps. [s1] First, she had to own shares when the wrong happened. Koala bought the warehouse in March, [s0] and she bought her stock in January, so that's fine. If she'd bought it in April, she couldn't bring this suit. [s2] Second, there's the written demand. Say that she makes it on May 1. [s4] And third, she has to give the board 90 days to think about it. [s3] That takes her to July 30. [s5] She doesn't have to wait if the board turns her down before that, or if waiting would do harm to Koala that can't be undone. Here, the board said no, so she can go right away.

## When the wall comes down (veil)

```screen
# Whose bank account is this?
[left 48]
doc Sun Bear Bakery Inc. ;; Bank statement, June
- Flour and sugar | $2,400
- Oven repair | 900
- (hl@m1) @m0 Theo's rent, at home | 1,800
- (hl@m2) @m0 Theo's vacation | 3,500
[right]
cap @why A court can look past the corporation if
list
- @v1 The owner treats it as himself ;; Mixed money, and no meetings or records
- @v2 It started with far too little money
- @v3 It was used for fraud
text @v4 One owner, or big losses, **isn't enough**
```

There's one more way that people in a corporation end up paying. Usually, shareholders can only lose what they put in. That's the wall from the last video. But a court can take it down, and that's called piercing the corporate veil. Take Theo. He owns all of Sun Bear Bakery. The bakery can't pay its bills, so look at its bank statement. [m0] There's flour, there's an oven repair, and then there's [m1] his rent, at home, [m2] and his vacation. [why] If Theo doesn't treat the bakery as something separate, why should a court? [v1] So mixing the money, and skipping the meetings and the records, is the classic case. [v2] It can also happen if the company started with far too little money, [v3] or if somebody used it for fraud. But be careful. [v4] Two facts sound bad, and they aren't enough. One is having only one owner. The other is losing money. That's just what the wall is for.

## Before you answer (recap)

```screen
# When a deal goes wrong
recap
- @r1 Did the director have a stake? | Loyalty, and no protection
- @r2 If not, informed and honest? | Protected, even after a loss
- @r3 Was the company hurt? | The suit is derivative
- @r5 Was the shareholder hurt? | The suit is direct
- @r4 Who gets the money? | Whoever was hurt
```

So when a deal goes wrong, take it in order. [r1] Did the director have a stake in it? Then it's about loyalty, and the business judgment rule won't help. [r2] If not, were they informed, and honest? Then they're protected, even if it lost money. Now, who was hurt? [r3] If it's the company, the suit is derivative. [r5] If it's the shareholder, it's direct. [r4] And the money goes to whoever was hurt.

## Your turn (question)

Here's one from the book. Lee owns some shares, and he's got four complaints about the company. Only one of them has to be a derivative suit. For each one, ask who was hurt. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of them hurt the company
[left 44]
table What happened | Who was hurt?
- @a1 No list | Lee
- @a2 No dividend | Lee
- @a3 Votes not counted | Lee
- (hl@ok) @a4 $300,000 taken | Polar
[right]
answers
- @x1 Polar refused his written request... ;; His own right to see records
- @x2 Polar failed to pay him... ;; Declared, so Polar owes it to him
- @x3 Polar refused to count his... ;; His own right to vote
- @ok Polar's CEO took $300,000... ;; It was Polar's money
```

[a1] Lee asked to see the shareholder list, and Polar said no. [x1] That's his own right, so it's a direct suit. [a2] The dividend is the tricky one. The board had already declared it, [x2] so now it's a debt that Polar owes him. That's direct, too. [a3] And his votes are his own, [x3] so if they don't get counted, he's the one who was hurt. [a4] But the CEO took $300,000 from Polar. Lee's shares may have dropped, but the money wasn't his. [ok] It was Polar's, so that suit has to be derivative.

## Where to go next (outro)

So before anybody sues, ask who was really hurt. That tells you who the suit belongs to, and who gets paid. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you check a letter to an unhappy shareholder. [next] In the next video, we leave business law, and start on property. What does something cost you, as far as the tax law goes? [date] See you there.
