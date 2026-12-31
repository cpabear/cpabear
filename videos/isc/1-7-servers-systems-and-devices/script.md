---
number: 1.7
title: Servers, systems, // and devices
subtitle: What each piece does, and what breaks when it is misconfigured
bear: laptop
voice: Rob
spoken: shine
strip: Operating systems | Servers & VMs | Network | Devices & BYOD
links: IT Infrastructure: the chapter, practice questions, and a simulation
---

## The hardware behind the ledger (hook)

```screen
# Every entry depends on __@ti1 four building blocks__
[left 38]
image servers 1:1 w=460
[right]
big IT architecture
list plain
- @b1 __@b1a Operating systems__ and __@b1b servers__
- @b2 __@b2a Network gear__ that moves and filters traffic
- @b3 __@b3a End-user devices__ staff use every day
- @why A flaw below can __@why1* bypass controls above__
--- @kodiak
# Strong app rules cannot fix __@ti2=yellow a weak base__
[left 38]
image audit 1:1 w=460
[right]
big Kodiak Corp.
list plain
- @app Accounting app: __@app1 14-character passwords__, // __@app2 role limits__, and an entry log
- @walk Infrastructure walk finds // __@walk1=yellow four hidden gaps__ underneath
- @job Our CPA goal: spot __@job1* what fails__ // when each piece is misconfigured
```

Every journal entry travels through hardware, system software, and networks before reaching the general ledger. That setup is IT architecture, built from [ti1] four main blocks: [b1] [b1a] operating systems, [b1b] servers, [b2] [b2a] network gear, and [b3] [b3a] end-user devices. [why] You will not wire a server rack on the CPA exam, [why1] but you must recognize when a weak layer below bypasses controls on top. [kodiak] Follow Kodiak Corp. during an infrastructure review. [app] Inside its accounting app, controls look strong: [app1] 14-character passwords, [app2] role limits, and an entry log. [walk] Yet walking the infrastructure uncovers [walk1] four hidden gaps under that [ti2] weak base. [job] Our job is knowing what each piece does and [job1] what fails when it is misconfigured. [title] In this video, we'll inspect [os] the operating system, [servers] five server types, [virt] virtual machines and containers, [net] five network devices, and [devices] laptops and [byod] personal phones.

## The operating system underneath (os)

```screen
strip 1
# The __@ti1 operating system__ runs beneath every app
[left 38]
image system-setup 1:1 w=460
[right]
big Operating system (OS)
list plain
- @hw Manages __@hw1 hardware__ and serves apps on top
- @ex Servers: __@ex1 Windows, macOS, Linux__ // Mobile: __@ex2 iOS and Android__
- @ctl Authenticates users, sets __@ctl1* file permissions__, // and writes __@ctl2* audit logs__
--- @bypass
# A __@ti2=yellow default password__ goes around the app
doc Kodiak Corp. ;; General ledger server
- @a1 App passwords | 14 characters, rotated
- @a2 App entry log | Enabled
- @a3 (hl@bad1) OS admin password | __@bad1=yellow* Vendor default__
- @a4 (hl@bad2) OS audit logging | __@bad2=yellow* Turned off__
note @why Breaks ledger integrity ;; An OS admin edits files __@why1* directly on disk__, // so the app log __@why2 never sees it__
--- @harden
strip done 1 @har3 Hardened
# __@ti3 System hardening__ locks the foundation
cards h=200
- @har1 ![keys] __@har1a Change defaults__ ;; Remove default logins // and use least privilege
- @har2 ![shield] __@har2a Shrink the surface__ ;; Patch OS, close ports, // follow CIS Benchmarks
- @har3 ![siem-log-radar] __@har3a Enable logs__ ;; Record admin actions // and protect the log
```

Start directly beneath the accounting app with [ti1] the operating system, or {OS|O S}. [hw] It manages the computer's [hw1] hardware and provides services to every application on top. [ex] [ex1] Windows, macOS, and Linux run most desktops and servers; [ex2] iOS and Android run most phones and tablets. [ctl] For an auditor, the operating system holds critical controls: it authenticates users, enforces [ctl1] file permissions, and produces [ctl2] audit logs showing who did what. [bypass] Look at Kodiak's general ledger server. [a1] The accounting app requires 14-character passwords [a2] and logs every entry. [a3] Underneath, the Windows server still has [bad1] the vendor's [ti2] default admin password, [a4] and operating system audit logging is [bad2] off. [why] Notice the exam trap: this threatens confidentiality and integrity, not just availability. Someone signing in as server administrator can alter ledger files [why1] directly on disk, [why2] bypassing the application so its password rules and entry log never see the change. [harden] The fix is [ti3] system hardening. [har1] [har1a] Remove default accounts, change default passwords, and enforce least privilege. [har2] [har2a] Patch the operating system, disable unused services and ports, and apply a baseline such as the CIS Benchmarks. [har3] And [har3a] turn operating system logging on while protecting logs from alteration.

## Five servers, five roles (servers)

```screen
strip 2
# Each __@ti1 server__ handles one clear job
table tight Server type | Job | Kodiak Corp. example
- @s1 __@s1a Application__ | Runs business apps (ERP, CRM) | Posts journal entries
- @s2 __@s2a Database__ | Stores and manages data | Holds __@s2b* general ledger__
- @s3 __@s3a Web__ | Delivers pages and web apps | Customer order portal
- @s4 __@s4a File__ | Central document storage | Reports and workpapers
- @s5 __@s5a Mail__ | Sends, receives, stores email | Company correspondence
--- @mix
# Mixing __@ti2=yellow public and core__ stacks up risk
[left 38]
image data-center 1:1 w=460
[right]
big One shared machine
list plain
- @web __@web1 Public web server__ takes traffic // from the open internet
- @gl __@gl1 General ledger database__ holds // core financial balances
- @risk Put both on one host, and // __@risk1* one breach hits both__
```

Next are [ti1] servers: computers or programs providing data or services to clients over a network. Know five main types. [s1] An [s1a] application server runs business software like ERP or CRM systems, posting Kodiak's journal entries. [s2] A [s2a] database server stores and manages structured data, holding Kodiak's [s2b] general ledger. [s3] A [s3a] web server delivers web pages and portals to customers. [s4] A [s4a] file server provides central storage for reports and audit workpapers. [s5] And a [s5a] mail server handles company email, including sensitive approvals. [mix] Those roles carry very different risk. [web] Kodiak's [web1] public web server answers anyone on the internet. [gl] Its [gl1] general ledger database should talk only to internal applications. [risk] Putting [ti2] a public web server and a core financial database on the same host concentrates risk: [risk1] one breach or hardware crash reaches both at once.

## Virtual machines and containers (virt)

```screen
# One host, one __@ti1 hypervisor__, many virtual servers
svg h=490
<g data-at="host" data-fx="fade"><rect x="420" y="398" width="1140" height="78" rx="6" fill="var(--ahead)" /><text x="0" y="450" font-weight="500">Physical host</text><text x="990" y="450" text-anchor="middle">One physical server</text></g>
<g data-at="hyp" data-fx="fade"><rect x="420" y="310" width="1140" height="72" rx="6" fill="var(--tint)" /><text x="0" y="358" font-weight="500">Hypervisor</text><text x="990" y="358" text-anchor="middle" class="sm">Controls all VMs (restrict and patch)</text></g>
<g data-at="guest" data-fx="fade"><rect x="420" y="226" width="356" height="68" rx="6" fill="var(--tint)" /><rect x="812" y="226" width="356" height="68" rx="6" fill="var(--tint)" /><rect x="1204" y="226" width="356" height="68" rx="6" fill="var(--tint)" /><text x="0" y="272" font-weight="500">Guest OSs</text><text x="598" y="272" text-anchor="middle" class="sm">Guest OS 1</text><text x="990" y="272" text-anchor="middle" class="sm">Guest OS 2</text><text x="1382" y="272" text-anchor="middle" class="sm">Guest OS 3</text></g>
<g data-at="vms" data-fx="fade"><rect x="420" y="54" width="356" height="156" rx="6" fill="var(--building)" /><icon name="notebook-pen" x="598" y="92" size="70" /><text x="598" y="32" text-anchor="middle">App server</text><rect x="812" y="54" width="356" height="156" rx="6" fill="var(--building)" /><icon name="globe" x="990" y="92" size="70" /><text x="990" y="32" text-anchor="middle">Web server</text><rect x="1204" y="54" width="356" height="156" rx="6" fill="var(--building)" /><icon name="database" x="1382" y="92" size="70" /><text x="1382" y="32" text-anchor="middle">GL database</text><text x="0" y="144" font-weight="500">Virtual servers</text></g>
note @patch Four layers to patch, not one ;; @patch2 The hypervisor plus __@patch3* each virtual machine's OS__
--- @cont
# __@ti2 Containers__ share one host kernel
[left 38]
image cloud-shared-layers 4:3 w=480
[right]
big Containers
list plain
- @pkg Package an app with __@pkg1 only its libraries__
- @fast Start in seconds; managed by __@orch Kubernetes__
- @kern All containers share the __@kern1=yellow* host OS kernel__
- @img Patch by __@img1* scanning and rebuilding__ // trusted images, then replacing containers
--- @cmp
strip done 2 @c3b Patch & isolate
# Virtual machines vs. containers: __@ti3 the trade-off__
table tight Control area | Virtual machines (VMs) | Containers
- @c1 Operating system | Own __@c1a guest OS__ per VM | Share __@c1b* one host kernel__
- @c2 Isolation wall | __@c2a Thicker__ (via hypervisor) | __@c2b=yellow Thinner__ (kernel flaw hits all)
- @c3 Patching | Patch hypervisor & __@c3a each guest__ | Rebuild & scan __@c3b* trusted image__
```

That risk shows up immediately with virtualization. [host] Kodiak runs one physical host. [hyp] On it sits a [ti1] hypervisor, software that lets one machine run many virtual computers. [guest] Above the hypervisor sit three guest operating systems, [vms] running the app server, web server, and general ledger database. Virtualization saves hardware, but compromising or crashing the host or hypervisor hits every virtual server at once. And running your own hypervisor does not shift security to its vendor. [patch] Worse, candidates often think virtualization cuts patching. [patch2] You must patch four layers here: the hypervisor plus [patch3] every virtual machine's own operating system, each hardened and logged. [cont] Now compare [ti2] containers. [pkg] A container packages an app with [pkg1] only the libraries and settings it needs, without a full guest operating system. [fast] Containers start in seconds, use less memory, and move across hosts under orchestration tools like [orch] Kubernetes. [kern] The trade-off: every container on a host shares [kern1] that host's operating system kernel. A kernel flaw or an over-privileged container can expose the host and every neighbor. [img] Instead of patching a running container in place, teams [img1] rebuild a trusted image, scan it for flaws, and replace the running containers. [cmp] Lock in [ti3] the control trade-off. [c1] Virtual machines run [c1a] separate guest operating systems; containers share [c1b] one host kernel. [c2] Virtual machines have a [c2a] thicker wall, containers a [c2b] thinner one. [c3] Virtual machines patch [c3a] hypervisor and guests; containers patch the host kernel and [c3b] rebuild scanned images.

## Five pieces of network gear (net)

```screen
strip 3
# Five network devices keep traffic __@ti1 moving and filtered__
svg h=480
<g data-at="rtr" data-fx="fade"><icon name="route" x="120" y="64" size="74" /><text x="120" y="190" text-anchor="middle" font-weight="500">Router</text><text x="120" y="232" text-anchor="middle" class="ax sm">Between</text><text x="120" y="268" text-anchor="middle" class="ax sm">networks</text></g>
<road y="101" from="200" to="390" data-at="fw" />
<g data-at="fw" data-fx="fade"><icon name="brick-wall-shield" x="480" y="64" size="74" class="green" /><text x="480" y="190" text-anchor="middle" font-weight="500">Firewall</text><text x="480" y="232" text-anchor="middle" class="ax sm">Allows or</text><text x="480" y="268" text-anchor="middle" class="ax sm">blocks by rule</text></g>
<road y="101" from="560" to="760" class="green" data-at="lb" />
<g data-at="lb" data-fx="fade"><icon name="split" x="850" y="64" size="74" class="green" /><text x="850" y="190" text-anchor="middle" font-weight="500">Load balancer</text><text x="850" y="232" text-anchor="middle" class="ax sm">Spreads across</text><text x="850" y="268" text-anchor="middle" class="ax sm">servers</text></g>
<road y="101" from="930" to="1120" data-at="sw" />
<g data-at="sw" data-fx="fade"><icon name="network" x="1210" y="64" size="74" /><text x="1210" y="190" text-anchor="middle" font-weight="500">Switch</text><text x="1210" y="232" text-anchor="middle" class="ax sm">Inside one</text><text x="1210" y="268" text-anchor="middle" class="ax sm">network</text></g>
<road y="101" from="1290" to="1400" data-at="ap" />
<g data-at="ap" data-fx="fade"><icon name="wifi" x="1480" y="64" size="74" /><text x="1480" y="190" text-anchor="middle" font-weight="500">Access point</text><text x="1480" y="232" text-anchor="middle" class="ax sm">Wireless</text><text x="1480" y="268" text-anchor="middle" class="ax sm">devices</text></g>
note @one One device, one clear control job ;; @one2 Exam questions match __@one3* the right device to the problem__
--- @peak
# Holiday traffic: __@ti2 which device__ fixes overload?
[left 38]
image waiting-line 1:1 w=460
[right]
big Kodiak Corp. adds two web servers
table tight Device | Fixes overload?
- @p1 Firewall | __@p1a=yellow No__ (filters traffic)
- @p2 Router | __@p2a=yellow No__ (between networks)
- @p3 Switch | __@p3a=yellow No__ (inside one network)
- @p4 __@p4a* Load balancer__ | __@p4b* Yes__ (shares load)
--- @mis
strip done 3 @w3 Filter & split
# When network gear is __@ti3=yellow misconfigured__
buckets h=180
- @f1 ![firewall-shield-wall] Open firewall rules
  - @f2 Outsiders reach __@f2a financial databases__
  - @f3 Web server in __@f3a* DMZ__; // database __@f3b* inside__
- @w1 ![alarm-watch] Weak wireless points
  - @w2 Hidden __@w2a=yellow SSID__ and __@w2b=yellow MAC__ // filters fail easily
  - @w3 Use __@w3a* WPA3__, __@w3b* 802.1X__, // and guest Wi-Fi
```

Network infrastructure connects those servers and keeps traffic [ti1] moving and filtered. Know five devices. [rtr] A router directs traffic between networks, like the internet and Kodiak's office network. [fw] A firewall allows or blocks traffic by predefined rules, acting as a key preventive control. [lb] A load balancer spreads requests across several servers so none is overwhelmed. [sw] A switch connects devices inside the same network. [ap] And a wireless access point connects wireless devices. [one] Each piece does one job, [one2] and exam scenarios ask you to match [one3] the right device to the problem. [peak] Kodiak's web server slows down every holiday, so it adds two identical web servers. Which device fixes [ti2] the overload? [p1] Not a firewall, [p1a] which filters traffic. [p2] Not a router, [p2a] which connects networks. [p3] Not a switch, [p3a] which links devices inside one network. [p4] Add a [p4a] load balancer, [p4b] which shares orders across all three servers and keeps running if one crashes. [mis] Now look at what breaks when network gear is [ti3] misconfigured. [f1] An overly open firewall rule [f2] lets outsiders reach [f2a] financial databases directly. [f3] Place public web servers in a [f3a] DMZ and keep databases behind an inner firewall [f3b] on the internal network. [w1] On wireless access points, signals pass right through walls. [w2] A hidden network name, or [w2a] {SSID|S S I D}, and [w2b] {MAC|M A C} address filtering only add weak obscurity. [w3] Require [w3a] {WPA3|W P A three} encryption, per-user [w3b] {802.1X|eight oh two dot one X} authentication, and separate guest Wi-Fi.

## Laptops and phones: entry and exit (devices)

```screen
strip 4
# End-user devices are __@ti1 both doors__ to your data
cards h=220
- @in ![laptops] __@in1* Entry point__ ;; Phishing or malware on one // laptop opens the network
- @out ![phonecall] __@out1* Exit point__ ;; A stolen laptop, lost phone, // or personal copy leaks data
--- @stolen
# A laptop stolen offline: __@ti2 what saves the files?__
[left 38]
image locked-files 1:1 w=460
[right]
list
- (x@x1) @x1 Screen lock ;; __@x1a=yellow Beaten__ by pulling the drive
- (x@x2) @x2 Remote wipe (MDM) ;; __@x2a=yellow Fails__ while kept offline
- (x@x3) @x3 EDR software ;; Watches running code, __@x3a=yellow not offline disks__
- (v@ok) @ok __@ok1* Full-disk encryption__ ;; Unreadable __@ok2* without the key__
```

Move to the edge: end-user devices, the desktops, laptops, tablets, and phones employees carry everywhere. [in] They act as [ti1] both doors to company data. First, they are a major [in1] entry point for attacks when someone opens a phishing link on a laptop. [out] Second, they are a frequent [out1] exit point for data through lost phones, stolen laptops, or files copied to personal accounts. [stolen] Try the classic Kodiak Corp. theft. A sales manager's laptop with customer credit limits is stolen from her car and kept offline. Which control keeps [ti2] those files safe? [x1] Automatic screen locking protects an open desk, [x1a] yet a thief can reboot or pull the drive out. [x2] Remote wipe via mobile device management, or {MDM|M D M}, [x2a] only fires once the laptop goes online. [x3] Endpoint detection and response, or {EDR|E D R}, watches suspicious behavior on a running machine, [x3a] not an offline disk. [ok] Only [ok1] full-disk encryption protects the stolen laptop: [ok2] without the key, files stay unreadable offline. Pair it with a host-based firewall on public Wi-Fi to block unwanted incoming connections.

## Personal phones and BYOD controls (byod)

```screen
# __@ti1 BYOD__ separates ownership from control
[left 38]
image zero-trust-keycard 1:1 w=460
[right]
big Bring your own device (BYOD)
list plain
- @en Enroll in __@en1 MDM__: enforce passcodes, // __@en2 encryption__, and minimum OS version
- @jb Block __@jb1=yellow* jailbroken or rooted__ phones
- @vpn Require an __@vpn1* always-on VPN__ on public Wi-Fi
--- @split
strip done 4 @w2 Encrypt & enroll
# __@ti2 Containerization__ protects work and privacy
buckets h=180
- @c1 ![privacy-shredder-vault] Work container (MDM)
  - @c2 Work email and __@c2a approved apps only__
  - @c3 Blocks copying into __@c3a=yellow personal note apps__
  - @c4 Supports __@c4a* selective remote wipe__
- @p1 ![laptop] Personal side
  - @p2 Family photos and texts // stay __@p2a untouched__
  - @w2 AUP states __@w2a what IT can and cannot see__
```

Personal phones raise the stakes under [ti1] bring your own device, or {BYOD|B Y O D}, because Kodiak does not own the hardware. [en] Before work email reaches a personal phone, employees enroll in [en1] {MDM|M D M}, which enforces a passcode, [en2] encryption, and a minimum operating system version. [jb] {MDM|M D M} also detects and blocks [jb1] jailbroken or rooted phones whose built-in app protections were stripped off. [vpn] And on public Wi-Fi, where an evil twin hotspot can copy a hotel's network name, an [vpn1] always-on VPN encrypts every packet leaving the device. [split] Finally, [ti2] containerization balances security with employee privacy. [c1] {MDM|M D M} isolates company email and files inside a managed work container. [c2] Work opens [c2a] only in approved apps, [c3] blocking staff from pasting files into [c3a] unapproved cloud note apps. [c4] If the phone disappears or an employee leaves, IT runs a [c4a] selective remote wipe on the work side alone. [p1] Meanwhile, the personal side [p2] stays [p2a] untouched. [w2] Backing that with an acceptable use policy, or {AUP|A U P}, that states [w2a] what IT can and cannot see keeps staff willing to enroll.

## Every component in one view (recap)

```screen
# Every component, __@ti1 its failure__, and its control
recap
- @r1 :monitor-cog: Operating system | Defaults bypass apps; __@r1a* harden, patch, and log__
- @r2 :server: Servers & hypervisors | Host flaw hits all VMs; __@r2a* patch host and guests__
- @r3 :boxes: Containers | Shared kernel thins walls; __@r3a* scan and rebuild images__
- @r4 :network: Network gear | Router, switch, firewall, load balancer: __@r4a* match the job__
- @r5 :laptop: End-user devices | Entry and exit door; __@r5a* encrypt drives for offline theft__
- @r6 :smartphone: Mobile & BYOD | Enroll in MDM; __@r6a* containerize for selective wipe__
```

Here is the infrastructure checklist, [ti1] every failure, and its fix. [r1] Operating systems sit under every application: [r1a] harden, patch, and log them so defaults cannot bypass app controls. [r2] Virtual servers share one physical host and hypervisor: [r2a] patch and restrict both the hypervisor and every guest operating system. [r3] Containers share the host kernel: [r3a] scan and rebuild trusted images instead of patching in place. [r4] Network devices each carry one clear duty, so [r4a] match the right device to the risk. [r5] End-user devices are both an entry point and an exit point: [r5a] full-disk encryption protects stolen laptops even offline. [r6] And on personal phones under {BYOD|B Y O D}, enroll in {MDM|M D M} and [r6a] containerize work data for selective wipe.

## Where to go next (outro)

Knowing what each infrastructure piece does lets you trace a misconfiguration straight to its audit risk. [links] The full IT Infrastructure chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we enter a SOC 2 engagement and test whether processing controls keep data complete, accurate, timely, and authorized. [date] See you there.
