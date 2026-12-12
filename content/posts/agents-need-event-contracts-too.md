---
title: 'Agents Need Event Contracts Too'
date: 2026-12-29
draft: true
description: 'An event can wake an agent, invalidate stale context, or resume a task. Contracts make those triggers understandable, replayable, and safe to act on.'
tags: ['agents', 'events', 'contracts', 'reliability', 'architecture']
pillars: ['Event-Driven Agents', 'Agentic Reliability']
---

An event reaches an agent and says an order was cancelled. What should happen next?

![An event product with a versioned contract, clear ownership, access controls, and observability](/images/events-are-apis-too/fig-2-event-product.png)

The payload alone cannot answer. The agent needs to know which order, who asserted the change, whether this event is newer than the state it already saw, and whether cancellation permits any automatic action. Without those guarantees, a stream is just a fast way to deliver ambiguity.

Event contracts are often discussed as schema agreements between producers and consumers. Agentic systems need that agreement, plus clear semantics for identity, ordering, replay, and authority.

## A schema is only the beginning

A schema tells a consumer which fields may appear and what types they have. It does not necessarily explain whether an event is a complete fact, a partial update, or a notification that the consumer should fetch the current record.

For `OrderCancelled`, the contract should identify the event, the order, the producer, the time and version of the change, and the meaning of cancellation. It should state whether the event is emitted once per transition, how compatible changes are made, and how long consumers can replay it.

Those details matter to ordinary services. They matter more when a model interprets event descriptions and chooses what to do with them.

## Give every event a stable identity

Delivery systems may retry. Consumers may restart. A replay may send the same event again. Every event therefore needs an identifier that remains stable across delivery attempts, along with an aggregate or entity version where ordering matters.

The consumer can record processed IDs and make its handler idempotent. Before taking a consequential action, it can compare the event version with current state. If the event is old, duplicated, or out of sequence, the task can safely ignore it or retrieve the authoritative record.

This does not require pretending that a distributed system has exactly-once delivery. State the delivery behavior, make retries safe, and design effects so that repeating a request does not repeat the business outcome.

## Separate a trigger from authority

An event can start work without granting permission to do anything. Receiving `PaymentDisputed` may prompt an agent to assemble evidence. It does not authorize a refund, disclose unrelated customer data, or override the payment service's decision.

The contract should name the producer and the asserted fact. The workflow should separately establish the task's principal, allowed data, and permitted actions. Before a side effect, the owning API validates the request under current policy.

That boundary prevents an event description from quietly becoming an authorization rule. Events communicate facts; policy and domain services decide what those facts allow.

## Make context freshness explicit

Agents commonly work from retrieved context that can become stale. Some events should invalidate a cached projection or tell a running task to re-evaluate its plan. The contract should identify which entity changed and provide enough version information to detect whether a local view is behind.

The agent does not need every raw event. A bounded workflow can receive a domain signal, fetch the current state through an authorized API, and continue with fresh context. That keeps the event stream from becoming an unfiltered prompt feed.

## Design replay as a recovery path

Replay helps rebuild projections and recover after outages. It can also cause an agent to repeat old work if historical events are treated as live instructions.

Contracts should distinguish replay from new delivery where consumers need that difference. Handlers should check task state and event identity, and consequential effects should use idempotency keys or explicit approval. A replay should reconstruct what was known; it should not silently recreate every side effect.

## Review the contract with the workflow

For each event that can reach an agent, answer these questions:

- What business fact does the producer assert, and who owns that meaning?
- What identifier and version let a consumer detect duplicates and stale order?
- Does the consumer act on the payload, or fetch authoritative state?
- Which identity and policy govern data access and side effects?
- What happens when the event is delayed, repeated, missing, or replayed?
- How are schema and semantic changes introduced and retired?

These are not extra ceremony around a stream. They are the terms that let independent producers, consumers, and agent workflows change without surprising one another.

An agent can react quickly to an event. A contract makes sure it reacts to the right fact, with current context, under the right authority.

*Related: [Events Are APIs Too](/posts/events-are-apis-too/) · [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/) · [APIs + Events + Agents: The New Connectivity Stack](/posts/apis-events-agents-connectivity-stack/)*
