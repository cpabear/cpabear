---
number: 9.12
title: What the logs show
subtitle: From separate alerts to one correlated attack timeline
bear: isc
voice: Rob
spoken: shine
strip: IDS vs. IPS | Detection | SIEM | Integrity
links: Security Mitigation: the chapter, practice questions, and a simulation
---

## Why logs alone detect nothing (hook)

```screen
# A log that __@ti1 nobody reads__ detects nothing
[left 38]
image siem-log-radar 1:1 w=460
[right]
big Detective visibility
list plain
- @rec Firewalls, servers, and apps // write __@b1 thousands of log lines__
- @sep Separate logs hide attacks whose // steps look __@b2=yellow routine alone__
- @act Log analysis works only when // tools correlate and __@b3* people act__
--- @three
# __@ti2 Three monitoring layers__ working together
cards h=205
- @c1 ![alarm-watch] __@c1+0.2 IDS__ ;; Intrusion detection: // passive alerts
- @c2 ![firewall-shield-wall] __@c2+0.2 IPS__ ;; Intrusion prevention: // inline blocking
- @c3 ![siem-log-radar] __@c3+0.2 SIEM__ ;; Central log correlation // and protected evidence
text @job Read the logs like an auditor to trace __@job+0.3* a multi-step attack__
```

Preventive locks keep most intruders out, but you still need to see when someone slips past them. [rec] Firewalls, servers, and endpoints write [b1] thousands of log lines every hour, tracking logins, permission edits, and file copies. [ti1] Yet a log that nobody reads detects nothing. [sep] Modern attacks cross several systems, so each step looks [b2] routine in its own log. [act] Monitoring works only when tools correlate those clues and [b3] trained people act on them. [three] Today we connect [ti2] three monitoring layers. [c1] First, an intrusion detection system, or IDS, which watches traffic and raises alerts. [c2] Second, an intrusion prevention system, or IPS, which sits inline and blocks attacks automatically. [c3] Third, a security information and event management system, or SIEM, which gathers logs centrally, protects their integrity, and links clues into one alert. [job] Then we read a multi-step attack straight from correlated log entries. [title] In this video, we compare [idsips] IDS against IPS, weigh [methods] signature versus anomaly detection, and see how a [siem] SIEM correlates logs. Then we [readlog] read an attack timeline from real log entries, protect [integrity] log integrity and clocks, and review [audit] what an auditor checks.

## IDS vs. IPS: alert or block (idsips)

```screen
strip 1
# __@ti1 Placement__ decides whether traffic stops or passes
svg h=420
<text x="0" y="34" font-weight="500" data-at="ids">IDS: passive copy (detective control)</text>
<g data-at="ids" data-fx="fade"><icon name="network" x="95" y="72" size="56" /><text x="95" y="162" text-anchor="middle" class="sm">Traffic</text></g>
<road y="100" from="200" to="1150" data-at="ids" />
<g data-at="ids" data-fx="fade"><icon name="server" x="1265" y="72" size="56" /><text x="1265" y="162" text-anchor="middle" class="sm">Server</text></g>
<path d="M675 104V144" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="6 6" data-at="tap" data-fx="fade" />
<g data-at="tap" data-fx="fade"><icon name="bell" x="675" y="148" size="52" /><text x="860" y="186" class="sm" hl="tap">IDS alerts team</text></g>
<wave y="226" data-at="ips" />
<text x="0" y="284" font-weight="500" data-at="ips">IPS: inline gate (preventive control)</text>
<g data-at="ips" data-fx="fade"><icon name="network" x="95" y="320" size="56" /><text x="95" y="410" text-anchor="middle" class="sm">Traffic</text></g>
<road y="348" from="200" to="555" class="green" data-at="ips" />
<g data-at="blk" data-fx="fade"><icon name="shield" x="675" y="320" size="56" class="green" /><text x="675" y="410" text-anchor="middle" class="sm" hl="blk">IPS drops bad</text></g>
<road y="348" from="795" to="1150" class="green" data-at="good" />
<g data-at="good" data-fx="fade"><icon name="server" x="1265" y="320" size="56" class="green" /><text x="1265" y="410" text-anchor="middle" class="sm">Server</text></g>
--- @trade
strip done 1 @t4 Detective vs. preventive
# Each tool carries __@ti2 its own main risk__
buckets h=180
- @d1 ![alarm-watch] __@d1+0.2* IDS: detective__
  - @d2 Watches a copy; // __@d2+0.2 never blocks__ traffic
  - @d3 Risk: alerts that // __@d3+0.3=yellow* nobody acts on__ in time
- @p1 ![firewall-shield-wall] __@p1+0.2* IPS: preventive__
  - @p2 Sits inline; __@p2+0.2 drops attacks__ // automatically
  - @p3 Risk: __@p3+0.3=yellow* false positives__ // blocking good traffic
```

Start at the network wire, where two sound-alike controls do very different jobs. [ti1] Placement decides everything. [ids] An intrusion detection system, or IDS, is passive: traffic flows straight to the server while a copy peels off to the sensor. [tap] When the IDS spots suspicious traffic, it alerts security staff to investigate, without blocking the packet. [ips] An intrusion prevention system, or IPS, sits inline, directly in the traffic path. [blk] When it recognizes an attack, it drops the traffic automatically [good] so only clean packets reach the server. [trade] That sets up [ti2] a core exam distinction. [d1] Because an IDS detects and alerts, it is primarily a detective control. [d2] If an IT director blames an IDS for failing to stop a breach, remember an IDS never blocks traffic. [d3] Its main risk is alerts piling up that nobody works in time. [p1] Because an IPS detects and [p2] blocks an attack in progress, its primary classification is preventive. [p3] Its main risk is the flip side: false positives that accidentally drop legitimate customer orders or employee sessions. [t4] Choosing between them is choosing which risk fits the system.

## Signature vs. anomaly detection (methods)

```screen
strip 2
# IDS and IPS engines: __@ti1 signatures__ vs. __@ti2 anomalies__
buckets h=175
- @sig ![checklist] __@sig+0.2* Signature-based__
  - @s1 Matches known attack patterns
  - @s2 Few false alarms on known threats
  - @s3 Misses __@s3+0.2=yellow* zero-day attacks__
- @ano ![search] __@ano+0.2* Anomaly-based__
  - @a1 Learns normal baseline behavior
  - @a2 Catches __@a2+0.2* new zero-day attacks__
  - @a3 Adds __@a3+0.2=yellow* more false positives__
--- @err
strip done 2 @kod Catch zero-days
# __@ti3 False positives__ vs. __@ti4 false negatives__
cards h=195
- @fp ![clear] __@fp+0.2* False positive__ ;; Good traffic flagged: // IDS noise or __@fp2 IPS blocks__
- @fn ![vague] __@fn+0.2* False negative__ ;; Real attack missed: // intruder slips __@fn2=yellow right through__
text @kod Kodiak Corp. faces zero-days: hourly signature updates __@k2=yellow still miss them__
```

Both IDS and IPS use two detection engines: [ti1] signature-based and [ti2] anomaly-based. [sig] Signature-based detection [s1] compares traffic against known attack patterns. [s2] It runs fast and produces few false alarms on familiar threats. [s3] Its blind spot is zero-day attacks: new techniques no vendor has written a signature for yet. [ano] Anomaly-based detection works differently. [a1] It learns normal baseline traffic and [a2] flags unusual departures, catching some brand-new zero-day attacks. [a3] The trade-off is more false positives whenever legitimate traffic spikes. [err] Keep the two error types clear. [fp] A [ti3] false positive is a false alarm on normal activity: alert fatigue on an IDS, or [fp2] blocked legitimate users on an inline IPS. [fn] A [ti4] false negative is a missed attack, letting an intruder walk [fn2] right through silently. [kod] Picture Kodiak Corp., whose IDS uses signatures updated daily while attackers deploy zero-day exploits. Updating signatures hourly or switching to an inline IPS with the same signatures [k2] still misses zero-days. Adding anomaly-based detection closes that gap if Kodiak accepts extra false alarms.

## How a SIEM correlates separate logs (siem)

```screen
strip 3
# A __@ti1 SIEM__ turns scattered logs into one alert
[left 38]
image siem-log-radar 1:1 w=460
[right]
big Security Information & Event Management
list numbers
- @c1 __@c1+0.2* Collect__: gather logs from // firewalls, VPNs, servers, and apps
- @c2 __@c2+0.2* Normalize__: put every source // into one common format
- @c3 __@c3+0.2* Correlate__: link events across // systems to spot __@pat one pattern__
--- @three2
# Routine in isolation, __@ti2 obvious together__
cards h=190
- @l1 ![keys] __@l1+0.2 VPN log__ ;; Six failed logins abroad, // then one success
- @l2 ![servers] __@l2+0.2 File server log__ ;; 4.2 gigabytes copied // from payroll share
- @l3 ![phonecall] __@l3+0.2 Email gateway__ ;; Large encrypted archive // sent outside
text @one Separate daily log reviews __@one+0.3=yellow miss the chain__; __@one2* SIEM correlation__ links all three
```

Attackers often skip exploits altogether and sign in with stolen credentials. That is why companies deploy a [ti1] security information and event management system, or SIEM. It runs three steps continuously. [c1] First, collect logs from firewalls, VPNs, identity servers, file servers, and endpoints in one place. [c2] Second, normalize those different formats into one common schema so rules can compare fields. [c3] Third, correlate events across systems to raise one high-priority alert when clues form [pat] an attack pattern. [three2] Watch why separate logs hide what [ti2] correlation catches immediately. [l1] In Kodiak Corp.'s VPN log, six failed logins from abroad followed by one success looks like a tired traveler mistyping a password. [l2] In the file server log, copying 4.2 gigabytes from payroll looks like a routine backup. [l3] In the email gateway log, sending an encrypted archive looks like client mail. [one] Reviewing each system's log daily or storing logs for seven years still inspects each clue in isolation. Only [one2] SIEM correlation links all three into one stolen-account alert while the theft is happening.

## Reading an attack from the logs (readlog)

```screen
# __@ti1 Six correlated lines__ tell the whole overnight story
code Correlated SIEM log: Kodiak Corp.
- @e1 02:11:04 VPN  FAIL user=j.chen src=185.x (6x)
- @e2 02:13:22 VPN  OK   user=j.chen src=185.x
- @e3 (hl@e3) 02:18:45 AD   ADD  user=svc_bak grp=Admin
- @e4 02:24:10 FILE READ /payroll/* 4.2GB
- @e5 (hl@e5) 02:27:51 LOG  CLEAR SecurityLog host=FS02
- @e6 (hl@e6) 02:27:53 SIEM ALERT Priority-1 AttackChain
--- @tl
strip done 3 @why Valid password beat IPS
# Mapping __@ti2 each log line__ to its attack stage
timeline 0..20 pad=0
- @t1 1 w=340 __@t1+0.2 02:11-02:13__ ;; Gaining access // via stolen VPN login
- @t2 6.8 ^ w=360 __@t2+0.2 02:18__ ;; Maintaining access // __@t2b new Admin svc_bak__
- @t3 12.6 w=340 __@t3+0.2 02:24__ ;; Data theft // __@t3b 4.2GB payroll read__
- @t4 18.2 ^ w=340 __@t4+0.2 02:27__ ;; Covering tracks // __@t4b=yellow local log cleared__
text @why Valid VPN password beat IPS; __@why2* SIEM correlation__ caught the chain
```

Now read an actual attack straight from Kodiak Corp.'s SIEM. [ti1] Six correlated lines across 17 minutes tell the entire story. [e1] At 2:11 a.m., the VPN logs six failed sign-ins for j dot chen from an unfamiliar foreign address. [e2] At 2:13, the seventh try succeeds. [e3] Five minutes later, Active Directory logs a new account named svc underscore bak added to the Admin group. [e4] Six minutes after that, the session reads 4.2 gigabytes from the payroll share on file server FS02. [e5] At 2:27:51, someone clears the local Security Log on FS02. [e6] Two seconds later, the SIEM fires a Priority-1 attack-chain alert. [tl] Map [ti2] each line onto the attack timeline. [t1] The foreign VPN login is gaining access with a stolen password. [t2] Creating [t2b] hidden admin account svc underscore bak is maintaining access so resetting j dot chen's password will not lock the intruder out. [t3] Copying [t3b] 4.2 gigabytes of payroll data is the theft. [t4] Clearing the local log is [t4b] covering tracks. [why] Notice why the perimeter IPS missed it: a valid VPN password matched no attack signature. [why2] SIEM correlation caught the chain across systems.

## Protecting log integrity and clocks (integrity)

```screen
strip 4
# Whoever controls a server __@ti1 controls its local logs__
[left 38]
image locked-files 1:1 w=460
[right]
big Why local logs fail as evidence
list plain
- @adm Attackers and rogue admins // delete __@a2=yellow local logs first__
- @ret Longer local retention __@r2=yellow fails__: // admins still erase them
- @enc Encrypting local files __@e2=yellow fails__: // admins still delete them
--- @four
strip done 4 @ntp Central + immutable + NTP
# __@ti2 Four controls__ that keep logs trustworthy
cards h=185
- @f1 ![safe] __@f1+0.2* Central & immutable__ ;; Forward live to SIEM; // __@f1b write-once storage__
- @f2 ![calendar] __@f2+0.2* Synced clocks (NTP)__ ;; Network Time Protocol // aligns __@f2b one timeline__
- @f3 ![alarm-watch] __@f3+0.2* Retain & alert__ ;; Keep months of logs; // alert on __@f3b log clearing__
text @seg Segregation rule: __@seg+0.3* server and DB admins__ cannot edit the central SIEM
```

Look back at 2:27:51: the intruder wiped the local security log on file server FS02. [ti1] Whoever holds administrator rights on a server controls any log stored only there. [adm] Both outside attackers covering tracks and dishonest insiders hiding misuse erase [a2] local logs first. [ret] Skip two tempting wrong answers on the exam: keeping local logs for 24 months [r2] still lets an admin delete them. [enc] Even encrypting local log files [e2] fails, because an admin with root rights deletes an encrypted file just as easily. [four] [ti2] Four controls preserve logs as reliable evidence. [f1] First, forward every entry the instant it is written to a central SIEM on [f1b] write-once immutable storage, or hash daily logs so tampering shows immediately. [seg] Pair that with segregation of duties: server and database administrators must have zero rights to alter or delete the central store. [f2] Second, synchronize every system clock with Network Time Protocol, or {NTP|N T P}, so gateway, firewall, and server timestamps line up in [f2b] one accurate order. [f3] Third and fourth, retain logs long enough to investigate breaches found months later, and trigger alerts whenever [f3b] a log is cleared or a server stops forwarding. [ntp] Because FS02 forwarded live, Kodiak kept every single line.

## What an auditor checks in logging (audit)

```screen
strip off
# __@ti1 Four audit checks__ before trusting a SIEM
[left 38]
image audit 1:1 w=460
[right]
big SOC 2 & security log review
list numbers
- @a1 __@a1+0.2* Completeness__: do all in-scope // systems forward to the SIEM?
- @a2 __@a2+0.2* Segregation__: can server or DB // admins alter central logs?
- @a3 __@a3+0.2* Time & retention__: NTP synced // and policy retention met?
- @a4 __@a4+0.2* Review & action__: are alerts // investigated and documented?
--- @chk
# Sample review: __@ti2 two gaps__ at Kodiak Corp.
doc Kodiak Corp. ;; SIEM & log integrity review
- @k1 VPN and Active Directory | Forwarded live, NTP synced
- @k2 File server FS02 | Forwarded live; clear alert fired
- @k3 (hl@k3) Database server DB01 | Local logs only; admins can delete
- @k4 (hl@k4) HR server HR01 | Clock drifted 14 minutes off NTP
text @ver Evidence rule: __@ver+0.3* investigate and document__ alerts, or logging fails
```

Put on your CPA hat. Before relying on logging in a security assessment or SOC 2 audit, check [ti1] four things. [a1] First, completeness: compare the asset inventory to the SIEM feed list to verify every in-scope server forwards logs. [a2] Second, segregation: confirm server and database admins cannot edit or delete central logs. [a3] Third, clock sync and retention: verify {NTP|N T P} aligns every server's clock and retention matches policy. [a4] Fourth, follow-up: inspect alert tickets to confirm staff actually investigated alerts and documented the resolution. [chk] A quick sample at Kodiak Corp. uncovers [ti2] two classic findings. [k1] The VPN and Active Directory forward live with synced clocks, [k2] and file server FS02 fired its log-clear alert properly. [k3] But database server DB01 writes logs locally where database admins can delete them, breaking integrity. [k4] And HR server HR01 drifted 14 minutes off {NTP|N T P}, scrambling any cross-system timeline involving HR. [ver] Both require remediation alongside documented alert follow-up, because an unworked alert is no better than an unread log.

## What the logs show, on one screen (recap)

```screen
# Detection, correlation, and trustworthy logs
recap
- @r1 :bell: IDS vs. IPS | @r1b IDS __@z1* alerts passively__; IPS __@z1b* blocks inline__
- @r2 :search: Detection | @r2b Signatures miss __@z2=yellow* zero-days__; anomalies add noise
- @r3 :activity: Errors | @r3b False positive __@z3* blocks good__; false negative __@z3b=yellow* misses attacks__
- @r4 :radar: SIEM | @r4b Collect, normalize, and __@z4* correlate__ across systems
- @r5 :lock: Integrity | @r5b Forward live to __@z5* immutable store__ admins cannot edit
- @r6 :clock: Clocks & action | @r6b Sync via __@z6* NTP__, retain per policy, and __@z6b work alerts__
```

Here is what the logs show, on one screen. [r1] Tell the sensors apart: [r1b] an IDS [z1] watches passively and alerts as a detective control, while an IPS [z1b] sits inline and blocks as a preventive control. [r2] Match the detection engine: [r2b] signatures catch known patterns cleanly but miss [z2] zero-days, while anomaly detection catches new behavior with more false alarms. [r3] Keep errors straight: [r3b] a false positive [z3] flags or blocks good traffic, while a false negative [z3b] lets a real attack slip through. [r4] A SIEM [r4b] collects, normalizes, and [z4] correlates logs across systems to expose multi-step attacks. [r5] Protect integrity by [r5b] forwarding entries live to [z5] an immutable central store server and database admins cannot touch. [r6] And finish the chain: [r6b] sync clocks with [z6] {NTP|N T P}, alert on log clearing, retain per policy, and [z6b] document alert investigations.

## Where to go next (outro)

Logs and sensors show what happens while systems run. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on security mitigation. [next] In the next video, we test defenses ahead of time with vulnerability scans, penetration tests, and remediation deadlines. [date] See you there.
