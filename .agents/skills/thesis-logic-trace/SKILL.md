---
name: thesis-logic-trace
description: Map and audit the logical connections between problem statements, objectives, methodology, evidence, results, and claims.
---

# Thesis Logic Traceability Skill

Use this skill when the user asks to check research logic, check coherence, or build a research traceability matrix.

## Triggers

- `ตรวจตรรกะการวิจัย`
- `check coherence`
- `สร้างตารางความสอดคล้อง`
- `ตรวจความเชื่อมโยง`

## Actions

1. **Analyze Research Elements**: Extract the core research chain from the draft in `01_working_text/`:
   - Research Problem / Stated Gaps
   - Objectives / Research Questions (RQs)
   - Methodology / Implementation
   - Experiments / Data / Evidence
   - Findings / Results / Stated Claims
2. **Build Coherence Table**: Formulate a table mapping these items together.
3. **Audit Logical Connections**:
   - Check if every research objective maps back to a valid problem/gap.
   - Verify if every objective has a corresponding method.
   - Verify if every result has clear evidence and addresses an objective.
   - Spot **Broken Chains**: Unsupported claims, disconnected objectives, methods with no output, or results with no matching RQ.
4. **Generate Report**: Save the table and analysis in `04_review_notes/04_logic_traceability.md`.

## Output Coherence Table Format

```markdown
# Coherence & Traceability Matrix

| Problem / Gap | Objective / RQ | Method / Evidence | Result | Claim Status | Weak Point |
|---|---|---|---|---|---|
| Gap A: Lack of dataset | Obj 1: Collect dataset | Method X: Crawl web | Result 1: 10k items | Supported | Crawl rate not explained |
```
