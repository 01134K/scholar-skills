---
name: thesis-readiness
description: Extract the document map, create a thesis review profile, and identify critical missing files or information.
---

# Thesis Readiness Skill

Use this skill when the user asks to check the readiness of their thesis or prepare instructions based on current workspace files.

## Triggers

- `เตรียม instruction จากงานปัจจุบัน`
- `เช็กความพร้อม`
- `ตรวจความพร้อมเอกสาร`
- `readiness check`

## Actions

1. **Scan Workspace**: Read files in `01_working_text/` and `input/`. If the workspace uses LaTeX, find the root `.tex` file and track all files included via `\input{}` or `\include{}`.
2. **Establish Profile**: Infer academic field, subfield, degree level (e.g., Master's, Ph.D., manuscript type), and target publication venue.
3. **Verify Vital Inputs**: Ensure the presence of:
   - Problem statement
   - Objectives / Research Questions
   - Results / Baselines
   - Bibliography
4. **Generate Documentation**: Create or update the following files in `00_review_instructions/`:
   - `00_review_instructions/review_profile.md`: Basic metadata, keywords, degree level, and expected venue.
   - `00_review_instructions/document_map.md`: Map of sections, LaTeX input structure, and brief summaries of each section.
   - `00_review_instructions/review_scope.md`: Focus areas for the review (e.g., methodological correctness, writing style, reference validity).
   - `00_review_instructions/missing_inputs.md`: Clear bullet list of crucial pieces of information or files that are missing, categorized as "Critical" (Blocking), "Should Have" (Important), or "Optional" (Nice-to-have).

## Rules

- Do not hallucinate or assume facts. If information is not in the text, mark it as `missing input` in `missing_inputs.md`.
- Label all missing items with reasoning (e.g., why a missing BibTeX file prevents reference quality auditing).
