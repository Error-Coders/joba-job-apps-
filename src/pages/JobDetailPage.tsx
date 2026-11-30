import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import {
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  Flag,
  MapPin,
  Share2,
  Users,
  Wallet,
} from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { AppShell } from "@/components/AppShell"
import {
  BookmarkButton,
  EmptyState,
  JobCard,
  PageHeader,
  StatusBadge,
} from "@/components/shared/CommonUI"
import { JOB_CIRCULARS } from "@/data/circulars"
import { useJoba } from "@/lib/storage"

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { trackCircularView, addApplication } = useJoba()
  const [reportText, setReportText] = useState("")
  const [reportOpen, setReportOpen] = useState(false)

  const job = JOB_CIRCULARS.find((j) => j.id === id)

  useEffect(() => {
    if (job) trackCircularView(job.id)
  }, [job?.id])

  if (!job) {
    return (
      <AppShell hideHeader>
        <PageHeader title="Job Not Found" backTo="/circulars" />
        <div className="p-4">
          <EmptyState
            title="Circular not found"
            description="This job circular may have been removed or the link is invalid."
            actionLabel="Browse Circulars"
            onAction={() => navigate("/circulars")}
          />
        </div>
      </AppShell>
    )
  }

  const isClosed =
    job.status === "Closed" ||
    new Date(job.deadline).getTime() < new Date("2026-11-30").getTime()

  const related = JOB_CIRCULARS.filter(
    (j) => j.id !== job.id && (j.industry === job.industry || j.sector === job.sector)
  ).slice(0, 3)

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: job.title, url: window.location.href })
      } else {
        await navigator.clipboard.writeText(window.location.href)
        toast("Circular link copied to clipboard")
      }
    } catch {
      toast("Link ready to share")
    }
  }

  const handleApply = () => {
    if (isClosed) return
    addApplication({
      organization: job.organization,
      position: job.title,
      applicationDate: "2026-11-30",
      status: "Applied",
      notes: `Applied via Joba (${job.officialUrl})`,
    })
    toast("Added to your Application Tracker & opening official portal info")
  }

  const handleReport = () => {
    if (!reportText.trim()) return
    setReportText("")
    setReportOpen(false)
    toast("Thank you. Report submitted for review (demo).")
  }

  return (
    <AppShell hideHeader hideBottomNav>
      <PageHeader
        title="Circular Details"
        backTo="/circulars"
        right={
          <>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleShare}
              aria-label="Share circular"
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <BookmarkButton
              refId={job.id}
              type="Jobs"
              title={job.title}
              subtitle={`${job.organization} • ${job.location}`}
              url={`/circulars/${job.id}`}
            />
          </>
        }
      />

      <div className="p-3.5 pb-24 space-y-4">
        {/* Header Summary Card */}
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-start gap-3">
              <Avatar className="h-11 w-11 rounded-md border">
                <AvatarFallback className="text-xs font-bold">
                  {job.organizationShort.slice(0, 4)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <StatusBadge status={isClosed ? "Closed" : job.status} />
                  <Badge variant="outline" className="text-[10px]">{job.sector}</Badge>
                  <Badge variant="outline" className="text-[10px]">{job.jobType}</Badge>
                </div>
                <h1 className="text-base font-bold leading-snug">{job.title}</h1>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  {job.organization}
                </p>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="flex items-center gap-2">
                <Wallet className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] text-muted-foreground">Salary</p>
                  <p className="font-medium truncate">{job.salary}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] text-muted-foreground">Location</p>
                  <p className="font-medium truncate">{job.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-foreground">Vacancies</p>
                  <p className="font-medium">{job.vacancies} Posts</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-foreground">Deadline</p>
                  <p className="font-semibold">{job.deadline}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Official Circular PDF Preview & Link */}
        <div className="grid grid-cols-2 gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 text-xs">
                <FileText className="h-3.5 w-3.5 mr-1.5" />
                Preview Circular PDF
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Official Circular Preview (Sample)</DialogTitle>
                <DialogDescription>
                  {job.organization} • Ref: JOBA/{job.id.toUpperCase()}
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-md border bg-muted/30 p-3 text-xs space-y-2 max-h-[55vh] overflow-y-auto font-mono">
                <p className="font-bold text-center">{job.organization.toUpperCase()}</p>
                <p className="text-center text-[11px]">RECRUITMENT CIRCULAR — {job.publishedDate}</p>
                <Separator />
                <p><strong>Post:</strong> {job.title}</p>
                <p><strong>Vacancies:</strong> {job.vacancies}</p>
                <p><strong>Salary:</strong> {job.salary}</p>
                <p><strong>Age Limit:</strong> {job.ageLimit}</p>
                <p><strong>Fee:</strong> {job.applicationFee}</p>
                <p><strong>Deadline:</strong> {job.deadline}</p>
                <p className="pt-2 text-[11px] text-muted-foreground">
                  [Sample PDF document preview rendered locally for Joba MVP]
                </p>
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" size="sm" className="h-9 text-xs" asChild>
            <a href={job.officialUrl} target="_blank" rel="noreferrer">
              <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
              Official Portal
            </a>
          </Button>
        </div>

        {/* 10 Structured Sections */}
        <DetailSection title="1. Job Description">
          <p className="text-xs leading-relaxed text-muted-foreground">{job.description}</p>
        </DetailSection>

        <DetailSection title="2. Responsibilities">
          <BulletList items={job.responsibilities} />
        </DetailSection>

        <DetailSection title="3. Educational Requirements">
          <BulletList items={job.educationalRequirements} />
        </DetailSection>

        <DetailSection title="4. Experience Requirements">
          <BulletList items={job.experienceRequirements} />
        </DetailSection>

        <DetailSection title="5. Age Requirements">
          <p className="text-xs text-muted-foreground">{job.ageLimit}</p>
        </DetailSection>

        <DetailSection title="6. Salary & Benefits">
          <p className="text-xs font-medium mb-1.5">{job.salary}</p>
          <BulletList items={job.benefits} />
        </DetailSection>

        <DetailSection title="7. Application Fee">
          <p className="text-xs text-muted-foreground">{job.applicationFee}</p>
        </DetailSection>

        <DetailSection title="8. Required Documents">
          <BulletList items={job.requiredDocuments} />
        </DetailSection>

        <DetailSection title="9. Application Instructions">
          <BulletList items={job.applicationInstructions} />
        </DetailSection>

        <DetailSection title="10. Organization Information">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {job.organizationInfo}
          </p>
        </DetailSection>

        {/* Report Incorrect Info */}
        <Dialog open={reportOpen} onOpenChange={setReportOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground">
              <Flag className="h-3.5 w-3.5 mr-1.5" />
              Report Incorrect Information
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Report Issue</DialogTitle>
              <DialogDescription>
                Let us know if the deadline, salary, or circular link is inaccurate.
              </DialogDescription>
            </DialogHeader>
            <Textarea
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              placeholder="Describe the correction..."
            />
            <DialogFooter>
              <Button size="sm" onClick={handleReport}>
                Submit Report
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Related Circulars */}
        {related.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <h2 className="text-sm font-semibold">Related Circulars</h2>
            {related.map((r) => (
              <JobCard key={r.id} job={r} />
            ))}
          </div>
        )}
      </div>

      {/* Sticky Bottom Apply Now CTA */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t bg-background/95 p-3 backdrop-blur-xs safe-bottom">
        <Button
          className="w-full h-10 text-xs font-semibold"
          disabled={isClosed}
          onClick={handleApply}
        >
          {isClosed ? "Closed — Applications Ended" : "Apply Now"}
        </Button>
      </div>
    </AppShell>
  )
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-3.5 space-y-2">
        <h2 className="text-xs font-semibold tracking-tight">{title}</h2>
        {children}
      </CardContent>
    </Card>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 text-xs text-muted-foreground list-disc pl-4">
      {items.map((item, i) => (
        <li key={i} className="leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  )
}
