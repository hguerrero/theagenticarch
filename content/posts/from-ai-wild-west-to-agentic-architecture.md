---
title: 'From AI Wild West to Agentic Architecture'
date: 2027-01-19
draft: false
description: "Governance gets real when a platform team can answer five questions: what runs, who it acts as, which policies bound it, what it costs, and how to trace its work."
tags: ['agents', 'governance', 'platform', 'identity', 'observability']
pillars: ['Agentic Infrastructure', 'Agentic Reliability']
cover:
  image: '/images/from-ai-wild-west-to-agentic-architecture/cover.png'
  alt: 'Agent workloads governed through inventory, identity and policy, cost limits, and traceability'
---

An organization can have a policy that says agents must be governed and still have no idea which agents are running.

In 2025 I wrote an article for DZone, and gave a PlatformCon session, arguing that AI adoption looked a lot like the Wild West. Teams were deploying large language models on their own, chatbots were running without monitoring, and budgets were climbing. Shadow deployments, unsecured AI endpoints, and unchecked API calls meant nobody could say who was building what, or how. The agent wave has made that problem harder, so it's worth revisiting what that article proposed and what it leaves out.

![Platform controls connect an agent inventory to workload identity and policy, cost limits, and task traceability](/images/from-ai-wild-west-to-agentic-architecture/fig-1-platform-controls.png)

## Cowboys, settlers, marshals

The argument was about people as much as technology. Early in DevOps, I said, platform engineers acted like cowboys: fast, experimental, with few rules. As Kubernetes matured and cloud adoption spread, they became settlers who built stable, reliable platforms for developers. AI, I argued, calls for a third role, the governance marshal, focused on governance, safety, and observability.

I framed that role as three jobs:

- **Gatekeeper of infrastructure.** Vet what enters the system, so it's safe, secure, and compliant with policy.
- **Governance builder.** Put policy, compliance, and security into the platform itself, so they aren't afterthoughts.
- **Enabler of innovation.** Give teams standard templates, self-service tools, and clear paths, so they can experiment without fear of a catastrophic failure.

The third job is the one people forget. The article's picture was a highway engineer, not a roadblock: build the on-ramps, put up the signs, set the speed limits. Governance more often means saying yes with guardrails than saying no.

## The marshal's stack

The original article listed five controls, which I called the AI Marshal Stack.

1. **An AI gateway.** A single entry point for applications calling LLMs and external AI vendors, where you can apply rate limiting, authentication, and PII redaction before data reaches a model.
2. **Access control.** Role-based access control that defines who can use which AI tools, services, and data.
3. **Rate limiting.** A guard against a misconfigured or rogue agent making thousands of costly calls in minutes.
4. **Observability.** Knowing who is doing what, when, and how, so you can catch a misbehaving agent or an unexpected spike early.
5. **Cost controls.** Explicit limits on consumption, so a bill doesn't arrive as a surprise.

Its closing idea was that governance is how trust scales. Frontier towns became cities because rules and structures grew up around them. AI governance, the argument went, is what lets AI move from scattered experiments to a coherent product strategy.

I still believe that. I'd now add that the stack was drawn mostly around people and applications calling models. Agents are autonomous callers of tools, and that stretches each control.

## Why the platform team

I argued then that platform engineers were the right people for this, and I'd say the same now. They already know the development cycle, they have influence inside engineering organizations, and they have the technical toolkit to implement and enforce governance. They've also lived through both earlier eras, the cowboy and the settler, which is why I called this the marshal's turn.

The call to action in the article was direct. Don't wait for someone else to write the rules for this frontier. Build the structure that lets developers move fast without the constant threat of crashing, so that nobody has to step on a hidden landmine to find out where the boundaries are.

## What agents change

What follows is my update to the stack, not something the 2025 article said.

**You have to find the workloads first.** The article described a lack of visibility into who's developing what. For agents, that becomes an inventory problem. Where does each agent run, who owns it, which model and tools does it use, what data can it reach, and which release is live? An inventory is only useful if it's pulled from delivery and runtime systems, because a spreadsheet goes stale the day after you write it. Assign an owner to anything you can't attribute. An unknown workload is an operational gap.

**Role-based access isn't enough on its own.** Knowing which role may use a tool is a start. An agent also needs its own identity that you can issue, rotate, scope, and revoke independently. A shared API key hides which agent did what. When an operation needs delegated authority, carry the initiating user or task context along, because a workload identity alone doesn't say what someone intended.

**Policy has to bite at the action.** A gateway at the front door controls entry. An agent's consequential acts happen later, when it calls a tool or writes to a system. Enforce limits where those happen, in gateways and the services that own the data, because a system prompt can state intent but can't enforce a limit. When a rule blocks an action, return a result the workflow can understand and an event an operator can investigate.

**Cost and behavior need a task view.** Rate limits catch a burst of calls. One agent task can also spend model tokens, API capacity, event traffic, and external services across many steps. Track usage per workload and per task, and set quotas and timeouts. Trace the task across model calls, tools, APIs, and events, so a side effect connects back to the task and the policy decision behind it.

**You need a way to stop.** I'd decide in advance how you'd disable a compromised workload, revoke its credentials, roll back a release, and preserve evidence. Then rehearse it before an incident, not during one. That's the part of the marshal's job that's hardest to appreciate until it's needed.

## Governance as an operating surface

None of this should become a committee that approves every experiment. The 2025 article's point holds: governance isn't slowing down, it's the structure that lets innovation proceed with confidence. Teams move quickly when the platform gives them known ways to deploy, identify, constrain, measure, and recover their agents.

A policy document says agents must be governed. An inventory, identities, enforced limits, task traces, and a rehearsed stop procedure are what governance looks like when you can operate it.

## Frequently asked questions

### What is a governance marshal?

A term I used in 2025 for the platform engineer's role in AI: focused on governance, safety, and observability, after the earlier "cowboy" and "settler" eras of platform engineering.

### What was the AI Marshal Stack?

Five controls: an AI gateway, access control, rate limiting, observability, and cost controls. Together they give an organization a way to scale trust in AI.

### What does agent governance add to that stack?

In my view: an inventory of deployed workloads, per-workload identity, policy enforced at the action boundary, cost and tracing per task, and a rehearsed way to stop or roll back an agent.

### Why shouldn't agents share an API key?

A shared key hides which agent did what and can't carry different permissions per workload. Individual identities can be issued, rotated, scoped, and revoked independently.

### Does governance slow teams down?

It shouldn't. The aim is to say yes with guardrails: standard templates, self-service tools, and clear paths that let teams build and experiment safely.

*Related: [MCP Servers Are the New Integration Sprawl](/posts/mcp-servers-are-the-new-integration-sprawl/) · [MCP Is a Protocol. Your Architecture Still Matters.](/posts/mcp-is-a-protocol-your-architecture-still-matters/)*
