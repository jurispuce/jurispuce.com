---
title: "The Christmas Ransomware Gift That Kept On Giving (And Why Your AI Security Assistant Shouldn't Make Decisions)"
date: 2026-01-12T10:00:21+02:00
draft: false
description: "What we learned in 2025 about AI confidence versus AI competence in security, and why 2026 will be messier."
language: "en"
thumbnail: "/images/newsletter/christmas-ransomware-gift/cover.jpg"
linkedinUrl: "https://www.linkedin.com/pulse/christmas-ransomware-gift-kept-giving-why-your-ai-security-juris-puce-vwkgf"
---

## Or: What We Learned in 2025 About AI Confidence vs. AI Competence

It's December 27th. Most of your security team is digesting leftover turkey and pretending to work. And then it happens: ransomware. Not the fresh, exciting kind that hit on Christmas Eve - no, the *archaeological* kind that's been lurking in your infrastructure since July, waiting for precisely the moment when nobody wants to deal with it.

This happened to one of our customers this holiday season. And before you ask: no, we don't know if the attackers deliberately waited for Christmas or if they're just as disorganized as the rest of us. What we *do* know is that this incident perfectly encapsulates everything 2025 taught us about cybersecurity, AI, and the dangerous illusion that intelligence equals decision-making capability.

## The Year Security Discovered AI Has the Confidence of a Mediocre Consultant

2025 was the year everyone fell in love with AI assistants. GitHub Copilot writes your code. ChatGPT drafts your emails. Cursor and Windsurf basically *are* your development team now. The promise? AI handles the boring stuff, you handle the strategic thinking.

> Brilliant concept. Except security isn't coding.

When Cursor suggests linking the wrong function, your compiler catches it in 0.3 seconds. When an AI security assistant confidently suggests linking your "Customer Database" asset to "Fire Suppression System" control because both contain the word "water" in their descriptions somewhere (yes, this happened), you might not notice until the audit. Or worse, until the ransomware that's been camping in your infrastructure since summer decides to unwrap itself as a Christmas present.

Apple's already quite old paper ["The Illusion of Thinking"](https://ml-site.cdn-apple.com/papers/the-illusion-of-thinking.pdf) nails this beautifully. AI models can appear remarkably intelligent while being fundamentally incapable of actual reasoning. They're the cybersecurity equivalent of that colleague who speaks with absolute authority about topics they googled 30 seconds ago.

## The Prompt Engineering Nightmare Nobody Talks About

Here's what building an AI security assistant actually looks like in 2025: you spend hours crafting the perfect prompt to keep the AI focused, contextual, and reasonable. You test it. It works beautifully. You deploy it. Three days later, someone asks a slightly different question and the AI confidently suggests implementing blockchain for your password policy.

The complexity of forcing AI to give responses you actually want—and *only* those responses—has improved dramatically over the year. We went from "it works 60% of the time" to "it works 85% of the time." Which sounds great until you realize that 15% failure rate in security means regularly suggesting nonsense that could end up in compliance documentation or risk assessments.

The challenge isn't making AI smart. It's making AI stay in its lane. Making it understand that:

- Just because two things are both "assets" doesn't mean they should be linked
- Not every vulnerability requires the same response
- Context matters more than keyword matching
- "I don't know" is a valid answer

Getting this right requires constant refinement of prompts, guardrails, and validation logic. It's like training a very enthusiastic intern who's read every security framework but has zero real-world judgment.

## The Elephant in the Room: Everyone's Already Using AI Unsafely

Let's talk about the gap between security policy and security reality.

![Thanks "Gemini"](/images/newsletter/christmas-ransomware-gift/image-1.jpg)
*Thanks "Gemini"*

**What we tell people:** "Never upload confidential data to public AI services. Never share customer information with ChatGPT. Always use approved, air-gapped, enterprise AI solutions with proper data governance."

**What actually happened in 2025:**

- Doctors upload X-rays to ChatGPT asking for diagnostic help
- Security professionals paste customer firewall configurations into Claude for analysis
- Developers share proprietary code with GitHub Copilot
- HR teams use ChatGPT to draft termination letters with employee names
- Finance people ask AI to analyze spreadsheets full of confidential data

We can clutch our pearls about "bad practices" all we want. The reality is that asking AI has become as natural as Googling. Young professionals don't even question it—of course you'd ask ChatGPT to help with that report. Of course you'd upload that document for summarization. It's just... how work gets done now.

And here's the uncomfortable truth: *people trust these AI companies*. They trust OpenAI, Anthropic, Google. Maybe more than they trust their own IT departments to deliver useful tools quickly. The ship has sailed on "don't use AI for work." People are using it. Extensively. With sensitive data.

The question isn't "how do we stop this" (we can't). The question is "how do we manage this reality reasonably?" Because writing another policy saying "don't use ChatGPT" while everyone continues using ChatGPT isn't security—it's security theater.

## Stupid Suggestions from Very Smart Algorithms

Building WINGMAN has been an exercise in watching AI confidently make terrible decisions. Some greatest hits from our development logs:

**Exhibit A: The Phantom Solution** AI suggestion: "To address this vulnerability, implement the Quantum-Resistant-Blockchain-Firewall-3000" Reality: This product does not exist. The AI hallucinated an entire security solution based on keyword soup.

**Exhibit B: The Creative Linker** AI suggestion: "Link Risk: Data Breach with Control: Annual Fire Drill" Human: "...why?" AI: "Both relate to emergency response procedures" Human: "*hitting the head on the desk"*

**Exhibit C: The Overconfident Assessor** AI: "Based on the vendor's website mentioning 'military-grade encryption,' I assess their security maturity at Level 5 (Optimized)" Human: "They got breached three times last year" AI: "Their website says military-grade"

These aren't edge cases. This is *normal* AI behavior. The models are doing exactly what they're trained to do: find patterns, predict likely continuations, sound confident. They're just not *thinking* in any meaningful sense.

## The Soul-Crushing Reality of Security Maintenance

Here's what nobody tells you about security work: 80% of it is absolutely, mind-numbingly tedious. And it's *critical* tedious work that actually keeps organizations secure.

The worst part? **Nudging.**

Not the exciting "we detected an intrusion, everyone to battlestations!" kind of work. The "hey, can you review these 47 assets again because it's Q4 and we need to check the box for compliance" kind of work. The "please confirm you still own this vendor relationship even though nothing has changed since the last three times we asked" kind of work.

This type of work makes you feel like a particularly annoying automated reminder system. It's necessary. It's important. It's also the professional equivalent of being the person who reminds everyone about TPS reports.

Traditional security work looks like this:

- **5%**: Actual incidents requiring immediate response (exciting!)
- **15%**: Strategic security planning (intellectually stimulating!)
- **80%**: Reviewing, updating, nudging, documenting, collecting evidence, chasing people for information, maintaining relationships between risks-assets-controls-requirements, ensuring nothing falls through the cracks (soul-crushing!)

That 80% is where organizations fail. Not because of sophisticated attacks, but because the boring maintenance work doesn't get done. Controls drift. Documentation becomes outdated. Risks aren't reassessed. Asset inventories become historical fiction.

That Christmas ransomware sitting dormant since July? It survived because somewhere in that 80%, someone didn't complete a review. Not because they were lazy—because they were drowning in tedious-but-critical work that makes you feel invisible to the organization.

## Why We Can't Just Let AI Decide

When we started building WINGMAN, we looked at how Cursor and Windsurf work with code. Their model is: AI does the thing, you review and approve. It's magical for development because:

1. Code either compiles or it doesn't
2. Tests either pass or they fail
3. The feedback loop is immediate
4. The blast radius of errors is contained
5. You can iterate rapidly

Security doesn't work this way.

If WINGMAN incorrectly links a critical customer data asset to a low-priority control, you might not discover this until:

- An audit finds the gap (embarrassing, expensive)
- An incident occurs (catastrophic, career-ending)
- A customer asks about their data protection (trust-destroying)
- A regulator comes knocking (legally problematic)

The feedback loop is measured in months or years, not milliseconds. And the consequences aren't "oops, wrong function signature"—they're "oops, we just told the auditor our payment processing is secured by our door lock policy."

## The Human-in-the-Loop Philosophy (Or: Teaching AI Its Place)

This is why WINGMAN is built as an *assistant*, not a *decision-maker*. The model:

**AI handles the 80%:**

- Collecting information from multiple sources
- Identifying what's changed since the last review
- Finding relevant threats and vulnerabilities
- Suggesting possible connections between entities
- Drafting communications based on templates
- Organizing evidence for audits
- Scheduling reviews based on criticality
- Generating reports on current state

**Humans handle the 20%:**

- Deciding if suggested relationships are correct
- Approving risk level changes
- Making exceptions to policies
- Determining business impact
- Communicating with customers and regulators
- Strategic security decisions
- Final approval of all changes

The AI does the archaeological dig through your security information. It presents findings with context. It makes suggestions with reasoning. But you make the decisions.

**Disclaimer:** I work for Peak Defence developing WINGMAN, an AI-powered Security Office assistant designed to handle approximately 80% of the dreaded maintenance work in security operations—the nudging, tracking, connecting, and documenting that's critical but soul-crushing. We built it this way precisely because we've seen AI confidently make terrible decisions, and we believe human judgment is non-negotiable in security.
