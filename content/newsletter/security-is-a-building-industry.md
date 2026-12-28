---
title: "Security Is a Building Industry, Not a Product"
date: 2026-10-30T09:00:00+02:00
draft: false
description: "Security is not one trade. What Black October taught about confidentiality, integrity and availability, and an afternoon exercise for Monday."
language: "en"
thumbnail: "/images/newsletter/security-is-a-building-industry/cover.jpg"
linkedinUrl: "https://www.linkedin.com/pulse/security-building-industry-product-juris-puce-8fcef"
---

## Nobody builds a house with one trade

The last construction project at home was an office, a garage and a party bathroom, in one building (don't ask). It taught me something that twenty years of security work had somehow failed to teach me properly. A building is not one thing. It is a foundation, a frame, a roof, electrics, plumbing, ventilation, fire exits, drainage, and a dozen people who each know their trade and are mildly suspicious of everyone else's. The structural engineer does not care about the lighting. The electrician does not care about the drainage. The fire inspector cares about all of it and arrives at the least convenient moment. And the person to be properly scared of is the one who says he can do all of it. Eight years ago a man like that did the electrics in my house. I still think about him. Not fondly.

And despite the drawings, the calculations, the permits and the software that models every load, something always turns up that nobody predicted. Ground that was not quite what the survey said. A supplier that delivers the wrong profile. Weather. You do not stop building because of it. You design so that surprises are survivable, and you keep a plan for what happens when they are not.

I thought about this a lot yesterday evening, watching the [Binance incident](https://techcrunch.com/2026/10/29/binance-pauses-withdrawals-as-hackers-suspected-of-stealing-billions-in-crypto/) unfold. About USD 6.3 billion moved out of the world's largest crypto exchange in roughly twenty minutes, and the initial explanation was not a zero-day in a smart contract or a novel cryptographic break. It was, according to Binance's own statement, [one engineer's compromised laptop](https://www.axios.com/2026/10/29/binance-cyberattack-crypto-heist). The company with arguably the best-funded security team in the industry lost the largest sum in crypto history through the oldest door there is: a person and their device.

That was the closing act of a month people have started calling Black October. Cybersecurity Awareness Month, no less. Somebody has a sense of humour. Or, more likely, nobody does and this is simply what the baseline now looks like.

## "So what do you do?" "Information security." "Which part?"

When someone says they work in construction, nobody assumes they personally pour concrete, wire sockets and sign off fire certificates. Everyone understands it is an industry made of trades. When someone says they work in information security, the usual mental image is a person staring at a screen full of alerts, or occasionally a person in a hoodie. One job.

It is not one job. On a reasonably normal week a security function is simultaneously:

- mapping what the organisation exposes to the internet and what it depends on,
- arguing with procurement about a vendor's security questionnaire,
- chasing an access review that was due in September,
- reading a CVE advisory and deciding whether it matters here,
- updating a risk register that management will look at once a year,
- writing a procedure nobody will read until the day they desperately need it,
- and, on a bad day, drafting the message to the regulator.

These are different trades. They need different skills, different tools and, crucially, they protect different things. Which brings me to the part of the textbook everybody skips.

Security is formally about three properties: confidentiality, integrity and availability. In practice almost all the attention goes to the first one. Data breaches make headlines; leaked customer records are what GDPR fines are built on. Integrity gets occasional attention when a supply-chain attack slips a tampered package into a release pipeline. Availability is the one we quietly forget, right up until the moment hundreds of French supermarkets discover that their [remotely controlled refrigeration](https://www.intercity.technology/resources/cam-2026) has been taken over in the middle of the night and the question is no longer about data at all. It is about whether the food is still safe to sell.

A building has the same structure. Keeping people out is one job. Making sure the beams are what the drawings say they are is another. Making sure the building still stands, heats and drains in a storm is a third. Nobody would hire a locksmith and declare the building safe.

## What Black October actually showed

The useful thing about October 2026 is not that it was bad. It is that it was bad in so many unrelated ways at once. Line up the month's headline incidents against the question "where did this enter?" and you get a tour of the whole building.

![](/images/newsletter/security-is-a-building-industry/image-1.png)

Six incidents, six different doors. Nobody's attack surface scanner would have flagged an engineer's laptop at Binance. Nobody's phishing training would have stopped PHP2Shell. Nobody's patch management would have caught a weak key inside a certificate authority they had never heard of.

This is the point the "one tool" vendors would rather you did not notice. The incidents did not share a cause. What they shared was that each one landed somewhere in a structure of things that an organisation has to know about and keep connected: the assets it runs, the vendors and components it depends on, the people who touch them, the controls that are supposed to be in place, the requirements it has signed up to, and the risks that tie all of it together. When one node moves, the others are affected whether or not anyone wrote it down.

That structure is what I have been calling the graph of security for a while now. Most organisations hold it in spreadsheets, in a GRC tool nobody opens between audits, and mostly in the heads of two or three people. The tools that find vulnerabilities, detect intrusions and manage identities are excellent and they are not the problem. The problem is the layer above them: who makes sure that the vulnerability the scanner found is linked to the asset the business cares about, that the asset is linked to the vendor whose component just got compromised, and that someone with authority actually decides something. That layer is maintenance work. It is the bit everyone drops first.

## AI will not let you predict everything. Nobody can.

Here is where the building analogy stops being cute and starts being uncomfortable.

The construction industry has had structural modelling software, soil surveys, building codes refined over a century and, by now, plenty of AI. Buildings still crack. Not because the engineers are careless, but because the number of ways a complex structure can meet the real world exceeds anyone's ability to enumerate them in advance. So the industry does something sensible: it accepts that prediction is partial and invests heavily in what happens afterwards. Fire exits. Sprinklers. Inspection schedules. Insurance. Evacuation drills that everyone complains about.

Security is in the same position, and the honest version of the AI story is this. Yes, AI makes prevention better. The PHP2Shell flaws were reportedly [found with AI assistance](https://blog.cubed.run/black-october-2026-92984953dfd1) months before disclosure, which is the technology working as advertised. AI will make attack surface analysis faster, triage sharper, and the boring upkeep of the graph far less boring. We will get better at prevention. Slowly, unevenly, and never completely, because the attackers have the same tools and a nation-state's patience.

What October makes obvious is that the second half of the discipline, the part that starts after the alarm, has been underinvested for years, and AI changes that calculus too. Consider what Binance had to do in the first twelve hours: decide to halt withdrawals, coordinate with Tether and Circle to freeze around [USD 3 billion](https://www.cnbc.com/2026/10/30/billions-in-crypto-frozen-in-binance-hack-heres-what-happens-next-.html), put out a public statement that would move markets either way, and commit company funds to cover losses. None of that is a technical control. It is incident classification, decision-making under uncertainty, and communication to customers, partners, regulators and the public, all at the same time and all with a clock running.

In the EU the clock is literal. NIS2 wants an early warning within 24 hours and an incident notification within 72. GDPR gives you 72 hours to the supervisory authority. DORA has its own reporting cadence for financial entities. These deadlines do not care whether your security lead is on a plane. They care whether the organisation knew which assets were hit, which customers sat behind those assets, which contracts carried notification obligations, and who was allowed to sign the message. That is, again, the graph. The same relationships you needed for prevention are the ones you need, under far more stress, for response.

So the mature position is not "we will prevent everything" and it is not "we will just respond well". It is both, with the uncomfortable admission that the second one is where most organisations are weakest and where the regulatory and reputational damage actually accrues.

## What to do with this on Monday

If you take one thing from Black October, make it this exercise. It takes an afternoon and no budget.

1. **Pick the six doors.** Take the table above and, for each row, ask: where is our equivalent? Our engineer's laptop. Our PHP. Our LiteLLM. Our certificate authority. Our refrigeration. Our patch backlog. If you cannot name the asset, you have found a gap in the asset register, not a reason to feel safe.
2. **Walk the relationships, not the list.** For each one, follow the links: which vendor supplies it, which service depends on it, which customer contract mentions it, which control is supposed to protect it, which risk in the register covers it. The first time you do this you will discover that most of these links exist only in someone's head. Write them down. This is the maintenance work that compounds.
3. **Check all three letters.** For each asset, ask what breaks if it is read, if it is altered, and if it is simply gone. Most registers only answer the first question. The refrigeration incident is what the third one looks like.
4. **Rehearse the first twelve hours.** Not the technical containment; your incident responders know that part. Rehearse the decision: who halts the service, who signs the regulator notification, who speaks to customers, which contract clauses fire, and what the 24-hour NIS2 early warning says when you do not yet know what happened. Write the draft messages now, with blanks. You will not have the composure to write them well at 3 a.m.
5. **Decide what the AI is allowed to do.** Let it keep the graph current, pull the context together, draft the notifications, and nag the owners. Keep the decisions with a named human. The building industry got this right a long time ago: the software models the load, the engineer signs the drawing.

Security is not one trade and it never was. It is a building site, and buildings are judged not only by whether they ever crack, but by what happens to the people inside when they do.

*Disclaimer: I work at* [PEAK DEFENCE](https://ee.linkedin.com/company/peakdefence) *, where we build WINGMAN, an AI-born Security Office assistant that helps security officers do roughly 80% of the dreaded part of security work: keeping the assets, vendors, risks, controls, requirements and incidents connected and current so that the humans can spend their time on the decisions. The opinions above are mine, and the October incidents would have been a bad month for anyone, with or without AI.*
