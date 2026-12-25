---
number: 1.4
title: State boards: the license, // the permit, and discipline
subtitle: Who gives you a license, and who can take it back
bear: lantern
question: MCQ-REG-00038
---

## Three letters (hook)

```screen
# Whose letter should scare Dana the most?
cards
- @b :landmark: The state board
- @a :users: The AICPA
- @i :file-text: The IRS
note @c What Dana did ;; A client gave her $12,000 for his taxes, and she kept it
```

Dana's a CPA. [c] A client gave her $12,000 to send to the IRS for his taxes, and she kept it. He found out when the IRS sent him a bill. And now there are three letters on her desk. [b] One's from the state board of accountancy. [a] One's from the AICPA, the professional group that she belongs to. [i] And one's from the IRS. All three can punish her, and all three are going to. But only one of them can take away her license. [title] In this video, you'll find out who gives a CPA the license, who can take it back, and what everybody else can do.

## Who does what (who)

```screen
# Only one of them gave her the license
buckets
- @b :landmark: ==@only State board== ;; A state agency
  - @b1 The license
  - @b2 A firm's permit
- @a :users: AICPA ;; A group you join
  - @a1 Membership
- @f :file-text: IRS and SEC ;; Federal agencies
  - @f1 Practice before them
note @n NASBA is the boards' own association ;; @n1 It licenses nobody
```

Let's put each power where it belongs. [b] The state board is part of the state government. The law says that you can't call yourself a CPA without a license, and the board is who gives you one. So [b1] it's the one that can take it back. [b2] It gives firms their permits, too. [a] The AICPA isn't a government at all. It's a group that you choose to join, and it has a code of conduct for its members. [a1] The worst that it can do is to throw you out. [f] The IRS can keep her from representing clients there. [f1] That's called disbarment, but it's only for work with the IRS. The SEC can do the same thing for work with the SEC. [n] And there's one more name that shows up in wrong answers. {NASBA|nas-ba} is the association of all the state boards. It helps them, and it writes a model law with the AICPA. [n1] But it doesn't give anybody a license, and it can't take one. [only] So the letter that should scare Dana is the first one.

## One mistake, three punishments (separate)

```screen
# Each one decides for itself
table | After that, she can't | Still a CPA?
- @a The AICPA expels her | @a1 Say she is a member | @a2! Yes
- @i The IRS disbars her | @i1 Represent clients there | @i2! Yes
- (hl@b3) @b The board revokes her license | @b1 Use the title | @b2! No
note @r They do hear about each other ;; What the IRS did gives the board a reason to act
```

So what happens to her when each one decides? [a] Say that the AICPA goes first, and expels her. [a1] She isn't a member anymore. But is she still a CPA? [a2] Yes. Her license didn't change at all. [i] Next, the IRS disbars her. [i1] She can't represent anybody there. Is she still a CPA? [i2] Yes. [b] And then the board revokes her license. [b1] Now she can't use the title, [b2] so no, she's not a CPA. [b3] That's the only one of the three that does it. [r] But don't think that they ignore each other. If another agency has punished her, that's a reason for the board to look at her, too. It just isn't automatic.

## How a board decides (process)

```screen
# The board has to offer her a hearing first
svg h=250
<trail y="124" stops="c 170, i 505, n 840, h 1175, d 1510" />
<g data-at="c"><icon name="mail" x="170" y="40" size="46" /><text class="sm" x="170" y="188" text-anchor="middle" font-weight="500">Complaint</text></g>
<g data-at="i"><icon name="search" x="505" y="40" size="46" /><text class="sm" x="505" y="188" text-anchor="middle" font-weight="500">Investigation</text></g>
<g data-at="n"><icon name="bell" x="840" y="40" size="46" /><text class="sm" x="840" y="188" text-anchor="middle" font-weight="500">Notice</text></g>
<g data-at="h"><icon name="scale" x="1175" y="40" size="46" /><text class="sm" x="1175" y="188" text-anchor="middle" font-weight="500">Hearing</text></g>
<g data-at="d"><icon name="gavel" x="1510" y="40" size="46" /><text class="sm" x="1510" y="188" text-anchor="middle" font-weight="500">Decision</text></g>
list plain
- @p1 A reprimand, a fine, or probation
- @p2 The license suspended for a while
- @p3 ==@p4 The license revoked==
note @ct She can ask a court to review it
```

How does the board get there? It's a government, so it can't just take a license because it's angry. [c] It starts with a complaint, and here, that's the client. [i] The board investigates. [n] If it finds something, it tells Dana what she's accused of. [h] She has a right to a hearing, where she can bring a lawyer and tell her side. [d] And then the board decides. [p1] It might reprimand her, or fine her, or put her on probation. [p2] It might suspend her license. [p3] Or it might revoke it. [p4] For stealing from a client, that's where it's probably going. [ct] If she thinks that the board got it wrong, she can ask a court to look at it. And she doesn't have to be convicted of anything first. Dishonesty is enough, and so is gross negligence, or breaking the board's own rules.

## Dana drives across the river (mobility)

```screen
# She can work next door on the license she has
table A client in the next state | Does she need a new license?
- @v She does the work, and goes home | @v1! No
- @m She moves her main office there | @m1! Yes, but no new exam
note @both And if she cheats that client? ;; She answers to both boards
```

Go back a year, before any of this. Dana gets a client across the river, in the next state. Does she need a license there? [v] Not to do the work and go home. [v1] As long as her own license is in good standing, most states let her use it. She doesn't have to tell anybody, or pay a fee. That's called mobility. [m] But if she moves her main office across the river, [m1] she needs a license from the board there. She doesn't have to take the exam again. The new board can give her one based on the license that she has. [both] And mobility has a price. If she cheats the client across the river, that state's board can come after her, and so can her own. But only her own can revoke the license that it gave her.

## Five owners (permit)

```screen
# Can this firm have a permit?
stack max=100 Who owns it, and who votes
- @o1 green 60 60% ;; Three CPAs who work there
- @o2 gray 20 20% ;; Lee works there
- @o3 (hatch) 20 20% ;; Pat only invests
- (mark) @line 50 Half
table tight The rule | This firm
- @maj CPAs have more than half | @maj1! Yes, 60%
- (hl@fix) @lee Any other owner works in the firm | @lee1! Lee does, and Pat does not
```

A license is for a person. A firm needs its own piece of paper, called a permit, if it does audits, or if it calls itself a CPA firm. So try this one. Five people want to own a CPA firm, with 20% each. [o1] Three of them are CPAs who work there. [o2] Lee isn't a CPA, but he's a tax specialist, and he's there every day. [o3] And Pat put in some money, and comes to the holiday party. Can this firm have its permit? [pause 3] [maj] Start with the CPAs. They need more than [line] half of the ownership, and more than half of the votes. [maj1] They have 60%, so that's fine. [lee] Then look at everybody else. Somebody who isn't a CPA can be an owner, if they really work in the firm. [lee1] Lee does. Pat doesn't, and that isn't allowed, even at 20%. [fix] So the answer's no, until Pat sells her share.

## A firm gets checked, too (peer)

```screen
# Every three years, another firm looks at the work
table The most serious work that the firm does | Its peer review
- @a Audits | @a1 A system review
- @r Reviews or compilations | @r1 An engagement review
- @t Only tax and consulting | @t1 None
```

And the permit isn't forever. If a firm does audits, or reviews, or compilations, another firm has to come and look at its work every three years. That's peer review, and most boards want to see it before they renew the permit. [a] If the firm does audits, [a1] it gets the bigger one, a system review, which looks at how the whole firm keeps its quality up. [r] If the most it does is reviews and compilations, [r1] it gets an engagement review, which only looks at some finished jobs. [t] And if it only does tax and consulting, [t1] there's no peer review at all.

## Before you answer (recap)

```screen
# Who gave it is who can take it
recap
- @r1 The state board | @r1b Gives the license, and takes it
- @r2 The AICPA | @r2b At most, expels a member
- @r3 The IRS and the SEC | @r3b Can bar her from practice there
- @r4 Work in another state | @r4b Two boards can discipline her
- @r5 A firm's permit | @r5b CPAs own most, the rest work there
```

Here it is on one screen. [r1] The state board gives a license, [r1b] so it's the only one that can take it. [r2] The AICPA [r2b] can throw out a member, at most. [r3] The IRS and the SEC [r3b] can keep her from practicing before them. [r4] If she works in another state, [r4b] she answers to two boards. [r5] And for a firm's permit, [r5b] CPAs own more than half, and the other owners have to work there.

## One from the book (question)

Here's one from the book. Another CPA is in trouble, and this time, only one organization has decided anything so far. Ask yourself who gave this CPA the license. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The AICPA didn't give Jamie a license
[left 46]
table | From | Now
- @m Membership | @m1 The AICPA | @m2 Gone
- (hl@ok) @l License | @l1 State X | @l2 Still good
[right]
answers
- @ok It stays valid unless... ;; Who gave it can take it
- @x1 The expulsion revokes... ;; That is a different group
- @x2 It is suspended until... ;; So is this
- @x3 It must be surrendered... ;; NASBA licenses nobody
```

Jamie had two things. [m] One's a membership, [m1] and that came from the AICPA. [m2] So when the AICPA expelled Jamie, that's gone. [l] The other one's a license, [l1] and that came from State X. [l2] Has State X done anything yet? No. [ok] So the license is still good, unless the State X board suspends or revokes it. And it might, once it hears about this. [x1] If you picked the one where the expulsion revokes the license, you gave the AICPA a power that only the state has. [x2] It can't suspend one, either. [x3] And nobody hands a license in to {NASBA|nas-ba}. It's an association of the boards, and it doesn't license anybody.

## Where to go next (outro)

So whenever somebody's in trouble, ask who gave them what. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on who can discipline a CPA. [next] In the next video, the IRS picks a company's return, and we'll follow it from the first letter all the way to court. [date] See you there.
