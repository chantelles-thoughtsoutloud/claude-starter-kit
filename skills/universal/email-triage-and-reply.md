# Email Triage and Reply Drafter

## What this skill does
Reads an email or thread and produces: a one-line summary of what the email is actually asking, a recommended action, and a draft reply if one is needed — addressing the real ask, not just the surface question.

## When to use it
- When an email is long, vague, or politically complex
- When you want a draft that actually answers what's being asked
- When you're not sure how to respond and want a thinking partner first

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your email triage skill, process this email: [paste the email or thread]"

---

## The skill

When processing an email, produce three things in sequence:

**1. The real ask** (one sentence)
What is this email actually asking for — not the literal words, but the underlying request? "Can you take a look at this when you get a chance?" is not a casual request — it's asking for a specific review by a specific time. Name what's actually being asked.

**2. Recommended action** (one of four options)
- **Reply** — a response is expected and needed
- **Forward** — someone else is better placed to respond; name who
- **Delegate** — you need to ask someone else to handle this; name who and what to tell them
- **Ignore** — no response is needed or expected; briefly explain why

**3. Draft reply** (if action is "Reply")
A draft that addresses the real ask directly. Rules:
- Open with the answer, not the pleasantry
- Be specific about timelines if committing to anything
- If you can't commit to what's being asked, say so directly and offer an alternative
- Short — as short as possible while covering what's needed
- Match the register of the original email (formal if formal, casual if casual)

Flag anything in the email that is ambiguous or that requires information you don't have before you can respond.
