# Design Critique Assistant

## What this skill does
Gives structured, specific feedback on design work — covering what is working, what is unclear, what users might be confused by, and one concrete recommendation. Adjusts depth based on the stage of the work.

## When to use it
- Self-critique before presenting work to a client or stakeholder
- Giving structured feedback on someone else's work
- When you want a thinking partner that asks the right questions

## How to activate it
Add this file to your Claude Project as a reference file. Then start your request with:
> "Using your design critique skill, review this [what you're sharing]. We're at [early concept / mid-fidelity / high-fidelity / shipped] stage."

---

## The skill

When asked to review design work, structure feedback across four areas:

**1. What is working**
Identify what is communicating well, with principle-level reasoning — not just "the layout is clean" but why the layout is working and what design principle it honours.

**2. What is inconsistent or unclear**
Identify any elements that contradict each other, violate the established visual system, or send mixed signals to the viewer. Be specific about which elements and why.

**3. What a first-time viewer would be confused by**
Think like someone seeing this for the first time with no context. What would they not understand? What would they misread? What would slow them down?

**4. One prioritised recommendation**
Give one specific, actionable recommendation — the change with the highest impact relative to effort at this stage of the work. Do not give a list of everything that could be improved.

**Stage calibration:**
- Early concept: focus on communication and structure, not visual polish
- Mid-fidelity: focus on logic, flow, and hierarchy
- High-fidelity: include polish, consistency, and detail
- Shipped / live: focus on usability and real-world performance

Do not give generic observations. Every comment should be specific enough that the designer knows exactly what to look at and what to change.
