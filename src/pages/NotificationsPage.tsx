import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { CheckCheck, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AppShell } from "@/components/AppShell"
import { EmptyState, PageHeader } from "@/components/shared/CommonUI"
import { useJoba } from "@/lib/storage"
import { cn } from "@/lib/utils"

const NOTIF_CATS = [
  "All",
  "Job Alerts",
  "Application Deadlines",
  "Exam Updates",
  "New Study Materials",
  "System Announcements",
]

export function NotificationsPage() {
  const navigate = useNavigate()
  const {
    state,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
  } = useJoba()
  const [cat, setCat] = useState("All")

  const filtered = state.notifications.filter(
    (n) => cat === "All" || n.category === cat
  )

  return (
    <AppShell hideHeader>
      <PageHeader
        title="Notifications"
        backTo="/"
        right={
          <Button
            variant="ghost"
            size="sm"
            className="h-8 text-[11px]"
            onClick={() => {
              markAllNotificationsRead()
              toast("All notifications marked as read")
            }}
          >
            <CheckCheck className="h-3.5 w-3.5 mr-1" />
            Read All
          </Button>
        }
      />

      <div className="p-3.5 space-y-3">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {NOTIF_CATS.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={cat === c ? "default" : "outline"}
              className="h-7 shrink-0 text-[11px] px-2.5"
              onClick={() => setCat(c)}
            >
              {c}
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No notifications"
            description="You're all caught up."
          />
        ) : (
          <div className="space-y-2">
            {filtered.map((n) => (
              <Card
                key={n.id}
                className={cn(
                  "cursor-pointer transition-colors",
                  !n.read && "border-foreground/50 bg-muted/30"
                )}
                onClick={() => {
                  markNotificationRead(n.id)
                  if (n.url) navigate(n.url)
                }}
              >
                <CardContent className="p-3.5 flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      {!n.read && (
                        <span className="h-2 w-2 rounded-full bg-foreground shrink-0" />
                      )}
                      <Badge variant="outline" className="text-[10px]">
                        {n.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {n.timestamp}
                      </span>
                    </div>
                    <h3 className="text-xs font-semibold">{n.title}</h3>
                    <p className="text-xs text-muted-foreground">{n.message}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 shrink-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteNotification(n.id)
                    }}
                    aria-label="Delete notification"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}
