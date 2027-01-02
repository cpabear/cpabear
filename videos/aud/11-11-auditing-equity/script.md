---
number: 11.11
title: Auditing equity
subtitle: Minutes, the transfer agent, treasury stock, and dividends
bear: bicycle
voice: Boyd
spoken: shine
links: Auditing Debt and Equity: the chapter, practice questions, and simulations
---

## Few entries, and each one is big (hook)

```screen
# Equity is what __@a0b* belongs to the owners__
[left 42]
image shareholders 1:1 w=520
[right]
list plain
- @a1 A company may __@a1b sell some shares__
- @a2 It may __@a2b buy some back__
- @a3 It may __@a3b pay a dividend__
--- @b0
# Few entries, so an auditor can __@b0b* test them all__
cards h=210
- @b1 ![board] Was it approved? ;; __@b1b* Authorization__
- @b2 ![shares] How many shares // are there? ;; __@b2b* Existence__
- @b3 ![ledger] Does something // belong elsewhere? ;; __@b3b* Classification__
```

Equity is the part of a company that [a0b] belongs to its owners. And in most years, not much happens to it. [a1] The company may [a1b] sell some shares, [a2] [a2b] buy some back, [a3] or [a3b] pay a dividend. There may be only five entries in a whole year, but each one is big. [b0] So auditors usually don't take a sample here. They [b0b] test them all. And they ask three things. [b1] Did somebody with the power to do it say yes? That's [b1b] authorization. [b2] How many shares are really out there? That's [b2b] existence. [b3] And is something sitting in equity that belongs somewhere else? That's [b3b] classification. [title] In this video, we'll follow [approve] one sale of shares back to the people who approved it, [count] and ask an outsider to count the shares. Then [buyback] the company buys some back, [earnings] its retained earnings don't add up, [dividend] and we'll see who gets a dividend, and when it becomes a debt.

## Did the board say yes? (approve)

```screen
# Panda Creamery Inc. __@c0 makes ice cream__
[left 38]
image ice-cream 1:1 w=480
[right]
list plain
- @c1 We are __@c1b its auditors__
- @c2 In April, it __@c2b* sells 100,000 new shares__ // for $15 each
--- @d0
# Two papers say __@d0b if it was allowed to__
buckets h=200
- @d1 ![board] The board's minutes
  - @d2 Notes of __@d2b* what the board decided__
  - @d3 On March 22, it __@d3b approved the sale__
- @e1 ![old-contract] The articles of incorporation
  - @e2 The paper that __@e2b* created the company__
  - @e3 It may issue __@e3b 500,000 shares__ at most
--- @f0
# It stayed __@f0b* under its limit__
stack max=500000 The 500,000 shares that it may issue
- @f1 gray 300000 300,000 ;; Issued before
- @f2 green 100000 100,000 ;; __@f2b New in April__
- @f3 (hatch) 100000 100,000 ;; __@f3b Not issued__
text @f4 To go higher, __@f4b the shareholders have to vote__
--- @g0
# Then follow __@g0b the money__
eq @g1 100,000 shares | @g2 × $15 | @g3 = ((@g3+0.3 $1,500,000))
journal April 1, Year 1
- @g4 Dr __@g4b Cash__ | 1,500,000
- @g5 Cr __@g5b Common stock__, $1 par | 100,000
- @g6 Cr __@g6b Additional paid-in capital__ | 1,400,000
text @g7 Is the $1,500,000 __@g7b* on the bank statement__?
```

Panda Creamery [c0] makes ice cream, [c1] and we're [c1b] its auditors. [c2] On April 1, it [c2b] sells 100,000 new shares for $15 each. [d0] Was it [d0b] allowed to? Two papers can tell us. [d1] The first is the board's minutes. [d2] Those are the notes of [d2b] what the board of directors decided in a meeting. [d3] On March 22, it [d3b] approved this sale. The minutes are also where we look for buybacks, dividends, and stock splits. [e1] The second paper is the articles of incorporation. [e2] That's the one that [e2b] created the company, and it says how many shares the company may issue. [e3] Here, it's [e3b] 500,000. [f0] So did Panda stay [f0b] under that limit? [f1] It had issued 300,000 shares before, [f2] and [f2b] 100,000 more in April. [f3] So it could still issue [f3b] another 100,000. [f4] To go higher than that, [f4b] its shareholders would have to vote to change the articles. [g0] Now follow [g0b] the money. [g1] 100,000 shares, [g2] at $15, [g3] is $1,500,000. [g4] The entry debits [g4b] cash for all of it. [g5] It credits [g5b] common stock for the par value, a dollar a share, [g6] and [g6b] additional paid-in capital for the rest. [g7] And we look for the same $1,500,000 [g7b] on the bank statement.

## How many shares are out there? (count)

```screen
# Who keeps __@h0 the list of owners__?
[left 38]
image clerk 1:1 w=460
[right]
list plain
- @h1 Often __@h1b* a transfer agent__, // such as a bank
- @h2 It writes down __@h2b who sells, and who buys__
- @h3 A registrar checks that the company // doesn't __@h3b* issue too many shares__
--- @i0
# So we ask __@i0b* the agent, and not the company__
[left 57]
doc @i1 Confirmation ;; From the transfer agent of Panda Creamery Inc.
- @i2 Shares it may issue | __@i2b 500,000__
- @i3 Shares issued | __@i3b 400,000__
- @i6 Held by Panda Creamery Inc. | __@i6b 20,000__
- @i4 Dividends paid | __@i4b $228,000__
[right]
image mailbox 1:1 w=360
text @i5 The answer comes __@i5b* straight to us__
text @i7 That makes it __@i7b strong evidence__
--- @j0
# A small company may keep __@j0b its own records__
[left 38]
image filing-cabinet 1:1 w=440
[right]
big @j1 The stock certificate book
list plain
- @j2 Is any __@j2b number missing__?
- @j3 Are the old certificates // __@j3b marked as canceled__?
- @j4 It is the company's own paper, // so it is __@j4b=yellow* weaker evidence__
--- @k0
# Each paper __@k0b answers one question__
table The question | Where to look
- @k1 Was it approved? | __@k1b* The board's minutes__
- @k2 Is it under the limit? | __@k2b* The articles of incorporation__
- @k3 Did the cash move? | __@k3b* The bank statement__
- @k4 How many shares are there? | __@k4b* The transfer agent__
text @k5 A good paper may __@k5b=yellow answer another question__
```

So how many shares are out there? Somebody has to keep [h0] the list of owners. [h1] In a larger company, that's often [h1b] a transfer agent, such as a bank. [h2] Whenever shares are sold, the agent writes down [h2b] who sold, and who bought. [h3] There's also a registrar, which makes sure that a company [h3b] doesn't issue more shares than it may. Often, one bank does both jobs. [i0] So we don't ask the company how many shares there are. We ask [i0b] the agent. [i1] And this is its answer. [i2] Panda may issue [i2b] 500,000 shares. [i3] It has issued [i3b] 400,000. [i6] Panda itself holds [i6b] 20,000 of those, [i4] and the agent paid out [i4b] $228,000 of dividends. We'll come back to both. [i5] This comes [i5b] straight to us, from somebody outside the company. [i7] So it's [i7b] strong evidence, and we don't have to test the company's own list in detail. [j0] But a small company may keep [j0b] its own records. [j1] Then we go through its stock certificate book. [j2] Each certificate has a number, so is [j2b] any number missing? [j3] And were the certificates that came back [j3b] marked as canceled? [j4] These are the company's own papers, though, so they're [j4b] weaker evidence. [k0] It helps to remember that each paper [k0b] answers one question. [k1] Was it approved? See [k1b] the minutes. [k2] Is it under the limit? See [k2b] the articles of incorporation. [k3] Did the cash move? See [k3b] the bank statement. [k4] And how many shares are there? Ask [k4b] the transfer agent. [k5] So when the exam asks for the best evidence, be careful. A paper can be a good one, and [k5b] answer another question.

## The company buys some back (buyback)

```screen
# These are called __@l0* treasury stock__
[left 38]
image company-buys-its-shares 1:1 w=480
[right]
list plain
- @l1 In September, it buys back __@l1b 20,000 shares__
- @l2 It pays __@l2b $18 each__
eq @l3 20,000 × $18 | @l4 = ((@l4+0.3 $360,000))
--- @m0
# A paid check doesn't show __@m0b=yellow that it was approved__
table The question | The proof
- @m1 Did the board say yes? | __@m1b* The minutes__
- @m2 Was it paid? | __@m2b The bank statement__
- @m3 Does it hold 20,000 shares? | __@m3b The transfer agent__
--- @n0
# Where does the __@n0b $360,000__ go?
journal September 10, Year 1
- @n1 Dr __@n1b Treasury stock__ | 360,000
- @n2 Cr __@n2b Cash__ | 360,000
list
- (v@n3) @n3 It __@n3b* makes equity smaller__
- (x@n4) @n4 It is __@n4b=yellow* not an asset__
- (x@n5) @n5 It does __@n5b=yellow* not touch retained earnings__
--- @na
# What if it __@na1 sells some of them again__?
eq @nb 5,000 shares | @nc × ($25 - $18) | @nd = ((@nd+0.3 $35,000))
list
- (x@ne) @ne It is __@ne1=yellow* not a gain__, and not in net income
- (v@nf) @nf It goes to __@nf1* additional paid-in capital__
text @ng A company makes no profit __@ng1 from its own owners__
--- @o0
# Issued is one number, and __@o0b* outstanding__ is another
stack max=400000 The 400,000 shares that it issued
- @o1 green 380000 380,000 ;; Outstanding: // __@o1b* other people own them__
- @o2 gray 20000 20,000 ;; In treasury
```

In September, Panda [l1] buys back [l1b] 20,000 of its own shares, [l2] at [l2b] $18 each. [l0] Those are called treasury stock. [l3] 20,000, times $18, [l4] is $360,000. [m0] What do we need to see? [m1] The minutes, again, to show that [m1b] the board said yes. [m2] The bank statement, to show that [m2b] it was paid. [m3] And the agent's answer, to show that Panda [m3b] now holds those shares. Each one proves its own point. A check that was paid [m0b] doesn't prove that anybody approved it. [n0] So where does the [n0b] $360,000 go? [n1] Under the cost method, which most companies use, we debit [n1b] treasury stock, [n2] and credit [n2b] cash. [n3] Treasury stock [n3b] makes equity smaller. [n4] It's [n4b] not an asset, because a company can't own a part of itself. [n5] And it [n5b] doesn't touch retained earnings. Remember that one for the next step. [na] And what if Panda [na1] sells some of them again later? Say that it sells [nb] 5,000 of these shares for $25. [nc] That's $7 more than it paid for each, [nd] so $35,000 in all. [ne] It looks like a gain, but it [ne1] isn't one. [nf] It goes to [nf1] additional paid-in capital, [ng] because a company doesn't make a profit [ng1] from its own owners. So check that nobody put it in net income. [o0] Back to September. From now on, there are two counts. Panda has issued 400,000 shares. [o2] But 20,000 are in its own treasury. [o1] So only 380,000 are [o0b] outstanding, which means that [o1b] other people own them.

## The total is $80,000 off (earnings)

```screen
# What should __@p0b retained earnings__ be?
bridge h=420 $
- @p1 (start) January 1 | 2600000
- @p2 Net income | +640000
- @p3 Dividends | -228000
- @p4 (total) green December 31 | ((@p4b 3012000))
--- @q0
# The books say __@q0b=yellow $80,000 more__
[left 38]
image magnifier 1:1 w=440
[right]
table |
- @q1 The books say | $3,092,000
- @q2 We expected | 3,012,000
- (total) @q3 Not explained | ((@q3b $80,000))
text @q4 The buyback explains __@q4b=yellow* none of it__
--- @r0
# Somebody __@r0b=yellow went around the income statement__
[left 38]
image ice-cream-machine 1:1 w=460
[right]
list
- (x@r1) @r1 A gain of $80,000 went // __@r1b=yellow* straight into retained earnings__
- (v@r2) @r2 It belongs __@r2b* in net income__
text @r3 The total is right, and // __@r3b=yellow the income statement is wrong__
--- @s0
# What may go __@s0b straight into retained earnings__?
list
- (v@s1) @s1 __@s1b* A correction__ of an earlier year's mistake
- (v@s2) @s2 __@s2b* A change in accounting__, // such as a new standard
- (x@s3) @s3 __@s3b=yellow* This year's gains and losses__
--- @t0
# Does a loan __@t0b limit the dividends__?
[left 38]
image loan 1:1 w=440
[right]
list plain
- @t1 Panda Creamery Inc. may not go below // __@t1b $2,500,000__ of retained earnings
- @t2 It has __@t2b $3,092,000__, so it kept its promise
- @t3 The notes still have to __@t3b* tell readers__
- @t4 Below it, __@t4b=yellow the loan may become current__
```

Next, retained earnings: the profit that a company has kept. What [p0b] should that be at year-end? [p1] Panda started the year with $2,600,000. [p2] Add net income of $640,000, [p3] and take off dividends of $228,000. [p4] So we expect [p4b] $3,012,000. [q0] [q1] But the books say $3,092,000. [q2] [q3] That's [q0b] [q3b] $80,000 that we can't explain. [q4] Could it be the buyback? No, that has an account of its own, so it explains [q4b] none of this. [r0] We look at the entries, and find that somebody [r0b] went around the income statement. [r1] Panda had sold an old machine at a gain of $80,000, and put it [r1b] straight into retained earnings. [r2] It belongs [r2b] in net income, where everybody can see it. [r3] In the end, the total comes out the same. But [r3b] the income statement is wrong, and that's what most people read. [s0] Only a few things may go [s0b] straight into retained earnings. [s1] One is [s1b] the correction of a mistake from an earlier year. [s2] Another is [s2b] a change in accounting, such as a new standard. [s3] But this year's [s3b] gains and losses may not. So look closely at every entry that isn't net income or a dividend. [t0] And one more thing. Does a loan [t0b] limit the dividends? [t1] Panda promised its bank to keep [t1b] at least $2,500,000 of retained earnings. [t2] With [t2b] $3,092,000, it kept that promise. [t3] But its notes [t3b] still have to tell readers about the limit. [t4] And if Panda had gone below it, the bank could ask for its money back, and [t4b] the loan might become a current liability.

## Who gets the dividend? (dividend)

```screen
# A dividend has __@u0* three dates__
timeline 0..92 pad=0
- @u1 year gray 0..60 Year 1
- @u1 year gray 60..92 Year 2
- @u2 17 w=330 __@u2b* November 18__ ;; Declared
- @u3 39 w=330 __@u3b* December 10__ ;; Record date
- @u4 80 w=330 __@u4b January 20__ ;; Paid
- @u5 span green 17..80 __@u5b* A liability__
text @u6 The board declares __@u6b $0.60 a share__
--- @v0
# The record date says __@v0b* who is on the list__
table Panda Creamery Inc., on December 10 |
- @v1 Shares issued | 400,000
- @v2 In treasury: no dividend | __@v2b=yellow (20,000)__
- @v3 Shares that get it | 380,000
- (total) @v4 At $0.60 a share | ((@v4b $228,000))
--- @w0
# What if it sells __@w0b 10,000 more__ on December 18?
[left 38]
image calendar 1:1 w=440
[right]
list plain
- @w1 They come __@w1b after the record date__
- @w2 So they get __@w2b=yellow* nothing this time__
- @w3 The dividend is still __@w3b* $228,000__
--- @x0
# And if the board __@x0b says yes in January__?
fork
- @x1 Was it declared by December 31? | @x2 No > __@x2b=yellow* No liability__, maybe a note
- @x3 Was it paid by December 31? | @x4 Yes > __@x4b Nothing left to owe__
- @x5 (end) __@x5b* A liability__ at year-end
--- @y0
# How do we test it? __@y0b* Work it out__, and follow it
cards h=210
- @y1 ![board] The minutes ;; $0.60 a share, // and __@y1b the three dates__
- @y2 ![clerk] The transfer agent ;; __@y2b 380,000 shares__, // and $228,000 paid
- @y3 ![bank] The bank ;; $228,000 leaves // __@y3b on January 20__
```

Last, the dividend. It has [u0] three dates, and the minutes give us all of them. [u1] [u2] On [u2b] November 18, the board declares a dividend, [u6] and it's [u6b] 60 cents a share. [u3] [u3b] December 10 is the record date: whoever owns shares on that day gets paid. [u4] And the money goes out on [u4b] January 20. [u5] Panda has owed it since the day that the board declared it. So at year-end, it's [u5b] a liability. [v0] How much is it? The record date tells us [v0b] who's on the list. [v1] On December 10, 400,000 shares were issued. [v2] But [v2b] 20,000 were in treasury, and a company doesn't pay itself a dividend. [v3] So 380,000 shares get it. [v4] At 60 cents each, that's [v4b] $228,000. [w0] Now change one thing. Say that Panda sells [w0b] 10,000 more shares on December 18. [w1] Those come [w1b] after the record date, [w2] so they get [w2b] nothing this time. [w3] The dividend is [w3b] still $228,000. [x0] And what if the board [x0b] only says yes in January? [x1] Then it wasn't declared by December 31, [x2] and there's [x2b] no liability at year-end. If it's big, the notes should mention it. [x3] And if it was declared and paid before year-end, [x4] there's [x4b] nothing left to owe. [x5] Only a dividend that's declared and not paid is [x5b] a liability. [y0] So to test a dividend, [y0b] work it out yourself, and follow it. [y1] The minutes give the 60 cents, and [y1b] the dates. [y2] The agent gives [y2b] the number of shares, and what it paid out. [y3] And the bank statement shows the money leaving [y3b] on January 20.

## All of it on one screen (recap)

```screen
# How to audit equity
recap
- @r1 :gavel: Approval | The minutes, for __@rz1* every entry__
- @r2 :scroll-text: The limit | The articles say __@rz2* how many shares__ it may issue
- @r3 :mail: The count | Ask __@rz3* the transfer agent__
- @r4 :undo-2: Treasury stock | Makes equity smaller, and __@rz4* gets no dividend__
- @r5 :search: Retained earnings | Look at what __@rz5* isn't income or a dividend__
- @r6 :calendar-check: Dividends | Owed once declared, __@rz6* on the record date's shares__
```

Here's all of it on one screen. [r1] Look for the board's approval of [rz1] every entry. [r2] The articles say [rz2] how many shares the company may issue. [r3] To count them, ask [rz3] the transfer agent. [r4] Treasury stock makes equity smaller, and it [rz4] gets no dividend. [r5] In retained earnings, look at everything that [rz5] isn't net income or a dividend. [r6] And a dividend is owed from the day it's declared, [rz6] on the shares of the record date.

## Where to go next (outro)

[links] So behind every change in equity, look for the board's yes. [next] In the next video, we leave the numbers, and test the words around them: what the notes to the statements say, and what they leave out. [date] Nice work getting through this one.
