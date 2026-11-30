import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { CheckCircle2, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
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
import { SKILL_CATEGORIES, STUDY_RESOURCES } from "@/data/study"
import { useJoba } from "@/lib/storage"

export function SkillsDirectoryPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")

  const filtered = SKILL_CATEGORIES.filter((s) =>
    `${s.title} ${s.description}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AppShell hideHeader>
      <PageHeader title="Develop Your Skills" backTo="/" />
      <div className="p-3.5 space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search skills (MS Office, Programming, CV)..."
        />
        <div className="grid grid-cols-1 gap-2.5">
          {filtered.map((skill) => (
            <Card
              key={skill.slug}
              onClick={() => navigate(`/skills/${skill.slug}`)}
              className="cursor-pointer transition-colors hover:bg-muted/40"
            >
              <CardContent className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">{skill.title}</h2>
                  <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                    {skill.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {skill.levels.map((lvl) => (
                      <Badge key={lvl} variant="outline" className="text-[10px]">
                        {lvl}
                      </Badge>
                    ))}
                  </div>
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

export function SkillDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { state, toggleExerciseCompleted, toggleResourceCompleted, trackStudied } = useJoba()
  const [levelFilter, setLevelFilter] = useState<string>("All")

  const skill = SKILL_CATEGORIES.find((s) => s.slug === slug)

  useEffect(() => {
    if (skill) trackStudied(skill.title, `/skills/${skill.slug}`)
  }, [skill?.slug])

  if (!skill) {
    return (
      <AppShell hideHeader>
        <PageHeader title="Skill Not Found" backTo="/skills" />
        <div className="p-4">
          <EmptyState
            title="Skill category not found"
            description="Select a skill from the directory."
            actionLabel="All Skills"
            onAction={() => navigate("/skills")}
          />
        </div>
      </AppShell>
    )
  }

  const skillResources = STUDY_RESOURCES.filter(
    (r) => r.categoryType === "skill" && r.categorySlug === skill.slug
  )

  const completedExercises = skill.exercises.filter((e) =>
    state.completedExercises.includes(e.id)
  ).length

  const filteredPaths =
    levelFilter === "All"
      ? skill.learningPaths
      : skill.learningPaths.filter((p) => p.level === levelFilter)

  return (
    <AppShell hideHeader>
      <PageHeader
        title={skill.title}
        backTo="/skills"
        right={
          <BookmarkButton
            refId={skill.slug}
            type="Skills"
            title={skill.title}
            subtitle={skill.description}
            url={`/skills/${skill.slug}`}
          />
        }
      />

      <div className="p-3.5 space-y-4">
        <Card>
          <CardContent className="p-4 space-y-2">
            <h1 className="text-base font-bold">{skill.title}</h1>
            <p className="text-xs text-muted-foreground">{skill.description}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["All", ...skill.levels].map((lvl) => (
                <Button
                  key={lvl}
                  size="sm"
                  variant={levelFilter === lvl ? "default" : "outline"}
                  className="h-7 text-[11px]"
                  onClick={() => setLevelFilter(lvl)}
                >
                  {lvl}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <ProgressCard
          title="Practical Exercises Completed"
          completed={completedExercises}
          total={skill.exercises.length}
        />

        <Tabs defaultValue="paths">
          <TabsList className="grid w-full grid-cols-3 h-8">
            <TabsTrigger value="paths" className="text-[11px]">
              Learning Path
            </TabsTrigger>
            <TabsTrigger value="exercises" className="text-[11px]">
              Exercises
            </TabsTrigger>
            <TabsTrigger value="resources" className="text-[11px]">
              Resources
            </TabsTrigger>
          </TabsList>

          <TabsContent value="paths" className="space-y-2.5 mt-3">
            {filteredPaths.map((p, idx) => (
              <Card key={idx}>
                <CardContent className="p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <Badge variant="secondary" className="text-[10px] mb-1">
                      {p.level}
                    </Badge>
                    <p className="text-xs font-semibold">{p.title}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground shrink-0">
                    {p.duration}
                  </span>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="exercises" className="space-y-2.5 mt-3">
            {skill.exercises.map((ex) => {
              const done = state.completedExercises.includes(ex.id)
              return (
                <Card key={ex.id}>
                  <CardContent className="p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[10px]">
                        {ex.level}
                      </Badge>
                      {done && <CheckCircle2 className="h-4 w-4 text-foreground" />}
                    </div>
                    <h3 className="text-xs font-semibold">{ex.title}</h3>
                    <p className="text-xs text-muted-foreground">{ex.prompt}</p>
                    <Button
                      size="sm"
                      variant={done ? "default" : "outline"}
                      className="h-7 text-[11px]"
                      onClick={() => toggleExerciseCompleted(ex.id)}
                    >
                      {done ? "Completed" : "Mark Exercise Done"}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="resources" className="space-y-2.5 mt-3">
            {skillResources.length === 0 ? (
              <EmptyState
                title="Follow the learning path"
                description="Complete the structured exercises above to build mastery in this skill."
              />
            ) : (
              skillResources.map((res) => (
                <ResourceCard
                  key={res.id}
                  resource={res}
                  completed={state.completedResources.includes(res.id)}
                  onToggleComplete={() => toggleResourceCompleted(res.id)}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  )
}
