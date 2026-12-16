---
title: 'Your AI Spend Is a Portfolio, Not a Pile of Invoices'
date: 2027-01-26
draft: false
description: "The AI budget problem isn't that AI is expensive. It's that the money gets stuck behind vendor accounts. Pool it, measure cost per outcome, and put one control point in front of your providers."
tags: ['agents', 'cost', 'governance', 'platform', 'gateway']
pillars: ['Agentic Infrastructure']
cover:
  image: '/images/your-ai-spend-is-a-portfolio-not-a-pile-of-invoices/cover.png'
  alt: 'Your AI Spend Is a Portfolio: a shared pool allocating budget down to a migration project, a support agent and a research workflow, with unused budget returning to the pool'
---

If you run finance or platform strategy for an organization that spends real money on AI, I don't think your budget problem is that AI is expensive. The money gets stuck. A team's unused allowance with one provider does nothing for a different team hitting a wall with another, and moving it between them takes a purchase order, not a policy change.

## Money stranded behind vendor walls

Most organizations still buy AI the way they first bought cloud infrastructure: one provider, one account, one API key at a time. A team gets credentials for Provider A. Another project needs Provider B. Finance ends up reconciling invoices, dashboards, and prepaid balances that don't talk to each other.

That holds up fine while AI use is a scattering of pilots. It stops holding up once agents multiply, once dozens of semi-autonomous processes are drawing down real money and nobody approves each call. At that point a vendor-issued API key isn't a budget control. It's a lock on a room finance can't see into.

The failure mode is always the same. One team sits on unused credits with Provider A while another is blocked by a hard limit on Provider B. Reallocating between them means a purchase approval, a billing change, and a credential handoff, not a policy edit that takes effect immediately. Even when the money can technically move, it rarely moves fast enough to matter to the workload that needed it this week.

![Left, two teams each tied to a separate provider with a wall between them, one with unused credits and one blocked by a hard limit. Right, a shared pool sub-allocated to three workloads, with unused budget returning to the pool](/images/your-ai-spend-is-a-portfolio-not-a-pile-of-invoices/fig-1-balances-vs-pool.png)

## Treat the money as one portfolio

The fix is to stop thinking of AI spend as a set of vendor-specific balances. Treat it as a shared pool that finance funds and platform teams sub-allocate. The unit of budgeting moves from "the account with Provider A" to a single internal allowance that you can divide, transfer, and revoke without touching any vendor relationship.

In practice, you hand a slice of that pool to whatever is doing the spending: a migration project, a support agent, a research workflow. Each allowance is sized and scoped to the job, not to the vendor.

If the migration finishes under budget, the unused allowance goes back to the pool instead of sitting stranded in a vendor account. If the support agent needs more capacity mid-month, finance reallocates from the pool. There's no new provider credential and no contract renegotiation. That's the difference between a budget and a balance. A balance sits where it was put. A budget moves to where the work is.

## The metric that matters isn't cost per token

Once spend is pooled, the question finance cares about changes. It stops being "what's our price per million tokens" and becomes "what did we get for the money?"

Tokens aren't an interchangeable commodity. A cheaper model that needs three retries and a longer prompt to get a task right can end up costing more per successful outcome than a pricier model that gets it right the first time. Here's what that looks like with made-up numbers, purely to show the arithmetic:

| | Price per attempt | Attempts per good result | Cost per completed task |
|---|---|---|---|
| Cheaper model | $0.04 | 3 | $0.12 |
| Pricier model | $0.09 | 1 | $0.09 |

The cheaper option wins on every price sheet and loses on the thing you actually pay for.

The number worth tracking is cost per completed unit of value: cost per resolved support case, per accepted code change, per qualified lead, per processed document. That number only exists if usage is visible across every provider, model, team, and agent in one place. Pooling the budget centrally gives you that view. Scattered vendor dashboards don't.

Once you can see it, allocation gets easier. Give more budget to the agent that's producing results. Move a lower-value workload to a cheaper model. Stop funding a task once another unit of inference costs more than it's worth.

## What this buys you strategically

There's a second-order effect worth naming. When every application and agent authenticates with vendor-specific credentials, the switching cost gets baked into the software itself. Routing logic gets hard-coded to one provider, and the budget approved for that provider can't easily go anywhere else.

Have them authenticate to a shared internal credential instead, and providers become interchangeable execution venues rather than defaults nobody revisits. You can move workloads based on price, quality, or data policy without redistributing credentials to every team and agent that uses them.

That changes the negotiating table as well. Providers compete for your workloads on an ongoing basis, instead of being locked in by however credentials happen to be wired up. And security and identity teams don't have to build a parallel system just for AI. If employees already authenticate through OIDC and workloads already carry short-lived tokens, that's the identity layer the budget attaches to. Nobody has to invent a second one.

## What agents add to the problem

This section is my addition, not part of the original argument.

A person buying a software seat approves the spend once. An agent makes a spending decision on every call. That means the allowance has to be enforced in the request path, before the call goes out. An invoice tells you what happened last month. A check can stop it from happening.

I'd also decide what an empty allowance looks like before one runs dry. A raw provider error halfway through a task can leave the work in an awkward state. The agent needs an answer it can act on: stop, wait, or ask for more. That's the same principle I argued for in [From AI Wild West to Agentic Architecture](/posts/from-ai-wild-west-to-agentic-architecture/). When a rule blocks an action, return a result the workflow understands and an event an operator can investigate.

And cost per outcome needs the outcome. To divide spend by "resolved case," each usage record has to be tied to the task that produced it, for example with a task identifier that travels with every model call. The governance post already covers per-task cost tracking, so I won't repeat it here.

## Where to start

None of this requires ripping out your vendor relationships. It requires putting one thing between your teams and your providers: a control point that authenticates the caller, checks a portable allowance, and only then decides which provider fills the request.

That's the role an AI gateway plays, and it's a smaller lift than it sounds. Most organizations already have the identity layer it needs to build on.

![Three agents send requests to one control point that authenticates the caller, checks the allowance and chooses the provider, with an identity layer underneath and three providers on the right](/images/your-ai-spend-is-a-portfolio-not-a-pile-of-invoices/fig-2-one-control-point.png)

The question to put to your platform team this quarter isn't "which vendor gives us the best rate?" It's "can our budget move as fast as our workloads do?"

If moving money between two teams or two agents takes a purchase order instead of a policy change, the budget isn't a portfolio yet. It's still a stack of vendor balances waiting to be reconciled.

## Frequently asked questions

### Does a shared pool mean giving up my vendor relationships?

No. You keep them. The change is that teams and agents draw from an internal allowance, and a control point decides which provider fills each request.

### Why isn't cost per token enough?

Because tokens aren't interchangeable. A cheaper model that needs retries and longer prompts can cost more per successful outcome than a pricier one that gets it right the first time.

### What should I measure instead?

Cost per completed unit of value: a resolved support case, an accepted code change, a qualified lead, a processed document. It requires usage to be visible across every provider, model, team, and agent.

### Do I need an AI gateway for this?

You need a control point that authenticates the caller, checks the allowance, and then chooses the provider. An AI gateway is the usual role for that, and it can build on the OIDC and short-lived token identity you may already run.

### How do I know whether my budget is a portfolio yet?

Ask how long it takes to move budget from one team or agent to another. If the answer involves a purchase order, it's still a stack of vendor balances.

*Related: [From AI Wild West to Agentic Architecture](/posts/from-ai-wild-west-to-agentic-architecture/) · [Your Agent Shouldn't Need Your Laptop](/posts/always-on-agents-need-a-home/)*
