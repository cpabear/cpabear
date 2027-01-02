---
uid: isc-mitigation
description: "Firewalls, access controls, zero trust, least privilege, and vulnerability management. Free ISC chapter with practice questions."
---

# Security Mitigation

<Picture name="castle-layers" />

The previous chapter described who attacks and how. This one describes the defenses. No single control stops every attack, so organizations combine people, processes, and technology in layers, each designed to **prevent, detect, or correct** a security event. A CPA evaluating a security program needs to know what each control does, which threat it answers, and whether it fits the situation.

The chapter starts with protecting networks and remote access, then vulnerability management, layered security, and the core access principles (least privilege, zero trust, allowlisting, and need to know). It covers acceptable use policies and how COSO's frameworks apply to cyber risk, then classifies controls as preventive, detective, or corrective. It ends with identification, authentication, authorization, and managing access over time. Encryption, which appears in many of these layers, is explained in the [Confidentiality and Privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) chapter. Many exam questions here are Application-level: given a scenario, choose the right control, authentication method, or authorization model.

---

## Protecting Networks and Remote Access {/* #protecting-networks-and-remote-access */}

### Segmentation and Isolation {/* #segmentation-and-isolation */}

**Network segmentation** divides a network into smaller zones, each with its own access rules. If an attacker gets into one zone, segmentation keeps them from moving freely to the others (lateral movement).

| Technique | Description | Example |
|---|---|---|
| **VLANs** | Virtual LANs separate traffic logically on the same physical network | Accounting systems on one VLAN, guest Wi-Fi on another |
| **DMZ (demilitarized zone)** | A perimeter network between the internet and the internal network for public-facing services | Web servers in the DMZ, database servers inside |
| **Air gap** | Complete physical isolation from other networks | Highly sensitive industrial control systems |
| **Microsegmentation** | Fine-grained segmentation around individual workloads, common in cloud environments | Each virtual machine or container with its own security policy |

**Example:** **Kingfisher Industries** separates its finance systems from the network on its manufacturing floor. When malware infects a machine on the factory network, segmentation keeps it from spreading to the systems that hold financial data.

```drawing
id: FIG-ISC-00099
# The malware stays on the factory floor
text: Kingfisher Industries' two networks with a wall between them. On the factory floor, malware has infected a machine and can spread to others there. It cannot cross to the finance systems on the other side.
svg h=356
<text x="0" y="34" font-weight="500">Factory floor</text>
<text x="890" y="34" font-weight="500" fill="var(--green-text)">Finance systems</text>
<rect x="0" y="60" width="790" height="222" fill="var(--track)" />
<rect x="890" y="60" width="790" height="222" fill="#ecffef" />
<path d="M840 46V296" fill="none" stroke="var(--text)" stroke-width="7" />
<picture name="bug" x="132" y="238" width="134" height="134" />
<picture name="factory" x="395" y="238" width="134" height="134" />
<picture name="factory" x="658" y="238" width="134" height="134" />
<picture name="ledger" x="1022" y="238" width="134" height="134" />
<picture name="bank" x="1285" y="238" width="134" height="134" />
<picture name="database" x="1548" y="238" width="134" height="134" />
<text class="ax" x="0" y="338">Malware can spread here</text>
<text x="890" y="338">It cannot cross into this network</text>
[phone]
svg h=672 w=760
<text x="0" y="34" font-weight="500">Factory floor</text>
<rect x="0" y="58" width="760" height="196" fill="var(--track)" /><picture name="bug" x="130" y="218" width="124" height="124" /><picture name="factory" x="380" y="218" width="124" height="124" /><picture name="factory" x="630" y="218" width="124" height="124" />
<text class="ax" x="0" y="302">Malware can spread here</text>
<path d="M0 336H760" fill="none" stroke="var(--text)" stroke-width="7" />
<text x="0" y="396" font-weight="500" fill="var(--green-text)">Finance systems</text>
<rect x="0" y="420" width="760" height="196" fill="#ecffef" /><picture name="ledger" x="130" y="580" width="124" height="124" /><picture name="bank" x="380" y="580" width="124" height="124" /><picture name="database" x="630" y="580" width="124" height="124" />
<text x="0" y="664">It cannot cross into this network</text>
```

<MultipleChoice id="MCQ-ISC-00466">

Bear Co. is launching a customer ordering website. The web server must accept connections from anyone on the internet, and it reads from a database server that holds customer and order data. Bear wants to limit the damage if an attacker takes control of the web server. Where should Bear place the web server and the database server, respectively?

- Internal network; internal network
  > With the web server on the internal network, internet traffic has to be let into the internal network, and an attacker who takes over the web server is already inside, next to the database.
- DMZ; DMZ
  > The DMZ is for services the public must reach. The database server needs to talk only to the web server, so putting it in the DMZ exposes customer data to the same risks as the web server.
- [o] DMZ; internal network
  > A public-facing web server belongs in the DMZ, a perimeter network between the internet and the internal network. The database stays inside, so an attacker who takes over the web server still has to get past another firewall to reach the data.
- Air-gapped network; internal network
  > An air gap is complete physical isolation from other networks. An air-gapped web server could not accept connections from the internet at all.

A DMZ (demilitarized zone) is a separate network segment for services the public must reach, such as web and email servers. Firewalls let internet traffic reach only the DMZ and let the web server reach the internal database only through the connection it needs. If the web server is compromised, segmentation keeps the attacker from moving freely to the systems that hold the data, which is why the database server stays on the internal network.

```drawing
id: FIG-ISC-00555
# A second firewall stands behind the web server
text: A timeline. Anyone on the internet. Web server: In the DMZ. Database server: On the internal network. A period: Firewall: web traffic only. A period: Firewall: one connection only.
timeline 0..2
- 0 w=420 Anyone on the internet
- 1 w=420 Web server ;; __In the DMZ__
- 2 w=420 Database server ;; __On the internal network__
- span gray 0..0.97 Firewall: web traffic only
- span green 1.03..2 Firewall: one connection only
```

</MultipleChoice>

### What One Infected Computer Can Reach {/* #what-one-infected-computer-can-reach */}

To judge a network's design, pick one computer and count what it can reach. Suppose **Kingfisher Industries** has 24 computers, servers, and machines, and a laptop in sales is infected.

- **On a flat network,** with nothing in between, the laptop can reach all 23 of the others, the factory's machines included.
- **With zones and no openings,** it can reach only the other 5 laptops in sales. Sales cannot do its work, though, because the order system is in another zone.
- **With the openings that people need,** it can reach 6: the 5 laptops and the order server.

```drawing
id: FIG-ISC-00801
# Zones take the reach from 23 down to 6
text: What one infected sales laptop can reach. On a flat network, 23 other devices. With zones and no openings, 5. With the openings that people need, 6.
stack max=23 Flat network
- gray 23 23 devices
stack max=23 Zones, no openings
- green 5 5 laptops
stack max=23 Zones, with openings
- green 6 5 laptops, 1 server
```

Each opening is a firewall rule, and each gives back a little of the protection, so an organization keeps them few and records a reason for each. Segmentation prevents neither the bad attachment nor the infection. It limits how far the problem goes.

Segmentation can also be a **compensating control**. Some factory machines run software that its maker no longer updates, so the usual control, a patch, does not exist. Putting such a machine in a zone of its own, where almost nothing can reach it, makes up for the patch that the company cannot install.

An auditor who wants to know whether the zones work needs more than the network diagram. The diagram shows what was designed, the firewall's rules show what was set up, and a test shows what happens: someone tries to get from one zone to another while the auditor watches. Suppose Kingfisher's guest Wi-Fi reaches the file server, because an opening made for a consultant in March was never closed. The diagram would still show a wall there.

### Virtual Private Networks (VPNs) {/* #virtual-private-networks-vpns */}

<Picture name="tunnel-through-crowd" />

A **virtual private network (VPN)** creates an encrypted tunnel across a public network, usually the internet. A **remote access VPN** connects an individual user, such as an employee working from home, to the organization's network. A **site-to-site VPN** connects two whole networks, such as headquarters and a branch office. VPN security depends on strong encryption protocols (such as IPsec or TLS), multi-factor authentication for every VPN login, prompt removal of departed users, and attention to **split tunneling**, a setting that lets a connected device reach the internet directly instead of through the corporate network, bypassing corporate defenses.

With a **full tunnel**, everything the laptop sends goes to the company first and passes its web filters and intrusion prevention before it goes out to the internet. That is safer, and slower, because the company's own connection carries all of it. With a split tunnel, only the traffic for the company's systems goes through. That traffic is still encrypted, so the company's data on its way is not the weak point. The weak point is the rest: if an unfiltered page puts malware on the laptop, the laptop is also connected to the company's network. A company that allows split tunneling therefore relies on the controls on the laptop itself (see [Endpoint Security](#endpoint-security)).

```drawing
id: FIG-ISC-00802
# Split tunneling: only work goes through the tunnel
text: Two paths from a laptop. Traffic for the company's systems goes through the encrypted tunnel to the company's servers. Web browsing goes straight to the internet, so the company's filters never see it.
svg h=450
<picture name="bike-website" x="240" y="348" width="270" height="270" /><text x="240" y="420" text-anchor="middle" font-weight="500">The laptop</text>
<road curve="390 198 560 198 560 113 760 113" class="green" /><road y="113" from="776" to="1190" class="green" />
<road curve="390 263 560 263 560 353 760 353" /><road y="353" from="776" to="1190" />
<text x="800" y="70" class="ax">In the encrypted tunnel</text><text x="800" y="418" class="ax">Past no company filter</text>
<picture name="servers" x="1310" y="203" width="200" height="200" /><text x="1440" y="128" font-weight="500">Company</text>
<picture name="globe" x="1310" y="443" width="200" height="200" /><text x="1440" y="368" font-weight="500">Internet</text>
[phone]
table From the laptop | Path | Filters see it
- Work | In the tunnel | Yes
- Browsing | Straight to the internet | __=yellow No__
```

<MultipleChoice id="MCQ-ISC-00467">

Kingfisher Industries sets its remote access VPN, which uses TLS and requires multi-factor authentication, so that only employees' traffic to corporate systems goes through the encrypted tunnel. Their other web browsing goes straight to the internet. Which of the following risks does this configuration create?

- Corporate data crosses the internet without encryption
  > Traffic bound for corporate systems still goes through the encrypted tunnel. Only the employees' other browsing leaves the tunnel.
- [o] Web browsing bypasses the corporate network's defenses
  > This is split tunneling. Browsing that goes straight to the internet skips the corporate web filtering and monitoring, so a laptop infected while browsing can then carry the malware through the tunnel into the network.
- Former employees keep their VPN access after they leave
  > Removing departed users is a separate VPN control. The routing setting does not affect who can log in.
- A stolen password alone is enough to log in to the VPN
  > The VPN requires multi-factor authentication, so a password alone is not enough. The routing setting does not change that.

The setting described is split tunneling: a connected device reaches the internet directly instead of through the corporate network. It saves bandwidth, but the traffic that leaves the tunnel never passes through the organization's web filters, intrusion prevention, or monitoring, even though the same device is connected to the corporate network at the same time. Organizations that allow it usually compensate with endpoint protections that travel with the device; otherwise, they send all traffic through the tunnel.

</MultipleChoice>

### Wireless Network Security {/* #wireless-network-security */}

Wireless signals pass through walls, so wireless networks need extra protection:

- **Strong encryption**, preferably WPA3, the current standard, which replaces the weaker WPA2.
- **802.1X authentication**, which requires each user or device to authenticate to a central server before joining the network.
- **Separate guest networks**, which keep visitors off the corporate network.
- **Hidden network names (SSIDs)** and **MAC address filtering**, which add a little obscurity but are easily defeated (device addresses can be spoofed), so they should never be the main control.

Encryption alone does not settle who can join. When everyone uses one shared password, anyone who has ever known it can connect, from the parking lot as easily as from a desk, and that includes people who have left. Changing the password means telling everyone the new one. With 802.1X each person has a sign-in of their own, so the company removes one account and no one else has to do anything.

<MultipleChoice id="MCQ-ISC-00468">

Polar Inc.'s office Wi-Fi uses WPA2 with one shared password that has not changed in three years. To tighten security, the network administrator hides the network name (SSID) and turns on MAC address filtering so that only registered devices can connect. A consultant says these steps add little. Which of the following changes would most improve the security of Polar's wireless network?

- [o] Using WPA3 with 802.1X authentication of each user
  > WPA3 is the current, stronger encryption standard, and 802.1X makes each user or device authenticate to a central server, so access no longer depends on one shared password and can be removed person by person.
- Hiding the name of the guest network as well
  > A hidden network name is easy to discover, because devices that connect still send it. It adds obscurity, not protection.
- Registering the MAC address of every visitor's laptop and phone
  > MAC address filtering is easily defeated, because an attacker can copy a registered device's address. More registrations add administration, not security.
- Moving the access points away from the building's outside walls
  > This reduces how far the signal reaches outside, but anyone within range who knows the shared password can still connect.

Hidden network names and MAC address filtering add a little obscurity but are easily defeated, so they should never be the main wireless control. Polar's real weaknesses are an older encryption standard and a single password known to everyone who has worked there in three years. Moving to WPA3 and requiring 802.1X authentication fixes both: traffic is better protected, and each person's access can be granted and revoked individually. A separate guest network then keeps visitors off the corporate network.

</MultipleChoice>

### Rogue Access Points {/* #rogue-access-points */}

A **rogue access point** is a wireless access point that someone connects to the company's network without approval. Often the person means no harm: the signal is weak in a back office, so someone plugs an inexpensive router into the wall. It now offers a way into the network that no one has set up securely, and that the company does not know about. (An [evil twin](./threats-and-attacks.md#evil-twin-access-points) is different: it is an attacker's own access point that copies the name of the real network, and it need not be connected to the company's network at all.)

Two controls address it. A wireless survey, done by walking through the building or by sensors that do it all the time, lists every network in range, and someone follows up on each one that is not on the approved list. That is a detective control. The preventive one is to keep unknown equipment off the wired network in the first place: turn off wall ports that no one uses, and require 802.1X there too, so that plugging something in is not enough.

An auditor can repeat the survey, compare it with the company's list of approved access points, and ask for an explanation of each difference.

### Endpoint Security {/* #endpoint-security */}

**Endpoint security** protects the individual devices (laptops, desktops, phones, and servers) that connect to the network:

| Control | Purpose |
|---|---|
| **Endpoint detection and response (EDR)** | Monitors devices continuously for suspicious behavior and can respond automatically |
| **Antivirus and anti-malware** | Detects and removes malicious software using signatures and behavior analysis |
| **Host-based firewall** | Controls the traffic into and out of the individual device |
| **Device encryption** | Protects stored data if the device is lost or stolen |
| **Mobile device management (MDM)** | Enforces security settings on mobile devices and allows remote wipe |

<MultipleChoice id="MCQ-ISC-00469">

Polar Inc.'s sales laptops, often used on hotel and airport Wi-Fi, have antivirus software and full-disk encryption. Polar wants each laptop itself to refuse incoming connections from other devices, by rules that IT sets, wherever it is connected. Which of the following endpoint controls meets this need?

- Device encryption
  > Encryption protects the data stored on a laptop if it is lost or stolen. Polar already has it, and it does nothing about connections reaching a running laptop.
- Endpoint detection and response (EDR)
  > EDR watches a device continuously for suspicious behavior and responds to what it finds. It does not decide, by rule, which network connections may reach the laptop.
- [o] Host-based firewall
  > A host-based firewall controls the traffic into and out of the individual device, so it applies IT's rules on any network the laptop joins.
- Antivirus and anti-malware software
  > Antivirus detects and removes malicious software already on the device. It does not filter incoming network connections.

Endpoint security protects each device on its own, which matters most when the device leaves the protection of the corporate network. Each control has its own job: encryption protects stored data, antivirus removes malware, EDR watches for suspicious behavior and responds, and a host-based firewall controls the traffic into and out of the device. Only the host-based firewall blocks incoming connections by rule, so it is the control that protects a laptop on a hotel's network.

</MultipleChoice>

### System Hardening {/* #system-hardening */}

<Picture name="boarded-extra-doors" />

**System hardening** shrinks a system's attack surface by removing everything it does not need: disabling unused services and ports, removing default accounts and changing default passwords, uninstalling unneeded software, restricting administrator rights, turning on logging, and applying a secure configuration baseline such as the CIS Benchmarks.

**Example:** **Polar Inc.** builds every new server from a hardened image that disables non-essential services, removes default accounts, and applies current patches before the server is connected to the production network.

<MultipleChoice id="MCQ-ISC-00470">

Grizzly Inc. is preparing a new web server for its customer portal. The server arrived from the vendor with file-sharing and remote-desktop services turned on and several network ports open that the portal never uses. Before connecting the server to the production network, Grizzly's IT team considers four steps. Which of the following steps is an example of system hardening?

- [o] Disabling services and ports the server does not use
  > Hardening shrinks a system's attack surface by removing what it does not need, and unused services and open ports are ways in that the portal does not require.
- Installing an intrusion detection system on the server's segment
  > An IDS watches traffic and raises alerts about suspicious activity. It is a detective control that watches the attack surface rather than shrinking it.
- Adding a second server so the website stays available during outages
  > Redundancy keeps the portal running if one server fails. It adds another server to protect rather than removing anything from this one.
- Encrypting the backups the server writes each night
  > Encrypting backups protects the data in them. It does not change what the running server exposes to an attacker.

System hardening removes everything a system does not need: unused services and ports, default accounts and passwords, unneeded software, and excess administrator rights. It also turns on logging and applies a secure configuration baseline, such as the CIS Benchmarks. Each item removed is one less way for an attacker to get in. The other steps are sound controls of other kinds: an IDS detects, a second server supports availability, and encrypted backups protect data at rest.

</MultipleChoice>

### Checking a Server Against Its Baseline {/* #checking-a-server-against-its-baseline */}

<Picture name="it-auditor-at-rack" />

A server that was hardened when it was new may not be hardened today. Someone turns on a service to solve a problem and never turns it off, or an update brings back a default setting. This slow change is called **configuration drift**. So an auditor who tests hardening does not stop at the written baseline, or at the image that new servers are built from. The test compares the baseline with the settings of servers that are in use now.

**Example:** **Polar Inc.**'s auditor picks a server that was built from the hardened image in January and compares it with the baseline in June:

| Setting | Baseline | The Server in June |
|---|---|---|
| Default accounts | Removed | Removed |
| File sharing | Off | **On** |
| Administrator rights | 2 people | 2 people |
| Security logging | On | On |

File sharing was turned on for one afternoon in March, with no change request, and no one turned it off. The design of the control is sound, since the image was right. It did not operate effectively, because nothing detected the change. Polar could compare its servers with the baseline automatically every week, and investigate each difference.

The same approach works for a VPN. To test whether departed users are removed promptly, the auditor starts from HR's list of people who left and looks for each of them among the active VPN accounts. Starting from the VPN's own list would show who has access, but not who should have lost it.

### Intrusion Detection and Prevention {/* #intrusion-detection-and-prevention */}

| Feature | Intrusion Detection System (IDS) | Intrusion Prevention System (IPS) |
|---|---|---|
| **What it does** | Detects suspicious activity and raises an alert | Detects suspicious activity and **blocks** it |
| **Placement** | Passive: watches a copy of the traffic | Inline: sits directly in the traffic path |
| **Response** | Alerts people to investigate | Drops or blocks the traffic automatically |
| **Main risk** | Alerts that no one acts on in time | Blocking legitimate traffic (false positives) |

<Picture name="guard-dog-and-camera" />

Both can use **signature-based detection**, which compares traffic with known attack patterns and works well against known threats, and **anomaly-based detection**, which learns normal behavior and flags departures from it, catching some new (zero-day) attacks at the cost of more false positives.

Either kind can be wrong in two ways. A **false positive** is an alert with no attack behind it, such as an employee who signs in from a hotel while on vacation. A **false negative** is an attack with no alert, such as an intruder who signs in with a stolen password that works: no signature matches, because nothing about the sign-in itself is an attack. Too many false positives are a risk of their own, since people who are used to false alarms stop looking.

```drawing
id: FIG-ISC-00100
# One watches a copy, the other stands in the way
text: Traffic from the internet to a server, twice. An intrusion detection system watches a copy of the traffic from the side and raises an alert. An intrusion prevention system sits in the path itself and blocks the attack before it reaches the server.
svg h=384
<text x="0" y="34" font-weight="500">Detection system</text><text x="910" y="34" font-weight="500" fill="var(--green-text)">Prevention system</text>
<picture name="router" x="70" y="210" width="140" height="140" /><picture name="servers" x="700" y="210" width="140" height="140" />
<path d="M156 140H612" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M592 120L612 140L592 160" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M385 140V232" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 12" />
<picture name="bell" x="385" y="374" width="130" height="130" /><text class="ax" x="470" y="322">Raises an alert</text>
<picture name="router" x="980" y="210" width="140" height="140" /><picture name="servers" x="1610" y="210" width="140" height="140" />
<path d="M1066 140H1206" fill="none" stroke="var(--text)" stroke-width="4" /><picture name="firewall" x="1295" y="210" width="140" height="140" /><path d="M1384 140H1522" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1502 120L1522 140L1502 160" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1295" y="264" text-anchor="middle" fill="var(--green-text)">Blocks the attack itself</text>
[phone]
svg h=672 w=760
<text x="0" y="34" font-weight="500">Detection system</text>
<picture name="router" x="64" y="190" width="128" height="128" /><picture name="servers" x="694" y="190" width="128" height="128" />
<path d="M144 126H614" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M594 106L614 126L594 146" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M380 126V210" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 12" />
<picture name="bell" x="380" y="344" width="122" height="122" /><text class="ax" x="460" y="296">Raises an alert</text>
<text x="0" y="448" font-weight="500" fill="var(--green-text)">Prevention system</text>
<picture name="router" x="64" y="604" width="128" height="128" /><picture name="servers" x="694" y="604" width="128" height="128" />
<path d="M144 540H296" fill="none" stroke="var(--text)" stroke-width="4" /><picture name="firewall" x="380" y="604" width="128" height="128" /><path d="M464 540H614" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M594 520L614 540L594 560" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="380" y="656" text-anchor="middle" fill="var(--green-text)">Blocks the attack itself</text>
```

:::tip[Exam Tip]

An IDS **detects and alerts**, so it is a detective control. An IPS **detects and blocks**, so it is a preventive control. If a question asks which control would stop an attack in progress, the answer is the IPS; if it asks which would notify the security team, the answer is the IDS.

:::

<MultipleChoice id="MCQ-ISC-00471">

Kingfisher Industries wants a device in the path of traffic entering its network that automatically drops traffic matching known attack signatures, even if it sometimes blocks legitimate traffic. Should it install an intrusion detection system (IDS) or an intrusion prevention system (IPS), and how is that device primarily classified, respectively?

- IDS; detective control
  > An IDS is detective, but it watches a copy of the traffic and only raises alerts. It cannot drop traffic before it reaches the servers.
- IDS; preventive control
  > An IDS detects and alerts; it does not block anything. It neither meets Kingfisher's requirement nor counts as a preventive control.
- IPS; detective control
  > An IPS does detect attacks, but because it blocks them before they reach the servers, its primary classification is preventive.
- [o] IPS; preventive control
  > An IPS sits inline and automatically blocks traffic that matches attack signatures, stopping the attack before it succeeds, which makes it a preventive control.

An IDS is passive: it watches a copy of the traffic and alerts people to investigate, so it is a detective control. An IPS is inline: it detects suspicious traffic and blocks it automatically, so it is a preventive control. The price of automatic blocking is the risk of false positives that stop legitimate traffic, which Kingfisher has accepted.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00472">

Kodiak Corp.'s intrusion detection system (IDS) relies only on signature-based detection, with daily signature updates. Attackers in its industry are using zero-day techniques that have no signatures yet, and Kodiak will accept more false alarms to catch them. Which of the following changes best addresses the concern?

- Updating the signature database every hour instead of daily
  > More frequent updates add signatures sooner, but a zero-day attack has no signature yet, however often the database is updated.
- Replacing the IDS with an inline IPS that uses the same signatures
  > An IPS can block what it detects, but with the same signatures it still detects only known attacks.
- [o] Adding anomaly-based detection to the IDS
  > Anomaly-based detection learns normal behavior and flags departures from it, so it can catch some new attacks that no signature describes, at the cost of more false positives.
- Adding a second sensor that uses the same signatures
  > A second sensor watches more of the network, but with the same signatures it misses the same new attacks.

Signature-based detection compares traffic with known attack patterns. It works well against known threats and produces few false alarms, but it cannot recognize an attack no one has described yet. Anomaly-based detection learns what normal traffic looks like and flags departures from it, which catches some zero-day attacks but also flags unusual legitimate activity. Kodiak has accepted that trade-off, so adding anomaly-based detection is the change that addresses new attacks.

```drawing
id: FIG-ISC-00557
# What one method misses, the other can catch
text: A table. Known attack, Signatures: Caught; Anomalies: Caught if it looks unusual. New attack, Signatures: Missed; Anomalies: Caught if it looks unusual. Unusual but honest work, Signatures: Let through; Anomalies: A false alarm.
table Traffic | Signatures | Anomalies
- Known attack | Caught | Caught if it looks unusual
- New attack | __=yellow Missed__ | __Caught if it looks unusual__
- Unusual but honest work | Let through | A false alarm
[phone]
table Traffic | Signatures | Anomalies
- Known attack | Caught | If unusual
- New attack | __=yellow Missed__ | __If unusual__
- Honest, but odd | Let through | False alarm
```

</MultipleChoice>

### Firewall Types {/* #firewall-types */}

A **firewall** allows or blocks traffic between networks according to rules, and nearly every layer of a network's defenses uses one. Firewalls differ in how much of the traffic they examine:

| Type | What It Examines | Strength and Limit |
|---|---|---|
| **Packet-filtering** | Each packet's header (source and destination address, port, protocol), one packet at a time | Fast and simple, but keeps no record of connections and does not read content |
| **Stateful inspection** | Headers plus the state of each connection | Can admit replies to connections started from inside while refusing unsolicited traffic; still does not read content |
| **Application-level (proxy)** | The content of traffic for specific applications, which it relays on the user's behalf | Can block malicious content, but is slower |
| **Next-generation (NGFW)** | Stateful inspection plus awareness of applications and users, usually with intrusion prevention built in | Combines several layers in one device |
| **Web application firewall (WAF)** | The web requests sent to a particular application | Blocks attacks such as SQL injection and cross-site scripting that a network firewall lets through |

<Picture name="guest-list-rope" />

Whatever the type, a sound rule set ends by denying anything not explicitly allowed, the same default-deny idea as allowlisting, described later in this chapter.

**Example:** **Bear Co.**'s ordering website must accept web traffic from anyone, so its network firewall leaves the web server's port open. An attacker who types database commands into the order form sends ordinary-looking web traffic through that open port, and the network firewall passes it. A WAF, which reads the content of each request, can recognize the attack and block it.

```drawing
id: FIG-ISC-00101
# Only the web firewall reads the attack
text: An attacker types database commands into the order form on Bear Co.'s website. The network firewall sees ordinary web traffic for an open port and lets it pass. The web application firewall reads the content of the request and blocks it, so the attack never reaches the website.
svg h=340
<path d="M304 78H536" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M724 78H956" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M936 58L956 78L936 98" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1144 78H1376" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="4 16" />
<picture name="bug" x="210" y="160" width="160" height="160" />
<text x="210" y="232" text-anchor="middle" font-weight="500">Typed attack</text>
<text class="ax" x="210" y="280" text-anchor="middle"><tspan x="210">Hidden in the</tspan><tspan x="210" dy="46">order form</tspan></text>
<picture name="open-door" x="630" y="160" width="160" height="160" />
<text x="630" y="232" text-anchor="middle" font-weight="500">Network firewall</text>
<text class="ax" x="630" y="280" text-anchor="middle"><tspan x="630">Sees an open port,</tspan><tspan x="630" dy="46">lets it pass</tspan></text>
<picture name="firewall" x="1050" y="160" width="160" height="160" />
<text x="1050" y="232" text-anchor="middle" font-weight="500" fill="var(--green-text)">Web firewall</text>
<text class="ax" x="1050" y="280" text-anchor="middle"><tspan x="1050">Reads the request,</tspan><tspan x="1050" dy="46">blocks it</tspan></text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bike-website" x="1470" y="160" width="160" height="160" /></g>
<text x="1470" y="232" text-anchor="middle" font-weight="500">Bear&apos;s website</text>
<text class="ax" x="1470" y="280" text-anchor="middle"><tspan x="1470">Never sees</tspan><tspan x="1470" dy="46">the attack</tspan></text>
[phone]
svg h=577 w=760
<path d="M54 116V144" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 268V296" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 420V448" fill="none" stroke="var(--line)" stroke-width="4" />
<picture name="bug" x="54" y="108" width="108" height="108" />
<text x="132" y="61" font-weight="500">Typed attack</text>
<text class="ax" x="132" y="107">Hidden in the order form</text>
<picture name="open-door" x="54" y="260" width="108" height="108" />
<text x="132" y="213" font-weight="500">Network firewall</text>
<text class="ax" x="132" y="259">Sees an open port, lets it pass</text>
<picture name="firewall" x="54" y="412" width="108" height="108" />
<text x="132" y="365" font-weight="500" fill="var(--green-text)">Web firewall</text>
<text class="ax" x="132" y="411">Reads the request, blocks it</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="bike-website" x="54" y="564" width="108" height="108" /></g>
<text x="132" y="517" font-weight="500">Bear&apos;s website</text>
<text class="ax" x="132" y="563">Never sees the attack</text>
```

<MultipleChoice id="MCQ-ISC-00473">

Polar Inc.'s customer portal sits behind a stateful inspection firewall that allows web traffic to the portal's server and blocks all other traffic from the internet. A security test shows that an attacker can type database commands into the portal's search box and read other customers' records. Which control would best block this attack?

- A packet-filtering firewall in front of the existing firewall
  > A packet-filtering firewall examines only packet headers, such as addresses and ports. The attack travels as ordinary web traffic to a port the portal must keep open, so its headers look legitimate.
- Stricter port rules on the existing stateful firewall
  > The portal must accept web traffic, so the web port has to stay open. Stateful inspection tracks connections but does not read the content of the requests.
- A host-based firewall on the portal's server
  > A host-based firewall controls the traffic into and out of one device by rule. Like the network firewall, it must let web requests reach the portal, and it does not inspect what they contain.
- [o] A web application firewall in front of the portal
  > A web application firewall reads the content of each web request, so it can block attacks such as SQL injection that pass through an open web port.

Network firewalls, whether packet-filtering or stateful, decide by addresses, ports, and connection state. A portal has to accept web traffic, so an attack written into a web request, here SQL injection through the search box, passes those checks. A web application firewall examines the requests themselves and blocks known attack patterns. It supplements, rather than replaces, input validation in the application's own code.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00474">

Kingfisher Industries wants a perimeter firewall that lets employees' requests out to the internet and the replies back in, but refuses all other inbound traffic. It does not need the traffic's content examined. Which of the following is the simplest type of firewall that meets the need?

- Packet-filtering firewall
  > A packet-filtering firewall judges each packet on its own header and keeps no record of the connections in progress, so it cannot tell a genuine reply from unsolicited traffic.
- [o] Stateful inspection firewall
  > A stateful inspection firewall tracks each connection, so it admits replies to connections started from inside and refuses unsolicited inbound traffic, without reading content.
- Web application firewall
  > A WAF protects a particular web application by inspecting the requests sent to it. It is not built to manage employees' outbound connections.
- Application-level (proxy) firewall
  > A proxy firewall relays traffic and examines its content. It could do the job, but content inspection is more than Kingfisher needs, and it is slower.

Firewalls differ in how much of the traffic they examine. A packet-filtering firewall looks only at each packet's header, one packet at a time. A stateful inspection firewall also keeps track of each connection, which is exactly what Kingfisher's rule requires: replies to connections started from inside are admitted, and anything else arriving from outside is refused. Application-level and next-generation firewalls add content inspection, which Kingfisher has said it does not need.

```drawing
id: FIG-ISC-00558
# Kingfisher needs a memory, not a reader
text: Questions in order. Must the firewall read the traffic's content? If yes: Application-level or next-generation. Must it remember which connections began inside? If no: Packet-filtering. At the end: Stateful inspection.
fork
- Must the firewall read the traffic's content? | Yes > Application-level or next-generation
- Must it remember which connections began inside? | No > Packet-filtering
- (end) Stateful inspection
```

</MultipleChoice>

### Reviewing a Firewall's Rules {/* #reviewing-a-firewalls-rules */}

<Picture name="magnifier" />

A firewall reads its rules from the top, and **the first rule that fits the traffic decides**. Everything below that rule is ignored. A review compares each rule with the organization's own security standard, and it also asks whether the rules work in the order they are in.

**Example:** **Panda Industries** sells bamboo online. Its standard says that the internet may reach only the web store, that administrators sign in through one controlled computer (a **jump host**), that nothing travels unencrypted, that rules name their source, destination, and service, and that every rule keeps a log. These five of its rules fail:

| Rule | From | To | Service | Action | What Is Wrong |
|---|---|---|---|---|---|
| **4** | Internet | Accounting server | Remote desktop | Permit | Anyone can try to sign in to an internal server, and the jump host is bypassed |
| **5** | Warehouse | File server | FTP | Permit | FTP sends files and passwords unencrypted; SFTP would encrypt them |
| **6** | Sales laptops | Any | Any | Permit | Sales needs only the order system and email |
| **7** | Sales laptops | Payroll server | Any | Deny | It never runs, because rule 6 already fits the same traffic |
| **8** | Any | Any | Any | Deny | The default deny is right, but its log is off, so no one sees who was turned away |

Rule 7 shows why order matters. Read alone, it is a good rule. But when a sales laptop asks for payroll, rule 6 fits first and permits it. Rule 7 is a **shadowed rule**: a wider rule in front of it catches all of its traffic. The firewall's own counts give it away, since rule 6 was used 88,000 times last month and rule 7 not once.

```drawing
id: FIG-ISC-00803
# The firewall stops reading at rule 6
text: Questions in order. A sales laptop asks for the payroll server. Do rules 1 to 5 fit? No, they start somewhere else. Does rule 6 fit, from sales to any place? Yes: Permit. Rule 7, which denies payroll, is never read.
table A sales laptop asks for payroll | Does it fit? | Result
- Rules 1 to 5 | No, they start elsewhere | Read on
- Rule 6: sales to any place | __=yellow Yes__ | __=yellow Permit__
- Rule 7: sales to payroll, deny | Never read | None
```

A useful test is to choose a request that should fail, such as a stranger on the internet asking for the accounting server, and walk it down the list. Here rule 4 permits it, and the default deny at the end never gets a chance to refuse.

Findings are ranked by risk rather than by rule number. Rule 4 comes first, because it opens the accounting server to everyone, then rule 6, because one infected sales laptop could go anywhere. Once rule 6 names only the order system and email, rule 7 is no longer needed, since the default deny refuses payroll anyway.

A firewall rule is a change like any other, so the [change management](../information-systems/change-management.md) controls apply. Someone approves it, the ticket says why it is needed, and a temporary rule has an end date. If rule 4 was opened for one day of repairs in May and is still there in September, all three were missing. Organizations also review the whole rule set on a schedule. For those that handle payment cards, the Payment Card Industry Data Security Standard (PCI DSS) requires a review at least every six months.

---

## Vulnerability Management {/* #vulnerability-management */}

**Vulnerability management** is the ongoing process of finding, ranking, and fixing security weaknesses in systems and software. Its purpose is to shrink the window in which an attacker can exploit a known weakness. It runs as a cycle:

1. **Discover** the assets that need protecting, since you cannot scan what you do not know about.
2. **Scan** them for known vulnerabilities.
3. **Assess and prioritize** each finding by severity and by how important the affected system is.
4. **Remediate** by patching, reconfiguring, or adding a compensating control.
5. **Verify** that the fix worked, then start again.

**Vulnerability scanning** and **penetration testing** are often confused:

| Activity | Description | Approach | Frequency |
|---|---|---|---|
| **Vulnerability scanning** | Automated tools check systems for known weaknesses | Non-intrusive; lists potential weaknesses | Frequent (for example, weekly or monthly) |
| **Penetration testing** | Skilled testers try to exploit weaknesses as a real attacker would | Intrusive; shows what an attacker could actually do | Periodic (for example, annually) |

Two public resources help organizations prioritize. **CVE (Common Vulnerabilities and Exposures)** gives each publicly known vulnerability a standard identifier, such as CVE-2024-12345. The **Common Vulnerability Scoring System (CVSS)** rates severity from 0.0 to 10.0:

| CVSS Score | Severity |
|---|---|
| 0.0 | None |
| 0.1-3.9 | Low |
| 4.0-6.9 | Medium |
| 7.0-8.9 | High |
| 9.0-10.0 | Critical |

Most vulnerabilities are fixed by applying a vendor's patch, so vulnerability management depends on a sound patch management process, described in the [Change Management](../information-systems/change-management.md) chapter. A breach through a vulnerability whose patch had been available for weeks is a classic exam scenario. A good policy sets deadlines by severity, such as applying critical patches within days.

<MultipleChoice id="MCQ-ISC-00475">

Each week, Bear Co. scans every server in its asset inventory, patches critical findings within 7 days, and rescans to confirm the fixes. An attacker used a critical vulnerability in a file-sharing server missing from the inventory because the marketing department had never reported it to IT. Which step of Bear's vulnerability management cycle failed?

- [o] Discovering the assets that need protecting
  > The server was never in the inventory, so it was never scanned, prioritized, or patched. Vulnerability management cannot protect an asset the organization does not know about.
- Scanning the assets for known vulnerabilities
  > Bear scanned every inventoried server each week. The scans missed this server because it was never identified as an asset, which is an earlier step.
- Prioritizing each finding by severity and importance
  > No scan ever reported a finding on this server, so there was nothing to prioritize.
- Verifying that each fix worked
  > Verification follows remediation. This vulnerability was never found or fixed, so there was nothing to verify.

Vulnerability management runs as a cycle: discover assets, scan them, assess and prioritize the findings, remediate, and verify. Each step depends on the one before it, and discovery comes first because you cannot scan what you do not know about. Systems set up without IT's knowledge defeat an otherwise sound process; discovery tools that look for unknown devices on the network help close the gap.

```drawing
id: FIG-ISC-00559
# A server no one listed never enters the cycle
text: A timeline. Discover: One server missed. Scan: Each week. Prioritize. Patch: Within 7 days. Verify: Rescan. A period: Works for every server on the list.
timeline 0..4
- 0 w=300 Discover ;; __=yellow One server missed__
- 1 w=300 Scan ;; Each week
- 2 w=300 Prioritize
- 3 w=300 Patch ;; Within 7 days
- 4 w=300 Verify ;; Rescan
- span gray 1..4 Works for every server on the list
```

</MultipleChoice>

### Credentialed and Uncredentialed Scans {/* #credentialed-and-uncredentialed-scans */}

<Picture name="outside-and-inside-check" />

A vulnerability scanner can look at a system from outside or from inside. An **uncredentialed** (unauthenticated) scan probes the system over the network without signing in, so it sees roughly what an outside attacker would see: open ports, the services listening on them, and whatever those services reveal about their versions. A **credentialed** (authenticated) scan signs in with an account set up for the scanner, so it can read the installed software, patch levels, and configuration settings directly. Credentialed scans find far more vulnerabilities, such as an outdated browser or PDF reader that never listens on the network, and they report fewer false positives, because the scanner reads versions instead of guessing them from outside.

Each kind has a use. An uncredentialed scan from the internet shows what the organization exposes to outsiders, and a credentialed scan shows what remains to be patched on each system. The scanner's account usually has broad rights on every system it scans, so it is a privileged account and needs the same protection as one: a strong password kept in a vault, use limited to the scanner, and logging.

**Example:** **Kodiak Corp.** ran only uncredentialed scans of its 300 workstations, and the reports were nearly clean. When Kodiak gave the scanner an account and scanned again, the reports listed more than 2,000 missing patches, most of them in desktop applications that probes over the network could not see.

<MultipleChoice id="MCQ-ISC-00476">

Grizzly Inc.'s weekly vulnerability scans run from its internal network, using a scanner that has no account on the systems it scans. A penetration tester finds that most workstations run a PDF reader with a critical vulnerability that the scans never reported. Which change would best close this gap?

- Scanning every day instead of every week
  > More frequent scans repeat the same view from outside each system. A scanner that cannot see installed software misses the PDF reader however often it runs.
- [o] Giving the scanner an account so it scans with credentials
  > A credentialed scan signs in and reads installed software and patch levels directly, so it finds vulnerable applications, like the PDF reader, that never show themselves on the network.
- Running the same scans from the internet instead
  > A scan from the internet shows what outsiders can reach, which is even less than the internal scan sees. It would not reveal software installed on workstations.
- Replacing the weekly scans with an annual penetration test
  > A penetration test shows what an attacker could actually do, but it is periodic and selective. It does not replace frequent scanning of every system for known weaknesses.

An uncredentialed scan probes each system over the network, so it sees only the services that answer from outside. A PDF reader does not listen on the network, so the scan cannot tell which version is installed. A credentialed scan signs in with an account set up for the scanner and reads the installed software and patch levels, which is how it finds missing patches in desktop applications. Grizzly should protect the scanner's account as a privileged account.

</MultipleChoice>

---

## Layered Security and Defense in Depth {/* #layered-security-and-defense-in-depth */}

**Defense in depth** uses several layers of different controls so that if one layer fails, others still protect the asset. No single control is trusted to do the job alone. Controls in the layers come in three broad types:

| Type | What It Is | Examples |
|---|---|---|
| **Physical** | Controls over the physical environment | Locked doors, guards, cameras, badge readers |
| **Technical (logical)** | Controls built into technology | Firewalls, encryption, access controls, IDS and IPS, anti-malware |
| **Administrative** | Policies, procedures, and people controls | Security policies, training, background checks, segregation of duties |

The layers are often pictured from the outside in, with policies wrapped around everything and the data at the center:

```drawing
id: FIG-ISC-00102
# The data sits behind six other layers
text: Seven layers, one inside the other, each with an example. From the outside in: policies such as training, physical security such as locks, the perimeter with its firewalls, the network with its separate zones, each host with its hardening, the application with its web application firewall, and at the center the data itself, protected by encryption.
svg h=400
<rect x="0" y="0" width="1680" height="400" fill="var(--track)" />
<text x="22" y="194" font-weight="500">Policies</text>
<text class="sm" x="22" y="240">Training</text>
<rect x="234" y="22" width="1446" height="356" fill="var(--text)" fill-opacity="0.022" />
<text x="256" y="194" font-weight="500">Physical</text>
<text class="sm" x="256" y="240">Locks</text>
<rect x="468" y="44" width="1212" height="312" fill="var(--text)" fill-opacity="0.022" />
<text x="490" y="194" font-weight="500">Perimeter</text>
<text class="sm" x="490" y="240">Firewalls</text>
<rect x="702" y="66" width="978" height="268" fill="var(--text)" fill-opacity="0.022" />
<text x="724" y="194" font-weight="500">Network</text>
<text class="sm" x="724" y="240">Zones</text>
<rect x="936" y="88" width="744" height="224" fill="var(--text)" fill-opacity="0.022" />
<text x="958" y="194" font-weight="500">Host</text>
<text class="sm" x="958" y="240">Hardening</text>
<rect x="1170" y="110" width="510" height="180" fill="var(--text)" fill-opacity="0.022" />
<text x="1192" y="194" font-weight="500">Application</text>
<text class="sm" x="1192" y="240">Web firewall</text>
<rect x="1404" y="132" width="276" height="136" fill="var(--tint)" />
<text x="1426" y="194" font-weight="500">Data</text>
<text class="sm" x="1426" y="240">Encryption</text>
[phone]
svg h=596 w=760
<rect x="0" y="0" width="760" height="596" fill="var(--track)" />
<text x="26" y="55" font-weight="500">Policies</text>
<text x="734" y="55" text-anchor="end">Training</text>
<rect x="20" y="84" width="720" height="512" fill="var(--text)" fill-opacity="0.022" />
<text x="46" y="139" font-weight="500">Physical</text>
<text x="714" y="139" text-anchor="end">Locks</text>
<rect x="40" y="168" width="680" height="428" fill="var(--text)" fill-opacity="0.022" />
<text x="66" y="223" font-weight="500">Perimeter</text>
<text x="694" y="223" text-anchor="end">Firewalls</text>
<rect x="60" y="252" width="640" height="344" fill="var(--text)" fill-opacity="0.022" />
<text x="86" y="307" font-weight="500">Network</text>
<text x="674" y="307" text-anchor="end">Zones</text>
<rect x="80" y="336" width="600" height="260" fill="var(--text)" fill-opacity="0.022" />
<text x="106" y="391" font-weight="500">Host</text>
<text x="654" y="391" text-anchor="end">Hardening</text>
<rect x="100" y="420" width="560" height="176" fill="var(--text)" fill-opacity="0.022" />
<text x="126" y="475" font-weight="500">Application</text>
<text x="634" y="475" text-anchor="end">Web firewall</text>
<rect x="120" y="504" width="520" height="92" fill="var(--tint)" />
<text x="146" y="559" font-weight="500">Data</text>
<text x="614" y="559" text-anchor="end">Encryption</text>
```

**Example:** **Illini Security** protects its financial data with a locked server room (physical), a firewall and database encryption (technical), role-based access (technical), annual security training (administrative), and a policy of quarterly access reviews (administrative). An attacker who gets past the firewall still faces encryption, access controls, and monitoring.

Defense in depth does not mean repeating the same control. Two firewalls from the same vendor with the same rules add little; a firewall plus encryption plus monitoring adds a great deal, because each fails in a different way.

<RealExample logos="equifax" title="One missed patch, and no layer behind it held">

In 2017, attackers reached the personal data of at least 145.5 million people at Equifax, a company that keeps credit histories. The [Government Accountability Office's report](https://www.gao.gov/products/gao-18-559) describes what happened at each layer. A public notice of the weakness came out on March 8, but the company passed it on to an out-of-date list of people, so those who should have installed the patch never got it. A scan about a week later did not find the weakness on the website where people dispute their credit reports. A device that inspected encrypted traffic had not been doing so, because its certificate had expired about 10 months before the breach. The databases were not separated from one another, so the attackers went on from 3 databases to 48 more that had nothing to do with the website. And usernames and passwords for those databases were stored without encryption. The attack lasted for about 76 days, from May 13 until the certificate was replaced in late July and the device caught it.

```drawing
id: FIG-ISC-00804
# Every layer had a hole, and the holes lined up
text: Five layers between the internet and the data at Equifax, each with a hole in it. Patching: the notice went to an old list. Scanning: it missed the site. Inspection: the certificate had expired. Segmentation: the databases were not separated. Encryption: passwords could be read.
svg h=330
<picture name="globe" x="90" y="170" width="150" height="150" />
<picture name="database" x="1590" y="170" width="150" height="150" />
<path d="M300 0V74M300 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M320 0V74M320 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M340 0V74M340 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M360 0V74M360 124V200" fill="none" stroke="var(--road)" stroke-width="6" />
<text x="330" y="256" text-anchor="middle" font-weight="500">Patching</text><text x="330" y="302" text-anchor="middle" class="ax sm">Sent to an old list</text>
<path d="M555 0V74M555 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M575 0V74M575 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M595 0V74M595 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M615 0V74M615 124V200" fill="none" stroke="var(--road)" stroke-width="6" />
<text x="585" y="256" text-anchor="middle" font-weight="500">Scanning</text><text x="585" y="302" text-anchor="middle" class="ax sm">Missed the site</text>
<path d="M810 0V74M810 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M830 0V74M830 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M850 0V74M850 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M870 0V74M870 124V200" fill="none" stroke="var(--road)" stroke-width="6" />
<text x="840" y="256" text-anchor="middle" font-weight="500">Inspection</text><text x="840" y="302" text-anchor="middle" class="ax sm">Certificate expired</text>
<path d="M1065 0V74M1065 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M1085 0V74M1085 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M1105 0V74M1105 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M1125 0V74M1125 124V200" fill="none" stroke="var(--road)" stroke-width="6" />
<text x="1095" y="256" text-anchor="middle" font-weight="500">Segmentation</text><text x="1095" y="302" text-anchor="middle" class="ax sm">Not separated</text>
<path d="M1320 0V74M1320 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M1340 0V74M1340 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M1360 0V74M1360 124V200" fill="none" stroke="var(--road)" stroke-width="6" /><path d="M1380 0V74M1380 124V200" fill="none" stroke="var(--road)" stroke-width="6" />
<text x="1350" y="256" text-anchor="middle" font-weight="500">Encryption</text><text x="1350" y="302" text-anchor="middle" class="ax sm">Not used</text>
<path d="M190 99H1480" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" /><path d="M1468 82L1486 99L1468 116" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="90" y="256" text-anchor="middle" font-weight="500">Internet</text><text x="1590" y="256" text-anchor="middle" font-weight="500">Data</text>
[phone]
table Layer | What failed
- Patching | Notice sent to an old list
- Scanning | Missed the website
- Inspection | Certificate had expired
- Segmentation | Databases not separated
- Encryption | Passwords were readable
```

Most of these controls existed, which is the lesson for an auditor: the company had a patch process, a scanner, and an inspection device. Evidence that a control exists, such as the emailed notice, a clean scan report, or the device in its rack, is not evidence that it works. Stronger evidence is the software version on each system, the list of systems that the scan covered, and a recent alert from the device. Any one layer that worked could have stopped the attack, or made it much smaller.

The report also lists what Equifax said it changed afterward, which the GAO did not test. Among the changes are a patching process that confirms each fix, tools that monitor the network continuously, limits on the traffic between its servers, and a chief information security officer who reports to the chief executive.

</RealExample>

<MultipleChoice id="MCQ-ISC-00477">

Panda Industries protects the database that holds its customers' payment data with a perimeter firewall. If the firewall were misconfigured or bypassed, nothing else would stand between an attacker and the data. The security manager has budget for one more measure and wants the one that best applies defense in depth. Which measure should she choose?

- A second firewall from the same vendor, with the same rules
  > Two firewalls with the same rules fail in the same way. An attack that gets through one gets through the other, so the second adds little.
- [o] Encryption of the customer data in the database
  > Encryption protects the data itself and fails in a different way from a firewall, so an attacker who gets past the perimeter still faces data that is unreadable without the keys.
- Stricter rules on the existing perimeter firewall
  > Tightening the firewall improves a layer that already exists. If that layer is bypassed, the data is still unprotected.
- A standby firewall that takes over if the first one fails
  > A standby firewall keeps the perimeter running if the first one breaks down. It adds availability to the same layer, not a new layer of protection.

Defense in depth uses several layers of different controls, so that the failure of one does not expose the asset. Repeating or strengthening the same control adds less than adding a control that fails in a different way. Encrypting the data adds a layer at the center of the model, around the data itself, behind the perimeter.

</MultipleChoice>

---

## Least Privilege, Zero Trust, Allowlisting, and Need to Know {/* #least-privilege-zero-trust-allowlisting-and-need-to-know */}

These principles govern who gets access to what:

| Principle | Definition | Application |
|---|---|---|
| **Least privilege** | Users and systems get only the minimum access needed for their duties | An accounts payable clerk can enter and process invoices but cannot approve payments or see payroll |
| **Zero trust** | No user, device, or network location is trusted by default; every request is verified | Users inside the office must authenticate and be authorized for each resource, just like remote users |
| **Whitelisting (allowlisting)** | Only explicitly approved items (applications, IP addresses, email senders) are allowed; everything else is denied | Only approved software can run on company workstations |
| **Need to know** | Access to specific information is limited to people who need that information for their job | A tax accountant at **Bear Co.** can see client tax returns but not audit engagement files |

Least privilege and need to know are close cousins. Least privilege limits the **level** of access (read, change, approve); need to know limits **which information** a person can see.

Allowlisting is the opposite of a **denylist** (blacklist), which blocks known-bad items and lets everything else through. A denylist cannot stop malware it has never seen; an allowlist can, because anything not on the approved list is blocked by default.

<MultipleChoice id="MCQ-ISC-00478">

Polar Inc.'s antivirus software blocks programs that match its list of known malware, but a new strain of ransomware that no vendor had yet identified recently ran on several of its workstations. Polar wants to make sure that no program can run on a workstation unless IT has approved it in advance. Which of the following approaches meets this goal?

- [o] Allowlisting
  > An allowlist permits only explicitly approved programs. Anything not on the list, including malware no one has seen before, is blocked by default.
- Denylisting
  > A denylist blocks known-bad programs and lets everything else run. That is how Polar's antivirus already works, and it is why the new strain got through.
- Least privilege
  > Least privilege limits the level of access users and systems receive. It does not decide which programs are allowed to run.
- Need to know
  > Need to know limits which information a person can see. It does not control which programs run on a workstation.

The difference between the two list approaches is the default. A denylist allows everything not known to be bad, so it cannot stop malware it has never seen. An allowlist denies everything not explicitly approved, so new malware is blocked simply because it is not on the list. Application allowlisting is the control that meets Polar's goal.

```drawing
id: FIG-ISC-00560
# The two lists differ on what no one has seen before
text: A table. Approved software, Denylist: Runs; Allowlist: Runs. Known malware, Denylist: Blocked; Allowlist: Blocked. New ransomware, Denylist: Runs; Allowlist: Blocked.
table Program | Denylist | Allowlist
- Approved software | Runs | Runs
- Known malware | Blocked | Blocked
- New ransomware | __=yellow Runs__ | __Blocked__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00479">

Panda Industries has six HR generalists, each assigned to support certain departments. All six have the same rights in the HR system: they can view and update personnel files but cannot approve pay changes. Panda wants each generalist to see only the personnel files of employees in the departments that generalist supports. Which of the following principles does Panda want to apply?

- Least privilege
  > Least privilege limits the level of access, such as read, change, or approve. The generalists' level of access stays the same; what changes is which files each can see.
- Zero trust
  > Zero trust means no user, device, or location is trusted by default, so every request is verified. It concerns how each request is checked, not which employees' files a generalist's job requires.
- [o] Need to know
  > Need to know limits access to specific information to the people who need it for their jobs, here the files of the departments each generalist supports.
- Allowlisting
  > Allowlisting permits only explicitly approved items, such as applications, IP addresses, or email senders. It does not divide information among users.

Least privilege and need to know are close cousins, and the difference is what they limit. Least privilege sets the level of access a user gets, which Panda has already done by letting the generalists view and update files but not approve pay changes. Need to know sets which information a user can see at that level. Restricting each generalist to the files of the departments they support is need to know.

```drawing
id: FIG-ISC-00561
# One principle cuts a column, and the other cuts a row
text: A table. Departments they support, View and update: Yes; Approve pay changes: No: least privilege. Other departments, View and update: No: need to know; Approve pay changes: No.
table Personnel files | View and update | Approve pay changes
- Departments they support | Yes | No: least privilege
- Other departments | __No: need to know__ | No
[phone]
table Files | View, update | Approve pay
- Their departments | Yes | No
- Others | __No__ | No
small Least privilege cuts the last column. Need to know cuts the last row.
```

</MultipleChoice>

### Zero Trust {/* #zero-trust */}

<Picture name="badge-at-every-door" />

Traditional security drew a hard perimeter and trusted everyone inside it, sometimes called the "castle and moat" approach. Once an attacker crossed the moat, they could move freely. **Zero trust** drops the idea of a trusted inside. It rests on three ideas:

- **Verify explicitly.** Authenticate and authorize every request using all available signals: identity, device health, location, and the resource requested.
- **Use least privilege.** Grant the minimum access, for the minimum time.
- **Assume breach.** Design as if an attacker is already inside, using segmentation, encryption, and continuous monitoring to limit the damage.

Zero trust is an approach to architecture, not a product you can buy. If a scenario describes verifying every access request regardless of whether the user is inside or outside the corporate network, the principle is zero trust.

<MultipleChoice id="MCQ-ISC-00480">

Grizzly Inc. is redesigning its network on zero trust principles. Its employees work both in its offices and from home, and its IT staff administer the servers. Which of the following practices would the new design include?

- Strong VPN encryption, so that remote users can be trusted like users in the office
  > Zero trust trusts no network location, inside or out. Making remote users as trusted as office users keeps the old idea of a trusted inside.
- A hardened perimeter firewall, with fewer checks on traffic already inside the network
  > That is the "castle and moat" approach zero trust replaces. Once an attacker crossed the perimeter, traffic inside would face little scrutiny.
- Permanent administrator rights for IT staff, so that they can respond quickly
  > Zero trust grants the minimum access for the minimum time. Standing administrator rights give an attacker who steals an IT account everything at once.
- [o] Verification of the user's identity and device health on each request
  > Verifying explicitly means authenticating and authorizing every request using all available signals, such as identity, device health, and location, whether the user is in the office or at home.

Zero trust rests on three ideas: verify explicitly, use least privilege, and assume breach. No user, device, or network location is trusted by default, so each request is checked on its own merits. The other three practices each trust something zero trust does not: a network location, the perimeter, or an account that keeps broad rights it needs only occasionally.

</MultipleChoice>

---

## Technology Acceptable Use Policies {/* #technology-acceptable-use-policies */}

A **technology acceptable use policy (AUP)** sets the rules for how employees and other users may use the organization's technology: computers, networks, email, internet access, and mobile devices. It sets clear expectations, reduces security and legal risk, supports compliance, and gives the organization a basis for discipline when the rules are broken.

| Section | What It Covers |
|---|---|
| **Scope** | Who the policy applies to (employees, contractors, vendors) and which systems |
| **Permitted use** | Business use and any allowed personal use |
| **Prohibited activities** | Such as installing unauthorized software, illegal downloads, harassment |
| **Security responsibilities** | Password rules, locking screens, reporting suspected incidents |
| **Monitoring** | Notice that the organization may monitor use of its systems |
| **Consequences** | Discipline for violations |

The scope decides how far every other section reaches, so a gap there is a gap everywhere. Suppose **Illini Entertainment**'s policy covers "employees, on company computers". The freelancers who film its concerts use its network every night, and none of the rules apply to them. Neither do the rules apply to the work email on a tour manager's personal phone. A good scope names everyone who uses the systems (employees, contractors, and vendors) and every device that holds the organization's data, whoever paid for it.

A signed policy is not a control over the technology itself. The signatures show that people were told the rules, and they support discipline. Whether a rule is followed shows up in the systems: the settings on the devices, the software installed on them, and the records of what happened the last time something went wrong.

<MultipleChoice id="MCQ-ISC-00481">

Kodiak Corp. reviewed an employee's company email. She objects that she never agreed to this and that Kodiak's acceptable use policy, which applies to all employees and contractors, allows limited personal use. Which section of the policy should have told her that Kodiak may review her use of its systems?

- Scope
  > The scope section says who the policy applies to and which systems it covers, here all employees and contractors. It does not tell them their use may be watched.
- [o] Monitoring
  > The monitoring section gives notice that the organization may monitor use of its systems, including email, so users know not to expect privacy there.
- Permitted use
  > Permitted use says what business and personal use is allowed. Allowing some personal use does not make that use private; whether Kodiak may review it is a monitoring question.
- Consequences
  > The consequences section sets out discipline for violations. It applies after a review finds a violation and does not give notice of the review itself.

An acceptable use policy sets clear expectations for how people may use the organization's technology. Its sections each do a job: scope says who and what it covers, permitted use and prohibited activities set the rules, security responsibilities list the user's duties, monitoring gives notice that the organization may watch use of its systems, and consequences set the discipline. Notice of monitoring is what supports a review like Kodiak's, so the monitoring section is the one that should have told the employee her email could be reviewed.

</MultipleChoice>

### BYOD and Mobile Devices {/* #byod-and-mobile-devices */}

The blueprint asks specifically about mobile technology and **bring your own device (BYOD)** policies, which govern personal devices used for work. The organization controls these devices less, so the policy has to compensate:

| BYOD Risk | Policy Response |
|---|---|
| Data exposed when a personal device is lost or stolen | Require encryption, a passcode, and remote wipe |
| Personal and work data mixed together | Use containerization to keep work data in a separate, managed space |
| Outdated or insecure devices | Require a minimum operating system version and current updates before granting access |
| Unapproved apps reaching corporate data | Allow access to corporate data only through approved apps |
| Employee privacy concerns | State clearly what the organization can and cannot see or erase on a personal device |

**Example:** **Illini Entertainment** lets employees read email on personal phones only if they enroll in its MDM system, use at least a six-digit passcode, and keep encryption on. Company data is wiped remotely if the phone is reported lost or the employee leaves.

Containerization also makes a **selective wipe** possible: when a phone is lost or its owner leaves, the organization erases the work container and leaves the owner's photos, messages, and apps alone. That answers the main privacy objection employees raise to enrolling a personal device.

<MultipleChoice id="MCQ-ISC-00482">

Many Bear Co. employees refuse to enroll their personal phones in mobile device management, fearing that Bear could read or erase their personal data. Bear wants to erase its work data from any phone that is lost or whose owner leaves. Which of the following policy responses best meets both concerns?

- Requiring a six-digit passcode and encryption on every phone
  > A passcode and encryption protect data on a lost phone, but they give Bear no way to erase its data when an employee leaves.
- Erasing the entire phone whenever it is lost or its owner leaves
  > A full wipe protects Bear's data but destroys the employee's personal photos and messages, the very concern that keeps employees from enrolling.
- [o] Keeping work data in a managed container that Bear can wipe alone
  > Containerization separates work data from personal data, so Bear can erase the work container from a lost phone or a departing employee's phone without touching personal content.
- Requiring a minimum operating system version before granting access
  > A minimum operating system version addresses outdated, insecure devices. It does not let Bear erase its data or reassure employees about their privacy.

BYOD policies must protect the organization's data on devices it does not own while respecting the owner's privacy. Containerization keeps work email, files, and approved apps in a separate, managed space. The organization controls only that space: it can require a passcode for it, encrypt it, and wipe it remotely, while the employee's personal data stays out of reach. The policy should also say plainly what the organization can and cannot see or erase.

</MultipleChoice>

### Company Phones, Personal Phones, and Remote Wipe {/* #company-phones-personal-phones-and-remote-wipe */}

<Picture name="phone-return" />

What an organization may do to a phone depends on who owns it. NIST's [guidelines on mobile devices](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-124r2.pdf) describe several arrangements, and three cover most cases. Some organizations issue phones for work alone. Others issue a phone and allow some personal use of it, which is called **corporate-owned, personally enabled (COPE)**. Under BYOD, the employee owns the phone.

| Arrangement | Who Owns It | Personal Use | What a Remote Wipe Usually Takes |
|---|---|---|---|
| **Work use only** | The organization | Little or none | The whole device |
| **COPE** | The organization | Some, within limits | The whole device |
| **BYOD** | The employee | It is the employee's phone | Only the work container |

On a COPE phone, both the device and the information on it belong to the organization, and the policy should tell employees so before they store family photos on it. Under BYOD the organization has the least control, so the policy has to do the most.

A **remote wipe** is a command sent over the network, so a phone that is off, out of battery, or out of range does not receive it until it is back on and connected. Someone could also read the data before the command arrives. That makes the wipe one layer among several. Until it happens, the passcode and encryption protect the data, which is why the policy requires both before the phone receives its first work email.

**Example:** A tour manager at **Illini Entertainment** leaves a personal phone in a taxi at 11:00 p.m. and reports it at 11:10. Because the phone is enrolled, IT erases the work container at 11:15. The contracts were exposed for 15 minutes, behind a passcode and encryption, and the family photos are still on the phone when the driver returns it on Sunday. Without enrollment, IT could only have erased everything or nothing, and the employee had never agreed to either.

```drawing
id: FIG-ISC-00805
# Agreed ahead of time, done in 15 minutes
text: A timeline of one night. At 11:00 p.m. the phone is left in a taxi. At 11:10 its owner calls IT. At 11:15 IT erases the work side alone. The contracts were exposed for 15 minutes, and the personal side is untouched.
timeline 0..20 pad=190
- 0 11:00 p.m. ;; Left in a taxi
- 10 11:10 p.m. ;; The owner calls IT
- 15 ^ 11:15 p.m. ;; Work side erased
- span green 0..15 The contracts are exposed
```

To test these rules, look past the signed policies to the MDM system. Suppose it lists 90 phones that receive Illini's email, and 84 meet every requirement. The other 6 run an outdated version, which the policy says must be cut off until they are updated. If those 6 were cut off, the control worked. If they still receive email, the rule is well designed and is not operating.

---

## COSO Frameworks for Cyber Risk {/* #coso-frameworks-for-cyber-risk */}

<Picture name="board" />

The blueprint asks how the COSO frameworks can be used to assess cyber risks and controls. The References limit any COSO task to the two COSO guides they list. The one written for this task is *Managing Cyber Risk in a Digital Age* (2019), which applies the five components of COSO's 2017 enterprise risk management (ERM) framework to cyber risk; the other, *Enterprise Risk Management for Cloud Computing*, is covered in the [IT Infrastructure](../information-systems/it-infrastructure.md) chapter. The point is that cyber risk is a business risk, managed with the same discipline as any other, and not just an IT problem.

| ERM Component | Applied to Cyber Risk |
|---|---|
| **Governance and culture** | The board oversees cyber risk, and leadership builds a culture in which security is everyone's job |
| **Strategy and objective-setting** | Cyber risk is considered when setting strategy, and the organization defines how much cyber risk it will accept (its risk appetite) |
| **Performance** | Cyber risks are identified, assessed, and prioritized by severity, and responses are chosen and carried out |
| **Review and revision** | The organization watches for changes, such as new technology or new threats, that alter its cyber risk, and improves its approach |
| **Information, communication, and reporting** | Cyber risk information reaches the right people, including regular reporting to the board |

<Picture name="soc-trust-boundary" />

You will also meet COSO's *Internal Control - Integrated Framework* (2013) on this exam, by way of the Trust Services Criteria: their common criteria restate its 17 principles, grouped under its five components (control environment, risk assessment, control activities, information and communication, and monitoring activities). Those components apply to cybersecurity controls just as they apply to financial reporting controls, and one of the principles specifically calls for general controls over technology. Using COSO lets management and auditors evaluate cyber risk with a structure they already know.

<MultipleChoice id="MCQ-ISC-00483">

Bear Co. uses COSO's *Managing Cyber Risk in a Digital Age* to assess its cyber risk. While setting its strategy for expanding into online sales, Bear's board decides how much cyber risk the company is willing to accept in pursuing that strategy. Under the enterprise risk management components that the guide applies, which of the following components does this decision fall under?

- Governance and culture
  > Governance and culture covers the board's oversight of cyber risk and a culture in which security is everyone's job. The board is the one acting here, but defining risk appetite while setting strategy belongs to another component.
- [o] Strategy and objective-setting
  > This component covers considering cyber risk when setting strategy and defining how much risk the organization will accept, its risk appetite.
- Performance
  > Performance covers identifying, assessing, and prioritizing individual cyber risks and choosing responses, work that happens within the risk appetite already set.
- Information, communication, and reporting
  > This component covers getting cyber risk information to the right people, including reporting to the board. It does not set the appetite.

The guide applies the five components of COSO's enterprise risk management framework to cyber risk. Defining risk appetite, the amount of risk the organization will accept in pursuit of its strategy, belongs to strategy and objective-setting. The component depends on what the activity is, not on who carries it out, so a board decision can fall outside governance and culture.

</MultipleChoice>

### Choosing a Risk Response {/* #choosing-a-risk-response */}

Once a cyber risk has been assessed, the performance component of COSO's ERM framework has management choose a response to it. The framework names five:

| Response | What the Organization Does | Cyber Example |
|---|---|---|
| **Accept** | Takes no action to change the risk's severity | Leaving a low-rated weakness on an internal test server as it is |
| **Avoid** | Removes the risk, usually by exiting or not starting the activity | Dropping a planned online store whose cyber risk exceeds the appetite |
| **Pursue** | Takes on more risk to achieve better performance | Launching a mobile app that holds customer data, to grow sales |
| **Reduce** | Acts to lower the risk's likelihood or impact | Adding multi-factor authentication, encryption, or backups |
| **Share** | Transfers or shares part of the risk with another party | Buying cyber insurance, or outsourcing a function to a specialist provider |

<Picture name="insurance" />

Most of the controls in this chapter are ways to reduce risk. Many IT risk policies use only four responses and call reduce and share "mitigate" and "transfer"; COSO adds pursue for a deliberate decision to take on more risk for a better result.

The choice depends on the risk appetite set under strategy and objective-setting. A risk already within the appetite may simply be accepted; one beyond it must be reduced, shared, or avoided. Sharing moves part of the financial consequences, not the responsibility: an organization that outsources its card processing still answers to its customers if their data is exposed.

**Example:** **Kingfisher Industries** assesses the risk that ransomware halts its plants. It reduces the risk with segmentation and offline backups, shares part of the cost with a cyber insurance policy, and accepts the small risk that remains, because it is within the appetite the board has set.

<MultipleChoice id="MCQ-ISC-00484">

Panda Industries has assessed four cyber risks and chosen a response to each. Under COSO's enterprise risk management framework, which of the following actions is an example of sharing a risk?

- Requiring multi-factor authentication for all remote access
  > Multi-factor authentication lowers the likelihood that a stolen password leads to a breach. Acting to lower likelihood or impact is reducing the risk.
- [o] Buying a cyber insurance policy that covers breach costs
  > Insurance transfers part of the financial impact of an incident to the insurer, which is how COSO's framework describes sharing a risk.
- Canceling a planned customer portal whose risk exceeds appetite
  > Not going ahead with the activity removes the risk altogether. That is avoiding the risk.
- Leaving a low-rated weakness on a test server as it is
  > Taking no action to change a risk's severity is accepting it, which is reasonable when the risk is within the appetite.

COSO's framework names five responses: accept, avoid, pursue, reduce, and share. Sharing transfers or shares part of a risk with another party, as insurance does, though Panda keeps its responsibility to the people whose data it holds. Multi-factor authentication reduces a risk, canceling the portal avoids one, and leaving the test server alone accepts one.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00485">

A new mobile ordering app is expected to raise Bear Co.'s sales by 20% but would increase its exposure to cyber attacks. The added risk is within the cyber risk appetite the board has set, and Bear goes ahead. Under COSO's enterprise risk management framework, which risk response has Bear chosen?

- Accept
  > Accepting means taking no action to change the severity of a risk that already exists. Bear has deliberately taken on more risk in order to perform better.
- Avoid
  > Avoiding would mean declining the app so that the risk never arises. Bear went ahead with it.
- [o] Pursue
  > Pursuing means taking on more risk to achieve better performance, here higher sales, while staying within the risk appetite.
- Share
  > Sharing transfers part of a risk to another party, such as an insurer. Nothing in Bear's decision moves any of the risk to someone else.

Accept and pursue are easy to confuse, because in both the organization lives with a risk. Accepting leaves an existing risk as it is. Pursuing is a decision to take on more risk because the expected gain in performance is worth it, and it still has to fit within the risk appetite. Bear chose the app, and its added cyber risk, to grow sales.

```drawing
id: FIG-ISC-00563
# Bear takes on more risk to sell more
text: Questions in order. Does Bear drop the app? If yes: Avoid. Does it lower the risk, or pass some to others? If yes: Reduce, or share. Does it take on more risk, to sell more? If no: Accept. At the end: Pursue.
fork
- Does Bear drop the app? | Yes > Avoid
- Does it lower the risk, or pass some to others? | Yes > Reduce, or share
- Does it take on more risk, to sell more? | No > Accept
- (end) Pursue
```

</MultipleChoice>

---

## Preventive, Detective, and Corrective Controls {/* #preventive-detective-and-corrective-controls */}

Controls are also classified by **when** they act relative to a security event:

| Control Type | Purpose | Timing | Examples |
|---|---|---|---|
| **Preventive** | Stop the event from happening | Before | Firewalls, access controls, encryption, IPS, hardening, training |
| **Detective** | Discover that an event is happening or has happened | During or after | IDS, log analysis, security monitoring, audit trails |
| **Corrective** | Limit the damage and restore normal operations | After | Quarantining infected files, applying patches, restoring from backups, incident response |

| Control | Preventive | Detective | Corrective |
|---|---|---|---|
| Firewall | Yes | No | No |
| Intrusion prevention system | Yes | No | No |
| Intrusion detection system | No | Yes | No |
| Antivirus and anti-malware | Yes | Yes | Yes |
| System hardening | Yes | No | No |
| Log analysis and SIEM | No | Yes | No |
| Patches | No | No | Yes |
| Virus quarantining | No | No | Yes |
| Encryption | Yes | No | No |
| Security awareness training | Yes | No | No |
| Access control lists | Yes | No | No |
| Backup and recovery | No | No | Yes |

A single control can play more than one role. Anti-malware software **prevents** known malware from running, **detects** malware already present, and **quarantines** infected files. When a question asks for the primary classification, choose the control's main purpose. (Patches are listed as corrective because they fix a known flaw; applied before an attack, they also prevent it.)

Two pairs are easy to confuse. An intrusion **detection** system raises an alarm, so it is detective, while an intrusion **prevention** system blocks the traffic, so it is preventive. And one event can set off two controls: when someone enters five wrong passwords in a row, the lockout is preventive, because there is no sixth try, and the alert to the security team is detective.

Each type also leaves different evidence. For a preventive control, look at the settings on every system, not on one. For a detective control, look at who received the alert, when, and what they did about it. For a corrective control, ask for the results of the last restore that someone tested.

**Example:** **Bear Co.** suffers a ransomware attack. Its preventive controls (email filtering and the firewall) fail to stop the phishing email. Its detective controls (EDR and a security information and event management, or SIEM, system) spot the mass encryption within minutes, and its corrective controls (isolating the affected machines and restoring from backups) limit the data loss to less than an hour of transactions.

```drawing
id: FIG-ISC-00103
# Spotted in minutes, so little data was lost
text: Bear Co.'s ransomware attack in three steps. The preventive controls, email filtering and the firewall, miss the phishing email. The detective controls, EDR and SIEM, spot the mass encryption within minutes. The corrective controls isolate the machines and restore the backups, so less than an hour of transactions is lost.
svg h=426
<trail y="230" stops="280, 840, 1400" />
<picture name="phishing" x="280" y="170" width="170" height="170" />
<text x="280" y="318" text-anchor="middle" font-weight="500">Preventive controls</text>
<text class="ax" x="280" y="366" text-anchor="middle"><tspan x="280">The email filter and</tspan><tspan x="280" dy="46">the firewall miss it</tspan></text>
<picture name="radar" x="840" y="170" width="170" height="170" />
<text x="840" y="318" text-anchor="middle" font-weight="500" fill="var(--green-text)">Detective controls</text>
<text class="ax" x="840" y="366" text-anchor="middle"><tspan x="840">Monitoring spots it</tspan><tspan x="840" dy="46">within minutes</tspan></text>
<picture name="restore-test" x="1400" y="170" width="170" height="170" />
<text x="1400" y="318" text-anchor="middle" font-weight="500">Corrective controls</text>
<text class="ax" x="1400" y="366" text-anchor="middle"><tspan x="1400">Machines isolated,</tspan><tspan x="1400" dy="46">backups restored</tspan></text>
small Less than an hour of transactions was lost.
[phone]
svg h=471 w=760
<path d="M54 116V190" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 314V342" fill="none" stroke="var(--line)" stroke-width="4" />
<picture name="phishing" x="54" y="108" width="108" height="108" />
<text x="132" y="61" font-weight="500">Preventive controls</text>
<text class="ax" x="132" y="107"><tspan x="132">The email filter and</tspan><tspan x="132" dy="46">the firewall miss it</tspan></text>
<picture name="radar" x="54" y="306" width="108" height="108" />
<text x="132" y="259" font-weight="500" fill="var(--green-text)">Detective controls</text>
<text class="ax" x="132" y="305">Monitoring spots it within minutes</text>
<picture name="restore-test" x="54" y="458" width="108" height="108" />
<text x="132" y="411" font-weight="500">Corrective controls</text>
<text class="ax" x="132" y="457">Machines isolated, backups restored</text>
small Less than an hour of transactions was lost.
```

<MultipleChoice id="MCQ-ISC-00486">

Bear Co.'s anti-malware software has just flagged ransomware files on three workstations. Before investigating how the malware got in, the security team wants to stop the files from running and spreading to other machines. Which control should the team use, and how is it classified, respectively?

- Hardening the workstations; preventive
  > Hardening shrinks the attack surface before an attack. The malware is already on the workstations, so a preventive control is too late to contain it.
- Analyzing the workstations' logs in the SIEM; detective
  > Log analysis can show how the malware arrived and where else it went, which helps the investigation, but it does not stop the files from running or spreading.
- Quarantining the infected files; detective
  > The anti-malware software's detection has already happened. Quarantining is the response that limits the damage, so it is corrective, not detective.
- [o] Quarantining the infected files; corrective
  > Quarantining isolates the malicious files so they cannot run or spread. It acts after the malware has arrived, to limit the damage, which makes it corrective.

Preventive controls act before an event (hardening, firewalls, IPS), detective controls find an event during or after it (IDS, log analysis), and corrective controls limit the damage and restore operations afterward (quarantining, patches, restoring from backups). Anti-malware software plays all three roles, but the action asked for here, isolating files already found, is corrective.

</MultipleChoice>

### Log Analysis and SIEM {/* #log-analysis-and-siem */}

<Picture name="log-lumber-reader" />

Logs record what happens on a system: sign-ins and failed sign-in attempts, changes to accounts and permissions, administrators' actions, and traffic allowed or blocked. **Log analysis** is a detective control only if someone, or something, reviews the logs and acts on what they show. A log no one reads detects nothing.

Even a small organization produces far more log entries than people can read, so it collects them in one place. A **security information and event management (SIEM)** system gathers logs from firewalls, servers, applications, and endpoints, puts them in a common format, and **correlates** them: it applies rules that link events from different sources into one pattern and raises an alert when the pattern appears. Several failed VPN sign-ins from abroad, then a successful one, then a large download from the file server each look routine in their own system's log. Together they look like a stolen account.

Logs are evidence, so they must be trustworthy:

- **Synchronized time.** Every system's clock should follow a common time source, or events from different systems cannot be put in order.
- **Protection from change.** Logs should be sent as they are written to a central store that the people whose actions they record cannot alter or delete. An attacker covering their tracks goes for the local logs first, and so would an administrator hiding a misuse of rights.
- **Retention.** Logs must be kept long enough to investigate an incident that comes to light months later.

<MultipleChoice id="MCQ-ISC-00487">

After failed attempts from another country, an attacker used a stolen password to sign in to Kodiak Corp.'s VPN, copied much of its file server, and emailed files to an outside address. Each step looked routine in its own system's log, which is reviewed weekly. Which of the following controls would most likely have detected the attack while it was under way?

- Reviewing each system's log every day instead of weekly
  > More frequent reviews of separate logs would still examine each step on its own, where each looked routine. The pattern appears only when the logs are combined.
- Keeping each system's logs for seven years instead of one
  > Longer retention helps an investigation after the fact. It analyzes nothing, so it detects nothing while the attack is under way.
- [o] A SIEM that correlates events across the three systems
  > A SIEM collects the logs centrally and applies rules that link events from different sources, so the failed sign-ins, the download, and the forwarding can raise one alert as they happen.
- An intrusion prevention system at the network perimeter
  > The attacker signed in with a valid password over the VPN, so the traffic matched no attack signature. An IPS blocks known attack patterns; it does not link events across systems.

Log analysis detects only what someone looks for. Reviewing each system's log on its own misses an attack whose steps each look normal in isolation. A security information and event management system gathers the logs in one place and correlates them, so a pattern across systems (failed sign-ins from abroad, a successful sign-in, a large download, and outside forwarding) triggers an alert in time to respond.

```drawing
id: FIG-ISC-00564
# Four routine entries, and one attack
text: A timeline. Failed sign-ins: VPN log. A good sign-in: VPN log. A large copy: File server log. Files sent out: Email log. A period: A SIEM reads them together.
timeline 0..3
- 0 w=360 Failed sign-ins ;; VPN log
- 1 w=360 A good sign-in ;; VPN log
- 2 w=360 A large copy ;; File server log
- 3 w=360 Files sent out ;; Email log
- span green 0..3 A SIEM reads them together
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00488">

Polar Inc.'s database administrators have full rights on the database server, including the right to change and delete the server's audit logs. Polar's internal auditors note that an administrator who misused those rights could also erase the record of doing so. Which of the following changes best addresses this concern?

- [o] Forwarding the logs at once to a store the administrators cannot alter
  > Copying each entry as it is written to a store outside the administrators' control keeps a record of their actions that they cannot change or delete, even with full rights on the server.
- Having each administrator review the audit log of his or her own work weekly
  > A review of one's own work is not independent, and an administrator hiding misuse could alter the log before reviewing it.
- Increasing the level of detail the database records in its audit log
  > More detail makes the log more useful, but it still sits on the server, where the administrators can change or delete it.
- Synchronizing the database server's clock with a central time source
  > Synchronized clocks let events from different systems be put in order. They do not stop anyone from editing the log.

Logs are evidence only if the people whose actions they record cannot change them. Administrators with full rights on a server can alter its local logs, so the logs should be sent, as they are written, to a central store under someone else's control, such as a SIEM or a write-once log server. Detail, time synchronization, and review all matter, but none of them protects the log from the people it records.

</MultipleChoice>

### Reading an Attack Across Several Logs {/* #reading-an-attack-across-several-logs */}

An entry in a log seldom means much by itself. Put in order with entries from other systems, it can show what happened and what to do next.

**Example:** These six entries are from one Sunday night at **Grizzly Inc.**, where Ivy runs the payroll system:

| Time | Log | Entry |
|---|---|---|
| 2:05 a.m. | VPN | Ivy's account: wrong password, six times |
| 2:13 a.m. | VPN | Ivy's account: signed in, from a country where Grizzly has no employees |
| 2:18 a.m. | Payroll system | Ivy's account created an account named backup2 |
| 2:24 a.m. | Payroll system | backup2 copied 4.2 gigabytes of payroll files |
| 2:27 a.m. | Payroll system | backup2 cleared the local log |
| 2:28 a.m. | SIEM | Alert |

Three people who each read one log might each find an innocent explanation: a mistyped password, an account that IT needed, and the nightly backup. Together the entries leave little doubt, and each step had a purpose. The purpose of the second account was to keep a way in, and it shows what the response has to cover. If Grizzly only changes Ivy's password, the intruder returns as backup2, so both accounts must be disabled.

```drawing
id: FIG-ISC-00806
# Each step of the night had a purpose
text: A timeline of one night. From 2:05 to 2:13 a.m. the intruder gets in with Ivy's account. At 2:18 they create a second account, to stay in. At 2:24 they copy the payroll files. At 2:27 they clear the log, to hide it.
timeline 0..10 pad=190
- 0.4 2:05 to 2:13 ;; Getting in
- 3.5 ^ 2:18 ;; Staying in
- 6.6 2:24 ;; Taking the files
- 9.7 ^ 2:27 ;; Hiding it
```

The example also shows why logs need the protections listed above. The intruder cleared the payroll system's own log, and the entries survived because each had already been sent to the SIEM. And if the payroll system's clock had been 14 minutes slow, its log would have put the copying at 2:10 a.m., three minutes before anyone signed in.

### Testing Whether Logging Works {/* #testing-whether-logging-works */}

An auditor who relies on logging and monitoring tests more than whether a SIEM has been installed:

- **Is every system included?** Compare the asset inventory with the list of systems that send their logs. If 40 servers are in scope and 37 send logs, an intruder on one of the other three would leave no trace in the SIEM.
- **Is the right information recorded?** Successful sign-ins matter as much as failed ones, and so do new accounts, changes to access rights, and administrators' actions. If Grizzly had kept only failed sign-ins, it would have had the first entry and none of the rest.
- **Can anyone change the central copy?** Inspect who has rights to delete or edit entries there. The administrators whose actions the logs record should not be among them.
- **Do the clocks agree, and are logs kept as long as policy requires?**
- **Does someone act?** Select a sample of alerts and inspect the record of each investigation: who looked, when, what they found, and what they did. An alert at 2:28 a.m. on Sunday that no one opens until Monday at 9:00 a.m. has waited more than 30 hours. The tool worked, and the control did not.

---

## Identification and Authentication {/* #identification-and-authentication */}

**Identification** is claiming an identity, such as entering a username. **Authentication** is proving the claim. Together they come before any decision about what the user may do.

| Factor | Category | Examples |
|---|---|---|
| **Something you know** | Knowledge | Passwords, PINs, answers to security questions |
| **Something you have** | Possession | Smart cards, hardware tokens, authenticator apps, digital certificates |
| **Something you are** | Inherence (biometrics) | Fingerprints, facial recognition, iris scans, voice |

**Multi-factor authentication (MFA)** requires two or more factors from **different categories**. A password plus a PIN is not MFA, because both are something you know.

The blueprint lists several techniques to choose among in a scenario:

| Technique | Description | Factor |
|---|---|---|
| **Password management** | Rules for password length, complexity, and reuse; password managers; locking accounts after repeated failures | Something you know |
| **Single sign-on (SSO)** | One authentication gives access to many applications, so users have fewer passwords to manage; a stolen SSO login exposes everything, so SSO should be paired with MFA | Depends on the method used |
| **Multi-factor authentication** | Combines factors from different categories | Two or more |
| **PIN management** | Short numeric codes, usually combined with something you have (a card plus a PIN) | Something you know |
| **Digital signatures** | Public key cryptography that proves who signed a message and that it has not changed | Something you have (the private key) |
| **Smart cards** | Cards with embedded chips that store credentials | Something you have |
| **Biometrics** | Physical or behavioral traits | Something you are |

Biometric systems are judged by their error rates. The **false acceptance rate (FAR)** is the share of unauthorized users wrongly let in, the **false rejection rate (FRR)** is the share of authorized users wrongly kept out, and the **crossover error rate (CER)** is the point where the two are equal. A lower CER means a more accurate system.

**Example:** **Illini Security** requires a password (something you know) and a fingerprint (something you are) to reach its financial reporting system. A stolen password alone is no longer enough.

<MultipleChoice id="MCQ-ISC-00489">

Kingfisher Industries wants to require multi-factor authentication for access to its treasury system. Which of the following combinations of credentials qualifies?

- [o] A smart card and a PIN
  > A smart card is something you have and a PIN is something you know, so the combination uses two different categories of factor.
- A password and a PIN
  > A password and a PIN are both something you know. Two credentials from the same category are still one factor.
- A fingerprint scan and a facial scan
  > Both are biometrics, something you are. Two traits from the same category do not make the login multi-factor.
- A password and the answer to a security question
  > Both are something you know, so an attacker who learns them both, as through phishing, gets in.

Multi-factor authentication requires factors from at least two different categories: something you know (knowledge), something you have (possession), and something you are (inherence). Adding a second credential from the same category makes logging in more tedious without adding a factor. Only the smart card and PIN combine two categories.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00490">

Bear Co. is choosing a fingerprint reader for its server room. The vendors report each reader's false acceptance rate (FAR) and false rejection rate (FRR) at its factory sensitivity setting, and its crossover error rate (CER):

| Reader | FAR at factory setting | FRR at factory setting | CER |
|---|---:|---:|---:|
| W | 0.5% | 6.0% | 2.4% |
| X | 2.8% | 4.0% | 3.2% |
| Y | 3.0% | 0.4% | 1.8% |
| Z | 1.2% | 1.5% | 1.3% |

Each reader's sensitivity can be adjusted after installation. Which reader is the most accurate?

- Reader W
  > Reader W lets in the fewest unauthorized users at its factory setting, but only by turning away 6.0% of authorized users. Its CER, 2.4%, is not the lowest.
- Reader X
  > Reader X has the highest CER, 3.2%. A lower CER, not a higher one, means a more accurate system.
- Reader Y
  > Reader Y turns away the fewest authorized users at its factory setting, but it lets in 3.0% of unauthorized users. Its CER, 1.8%, is higher than Reader Z's.
- [o] Reader Z
  > Reader Z has the lowest CER, 1.3%, the point at which its false acceptance and false rejection rates are equal. A lower CER means a more accurate system.

Adjusting a biometric reader's sensitivity trades one error for the other: a stricter setting lets in fewer unauthorized users but turns away more authorized ones. Comparing readers at their factory settings is misleading, because each vendor set its reader at a different point on that trade-off. The CER, where the two rates are equal, compares the readers on the same footing, and the lowest CER marks the most accurate reader: Reader Z at 1.3%, then Y at 1.8%, W at 2.4%, and X at 3.2%. Bear can then make Reader Z stricter for its server room if it would rather turn away an authorized user than let in an intruder.

```drawing
id: FIG-ISC-00565
# On the line where both errors are equal, Z is lowest
text: Each reader's two error rates at its factory setting, and the point where the two are equal. Z reaches it at 1.3%, Y at 1.8%, W at 2.4%, and X at 3.2%.
chart h=600 left=90 right=40 x=0..4 y=0..8:2 % xt="0 0%, 1 1%, 2 2%, 3 3%, 4 4%"
- line gray 0,0 4,4 at=2.95,5.6 to=3.7 ;; Both equal
- line dark 0.5,6 2.4,2.4
- line dark 2.8,4 3.2,3.2
- line dark 3,0.4 1.8,1.8
- dot dark 0.5,6 at=0.62,5.9 ;; W
- dot dark 2.8,4 at=2.75,4.7 ;; X
- dot dark 3,0.4 at=3.12,0.5 ;; Y
- dot green 1.3,1.3 at=1,2 ;; Z
small Across: false acceptance. Up: false rejection. Black dots: factory settings.
```

</MultipleChoice>

### Unique User IDs and Accountability {/* #unique-user-ids-and-accountability */}

<Picture name="shared-password-note" />

Identification does its job only if each user ID belongs to one person. Access control is often described as a chain: identification (who are you?), authentication (prove it), authorization (what may you do?), and **accountability**, which ties each action recorded in the logs to the person who took it. Accountability is what lets an organization investigate an incident, discipline misuse, and show an auditor who entered or approved a transaction.

**Shared or generic accounts** break the chain. If a whole shift signs in to the warehouse system as "warehouse", the log shows that "warehouse" changed a shipment, not which of eight people did it. Shared passwords also spread, are rarely changed, and cannot be withdrawn from one person who leaves without locking everyone else out.

The rule is one ID per person. Shared accounts are allowed only where a system requires one, such as a built-in administrator account, and then they are controlled: the password is kept in a vault, each person checks it out under his or her own ID, the vault records who had it and when, and the password is changed after each use.

**Example:** Three cashiers at a **Bear Co.** store share one login for the register. When a series of fake refunds turns up, the register's log shows only the shared login, so Bear cannot tell which cashier processed them.

<MultipleChoice id="MCQ-ISC-00491">

To save license fees, Grizzly Inc.'s four accounts payable (AP) clerks share one user ID, and each has its password and authenticator app. After a payment to a fictitious vendor, Grizzly cannot determine which clerk entered it. Which of the following controls would have allowed Grizzly to identify the clerk?

- [o] A separate user ID for each clerk
  > With one ID per person, the log records which clerk entered each payment. That accountability is what the shared ID gave up to save license fees.
- A longer and more complex shared password
  > A stronger password makes it harder for an outsider to sign in, but every clerk would still use the same ID, so the log still could not tell them apart.
- A hardware token in place of the authenticator app
  > A token changes how the clerks prove their identity. With one shared ID, the log would still record the account rather than the person.
- Longer retention of the system's sign-in logs
  > The log already records the payment. Keeping it longer cannot show which of the four clerks was using the shared ID.

Access control runs from identification through authentication and authorization to accountability, which ties each logged action to one person. Grizzly's sign-in is strong (a password plus an app code, two categories of factor), but because four people share one ID, the log identifies an account, not a person. Only unique user IDs restore accountability; strengthening authentication or keeping logs longer does not.

</MultipleChoice>

### Phishing-Resistant MFA {/* #phishing-resistant-mfa */}

<Picture name="security-key-touch" />

Multi-factor authentication defeats a stolen password, but not every second factor stands up to phishing. Codes sent by text message can be stolen by SIM swapping, as the [Threats and Attacks](./threats-and-attacks.md) chapter explains. Codes from an authenticator app avoid that, but a user can still type one into a fake sign-in page, and phishing kits now relay the password and the code to the real site within seconds and sign the attacker in. Push notifications have a weakness of their own: an attacker who has the password sends approval requests over and over until a tired or confused user taps Approve, a tactic called **MFA fatigue**. Requiring the user to type a number shown on the sign-in screen into the app (number matching) blunts it.

**Phishing-resistant MFA** removes the step a user can be tricked into. **FIDO2** security keys and passkeys, and smart cards that hold a private key issued under a public key infrastructure (PKI), prove possession with public key cryptography. A FIDO2 credential is tied to the site it was registered with, and the browser tells the authenticator the address of the site actually asking, so the key answers only the genuine site. A smart card's signature is similarly bound to the secure connection with the server actually asking, so a fake site in the middle cannot pass it on. Either way, a look-alike page gets nothing it can use, however convincing it looks. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) treats FIDO and PKI-based methods as the phishing-resistant forms of MFA.

**Example:** **Panda Industries** gives its finance staff FIDO2 security keys. When an employee follows a link to a fake sign-in page and enters her password, her key will not respond to the fake site, so the attacker holds a password and nothing more.

```drawing
id: FIG-ISC-00104
# The security key ignores a fake page
text: What a fake sign-in page gets from three sign-in methods. A password is typed in and stolen. A code from an authenticator app is typed in too, and relayed to the real site within seconds. A FIDO2 security key answers only the genuine site, so it gives the fake page no answer.
svg h=500
<picture name="keyboard" x="70" y="140" width="136" height="136" /><text x="164" y="66" font-weight="500">Password</text><text class="ax" x="164" y="114">Typed in and stolen</text>
<path d="M640 76H1210" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1190 56L1210 76L1190 96" fill="none" stroke="var(--text)" stroke-width="4" />
<picture name="smartphone" x="70" y="316" width="136" height="136" /><text x="164" y="242" font-weight="500">Code from an app</text><text class="ax" x="164" y="290">Relayed in seconds</text>
<path d="M640 252H1210" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1190 232L1210 252L1190 272" fill="none" stroke="var(--text)" stroke-width="4" />
<picture name="green-key" x="70" y="492" width="136" height="136" /><text x="164" y="418" font-weight="500" fill="var(--green-text)">Security key</text><text class="ax" x="164" y="466">Gives no answer</text>
<path d="M640 428H930" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M930 400V456" fill="none" stroke="var(--green)" stroke-width="5" />
<rect x="1250" y="0" width="430" height="496" fill="var(--track)" /><picture name="phishing" x="1465" y="310" width="240" height="240" /><text x="1465" y="372" text-anchor="middle" font-weight="500">Fake sign-in page</text>
[phone]
svg h=430 w=760
<picture name="keyboard" x="56" y="120" width="112" height="112" /><text x="130" y="54" font-weight="500">Password</text><text class="ax" x="130" y="100">Typed in and stolen</text>
<path d="M494 64H560" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M540 44L560 64L540 84" fill="none" stroke="var(--text)" stroke-width="4" />
<picture name="smartphone" x="56" y="272" width="112" height="112" /><text x="130" y="206" font-weight="500">Code from an app</text><text class="ax" x="130" y="252">Relayed in seconds</text>
<path d="M494 216H560" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M540 196L560 216L540 236" fill="none" stroke="var(--text)" stroke-width="4" />
<picture name="green-key" x="56" y="424" width="112" height="112" /><text x="130" y="358" font-weight="500" fill="var(--green-text)">Security key</text><text class="ax" x="130" y="404">Gives no answer</text>
<path d="M494 368H536" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M536 344V392" fill="none" stroke="var(--green)" stroke-width="5" />
<rect x="584" y="0" width="176" height="430" fill="var(--track)" /><picture name="phishing" x="672" y="230" width="160" height="160" /><text x="672" y="290" text-anchor="middle" font-weight="500"><tspan x="672">Fake</tspan><tspan x="672" dy="44">page</tspan></text>
```

The second factor also has to stay on. In January 2024, someone took over the account of the Securities and Exchange Commission (SEC) on X and posted a false announcement. According to the [SEC's statement](https://www.sec.gov/secgov-x-account), whoever did it had gained control of the phone number tied to the account, in an apparent SIM swap carried out through the telecom carrier, and then reset the password. Multi-factor authentication would have been the next check, but it had been switched off at the staff's request in July 2023, because of trouble getting into the account, and it stayed off until after the takeover. So an auditor asks which accounts have MFA switched off, who approved that, when it will be switched on again, and what can reset the password. If a phone number alone can, the account is only as safe as the phone number.

<MultipleChoice id="MCQ-ISC-00492">

A Kingfisher Industries employee clicked a link in a phishing email and entered her password and the six-digit code from her authenticator app on a convincing fake sign-in page. Within a minute, an attacker was reading her mailbox. Which authentication method would best prevent this kind of attack?

- Codes sent by text message instead of from the app
  > A text-message code can be typed into a fake page and relayed just like an app code, and it adds the risk of SIM swapping.
- Push notifications that the employee approves in the app
  > When the attacker relays her password to the real site, the real site sends a push request just as she expects one, so she is likely to approve it.
- Passwords of at least 16 characters
  > She typed her password into the fake page. A longer password is captured just as easily.
- [o] FIDO2 security keys tied to the genuine sign-in site
  > A FIDO2 key responds only to the site it was registered with, so a fake page cannot obtain anything that signs the attacker in, however convincing it looks.

The attack relayed both factors to the real site in real time, so any factor the user can type or approve can be stolen the same way. Phishing-resistant MFA, such as FIDO2 security keys, passkeys, or PKI-based smart cards, uses public key cryptography bound to the genuine site, so a look-alike page cannot obtain a response it can use. Text codes, app codes, and push approvals are all stronger than a password alone, but none of them resists this kind of phishing.

</MultipleChoice>

---

## Authorization Models {/* #authorization-models */}

Once a user is authenticated, **authorization** decides what that user may access and do. The blueprint names three models:

| Model | How Access Is Decided | Who Sets Permissions | Typical Use |
|---|---|---|---|
| **Discretionary access control (DAC)** | The owner of each resource decides who may use it | Individual resource owners | Small, flexible environments |
| **Role-based access control (RBAC)** | Permissions are attached to job roles, and users get the permissions of their roles | Administrators, based on job functions | Most business systems |
| **Mandatory access control (MAC)** | The system compares security labels on users (clearances) and data (classifications) | A central security policy the system enforces | Military, government, and other highly sensitive settings |

The models are put into effect through specific controls:

| Control | Description | Example |
|---|---|---|
| **Access control list (ACL)** | A list attached to a resource stating who may access it and how | A file share that gives the finance group read access and denies everyone else |
| **Account restrictions** | Limits on accounts to reduce risk | Login hours, session limits, lockout after failed attempts |
| **Physical barriers** | Physical controls on sensitive areas | Badge readers, mantraps, locked server rooms |

<Picture name="role-uniforms" />

DAC is the most flexible but the least controlled, because each owner can grant access without oversight. MAC is the most restrictive and is impractical for most businesses. RBAC sits between them and is the most common model in business systems, so it is the one exam scenarios most often point to.

**Example:** **Polar Inc.** uses RBAC in its accounting system. The Staff Accountant role can enter journal entries but not approve them; the Controller role can approve entries but cannot change the chart of accounts. The roles themselves enforce segregation of duties.

Choosing a model is only the start. **Identity and access management (IAM)** keeps access right over time: access is **provisioned** only on an approved request, **reviewed** periodically by managers or system owners to confirm it is still needed, changed when people move jobs, and **removed** promptly when they leave. Administrator and other **privileged accounts** get tighter treatment: separate accounts used only for administrative work, MFA, logging of what they do, and access granted only for the time it is needed. These lifecycle steps are the access controls a service auditor most often tests, as the [Security Testing](./security-testing.md) chapter shows.

<MultipleChoice id="MCQ-ISC-00493">

A defense contractor's system gives each document a classification label and each user a clearance. The system grants access only when the clearance is at least as high as the label, and neither users nor document owners can change labels or share access. Which authorization model does the system use?

- Discretionary access control
  > Under discretionary access control, the owner of each resource decides who may use it. Here owners cannot grant access to anyone.
- [o] Mandatory access control
  > Mandatory access control enforces a central policy by comparing users' clearances with the classification labels on data, as this system does.
- Role-based access control
  > Role-based access control attaches permissions to job roles. Here access depends on clearances and labels, not on a person's role.
- Single sign-on
  > Single sign-on is an authentication technique that lets one login reach many applications. It decides how users prove who they are, not what they may access.

Authorization decides what an authenticated user may access. Under mandatory access control, the system compares security labels on users (clearances) with labels on data (classifications) and enforces the result; no user or owner can override it. That strictness suits military and government settings, while most businesses use role-based access control and small, flexible environments use discretionary access control.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00494">

Polar Inc.'s payroll system uses role-based access control and can be reached over the VPN at any hour. Payroll clerks work weekdays from 8 a.m. to 6 p.m., and Polar fears that an attacker could use a clerk's stolen password overnight or on a weekend. Which of the following controls best addresses this concern?

- An access control list on the payroll system's data files
  > An access control list states who may access a resource. The clerks are supposed to have access, so an attacker using a clerk's password passes the list.
- A badge reader on the door of the payroll office
  > A physical barrier keeps people out of the room, but the system can be reached over the VPN, so an attacker would not need to enter the office.
- Discretionary access control, with the payroll manager granting access
  > Switching to a model in which an owner grants access does not stop an attacker who holds a password the owner has already approved, and it gives up the central control of the role-based model.
- [o] Account restrictions allowing sign-ins only in working hours
  > Account restrictions limit when and how an account can be used. Blocking clerk sign-ins outside working hours means a stolen password cannot be used overnight or on weekends.

The role-based model decides what a clerk may do; the controls that implement it decide how, when, and where. Account restrictions, such as allowed sign-in hours, session limits, and lockout after failed attempts, narrow the window in which a stolen credential works. An access control list cannot tell a clerk from an attacker using the clerk's password, and a physical barrier does not stop remote access.

```drawing
id: FIG-ISC-00566
# The stolen password now fails 118 hours a week
text: A bar. The 168 hours of a week: 50 hours (weekdays, 8 to 6) and 118 hours (nights and weekends: sign-ins blocked).
stack max=168 The 168 hours of a week
- green 50 50 hours ;; Weekdays, 8 to 6
- gray 118 118 hours ;; Nights and weekends: __sign-ins blocked__
```

</MultipleChoice>

### Testing Access Against the Roles {/* #testing-access-against-the-roles */}

<Picture name="access-list-review" />

Suppose **Polar Inc.** has five people and five important files, which makes 25 possible combinations of a person and a file. While each file's owner decided who could use it (DAC), owners shared files one request at a time, and 19 of the 25 combinations ended up open. No one had decided on 19, because each owner saw only one file. When Polar described the jobs first and gave each job what it needs (RBAC), 9 were enough.

```drawing
id: FIG-ISC-00807
# 19 combinations open, or 9 once the roles decide
text: Of 25 combinations of five people and five files, 19 were open when each owner decided, and 9 once the roles decided.
stack max=25 Each owner decides
- gray 19 19 of 25 open
stack max=25 The role decides
- green 9 9 of 25 open
```

Roles drift, however. When an accountant at Polar moves to sales, she asks for the sales role on her first day, because she cannot work without it. She has no reason to ask anyone to remove the accounting role. If no one does, she can make a sale and also record the journal entry for it. Access that builds up this way, one job at a time, is often called **access creep** or **privilege creep**. Periodic reviews and a step in the transfer process that removes the old role both guard against it.

To test access, start with the file rather than with the policy. Have the system produce the access control list while you watch, and compare each line with the roles that management approved:

| Person | Access on the Payroll File | Access in the Approved Role | Exception? |
|---|---|---|---|
| Carla, human resources | Change | Change | No |
| Ben, controller | View | View | No |
| Dev, sales | View | None | Yes |
| Eve, chief executive | View | None | Yes |

Both differences are exceptions, even if the chief executive has a good reason to see payroll. In that case someone approves the access and adds it to the role. Until then, the system allows something that no one approved.

### Rule-Based and Attribute-Based Access Control {/* #rule-based-and-attribute-based-access-control */}

<Picture name="calendar" />

The blueprint's three models are not the only ones; two more often appear in scenarios. **Rule-based access control** applies rules an administrator sets to every request, whoever makes it, such as a firewall's rule list or a rule that no one may sign in to the payroll system on weekends. Rule-based and role-based access control are both sometimes abbreviated RBAC, so read the scenario, not the acronym.

**Attribute-based access control (ABAC)** decides each request by evaluating a policy against attributes of the user (department, job level, approval limit), the resource (owner, classification, region), the action (read, approve, delete), and the environment (time, location, device health). A policy might say that a manager may approve an invoice if its cost center belongs to her department, the amount is within her approval limit, and the request comes from a company-managed device. Role-based access control would need a separate role for every combination of department and limit; ABAC states the same thing in one policy. Because it can weigh device health and location on every request, ABAC suits zero trust designs. The price is complexity: policies are harder to write, test, and review than a list of roles.

**Example:** **Panda Industries** lets regional sales managers see customer records only for their own region, and only from company-managed laptops. When a manager moves from the East region to the West, she sees the West's records as soon as HR updates her region attribute, with no new role to create.

```drawing
id: FIG-ISC-00105
# One changed attribute moves her access
text: A regional sales manager at Panda Industries moves from East to West. As soon as HR changes her region attribute, she sees the West's customer records instead of the East's, with no new role to create.
svg h=360
<picture name="salesperson" x="130" y="290" width="230" height="220" /><text x="130" y="344" text-anchor="middle" font-weight="500">Sales manager</text>
<path d="M260 160C390 160 390 86 520 86H1150" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="4 16" /><text class="ax" x="840" y="58" text-anchor="middle">Region was East</text>
<path d="M260 190C390 190 390 270 520 270H1150" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1130 250L1150 270L1130 290" fill="none" stroke="var(--green)" stroke-width="5" /><text x="840" y="242" text-anchor="middle" font-weight="500" fill="var(--green-text)">HR changes it to West</text>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="customer-cards" x="1260" y="166" width="166" height="160" /></g><text class="ax" x="1366" y="100">East customers</text>
<picture name="customer-cards" x="1260" y="352" width="166" height="160" /><text x="1366" y="284" font-weight="500" fill="var(--green-text)">West customers</text>
[phone]
svg h=640 w=760
<picture name="salesperson" x="380" y="180" width="190" height="180" /><text x="496" y="106" font-weight="500">Sales manager</text>
<path d="M360 196C360 290 160 240 160 370" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="4 16" />
<path d="M400 196C400 290 600 240 600 370" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M580 350L600 370L620 350" fill="none" stroke="var(--green)" stroke-width="5" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="customer-cards" x="160" y="536" width="160" height="150" /></g><text class="ax" x="160" y="584" text-anchor="middle">East customers</text><text class="ax" x="160" y="630" text-anchor="middle">Region was East</text>
<picture name="customer-cards" x="600" y="536" width="160" height="150" /><text x="600" y="584" text-anchor="middle" font-weight="500" fill="var(--green-text)">West customers</text><text x="600" y="630" text-anchor="middle" fill="var(--green-text)">Region is West</text>
```

<MultipleChoice id="MCQ-ISC-00495">

Kodiak Corp.'s expense system lets a user approve an expense report only if the submitter is in the user's department, the amount is within the user's approval limit, and the request comes from a company-managed device during business hours. Kodiak has 12 departments and five approval limits. Which authorization model does this describe?

- [o] Attribute-based, because one policy weighs facts about each request
  > Each decision weighs attributes of the user (department, approval limit), the resource (the submitter's department and the amount), and the environment (the device and the time) against one policy.
- Discretionary, because each department head decides who may approve
  > Under discretionary access control, the owner of each resource decides who may use it. No department head grants access here; a central policy evaluates each request.
- Mandatory, because the system enforces the policy centrally
  > Central enforcement is not enough to make a model mandatory. Mandatory access control compares a user's clearance with a classification label on the data, and Kodiak's policy weighs departments, amounts, devices, and time instead.
- Role-based, because approval rights depend on each user's job
  > Role-based access control grants the permissions attached to a job role. Matching every department and approval limit would take a separate role for each of 60 combinations, and roles alone do not consider the device or the time of a request.

Attribute-based access control evaluates each request against a policy that combines attributes of the user, the resource, the action, and the environment. Kodiak's rule combines the user's department and approval limit, the expense report's department and amount, and the device and time of the request. Expressing the same rule with roles would take 12 × 5 = 60 roles, and the roles alone still could not check the device or the time.

```drawing
id: FIG-ISC-00567
# Sixty roles, and two facts still unchecked
text: Roles would take 60, one for each of 12 departments and five limits, and still could not check the device or the time. One policy checks all of it.
svg h=400
<many picture="green-key" count="60" across="12" x="0" y="0" size="66" step="72" />
<text x="0" y="396" class="ax">12 departments, 5 limits: 60 roles</text>
<picture name="checklist" x="1120" y="340" width="230" height="230" />
<text x="1260" y="200" font-weight="500">One policy</text>
<text class="ax" x="1260" y="248">Also checks the device</text>
<text class="ax" x="1260" y="292">and the time</text>
[phone]
svg h=760 w=820
<many picture="green-key" count="60" across="12" x="0" y="0" size="62" step="67" />
<text x="0" y="380" class="ax">12 departments, 5 limits: 60 roles</text>
<picture name="checklist" x="110" y="680" width="210" height="210" />
<text x="250" y="560" font-weight="500">One policy</text>
<text class="ax" x="250" y="612">Also checks the device</text>
<text class="ax" x="250" y="660">and the time</text>
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Network protection | Segmentation, VPNs, wireless security, endpoint security, hardening, and IDS/IPS work together; a firewall goes by the first rule that fits, so the order of its rules matters |
| Vulnerability management | Discover, scan, prioritize, remediate, verify; scanning finds weaknesses, penetration testing exploits them |
| Defense in depth | Layers of different physical, technical, and administrative controls, so one failure is not fatal |
| Access principles | Least privilege limits the level of access, need to know limits the information, zero trust verifies every request, allowlisting denies by default |
| Acceptable use | Sets the rules for technology use, including BYOD |
| COSO and cyber risk | *Managing Cyber Risk in a Digital Age* applies the five ERM components to cyber risk |
| Control timing | Preventive stops, detective finds, corrective repairs |
| Authentication | MFA needs factors from different categories; match the technique to the scenario |
| Authorization | DAC (owners decide), RBAC (roles decide), MAC (labels decide); IAM keeps access current through provisioning, review, and prompt removal |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00056 */} **Kingfisher Industries**' security team proposes that every user, in the office or remote, must authenticate and be authorized for each resource they use, with no trust based on network location. Which principle is this, and how does it differ from the traditional approach?

2. {/* #PRB-ISC-00057 */} **Bear Co.** is breached through a known vulnerability with a CVSS score of 9.2. A patch had been available for 45 days but was never applied. The IT director says the intrusion detection system should have prevented the attack. Identify **two** problems.

3. {/* #PRB-ISC-00058 */} **Bear Co.** is setting up access to a new ERP system for 200 users in 15 departments, each with defined functions such as accounts payable, accounts receivable, and payroll. Which authorization model fits best, and how should Bear Co. use it to enforce segregation of duties?

:::tip[Answers]

1. **Zero trust.** The traditional "castle and moat" model trusts everyone inside the network perimeter. Zero trust trusts no location: an employee at headquarters is verified as carefully as one working from home, with checks on identity and device and only the minimum access granted.

2. **First,** a critical vulnerability (CVSS 9.2) went unpatched for 45 days, a failure of vulnerability and patch management. **Second,** the IT director misunderstands the IDS. An intrusion **detection** system alerts; it does not block. Blocking requires an intrusion **prevention** system, and even an IPS may miss an exploit it has no signature for, which is why prompt patching matters.

3. **Role-based access control (RBAC).** With many users in defined job functions, Bear Co. can attach permissions to roles such as AP Clerk, AR Manager, and Payroll Specialist instead of to individuals. To enforce segregation of duties, it should design the roles so that conflicting permissions never sit in the same role (for example, the ability to create a vendor and the ability to approve payments to vendors), and check that no user is assigned two conflicting roles.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00496">

Panda Industries runs its order system on 40 virtual machines and containers in a public cloud. It wants each workload to have its own security policy, so that an attacker who takes control of one container cannot reach the others, including those on the same virtual network. Which segmentation technique meets this goal?

- Air gap
  > An air gap isolates a system physically from every other network. Cloud workloads that must talk to each other and to customers cannot be air-gapped.
- DMZ (demilitarized zone)
  > A DMZ is a perimeter network for public-facing services. It separates the internet from the internal network, not each workload from its neighbors.
- [o] Microsegmentation
  > Microsegmentation draws fine-grained boundaries around individual workloads, giving each virtual machine or container its own security policy, and it is common in cloud environments.
- VLANs
  > VLANs separate traffic into logical groups, but workloads in the same VLAN can still reach one another, which is what Panda wants to prevent.

Segmentation limits an attacker's lateral movement by dividing a network into zones with their own access rules. The techniques differ in how fine the zones are: VLANs group systems, a DMZ holds public-facing services at the perimeter, and an air gap cuts a system off entirely. Microsegmentation goes down to the individual workload, which is what Panda needs to keep a compromised container from reaching its neighbors.

```drawing
id: FIG-ISC-00568
# One container taken, and 39 neighbors in reach or none
text: 40 workloads on one virtual network, twice. Without walls between them, an attacker in one can reach the other 39. With microsegmentation, each has its own wall, and the attacker can reach none.
svg h=380
<text x="0" y="34" font-weight="500">One shared network</text>
<text class="ax" x="0" y="82">39 in reach</text>
<rect x="0" y="120" width="52" height="52" fill="var(--road)" />
<rect x="64" y="120" width="52" height="52" fill="var(--road)" />
<rect x="128" y="120" width="52" height="52" fill="var(--road)" />
<rect x="192" y="120" width="52" height="52" fill="var(--road)" />
<rect x="256" y="120" width="52" height="52" fill="var(--road)" />
<rect x="320" y="120" width="52" height="52" fill="var(--road)" />
<rect x="384" y="120" width="52" height="52" fill="var(--road)" />
<rect x="448" y="120" width="52" height="52" fill="var(--road)" />
<rect x="512" y="120" width="52" height="52" fill="var(--road)" />
<rect x="576" y="120" width="52" height="52" fill="var(--road)" />
<rect x="0" y="184" width="52" height="52" fill="var(--road)" />
<rect x="64" y="184" width="52" height="52" fill="var(--road)" />
<rect x="128" y="184" width="52" height="52" fill="var(--road)" />
<rect x="192" y="184" width="52" height="52" fill="var(--text)" />
<rect x="256" y="184" width="52" height="52" fill="var(--road)" />
<rect x="320" y="184" width="52" height="52" fill="var(--road)" />
<rect x="384" y="184" width="52" height="52" fill="var(--road)" />
<rect x="448" y="184" width="52" height="52" fill="var(--road)" />
<rect x="512" y="184" width="52" height="52" fill="var(--road)" />
<rect x="576" y="184" width="52" height="52" fill="var(--road)" />
<rect x="0" y="248" width="52" height="52" fill="var(--road)" />
<rect x="64" y="248" width="52" height="52" fill="var(--road)" />
<rect x="128" y="248" width="52" height="52" fill="var(--road)" />
<rect x="192" y="248" width="52" height="52" fill="var(--road)" />
<rect x="256" y="248" width="52" height="52" fill="var(--road)" />
<rect x="320" y="248" width="52" height="52" fill="var(--road)" />
<rect x="384" y="248" width="52" height="52" fill="var(--road)" />
<rect x="448" y="248" width="52" height="52" fill="var(--road)" />
<rect x="512" y="248" width="52" height="52" fill="var(--road)" />
<rect x="576" y="248" width="52" height="52" fill="var(--road)" />
<rect x="0" y="312" width="52" height="52" fill="var(--road)" />
<rect x="64" y="312" width="52" height="52" fill="var(--road)" />
<rect x="128" y="312" width="52" height="52" fill="var(--road)" />
<rect x="192" y="312" width="52" height="52" fill="var(--road)" />
<rect x="256" y="312" width="52" height="52" fill="var(--road)" />
<rect x="320" y="312" width="52" height="52" fill="var(--road)" />
<rect x="384" y="312" width="52" height="52" fill="var(--road)" />
<rect x="448" y="312" width="52" height="52" fill="var(--road)" />
<rect x="512" y="312" width="52" height="52" fill="var(--road)" />
<rect x="576" y="312" width="52" height="52" fill="var(--road)" />
<text x="920" y="34" font-weight="500" fill="var(--green-text)">Microsegmentation</text>
<text class="ax" x="920" y="82">None in reach</text>
<rect x="922" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="986" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1050" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1114" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1178" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1242" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1306" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1370" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1434" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1498" y="122" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="922" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="986" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1050" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1114" y="186" width="48" height="48" fill="var(--text)" stroke="var(--text)" stroke-width="4" />
<rect x="1178" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1242" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1306" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1370" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1434" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1498" y="186" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="922" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="986" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1050" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1114" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1178" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1242" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1306" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1370" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1434" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1498" y="250" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="922" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="986" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1050" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1114" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1178" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1242" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1306" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1370" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1434" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="1498" y="314" width="48" height="48" fill="none" stroke="var(--green)" stroke-width="4" />
[phone]
svg h=890 w=820
<text x="0" y="36" font-weight="500">One shared network</text>
<text class="ax" x="0" y="88">39 in reach</text>
<rect x="0" y="120" width="62" height="62" fill="var(--road)" />
<rect x="76" y="120" width="62" height="62" fill="var(--road)" />
<rect x="152" y="120" width="62" height="62" fill="var(--road)" />
<rect x="228" y="120" width="62" height="62" fill="var(--road)" />
<rect x="304" y="120" width="62" height="62" fill="var(--road)" />
<rect x="380" y="120" width="62" height="62" fill="var(--road)" />
<rect x="456" y="120" width="62" height="62" fill="var(--road)" />
<rect x="532" y="120" width="62" height="62" fill="var(--road)" />
<rect x="608" y="120" width="62" height="62" fill="var(--road)" />
<rect x="684" y="120" width="62" height="62" fill="var(--road)" />
<rect x="0" y="196" width="62" height="62" fill="var(--road)" />
<rect x="76" y="196" width="62" height="62" fill="var(--road)" />
<rect x="152" y="196" width="62" height="62" fill="var(--road)" />
<rect x="228" y="196" width="62" height="62" fill="var(--text)" />
<rect x="304" y="196" width="62" height="62" fill="var(--road)" />
<rect x="380" y="196" width="62" height="62" fill="var(--road)" />
<rect x="456" y="196" width="62" height="62" fill="var(--road)" />
<rect x="532" y="196" width="62" height="62" fill="var(--road)" />
<rect x="608" y="196" width="62" height="62" fill="var(--road)" />
<rect x="684" y="196" width="62" height="62" fill="var(--road)" />
<rect x="0" y="272" width="62" height="62" fill="var(--road)" />
<rect x="76" y="272" width="62" height="62" fill="var(--road)" />
<rect x="152" y="272" width="62" height="62" fill="var(--road)" />
<rect x="228" y="272" width="62" height="62" fill="var(--road)" />
<rect x="304" y="272" width="62" height="62" fill="var(--road)" />
<rect x="380" y="272" width="62" height="62" fill="var(--road)" />
<rect x="456" y="272" width="62" height="62" fill="var(--road)" />
<rect x="532" y="272" width="62" height="62" fill="var(--road)" />
<rect x="608" y="272" width="62" height="62" fill="var(--road)" />
<rect x="684" y="272" width="62" height="62" fill="var(--road)" />
<rect x="0" y="348" width="62" height="62" fill="var(--road)" />
<rect x="76" y="348" width="62" height="62" fill="var(--road)" />
<rect x="152" y="348" width="62" height="62" fill="var(--road)" />
<rect x="228" y="348" width="62" height="62" fill="var(--road)" />
<rect x="304" y="348" width="62" height="62" fill="var(--road)" />
<rect x="380" y="348" width="62" height="62" fill="var(--road)" />
<rect x="456" y="348" width="62" height="62" fill="var(--road)" />
<rect x="532" y="348" width="62" height="62" fill="var(--road)" />
<rect x="608" y="348" width="62" height="62" fill="var(--road)" />
<rect x="684" y="348" width="62" height="62" fill="var(--road)" />
<text x="0" y="496" font-weight="500" fill="var(--green-text)">Microsegmentation</text>
<text class="ax" x="0" y="548">None in reach</text>
<rect x="2" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="78" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="154" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="230" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="306" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="382" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="458" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="534" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="610" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="686" y="582" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="2" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="78" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="154" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="230" y="658" width="58" height="58" fill="var(--text)" stroke="var(--text)" stroke-width="4" />
<rect x="306" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="382" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="458" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="534" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="610" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="686" y="658" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="2" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="78" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="154" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="230" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="306" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="382" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="458" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="534" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="610" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="686" y="734" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="2" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="78" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="154" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="230" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="306" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="382" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="458" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="534" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="610" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
<rect x="686" y="810" width="58" height="58" fill="none" stroke="var(--green)" stroke-width="4" />
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00497">

Grizzly Inc. is opening a branch office whose 30 employees will use the accounting system at headquarters throughout the day. Grizzly wants all traffic between the branch's network and headquarters' network to cross the internet through an encrypted tunnel, without each employee having to start a connection. Which of the following solutions meets this need?

- A remote access VPN client installed on each branch computer
  > A remote access VPN connects one user's device at a time, and each employee would have to start the connection. It suits people working from home, not a whole office.
- [o] A site-to-site VPN between the two networks
  > A site-to-site VPN connects two whole networks, so every device at the branch reaches headquarters through the encrypted tunnel without any action by employees.
- Split tunneling for the branch's internet traffic
  > Split tunneling is a VPN setting that lets some traffic bypass the tunnel. It does not create a connection, and it weakens the protection Grizzly wants.
- A separate guest Wi-Fi network at the branch
  > A guest network keeps visitors off the corporate network. It neither connects the branch to headquarters nor encrypts traffic across the internet.

A VPN creates an encrypted tunnel across a public network. A remote access VPN connects an individual user, such as an employee working from home, and a site-to-site VPN connects two whole networks, such as headquarters and a branch office. Grizzly wants the branch's whole network connected all day without action by employees, which is what a site-to-site VPN does.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00498">

Bear Co.'s patch policy uses CVSS severity ratings and requires critical vulnerabilities to be remediated within 7 days, high within 30 days, and medium within 90 days. A scan reports vulnerabilities scored 9.0, 8.9, 7.0, and 6.9. Within how many days must Bear remediate those scored 9.0 and 7.0, respectively?

- [o] 7 days; 30 days
  > A score of 9.0 is the bottom of the critical range (9.0-10.0), and 7.0 is the bottom of the high range (7.0-8.9), so the deadlines are 7 days and 30 days.
- 7 days; 90 days
  > This rates 7.0 as medium. The medium range ends at 6.9, so a score of 7.0 is high.
- 30 days; 30 days
  > This rates 9.0 as high. The high range ends at 8.9, so a score of 9.0 is critical.
- 30 days; 90 days
  > This puts both scores in the band below, as if each range began just above its boundary. Each CVSS range includes its lower boundary, so 9.0 is critical and 7.0 is high.

CVSS rates severity from 0.0 to 10.0: low is 0.1-3.9, medium 4.0-6.9, high 7.0-8.9, and critical 9.0-10.0. The 9.0 vulnerability is critical and must be fixed within 7 days; the 7.0 vulnerability is high and must be fixed within 30 days. Which systems are affected matters when Bear decides the order of work within each deadline, but under this policy it does not change the deadline.

```drawing
id: FIG-ISC-00569
# Each score belongs to the band it opens
text: A timeline. 4.0: Medium. 6.9. 7.0: High. 8.9. 9.0: Critical. 10.0. A period: 90 days. A period: 30 days. A period: 7 days.
timeline 4..10
- 4 w=200 4.0 ;; Medium
- 6.9 w=160 6.9
- 7 ^ w=200 __7.0__ ;; High
- 8.9 w=160 8.9
- 9 ^ w=200 __9.0__ ;; Critical
- 10 w=160 10.0
- span gray 4..6.9 90 days
- span green 7..8.9 30 days
- span dark 9..10 7 days
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00499">

Bear Co. is reviewing four of the controls that protect its financial systems. Which of the following is both a technical control and primarily a detective control?

- A locked door on the server room
  > A lock is a physical control, and it stops entry rather than discovering it, so it is preventive.
- Background checks before hiring
  > Background checks are an administrative control applied before anyone is given access, so they are preventive.
- An intrusion prevention system
  > An IPS is a technical control, but it blocks attacks automatically, so its primary classification is preventive.
- [o] Log analysis in a SIEM
  > Log analysis is built into technology, which makes it technical, and it discovers events during or after they happen, which makes it detective.

Controls can be classified two ways at once. By type, they are physical, technical, or administrative; by timing, they are preventive, detective, or corrective. The lock is physical and preventive, background checks are administrative and preventive, and the IPS is technical and preventive. Only log analysis in a SIEM is both technical and detective.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00500">

Grizzly Inc. installs application allowlisting on all of its workstations. How is allowlisting primarily classified, and what happens when an employee tries to run a program that is not on the approved list, respectively?

- Detective; the program runs and IT is alerted
  > This describes monitoring, which finds unapproved software after it has run. Allowlisting decides before a program starts whether it may run at all.
- Detective; the program is blocked
  > Blocking a program before it runs stops the event from happening. That makes the control preventive, not detective.
- [o] Preventive; the program is blocked
  > Allowlisting denies everything not explicitly approved, so an unapproved program never starts. Stopping an event before it happens makes it preventive.
- Preventive; the program runs until it is flagged as malicious
  > Letting everything run until it is identified as bad is how a denylist works. Allowlisting blocks anything not on the list by default.

An allowlist permits only explicitly approved items and denies everything else by default, which is why it can stop malware no one has seen before. Because it acts before a program runs, it is a preventive control, like a firewall or access control list. A denylist, by contrast, lets anything run that is not known to be bad.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00501">

Polar Inc. lets employees read work email and documents on their personal phones. It learns that several employees copy work documents into a free note-taking app that stores its data on the app maker's servers, outside Polar's control. Which BYOD policy response addresses this risk most directly?

- Requiring encryption and a passcode on every enrolled phone
  > Encryption and a passcode protect data on a lost phone. Documents copied to the note-taking app's servers have left the phone and Polar's protection.
- Requiring a minimum operating system version for access
  > A current operating system addresses outdated, insecure devices. It does not control which apps can reach corporate data.
- Stating what Polar can and cannot see on personal phones
  > A clear statement answers employees' privacy concerns. It does nothing to keep work documents out of unapproved apps.
- [o] Allowing access to work data only through approved apps
  > Restricting corporate data to approved apps, usually inside a managed container, keeps it from being copied into apps Polar has not vetted.

A BYOD policy matches each risk with a response. Unapproved apps reaching corporate data are answered by allowing access only through approved apps, typically within a managed work container that blocks copying data out. Encryption and passcodes answer lost devices, a minimum operating system version answers outdated devices, and a clear statement of what the organization can see answers privacy concerns.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00502">

Polar Inc.'s risk committee keeps watch for substantial changes in the business. After order processing moves to a cloud provider, it considers whether its approach to cyber risk still works and improves it. Under COSO's *Managing Cyber Risk in a Digital Age*, which enterprise risk management component does this activity fall under?

- Governance and culture
  > Governance and culture covers the board's oversight of cyber risk and a culture in which security is everyone's job. The committee's work here is responding to a change, not setting oversight or culture.
- Performance
  > Performance covers identifying, assessing, and prioritizing individual cyber risks and choosing responses. Watching for substantial changes and improving the approach as a whole is a different component.
- [o] Review and revision
  > This component covers watching for changes, such as new technology or new threats, that alter the organization's cyber risk, and improving its approach in response.
- Information, communication, and reporting
  > This component covers getting cyber risk information to the right people, including the board. The committee's activity is reconsidering and improving the approach.

The guide applies the five components of COSO's enterprise risk management framework to cyber risk. Review and revision is the component in which an organization watches for substantial changes, such as a move to the cloud, that alter its cyber risk, and revises its approach so that it keeps working. Which component applies depends on the activity, not on who performs it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00503">

Panda Industries plans to let employees reach its email, payroll, expense, and file-sharing applications through single sign-on, so they will have one password to remember instead of four. Which of the following controls should Panda pair with single sign-on?

- [o] Multi-factor authentication at the single sign-on
  > One sign-in now opens every application, so a stolen single sign-on login exposes all of them. Requiring MFA at that one sign-in protects everything behind it.
- A separate password for each application behind it
  > Separate passwords would undo the benefit of single sign-on, fewer passwords to manage. The fix is to strengthen the one sign-in, not to add more.
- Discretionary access control by each application's owner
  > Letting owners decide who may use each application changes authorization, not authentication. It does not protect a stolen single sign-on login.
- Longer retention of each application's sign-in logs
  > Longer retention helps an investigation after the fact. It does nothing to stop a stolen login from opening every application.

Single sign-on gives users one authentication for many applications, so they have fewer passwords to manage and are less tempted to write them down or reuse them. The trade-off is concentration: whoever steals that one login gets everything. That is why single sign-on should be paired with multi-factor authentication, so that a stolen password alone is not enough.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00504">

In March, a Kodiak Corp. accountant moved from payroll to accounts receivable and was given that role. In October, she can still change employees' bank details through her old payroll role. Managers review access each December. Which principle does her access violate, and which identity and access management step failed, respectively?

- Least privilege; removing access when people leave
  > She has not left Kodiak. Removing access on departure is a different step; what happened here was a change of job.
- [o] Least privilege; changing access when people move jobs
  > Payroll rights she no longer needs give her more than the minimum access her duties require, and the failure came when her job changed and her old access was not taken away.
- Least privilege; provisioning access only on approved requests
  > Her accounts receivable role was granted on an approved request. The problem is the access that was not removed, not the access that was granted.
- Allowlisting; changing access when people move jobs
  > Allowlisting permits only approved items, such as programs or network addresses. It does not set how much access a user holds.

Least privilege gives users only the minimum access their duties require. Identity and access management keeps access right over time: it is provisioned on an approved request, reviewed periodically, changed when people move jobs, and removed promptly when they leave. The step that failed is the change on transfer, which left her able to change bank details in a department she no longer works in. Kodiak's December review has not happened yet, so it has not had the chance to catch the problem.

```drawing
id: FIG-ISC-00570
# She moved in March, and her old access stayed
text: A timeline. March: Moves to accounts receivable. October: Payroll still opens. December: Next review. A period: Access she no longer needs.
timeline 3..12
- 3 w=420 March ;; Moves to accounts receivable
- 10 w=340 October ;; Payroll still opens
- 12 w=300 December ;; Next review
- span dark 3..12 __=yellow Access she no longer needs__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00505">

At Kodiak Partners, an architecture firm, architects decide who may open the files they create on a shared drive, and no one reviews those decisions. Several have given everyone access to client contracts that only each project's team needs. Which authorization model does the firm use, and which principle do these grants violate, respectively?

- Mandatory access control; need to know
  > Under mandatory access control, the system compares clearances with labels, and no owner can grant access. Here each architect grants access at will.
- Role-based access control; need to know
  > Under role-based access control, administrators attach permissions to job roles. Here each file's owner sets access file by file.
- Discretionary access control; allowlisting
  > The model is discretionary, but allowlisting permits only approved items, such as programs or email senders. It does not divide information among users.
- [o] Discretionary access control; need to know
  > Each owner decides who may use his or her files, which is discretionary access control, and giving the whole firm contracts that only each project's team needs violates need to know.

Discretionary access control is the most flexible model and the least controlled, because each owner can grant access without oversight. Kodiak Partners shows the risk: owners have opened client contracts to the whole firm. Need to know limits access to specific information to the people who need it for their jobs, here each project's team.

</MultipleChoice>
