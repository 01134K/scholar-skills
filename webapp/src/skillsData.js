export const skills = [
  {
    id: "thesis-init",
    name: "thesis-init",
    title: "1. จัดระเบียบพื้นที่ทำงาน (Thesis Init)",
    description: "สแกนโฟลเดอร์ inbox คัดแยกประเภทเอกสารโดยอัตโนมัติ ย้ายเข้าสู่โครงสร้างโฟลเดอร์หลัก และสร้างรายการตรวจสอบไฟล์เริ่มต้น (File Inventory)",
    triggers: ["init workspace จากไฟล์รวม", "จัดระเบียบไฟล์", "ย้ายไฟล์จาก inbox", "init workspace"],
    inputs: [
      { path: "00_inbox/*", desc: "ไฟล์ร่างวิทยานิพนธ์, BibTeX, Reference PDF, Dataset, สคริปต์ ฯลฯ ที่กระจัดกระจาย" }
    ],
    outputs: [
      { path: "00_review_instructions/file_inventory.md", desc: "รายการสรุปไฟล์นำเข้า แฟ้มปลายทาง และบทบาทเอกสารที่ AI วิเคราะห์ได้" },
      { path: "01_working_text/*", desc: "ไฟล์ข้อความหลักสำหรับเริ่มกระบวนการปรับแต่ง" },
      { path: "02_references/bib/*.bib", desc: "แฟ้มเก็บคีย์บรรณานุกรม" },
      { path: "02_references/pdf/*.pdf", desc: "แฟ้มเก็บเอกสารอ้างอิงฉบับเต็ม PDF" },
      { path: "03_results/*", desc: "แฟ้มรวบรวมไฟล์ข้อมูลดิบ โค้ด สคริปต์ และสถิติต่างๆ" }
    ],
    markdown: `---
name: thesis-init
description: Initialize and organize the thesis workspace folders, moving files from 00_inbox to their correct categories.
---

# Thesis Init Workspace Skill

Use this skill when the user asks to initialize, organize, or set up the workspace folders using files from the inbox.

## Triggers

- \`init workspace จากไฟล์รวม\`
- \`จัดระเบียบไฟล์\`
- \`ย้ายไฟล์จาก inbox\`
- \`init workspace\`

## Actions

1. **Scan Inbox**: Inspect the directory \`00_inbox/\` to catalog all incoming student files.
2. **Create Directories**: Check and create the following folders in the workspace root if they do not exist:
   - \`input/\`
   - \`00_inbox/\`
   - \`00_review_instructions/\`
   - \`01_working_text/\`
   - \`02_references/\`
   - \`02_references/bib/\`
   - \`02_references/pdf/\`
   - \`02_references/extracted_md/\`
   - \`02_references/official_pages/\`
   - \`03_results/\`
   - \`04_review_notes/\`
3. **Classify and Move Files**: Move files from \`00_inbox/\` to their designated target paths based on these rules:
   - Readable thesis texts (\`.tex\`, \`.md\`, \`.txt\`, \`.docx\`) ➡️ \`01_working_text/\`
   - Reference bibliography lists (\`.bib\`, \`.ris\`, \`.enw\`) ➡️ \`02_references/bib/\`
   - Reference papers in PDF format (\`.pdf\`) ➡️ \`02_references/pdf/\`
   - Datasets, code scripts, tables, metrics, logs ➡️ \`03_results/\`
   - If a file is a revised draft or original draft, route it to \`input/\` under \`input/v02_revised/\` or \`input/v01_original/\` as appropriate.
4. **Create Inventory**: Create or update \`00_review_instructions/file_inventory.md\` with:
   - Source path
   - Target path
   - Inferred file role (e.g., Working Text, Reference list, Dataset)
   - Uncertainty/Status (e.g., Classified, Needs Classification)

## Output Format for file_inventory.md

\`\`\`markdown
# File Inventory

| Source File | Destination Path | Classified Role | Notes / Uncertainty |
|---|---|---|---|
| 00_inbox/draft_v1.docx | 01_working_text/draft_v1.docx | Working Text | Main manuscript |
| 00_inbox/ref.bib | 02_references/bib/ref.bib | Reference BibTeX | - |
\`\`\`
`
  },
  {
    id: "thesis-readiness",
    name: "thesis-readiness",
    title: "2. ประเมินความพร้อมและจุดขาด (Thesis Readiness)",
    description: "สำรวจเอกสารหลักเพื่อระบุประวัติ รายละเอียดสาขาวิชาเป้าหมาย วารสารปลายทาง และสกัดจุดสำคัญที่ขาดหายซึ่งอาจส่งผลให้การตรวจวิทยานิพนธ์ล้มเหลว",
    triggers: ["เตรียม instruction จากงานปัจจุบัน", "เช็กความพร้อม", "ตรวจความพร้อมเอกสาร", "readiness check"],
    inputs: [
      { path: "01_working_text/*", desc: "ร่างข้อความวิทยานิพนธ์หลัก (รองรับ LaTeX Root และ inputs)" }
    ],
    outputs: [
      { path: "00_review_instructions/review_profile.md", desc: "สรุปข้อมูลขอบเขตวิจัย ระดับชั้น และเป้าหมายการตีพิมพ์" },
      { path: "00_review_instructions/document_map.md", desc: "แผนที่ลำดับหัวข้อและปริมาณงานในแต่บท" },
      { path: "00_review_instructions/review_scope.md", desc: "แนวทางหัวข้อที่มุ่งประเมินในครั้งนี้" },
      { path: "00_review_instructions/missing_inputs.md", desc: "รายการสิ่งขาดด่วนที่ต้องแจ้งให้นิสิตเพิ่มเติม" }
    ],
    markdown: `---
name: thesis-readiness
description: Extract the document map, create a thesis review profile, and identify critical missing files or information.
---

# Thesis Readiness Skill

Use this skill when the user asks to check the readiness of their thesis or prepare instructions based on current workspace files.

## Triggers

- \`เตรียม instruction จากงานปัจจุบัน\`
- \`เช็กความพร้อม\`
- \`ตรวจความพร้อมเอกสาร\`
- \`readiness check\`

## Actions

1. **Scan Workspace**: Read files in \`01_working_text/\` and \`input/\`. If the workspace uses LaTeX, find the root \`.tex\` file and track all files included via \`\\input{}\` or \`\\include{}\`.
2. **Establish Profile**: Infer academic field, subfield, degree level (e.g., Master's, Ph.D., manuscript type), and target publication venue.
3. **Verify Vital Inputs**: Ensure the presence of:
   - Problem statement
   - Objectives / Research Questions
   - Results / Baselines
   - Bibliography
4. **Generate Documentation**: Create or update the following files in \`00_review_instructions/\`:
   - \`00_review_instructions/review_profile.md\`: Basic metadata, keywords, degree level, and expected venue.
   - \`00_review_instructions/document_map.md\`: Map of sections, LaTeX input structure, and brief summaries of each section.
   - \`00_review_instructions/review_scope.md\`: Focus areas for the review (e.g., methodological correctness, writing style, reference validity).
   - \`00_review_instructions/missing_inputs.md\`: Clear bullet list of crucial pieces of information or files that are missing, categorized as "Critical" (Blocking), "Should Have" (Important), or "Optional" (Nice-to-have).

## Rules

- Do not hallucinate or assume facts. If information is not in the text, mark it as \`missing input\` in \`missing_inputs.md\`.
- Label all missing items with reasoning (e.g., why a missing BibTeX file prevents reference quality auditing).
`
  },
  {
    id: "thesis-rubric-review",
    name: "thesis-rubric-review",
    title: "3. ประเมินคุณภาพเชิงวิชาการ (Thesis Rubric Review)",
    description: "วิเคราะห์ร่างวิทยานิพนธ์เทียบกับเกณฑ์การประเมินวิชาการ ตรวจสอบความถูกต้องของบทคัดย่อ ความสำคัญของปัญหา ระเบียบวิธี และการตีความผลลัพธ์",
    triggers: ["ประเมิน", "เริ่มตรวจ", "review หลัก", "ประเมินผล"],
    inputs: [
      { path: "00_review_instructions/*", desc: "โปรไฟล์และขอบเขตการตรวจจากขั้นตอนแรก" },
      { path: "01_working_text/*", desc: "ร่างเนื้อความวิทยานิพนธ์หลัก" }
    ],
    outputs: [
      { path: "04_review_notes/01_full_review.md", desc: "รายงานผลประเมินตามเกณฑ์มาตรฐานทางวิชาการและข้อบกพร่องที่พบบ่อย" }
    ],
    markdown: `---
name: thesis-rubric-review
description: Perform a comprehensive evaluation of the thesis text against the standard academic rubrics and common review patterns.
---

# Thesis Rubric Review Skill

Use this skill when the user asks for a full evaluation, review, or assessment of the main manuscript.

## Triggers

- \`ประเมิน\`
- \`เริ่มตรวจ\`
- \`review หลัก\`
- \`ประเมินผล\`

## Actions

1. **Verify Instructions**: Ensure \`00_review_instructions/review_profile.md\` is loaded to calibrate the academic expectations (degree level, expected venue).
2. **Review Core Content**: Analyze the working draft in \`01_working_text/\` against the following areas:
   - **Title and Abstract**: Accuracy, scope, placeholder checks, and overclaims.
   - **Problem Significance**: Clear gap identification, academic value, and reasoning.
   - **Methodology & Alternatives**: Academic sensibility, standard alternatives, and choice justification.
   - **Data & Evaluation**: Reproducibility, dataset descriptions, metrics, baselines, error analysis, and feasibility.
   - **Ethics & Legality**: IRB statements, platform ToS checks, dataset licenses, and data privacy.
   - **LLM Use Disclosures**: Clear usage policies and factual checks.
   - **Writing Quality & Document Hygiene**: Defining acronyms, Thai-English language mixing, forward references, and generic AI text formatting.
   - **Tables and Figures**: Caption quality, clear referencing, and labels.
3. **Generate Full Report**: Save the evaluation in \`04_review_notes/01_full_review.md\` following the standard template format.

## Rules

- Write the review report in **Thai**. Use English for technical terms, publication venue names, metrics, and dataset names when clearer.
- Highlight specific locations in the manuscript (section number, paragraph, or page range) for any criticisms.
- Never write text changes directly to the student's main manuscript draft. All feedback must go to the review notes folder.
`
  },
  {
    id: "thesis-reference-audit",
    name: "thesis-reference-audit",
    title: "4. ตรวจสอบบรรณานุกรมและการอ้างอิง (Reference Audit)",
    description: "ตรวจสอบความสมบูรณ์ของโครงสร้าง BibTeX ค้นหาการอ้างอิงที่ผิดหล่นในเนื้อความ (Citation mismatch) และวิเคราะห์กลุ่มวรรณกรรมอ้างอิง",
    triggers: ["ตรวจอ้างอิง", "audit reference", "check bibtex", "ตรวจสอบบรรณานุกรม"],
    inputs: [
      { path: "01_working_text/*", desc: "ร่างข้อความหลักที่มีคำอ้างอิงกำกับ" },
      { path: "02_references/bib/*.bib", desc: "ไฟล์รวบรวมรายการบรรณานุกรม" }
    ],
    outputs: [
      { path: "04_review_notes/02_reference_audit.md", desc: "รายงานผลจับคู่อ้างอิงที่ขาดหายหรือไม่ได้ใช้จริง และความสมบูรณ์ของ BibTeX" }
    ],
    markdown: `---
name: thesis-reference-audit
description: Audit reference list and BibTeX completeness, check citation matching, and cluster references by research role.
---

# Thesis Reference Audit Skill

Use this skill when the user asks to check references, audit BibTeX keys, or verify bibliography completeness.

## Triggers

- \`ตรวจอ้างอิง\`
- \`audit reference\`
- \`check bibtex\`
- \`ตรวจสอบบรรณานุกรม\`

## Actions

1. **Scan Bibliography**: Read \`.bib\` files in \`02_references/bib/\` and examine cited references inside \`01_working_text/\`.
2. **Key Matching Check**:
   - Identify **Uncited Keys**: BibTeX entries that are defined but never cited in the manuscript text.
   - Identify **Missing Keys**: Citation keys used in the text that are missing from the BibTeX file.
3. **BibTeX Integrity Audit**: Check for missing required fields (e.g., year, author, title, journal, volume, page range) or syntax formatting errors.
4. **Reference Clustering**: Group references into academic roles:
   - *Core Problem Domain*
   - *Direct Prior Work* (comparisons/baselines)
   - *Method Foundation*
   - *Dataset/Benchmark*
   - *Evaluation Method/Metric*
   - *Theory/Framework*
   - *Target-Venue Anchor* (cites papers from the target venue to establish scope match)
   - *Implementation/Tool Citation*
   - *Broad Background*
   - *Weak/Replaceable Citation*
5. **Quality & Credibility Check**: Assess whether the bibliography contains recent and high-quality venue citations suitable for the expected degree level and publication venue.
6. **Generate Report**: Save the result in \`04_review_notes/02_reference_audit.md\`.

## Rules

- Do not hallucinate paper venues, impact metrics, or publishers. If a venue ranking is unclear, write "Verify venue ranking" instead of assuming.
- Present matches and mismatches clearly as tables.
`
  },
  {
    id: "thesis-logic-trace",
    name: "thesis-logic-trace",
    title: "5. วิเคราะห์ตรรกะความเชื่อมโยง (Logic Traceability)",
    description: "สร้างตารางความสอดคล้องความสัมพันธ์แบบห้าคอลัมน์ (Traceability Matrix) ตรวจสอบความเชื่อมโยงตั้งแต่ ปัญหา ➡️ วัตถุประสงค์ ➡️ วิธีวิจัย ➡️ ผลการทดลอง ➡️ ข้อสรุป",
    triggers: ["ตรวจตรรกะการวิจัย", "check coherence", "สร้างตารางความสอดคล้อง", "ตรวจความเชื่อมโยง"],
    inputs: [
      { path: "01_working_text/*", desc: "ข้อความงานวิจัยที่อธิบายเป้าหมาย วิธีทำ และผลลัพธ์" }
    ],
    outputs: [
      { path: "04_review_notes/04_logic_traceability.md", desc: "ตารางเชื่อมโยงความสอดคล้องเชิงตรรกะ (Coherence Matrix) และการวิเคราะห์ห่วงโซ่ตรรกะที่ขาดช่วง" }
    ],
    markdown: `---
name: thesis-logic-trace
description: Map and audit the logical connections between problem statements, objectives, methodology, evidence, results, and claims.
---

# Thesis Logic Traceability Skill

Use this skill when the user asks to check research logic, check coherence, or build a research traceability matrix.

## Triggers

- \`ตรวจตรรกะการวิจัย\`
- \`check coherence\`
- \`สร้างตารางความสอดคล้อง\`
- \`ตรวจความเชื่อมโยง\`

## Actions

1. **Analyze Research Elements**: Extract the core research chain from the draft in \`01_working_text/\`:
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
4. **Generate Report**: Save the table and analysis in \`04_review_notes/04_logic_traceability.md\`.

## Output Coherence Table Format

\`\`\`markdown
# Coherence & Traceability Matrix

| Problem / Gap | Objective / RQ | Method / Evidence | Result | Claim Status | Weak Point |
|---|---|---|---|---|---|
| Gap A: Lack of dataset | Obj 1: Collect dataset | Method X: Crawl web | Result 1: 10k items | Supported | Crawl rate not explained |
\`\`\`
`
  },
  {
    id: "thesis-action-state",
    name: "thesis-action-state",
    title: "6. แผนการทำงานและรักษาสถานะการตรวจ (Action & Resumable State)",
    description: "รวบรวมประเด็นบล็อกเกอร์เร่งด่วนมาสร้างรายการแก้ไขให้นิสิต และเก็บบันทึกประวัติสถานะการประเมินเพื่อให้การเรียกประเมินครั้งต่อไปไม่ซ้ำซ้อนและเริ่มต่อจากจุดเดิมได้",
    triggers: ["สรุปการแก้ไข", "อัปเดตสถานะแก้ไข", "check state", "สรุปผลแก้ไข"],
    inputs: [
      { path: "04_review_notes/01_full_review.md", desc: "รายงานผลประเมินฉบับเต็ม" },
      { path: "04_review_notes/02_reference_audit.md", desc: "รายงานผลตรวจบรรณานุกรม" }
    ],
    outputs: [
      { path: "04_review_notes/03_student_action_checklist.md", desc: "Todo checklist ลำดับความสำคัญในการแก้ไข สำหรับให้นิสิตดำเนินการตามลำดับ" },
      { path: "04_review_notes/99_review_state.md", desc: "ไฟล์เก็บบันทึกความก้าวหน้าการตรวจและคำสั่ง AI ที่แนะนำในรอบถัดไป" }
    ],
    markdown: `---
name: thesis-action-state
description: Summarize all blocking items into a prioritized student action checklist and update the resumable review state.
---

# Thesis Action State Skill

Use this skill when the user asks to compile a checklist, summarize actions, check state, or update progress.

## Triggers

- \`สรุปการแก้ไข\`
- \`อัปเดตสถานะแก้ไข\`
- \`check state\`
- \`สรุปผลแก้ไข\`

## Actions

1. **Scan Prior Reviews**: Inspect \`04_review_notes/01_full_review.md\` and \`04_review_notes/02_reference_audit.md\` to collect all blocking issues, required changes, and warnings.
2. **Prioritize Actions**: Categorize issues into:
   - **High Priority** (Blocking academic correctness, e.g., missing validation, mismatch objectives, ethical risks).
   - **Medium Priority** (Formatting, weak references, literature review structures).
   - **Low Priority** (Language typos, defined acronyms, styling).
3. **Generate Action Checklist**: Save as \`04_review_notes/03_student_action_checklist.md\` using the standard interactive checklist template.
4. **Log Review State**: Save the session state in \`04_review_notes/99_review_state.md\`. Include:
   - What was reviewed in this session.
   - Completed action points.
   - Pending action points.
   - Suggested next prompt command to continue.

## Resuming Reviews

When the user triggers a review using:
\`ประเมินต่อจาก 04_review_notes/99_review_state.md\`
The agent must load \`99_review_state.md\`, read the remaining tasks, and continue evaluations from there instead of starting a full analysis from scratch (unless \`ประเมินใหม่ทั้งหมด\` is explicitly requested).
`
  }
];
