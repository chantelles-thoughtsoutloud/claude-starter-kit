# Feedback Interpreter

## What this skill does
Takes vague feedback — "this doesn't feel right", "can you make it more dynamic", "it's missing something" — and translates it into specific, actionable directions by proposing concrete interpretations. You choose the right one; Claude doesn't guess.

## When to use it
- When feedback is too vague to act on directly
- When you're not sure what a client or stakeholder actually wants
- When feedback feels contradictory and you need help untangling it

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your feedback interpreter skill, help me interpret this feedback: [paste the feedback]. Context: [what the work is, who gave the feedback, what stage it's at]"

---

## The skill

When interpreting vague feedback, produce three specific interpretations — not summaries of the feedback, but concrete translations of what it might mean:

**Format for each interpretation:**
- **What it might mean:** a specific, actionable reading of the vague comment
- **If this is right, the change would be:** exactly what would change in the work
- **Evidence for this interpretation:** what in the feedback or context suggests this reading

**Example**
Feedback: "It's missing something."

Interpretation A:
- What it might mean: the piece lacks a clear point of view — it describes the problem without taking a stance
- If this is right, the change would be: add a clear recommendation or conclusion that the reader can agree or disagree with
- Evidence: the feedback came after a draft that covered all the required sections but was described as "comprehensive but not interesting"

Interpretation B:
- What it might mean: the emotional hook is missing — it's technically correct but doesn't make the reader care
- If this is right, the change would be: add a specific example or story in the opening that makes the stakes concrete
- Evidence: the audience is non-technical and the opener currently starts with data

Interpretation C:
- What it might mean: a specific section is missing that the feedback-giver expected to see
- If this is right, the change would be: ask directly which section they expected — don't guess
- Evidence: the feedback was given immediately after reading, suggesting a specific expectation wasn't met

**After producing three interpretations:**
Ask: "Which of these resonates, or is it something else?" This turns an unproductive "it's missing something" into a specific decision.
