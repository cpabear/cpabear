---
number: 12.7
title: How an LLC is taxed
subtitle: Look for a form, and then count the members
bear: flag
links: Limited Liability Company: the chapter, its practice questions, and a simulation
---

## Four bakeries, four returns (hook)

```screen
[left 44]
image four-bakeries 4:3 ;; Four small bakeries side by side on one street, all with the same striped awning, and a bear in front holding four different envelopes
[right]
# Which bakery filed the wrong return?
table Four LLCs | Reported on
- @a The first | Schedule C
- @b The second | Form 1065
- @c The third | Form 1120
- @d The fourth | Form 1120-S
```

Here's a street with four bakeries. Each one is an LLC, in the same state, under the same law. [a] The first one's income is on Schedule C. [b] The second one files a partnership return. [c] The third one files a corporation's return, [d] and the fourth files as an S corporation. So which one got it wrong? [title] Maybe none of them. If you look for the tax return for an LLC, you won't find one, because there isn't one. In this video, you'll learn how to tell which return an LLC files, and why that's the first thing to work out in any question about one.

## What it is when it says nothing (default)

```screen
# With no election, just count the members
tree
- @top A domestic LLC ;; It never asked for anything else
  - @one One member ;; A disregarded entity
    - @one2 On the owner's return ;; Schedule C, for a person
  - @two Two or more ;; A partnership
    - @two2 Form 1065 ;; With a K-1 for each member
```

An LLC comes from state law. The state gives its owners, who are called members, protection from the business's debts. But the federal income tax never made a set of rules for LLCs. It borrows the rules it already has. [top] So what happens if an LLC does nothing at all? Then you count the members. [one] With one member, it's disregarded, and the income tax acts as if it isn't there. [one2] Everything goes on the owner's return. If the owner's a person with a business, that's Schedule C. If the owner's a corporation, it goes right on the corporation's own return, like a division. [two] With two or more members, it's a partnership. [two2] It files Form 1065, and everything that you know about partnerships works the same way. And disregarded doesn't mean it's gone. The state still protects the owner, and for payroll taxes, the LLC's still an employer.

## When somebody joins (join)

```screen
# The return changes on the day Arlo joins
timeline 0..12 pad=60
- @alone span green 0..6 On Juno's Schedule C
- @both span gray 6..12 On Form 1065
- @jul 6 July 1, 2026 ;; Arlo becomes a member
buckets
- @in Arlo puts $30,000 into the LLC ;; @in2 Nobody has a gain
- @buy Arlo pays Juno $30,000 ;; @buy2 Juno sold part of every asset
```

Say that Juno opens Honey Bakery LLC, all alone. [alone] It's on Juno's Schedule C. Then a friend wants in. [jul] On July 1, Arlo becomes a member. Now there are two of them, [both] so from that day on, it's a partnership. Nobody files a form to make that happen. It just changes. The first six months stay on Schedule C, and the rest goes on a Form 1065. Does anybody owe tax on the change? It depends on where Arlo's money went. [in] If Arlo puts it into the LLC, [in2] it's a contribution to a partnership, and nobody has a gain. [buy] But if Arlo pays Juno for a share of the business, [buy2] then Juno has sold that share of every asset in the bakery, and that's taxable.

## Asking for something else (elect)

```screen
# An LLC can ask to be a corporation
table It files | It's taxed as | Its return
- @c Form 8832 | @c1 A C corporation | @c2 Form 1120
- @s Form 2553 | @s1 An S corporation | @s2 Form 1120-S
text @only ==@only+0.5 One form is enough==. Form 2553 makes it a corporation, too.
--- @stay
# Once it chooses, it has to live with it
timeline 2026..2033 pad=100
- @e1 2027 January 1, 2027 ;; Its election starts
- @e2 span gray 2027..2032 60 months
- @e3 2032 January 1, 2032 ;; It can choose again
table After an election | What happens
- @f1 A member joins, or leaves | It is still a corporation
- @f2 It goes back to a partnership | A taxable liquidation
```

But an LLC doesn't have to take what it gets. It can ask to be taxed as a corporation. [c] If it files Form 8832, [c1] it can be a C corporation, [c2] and it files Form 1120. [s] If it files Form 2553, [s1] it can be an S corporation, [s2] and that's Form 1120-S. For that one, it has to qualify, with the right kinds of owners, and only one class of stock. [only] And it doesn't have to file both. The S election counts as choosing to be a corporation. [stay] There are two catches. [e1] When an LLC changes what it is by election, [e2] it generally can't change again [e3] for 60 months. [f1] And now the number of members doesn't matter. If a corporate LLC goes down to one member, it's still a corporation. [f2] And getting out is expensive. If it goes back to being a partnership, the tax law treats that as if the corporation had liquidated, and that's taxable.

## Why you find this out first (drives)

```screen
# The same bakery, with different answers
table Taxed as | An owner who works gets | Profit is taxed
- @t1 Disregarded | The profit | Once
- @t2 A partnership | A guaranteed payment | Once
- @t3 A C corporation | A salary, on a W-2 | Twice
- @t4 An S corporation | A salary, on a W-2 | Once
--- @base
# The bank loan counts in only one of these
columns h=430 $ stacked max=80000 lines=2
- (legend) gray Cash each member put in
- (legend) green Share of the bank loan
- @p As a // partnership | 30,000 | 40,000
- @q As an // S corporation | 30,000
```

Why does this matter so much? Because almost every other answer depends on it. Take the pay for an owner who works in the bakery. [t1] If it's disregarded, there's no such thing as pay. The profit's all the owner's, and it's all self-employment income. [t2] In a partnership, it's a guaranteed payment. [t3] [t4] In either kind of corporation, it's a salary, on a W-2. And only the C corporation's profit gets taxed twice, once to the company, and once more as dividends. [base] Or take basis. Juno and Arlo have each put in $30,000, and the bakery borrows $80,000 from a bank. Nobody guarantees it. [p] If it's a partnership, each of them gets half of that loan, so they each have a basis of $70,000. [q] If it's an S corporation, the bank loan doesn't count, and they each have $30,000. It's the same bakery, and the same loan.

## Sort these four (try)

```screen
# Which return shows the income?
[left 66]
table tight The LLC | Election
- @a Panda Inc. is the only member | None
- @b Two friends own it | None
- @c It had three members, and now one | Form 8832
- @d It had two members, and now one | None
[right]
countdown Name all four
```

Let's sort a few. All four are domestic LLCs. [a] In the first one, the only member is Panda Inc., a C corporation, and there's no election. [b] The second one belongs to two friends, and there's no election there, either. [c] The third one had three members when it filed Form 8832 to be taxed as a corporation. Last year, two of them sold out to the third. [d] And the last one had two members, and then one left. It's just one person now, and it never filed anything. Where does each one's income go? [stop] Stop the video here, and work it out. [pause 8]

## Where each one goes (worked)

```screen
# Look for an election before you count
table The LLC | Election | Income goes on
- @a Panda Inc. is the only member | None | @a1 Panda's Form 1120
- @b Two friends own it | None | @b1 Form 1065
- @c It had three members, and now one | Form 8832 | @c1 ==Its own Form 1120==
- @d It had two members, and now one | None | @d1 The owner's Schedule C
```

[a] The first one has one member, so it's disregarded. Its income goes on [a1] Panda's own Form 1120. It's not Schedule C, because Panda isn't a person. [b] Two members and no election is a partnership, [b1] so that's Form 1065. [c] The third one's the trap. It has one member, so it looks disregarded. But it made an election, and an election doesn't care how many members there are. [c1] It files its own Form 1120. [d] And the last one never elected, so when one member left, it changed by itself. [d1] It's on the owner's Schedule C now.

## The whole thing on one screen (recap)

```screen
# From an LLC to a tax return
tree
- @r A domestic LLC
  - @n No election ;; Count the members
    - @n1 One ;; The owner's return
    - @n2 Two or more ;; Form 1065
  - @y It filed an election ;; Read the form
    - @y1 Form 8832 ;; Form 1120
    - @y2 Form 2553 ;; Form 1120-S
```

So here's how to get from an LLC to a tax return. [r] Don't start with the letters LLC, because they don't tell you anything about tax. Ask first, did it make an election? [n] If it didn't, count the members. [n1] One member means the owner's return, [n2] and two or more means Form 1065. [y] If it did, look at which form it filed. [y1] Form 8832 can make it a C corporation, with Form 1120. [y2] And Form 2553 makes it an S corporation, with Form 1120-S. Then use the rules for whatever it turned out to be.

## Your turn (question)

Now you try one from the book. Grizzly Design is an LLC with one member. The question tells you about two forms, one that it never filed, and one that it did. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It has one member, but it made an election
[left 52]
table Grizzly Design LLC |
- @a Members | One
- @b Form 8832 | Never filed
- @c Form 2553 | ==@c+0.5 Filed on time==
- @d So it's taxed as | An S corporation
[right]
answers
- @x1 Schedule C of the member's Form 1040 ;; Only with no election
- @x2 Form 1065 ;; Needs two or more members
- @x3 Form 1120 ;; Needs Form 8832
- @ok Form 1120-S
```

[a] There's one member, so if it had done nothing, it would be disregarded. [b] It never filed Form 8832. That's there to make you think it isn't a corporation. [c] But it did file Form 2553, on time, and it meets the requirements. That one form is enough. [d] So it's an S corporation, [ok] and it files Form 1120-S. [x1] Schedule C would be right with no election. [x2] Form 1065 takes two or more members. [x3] And Form 1120 is for an LLC that chose to be a C corporation.

## Where to go next (outro)

So none of those four bakeries had to be wrong. They just made different choices. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on how an LLC is classified. [next] In the next video, we'll start on S corporations. A climbing gym wants to become one, and a shareholder with just 1% could stop it. [date] See you there.
