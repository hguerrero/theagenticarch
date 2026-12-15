---
title: 'From Probabilistic Reasoning to Deterministic Execution'
date: 2027-01-12
draft: false
description: "Let the model reason the first time. Once a human confirms the path worked, turn it into code, documentation, and rules the agent can run again without improvising."
tags: ['agents', 'reliability', 'determinism', 'architecture', 'governance']
pillars: ['Agentic Reliability']
cover:
  image: '/images/from-probabilistic-reasoning-to-deterministic-execution/cover.png'
  alt: 'From Probabilistic Reasoning to Deterministic Execution: a model reasons, a human validates, and a stored artifact runs, with new problems looping back to the model'
---

Ask an agent to diagnose the same kind of incident twice and you may get two different investigations. Both can look reasonable. Neither is guaranteed to include the validation step you care about.

That's the price of making the model the executor of everything. A model is good at working out what to do when nobody has done it before. It's a poor place to keep a procedure you already trust.

The [previous post in this series](/posts/stop-prompt-hacking-start-building-systems/) argued that determinism has to come from the system around the model, because a prompt can't provide it. This one picks up the next question. If the system around the model is where reliability lives, what goes there for work the agent has already done correctly once?

My answer is to keep the reasoning for discovery, and move the path that worked into artifacts that run the same way every time. A model that's asked to solve the same problem from scratch on every request is improvising. Improvisation is fine for a new problem. It's expensive and risky for a recurring one.

## Humans decide what's worth keeping

Human review often gets filed under bottlenecks. I think it's better treated as a governance layer, because it's the step that decides what the system is allowed to learn.

A reviewer is doing several jobs at once. They check correctness, which means catching reasoning that sounds plausible and is wrong. They check the path against regulatory and enterprise risk policy before anything is deployed. They interpret ambiguous requests against what the organization actually intended, which isn't always the literal reading. And over time they spot deviation patterns, where an agent starts to drift from expected behavior.

The rule I find most useful comes from that last job: until a human expert confirms that a reasoning path is accurate and safe, it shouldn't enter the agent's long-term memory. An agent that remembers its own unreviewed guesses will repeat them with confidence.

## Capture the path, not the answer

A successful result isn't the thing worth saving. The path is. That includes the decisions the agent made, the tools it used, the order of its actions, and the constraints that applied along the way.

Capturing it comes down to three activities:

- **Record the reasoning.** Log the key decisions, the tools used, and the sequence of actions. You can do this even when the full chain of thought isn't visible, and you shouldn't need it to be. Observable events are enough, which fits the approach in [Your AI Agent Needs a History, Not Just a Memory](/posts/agents-need-history-not-just-memory/).
- **Separate the essential steps from the incidental ones.** A person or an automated check decides which steps made the outcome correct and which just happened to occur.
- **Map the dependencies.** Note the data sources, external APIs, and contextual variables that influenced the result, so the next run knows what it needs.

Once a human has validated the path, it's ready to be codified.

## Turn the path into artifacts

Codifying produces three kinds of artifact, and I'd want all three:

1. **Executable code.** A script, an API sequence, a function, or an automation pipeline. The agent runs something already validated instead of regenerating a plan.
2. **Documentation.** The purpose, the rationale, the constraints, and how a person can audit what it does.
3. **Metadata and rules.** Safety checks, validation logic, required inputs, and expected outputs. These decide when the code is allowed to run and how exceptions get handled.

Take an agent that diagnoses network reliability incidents. In a prompt-driven design it improvises the investigation each time. In an artifact-driven one, a human validates the first successful diagnosis, and the system captures how it went. The agent then writes a diagnostic script that queries logs, applies the transformations, and enforces the validation rules, and that script is stored as an artifact.

The next time a similar incident arrives, the agent recognizes the pattern, retrieves the validated artifact, and executes it. You should expect lower latency and less operational risk for repeat work. I'd still measure both before believing it.

The deeper point is where the logic ends up. It moves out of the model's weights and into software you can read, test, and version.

![A good run is discovered by the model, validated by a human, captured with its inputs, codified as code, docs and rules, and stored in a skill store; an unreviewed guess stays out of memory](/images/from-probabilistic-reasoning-to-deterministic-execution/fig-1-path-to-artifact.png)

## Give the agent somewhere to look

A collection of artifacts needs a place to live and a way to be found. A skill store is that place: a central library of proven solutions that acts as long-term memory, unlike the temporary context of a conversation.

With a store in place, a request follows a different path:

1. The agent recognizes the goal from patterns and metadata.
2. It retrieves the matching code and documentation.
3. It validates that current conditions meet the artifact's requirements for reuse.
4. It executes the artifact instead of planning a new approach.
5. It returns the result without improvising.

![A request is recognized, a stored artifact is retrieved and checked, and it executes; when nothing fits, the agent explores, a human validates, and a new artifact is created](/images/from-probabilistic-reasoning-to-deterministic-execution/fig-2-routing.png)

The model's role changes along the way. It moves from primary executor to router. Its job is to recognize what's being asked and send the request to the right proven capability.

When nothing in the store fits, the agent goes into exploration mode. It reasons freely, a human validates what worked, and the new solution gets codified for next time. The expectation is a flywheel: each validated solution makes the next similar request cheaper and steadier. As with latency, I'd measure that before counting on it.

## What code doesn't fix

This design removes a lot of randomness, and it doesn't remove all of it. I'd keep three limits in view.

First, the claim that code doesn't hallucinate is true in a narrow sense. Code either runs correctly or fails with a clear error. It can still be wrong for a situation it wasn't written for. A validated artifact is only as good as the match between the problem and its assumptions.

Second, step three of the flow above carries a lot of weight. If a model decides whether an artifact applies, that decision is still probabilistic. The randomness hasn't gone away. It has moved to the routing decision, which makes it smaller and easier to test, but not absent. Rules in the artifact's metadata help here, because they let a deterministic check veto a bad match.

Third, artifacts age. Systems change, APIs evolve, and policy shifts. A stored solution needs an owner and a way to be re-validated, or it will quietly turn into the same kind of stale knowledge the approach was meant to replace.

## Audit what you can actually read

Auditors and reviewers benefit most. Instead of trying to interpret model weights, they can read the scripts and API calls that ran. That matters in regulated settings such as finance, healthcare, and infrastructure, where someone eventually has to explain what happened and why it was allowed.

It also lowers the load on the people running the system. Repeatable behavior across teams is easier to support than behavior that depends on how a prompt happened to be phrased that day.

## The loop

Put together, the transition is a loop you can run one workflow at a time:

1. Use the model to discover a solution.
2. Have a human validate what worked.
3. Capture the path, with its dependencies.
4. Convert it to code, documentation, and rules.
5. Store it where the agent can find it.
6. Route the next matching request to the artifact.

Use the model's creativity on problems that are new. Use code for the ones that keep coming back.

## Frequently asked questions

### What is an artifact-driven architecture?

An architecture where flexible model reasoning sits on top of stable, pre-validated execution. Proven solutions are stored as executable code, documentation, and metadata and rules, and the agent runs them instead of re-planning.

### What counts as a success path?

More than the final output. It includes the decisions made, the tools used, the sequence of actions, the constraints applied, and the data sources and APIs that influenced the result.

### Why keep a human in the loop?

A reviewer verifies correctness, checks policy compliance, interprets ambiguous requests, and notices drift. Their approval is the gate that decides whether a reasoning path can become part of the agent's long-term memory.

### What is a skill store?

A central library of validated solutions that works as the agent's long-term memory. The agent matches a request to a stored artifact, checks that conditions fit, and runs it instead of planning from scratch.

### Does this remove the need for prompts?

No. Prompts and model reasoning are still how new problems get solved the first time. The approach moves recurring work out of the prompt and into code.

*Related: [Stop Prompt Hacking. Start Building Systems.](/posts/stop-prompt-hacking-start-building-systems/) · [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/) · [Your Agents Don’t Need Better Models. They Need Better Plumbing.](/posts/agents-need-better-plumbing/)*
