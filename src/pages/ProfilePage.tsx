import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Pencil, Settings } from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppShell } from "@/components/AppShell"
import { ProgressCard, StatusBadge } from "@/components/shared/CommonUI"
import { JOB_CIRCULARS } from "@/data/circulars"
import { STUDY_RESOURCES } from "@/data/study"
import { useJoba } from "@/lib/storage"

export function ProfilePage() {
  const navigate = useNavigate()
  const { state, updateProfile } = useJoba()
  const [editOpen, setEditOpen] = useState(false)

  const [name, setName] = useState(state.profile.name)
  const [phone, setPhone] = useState(state.profile.phone)
  const [email, setEmail] = useState(state.profile.email)
  const [qualification, setQualification] = useState(state.profile.qualification)
  const [institution, setInstitution] = useState(state.profile.institution)
  const [subject, setSubject] = useState(state.profile.subject)
  const [passingYear, setPassingYear] = useState(state.profile.passingYear)
  const [experience, setExperience] = useState(state.profile.experience)

  const saveProfile = () => {
    const initials = name
      .trim()
      .split(/\s+/)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()
    updateProfile({
      name: name.trim() || state.profile.name,
      phone,
      email,
      avatarInitials: initials || "U",
      qualification,
      institution,
      subject,
      passingYear,
      experience,
    })
    setEditOpen(false)
    toast("Profile updated locally")
  }

  const recentJobs = state.recentCirculars
    .map((id) => JOB_CIRCULARS.find((j) => j.id === id))
    .filter(Boolean)

  return (
    <AppShell>
      <div className="p-3.5 space-y-4">
        {/* Top Profile Card */}
        <Card>
          <CardContent className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar className="h-12 w-12 rounded-md border">
                <AvatarFallback className="text-sm font-bold">
                  {state.profile.avatarInitials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <h1 className="text-base font-bold truncate">{state.profile.name}</h1>
                <p className="text-xs text-muted-foreground truncate">
                  {state.profile.qualification}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {state.profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <Dialog open={editOpen} onOpenChange={setEditOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Edit profile">
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[85vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-2.5 text-xs">
                    <div className="space-y-1">
                      <Label>Full Name</Label>
                      <Input value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Phone</Label>
                      <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Email</Label>
                      <Input value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Qualification</Label>
                      <Input value={qualification} onChange={(e) => setQualification(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Institution</Label>
                      <Input value={institution} onChange={(e) => setInstitution(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label>Subject</Label>
                        <Input value={subject} onChange={(e) => setSubject(e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <Label>Passing Year</Label>
                        <Input value={passingYear} onChange={(e) => setPassingYear(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label>Experience</Label>
                      <Input value={experience} onChange={(e) => setExperience(e.target.value)} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button size="sm" onClick={saveProfile}>
                      Save Changes
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => navigate("/settings")}
                aria-label="Settings"
              >
                <Settings className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-4 h-8">
            <TabsTrigger value="overview" className="text-[11px] px-1">Overview</TabsTrigger>
            <TabsTrigger value="activity" className="text-[11px] px-1">Activity</TabsTrigger>
            <TabsTrigger value="apps" className="text-[11px] px-1">Applied</TabsTrigger>
            <TabsTrigger value="progress" className="text-[11px] px-1">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-3 mt-3">
            <Card>
              <CardContent className="p-3.5 space-y-1.5 text-xs">
                <h2 className="font-semibold">Personal & Education</h2>
                <p className="text-muted-foreground">Phone: {state.profile.phone}</p>
                <p className="text-muted-foreground">
                  {state.profile.qualification} in {state.profile.subject}
                </p>
                <p className="text-muted-foreground">
                  {state.profile.institution} ({state.profile.passingYear})
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-3.5 space-y-2 text-xs">
                <h2 className="font-semibold">Career Preferences</h2>
                <p className="text-muted-foreground">Experience: {state.profile.experience}</p>
                <div className="flex flex-wrap gap-1">
                  {state.profile.preferredSectors.map((s) => (
                    <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                  ))}
                  {state.profile.preferredLocations.map((l) => (
                    <Badge key={l} variant="outline" className="text-[10px]">{l}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-3.5 space-y-2 text-xs">
                <h2 className="font-semibold">Skills</h2>
                {state.profile.skills.map((sk) => (
                  <div key={sk.name} className="flex items-center justify-between">
                    <span>{sk.name}</span>
                    <Badge variant="outline" className="text-[10px]">{sk.proficiency}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-3 mt-3">
            <Card>
              <CardContent className="p-3.5 space-y-2">
                <h2 className="text-xs font-semibold">Recently Viewed Circulars</h2>
                {recentJobs.map((j) => (
                  <button
                    key={j!.id}
                    onClick={() => navigate(`/circulars/${j!.id}`)}
                    className="block w-full text-left text-xs py-1 border-b last:border-0 hover:underline cursor-pointer"
                  >
                    {j!.title} — <span className="text-muted-foreground">{j!.organizationShort}</span>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-3.5 space-y-2">
                <h2 className="text-xs font-semibold">Recently Studied</h2>
                {state.recentStudied.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => navigate(s.url)}
                    className="flex w-full items-center justify-between text-xs py-1 border-b last:border-0 cursor-pointer"
                  >
                    <span className="truncate">{s.title}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">{s.timestamp}</span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="apps" className="space-y-2.5 mt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                My Applications ({state.applications.length})
              </span>
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-[11px]"
                onClick={() => navigate("/tools/application-tracker")}
              >
                Manage All
              </Button>
            </div>
            {state.applications.map((app) => (
              <Card key={app.id}>
                <CardContent className="p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{app.position}</p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {app.organization} • {app.applicationDate}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="progress" className="space-y-3 mt-3">
            <ProgressCard
              title="Study Resources Completed"
              completed={state.completedResources.length}
              total={STUDY_RESOURCES.length}
            />
            <ProgressCard
              title="Skill Exercises Completed"
              completed={state.completedExercises.length}
              total={14}
            />
            <Card>
              <CardContent className="p-3.5 space-y-2">
                <h2 className="text-xs font-semibold">Recent MCQ Test Results</h2>
                {state.testResults.map((tr) => (
                  <div
                    key={tr.id}
                    className="flex items-center justify-between text-xs border-b last:border-0 py-1.5"
                  >
                    <div>
                      <p className="font-medium">{tr.title}</p>
                      <p className="text-[10px] text-muted-foreground">{tr.date}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {tr.score}/{tr.total}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  )
}
