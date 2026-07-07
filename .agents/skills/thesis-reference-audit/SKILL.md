---
name: thesis-reference-audit
description: Audit reference list and BibTeX completeness, check citation matching, and cluster references by research role.
---

# Thesis Reference Audit Skill

Use this skill when the user asks to check references, audit BibTeX keys, or verify bibliography completeness.

## Triggers

- `ตรวจอ้างอิง`
- `audit reference`
- `check bibtex`
- `ตรวจสอบบรรณานุกรม`

## Actions

1. **Scan Bibliography**: Read `.bib` files in `02_references/bib/` and examine cited references inside `01_working_text/`.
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
6. **Generate Report**: Save the result in `04_review_notes/02_reference_audit.md`.

## Rules

- Do not hallucinate paper venues, impact metrics, or publishers. If a venue ranking is unclear, write "Verify venue ranking" instead of assuming.
- Present matches and mismatches clearly as tables.
