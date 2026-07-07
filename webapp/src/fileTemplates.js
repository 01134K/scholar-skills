export const AGENTS_MD_CONTENT = `# Thesis Review Workspace Instructions

When the user says \`ประเมิน\`, review this workspace and create review notes before editing any thesis/manuscript source.

## Files

- If files are mixed in \`00_inbox/\`, organize them first when the user says \`init workspace จากไฟล์รวม\`.
- Use the latest thesis/manuscript version in \`input/\` unless asked to compare versions.
- Load \`00_review_instructions/\` first. If profile/map/scope files are missing or stale, create them from the current workspace before full review.
- Use readable text from \`01_working_text/\` for review and citation of locations.
- Use references from \`02_references/bib/\`, PDFs from \`02_references/pdf/\`, PDF extraction notes from \`02_references/extracted_md/\`, and official pages from \`02_references/official_pages/\`.
- Use evidence/results from \`03_results/\`.
- Write outputs to \`04_review_notes/\`.
- Use prompts and templates from \`prompt_pack/\` if available.

## Init Workspace

When the user says \`init workspace จากไฟล์รวม\`, inspect \`00_inbox/\`, create missing folders, and copy files to the likely target folders. Do not delete originals in \`00_inbox/\`.

- latest thesis/manuscript drafts -> \`input/v02_revised/\`
- older/original drafts -> \`input/v01_original/\`
- readable \`.tex\`, \`.md\`, \`.txt\` thesis text -> \`01_working_text/\`
- \`.bib\`, \`.ris\`, \`.enw\`, reference lists -> \`02_references/bib/\`
- paper/reference PDFs -> \`02_references/pdf/\`
- DOI/publisher/official abstract pages -> \`02_references/official_pages/\`
- datasets, tables, figures, logs, scripts, metrics, baselines, result evidence -> \`03_results/\`

Create or update \`00_review_instructions/file_inventory.md\`. If uncertain, leave the file in \`00_inbox/\` and mark \`needs classification\`.

## Instruction Folder

When the user says \`เตรียม instruction จากงานปัจจุบัน\`, create or update only the instruction folder files below. Do not create full review notes yet.

Before full review, create or update:

- \`00_review_instructions/review_profile.md\`
- \`00_review_instructions/document_map.md\`
- \`00_review_instructions/review_scope.md\`
- \`00_review_instructions/missing_inputs.md\`

If the current work is LaTeX, find the root \`.tex\`, follow \`\\input{}\` and \`\\include{}\` as needed, and identify bibliography files. Do not edit source files while preparing instruction files.

## Outputs

Create or update:

- \`04_review_notes/00_inventory.md\`
- \`04_review_notes/01_full_review.md\`
- \`04_review_notes/02_reference_audit.md\`
- \`04_review_notes/03_student_action_checklist.md\`
- \`04_review_notes/99_review_state.md\`

## Rules

- Do not invent citations, DOI, venue ranking, paper metadata, results, IRB/legal requirements, or claims.
- Fill \`00_review_instructions/\` from workspace evidence only. Mark unavailable facts as \`missing input\`.
- If you scan a reference PDF, save one Markdown extraction note per PDF in \`02_references/extracted_md/\` before using it to fill BibTeX metadata or \`abstract\`.
- Mark missing information as \`missing input\`.
- If \`04_review_notes/99_review_state.md\` exists, continue unfinished items only unless the user says \`ประเมินใหม่ทั้งหมด\`.
- Do not edit source thesis files unless the user explicitly asks for a revision pass after review notes exist.
`;

export const CLAUDE_MD_CONTENT = `# Thesis Review Workspace Instructions

When the user says \`ประเมิน\`, review this workspace and create review notes before editing any thesis/manuscript source.

## Files

- If files are mixed in \`00_inbox/\`, organize them first when the user says \`init workspace จากไฟล์รวม\`.
- Use the latest thesis/manuscript version in \`input/\` unless asked to compare versions.
- Load \`00_review_instructions/\` first. If profile/map/scope files are missing or stale, create them from the current workspace before full review.
- Use readable text from \`01_working_text/\` for review and citation of locations.
- Use references from \`02_references/bib/\`, PDFs from \`02_references/pdf/\`, PDF extraction notes from \`02_references/extracted_md/\`, and official pages from \`02_references/official_pages/\`.
- Use evidence/results from \`03_results/\`.
- Write outputs to \`04_review_notes/\`.
- Use prompts and templates from \`prompt_pack/\` if available.

## Init Workspace

When the user says \`init workspace จากไฟล์รวม\`, inspect \`00_inbox/\`, create missing folders, and copy files to the likely target folders. Do not delete originals in \`00_inbox/\`.

- latest thesis/manuscript drafts -> \`input/v02_revised/\`
- older/original drafts -> \`input/v01_original/\`
- readable \`.tex\`, \`.md\`, \`.txt\` thesis text -> \`01_working_text/\`
- \`.bib\`, \`.ris\`, \`.enw\`, reference lists -> \`02_references/bib/\`
- paper/reference PDFs -> \`02_references/pdf/\`
- DOI/publisher/official abstract pages -> \`02_references/official_pages/\`
- datasets, tables, figures, logs, scripts, metrics, baselines, result evidence -> \`03_results/\`

Create or update \`00_review_instructions/file_inventory.md\`. If uncertain, leave the file in \`00_inbox/\` and mark \`needs classification\`.

## Instruction Folder

When the user says \`เตรียม instruction จากงานปัจจุบัน\`, create or update only the instruction folder files below. Do not create full review notes yet.

Before full review, create or update:

- \`00_review_instructions/review_profile.md\`
- \`00_review_instructions/document_map.md\`
- \`00_review_instructions/review_scope.md\`
- \`00_review_instructions/missing_inputs.md\`

If the current work is LaTeX, find the root \`.tex\`, follow \`\\input{}\` and \`\\include{}\` as needed, and identify bibliography files. Do not edit source files while preparing instruction files.

## Outputs

Create or update:

- \`04_review_notes/00_inventory.md\`
- \`04_review_notes/01_full_review.md\`
- \`04_review_notes/02_reference_audit.md\`
- \`04_review_notes/03_student_action_checklist.md\`
- \`04_review_notes/99_review_state.md\`

## Rules

- Do not invent citations, DOI, venue ranking, paper metadata, results, IRB/legal requirements, or claims.
- Fill \`00_review_instructions/\` from workspace evidence only. Mark unavailable facts as \`missing input\`.
- If you scan a reference PDF, save one Markdown extraction note per PDF in \`02_references/extracted_md/\` before using it to fill BibTeX metadata or \`abstract\`.
- Mark missing information as \`missing input\`.
- If \`04_review_notes/99_review_state.md\` exists, continue unfinished items only unless the user says \`ประเมินใหม่ทั้งหมด\`.
- Do not edit source thesis files unless the user explicitly asks for a revision pass after review notes exist.
`;

export const README_MD_CONTENT = `# Thesis Review Workspace

ชุดกระเป๋าโครงร่าง Workspace สำเร็จรูปสำหรับจัดการไฟล์ตรวจวิทยานิพนธ์ร่วมกับ AI Agent

## วิธีใช้งานเบื้องต้น
1. วางไฟล์ดิบหรือร่างวิทยานิพนธ์ปัจจุบันทั้งหมดไว้ที่โฟลเดอร์ \`00_inbox/\`
2. เรียกใช้ AI Agent (เช่น Antigravity หรือพิมพ์รันเอเจนต์ใน terminal)
3. พิมพ์สั่ง Trigger คำว่า \`init workspace จากไฟล์รวม\` เพื่อให้เอเจนต์สแกน จัดเรียงไฟล์ และทำรายงานสารบัญตั้งต้น
4. กรอกข้อมูลเพิ่มเติมในไฟล์ \`00_review_instructions/00_context_notes_TEMPLATE.md\` (เฉพาะส่วนที่คุณทราบ) เพื่อให้เอเจนต์ calibrate เกณฑ์ประเมินได้อย่างเหมาะสม
5. เริ่มพิมพ์คำสั่ง \`ประเมิน\` หรือ \`ตรวจอ้างอิง\` เพื่อเริ่มต้นสแกนและประเมินงานวิจัยของคุณ
`;

export const CONTEXT_NOTES_TEMPLATE_CONTENT = `# Context Notes

ไฟล์บันทึกบริบทและเป้าหมายการตรวจ ให้กรอกข้อมูลเท่าที่ทราบ เพื่อคาลิเบรตเกณฑ์ประเมินของเอเจนต์

- ชื่อผู้เขียน:
- ระดับงาน: (ตรี / โท / เอก)
- สาขา / subfield:
- สถานะเอกสาร: (ร่างแรก / พร้อมสอบ / แก้เล่ม)
- target venue หรือ publication category:
- deadline:
- สิ่งที่อยากให้เน้น:
- สิ่งที่ยังไม่ต้องตรวจ:
- ข้อจำกัดพิเศษ:
`;

export const FULL_REVIEW_TEMPLATE_CONTENT = `# Full Thesis / Manuscript Review Template

ไฟล์รายงานผลตรวจเต็มรูปแบบ ที่ถูกสร้างขึ้นจริงโดย AI Agent หลังจากการประเมินเชิงลึกเสร็จสิ้น

## Executive Summary

- Overall readiness:
- Blocking issues:
- Most urgent next action:

## Required Missing Inputs

| Missing input | จำเป็นมาก / ควรมี / ไม่จำเป็นในรอบนี้ | Why it matters | Where to get it |
|---|---|---|---|
|  |  |  |  |

## Field-Level-Venue Calibration

- Field/subfield:
- Degree level:
- Target venue or venue category:
- Expected contribution level:

## Title and Abstract

- Alignment:
- Overclaim / underclaim:
- Suggested fixes:

## Problem Significance

- Problem clarity:
- Research gap:
- Value / weight of the problem:

## Literature Review and Reference Quality

- Synthesis quality:
- Missing citation families:
- Weak / replaceable references:
- Direct prior work:
- Cross-domain support:

## Objective-Problem-Result Traceability

| Problem | Objective/RQ | Method/Evidence | Result | Gap |
|---|---|---|---|---|
|  |  |  |  |  |

## Method and Alternative Approaches

- Does the method make academic sense:
- Missing baseline / comparison:
- Alternative approaches commonly used:
- Reasonableness for target venue:

## Data, Baselines, Evaluation, and Feasibility

- Dataset/data source:
- Baselines:
- Metrics:
- Raw results / scripts / reproducibility:
- Feasibility risks:

## Ethics, IRB, and Legal/Regulatory Compliance

- Human subjects / personal data:
- Consent / anonymization:
- Scraping / platform ToS:
- Dataset license / copyright:
- IRB/ethics statement needed:

## LLM Use and Research Responsibility

- Possible AI-generated unsupported claims:
- Need to disclose AI use:
- Claims that must be verified from original sources:

## Writing, Language, and Document Hygiene

- Typos / spelling:
- Acronyms not defined:
- Thai-English mixing:
- Forward references to later content:
- Generic AI writing:

## Tables and Figures

- Clarity:
- Readability:
- Caption quality:
- In-text reference location:

## Blocking Issues

1.
2.
3.

## Action Plan

| Priority | Action | Owner | Evidence needed | Expected output |
|---|---|---|---|---|
| High |  |  |  |  |

## Review State For Next Round

- Reviewed this round:
- Completed items:
- Remaining items:
- Missing evidence needed:
- Next prompt to continue:
`;

export const CHECKLIST_TEMPLATE_CONTENT = `# Student Action Checklist Template

ไฟล์รายการผลตรวจย่อสรุปงานสำคัญ เพื่อเป็นเช็คลิสต์สำหรับการแก้ไขเล่มในเครื่องจริง

## ต้องถามอาจารย์

- 

## ต้องแก้ problem/objectives

- 

## ต้องแก้ literature/references

- 

## ต้องเพิ่ม baseline/evaluation

- 

## ต้องตรวจ ethics/IRB/legal

- 

## ต้องแก้ language/document hygiene

- 

## งานที่ทำได้ใน 1 วัน

- 

## งานที่ทำได้ใน 1 สัปดาห์

- 

## งานที่ต้องใช้ข้อมูลเพิ่ม

- 
`;

export const REVIEW_STATE_TEMPLATE_CONTENT = `# Review State Template

ไฟล์สำหรับบันทึกสถานะการตรวจรอบปัจจุบัน เพื่อความต่อเนื่องในการรันรีวิวต่อรอบหน้า

## Current Review Mode

- Mode: full review / continue remaining only / focused recheck
- User requested full reassessment this round: yes / no
- Main document version reviewed:
- Review timestamp:

## Completed Review Items

| Item | Status | Output file | Evidence/location checked | Notes |
|---|---|---|---|---|
| Inventory/readiness | done / partial / not started | 04_review_notes/00_inventory.md |  |  |
| Full thesis review | done / partial / not started | 04_review_notes/01_full_review.md |  |  |
| Reference audit | done / partial / not started | 04_review_notes/02_reference_audit.md |  |  |
| Student action checklist | done / partial / not started | 04_review_notes/03_student_action_checklist.md |  |  |

## Remaining Work

| Priority | Remaining task | Why still needed | Required input/evidence | Suggested next prompt |
|---|---|---|---|---|
| High |  |  |  |  |

## Do Not Repeat Unless Requested

- 

## Next Prompt To Continue

\`\`\`text
ประเมินต่อจาก 04_review_notes/99_review_state.md
ถ้าหัวข้อใดประเมินครบแล้ว ไม่ต้องทำซ้ำ ยกเว้นฉันสั่งว่า "ประเมินใหม่ทั้งหมด"
ประเมินหัวข้อที่เหลือจนจบ แล้วอัปเดต 04_review_notes/99_review_state.md
\`\`\`
`;
