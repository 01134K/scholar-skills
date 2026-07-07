---
name: thesis-action-state
description: Summarize all blocking items into a prioritized student action checklist and update the resumable review state.
---

# Thesis Action State Skill

Use this skill when the user asks to compile a checklist, summarize actions, check state, or update progress.

## Triggers

- `สรุปการแก้ไข`
- `อัปเดตสถานะแก้ไข`
- `check state`
- `สรุปผลแก้ไข`

## Actions

1. **Scan Prior Reviews**: Inspect `04_review_notes/01_full_review.md` and `04_review_notes/02_reference_audit.md` to collect all blocking issues, required changes, and warnings.
2. **Prioritize Actions**: Categorize issues into:
   - **High Priority** (Blocking academic correctness, e.g., missing validation, mismatch objectives, ethical risks).
   - **Medium Priority** (Formatting, weak references, literature review structures).
   - **Low Priority** (Language typos, defined acronyms, styling).
3. **Generate Action Checklist**: Save as `04_review_notes/03_student_action_checklist.md` using the standard interactive checklist template.
4. **Log Review State**: Save the session state in `04_review_notes/99_review_state.md`. Include:
   - What was reviewed in this session.
   - Completed action points.
   - Pending action points.
   - Suggested next prompt command to continue.

## Resuming Reviews

When the user triggers a review using:
`ประเมินต่อจาก 04_review_notes/99_review_state.md`
The agent must load `99_review_state.md`, read the remaining tasks, and continue evaluations from there instead of starting a full analysis from scratch (unless `ประเมินใหม่ทั้งหมด` is explicitly requested).
