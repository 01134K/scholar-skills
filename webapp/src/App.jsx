import React, { useState, useEffect } from 'react';
import { 
  Folder, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  Play, 
  Pause, 
  RotateCcw, 
  BookOpen, 
  Terminal, 
  Settings, 
  Search, 
  FileCode,
  ArrowRight,
  GraduationCap,
  Info,
  ChevronRight,
  X,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Scale,
  Pin,
  Lightbulb
} from 'lucide-react';
import JSZip from 'jszip';
import { skills } from './skillsData';
import { 
  AGENTS_MD_CONTENT, 
  CLAUDE_MD_CONTENT, 
  README_MD_CONTENT,
  CONTEXT_NOTES_TEMPLATE_CONTENT,
  FULL_REVIEW_TEMPLATE_CONTENT,
  CHECKLIST_TEMPLATE_CONTENT,
  REVIEW_STATE_TEMPLATE_CONTENT
} from './fileTemplates';
import { 
  SIMULATED_FILES_PREVIEW,
  SIMULATED_FOLDERS_PREVIEW
} from './workspacePreviews';

function Github(props) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      width="24" 
      height="24" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={props.className}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function App() {
  const [selectedSkillId, setSelectedSkillId] = useState(skills[0].id);
  const [copiedTrigger, setCopiedTrigger] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('skills'); // 'skills' | 'visualizer' | 'guide'
  
  // Simulator State
  const [simPlaying, setSimPlaying] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const [previewFileName, setPreviewFileName] = useState('AGENTS.md');
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [selectedFileForPreview, setSelectedFileForPreview] = useState(null);
  const [copiedFileContent, setCopiedFileContent] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [downloadState, setDownloadState] = useState('idle'); // 'idle' | 'preparing' | 'success'

  // Listen for Escape key to close modals
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedFileForPreview(null);
        setShowDisclaimerModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyConfig = (fileName) => {
    let content = '';
    if (fileName === 'AGENTS.md') content = AGENTS_MD_CONTENT;
    if (fileName === 'CLAUDE.md') content = CLAUDE_MD_CONTENT;
    if (fileName === 'README.md') content = README_MD_CONTENT;

    navigator.clipboard.writeText(content);
    setCopiedConfig(true);
    setTimeout(() => setCopiedConfig(false), 2000);
  };

  const handleFileClick = (filePath) => {
    setSelectedFileForPreview(filePath);
    setCopiedFileContent(false);
  };

  const getFilePreviewInfo = (filePath) => {
    if (!filePath) return null;
    
    // Check if configuration files
    if (filePath === 'AGENTS.md') {
      return { desc: 'ไฟล์ระบุแนวทางและข้อกำหนดพฤติกรรมของ AI Agent ประจำเวิร์กสเปซโครงการ เพื่อให้ AI ทำงานได้แม่นยำและเป็นระเบียบ', content: AGENTS_MD_CONTENT };
    }
    if (filePath === 'CLAUDE.md') {
      return { desc: 'ไฟล์ระบุแนวทางและข้อกำหนดพฤติกรรมการใช้งานเครื่องมือ Claude Code CLI โดยเฉพาะ (อ่านอัตโนมัติขณะรัน)', content: CLAUDE_MD_CONTENT };
    }
    if (filePath === 'README.md') {
      return { desc: 'ไฟล์คู่มือการเริ่มต้นใช้งานเวิร์กสเปซวิทยานิพนธ์ฉบับย่อสำหรับนิสิต เพื่ออำนวยความสะดวกในการเปิดใช้ครั้งแรก', content: README_MD_CONTENT };
    }
    
    // Check if templates
    if (filePath === '00_review_instructions/00_context_notes_TEMPLATE.md') {
      return { 
        desc: 'ไฟล์เทมเพลตป้อนข้อกำหนดและบริบทวิจัยของนิสิต (มีมาให้พร้อมในชุดดาวน์โหลด ZIP ครั้งแรก) ซึ่งนิสิตจำเป็นต้องเปิดขึ้นมาเขียนกรอกข้อมูล เช่น สาขาวิชา เกณฑ์ประเมินที่อยากเน้น และวารสารเป้าหมายที่ต้องการส่งตีพิมพ์ เพื่อช่วยชี้นำทิศทางการประเมินของ AI Agent', 
        content: CONTEXT_NOTES_TEMPLATE_CONTENT 
      };
    }
    if (filePath === '04_review_notes/01_full_review.md' || filePath === 'templates/04_review_notes/01_full_review_TEMPLATE.md') {
      return { desc: 'เทมเพลตและผลลัพธ์ของไฟล์รายงานประเมินเล่มวิทยานิพนธ์หลักโดยครอบคลุมรอบด้านที่ AI Agent จะสร้างขึ้นใน Workspace', content: FULL_REVIEW_TEMPLATE_CONTENT };
    }
    if (filePath === '04_review_notes/03_student_action_checklist.md' || filePath === 'templates/04_review_notes/03_student_action_checklist_TEMPLATE.md') {
      return { desc: 'เทมเพลตและผลลัพธ์ของไฟล์สรุปรายการที่นิสิตต้องแก้ไขตามลำดับความสำคัญและความเร่งด่วน', content: CHECKLIST_TEMPLATE_CONTENT };
    }
    if (filePath === '04_review_notes/99_review_state.md' || filePath === 'templates/04_review_notes/99_review_state_TEMPLATE.md') {
      return { desc: 'เทมเพลตและผลลัพธ์ของไฟล์บันทึกสถานะการตรวจ เพื่อรักษาสเตปความต่อเนื่องไม่ให้ AI วิเคราะห์งานซ้ำซ้อนในรอบหน้า', content: REVIEW_STATE_TEMPLATE_CONTENT };
    }

    // Check simulated folders database
    if (SIMULATED_FOLDERS_PREVIEW[filePath]) {
      return {
        ...SIMULATED_FOLDERS_PREVIEW[filePath],
        isFolder: true
      };
    }

    // Check simulated database
    if (SIMULATED_FILES_PREVIEW[filePath]) {
      return SIMULATED_FILES_PREVIEW[filePath];
    }

    // Fallbacks
    return {
      desc: `ไฟล์ส่วนขยายหรือเอกสารอ้างอิงในระบบ (${filePath})`,
      content: `# ${filePath}\n\nไฟล์นี้ทำหน้าที่เป็นโมดูลองค์ประกอบในเวิร์กสเปซ สำหรับรองรับการประมวลผลและการจัดระเบียบของ AI Agent`
    };
  };

  const selectedSkill = skills.find(s => s.id === selectedSkillId) || skills[0];

  // Search Filter
  const filteredSkills = skills.filter(skill => {
    const query = searchQuery.toLowerCase();
    return (
      skill.name.toLowerCase().includes(query) ||
      skill.title.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query) ||
      skill.triggers.some(t => t.toLowerCase().includes(query))
    );
  });

  // Simulator loop
  useEffect(() => {
    let timer;
    if (simPlaying) {
      timer = setInterval(() => {
        setSimStep(prev => {
          if (prev >= skills.length) {
            setSimPlaying(false);
            return 0;
          }
          const nextStep = prev + 1;
          if (nextStep <= skills.length) {
            setSelectedSkillId(skills[nextStep - 1]?.id || skills[0].id);
            return nextStep;
          }
          return 0;
        });
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [simPlaying]);

  const handleCopyTrigger = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedTrigger(text);
    setTimeout(() => setCopiedTrigger(null), 2000);
  };

  const handleCopyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const downloadSkillFile = (skill) => {
    const blob = new Blob([skill.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SKILL.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate Workspace Zip Bundle
  const downloadWorkspaceBundle = async () => {
    if (downloadState !== 'idle') return;
    setDownloadState('preparing');

    try {
      const zip = new JSZip();

      // Create folder structure
      zip.folder("input");
      zip.folder("00_inbox");
      zip.folder("00_review_instructions");
      zip.folder("01_working_text");
      
      const refs = zip.folder("02_references");
      refs.folder("bib");
      refs.folder("pdf");
      refs.folder("extracted_md");
      refs.folder("official_pages");

      zip.folder("03_results");
      zip.folder("04_review_notes");

      // Add context template file
      zip.file("00_review_instructions/00_context_notes_TEMPLATE.md", CONTEXT_NOTES_TEMPLATE_CONTENT);

      // Add templates folder
      const templatesFolder = zip.folder("templates");
      const notesTemplates = templatesFolder.folder("04_review_notes");

      notesTemplates.file("01_full_review_TEMPLATE.md", FULL_REVIEW_TEMPLATE_CONTENT);
      notesTemplates.file("03_student_action_checklist_TEMPLATE.md", CHECKLIST_TEMPLATE_CONTENT);
      notesTemplates.file("99_review_state_TEMPLATE.md", REVIEW_STATE_TEMPLATE_CONTENT);

      // Add Agent configs
      zip.file("AGENTS.md", AGENTS_MD_CONTENT);
      zip.file("CLAUDE.md", CLAUDE_MD_CONTENT);
      zip.file("README.md", README_MD_CONTENT);

      // Add Modular Skills
      const agentsFolder = zip.folder(".agents");
      const skillsFolder = agentsFolder.folder("skills");

      skills.forEach(s => {
        const sFolder = skillsFolder.folder(s.id);
        sFolder.file("SKILL.md", s.markdown);
      });

      // Generate Zip
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = "thesis_review_workspace_bundle.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadState('success');
      setTimeout(() => {
        setDownloadState('idle');
      }, 2500);
    } catch (err) {
      console.error("Failed to generate zip bundle:", err);
      setDownloadState('idle');
    }
  };

  // Helper to determine highlight color of folder tree in visualizer
  const getFileHighlightClass = (filePath) => {
    if (!selectedSkill) return 'text-lovable-charcoal/80 cursor-pointer';
    
    // Check if output
    const isOutput = selectedSkill.outputs.some(out => {
      if (out.path.endsWith('/*') || out.path.endsWith('/*.bib') || out.path.endsWith('/*.pdf')) {
        const base = out.path.split('/')[0];
        return filePath.startsWith(base);
      }
      return out.path === filePath;
    });

    if (isOutput) {
      return 'bg-emerald-50 text-emerald-800 border border-emerald-250 font-bold cursor-pointer';
    }

    // Check if input
    const isInput = selectedSkill.inputs.some(inp => {
      if (inp.path.endsWith('/*')) {
        const base = inp.path.split('/')[0];
        return filePath.startsWith(base);
      }
      return inp.path === filePath;
    });

    if (isInput) {
      return 'bg-amber-50 text-amber-800 border border-amber-250 font-bold cursor-pointer';
    }

    return 'text-lovable-charcoal/82 hover:bg-lovable-charcoal/3 cursor-pointer';
  };

  return (
    <div className="min-h-screen bg-lovable-cream text-lovable-charcoal flex flex-col font-sans antialiased">
      
      {/* Top Navbar */}
      <header className="border-b border-lovable-border bg-lovable-cream/90 backdrop-blur-md sticky top-0 z-50 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-lovable-charcoal flex items-center justify-center shadow-lovable-inset">
              <GraduationCap className="h-4 w-4 text-lovable-offwhite" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-lovable-charcoal font-sans select-none">
                ScholarSkills
              </span>
              <span className="ml-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-lovable-charcoal/4 text-lovable-muted border border-lovable-border">
                Thesis Review
              </span>
            </div>
          </div>
          
          <nav className="flex items-center gap-1.5 p-1 rounded-md">
            <button
              onClick={() => setActiveTab('skills')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeTab === 'skills'
                  ? 'bg-lovable-charcoal text-lovable-offwhite shadow-lovable-inset border-0'
                  : 'text-lovable-muted hover:text-lovable-charcoal hover:bg-lovable-charcoal/4 border border-transparent'
              }`}
            >
              <BookOpen className="inline h-3.5 w-3.5 mr-1" />
              ชุดทักษะ
            </button>
            <button
              onClick={() => setActiveTab('visualizer')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeTab === 'visualizer'
                  ? 'bg-lovable-charcoal text-lovable-offwhite shadow-lovable-inset border-0'
                  : 'text-lovable-muted hover:text-lovable-charcoal hover:bg-lovable-charcoal/4 border border-transparent'
              }`}
            >
              <Folder className="inline h-3.5 w-3.5 mr-1" />
              แผนผัง Workspace
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeTab === 'guide'
                  ? 'bg-lovable-charcoal text-lovable-offwhite shadow-lovable-inset border-0'
                  : 'text-lovable-muted hover:text-lovable-charcoal hover:bg-lovable-charcoal/4 border border-transparent'
              }`}
            >
              <Terminal className="inline h-3.5 w-3.5 mr-1" />
              คู่มือติดตั้ง
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Display Panel */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 flex flex-col gap-12">
        
        {/* Editorial Title Section */}
        <section className="text-center md:text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-lovable-border">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-lovable-charcoal mb-4 font-sans leading-none -tracking-[1.2px]">
              Thesis Review Agent Skills.
            </h1>
            <p className="text-lovable-muted text-base leading-relaxed max-w-xl">
              เปลี่ยนร่างคำสั่งวิทยานิพนธ์จาก Prompt ขนาดยาวแบบเดิมให้กลายเป็น <strong>Modular Skills</strong> สำเร็จรูป สำหรับ AI Agent ในคอมพิวเตอร์ของคุณ (Antigravity IDE, Claude Code, Codex) คัดลอกและอัพโหลดใช้งานได้ทันที
            </p>
            
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-lovable-muted font-medium bg-lovable-cream/35 border border-lovable-border/50 px-3.5 py-2 rounded-lg max-w-xl">
              <Lightbulb className="h-4.5 w-4.5 text-amber-700 shrink-0" />
              <span className="font-semibold text-lovable-charcoal">แนะนำสำรวจ:</span>
              <button 
                onClick={() => setActiveTab('skills')} 
                className={`transition-colors font-semibold hover:text-lovable-charcoal underline ${activeTab === 'skills' ? 'text-lovable-charcoal font-bold' : 'text-lovable-muted'}`}
              >
                ชุดทักษะ AI
              </button>
              <span className="flex items-center gap-0.5"><ChevronRight className="h-3 w-3 text-lovable-muted/70 shrink-0" /> ตรวจร่างเนื้อหา</span>
              <span className="opacity-30">|</span>
              <button 
                onClick={() => setActiveTab('visualizer')} 
                className={`transition-colors font-semibold hover:text-lovable-charcoal underline ${activeTab === 'visualizer' ? 'text-lovable-charcoal font-bold' : 'text-lovable-muted'}`}
              >
                แผนผัง Workspace
              </button>
              <span className="flex items-center gap-0.5"><ChevronRight className="h-3 w-3 text-lovable-muted/70 shrink-0" /> โครงสร้างโฟลเดอร์</span>
              <span className="opacity-30">|</span>
              <button 
                onClick={() => setActiveTab('guide')} 
                className={`transition-colors font-semibold hover:text-lovable-charcoal underline ${activeTab === 'guide' ? 'text-lovable-charcoal font-bold' : 'text-lovable-muted'}`}
              >
                คู่มือติดตั้ง
              </button>
              <span className="flex items-center gap-0.5"><ChevronRight className="h-3 w-3 text-lovable-muted/70 shrink-0" /> ลำดับรันคำสั่ง</span>
            </div>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <button 
              onClick={downloadWorkspaceBundle}
              disabled={downloadState !== 'idle'}
              className={`w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md transition-all active:scale-95 shadow-lovable-inset ${
                downloadState === 'preparing' 
                  ? 'bg-lovable-charcoal/60 text-lovable-offwhite/85 cursor-wait' 
                  : downloadState === 'success' 
                    ? 'bg-emerald-600 text-lovable-offwhite shadow-none animate-in fade-in zoom-in-95' 
                    : 'bg-lovable-charcoal text-lovable-offwhite hover:opacity-90'
              }`}
            >
              {downloadState === 'preparing' ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-lovable-offwhite" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  กำลังเตรียม Workspace...
                </>
              ) : downloadState === 'success' ? (
                <>
                  <Check className="h-4 w-4 text-lovable-offwhite animate-bounce" />
                  ดาวน์โหลดสำเร็จเรียบร้อย!
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  ดาวน์โหลด Workspace Template (.zip)
                </>
              )}
            </button>
          </div>
        </section>

        {/* Tab 1: Modular Skills list & details */}
        {activeTab === 'skills' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Tab Description & Guide */}
            <div className="p-4 bg-lovable-cream/40 border border-lovable-border rounded-xl flex flex-col gap-1 shadow-sm">
              <h2 className="text-sm font-semibold text-lovable-charcoal flex items-center gap-1.5">
                <BookOpen className="h-4.5 w-4.5 text-lovable-charcoal" /> คลังชุดทักษะคำสั่ง (Modular Agent Skills)
              </h2>
              <p className="text-xs text-lovable-muted leading-relaxed">
                สแกนดูและทำความเข้าใจทักษะคำสั่งตรวจวิทยานิพนธ์ย่อยทั้ง 6 ด้าน เพื่อศึกษาเกณฑ์การประเมินคุณภาพวิชาการที่ AI Agent ใช้สืบค้นในเครื่องของคุณ (สามารถคัดลอกพรอมต์ดิบไปอัปโหลดใช้งานด้วยตนเองได้)
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Sidebar list */}
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3.5 h-4 w-4 text-lovable-muted" />
                <input
                  type="text"
                  placeholder="ค้นหาทักษะย่อย..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-lovable-cream border border-lovable-border rounded-md py-2.5 pl-9 pr-4 text-sm text-lovable-charcoal focus:outline-none focus:border-lovable-charcoal/40 transition-all placeholder:text-lovable-muted"
                />
              </div>

              <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-1">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-lovable-muted px-1 mb-1">
                  ทักษะทั้งหมด ({filteredSkills.length})
                </h3>
                {filteredSkills.map(skill => (
                  <button
                    key={skill.id}
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 flex flex-col gap-2 ${
                      selectedSkillId === skill.id
                        ? 'bg-lovable-offwhite border-lovable-charcoal/40 shadow-sm'
                        : 'bg-transparent border-lovable-border hover:bg-lovable-charcoal/4'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-lovable-charcoal">
                        {skill.title}
                      </span>
                    </div>
                    <p className="text-xs text-lovable-muted leading-relaxed line-clamp-2">
                      {skill.description}
                    </p>
                  </button>
                ))}
                {filteredSkills.length === 0 && (
                  <div className="p-8 text-center border border-dashed border-lovable-border rounded-xl text-lovable-muted text-xs">
                    ไม่พบทักษะที่เกี่ยวข้อง
                  </div>
                )}
              </div>
            </div>

            {/* Details Panel */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              
              {/* Header card details */}
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-4">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-lovable-border pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-lovable-charcoal leading-snug">{selectedSkill.title}</h2>
                    <span className="text-[11px] text-lovable-muted font-mono bg-lovable-cream px-2 py-0.5 border border-lovable-border rounded">
                      .agents/skills/{selectedSkill.name}/
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => downloadSkillFile(selectedSkill)}
                      className="px-3 py-1.5 bg-lovable-cream hover:bg-lovable-charcoal/4 text-lovable-charcoal border border-lovable-border rounded-md text-xs font-semibold transition-all flex items-center gap-1"
                    >
                      <Download className="h-3.5 w-3.5" />
                      ดาวน์โหลด
                    </button>
                    <button
                      onClick={() => handleCopyCode(selectedSkill.markdown)}
                      className="px-3 py-1.5 bg-lovable-cream hover:bg-lovable-charcoal/4 text-lovable-charcoal border border-lovable-border rounded-md text-xs font-semibold transition-all flex items-center gap-1"
                    >
                      {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedCode ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-lovable-charcoal/82 leading-relaxed">
                  {selectedSkill.description}
                </p>

                {/* Triggers list */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-lovable-muted mb-2">คำสั่งพิมพ์เรียกใช้งานที่แนะนำ (Triggers)</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.triggers.slice(0, 2).map(trigger => (
                      <button
                        key={trigger}
                        onClick={() => handleCopyTrigger(trigger)}
                        className="group flex items-center gap-1 px-2.5 py-1.5 bg-lovable-cream border border-lovable-border hover:border-lovable-charcoal/40 rounded text-xs text-lovable-charcoal font-mono transition-all animate-fade-in"
                        title="คลิกคัดลอกคำสั่ง"
                      >
                        <code>{trigger}</code>
                        {copiedTrigger === trigger ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3 opacity-30 group-hover:opacity-100 transition-opacity" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input & Output Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  <div className="p-4 rounded-lg bg-lovable-cream/50 border border-lovable-border">
                    <h5 className="text-[10px] font-bold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                      เอกสารขาเข้า (Inputs)
                    </h5>
                    <ul className="text-xs flex flex-col gap-2">
                      {selectedSkill.inputs.map(inp => (
                        <li key={inp.path} className="flex flex-col gap-0.5">
                          <span className="font-mono text-lovable-charcoal font-bold">{inp.path}</span>
                          <span className="text-lovable-muted">{inp.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-lg bg-lovable-cream/50 border border-lovable-border">
                    <h5 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                      รายงานผลลัพธ์ (Outputs)
                    </h5>
                    <ul className="text-xs flex flex-col gap-2">
                      {selectedSkill.outputs.map(out => (
                        <li key={out.path} className="flex flex-col gap-0.5">
                          <span className="font-mono text-lovable-charcoal font-bold">{out.path}</span>
                          <span className="text-lovable-muted">{out.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* How to use this skill */}
                <div className="border-t border-lovable-border pt-4 mt-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-lovable-muted mb-2.5">วิธีใช้งานทักษะนี้ (How to use)</h4>
                  <div className="flex flex-col gap-2.5 bg-lovable-cream/35 p-4 rounded-lg border border-lovable-border text-xs leading-relaxed">
                    <div className="flex gap-2.5">
                      <span className="h-5 w-5 shrink-0 rounded-full bg-lovable-charcoal text-lovable-offwhite flex items-center justify-center text-[10px] font-bold">1</span>
                      <p className="text-lovable-charcoal/80">
                        จัดเตรียมเอกสารและวางไฟล์ขาเข้า (Inputs) ให้เรียบร้อยตามตำแหน่งที่ระบุ: <strong className="font-mono text-lovable-charcoal font-semibold">{selectedSkill.inputs.map(i => i.path).join(', ')}</strong>
                      </p>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="h-5 w-5 shrink-0 rounded-full bg-lovable-charcoal text-lovable-offwhite flex items-center justify-center text-[10px] font-bold">2</span>
                      <p className="text-lovable-charcoal/80">
                        เปิดโปรแกรม AI Agent (เช่น Antigravity IDE หรือ Claude Code) ขึ้นมาทำงานในโฟลเดอร์โครงการนี้
                      </p>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="h-5 w-5 shrink-0 rounded-full bg-lovable-charcoal text-lovable-offwhite flex items-center justify-center text-[10px] font-bold">3</span>
                      <p className="text-lovable-charcoal/80">
                        พิมพ์สั่งเอเจนต์ผ่านช่องแชต เช่น <code className="px-1.5 py-0.5 bg-lovable-cream rounded text-lovable-charcoal border border-lovable-border font-mono font-bold">"{selectedSkill.triggers[0]}"</code> แล้วกดส่งคำสั่ง
                      </p>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="h-5 w-5 shrink-0 rounded-full bg-lovable-charcoal text-lovable-offwhite flex items-center justify-center text-[10px] font-bold">4</span>
                      <p className="text-lovable-charcoal/80">
                        AI Agent จะดึงเนื้อหาตามทักษะและประมวลผลสร้างไฟล์รายงานผลลัพธ์ (Outputs) ไว้ใน Workspace ของนิสิตโดยอัตโนมัติ
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Code preview block */}
              <div className="border border-lovable-border rounded-xl bg-lovable-charcoal overflow-hidden flex flex-col shadow-sm">
                <div className="px-4 py-2 bg-lovable-charcoal border-b border-lovable-border/20 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCode className="h-4 w-4 text-lovable-offwhite/80" />
                    <span className="text-xs font-semibold text-lovable-offwhite/80 font-mono">SKILL.md</span>
                  </div>
                  <span className="text-[9px] text-lovable-offwhite/50 font-mono">MARKDOWN</span>
                </div>

                <div className="p-6 font-mono text-xs text-lovable-offwhite overflow-x-auto max-h-[350px] leading-relaxed whitespace-pre-wrap">
                  {selectedSkill.markdown}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

        {/* Tab 2: Visualizer mapping */}
        {activeTab === 'visualizer' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Tab Description Header */}
            <div className="p-4 bg-lovable-cream/40 border border-lovable-border rounded-xl flex flex-col gap-1 shadow-sm">
              <h2 className="text-sm font-semibold text-lovable-charcoal flex items-center gap-1.5">
                <Folder className="h-4.5 w-4.5 text-lovable-charcoal" /> แผนผังโครงสร้าง Workspace
              </h2>
              <p className="text-xs text-lovable-muted leading-relaxed">
                จำลองโครงสร้างระบบไฟล์และไดเรกทอรีวิจัยในเครื่องคอมพิวเตอร์ของคุณ เพื่อศึกษาตำแหน่งของไฟล์ร่างเล่มหลัก โฟลเดอร์จัดเก็บอ้างอิง คลังรายงานตรวจของ AI และเกณฑ์บริบทวิทยานิพนธ์ (คลิกที่โฟลเดอร์หรือไฟล์ใด ๆ เพื่อเปิดอ่านคำอธิบายหน้าที่และสเตปที่คำสั่งเชื่อมโยง)
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Visualizer sidebar */}
            <div className="flex flex-col gap-6">
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-4">
                <h3 className="text-base font-semibold text-lovable-charcoal flex items-center gap-2">
                  <Folder className="h-4 w-4 text-lovable-charcoal" />
                  สเตปการทำงานและ Workspace
                </h3>
                <p className="text-xs text-lovable-muted leading-relaxed">
                  เมื่อคุณเลือกทักษะ AI (Step 1-6) ทางขวาจะไฮไลท์ตำแหน่งแฟ้มที่สุ่มตรวจ โดยสีส้มคือข้อมูลนำเข้า และสีเขียวคือเอกสารรายงานที่ AI วิเคราะห์และขยายขอบเขตขึ้นมา
                </p>

                {/* Simulator controllers */}
                <div className="border-t border-lovable-border pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-lovable-charcoal">จำลองการรันระบบอัตโนมัติ</span>
                    <span className="text-[10px] font-mono text-lovable-muted">Step {simStep}/6</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSimPlaying(!simPlaying)}
                      className={`flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded-md text-xs font-semibold transition-all ${
                        simPlaying
                          ? 'border border-lovable-charcoal/40 text-lovable-charcoal hover:bg-lovable-charcoal/4'
                          : 'bg-lovable-charcoal text-lovable-offwhite shadow-lovable-inset hover:opacity-90'
                      }`}
                    >
                      {simPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" /> หยุดวนลูป
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" /> เล่นวนลูป
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => { setSimStep(0); setSimPlaying(false); }}
                      className="p-2 border border-lovable-border hover:bg-lovable-charcoal/4 text-lovable-charcoal rounded-md transition-all"
                      title="รีเซ็ต"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Vertical Step Buttons */}
                <div className="flex flex-col gap-1 mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-lovable-muted px-1 mb-1">ลำดับการตรวจ</span>
                  {skills.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelectedSkillId(s.id);
                        setSimStep(idx + 1);
                      }}
                      className={`text-left text-xs p-2 rounded-md border transition-all ${
                        selectedSkillId === s.id
                          ? 'bg-lovable-cream border-lovable-charcoal/40 font-semibold text-lovable-charcoal shadow-sm'
                          : 'bg-transparent border-transparent text-lovable-muted hover:text-lovable-charcoal'
                      }`}
                    >
                      สเตป {idx + 1}: {s.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tree viewer panel */}
            <div className="lg:col-span-2 p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-6 shadow-sm min-h-[500px]">
              
              <div className="flex justify-between items-center border-b border-lovable-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-lovable-charcoal"></span>
                  <span className="text-xs font-semibold text-lovable-charcoal">
                    สถานะการทำงาน: {selectedSkill.name}
                  </span>
                </div>
                <div className="flex gap-4 text-[10px] font-bold">
                  <span className="flex items-center gap-1 text-amber-800">
                    <span className="h-2 w-2 rounded bg-amber-200 border border-amber-300"></span> ข้อมูลขาเข้า (Input)
                  </span>
                  <span className="flex items-center gap-1 text-emerald-800">
                    <span className="h-2 w-2 rounded bg-emerald-200 border border-emerald-300"></span> ผลลัพธ์ขาออก (Output)
                  </span>
                </div>
              </div>

              {/* Directory Tree */}
              <div className="flex flex-col gap-1.5 font-mono text-xs select-none">
                
                {/* Visualizer Helper Tip Card */}
                <div className="mb-4 p-3 bg-amber-50/45 border border-amber-200/50 rounded-lg text-xs font-sans text-amber-900 leading-relaxed flex items-start gap-2 shadow-sm">
                  <Lightbulb className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">แนะนำการใช้งาน:</span> คุณสามารถคลิกเลือกที่ <strong>โฟลเดอร์ (Folder)</strong> หรือ <strong>ไฟล์ (File)</strong> ใดก็ได้ในแผนผังด้านล่างนี้เพื่อเปิดดูรายละเอียดประเด็นขอบเขตเนื้อหา หรือดูความสัมพันธ์ว่าคำสั่ง AI Agent ตัวไหนที่จะเข้ามาเปิดสแกนอ่านหรือเขียนผลลัพธ์ของไฟล์ดังกล่าว
                  </div>
                </div>
                
                <div 
                  onClick={() => handleFileClick('my_thesis_workspace/')}
                  className="flex items-center gap-2 text-lovable-charcoal font-bold mb-1 cursor-pointer hover:bg-lovable-charcoal/4 rounded p-1 transition-all"
                >
                  <Folder className="inline-block h-3.5 w-3.5 text-lovable-charcoal/80" /> <span className="underline">my_thesis_workspace/</span>
                </div>

                {/* 00_inbox */}
                <div className="pl-6 flex flex-col gap-1">
                  <div 
                    onClick={() => handleFileClick('00_inbox/')}
                    className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('00_inbox')}`}
                  >
                    <Folder className="h-3.5 w-3.5 opacity-60" /> 00_inbox/
                  </div>
                  <div className="pl-6 flex flex-col gap-0.5">
                    <div 
                      onClick={() => handleFileClick('00_inbox/draft_v1.docx')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('00_inbox/draft_v1.docx')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> draft_v1.docx
                    </div>
                    <div 
                      onClick={() => handleFileClick('00_inbox/references.bib')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('00_inbox/references.bib')}`}
                    >
                      <FileCode className="h-3.5 w-3.5 opacity-40" /> references.bib
                    </div>
                  </div>
                </div>

                {/* 00_review_instructions */}
                <div className="pl-6 flex flex-col gap-1 mt-1">
                  <div 
                    onClick={() => handleFileClick('00_review_instructions/')}
                    className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('00_review_instructions')}`}
                  >
                    <Folder className="h-3.5 w-3.5 opacity-60" /> 00_review_instructions/
                  </div>
                  <div className="pl-6 flex flex-col gap-0.5">
                    <div 
                      onClick={() => handleFileClick('00_review_instructions/00_context_notes_TEMPLATE.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('00_review_instructions/00_context_notes_TEMPLATE.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40 text-amber-600/70" /> 00_context_notes_TEMPLATE.md <span className="text-[9px] text-slate-400 font-bold">(ไฟล์ป้อนข้อมูลนำเข้า)</span>
                    </div>
                    <div 
                      onClick={() => handleFileClick('00_review_instructions/review_profile.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('00_review_instructions/review_profile.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> review_profile.md
                    </div>
                    <div 
                      onClick={() => handleFileClick('00_review_instructions/document_map.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('00_review_instructions/document_map.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> document_map.md
                    </div>
                    <div 
                      onClick={() => handleFileClick('00_review_instructions/missing_inputs.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('00_review_instructions/missing_inputs.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> missing_inputs.md
                    </div>
                  </div>
                </div>

                {/* 01_working_text */}
                <div className="pl-6 flex flex-col gap-1 mt-1">
                  <div 
                    onClick={() => handleFileClick('01_working_text/')}
                    className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('01_working_text')}`}
                  >
                    <Folder className="h-3.5 w-3.5 opacity-60" /> 01_working_text/
                  </div>
                  <div className="pl-6 flex flex-col gap-0.5">
                    <div 
                      onClick={() => handleFileClick('01_working_text/draft_v1.docx')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('01_working_text/draft_v1.docx')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> draft_v1.docx
                    </div>
                  </div>
                </div>

                {/* 02_references */}
                <div className="pl-6 flex flex-col gap-1 mt-1">
                  <div 
                    onClick={() => handleFileClick('02_references/')}
                    className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 text-lovable-charcoal ${getFileHighlightClass('02_references')}`}
                  >
                    <Folder className="h-3.5 w-3.5 opacity-60" /> 02_references/
                  </div>
                  
                  <div className="pl-6 flex flex-col gap-1">
                    <div 
                      onClick={() => handleFileClick('02_references/bib/')}
                      className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('02_references/bib')}`}
                    >
                      <Folder className="h-3.5 w-3.5 opacity-60" /> bib/
                    </div>
                    <div className="pl-6">
                      <div 
                        onClick={() => handleFileClick('02_references/bib/references.bib')}
                        className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('02_references/bib/references.bib')}`}
                      >
                        <FileCode className="h-3.5 w-3.5 opacity-40" /> references.bib
                      </div>
                    </div>

                    <div 
                      onClick={() => handleFileClick('02_references/pdf/')}
                      className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('02_references/pdf')}`}
                    >
                      <Folder className="h-3.5 w-3.5 opacity-60" /> pdf/
                    </div>
                    <div 
                      onClick={() => handleFileClick('02_references/extracted_md/')}
                      className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('02_references/extracted_md')}`}
                    >
                      <Folder className="h-3.5 w-3.5 opacity-60" /> extracted_md/
                    </div>
                  </div>
                </div>

                {/* 03_results */}
                <div className="pl-6 flex flex-col gap-1 mt-1">
                  <div 
                    onClick={() => handleFileClick('03_results/')}
                    className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('03_results')}`}
                  >
                    <Folder className="h-3.5 w-3.5 opacity-60" /> 03_results/
                  </div>
                </div>

                {/* 04_review_notes */}
                <div className="pl-6 flex flex-col gap-1 mt-1">
                  <div 
                    onClick={() => handleFileClick('04_review_notes/')}
                    className={`p-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer hover:bg-lovable-charcoal/4 ${getFileHighlightClass('04_review_notes')}`}
                  >
                    <Folder className="h-3.5 w-3.5 opacity-60" /> 04_review_notes/
                  </div>
                  <div className="pl-6 flex flex-col gap-0.5">
                    <div 
                      onClick={() => handleFileClick('04_review_notes/01_full_review.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('04_review_notes/01_full_review.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> 01_full_review.md
                    </div>
                    <div 
                      onClick={() => handleFileClick('04_review_notes/02_reference_audit.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('04_review_notes/02_reference_audit.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> 02_reference_audit.md
                    </div>
                    <div 
                      onClick={() => handleFileClick('04_review_notes/03_student_action_checklist.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('04_review_notes/03_student_action_checklist.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> 03_student_action_checklist.md
                    </div>
                    <div 
                      onClick={() => handleFileClick('04_review_notes/04_logic_traceability.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('04_review_notes/04_logic_traceability.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> 04_logic_traceability.md
                    </div>
                    <div 
                      onClick={() => handleFileClick('04_review_notes/99_review_state.md')}
                      className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('04_review_notes/99_review_state.md')}`}
                    >
                      <FileText className="h-3.5 w-3.5 opacity-40" /> 99_review_state.md
                    </div>
                  </div>
                </div>

                {/* Root Config Files */}
                <div className="pl-6 flex flex-col gap-0.5 mt-2 border-t border-lovable-border/10 pt-2">
                  <div 
                    onClick={() => handleFileClick('AGENTS.md')}
                    className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('AGENTS.md')}`}
                  >
                    <FileCode className="h-3.5 w-3.5 opacity-45" /> AGENTS.md <span className="text-[9px] text-lovable-muted font-bold">(ไฟล์ระบุสิทธิ์ตรวจ AI)</span>
                  </div>
                  <div 
                    onClick={() => handleFileClick('CLAUDE.md')}
                    className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('CLAUDE.md')}`}
                  >
                    <FileCode className="h-3.5 w-3.5 opacity-45" /> CLAUDE.md <span className="text-[9px] text-lovable-muted font-bold">(ไฟล์ระบุสิทธิ์ Claude Code)</span>
                  </div>
                  <div 
                    onClick={() => handleFileClick('README.md')}
                    className={`p-1 rounded transition-all flex items-center gap-1.5 ${getFileHighlightClass('README.md')}`}
                  >
                    <FileText className="h-3.5 w-3.5 opacity-45" /> README.md <span className="text-[9px] text-lovable-muted font-bold">(คู่มือเริ่มต้น)</span>
                  </div>
                </div>

          </div>
        </div>
      </div>
    </div>
  )}

        {/* Tab 3: Guide step-by-step */}
        {activeTab === 'guide' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Tab Description Header */}
            <div className="p-4 bg-lovable-cream/40 border border-lovable-border rounded-xl flex flex-col gap-1 shadow-sm">
              <h2 className="text-sm font-semibold text-lovable-charcoal flex items-center gap-1.5">
                <Terminal className="h-4.5 w-4.5 text-lovable-charcoal" /> คู่มือการติดตั้งและคำสั่งเอเจนต์
              </h2>
              <p className="text-xs text-lovable-muted leading-relaxed">
                คู่มือขั้นตอนปฏิบัติงานจริงสำหรับนิสิต โดยครอบคลุมตั้งแต่โปรแกรมที่จำเป็นต้องดาวน์โหลด เอกสารวิจัยที่ต้องเตรียม ความรับผิดชอบด้านข้อมูลส่วนบุคคล และลำดับขั้นตอนคำสั่ง Prompt สำหรับพิมพ์ป้อนคุยกับ AI Agent ตั้งแต่การสร้างห้องทำงานไปจนถึงการเช็คประวัติการแก้ไขและรักษาสถานะตรวจ
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Guide sidebar - Prerequisites & Tips */}
            <div className="flex flex-col gap-6">
              {/* Prerequisites */}
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-4 shadow-sm">
                <h3 className="text-base font-semibold text-lovable-charcoal flex items-center gap-2">
                  <GraduationCap className="h-4.5 w-4.5 text-lovable-charcoal" />
                  สิ่งที่ต้องเตรียมไว้ล่วงหน้า
                </h3>
                <p className="text-xs text-lovable-muted leading-relaxed">
                  ก่อนเริ่มต้นติดตั้งเวิร์กสเปซ โปรดตรวจสอบให้แน่ใจว่าคุณได้จัดเตรียมสิ่งเหล่านี้เรียบร้อยแล้ว:
                </p>

                <ul className="text-xs flex flex-col gap-3 mt-1 text-lovable-charcoal/80">
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-lovable-charcoal/40 mt-1.5 shrink-0"></span>
                    <span><strong>ไฟล์ร่างวิทยานิพนธ์หลัก</strong>: รองรับทั้งนามสกุล <code className="px-1 py-0.5 bg-lovable-cream rounded text-[10px] font-mono border border-lovable-border">.tex</code> (LaTeX), <code className="px-1 py-0.5 bg-lovable-cream rounded text-[10px] font-mono border border-lovable-border">.docx</code> (MS Word), หรือ <code className="px-1 py-0.5 bg-lovable-cream rounded text-[10px] font-mono border border-lovable-border">.md</code> (Markdown)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-lovable-charcoal/40 mt-1.5 shrink-0"></span>
                    <span><strong>รายการเอกสารอ้างอิง</strong>: ไฟล์คีย์บรรณานุกรม <code className="px-1 py-0.5 bg-lovable-cream rounded text-[10px] font-mono border border-lovable-border">.bib</code> (BibTeX), RIS หรือ Reference PDF ฉบับเต็มสำหรับสแกนจับคู่</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-lovable-charcoal/40 mt-1.5 shrink-0"></span>
                    <span><strong>โปรแกรม AI Agent</strong>: โปรแกรมช่วยเหลือที่สามารถเขียนและอ่านไฟล์ในเครื่องได้ เช่น Antigravity IDE หรือ Claude Code CLI</span>
                  </li>
                </ul>
              </div>

              {/* Tips */}
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-4 shadow-sm">
                <h3 className="text-base font-semibold text-lovable-charcoal flex items-center gap-2">
                  <Info className="h-4.5 w-4.5 text-lovable-charcoal" />
                  ประสิทธิภาพการวิเคราะห์
                </h3>
                <p className="text-xs text-lovable-muted leading-relaxed">
                  โครงสร้างเวิร์กสเปซของ ScholarSkills ถูกออกแบบมาเพื่อแบ่งเบาการทำงานของ AI Agent โดยแบ่งการวิเคราะห์ตาม <strong>Modular Skills</strong> ย่อย 6 ด้าน ซึ่งช่วยประหยัดโควตา Token ได้สูงสุดถึง 60% เมื่อเทียบกับการรัน Prompt ยาวเพียงครั้งเดียว
                </p>
              </div>

              {/* Ethical Disclaimer Card */}
              <div className="p-6 rounded-xl bg-amber-50/40 border border-amber-200/70 flex flex-col gap-4 shadow-sm animate-fade-in">
                <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                  <ShieldAlert className="h-4.5 w-4.5 text-amber-750" />
                  ข้อจำกัดและจริยธรรมการใช้งาน AI
                </h3>
                <p className="text-xs text-amber-800 leading-relaxed">
                  AI เป็นเพียง<strong>ผู้ช่วยวิเคราะห์ทางวิชาการ</strong>ชี้พิกัดเพื่อปรับปรุงเนื้อหาเท่านั้น ไม่ใช่เจ้าของงานวิจัย และไม่สามารถทดแทนการสอบทานโดยอาจารย์ที่ปรึกษาได้
                </p>
                <p className="text-[11px] text-amber-900/90 leading-relaxed font-semibold">
                  ⚠️ นิสิตต้องทำการตรวจสอบความถูกต้องของเนื้อหา ข้ออ้างสิทธิ์ (Claims) รวมถึงห้ามอ้างอิงข้อมูลที่ AI สังเคราะห์ขึ้นมาเอง (เช่น Citation, DOI หรือสถิติที่ไม่มีอยู่จริง) โดยเด็ดขาด
                </p>
              </div>
            </div>

            {/* Main setup wizard */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              
              {/* Part 1: Installation & Setup */}
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-6 shadow-sm">
                <h2 className="text-lg font-semibold text-lovable-charcoal pb-3 border-b border-lovable-border">
                  1. การเริ่มติดตั้งและเตรียม Workspace (Setup Steps)
                </h2>
                
                <div className="flex flex-col gap-6">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-md bg-lovable-charcoal text-lovable-offwhite text-xs font-semibold flex items-center justify-center shrink-0">
                      1
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-sm font-semibold text-lovable-charcoal">ดาวน์โหลดและเตรียมไดเรกทอรี</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        กดปุ่ม <strong>"ดาวน์โหลด Workspace Template (.zip)"</strong> ด้านบนเพื่อรับชุดโครงร่าง Workspace และแตกไฟล์ ZIP ลงในโฟลเดอร์วิทยานิพนธ์ใหม่ของคุณ
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-md bg-lovable-charcoal text-lovable-offwhite text-xs font-semibold flex items-center justify-center shrink-0">
                      2
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-sm font-semibold text-lovable-charcoal">นำไฟล์ร่างงานวิจัยและเอกสารอ้างอิงใส่ใน Inbox</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        คัดลอกไฟล์ร่างเล่มวิทยานิพนธ์หลัก (Word, LaTeX, หรือ Markdown) และคีย์บรรณานุกรมที่มีอยู่เดิมของคุณ ไปจัดเตรียมไว้ในโฟลเดอร์นำเข้า <code className="px-1 py-0.5 bg-lovable-cream rounded text-[10px] font-mono border border-lovable-border">00_inbox/</code>
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-md bg-lovable-charcoal text-lovable-offwhite text-xs font-semibold flex items-center justify-center shrink-0">
                      3
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-sm font-semibold text-lovable-charcoal">กรอกข้อมูลบริบทเริ่มต้น (มีมาให้พร้อมในชุดดาวน์โหลด)</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        เปิดไฟล์ <code className="px-1.5 py-0.5 bg-lovable-cream rounded text-lovable-charcoal border border-lovable-border font-mono font-bold">00_review_instructions/00_context_notes_TEMPLATE.md</code> <strong>ที่แนบมากับโฟลเดอร์ดาวน์โหลดเริ่มต้น (ไม่ต้องสร้างใหม่เอง)</strong> จากนั้นแก้ไขและกรอกรายละเอียดของตนเอง เช่น สาขาวิชา เป้าหมายวารสารที่ต้องการส่งตรวจ หรือสัญญากติกาหลักสูตรเพื่อให้ AI Agent เข้าใจขอบเขตงานของคุณ
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Part 2: Command Workflow */}
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-6 shadow-sm">
                <div className="border-b border-lovable-border pb-3 flex flex-col gap-1">
                  <h2 className="text-lg font-semibold text-lovable-charcoal">
                    2. ลำดับคำสั่งเรียกใช้งาน AI Agent (Prompt Command Workflow)
                  </h2>
                  <p className="text-xs text-lovable-muted leading-relaxed">
                    เมื่อเปิดโปรแกรม AI Agent (เช่น Antigravity หรือ Claude Code CLI) ในโฟลเดอร์ ให้เริ่มป้อนคำสั่งตามลำดับการทำงานที่ถูกต้องดังนี้:
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Step A: Organize Inbox */}
                  <div className="flex gap-4 items-start relative pl-8 border-l-2 border-lovable-border/30 pb-4">
                    <div className="absolute -left-[13px] top-0 h-6 w-6 rounded-full bg-lovable-cream border-2 border-lovable-charcoal flex items-center justify-center text-[10px] font-bold text-lovable-charcoal">
                      A
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          ลำดับแรกสุด: จัดระเบียบไดเรกทอรี
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-lovable-charcoal">จัดระเบียบไฟล์ข้อมูลนำเข้าทั้งหมด</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        พิมพ์สั่ง AI Agent ด้วยคำสั่งนี้ในหน้าแชท เพื่อแยกไฟล์ทั้งหมดจาก Inbox ไปยังโฟลเดอร์ของตนเอง:
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="px-2 py-1 bg-lovable-charcoal text-lovable-offwhite rounded text-xs font-mono select-all">
                          init workspace จากไฟล์รวม
                        </code>
                      </div>
                    </div>
                  </div>

                  {/* Step B: Prepare Instructions */}
                  <div className="flex gap-4 items-start relative pl-8 border-l-2 border-lovable-border/30 pb-4">
                    <div className="absolute -left-[13px] top-0 h-6 w-6 rounded-full bg-lovable-cream border-2 border-lovable-charcoal flex items-center justify-center text-[10px] font-bold text-lovable-charcoal">
                      B
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-lovable-muted bg-lovable-cream px-2 py-0.5 rounded border border-lovable-border">
                          ลำดับสอง: วิเคราะห์และจัดตั้งข้อมูล
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-lovable-charcoal">เตรียมแผนผังบริบทงานวิจัย</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        สแกนบทนำและเอกสารอ้างอิงของคุณเพื่อจัดสร้าง Profile งานวิจัยโดยอัตโนมัติ:
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="px-2 py-1 bg-lovable-charcoal text-lovable-offwhite rounded text-xs font-mono select-all">
                          เตรียม instruction จากงานปัจจุบัน
                        </code>
                      </div>
                    </div>
                  </div>

                  {/* Step C: Full Review */}
                  <div className="flex gap-4 items-start relative pl-8 border-l-2 border-lovable-border/30 pb-4">
                    <div className="absolute -left-[13px] top-0 h-6 w-6 rounded-full bg-lovable-cream border-2 border-lovable-charcoal flex items-center justify-center text-[10px] font-bold text-lovable-charcoal">
                      C
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-250 font-sans">
                          ลำดับสาม: เริ่มทำการตรวจประเมิน
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-lovable-charcoal">สั่งการวิเคราะห์เชิงลึกและสร้างรายงาน</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        สั่งให้ AI ประเมินวิทยานิพนธ์หลักและตรวจสอบบรรณานุกรมอ้างอิงทั้งหมด:
                      </p>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <code className="px-2 py-1 bg-lovable-charcoal text-lovable-offwhite rounded text-xs font-mono select-all">
                          ประเมิน
                        </code>
                        <span className="text-[10px] text-lovable-muted font-bold">(ตรวจรอบด้าน)</span>
                        <span className="text-lovable-border">|</span>
                        <code className="px-2 py-1 bg-lovable-charcoal text-lovable-offwhite rounded text-xs font-mono select-all">
                          ตรวจอ้างอิง
                        </code>
                        <span className="text-[10px] text-lovable-muted font-bold">(วิเคราะห์บรรณานุกรม)</span>
                      </div>
                    </div>
                  </div>

                  {/* Step D: Continuous Iterative Review */}
                  <div className="flex gap-4 items-start relative pl-8 pb-1">
                    <div className="absolute -left-[13px] top-0 h-6 w-6 rounded-full bg-lovable-cream border-2 border-lovable-charcoal flex items-center justify-center text-[10px] font-bold text-lovable-charcoal">
                      D
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-sans">
                          ลำดับต่อเนื่อง: แก้ประเด็นและประเมินซ้ำ
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-lovable-charcoal">รันต่อรอบสองเพื่อประหยัดโควตาและลดการรันซ้ำซ้อน</h3>
                      <p className="text-xs text-lovable-muted leading-relaxed">
                        เมื่อคุณอัปเดตไฟล์วิทยานิพนธ์หรือเพิ่มเติมประเด็นแล้ว ให้สั่ง AI ทำต่อจากสถานะเดิม โดยใช้คำสั่งนี้เพื่อหลีกเลี่ยงการวิเคราะห์ซ้ำหัวข้อที่ผ่านแล้ว:
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="px-2 py-1 bg-lovable-charcoal text-lovable-offwhite rounded text-xs font-mono select-all">
                          ประเมินต่อจาก 04_review_notes/99_review_state.md
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agent Config Preview Section */}
              <div className="p-6 rounded-xl bg-lovable-offwhite border border-lovable-border flex flex-col gap-4 shadow-sm">
                <h3 className="text-base font-semibold text-lovable-charcoal flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  ไฟล์ตั้งค่าและคู่มือสำหรับการรัน (Agent Config Files)
                </h3>
                <p className="text-xs text-lovable-muted leading-relaxed">
                  หากต้องการตรวจสอบความถูกต้อง หรือต้องการสร้างไฟล์เหล่านี้ทีละไฟล์โดยไม่แตกไฟล์จากชุด ZIP สามารถอ่านรายละเอียดและกดคัดลอกรหัสเพื่อไปสร้างได้โดยตรง:
                </p>

                {/* Mini Tabs */}
                <div className="flex gap-2 border-b border-lovable-border pb-2">
                  {['AGENTS.md', 'CLAUDE.md', 'README.md'].map(fileName => (
                    <button
                      key={fileName}
                      onClick={() => setPreviewFileName(fileName)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                        previewFileName === fileName
                          ? 'bg-lovable-charcoal text-lovable-offwhite shadow-lovable-inset border-0'
                          : 'text-lovable-muted hover:text-lovable-charcoal hover:bg-lovable-charcoal/4'
                      }`}
                    >
                      {fileName}
                    </button>
                  ))}
                </div>

                {/* Code Preview and Copy */}
                <div className="border border-lovable-border rounded-xl bg-lovable-charcoal overflow-hidden flex flex-col shadow-sm relative">
                  <div className="px-4 py-2 bg-lovable-charcoal border-b border-lovable-border/20 flex items-center justify-between">
                    <span className="text-xs font-semibold text-lovable-offwhite/85 font-mono">{previewFileName}</span>
                    <button
                      onClick={() => handleCopyConfig(previewFileName)}
                      className="px-3 py-1.5 bg-lovable-cream/10 hover:bg-lovable-cream/20 text-lovable-offwhite rounded-md text-[10px] font-semibold transition-all flex items-center gap-1 border border-lovable-offwhite/10"
                    >
                      {copiedConfig ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedConfig ? 'คัดลอกแล้ว' : 'คัดลอก'}
                    </button>
                  </div>
                  <pre className="p-4 font-mono text-[10px] sm:text-xs text-lovable-offwhite overflow-x-auto max-h-[300px] leading-relaxed whitespace-pre-wrap">
                    {previewFileName === 'AGENTS.md' ? AGENTS_MD_CONTENT : previewFileName === 'CLAUDE.md' ? CLAUDE_MD_CONTENT : README_MD_CONTENT}
                  </pre>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      </main>

      {/* Footer */}
      <footer className="border-t border-lovable-border bg-lovable-cream text-lovable-muted text-xs py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Left Column: License & Privacy */}
          <div className="flex flex-col gap-1.5 text-left">
            <p className="font-semibold text-lovable-charcoal">© 2026 ScholarSkills Project</p>
            <p className="max-w-md opacity-75 leading-relaxed">
              สื่อการเรียนรู้และชุดทักษะ AI Agent สำหรับสนับสนุนการรีวิววิทยานิพนธ์ระดับบัณฑิตศึกษา
            </p>
            <div className="mt-1">
              <button 
                onClick={() => setShowDisclaimerModal(true)} 
                className="underline hover:text-lovable-charcoal transition-colors font-medium inline-flex items-center gap-1 active:scale-95 text-[11px]"
              >
                <Shield className="h-3.5 w-3.5 text-lovable-charcoal/60" /> ข้อจำกัดความเป็นส่วนตัวและจริยธรรมวิจัย (Privacy & Disclaimers)
              </button>
            </div>
          </div>

          {/* Right Column: Credits */}
          <div className="flex flex-col gap-2.5 text-left md:text-right">
            <div className="flex items-center md:justify-end gap-2 text-lovable-charcoal">
              <span className="font-medium text-lovable-muted">ผู้จัดทำระบบ:</span>
              <span className="font-semibold">ชนม์ธนวัฒน์ แก้วกัณฑ์</span>
              <a 
                href="https://github.com/01134K" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-1 hover:bg-lovable-charcoal/5 rounded-md transition-all active:scale-95 flex items-center justify-center border border-lovable-border/20 bg-lovable-cream/50 shadow-sm"
                title="GitHub Profile"
              >
                <Github className="h-4 w-4 text-lovable-charcoal" />
              </a>
            </div>
            
            <p className="text-[11px] opacity-75 max-w-sm md:max-w-md leading-relaxed">
              พัฒนาต่อยอดจาก{' '}
              <a 
                href="https://punpiti.github.io/thesis-review-prompt-pack/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="underline hover:text-lovable-charcoal transition-colors font-medium"
              >
                Thesis Review Prompt Pack
              </a>{' '}
              โดย รศ.ดร. พันธุ์ปิติ เปี่ยมสง่า (มหาวิทยาลัยเกษตรศาสตร์)
            </p>
          </div>
        </div>
      </footer>

      {/* File Preview Modal */}
      {selectedFileForPreview && (
        <div 
          className="fixed inset-0 bg-lovable-charcoal/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedFileForPreview(null)}
        >
          <div 
            className="bg-[#f7f4ed] border border-lovable-border rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-205"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            {(() => {
              const fileInfo = getFilePreviewInfo(selectedFileForPreview);
              const isFolder = fileInfo?.isFolder;
              return (
                <div className="px-6 py-4 bg-lovable-cream border-b border-lovable-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isFolder ? (
                      <Folder className="h-5 w-5 text-lovable-charcoal/80" />
                    ) : (
                      <FileCode className="h-5 w-5 text-lovable-charcoal/80" />
                    )}
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-lovable-charcoal font-mono leading-tight">
                        {selectedFileForPreview}
                      </span>
                      <span className="text-[10px] text-lovable-muted mt-0.5">
                        {isFolder ? 'Workspace Folder Information' : 'Workspace Template File Preview'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {!isFolder && fileInfo && (
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(fileInfo.content);
                          setCopiedFileContent(true);
                          setTimeout(() => setCopiedFileContent(false), 2000);
                        }}
                        className="px-3 py-1.5 bg-lovable-charcoal text-lovable-offwhite rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 shadow-lovable-inset hover:opacity-90 active:scale-95"
                      >
                        {copiedFileContent ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                        {copiedFileContent ? 'คัดลอกแล้ว' : 'คัดลอก'}
                      </button>
                    )}
                    
                    <button
                      onClick={() => setSelectedFileForPreview(null)}
                      className="p-1.5 hover:bg-lovable-charcoal/5 text-lovable-muted hover:text-lovable-charcoal rounded-md transition-colors"
                      title="ปิด"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-5 overflow-y-auto">
              {(() => {
                const fileInfo = getFilePreviewInfo(selectedFileForPreview);
                if (!fileInfo) return null;
                if (fileInfo.isFolder) {
                  return (
                    <div className="flex flex-col gap-5">
                      {/* Description */}
                      <div className="p-4 bg-lovable-cream border border-lovable-border/65 rounded-xl flex flex-col gap-2 shadow-sm animate-fade-in">
                        <span className="text-xs font-bold text-lovable-charcoal flex items-center gap-1.5 font-sans">
                          <Folder className="h-4 w-4 text-lovable-charcoal/80" /> บทบาทและหน้าที่ในเวิร์กสเปซ
                        </span>
                        <p className="text-xs text-lovable-charcoal/85 leading-relaxed font-sans">
                          {fileInfo.desc}
                        </p>
                      </div>

                      {/* State & User duties */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-lovable-offwhite border border-lovable-border rounded-xl flex flex-col gap-2 shadow-sm">
                          <span className="text-xs font-bold text-lovable-charcoal flex items-center gap-1.5 font-sans">
                            <Download className="h-4 w-4 text-lovable-charcoal/60" /> สภาพตอนเริ่มต้นดาวน์โหลด
                          </span>
                          <p className="text-xs text-lovable-muted leading-relaxed font-sans">
                            {fileInfo.initialState}
                          </p>
                        </div>

                        <div className="p-4 bg-lovable-offwhite border border-lovable-border rounded-xl flex flex-col gap-2 shadow-sm">
                          <span className="text-xs font-bold text-lovable-charcoal flex items-center gap-1.5 font-sans">
                            <Settings className="h-4 w-4 text-lovable-charcoal/60" /> สิ่งที่นิสิตต้องเตรียมและนำมาใส่
                          </span>
                          <p className="text-xs text-lovable-charcoal/85 leading-relaxed font-sans font-medium text-amber-900/90">
                            {fileInfo.whatToPut}
                          </p>
                        </div>
                      </div>

                      {/* What to Edit */}
                      <div className="p-4 bg-amber-50/30 border border-amber-200/60 rounded-xl flex flex-col gap-2 shadow-sm">
                        <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5 font-sans">
                          <ShieldAlert className="h-4 w-4 text-amber-700" /> สิ่งที่นิสิตต้องกรอก/แก้ไขด้วยตนเอง
                        </span>
                        <p className="text-xs text-amber-950 leading-relaxed font-sans font-semibold">
                          {fileInfo.whatToEdit}
                        </p>
                      </div>

                      {/* Read & Write Connections */}
                      <div className="border border-lovable-border rounded-xl bg-lovable-cream/60 overflow-hidden flex flex-col shadow-sm">
                        <div className="px-4 py-2 bg-lovable-cream border-b border-lovable-border/60 flex items-center gap-2">
                          <Terminal className="h-4 w-4 text-lovable-charcoal/70" />
                          <span className="text-[10px] font-bold text-lovable-muted uppercase tracking-wider font-mono">ความเชื่อมโยงเชิงคำสั่ง (Command Mapping)</span>
                        </div>
                        <div className="p-4 flex flex-col gap-4">
                          {/* Read by */}
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50/70 border border-amber-200/50 px-2 py-0.5 rounded self-start font-sans flex items-center gap-1">
                              <Download className="h-3 w-3 text-amber-700" /> โฟลเดอร์นี้ถูกสแกนอ่านโดยคำสั่ง (Read By)
                            </span>
                            <ul className="text-xs text-lovable-charcoal/85 pl-4 list-disc flex flex-col gap-1 font-mono">
                              {fileInfo.readByCommands && fileInfo.readByCommands.length > 0 ? (
                                fileInfo.readByCommands.map((cmd, i) => <li key={i}>{cmd}</li>)
                              ) : (
                                <li className="italic text-lovable-muted font-sans">(ไม่มีคำสั่งที่เข้าอ่านโดยตรง)</li>
                              )}
                            </ul>
                          </div>

                          {/* Written by */}
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50/70 border border-emerald-250/50 px-2 py-0.5 rounded self-start font-sans flex items-center gap-1">
                              <ArrowRight className="h-3 w-3 text-emerald-750" /> โฟลเดอร์นี้ถูกเขียนรายงานโดยคำสั่ง (Written By)
                            </span>
                            <ul className="text-xs text-lovable-charcoal/85 pl-4 list-disc flex flex-col gap-1 font-mono">
                              {fileInfo.writtenByCommands && fileInfo.writtenByCommands.length > 0 ? (
                                fileInfo.writtenByCommands.map((cmd, i) => <li key={i}>{cmd}</li>)
                              ) : (
                                <li className="italic text-lovable-muted font-sans">(ไม่มีคำสั่งที่เขียนรายงานเข้าโฟลเดอร์นี้โดยตรง)</li>
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <>
                    <div className="p-3 bg-lovable-cream border border-lovable-border/65 rounded-xl">
                      <p className="text-xs text-lovable-charcoal/80 leading-relaxed font-sans">
                        <span className="font-bold text-lovable-charcoal">บทบาทหน้าที่:</span> {fileInfo.desc}
                      </p>
                    </div>

                    <div className="border border-lovable-border rounded-xl bg-lovable-charcoal overflow-hidden flex flex-col shadow-sm relative">
                      <pre className="p-4 font-mono text-xs text-lovable-offwhite overflow-auto max-h-[50vh] leading-relaxed whitespace-pre-wrap">
                        {fileInfo.content}
                      </pre>
                    </div>
                  </>
                );
              })()}
            </div>
            
            {/* Footer */}
            <div className="px-6 py-3 bg-lovable-cream border-t border-lovable-border flex justify-end">
              <button
                onClick={() => setSelectedFileForPreview(null)}
                className="px-4 py-2 border border-lovable-border hover:bg-lovable-charcoal/5 text-lovable-charcoal text-xs font-semibold rounded-md transition-all active:scale-95"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disclaimer and Privacy Modal */}
      {showDisclaimerModal && (
        <div 
          className="fixed inset-0 bg-lovable-charcoal/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowDisclaimerModal(false)}
        >
          <div 
            className="bg-[#f7f4ed] border border-lovable-border rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-205"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-lovable-cream border-b border-lovable-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-lovable-charcoal/80" />
                <span className="text-sm font-semibold text-lovable-charcoal leading-tight">
                  ข้อจำกัดความเป็นส่วนตัวและจริยธรรมวิจัย (Privacy & Disclaimers)
                </span>
              </div>
              <button 
                onClick={() => setShowDisclaimerModal(false)}
                className="p-1 rounded-md hover:bg-lovable-charcoal/5 transition-all text-lovable-charcoal/60 hover:text-lovable-charcoal active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-6 overflow-y-auto">
              
              {/* Section 1: Privacy Policy */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-lovable-muted flex items-center gap-1.5 font-sans">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" /> นโยบายความเป็นส่วนตัว (Privacy Policy)
                </h3>
                <p className="text-xs text-lovable-charcoal/85 leading-relaxed bg-lovable-offwhite/50 p-4 rounded-xl border border-lovable-border/50">
                  ข้อมูลร่างเล่มวิทยานิพนธ์ รายการอ้างอิง และข้อมูลบทวิจัยส่วนตัวของคุณที่ถูกประมวลผลผ่าน AI Agent (ทั้ง Antigravity IDE, Claude Code หรือเครื่องมือ CLI อื่น ๆ) 
                  จะถูกส่งไปยังโมเดลภาษาขนาดใหญ่ (LLMs) ของผู้ให้บริการภายนอกที่คุณเป็นผู้เลือกเชื่อมต่อและระบุ API Key เองโดยตรง 
                  <br /><br />
                  โครงการ ScholarSkills เป็นเพียงผู้พัฒนาและแจกจ่ายชุดโครงร่างทักษะ (Skill Templates) เท่านั้น ไม่มีระบบเซิร์ฟเวอร์เก็บข้อมูลใด ๆ และไม่สามารถเข้าถึงข้อมูลของท่านได้ 
                  โปรดตรวจสอบนโยบายความเป็นส่วนตัวและการดูแลความปลอดภัยข้อมูลของผู้ให้บริการ AI โมเดลที่คุณเลือกใช้อย่างระมัดระวัง 
                  และโปรดรับผิดชอบความปลอดภัยเชิงข้อมูลของเล่มวิทยานิพนธ์ที่คุณส่งให้กับระบบ AI ด้วยตนเองทุกครั้ง
                </p>
              </div>

              {/* Section 2: Disclaimers & Ethics */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-lovable-muted flex items-center gap-1.5 font-sans">
                  <Scale className="h-4 w-4 text-amber-600 shrink-0" /> ข้อจำกัดความรับผิดชอบและจริยธรรม (Disclaimers & Limitations)
                </h3>
                
                <div className="flex flex-col gap-3.5 bg-lovable-offwhite/50 p-4 rounded-xl border border-lovable-border/50">
                  <div className="flex gap-2.5 items-start">
                    <Pin className="h-3 w-3 text-lovable-charcoal/60 shrink-0 mt-1 rotate-45" />
                    <p className="text-xs text-lovable-charcoal/85 leading-relaxed">
                      <strong>บทบาทของ AI:</strong> เอเจนต์ทำหน้าที่เป็นเพียงผู้ช่วยวิเคราะห์ทางวิชาการ (Academic Assistant) เท่านั้น 
                      ไม่ใช่เจ้าของผลงานวิจัยร่วม ไม่ใช่อาจารย์ที่ปรึกษา ไม่ใช่ Reviewer ประเมินเล่มจริง และไม่ใช่ผู้รับรองจริยธรรมการวิจัยในมนุษย์/สัตว์ทดลอง (IRB/Legal compliance) 
                      การตัดสินใจปรับปรุงเนื้อหาและการรับรองผลของคำอ้างสิทธิ์ (Claims) ทั้งหมดในวิทยานิพนธ์ ถือเป็นหน้าที่และความรับผิดชอบของนักศึกษาผู้ประพันธ์งานวิจัยโดยตรง
                    </p>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <Pin className="h-3 w-3 text-lovable-charcoal/60 shrink-0 mt-1 rotate-45" />
                    <p className="text-xs text-lovable-charcoal/85 leading-relaxed">
                      <strong>การห้ามแต่งเติมข้อมูล (Anti-Hallucination):</strong> นิสิตห้ามนำข้อมูลหรือเอกสารประกอบที่ AI สร้างหรือจำลองขึ้นเอง 
                      (เช่น รายการ Citation ปลอม, รหัส DOI ปลอม, อันดับวารสาร Venue ranking ปลอม หรือตัวเลขผลลัพธ์การทดลองสมมุติ) ไปจัดใส่ในเล่มจริงโดยไม่มีการสอบทานกับแหล่งอ้างอิงจริงที่จับต้องได้เด็ดขาด 
                      เพื่อรักษาจริยธรรมการวิจัยทางวิชาการสูงสุด
                    </p>
                  </div>
                </div>
              </div>

            </div>
            
            {/* Modal Footer */}
            <div className="px-6 py-3 bg-lovable-cream border-t border-lovable-border flex justify-end">
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="px-4 py-2 border border-lovable-border hover:bg-lovable-charcoal/5 text-lovable-charcoal text-xs font-semibold rounded-md transition-all active:scale-95"
              >
                รับทราบและปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
