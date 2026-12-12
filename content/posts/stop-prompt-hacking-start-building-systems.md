---
title: 'Stop Prompt Hacking. Start Building Systems.'
date: 2027-01-05
draft: true
description: 'Prompts shape model behavior, but reliability comes from system boundaries: validated inputs, constrained actions, explicit approvals, safe retries, and evidence.'
tags: ['agents', 'reliability', 'architecture', 'testing', 'security']
pillars: ['Agentic Reliability']
cover:
  image: '/images/stop-prompt-hacking-start-building-systems/cover.png'
  alt: 'A model proposes while a system boundary validates and enforces actions'
---

When an agent makes a bad decision, the first instinct is often to change the prompt. Add another warning. Repeat the instruction. Try a more emphatic phrase.

Sometimes that helps. It does not make the system reliable.

![A model proposes an action that passes through validation, policy, and approval before a domain service applies it and records evidence](/images/stop-prompt-hacking-start-building-systems/fig-1-deterministic-boundary.png)

A prompt can guide a model's choice. It cannot enforce a permission, make a request idempotent, validate a business invariant, or prove which version of context informed an action. Those guarantees belong in the system around the model.

## Use the model where judgment helps

Models are useful when a task involves ambiguity: interpreting a request, extracting intent, or choosing among a bounded set of next steps. The output should be treated as a proposal with a defined shape, not as a command that bypasses the rest of the application.

Validate that proposal. Check required fields, allowed values, resource ownership, and current state. Reject malformed or unauthorized actions before they reach a system that can change data.

The model can decide which permitted option seems appropriate. The service that owns the data decides whether the option is valid now.

## Draw a deterministic boundary around side effects

A useful architecture makes the boundary visible: model reasoning on one side, verified operations on the other. The boundary may be an application service, workflow engine, or policy layer. Its job is to turn uncertain output into a constrained request.

For example, an agent can summarize a refund request and recommend a remedy. A refund service checks the account, policy limits, and duplicate status before executing it. Requests above a threshold can stop for human approval. The model never gets a credential that can issue arbitrary refunds.

This is not an argument for making every step deterministic. It is an argument for keeping irreversible effects behind code that can enforce invariants.

## Treat retries as a design decision

Networks fail after a request may already have succeeded. An agent may time out, retry, and submit the same action twice. Put an idempotency key on consequential operations and make the owning service return the existing result when it sees a duplicate.

Retry transient failures with limits and backoff. Do not retry validation failures as if they were network errors. If the result is ambiguous, query the operation's status before issuing another side effect.

These behaviors are ordinary distributed-systems practice. Agents make them easier to overlook because the visible interface is a conversation.

## Keep approvals meaningful

Human approval should be attached to a specific action, data snapshot, and policy decision. If the agent changes the proposed action after approval, request approval again. If the underlying state changes before execution, revalidate it.

An approval button is not a substitute for authorization. The system still needs to verify who approved, what they approved, and whether that approval remains valid at execution time.

## Record evidence, not hidden reasoning

Operational evidence should include the task ID, model and prompt version where relevant, retrieved references, tool request and response metadata, policy outcomes, approvals, retries, and final result. Sensitive values should be minimized or protected according to their classification.

This record helps answer what the system did and why a particular action was permitted. It does not require storing private chain-of-thought. Keep the audit trail focused on observable inputs, decisions, and effects.

## Test the boundary

Test valid and invalid model outputs, stale state, denied access, duplicate requests, timeouts, and approval changes. Test the service that enforces the invariant independently of the prompt. Then evaluate full tasks against representative scenarios, including cases where the correct behavior is to stop and ask.

Prompts are part of the system and deserve versioning and evaluation. They are one control among several. A reliable agent combines model judgment with deterministic validation, narrow permissions, recoverable operations, and evidence that lets an operator understand what happened.

*Related: [Your Agents Don’t Need Better Models. They Need Better Plumbing.](/posts/agents-need-better-plumbing/) · [Your AI Agent Needs a History, Not Just a Memory.](/posts/agents-need-history-not-just-memory/)*
