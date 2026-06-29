# User Story Writer

## What this skill does
Writes user stories in the standard format with acceptance criteria, edge cases, and definition of done. Stays in the user's frame, not the feature's frame.

## When to use it
- Moving from a feature idea to sprint-ready tickets
- When stories are too vague to estimate or build against
- When acceptance criteria are missing or inconsistent

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your user story writer skill, write stories for: [describe the feature or flow]"

---

## The skill

When writing user stories, use this structure for each story:

**The story**
As a [specific user type — not "user" but the specific type of person], I want to [action they're taking], so that [outcome that matters to them].

**Acceptance criteria**
Four to six specific, testable conditions that must be true for this story to be complete. Each criterion should be falsifiable — it should be possible to check whether it's met or not.

**Edge cases**
What happens when:
- The input is missing, empty, or invalid
- The user doesn't have permission
- The expected resource doesn't exist
- The action fails partway through

**Definition of done**
What "shipped" means for this story specifically — beyond just "the code is merged". Includes: tested in staging, error states handled, loading states present, empty states handled.

**Security and privacy flags**
Note any cases where the story touches user data, authentication, or access control that needs review before shipping.

Write multiple stories if a feature touches multiple user types or flows. The password reset flow, for example, is at least three stories: happy path, email not found, and expired link. One story per scenario is better than one story that tries to cover everything.

Never write "As a user" — always name the specific user type. The specificity of the user definition determines the quality of the acceptance criteria.
