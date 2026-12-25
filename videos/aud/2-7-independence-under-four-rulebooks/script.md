---
number: 2.7
title: One auditor, four rulebooks: // AICPA, SEC, GAO, and DOL
subtitle: Four clients ask the same firm for the same favor
bear: books
links: SEC, PCAOB, and Other Independence Rules: the chapter, practice questions, and a simulation
question: MCQ-AUD-00053
---

## Four clients, one favor (hook)

```screen
# Which two can the firm say yes to?
svg h=400
<g data-at="sun"><icon name="store" x="210" y="70" size="100" /><text x="210" y="244" text-anchor="middle" font-weight="500">Sun Bear Foods</text><text x="210" y="292" text-anchor="middle" class="ax">Private</text></g>
<g data-at="pol"><icon name="building" x="630" y="70" size="100" /><text x="630" y="244" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="630" y="292" text-anchor="middle" class="ax">Public</text></g>
<g data-at="cty"><icon name="landmark" x="1050" y="70" size="100" /><text x="1050" y="244" text-anchor="middle" font-weight="500">Kodiak County</text><text x="1050" y="292" text-anchor="middle" class="ax">Government</text></g>
<g data-at="pln"><icon name="piggy-bank" x="1470" y="70" size="100" /><text x="1470" y="244" text-anchor="middle" font-weight="500">Polar's 401(k)</text><text x="1470" y="292" text-anchor="middle" class="ax">Employee plan</text></g>
```

Here are four audit clients of the same firm. [sun] There's a food company with one owner. [pol] There's Polar, a public company. [cty] There's a county, and [pln] there's Polar's {401(k)|four oh one K} plan, which has its own audit. This spring, all four of them ask for the same favor. Could you keep our books, too, and turn them into financial statements? The firm would do exactly the same work for each one. And it can say yes to two of them. Which two? [title] In this video, we'll find out who writes the rules for each client, and what each of them adds.

## Rules on top of rules (stack)

```screen
# They stack up, and the stricter one wins
svg h=610
<g data-at="start+0.4" data-fx="fade"><icon name="store" x="600" y="6" size="60" /><text class="sm" x="600" y="112" text-anchor="middle" font-weight="500">Sun Bear Foods</text></g>
<g data-at="start+0.4" data-fx="fade"><icon name="building" x="900" y="6" size="60" /><text class="sm" x="900" y="112" text-anchor="middle" font-weight="500">Polar Inc.</text></g>
<g data-at="start+0.4" data-fx="fade"><icon name="landmark" x="1200" y="6" size="60" /><text class="sm" x="1200" y="112" text-anchor="middle" font-weight="500">Kodiak County</text></g>
<g data-at="start+0.4" data-fx="fade"><icon name="piggy-bank" x="1500" y="6" size="60" /><text class="sm" x="1500" y="112" text-anchor="middle" font-weight="500">Polar's 401(k)</text></g>
<path data-at="start+0.4" data-fx="fade" class="gr" d="M0 154H1680" />
<g data-at="r1"><text x="0" y="218" font-weight="500">AICPA</text><text x="0" y="260" class="ax sm">Members, on every job</text></g>
<circle data-at="r1+0.4" data-fx="fade" data-hide="1" cx="600" cy="222" r="22" fill="var(--green)" />
<circle data-at="r1+0.65" data-fx="fade" data-hide="1" cx="900" cy="222" r="22" fill="var(--green)" />
<circle data-at="r1+0.9" data-fx="fade" data-hide="1" cx="1200" cy="222" r="22" fill="var(--green)" />
<circle data-at="r1+1.15" data-fx="fade" data-hide="1" cx="1500" cy="222" r="22" fill="var(--green)" />
<g data-at="r2"><text x="0" y="330" font-weight="500">SEC and PCAOB</text><text x="0" y="372" class="ax sm">Public companies</text></g>
<circle data-at="r2+0.6" data-fx="fade" data-hide="1" cx="900" cy="334" r="22" fill="var(--green)" />
<g data-at="r3"><text x="0" y="442" font-weight="500">GAO</text><text x="0" y="484" class="ax sm">Government standards</text></g>
<circle data-at="r3+0.6" data-fx="fade" data-hide="1" cx="1200" cy="446" r="22" fill="var(--green)" />
<g data-at="r4"><text x="0" y="554" font-weight="500">DOL</text><text x="0" y="596" class="ax sm">Employee benefit plans</text></g>
<circle data-at="r4+0.6" data-fx="fade" data-hide="1" cx="1500" cy="558" r="22" fill="var(--green)" />
```

Start with who's in charge. [r1] The AICPA's Code covers its members on every job, so that's all four clients. The other rulebooks go on top of it. They don't replace it. [r2] For a public company, you add the SEC and the PCAOB. [r3] For an audit under Government Auditing Standards, like this county's, you add the GAO. People call that book GAGAS, or the Yellow Book. [r4] And for an employee benefit plan that's covered by a law called ERISA, you add the Department of Labor, or the DOL. What if two of them disagree? You have to follow both, so the stricter one wins.

## Can we keep the books? (books)

```screen
# The same work, and four answers
table Client | On top of the AICPA | Can the firm keep its books?
- @a1 Sun Bear Foods | @a1b Nothing | @a1c Yes, if its own people decide
- @a2 Polar Inc. | @a2b SEC and PCAOB | @a2c No
- @a3 Kodiak County | @a3b GAO | @a3c Yes, if safeguards are enough
- @a4 Polar's 401(k) | @a4b DOL | @a4c No
```

Now go down the list. [a1] Sun Bear Foods is private, [a1b] so it's only the AICPA. [a1c] That's a yes, if somebody at the company knows enough to oversee the work, and the company makes the decisions. [a2] Polar [a2b] has the SEC. [a2c] That's a no, and it doesn't matter who approves it. [a3] The county [a3b] has the GAO, and it's a careful yes. [a3c] Before you start, you have to be sure that the county will make the decisions, and that it's named somebody with the skill to oversee you. And you have to document that. There's more. Building the whole set of statements from the trial balance is a significant threat. So you write that down, and you need safeguards for it. If they aren't enough, it's a no here, too. [a4] And then there's the plan. [a4b] The DOL says that if you keep a plan's financial records, you aren't independent of it. [a4c] So it's a no, however good the oversight is.

## Who does the auditor answer to? (gao)

```screen
# The GAO worries about who your boss is
[left 56]
tree
- The county council
  - @dir The finance director
    - @ia Internal audit
    - @buy The purchasing team
[right]
note @st Structural threat ;; You audit people who report to your own boss
note @bi Bias threat ;; Your convictions decide before the evidence does
```

The GAO's framework works like the AICPA's, and it has seven threats, too. Five of them are the same. But two are its own, and they fit government. Take Kodiak County. [ia] It has an internal audit team, and that team reports to [dir] the finance director. Now it's asked to audit [buy] the purchasing team, and that team reports to the finance director, too. [st] That's a structural threat. The problem isn't the auditor's character. It's where they sit. You fix it by changing where they sit, like having voters elect the auditor, or having the auditor answer to the legislature. [bi] The other one is bias. That's when your politics, or your beliefs, make up your mind before the evidence does. Those two take the place of advocacy and adverse interest.

## Carl's ten shares (carl)

```screen
# The same ten shares, and two answers
[left 40]
image beach 4:3 ;; A panda audit partner in sunglasses on a Miami beach, staring in shock at the stock app on a phone
[right]
table The audit of | Is Carl a problem?
- @pa Polar Inc. | @pb No: not a covered person
- @qa Its 401(k) plan | @qb Yes: the DOL covers ==@every every partner==
```

The DOL's rules are the ones that surprise people. Carl's a partner in Miami. Both of Polar's audits are done in Chicago, and he's never done any work for Polar. He owns 10 shares of Polar. [pa] For the audit of Polar itself, that's fine. [pb] He's not on the team, he's not in the lead partner's office, and he doesn't supervise anybody on it. The AICPA and the SEC both leave him alone. [qa] But now look at the audit of the plan. [qb] The DOL covers [every] every partner in the firm, wherever they work. And it doesn't only look at the plan. It looks at the plan's sponsor, and that's Polar. So 10 shares in Miami cost the firm the plan audit.

## The DOL looks back (back)

```screen
# He has sold them, but the DOL looks back
timeline 0..19 pad=60
- @s1 9 ^ October, Year 4 ;; Carl sells
- @s2 14 March, Year 5 ;; The audit starts
- @y4 span row=1 green 0..12 The year in the statements
- @aud span row=2 gray 14..18.5 The audit
note @new A new auditor gets an exception ;; Traded stock, if it's sold before the letter and any work
```

[s1] So Carl sells his shares in October. The audit of the plan's Year 4 statements doesn't start [s2] until March, Year 5. He's owned nothing for months. Is it all right now? [aud] The DOL looks at the time of the audit, [y4] but it also looks at the whole year that the statements cover. And in Year 4, he was an owner until October. So the firm still isn't independent. [new] There's one way out, and it's for a new auditor. If the firm didn't audit the plan the year before, and the stock is publicly traded, then it only has to be sold in time. That means before the firm signs its first letter, or starts any work, whichever comes first. This firm audits the plan every year, so that doesn't help it.

## Which one costs you the plan? (try)

```screen
# Three jobs for one plan auditor
[left 62]
list numbers
- @t1 Prepares Cub Outfitters' tax return
- @t2 Has an actuary who works for the plan
- @t3 Keeps the plan's records, with a skilled manager in charge
[right]
countdown Which one costs it the audit?
--- @done
# Only the bookkeeping is banned
table The firm | Can it still audit the plan?
- @u1 Prepares the sponsor's tax return | @u1b Yes
- @u2 Has an actuary who works for the plan | @u2b Yes
- @u3 Keeps the plan's records | @u3b No, even with good oversight
```

Now try it with another plan. Cub Outfitters is a private company, and your firm audits its {401(k)|four oh one K}. [t1] The firm also prepares Cub's tax return. [t2] An actuary at the firm does some work for the plan. [t3] And the firm keeps the plan's records, while a skilled manager at Cub oversees it. Which of those costs you the audit? [stop] Stop the video here, and work it out. [pause 8] [done] [u1] Other professional work for the sponsor [u1b] is allowed. [u2] And so is the actuary, [u2b] because the DOL says so. [u3] It's the records. For the AICPA, a skilled manager might be enough. [u3b] For the DOL, nothing is.

## Four quick questions (recap)

```screen
# Start with who the client is
flow
- @q1 Is it a public company? | Yes > @q1b Don't keep the books
- @q2 Is it an ERISA plan? | Yes > @q2b Don't keep them here, either
- @q3 Is it under GAGAS? | Yes > @q3b Safeguards, in writing
- @q4 (end) The AICPA's Code, by itself
```

So when you get one of these, don't start with the favor. Start with the client. [q1] Is it a public company? [q1b] Then you can't keep the books. [q2] Is it an employee benefit plan under ERISA? [q2b] Then you can't keep them either, and you check every partner in the firm. [q3] Is the audit under Government Auditing Standards? [q3b] Then you need safeguards, and you need them in writing. [q4] And if it's none of those, you've got the AICPA's Code by itself. It never went away. It's under all of them.

## One city (question)

Here's one from the book. The partners are AICPA members, and the client is a city. It gets federal money, and that money comes with a condition about how it's audited. So which rulebooks are on the table? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which rulebooks cover Bear City?
[left 46]
table Rulebook | Does it apply?
- @a AICPA | Yes: its members
- @b GAGAS | Yes: the federal awards
- @c SEC and PCAOB | No: not an issuer
[right]
answers
- @x1 GAGAS only, because it replaces... ;; It goes on top of the Code
- @x2 The AICPA Code and the SEC... ;; A city isn't an issuer
- @ok The AICPA Code and GAGAS... ;; Both apply, so the stricter one wins
- @x3 The AICPA Code only... ;; It forgets the federal awards
```

[a] The partners are AICPA members, so the Code applies. It always does. [b] The federal awards require Government Auditing Standards, so GAGAS goes on top. [c] And the city isn't an issuer, so there's no SEC here, and no PCAOB. [ok] That's the Code and GAGAS, and the stricter one decides. [x1] If you picked GAGAS alone, remember that it doesn't replace the Code. [x2] The SEC and the PCAOB sound right for a public client, but a city isn't a public company. [x3] And the Code alone leaves out the condition on the federal money.

## Where to go next (outro)

So the favor was the same every time. It was the client that changed the answer. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on the GAO and the DOL. [next] That's the end of ethics. In the next video, a tent maker calls and offers your firm a $90,000 audit. We'll go through the three questions to ask before you say yes. [date] See you there.
