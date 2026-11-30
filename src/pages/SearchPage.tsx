import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronRight, History, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AppShell } from "@/components/AppShell"
import { EmptyState, PageHeader, SearchBar } from "@/components/shared/CommonUI"
import { COMPANIES, JOB_CIRCULARS } from "@/data/circulars"
import { EXAM_CATEGORIES } from "@/data/exams"
import { NOTICES } from "@/data/notices"
import { SKILL_CATEGORIES, STUDY_RESOURCES, SUBJECT_CATEGORIES } from "@/data/study"
import { TOOLS } from "@/data/tools"
import { useJoba } from "@/lib/storage"

const POPULAR_SEARCHES = ["BCS", "Bangladesh Bank", "Software Engineer", "Primary Teacher", "CV Builder", "Age Calculator"]

export function SearchPage() {
  const navigate = useNavigate()
  const { state, trackSearch, clearSearchHistory } = useJoba()
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState("All")

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []

    const list: { type: string; title: string; subtitle: string; url: string }[] = []

    JOB_CIRCULARS.forEach((j) => {
      if (`${j.title} ${j.organization} ${j.industry} ${j.location}`.toLowerCase().includes(q)) {
        list.push({ type: "Job", title: j.title, subtitle: `${j.organization} • ${j.location}`, url: `/circulars/${j.id}` })
      }
    })
    COMPANIES.forEach((c) => {
      if (`${c.name} ${c.shortName}`.toLowerCase().includes(q)) {
        list.push({ type: "Company", title: c.name, subtitle: `${c.industry} • ${c.openRoles} roles`, url: `/circulars?org=${encodeURIComponent(c.name)}` })
      }
    })
    EXAM_CATEGORIES.forEach((e) => {
      if (`${e.title} ${e.description}`.toLowerCase().includes(q)) {
        list.push({ type: "Exam", title: e.title, subtitle: `${e.totalResources} resources`, url: `/exams/${e.slug}` })
      }
    })
    SUBJECT_CATEGORIES.forEach((s) => {
      if (`${s.title} ${s.description}`.toLowerCase().includes(q)) {
        list.push({ type: "Subject", title: s.title, subtitle: s.description, url: `/subjects/${s.slug}` })
      }
    })
    SKILL_CATEGORIES.forEach((s) => {
      if (`${s.title} ${s.description}`.toLowerCase().includes(q)) {
        list.push({ type: "Skill", title: s.title, subtitle: s.description, url: `/skills/${s.slug}` })
      }
    })
    STUDY_RESOURCES.forEach((r) => {
      if (`${r.title} ${r.summary}`.toLowerCase().includes(q)) {
        list.push({ type: "Resource", title: r.title, subtitle: `${r.resourceType} • ${r.readTime}`, url: `/${r.categoryType}s/${r.categorySlug}` })
      }
    })
    NOTICES.forEach((n) => {
      if (`${n.title} ${n.organization}`.toLowerCase().includes(q)) {
        list.push({ type: "Notice", title: n.title, subtitle: n.organization, url: `/notices/${n.id}` })
      }
    })
    TOOLS.forEach((t) => {
      if (`${t.name} ${t.shortDescription}`.toLowerCase().includes(q)) {
        list.push({ type: "Tool", title: t.name, subtitle: t.category, url: `/tools/${t.slug}` })
      }
    })

    return list
  }, [query])

  const filtered = tab === "All" ? results : results.filter((r) => r.type === tab)

  return (
    <AppShell hideHeader>
      <PageHeader title="Global Search" backTo="/" />
      <div className="p-3.5 space-y-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={() => trackSearch(query)}
          placeholder="Search jobs, exams, subjects, notices, tools..."
        />

        {!query.trim() ? (
          <div className="space-y-4">
            {state.recentSearches.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold flex items-center gap-1.5">
                    <History className="h-3.5 w-3.5" />
                    Recent Searches
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-[11px] px-2"
                    onClick={clearSearchHistory}
                  >
                    <Trash2 className="h-3 w-3 mr-1" />
                    Clear
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {state.recentSearches.map((s) => (
                    <Button
                      key={s}
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => setQuery(s)}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <span className="text-xs font-semibold">Popular Searches</span>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_SEARCHES.map((s) => (
                  <Button
                    key={s}
                    variant="secondary"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => {
                      setQuery(s)
                      trackSearch(s)
                    }}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {["All", "Job", "Company", "Exam", "Subject", "Skill", "Resource", "Notice", "Tool"].map(
                (t) => (
                  <Button
                    key={t}
                    size="sm"
                    variant={tab === t ? "default" : "outline"}
                    className="h-7 shrink-0 text-[11px] px-2.5"
                    onClick={() => setTab(t)}
                  >
                    {t}
                  </Button>
                )
              )}
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                title="No matching results"
                description="Try another keyword across jobs, exams, or tools."
              />
            ) : (
              <div className="space-y-2">
                {filtered.map((item, idx) => (
                  <Card
                    key={idx}
                    onClick={() => {
                      trackSearch(query)
                      navigate(item.url)
                    }}
                    className="cursor-pointer hover:bg-muted/40 transition-colors"
                  >
                    <CardContent className="p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <Badge variant="secondary" className="text-[10px] mb-1">
                          {item.type}
                        </Badge>
                        <p className="text-xs font-semibold truncate">{item.title}</p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {item.subtitle}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  )
}
