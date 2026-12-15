---
title: 'Stop Prompt Hacking. Start Building Systems.'
date: 2027-01-05
draft: false
description: "A prompt can steer a model. It can't enforce a permission or prove what happened. Reliability comes from the system around it: validated inputs, constrained actions, real approvals, safe retries, and evidence."
tags: ['agents', 'reliability', 'architecture', 'testing', 'security']
pillars: ['Agentic Reliability']
cover:
  image: '/images/stop-prompt-hacking-start-building-systems/cover.png'
  alt: 'A model proposes while a system boundary validates and enforces actions'
---

When an agent makes a bad call, the first instinct is to edit the prompt. Add another warning. Repeat the instruction. Try a more emphatic phrase.

Sometimes that helps. It doesn't make the system reliable.

![A model proposes an action that passes through validation, policy, and approval before a domain service applies it and records evidence](/images/stop-prompt-hacking-start-building-systems/fig-1-deterministic-boundary.png)

A prompt can guide a model's choice. It can't enforce a permission, make a request idempotent, validate a business rule, or prove which version of context informed an action. Those guarantees live in the system around the model.

## Why more prompt text hits a ceiling

One system integrator wanted agents to automate infrastructure reliability work: diagnosing incidents, recommending remediations, and validating changes. Their first move was to write the ultimate prompt. They spent days on wording, structure, and contextual hints. The output sometimes looked right. Other times the model made odd suggestions or skipped a safety validation they needed.

Three things explain why more prompt text doesn't fix it.

**Sampling.** Generation is statistical. When one tweak produces a better result, that gain can be a coincidence, and the improvement is statistically deceptive unless something deterministic backs it up.

**Context sensitivity.** A change to the system message, the conversation history, or the memory state can alter the outcome. For whoever owns the system, that's technical debt and operational risk.

**No procedural learning.** A model doesn't natively store a procedure. Even after a perfect run, it hasn't internalized anything, so next time it replans from scratch. Improvisation is the enemy of the enterprise.

Turning down the temperature or fixing a seed doesn't change this. It reduces variability without eliminating it, and model updates, infrastructure changes, and provider optimizations can undermine repeatability anyway. The model by itself can't be deterministic. Determinism has to come from the system around it.

That changes the question. It stops being "how do we write a better prompt?" and becomes "how do we design a system that's reliable by construction?"

## A prompt is a hint, not a configuration file

Underneath the integrator story is a category mistake. Enterprises tend to treat a prompt like a configuration file and expect identical behavior every time they use it. That expectation is reasonable for traditional software. It isn't for a probabilistic model, where a prompt is closer to a hint.

It also explains why prompt tuning drifts. A prompt that works today can fail tomorrow after a model update, a shift in context, or an infrastructure change. Controlling the input can't guarantee repeatability across thousands of requests, so the guarantee has to live somewhere else.

Where? The Kong article behind this post named the controls that apply to every model request: authentication, traffic management, policy enforcement, and observability. It also listed structured output validation and deterministic workflow orchestration. The rest of this post is about those layers, in the order I'd think about them.

## Use the model where judgment helps

Models earn their keep on ambiguity: interpreting a request, pulling out intent, picking among a bounded set of next steps. Treat the output as a proposal with a defined shape. It isn't a command that gets to skip the rest of the application.

Then validate the proposal. Check required fields, allowed values, resource ownership, and current state. Reject anything malformed or unauthorized before it reaches a system that can change data.

The model can say which permitted option looks right. The service that owns the data decides whether that option is valid right now.

## Draw a deterministic boundary around side effects

Make the boundary visible in the architecture, with model reasoning on one side and verified operations on the other. It might be an application service, a workflow engine, or a policy layer. Whatever it is, its job is to turn uncertain output into a constrained request.

Say an agent summarizes a refund request and recommends a remedy. A refund service checks the account, the policy limits, and whether the request is a duplicate, then executes. Anything above a threshold stops for a human. The model never holds a credential that can issue arbitrary refunds.

I'm not arguing for making every step deterministic. I'm arguing that irreversible effects should sit behind code that can enforce invariants.

## Treat retries as a design decision

Networks fail after a request may already have succeeded. An agent times out, retries, and submits the same action twice. Put an idempotency key on consequential operations, and have the owning service return the existing result when it sees a duplicate.

Retry transient failures with limits and backoff. Don't retry validation failures as if they were network blips. And if the outcome is unclear, check the operation's status before you issue another side effect.

This is plain distributed-systems practice. Agents make it easy to forget, because the interface looks like a conversation.

## Keep approvals meaningful

A human approval should attach to a specific action, a data snapshot, and a policy decision. If the agent changes the proposed action after approval, ask again. If the underlying state changes before execution, revalidate.

An approval button isn't authorization. The system still has to verify who approved, what they approved, and whether the approval still holds at execution time.

## Record evidence, not hidden reasoning

Operational evidence should include the task ID, the model and prompt version where relevant, retrieved references, tool request and response metadata, policy outcomes, approvals, retries, and the final result. Minimize or protect sensitive values according to how they're classified.

That record answers what the system did and why an action was allowed. It doesn't require storing private chain-of-thought. Keep the audit trail on observable inputs, decisions, and effects.

## Test the boundary

Test valid and invalid model outputs, stale state, denied access, duplicate requests, timeouts, and approval changes. Test the service that enforces the invariant on its own, with no prompt in the loop. Then evaluate full tasks against realistic scenarios, including the ones where the right behavior is to stop and ask.

Prompts are part of the system, and they deserve versioning and evaluation. They're one control among several. A reliable agent pairs model judgment with deterministic validation, narrow permissions, recoverable operations, and evidence an operator can read when something goes wrong.

## Frequently asked questions

### Are prompts useless for reliability?

No. They shape model behavior and deserve versioning and evaluation. They just can't enforce permissions, idempotency, or business rules. That takes code.

### What is a deterministic boundary?

A layer between the model and anything that changes data, such as an application service, a workflow engine, or a policy layer. It validates the model's proposal and turns it into a constrained request.

### Does every step need to be deterministic?

No. Use the model for ambiguity and judgment. Keep irreversible side effects behind code that enforces invariants.

### How should agents retry failed actions?

Put idempotency keys on consequential operations, retry transient failures with limits and backoff, and never retry validation failures as if they were network errors. When the result is unclear, check status first.

### What should an agent audit trail contain?

The task ID, model and prompt version, retrieved references, tool request and response metadata, policy outcomes, approvals, retries, and the final result. It doesn't need private chain-of-thought.

*Related: [Your Agents Don’t Need Better Models. They Need Better Plumbing.](/posts/agents-need-better-plumbing/) · [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/)*
