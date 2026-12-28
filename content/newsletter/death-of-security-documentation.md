---
title: "The Death of Security Documentation (And What Should Replace It)"
date: 2026-02-02T15:49:12+02:00
draft: false
description: "Last month, I found myself in a familiar nightmare: explaining to an auditor why our Access Control Policy said one thing while our User Onboarding…"
language: "en"
thumbnail: "/images/newsletter/death-of-security-documentation/cover.jpg"
linkedinUrl: "https://www.linkedin.com/pulse/death-security-documentation-what-should-replace-juris-puce-0slyf"
---

Last month, I found myself in a familiar nightmare: explaining to an auditor why our Access Control Policy said one thing while our User Onboarding Procedure said something slightly different. Both documents were "current." Both had been reviewed. Both were technically correct when written. And both were now quietly contradicting each other because someone updated one but forgot the other existed.

The auditor gave me *that look* - the one that says "surely you have your house in order?"

> I didn't. And here's the uncomfortable truth: neither do you.

## The Documentation Death Spiral

After twenty years in cybersecurity, I've watched organizations accumulate security documentation like my farm accumulates mud. It just keeps piling up, getting deeper, and eventually, nobody wants to look at it too closely.

Here's how it typically happens:

**Year 1:** "We need an Information Security Policy!" *Creates beautiful 15-page document. Everyone's excited.*

**Year 2:** "We need to add cloud security!" *Updates policy. Also creates Cloud Security Procedure. Cross-references mostly work.*

**Year 3:** "GDPR requires data protection documentation!" *Creates Data Protection Policy. Some overlap with InfoSec Policy, but we'll sort it later.*

**Year 5:** "Why does our Access Control Policy contradict our Third-Party Management Procedure?" *Nobody knows. Both were reviewed last quarter. Both are "current."*

**Year 7:** "Can someone tell me our actual password requirements?" *Found in 4 different documents. Three say 12 characters. One says 10. All approved.*

Sound familiar?

The problem isn't that people are lazy or incompetent. The problem is that **documents are the wrong tool for the job**.

## Why Documents Fail at Scale

Documents are essentially snapshots frozen in time. They're great for telling a story or explaining a concept. They're terrible for maintaining a living, breathing set of requirements that need to:

- Stay consistent across hundreds of related statements
- Update atomically when regulations change
- Show who's responsible for what
- Prove what you actually do versus what you say you do
- Scale without becoming an unreadable mess

Think about it: when NIS2 introduces a new requirement, how many documents do you need to update? Your incident response procedure? Your vendor management policy? Your risk assessment methodology? Your business continuity plan?

And who's checking that all these updates stay consistent with each other?

Right. Nobody. Or rather, some poor soul in the security office is *supposed* to, but they're drowning in other work and honestly, who can blame them?

## A Heretical Proposal: Kill the Documents

What if instead of documents, we managed security requirements as **relationships between things**?

Stay with me here.

Every security program is really just a set of relationships:

- **External requirements** (NIS2, GDPR, ISO 27001, customer contracts) demand certain things
- **Internal requirements** (what we've committed to do and how) implement those demands
- **Controls** (actual things we do) fulfill those requirements
- **Assets** (what we're protecting) are affected by those controls
- **Roles** (people in our organization) implement and follow those requirements

Here's what this looks like visually:

![Mermaid diagram :)](/images/newsletter/death-of-security-documentation/image-1.png)
*Mermaid diagram :)*

Instead of having this scattered across:

- An Access Control Policy (12 pages)
- A Third-Party Access Procedure (8 pages)
- A Privileged Access Management Standard (6 pages)
- An NIS2 Compliance Document (45 pages)

You have a single, clear requirement: "MFA for all privileged access" that:

- Links directly to the NIS2 article that requires it
- Shows the specific control that implements it
- Identifies which assets it protects
- States who's accountable and who implements it
- Points to evidence that proves it's actually happening

## The Benefits (Or: Why This Isn't Crazy)

**1. Actual Compliance Visibility**

Want to know your NIS2 compliance status? Don't generate a 60-page report nobody reads. Ask: "Show me all NIS2 requirements and whether we have controls implementing them."

![](/images/newsletter/death-of-security-documentation/image-2.png)

Instant transparency. No hunting through documents. No wondering if that procedure you updated six months ago actually addresses the requirement.

**2. Surgical Updates**

When a requirement changes, you update ONE thing. The relationship model automatically shows:

- Which controls are affected
- Which roles need to know
- Which assets might be impacted
- Which other requirements might need review

No more "update the policy, update the procedure, update the training materials, update the FAQ, hope you didn't miss anything."

**3. Backwards Engineering Your Security**

Ever looked at a control and wondered "why the hell do we do this?"

With relationship models, you can trace backwards:

- This control implements these requirements
- These requirements came from these regulations
- These regulations protect these assets
- These assets support these business processes

Suddenly, that seemingly pointless quarterly review makes sense. Or you discover it actually *is* pointless and can kill it.

**4. Role-Based Everything**

Who needs to know about password requirements? Don't distribute a 12-page Access Control Policy to everyone.

Show people their role-specific requirements:

- "As a Developer, you must use MFA"
- "As a System Admin, you must enforce password complexity"
- "As a Manager, you must review team access quarterly"

Clean. Clear. Actionable.

**5. AI Actually Works**

Here's where it gets interesting. AI models are quite good at:

- Finding duplicate requirements across your policy set
- Spotting contradictions between related requirements
- Suggesting missing relationships
- Identifying gaps in your control coverage

But only if you give them structured data instead of Word documents.

## The Auditor Problem

I know what you're thinking: "But Juris, auditors need documents! ISO 27001 requires policies! We can't just show them a graph database!"

Fair point. But here's the thing: auditors don't actually need documents. They need **evidence that you do what you say you do**.

The document is just one way to present that evidence. And frankly, it's often a poor way.

What if instead you could:

1. Show the auditor a clean, organized view of all requirements
2. Demonstrate the controls that implement each requirement
3. Provide actual evidence (logs, records, screenshots) that controls work
4. Generate a "traditional" policy document on-demand when needed for compliance theater

Think of it like this: your actual security program is the relationship model. The documents are just *views* of that model, generated when someone insists on seeing information in document format.

Need to show a customer your Data Protection Policy? Generate it from your data protection requirements.

Need an Access Control Policy for the auditor? Generate it from your access control requirements.

Same underlying truth. Different presentations. Always consistent because there's only one source of truth.

## Where to Start (Without Buying Anything)

If this resonates and you want to experiment:

1. **Pick one policy** - something manageable like your Access Control Policy
2. **Break it into atomic requirements** - individual "we must/we will" statements
3. **Map the relationships**: Which external requirement drives this? Which control implements it? Which assets does it protect? Which role is accountable?
4. **Look for contradictions** - you'll find them, I promise. Especially if you play around with AI tools and instruct them to specifically look at one item at a time.
5. **Try updating something** - see how much easier it is to change one requirement versus updating five documents

Even in a spreadsheet or a simple mind map, you'll start seeing the benefits. But feel free to also play around and create something more sophisticated.

## The Reality Check

- Is this easy to implement? **No.**
- Does it require changing how people think about security documentation? **Absolutely.**
- Will compliance teams resist? **Probably**.
- Will auditors initially look confused? **Definitely**.

But here's what I've learned from years of fighting with document management systems, ECM platforms, GRC tools, and wikis: **the current approach doesn't work**.

We're maintaining elaborate fiction that our 47-page policy set is "current" and "consistent" when we all know it's neither. We're asking people to read documents nobody reads to understand requirements nobody can find to implement controls that may or may not still be relevant.

There has to be a better way.

And I think relationship-based requirements management might be it.

## Your Turn

This is genuinely experimental territory. I'm not claiming to have all the answers. But I'm convinced the question is worth asking:

**What if we stopped pretending documents work and built security programs on relationships instead?**

If you've tried something like this, I'd love to hear about it. If you think I'm completely wrong, I'd love to hear that too. And if you're stuck in the same documentation death spiral, at least now you know you're not alone.

*Disclaimer: I work for* [PEAK DEFENCE](https://ee.linkedin.com/company/peakdefence) *, where we're building WINGMAN - an AI-powered Security Office assistant that attempts to implement some of these ideas by maintaining relationships between security entities (requirements, controls, assets, risks, and so on). This article reflects my personal views on where security documentation needs to evolve, not a product pitch. Though I'll admit, spending years fighting these problems is exactly why we're building what we're building.*
