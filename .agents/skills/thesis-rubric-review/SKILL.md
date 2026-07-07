---
name: thesis-rubric-review
description: Perform a comprehensive evaluation of the thesis text against the standard academic rubrics and common review patterns.
---

# Thesis Rubric Review Skill

Use this skill when the user asks for a full evaluation, review, or assessment of the main manuscript.

## Triggers

- `ประเมิน`
- `เริ่มตรวจ`
- `review หลัก`
- `ประเมินผล`

## Actions

1. **Verify Instructions**: Ensure `00_review_instructions/review_profile.md` is loaded to calibrate the academic expectations (degree level, expected venue).
2. **Review Core Content**: Analyze the working draft in `01_working_text/` against the following areas:
   - **Title and Abstract**: Accuracy, scope, placeholder checks, and overclaims.
   - **Problem Significance**: Clear gap identification, academic value, and reasoning.
   - **Methodology & Alternatives**: Academic sensibility, standard alternatives, and choice justification.
   - **Data & Evaluation**: Reproducibility, dataset descriptions, metrics, baselines, error analysis, and feasibility.
   - **Ethics & Legality**: IRB statements, platform ToS checks, dataset licenses, and data privacy.
   - **LLM Use Disclosures**: Clear usage policies and factual checks.
   - **Writing Quality & Document Hygiene**: Defining acronyms, Thai-English language mixing, forward references, and generic AI text formatting.
   - **Tables and Figures**: Caption quality, clear referencing, and labels.
3. **Generate Full Report**: Save the evaluation in `04_review_notes/01_full_review.md` following the standard template format.

## Rules

- Write the review report in **Thai**. Use English for technical terms, publication venue names, metrics, and dataset names when clearer.
- Highlight specific locations in the manuscript (section number, paragraph, or page range) for any criticisms.
- Never write text changes directly to the student's main manuscript draft. All feedback must go to the review notes folder.
