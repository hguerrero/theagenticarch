---
title: 'You Can’t Build Reliable Agents Without Testing Their Tools'
date: 2027-02-02
draft: false
description: "Agent testing starts with dependable tool contracts and realistic failure behavior. Authorization paths and full task outcomes come after that."
tags: ['agents', 'testing', 'apis', 'events', 'reliability']
pillars: ['Agentic Reliability', 'API Foundation']
cover:
  image: '/images/cant-build-reliable-agents-without-testing-tools/cover.png'
  alt: 'A test ladder progresses from tool contracts through integration and failure checks to full agent tasks'
---

An agent's tool call is an interface call. If that interface is undocumented, unstable, or impossible to exercise safely before deployment, task-level evaluation will be noisy and hard to trust.

Testing the model matters. Testing the tools it relies on is part of the same reliability problem.

![An agent-tool test ladder from contract checks, to integration and failure-path tests, to end-to-end agent scenarios](/images/cant-build-reliable-agents-without-testing-tools/fig-1-test-ladder.png)

## The problem showed up with Kafka first

I wrote about this in 2021, long before agents, in a DZone tutorial on mocking Kafka with Microcks. The starting point was a question every team on an event-driven system ends up asking. Developers were building new applications on Kafka, and sharing across teams, even inside one organization, kept raising the same two questions. What endpoints are available? What does the message look like?

The answer I leaned on was payload examples. They sped up development, which is why I argued that a reliable service for mocking Kafka belonged on an event-driven architecture checklist.

An agent that calls a tool is in the same position as a developer who's new to a topic. It needs to know what's available and what shape the data takes. The difference is that an agent can't walk over and ask.

## Start with the contract, and put examples in it

Event-driven APIs benefit from a contract-first approach, where the contract exists before the service does. Producers and consumers know the endpoint in advance, so they can work independently and deliver faster. It also helps teams, users, and partners collaborate.

For events, the contract format was AsyncAPI. It describes event-driven APIs over messaging technologies such as MQTT, AMQP, and Apache Kafka. It started as a sister specification to OpenAPI, with the same syntax and JSON Schema underneath. The part Kafka developers notice first is the message section, which defines the content type and the structure of a message's headers and payloads. In practice, that's the schema, along with example payloads.

Treat the same idea as the foundation for tool testing. Check that each tool has a stable name, a precise description, defined inputs and outputs, and clear error behavior. Validate that requests and responses match the contract. If the tool wraps an API or an event, test compatibility with that upstream contract too. And include examples. They document the tool for the model, and they give your tests realistic fixtures that someone else already agreed on.

## Generate the mock from the contract

The tool I used in the tutorial was Microcks, an open source, Kubernetes-native platform for API mocking and testing. It began by turning OpenAPI contracts, through Postman collections and SoapUI projects, into live mocks, and grew into a fuller platform. It supports SOAP, REST, and event-driven APIs, and at the time of the article the team was working on AsyncAPI support.

The part that matters for testing is the direction of travel. You write the contract, including examples, in any AsyncAPI editor. Microcks imports it, either from an uploaded file or from a Git repository, and uses the examples to publish events into topics. In my setup it published them on a schedule, every ten seconds by default. A consumer connecting to the live mock sees a realistic payload without waiting for the real producer.

Setup was a few lines of configuration on the operator, enabling the async feature, choosing Kafka as the default binding, and setting the frequency. I won't reproduce it here. That's tutorial detail from 2021, so check the current project documentation before you copy anything.

The reason I'd still recommend the approach is that the mock comes from the contract. Mocks that are hand-written drift from the real service, and a mock that has drifted gives you false confidence. Deriving the behavior from the contract keeps it honest, and you still verify it against the provider's implementation in an integration environment.

## A contract without tooling stays a document

The summary of that 2021 article made a point I'd repeat for tools. Everything we learned from contract-first REST can carry over to Kafka through event-driven APIs, but it takes extra tooling to make the developer's journey easy. A specification that nobody can run against is documentation. It becomes a contract when something imports it, exercises it, and tells you when reality has moved away from it.

That's the gap I'd close for agent tools. Put the tool definition, with its examples, in a repository. Let a mock be generated from it, and let a check fail when the real service stops matching. Then the people who own the tool find out before the agent does.

## Exercise failures and permissions

The tutorial was about the happy path: example payloads on a topic. An agent needs more than that, and this part is my extension, not something the article covered.

The happy path is one behavior out of many. Test denied access, missing resources, invalid fields, rate limits, timeouts, duplicate requests, partial failures, and stale versions. Confirm that errors are specific enough for the workflow to recover without exposing secrets or internals.

Authorization tests should cover what the agent can do and what it can't, under different identities and scopes. For side effects, test idempotency, and test what happens when a client times out after the service already completed the operation.

## Evaluate the whole task

Once the tools are stable, run representative tasks through the agent. Does it choose the right capability? Supply valid arguments? Handle errors? Ask for approval when it should, and stop when the evidence isn't enough?

Keep tool correctness separate from agent quality. If a task fails because the mock returned an impossible response, fix the test environment. If the tool contract is sound and the agent still picks an unsafe action, adjust the workflow, instructions, policy, or evaluation set, then rerun.

## Keep tests connected to change

Run contract and policy checks when tool definitions change. Run integration tests when an upstream service changes. Run a focused task suite when prompts, model configuration, or workflow logic change. When something fails and you fix it, keep it as a regression case.

The progression is contract checks, then integration and failure-path checks, then end-to-end scenarios. Each layer catches a different class of problem. Stack them and you can improve the agent without treating every deployment as an experiment on production users.

## Frequently asked questions

### Why test tools before testing the agent?

An agent's tool call is an interface call. If the interface is unstable or untestable, task-level results are noisy, and you can't tell whether the model or the tool failed.

### What should a tool contract test cover?

A stable name, a precise description, defined inputs and outputs, and clear error behavior, plus compatibility with any upstream API or event contract the tool wraps.

### Where can a mock come from?

From the contract itself. In my 2021 example, an open source platform imported an AsyncAPI document and published the examples in it to Kafka topics on a schedule, so consumers could see realistic payloads before a real producer existed.

### Are mocks good enough?

For repeatability, yes, if they're derived from the contract and verified against the real provider in an integration environment. A drifting mock gives false confidence.

### Which failures should be tested?

Denied access, missing resources, invalid fields, rate limits, timeouts, duplicates, partial failures, stale versions, and a client timing out after the service finished.

### How do you separate tool bugs from agent bugs?

Test the tool layer first. If a task fails because a mock returned an impossible response, fix the environment. If the contract is sound and the agent still chooses badly, adjust the workflow, instructions, policy, or evaluation set.

*Related: [Agents Need Event Contracts Too](/posts/agents-need-event-contracts-too/) · [Stop Prompt Hacking. Start Building Systems.](/posts/stop-prompt-hacking-start-building-systems/) · [MCP Servers Are the New Integration Sprawl](/posts/mcp-servers-are-the-new-integration-sprawl/)*
