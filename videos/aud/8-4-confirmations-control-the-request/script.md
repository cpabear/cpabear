---
number: 8.4
title: Confirmations 1: // keep control of the request
subtitle: Who writes to the bank, and who opens the reply
bear: star
question: MCQ-AUD-00570
links: External Confirmations: the chapter, practice questions, and simulations
---

## The letter from the bank (hook)

```screen
# The auditors had a letter from the bank
[left 50]
image letter 4:3 ;; An auditor at a desk holding an official-looking letter up to the light, with a telephone and an open file beside it
[right]
table tight Parmalat, 2002 |
- @sub In the account | About $4.9 billion
- @bank At | Bank of America
- @proof The evidence | A confirmation
note @fake! The SEC alleged ;; No account, and a forged letter
```

Parmalat was a big Italian dairy company. Its 2002 statements included an account that belonged to a subsidiary, [sub] with about $4.9 billion in cash and securities. [bank] It was supposed to be at Bank of America in New York. [proof] And the subsidiary's auditors had a confirmation that said so. [fake] Then in 2003, the SEC sued Parmalat. It alleged that the account didn't exist, and that the confirmation had been forged. So a letter from the bank isn't enough. How do you know that it's from the bank? [title] In this video, we'll follow one request from your desk to a bank and back, and find every place where somebody else could get a hand on it.

## Straight to you (direct)

```screen
# Two papers from the same bank
svg h=500
<g data-at="stmt"><icon name="landmark" x="240" y="30" size="72" /><icon name="factory" x="840" y="30" size="72" /><icon name="user" x="1440" y="30" size="72" /></g>
<g data-at="stmt" data-fx="fade"><path d="M340 66H730M710 52L730 66L710 80" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="hand" data-fx="fade"><path d="M940 66H1330M1310 52L1330 66L1310 80" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="stmt"><text x="240" y="156" text-anchor="middle" class="ax">The bank</text><text x="840" y="156" text-anchor="middle" class="ax">Kodiak</text><text x="1440" y="156" text-anchor="middle" class="ax">You</text></g>
<text data-at="stmt" x="535" y="38" text-anchor="middle">Bank statement</text>
<path class="gr" d="M0 240H1680" />
<g data-at="conf"><icon name="landmark" x="240" y="330" size="72" /><icon name="user" x="1440" y="330" size="72" /></g>
<g data-at="conf" data-fx="fade"><path d="M340 366H1330M1310 352L1330 366L1310 380" fill="none" stroke="var(--green)" stroke-width="6" stroke-linejoin="round" /></g>
<g data-at="conf"><text x="240" y="456" text-anchor="middle" class="ax">The bank</text><text x="1440" y="456" text-anchor="middle" class="ax">You</text></g>
<text data-at="conf" x="835" y="338" text-anchor="middle">Confirmation</text>
```

Your client is Kodiak Partners, and it says that it has $800,000 at Black Bear Bank. [stmt] You could look at the bank statement. That was written by the bank, so it's not bad. [hand] But it went to Kodiak first, and Kodiak gave it to you. Somebody there could've changed it. [conf] A confirmation skips that stop. It's a written answer that comes from somebody outside the company, directly to the auditor. There are two parts to that, and you need both. It has to come from outside, and it has to come straight to you. If it stops at Kodiak on the way, you've lost the thing that made it better.

## A very helpful controller (path)

```screen
# Four places where a client could step in
svg h=590
<arrow x="60" y="20" width="1560" class="green" data-at="ctl" text="You control the whole trip" />
<trail y="288" stops="p1 200, p2 627, p3 1053, p4 1480" />
<g data-at="p1"><icon name="clipboard-list" x="200" y="196" size="52" /><text class="sm" x="200" y="352" text-anchor="middle">Pick the<tspan x="200" dy="42">balance</tspan></text></g>
<g data-at="p2"><icon name="search" x="627" y="196" size="52" /><text class="sm" x="627" y="352" text-anchor="middle">Find the<tspan x="627" dy="42">address</tspan></text></g>
<g data-at="p3"><icon name="mail" x="1053" y="196" size="52" /><text class="sm" x="1053" y="352" text-anchor="middle">Send the<tspan x="1053" dy="42">request</tspan></text></g>
<g data-at="p4"><icon name="folder-check" x="1480" y="196" size="52" /><text class="sm" x="1480" y="352" text-anchor="middle">Get the<tspan x="1480" dy="42">reply</tspan></text></g>
<path class="gr" d="M0 448H1680" />
<text data-at="o1" x="200" y="520" text-anchor="middle" class="ax sm">"Skip that one,<tspan x="200" dy="42">it's tiny."</tspan></text>
<text data-at="o2" x="627" y="520" text-anchor="middle" class="ax sm">"I have the<tspan x="627" dy="42">address."</tspan></text>
<text data-at="o3" x="1053" y="520" text-anchor="middle" class="ax sm">"I'll drop it<tspan x="1053" dy="42">in the mail."</tspan></text>
<text data-at="o4" x="1480" y="520" text-anchor="middle" class="ax sm">"The reply<tspan x="1480" dy="42">came here."</tspan></text>
```

So let's send one. Kodiak's controller is named Ash, and Ash is very helpful. [p1] First, you pick the balance. [o1] "Oh, you can skip that one," says Ash. "It's tiny." No. You decide what gets confirmed. [p2] Then you need an address. [o2] "I have it right here." You can take it, but you check it yourself. We'll come back to that. [p3] Then you send it. [o3] "I'm going to the post office anyway." No, thank you. If Ash mails it, Ash can change it, or never mail it at all. [p4] And then the reply. [o4] "It came to our office. Here you go." That one's no good. It has to come to you. Ash may be completely honest. But if you can't rule out that somebody got in the way, the reply isn't worth much. [ctl] So you keep control, from the first step to the last.

## Whose address is this? (address)

```screen
# One of these is not the bank
[left 50]
doc From Kodiak's list
- Bank | Black Bear Bank
- Contact | Audit desk
- (hl@odd) Email | blackbear-bank.net
[right]
doc From the bank's website
- Bank | Black Bear Bank
- Contact | Audit desk
- @real Email | blackbearbank.com
[full]
text @who If you had used the first one, **who would have answered**?
```

Here's the address that Ash gave you. It looks fine. So you go to the bank's website, and you look for yourself. [real] It's one word, dot com. [odd] Ash's version has a hyphen, and it ends in dot net. Maybe it's an old address, or a typo. Or maybe somebody at Kodiak set it up last week. [who] If you'd written to that one, who would've answered you? So always check the address somewhere that the client doesn't control. Now, is there anything that the client can do? Yes. A bank usually won't talk to you without its customer's permission, so Kodiak signs the request. It just doesn't send it. And if you use an online service for this, as most auditors do with banks, you check that service's controls, too.

## Three ways to ask (forms)

```screen
# Three ways to ask a customer
svg h=470
<rect x="0" y="0" width="520" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="580" y="0" width="520" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1160" y="0" width="520" height="350" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="blank"><text x="40" y="74">You owe Kodiak:</text><text x="40" y="162">$</text><path d="M72 168H330" stroke="var(--quiet)" stroke-width="3" /><text x="40" y="286" class="ax">Please fill it in.</text></g>
<g data-at="full"><text x="620" y="74">You owe Kodiak:</text><text x="620" y="162">$42,000</text><text x="620" y="286" class="ax">Do you agree?</text></g>
<g data-at="neg"><text x="1200" y="74">You owe Kodiak:</text><text x="1200" y="162">$42,000</text><text x="1200" y="286" class="ax">Reply only if it's wrong.</text></g>
</g>
<text data-at="blank" x="0" y="430" font-weight="500">Positive, blank</text>
<text data-at="full" x="580" y="430" font-weight="500">Positive, filled in</text>
<text data-at="neg" x="1160" y="430" font-weight="500">Negative</text>
--- @cmp
# The harder it is to answer, the more it tells you
table  | Blank | Filled in | Negative
- @g1 How reliable? | Best | Good | Weakest
- @g2 How many reply? | Fewer | More | Only if they disagree
- @g3 No reply means | Follow up | Follow up | Taken as a yes
```

Now, the letter itself. Say that you're writing to Kodiak's customers. You have three ways to ask. [blank] You can leave the amount blank, and let the customer fill it in. [full] You can write in what Kodiak's books say, and ask if they agree. Both of those are positive confirmations. You want an answer either way. [neg] Or you can say, write back only if this is wrong. That's a negative confirmation. [cmp] Which one's best? [g1] The blank one. The customer has to go and look. With the filled-in one, a busy person might just sign it. [g2] But a blank one is more work, so fewer people send it back. [g3] And look at what happens when nobody answers. With a positive one, you follow up. With a negative one, you treat it as a yes. But did the customer check it and agree? Or did it go in the trash? You can't tell.

## When silence is enough (neg)

```screen
# When can negative ones stand alone?
[left 58]
list ticks
- (v@n1) @n1 The risk is low, and the controls work
- (v@n2) @n2 There are many small balances, all alike
- (v@n3) @n3 You expect very few mistakes
- (v@n4) @n4 People have no reason to ignore them
[right]
note @ai Nonissuer (AICPA) ;; Only if all four are true
note @pc Issuer (PCAOB) ;; Never by themselves
```

So when can you use negative ones? They're cheap, and with thousands of tiny balances, they make sense. For a company that isn't public, they can be your only test of the balances, but only if four things are true. [n1] The risk is low, and you've tested the controls. [n2] There are a lot of small balances that look alike. [n3] You don't expect many mistakes. [n4] And you don't know of any reason that people would ignore them. [ai] It takes all four. [pc] For a public company, the PCAOB doesn't let negative ones stand alone at all. You have to do something else, too.

## Do you have to confirm? (must)

```screen
# Do you have to send them?
table  | Nonissuer (AICPA) | Issuer (PCAOB)
- @rec Receivables | @recA Yes, unless... | @recP Yes, or direct access
- @cash Cash | @cashA Not required yet | @cashP Yes, or direct access
--- @un
# Three reasons not to confirm a nonissuer's receivables
list numbers
- @u1 They are immaterial ;; Too small to matter
- @u2 It would not work ;; These customers never reply
- @u3 The risk is low ;; And other tests cover it
text @doc Write down which one it is, and why.
```

Do you have to confirm at all? It depends on the client. [rec] Start with receivables. [recA] For a company that isn't public, the answer's yes, unless you have a reason not to. I'll show you those in a second. [recP] For a public company, you confirm, or you use direct access. That means that you, not the client, go into the bank's or the customer's records and look. And if neither one is possible for the receivables, you do other tests. [cash] Now cash. [cashP] For a public company, it's the same. [cashA] For the others, there's no rule yet, even though almost everybody does it. A new standard adds one, for years ending on or after December 15, 2028. [un] So when can you skip the receivables? [u1] When they're immaterial. [u2] When it wouldn't work, because you know that these customers don't reply. [u3] Or when the risk is low, and your other tests take care of it. [doc] And you have to document your reason.

## Find the weak links (try)

```screen
# Which two would make you start over?
[left 62]
list numbers
- @t1 Kodiak signs the request
- @t2 Ash hands the envelope to the mail carrier
- @t3 You call a number from the bank's website
- @t4 Ash forwards the bank's reply to you
[right]
countdown
--- @done
# Two of them went through Ash
table What happened | Is it fine? | Why
- @d1 Kodiak signs the request | @d1 Yes | @d1 It gives permission
- @d2 Ash mails it | @d2 No | @d2 You send it yourself
- @d3 You call the bank | @d3 Yes | @d3 You found the number
- @d4 Ash forwards the reply | @d4 No | @d4 It comes straight to you
```

Your turn. Here are four things that happened with Kodiak's confirmations. [t1] Kodiak signed the request. [t2] Ash handed the envelope to the mail carrier. [t3] You called the bank, at a number from its website. [t4] And the bank emailed its answer to Ash, who sent it on to you. Two of them would make you start over. Which two? [stop] Stop the video here, and work it out. [pause 8] [done] [d1] The signature is fine. The bank needs Kodiak's permission. [d2] The envelope isn't, even if you wrote the letter. [d3] The phone call is fine, because you found the number on your own. [d4] And the reply isn't. It stopped at Kodiak on its way to you.

## From start to finish (recap)

```screen
# The client gives permission, and nothing else
recap
- @r1 You choose what to confirm | Not the client
- @r2 You check the address | Somewhere the client cannot change
- @r3 You send it | Blank, filled in, or negative
- @r4 You get the reply | It never stops at the client
```

So that's the whole trip. [r1] You choose the balance. [r2] You check the address, in a place that the client can't change. [r3] You send the request, in the form that fits the risk. [r4] And the reply comes straight back to you. The client gives permission, and that's all.

## One from the book (question)

Here's one from the book. It's about Grizzly Inc.'s receivables. There's a big new customer, a strange address, and a controller who'd like to save you some time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who could be at that post office box?
[left 38]
list
- @c1 A large new customer
- @c2 A box near the client's office
- @c3 A controller who offers to mail it
[right]
answers
- @ok Verify the customer's address... ;; Outside Grizzly's control
- @x1 Send the request to the address... ;; Permission is not proof
- @x2 Accept the controller's offer... ;; Then it can be changed
- @x3 Ask Grizzly's sales manager... ;; Still inside Grizzly
```

[c1] A big new customer, [c2] with a post office box in the same city as Grizzly's own office. Anybody could rent that box. [c3] And somebody at Grizzly wants to mail the requests. [ok] So you check the address with a source outside of Grizzly, before anything goes out. [x1] Grizzly did give permission, but that doesn't tell you who's at the address. [x2] If the controller mails it, it doesn't matter that you wrote it and signed it. You've lost control. [x3] And the sales manager works for Grizzly, too, so you'd be asking the same company twice.

## Where to go next (outro)

So the next time that somebody offers to mail it for you, say thank you, and mail it yourself. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, the replies come in. Some agree, some don't, and one comes back unopened. [date] See you there.
