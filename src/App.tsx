import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import { JobaProvider } from "@/lib/storage"
import { HomePage } from "@/pages/HomePage"
import { CircularsPage } from "@/pages/CircularsPage"
import { JobDetailPage } from "@/pages/JobDetailPage"
import { ExamDetailPage, ExamsDirectoryPage } from "@/pages/ExamsPage"
import { SubjectDetailPage, SubjectsDirectoryPage } from "@/pages/SubjectsPage"
import { SkillDetailPage, SkillsDirectoryPage } from "@/pages/SkillsPage"
import { ToolsDirectoryPage } from "@/pages/ToolsDirectoryPage"
import { ToolDetailPage } from "@/pages/ToolDetailPage"
import { NoticeDetailPage, NoticesDirectoryPage } from "@/pages/NoticesPage"
import { SearchPage } from "@/pages/SearchPage"
import { NotificationsPage } from "@/pages/NotificationsPage"
import { UstadAIPage } from "@/pages/UstadAIPage"
import { SavedPage } from "@/pages/SavedPage"
import { ProfilePage } from "@/pages/ProfilePage"
import { SettingsPage } from "@/pages/SettingsPage"

export default function App() {
  return (
    <JobaProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/circulars" element={<CircularsPage />} />
          <Route path="/circulars/:id" element={<JobDetailPage />} />
          <Route path="/exams" element={<ExamsDirectoryPage />} />
          <Route path="/exams/:slug" element={<ExamDetailPage />} />
          <Route path="/subjects" element={<SubjectsDirectoryPage />} />
          <Route path="/subjects/:slug" element={<SubjectDetailPage />} />
          <Route path="/skills" element={<SkillsDirectoryPage />} />
          <Route path="/skills/:slug" element={<SkillDetailPage />} />
          <Route path="/tools" element={<ToolsDirectoryPage />} />
          <Route path="/tools/:slug" element={<ToolDetailPage />} />
          <Route path="/notices" element={<NoticesDirectoryPage />} />
          <Route path="/notices/:id" element={<NoticeDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/ai" element={<UstadAIPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster position="top-center" />
      </BrowserRouter>
    </JobaProvider>
  )
}
