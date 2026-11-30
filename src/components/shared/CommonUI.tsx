import React from "react"
import { useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  Bookmark,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  Inbox,
  MapPin,
  Search,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useJoba } from "@/lib/storage"
import { cn } from "@/lib/utils"
import type {
  ApplicationStatus,
  JobCircular,
  NoticeItem,
  SavedContentType,
  StudyResource,
  ToolItem,
} from "@/types"

export function PageHeader({
  title,
  backTo,
  right,
}: {
  title: string
  backTo?: string
  right?: React.ReactNode
}) {
  const navigate = useNavigate()
  return (
    <div className="sticky top-0 z-30 flex h-12 items-center justify-between border-b bg-background/95 px-2 backdrop-blur-xs">
      <div className="flex items-center gap-1 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0"
          onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
          aria-label="Go back"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </Button>
        <h1 className="truncate text-sm font-semibold tracking-tight">{title}</h1>
      </div>
      {right && <div className="flex items-center gap-1 shrink-0">{right}</div>}
    </div>
  )
}

export function SectionHeader({
  title,
  actionLabel,
  onAction,
  rightSlot,
}: {
  title: string
  actionLabel?: string
  onAction?: () => void
  rightSlot?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-2 mb-3">
      <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
      <div className="flex items-center gap-2">
        {rightSlot}
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="inline-flex items-center gap-0.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {actionLabel}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}

export function BookmarkButton({
  refId,
  type,
  title,
  subtitle,
  url,
  collection,
  size = "icon",
}: {
  refId: string
  type: SavedContentType
  title: string
  subtitle: string
  url: string
  collection?: string
  size?: "icon" | "sm"
}) {
  const { isBookmarked, toggleBookmark } = useJoba()
  const saved = isBookmarked(refId, type)

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    toggleBookmark({ refId, type, title, subtitle, url, collection })
    toast(saved ? "Removed from Saved Library" : "Saved to Library")
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(size === "sm" ? "h-7 w-7" : "h-8 w-8", "shrink-0")}
      onClick={handleClick}
      aria-label={saved ? "Remove bookmark" : "Bookmark"}
    >
      <Bookmark
        className={cn("h-4 w-4", saved ? "fill-foreground text-foreground" : "text-muted-foreground")}
      />
    </Button>
  )
}

export function StatusBadge({ status }: { status: ApplicationStatus | string }) {
  if (status === "Closed" || status === "Rejected") {
    return (
      <Badge variant="outline" className="text-[10px] text-muted-foreground">
        {status}
      </Badge>
    )
  }
  if (status === "Closing Soon" || status === "Interview" || status === "Selected") {
    return (
      <Badge variant="default" className="text-[10px]">
        {status}
      </Badge>
    )
  }
  return (
    <Badge variant="secondary" className="text-[10px]">
      {status}
    </Badge>
  )
}

export function JobCard({ job }: { job: JobCircular }) {
  const navigate = useNavigate()
  return (
    <Card
      onClick={() => navigate(`/circulars/${job.id}`)}
      className="cursor-pointer transition-colors hover:bg-muted/40"
    >
      <CardContent className="p-3.5">
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5 min-w-0">
            <Avatar className="h-9 w-9 shrink-0 rounded-md border">
              <AvatarFallback className="text-[10px] font-bold">
                {job.organizationShort.slice(0, 4)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-snug line-clamp-2">
                {job.title}
              </h3>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground truncate">
                <Building2 className="h-3 w-3 shrink-0" />
                <span className="truncate">{job.organization}</span>
              </p>
            </div>
          </div>
          <BookmarkButton
            refId={job.id}
            type="Jobs"
            title={job.title}
            subtitle={`${job.organization} • ${job.location}`}
            url={`/circulars/${job.id}`}
            size="sm"
          />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <StatusBadge status={job.status} />
          <Badge variant="outline" className="text-[10px] font-normal">
            {job.jobType}
          </Badge>
          <Badge variant="outline" className="text-[10px] font-normal">
            {job.sector}
          </Badge>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t pt-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1 truncate">
            <MapPin className="h-3 w-3 shrink-0" />
            {job.location}
          </span>
          <span className="truncate font-medium text-foreground">{job.salary}</span>
          <span className="flex items-center gap-1 shrink-0">
            <Calendar className="h-3 w-3" />
            {job.deadline}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function NoticeCard({
  notice,
  className,
}: {
  notice: NoticeItem
  className?: string
}) {
  const navigate = useNavigate()
  return (
    <Card
      onClick={() => navigate(`/notices/${notice.id}`)}
      className={cn("cursor-pointer transition-colors hover:bg-muted/40", className)}
    >
      <CardContent className="p-3.5 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <Badge variant="secondary" className="text-[10px]">
              {notice.category}
            </Badge>
            <BookmarkButton
              refId={notice.id}
              type="Notices"
              title={notice.title}
              subtitle={notice.organization}
              url={`/notices/${notice.id}`}
              size="sm"
            />
          </div>
          <h3 className="text-xs font-semibold leading-snug line-clamp-2">
            {notice.title}
          </h3>
          <p className="mt-1 text-[11px] text-muted-foreground truncate">
            {notice.organization}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t pt-2 text-[10px] text-muted-foreground">
          <span>Pub: {notice.publishedDate}</span>
          {notice.deadline && (
            <span className="font-medium text-foreground">Due: {notice.deadline}</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function ResourceCard({
  resource,
  completed,
  onToggleComplete,
}: {
  resource: StudyResource
  completed?: boolean
  onToggleComplete?: () => void
}) {
  const navigate = useNavigate()
  return (
    <Card>
      <CardContent className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <Badge variant="secondary" className="text-[10px]">
                {resource.resourceType}
              </Badge>
              {resource.difficulty && (
                <Badge variant="outline" className="text-[10px]">
                  {resource.difficulty}
                </Badge>
              )}
              <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                <Clock className="h-2.5 w-2.5" />
                {resource.readTime}
              </span>
            </div>
            <h3 className="text-sm font-semibold leading-snug">{resource.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {resource.summary}
            </p>
          </div>
          <BookmarkButton
            refId={resource.id}
            type="Study Materials"
            title={resource.title}
            subtitle={`${resource.resourceType} • ${resource.readTime}`}
            url={`/${resource.categoryType}s/${resource.categorySlug}`}
            size="sm"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t pt-2.5">
          {onToggleComplete ? (
            <Button
              variant={completed ? "default" : "outline"}
              size="sm"
              className="h-7 text-[11px]"
              onClick={onToggleComplete}
            >
              {completed ? "Completed" : "Mark Complete"}
            </Button>
          ) : (
            <span />
          )}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-[11px]"
            onClick={() =>
              navigate(`/${resource.categoryType}s/${resource.categorySlug}`, {
                state: { openResourceId: resource.id },
              })
            }
          >
            Read Note
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ToolCard({
  tool,
  icon,
  compact = false,
  className,
}: {
  tool: ToolItem
  icon: React.ReactNode
  compact?: boolean
  className?: string
}) {
  const navigate = useNavigate()
  if (compact) {
    return (
      <button
        onClick={() => navigate(`/tools/${tool.slug}`)}
        className={cn(
          "flex flex-col items-center justify-center gap-1.5 rounded-lg border bg-card p-2.5 text-center transition-colors hover:bg-muted/50 cursor-pointer shrink-0 w-[96px]",
          className
        )}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-md border bg-muted/40">
          {icon}
        </div>
        <span className="text-[11px] font-medium leading-tight line-clamp-2">
          {tool.name}
        </span>
      </button>
    )
  }

  return (
    <Card
      onClick={() => navigate(`/tools/${tool.slug}`)}
      className={cn("cursor-pointer transition-colors hover:bg-muted/40", className)}
    >
      <CardContent className="p-3.5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border bg-muted/40">
            {icon}
          </div>
          {tool.isDemo && (
            <Badge variant="outline" className="text-[10px]">
              Demo
            </Badge>
          )}
        </div>
        <h3 className="text-sm font-semibold">{tool.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
          {tool.shortDescription}
        </p>
      </CardContent>
    </Card>
  )
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  onSubmit,
}: {
  value: string
  onChange: (val: string) => void
  placeholder?: string
  onSubmit?: () => void
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.()
      }}
      className="relative w-full"
    >
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-9 pr-3 h-9 text-xs"
      />
    </form>
  )
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-10 px-4 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border bg-muted/40 mb-3">
        <Inbox className="h-5 w-5 text-muted-foreground" />
      </div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1 max-w-[260px] text-xs text-muted-foreground">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" className="mt-4 h-8 text-xs" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export function LoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-lg border p-3.5 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-9 w-9 rounded-md" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-3 w-full" />
        </div>
      ))}
    </div>
  )
}

export function ProgressCard({
  title,
  completed,
  total,
}: {
  title: string
  completed: number
  total: number
}) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  return (
    <Card>
      <CardContent className="p-3.5">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium">{title}</span>
          <span className="text-muted-foreground">
            {completed}/{total} ({pct}%)
          </span>
        </div>
        <Progress value={pct} />
      </CardContent>
    </Card>
  )
}
