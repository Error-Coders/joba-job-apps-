import React, { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import {
  Bell,
  Bookmark,
  BookOpen,
  Bot,
  Briefcase,
  FileText,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  User,
  Wrench,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { useJoba } from "@/lib/storage"
import { cn } from "@/lib/utils"

export function TopHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const { state, updateSettings } = useJoba()
  const unreadCount = state.notifications.filter((n) => !n.read).length
  const isDark = state.settings.theme === "dark"

  return (
    <>
      <header className="sticky top-0 z-40 flex h-12 w-full items-center justify-between border-b bg-background/95 px-3 backdrop-blur-xs">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Link
          to="/"
          className="flex items-center gap-1.5 text-base font-bold tracking-tight"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-[11px] font-extrabold text-background">
            J
          </span>
          <span>Joba</span>
        </Link>

        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => updateSettings({ theme: isDark ? "light" : "dark" })}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => navigate("/search")}
            aria-label="Global search"
          >
            <Search className="h-4.5 w-4.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9"
            onClick={() => navigate("/notifications")}
            aria-label="Notifications"
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-foreground" />
            )}
          </Button>
        </div>
      </header>

      <NavigationDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  )
}

export function NavigationDrawer({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const { state } = useJoba()

  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Job Circulars", path: "/circulars", icon: Briefcase },
    { label: "Exam Preparation", path: "/exams", icon: GraduationCap },
    { label: "Study by Subject", path: "/subjects", icon: BookOpen },
    { label: "Develop Skills", path: "/skills", icon: Sparkles },
    { label: "Useful Tools", path: "/tools", icon: Wrench },
    { label: "Latest Notices", path: "/notices", icon: FileText },
    { label: "Ustad AI", path: "/ai", icon: Bot },
    { label: "Saved Library", path: "/saved", icon: Bookmark },
    { label: "Profile", path: "/profile", icon: User },
    { label: "Settings", path: "/settings", icon: Settings },
  ]

  const go = (path: string) => {
    onOpenChange(false)
    navigate(path)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[280px] p-0 flex flex-col">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2 text-base font-bold">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-foreground text-xs font-extrabold text-background">
              J
            </span>
            Joba
          </SheetTitle>
          <SheetDescription className="text-[11px]">
            {state.profile.name} • {state.profile.qualification}
          </SheetDescription>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto py-2 px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path)
            return (
              <button
                key={item.path}
                onClick={() => go(item.path)}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors cursor-pointer",
                  active
                    ? "bg-foreground text-background font-medium"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              </button>
            )
          })}
        </nav>

        <Separator />
        <div className="p-4 text-[11px] text-muted-foreground">
          Joba MVP • Mobile Career & Prep
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function BottomNavigation() {
  const location = useLocation()
  const navigate = useNavigate()

  const items = [
    { label: "Home", path: "/", icon: Home },
    { label: "Profile", path: "/profile", icon: User },
    { label: "Ustad AI", path: "/ai", icon: Bot, distinctive: true },
    { label: "Saved", path: "/saved", icon: Bookmark },
  ]

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t bg-background/95 backdrop-blur-xs safe-bottom"
    >
      <div className="grid grid-cols-4 h-15 items-center px-1">
        {items.map((item) => {
          const Icon = item.icon
          const active =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path)

          if (item.distinctive) {
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center justify-center gap-0.5 py-1 cursor-pointer"
              >
                <span
                  className={cn(
                    "flex h-7 w-12 items-center justify-center rounded-full border transition-colors",
                    active
                      ? "bg-foreground text-background border-foreground"
                      : "bg-secondary text-foreground border-border"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={cn(
                    "text-[10px] leading-none",
                    active ? "font-semibold text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </span>
              </button>
            )
          }

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-1 py-1 cursor-pointer"
            >
              <Icon
                className={cn(
                  "h-4.5 w-4.5 transition-colors",
                  active ? "text-foreground stroke-[2.25]" : "text-muted-foreground"
                )}
              />
              <span
                className={cn(
                  "text-[10px] leading-none",
                  active ? "font-semibold text-foreground" : "text-muted-foreground"
                )}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export function AppShell({
  children,
  hideHeader = false,
  hideBottomNav = false,
}: {
  children: React.ReactNode
  hideHeader?: boolean
  hideBottomNav?: boolean
}) {
  return (
    <div className="min-h-screen w-full bg-muted/30 flex justify-center">
      <div className="relative flex min-h-screen w-full max-w-[430px] flex-col bg-background sm:border-x">
        {!hideHeader && <TopHeader />}
        <main className={cn("flex-1", !hideBottomNav && "pb-20")}>{children}</main>
        {!hideBottomNav && <BottomNavigation />}
      </div>
    </div>
  )
}
