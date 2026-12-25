---
number: 5.5
title: Who pays when the business fails: // LP, LLC, LLP, or corporation
subtitle: Where the law puts up a wall
bear: coins
---

## The last game (hook)

```screen
[left 46]
image closed-bowling 4:3 ;; Two sad bears carrying boxes out of a dark bowling alley at night, with a closed sign hanging on the door
[right]
# The bowling alley closes
table tight
- @a It owes | $300,000
- @b Everything sells for | $180,000
- (total) @c Still unpaid | $120,000
text @w Who has to ==@pay pay the rest==?
```

Nina and Omar opened a bowling alley, and they each put in $50,000. Nina ran it, and Omar mostly bowled. Now it's closing. [a] It owes $300,000. [b] They sell the lanes, the pins, and all the shoes, and they get $180,000. [c] So there's $120,000 left to pay. [w] Can the creditors [pay] take Nina's house for it? What about Omar's? [title] Nothing you've heard so far can tell you. It depends on what kind of business it was, so in this video, we'll let it fail four times.

## With no papers (general)

```screen
# If they filed nothing, nothing protects them
svg h=392
<g data-at="debt"><icon name="receipt-text" x="80" y="70" size="130" /><text x="0" y="262" font-weight="500">$120,000</text><text class="ax" x="0" y="308">Still unpaid</text></g>
<path data-at="debt" d="M200 135H270M320 60H270V310H320" fill="none" stroke="var(--line)" stroke-width="4" />
<road y="60" from="350" to="1080" data-at="n" />
<g data-at="n"><icon name="user" x="1180" y="5" size="110" /><text x="1290" y="52" font-weight="500">Nina</text><text class="ax" x="1290" y="98">Owes all of it</text></g>
<road y="310" from="350" to="1080" data-at="o" />
<g data-at="o"><icon name="user" x="1180" y="255" size="110" /><text x="1290" y="302" font-weight="500">Omar</text><text class="ax" x="1290" y="348">Owes all of it</text></g>
text @j Each one owes ==@all all of it==, not half
--- @file
# To get a wall, you have to file something
table The business | What they file with the state
- @f1 Limited partnership, or LP | A certificate of limited partnership
- @f2 Limited liability partnership, or LLP | A registration
- @f3 Limited liability company, or LLC | Articles of organization
- @f4 Corporation | Articles of incorporation
```

The first time, they just opened the doors. [debt] They never filed any papers, so it's a general partnership, and you know how that goes. [n] The creditors can go after Nina, [o] and they can go after Omar. [j] And it isn't $60,000 each. [all] Each of them owes all of it, until it's paid. The four other choices all put up some kind of wall, between the business and the owner's own money. [file] But you don't get a wall by accident. You have to file something with the state. [f1] For an LP, it's a certificate of limited partnership. [f2] An LLP has to register. [f3] An LLC files articles of organization, [f4] and a corporation files articles of incorporation. Now let's see who's behind the wall in each one.

## One wall (lp)

```screen
# An LP has a wall for only one of them
svg h=392
<g data-at="debt"><icon name="receipt-text" x="80" y="70" size="130" /><text x="0" y="262" font-weight="500">$120,000</text><text class="ax" x="0" y="308">Still unpaid</text></g>
<path data-at="debt" d="M200 135H270M320 60H270V310H320" fill="none" stroke="var(--line)" stroke-width="4" />
<road y="60" from="350" to="1080" data-at="n" />
<g data-at="n"><icon name="user" x="1180" y="5" size="110" /><text x="1290" y="52" font-weight="500">Nina, general partner</text><text class="ax" x="1290" y="98">Owes all of it</text></g>
<road y="310" from="350" to="690" data-at="o" />
<g data-at="o"><icon name="brick-wall" x="800" y="250" size="120" class="green" /></g>
<g data-at="o"><icon name="user" x="1180" y="255" size="110" class="gray" /><text x="1290" y="302" font-weight="500">Omar, limited partner</text><text class="ax" x="1290" y="348">Loses his $50,000</text></g>
text @r The trade: Omar is protected, but he **doesn't run it**
```

The second time, it's a limited partnership. [debt] It's still $120,000. But an LP has two kinds of partners. [n] It needs at least one general partner, who runs the business. That's Nina, and she's got no wall. She owes all of it. [o] And it needs at least one limited partner, who only invests. That's Omar. The most he can lose is what he put in, so his $50,000 is gone, but nobody can touch his house. [r] And there's a trade in that. He gets the wall because he stays out of running the place.

## Can Omar lose his wall? (control)

```screen
# What if Omar starts to act like the boss?
table What Omar does | Is he taking part in control?
- @a1 Votes to sell the whole business | @a2! No
- @b1 Repairs the lanes, as a paid contractor | @b2! No
- @c1 Orders the supplies, and hires the staff | @c2! Yes
note @u He can owe a supplier who took him for a general partner ;; Under the older uniform act, called RULPA. Newer laws drop this rule
```

So what if he doesn't stay out of it? The exam still asks about an older rule here. If a limited partner takes part in control of the business, he can lose his wall. So which of these is control? [a1] Omar votes to sell the whole business. [pause 1] [a2] That isn't control. An owner can vote on the big things. [b1] He fixes the lanes, and they pay him for it. [pause 1] [b2] That's fine, too. He can work there. [c1] He orders the supplies, and hires the staff. [pause 1] [c2] Now he's running it. [u] And if a supplier dealt with him, and had good reason to think that he was a general partner, then he can owe that supplier. This is from the older uniform act. Newer laws have dropped it, so read the question to see which law it gives you.

## Two walls (both)

```screen
# An LLC or a corporation protects both of them
svg h=392
<g data-at="debt"><icon name="receipt-text" x="80" y="70" size="130" /><text x="0" y="262" font-weight="500">$120,000</text><text class="ax" x="0" y="308">Still unpaid</text></g>
<path data-at="debt" d="M200 135H270M320 60H270V310H320" fill="none" stroke="var(--line)" stroke-width="4" />
<road y="60" from="350" to="690" data-at="n" />
<g data-at="n"><icon name="brick-wall" x="800" y="0" size="120" class="green" /></g>
<g data-at="n"><icon name="user" x="1180" y="5" size="110" class="gray" /><text x="1290" y="52" font-weight="500">Nina</text><text class="ax" x="1290" y="98">Loses her $50,000</text></g>
<road y="310" from="350" to="690" data-at="o" />
<g data-at="o"><icon name="brick-wall" x="800" y="250" size="120" class="green" /></g>
<g data-at="o"><icon name="user" x="1180" y="255" size="110" class="gray" /><text x="1290" y="302" font-weight="500">Omar</text><text class="ax" x="1290" y="348">Loses his $50,000</text></g>
text @run And here, ==@runs Nina can run it== and keep her wall
```

The third time, it's an LLC. [debt] The same $120,000 is still unpaid. [n] But now Nina has a wall, [o] and so does Omar. The owners of an LLC are called members, and they don't owe its debts. Each of them loses the $50,000 that they put in, and that's all. The creditors lose the rest. If it had been a corporation, you'd get the same answer, because shareholders only risk what they invested. [run] So what's better than an LP? Look at Nina. [runs] She can run the whole place, and she's still behind the wall.

## Signing too early (promoter)

```screen
# Nina signed the lease before there was a corporation
timeline 4.5..9.5 pad=30
- @p1 5 May ;; Nina signs the lease
- @p2 6 June ;; The articles are filed
- @p3 7 July ;; The board adopts the lease
- @s1 span green 5..9.5 Nina owes the rent
- @s2 span gray row=2 7..9.5 The corporation owes it, too
text @nov Only the landlord can let her go, by agreeing to a **novation**
```

There's one way to end up in front of the wall, even with a corporation. You can sign too early. [p1] Say that in May, Nina signs a lease for the corporation that they're planning. It doesn't exist yet. Somebody who does that is called a promoter, [s1] and she's personally liable on that lease. [p2] In June, they file the articles, and now there's a corporation. Does that let her off? No. It doesn't even make the corporation liable. [p3] That happens in July, when the board adopts the lease. [s2] So now the landlord has two people to go after, and Nina's still one of them. [nov] She's only free if the landlord agrees to let the corporation take her place, and that's called a novation.

## A wall with a gap (llp)

```screen
# An LLP does not protect you from your own mistakes
table What the CPA firm can't pay | Nina | Omar
- @a0 The rent on its office | @a1 Protected | @a2 Protected
- @b0 Omar's careless audit | @b1 Protected | @b2 Owes it
- @c0 His assistant's bad audit, which he approved carelessly | @c1 Protected | @c2 Owes it
text @firm The **firm's own assets** are always exposed
```

And the fourth time, it's an LLP. You'll mostly see these at law firms and accounting firms, so let's say that Nina and Omar are CPAs. An LLP is a general partnership that has registered, and both of them get a wall. [a0] If the firm can't pay its rent, [a1] neither of them owes it, [a2] at least in most states. [b0] But say that Omar does a careless audit, and a client sues. [b1] Nina had nothing to do with it, so her wall holds. [b2] His doesn't, because nobody gets a wall against their own mistakes. [c0] And what if his assistant did the bad work, and Omar signed off without really looking? [c2] Being careless about the people you supervise is your own mistake, too, [c1] and Nina's still safe. [firm] The firm itself always has to pay what it can, no matter who made the mistake.

## Four times (recap)

```screen
# The same $120,000, four times
svg h=540
<g data-at="c1"><text x="200" y="32" text-anchor="middle" font-weight="500">General partnership</text><bar x="50" y="62" width="300" height="52" class="dark" /></g>
<path data-at="c1+0.5" d="M108 142L115 150L122 142M108 166L115 174L122 166M108 190L115 198L122 190M108 214L115 222L122 214M108 238L115 246L122 238M108 262L115 270L122 262M108 286L115 294L122 286M108 310L115 318L122 310" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="c1"><icon name="user" x="115" y="336" size="88" /><text x="115" y="470" text-anchor="middle">Nina</text></g>
<path data-at="c1+0.5" d="M278 142L285 150L292 142M278 166L285 174L292 166M278 190L285 198L292 190M278 214L285 222L292 214M278 238L285 246L292 238M278 262L285 270L292 262M278 286L285 294L292 286M278 310L285 318L292 310" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="c1"><icon name="user" x="285" y="336" size="88" /><text x="285" y="470" text-anchor="middle">Omar</text></g>
<g data-at="c1+0.8"><text class="ax" x="200" y="526" text-anchor="middle">Both owe it all</text></g>
<g data-at="c2"><text x="627" y="32" text-anchor="middle" font-weight="500">LP</text><bar x="477" y="62" width="300" height="52" class="dark" /></g>
<path data-at="c2+0.5" d="M535 142L542 150L549 142M535 166L542 174L549 166M535 190L542 198L549 190M535 214L542 222L549 214M535 238L542 246L549 238M535 262L542 270L549 262M535 286L542 294L549 286M535 310L542 318L549 310" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="c2"><icon name="user" x="542" y="336" size="88" /><text x="542" y="470" text-anchor="middle">Nina</text></g>
<g data-at="c2+0.5"><path d="M705 142L712 150L719 142M705 166L712 174L719 166" fill="none" stroke="var(--quiet)" stroke-width="3" /><icon name="brick-wall" x="712" y="190" size="96" class="green" /></g>
<g data-at="c2"><icon name="user" x="712" y="336" size="88" class="gray" /><text x="712" y="470" text-anchor="middle">Omar</text></g>
<g data-at="c2+0.8"><text class="ax" x="627" y="526" text-anchor="middle">Only Nina owes it</text></g>
<g data-at="c3"><text x="1053" y="32" text-anchor="middle" font-weight="500">LLP</text><bar x="903" y="62" width="300" height="52" class="dark" /></g>
<g data-at="c3+0.5"><path d="M961 142L968 150L975 142M961 166L968 174L975 166" fill="none" stroke="var(--quiet)" stroke-width="3" /><icon name="brick-wall" x="968" y="190" size="96" class="green" /></g>
<g data-at="c3"><icon name="user" x="968" y="336" size="88" class="gray" /><text x="968" y="470" text-anchor="middle">Nina</text></g>
<g data-at="c3+0.5"><path d="M1131 142L1138 150L1145 142M1131 166L1138 174L1145 166" fill="none" stroke="var(--quiet)" stroke-width="3" /><icon name="brick-wall" x="1138" y="190" size="96" class="green" /></g>
<g data-at="c3"><icon name="user" x="1138" y="336" size="88" class="gray" /><text x="1138" y="470" text-anchor="middle">Omar</text></g>
<g data-at="c3+0.8"><text class="ax" x="1053" y="526" text-anchor="middle">Unless it was their fault</text></g>
<g data-at="c4"><text x="1480" y="32" text-anchor="middle" font-weight="500">LLC, corporation</text><bar x="1330" y="62" width="300" height="52" class="dark" /></g>
<g data-at="c4+0.5"><path d="M1388 142L1395 150L1402 142M1388 166L1395 174L1402 166" fill="none" stroke="var(--quiet)" stroke-width="3" /><icon name="brick-wall" x="1395" y="190" size="96" class="green" /></g>
<g data-at="c4"><icon name="user" x="1395" y="336" size="88" class="gray" /><text x="1395" y="470" text-anchor="middle">Nina</text></g>
<g data-at="c4+0.5"><path d="M1558 142L1565 150L1572 142M1558 166L1565 174L1572 166" fill="none" stroke="var(--quiet)" stroke-width="3" /><icon name="brick-wall" x="1565" y="190" size="96" class="green" /></g>
<g data-at="c4"><icon name="user" x="1565" y="336" size="88" class="gray" /><text x="1565" y="470" text-anchor="middle">Omar</text></g>
<g data-at="c4+0.8"><text class="ax" x="1480" y="526" text-anchor="middle">Neither one owes it</text></g>
```

So let's look at all of them together. It's always the same $120,000. [c1] In a general partnership, there's no wall, so either of them can owe all of it. [c2] In an LP, there's one wall, and it's Omar's. The general partner doesn't have one. [c3] In an LLP, they both do, but not for their own mistakes. [c4] And in an LLC or a corporation, they both do, and either one of them can run it. If a question gives you a business that failed, picture this, and then ask one more thing. Did this owner do something, or sign something, that put them on the wrong side?

## Your turn (question)

Here's one from the book. It's a limited partnership, under that older law, and Lee's a limited partner. Lee does four different things, and one of them could cost Lee that protection. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one is running the business?
[left 42]
table Lee | Control?
- @a1 Gives advice | No
- @a2 Votes | No
- @a3 Works there | No
- (hl@ok) @a4 Runs it, and signs | Yes
[right]
answers
- @x1 Advising the general partner... ;; The general partner still decides
- @x2 Voting with the other partners... ;; An owner's vote is not control
- @x3 Working for the LP... ;; A limited partner can work there
- @ok Running daily operations... ;; Suppliers can take Lee for the boss
```

[a1] If Lee gives advice about marketing, [x1] the general partner can still say no, so that's safe. [a2] Voting to remove the general partner is a big decision, [x2] and a limited partner is allowed to vote on those. [a3] Working in the warehouse is just a job. [x3] It's on the safe list, too. [a4] But running the business every day, and signing its contracts, is control. [ok] And a supplier who sees Lee's name on the contract could easily think that Lee's a general partner. So Lee may have to pay that supplier.

## Where to go next (outro)

So when a business fails, find the wall, and then see which side of it each owner is on. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on who's liable in each kind of business. [next] In the next video, a director cheats his own corporation, and you'll see who can sue him, who gets the money, and when a court takes the wall down. [date] See you there.
