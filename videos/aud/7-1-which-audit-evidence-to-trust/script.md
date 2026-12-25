---
number: 7.1
title: Which evidence // would you trust?
subtitle: Six pieces of evidence for one balance
bear: scale
question: MCQ-AUD-00451
---

## Six out of six (hook)

```screen
# Six pieces of evidence, and all of them say $240,000
svg h=560
<g data-at="p1"><icon name="user" x="260" y="0" size="64" /><text x="260" y="122" text-anchor="middle">Controller's</text><text x="260" y="164" text-anchor="middle">word</text></g>
<g data-at="p2"><icon name="table" x="840" y="0" size="64" /><text x="840" y="122" text-anchor="middle">Controller's</text><text x="840" y="164" text-anchor="middle">spreadsheet</text></g>
<g data-at="p3"><icon name="notebook-text" x="1420" y="0" size="64" /><text x="1420" y="122" text-anchor="middle">Bear's</text><text x="1420" y="164" text-anchor="middle">ledger</text></g>
<g data-at="p4"><icon name="files" x="260" y="300" size="64" /><text x="260" y="422" text-anchor="middle">Scan of a</text><text x="260" y="464" text-anchor="middle">signed letter</text></g>
<g data-at="p5"><icon name="signature" x="840" y="300" size="64" /><text x="840" y="422" text-anchor="middle">The signed</text><text x="840" y="464" text-anchor="middle">original</text></g>
<rect data-at="one" data-fx="sweep" data-hide="1" x="1297.3" y="409.4" width="245.3" height="14.8" fill="var(--marker)" />
<rect data-at="one" data-fx="sweep" data-hide="1" x="1333.5" y="451.4" width="172.9" height="14.8" fill="var(--marker)" />
<g data-at="p6"><icon name="mail" x="1420" y="300" size="64" /><text x="1420" y="422" text-anchor="middle">Panda's reply,</text><text x="1420" y="464" text-anchor="middle">sent to us</text></g>
```

Bear Co. says that one of its customers, Panda Industries, owes it $240,000. You're the auditor, and by Friday, you've got six pieces of evidence. [p1] The controller told you. [p2] There's a spreadsheet, [p3] a ledger, [p4] a scan of a letter, [p5] the letter itself, [p6] and a reply from Panda. Every one of them says $240,000. So you're done, right? Six out of six. Well, not so fast. Five of those six came to you through the same person. [one] Only one of them didn't. [title] In this video, we'll put all six in order, from the one that you'd trust least to the one that you'd trust most.

## Two questions about any evidence (two)

```screen
# Is there enough of it, and is it any good?
tree
- @ev Audit evidence
  - @suf Sufficient ;; Is it enough?
  - @app Appropriate ;; Is it any good?
    - @rel Relevant ;; Does it answer the question?
    - @rely ==@rely+0.5 Reliable== ;; Can you believe it?
```

[ev] The standards ask for sufficient appropriate audit evidence. That sounds like one thing, but it's two questions. [suf] Sufficient means, do you have enough? [app] Appropriate means, is it any good? And good evidence has to be two things. [rel] It has to be relevant, so it has to answer the question that you're asking. [rely] And it has to be reliable, so you have to be able to believe it. Let's start there, because that's where your six pieces of evidence are so different.

## Put them in order (stairs)

```screen
# Every step up fixes one weakness
svg h=620
<column x="14" y="516" width="240" height="36" class="gray" data-at="s1" data-fx="fade" />
<g data-at="s1" data-fx="fade" data-hide="1"><icon name="user" x="134" y="368" size="46" /><text x="134" y="454" text-anchor="middle">Controller's</text><text x="134" y="496" text-anchor="middle">word</text></g>
<column x="296" y="454" width="240" height="98" class="gray" data-at="s2" data-fx="fade" />
<g data-at="s2" data-fx="fade" data-hide="1"><icon name="table" x="416" y="306" size="46" /><text x="416" y="392" text-anchor="middle">Controller's</text><text x="416" y="434" text-anchor="middle">spreadsheet</text></g>
<text data-at="s2+1" data-fx="fade" x="416" y="604" text-anchor="middle" class="ax">Written</text>
<column x="578" y="392" width="240" height="160" class="gray" data-at="s3" data-fx="fade" />
<g data-at="s3" data-fx="fade" data-hide="1"><icon name="notebook-text" x="698" y="244" size="46" /><text x="698" y="330" text-anchor="middle">Bear's</text><text x="698" y="372" text-anchor="middle">ledger</text></g>
<text data-at="s3+1" data-fx="fade" x="698" y="604" text-anchor="middle" class="ax">Good controls</text>
<column x="860" y="330" width="240" height="222" class="gray" data-at="s4" data-fx="fade" />
<g data-at="s4" data-fx="fade" data-hide="1"><icon name="files" x="980" y="182" size="46" /><text x="980" y="268" text-anchor="middle">Scan of a</text><text x="980" y="310" text-anchor="middle">signed letter</text></g>
<text data-at="s4+1" data-fx="fade" x="980" y="604" text-anchor="middle" class="ax">From outside</text>
<column x="1142" y="268" width="240" height="284" class="gray" data-at="s5" data-fx="fade" />
<g data-at="s5" data-fx="fade" data-hide="1"><icon name="signature" x="1262" y="120" size="46" /><text x="1262" y="206" text-anchor="middle">The signed</text><text x="1262" y="248" text-anchor="middle">original</text></g>
<text data-at="s5+1" data-fx="fade" x="1262" y="604" text-anchor="middle" class="ax">Original</text>
<column x="1424" y="206" width="240" height="346" class="green" data-at="s6" data-fx="fade" />
<g data-at="s6" data-fx="fade" data-hide="1"><icon name="mail" x="1544" y="58" size="46" /><text x="1544" y="144" text-anchor="middle">Panda's reply,</text><text x="1544" y="186" text-anchor="middle">sent to us</text></g>
<text data-at="s6+1" data-fx="fade" x="1544" y="604" text-anchor="middle" class="ax">Direct</text>
<g data-at="five" data-fx="fade" data-hide="1"><text x="416" y="604" text-anchor="middle" class="ax" style="fill:var(--text)">Written</text><text x="698" y="604" text-anchor="middle" class="ax" style="fill:var(--text)">Good controls</text><text x="980" y="604" text-anchor="middle" class="ax" style="fill:var(--text)">From outside</text><text x="1262" y="604" text-anchor="middle" class="ax" style="fill:var(--text)">Original</text><text x="1544" y="604" text-anchor="middle" class="ax" style="fill:var(--text)">Direct</text></g>
<path d="M0 553.5H1680" stroke="var(--text)" stroke-width="3" />
```

Before I do it, try it in your head. Which one goes at the bottom? And which one goes at the top? [pause 2] [s1] At the bottom is what the controller told you. It's only talk. If it turns out to be wrong, you've got nothing to go back to. [s2] One step up is the controller's own spreadsheet. It's the same person, but now it's in writing, and that beats talk. Still, anybody can type a number into a spreadsheet. [s3] So the next step is Bear's customer ledger. It comes from a system, and you've tested the controls over that system, and they work. [s4] Now we leave the company. This is a scan of a letter that Panda signed, and it says what Panda owes. Somebody outside of Bear is telling you that. But it's only a scan, [s5] and the signed original is better than any copy of it. [s6] And at the top is Panda's reply. You wrote to Panda, and Panda wrote back to you. Nobody at Bear ever touched it. Now, the standards don't rank six papers for you. They give you [five] five comparisons, and each step up here is one of them. So when you have to pick between two pieces of evidence, ask what one of them has that the other one doesn't.

## It can fall (drops)

```screen
# Learn one new fact, and it drops
svg h=580
<column x="60" y="226" width="340" height="214" class="gray" />
<rect data-at="d1" data-fx="fade" data-hide="1" x="54" y="222" width="352" height="68" fill="#ffffff" />
<bar x="60" y="226" width="340" height="64" class="hatch" data-at="d1+0.2" data-fx="fade" data-hide="1" />
<text x="230" y="202" text-anchor="middle" font-weight="500">Bear's ledger</text>
<g data-at="d1" data-fx="fade"><text x="230" y="498" text-anchor="middle">The controls</text><text x="230" y="540" text-anchor="middle">do not work</text></g>
<rect data-at="d1+0.2" data-fx="fade" data-hide="1" x="56" y="290" width="348" height="5" fill="var(--text)" />
<column x="660" y="60" width="340" height="380" class="gray" />
<rect data-at="d2" data-fx="fade" data-hide="1" x="654" y="56" width="352" height="134" fill="#ffffff" />
<bar x="660" y="60" width="340" height="130" class="hatch" data-at="d2+0.2" data-fx="fade" data-hide="1" />
<text x="830" y="36" text-anchor="middle" font-weight="500">Panda's reply</text>
<g data-at="d2" data-fx="fade"><text x="830" y="498" text-anchor="middle">It went to the</text><text x="830" y="540" text-anchor="middle">controller first</text></g>
<rect data-at="d2+0.2" data-fx="fade" data-hide="1" x="656" y="190" width="348" height="5" fill="var(--text)" />
<column x="1260" y="60" width="340" height="380" class="gray" />
<rect data-at="d3" data-fx="fade" data-hide="1" x="1254" y="56" width="352" height="234" fill="#ffffff" />
<bar x="1260" y="60" width="340" height="230" class="hatch" data-at="d3+0.2" data-fx="fade" data-hide="1" />
<text x="1430" y="36" text-anchor="middle" font-weight="500">Panda's reply</text>
<g data-at="d3" data-fx="fade"><text x="1430" y="498" text-anchor="middle">Bear's CEO</text><text x="1430" y="540" text-anchor="middle">owns Panda</text></g>
<rect data-at="d3+0.2" data-fx="fade" data-hide="1" x="1256" y="290" width="348" height="5" fill="var(--text)" />
<path d="M0 441.5H1680" stroke="var(--text)" stroke-width="3" />
```

But these are rules of thumb. They have exceptions, and a good paper can drop. [d1] Say you find out that the controls over the ledger don't work. Then anybody could have changed it, and now it's no better than that spreadsheet. [d2] Or say that Panda's reply went to Bear's controller, and the controller handed it to you. It's still from outside, but you didn't get it directly, and you can't be sure that nobody touched it. [d3] Or say that Bear's {CEO|C E O} owns Panda. Then the company that's answering isn't independent of the company that you're asking about. Notice that the number on the paper never changed. What changed is who's behind it, or how it got to you. You're not expected to be an expert in spotting forgeries. But if something makes you doubt a document, you have to look into it.

## The best paper, and the wrong question (relevant)

```screen
# Even the best paper answers only its own question
table You want to know | The assertion | Does Panda's reply tell you?
- @q1 Is the debt real? | Existence | @a1 Yes
- @q2 Can Panda pay it? | Valuation | @a2 No
- @q3 Did Bear leave a customer out? | Completeness | @a3 No
note @next For valuation, look at two other things ;; Cash received after year-end, and Bear's allowance
```

So Panda's reply is at the top. Does that mean you're finished with this balance? Let's ask it some questions. [q1] Is the debt real? [a1] Yes. Panda says so, and that's strong evidence that the receivable exists. [q2] Can Panda pay it? [a2] It doesn't say. You can owe somebody $240,000, admit it in writing, and not have a dollar in the bank. [q3] And did Bear forget to record some other customer? [a3] You can't tell from a letter to this one. This is where relevance comes in. The most reliable paper in the world is no use for a question that it doesn't answer. And strong evidence about one assertion never makes up for having none about another. [next] So for valuation, you'd look at the cash that came in after year-end, and at Bear's allowance for credit losses.

## How much is enough? (enough)

```screen
# When do you need more?
[left 42]
image pile 4:3 ;; A smiling controller adds one more stack to the tall pile of printouts on an auditor's desk
[right]
table What you have | What to do
- @risk Higher risk | Get more
- @weak Weaker evidence | Get more
- @same More of the same printouts | @same1 Look elsewhere
- @cost One good test, but costly | @cost1 Do it
```

That leaves the other word, sufficient. How much is enough? [risk] When the risk is higher, you need more. [weak] When the evidence is weaker, you need more, too. But more of what? [same] Say the controller prints you ten more pages. [same1] That doesn't get you anywhere, because a pile of weak paper is still weak. So look for something better. [cost] And what about money? You're allowed to think about it. If two tests are about equally good, go ahead and do the cheaper one. But if there's only one test that works, [cost1] you do it. The fact that it's expensive isn't a reason to skip it.

## Three pairs (try)

```screen
# Which one would you rather have?
[left 66]
table tight  | This one | Or this one
- @t1 1 | <A bank statement from the client | <The same one, straight from the bank
- @t2 2 | <A bill that the client wrote | <A bill that a supplier sent it
- @t3 3 | <A manager says the goods are there | <You go and look at the goods
[right]
countdown
--- @done
# It was the second one every time
table The better one | What it has that the other one does not
- @r1 The statement straight from the bank | @w1 It is direct
- @r2 The supplier's bill | @w2 It is from outside
- @r3 The goods that you saw yourself | @w3 It is direct, and it is not just talk
```

Your turn. Here are three pairs. [t1] A bank statement that the client gave you, or the same statement straight from the bank. [t2] A bill that the client wrote, or a bill that a supplier sent to the client. [t3] A manager tells you that the goods are in the warehouse, or you go and look. For each pair, pick one, and say why. [stop] Stop the video here, and work it out. [pause 8] [done] It's the second one every time, but the reasons are different. [r1] With the bank statement, both of them come from the bank. [w1] But only one of them came to you directly. [r2] With the bills, [w2] the supplier's comes from outside the company. [r3] And with the goods, [w3] you saw them with your own eyes. You didn't have to take anybody's word for it.

## Before you answer (recap)

```screen
# Ask these before you rely on a paper
recap
- @r1 Does it answer my question? | If not, stop there
- @r2 Who made it? | Better from outside
- @r3 How did it reach me? | Better directly
- @r4 What form is it in? | Better written, and original
```

Let's put that together. [r1] First ask if it answers your question at all, because if it doesn't, nothing else matters. [r2] Then ask who made it. Outside is better than inside, and if it's from inside, good controls help. [r3] Ask how it got to you, because direct is better than secondhand. [r4] And ask what form it's in. Written beats spoken, and an original beats a copy.

## One from the book (question)

Here's one from the chapter. This time, the client owes the money. It's Kodiak Partners, and it borrowed $800,000 from a bank. You want the best evidence of what it still owes, and on what terms. For each choice, ask what's missing. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of these never passes through Kodiak
[left 40]
table tight What the bank's reply has |
- @k1 From outside | Yes
- @k2 Direct | Yes
- @k3 In writing | Yes
- @k4 An original | Yes
[right]
answers
- @ok A confirmation sent by the bank directly to the auditor
- @x1 A copy of the signed note agreement kept in Kodiak's legal files ;; A copy, and it says nothing about changes since
- @x2 The controller's oral explanation of the balance and the terms ;; Only talk
- @x3 The amortization schedule prepared by Kodiak's treasury staff ;; Made inside Kodiak
```

[ok] It's the bank's reply. [k1] It's from outside the company, [k2] it comes straight to you, [k3] it's in writing, [k4] and it's an original. It has everything that we looked for. [x1] The signed note is the one that might have fooled you. It's a good paper, but it's a copy from Kodiak's own files. And it tells you what Kodiak agreed to on day one, not what it's paid since then, or whether the terms have changed. [x3] The amortization schedule was made by Kodiak's own staff, so it's only as good as what they put into it. [x2] And the controller's explanation is only talk.

## Where to go next (outro)

So next time everything agrees, ask where it all came from. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll take a sales journal and a pile of shipping papers, and you'll see that where a test starts decides what it can find. [date] See you there.
