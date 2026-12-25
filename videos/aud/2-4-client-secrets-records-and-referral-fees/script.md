---
number: 2.4
title: Client secrets, client records, // and referral fees
subtitle: What a bakery can ask of its accountants
bear: guest
links: Code of Professional Conduct: the chapter, practice questions, and a simulation
question: MCQ-AUD-00028
---

## Ruth wants her papers (hook)

```screen
# Can the firm keep her papers until she pays?
[left 50]
image folders 4:3 ;; A panda accountant hugging a tall stack of folders, while a brown bear in a flour-dusted baker's apron holds out both paws for them
[right]
doc From Ruth, Cub Bakery ;; To the firm
- @leave We're changing accountants.
- @papers Please send all of our papers.
- (hl@owe+0.4) @owe We can't pay the $6,000 yet.
```

Ruth owns Cub Bakery. For three years, the same firm has kept her books, done her tax return, and audited her statements for the bank. [leave] Now she's leaving. [papers] She wants all of her papers. [owe] And she owes $6,000 that she can't pay yet. If you ran that firm, you'd be tempted. No money, no papers. So can you do that? [title] In this video, we'll follow the firm and the bakery through four awkward moments, and by the end, you'll know exactly which folders you can hold on to.

## A stranger asks about Cub (secrets)

```screen
# When can you talk about a client?
flow
- @q1 Did the client say yes? | Yes > @q1b Share what it agreed to
- @q2 Does the law demand it? | Yes > @q2b Comply
- @q3 Is it a peer review or inquiry? | Yes > @q3b Cooperate
- @q4 (end) Keep it to yourself
```

Go back a year, while Ruth's still a client. The phone rings. It's a bigger bakery, and it wants to buy hers. Could you just tell them what she makes in a month? They're friendly, and it might even help her. So here's the rule. [q1] You need the client's specific consent. Ruth has to say yes to this, not to you in general. [q1b] If she does, share what she agreed to, and nothing more. [q2] Without her consent, there are a few exceptions. One is the law, like a valid subpoena that can be enforced. [q2b] Then you comply. [q3] Another is when somebody is checking on you: a peer reviewer, a state board of accountancy, the AICPA, or your state society. [q3b] You can cooperate with them. And her secrets are never a reason to break the professional standards. [q4] But a friendly buyer isn't on that list. So you say that you can't talk about a client, and you let Ruth know that they called.

## A chatbot is somebody else (tools)

```screen
# Where does her sales report go?
svg h=430
<trail y="188" stops="c1 210, c2 630, c3 1050, c4 1470" />
<g data-at="c1"><icon name="store" x="210" y="80" size="60" /><text x="210" y="266" text-anchor="middle" font-weight="500">Cub Bakery</text><text x="210" y="314" text-anchor="middle" class="ax">Trusts the firm</text></g>
<g data-at="c2"><icon name="laptop" x="630" y="80" size="60" /><text x="630" y="266" text-anchor="middle" font-weight="500">Theo</text><text x="630" y="314" text-anchor="middle" class="ax">Works at the firm</text></g>
<g data-at="c3"><icon name="bot" x="1050" y="80" size="60" /><text x="1050" y="266" text-anchor="middle" font-weight="500">A free chatbot</text><text x="1050" y="314" text-anchor="middle" class="ax">Keeps what you type</text></g>
<g data-at="c4"><icon name="building" x="1470" y="80" size="60" /><text x="1470" y="266" text-anchor="middle" font-weight="500">Its owner</text><text x="1470" y="314" text-anchor="middle" class="ax">Can use it</text></g>
--- @two
# Tell the client, and then get one of the two
table What you need | What it does
- @ct A contract with the provider | It has to keep the data secret
- @co The client's specific consent | She agrees to this use
note @chk And check what comes back ;; The answer is still your work
```

The next month, Theo's in a hurry. He's on the firm's staff, and he has [c1] a long sales report from Cub. [c2] He'd like a quick summary. [c3] So he opens a free chatbot, and he's about to paste it all in. Is that a problem? Read the chatbot's terms. They say that [c4] the company behind it can keep whatever you type, and use it. So Theo would be handing Ruth's numbers to a stranger. It's the same as telling that buyer on the phone. [two] That doesn't mean that he can't use AI. First, the firm should tell the client that it uses an outside tool. And then it needs one of two things before any data goes in. [ct] One is a contract that makes the provider keep it confidential, and good reason to believe that it can. [co] Or Ruth gives her specific consent. The firm has a tool like that, under a contract, and Theo uses that one. [chk] And then he checks the summary himself, because it's still his work.

## Two people offer you money (fees)

```screen
# Who are you recommending?
buckets
- @b1 :umbrella: An insurance broker ;; Pays the firm $900
  - @b2 That's a ==@b2+0.5 commission==
  - @b3 No, even if you tell Ruth
- @t1 :briefcase: Another CPA firm ;; Pays the firm $1,500
  - @t2 That's a ==@t2+0.5 referral fee==
  - @t3 Yes, if you tell Ruth
```

Then two people offer the firm money. [b1] An insurance broker says, get Ruth to buy her policy from us, and we'll send you $900. [t1] And another CPA firm says, send her to us for her sales tax, and we'll send you $1,500. They look the same, don't they? They aren't. [b2] The first is a commission. You're being paid to recommend something that somebody else sells. For a client that you audit or review, it isn't allowed, [b3] and telling her about it doesn't make it all right. [t2] The second is a referral fee, because you're recommending the services of a CPA. [t3] That's allowed with any client, even one that you audit, as long as you tell her. So ask what you're recommending. If it's a CPA's services, you tell the client. If it's anything else, and you audit that client, you turn it down.

## Whose papers are they? (records)

```screen
# Ask who made it, and for whom
cards
- @p1 :package: She gave it to you ;; Give it back, paid or not
- @p2 :notebook-text: You made it for her ;; You can wait for that fee
- @p3 :clipboard-check: You made it for yourself ;; You can keep it
```

Now we're back where we started. Ruth is leaving, and she wants everything. Don't sort the papers by what she owes. Sort them by who made them, and for whom. [p1] Some of them, she gave to you. Those are hers, and they go back, whether she's paid or not. [p2] Some of them, you made for her, because that's what she hired you to do. She gets those too, but you can wait until she's paid you for that work. It has to be that same work. The same goes for adjusting entries that never made it into her books. [p3] And some of them, you made for yourself, to do your job. Those are your working papers. They belong to the firm, and you don't have to hand them over.

## What can you hold? (try)

```screen
# The $6,000 is for keeping her ledger
[left 66]
table tight In the cabinet | Where it came from
- @i1 Bank statements | From Ruth
- @i2 The general ledger | The firm made it
- @i3 Last year's tax return | The firm made it, and she paid
- @i4 The audit file | The firm's own work
[right]
countdown Which can wait for the $6,000?
--- @done
# Only one of the four can wait
table In the cabinet | What the firm does
- @a1 Bank statements | @a1b Gives them back
- @a3 Last year's tax return | @a3b Hands it over: she paid for it
- @a4 The audit file | @a4b Can keep it
- (hl@a2b) @a2 The general ledger | @a2b Can hold it until she pays
```

So let's open the cabinet. The $6,000 is for keeping her ledger, and nothing else. [i1] There are bank statements that she sent you. [i2] There's the general ledger that you prepared. [i3] There's last year's tax return. You prepared that, too, and she paid for it in April. [i4] And there's your audit file. Which of these can you hold until you get the $6,000? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The bank statements came from her, [a1b] so they go back. [a3] You made the tax return, but she's paid for that work. [a3b] So she gets it now. [a4] The audit file is yours, [a4b] and paying the bill won't change that. [a2] That leaves the ledger. You made it for her, and she still owes you for it. [a2b] So that one can wait.

## How long do you have? (clock)

```screen
# You have 45 days at most
timeline 0..45 pad=150
- @ask 0 September 3 ;; Ruth asks
- @due 45 October 18 ;; The last day
- @win span green 0..45 As soon as practicable
note @copy You can charge for the copies ;; A reasonable fee for finding and copying them
```

And you can't sit on it. [ask] She asks on September 3. [win] You answer as soon as practicable, [due] and no later than 45 days, unless something truly unusual gets in the way. That's October 18. [copy] You can charge a reasonable fee for the time that it takes to find the papers and copy them. But if you keep her bank statements to make her pay the bill, that's an act discreditable. That's what the Code calls something that shames the whole profession.

## Four moments (recap)

```screen
# One bakery, and four answers
recap
- @r1 A stranger asks about her | @r1b Not without her consent
- @r2 A tool wants her data | @r2b A contract, or her consent
- @r3 Somebody pays you | @r3b CPA services only, and tell her
- @r4 She leaves without paying | @r4b What she gave you goes back
```

So that's one bakery, and four moments. [r1] A stranger asks about her. [r1b] You need her consent, or a real exception. [r2] A tool wants her data. [r2b] The provider is a stranger too, so get a contract, or her consent. [r3] Somebody offers you money. [r3b] For an audit client, only take it for a CPA's services, and tell her. [r4] And when she leaves without paying, [r4b] what she gave you still goes back.

## Four people want to know (question)

Here's one from the book. The client is Bear, and Bear hasn't agreed to anything. Four different people want to see something about it. Three of them are on the list of exceptions. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Is there an exception for each one?
[left 42]
table Who asked | Exception
- @a A court | A subpoena
- @b A peer reviewer | A peer review
- @c The state board | An inquiry
- (hl@ok) @d Bear's bank | @d2 None
[right]
answers
- @x1 Producing Bear's audit documentation... ;; It has to be valid and enforceable
- @x2 Letting the firm's peer reviewer... ;; Somebody checking on the firm
- @ok Giving Bear's projections to its bank... ;; It needs Bear's consent
- @x3 Answering a state board... ;; Somebody checking on the firm
```

Go down the list, and look for the exception. [a] A subpoena is the law, and this one is valid and enforceable. [x1] So that's fine. [b] A peer reviewer [x2] is checking on the firm, so that's fine, too. [c] And so is the state board, [x3] when it asks about the audit. [d] But the bank? It feels harmless. It's Bear's own bank, and Bear probably wants the loan. [d2] But there's no exception for a bank that asks nicely. [ok] The firm has to ask Bear first.

## Where to go next (outro)

So with a client's papers, ask who made them. And with a client's secrets, ask the client. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on fees, records, and secrets. [next] In the next video, a private client goes public. The firm hasn't changed, and the work hasn't changed, but some of it isn't allowed anymore. [date] See you there.
