---
title: "Show me this, show me that: what goes wrong when auditors (and AI) audit without a plan"
date: 2026-12-21T09:00:00+02:00
draft: false
description: "The audit starts, and the first hours go to deciding who asks what. One auditor asks for a list of leavers."
language: "en"
thumbnail: "/images/newsletter/audit-without-a-plan/cover.png"
linkedinUrl: "https://www.linkedin.com/pulse/show-me-what-goes-wrong-when-auditors-ai-audit-without-juris-puce-mdarf"
---

The audit starts, and the first hours go to deciding who asks what. One auditor asks for a list of leavers. The next day the other auditor asks for the same list, in a different format. By day three nobody is sure what was promised or what has arrived. Nobody did anything wrong. People simply did not tell each other enough.

Anyone who has audited in a team knows this pattern. This article is about where it comes from in information security audits, why handing the audit to AI often makes it worse, and the tool I ended up building for my own audits. It takes about six minutes to read.

My claim is simple. Most audit problems are communication problems: between the auditors in a team, and between the team and the auditee. The plan is one part of that communication, and usually the first part to fail. AI does not fix a communication problem. Left without guidance, it produces more messages and less understanding.

## What breaks when there is more than one auditor

A single auditor can keep the audit in their head. A team cannot. It has to talk, among themselves and with the auditee, and these are the five places where I have seen that talking break down most often.

• **The plan has versions.** It lives in emails and spreadsheets. Each discussion produces a new one, and the auditee may still be holding an older one.

• **One requirement, two requests.** Two auditors ask for different evidence for the same requirement. The auditee does not know which request counts.

• **The checklist takes over.** Without a real plan, the audit falls back on the list: “show me this, show me that”, one requirement after another.

• **Risk gets lost.** Every requirement receives the same attention, which means the ones that matter most to this organisation receive too little.

• **Nobody can see what is open.** What was requested, what was promised and what has arrived are hard to tell apart. So is the answer to a basic question: when is done actually done?

None of this is a lack of skill. It is a lack of one shared picture of the audit.

## The same requirement in more than one place

Many audits cover more than one site, business unit or system. A requirement can be met at head office and fail at the warehouse.

One finding per requirement hides that difference. One finding per requirement per site, with no structure behind it, doubles the work and the report. The team has to decide up front which requirements get one conclusion overall and which get one per scope. In my experience that decision is usually made in the report, which is the most expensive place to make it.

## What happens when AI does the audit

Recently I have seen audits where AI was asked to do the auditing. The results look thorough and miss the point.

AI reads documents well, so it reports what is easy to read: a missing paragraph in a procedure, an inconsistent term, a misplaced comma. These are real observations. They are rarely the real issues.

AI also does not know what matters to this auditee unless someone tells it. Left alone, it gives the visitor policy the same weight as privileged access. And when evidence is missing, it tends to call that a non-conformity. It is not one. Missing evidence means the auditor has no reasonable assurance yet. It does not prove that the control fails.

An AI auditing on its own behaves like a junior auditor with no plan and no supervisor: plenty of output, very little judgement. It needs the same two things the junior needs, a risk-driven plan and a person accountable for the conclusion.

## People matter more, not less

A recent discussion left me with an observation I keep coming back to. In work that involves real people, AI is pushing the value of a person’s input up, not down.

Sales shows it first. Our inboxes are so full of AI-written messages that we have stopped responding to any of them. A message that a person clearly wrote now stands out.

Audits are heading the same way. AI-driven audits invite the idea of running security and compliance on autopilot, with one AI agent talking to another. The paperwork would flow perfectly, and nothing would actually get better.

## Why I built mcp-audit

I built mcp-audit as an assistant for my own audits. It is a tool for planning and running an audit, in which an AI model works alongside the auditor through the Model Context Protocol (MCP).

One rule shapes it: AI proposes, the auditor decides. AI can draft a plan, link evidence to requirements and propose a finding with its reasons. Each of these arrives as a proposal to accept, edit or reject. Agreeing the plan and approving a finding are done by a person, and the tool records who did it.

It is for auditors who are ready to use AI as an assistant. It is not an attempt to replace the auditor. The screenshots below come from the tool’s fictional sample engagement, not from a client audit.

## What changed in my audits

**One plan that both sides can see.** The plan holds the meetings, the people, the requirements each meeting validates and the evidence expected at each. Planning wastes far less of my time, and both sides know much better what is expected of them before the first meeting.

![Figure 1. The plan: fieldwork time, each meeting, and the evidence expected at it.](/images/newsletter/audit-without-a-plan/image-1.png)
*Figure 1. The plan: fieldwork time, each meeting, and the evidence expected at it.*

**Coverage is checked before the plan goes out.** Every requirement sits in a meeting, or is removed from the audit scope on purpose. Not by accident, and not on the last day.

![Figure 2. Coverage shows which requirements no meeting validates yet.](/images/newsletter/audit-without-a-plan/image-2.png)
*Figure 2. Coverage shows which requirements no meeting validates yet.*

**Risk sets the depth.** Risks come from the auditee’s own register and from the auditor’s view. They set how critical each requirement and each piece of evidence is. This is the prioritisation that was so often missing before.

![Figure 3. Risks are linked to requirements and set how deep the audit goes.](/images/newsletter/audit-without-a-plan/image-3.png)
*Figure 3. Risks are linked to requirements and set how deep the audit goes.*

**Scopes are part of the plan.** Each requirement gets one finding overall or one per site, and that is decided at the start.

![Figure 4. Scopes are set once for the audit.](/images/newsletter/audit-without-a-plan/image-4.png)
*Figure 4. Scopes are set once for the audit.*

![Figure 5. Each requirement gets one conclusion for all scopes, or one per site.](/images/newsletter/audit-without-a-plan/image-5.png)
*Figure 5. Each requirement gets one conclusion for all scopes, or one per site.*

**A team audits as one.** Every auditor works from the same meetings and the same expected evidence. Guiding a team became much easier, and the audit stays consistent.

**Done is done.** Evidence is marked as received, promised or missing during the meeting, on a phone. Both sides can see what is still open.

![Figure 6. During a meeting, on a phone: the evidence expected and its status.](/images/newsletter/audit-without-a-plan/image-6.png)
*Figure 6. During a meeting, on a phone: the evidence expected and its status.*

The audits themselves take less time. The findings are more to the point, because the effort went where the risk was.

## What it does not solve

The judgement stays with the auditor. So does the time needed to review what AI proposes, and a careless review is worse than none. A poor picture of the risks still produces a poor plan, only faster.

## The question that matters

I do not think the useful question is whether AI can audit. The useful question is who is accountable for the conclusion. In my audits that is a person, with a plan, and with an assistant that does the groundwork.

If you audit in a team, or you have started to use AI in your audits, I would like to compare notes. Tell me in the comments where your audits lose the most time.
