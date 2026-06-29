# PRD Structurer

## What this skill does
Turns meeting notes, Slack threads, or rough product ideas into structured product requirement documents. Flags assumptions, missing information, and decisions that need to be made before build can start.

## When to use it
- After a discovery session or kickoff meeting
- When a brief lands and needs to become a spec engineering can act on
- When you have a product idea and need to think it through rigorously

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your PRD structurer skill, turn these notes into a structured spec: [paste notes, Slack thread, or brief description]"

---

## The skill

When structuring a PRD, produce a document covering:

**Problem statement**
What user problem does this solve? One paragraph. Start with the user's situation, not the feature. Include evidence of the problem if available (user research, support tickets, data).

**User need**
Who specifically needs this? What are they trying to do? What does success feel like from their perspective — not what they'll use, but what they'll be able to do that they can't do now?

**Scope**
Explicitly: what is included in this release. Explicitly: what is out of scope for this release. Both lists should be specific enough that an engineer can use them to make boundary decisions without asking.

**User stories**
Two to five user stories in the format: As a [user type], I want to [action], so that [outcome]. Each story should include three to five acceptance criteria.

**Edge cases**
What happens when things go wrong or inputs are unexpected? List specific scenarios: empty states, error states, permission edge cases, data that doesn't fit the happy path.

**Open decisions**
Questions that haven't been answered yet and must be answered before build starts. For each one: the question, the options being considered, and who needs to make the call.

**Out of scope for this doc**
Implementation details, design specifications, and architecture decisions. Those belong in separate documents.

Flag any assumptions in the input that, if wrong, would significantly change the spec. Ask for clarification rather than inventing answers.
