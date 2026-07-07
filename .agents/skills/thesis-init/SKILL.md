---
name: thesis-init
description: Initialize and organize the thesis workspace folders, moving files from 00_inbox to their correct categories.
---

# Thesis Init Workspace Skill

Use this skill when the user asks to initialize, organize, or set up the workspace folders using files from the inbox.

## Triggers

- `init workspace จากไฟล์รวม`
- `จัดระเบียบไฟล์`
- `ย้ายไฟล์จาก inbox`
- `init workspace`

## Actions

1. **Scan Inbox**: Inspect the directory `00_inbox/` to catalog all incoming student files.
2. **Create Directories**: Check and create the following folders in the workspace root if they do not exist:
   - `input/`
   - `00_inbox/`
   - `00_review_instructions/`
   - `01_working_text/`
   - `02_references/`
   - `02_references/bib/`
   - `02_references/pdf/`
   - `02_references/extracted_md/`
   - `02_references/official_pages/`
   - `03_results/`
   - `04_review_notes/`
3. **Classify and Move Files**: Move files from `00_inbox/` to their designated target paths based on these rules:
   - Readable thesis texts (`.tex`, `.md`, `.txt`, `.docx`) ➡️ `01_working_text/`
   - Reference bibliography lists (`.bib`, `.ris`, `.enw`) ➡️ `02_references/bib/`
   - Reference papers in PDF format (`.pdf`) ➡️ `02_references/pdf/`
   - Datasets, code scripts, tables, metrics, logs ➡️ `03_results/`
   - If a file is a revised draft or original draft, route it to `input/` under `input/v02_revised/` or `input/v01_original/` as appropriate.
4. **Create Inventory**: Create or update `00_review_instructions/file_inventory.md` with:
   - Source path
   - Target path
   - Inferred file role (e.g., Working Text, Reference list, Dataset)
   - Uncertainty/Status (e.g., Classified, Needs Classification)

## Output Format for file_inventory.md

```markdown
# File Inventory

| Source File | Destination Path | Classified Role | Notes / Uncertainty |
|---|---|---|---|
| 00_inbox/draft_v1.docx | 01_working_text/draft_v1.docx | Working Text | Main manuscript |
| 00_inbox/ref.bib | 02_references/bib/ref.bib | Reference BibTeX | - |
```
