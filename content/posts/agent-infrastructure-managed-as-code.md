---
title: 'Agent Infrastructure Should Be Managed as Code'
date: 2027-01-26
draft: false
description: "Tools, policies, prompts, and workflows shape what an agent does. Version them, review them, promote them through environments, and keep a way back."
tags: ['agents', 'infrastructure-as-code', 'platform', 'reliability', 'delivery']
pillars: ['Agentic Infrastructure', 'Agentic Reliability']
cover:
  image: '/images/agent-infrastructure-managed-as-code/cover.png'
  alt: 'Versioned agent configuration passes through review and validation before environment promotion, with rollback available'
---

An agent's behavior can change without touching its model. Someone edits a tool description, a permission widens, a prompt gets replaced, or a workflow starts calling a new service.

If those changes happen only in a console, the deployed system has no dependable history. I'd manage them the way a lot of teams already learned to manage API configuration: in Git, through a pipeline, with a way back.

![Agent infrastructure moves from Git review through validation and environment promotion, with a rollback path](/images/agent-infrastructure-managed-as-code/fig-1-promotion-path.png)

## An old argument, applied to a new kind of artifact

This isn't a new idea. A 2023 Red Hat Developer article I co-wrote with Vamsi Ravula and Nandini Persad made the case for managing API configuration with GitOps. Its starting point was that most organizations still configured and managed their APIs by hand. The result was gaps between teams, deployment delays, version confusion, and a lack of standardization, all of which slowed delivery.

Swap "API configuration" for "agent configuration" and the complaint gets sharper. Behavior now lives in more places, and some of them look like prose. That article was written before agents were a deployment concern, so what follows is my extension of its argument, not something it claimed.

The set of artifacts is yours to define. Mine would start with tool and API contracts, prompt templates, model configuration, workflow definitions, policy, retrieval settings, and event subscriptions. If a change to it can alter what the agent does, it belongs on the list.

The article's five benefits carry over to that list.

## One place that says what's deployed

The first benefit is centralizing configuration and artifacts in a Git repository, so version control is part of the process and not an afterthought. The repository becomes a single source of truth, which gives you transparency, traceability, and a way to keep the stages of development in sync.

For agents, that answers a question incident responders hate to ask in the dark: which tool schema and which policy were active when that task ran? If the answer lives in someone's console history, you don't have one.

Secrets are the exception. Keep them in a managed secret store and inject them at deployment time. Don't commit them next to the definitions they serve.

## Deploy from a pipeline, and keep the way back

The second benefit is turning changes into automated deployments through CI/CD. The article's claim is that automation saves time and reduces human error, and that it lets teams roll back to a previous version with little effort.

Rollback deserves more care with agents than with most services. Rolling back the application can leave a changed prompt, permission, registry entry, or event subscription behind. If those pieces are in the same repository and the same release, they go back together. If they aren't, you can restore the code and still have an agent that behaves differently from last Tuesday.

I'd test rollback for policy and tool definitions the way you test it for executable code, before you need it.

## Let the right people review the right change

The third benefit is collaboration and visibility. With configuration in a shared repository, product managers, developers, operations, and security teams can all see it, review changes, and contribute. The article claims this leads to faster development and better product quality. I'd treat the speed claim as something to measure. The visibility part holds up on its own.

For agents, I think this matters even more than for APIs, because the changes are easy to underrate. Changing a tool description can change which tool a model picks. A policy update can widen the data available to every task. A prompt edit can change the shape of an output. None of those would fail a unit test.

So review them as behavior changes, with an owner and a short note on the expected effect. The person who owns the behavior should see the diff. Security should see anything that touches scope.

## A history of who changed what, and why

The fourth benefit is version control and audit trails. Every configuration change is logged with who made it and when. The article adds that changes can be traced back to a specific issue or feature request, which supports decisions later in the lifecycle.

That's the half I'd lean on. A timestamp tells you a prompt changed on a Thursday. A linked request tells you why. When an agent starts doing something unexpected, the question is rarely only "what changed?" It's "who decided that, and what were they trying to fix?"

This is the configuration side of the argument in [Your AI Agent Needs a History, Not Just a Memory](/posts/agents-need-history-not-just-memory/). The history of a task tells you what the agent did. The history of its configuration tells you what it was allowed to do.

## Checks before a change ships

The fifth benefit is security and compliance. Git-based workflows make code reviews and automated checks routine, which lets teams enforce security policies, and the methodical logging of changes supports regulatory compliance.

For agent configuration, the automated side can check syntax, schema compatibility, policy constraints, and required metadata. I'd add tests for the workflows that depend on whatever changed. Human review still has to cover semantic changes, because a linter can't tell you that a reworded tool description will send the model somewhere new.

## Promote what you tested

One practice isn't in the article, and I'd still add it. Package a version once, validate it in a lower-risk environment, and promote that exact version through staging and production. Environment-specific endpoints and credentials get injected at deployment. The reviewed definitions don't change on the way.

A GitOps controller such as Argo CD, which the article used in its demo, is one way to do the reconciling. The pattern doesn't depend on it.

## What this doesn't fix

Managing agent infrastructure as code won't make model behavior deterministic. The model still samples, and a reviewed prompt still produces variable output. What you get is reproducible boundaries and explainable changes. That's a decent foundation for evaluating the parts that stay probabilistic, and it's the same split the [stop prompt hacking](/posts/stop-prompt-hacking-start-building-systems/) argument makes between the model and the system around it.

## Frequently asked questions

### What counts as agent infrastructure?

Anything that shapes behavior: tool and API contracts, prompt templates, model configuration, workflow definitions, policy, retrieval settings, and event subscriptions.

### What does GitOps add beyond version control?

The Red Hat article lists five benefits: centralized configuration, automated deployments with rollback, collaboration and visibility, version control with audit trails, and security and compliance checks.

### Why review a tool description like code?

It changes what a model selects. A small wording change can redirect behavior, so it needs an owner and a stated expected effect.

### Where do secrets go?

In managed secret stores and environment configuration, injected at deployment time. Don't copy them into versioned definitions.

### What does rollback cover for agents?

The code, and also prompts, permissions, registry entries, and event subscriptions. Include them in the release and test restoring them.

*Related: [From AI Wild West to Agentic Architecture](/posts/from-ai-wild-west-to-agentic-architecture/) · [Stop Prompt Hacking. Start Building Systems.](/posts/stop-prompt-hacking-start-building-systems/) · [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/)*
