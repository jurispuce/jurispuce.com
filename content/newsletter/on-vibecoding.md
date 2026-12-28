---
title: "On vibecoding - or how I launched and built \"future of software engineering\" ;)"
date: 2026-07-07T09:00:00+03:00
draft: false
description: "First, an apology. It's been a while since the last newsletter."
language: "en"
thumbnail: "/images/newsletter/on-vibecoding/cover.jpg"
linkedinUrl: "https://www.linkedin.com/pulse/vibecoding-how-i-launched-built-future-software-engineering-puce-hefpf"
---

First, an apology. It's been a while since the last newsletter. Part of the silence was legitimate — we've been heads-down launching new features and stabilizing the product. The other part is less defensible from a "thought leadership consistency" standpoint: I launched a padel court. One court. Let's not call it a club — that would be like calling a single spreadsheet a "GRC platform."

And that one court is what this newsletter is actually about.

## The €60 Question

When you run a padel court, you need a booking system. The obvious answer is [Playtomic](https://playtomic.com/) — the industry standard, works fine, and costs €60 or more per month for a single court. For a club with ten courts, that's a rounding error. For one court in Sigulda, it's a meaningful chunk of the economics.

So instead of paying, we built our own. You can see it live at [app.padelsigulda.lv](http://app.padelsigulda.lv). What started as "let's test whether we can vibe-code something that suits our actual needs" turned into a working reservation app, a refreshed webpage, and — as these projects always go — a bit more time invested than originally planned.

The interesting part isn't that we built it. The interesting part is what happened when things went wrong.

## The One-Hour Vendor Swap

We initially deployed Mollie for payments. Apple Pay wouldn't work properly. We debugged, filed support tickets, waited, and eventually concluded: this isn't going to resolve itself on our timeline. So we looked at Revolut's merchant option — better pricing anyway — and switched.

The migration took about an hour.

Let me repeat that, because anyone who has lived through a payment provider migration in a traditional software project just felt a cold shiver: we swapped payment providers in one hour.

We also evaluated [klix.app](http://klix.app) along the way, and their response was telling. They essentially said: we're overloaded on our KYC/AML processes for card payments, please only consider bank payments for now, because card payments require lengthy due diligence on our side. Meanwhile, integrating Apple / Google Pay payments — which are very common in the Baltics — through [Revolut](https://business.revolut.com/signup?promo=B2B-JUN2-26-AR-H2&ext=6e362397-d83f-4774-a4cf-049f42bbfde7&context=B2B_REFERRAL) Merchant option was trivially easy.

No paid promotion here for anyone (except the Revolut link which I just couldn't let it slide not to include referral link), by the way. Just field notes.

## What Vibe Coding Actually Changes (and What It Doesn't)

Let me be clear about the limits first, because the hype needs boundaries. I would not argue you can vibe-code a production, enterprise-scale product. You can't. Not yet or not yet without human oversight or "<put your reasons here...>", and the gap isn't just about code quality — it's about everything around the code.

But here is what has genuinely changed: **if you know exactly what you want, and you have even modest technical capability, you can build tools that fulfill your own needs.** The time from idea to working prototype has collapsed from months to days, sometimes hours.

Notice the critical precondition in that sentence: *if you know exactly what you want and have basic understanding of deployment / architecture and some more things.* This is the part everyone skips.

Our booking app worked not because the AI was brilliant, but because we had complete context. We knew our court, our customers, our payment habits, our booking patterns, our edge cases. The AI translated that context into code. Give the same AI a vague request without organizational context, and you get generic, plausible-looking output that fits nobody. This is the same lesson I keep running into in security work: AI without context produces confident nonsense. AI grounded in real, specific, live context + ideally some expert knowledge produces leverage. The bottleneck was never the tool — it was always the context.

## The Uncomfortable Implication for Software Vendors

Here's the trend I think is now clearly visible, even if it's not accelerating as fast as some predicted: **switching costs are collapsing, and slow providers will feel it first (a subtle nudge towards the** [Citadele banka](https://lv.linkedin.com/company/citadele-banka-lv) with it's [klix.app](http://klix.app) project)**.**

When migrating between vendors took a six-month project, you tolerated bad support, missing features, and "it's on our roadmap." When migration takes an hour, tolerance evaporates. Klix telling prospective customers to wait for due diligence isn't a process problem — it's an existential one. Whoever is not fast enough will have problems, and the transition can happen overnight.

I'm not predicting SaaS providers will collapse en masse. What I'm saying is subtler: the long feature-request cycle — where customers beg vendors for small capabilities and wait quarters for delivery — is becoming redundant (although slowly). People with basic technical capacity will increasingly build the small stuff themselves, for their companies or within them. The vendors who survive will be the ones whose value lies in something you *can't* vibe-code in a weekend: accumulated data, maintained relationships, regulatory depth, network effects.

## Now the Part Nobody Wants to Hear

Because this is nominally a security newsletter, let me ruin the celebration.

The moment our little booking app went live, it stopped being a fun weekend project and became a small but genuine security estate. Without any ceremony, we had created:

An **asset** — actually several: the application, the database, the hosting infrastructure, the domain. **Information assets** — names, emails, phone numbers, booking histories of real people. Which instantly activated a **requirement** — GDPR applies to a one-court padel operation exactly as it applies to a bank, just with less paperwork tolerance. **Third-party vendors** — a payment provider (two, briefly), a hosting platform, whatever libraries the AI pulled in. **Vulnerabilities** — every dependency in that stack will eventually have CVEs, and no scanner is going to email me about them out of courtesy. And **risks** — what happens if the booking data leaks? What happens if the payment integration is misconfigured?

None of these things exist as a list somewhere. They exist as *relationships*: this vendor processes that data, which falls under this requirement, which implies these controls, which protect against those risks. The app took days to build. This graph of obligations will need maintaining for as long as the app exists — and it changed the very hour we swapped Mollie for Revolut, whether or not anyone updated anything anywhere.

This is the honest asterisk on the vibe coding revolution: **AI has collapsed the cost of creating software, but it has not collapsed the cost of maintaining what software creates.** Every vibe-coded internal tool is a new node in your organization's security graph. Ten enthusiastic employees building ten small tools means ten new data flows, thirty new dependencies, and a vendor list nobody updated. The building was the easy 20%. The relationship maintenance — the boring, tedious, feedback-loop-free upkeep — is the 80% that quietly determines whether this trend ends in empowerment or in incident post-mortems.

The organizations that thrive in the vibe coding era won't be the ones that ban it (good luck) or the ones that ignore it. They'll be the ones that treat every new tool as what it actually is: a bundle of new entities and relationships that need to be seen, connected, and maintained — without turning that into a bureaucratic approval theater that pushes people back into shadow IT.

## The Takeaway

If you're about to vibe-code something for yourself or your company — and you should, it's genuinely liberating — do one extra thing before you ship. Spend fifteen minutes writing down what you just created: what data it holds, which vendors it depends on, which rules apply to it, and who will notice when a dependency needs patching.

The code was the easy part. It always was. The relationships are the product. Come and play some padel on our court and stop reading this...

![](/images/newsletter/on-vibecoding/image-1.png)

*Disclaimer: I work at* [PEAK DEFENCE](https://ee.linkedin.com/company/peakdefence) *, where we're building WINGMAN — an AI-born Security Office assistant designed to help security officers with the 80% of security work everyone dreads: the maintenance of exactly those entities and relationships described above. That inevitably colors how I see the world, so calibrate accordingly.*
