import { toast } from "sonner"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { AppShell } from "@/components/AppShell"
import { PageHeader } from "@/components/shared/CommonUI"
import { useJoba } from "@/lib/storage"
import type { AppFont } from "@/types"

const FONT_OPTIONS: { value: AppFont; label: string; note: string }[] = [
  { value: "jakarta", label: "Plus Jakarta Sans", note: "Modern & soothing" },
  { value: "inter", label: "Inter", note: "Clean UI standard" },
  { value: "dmsans", label: "DM Sans", note: "Soft geometric" },
  { value: "hind", label: "Hind Siliguri", note: "Bangla + English friendly" },
  { value: "shadcn", label: "shadcn System", note: "Crisp native default" },
]

export function SettingsPage() {
  const { state, updateSettings } = useJoba()

  return (
    <AppShell hideHeader>
      <PageHeader title="Settings" backTo="/profile" />
      <div className="p-3.5 space-y-4">
        <Card>
          <CardContent className="p-4 space-y-3.5">
            <h2 className="text-xs font-semibold">Appearance, Font & Language</h2>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-xs">Dark Mode</Label>
                <p className="text-[11px] text-muted-foreground">
                  Switch between light and dark monochrome theme
                </p>
              </div>
              <Switch
                checked={state.settings.theme === "dark"}
                onCheckedChange={(checked) => {
                  updateSettings({ theme: checked ? "dark" : "light" })
                  toast(checked ? "Dark theme enabled" : "Light theme enabled")
                }}
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <Label className="text-xs">Reading Font</Label>
                  <p className="text-[11px] text-muted-foreground">
                    Choose shadcn default or soothing Google fonts
                  </p>
                </div>
                <Select
                  value={state.settings.font}
                  onValueChange={(v) => {
                    updateSettings({ font: v as AppFont })
                    const found = FONT_OPTIONS.find((f) => f.value === v)
                    toast(`Font changed to ${found?.label || v}`)
                  }}
                >
                  <SelectTrigger className="w-[155px] h-8 text-xs rounded-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FONT_OPTIONS.map((f) => (
                      <SelectItem key={f.value} value={f.value}>
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-xl border bg-muted/30 p-2.5 text-[11px] text-muted-foreground">
                Preview: 47th BCS Preliminary & Banking Exam Preparation — সহজ ও পরিচ্ছন্ন পাঠ অভিজ্ঞতা।
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-3">
              <div>
                <Label className="text-xs">Language Preference</Label>
                <p className="text-[11px] text-muted-foreground">
                  Preferred interface language
                </p>
              </div>
              <Select
                value={state.settings.language}
                onValueChange={(v) => {
                  updateSettings({ language: v as "English" | "Bangla" })
                  toast(`Language set to ${v}`)
                }}
              >
                <SelectTrigger className="w-[115px] h-8 text-xs rounded-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Bangla">বাংলা</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-3">
            <h2 className="text-xs font-semibold">Notification Preferences</h2>
            {(
              [
                ["jobAlerts", "Job Circular Alerts"],
                ["deadlines", "Application Deadline Reminders"],
                ["examUpdates", "Exam & Admit Card Updates"],
                ["studyMaterials", "New Study Materials"],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between">
                <Label className="text-xs font-normal">{label}</Label>
                <Switch
                  checked={state.settings.notifications[key]}
                  onCheckedChange={(checked) =>
                    updateSettings({
                      notifications: {
                        ...state.settings.notifications,
                        [key]: checked,
                      },
                    })
                  }
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-2 text-xs">
            <h2 className="font-semibold">About Joba</h2>
            <p className="text-muted-foreground leading-relaxed">
              Joba is a mobile-first job discovery, competitive exam preparation, and career utility platform built for Bangladesh job seekers (MVP v1.0).
            </p>
            <Separator className="my-2" />
            <h3 className="font-semibold">Privacy & Data</h3>
            <p className="text-muted-foreground leading-relaxed">
              All bookmarks, profile details, applications, and chat history are stored locally in your browser's localStorage. No external server or tracking is used.
            </p>
            <Separator className="my-2" />
            <h3 className="font-semibold">Help & Support</h3>
            <p className="text-muted-foreground">
              Sample support contact: support@joba-demo.example
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
