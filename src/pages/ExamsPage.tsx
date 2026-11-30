import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { BookOpen, ChevronRight, ClipboardCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppShell } from "@/components/AppShell"
import {
  BookmarkButton,
  EmptyState,
  NoticeCard,
  PageHeader,
  ResourceCard,
  SearchBar,
} from "@/components/shared/CommonUI"
import { MCQTest } from "@/components/shared/MCQTest"
import { EXAM_CATEGORIES, MCQ_QUESTIONS } from "@/data/exams"
import { NOTICES } from "@/data/notices"
import { STUDY_RESOURCES } from "@/data/study"
import { useJoba } from "@/lib/storage"
import type { StudyResource } from "@/types"

export function ExamsDirectoryPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")

  const filtered = EXAM_CATEGORIES.filter((e) =>
    `${e.title} ${e.description}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AppShell hideHeader>
      <PageHeader title="Prepare for Exams" backTo="/" />
      <div className="p-3.5 space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search exam categories (BCS, Bank, DPE)..."
        />
        <div className="grid grid-cols-1 gap-2.5">
          {filtered.map((exam) => (
            <Card
              key={exam.slug}
              onClick={() => navigate(`/exams/${exam.slug}`)}
              className="cursor-pointer transition-colors hover:bg-muted/40"
            >
              <CardContent className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">{exam.title}</h2>
                  <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                    {exam.description}
                  </p>
                  <Badge variant="secondary" className="mt-2 text-[10px]">
                    {exam.totalResources} Resources
                  </Badge>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

export function ExamDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { state, toggleResourceCompleted, trackStudied } = useJoba()
  const [activeResource, setActiveResource] = useState<StudyResource | null>(null)

  const exam = EXAM_CATEGORIES.find((e) => e.slug === slug)

  useEffect(() => {
    if (exam) trackStudied(exam.title, `/exams/${exam.slug}`)
  }, [exam?.slug])

  if (!exam) {
    return (
      <AppShell hideHeader>
        <PageHeader title="Exam Not Found" backTo="/exams" />
        <div className="p-4">
          <EmptyState
            title="Examination not found"
            description="Select an available examination category."
            actionLabel="All Exams"
            onAction={() => navigate("/exams")}
          />
        </div>
      </AppShell>
    )
  }

  const examQuestions = MCQ_QUESTIONS.filter((q) => q.examSlug === exam.slug)
  const fallbackQuestions =
    examQuestions.length >= 4 ? examQuestions : MCQ_QUESTIONS.slice(0, 6)

  const resources = STUDY_RESOURCES.filter(
    (r) =>
      (r.categoryType === "exam" && r.categorySlug === exam.slug) ||
      r.resourceType === "PYQ"
  ).slice(0, 6)

  const examNotices = NOTICES.filter(
    (n) =>
      n.category === "Exam Notice" ||
      n.category === "Exam Schedule" ||
      n.category === "Admit Card"
  ).slice(0, 4)

  return (
    <AppShell hideHeader>
      <PageHeader
        title={exam.shortTitle}
        backTo="/exams"
        right={
          <BookmarkButton
            refId={exam.slug}
            type="Study Materials"
            title={exam.title}
            subtitle={`${exam.totalResources} Exam Resources`}
            url={`/exams/${exam.slug}`}
          />
        }
      />

      <div className="p-3.5 space-y-4">
        <Card>
          <CardContent className="p-4 space-y-2">
            <h1 className="text-base font-bold">{exam.title}</h1>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {exam.description}
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="resources">
          <TabsList className="grid w-full grid-cols-4 h-8">
            <TabsTrigger value="resources" className="text-[11px] px-1">
              Resources
            </TabsTrigger>
            <TabsTrigger value="practice" className="text-[11px] px-1">
              Mock Test
            </TabsTrigger>
            <TabsTrigger value="pattern" className="text-[11px] px-1">
              Syllabus
            </TabsTrigger>
            <TabsTrigger value="notices" className="text-[11px] px-1">
              Notices
            </TabsTrigger>
          </TabsList>

          {/* Reading Resources vs Practice */}
          <TabsContent value="resources" className="space-y-4 mt-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Reading Resources (PYQ, Notes & Guides)</span>
            </div>

            <div className="space-y-2.5">
              {resources.map((res) => (
                <div key={res.id} onClick={() => setActiveResource(res)} className="cursor-pointer">
                  <ResourceCard
                    resource={res}
                    completed={state.completedResources.includes(res.id)}
                    onToggleComplete={() => toggleResourceCompleted(res.id)}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold">Preparation Guides</h3>
              {exam.preparationGuides.map((g, i) => (
                <Card key={i}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold">{g.title}</p>
                      <Badge variant="outline" className="text-[10px]">
                        {g.readTime}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{g.summary}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Interactive Practice Tests */}
          <TabsContent value="practice" className="space-y-3 mt-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Interactive Practice & Mock Examination</span>
            </div>
            <MCQTest
              title={`${exam.shortTitle} Practice Test`}
              questions={fallbackQuestions}
            />
          </TabsContent>

          {/* Syllabus & Exam Pattern */}
          <TabsContent value="pattern" className="space-y-3 mt-3">
            <Card>
              <CardContent className="p-3.5 space-y-2 text-xs">
                <h3 className="font-semibold">Exam Pattern</h3>
                <div className="space-y-1.5 text-muted-foreground">
                  <p><strong className="text-foreground">Preliminary:</strong> {exam.pattern.preliminary}</p>
                  <p><strong className="text-foreground">Written:</strong> {exam.pattern.written}</p>
                  <p><strong className="text-foreground">Viva:</strong> {exam.pattern.viva}</p>
                  <p><strong className="text-foreground">Duration:</strong> {exam.pattern.duration}</p>
                  <p><strong className="text-foreground">Negative Marking:</strong> {exam.pattern.negativeMarking}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-3.5 space-y-2">
                <h3 className="text-xs font-semibold">Syllabus Breakdown</h3>
                <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                  {exam.syllabus.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-3.5 space-y-2">
                <h3 className="text-xs font-semibold">Important Topics</h3>
                <div className="flex flex-wrap gap-1.5">
                  {exam.importantTopics.map((t, i) => (
                    <Badge key={i} variant="secondary" className="text-[11px] font-normal">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Exam Notifications */}
          <TabsContent value="notices" className="space-y-2.5 mt-3">
            {examNotices.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={!!activeResource} onOpenChange={(o) => !o && setActiveResource(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{activeResource?.title}</DialogTitle>
            <DialogDescription>
              {activeResource?.resourceType} • {activeResource?.readTime}
            </DialogDescription>
          </DialogHeader>
          <div className="text-xs leading-relaxed whitespace-pre-line text-muted-foreground max-h-[55vh] overflow-y-auto">
            {activeResource?.content}
          </div>
          <Button
            size="sm"
            onClick={() => {
              if (activeResource) toggleResourceCompleted(activeResource.id)
              setActiveResource(null)
            }}
          >
            Mark as Completed & Close
          </Button>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
