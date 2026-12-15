---
title: 'APIs + Events + Agents: The New Connectivity Stack'
date: 2026-12-22
draft: false
description: "A tool call is one kind of connection. Agents also need events to learn what changed, and identity and policy that follow every hop."
tags: ['agents', 'apis', 'events', 'connectivity', 'architecture']
pillars: ['Event-Driven Agents', 'Agentic Infrastructure']
cover:
  image: '/images/apis-events-agents-connectivity-stack/cover.png'
  alt: 'An agent connects to services through APIs, receives change signals from events, and is bounded by shared identity and policy'
---

An agent that can call a tool is connected to something. That doesn't mean it's connected well.

Most useful tasks cross several kinds of interaction. The agent reads current state, takes an action, waits, and then has to notice when the world changes under it. One tool protocol can't make all of that reliable, and it was never meant to. Somebody has to decide which interaction goes where, and which identity and policy travel with it.

I think of it as three pieces. APIs handle requests and actions. Events carry changes. A control plane keeps identity and policy consistent across both.

![An agent retrieves current state and requests actions through APIs, reacts to event signals, and carries identity and policy across both paths](/images/apis-events-agents-connectivity-stack/fig-1-connectivity-stack.png)

## Requests answer questions about now

Take an agent helping with a delayed shipment. It needs the current order, the latest carrier estimate, and permission to offer an approved remedy. That's an API job: read the records, then ask for one bounded action.

An API call has a clear caller, target, request, and response. That makes it the right choice when a task needs an answer right now, or has to ask another system to do something. It also gives you a place to enforce validation and domain rules, right next to the system that owns them.

The agent shouldn't turn into a second copy of those rules. It can pick from the actions it's allowed to take. The order service still decides whether an order can change, and support policy still decides which remedies are on the table.

## Events say what changed

Now suppose the carrier estimate moves after the agent read it. You could poll every dependency, which wastes capacity and still leaves a gap between checks. Or an event can announce that the shipment status changed and give the workflow a reason to read fresh state.

Events are good for triggers, progress, and invalidation. They tell you a fact changed. They don't always carry the full, authoritative record. So a sturdy workflow receives the event, checks its identity and relevance, and then calls an API for current state before it decides anything.

That also takes care of duplicates and reordering. An event can show up twice, or after a newer update. Treat it as a signal with an ID and a version. It isn't an instruction to repeat an action.

## Both paths need a contract

Requests have had contracts for a long time. Events, less so, and that's where I'd look first when a workflow behaves oddly.

The reason is how these systems are built. They're distributed, decoupled, and highly connected. Components are decoupled by technology, by development, and by time. A consumer of an event might be offline when something changes, or might not exist yet. A Red Hat Developer article I wrote in 2021 pointed out the consequence. When a producer changes a record's structure, the team behind the original consumer hears about it. Teams that start consuming later probably don't.

For REST, the answer was a contract-first workflow with OpenAPI. For events, AsyncAPI gives you the equivalent, using the same style of syntax and JSON Schema underneath. It describes how to reach a broker and its topics, much as OpenAPI describes HTTP endpoints. The schema of a record becomes an event contract, and a registry holds those schemas so every consumer can find them.

An agent depends on that more than most consumers do, because it may be the one that acts on a misread event. If you're wiring agents to both APIs and events, give the events the same contract discipline you give the APIs. Treat a tool protocol as the layer above that, not a replacement for it.

## Identity and policy cut across both

Picking between request and event is only half the job. The stack also includes who started the task, which identity each downstream call uses, and what policy limits what the agent can see or change.

Don't hand an agent one broad service credential and let it roam. Every request needs an accountable principal and a purpose. Event subscriptions need their own authorization and data scope. And when someone asks, you should be able to say which task read which data, received which signal, and requested which action.

This is why a tool protocol isn't your architecture. It can standardize how a capability is described and invoked. It says nothing about identity propagation, authorization, retries, data freshness, or who owns what. That part is still yours.

## Put the pieces together

For the delayed shipment, the flow could look like this:

1. The agent retrieves the order and current shipment estimate through authorized APIs.
2. It proposes a permitted next step, and the owning service validates the request.
3. A shipment event reports a change and starts or resumes the workflow.
4. The workflow checks the event ID and order version, then fetches current state.
5. Policy evaluates the proposed action under the task's identity and records the result.

Your components will differ. The boundaries shouldn't. APIs own current state and actions. Events communicate change. Identity and policy constrain every hop, and observability ties the hops back to one task.

## Choose the interaction that fits the need

Use a request when a consumer needs an answer now, or needs an owner to perform a validated action. Use an event when a producer announces a fact that several consumers may want to react to. Use both when a signal should trigger a fresh read or a bounded workflow.

Two traps to avoid. If every event becomes a command, producers end up coupled to whatever consumers do with them. If every command becomes a chain of synchronous calls, availability and latency depend on every service in the chain.

Here's the review I'd run on any agent workflow. Trace one task from trigger to final side effect. Mark every API read, event, identity change, policy decision, retry, and durable record. If you can't explain the path, you don't have an architecture yet. You have connections.

## Frequently asked questions

### Does MCP replace APIs and events?

No. MCP can standardize how an agent discovers and calls a capability. The capability still sits behind an API or an event stream, and identity, authorization, retries, and data freshness still need an owner.

### When should an agent use an event instead of an API call?

When something changed and the agent, or a workflow, needs to know. Events are triggers. Fetch current state through an API before acting, because the event may be old, duplicated, or incomplete.

### Why not just poll?

For a handful of dependencies, you can. Polling every system an agent depends on wastes capacity and still leaves gaps between checks. An event narrows the gap and tells you which dependency to re-read.

### Should an agent reuse a shared service credential?

Avoid it. A shared credential hides which task did what and can't be scoped to a single purpose. Give each workload its own identity, and carry the initiating task or user context where delegation matters.

### What is the control plane in this stack?

The part that carries identity and policy across both paths: who is acting, for what purpose, what they can read or change, and a trace that ties the calls and events back to one task.

*Related: [A Simple Agent Request Is Actually a Distributed System](/posts/agent-request-is-a-distributed-system/) · [Events Are APIs Too](/posts/events-are-apis-too/) · [The MCP Data Path: Where Does Your Agent Actually Go?](/posts/the-mcp-data-path/) · [MCP Is a Protocol. Your Architecture Still Matters.](/posts/mcp-is-a-protocol-your-architecture-still-matters/)*
