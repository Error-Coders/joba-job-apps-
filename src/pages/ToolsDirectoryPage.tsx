import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AppShell } from "@/components/AppShell"
import { EmptyState, PageHeader, SearchBar, ToolCard } from "@/components/shared/CommonUI"
import { getToolIcon } from "@/components/shared/ToolIcons"
import { TOOLS } from "@/data/tools"

const TOOL_CATS = [
  "All",
  "Calculators",
  "Image & Photo",
  "Documents & PDF",
  "Career & Tracking",
]

export function ToolsDirectoryPage() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")

  const filtered = TOOLS.filter((t) => {
    if (category !== "All" && t.category !== category) return false
    if (query.trim()) {
      const hay = `${t.name} ${t.shortDescription} ${t.category}`.toLowerCase()
      if (!hay.includes(query.trim().toLowerCase())) return false
    }
    return true
  })

  return (
    <AppShell hideHeader>
      <PageHeader title="Useful Tools" backTo="/" />
      <div className="p-3.5 space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search tools (Age, Photo, CV, PDF)..."
        />

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {TOOL_CATS.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={category === c ? "default" : "outline"}
              className="h-7 shrink-0 text-[11px] px-2.5"
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No tools found"
            description="Try another keyword or reset the category filter."
            actionLabel="Reset"
            onAction={() => {
              setCategory("All")
              setQuery("")
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-2.5">
            {filtered.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                icon={getToolIcon(tool.slug)}
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}
