import React, { createContext, useContext, useEffect, useState } from "react"
import type {
  AppSettings,
  ApplicationRecord,
  ChatConversation,
  NotificationItem,
  SavedContentType,
  SavedItem,
  TestResultRecord,
  UserProfile,
} from "@/types"
import { INITIAL_NOTIFICATIONS } from "@/data/tools"

const STORAGE_KEY = "joba_app_state_v2"

interface JobaState {
  savedItems: SavedItem[]
  applications: ApplicationRecord[]
  completedResources: string[]
  completedExercises: string[]
  testResults: TestResultRecord[]
  notifications: NotificationItem[]
  profile: UserProfile
  recentCirculars: string[]
  recentSearches: string[]
  recentStudied: { title: string; url: string; timestamp: string }[]
  conversations: ChatConversation[]
  settings: AppSettings
}

const DEFAULT_STATE: JobaState = {
  savedItems: [
    {
      id: "sav-init-1",
      refId: "job-01",
      type: "Jobs",
      title: "47th BCS Preliminary & Cadre Recruitment",
      subtitle: "Bangladesh Public Service Commission • Dhaka",
      url: "/circulars/job-01",
      collection: "Priority",
      note: "Check Teletalk fee deadline before Dec 25.",
      savedAt: "2026-11-28T10:00:00Z",
    },
    {
      id: "sav-init-2",
      refId: "notice-02",
      type: "Notices",
      title: "Combined 9 Banks Senior Officer Admit Card Download",
      subtitle: "Bankers' Selection Committee (BB)",
      url: "/notices/notice-02",
      collection: "Exams",
      note: "",
      savedAt: "2026-11-27T14:30:00Z",
    },
  ],
  applications: [
    {
      id: "app-1",
      organization: "Bangladesh Bank (BSC)",
      position: "Senior Officer (General)",
      applicationDate: "2026-11-21",
      status: "Applied",
      notes: "Paid BDT 200 via Rocket",
    },
    {
      id: "app-2",
      organization: "bKash Limited",
      position: "Software Engineer (Backend)",
      applicationDate: "2026-11-18",
      status: "Shortlisted",
      notes: "Technical assessment link received",
    },
    {
      id: "app-3",
      organization: "BRAC",
      position: "Program Organizer",
      applicationDate: "2026-11-10",
      status: "Interview",
      notes: "Panel interview scheduled next week",
    },
  ],
  completedResources: ["res-sub-1", "res-ex-1"],
  completedExercises: ["ex-comm-1"],
  testResults: [
    {
      id: "tr-1",
      title: "BCS Preliminary Practice Set",
      score: 4,
      total: 5,
      date: "2026-11-26",
    },
  ],
  notifications: INITIAL_NOTIFICATIONS,
  profile: {
    name: "Tanvir Ahmed",
    phone: "+880 1712-345678",
    email: "tanvir.ahmed@example.com",
    avatarInitials: "TA",
    qualification: "Bachelor's (BSc in CSE)",
    institution: "University of Dhaka",
    subject: "Computer Science & Engineering",
    passingYear: "2024",
    experience: "1 Year (Junior Software & Exam Prep)",
    preferredSectors: ["Government", "Banking", "IT / Software"],
    desiredRoles: ["Officer", "Developer", "Assistant Engineer"],
    preferredLocations: ["Dhaka", "Chattogram", "Rajshahi"],
    skills: [
      { name: "Bangla & English Writing", proficiency: "Advanced" },
      { name: "TypeScript & React", proficiency: "Intermediate" },
      { name: "Analytical Math", proficiency: "Intermediate" },
    ],
  },
  recentCirculars: ["job-01", "job-02", "job-03"],
  recentSearches: ["BCS", "Bangladesh Bank", "Software Engineer", "Primary Teacher"],
  recentStudied: [
    { title: "Bangla: Core Concepts & High-Yield Notes", url: "/subjects/bangla", timestamp: "Today" },
    { title: "BCS (Bangladesh Civil Service)", url: "/exams/bcs", timestamp: "Yesterday" },
  ],
  conversations: [
    {
      id: "conv-1",
      title: "New Chat",
      updatedAt: "2026-11-30T18:00:00Z",
      messages: [],
    },
  ],
  settings: {
    theme: "light",
    language: "English",
    font: "jakarta",
    notifications: {
      jobAlerts: true,
      deadlines: true,
      examUpdates: true,
      studyMaterials: true,
    },
  },
}

function loadState(): JobaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings || {}),
        notifications: {
          ...DEFAULT_STATE.settings.notifications,
          ...(parsed.settings?.notifications || {}),
        },
      },
    }
  } catch {
    return DEFAULT_STATE
  }
}

interface JobaContextValue {
  state: JobaState
  isBookmarked: (refId: string, type?: SavedContentType) => boolean
  toggleBookmark: (item: {
    refId: string
    type: SavedContentType
    title: string
    subtitle: string
    url: string
    collection?: string
  }) => void
  addPersonalNote: (title: string, note: string, collection?: string) => void
  updateSavedItem: (id: string, patch: Partial<Pick<SavedItem, "note" | "collection">>) => void
  removeSavedItem: (id: string) => void
  addApplication: (record: Omit<ApplicationRecord, "id">) => void
  updateApplication: (id: string, patch: Partial<ApplicationRecord>) => void
  deleteApplication: (id: string) => void
  toggleResourceCompleted: (id: string) => void
  toggleExerciseCompleted: (id: string) => void
  addTestResult: (record: Omit<TestResultRecord, "id">) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  deleteNotification: (id: string) => void
  updateProfile: (patch: Partial<UserProfile>) => void
  trackCircularView: (id: string) => void
  trackSearch: (query: string) => void
  clearSearchHistory: () => void
  trackStudied: (title: string, url: string) => void
  setConversations: React.Dispatch<React.SetStateAction<ChatConversation[]>>
  updateSettings: (patch: Partial<AppSettings>) => void
}

const JobaContext = createContext<JobaContextValue | null>(null)

export function JobaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<JobaState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    if (state.settings.theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [state.settings.theme])

  useEffect(() => {
    const fontMap: Record<string, string> = {
      shadcn: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      inter: '"Inter", system-ui, sans-serif',
      jakarta: '"Plus Jakarta Sans", system-ui, sans-serif',
      dmsans: '"DM Sans", system-ui, sans-serif',
      hind: '"Hind Siliguri", system-ui, sans-serif',
    }
    document.documentElement.style.setProperty(
      "--font-app",
      fontMap[state.settings.font] || fontMap.shadcn
    )
  }, [state.settings.font])

  const isBookmarked = (refId: string, type?: SavedContentType) =>
    state.savedItems.some((s) => s.refId === refId && (!type || s.type === type))

  const toggleBookmark = (item: {
    refId: string
    type: SavedContentType
    title: string
    subtitle: string
    url: string
    collection?: string
  }) => {
    setState((prev) => {
      const exists = prev.savedItems.find(
        (s) => s.refId === item.refId && s.type === item.type
      )
      if (exists) {
        return {
          ...prev,
          savedItems: prev.savedItems.filter((s) => s.id !== exists.id),
        }
      }
      const newItem: SavedItem = {
        id: `sav-${Date.now()}`,
        refId: item.refId,
        type: item.type,
        title: item.title,
        subtitle: item.subtitle,
        url: item.url,
        collection: item.collection || "General",
        note: "",
        savedAt: new Date().toISOString(),
      }
      return { ...prev, savedItems: [newItem, ...prev.savedItems] }
    })
  }

  const addPersonalNote = (title: string, note: string, collection = "Notes") => {
    const newItem: SavedItem = {
      id: `sav-note-${Date.now()}`,
      refId: `note-${Date.now()}`,
      type: "Notes",
      title,
      subtitle: "Personal Study Note",
      url: "/saved",
      collection,
      note,
      savedAt: new Date().toISOString(),
    }
    setState((prev) => ({ ...prev, savedItems: [newItem, ...prev.savedItems] }))
  }

  const updateSavedItem = (id: string, patch: Partial<Pick<SavedItem, "note" | "collection">>) => {
    setState((prev) => ({
      ...prev,
      savedItems: prev.savedItems.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }))
  }

  const removeSavedItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      savedItems: prev.savedItems.filter((s) => s.id !== id),
    }))
  }

  const addApplication = (record: Omit<ApplicationRecord, "id">) => {
    setState((prev) => ({
      ...prev,
      applications: [{ ...record, id: `app-${Date.now()}` }, ...prev.applications],
    }))
  }

  const updateApplication = (id: string, patch: Partial<ApplicationRecord>) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }))
  }

  const deleteApplication = (id: string) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.filter((a) => a.id !== id),
    }))
  }

  const toggleResourceCompleted = (id: string) => {
    setState((prev) => {
      const exists = prev.completedResources.includes(id)
      return {
        ...prev,
        completedResources: exists
          ? prev.completedResources.filter((r) => r !== id)
          : [...prev.completedResources, id],
      }
    })
  }

  const toggleExerciseCompleted = (id: string) => {
    setState((prev) => {
      const exists = prev.completedExercises.includes(id)
      return {
        ...prev,
        completedExercises: exists
          ? prev.completedExercises.filter((r) => r !== id)
          : [...prev.completedExercises, id],
      }
    })
  }

  const addTestResult = (record: Omit<TestResultRecord, "id">) => {
    setState((prev) => ({
      ...prev,
      testResults: [{ ...record, id: `tr-${Date.now()}` }, ...prev.testResults].slice(0, 20),
    }))
  }

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }))
  }

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
  }

  const deleteNotification = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }))
  }

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }))
  }

  const trackCircularView = (id: string) => {
    setState((prev) => ({
      ...prev,
      recentCirculars: [id, ...prev.recentCirculars.filter((c) => c !== id)].slice(0, 10),
    }))
  }

  const trackSearch = (query: string) => {
    const q = query.trim()
    if (!q) return
    setState((prev) => ({
      ...prev,
      recentSearches: [q, ...prev.recentSearches.filter((s) => s !== q)].slice(0, 10),
    }))
  }

  const clearSearchHistory = () => {
    setState((prev) => ({ ...prev, recentSearches: [] }))
  }

  const trackStudied = (title: string, url: string) => {
    setState((prev) => ({
      ...prev,
      recentStudied: [
        { title, url, timestamp: "Just now" },
        ...prev.recentStudied.filter((s) => s.url !== url),
      ].slice(0, 8),
    }))
  }

  const setConversations: React.Dispatch<React.SetStateAction<ChatConversation[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      conversations: typeof updater === "function" ? updater(prev.conversations) : updater,
    }))
  }

  const updateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
        notifications: {
          ...prev.settings.notifications,
          ...(patch.notifications || {}),
        },
      },
    }))
  }

  return (
    <JobaContext.Provider
      value={{
        state,
        isBookmarked,
        toggleBookmark,
        addPersonalNote,
        updateSavedItem,
        removeSavedItem,
        addApplication,
        updateApplication,
        deleteApplication,
        toggleResourceCompleted,
        toggleExerciseCompleted,
        addTestResult,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,
        updateProfile,
        trackCircularView,
        trackSearch,
        clearSearchHistory,
        trackStudied,
        setConversations,
        updateSettings,
      }}
    >
      {children}
    </JobaContext.Provider>
  )
}

export function useJoba() {
  const ctx = useContext(JobaContext)
  if (!ctx) throw new Error("useJoba must be used inside JobaProvider")
  return ctx
}
