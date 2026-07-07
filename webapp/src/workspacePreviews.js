export const SIMULATED_FILES_PREVIEW = {
  '00_inbox/draft_v1.docx': {
    desc: 'ไฟล์ร่างโครงร่างวิทยานิพนธ์ฉบับแรก (Word Document) ที่ยังไม่ได้จัดระเบียบโครงสร้าง นำมาโยนไว้ใน Inbox เพื่อเตรียมแยกประเภทงาน',
    content: '[เอกสารเนื้อหาดิบวิทยานิพนธ์หลัก นามสกุล .docx (ไม่รองรับการพรีวิวแบบข้อความดิบ เนื่องจากเป็นไฟล์เอกสารไบนารี)]'
  },
  '00_inbox/references.bib': {
    desc: 'ไฟล์บรรณานุกรมรวมของเอกสารอ้างอิงทั้งหมดในฟอร์แมต BibTeX สำหรับเตรียมนับจำนวนและกรองเทียบเคียง',
    content: `@article{sample2026,
  author    = {Somchai, S. and Somsri, A.},
  title     = {An Analysis of Academic AI Tools in Thai Graduate Studies},
  journal   = {Journal of Educational Technology},
  year      = {2026},
  volume    = {15},
  number    = {2},
  pages     = {123--145}
}`
  },
  '01_working_text/draft_v1.docx': {
    desc: 'ไฟล์เอกสารร่างวิทยานิพนธ์หลักที่ผ่านการคัดแยกโดยอัตโนมัติจาก inbox มาจัดระเบียบในโฟลเดอร์ปฏิบัติการ เพื่อพร้อมให้ AI Agent อ่านและตรวจประเมินเนื้อหา',
    content: '[เอกสารเนื้อหาหลักวิทยานิพนธ์หลัก นามสกุล .docx (เป็นไฟล์แบบแปลตัวอักษรไบนารี)]'
  },
  '02_references/bib/references.bib': {
    desc: 'ไฟล์จัดระเบียบบรรณานุกรม BibTeX ประจำโครงการวิทยานิพนธ์ที่ถูกย้ายมายังไดเรกทอรีเก็บอ้างอิงของ Workspace เพื่อใช้เป็นแหล่งข้อมูลตรวจเทียบความถูกต้อง',
    content: `@article{piamsanga2026,
  author    = {Piamsanga, Punpiti},
  title     = {Thesis Review Prompt Pack: Designing Prompt Structures for Academic Excellence},
  journal   = {Academic AI Quarterly},
  year      = {2026},
  volume    = {4},
  pages     = {10--28}
}`
  },
  '04_review_notes/02_reference_audit.md': {
    desc: 'ไฟล์รายงานตรวจสอบความสอดคล้องและการมีอยู่จริงของคีย์บรรณานุกรม PDF และเนื้อหาอ้างอิงในงานวิจัยวิทยานิพนธ์',
    content: `# Reference Audit Report

ผลวิเคราะห์ความสมบูรณ์และถูกต้องของส่วนอ้างอิง (References)

## Summary Metrics
- Total inline citations: 28
- Citations matched in BibTeX: 26 (92.8%)
- Total PDFs in pdf/ folder: 22
- Matching PDF found: 20

## Issues Found
1. Mismatch key: [piamsanga2026] found in references list, but BibTeX field is missing page volume.
2. Citation [Somchai2026] in Chapter 2 has no matching entry in references.bib
`
  },
  '04_review_notes/04_logic_traceability.md': {
    desc: 'ไฟล์รายงานการตรวจสอบความสอดคล้องของตรรกะในงานวิจัย ตั้งแต่เป้าหมาย วิธีการศึกษา ไปจนถึงผลสรุปสุดท้าย',
    content: `# Logic Traceability Map

แผนผังตรวจสอบความสอดคล้องเชิงตรรกะของวิทยานิพนธ์

## 1. Traceability Chain Check

| Problem / Gap | Research Objective | Proposed Methodology | Empirical Evidence | Final Claim |
|---|---|---|---|---|
| ขาด baseline ประเมินโมเดล AI ภาษาไทย | สร้างชุดประเมิน Benchmarking | พัฒนา NitiBench Suite | ตารางสถิติเปรียบเทียบใน บทที่ 4 | พัฒนาโมเดลภาษาที่ทำงานได้แม่นยำกว่าอดีต 15% |

- **สถานะเชิงตรรกะ**: สอดคล้องสมบูรณ์ (Aligned)
`
  }
};

export const SIMULATED_FOLDERS_PREVIEW = {
  'my_thesis_workspace/': {
    name: 'my_thesis_workspace/',
    desc: 'โฟลเดอร์ราก (Root Directory) ของพื้นที่ทำงานวิจัยและวิทยานิพนธ์ ที่บรรจุไฟล์งานเล่ม เอกสารอ้างอิง และตัวตั้งค่ารันของ AI Agent ไว้ครบถ้วน',
    initialState: 'มีโครงสร้างโฟลเดอร์เปล่าเบื้องต้น พร้อมไฟล์ตั้งค่าหลัก เช่น AGENTS.md, CLAUDE.md, README.md และเทมเพลตใน 00_review_instructions/ และ templates/',
    whatToPut: 'นำเอาโฟลเดอร์ทั้งหมดนี้ไปวางในพื้นที่ทำงานส่วนตัวของคุณในเครื่องคอมพิวเตอร์หลักเพื่อเริ่มกระบวนการ',
    whatToEdit: 'เปิดและแก้ไขข้อมูลส่วนตัวของคุณใน 00_review_instructions/00_context_notes_TEMPLATE.md ตามความต้องการวิจัยของคุณ',
    readByCommands: ['ทุกคำสั่งการทำงานวิเคราะห์ของ AI Agent'],
    writtenByCommands: []
  },
  '00_inbox/': {
    name: '00_inbox/',
    desc: 'โฟลเดอร์กล่องรับข้อมูลเริ่มต้น (Inbox) สำหรับรวบรวมไฟล์งานวิจัยดิบ เอกสาร และคีย์บรรณานุกรมดั้งเดิมทั้งหมดของนิสิตไว้ในจุดเดียว เพื่อรอให้ AI Agent เข้ามาสแกนจัดแยกประเภท',
    initialState: 'เป็นโฟลเดอร์เปล่าตอนดาวน์โหลดเริ่มต้น',
    whatToPut: 'นำไฟล์ร่างวิเคราะห์เล่มหลัก (นามสกุล .docx, .tex หรือ .md) และไฟล์บรรณานุกรมโครงการ (เช่น .bib หรือ RIS) มาโยนวางรวมกันไว้ในโฟลเดอร์นี้',
    whatToEdit: 'ไม่ต้องเขียนหรือแก้ไขไฟล์ใด ๆ ในโฟลเดอร์นี้โดยตรง ทำหน้าที่เพียงนำเอาไฟล์ของคุณมาใส่ไว้เท่านั้น',
    readByCommands: ['init workspace จากไฟล์รวม (เพื่อสแกนและแยกประเภทไฟล์ไปตามโฟลเดอร์ต่าง ๆ)'],
    writtenByCommands: []
  },
  '00_review_instructions/': {
    name: '00_review_instructions/',
    desc: 'โฟลเดอร์จัดเก็บข้อมูลบริบทและข้อกำหนดงานวิจัย (Context & Instructions) เพื่อเป็นกติกาควบคุมการทำงานและนำร่องเป้าหมายวิจัยที่ตรงสัญญากับทางหลักสูตรและวารสารเป้าหมาย',
    initialState: 'ติดไฟล์แม่แบบเปล่ามาด้วยตั้งแต่แรกชื่อ 00_context_notes_TEMPLATE.md',
    whatToPut: 'ไม่ต้องโยนไฟล์ดิบอื่น ๆ มาใส่เพิ่มเติม',
    whatToEdit: 'จำเป็นต้องเปิดไฟล์ 00_context_notes_TEMPLATE.md เพื่อเข้าไปกรอกรายละเอียดข้อมูลส่วนตัวของงานวิจัย เช่น สาขาวิชา เกณฑ์ประเมินที่อยากเน้น และวารสารเป้าหมายที่ต้องการส่งตีพิมพ์ เพื่อควบคุมทิศทางการตรวจประเมินของ AI',
    readByCommands: ['เตรียม instruction จากงานปัจจุบัน', 'ประเมิน', 'ตรวจอ้างอิง', 'ตรวจตรรกะการวิจัย', 'สรุปการแก้ไข'],
    writtenByCommands: ['เตรียม instruction จากงานปัจจุบัน (สร้างไฟล์สรุปประวัติ review_profile.md และแผนผัง document_map.md)']
  },
  '01_working_text/': {
    name: '01_working_text/',
    desc: 'โฟลเดอร์เก็บเอกสารร่างวิทยานิพนธ์หลักสำหรับปฏิบัติงาน (Working Text Drafts) ที่จะถูกใช้รันวิเคราะห์จริงโดย AI Agent',
    initialState: 'เป็นโฟลเดอร์เปล่าตอนเริ่มต้นดาวน์โหลด',
    whatToPut: 'ไฟล์ร่างวิทยานิพนธ์เล่มหลักของคุณ (เช่น .docx, .tex หรือ .md) ซึ่งปกติระบบ AI Agent จะสแกนและทำการย้ายมาจาก 00_inbox/ มาใส่ให้โดยอัตโนมัติในสเตปแรก',
    whatToEdit: 'นิสิตใช้ไฟล์ในโฟลเดอร์นี้เป็นเล่มปฏิบัติการหลักในการเปิดแก้ไขเนื้อหางานวิจัยตามข้อติชมหรือรายงานประเมินที่ได้รับ',
    readByCommands: ['เตรียม instruction จากงานปัจจุบัน', 'ประเมิน', 'ตรวจตรรกะการวิจัย'],
    writtenByCommands: ['init workspace จากไฟล์รวม (AI ย้ายไฟล์ร่างวิจัยหลักจาก Inbox มาเก็บไว้ที่นี่เพื่อทำงาน)']
  },
  '02_references/': {
    name: '02_references/',
    desc: 'โฟลเดอร์หลักสำหรับแยกหมวดหมู่เอกสารอ้างอิงและงานวรรณกรรมที่ใช้สืบค้น (Literature Library)',
    initialState: 'เป็นชุดโฟลเดอร์ย่อยเปล่า (เช่น bib/ และ pdf/)',
    whatToPut: 'ใส่ฐานข้อมูลบรรณานุกรมในย่อย bib/ และไฟล์เอกสารอ้างอิงฉบับเต็มในย่อย pdf/',
    whatToEdit: 'ไม่ต้องแก้ไขเองเป็นหลัก ยกเว้นการเปิดอัปเดตไฟล์ BibTeX (.bib) เมื่อ AI Agent ชี้พิกัดว่ามีจุดสะกดผิดหรือข้อมูลบรรณานุกรมตัวไหนไม่ครบถ้วน',
    readByCommands: ['ตรวจอ้างอิง', 'เตรียม instruction จากงานปัจจุบัน'],
    writtenByCommands: ['init workspace จากไฟล์รวม (ย้ายไฟล์อ้างอิงประเภทต่าง ๆ เข้ามาแยกเก็บตามหมวดหมู่)']
  },
  '02_references/bib/': {
    name: '02_references/bib/',
    desc: 'โฟลเดอร์จัดเก็บคีย์และบรรณานุกรมในรูปแบบไฟล์ BibTeX (.bib) ของโครงการ',
    initialState: 'เป็นโฟลเดอร์เปล่า',
    whatToPut: 'ไฟล์รวมคีย์บรรณานุกรม .bib ประจำเล่มวิจัย',
    whatToEdit: 'เปิดแก้ไขโค้ดบรรณานุกรมในไฟล์ .bib เมื่อ AI แจ้งเตือนว่าคีย์อ้างอิงบางจุดขาดฟิลด์ข้อมูลสำคัญ เช่น ปีพิมพ์หรือเลขหน้า',
    readByCommands: ['ตรวจอ้างอิง', 'เตรียม instruction จากงานปัจจุบัน'],
    writtenByCommands: ['init workspace จากไฟล์รวม (ย้ายไฟล์ BibTeX จาก Inbox มาไว้ที่นี่)']
  },
  '02_references/pdf/': {
    name: '02_references/pdf/',
    desc: 'โฟลเดอร์รวมไฟล์อ้างอิงวิชาการฉบับเต็มในรูปแบบ .pdf (Full-text PDFs)',
    initialState: 'เป็นโฟลเดอร์เปล่า',
    whatToPut: 'ไฟล์ PDF งานวิจัยอื่น ๆ ที่ใช้อ้างอิงในเล่ม เพื่อให้ AI สแกนเทียบข้อมูลฉบับเต็ม',
    whatToEdit: 'ไม่ต้องแก้ไขไฟล์ PDF เหล่านี้ใด ๆ ทั้งสิ้น',
    readByCommands: ['ตรวจอ้างอิง'],
    writtenByCommands: ['init workspace จากไฟล์รวม (คัดแยกไฟล์ PDF อ้างอิงจาก Inbox มาไว้ที่นี่)']
  },
  '03_results/': {
    name: '03_results/',
    desc: 'โฟลเดอร์เก็บสื่อรูปภาพ ตารางสถิติ หรือผลสัมฤทธิ์ทดลองชั่วคราว',
    initialState: 'เป็นโฟลเดอร์เปล่า',
    whatToPut: 'ไม่ต้องใส่ข้อมูลใด ๆ เองเป็นหลัก',
    whatToEdit: 'ไม่ต้องแก้ไขเนื้อหาในนี้',
    readByCommands: [],
    writtenByCommands: []
  },
  '04_review_notes/': {
    name: '04_review_notes/',
    desc: 'โฟลเดอร์เป้าหมายหลักที่จัดเก็บบันทึกรายงานการประเมิน (Review Notes) และแผนงานแก้ไขทั้งหมดที่ผลิตโดย AI Agent',
    initialState: 'เป็นโฟลเดอร์เปล่าตอนดาวน์โหลดเริ่มต้น (ไม่มีไฟล์รายงานใด ๆ)',
    whatToPut: 'ไม่ต้องเตรียมหรือย้ายไฟล์ใดมาใส่เอง',
    whatToEdit: 'ไม่ต้องเขียนหรือแก้ไขผลการวิเคราะห์ในรายงานเหล่านี้ (เนื่องจาก AI จะสร้างเขียนให้ใหม่) แต่ **นิสิตมีหน้าที่ต้องเปิดอ่านเพื่อตรวจสอบ Todo Checklist และข้อเสนอแนะเพื่อเอาไปปรับปรุงเล่มหลักจริง**',
    readByCommands: ['สรุปการแก้ไข', 'ประเมินต่อจาก...'],
    writtenByCommands: ['ประเมิน (สร้างไฟล์ 01_full_review.md)', 'ตรวจอ้างอิง (สร้างไฟล์ 02_reference_audit.md)', 'ตรวจตรรกะการวิจัย (สร้างไฟล์ 04_logic_traceability.md)', 'สรุปการแก้ไข (สร้างไฟล์ 03_student_action_checklist.md และ 99_review_state.md)']
  },
  'templates/': {
    name: 'templates/',
    desc: 'โฟลเดอร์แม่แบบฟอร์แมตรายงานดั้งเดิม (Templates) เพื่อควบคุมหน้าตารายงานสรุปของ AI Agent ให้สอดคล้องตามมาตรฐานระบบวิทยานิพนธ์',
    initialState: 'ติดไฟล์แม่แบบรายงานมาให้พร้อมตั้งแต่แรกดาวน์โหลดในโฟลเดอร์ย่อย templates/04_review_notes/',
    whatToPut: 'ไม่ต้องนำไฟล์วิจัยใด ๆ มาใส่เพิ่มเติม',
    whatToEdit: 'ไม่ต้องแก้ไขโครงร่างในแม่แบบเหล่านี้ (ปล่อยเป็นค่ามาตรฐานเพื่อให้ AI ดึงเกณฑ์มาตรฐานไปเขียนรายงาน)',
    readByCommands: ['ประเมิน', 'ตรวจอ้างอิง', 'ตรวจตรรกะการวิจัย', 'สรุปการแก้ไข'],
    writtenByCommands: []
  },
  '.agents/': {
    name: '.agents/',
    desc: 'โฟลเดอร์ลับสำหรับการตั้งค่าสภาพแวดล้อม (Agent Environment Config) เพื่อป้อนโครงร่างทักษะจำแนกตามหน้าที่ให้ตัวเอเจนต์ AI อ่านประมวลผลระบบไฟล์ในเครื่อง',
    initialState: 'ติดโฟลเดอร์ลับและชุดโมดูลมาพร้อมตั้งแต่แรกดาวน์โหลด',
    whatToPut: 'ไม่ต้องแก้ไขหรือเติมไฟล์ใด ๆ ยกเว้นการลงทะเบียนทักษะเสริมเพิ่มเติม',
    whatToEdit: 'ไม่ต้องแก้ไขตัวโค้ดหลัก',
    readByCommands: ['ทุกคำสั่งที่เรียกผ่านโปรแกรม AI Agent'],
    writtenByCommands: []
  }
};
