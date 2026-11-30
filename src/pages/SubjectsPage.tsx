import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ChevronRight } from "lucide-react"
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
  PageHeader,
  ProgressCard,
  ResourceCard,
  SearchBar,
} from "@/components/shared/CommonUI"
import { MCQTest } from "@/components/shared/MCQTest"
import { MCQ_QUESTIONS } from "@/data/exams"
import { STUDY_RESOURCES, SUBJECT_CATEGORIES } from "@/data/study"
import { useJoba } from "@/lib/storage"
import type { StudyResource } from "@/types"

export function SubjectsDirectoryPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")

  const filtered = SUBJECT_CATEGORIES.filter((s) =>
    `${s.title} ${s.description}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AppShell hideHeader>
      <PageHeader title="Study by Subject" backTo="/" />
      <div className="p-3.5 space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search subjects (Bangla, English, Math, ICT)..."
        />
        <div className="grid grid-cols-1 gap-2.5">
          {filtered.map((sub) => (
            <Card
              key={sub.slug}
              onClick={() => navigate(`/subjects/${sub.slug}`)}
              className="cursor-pointer transition-colors hover:bg-muted/40"
            >
              <CardContent className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">{sub.title}</h2>
                  <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                    {sub.description}
                  </p>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    {sub.topics.length} core topics
                  </p>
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

export function SubjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { state, toggleResourceCompleted, trackStudied } = useJoba()
  const [activeResource, setActiveResource] = useState<StudyResource | null>(null)

  const subject = SUBJECT_CATEGORIES.find((s) => s.slug === slug)

  useEffect(() => {
    if (subject) trackStudied(subject.title, `/subjects/${subject.slug}`)
  }, [subject?.slug])

  if (!subject) {
    return (
      <AppShell hideHeader>
        <PageHeader title="Subject Not Found" backTo="/subjects" />
        <div className="p-4">
          <EmptyState
            title="Subject not found"
            description="Choose a subject from the directory."
            actionLabel="All Subjects"
            onAction={() => navigate("/subjects")}
          />
        </div>
      </AppShell>
    )
  }

  const resources = STUDY_RESOURCES.filter(
    (r) => r.categoryType === "subject" && r.categorySlug === subject.slug
  )
  const completedCount = resources.filter((r) =>
    state.completedResources.includes(r.id)
  ).length

  const subjectQuestions = MCQ_QUESTIONS.filter(
    (q) => q.subjectSlug === subject.slug
  )
  const practiceSet =
    subjectQuestions.length > 0 ? subjectQuestions : MCQ_QUESTIONS.slice(0, 4)

  const bookmarkedInSubject = state.savedItems.filter(
    (s) => s.type === "Study Materials" && s.url.includes(subject.slug)
  )

  return (
    <AppShell hideHeader>
      <PageHeader
        title={subject.title}
        backTo="/subjects"
        right={
          <BookmarkButton
            refId={subject.slug}
            type="Study Materials"
            title={subject.title}
            subtitle={subject.description}
            url={`/subjects/${subject.slug}`}
          />
        }
      />

      <div className="p-3.5 space-y-4">
        <Card>
          <CardContent className="p-4 space-y-2">
            <h1 className="text-base font-bold">{subject.title}</h1>
            <p className="text-xs text-muted-foreground">{subject.description}</p>
          </CardContent>
        </Card>

        <ProgressCard
          title="Subject Completion"
          completed={completedCount}
          total={resources.length}
        />

        <Tabs defaultValue="topics">
          <TabsList className="grid w-full grid-cols-4 h-8">
            <TabsTrigger value="topics" className="text-[11px] px-1">
              Topics
            </TabsTrigger>
            <TabsTrigger value="notes" className="text-[11px] px-1">
              Notes/PYQ
            </TabsTrigger>
            <TabsTrigger value="practice" className="text-[11px] px-1">
              MCQ Test
            </TabsTrigger>
            <TabsTrigger value="saved" className="text-[11px] px-1">
              Saved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="topics" className="space-y-2 mt-3">
            {subject.topics.map((topic, idx) => (
              <Card key={idx}>
                <CardContent className="p-3 flex items-center justify-between">
                  <span className="text-xs font-medium">
                    {idx + 1}. {topic}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Core
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="notes" className="space-y-2.5 mt-3">
            {resources.map((res) => (
              <div key={res.id} onClick={() => setActiveResource(res)} className="cursor-pointer">
                <ResourceCard
                  resource={res}
                  completed={state.completedResources.includes(res.id)}
                  onToggleComplete={() => toggleResourceCompleted(res.id)}
                />
              </div>
            ))}
          </TabsContent>

          <TabsContent value="practice" className="mt-3">
            <MCQTest
              title={`${subject.title} MCQ Practice`}
              questions={practiceSet}
            />
          </TabsContent>

          <TabsContent value="saved" className="space-y-2 mt-3">
            {bookmarkedInSubject.length === 0 ? (
              <EmptyState
                title="No bookmarked resources here"
                description="Tap the bookmark icon on any note or subject to save it."
              />
            ) : (
              bookmarkedInSubject.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-3">
                    <p className="text-xs font-semibold">{item.title}</p>
                    <p className="text-[11px] text-muted-foreground">{item.subtitle}</p>
                  </CardContent>
                </Card>
              ))
            )}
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
            Toggle Complete & Close
          </Button>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
