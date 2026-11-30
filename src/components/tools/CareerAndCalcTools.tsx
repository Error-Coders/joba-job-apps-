import { useState } from "react"
import { Copy, Download, Pencil, Plus, Printer, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { EmptyState, StatusBadge } from "@/components/shared/CommonUI"
import { useJoba } from "@/lib/storage"
import type { ApplicationRecord } from "@/types"

function diffYMD(fromStr: string, toStr: string) {
  const from = new Date(fromStr)
  const to = new Date(toStr)
  if (isNaN(from.getTime()) || isNaN(to.getTime()) || to < from) return null

  let years = to.getFullYear() - from.getFullYear()
  let months = to.getMonth() - from.getMonth()
  let days = to.getDate() - from.getDate()

  if (days < 0) {
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0)
    days += prevMonth.getDate()
    months -= 1
  }
  if (months < 0) {
    months += 12
    years -= 1
  }
  return { years, months, days }
}

export function AgeCalculatorTool() {
  const [dob, setDob] = useState("1999-05-15")
  const [asOf, setAsOf] = useState("2026-11-30")
  const [result, setResult] = useState<{ years: number; months: number; days: number } | null>(
    () => diffYMD("1999-05-15", "2026-11-30")
  )

  const calculate = () => {
    const res = diffYMD(dob, asOf)
    if (!res) {
      toast("Target date must be after date of birth")
      return
    }
    setResult(res)
  }

  const reset = () => {
    setDob("")
    setAsOf("2026-11-30")
    setResult(null)
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1.5">
          <Label>Date of Birth</Label>
          <Input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Age at Selected Date (Circular Cut-off)</Label>
          <Input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <Button className="flex-1 h-9 text-xs" onClick={calculate}>
            Calculate
          </Button>
          <Button variant="outline" className="h-9 text-xs" onClick={reset}>
            Reset
          </Button>
        </div>

        {result && (
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="rounded-md border p-3 text-center">
              <p className="text-lg font-bold">{result.years}</p>
              <p className="text-[11px] text-muted-foreground">Years</p>
            </div>
            <div className="rounded-md border p-3 text-center">
              <p className="text-lg font-bold">{result.months}</p>
              <p className="text-[11px] text-muted-foreground">Months</p>
            </div>
            <div className="rounded-md border p-3 text-center">
              <p className="text-lg font-bold">{result.days}</p>
              <p className="text-[11px] text-muted-foreground">Days</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DateCalculatorTool() {
  const [startDate, setStartDate] = useState("2026-11-30")
  const [endDate, setEndDate] = useState("2026-12-31")

  const start = new Date(startDate)
  const end = new Date(endDate)
  const valid = !isNaN(start.getTime()) && !isNaN(end.getTime())
  const totalDays = valid
    ? Math.round((end.getTime() - start.getTime()) / 86400000)
    : 0

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1.5">
          <Label>Start Date</Label>
          <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Target / Exam Date</Label>
          <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
        {valid && (
          <div className="rounded-md border p-4 text-center">
            <p className="text-2xl font-bold">{Math.abs(totalDays)} Days</p>
            <p className="text-xs text-muted-foreground mt-1">
              {totalDays >= 0 ? "Remaining until target date" : "Days elapsed since target date"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function SalaryCalculatorTool() {
  const [basic, setBasic] = useState("22000")
  const [houseRentPct, setHouseRentPct] = useState("50")
  const [medical, setMedical] = useState("1500")
  const [deductions, setDeductions] = useState("1200")

  const b = Number(basic) || 0
  const hr = Math.round((b * (Number(houseRentPct) || 0)) / 100)
  const med = Number(medical) || 0
  const ded = Number(deductions) || 0
  const gross = b + hr + med
  const net = Math.max(0, gross - ded)

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <Label>Basic Pay (BDT)</Label>
            <Input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label>House Rent (%)</Label>
            <Input
              type="number"
              value={houseRentPct}
              onChange={(e) => setHouseRentPct(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label>Medical & Other (BDT)</Label>
            <Input type="number" value={medical} onChange={(e) => setMedical(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label>PF / Tax Deduction</Label>
            <Input
              type="number"
              value={deductions}
              onChange={(e) => setDeductions(e.target.value)}
            />
          </div>
        </div>
        <Separator />
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">House Rent Allowance</span>
            <span>BDT {hr.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Gross Salary</span>
            <span>BDT {gross.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm font-bold pt-1 border-t">
            <span>Estimated Net Take-Home</span>
            <span>BDT {net.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function ApplicationTrackerTool() {
  const { state, addApplication, updateApplication, deleteApplication } = useJoba()
  const [org, setOrg] = useState("")
  const [pos, setPos] = useState("")
  const [date, setDate] = useState("2026-11-30")
  const [status, setStatus] = useState<ApplicationRecord["status"]>("Applied")
  const [editingId, setEditingId] = useState<string | null>(null)

  const handleSave = () => {
    if (!org.trim() || !pos.trim()) {
      toast("Organization and position are required")
      return
    }
    if (editingId) {
      updateApplication(editingId, {
        organization: org.trim(),
        position: pos.trim(),
        applicationDate: date,
        status,
      })
      setEditingId(null)
      toast("Application updated")
    } else {
      addApplication({
        organization: org.trim(),
        position: pos.trim(),
        applicationDate: date,
        status,
      })
      toast("Application added")
    }
    setOrg("")
    setPos("")
    setStatus("Applied")
  }

  const startEdit = (app: ApplicationRecord) => {
    setEditingId(app.id)
    setOrg(app.organization)
    setPos(app.position)
    setDate(app.applicationDate)
    setStatus(app.status)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 space-y-2.5">
          <h2 className="text-xs font-semibold">
            {editingId ? "Edit Application" : "Add Application"}
          </h2>
          <Input
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="Organization (e.g. Bangladesh Bank)"
          />
          <Input
            value={pos}
            onChange={(e) => setPos(e.target.value)}
            placeholder="Position (e.g. Senior Officer)"
          />
          <div className="grid grid-cols-2 gap-2">
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as ApplicationRecord["status"])}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Applied">Applied</SelectItem>
                <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                <SelectItem value="Interview">Interview</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
                <SelectItem value="Selected">Selected</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button className="flex-1 h-9 text-xs" onClick={handleSave}>
              <Plus className="h-3.5 w-3.5 mr-1" />
              {editingId ? "Update Record" : "Add Application"}
            </Button>
            {editingId && (
              <Button
                variant="outline"
                className="h-9 text-xs"
                onClick={() => {
                  setEditingId(null)
                  setOrg("")
                  setPos("")
                }}
              >
                Cancel
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {state.applications.length === 0 ? (
        <EmptyState
          title="No applications tracked"
          description="Add your first job application above to track progress."
        />
      ) : (
        <div className="space-y-2">
          {state.applications.map((app) => (
            <Card key={app.id}>
              <CardContent className="p-3.5 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={app.status} />
                    <span className="text-[10px] text-muted-foreground">
                      {app.applicationDate}
                    </span>
                  </div>
                  <p className="text-xs font-semibold truncate">{app.position}</p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {app.organization}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => startEdit(app)}
                    aria-label="Edit application"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => {
                      deleteApplication(app.id)
                      toast("Application deleted")
                    }}
                    aria-label="Delete application"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export function CVBuilderTool() {
  const { state } = useJoba()
  const [name, setName] = useState(state.profile.name)
  const [email, setEmail] = useState(state.profile.email)
  const [phone, setPhone] = useState(state.profile.phone)
  const [summary, setSummary] = useState(
    "Detail-oriented graduate seeking a growth-focused Officer/Analyst role in Bangladesh."
  )
  const [education, setEducation] = useState(
    `${state.profile.qualification} — ${state.profile.institution} (${state.profile.passingYear})`
  )
  const [experience, setExperience] = useState(state.profile.experience)
  const [skills, setSkills] = useState(
    state.profile.skills.map((s) => s.name).join(", ")
  )

  const downloadHtml = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${name} - CV</title><style>body{font-family:Arial,sans-serif;max-width:720px;margin:40px auto;color:#111;line-height:1.5}h1{margin:0}h2{border-bottom:1px solid #ccc;padding-bottom:4px;font-size:14px;text-transform:uppercase;margin-top:20px}</style></head><body><h1>${name}</h1><p>${phone} • ${email}</p><h2>Profile</h2><p>${summary}</p><h2>Education</h2><p>${education}</p><h2>Experience</h2><p>${experience}</p><h2>Skills</h2><p>${skills}</p></body></html>`
    const blob = new Blob([html], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${name.replace(/\s+/g, "_")}_CV.html`
    a.click()
    URL.revokeObjectURL(url)
    toast("CV downloaded")
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 space-y-2.5">
          <h2 className="text-xs font-semibold">CV Details</h2>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
          <div className="grid grid-cols-2 gap-2">
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          </div>
          <Textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Career Objective"
          />
          <Textarea
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            placeholder="Education"
          />
          <Textarea
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="Experience"
          />
          <Input
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Skills (comma separated)"
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold">Live CV Preview</h2>
            <div className="flex gap-1.5">
              <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => window.print()}>
                <Printer className="h-3 w-3 mr-1" />
                Print
              </Button>
              <Button size="sm" className="h-7 text-[11px]" onClick={downloadHtml}>
                <Download className="h-3 w-3 mr-1" />
                Download
              </Button>
            </div>
          </div>
          <Separator />
          <div className="space-y-2 text-xs pt-1">
            <div>
              <p className="text-sm font-bold">{name}</p>
              <p className="text-[11px] text-muted-foreground">
                {phone} • {email}
              </p>
            </div>
            <div>
              <p className="font-semibold uppercase text-[10px] tracking-wider">Summary</p>
              <p className="text-muted-foreground">{summary}</p>
            </div>
            <div>
              <p className="font-semibold uppercase text-[10px] tracking-wider">Education</p>
              <p className="text-muted-foreground">{education}</p>
            </div>
            <div>
              <p className="font-semibold uppercase text-[10px] tracking-wider">Experience</p>
              <p className="text-muted-foreground">{experience}</p>
            </div>
            <div>
              <p className="font-semibold uppercase text-[10px] tracking-wider">Skills</p>
              <p className="text-muted-foreground">{skills}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function CoverLetterTool() {
  const { state } = useJoba()
  const [role, setRole] = useState("Management Trainee Officer")
  const [company, setCompany] = useState("Dutch-Bangla Bank PLC")
  const [highlight, setHighlight] = useState("analytical problem-solving and communication")

  const letter = `Date: November 30, 2026

To
The Head of Human Resources
${company}
Dhaka, Bangladesh

Subject: Application for the position of ${role}

Dear Sir/Madam,

I am writing to express my keen interest in the ${role} position at ${company}. With my academic background in ${state.profile.subject} from ${state.profile.institution} and strong foundation in ${highlight}, I am confident in my ability to contribute meaningfully to your team.

I would welcome the opportunity to discuss how my skills and dedication align with ${company}'s goals. Thank you for your time and consideration.

Sincerely,
${state.profile.name}
${state.profile.phone} | ${state.profile.email}`

  const copyLetter = async () => {
    await navigator.clipboard.writeText(letter)
    toast("Cover letter copied")
  }

  return (
    <div className="space-y-3">
      <Card>
        <CardContent className="p-4 space-y-2.5">
          <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Target Role" />
          <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organization" />
          <Input
            value={highlight}
            onChange={(e) => setHighlight(e.target.value)}
            placeholder="Key strengths"
          />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Generated Cover Letter</span>
            <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={copyLetter}>
              <Copy className="h-3 w-3 mr-1" />
              Copy
            </Button>
          </div>
          <pre className="whitespace-pre-wrap text-[11px] font-sans text-muted-foreground leading-relaxed border rounded-md p-3 bg-muted/30">
            {letter}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
