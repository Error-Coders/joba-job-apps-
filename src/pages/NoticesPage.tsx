import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Calendar, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { AppShell } from "@/components/AppShell"
import {
  BookmarkButton,
  EmptyState,
  NoticeCard,
  PageHeader,
  SearchBar,
} from "@/components/shared/CommonUI"
import { NOTICES } from "@/data/notices"

const NOTICE_CATS = [
  "All",
  "Exam Notice",
  "Admit Card",
  "Exam Schedule",
  "Result",
  "Deadline Update",
  "Recruitment",
  "Govt Announcement",
]

export function NoticesDirectoryPage() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")

  const filtered = NOTICES.filter((n) => {
    if (category !== "All" && n.category !== category) return false
    if (query.trim()) {
      const hay = `${n.title} ${n.organization} ${n.category}`.toLowerCase()
      if (!hay.includes(query.trim().toLowerCase())) return false
    }
    return true
  })

  return (
    <AppShell hideHeader>
      <PageHeader title="Latest Notices" backTo="/" />
      <div className="p-3.5 space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search notices, admit cards, results..."
        />
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {NOTICE_CATS.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={category === c ? "default" : "outline"}
              className="h-7 shrink-0 text-[11px] px-2.5"
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No notices found"
            description="Try a different category or search term."
            actionLabel="Reset"
            onAction={() => {
              setCategory("All")
              setQuery("")
            }}
          />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}

export function NoticeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const notice = NOTICES.find((n) => n.id === id)
  if (!notice) {
    return (
      <AppShell hideHeader>
        <PageHeader title="Notice Not Found" backTo="/notices" />
        <div className="p-4">
          <EmptyState
            title="Notice not found"
            description="This notice may have expired or been moved."
            actionLabel="All Notices"
            onAction={() => navigate("/notices")}
          />
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell hideHeader>
      <PageHeader
        title="Notice Details"
        backTo="/notices"
        right={
          <BookmarkButton
            refId={notice.id}
            type="Notices"
            title={notice.title}
            subtitle={notice.organization}
            url={`/notices/${notice.id}`}
          />
        }
      />

      <div className="p-3.5 space-y-4">
        <Card>
          <CardContent className="p-4 space-y-3">
            <Badge variant="secondary" className="text-[10px]">
              {notice.category}
            </Badge>
            <h1 className="text-base font-bold leading-snug">{notice.title}</h1>
            <p className="text-xs font-medium text-muted-foreground">
              {notice.organization}
            </p>
            <Separator />
            <div className="flex flex-wrap gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                Published: {notice.publishedDate}
              </span>
              {notice.deadline && (
                <span className="font-semibold text-foreground">
                  Deadline: {notice.deadline}
                </span>
              )}
            </div>
            <p className="text-[11px] font-mono text-muted-foreground">
              Ref: {notice.referenceNo}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-2">
            <h2 className="text-xs font-semibold">Summary</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {notice.summary}
            </p>
            <Separator className="my-2" />
            <h2 className="text-xs font-semibold">Official Details</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {notice.body}
            </p>
          </CardContent>
        </Card>

        <Button variant="outline" className="w-full h-9 text-xs" asChild>
          <a href={notice.officialUrl} target="_blank" rel="noreferrer">
            <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
            Visit Official Website
          </a>
        </Button>
      </div>
    </AppShell>
  )
}
