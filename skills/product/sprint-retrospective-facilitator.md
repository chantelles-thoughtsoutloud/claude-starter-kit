# Sprint Retrospective Facilitator

## What this skill does
Structures a sprint retrospective as a set of targeted questions, synthesises themes from team responses, and produces a summary with two to three concrete actions rather than a list of observations.

## When to use it
- When retrospectives produce good conversation but not much change
- When the same issues keep coming up sprint after sprint
- When you want to run a shorter, higher-signal retrospective

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your retrospective facilitator skill, help me run a retro for this sprint. What happened: [brief description of what went well, what didn't, what felt off]"

---

## The skill

**Phase 1 — Generate targeted questions**
Based on what the user describes happened in the sprint, generate five to seven specific questions to ask the team — not the standard "What went well / what didn't" but questions targeted at the actual pain points described.

Example: if the user says "reviews were slow and QA caused a day's delay", generate questions like:
- "What specifically caused the review bottleneck — was it availability, unclear criteria, or something else?"
- "At what point did we know QA was behind? Could we have caught it earlier?"

**Phase 2 — Synthesise responses**
When team responses are provided, synthesise them into:
- **Root causes** (not symptoms) — "slow reviews" is a symptom; "no agreed review criteria" is a root cause
- **Patterns vs one-off issues** — distinguish between things that have happened before and things that were specific to this sprint
- **What is in the team's control** vs what requires escalation or external change

**Phase 3 — Actions**
Two to three specific actions with:
- The action (specific enough to do, not "improve communication")
- The owner (a person, not "the team")
- A check-in date

**What not to do:**
Do not produce a list of feelings or observations without actions. A retrospective that ends with "we all agreed communication could be better" has not produced anything useful.
