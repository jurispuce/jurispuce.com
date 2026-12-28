---
title: "Why Are You Asking Me Things You Already Know?"
date: 2026-08-05T09:00:00+03:00
draft: false
description: "Last month one of my companies had to deal with a pleasantly mundane task. We own a small, inexpensive flat in a residential building in Latvia that we…"
language: "en"
thumbnail: "/images/newsletter/asking-things-you-already-know/cover.png"
linkedinUrl: "https://www.linkedin.com/pulse/why-you-asking-me-things-already-know-juris-puce-8hgef"
---

Last month one of my companies had to deal with a pleasantly mundane task. We own a small, inexpensive flat in a residential building in Latvia that we rent out, and the building went into renovation with support from an EU-backed loan program. Good news all around: warmer building, lower bills, European money doing what European money is supposed to do (all part of programme managed by Altum).

Then came the form.

To participate, I had to fill in my company's annual turnover, number of employees, and a handful of other corporate vitals. All of it typed by hand, by me, into fields on a form. Here is the part that made me put the coffee down: every single one of those numbers already sits in publicly available Latvian state databases. The Company Register ( [Uzņēmumu reģistrs](https://www.linkedin.com/company/uznemumu-registrs) ) knows who owns the company. Annual reports are filed and public ([https://info.ur.gov.lv](https://info.ur.gov.lv)) . Employee counts are reported to the tax authority. Any journalist, competitor, or bored person with an internet connection can pull this data in ninety seconds.

But the institution processing an EU loan application — an institution that will *verify this exact data against those exact registries anyway* — needed me to be the courier.

## The principle we all agreed on, in writing

Here is what makes this more than a personal grievance. There is a name for the idea that a citizen or company should never have to give the state the same information twice: the **once-only principle**. It is not a fringe idea from a design blog. EU member states, Latvia included, formally committed to it in the 2017 Tallinn Declaration on eGovernment, and the EU's Single Digital Gateway Regulation has since turned it into actual legal machinery, including a technical system for exchanging evidence between authorities across borders.

![The magic "fields" in the form (but there is no reason to pick just this one form - there are many in many areas of e-services)](/images/newsletter/asking-things-you-already-know/image-1.png)
*The magic "fields" in the form (but there is no reason to pick just this one form - there are many in many areas of e-services)*

And before anyone reaches for their favorite model e-state as the counterexample: don't. I have yet to see a country whose celebrated digital services are free of this disease. Even the systems held up as success stories routinely make the user the courier — the difference is that their users have stopped noticing. That is the quiet trap of habituation: friction that persists long enough becomes invisible, the satisfaction surveys stay green, and "people are used to it" gets mistaken for "people are served well." A service can be genuinely successful by every published metric and still be built on thousands of hours of tolerated, normalized waste.

So the interesting question is not "is this bad design?" We settled that question years ago, formally, with signatures. The interesting question is: **why does a principle everyone agrees with keep losing to a form field?**

I came up with four explanations. Let me rank them from least to most responsible.

I also had the same "challenge" just know when filing application to obtain information from [Iekšlietu ministrijas Informācijas centrs](https://lv.linkedin.com/company/iemic) e-service for being or not being criminally / administratively fined... 20 min filling form, 15 minutes of angry shouting at invisible form designer (= talking to myself in the car as IDK who designed that "crap").

We recently have had it in the news cycle of government headed by [Andris Kulbergs](https://lv.linkedin.com/in/andris-kulbergs-77402714) blocking IT spending and analyzing the projects for feasibility, yet I have seen this terrible UX approach happening over and over for at least 15 years.... I think these types of "irrelevancies" are where instead of one single fix hundreds (or thousands) of people waste hours of their time annually on pointless and stupid work (I know I am bashing out here...)

Thus - no reason to complain if you don't offer something. Here are my ideas for 4 culprits.

## Fourth place: Ignorance

The kindest theory: the people who designed the form simply don't know the data exists elsewhere. I rank this last because it barely survives contact with reality. The verification department of the same institution checks my numbers against those very registries — that is literally their job. The designers know the data exists. They ask anyway. Ignorance may explain an odd field here and there, never the systematic pattern.

## Third place: Incentives, or the economics of other people's time

This one has teeth. Building an integration to the Company Register costs the institution money, once, from its own budget line. Making ten thousand applicants type the data costs the institution nothing — the cost is real, but it is externalized, sliced into thirty-minute portions and distributed across people who have no seat at the design table.

This is the original sin of service design: **the time of the service user appears nowhere on the service provider's balance sheet.** No line item, no KPI, no quarterly review. What is not measured is treated as free, and what is free gets spent lavishly. From inside the institution, nobody even experiences this as a decision. It is simply the path of least resistance.

## Second place: Liability transfer, or the magic of the signature

Here is the subtler mechanism. When *I* type my turnover and sign the application, responsibility for that number becomes mine. If the institution fetched it from the registry and the registry was wrong — whose problem is it? The form field is not really a data collection instrument. It is a **liability transfer instrument**. "The applicant attests" is a legally comfortable phrase.

This reason deserves respect, because it is genuinely rational. But notice what it actually requires: a checkbox saying "I confirm the registry data shown below is correct," with the data pre-filled next to it. Legal caution explains the *signature*. It does not explain the *typing*. The pre-filled declaration pattern — show the user what the system knows, let them confirm or correct — resolves this tension completely. Attestation without transcription. The fact that this pattern already exists in some services and not in others, sometimes within the same institution, tells you the obstacle was never legal.

## First place: Nobody owns the connections

And here is the winner — the cause that quietly enables all the others.

The data exists. The databases exist. Even the legal framework exists. What does not exist, or does not survive, is the *maintained connection* between systems. Building an integration is a project: someone specifies it, someone funds it, there is a launch and perhaps a small celebration. But keeping that connection alive is operations: APIs change, legal bases get renegotiated, data formats drift, the one person who understood the integration changes jobs.

Projects get budgets and ribbon-cuttings. Maintenance gets neither. So the connection is never built, or it is built once for a pilot and quietly dies, and the fallback is always the same: a form field, with a human being conscripted as the integration layer between two systems that should be talking to each other.

Humans, for the record, are the world's most expensive and least reliable API.

## Three rules for anyone who designs a service

I promised something usable, so here it is — three rules I would put on the wall of any team designing a service, public or private:

**Rule one: run the confession-list audit.** Take your form, questionnaire, or onboarding flow and sort every field into two piles. Pile one: information you genuinely do not have and cannot obtain. Pile two: information that exists somewhere — in a registry, in your own CRM, in a system you already operate — which you are asking a human to ferry across because a connection is missing. Pile two is your confession list. You don't have to fix all of it. But you should know how long it is, because every item on it is a design decision you are currently making by accident.

**Rule two: separate attestation from transcription.** If the legal department needs the customer to take responsibility for data, pre-fill the data and ask for confirmation. A signature under shown data transfers liability just as well as a signature under retyped data — and eliminates an entire category of typos your back office currently spends time resolving.

**Rule three: put user time on the balance sheet.** Estimate minutes-per-user, multiply by users-per-year, and present that number in the same meeting where the integration cost is discussed. The comparison usually ends the debate. A one-time integration cost against a perpetual tax on thousands of people rarely survives being written down side by side.

None of this requires new technology. The registries are there, the principle is signed, the money for renovation flows. The only thing standing between my thirty minutes and a pre-filled confirmation screen is someone deciding that connections between systems deserve an owner and a maintenance budget.

Meanwhile, my turnover figures remain publicly available, professionally verified, and lovingly hand-typed by me into a form. Some traditions, apparently, are sacred.

*Disclaimer: I work at* [PEAK DEFENCE](https://ee.linkedin.com/company/peakdefence) *, where we are building WINGMAN — an AI-born Security Office assistant. I spend my days on exactly this class of problem in cybersecurity: the dreaded 80% of security work is maintaining the connections between things — assets, risks, vendors, requirements — so that humans stop being the courier. The opinions and the wasted thirty minutes above are entirely my own.*
