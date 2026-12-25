---
number: 3.2
title: Who is liable: hidden // principals, duties, and torts
subtitle: What an agent signs, what an agent owes, and what an agent breaks
bear: bicycle
links: Agency: the chapter, its practice questions, and a simulation
---

## The buyer who wasn't there (hook)

```screen
[left 48]
image train-car 4:3 ;; Cara, a bear in a raincoat, shaking hands with Ben, an older bear in overalls, in front of a rusty old train car standing in tall grass
[right]
# Who owes Ben $50,000?
table
- @w Wants the train car | Polar Co.
- @c Signs for it | Cara
- @b Has never heard of Polar | Ben
```

Ben has an old train car in his field, and he'd like to sell it. [w] Polar Co. wants it for a new restaurant. But Polar is big, and if Ben knew who was asking, he might double the price. [c] So Polar sends Cara, and it asks her to keep its name out of it. She signs for the train car in her own name, at $50,000. Then Polar changes its mind, and it won't pay. [b] Ben has never even heard of Polar. So who owes him the money? [title] In this video, you'll learn who's liable when an agent signs something, and who's liable when an agent breaks something.

## What Cara owes Polar (duties)

```screen
# An agent owes the principal five duties
table The duty | What it asks of Cara
- @d1 Loyalty | No secret profit
- @d2 Obedience | Do what Polar told her to
- @d3 Care | Look before she buys
- @d4 Accounting | Keep Polar's money apart
- @d5 Notification | Tell Polar what she learns
--- @back
# And the principal owes her, too
cards
- @b1 :wallet: Her pay ;; What they agreed on
- @b2 :receipt: Her expenses ;; If Polar authorized them
- @b3 :umbrella: Her losses ;; If she was doing her job
text @b4 If Ben makes her pay, ==@b5 Polar pays her back==
```

First, what do Cara and Polar owe each other? Say that Polar told her to pay up to $50,000. While they're walking around the train car, Ben tells her that he'd take $45,000. What does she have to do? [d5] She has to tell Polar. That's the duty of notification. [d1] And she can't buy it for 45, and keep the other $5,000. That's loyalty. An agent is a fiduciary, which means that she's there for Polar, and not for herself. The other three are what you'd expect from anybody that you hire. [d2] She follows reasonable instructions, [d3] she's careful, [d4] and she keeps Polar's money apart from her own. [back] It goes the other way, too. [b1] Polar has to pay her, [b2] and give her back what she spends, if it authorized the expense. [b3] And if she loses money because she was doing her job, Polar has to cover it. Hold on to that last one. [b4] It's going to matter [b5] when Ben comes to collect.

## What name is on the paper? (names)

```screen
# It depends on what Ben knew when he signed
svg h=470
<rect x="0" y="0" width="490" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="595" y="0" width="490" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1190" y="0" width="490" height="290" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<g><text x="44" y="76" font-weight="500">One train car</text><path class="gr" d="M44 228H446" /></g>
<g><text x="639" y="76" font-weight="500">One train car</text><path class="gr" d="M639 228H1041" /></g>
<g><text x="1234" y="76" font-weight="500">One train car</text><path class="gr" d="M1234 228H1636" /></g>
<g data-at="n1"><text x="44" y="204">Cara, for Polar Co.</text></g>
<g data-at="n2"><text x="639" y="204">Cara, for a client</text></g>
<g data-at="n3"><text x="1234" y="204">Cara</text></g>
</g>
<g data-at="n1+0.5"><text x="0" y="380" font-weight="500">Disclosed</text><text x="0" y="430" class="ax">Ben knows who it is</text></g>
<g data-at="n2+0.5"><text x="595" y="380" font-weight="500">Partially disclosed</text><text x="595" y="430" class="ax">Ben knows there is somebody</text></g>
<g data-at="n3+0.5"><text x="1190" y="380" font-weight="500">Undisclosed</text><text x="1190" y="430" class="ax">Ben thinks it is only Cara</text></g>
```

Now, back to Ben. Who he can go after depends on what he knew when he signed, so look at the paper. [n1] Suppose that Cara had signed as the agent for Polar Co. Then Ben knows that there's a principal, and he knows who it is. That's a disclosed principal. [n2] Or she might sign for a client, and not say who. Ben knows that there's somebody, but not the name. That's partially disclosed. [n3] In our story, she only signed her own name. Ben thinks that he's selling to Cara. So Polar is an undisclosed principal.

## Who has to pay? (pay)

```screen
# If Ben can't see Polar, he can count on Cara
table Polar is | Can Ben sue Polar? | Can he sue Cara?
- @p1 Disclosed | Yes | @p1c Generally not
- @p2 Partially disclosed | Yes | @p2c Yes
- @p3 Undisclosed | Yes | @p3c Yes
note @one He can collect from one of them, not from both ;; @cover If it is Cara, Polar has to repay her
```

Cara was allowed to buy the train car, so she had authority. That means Polar is liable in all three cases. Keeping quiet doesn't get it out of anything. The question is whether Cara is liable, too. [p1] If Ben knew that it was Polar, he trusted Polar to pay. [p1c] So Cara generally isn't liable. She was only the messenger. [p2] If all he had was a client with no name, [p2c] he had to trust Cara, so she's liable along with Polar. [p3] And if he thought she was the buyer, [p3c] then of course she's liable. [one] When Ben finds out about Polar, he can choose which of them to hold to it, but he can't collect twice. And if he picks Cara? [cover] Remember what Polar owes her. She was doing her job, so Polar has to pay her back.

## When Cara goes too far (over)

```screen
# Without actual authority, a hidden principal is safe
stack @lim max=70000 What Cara agreed to pay: $70,000
- @ok gray 50000 $50,000 ;; Polar's limit
- @more green 20000 $20,000 ;; Too much
table What Ben knew | Who is liable
- @h Nothing about Polar | Only Cara
- @k Cara claimed to act for Polar | Only Cara, unless Polar led Ben to believe her
```

Now change one fact. [lim] Cara falls in love with that train car, and she agrees to $70,000. [ok] Polar's limit was 50, [more] so she had no actual authority for this deal. In the last video, apparent authority sometimes saved the seller. Could it save Ben? [h] It can't, not if Polar is undisclosed. Apparent authority comes from something that the principal showed him, and he didn't know that there was one. So it's all on Cara. [k] And what if she'd told him that she was buying for Polar? If Polar never did anything to back that up, Polar isn't bound, and Cara is still liable. When you sign for somebody, you're promising that you have the authority to do it. She broke that promise.

## The driver's route (route)

```screen
# A detour is still the job, and a frolic isn't
svg h=640
<g data-at="job" data-fx="fade"><icon name="warehouse" x="70" y="310" size="124" /><icon name="utensils" x="1612" y="316" size="112" /></g>
<g data-at="job"><text x="8" y="486">Polar</text><text x="1672" y="486" text-anchor="end">Restaurant</text></g>
<road y="374" from="170" to="1510" around="330" data-at="job" />
<g data-at="job+0.4" data-fx="left"><icon name="truck" x="330" y="308" size="124" /></g>
<g data-at="det" data-fx="fade"><path d="M520 400V486Q520 506 540 506H710Q730 506 730 486V400" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /></g>
<g data-at="det" data-fx="fade"><icon name="coffee" x="625" y="414" size="64" /></g>
<g data-at="det"><text x="520" y="568" font-weight="500">Detour</text></g><text data-at="det2" x="660" y="568">Polar and Leo are liable</text>
<g data-at="fro" data-fx="fade"><path d="M860 348V118Q860 98 880 98H1230" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /></g>
<g data-at="fro" data-fx="fade"><icon name="tent-tree" x="1310" y="40" size="112" /></g>
<g data-at="fro"><text x="910" y="172" font-weight="500">Frolic</text></g><text data-at="fro2" x="910" y="222">Only Leo is liable</text>
```

That's contracts. Now, what if somebody gets hurt? Leo drives a truck for Polar. [job] Today, he's taking tables to one of its restaurants. [det] On the way, he stops for coffee, and as he's pulling out, he hits a parked car. Does Polar have to pay for that? [pause 1] [det2] It does. An employer is liable for what an employee does wrong within the scope of the job. The Latin name for it is respondeat superior. A quick stop is a detour, and people on the job stop for coffee. [fro] Now say that he turns off, and takes the truck to the lake for the weekend, and has the same accident up there. That's a frolic. He's left the job behind, [fro2] so it's only his problem. Two more things about this. It doesn't help Polar to say that it told him not to stop. And even on a detour, Leo is still liable himself.

## Not an accident (lies)

```screen
# Some things are done on purpose
table What happened | Who else is liable?
- @g A guard holds the wrong shopper | @g2 The store
- @q A clerk hits somebody in a private quarrel | @q2 Nobody
- @s A sales agent lies about the goods | @s2 The seller
text @ic The last one holds ==@ic2 even if the agent is not an employee==
```

What if it's no accident? The test is about the same. Was it part of the job? [g] A store guard stops the wrong person, and won't let them go. [g2] Stopping people is what the store hired the guard to do, so the store is liable. [q] But a clerk who hits somebody in a private quarrel isn't doing the store's business, [q2] even in the middle of the workday. [s] Lies about the goods are different, because that rule comes from authority. If a sales agent was allowed to describe the goods, and lies about them, [s2] the company that's selling them is liable, even if it never knew. [ic] And that's true for an outside agent, too. [ic2] For most other torts, a company isn't liable for an independent contractor, since it doesn't control how the work gets done.

## Two questions (recap)

```screen
# Who is liable besides the obvious one?
recap
- @r1 The seller knew who it was | @r1b Principal only
- @r2 The seller didn't have the name | @r2b Principal and agent
- @r3 The agent had no authority | @r3b Agent only
- @r4 An employee did harm on the job | @r4b Employer and employee
- @r5 The employee was off on a frolic | @r5b Employee only
```

Let's put it on one screen. For a contract, ask what the other side knew. [r1] If they knew who the principal was, [r1b] it's the principal alone. [r2] If they didn't have the name, [r2b] it's both of them. [r3] If the agent had no authority of any kind, [r3b] it's the agent. When somebody gets hurt, ask whose business it was. [r4] On the job, [r4b] it's the employer and the employee. [r5] On a frolic, [r5b] it's the employee alone.

## Your turn (question)

Now one from the book. An agent buys a used forklift for Grizzly Partners. Look at what she tells the seller, word for word, and check whether she stays under her limit. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar knew that there was a client, but not who
[left 48]
table
- @a Her limit | $30,000
- @b The price | $28,000
- @c She signed for | "A client"
- (total) @d Liable | Both
[right]
answers
- @x1 Grizzly Partners only ;; If the name had been disclosed
- @x2 The agent only ;; She stayed within her limit
- @ok Both Grizzly Partners and the agent
- @x3 Neither, because... ;; The contract still counts
```

[a] Her limit was $30,000, [b] and she paid $28,000. So she had actual authority, and Grizzly is bound. [c] Then look at what she told the seller. She said that she was buying for a client, and that the client wanted to stay anonymous. So Polar knew that there was somebody, but not who. That's a partially disclosed principal, [d] and it means that the agent is liable along with Grizzly. [ok] Both of them. [x1] Grizzly alone would be right if she'd given its name. [x2] The agent alone would be right if she'd gone over her limit, and she didn't. [x3] And not knowing the name doesn't get everybody out of the contract. It's the reason that the agent is in it.

## Where to go next (outro)

So before you decide who pays, ask what the other side knew. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about an agent who buys land for a resort, in secret. [next] In the next video, we'll go back to the beginning of a contract. Two letters cross in the mail, and one of them counts sooner than the other. [date] See you there.
