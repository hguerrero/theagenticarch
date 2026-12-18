---
title: 'AAIF Boston: Sandboxes, Software Factories and the Year of the Human'
date: 2026-12-17
draft: false
description: 'Recap of the Agentic AI Foundation meetup in Boston: a talk on giving each AI agent its own sandbox, and a panel on developer communities in the age of AI.'
tags: ['aaif', 'agents', 'sandboxing', 'kagent', 'community', 'developer-relations']
pillars: ['Agentic Infrastructure']
cover:
  image: '/images/aaif-boston-meetup-recap/aaif-boston-kagent.jpg'
  alt: 'Speaker presenting a Building with kagent slide at the AAIF Boston meetup'
---
*Notes from the Agentic AI Foundation meetup in Boston, run with CMX Connect Boston and hosted by Microsoft NERD.*

Boston showed up on Wednesday night. The Agentic AI Foundation (AAIF) meetup, run together with CMX Connect Boston, brought builders, pizza and a lot of conversation to a classroom at Microsoft NERD. The agenda had two parts: Nikolai's talk on the state of AI for developers, and a panel on developer communities in the age of AI. The talk was about agents. The panel was about people. They fit together better than I expected: once the build step is fast, the humans around it become the constraint.

![Networking before the talks at AAIF Boston](/images/aaif-boston-meetup-recap/aaif-boston-networking.jpg)

## The state of AI for developers: the build got fast, review didn't

The first session came from Nikolai, who runs AI enablement at InterSystems (governance, tooling, access and rollouts). He walked through what 2026 looked like inside a company that has pushed hard on agentic development. These are his numbers for InterSystems:

- Agentic developers grew from about 70 in January to roughly 700 monthly active users by December.
- Productivity is up 43% when normalized for ticket complexity. He was careful to say he doesn't love counting Jira tickets.
- A Jira ticket that took 39 days now takes 6. The build phase used to be 90% of that time and now takes under a day. The bottleneck is code review.

### One agent, one sandbox

Agents now behave more like a population than individuals: teams spin up 10 to 30 of them in parallel. That exposes two problems. Tool-calling can be inconsistent from run to run, even on identical tasks. And agents that share a single sandbox overwrite each other's data, tests and Git commits.

The fix he described is an independent sandbox per agent: an isolated pod for each task, one agent seeded per sandbox, and a top-level agent that correlates the results. The same idea showed up on the slides as a shared cart versus three independent carts.

![Slide: give each agent its own sandbox](/images/aaif-boston-meetup-recap/aaif-boston-sandbox.jpg)

The deck's chapter on this was titled "Building with kagent". He extended it into a "software factory": a pipeline from a signal (say, a support email) to a reproduced error, a fix, tests and a proposed change, with parallel workers each in their own sandbox. A human-gated review stays in place in regulated industries, and gradual releases with rolling versions and canaries add a lot of value on top. The worked example on the slides ended with exactly that: approve one reviewed fix, start with a few customers, expand, and roll back if the numbers look wrong.

### Looking ahead to 2027

His forecast: the review bottleneck gets worse because build velocity outpaces reviewer capacity, AI-assisted code review ("fight fire with fire") becomes necessary, and agents earn more autonomy for routine upgrades, patching and non-critical deployments. He also warned about cognitive surrender. Developers know about half of the AI-written code in their repos versus about two thirds of their own. InterSystems uses a "whiteboard test": if the developer can't explain what the AI did, it doesn't ship.

The Q&A covered career paths (frame AI as "yes, and" so teams can finally take on the backlog they used to decline), formal verification with Lean and Rocq, and where the physical world, especially materials science and biology, could benefit from parallel sandbox workflows.

## Panel: what changes for developer communities

The panel brought together people from Google Cloud, HubSpot, InterSystems and Cloudinary, moderated by Amanda Lewis of Google Cloud. Five points stood out.

**Hackathons are back.** AI removes many old debugging bottlenecks, so hackathon projects now reach a level of vision and complexity that was out of reach before. One panelist said their creators' hackathon projects have grown more complex, more useful and better looking over the past year.

**Agents are now a discovery channel.** InterSystems reworked how its community content shows up for agents, and updated llm.txt and robots.txt across its sites. If an agent can't find your docs, a growing share of developers won't either.

**Opinionated guides define "good".** Developers can build something in a hundred thousand ways. Builder relations teams (the new name many DevRel teams are adopting as AI widens who can build) are responsible for giving a reasoned opinion on the right path. Tutorials should explain the what and the why and leave the developer as architect.

**The bottleneck is moving.** It has shifted from writing code to reviewing it, and security, deployment and release are next. Architecture knowledge, understanding why systems behave as they do, is the durable skill. The panel also coined a "slop czar" for whoever sets the standard against AI filler passed off as work, and discussed how cognitive offloading puts a tax on reviewers. Suggested responses: set explicit expectations, decouple worth from volume of output, and bring back old tools like the oral follow-up.

**Community is the antidote to isolation.** AI can isolate learners. The panelists' answer was to bring people back together: community heroes and team contests at InterSystems, and a "Builder Bar" at HubSpot's Unbound conference with low-barrier, drink-in-hand stations that drew everyone from newcomers to 25-year senior engineers.

![Panel on developer communities in the age of AI at AAIF Boston](/images/aaif-boston-meetup-recap/aaif-boston-panel.jpg)

## 2027: the year of the human

The panel's predictions for next year were about taste and critique: just because you can build it doesn't mean you should, and community is how you find out what has staying power. Their parting advice was simple: celebrate people, slow down, and meet more humans in person.

That is the part I'm keeping. We spend a lot of time on protocols, gateways and sandboxes for agents. The humans around those systems still need places to compare notes.

## Thank you

Thanks to the Agentic AI Foundation and CMX Connect Boston for organizing, to JetBrains (licenses for attendee giveaways), O'Reilly (a 30-day learning trial for the community) and CMX/Bevy (swag for the speakers), and to Microsoft NERD for hosting.

Want to join the next one? Follow the Agentic AI Foundation for upcoming meetups.
