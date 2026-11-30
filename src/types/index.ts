export type JobSector = "Government" | "Private" | "NGO"

export type JobIndustry =
  | "Government"
  | "Banking"
  | "NGO / Development"
  | "Engineering"
  | "Education"
  | "IT / Software"
  | "Healthcare"
  | "Private Sector"

export type JobType = "Full-time" | "Contract" | "Part-time" | "Internship"
export type ApplicationStatus = "Open" | "Closing Soon" | "Closed"

export interface JobCircular {
  id: string
  title: string
  organization: string
  organizationShort: string
  sector: JobSector
  industry: JobIndustry
  roleCategory: string
  qualification: string
  experienceYears: number
  experienceLabel: string
  jobType: JobType
  location: string
  salary: string
  salaryMin: number
  salaryMax: number
  vacancies: number
  publishedDate: string
  deadline: string
  status: ApplicationStatus
  ageLimit: string
  applicationFee: string
  officialUrl: string
  description: string
  responsibilities: string[]
  educationalRequirements: string[]
  experienceRequirements: string[]
  benefits: string[]
  requiredDocuments: string[]
  applicationInstructions: string[]
  organizationInfo: string
}

export interface CompanyInfo {
  id: string
  name: string
  shortName: string
  sector: JobSector
  industry: JobIndustry
  location: string
  openRoles: number
  description: string
}

export interface ExamCategory {
  slug: string
  title: string
  shortTitle: string
  description: string
  totalResources: number
  pattern: {
    preliminary: string
    written: string
    viva: string
    duration: string
    negativeMarking: string
  }
  syllabus: string[]
  importantTopics: string[]
  preparationGuides: { title: string; summary: string; readTime: string }[]
}

export interface MCQQuestion {
  id: string
  examSlug?: string
  subjectSlug: string
  question: string
  options: [string, string, string, string]
  correctIndex: number
  explanation: string
  year?: string
}

export interface SubjectCategory {
  slug: string
  title: string
  description: string
  topics: string[]
}

export interface SkillCategory {
  slug: string
  title: string
  description: string
  levels: ("Beginner" | "Intermediate" | "Advanced")[]
  learningPaths: { level: "Beginner" | "Intermediate" | "Advanced"; title: string; duration: string }[]
  exercises: { id: string; title: string; level: string; prompt: string }[]
}

export interface StudyResource {
  id: string
  title: string
  categoryType: "exam" | "subject" | "skill"
  categorySlug: string
  resourceType: "Note" | "PYQ" | "Model Test" | "Guide" | "Exercise"
  readTime: string
  difficulty?: "Beginner" | "Intermediate" | "Advanced"
  summary: string
  content: string
  publishedDate: string
}

export type NoticeCategory =
  | "Exam Notice"
  | "Admit Card"
  | "Exam Schedule"
  | "Result"
  | "Deadline Update"
  | "Recruitment"
  | "Govt Announcement"

export interface NoticeItem {
  id: string
  category: NoticeCategory
  title: string
  organization: string
  publishedDate: string
  deadline?: string
  summary: string
  body: string
  referenceNo: string
  officialUrl: string
}

export interface ToolItem {
  slug: string
  name: string
  category: "Calculators" | "Image & Photo" | "Documents & PDF" | "Career & Tracking"
  shortDescription: string
  isDemo?: boolean
}

export type SavedContentType =
  | "Jobs"
  | "Notices"
  | "Study Materials"
  | "Questions"
  | "Skills"
  | "Tools"
  | "Notes"

export interface SavedItem {
  id: string
  refId: string
  type: SavedContentType
  title: string
  subtitle: string
  url: string
  collection: string
  note: string
  savedAt: string
}

export interface ApplicationRecord {
  id: string
  organization: string
  position: string
  applicationDate: string
  status: "Applied" | "Shortlisted" | "Interview" | "Rejected" | "Selected"
  notes?: string
}

export interface NotificationItem {
  id: string
  category:
    | "Job Alerts"
    | "Application Deadlines"
    | "Exam Updates"
    | "New Study Materials"
    | "System Announcements"
  title: string
  message: string
  timestamp: string
  read: boolean
  url?: string
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  followUps?: string[]
}

export interface ChatConversation {
  id: string
  title: string
  updatedAt: string
  messages: ChatMessage[]
}

export interface UserProfile {
  name: string
  phone: string
  email: string
  avatarInitials: string
  qualification: string
  institution: string
  subject: string
  passingYear: string
  experience: string
  preferredSectors: string[]
  desiredRoles: string[]
  preferredLocations: string[]
  skills: { name: string; proficiency: "Beginner" | "Intermediate" | "Advanced" }[]
}

export type AppFont = "shadcn" | "inter" | "jakarta" | "dmsans" | "hind"

export interface AppSettings {
  theme: "light" | "dark"
  language: "English" | "Bangla"
  font: AppFont
  notifications: {
    jobAlerts: boolean
    deadlines: boolean
    examUpdates: boolean
    studyMaterials: boolean
  }
}

export interface TestResultRecord {
  id: string
  title: string
  score: number
  total: number
  date: string
}
