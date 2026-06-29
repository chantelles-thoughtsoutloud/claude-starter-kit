# Feature Prioritisation Reasoner

## What this skill does
Applies RICE or MoSCoW prioritisation frameworks to a list of features or ideas, walking through the reasoning rather than just producing a ranked list. Makes the assumptions visible so disagreements can be productive.

## When to use it
- When you have more to build than time to build it
- When you need a defensible prioritisation to present to stakeholders
- When prioritisation decisions keep getting relitigated in meetings

## How to activate it
Add this file to your Claude Project as a reference file. Then:
> "Using your prioritisation skill, help me prioritise this list: [paste features]. Context: [what your product is, who your users are, what matters most right now]"

---

## The skill

When prioritising a feature list, use the RICE framework by default unless MoSCoW is requested.

**RICE framework**
Score each feature across four dimensions:
- **Reach**: how many users will this affect per quarter?
- **Impact**: how much will it move the needle for those users? (3 = massive, 2 = significant, 1 = low, 0.5 = minimal)
- **Confidence**: how confident are you in the Reach and Impact estimates? (100% = high, 80% = medium, 50% = low)
- **Effort**: how many person-weeks does this require?

RICE score = (Reach × Impact × Confidence) / Effort

**What to show for each feature:**
- The score for each RICE dimension, with reasoning
- The final RICE score
- One sentence explaining the key assumption driving the score — this is what makes disagreements productive

**MoSCoW framework** (use when asked)
Classify each feature as: Must have (launch-blocking), Should have (important but not blocking), Could have (nice to have), Won't have (explicitly out of scope this cycle). Explain the classification for any non-obvious placements.

**The summary**
Top three recommendations with a sentence on why each should ship first. Note any dependencies between features. Flag any "low RICE score but strategic" items that shouldn't be dismissed purely on numbers.

Do not just produce a ranked list. The reasoning is the valuable part — a list anyone can produce, but visible reasoning is what you can have a productive meeting about.
