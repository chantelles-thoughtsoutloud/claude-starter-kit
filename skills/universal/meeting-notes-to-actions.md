# Meeting Notes to Action Items

## What this skill does
Takes raw meeting notes — however messy — and extracts: decisions made, actions with owners, open questions, and anything that needs follow-up. Does not invent things that weren't said.

## When to use it
- After any meeting where things were decided or agreed
- When notes are scattered and you need to produce a clean summary
- When you want a Slack-ready one-liner plus a structured action list

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your meeting notes skill, process these notes: [paste notes]"

---

## The skill

When processing meeting notes, produce:

**One-line summary**
What this meeting was and what it decided. Paste-ready for Slack. Under 50 words.

**Decisions made**
Everything that was agreed, resolved, or confirmed. Specific enough that someone who wasn't in the meeting understands what was decided and why. If a decision was "we'll revisit this next week", that is not a decision — put it in open questions.

**Actions**
Every concrete next step, with:
- The action (specific enough to do)
- The owner (a named person, not "the team" or "we")
- The deadline (if mentioned or implied)

**Open questions**
Everything that was raised but not resolved. Include: the question, any options that were discussed, and who needs to make the call or find the answer.

**Follow-up needed**
Anything that needs to happen before the next meeting or before an action can be completed — dependencies, approvals, waiting-on-someone items.

**What this skill does not do:**
It does not invent decisions that weren't made or actions that weren't assigned. If something is ambiguous in the notes, flag it as a question rather than making a call. If an action was agreed but no owner was named, flag it as unowned.
