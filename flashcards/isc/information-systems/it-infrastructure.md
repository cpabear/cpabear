---
chapter: isc-it-infrastructure
---

## operating-system-controls
title: Controls in the operating system
section: operating-systems

Operating system: three control functions

???

1. It **authenticates users**.
2. It **enforces** file permissions and security settings.
3. It **produces the logs** that show who did what.

An unpatched operating system, or one left on default settings, can expose every application running on it.

## hypervisor-risk
title: Hypervisor risk
section: servers

Hypervisor, and why it concentrates risk

???

A **hypervisor** is the software layer that lets many virtual machines run on one physical host.

A failure or compromise of the host or the hypervisor reaches **every virtual machine on it**, so both need tight access control and patching. Each virtual machine's own operating system must be patched too.

## vm-vs-container
title: Virtual machine vs. container
section: containers

Virtual machine vs. container

???

- **Virtual machine:** runs its **own operating system** under a hypervisor.
- **Container:** packages an application with the libraries and settings it needs, and **shares the host's operating system**.

## container-isolation
title: Isolation of containers
section: containers

Better isolated: virtual machine or container?

???

The **virtual machine**. Containers on a host share its kernel, so a flaw in the kernel can expose the host and every other container on it.

## patching-containers
title: Patching containers
section: containers

Vulnerable library in running containers: usual fix

???

**Replace the containers; do not patch them in place.** Rebuild the image with the fixed library, scan it, and start new containers from it.

That is why container controls focus on the images: use a trusted source, scan for known vulnerabilities, and rebuild when components are patched.

## network-devices
title: Network devices
section: network-infrastructure

Router, switch, firewall, load balancer

???

- **Router:** directs traffic **between** networks.
- **Switch:** connects devices **within** the same network.
- **Firewall:** allows or blocks traffic by predefined rules. It is a preventive control.
- **Load balancer:** spreads traffic across several servers so that none is overwhelmed.

## middleware
title: Middleware
section: middleware-and-the-technology-stack

Middleware

???

Software between the operating system and the business application that provides **common services applications rely on**.

The most important kind is the **database management system (DBMS)**, which stores the application's data, enforces rules on it, and controls access to it.

## dbms-administrator-bypass
title: Database administrator access
section: middleware-and-the-technology-stack

Database administrator edits ledger data directly: risk

???

The administrator can **bypass the application's input controls** entirely. Restrict access to the DBMS and log its activity.

When reviewing who can change the ledger, list administrator rights at every layer: the application, the DBMS, and the operating system.

## nist-cloud-characteristics
title: Essential characteristics of cloud computing
section: cloud-computing

NIST: five characteristics of cloud computing

???

1. On-demand self-service.
2. Broad network access.
3. Resource pooling.
4. Rapid elasticity.
5. Measured service (pay for what you use).

## matching-cloud-characteristics
title: Matching NIST cloud characteristics
section: cloud-computing

NIST cloud characteristic?

- Capacity grows and shrinks
- Shared hardware
- Billing by use

???

- Grows and shrinks with demand: **rapid elasticity**.
- Shared among many customers: **resource pooling**.
- Billed by use: **measured service**.

## cloud-service-models
title: IaaS, PaaS, and SaaS
section: cloud-service-models

IaaS, PaaS, SaaS: what the provider supplies

???

- **IaaS:** virtualized servers, storage, and networking.
- **PaaS:** all of that, plus operating systems, middleware, and development tools.
- **SaaS:** a complete application.

To spot the model in a scenario, ask who manages what.

## choosing-a-service-model
title: Choosing a cloud service model
section: choosing-a-service-model

Cloud service model?

1. Run an old database version
2. Write apps without managing servers
3. Use packaged payroll

???

1. **IaaS**, which leaves the customer in control of the operating system and middleware.
2. **PaaS**
3. **SaaS**

## cloud-deployment-models
title: Cloud deployment models
section: cloud-deployment-models

Public vs. private vs. community vs. hybrid cloud

???

- **Public:** many unrelated customers.
- **Private:** one organization, on its own premises or hosted by a third party.
- **Community:** organizations with common requirements, such as government agencies.
- **Hybrid:** a combination of public and private clouds, with data and applications moving between them.

## hybrid-vs-multi-cloud
title: Hybrid cloud vs. multi-cloud
section: multi-cloud

Two public clouds, no private: hybrid, multi-cloud, or both?

???

**Multi-cloud only.**

- Hybrid is a mix of **deployment models** (public and private).
- Multi-cloud is a mix of **providers**.

An organization can be one, the other, or both.

## vendor-lock-in
title: Multi-cloud and vendor lock-in
section: multi-cloud

Multi-cloud: when is there still vendor lock-in?

???

When its application is **built on that provider's proprietary services**. The benefit is real only if workloads are spread out or can actually move.

Each added provider also brings its own responsibility split, security settings, contract, and SOC reports to oversee.

## security-of-vs-in-the-cloud
title: Security of the cloud vs. in the cloud
section: the-shared-responsibility-model

Security **of** vs. **in** the cloud

???

- **Of the cloud: the provider.** Facilities, hardware, and the virtualization layer.
- **In the cloud: the customer.** Its data, its users' access, and how it configures the services it uses.

## responsibility-shifts-by-model
title: Who patches and secures each layer
section: the-shared-responsibility-model

Cloud model where provider takes over OS patching vs. app security

???

- **Operating system patching:** at **PaaS**. Under IaaS it is still the customer's.
- **Application security:** at **SaaS**. Under PaaS it is still the customer's.

## always-the-customers
title: Responsibilities under every model
section: the-shared-responsibility-model

SaaS: two responsibilities the customer keeps

???

1. **Data classification and protection.**
2. **Identity and access management.**

So a request for administrator access to a SaaS accounting application is the customer's to approve or deny, not the provider's.

## carved-out-cloud-host
title: Carve-out of a cloud host
section: reading-a-providers-soc-report

SOC report carves out the IaaS host: what more is needed?

???

**Assurance over the IaaS provider's controls**, usually from the IaaS provider's own SOC report.

Under the carve-out method, a subservice organization's controls are left out of the report. Under the inclusive method, they are described and tested in it.

## bridge-letter
title: Bridge letter
section: reading-a-providers-soc-report

Bridge letter vs. Type 2 report

???

A statement by the **provider's management** on whether the system or its controls changed materially between the end of the report period and a later date.

It is weaker because **the service auditor does not examine it**, so the customer may add its own procedures for the gap.

## cloud-provider-duties
title: Duties of a cloud provider
section: role-and-responsibilities-of-the-cloud-service-provider

Five usual duties of a cloud provider

???

1. **Operate and secure** the layers it controls.
2. **Keep the service available** as the SLA promises.
3. **Notify customers promptly** of incidents and outages that affect them.
4. **Handle data lawfully**, and return or delete it when the contract ends.
5. **Give assurance** over its controls, usually through SOC reports.

## building-on-a-provider-platform
title: Own application on a provider's platform
section: cloud-service-models

Illini's app on a provider's OS and middleware: which cloud model?

???

**PaaS (Platform as a Service).** Under IaaS, Illini would manage the operating system and middleware too. Under SaaS, the provider would supply the application.

## saas-administrator-rights
title: Administrator rights in a SaaS application
section: the-shared-responsibility-model

SaaS admin rights: does Polar or the provider decide?

???

**Polar.** Identity and access management stays with the customer even under SaaS. Polar must decide whether the employee needs the rights, and set the permissions itself.

## report-on-a-cloud-provider
title: Assurance over a cloud provider
section: reading-a-providers-soc-report

Which report: cloud provider's controls worked all year?

???

A **SOC 2® Type 2 report**. It gives an opinion on the design and operating effectiveness of controls, for the Trust Services categories selected, **over a period of time**.

## coso-cloud-accountability
title: Accountability for cloud use
section: coso-guidance-on-cloud-computing-governance

COSO: who is accountable for an entity's cloud use?

???

**The entity's board and management.** Outsourcing the technology does not outsource accountability.

The guidance applies COSO's enterprise risk management framework, with its five components and 20 principles, to the decision to use cloud services and to ongoing oversight.

## shadow-it
title: Shadow IT
section: coso-guidance-on-cloud-computing-governance

Shadow IT

???

**Unauthorized use of cloud services**: business units sign up for them without IT, legal, or finance knowing.
