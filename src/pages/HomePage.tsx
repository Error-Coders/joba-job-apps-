import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  ArrowRight,
  ChevronRight,
  LayoutGrid,
  List,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppShell } from "@/components/AppShell"
import { NoticeCard, SectionHeader, ToolCard } from "@/components/shared/CommonUI"
import { getToolIcon } from "@/components/shared/ToolIcons"
import { COMPANIES } from "@/data/circulars"
import { EXAM_CATEGORIES } from "@/data/exams"
import { NOTICES } from "@/data/notices"
import { SKILL_CATEGORIES, SUBJECT_CATEGORIES } from "@/data/study"
import { TOOLS } from "@/data/tools"

type DiscoveryMode = "industry" | "role" | "company" | "qualification"

const DISCOVERY_DATA: Record<
  DiscoveryMode,
  { label: string; filterKey: string; filterVal: string }[]
> = {
  industry: [
    { label: "Government", filterKey: "industry", filterVal: "Government" },
    { label: "Banking", filterKey: "industry", filterVal: "Banking" },
    { label: "NGO / Development", filterKey: "industry", filterVal: "NGO / Development" },
    { label: "Engineering", filterKey: "industry", filterVal: "Engineering" },
    { label: "Education", filterKey: "industry", filterVal: "Education" },
    { label: "IT / Software", filterKey: "industry", filterVal: "IT / Software" },
    { label: "Healthcare", filterKey: "industry", filterVal: "Healthcare" },
    { label: "Private Sector", filterKey: "industry", filterVal: "Private Sector" },
  ],
  role: [
    { label: "Officer", filterKey: "role", filterVal: "Officer" },
    { label: "Assistant", filterKey: "role", filterVal: "Assistant" },
    { label: "Engineer", filterKey: "role", filterVal: "Engineer" },
    { label: "Teacher", filterKey: "role", filterVal: "Teacher" },
    { label: "Executive", filterKey: "role", filterVal: "Executive" },
    { label: "Manager", filterKey: "role", filterVal: "Manager" },
    { label: "Developer", filterKey: "role", filterVal: "Developer" },
    { label: "Intern", filterKey: "role", filterVal: "Intern" },
  ],
  company: COMPANIES.slice(0, 8).map((c) => ({
    label: c.shortName,
    filterKey: "org",
    filterVal: c.name,
  })),
  qualification: [
    { label: "SSC", filterKey: "qualification", filterVal: "SSC" },
    { label: "HSC", filterKey: "qualification", filterVal: "HSC" },
    { label: "Diploma", filterKey: "qualification", filterVal: "Diploma" },
    { label: "Bachelor's", filterKey: "qualification", filterVal: "Bachelor's" },
    { label: "Master's", filterKey: "qualification", filterVal: "Master's" },
    { label: "PhD", filterKey: "qualification", filterVal: "PhD" },
    { label: "Experienced", filterKey: "experience", filterVal: "Experienced" },
    { label: "Any Qualification", filterKey: "qualification", filterVal: "Any Qualification" },
  ],
}

export function HomePage() {
  const navigate = useNavigate()
  const [discoveryMode, setDiscoveryMode] = useState<DiscoveryMode>("industry")
  const [toolsView, setToolsView] = useState<"card" | "compact">("compact")

  const stats = [
    { value: "1,250", label: "Circulars", to: "/circulars" },
    { value: "3,480", label: "Roles", to: "/circulars" },
    { value: "850", label: "Companies", to: "/circulars" },
    { value: "126", label: "Latest", to: "/circulars?sort=newest" },
  ]

  const homeExams = EXAM_CATEGORIES.slice(0, 8)

  return (
    <AppShell>
      <div className="space-y-7 py-4">
        {/* Section 02 — Statistics */}
        <section className="px-3.5">
          <div className="grid grid-cols-4 gap-2">
            {stats.map((s) => (
              <button
                key={s.label}
                onClick={() => navigate(s.to)}
                className="flex flex-col items-center justify-center rounded-2xl border bg-card py-2.5 px-1 text-center transition-colors hover:bg-muted/60 cursor-pointer"
              >
                <span className="text-sm font-bold tracking-tight whitespace-nowrap">
                  {s.value}
                </span>
                <span className="mt-0.5 text-[10px] text-muted-foreground whitespace-nowrap">
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Section 03 — Explore Job Circulars */}
        <section className="px-3.5">
          <SectionHeader
            title="Explore Job Circulars"
            rightSlot={
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => navigate("/circulars")}
                aria-label="Search circulars"
              >
                <Search className="h-4 w-4" />
              </Button>
            }
          />

          <Tabs
            value={discoveryMode}
            onValueChange={(v) => setDiscoveryMode(v as DiscoveryMode)}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-4 h-9 mb-3">
              <TabsTrigger value="industry" className="text-[11px] px-1">
                Industry
              </TabsTrigger>
              <TabsTrigger value="role" className="text-[11px] px-1">
                Role
              </TabsTrigger>
              <TabsTrigger value="company" className="text-[11px] px-1">
                Company
              </TabsTrigger>
              <TabsTrigger value="qualification" className="text-[11px] px-1">
                Education
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-2 gap-2">
            {DISCOVERY_DATA[discoveryMode].map((cat) => (
              <button
                key={cat.label}
                onClick={() =>
                  navigate(
                    `/circulars?${cat.filterKey}=${encodeURIComponent(cat.filterVal)}`
                  )
                }
                className="flex items-center justify-between rounded-full border bg-card px-3.5 py-2.5 text-left text-xs font-medium transition-colors hover:bg-muted/60 cursor-pointer"
              >
                <span className="truncate">{cat.label}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>

          <Button
            className="mt-3.5 w-full h-10 text-xs font-semibold"
            onClick={() => navigate("/circulars")}
          >
            See All Jobs
            <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
          </Button>
        </section>

        {/* Section 04 — Exam Preparation */}
        <section className="px-3.5">
          <SectionHeader title="Prepare for Exams" />
          <div className="grid grid-cols-2 gap-2">
            {homeExams.map((exam) => (
              <Card
                key={exam.slug}
                onClick={() => navigate(`/exams/${exam.slug}`)}
                className="cursor-pointer transition-colors hover:bg-muted/50"
              >
                <CardContent className="p-3.5">
                  <p className="text-xs font-semibold leading-snug line-clamp-1">
                    {exam.shortTitle}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {exam.totalResources} resources
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            variant="secondary"
            className="mt-3.5 w-full h-10 text-xs font-semibold border"
            onClick={() => navigate("/exams")}
          >
            See All Exams
            <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
          </Button>
        </section>

        {/* Section 05 — Tools */}
        <section>
          <div className="px-3.5">
            <SectionHeader
              title="Useful Tools"
              rightSlot={
                <div className="flex items-center rounded-full border p-0.5">
                  <button
                    onClick={() => setToolsView("compact")}
                    className={`rounded-full p-1.5 cursor-pointer transition-colors ${
                      toolsView === "compact"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground"
                    }`}
                    aria-label="Compact view"
                  >
                    <List className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => setToolsView("card")}
                    className={`rounded-full p-1.5 cursor-pointer transition-colors ${
                      toolsView === "card"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground"
                    }`}
                    aria-label="Card view"
                  >
                    <LayoutGrid className="h-3 w-3" />
                  </button>
                </div>
              }
            />
          </div>

          {toolsView === "card" ? (
            <div className="flex gap-2.5 overflow-x-auto px-3.5 no-scrollbar">
              {TOOLS.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  icon={getToolIcon(tool.slug)}
                  className="w-[70%] shrink-0"
                />
              ))}
            </div>
          ) : (
            <div className="flex gap-2 overflow-x-auto px-3.5 no-scrollbar">
              {TOOLS.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  icon={getToolIcon(tool.slug)}
                  compact
                />
              ))}
            </div>
          )}

          <div className="px-3.5">
            <Button
              variant="secondary"
              className="mt-3.5 w-full h-10 text-xs font-semibold border"
              onClick={() => navigate("/tools")}
            >
              See All Tools
              <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
            </Button>
          </div>
        </section>

        {/* Section 06 — Latest Notices */}
        <section>
          <div className="px-3.5">
            <SectionHeader title="Latest Notices" />
          </div>
          <div className="flex gap-2.5 overflow-x-auto px-3.5 no-scrollbar">
            {NOTICES.slice(0, 8).map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                className="w-[75%] shrink-0"
              />
            ))}
          </div>
          <div className="px-3.5">
            <Button
              variant="secondary"
              className="mt-3.5 w-full h-10 text-xs font-semibold border"
              onClick={() => navigate("/notices")}
            >
              See All Notices
              <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
            </Button>
          </div>
        </section>

        {/* Section 07 — Subject-wise Study */}
        <section className="px-3.5">
          <SectionHeader title="Study by Subject" />
          <div className="grid grid-cols-2 gap-2">
            {SUBJECT_CATEGORIES.map((sub) => (
              <button
                key={sub.slug}
                onClick={() => navigate(`/subjects/${sub.slug}`)}
                className="flex items-center justify-between rounded-full border bg-card px-3.5 py-2.5 text-left text-xs font-medium transition-colors hover:bg-muted/60 cursor-pointer"
              >
                <span className="truncate">{sub.title}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
          <Button
            variant="secondary"
            className="mt-3.5 w-full h-10 text-xs font-semibold border"
            onClick={() => navigate("/subjects")}
          >
            See All Subjects
            <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
          </Button>
        </section>

        {/* Section 08 — Skills */}
        <section className="px-3.5 pb-2">
          <SectionHeader title="Develop Your Skills" />
          <div className="grid grid-cols-2 gap-2">
            {SKILL_CATEGORIES.map((skill) => (
              <button
                key={skill.slug}
                onClick={() => navigate(`/skills/${skill.slug}`)}
                className="flex items-center justify-between rounded-full border bg-card px-3.5 py-2.5 text-left text-xs font-medium transition-colors hover:bg-muted/60 cursor-pointer"
              >
                <span className="truncate">{skill.title}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
          <Button
            variant="secondary"
            className="mt-3.5 w-full h-10 text-xs font-semibold border"
            onClick={() => navigate("/skills")}
          >
            See All Skills
            <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
          </Button>
        </section>
      </div>
    </AppShell>
  )
}
