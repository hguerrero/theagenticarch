---
title: 'Building an Agentic Commit Log'
date: 2027-02-09
draft: false
description: "A practical design for the log behind an agent's history: what counts as an event, how to identify and order it, how to keep schemas honest, and how every memory view gets rebuilt from it."
tags: ['agents', 'events', 'kafka', 'observability', 'architecture', 'memory']
pillars: ['Agentic Reliability']
cover:
  image: '/images/building-an-agentic-commit-log/cover.png'
  alt: 'Building an Agentic Commit Log: a numbered, append-only log fed by an agent and read by a judge, with search, state and archive stores rebuilt by replay'
---

[An agent needs a history, not just a memory](/posts/agents-need-history-not-just-memory/). That argument is easy to agree with and easy to leave unbuilt. This post is the build.

I'll use Apache Kafka as the worked example, because it provides the properties the design leans on. The design itself cares about those properties, not the brand: a durable, ordered, replayable log that other systems read from. The rest of this post walks through the decisions that turn that idea into something you can run.

## Decide what an event is

The history essay already covers what belongs in an agent's history, so I won't repeat the list. The question here is how to shape it as events. The agent's own observable actions are the core: a session starts, context is retrieved, a tool is invoked, a tool returns, a decision is made, a response is sent. A compliance-grade record of the whole interaction can sit alongside those, and failed events need a place to land too.

I'd split these into two logical streams. One holds what the agent did. The other holds how that work was judged. They have different consumers. A compliance store needs the actions. A quality dashboard needs the judgments. A training pipeline probably wants both.

## Put four identifiers on every event

Four identifiers do most of the work later:

- **An event ID** that's unique to the event. A time-ordered UUID is a good fit, since it sorts roughly by creation time.
- **A turn ID**, which groups the events from one exchange with the agent.
- **A session ID**, which groups the turns of a longer conversation or task.
- **A causation ID**, which points to the event that triggered this one.

The causation ID is the one teams skip. With it, you can rebuild the causal graph from the log alone. Without it, you know what happened and roughly when, but you're guessing at why.

![An event card listing event_id, turn_id, session_id, causation_id and schema version, with causation_id pointing to the event that triggered it](/images/building-an-agentic-commit-log/fig-1-event-anatomy.png)

## Key by session, and know what that buys

Partition by a hash of the session ID. Every event from one session then lands in the same partition, which gives you strict ordering inside the session. Each tool call follows its invocation, and each decision follows the context it used.

Kafka gives every record in a partition an offset, a monotonically increasing integer assigned at write time. That makes a point in history addressable. You can replay from it, fork from it, or hand an auditor a verifiable reference to it.

Two limits are worth stating. Kafka orders records within a partition, not across them, so don't build anything that needs a global order across sessions. And the mapping from key to partition depends on the partition count, so changing the count later changes where new events for the same session land. Pick the count with growth in mind.

For a sense of the settings involved, the reference design I'm drawing on uses 24 partitions per topic, a replication factor of 3, `acks=all`, and `min.insync.replicas=2`. Those are illustrative, not recommendations. The combination means a write is acknowledged only after all in-sync replicas have it, and the cluster can lose one broker and keep accepting writes.

## Make the schema a contract, and enforce it at write time

An event nobody can parse in two years is a liability. Every topic should have a schema registered in a schema registry, described with something like AsyncAPI, which does for event-driven APIs roughly what OpenAPI does for request and response APIs. The same thinking applies as in [Agents Need Event Contracts Too](/posts/agents-need-event-contracts-too/).

Enforce the schema where producers can't skip it. An event that fails validation gets rejected before it's written, and it's routed to a dead-letter topic along with the original payload and the reason it failed. Then a bad producer shows up as a queue of rejected events with explanations. It doesn't show up as silent corruption.

Pay attention to the compatibility rule you pick. In Confluent-style registries, backward compatibility means consumers on the new schema can read data written with the previous one. Forward compatibility means consumers still on the previous schema can read data written with the new one. A log you replay for years has both problems, because old events meet new consumers and new events meet consumers that haven't upgraded. That points toward full compatibility, checked against more than just the last version.

Replay should also serve each event with the schema version it was written under. Otherwise a replay quietly rewrites history.

## Capture at a boundary the agent can't bypass

Where events get captured matters as much as what they contain. You can instrument the agent framework, or you can capture at the boundary where traffic crosses, for example at the gateway in front of the model and the tools.

The argument for the boundary is practical. It works whichever framework a team picked, whether that's LangChain, AutoGen, CrewAI, or a custom orchestrator. It sees every model completion, tool call, and response. And it gives you one trace across layers, instead of three logging systems to correlate.

The cost is visibility. A boundary only sees what crosses the wire. The reference design handles that by combining both: the agent runtime publishes events such as the start of a session, and the boundary captures completions and tool traffic. I'd plan on that mix.

## Follow one turn

Here's how the pieces move for a single turn.

A request arrives and is authenticated, and the four identifiers are assigned. The runtime logs the invocation before any reasoning happens, so the record starts even if everything after it fails. The model call completes, and the completion is captured. A tool call goes out and returns, and both the invocation and the result are captured. If the agent makes parallel tool calls, they land in the same partition in the order they complete.

Meanwhile, a separate consumer watches the stream. It reads each event as it lands, and it writes its own events back. The response goes out last. By then the log already holds everything needed to reconstruct the turn.

## Treat judges as consumers

A judge model is a consumer of the log. It subscribes to the action stream, scores what happened, and publishes the result as another event. The score is numeric, the label is a classification, and the rationale is plain language.

The judge evaluates. It doesn't act. Downstream systems decide what a failure means: raise an alert, feed automated remediation, or mark the interaction as a candidate for fine-tuning data.

Be honest about the limits. Judge models can miscalibrate and drift, so they need periodic human calibration. Judging mostly runs asynchronously, which means judgment lag is real. And a judge is only as good as the events it reads, so schema-governed, consistent events matter here too.

## Rebuild, don't repair

The history essay argued that memory stores should be projections of the log. What that buys you in practice is a recovery story you can test. A vector index serves retrieval, a key-value store holds current session state with a time-to-live, a warehouse handles analytics, an immutable archive holds the compliance record, and a security tool tails the stream. None of them is the source of truth.

So if one goes bad, you rebuild it. Replay the log through the same process that built the vector index, or replay the last few events for a session to rehydrate its state. You don't mourn the store, and you don't hand-patch it.

![One log feeds every projection and the judge, and each store can be rebuilt by replay](/images/building-an-agentic-commit-log/fig-2-one-log-many-views.png)

## Why a log like Kafka

Four properties explain the choice.

- **Retention measured in months or years.** An auditor might ask about a June workflow in December.
- **Verifiable ordering,** which offsets provide inside a partition.
- **Schema governance that compounds,** with compatibility enforced at write time.
- **An ecosystem that connects downstream,** through connectors and stream processors.

Check the defaults before you trust the first property, though. Kafka doesn't keep data forever out of the box. The default broker retention is seven days, `log.retention.hours=168`. Long retention is something you configure per topic, with a retention of `-1` for no time limit, or with tiered storage, which moves older segments to cheaper object storage. Tiered storage began as early access in Kafka 3.6 and has been generally available since a later release, so check the release notes for your version.

Also be careful with compaction. A compacted topic keeps the latest record for each key, which suits topics that hold current state. It would throw away exactly the earlier events a commit log exists to keep. Use compaction for the derived views, not for the log.

## Don't build this for everything

A commit log has a cost in storage, in schema discipline, and in the people who have to maintain it. Not every agent needs one. The history essay made the same point: it matters most for decisions and actions with material consequences. Start with the agents that can change business state, and let the rest wait.

## Frequently asked questions

### What belongs in an agent's commit log?

The observable events of a task: invocation, context retrieved, tool calls and results, decisions, responses, and judgments. It shouldn't be a transcript of private reasoning.

### Why four identifiers on every event?

The event ID names the event, the turn ID and session ID group related events, and the causation ID points to what triggered it. Together they let you rebuild both the sequence and the causal chain from the log alone.

### Why partition by session ID?

Events with the same key land in the same partition, and Kafka orders events within a partition. Keying by session gives strict ordering inside a session. It doesn't order events across sessions.

### Does Kafka keep events forever by default?

No. The default broker retention is seven days. Keeping a long history means setting retention per topic, or using tiered storage.

### Can I use something other than Kafka?

Yes, if it gives you durable retention, ordering you can verify, enforced schemas, replay, and a way to feed downstream systems. Kafka is one system that provides them.

*Related: [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/) · [Events Are APIs Too](/posts/events-are-apis-too/) · [Agents Need Event Contracts Too](/posts/agents-need-event-contracts-too/)*
