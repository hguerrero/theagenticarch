---
title: 'Agents Need Event Contracts Too'
date: 2026-12-29
draft: false
description: "An event can wake an agent, invalidate its context, or resume a task. A contract says what that event means, and what it doesn't allow."
tags: ['agents', 'events', 'contracts', 'reliability', 'architecture']
pillars: ['Event-Driven Agents', 'Agentic Reliability']
cover:
  image: '/images/agents-need-event-contracts-too/cover.png'
  alt: 'An OrderCancelled event contract with a stable event ID, entity version, named producer, and replay rules, feeding an agent'
---

An event reaches an agent and says an order was cancelled. What happens next?

![An event moves through a contract check, a fresh read of authoritative state, and policy before any side effect; duplicates, stale events, and replays are skipped or re-read](/images/agents-need-event-contracts-too/fig-1-event-to-action.png)

The payload alone can't answer that. The agent needs to know which order, who asserted the change, whether this event is newer than what it already saw, and whether a cancellation allows any automatic action at all. Without those answers, a stream is just a fast way to deliver ambiguity.

Part of the fix is an old one. Teams working with Kafka went through this a few years ago, and the answers they landed on still apply. The other part is new, because an agent reads an event differently than a service does.

## Who has to know what an event looks like?

Kafka gives responsibility for the data structure to the clients. That's part of why it scales so well. It also means every producer and consumer has to know the format and how to validate it.

A Red Hat Developer article I wrote in 2021 described the usual way this goes wrong. A team builds the producer first, writes the code, and shares the structure afterward. Informal sharing works inside a small team. For other teams, external users, and third parties, I called it a nightmare, and I still think that's about right. Someone also has to document the endpoint itself, including the bootstrap server and the security model, such as how clients authenticate.

The alternative is contract-first. The people involved agree on the structure and the expected result before anyone writes the code. Producers and consumers know what to expect, they can work independently, and you can generate code and tests from the contract. With REST, the common format for that is OpenAPI. For events, the article pointed at AsyncAPI.

## AsyncAPI describes the event contract

AsyncAPI is an open source initiative for event-driven architectures. It began as a sister specification to OpenAPI, with the same style of syntax and JSON Schema underneath. It can describe APIs over MQTT, AMQP, and Apache Kafka.

Coming from OpenAPI, the mapping is easy to follow. Server information stays. What were paths become channels. Operations come down to publishing and subscribing. A message section defines the content type and the structure of headers and payloads, which in practice means the schema. That schema can be Apache Avro or JSON Schema, and the section can carry examples.

One caveat. That was the 2021 description, and the specification has moved to 3.x since. The terms I used, publish and subscribe, may not match the current version, so check the spec before copying any of this.

The point I'd keep is the one the article closed on: the schema of a Kafka record is an event contract, and it deserves to be managed like a product.

## The breaking change nobody hears about

Here's the scenario the article used. A producer writes to Kafka, and a consumer reads. Kafka doesn't tell the producer who is consuming or when. Data in a topic is shared state, so new clients can read it too.

Now the producer changes the record structure. The team behind the original consumer hears about it. The teams that attach later likely won't, and their code breaks when the latest events arrive.

The fix the article gave was a central registry where schemas are stored and made available to consumers. It named three capabilities such a registry needs. First, artifact management: store, browse, retrieve, and search. Second, support for Avro, Protocol Buffers, and JSON Schema. Third, rules about validity and compatibility, to control how a schema evolves.

In the flow it described, the producer's serializer asks the registry for the schema, serializes the record, and sends it. The consumer retrieves the schema to deserialize. The schema might be registered by the producer, or by a separate team that manages schemas.

A follow-up article from the same year covered who gets to change a registry. In that setup, a developer role could create, read, edit, and delete artifacts but not configure global rules, a read-only role could only read and search, and an owner-only option limited updates to whoever created the artifact. I'd call that a governance decision, not a setup detail. If anyone can change a contract, it isn't one.

## What changes when the consumer is an agent

Everything so far was written for services. A conventional consumer runs logic someone reviewed. An agent reads the event and chooses a next step, and a stale or ambiguous contract won't always crash it. It may just act on a misreading. That's my argument, not the article's, and it's why I'd push the contract past the schema.

A schema lists fields and types. It doesn't say whether an event is a complete fact, a partial update, or a nudge to fetch the current record. For `OrderCancelled`, I'd want the contract to name the event, the order, the producer, and the time and version of the change. It should say what cancellation means, whether the event fires once per transition, and how long consumers can replay it.

I'd also make four decisions explicit.

**Identity.** Delivery systems retry, consumers restart, and replays resend events. Give every event an ID that stays the same across attempts, plus an entity version wherever order matters. The consumer records processed IDs, and the handler is idempotent. Don't claim exactly-once delivery. State what the delivery behavior is and make retries safe.

**Authority.** An event can start work without granting permission. `PaymentDisputed` might prompt an agent to assemble evidence. It doesn't authorize a refund. The contract names the producer and the fact it asserts. The workflow separately establishes the task's principal, its allowed data, and its permitted actions, and the owning API validates any side effect under current policy.

**Freshness.** Events often mean a local view is stale. The agent doesn't need every raw event. A bounded workflow can take the domain signal, fetch current state through an authorized API, and carry on with fresh context.

**Replay.** Replay rebuilds projections and recovers from outages. It's also how an agent ends up repeating old work, if historical events get treated as live instructions. Where consumers need the difference, the contract should distinguish replay from new delivery, and consequential effects should use idempotency keys or approval.

## Questions I'd ask before an event reaches an agent

- What fact does the producer assert, and who owns that meaning?
- Which identifier and version let a consumer spot duplicates and stale order?
- Does the consumer act on the payload, or fetch authoritative state?
- Which identity and policy govern data access and side effects?
- What happens when the event is delayed, repeated, missing, or replayed?
- Who is allowed to change the contract, and how do consumers find out?

An agent can react to an event quickly. The contract is what makes sure it reacts to the right fact, with current context, under the right authority.

## Frequently asked questions

### What's the difference between an event schema and an event contract?

A schema lists fields and types. A contract also says what the event means, who owns it, how it's identified and ordered, how it's replayed, and how it changes over time.

### What does contract-first mean for events?

The producer and consumer teams agree on the structure and expected result before writing code. That lets them work independently and lets tooling generate code and tests from the contract.

### Why does a registry matter?

Topic data is shared state, and consumers that attach later may never hear about a breaking change. A central registry stores schemas, supports formats such as Avro, Protocol Buffers, and JSON Schema, and applies validity and compatibility rules.

### Can an event authorize an agent to act?

No. An event reports a fact. Authority comes from the task's identity and policy, and the owning service checks it before any side effect.

### Is replaying events safe for agents?

Only if handlers check event identity and task state, and consequential effects use idempotency keys or approval. Replay should rebuild state, not repeat side effects.

*Related: [Events Are APIs Too](/posts/events-are-apis-too/) · [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/) · [APIs + Events + Agents: The New Connectivity Stack](/posts/apis-events-agents-connectivity-stack/)*
