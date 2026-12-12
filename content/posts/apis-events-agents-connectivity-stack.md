---
title: 'APIs + Events + Agents: The New Connectivity Stack'
date: 2026-12-22
draft: true
description: 'Agentic systems need more than a tool call. APIs, events, identity, and policy form a connectivity stack for retrieving state, acting, and reacting to change.'
tags: ['agents', 'apis', 'events', 'connectivity', 'architecture']
pillars: ['Event-Driven Agents', 'Agentic Infrastructure']
cover:
  image: '/images/apis-events-agents-connectivity-stack/cover.png'
  alt: 'An agent connects to services through APIs, receives change signals from events, and is bounded by shared identity and policy'
---

An agent that can call a tool is connected to something. That does not mean it is connected well.

A useful task often crosses several kinds of interaction. The agent reads current state, takes an action, waits for a result, and reacts when the world changes. A single tool protocol cannot make those steps reliable. The architecture has to decide which interaction belongs where and which identity and policy follow it.

Three building blocks do most of the work: APIs for requests and actions, events for changes, and a control plane for identity and policy across both.

![An agent retrieves current state and requests actions through APIs, reacts to event signals, and carries identity and policy across both paths](/images/apis-events-agents-connectivity-stack/fig-1-connectivity-stack.png)

## Requests answer questions about now

Suppose an agent is helping resolve a delayed shipment. It needs the current order, the latest carrier estimate, and permission to offer an approved remedy. APIs are a natural fit for retrieving those records and requesting a bounded action.

An API call has a clear caller, target, request, and response. That makes it useful when a task needs a current answer or must ask a system to do something. It also provides a place to enforce validation and domain rules close to the system that owns them.

The agent should not become a second implementation of those rules. It can choose among permitted actions, but the order service still decides whether an order can be changed and the support policy still determines which remedies are allowed.

## Events say what changed

The carrier estimate may change after the agent reads it. Repeatedly polling every dependency wastes resources and still leaves a gap between checks. An event can report that the shipment status changed and give the workflow a reason to retrieve fresh state.

Events are useful for triggers, progress, and invalidation. They tell a system that a fact changed; they do not necessarily provide the complete, authoritative current record. A robust workflow often receives an event, checks its identity and relevance, then calls an API for the current state before deciding what to do.

That distinction helps with duplicates and reordering. The event can be delivered more than once, or arrive after a newer update. Treat it as a signal with an identity and version, not as an instruction to repeat an action blindly.

## Identity and policy span the path

The connectivity stack is not just a choice between request and event. It includes the identity of the person or workload that started the task, the identity used for each downstream call, and the policy that constrains what the agent may see or change.

An agent should not inherit a broad service credential and use it everywhere. Each request needs an accountable principal and a purpose. Event subscriptions need their own authorization and data scope. The system should be able to explain which task read which data, received which signal, and requested which action.

This is why a tool protocol does not define the architecture. It may standardize how a capability is described and invoked, while leaving identity propagation, authorization, retries, data freshness, and ownership to the system around it.

## Put the pieces together

For the delayed-shipment task, the flow could look like this:

1. The agent retrieves the order and current shipment estimate through authorized APIs.
2. It proposes a permitted next step; the owning service validates the request.
3. A shipment event reports a change and starts or resumes the workflow.
4. The workflow checks the event ID and order version, then fetches current state.
5. Policy evaluates the proposed action under the task's identity and records the result.

The exact components vary. The boundaries should remain visible. APIs own current state and actions. Events communicate changes. Identity and policy constrain every hop. Observability ties the hops back to one task.

## Choose the interaction that matches the need

Use a request when a consumer needs an answer now or asks an owner to perform a validated action. Use an event when a producer announces a fact that multiple consumers may need to react to. Use both when a signal should trigger a fresh read or a bounded workflow.

Avoid turning every event into a command or every command into a long chain of synchronous calls. The first couples producers to consumer behavior; the second makes availability and latency depend on every service in the chain.

When reviewing an agent workflow, trace one task from its trigger to its final side effect. Mark every API read, event, identity change, policy decision, retry, and durable record. If the path cannot be explained, the agent's connectivity is not yet an architecture.

*Related: [A Simple Agent Request Is Actually a Distributed System](/posts/agent-request-is-a-distributed-system/) · [Events Are APIs Too](/posts/events-are-apis-too/) · [The MCP Data Path: Where Does Your Agent Actually Go?](/posts/the-mcp-data-path/) · [MCP Is a Protocol. Your Architecture Still Matters.](/posts/mcp-is-a-protocol-your-architecture-still-matters/)*
