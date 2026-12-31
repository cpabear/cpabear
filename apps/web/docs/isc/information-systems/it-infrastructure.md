---
uid: isc-it-infrastructure
description: "IT architecture and cloud computing: networks, servers, IaaS, PaaS, SaaS, and cloud governance. Free ISC chapter with practice questions."
---

# IT Infrastructure

<Picture name="conveyor" />

Every financial transaction a company records passes through hardware, software, and networks before it reaches the general ledger. That technology is the entity's **IT infrastructure**, and a CPA cannot judge a control without first knowing where it sits in that infrastructure. More and more of it now lives in the cloud, which changes who runs each layer and who is responsible for its controls.

This chapter starts with the basic building blocks of IT architecture, then turns to cloud computing: the service models, the deployment models, the shared responsibility between a cloud provider and its customer, and the provider's own responsibilities. It ends with COSO's guidance on governing the use of cloud services. The exam tests this material mostly at the Remembering and Understanding level, so focus on what each component does and why it matters for controls.

---

## Key Components of IT Architecture {/* #key-components-of-it-architecture */}

**IT architecture** is the overall design of an organization's technology environment: what components exist, how they connect, and how information moves among them. The blueprint highlights four components: operating systems, servers, network infrastructure, and end-user devices.

### Operating Systems {/* #operating-systems */}

<Picture name="old-computer" />

An **operating system (OS)** is the software that manages a computer's hardware and provides services to the applications running on it. Windows, macOS, and Linux run most desktops and servers; iOS and Android run most mobile devices.

The operating system matters to an auditor because so many controls live there. It authenticates users, enforces file permissions and security settings, and produces the logs that show who did what. It is also a common point of attack: an unpatched OS or one left with default settings can expose every application running on it.

**Example:** **Bear Co.** runs its accounting software on a Windows server. In evaluating that environment, the auditor would ask whether the server is patched, whether user accounts follow least privilege, and whether audit logging is turned on.

<MultipleChoice id="MCQ-ISC-00001">

Polar Inc.'s general ledger application requires 14-character passwords, limits each user's screens by job, and logs every journal entry posted. The Windows server it runs on still has the vendor's default administrator password, and operating system audit logging is off. Why does the server finding matter to the integrity of the general ledger?

- The operating system performs the application's posting calculations
  > The application, not the operating system, posts journal entries and computes balances. The operating system manages the hardware and the files the application uses.
- [o] Access at the operating system level can bypass the application's controls
  > Someone who signs in to the server as administrator can read or change the ledger's files directly, outside the application's screens, so its password rules and entry log never see the change.
- Operating system weaknesses threaten only the server's availability
  > A weak administrator password and missing logs threaten confidentiality and integrity as well, because they let someone change data without being traced.
- The application's strong password rules also protect the server's accounts
  > Application passwords protect the application only. The server's own accounts have their own settings, and here the administrator password is the vendor default.

The operating system sits beneath every application on the server. It authenticates users, enforces file permissions, and produces the logs that show who did what. If it can be entered with a default password and keeps no logs, the application's controls can be bypassed by going around the application, and the change leaves no trace. That is why an auditor evaluates the operating system's settings, not just the application's.

</MultipleChoice>

### Servers {/* #servers */}

A **server** is a computer, or a program, that provides data or services to other computers (clients) over a network. A server can be a physical machine in the company's own data center or a **virtual machine**: software that behaves like a separate computer, many of which can run on one physical host under a layer of software called a **hypervisor**.

| Server Type | Purpose | Example |
|---|---|---|
| **Application server** | Runs business applications such as ERP or CRM software | Processes journal entries in the accounting module |
| **Database server** | Stores and manages the data that applications use | Holds the general ledger database |
| **Web server** | Delivers web pages and web applications to users | Hosts the customer-facing ordering portal |
| **File server** | Provides central storage for documents | Stores financial reports and workpapers |
| **Mail server** | Sends, receives, and stores email | Handles company email, including sensitive correspondence |

Virtualization saves hardware and makes new servers quick to create, but it concentrates risk. A failure or compromise of the physical host or the hypervisor reaches every virtual machine on it, so the host and the hypervisor need tight access control and patching of their own. Each virtual machine still runs its own operating system, which must be patched, hardened, and logged like the operating system of a physical server.

```drawing
# One physical host and hypervisor support every virtual server on them
text: Virtualization architecture showing one physical host at the bottom, one hypervisor above it, three separate guest operating systems above the hypervisor, and three virtual servers on top (application server, web portal, and general ledger database). Compromising the physical host or hypervisor reaches all three servers, and four layers (the hypervisor plus all three guest operating systems) must be patched and secured.
slide: isc/1.1/below
svg h=520
<g><rect x="480" y="432" width="1200" height="84" fill="var(--ahead)" /><text x="0" y="487">Physical host</text><text x="1080" y="487" text-anchor="middle" font-weight="500">One physical server</text></g>
<g><rect x="480" y="346" width="1200" height="70" fill="var(--tint)" /><text x="0" y="394">Hypervisor</text><text x="1080" y="394" text-anchor="middle" class="sm">Controls all VMs above (patch &amp; restrict)</text></g>
<g><rect x="480" y="260" width="374" height="70" fill="var(--tint)" /><rect x="893" y="260" width="374" height="70" fill="var(--tint)" /><rect x="1306" y="260" width="374" height="70" fill="var(--tint)" /><text x="0" y="308">Three guest OSs</text><text x="667" y="308" text-anchor="middle" class="sm">Guest OS 1</text><text x="1080" y="308" text-anchor="middle" class="sm">Guest OS 2</text><text x="1493" y="308" text-anchor="middle" class="sm">Guest OS 3</text></g>
<g><rect x="480" y="64" width="374" height="180" fill="var(--building)" /><icon name="notebook-pen" x="667" y="114" size="80" /><text x="667" y="36" text-anchor="middle">Application server</text><rect x="893" y="64" width="374" height="180" fill="var(--building)" /><icon name="globe" x="1080" y="114" size="80" /><text x="1080" y="36" text-anchor="middle">Web server</text><rect x="1306" y="64" width="374" height="180" fill="var(--building)" /><icon name="database" x="1493" y="114" size="80" /><text x="1493" y="36" text-anchor="middle">GL database</text><text x="0" y="166">Three virtual servers</text></g>
note Four layers to patch, not one ;; The hypervisor plus each virtual machine's own operating system
[phone]
svg w=760 h=470
<g><rect x="0" y="54" width="240" height="146" fill="var(--building)" /><icon name="notebook-pen" x="120" y="92" size="68" /><text x="120" y="32" text-anchor="middle" class="sm" font-weight="500">App server</text><rect x="260" y="54" width="240" height="146" fill="var(--building)" /><icon name="globe" x="380" y="92" size="68" /><text x="380" y="32" text-anchor="middle" class="sm" font-weight="500">Web server</text><rect x="520" y="54" width="240" height="146" fill="var(--building)" /><icon name="database" x="640" y="92" size="68" /><text x="640" y="32" text-anchor="middle" class="sm" font-weight="500">GL database</text></g>
<g><rect x="0" y="216" width="240" height="68" fill="var(--tint)" /><text x="120" y="262" text-anchor="middle" class="sm">Guest OS 1</text><rect x="260" y="216" width="240" height="68" fill="var(--tint)" /><text x="380" y="262" text-anchor="middle" class="sm">Guest OS 2</text><rect x="520" y="216" width="240" height="68" fill="var(--tint)" /><text x="640" y="262" text-anchor="middle" class="sm">Guest OS 3</text></g>
<g><rect x="0" y="300" width="760" height="72" fill="var(--tint)" /><text x="380" y="348" text-anchor="middle" font-weight="500">Hypervisor (shared control layer)</text></g>
<g><rect x="0" y="388" width="760" height="76" fill="var(--ahead)" /><text x="380" y="438" text-anchor="middle" font-weight="500">One physical host</text></g>
note Four layers to patch, not one ;; The hypervisor plus each virtual machine's own operating system
```

<MultipleChoice id="MCQ-ISC-00002">

Bear Co. moves its general ledger database server and its public web server onto one physical host in its data center. Each is now a virtual machine, and Bear's IT staff run the host, the hypervisor, and both virtual machines. Which of the following statements is correct?

- The virtual servers no longer need operating system patches of their own
  > Each virtual machine runs its own operating system, which must still be patched and hardened like a physical server's.
- Responsibility for the servers' security passes to the hypervisor's vendor
  > Bear runs the host, the hypervisor, and the virtual machines in its own data center. Buying hypervisor software does not move responsibility to the vendor, as it might in some cloud arrangements.
- [o] A compromise of the host or hypervisor could reach both servers at once
  > Both virtual machines depend on the same host and hypervisor, so an attacker or failure there affects the web server and the general ledger database together.
- Access controls on each server can be dropped because the hypervisor isolates them
  > The hypervisor separates the virtual machines from each other, but each server still needs its own access controls against users and attackers who reach it.

Virtualization runs several virtual servers on one physical host under a hypervisor. It saves hardware, but it concentrates risk: whoever controls, compromises, or crashes the host or the hypervisor reaches every virtual machine on it. Here that puts the internet-facing web server and the general ledger database on the same foundation, so Bear needs strong access control and patching for the host and hypervisor, while still patching, hardening, and logging each virtual server.

</MultipleChoice>

#### Containers {/* #containers */}

<Picture name="cloud-desk" />

A **container** is a lighter way to run several workloads on one machine. Instead of giving each workload a whole virtual computer with its own operating system, a container packages an application with only the libraries and settings it needs and runs it as an isolated process on a shared operating system. Containers start in seconds and use far less memory than virtual machines, so one host can run many of them, and the same container image runs the same way on a developer's laptop, in testing, and in production. Large deployments are managed by orchestration software, such as Kubernetes, that starts, stops, and moves containers across many hosts.

The control trade-off follows from the design. All the containers on a host share that host's operating system kernel, the core of the operating system, so the wall between them is thinner than the wall between virtual machines, each of which runs its own operating system under a hypervisor. A flaw in the shared kernel, or a container given more privileges than it needs, can expose the host and every other container on it. Containers also change how patching works. A running container is normally not patched in place but replaced with a new one built from an updated image, so the controls focus on the images: they should come from a trusted source, be scanned for known vulnerabilities, and be rebuilt when their components are patched.

**Example:** Polar Inc. runs its ordering portal in 40 containers spread across 4 hosts. When a vulnerability is announced in a software library the portal uses, Polar rebuilds the portal's image with the fixed library, scans it, and replaces the running containers with new ones built from that image.

<MultipleChoice id="MCQ-ISC-00003">

Grizzly Inc. is deciding whether to run 30 small internal applications as virtual machines or as containers on one physical host. Its IT director favors containers because they start faster and use less memory. Which of the following control considerations applies to the container approach rather than to virtual machines?

- Each application would run its own operating system, patched separately
  > That describes virtual machines. Containers share the host's operating system instead of each running a copy of their own.
- Each application would have to stay on the host where it was installed
  > A container image runs the same way on any compatible host, and orchestration software moves containers among hosts routinely.
- [o] All 30 applications would share the host's operating system kernel
  > Containers run as isolated processes on one shared kernel, so a flaw in that kernel, or a container with excess privileges, can expose the host and every other container on it.
- The applications would need no patching once they were deployed
  > Containers still need patching. The fix goes into a new image, and the running containers are replaced with ones built from it.

A virtual machine runs its own operating system under a hypervisor, while a container packages an application with what it needs and runs it as an isolated process on the host's shared operating system. Sharing the kernel is what makes containers light and fast, and it is also what makes the wall between them thinner. With containers, Grizzly would need to keep the host's kernel patched, give each container only the privileges it needs, and build its images from trusted, scanned sources.

</MultipleChoice>

### Network Infrastructure {/* #network-infrastructure */}

**Network infrastructure** is the hardware and software that lets devices communicate. The main pieces are:

- **Routers**, which direct traffic between networks, such as between the company's internal network and the internet.
- **Switches**, which connect devices within the same network.
- **Firewalls**, which allow or block traffic according to predefined rules.
- **Load balancers**, which spread traffic across several servers so that no single server is overwhelmed.
- **Wireless access points**, which connect wireless devices to the network.

<Picture name="firewall-shield-wall" />

You will not be asked to configure any of these, but you should know what each one does for control purposes. A firewall, for example, is a key preventive control: if **Polar Inc.**'s firewall is misconfigured, outsiders may reach its financial systems directly.

<MultipleChoice id="MCQ-ISC-00004">

Bear Co.'s customer ordering portal runs on a single web server, which slows to a crawl every holiday season. Bear adds two identical web servers and wants incoming customer requests shared among all three, so that no one server is overwhelmed. Which of the following network components should Bear add?

- Firewall
  > A firewall allows or blocks traffic according to predefined rules. It decides whether a request may pass, not which server should handle it.
- Router
  > A router directs traffic between networks, such as between the internet and Bear's internal network. It does not spread requests across several servers that do the same job.
- Network switch
  > A switch connects devices within the same network so they can communicate. It does not decide how requests are shared among servers.
- [o] Load balancer
  > A load balancer spreads incoming traffic across several servers so that none is overwhelmed, which is the problem Bear needs to solve.

Each piece of network infrastructure has one main job: routers move traffic between networks, switches connect devices within a network, firewalls filter traffic by rule, wireless access points connect wireless devices, and load balancers distribute traffic across servers. Bear's problem is the capacity of one server, so it needs a load balancer in front of the three web servers. The load balancer also helps availability: if one server fails, the other two keep taking orders.

</MultipleChoice>

### End-User Devices {/* #end-user-devices */}

**End-user devices** are the desktops, laptops, tablets, and phones that employees use to reach the organization's systems. They are a frequent **entry point** for attacks (a phishing email opened on a laptop) and a frequent **exit point** for data (a lost phone, files copied to a personal account). Typical controls include device encryption, mobile device management (MDM) software, endpoint detection and response (EDR) tools, automatic screen locking, remote wipe, and an acceptable use policy. The [Mitigation](../security/mitigation.md) chapter covers these controls in more depth.

<MultipleChoice id="MCQ-ISC-00005">

A Kodiak Corp. sales manager's laptop, which holds spreadsheets of customer names and credit limits, is stolen from her car. Kodiak is reviewing which control would best keep a thief from reading the files on a stolen laptop, whether or not the thief ever connects it to a network. Which of the following controls should Kodiak rely on most?

- [o] Encrypting the laptop's entire drive
  > Full-disk encryption leaves the files unreadable without the key, even if the thief keeps the laptop offline or removes the drive and reads it on another computer.
- Remote wipe through mobile device management
  > A remote wipe works only when the laptop connects to a network and receives the command. A thief who keeps it offline can read the files.
- Automatic screen locking after 5 minutes idle
  > A screen lock protects a running session, but a thief can restart the laptop or remove the drive and read an unencrypted disk directly.
- Endpoint detection and response software
  > EDR software detects and responds to malicious activity on a running device. It does not stop someone who has the device from reading the data stored on it.

End-user devices are a frequent exit point for data, and a lost or stolen laptop is the classic case. Several controls help: mobile device management can wipe the device remotely, screen locking protects an unattended session, and EDR tools catch malware. Only encryption protects the data itself when the thief has full physical control of the device and never lets it reach the network, which is why full-disk encryption is the first control for laptops that hold sensitive data.

</MultipleChoice>

### Middleware and the Technology Stack {/* #middleware-and-the-technology-stack */}

Between the operating system and the business application sits a layer called **middleware**: software that provides common services applications rely on, so that each application does not have to build them itself. The most important kind for an accountant is the **database management system (DBMS)**, which stores the application's data, enforces rules on it, and controls access to it. Others are web and application server software, which runs applications and passes requests between users and programs, and integration software, which carries data from one application to another.

It helps to picture the whole environment as a stack of layers, each depending on the ones below it:

| Layer | Examples |
|---|---|
| Data | General ledger balances, customer records |
| Application | ERP, payroll, and CRM software |
| Middleware | Database management systems, application server software, integration tools |
| Operating system | Windows, Linux |
| Virtualization | Hypervisors |
| Physical hardware and facilities | Servers, storage, network equipment, data centers |

<Picture name="cloud-shared-layers" />

Each layer has its own controls. A database administrator who can change data directly in the DBMS, outside the application, can bypass the application's input controls just as an operating system administrator can, so access to the DBMS is restricted and its activity logged. The stack is also the key to the cloud service models below: each model is defined by how far up the stack the provider's responsibility reaches.

**Example:** Kodiak Corp.'s general ledger application stores its data in a DBMS on a Linux server. In reviewing access, the auditor lists who holds administrator rights at each layer (the application, the DBMS, and the operating system), because a person with those rights at any of the three can change the ledger.

```drawing
# Six layers of the IT architecture stack
text: Six stacked IT architecture layers from bottom to top: physical hardware and facilities (servers, storage, data centers), virtualization (hypervisors), operating system (Windows, Linux), middleware (DBMS, application servers, integration tools), application (ERP, payroll, CRM), and data (general ledger balances and customer records). Administrator access at the application, middleware, or operating system layers can directly alter the ledger data above.
slide: isc/1.1/stack
svg h=668
<path d="M10 556L330 463L650 556L650 576L330 669L10 576Z" fill="#ffffff" /><g><path d="M20 556L330 468L640 556L330 644Z" fill="var(--building)" /><path d="M20 556L330 644L330 664L20 576Z" fill="var(--ahead)" /><path d="M330 644L640 556L640 576L330 664Z" fill="var(--line)" /><text x="690" y="569" font-weight="500">Hardware and facilities</text><text x="1110" y="569" class="ax">Servers, storage, data centers</text></g>
<path d="M10 464L330 371L650 464L650 484L330 577L10 484Z" fill="#ffffff" /><g><path d="M20 464L330 376L640 464L330 552Z" fill="var(--building)" /><path d="M20 464L330 552L330 572L20 484Z" fill="var(--ahead)" /><path d="M330 552L640 464L640 484L330 572Z" fill="var(--line)" /><text x="690" y="477" font-weight="500">Virtualization</text><text x="1110" y="477" class="ax">Hypervisors running VMs</text></g>
<path d="M10 372L330 279L650 372L650 392L330 485L10 392Z" fill="#ffffff" /><g><path d="M20 372L330 284L640 372L330 460Z" fill="var(--tint)" /><path d="M20 372L330 460L330 480L20 392Z" fill="var(--marker)" /><path d="M330 460L640 372L640 392L330 480Z" fill="var(--marker)" /><text x="690" y="385" font-weight="500">Operating system</text><text x="1110" y="385" class="ax">Windows, Linux</text></g>
<path d="M10 280L330 187L650 280L650 300L330 393L10 300Z" fill="#ffffff" /><g><path d="M20 280L330 192L640 280L330 368Z" fill="var(--tint)" /><path d="M20 280L330 368L330 388L20 300Z" fill="var(--marker)" /><path d="M330 368L640 280L640 300L330 388Z" fill="var(--marker)" /><text x="690" y="293" font-weight="500">Middleware</text><text x="1110" y="293" class="ax">DBMS, application servers</text></g>
<path d="M10 188L330 95L650 188L650 208L330 301L10 208Z" fill="#ffffff" /><g><path d="M20 188L330 100L640 188L330 276Z" fill="var(--tint)" /><path d="M20 188L330 276L330 296L20 208Z" fill="var(--marker)" /><path d="M330 276L640 188L640 208L330 296Z" fill="var(--marker)" /><text x="690" y="201" font-weight="500">Application</text><text x="1110" y="201" class="ax">ERP, payroll, CRM</text></g>
<path d="M10 96L330 3L650 96L650 116L330 209L10 116Z" fill="#ffffff" /><g><path d="M20 96L330 8L640 96L330 184Z" fill="var(--building)" /><path d="M20 96L330 184L330 204L20 116Z" fill="var(--ahead)" /><path d="M330 184L640 96L640 116L330 204Z" fill="var(--line)" /><path d="M205 96L330 60.5L455 96L330 131.5Z" fill="#ffffff" /><path d="M252.5 96l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><path d="M283.7 104.9l77.5 -22" stroke="var(--green)" stroke-width="5" stroke-linecap="round" /><path d="M314.9 113.7l77.5 -22" stroke="var(--road)" stroke-width="5" stroke-linecap="round" /><text x="690" y="109" font-weight="500">Data</text><text x="1110" y="109" class="ax">GL balances, customer records</text></g>
small Green layers: administrator access at any of these three layers can alter the ledger directly.
[phone]
svg w=760 h=568
<rect x="0" y="0" width="760" height="84" rx="6" fill="var(--building)" /><text x="24" y="38" class="sm" font-weight="500">6. Data</text><text x="24" y="72" class="ax sm">GL balances, customer records</text>
<rect x="0" y="96" width="760" height="84" rx="6" fill="var(--tint)" /><text x="24" y="134" class="sm" font-weight="500">5. Application</text><text x="24" y="168" class="ax sm">ERP, payroll, and CRM software</text>
<rect x="0" y="192" width="760" height="84" rx="6" fill="var(--tint)" /><text x="24" y="230" class="sm" font-weight="500">4. Middleware</text><text x="24" y="264" class="ax sm">DBMS, app servers, integration tools</text>
<rect x="0" y="288" width="760" height="84" rx="6" fill="var(--tint)" /><text x="24" y="326" class="sm" font-weight="500">3. Operating system</text><text x="24" y="360" class="ax sm">Windows, Linux</text>
<rect x="0" y="384" width="760" height="84" rx="6" fill="var(--building)" /><text x="24" y="422" class="sm" font-weight="500">2. Virtualization</text><text x="24" y="456" class="ax sm">Hypervisors running virtual machines</text>
<rect x="0" y="480" width="760" height="84" rx="6" fill="var(--building)" /><text x="24" y="518" class="sm" font-weight="500">1. Hardware and facilities</text><text x="24" y="552" class="ax sm">Servers, storage, network, data centers</text>
small Green layers: administrator access at any of these three layers can alter the ledger directly.
```

<MultipleChoice id="MCQ-ISC-00006">

Panda Industries' accounting application runs on a Linux server and stores its journal entries and balances in a database management system. Panda also uses integration software that passes approved invoices from its procurement system into the accounting application. Which of these components are middleware?

- The Linux operating system and the database management system
  > The database management system is middleware, but the operating system is the layer beneath it, which manages the hardware.
- [o] The database management system and the integration software
  > Both provide common services that applications rely on, storing data and carrying it between applications, and both sit between the operating system and the applications.
- The accounting application and the integration software
  > The integration software is middleware, but the accounting application is the layer above it, the business software that uses those services.
- The stored journal entries and the database management system
  > The database management system is middleware, but the journal entries are data, the top layer of the stack.

The technology stack runs from physical hardware and facilities through virtualization, the operating system, middleware, and applications to the data. Middleware is the layer between the operating system and the applications: database management systems, application server software, and integration tools. Panda's DBMS and its integration software belong there; the Linux server's operating system sits below them, and the accounting application and its journal entries sit above.

</MultipleChoice>

---

## Cloud Computing {/* #cloud-computing */}

**Cloud computing** delivers computing resources (processing power, storage, databases, networking, and software) over the internet, on demand, with the customer typically paying for what it uses. Instead of buying and running its own data center, an organization rents these resources from a **cloud service provider (CSP)** such as Amazon Web Services, Microsoft Azure, or Google Cloud. Resources are pooled across many customers and can be scaled up or down quickly. NIST's widely used definition sums these features up as five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service (pay for what you use).

| Characteristic | What It Means |
|---|---|
| **On-demand self-service** | The customer sets up computing resources itself, as needed, without asking anyone at the provider |
| **Broad network access** | The service is reached over the network from many kinds of devices, such as laptops, tablets, and phones |
| **Resource pooling** | The provider serves many customers from a shared pool of resources, assigning and reassigning them as demand changes |
| **Rapid elasticity** | Capacity scales out and back in quickly, often automatically, to match demand |
| **Measured service** | Use is metered, so it can be monitored, controlled, reported, and billed |

For a CPA, the key consequence is that some controls move from the organization to the provider. Which controls move depends on the service model the organization buys.

<MultipleChoice id="MCQ-ISC-00007">

Polar Inc.'s staff set up an ordering system through a public cloud provider's web portal. The provider automatically adds servers as holiday traffic rises, removes them in January, and bills only for the server hours used. Which NIST essential characteristics do the adding and removing of servers and the billing show, respectively?

- On-demand self-service; measured service
  > On-demand self-service describes Polar's staff setting up the system through the portal without the provider's help. Capacity that grows and shrinks with demand is rapid elasticity.
- Resource pooling; measured service
  > Resource pooling means the provider serves many customers from a shared pool. The capacity serving Polar growing and shrinking with Polar's traffic is rapid elasticity.
- Rapid elasticity; resource pooling
  > The servers scaling with demand is rapid elasticity, but billing for the hours used comes from metering, which is measured service, not resource pooling.
- [o] Rapid elasticity; measured service
  > Capacity that scales out and back in automatically with demand is rapid elasticity, and metering use so that Polar pays only for what it used is measured service.

NIST describes cloud computing by five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. Scaling out for the holidays and back in afterward is rapid elasticity. Paying only for the server hours used depends on the provider metering use, which is measured service. Setting the system up through the portal is on-demand self-service, a fact the question does not ask about, and the shared infrastructure behind the public cloud is resource pooling.

</MultipleChoice>

### Cloud Service Models {/* #cloud-service-models */}

The three service models differ in how much of the technology stack the provider runs. Think of them as steps away from running everything yourself on premises:

| Model | Full Name | What the CSP Provides | What the Customer Manages | Example |
|---|---|---|---|---|
| **IaaS** | Infrastructure as a Service | Virtualized servers, storage, and networking | Operating systems, middleware, applications, and data | Renting virtual servers and installing your own software |
| **PaaS** | Platform as a Service | IaaS plus operating systems, middleware, and development tools | The applications it builds and its data | Building a custom app on a provider's development platform |
| **SaaS** | Software as a Service | A complete application, used through a browser or app | Configuration, user access, and data | Subscribing to a hosted accounting or CRM application |

:::tip[Exam Tip]

Scenario questions often ask which model is being used. Ask **who manages what**. If **Illini Entertainment** rents virtual servers and installs its own operating system and software, that is IaaS. If it builds an app on a ready-made development platform, that is PaaS. If it simply subscribes to a hosted accounting application, that is SaaS.

:::

<MultipleChoice id="MCQ-ISC-00008">

Kodiak Corp.'s developers are building a custom inventory application, and loading Kodiak's data into it, on a cloud provider's development platform. The provider supplies the servers, storage, operating systems, database software, and development tools. Under this service model, which of the following is Kodiak's responsibility?

- [o] Managing the application's code and the data it holds
  > Kodiak is using platform as a service (PaaS), where the customer manages the applications it builds and its data.
- Patching the operating systems the application runs on
  > The customer patches the operating system under infrastructure as a service. Under PaaS the provider supplies and maintains it.
- Maintaining the database software and development tools
  > Middleware and development tools are part of the platform the provider supplies under PaaS. Kodiak only uses them.
- Securing the data centers that house the servers
  > Physical security of the data centers belongs to the provider under every cloud service model.

Ask who manages what. Kodiak builds its own application on a ready-made platform that includes the operating systems, database software, and development tools, so the model is PaaS. The provider runs everything up to and including the platform; Kodiak manages the application it builds and its data. Under IaaS, Kodiak would also manage the operating systems and middleware, and under SaaS, the provider would run the application as well.

</MultipleChoice>

#### Choosing a Service Model {/* #choosing-a-service-model */}

<Picture name="servers" />

The models trade control for convenience. Each step from IaaS toward SaaS hands more of the stack to the provider: the customer has less to build, patch, and staff, but also less say over how the layers it no longer runs are set up. An organization chooses by asking which layers it must control itself.

**IaaS** suits a company that needs to control the operating system and middleware, for example to install database software it already licenses, to apply a hardened configuration that a regulator or a customer's contract requires, or to move an existing application to the cloud without rewriting it. It also brings the most work, because the company patches, configures, and monitors everything above the virtualization layer. **PaaS** suits a company that writes its own applications and wants to stop managing servers, operating systems, and databases, accepting the provider's choices for those layers. **SaaS** suits a standard business need, such as payroll, email, or a general ledger, that a packaged application meets. The company configures the application and manages its users and data, but it cannot change the code or anything beneath it.

<Picture name="data-center" />

Choosing a model shifts operating work, not accountability. Every model leaves the customer responsible for its data, its users' access, and its configuration.

**Example:** Bear Co. moves three systems to the cloud. Email goes to a SaaS product, because Bear needs nothing unusual. A custom pricing tool that Bear's developers maintain goes to PaaS. A legacy cost accounting system that runs only on an older version of a database product goes to IaaS, where Bear can install that version itself.

<MultipleChoice id="MCQ-ISC-00009">

Grizzly Inc. wants to move its inventory system out of its data center and stop maintaining hardware. The system runs on a commercial database that Grizzly licenses, and a customer's contract requires a specific hardened configuration of each server's operating system. Which service model best fits Grizzly's needs?

- SaaS, because the provider would then run every layer of the system
  > Under SaaS the provider runs its own application and everything beneath it, so Grizzly could neither install its database nor configure the operating system.
- PaaS, because the provider would supply the database and the tools
  > Under PaaS the provider runs the operating system and middleware, so Grizzly could not apply the required hardening or install its licensed database.
- On-premises servers, because hardening cannot be done in the cloud
  > Grizzly can harden the operating systems it runs in the cloud under IaaS, and it does not want to keep its own hardware.
- [o] IaaS, because Grizzly would control the operating system
  > Under IaaS the provider runs the hardware and virtualization, and Grizzly installs and manages the operating system and middleware, so it can apply the hardening and install its database.

Each service model hands a different share of the stack to the provider. Grizzly needs to control two layers, the operating system (for the contract's hardening) and the middleware (for its licensed database), and it wants to stop running hardware. IaaS fits exactly: the provider runs the facilities, hardware, and virtualization, and Grizzly manages everything above. PaaS and SaaS would take those layers out of Grizzly's hands, and staying on premises would keep the hardware it wants to give up.

</MultipleChoice>

### Cloud Deployment Models {/* #cloud-deployment-models */}

The **deployment model** describes who shares the cloud environment:

| Deployment Model | Description | Typical Use |
|---|---|---|
| **Public cloud** | Infrastructure shared by many unrelated customers and run by a CSP | Cost-effective standard workloads |
| **Private cloud** | Infrastructure dedicated to one organization, on its premises or hosted by a third party | Strict security or regulatory requirements |
| **Community cloud** | Infrastructure shared by organizations with common requirements, such as government agencies | Shared compliance needs |
| **Hybrid cloud** | A combination of public and private clouds, with data and applications moving between them | Sensitive data kept private, other workloads in the public cloud |

**Example:** **Bear Co.** runs its CRM system in the public cloud but keeps its core financial reporting database in a private cloud because the database is subject to stricter regulatory requirements. This hybrid approach balances cost against control.

```drawing
# Public, private, community, and hybrid cloud deployment models
text: Four cloud deployment models compared by who shares the infrastructure. A public cloud hosts many unrelated customers on shared infrastructure. A private cloud is dedicated to one organization. A hybrid cloud links a public cloud and a private cloud, as when Bear Co. keeps its CRM in the public cloud and its core financial database in a private cloud. A community cloud is shared only by organizations with common compliance requirements.
slide: isc/1.3/map
svg h=560
<building x="0" y="0" width="760" height="420" /><building x="900" y="130" width="320" height="290" /><building x="1320" y="130" width="360" height="290" />
<g><rect x="38" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="store" x="119" y="126" size="64" /></g>
<g><rect x="212" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="hospital" x="293" y="126" size="64" /></g>
<g><rect x="386" y="88" width="162" height="140" rx="8" fill="#ffffff" /><icon name="factory" x="467" y="126" size="64" /></g>
<g><rect x="560" y="88" width="162" height="140" rx="8" fill="var(--tint)" /><icon name="users" x="641" y="126" size="64" class="green" /></g>
<g><rect x="38" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="plane" x="119" y="282" size="64" /></g>
<g><rect x="212" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="utensils" x="293" y="282" size="64" /></g>
<g><rect x="386" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="graduation-cap" x="467" y="282" size="64" /></g>
<g><rect x="560" y="244" width="162" height="140" rx="8" fill="#ffffff" /><icon name="truck" x="641" y="282" size="64" /></g>
<g><rect x="970" y="206" width="180" height="140" rx="8" fill="var(--tint)" /><icon name="database" x="1060" y="244" size="64" class="green" /></g>
<g><rect x="1338" y="206" width="104" height="140" rx="8" fill="#ffffff" /><icon name="landmark" x="1390" y="248" size="56" /></g>
<g><rect x="1448" y="206" width="104" height="140" rx="8" fill="#ffffff" /><icon name="siren" x="1500" y="248" size="56" /></g>
<g><rect x="1558" y="206" width="104" height="140" rx="8" fill="#ffffff" /><icon name="school" x="1610" y="248" size="56" /></g>
<g><text x="380" y="486" text-anchor="middle" font-weight="500">Public</text><text x="380" y="536" text-anchor="middle" class="ax sm">Many unrelated customers</text></g>
<g><text x="1060" y="486" text-anchor="middle" font-weight="500">Private</text><text x="1060" y="536" text-anchor="middle" class="ax sm">One organization only</text></g>
<g><text x="1500" y="486" text-anchor="middle" font-weight="500">Community</text><text x="1500" y="536" text-anchor="middle" class="ax sm">Same compliance rules</text></g>
<road y="158" from="772" to="888" class="green" /><text x="830" y="120" text-anchor="middle" font-weight="500">Hybrid</text>
[phone]
svg w=760 h=660
<building x="0" y="0" width="210" height="140" /><rect x="20" y="46" width="76" height="72" rx="6" fill="#ffffff" /><icon name="store" x="58" y="60" size="42" /><rect x="114" y="46" width="76" height="72" rx="6" fill="var(--tint)" /><icon name="users" x="152" y="60" size="42" class="green" /><text x="236" y="62" font-weight="500">Public cloud</text><text x="236" y="110" class="ax sm">Many unrelated customers</text>
<building x="0" y="170" width="210" height="140" /><rect x="52" y="216" width="106" height="72" rx="6" fill="var(--tint)" /><icon name="database" x="105" y="230" size="42" class="green" /><text x="236" y="232" font-weight="500">Private cloud</text><text x="236" y="280" class="ax sm">Dedicated to one organization</text>
<building x="0" y="340" width="84" height="140" /><icon name="users" x="42" y="400" size="40" class="green" /><road y="420" from="92" to="118" class="green" /><building x="126" y="340" width="84" height="140" /><icon name="database" x="168" y="400" size="40" class="green" /><text x="236" y="402" font-weight="500">Hybrid cloud</text><text x="236" y="450" class="ax sm">Public CRM linked to private DB</text>
<building x="0" y="510" width="210" height="140" /><rect x="14" y="556" width="56" height="72" rx="6" fill="#ffffff" /><icon name="landmark" x="42" y="572" size="36" /><rect x="77" y="556" width="56" height="72" rx="6" fill="#ffffff" /><icon name="siren" x="105" y="572" size="36" /><rect x="140" y="556" width="56" height="72" rx="6" fill="#ffffff" /><icon name="school" x="168" y="572" size="36" /><text x="236" y="572" font-weight="500">Community cloud</text><text x="236" y="620" class="ax sm">Shared compliance rules</text>
```

<MultipleChoice id="MCQ-ISC-00010">

Grizzly County and three neighboring counties contract with a provider to run a cloud environment that only local governments subject to the same state security policy may use. The counties move none of their other systems to the cloud. Which of the following deployment models is this?

- Public cloud
  > A public cloud is shared by many unrelated customers. This environment is open only to governments subject to one security policy.
- [o] Community cloud
  > A community cloud is shared by organizations with common requirements, such as a shared security policy, and is closed to everyone else.
- Private cloud hosted by a third party
  > A private cloud is dedicated to a single organization, even when a third party hosts it. Four separate counties share this one.
- Hybrid cloud
  > A hybrid cloud combines public and private clouds, with data and applications moving between them. The counties use one cloud and have moved nothing else.

The deployment model describes who shares the cloud. A public cloud is open to many unrelated customers, a private cloud serves one organization, a community cloud serves a group of organizations with common concerns such as security requirements or compliance, and a hybrid cloud combines public and private clouds. The four counties share a cloud limited to governments bound by the same state policy, which is a community cloud.

</MultipleChoice>

#### Multi-Cloud {/* #multi-cloud */}

<Picture name="cicd-release-gate" />

A term often confused with hybrid cloud is **multi-cloud**: using cloud services from two or more providers. A company that runs its ERP system on one provider's infrastructure, its data warehouse on a second provider's platform, and its email on a third provider's SaaS product is multi-cloud, even if it has no private cloud at all. Hybrid describes a mix of deployment models (public and private), while multi-cloud describes a mix of providers, so an organization can be one, the other, or both.

Organizations go multi-cloud to use each provider's strongest services, to meet data location rules in different countries, or to limit their dependence on any one provider. That last benefit is real only if workloads are spread out or can actually move. An application built on one provider's proprietary services is still locked in to that provider, however many other providers the company also uses.

Multi-cloud also multiplies the work of oversight. Each provider has its own shared responsibility split, its own security settings and identity system, its own contract and service level agreement, and its own SOC reports to obtain and review. Misconfigurations are easier to make when staff must master several providers' consoles, and the governance questions in the COSO section below must be asked of every provider.

**Example:** Panda Industries runs its ERP system on one public cloud provider and its customer analytics on another. Panda is multi-cloud but not hybrid, because it uses no private cloud. Its IT team keeps a separate configuration baseline for each provider and reviews each provider's SOC 2® report every year.

<MultipleChoice id="MCQ-ISC-00011">

Kodiak Corp. runs its general ledger on one public cloud provider's virtual servers, keeps its document archive with a second public cloud provider, and uses a third provider's SaaS payroll application. Kodiak has no private cloud and no data center of its own. Which term best describes Kodiak's cloud environment?

- [o] Multi-cloud
  > Multi-cloud means using cloud services from two or more providers, and Kodiak uses three.
- Hybrid cloud
  > A hybrid cloud combines public and private clouds. Kodiak has no private cloud, so its mix is of providers, not of deployment models.
- Community cloud
  > A community cloud is shared by organizations with common requirements. Kodiak uses public clouds open to many unrelated customers.
- Private cloud
  > A private cloud is dedicated to one organization. All three of Kodiak's providers run public services.

Hybrid and multi-cloud answer different questions. Hybrid describes a mix of deployment models, public and private. Multi-cloud describes a mix of providers. Kodiak uses three public cloud providers and no private cloud, so it is multi-cloud but not hybrid. A company that added a private cloud to the same arrangement would be both.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00012">

Polar Inc. moves from one public cloud provider to two, putting its ERP system on the first and its data warehouse on the second, to use each provider's strongest services. Which of the following effects on Polar's oversight of its cloud environment should management expect?

- Polar can rely on the first provider's SOC report to cover both providers
  > A SOC report covers only the provider whose system it describes. The second provider needs its own report.
- Responsibility for Polar's data and access will shift to the providers
  > Data protection and identity and access management stay with the customer under every service model, with every provider.
- [o] Polar must oversee each provider's settings and reports separately
  > Each provider has its own shared responsibility split, security settings, identity system, contract, and SOC reports, so the work of oversight multiplies.
- Polar's environment becomes a hybrid cloud with private and public parts
  > Hybrid requires a private cloud. Two public cloud providers make Polar multi-cloud.

Multi-cloud lets an organization use each provider's strongest services, but it does not divide the customer's responsibilities between the providers or let one provider's assurance cover another. Polar now has two shared responsibility splits to understand, two sets of security settings and identities to configure and monitor, two contracts and service level agreements, and two providers' SOC reports to obtain and review. Its environment is multi-cloud, not hybrid, because both providers are public.

</MultipleChoice>

### The Shared Responsibility Model {/* #the-shared-responsibility-model */}

<Picture name="explains-books" />

When an organization moves to the cloud, responsibility for controls is divided between the provider and the customer. A common shorthand is that the CSP is responsible for **security of the cloud** (facilities, hardware, and the virtualization layer), while the customer is responsible for **security in the cloud** (its data, its users' access, and how it configures the services it uses). The dividing line moves with the service model:

| Responsibility | On-Premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Physical security of data centers | Customer | CSP | CSP | CSP |
| Physical network and virtualization layer | Customer | CSP | CSP | CSP |
| Operating system patching | Customer | Customer | CSP | CSP |
| Application security | Customer | Customer | Customer | CSP |
| Data classification and protection | Customer | Customer | Customer | Customer |
| Identity and access management | Customer | Customer | Customer | Customer |

Two lessons follow. First, moving to the cloud never transfers all of the responsibility: even under SaaS, the customer decides who gets access and how its data is classified. Second, the customer still needs assurance over the controls the provider runs. It usually gets that assurance from the provider's **SOC reports**: a SOC 1® report for controls relevant to financial reporting, or a SOC 2® report for security, availability, and the other Trust Services categories. Those reports list **complementary user entity controls (CUECs)**, which are controls the provider assumes the customer will perform. When evaluating **Kingfisher Industries**' cloud environment, you would read the provider's SOC report and confirm that Kingfisher actually performs the CUECs and every other control that remains its responsibility.

```drawing
# The shared responsibility boundary rises from IaaS to PaaS to SaaS
text: Four columns comparing On premises, IaaS, PaaS, and SaaS across six layers from bottom to top: hardware and facilities, virtualization, operating system, middleware, application, and data and access. On premises, the customer manages all six layers. Under IaaS, the CSP manages hardware and virtualization. Under PaaS, the CSP also manages the operating system and middleware. Under SaaS, the CSP runs the application as well, while data, user access, and configuration always remain with the customer.
slide: isc/1.2/stairs
svg h=624
<text x="0" y="122">Data and access</text><text x="0" y="214">Application</text><text x="0" y="306">Middleware</text><text x="0" y="398">Operating system</text><text x="0" y="490">Virtualization</text><text x="0" y="582">Hardware and facilities</text>
<g><text x="611" y="36" text-anchor="middle" font-weight="500">On premises</text><rect x="470" y="66" width="282" height="86" fill="var(--building)" /><rect x="470" y="158" width="282" height="86" fill="var(--building)" /><rect x="470" y="250" width="282" height="86" fill="var(--building)" /><rect x="470" y="342" width="282" height="86" fill="var(--building)" /><rect x="470" y="434" width="282" height="86" fill="var(--building)" /><rect x="470" y="526" width="282" height="86" fill="var(--building)" /><text x="611" y="122" text-anchor="middle">Customer</text></g>
<g><text x="920" y="36" text-anchor="middle" font-weight="500">IaaS</text><rect x="779" y="66" width="282" height="86" fill="var(--building)" /><rect x="779" y="158" width="282" height="86" fill="var(--building)" /><rect x="779" y="250" width="282" height="86" fill="var(--building)" /><rect x="779" y="342" width="282" height="86" fill="var(--building)" /><text x="920" y="122" text-anchor="middle">Customer</text><rect x="779" y="434" width="282" height="86" fill="var(--tint)" /><rect x="779" y="526" width="282" height="86" fill="var(--tint)" /><text x="920" y="582" text-anchor="middle">CSP</text></g>
<g><text x="1229" y="36" text-anchor="middle" font-weight="500">PaaS</text><rect x="1088" y="66" width="282" height="86" fill="var(--building)" /><rect x="1088" y="158" width="282" height="86" fill="var(--building)" /><text x="1229" y="122" text-anchor="middle">Customer</text><rect x="1088" y="250" width="282" height="86" fill="var(--tint)" /><rect x="1088" y="342" width="282" height="86" fill="var(--tint)" /><rect x="1088" y="434" width="282" height="86" fill="var(--tint)" /><rect x="1088" y="526" width="282" height="86" fill="var(--tint)" /><text x="1229" y="582" text-anchor="middle">CSP</text></g>
<g><text x="1538" y="36" text-anchor="middle" font-weight="500">SaaS</text><rect x="1397" y="66" width="282" height="86" fill="var(--building)" /><text x="1538" y="122" text-anchor="middle">Customer</text><rect x="1397" y="158" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="250" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="342" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="434" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="526" width="282" height="86" fill="var(--tint)" /><text x="1538" y="582" text-anchor="middle">CSP</text></g>
<path d="M470 615L765.5 615L765.5 431L1074.5 431L1074.5 247L1383.5 247L1383.5 155L1679 155" fill="none" stroke="var(--green)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" />
[phone]
svg w=760 h=564
<text x="0" y="112" class="sm">Data &amp; access</text><text x="0" y="194" class="sm">Application</text><text x="0" y="276" class="sm">Middleware</text><text x="0" y="358" class="sm">OS</text><text x="0" y="440" class="sm">Virtualization</text><text x="0" y="522" class="sm">Hardware</text>
<g><text x="302" y="38" text-anchor="middle" class="sm" font-weight="500">Local</text><rect x="240" y="64" width="124" height="74" fill="var(--building)" /><rect x="240" y="146" width="124" height="74" fill="var(--building)" /><rect x="240" y="228" width="124" height="74" fill="var(--building)" /><rect x="240" y="310" width="124" height="74" fill="var(--building)" /><rect x="240" y="392" width="124" height="74" fill="var(--building)" /><rect x="240" y="474" width="124" height="74" fill="var(--building)" /><text x="302" y="112" text-anchor="middle" class="sm">Cust.</text></g>
<g><text x="434" y="38" text-anchor="middle" class="sm" font-weight="500">IaaS</text><rect x="372" y="64" width="124" height="74" fill="var(--building)" /><rect x="372" y="146" width="124" height="74" fill="var(--building)" /><rect x="372" y="228" width="124" height="74" fill="var(--building)" /><rect x="372" y="310" width="124" height="74" fill="var(--building)" /><text x="434" y="112" text-anchor="middle" class="sm">Cust.</text><rect x="372" y="392" width="124" height="74" fill="var(--tint)" /><rect x="372" y="474" width="124" height="74" fill="var(--tint)" /><text x="434" y="522" text-anchor="middle" class="sm">CSP</text></g>
<g><text x="566" y="38" text-anchor="middle" class="sm" font-weight="500">PaaS</text><rect x="504" y="64" width="124" height="74" fill="var(--building)" /><rect x="504" y="146" width="124" height="74" fill="var(--building)" /><text x="566" y="112" text-anchor="middle" class="sm">Cust.</text><rect x="504" y="228" width="124" height="74" fill="var(--tint)" /><rect x="504" y="310" width="124" height="74" fill="var(--tint)" /><rect x="504" y="392" width="124" height="74" fill="var(--tint)" /><rect x="504" y="474" width="124" height="74" fill="var(--tint)" /><text x="566" y="522" text-anchor="middle" class="sm">CSP</text></g>
<g><text x="698" y="38" text-anchor="middle" class="sm" font-weight="500">SaaS</text><rect x="636" y="64" width="124" height="74" fill="var(--building)" /><text x="698" y="112" text-anchor="middle" class="sm">Cust.</text><rect x="636" y="146" width="124" height="74" fill="var(--tint)" /><rect x="636" y="228" width="124" height="74" fill="var(--tint)" /><rect x="636" y="310" width="124" height="74" fill="var(--tint)" /><rect x="636" y="392" width="124" height="74" fill="var(--tint)" /><rect x="636" y="474" width="124" height="74" fill="var(--tint)" /><text x="698" y="522" text-anchor="middle" class="sm">CSP</text></g>
<path d="M240 552L368 552L368 388L500 388L500 224L632 224L632 142L760 142" fill="none" stroke="var(--green)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" />
small Gray: Customer (security in the cloud). Green: CSP (security of the cloud).
```

<MultipleChoice id="MCQ-ISC-00013">

Grizzly Inc. rents virtual servers, storage, and networking from a cloud service provider. Grizzly installs its own operating system, database software, and general ledger application on the virtual servers, and it decides which employees may sign in to the application. Which cloud service model is Grizzly using, and who is responsible for patching the operating system, respectively?

- [o] IaaS; Grizzly
  > The provider supplies only virtualized servers, storage, and networking, which is IaaS. Under IaaS the customer installs and runs the operating system, so patching it is Grizzly's job.
- IaaS; the provider
  > The model is right, but under IaaS the provider's responsibility stops at the virtualization layer. The operating system Grizzly installed is Grizzly's to patch.
- PaaS; Grizzly
  > Under PaaS the provider supplies the operating system and middleware. Grizzly installed its own operating system, so this is not PaaS.
- PaaS; the provider
  > The provider would patch the operating system under PaaS, but Grizzly installs its own operating system and database software, which marks the model as IaaS.

Ask who manages what. Grizzly rents only infrastructure (virtual servers, storage, and networking) and installs everything above it, so the model is infrastructure as a service. Under the shared responsibility model the provider secures the facilities, hardware, and virtualization layer, and under IaaS the customer is responsible for everything above that: the operating system, middleware, applications, data, and access. Grizzly therefore patches the operating system. Under PaaS the provider would patch it, and under SaaS the provider would also run the application, but even then Grizzly would still decide who has access.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00014">

A Panda Industries administrator changed cloud storage rented under infrastructure as a service from private to public, and outsiders downloaded customer files. The provider's data centers, hardware, and virtualization layer were never breached, and its SOC 2® report has no exceptions. Under the shared responsibility model, who was responsible for preventing this exposure?

- The provider, because it runs the storage hardware
  > The provider is responsible for security of the cloud: facilities, hardware, and the virtualization layer. None of those failed. The setting that exposed the files was Panda's.
- The provider, because data protection passes to it under IaaS
  > Data classification and protection stay with the customer under every service model, including SaaS. IaaS leaves even more with the customer.
- Panda and the provider equally, because responsibility is shared
  > Shared responsibility divides duties between the two parties; it does not make each one half responsible for every duty. This duty sits wholly on Panda's side of the line.
- [o] Panda, because it configures the services it uses
  > Security in the cloud, which includes the customer's data, its users' access, and how it configures the services it uses, is the customer's responsibility.

The shared responsibility model splits the work: the provider secures the cloud itself (facilities, hardware, and the virtualization layer), and the customer secures what it puts in the cloud and how it sets it up. A storage setting changed to public is a configuration of a service Panda uses, and protecting the data in it is a duty that always stays with the customer. The provider's clean SOC 2® report speaks to the provider's controls, not to Panda's configuration.

</MultipleChoice>

#### Reading a Provider's SOC Report {/* #reading-a-providers-soc-report */}

<Picture name="robot-test" />

A provider's SOC report gives assurance only if it covers what the customer relies on, for the period the customer needs. Two gaps come up often in the cloud.

The first is a **subservice organization**. Many SaaS and PaaS providers run their services on an IaaS provider's data centers and hardware, which makes the IaaS provider a subservice organization of the SaaS or PaaS provider. A SOC report can treat a subservice organization in one of two ways. Under the **inclusive method**, the subservice organization's controls are described and tested in the report. Under the **carve-out method**, they are left out, and the report lists the **complementary subservice organization controls (CSOCs)** that the provider assumes the subservice organization performs. The carve-out method is common in cloud reports, so a customer relying on a carve-out report from its SaaS provider also needs assurance over the IaaS provider, usually from the IaaS provider's own SOC report.

The second is **timing**. A Type 2 report covers a stated period, often 12 months, that seldom ends on the customer's year-end. When it does not, the customer can ask the provider's management for a **bridge letter** (also called a gap letter) stating whether the system or its controls changed materially between the end of the report period and a later date. A bridge letter is management's own statement and is not examined by the service auditor, so it is weaker evidence than the report, and the customer may add procedures of its own for the gap, such as reviewing the provider's incident notices.

**Example:** Bear Co.'s year ends December 31. Its SaaS payroll provider's SOC 1® Type 2 report covers October 1, Year 1, through September 30, Year 2, and carves out the IaaS provider that hosts the application. For Year 2, Bear obtains the IaaS provider's SOC report and a bridge letter from the payroll provider covering October 1 through December 31, Year 2, and confirms that it performs the complementary user entity controls both reports list.

```drawing
# Bear Co.'s SOC 1 report and bridge letter cover the full fiscal year
text: Timeline from October 1, Year 1, to December 31, Year 2. Bear Co.'s fiscal year runs January 1 through December 31, Year 2. Its SaaS payroll provider's SOC 1 Type 2 report covers October 1, Year 1, through September 30, Year 2, leaving a three-month gap from October 1 through December 31, Year 2, covered by a management bridge letter alongside the carved-out IaaS provider's SOC report.
timeline 0..15 pad=130 down=92
- year gray 0..3 Year 1
- year gray 3..15 Year 2
- 0 w=220 Oct 1, Y1
- 3 w=240 Jan 1, Y2 ;; Fiscal year
- 12 w=240 Sep 30, Y2 ;; Report ends
- 15 w=240 Dec 31, Y2 ;; Year-end
- span gray 0..12 SaaS SOC 1 Type 2 report (12 months)
- span green 12..15 Bridge letter
- span gray row=2 3..15 Bear Co. Year 2 (plus carved-out IaaS SOC report)
```

<MultipleChoice id="MCQ-ISC-00015">

Kingfisher Industries uses a SaaS general ledger application. The SaaS provider's SOC 1® Type 2 report carries an unmodified opinion and uses the carve-out method for the IaaS provider that hosts the application. What else does Kingfisher need for assurance over the controls at the data center and hardware layers?

- Nothing further, because the SaaS report's opinion is unmodified
  > Under the carve-out method, the opinion does not extend to the IaaS provider's controls, so an unmodified opinion says nothing about them.
- A bridge letter from the SaaS provider's management
  > A bridge letter covers the time after the report period ends. The gap here is in scope: the carved-out controls were never in the report.
- The SaaS report's list of complementary user entity controls
  > Complementary user entity controls are controls Kingfisher itself must perform. They give no assurance over the IaaS provider.
- [o] The IaaS provider's own SOC report covering those controls
  > The carve-out method leaves the IaaS provider's controls out of the SaaS report, so Kingfisher gets assurance over them from the IaaS provider's own report.

A SOC report that uses the carve-out method describes and tests only the service organization's own controls; the subservice organization's controls, here the IaaS provider's data center and hardware controls, are outside its scope and appear only as complementary subservice organization controls the provider assumes. To rely on them, Kingfisher obtains and reviews the IaaS provider's own SOC report, while still performing the complementary user entity controls the SaaS report lists.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00016">

Panda Industries' fiscal year ends December 31, Year 2. Its cloud provider's SOC 2® Type 2 report covers July 1, Year 1, through June 30, Year 2, and reports no exceptions. Panda's controller wants evidence about the provider's controls for the rest of Year 2. Which of the following items should Panda request from the provider?

- A Type 1 report on the provider's controls as of June 30, Year 2
  > A Type 1 report addresses design at a single date, and that date is already covered by the Type 2 report. It says nothing about July through December.
- [o] A bridge letter from the provider covering July to December
  > A bridge letter from the provider's management states whether the system or controls changed materially after the report period, covering the gap to Panda's year-end.
- The service auditor's working papers supporting the June 30 report
  > The service auditor's working papers are not distributed to customers, and they cover the same period as the report.
- The list of complementary user entity controls in the current report
  > Complementary user entity controls are controls Panda must perform. They tell Panda nothing about the provider's controls after June 30.

A Type 2 report covers a stated period, and Panda's report leaves the last six months of its year uncovered. A bridge letter from the provider's management fills the gap by stating whether the system or controls changed materially after June 30. Because it is management's own statement and is not examined by the service auditor, Panda may add procedures of its own, such as reviewing the provider's incident notices for the period, and it will use the next Type 2 report when it is issued.

</MultipleChoice>

### Role and Responsibilities of the Cloud Service Provider {/* #role-and-responsibilities-of-the-cloud-service-provider */}

<Picture name="contract" />

The CSP's role is to deliver the service it sells, on the terms set out in its contract and service level agreement (SLA). Whatever the model, its responsibilities usually include:

- **Operating and securing the layers it controls:** always the facilities, hardware, network, and virtualization layer, plus the operating system under PaaS and the application under SaaS.
- **Keeping the service available** as the SLA promises, with its own redundancy, backups, and disaster recovery, and patching and changing its components through a controlled change process.
- **Notifying customers promptly** of security incidents and outages that affect them.
- **Handling data lawfully:** storing and processing customer data only where and how the contract and the law allow, and returning or deleting it when the contract ends.
- **Giving customers assurance** over its controls, usually through SOC reports and other certifications.

The customer's job is to confirm that the contract assigns these duties clearly and to monitor that the provider meets them.

<MultipleChoice id="MCQ-ISC-00017">

Bear Co. subscribes to a SaaS accounting application under a contract and service level agreement that follow common practice. Bear's controller is listing who is responsible for each control duty under the shared responsibility model. Which of the following duties belongs to the cloud service provider rather than to Bear?

- Deciding which Bear employees get administrator rights
  > Identity and access management stays with the customer even under SaaS. Bear decides who needs administrator rights and sets them up.
- Classifying Bear's data by its sensitivity
  > Data classification and protection always remain the customer's job, whatever the service model.
- [o] Notifying Bear promptly of a security incident affecting its data
  > The provider runs the application and the layers beneath it, so it is the one that detects incidents there and must tell the customers affected.
- Performing the complementary user entity controls in the provider's SOC report
  > Complementary user entity controls are, by definition, the controls the provider assumes its customers will perform.

Under SaaS the provider operates almost the whole stack: facilities, hardware, network, virtualization, operating system, and application. Its responsibilities include securing those layers, keeping the service available as the SLA promises, notifying customers promptly of incidents and outages, handling data lawfully and returning or deleting it when the contract ends, and providing assurance through SOC reports. The customer keeps its data classification, its users' access, its configuration, and the user entity controls the SOC report assumes.

</MultipleChoice>

## COSO Guidance on Cloud Computing Governance {/* #coso-guidance-on-cloud-computing-governance */}

<Picture name="law-scale" />

The blueprint asks how the COSO frameworks address cloud computing governance, and the References limit that question to COSO's publication *Enterprise Risk Management for Cloud Computing* (2021). The guidance applies COSO's 2017 enterprise risk management (ERM) framework, *Enterprise Risk Management: Integrating with Strategy and Performance*, to the decision to use cloud services and to the ongoing oversight of those services, working through the framework's five components and 20 principles one by one. It also offers a roadmap for adopting cloud computing and describes the roles and responsibilities involved. Its central message is that outsourcing the technology does not outsource accountability: the board and management remain responsible for governing the entity's use of the cloud, even though the provider operates it.

In practice, cloud governance asks a handful of questions:

- **Strategy and risk appetite.** Does the cloud strategy support the organization's objectives, and do the risks it brings fit within the board's risk appetite?
- **Provider and concentration risk.** What happens if the provider suffers an outage, raises prices, or fails? How hard would it be to move to another provider (vendor lock-in)?
- **Data location and compliance.** Where is the data stored and processed, and does that location satisfy laws such as HIPAA and the GDPR?
- **Contract terms.** Do the agreements cover service levels, incident notification, the right to audit or receive SOC reports, and an exit plan?
- **Unauthorized use.** Can business units sign up for cloud services without IT, legal, or finance knowing (sometimes called "shadow IT")?
- **Ongoing monitoring.** Does management review SOC reports and service-level performance, and reassess cloud risks as the business and the provider change?

<Picture name="board" />

COSO's guidance organizes questions like these by the five components of the ERM framework: governance and culture (board oversight of cloud use), strategy and objective-setting (aligning cloud adoption with strategy and appetite), performance (identifying, assessing, and responding to cloud risks), review and revision (monitoring changes), and information, communication, and reporting (keeping decision makers informed). The [Mitigation](../security/mitigation.md) chapter applies the same framework to cyber risk.

```drawing
# COSO ERM applies five components across cloud governance
text: Five linked stages showing how COSO Enterprise Risk Management for Cloud Computing governs cloud adoption and oversight: Governance and culture (board oversight and accountability), Strategy and objective-setting (aligning cloud use with risk appetite), Performance (assessing provider, lock-in, compliance, and shadow IT risks), Review and revision (monitoring SLAs and SOC reports as risks change), and Information, communication, and reporting (keeping leadership informed). Outsourcing technology does not outsource accountability.
svg h=430
<g><icon name="landmark" x="160" y="16" size="72" class="green" /><text x="160" y="196" text-anchor="middle" class="sm" font-weight="500">Governance</text><text x="160" y="236" text-anchor="middle" class="sm" font-weight="500">and culture</text><text x="160" y="280" text-anchor="middle" class="ax sm">Board oversight</text></g>
<g><icon name="compass" x="500" y="16" size="72" /><text x="500" y="196" text-anchor="middle" class="sm" font-weight="500">Strategy and</text><text x="500" y="236" text-anchor="middle" class="sm" font-weight="500">objectives</text><text x="500" y="280" text-anchor="middle" class="ax sm">Fit risk appetite</text></g>
<g><icon name="shield-alert" x="840" y="16" size="72" /><text x="840" y="196" text-anchor="middle" class="sm" font-weight="500">Performance</text><text x="840" y="236" text-anchor="middle" class="ax sm">Assess and respond</text><text x="840" y="276" text-anchor="middle" class="ax sm">to cloud risks</text></g>
<g><icon name="refresh-cw" x="1180" y="16" size="72" /><text x="1180" y="196" text-anchor="middle" class="sm" font-weight="500">Review and</text><text x="1180" y="236" text-anchor="middle" class="sm" font-weight="500">revision</text><text x="1180" y="280" text-anchor="middle" class="ax sm">Monitor SLAs &amp; SOC</text></g>
<g><icon name="file-chart-column" x="1520" y="16" size="72" /><text x="1520" y="196" text-anchor="middle" class="sm" font-weight="500">Information &amp;</text><text x="1520" y="236" text-anchor="middle" class="sm" font-weight="500">reporting</text><text x="1520" y="280" text-anchor="middle" class="ax sm">Inform decisions</text></g>
<trail y="136" stops="160, 500, 840, 1180, 1520" />
<arrow x="20" y="346" width="1640" class="green" text="Outsourcing technology does not outsource accountability" />
[phone]
list numbers
- Governance and culture ;; Board oversight of cloud use
- Strategy and objective-setting ;; Align cloud adoption with strategy and appetite
- Performance ;; Identify, assess, and respond to cloud risks
- Review and revision ;; Monitor SOC reports, SLAs, and changes
- Information, communication, and reporting ;; Keep decision makers informed
note Central message ;; Outsourcing technology does not outsource accountability
```

<MultipleChoice id="MCQ-ISC-00018">

Polar Inc. is moving its financial reporting systems to a public cloud provider that will run the hardware, operating systems, and database software. Polar's board asks how COSO's *Enterprise Risk Management for Cloud Computing* treats the decision. Which of the following statements is consistent with that guidance?

- Accountability for risks in the layers the provider runs passes to the provider
  > This is the misconception the guidance corrects. Outsourcing the technology does not outsource accountability, so Polar remains responsible for the risks of its cloud use.
- The guidance applies the 17 principles of COSO's internal control framework
  > The guidance applies COSO's enterprise risk management framework, with its five components and 20 principles, not the 17 principles of the internal control framework.
- [o] Polar's board and management stay accountable for governing its cloud use
  > COSO's central message is that the board and management remain responsible for governing the entity's use of the cloud, even though the provider operates it.
- A SOC 2® report from the provider ends Polar's need to monitor cloud risks
  > A SOC report is one source of information for monitoring, not a substitute for it. Management still reviews the reports and service levels and reassesses cloud risks as the business and the provider change.

COSO's *Enterprise Risk Management for Cloud Computing* applies the ERM framework, *Enterprise Risk Management: Integrating with Strategy and Performance*, to the decision to use cloud services and to their ongoing oversight. Its central message is that an entity can outsource the technology but not the accountability. Polar's board and management must still decide whether cloud use fits the strategy and risk appetite, oversee provider and concentration risk, data location, and contract terms, and keep monitoring the provider through its SOC reports and service levels.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00019">

Bear Co.'s order system uses its cloud provider's proprietary database and messaging services, and Bear's IT director estimates that rewriting it for another provider would take 18 months. The provider, which has U.S. data centers and a SOC 2® report with no exceptions, has announced a 40% price increase. Which cloud governance question does this most directly raise?

- Data location and compliance with laws such as the GDPR
  > Data location matters when a law restricts where data may be stored or processed. Nothing in the facts suggests the U.S. data centers break any such rule.
- [o] Provider and concentration risk, including the cost of leaving
  > Dependence on one provider's proprietary services, a price increase Bear cannot easily escape, and an 18-month exit are the vendor lock-in that provider and concentration risk covers.
- Unauthorized use of cloud services by business units
  > Shadow IT arises when business units sign up for cloud services without IT, legal, or finance knowing. Bear's order system is a known, approved use of the cloud.
- Ongoing monitoring of the provider's SOC reports and service levels
  > Monitoring asks whether management reviews the provider's controls and performance. The clean SOC 2® report shows the provider's controls are not the problem here.

Cloud governance asks whether the organization can live with its dependence on a provider: what happens if the provider has an outage, raises prices, or fails, and how hard it would be to move elsewhere. Building on proprietary services makes leaving slow and costly, so Bear has little choice but to accept the price increase. Under COSO's guidance, the board and management should weigh that lock-in when they set the cloud strategy and respond to it with exit plans and contract terms, rather than discover it at renewal.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| IT architecture | Operating systems, servers, network infrastructure, and end-user devices each host controls and each can be attacked |
| Service models | IaaS supplies infrastructure, PaaS adds the platform, SaaS delivers the whole application |
| Deployment models | Public, private, community, and hybrid; the choice weighs cost against control and compliance |
| Shared responsibility | The CSP secures the cloud; the customer secures its data, access, and configuration; SOC reports give the customer assurance over the provider |
| CSP responsibilities | Run and secure its layers, meet the SLA, notify customers of incidents, respect data location rules, provide assurance, and return data at exit |
| COSO and cloud governance | ERM applies to cloud decisions; the board and management stay accountable for risks the provider operates |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00001 */} **Illini Security** plans to move its financial reporting system to a cloud environment in which the CSP provides the hardware, operating system, and middleware. Illini Security will build and deploy its own application on that platform. Which cloud service model is this?

2. {/* #PRB-ISC-00002 */} **Polar Inc.** uses a SaaS accounting application. A new employee asks for administrative access to it. Under the shared responsibility model, who decides whether to grant that access: Polar Inc. or the cloud service provider?

3. {/* #PRB-ISC-00003 */} **Bear Co.** wants assurance over the design and operating effectiveness of its cloud provider's controls related to security, availability, and processing integrity over the past year. What report should Bear Co. request?

:::tip[Answers]

1. **PaaS (Platform as a Service).** The CSP supplies the hardware, operating system, and middleware, and the customer builds its own application on top.

2. **Polar Inc.** Identity and access management stays with the customer even under SaaS. Polar Inc. must decide whether the employee needs administrative rights and set the permissions itself.

3. A **SOC 2® Type 2 report.** It gives an opinion on the design and operating effectiveness of controls relevant to the selected Trust Services categories (here security, availability, and processing integrity) over a period of time.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00020">

Bear Co.'s accountants save workpapers, spreadsheets, and drafts of financial reports as documents in shared folders on a central computer, which controls who may open each folder. Bear's general ledger application keeps its balances on a different computer. What type of server holds the shared folders?

- An application server
  > An application server runs business applications such as ERP software. The shared folders hold documents, not a running application.
- A database server
  > A database server stores and manages the data applications use, such as the general ledger balances on Bear's other computer.
- A web server
  > A web server delivers web pages and web applications to users, such as a customer ordering portal.
- [o] A file server
  > A file server provides central storage for documents, such as workpapers and financial reports, with access controlled folder by folder.

Each type of server has one main job: application servers run business applications, database servers store and manage the data those applications use, web servers deliver web pages and web applications, file servers store documents centrally, and mail servers handle email. Shared folders of workpapers and report drafts are central document storage, so they sit on a file server. The general ledger's balances, held in a database for the application, are on a database server.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00021">

Polar Inc. uses a SaaS accounting application. Its accountants reach the application through a browser on company laptops and, when traveling, on their own phones. Under the shared responsibility model, who is responsible for securing the laptops and phones used to reach the application?

- [o] Polar, because the devices are outside the provider's layers
  > Under SaaS the provider runs everything from its data centers up to the application. The devices Polar's people use to reach it are Polar's to secure, with controls such as encryption, screen locks, and mobile device management.
- The provider, because under SaaS it is responsible for the whole stack
  > The provider runs the application and everything beneath it in its own environment, not the customer's devices. Security in the cloud, including users' access, stays with Polar.
- The provider for the laptops and Polar for the employees' own phones
  > Who owns a device does not move it into the provider's layers. Polar decides whether personal phones may be used and how they must be secured.
- Each accountant personally, because each device is used by one person
  > Employees follow Polar's policies, but the duty to secure the devices that reach Polar's data rests with Polar, not with individual employees or the provider.

End-user devices are a frequent entry point for attacks and exit point for data, and moving an application to SaaS does not change that. The provider secures the cloud: its facilities, hardware, virtualization, operating systems, and application. Polar secures what it does in the cloud, including its users' access and the laptops and phones they use to reach the application. Polar's controls would include device encryption, screen locking, and mobile device management, including for personal phones it allows.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00022">

Kodiak Corp.'s cloud provider runs thousands of customers' virtual servers on the same physical machines and moves capacity among them as demand changes. Kodiak's staff set up servers through a portal and do not know which machine runs them. Which NIST essential characteristic does the sharing of machines illustrate?

- On-demand self-service
  > On-demand self-service describes Kodiak's staff setting up servers through the portal without the provider's help, a fact the question does not ask about.
- Measured service
  > Measured service means use is metered so it can be monitored, reported, and billed. Sharing machines among customers is a different characteristic.
- [o] Resource pooling
  > Resource pooling means the provider serves many customers from a shared pool of resources, assigning and reassigning them as demand changes.
- Rapid elasticity
  > Rapid elasticity is capacity scaling out and back in quickly to match a customer's demand. The facts describe one pool shared among many customers.

NIST's five essential characteristics are on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. A provider that serves thousands of customers from the same machines, reassigning capacity as demand shifts and without customers knowing which machine they are on, is pooling its resources. Setting up servers through the portal is on-demand self-service, which the question does not ask about.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00023">

Grizzly Inc. has run its payroll application on virtual servers rented from a cloud provider under infrastructure as a service, installing and maintaining the operating system and the application itself. It now plans to switch to a SaaS payroll product from another provider. Which of the following responsibilities will move from Grizzly to the provider?

- Physical security of the data centers that house the servers
  > The provider already secures its data centers under IaaS. That duty does not move, because it was never Grizzly's in the cloud.
- [o] Patching and securing the operating system and the application
  > Under IaaS the customer runs everything above the virtualization layer. Under SaaS the provider runs the operating system and the application as well, so their patching and security move to it.
- Deciding which employees may sign in to the payroll application
  > Identity and access management stays with the customer under every service model, including SaaS.
- Classifying and protecting the payroll data the application holds
  > Data classification and protection always remain the customer's job, whatever the model.

The service models differ in how far up the stack the provider's responsibility reaches. Under IaaS the provider secures the facilities, hardware, and virtualization layer, and the customer runs the operating system, middleware, application, data, and access. Under SaaS the provider also runs the operating system, middleware, and application. Moving from IaaS to SaaS therefore hands Grizzly's operating system patching and application security to the provider, while the data and the decisions about who gets access stay with Grizzly.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00024">

A hosting company runs a cloud environment for Bear Co. in the hosting company's data center. Its servers and storage are dedicated to Bear, and all of Bear's systems run in it. Which of the following deployment models is Bear using?

- [o] Private cloud
  > A private cloud is dedicated to one organization, whether it sits on the organization's premises or is hosted by a third party.
- Public cloud
  > A public cloud is shared by many unrelated customers. This environment serves Bear alone, even though a third party runs it.
- Community cloud
  > A community cloud is shared by several organizations with common requirements. Only Bear uses this one.
- Hybrid cloud
  > A hybrid cloud combines public and private clouds. All of Bear's systems run in one dedicated environment.

The deployment model turns on who shares the environment, not on who owns the building or runs the hardware. A private cloud is dedicated to one organization, on its own premises or hosted by a third party. Bear's environment is used by no one else, so it is a private cloud even though the hosting company runs it, and with no public cloud in the mix, Bear's arrangement is not hybrid.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00025">

Polar Inc. is ending its contract with a SaaS accounting provider and moving to another application. Polar's contract with the provider follows common practice. What should the provider do with Polar's data when the contract ends?

- Keep it in its backups indefinitely, in case Polar needs it later
  > Keeping customer data after the contract ends is not handling it as the contract and the law allow, and it leaves Polar's data exposed with a provider it no longer uses.
- Delete it at once, before Polar has received a copy of it
  > Deleting first would leave Polar without its own records. The data is returned before it is deleted.
- Transfer it on its own initiative to Polar's new provider
  > The provider acts on Polar's instructions and the contract. Sending Polar's data to another party on its own initiative is not handling it as the contract allows.
- [o] Return it to Polar, then delete it as the contract specifies
  > Handling data lawfully includes returning customer data and then deleting it when the contract ends, on the terms the contract sets.

A cloud provider's responsibilities include handling customer data only where and how the contract and the law allow, and returning or deleting it when the contract ends. Polar's cloud governance should have made sure of this before it signed: COSO's guidance on cloud computing lists contract terms, including an exit plan, among the questions management asks. With those terms in place, Polar receives its data in a usable form and the provider then deletes its copies.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00026">

Panda Industries' risk team estimates the likelihood and cost of an outage at its cloud provider, finds that the risk exceeds Panda's risk appetite, and responds by running the order system in a second region. Under which ERM component does COSO's *Enterprise Risk Management for Cloud Computing* place this work?

- Governance and culture
  > This component covers board oversight of cloud use and the culture behind it, not the assessment of and response to a particular risk.
- Strategy and objective-setting
  > This component aligns cloud adoption with the strategy and sets the risk appetite. Panda used its appetite, but assessing the risk and responding to it belong to performance.
- [o] Performance
  > Performance covers identifying, assessing, and responding to cloud risks, which is what Panda's risk team did.
- Review and revision
  > This component covers monitoring how risks and performance change over time and revising the approach, not the initial assessment and response.

COSO's cloud guidance applies the five ERM components: governance and culture (board oversight of cloud use), strategy and objective-setting (aligning cloud adoption with strategy and appetite), performance (identifying, assessing, and responding to cloud risks), review and revision (monitoring changes), and information, communication, and reporting. Estimating an outage's likelihood and cost, comparing the result with the appetite, and adding a second region as a response are all performance.

</MultipleChoice>
