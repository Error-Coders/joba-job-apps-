import type { SkillCategory, StudyResource, SubjectCategory } from "@/types"

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  { slug: "bangla", title: "Bangla", description: "Bangla Language, Grammar, Sahitya (Ancient, Medieval, Modern) and Translation.", topics: ["ধ্বনিতত্ত্ব ও সন্ধি", "সমাস ও কারক", "চর্যাপদ ও মধ্যযুগ", "আধুনিক বাংলা সাহিত্য", "বানান ও শুদ্ধিকরণ"] },
  { slug: "english", title: "English", description: "Grammar, Vocabulary, Comprehension, Literature, and Competitive Writing.", topics: ["Parts of Speech & Tense", "Voice & Narration", "Idioms & Phrases", "Synonyms & Antonyms", "English Literature Ages"] },
  { slug: "mathematics", title: "Mathematics", description: "Arithmetic, Algebra, Geometry, Trigonometry, and Combinatorics.", topics: ["Percentage & Profit-Loss", "Ratio & Partnership", "Time, Work & Distance", "Equations & Inequalities", "Triangles & Circles"] },
  { slug: "general-knowledge", title: "General Knowledge", description: "National and global facts, awards, organizations, and current affairs.", topics: ["Recent Current Affairs", "National Symbols & Heritage", "Awards & Summits", "Sports & Culture", "Important Days"] },
  { slug: "bangladesh-affairs", title: "Bangladesh Affairs", description: "History, Liberation War, Constitution, Economy, and Governance.", topics: ["Language Movement 1952", "Liberation War 1971", "Constitution of Bangladesh", "Five-Year Plans & Economy", "Mega Projects & Infrastructure"] },
  { slug: "international-affairs", title: "International Affairs", description: "Geopolitics, UN & Regional Bodies, Treaties, and Global Economy.", topics: ["United Nations & Agencies", "SAARC, BIMSTEC, ASEAN", "Global Treaties & Conventions", "Geopolitics & Diplomacy", "World History Milestones"] },
  { slug: "general-science", title: "General Science", description: "Everyday Physics, Chemistry, Biology, Nutrition, and Medical Science.", topics: ["Human Anatomy & Nutrition", "Vitamins & Diseases", "Acids, Bases & Salts", "Light, Sound & Electricity", "Ecology & Genetics"] },
  { slug: "ict", title: "ICT", description: "Networking, Databases, Cybersecurity, Number Systems, and Digital Bangladesh.", topics: ["Number Systems & Logic Gates", "Computer Networks & OSI", "Database Management (SQL)", "Cybersecurity & Protocols", "Cloud & Web Basics"] },
  { slug: "analytical-ability", title: "Analytical Ability", description: "Critical reasoning, puzzles, data sufficiency, and logical deduction.", topics: ["Seating Arrangements", "Syllogism & Deduction", "Data Sufficiency", "Statement & Assumption", "Blood Relations"] },
  { slug: "mental-ability", title: "Mental Ability", description: "Verbal & non-verbal IQ, number series, spatial reasoning, and analogies.", topics: ["Number & Letter Series", "Coding-Decoding", "Mirror & Water Images", "Clock & Calendar Problems", "Direction Sense"] },
  { slug: "geography-environment", title: "Geography & Environment", description: "Bangladesh physiography, rivers, climate change, and disaster management.", topics: ["Rivers & Deltas of Bangladesh", "Climate & Monsoon", "Disaster Management Cycle", "Sundarbans & Biodiversity", "Global Warming & COP"] },
  { slug: "computer-technology", title: "Computer & Technology", description: "Hardware, OS, MS Office shortcuts, and software fundamentals.", topics: ["CPU, RAM & Storage", "Operating Systems", "MS Word & Excel Shortcuts", "Internet & Email Protocols", "Emerging Tech & AI"] },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    slug: "communication-skills",
    title: "Communication Skills",
    description: "Active listening, workplace presentation, and persuasive business speaking.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Foundations of Clear Workplace Communication", duration: "2 hours" },
      { level: "Intermediate", title: "Structured Presentations & Stakeholder Updates", duration: "3 hours" },
      { level: "Advanced", title: "Executive Storytelling & Negotiation", duration: "4 hours" },
    ],
    exercises: [
      { id: "ex-comm-1", title: "60-Second Self Introduction", level: "Beginner", prompt: "Draft and rehearse a crisp 60-second introduction covering your background, key skill, and target role." },
      { id: "ex-comm-2", title: "Difficult Email Rewrite", level: "Intermediate", prompt: "Rewrite a vague project delay message into a constructive, action-oriented stakeholder email." },
    ],
  },
  {
    slug: "english-proficiency",
    title: "English Proficiency",
    description: "Business English writing, fluency, IELTS-style reading, and formal email etiquette.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Grammar Accuracy & Sentence Structure", duration: "3 hours" },
      { level: "Intermediate", title: "Professional Email & Report Writing", duration: "3 hours" },
      { level: "Advanced", title: "Fluency for Corporate & Global Interviews", duration: "4 hours" },
    ],
    exercises: [
      { id: "ex-eng-1", title: "Formal Cover Email Draft", level: "Beginner", prompt: "Write a 150-word formal application email for an Officer position at a Bangladeshi commercial bank." },
    ],
  },
  {
    slug: "computer-skills",
    title: "Computer Skills",
    description: "Typing speed (Bangla/English), file management, cloud collaboration, and troubleshooting.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "OS Navigation, Shortcuts & Bijoy/Avro Typing", duration: "2.5 hours" },
      { level: "Intermediate", title: "Google Workspace & Cloud Collaboration", duration: "2 hours" },
      { level: "Advanced", title: "System Security & Productivity Automation", duration: "3 hours" },
    ],
    exercises: [
      { id: "ex-comp-1", title: "30 WPM Accuracy Sprint", level: "Beginner", prompt: "Practice typing a 200-word official notice in English and Bangla without looking at the keyboard." },
    ],
  },
  {
    slug: "microsoft-office",
    title: "Microsoft Office",
    description: "Word formatting, Excel formulas/PivotTables, and PowerPoint executive decks.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "MS Word Official Letters & Formatting", duration: "2 hours" },
      { level: "Intermediate", title: "Excel VLOOKUP, XLOOKUP & PivotTables", duration: "4 hours" },
      { level: "Advanced", title: "PowerPoint Data Storytelling & Dashboards", duration: "3 hours" },
    ],
    exercises: [
      { id: "ex-mso-1", title: "Monthly Salary Sheet in Excel", level: "Intermediate", prompt: "Build a formula-driven sheet calculating Basic, House Rent (50%), Medical, and Net Pay." },
    ],
  },
  {
    slug: "programming",
    title: "Programming",
    description: "Problem solving, TypeScript/React, Python, SQL, and Git workflows for tech roles.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Programming Logic with Python / JS", duration: "5 hours" },
      { level: "Intermediate", title: "Full-Stack Web Apps with React & REST APIs", duration: "8 hours" },
      { level: "Advanced", title: "System Design & DSA Interview Prep", duration: "10 hours" },
    ],
    exercises: [
      { id: "ex-prog-1", title: "Array & HashMap Challenge", level: "Intermediate", prompt: "Solve Two-Sum and Group Anagrams in O(n) time complexity." },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "Meta Ads, SEO, content strategy, and analytics for Bangladeshi e-commerce & brands.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Social Media & Content Calendar Basics", duration: "2 hours" },
      { level: "Intermediate", title: "Meta Ads Manager & Conversion Tracking", duration: "3.5 hours" },
      { level: "Advanced", title: "Technical SEO & Performance Attribution", duration: "4 hours" },
    ],
    exercises: [
      { id: "ex-dm-1", title: "Campaign Funnel Plan", level: "Intermediate", prompt: "Outline a BDT 15,000 awareness-to-conversion Meta campaign for a Dhaka fashion brand." },
    ],
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    description: "SQL querying, Excel analytics, Power BI dashboards, and business KPI interpretation.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Data Cleaning & Descriptive Statistics", duration: "3 hours" },
      { level: "Intermediate", title: "SQL Joins, Aggregations & Window Functions", duration: "4 hours" },
      { level: "Advanced", title: "Power BI Executive Dashboards", duration: "5 hours" },
    ],
    exercises: [
      { id: "ex-da-1", title: "MFS Transaction Cohort Query", level: "Intermediate", prompt: "Write a SQL query to find monthly active users by district." },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    description: "Typography, layout hierarchy, social creatives, and brand identity fundamentals.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Visual Hierarchy & Grid Systems", duration: "2 hours" },
      { level: "Intermediate", title: "Social Media & Print Collateral Design", duration: "3.5 hours" },
      { level: "Advanced", title: "Brand Identity Guidelines", duration: "4 hours" },
    ],
    exercises: [
      { id: "ex-gd-1", title: "Minimal Event Poster", level: "Beginner", prompt: "Design a black-and-white typographic poster using only 2 font weights." },
    ],
  },
  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    description: "STAR method answers, BCS/Bank viva etiquette, and salary negotiation.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Common HR & Viva Board Questions", duration: "2 hours" },
      { level: "Intermediate", title: "Behavioral STAR Storytelling", duration: "2.5 hours" },
      { level: "Advanced", title: "Mock Board & Salary Negotiation", duration: "3 hours" },
    ],
    exercises: [
      { id: "ex-int-1", title: "STAR Conflict Resolution Story", level: "Intermediate", prompt: "Prepare a 2-minute STAR answer about resolving a deadline conflict." },
    ],
  },
  {
    slug: "cv-resume-writing",
    title: "CV & Resume Writing",
    description: "ATS-friendly formatting, impact bullets, and tailoring CVs for BD corporate & NGO jobs.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "1-Page Fresher CV Structure", duration: "1.5 hours" },
      { level: "Intermediate", title: "Quantifying Achievements with Metrics", duration: "2 hours" },
      { level: "Advanced", title: "Tailoring for NGOs & Multinationals", duration: "2.5 hours" },
    ],
    exercises: [
      { id: "ex-cv-1", title: "Rewrite 3 Bullet Points", level: "Beginner", prompt: "Convert passive job duties into action-verb + metric impact statements." },
    ],
  },
  {
    slug: "professional-development",
    title: "Professional Development",
    description: "Time management, workplace ethics, leadership, and continuous learning habits.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Time Blocking & Deep Work", duration: "1.5 hours" },
      { level: "Intermediate", title: "Cross-Team Collaboration", duration: "2 hours" },
      { level: "Advanced", title: "Leading Small Teams", duration: "3 hours" },
    ],
    exercises: [
      { id: "ex-pd-1", title: "Weekly Priority Matrix", level: "Beginner", prompt: "Categorize your weekly study and job tasks using the Eisenhower Matrix." },
    ],
  },
  {
    slug: "freelancing",
    title: "Freelancing",
    description: "Portfolio building, client proposals, pricing, and international payment workflows.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    learningPaths: [
      { level: "Beginner", title: "Choosing a Niche & Building Sample Work", duration: "2 hours" },
      { level: "Intermediate", title: "Writing Winning Client Proposals", duration: "2.5 hours" },
      { level: "Advanced", title: "Retainers & Agency Scaling", duration: "3 hours" },
    ],
    exercises: [
      { id: "ex-fl-1", title: "3-Paragraph Upwork Proposal", level: "Intermediate", prompt: "Write a concise proposal addressing the client's problem in the first two lines." },
    ],
  },
]

const SUBJECT_RESOURCES: StudyResource[] = SUBJECT_CATEGORIES.flatMap((sub, idx) => [
  {
    id: `res-sub-${idx * 2 + 1}`,
    title: `${sub.title}: Core Concepts & High-Yield Notes`,
    categoryType: "subject",
    categorySlug: sub.slug,
    resourceType: "Note",
    readTime: "10 min",
    summary: `Structured revision notes covering ${sub.topics.slice(0, 3).join(", ")}.`,
    content: `### ${sub.title} — High-Yield Study Note\n\nThis note covers essential exam topics for BCS, Combined Bank, and Government exams:\n\n1. **${sub.topics[0]}**: Focus on foundational definitions, exceptions, and previous year patterns.\n2. **${sub.topics[1]}**: Practice at least 30 timed MCQs after reviewing the rules.\n3. **${sub.topics[2]}**: Create a quick-recall summary sheet for last-week revision.\n\n*(Sample study material for Joba MVP.)*`,
    publishedDate: "2026-11-20",
  },
  {
    id: `res-sub-${idx * 2 + 2}`,
    title: `${sub.title}: Previous Year Question Bank (2018–2025)`,
    categoryType: "subject",
    categorySlug: sub.slug,
    resourceType: "PYQ",
    readTime: "15 min",
    summary: `Curated past questions from BCS, Bangladesh Bank, and NTRCA with explanations.`,
    content: `### ${sub.title} — Past Question Analysis\n\n- **45th–46th BCS**: Emphasized conceptual application over rote memorization.\n- **Combined Bank**: Focused on speed and accuracy under strict time limits.\n- **Tip**: Review wrong answers in the interactive MCQ test module to lock in concepts.`,
    publishedDate: "2026-11-22",
  },
])

const EXAM_RESOURCES: StudyResource[] = [
  {
    id: "res-ex-1",
    title: "46th & 45th BCS Preliminary Solved Paper",
    categoryType: "exam",
    categorySlug: "bcs",
    resourceType: "PYQ",
    readTime: "25 min",
    summary: "Complete 200-mark question breakdown with subject-wise weightage.",
    content: "Detailed breakdown of 45th and 46th BCS Preliminary papers across all 10 subjects, highlighting repeated topics and elimination tricks.",
    publishedDate: "2026-11-25",
  },
  {
    id: "res-ex-2",
    title: "BCS Model Test — Full 200-Mark Blueprint",
    categoryType: "exam",
    categorySlug: "bcs",
    resourceType: "Model Test",
    readTime: "20 min",
    summary: "Timed practice strategy and topic distribution for BCS Preliminary.",
    content: "Use the interactive MCQ Test tab on this page to take a live practice set with instant scoring and explanations.",
    publishedDate: "2026-11-26",
  },
  {
    id: "res-ex-3",
    title: "Bangladesh Bank AD & Combined Bank Math Compendium",
    categoryType: "exam",
    categorySlug: "banking-exams",
    resourceType: "Guide",
    readTime: "18 min",
    summary: "Essential arithmetic, algebra, and data interpretation formulas.",
    content: "Covers ratio, percentage, compound interest, speed-distance, and probability shortcuts tailored for 60-minute bank prelims.",
    publishedDate: "2026-11-24",
  },
  {
    id: "res-ex-4",
    title: "DPE Primary Assistant Teacher 10-Year PYQ Digest",
    categoryType: "exam",
    categorySlug: "primary-teacher",
    resourceType: "PYQ",
    readTime: "14 min",
    summary: "Most repeated Bangla, English, and Math questions in DPE recruitment.",
    content: "Over 40% of DPE questions follow recurring NCTB Class 6–10 patterns. Focus on grammar rules and basic arithmetic.",
    publishedDate: "2026-11-21",
  },
]

const SKILL_RESOURCES: StudyResource[] = [
  {
    id: "res-sk-1",
    title: "ATS-Friendly CV Checklist for Bangladesh Jobs",
    categoryType: "skill",
    categorySlug: "cv-resume-writing",
    resourceType: "Guide",
    difficulty: "Beginner",
    readTime: "7 min",
    summary: "Step-by-step guide to formatting a clean 1–2 page CV without tables or graphics.",
    content: "Keep fonts clean, quantify outcomes, and tailor your summary for each circular. Use the built-in CV Builder tool in Joba to export a print-ready resume.",
    publishedDate: "2026-11-23",
  },
  {
    id: "res-sk-2",
    title: "Excel VLOOKUP, INDEX-MATCH & PivotTable Cheat Sheet",
    categoryType: "skill",
    categorySlug: "microsoft-office",
    resourceType: "Note",
    difficulty: "Intermediate",
    readTime: "12 min",
    summary: "Essential spreadsheet formulas asked in corporate & bank practical exams.",
    content: "Master XLOOKUP, SUMIFS, COUNTIFS, and PivotTable grouping to handle real-world reporting tasks.",
    publishedDate: "2026-11-24",
  },
  {
    id: "res-sk-3",
    title: "Top 15 BCS & Bank Viva Board Questions",
    categoryType: "skill",
    categorySlug: "interview-preparation",
    resourceType: "Guide",
    difficulty: "Intermediate",
    readTime: "10 min",
    summary: "How to answer 'Why this cadre/bank?', Liberation War, and current economy questions.",
    content: "Maintain calm posture, speak clearly, and admit honestly if you do not know a factual question.",
    publishedDate: "2026-11-26",
  },
  {
    id: "res-sk-4",
    title: "SQL Practice Exercises for Junior Data Analysts",
    categoryType: "skill",
    categorySlug: "data-analysis",
    resourceType: "Exercise",
    difficulty: "Intermediate",
    readTime: "15 min",
    summary: "Hands-on GROUP BY, HAVING, and LEFT JOIN problems.",
    content: "Practice writing clean SQL queries to aggregate sales, retention, and regional performance.",
    publishedDate: "2026-11-27",
  },
]

export const STUDY_RESOURCES: StudyResource[] = [
  ...SUBJECT_RESOURCES,
  ...EXAM_RESOURCES,
  ...SKILL_RESOURCES,
]
