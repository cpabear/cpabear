---
number: 8.6
title: Cloud, IoT, and phones: // model the threats
subtitle: Three surfaces beyond the office, and how to map them
bear: globe
voice: Rob
spoken: shine
strip: Cloud | IoT | Phones | Model
links: Threats and Attacks: the chapter, practice questions, and a simulation
---

## Three surfaces beyond the office (hook)

```screen
# Your attack surface __@ti1 no longer stops at the door__
[left 38]
image soc-trust-boundary 1:1 w=460
[right]
big Beyond the office walls
list plain
- @move Data now lives in __@b1* the cloud__, // on __@b2* sensors__, and on __@b3* phones__
- @shift Every surface opens __@b4 new paths__ // and shifts __@b5 who controls what__
- @job A CPA maps risks before // picking __@b6* the right controls__
--- @three
# __@ti2 Three environments__, and one way to map them
cards h=210
- @c1 ![cloud-desk] __@c1+0.2 Cloud services__ ;; Shared hardware, // customer settings
- @c2 ![factory-machine] __@c2+0.2 IoT devices__ ;; Internet of Things // sensors and cameras
- @c3 ![phonecall] __@c3+0.2 Mobile & BYOD__ ;; Bring your own device, // outside the office
text @mod End with __@mod+0.3* threat modeling__: a structured plan for what can go wrong
```

Most companies once kept every system inside one locked building. Today, [ti1] the attack surface no longer stops at the front door. [move] Company data lives in [b1] the cloud, flows through [b2] connected sensors on the factory floor, and leaves the building on [b3] personal phones. [shift] Each surface opens [b4] new entry points and shifts [b5] who controls what. [job] As a CPA, you map those risks first so you pick [b6] the right controls. [three] We are examining [ti2] three surfaces. [c1] First, cloud environments, where one missed setting can expose every customer record. [c2] Second, the Internet of Things, or {IoT|I oh T}, where tiny cameras and sensors plug into your network. [c3] Third, mobile devices and bring your own device, or {BYOD|B Y O D}, where work email enters coffee shops and airports. [mod] Then we tie all three together with threat modeling, a structured way to spot what can go wrong before launch. [title] In this video, we cover [cloud] cloud risks, [iot] {IoT|I oh T} weaknesses, and [mobile] mobile and {BYOD|B Y O D} threats. Then we walk through [model] four threat modeling questions, [stride] three structured methods, and [ai] how AI reshapes the threat landscape.

## Cloud risks and shared gaps (cloud)

```screen
strip 1
# Cloud failures start with __@ti1 shared responsibility gaps__
[left 42]
image cloud-shared-layers 3:2 w=520
[right]
doc Kingfisher Industries ;; Cloud setup
- @gap Model | Infrastructure as a service
- @bk (hl@bk) Server backups | None: assumed provider did it
- @mis (hl@mis) Customer bucket | Publicly readable online
text @own Under shared responsibility, __@own+0.2* Kingfisher Industries__ owns its data and settings
--- @more
strip done 1 @ctl Monitor configs
# __@ti2 Five more cloud risks__ the exam tests
table tight Cloud risk | What goes wrong | Key control
- @r1 __@r1+0.2 Insecure APIs__ | Weak interfaces or __@k1 API keys__ | Strong auth & API tests
- @r2 __@r2+0.2 Multi-tenancy__ | Isolation fails on __@k2 shared gear__ | Review __@s2* SOC 2 report__
- @r3 __@r3+0.2 Account hijacking__ | Stolen admin takes __@k3 everything__ | __@mfa* MFA__ & least privilege
- @r4 __@r4+0.2 Shadow IT__ | Apps used __@k4=yellow outside IT's view__ | Discovery & governance
- @r5 __@r5+0.2 Insiders & location__ | Provider staff; __@k5 foreign laws__ | Encryption & contracts
```

Follow one company across all three surfaces: Kingfisher Industries, which moves its customer portal to a public cloud. [ti1] Cloud failures usually start with [gap] shared responsibility gaps, where each side assumes the other secured a task. [bk] Kingfisher assumed its infrastructure as a service provider backed up its virtual servers, but the contract left backups to Kingfisher. When an admin deletes the order database, no backup exists. [mis] Even more common is misconfiguration: Kingfisher leaves its customer storage bucket readable by anyone on the internet. [own] The provider secures the data center and supplies the switches, but configuring access and backups for your own data belongs to Kingfisher. [more] The exam tests [ti2] five more cloud risks. [r1] First, insecure application programming interfaces, or {APIs|A P Is}: leaked [k1] {API|A P I} keys or weak management interfaces hand attackers automated control. [r2] Second, multi-tenancy: customers run on [k2] shared hardware, so an isolation flaw could leak data across tenants. Verify provider isolation through the provider's [s2] SOC 2 report. [r3] Third, account hijacking: one stolen cloud admin login compromises [k3] the whole account, which makes [mfa] multi-factor authentication, or MFA, essential. [r4] Fourth, shadow IT: departments adopt cloud tools [k4] outside IT's view, leaving unmonitored data. [r5] Fifth, provider insiders and data location: provider staff may see unencrypted files, and data stored abroad faces [k5] foreign laws. [ctl] Continuous configuration monitoring, MFA, and reading the contract close these gaps.

## IoT devices and flat networks (iot)

```screen
strip 2
# Why __@ti1 IoT devices__ cannot protect themselves
[left 38]
image alarm-install 1:1 w=460
[right]
big Internet of Things (IoT)
list plain
- @def __@def+0.2* Default credentials__: factory passwords left on
- @pat __@pat+0.2* Unpatchable firmware__: rare vendor updates
- @pwr __@pwr+0.2 Low power__: no __@edr=yellow EDR or encryption__
- @bot __@bot+0.2* Botnets__: 2016 Mirai hijacked cameras for __@ddos DDoS__
--- @seg
strip done 2 @iso Isolate on VLAN
# Put the control __@ti2 around the sensors__, not on them
svg h=420
<text x="0" y="32" font-weight="500" data-at="flat">Flat network: one hacked sensor pivots to finance</text>
<g data-at="flat" data-fx="fade"><icon name="cpu" x="95" y="66" size="56" /><text x="95" y="156" text-anchor="middle" class="sm">600 IoT sensors</text></g>
<road y="94" from="210" to="760" data-at="piv" />
<g data-at="piv" data-fx="fade"><icon name="server" x="880" y="66" size="56" /><text x="880" y="156" text-anchor="middle" class="sm">Monitor server</text></g>
<road y="94" from="990" to="1380" data-at="corp" />
<g data-at="corp" data-fx="fade"><icon name="database" x="1475" y="66" size="56" /><text x="1475" y="156" text-anchor="middle" class="sm" hl="corp">Finance ERP</text></g>
<wave y="210" data-at="iso" />
<text x="0" y="266" font-weight="500" data-at="iso">Isolated IoT VLAN: sensor talks only to its monitor</text>
<g data-at="iso" data-fx="fade"><icon name="cpu" x="95" y="300" size="56" class="green" /><text x="95" y="390" text-anchor="middle" class="sm">IoT VLAN</text></g>
<road y="328" from="210" to="760" class="green" data-at="only" />
<g data-at="only" data-fx="fade"><icon name="server" x="880" y="300" size="56" class="green" /><text x="880" y="390" text-anchor="middle" class="sm">Monitor server</text></g>
<g data-at="blk" data-fx="fade"><icon name="ban" x="1185" y="300" size="56" /><text x="1185" y="390" text-anchor="middle" class="sm" hl="blk">Blocked</text></g>
<g data-at="blk" data-fx="fade"><icon name="database" x="1475" y="300" size="56" class="gray" /><text x="1475" y="390" text-anchor="middle" class="sm">Finance ERP</text></g>
```

Next, step onto Kingfisher's factory floor, where 600 wireless temperature sensors and cameras sit on the network. [ti1] Devices in the Internet of Things usually cannot defend themselves. [def] Many ship with factory-default passwords nobody changes. [pat] Vendors rarely ship firmware updates, leaving old flaws open for years. [pwr] Tiny processors lack the memory to run [edr] endpoint detection and response, or {EDR|E D R}, or encrypt traffic, and devices in public hallways can be tampered with physically. [bot] In 2016, the Mirai botnet showed the scale risk: it seized cameras and routers still using factory passwords and launched massive [ddos] DDoS floods. [seg] Now spot the network trap. [flat] On a flat corporate network, [piv] one hacked sensor does more than corrupt temperature readings on the monitor server. [corp] An attacker pivots straight across the flat network to reach Kingfisher's finance ERP. Asking those tiny sensors to run security software or encryption will not work, and scanning them cannot fix firmware the vendor never wrote. [iso] So put the control [ti2] around the sensors: change default passwords before launch, apply firmware patches when available, and place all sensors on an isolated {IoT|I oh T} VLAN [only] allowed to reach only the monitoring server, [blk] blocking every route to finance.

## Phones, BYOD, and evil twins (mobile)

```screen
strip 3
# Mobile devices carry data __@ti1 outside the perimeter__
[left 38]
image phone-tower 1:1 w=460
[right]
big Mobile and BYOD risks
list plain
- @byod __@byod+0.2* BYOD__: personal phones lack office controls
- @jail __@jail+0.2* Jailbreaking or rooting__: // disables __@j2=yellow built-in protections__
- @lost __@lost+0.2 Loss, theft, and skipped updates__
- @leak __@leak+0.2 Data leakage__: personal cloud or screenshots
--- @twin
strip done 3 @ctrl MDM + VPN
# __@ti2 Evil twin Wi-Fi__ and the controls that stop it
buckets h=180
- @ev ![cafe] __@ev+0.2 The evil twin attack__
  - @ev1 Copies the __@ev1+0.3 same SSID__ as a // cafe or office network
  - @ev2 A shared password // __@ev2+0.3=yellow does not stop it__
  - @ev3 Captures logins in a // __@ev3+0.3* man-in-the-middle__ trap
- @ctrl ![zero-trust-keycard] __@ctrl+0.2 Controls that work__
  - @c1 __@c1+0.2* Always-on VPN__: encrypts traffic // on any public Wi-Fi
  - @c2 __@c2+0.2* MDM__: passcodes, encryption, // and __@wipe selective wipe__
  - @c3 __@c3+0.2* 802.1X certificates__: verifies // the real office network
```

Third, follow Kingfisher's sales reps out the door. [ti1] Phones carry company email and price lists far outside the building. [byod] Under bring your own device, or {BYOD|B Y O D}, personal phones lack enterprise security controls. [jail] Even on a company phone, removing manufacturer restrictions, called jailbreaking on iPhones or rooting on Android, disables [j2] built-in app review and app separation so a sketchy app can steal company data. [lost] Lost or stolen phones and skipped operating system updates add exposure, [leak] while data leakage moves work files into personal cloud folders, messaging apps, or screenshots. [twin] Public Wi-Fi brings a sharper attack: [ti2] the evil twin access point. [ev] At a coffee shop or outside an office, [ev1] an attacker broadcasts the exact same network name, or {SSID|S S I D}. [ev2] If an office uses one shared password that a former employee knows, the attacker sets up a twin with that same password, and hiding the {SSID|S S I D} stops nothing. [ev3] Any phone that connects sends all traffic through the attacker in a man-in-the-middle trap. [ctrl] Three controls answer these risks. [c1] An always-on VPN encrypts traffic before it leaves the device, leaving an airport evil twin with scrambled noise. [c2] Mobile device management, or {MDM|M D M}, enforces passcodes, encryption, updates, blocks jailbroken devices, and uses containerization for [wipe] selective wipe of work data alone. [c3] On office Wi-Fi, {802.1X|eight oh two dot one X} certificates let devices verify the real network.

## Four questions of threat modeling (model)

```screen
strip 4
# Threat modeling starts __@ti1 while designing the system__
[left 38]
image plan 1:1 w=460
[right]
big Four questions in order
list numbers
- @q1 __@q1+0.2* What are we working on?__ ;; Assets & entry points
- @q2 __@q2+0.2* What can go wrong?__ ;; Threat agents & paths
- @q3 __@q3+0.2* What will we do?__ ;; Pick mitigations
- @q4 __@q4+0.2* Good enough?__ ;; Test & revisit
--- @map
# Applying the four questions to __@ti2 Kingfisher Industries__
svg h=420
<trail y="98" stops="a1 180, a2 580, a3 980, a4 1380" />
<g data-at="a1" data-fx="fade"><icon name="database" x="180" y="14" size="54" class="green" /><text x="180" y="160" text-anchor="middle" font-weight="500">1. Assets</text><text x="180" y="212" text-anchor="middle" class="sm">Customer orders</text><text x="180" y="252" text-anchor="middle" class="sm">and bank details</text></g>
<g data-at="a2" data-fx="fade"><icon name="network" x="580" y="14" size="54" /><text x="580" y="160" text-anchor="middle" font-weight="500">2. Entry points</text><text x="580" y="212" text-anchor="middle" class="sm">Cloud API, vendor</text><text x="580" y="252" text-anchor="middle" class="sm">link, mobile app</text></g>
<g data-at="a3" data-fx="fade"><icon name="alert-triangle" x="980" y="14" size="54" /><text x="980" y="160" text-anchor="middle" font-weight="500">3. Threat agents</text><text x="980" y="212" text-anchor="middle" class="sm">Criminals, hacked</text><text x="980" y="252" text-anchor="middle" class="sm">vendor, insider</text></g>
<g data-at="a4" data-fx="fade"><icon name="shield" x="1380" y="14" size="54" class="green" /><text x="1380" y="160" text-anchor="middle" font-weight="500">4. Mitigations</text><text x="1380" y="212" text-anchor="middle" class="sm">MFA, API auth,</text><text x="1380" y="252" text-anchor="middle" class="sm">MDM, VPN</text></g>
<arrow x="40" y="318" width="1500" height="78" class="green" data-at="rev" text="Repeat regularly ;; Every new cloud tool, sensor, or vendor redraws the map" />
```

Instead of patching gaps after a breach, organizations run structured threat modeling, ideally [ti1] while designing a system. It follows four plain questions. [q1] First, what are we working on? Identify valuable assets, data flows, and entry points. [q2] Second, what can go wrong? Place internal and external threat agents at each entry point. [q3] Third, what are we going to do about it? Match each threat to preventive, detective, or corrective mitigations. [q4] Fourth, did we do a good enough job? Test the controls and revisit the model as the system evolves. [map] Apply all four to [ti2] Kingfisher's new cloud-and-mobile customer portal. [a1] Assets: customer orders and saved bank details. [a2] Entry points: the cloud {API|A P I}, the payment vendor integration, and the mobile app. [a3] Threat agents: organized criminals stuffing stolen passwords, a compromised vendor sending bad commands, or a careless insider leaking a key. [a4] Mitigations: MFA on every login, {API|A P I} authentication and least-privilege segmentation on the vendor link, plus {MDM|M D M} and an always-on VPN on phones. [rev] Then repeat whenever a new cloud tool, sensor, or vendor changes the map.

## STRIDE, PASTA, and attack trees (stride)

```screen
# __@ti1 STRIDE__ pairs each threat with the property it defeats
table tight STRIDE threat | Property defeated | Example control
- @s1 __@s1b* Spoofing__ | Authentication | MFA & certificates
- @s2 __@s2b* Tampering__ | Integrity | Hashing & access limits
- @s3 __@s3b* Repudiation__ | Non-repudiation | Audit logs & signatures
- @s4 __@s4b* Information disclosure__ | Confidentiality | Encryption & DLP
- @s5 __@s5b* Denial of service__ | Availability | Rate limits & backups
- @s6 __@s6b* Elevation of privilege__ | Authorization | Least privilege & RBAC
--- @meth
strip done 4 @st3 Three methods
# __@ti2 Three ways__ to structure a threat model
cards h=190
- @m1 ![checklist] __@m1+0.2* STRIDE__ ;; Six threat types tied // to security properties
- @m2 ![search] __@m2+0.2* PASTA__ ;; Seven stages tying // threats to business risk
- @m3 ![signpost] __@m3+0.2* Attack trees__ ;; Goal at the root, // paths as branches
text @ex Manager denies approving a payment with no log? That is __@ex+0.3* repudiation__
```

To answer "what can go wrong" systematically, know [ti1] {STRIDE|stride}. Each letter stands for a threat that defeats one core security property. [s1] [s1b] Spoofing pretends to be another user or system, defeating authentication. [s2] [s2b] Tampering alters data or code without authorization, defeating integrity. [s3] [s3b] Repudiation denies an action when the system cannot prove otherwise, defeating non-repudiation. [s4] [s4b] Information disclosure exposes data, defeating confidentiality. [s5] [s5b] Denial of service blocks legitimate users, defeating availability. [s6] [s6b] Elevation of privilege gains rights never granted, defeating authorization. [meth] Compare [ti2] all three threat modeling methods in the chapter. [m1] {STRIDE|stride} sorts technical threats into those six categories. [m2] {PASTA|pasta}, the Process for Attack Simulation and Threat Analysis, runs seven stages that tie threats directly to business risk. [m3] Attack trees put the attacker's goal at the root and draw every way to reach it as branches. [st3] Watch one classic exam question on {STRIDE|stride}: [ex] a manager uses his own login to approve a fake payment, then denies doing it because the system kept no approval log. He did not impersonate anyone or edit a record; without an audit log or digital signature, that threat is repudiation.

## The shifting AI threat landscape (ai)

```screen
strip off
# Your __@ti1 threat landscape__ depends on your business
[left 38]
image dark-office 1:1 w=460
[right]
big Fit threats to the organization
list plain
- @fac Shaped by __@f1 industry__, __@f2 laws__, // __@f3 attack surface__, and __@f4 trends__
- @ind Hospital: __@h1 ransomware & health records__ // Bank: __@h2 wire fraud & takeover__
- @mfg Manufacturer: __@h3 stolen designs__ // and __@h4 sabotaged lines__
--- @ai2
# __@ti2 Artificial intelligence__ changes both sides
cards h=190
- @a1 ![phonecall] __@a1+0.2* Deepfakes & phishing__ ;; Fluent lures, cloned // CFO voice or video
- @a2 ![typing] __@a2+0.2* Prompt injection__ ;; Hidden commands // inside AI inputs
- @a3 ![servers] __@a3+0.2* Data poisoning__ ;; Corrupting data // a model learns from
text @def Defend with __@def+0.3* out-of-band call-backs__ and strict limits on AI actions
```

A threat model never stays finished, because [ti1] the threat landscape is the full set of threats facing an organization right now. [fac] It shifts with your [f1] industry, [f2] laws, [f3] attack surface, and [f4] current attack trends. [ind] A hospital focuses on [h1] ransomware halting care and stolen health records, while a bank focuses on [h2] wire fraud and account takeover. [mfg] A manufacturer like Kingfisher guards against [h3] stolen designs and [h4] sabotaged production lines. [ai2] Today, [ti2] artificial intelligence reshapes that landscape in two ways. [a1] First, attackers use generative AI for fluent phishing at scale and deepfake voice or video calls posing as a CFO to rush a $2 million wire transfer. [a2] Second, adopting AI tools creates new internal targets. In prompt injection, hidden white-font text inside a routine vendor email tells an AI assistant to swap a vendor's bank account. [a3] In data poisoning, an attacker corrupts the training data a model learns from. [def] The controls stay grounded: require a second human approver and a call-back to a phone number already on file before changing payment details, treat AI drafts as unverified, and restrict what AI tools can change alone.

## The whole map on one screen (recap)

```screen
# Model every surface beyond the office
recap
- @r1 :cloud: Cloud | @r1b Customer owns __@z1* data and settings__; check __@z1b SOC 2__
- @r2 :cpu: IoT | @r2b Change __@z2* default passwords__; isolate on a __@z2b* VLAN__
- @r3 :smartphone: Mobile & BYOD | @r3b __@z3* Always-on VPN__, __@z3b MDM__, and __@z3c 802.1X__
- @r4 :list-checks: Threat model | @r4b Assets, entry points, __@z4* threats__, and __@z4b mitigations__
- @r5 :shield: STRIDE & peers | @r5b Six properties, __@z5* PASTA__ business risk, __@z5b attack trees__
- @r6 :alert-triangle: AI landscape | @r6b Deepfakes, __@z6* prompt injection__, __@z6b data poisoning__
```

Here is the whole picture on one screen. [r1] In the cloud, [r1b] the customer owns [z1] its data, backups, and storage settings, and reviews [z1b] the provider's SOC 2 report for multi-tenancy. [r2] For {IoT|I oh T} devices, [r2b] change [z2] default passwords and isolate sensors on [z2b] a dedicated VLAN so they cannot pivot to finance. [r3] For mobile and {BYOD|B Y O D}, [r3b] combine [z3] an always-on VPN, [z3b] {MDM|M D M} with selective wipe, and [z3c] {802.1X|eight oh two dot one X} certificates on office Wi-Fi. [r4] Build threat models around four questions: [r4b] assets, entry points, [z4] threats, and [z4b] mitigations. [r5] Use {STRIDE|stride} for the six properties, [r5b] [z5] {PASTA|pasta} for business risk, and [z5b] attack trees for attack paths. [r6] And update for AI: [r6b] call-backs stop deepfakes, while human review and least privilege stop [z6] prompt injection and [z6b] data poisoning.

## Where to go next (outro)

That is how you model threats across cloud, {IoT|I oh T}, and mobile environments. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on threats and attacks. [next] In the next video, we turn from threats to defenses and watch three requests meet a firewall's rules. [date] See you there.
