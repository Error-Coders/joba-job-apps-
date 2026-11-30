import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { ArrowUpDown, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppShell } from "@/components/AppShell"
import {
  EmptyState,
  JobCard,
  PageHeader,
  SearchBar,
} from "@/components/shared/CommonUI"
import { COMPANIES, JOB_CIRCULARS } from "@/data/circulars"
import { useJoba } from "@/lib/storage"

const JOB_TYPES = ["Full-time", "Contract", "Part-time", "Internship"]
const QUALIFICATIONS = ["SSC", "HSC", "Diploma", "Bachelor's", "Master's", "PhD", "Any Qualification"]
const LOCATIONS = ["Dhaka", "Chattogram", "Rajshahi", "Sylhet", "Khulna", "Gazipur", "Barishal", "Rangpur", "Cumilla", "Mymensingh", "Jashore", "Nationwide"]
const STATUSES = ["Open", "Closing Soon", "Closed"]

export function CircularsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { trackSearch } = useJoba()

  const initialIndustry = searchParams.get("industry") || ""
  const initialRole = searchParams.get("role") || ""
  const initialOrg = searchParams.get("org") || ""
  const initialQual = searchParams.get("qualification") || ""
  const initialExp = searchParams.get("experience") || ""
  const initialSort = searchParams.get("sort") || "newest"

  const [sectorTab, setSectorTab] = useState<string>("All")
  const [query, setQuery] = useState<string>(initialIndustry || initialRole || "")
  const [sortBy, setSortBy] = useState<string>(initialSort)
  const [visibleCount, setVisibleCount] = useState<number>(10)
  const [filterOpen, setFilterOpen] = useState(false)

  // Multi-select filters
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([])
  const [selectedOrgs, setSelectedOrgs] = useState<string[]>(initialOrg ? [initialOrg] : [])
  const [selectedQuals, setSelectedQuals] = useState<string[]>(initialQual ? [initialQual] : [])
  const [selectedLocations, setSelectedLocations] = useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])
  const [experienceFilter, setExperienceFilter] = useState<string>(initialExp || "All")
  const [salaryFilter, setSalaryFilter] = useState<string>("All")
  const [deadlineFilter, setDeadlineFilter] = useState<string>("All")
  const [publishedFilter, setPublishedFilter] = useState<string>("All")

  const toggleMulti = (list: string[], setList: (v: string[]) => void, val: string) => {
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val])
  }

  const clearAllFilters = () => {
    setSectorTab("All")
    setQuery("")
    setSelectedJobTypes([])
    setSelectedOrgs([])
    setSelectedQuals([])
    setSelectedLocations([])
    setSelectedStatuses([])
    setExperienceFilter("All")
    setSalaryFilter("All")
    setDeadlineFilter("All")
    setPublishedFilter("All")
    setSearchParams({})
  }

  const activeFilterCount =
    selectedJobTypes.length +
    selectedOrgs.length +
    selectedQuals.length +
    selectedLocations.length +
    selectedStatuses.length +
    (experienceFilter !== "All" ? 1 : 0) +
    (salaryFilter !== "All" ? 1 : 0) +
    (deadlineFilter !== "All" ? 1 : 0) +
    (publishedFilter !== "All" ? 1 : 0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = JOB_CIRCULARS.filter((job) => {
      if (sectorTab !== "All" && job.sector !== sectorTab) return false
      if (q) {
        const hay = `${job.title} ${job.organization} ${job.industry} ${job.roleCategory} ${job.location}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (selectedJobTypes.length > 0 && !selectedJobTypes.includes(job.jobType)) return false
      if (selectedOrgs.length > 0 && !selectedOrgs.includes(job.organization)) return false
      if (selectedQuals.length > 0 && !selectedQuals.includes(job.qualification)) return false
      if (selectedLocations.length > 0 && !selectedLocations.includes(job.location)) return false
      if (selectedStatuses.length > 0 && !selectedStatuses.includes(job.status)) return false
      if (experienceFilter === "Fresher" && job.experienceYears > 0) return false
      if (experienceFilter === "Experienced" && job.experienceYears === 0) return false
      if (salaryFilter === "20k+" && job.salaryMax < 20000) return false
      if (salaryFilter === "50k+" && job.salaryMax < 50000) return false
      if (deadlineFilter === "7days") {
        const diff = (new Date(job.deadline).getTime() - new Date("2026-11-30").getTime()) / 86400000
        if (diff < 0 || diff > 10) return false
      }
      if (publishedFilter === "recent") {
        const diff = (new Date("2026-11-30").getTime() - new Date(job.publishedDate).getTime()) / 86400000
        if (diff > 7) return false
      }
      return true
    })

    const sorted = [...list]
    if (sortBy === "newest") {
      sorted.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    } else if (sortBy === "deadline") {
      sorted.sort((a, b) => a.deadline.localeCompare(b.deadline))
    } else if (sortBy === "relevance" && q) {
      sorted.sort((a, b) => {
        const aHit = a.title.toLowerCase().includes(q) ? 1 : 0
        const bHit = b.title.toLowerCase().includes(q) ? 1 : 0
        return bHit - aHit
      })
    }
    return sorted
  }, [
    sectorTab,
    query,
    selectedJobTypes,
    selectedOrgs,
    selectedQuals,
    selectedLocations,
    selectedStatuses,
    experienceFilter,
    salaryFilter,
    deadlineFilter,
    publishedFilter,
    sortBy,
  ])

  const displayed = filtered.slice(0, visibleCount)

  return (
    <AppShell hideHeader>
      <PageHeader
        title="Circulars"
        backTo="/"
        right={
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge variant="default" className="h-4 px-1 text-[10px]">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-w-[430px] mx-auto p-0 flex flex-col max-h-[85vh]">
              <SheetHeader className="p-4 border-b">
                <div className="flex items-center justify-between pr-6">
                  <SheetTitle>Filter Circulars</SheetTitle>
                  <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={clearAllFilters}>
                    Clear All
                  </Button>
                </div>
                <SheetDescription>
                  Multi-select criteria to narrow job circulars
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="flex-1 p-4 space-y-5 overflow-y-auto">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Job Type</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {JOB_TYPES.map((t) => (
                      <label key={t} className="flex items-center gap-2 text-xs cursor-pointer">
                        <Checkbox
                          checked={selectedJobTypes.includes(t)}
                          onCheckedChange={() => toggleMulti(selectedJobTypes, setSelectedJobTypes, t)}
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Application Status</Label>
                  <div className="flex flex-wrap gap-3">
                    {STATUSES.map((s) => (
                      <label key={s} className="flex items-center gap-2 text-xs cursor-pointer">
                        <Checkbox
                          checked={selectedStatuses.includes(s)}
                          onCheckedChange={() => toggleMulti(selectedStatuses, setSelectedStatuses, s)}
                        />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Qualification</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {QUALIFICATIONS.map((q) => (
                      <label key={q} className="flex items-center gap-2 text-xs cursor-pointer">
                        <Checkbox
                          checked={selectedQuals.includes(q)}
                          onCheckedChange={() => toggleMulti(selectedQuals, setSelectedQuals, q)}
                        />
                        {q}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Location / District</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {LOCATIONS.map((loc) => (
                      <label key={loc} className="flex items-center gap-2 text-xs cursor-pointer">
                        <Checkbox
                          checked={selectedLocations.includes(loc)}
                          onCheckedChange={() => toggleMulti(selectedLocations, setSelectedLocations, loc)}
                        />
                        {loc}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Organization</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {COMPANIES.slice(0, 10).map((c) => (
                      <label key={c.id} className="flex items-center gap-2 text-xs cursor-pointer">
                        <Checkbox
                          checked={selectedOrgs.includes(c.name)}
                          onCheckedChange={() => toggleMulti(selectedOrgs, setSelectedOrgs, c.name)}
                        />
                        <span className="truncate">{c.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pb-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Experience</Label>
                    <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">Any Experience</SelectItem>
                        <SelectItem value="Fresher">Freshers Only</SelectItem>
                        <SelectItem value="Experienced">Experienced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Salary Range</Label>
                    <Select value={salaryFilter} onValueChange={setSalaryFilter}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">Any Salary</SelectItem>
                        <SelectItem value="20k+">BDT 20,000+</SelectItem>
                        <SelectItem value="50k+">BDT 50,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Deadline</Label>
                    <Select value={deadlineFilter} onValueChange={setDeadlineFilter}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">Any Deadline</SelectItem>
                        <SelectItem value="7days">Closing in 10 Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Published Date</Label>
                    <Select value={publishedFilter} onValueChange={setPublishedFilter}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">Any Time</SelectItem>
                        <SelectItem value="recent">Last 7 Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </ScrollArea>

              <SheetFooter className="p-4 border-t">
                <Button className="w-full" onClick={() => setFilterOpen(false)}>
                  Show {filtered.length} Results
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        }
      />

      <div className="p-3.5 space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={() => trackSearch(query)}
          placeholder="Search job title, company, or district..."
        />

        <Tabs value={sectorTab} onValueChange={setSectorTab}>
          <TabsList className="grid w-full grid-cols-4 h-8">
            <TabsTrigger value="All" className="text-[11px]">All</TabsTrigger>
            <TabsTrigger value="Government" className="text-[11px]">Government</TabsTrigger>
            <TabsTrigger value="Private" className="text-[11px]">Private</TabsTrigger>
            <TabsTrigger value="NGO" className="text-[11px]">NGO</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            <strong className="text-foreground">{filtered.length}</strong> circulars found
          </span>
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-7 w-[118px] text-[11px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="deadline">Deadline</SelectItem>
                <SelectItem value="relevance">Relevance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {displayed.length === 0 ? (
          <EmptyState
            title="No matching circulars"
            description="Try adjusting your search keywords or clearing active filters."
            actionLabel="Clear All Filters"
            onAction={clearAllFilters}
          />
        ) : (
          <div className="space-y-2.5">
            {displayed.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        {visibleCount < filtered.length && (
          <Button
            variant="outline"
            className="w-full h-9 text-xs"
            onClick={() => setVisibleCount((c) => c + 10)}
          >
            Load More ({filtered.length - visibleCount} remaining)
          </Button>
        )}
      </div>
    </AppShell>
  )
}
