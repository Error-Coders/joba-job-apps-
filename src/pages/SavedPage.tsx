import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Folder, Plus, StickyNote, Trash2 } from "lucide-react"
import { toast } from "sonner"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { AppShell } from "@/components/AppShell"
import { EmptyState, SearchBar } from "@/components/shared/CommonUI"
import { useJoba } from "@/lib/storage"
import type { SavedContentType, SavedItem } from "@/types"

const CATEGORIES: ("All" | SavedContentType)[] = [
  "All",
  "Jobs",
  "Notices",
  "Study Materials",
  "Questions",
  "Skills",
  "Tools",
  "Notes",
]

export function SavedPage() {
  const navigate = useNavigate()
  const { state, addPersonalNote, updateSavedItem, removeSavedItem } = useJoba()
  const [category, setCategory] = useState<"All" | SavedContentType>("All")
  const [query, setQuery] = useState("")
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest")
  const [collectionFilter, setCollectionFilter] = useState("All")

  const [newNoteOpen, setNewNoteOpen] = useState(false)
  const [noteTitle, setNoteTitle] = useState("")
  const [noteBody, setNoteBody] = useState("")
  const [noteCollection, setNoteCollection] = useState("Notes")

  const [editingItem, setEditingItem] = useState<SavedItem | null>(null)
  const [editNote, setEditNote] = useState("")
  const [editCollection, setEditCollection] = useState("")

  const collections = useMemo(() => {
    const set = new Set(state.savedItems.map((s) => s.collection || "General"))
    return ["All", ...Array.from(set)]
  }, [state.savedItems])

  const filtered = useMemo(() => {
    const list = state.savedItems.filter((item) => {
      if (category !== "All" && item.type !== category) return false
      if (collectionFilter !== "All" && item.collection !== collectionFilter) return false
      if (query.trim()) {
        const hay = `${item.title} ${item.subtitle} ${item.note} ${item.collection}`.toLowerCase()
        if (!hay.includes(query.trim().toLowerCase())) return false
      }
      return true
    })
    return [...list].sort((a, b) =>
      sortOrder === "newest"
        ? b.savedAt.localeCompare(a.savedAt)
        : a.savedAt.localeCompare(b.savedAt)
    )
  }, [state.savedItems, category, collectionFilter, query, sortOrder])

  const handleCreateNote = () => {
    if (!noteTitle.trim() || !noteBody.trim()) return
    addPersonalNote(noteTitle.trim(), noteBody.trim(), noteCollection.trim() || "Notes")
    setNoteTitle("")
    setNoteBody("")
    setNewNoteOpen(false)
    toast("Personal note saved")
  }

  return (
    <AppShell>
      <div className="p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold tracking-tight">Saved Library</h1>
            <p className="text-[11px] text-muted-foreground">
              {state.savedItems.length} saved items & notes
            </p>
          </div>

          <Dialog open={newNoteOpen} onOpenChange={setNewNoteOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="h-8 text-xs">
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add Note
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Personal Note</DialogTitle>
              </DialogHeader>
              <div className="space-y-2.5">
                <Input
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Note title"
                />
                <Input
                  value={noteCollection}
                  onChange={(e) => setNoteCollection(e.target.value)}
                  placeholder="Collection (e.g. BCS, Priority)"
                />
                <Textarea
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  placeholder="Write your study or job note..."
                />
              </div>
              <DialogFooter>
                <Button size="sm" onClick={handleCreateNote}>
                  Save Note
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search saved jobs, notes, resources..."
        />

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((c) => (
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

        <div className="grid grid-cols-2 gap-2">
          <Select value={collectionFilter} onValueChange={setCollectionFilter}>
            <SelectTrigger className="h-8 text-[11px]">
              <SelectValue placeholder="Collection" />
            </SelectTrigger>
            <SelectContent>
              {collections.map((col) => (
                <SelectItem key={col} value={col}>
                  Collection: {col}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sortOrder}
            onValueChange={(v) => setSortOrder(v as "newest" | "oldest")}
          >
            <SelectTrigger className="h-8 text-[11px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Sort: Newest</SelectItem>
              <SelectItem value="oldest">Sort: Oldest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="Your Saved Library is empty"
            description="Bookmark circulars, notices, or study notes across Joba to access them here."
          />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="min-w-0 flex-1 cursor-pointer"
                      onClick={() => item.url !== "/saved" && navigate(item.url)}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Badge variant="secondary" className="text-[10px]">
                          {item.type}
                        </Badge>
                        <Badge variant="outline" className="text-[10px]">
                          <Folder className="h-2.5 w-2.5 mr-1" />
                          {item.collection}
                        </Badge>
                      </div>
                      <h3 className="text-xs font-semibold leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => {
                          setEditingItem(item)
                          setEditNote(item.note)
                          setEditCollection(item.collection)
                        }}
                        aria-label="Edit note or collection"
                      >
                        <StickyNote className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => {
                          removeSavedItem(item.id)
                          toast("Removed from Saved Library")
                        }}
                        aria-label="Remove bookmark"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  {item.note && (
                    <p className="rounded-md bg-muted/50 px-2.5 py-1.5 text-[11px] text-muted-foreground">
                      {item.note}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!editingItem} onOpenChange={(o) => !o && setEditingItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Collection & Note</DialogTitle>
          </DialogHeader>
          <div className="space-y-2.5">
            <Input
              value={editCollection}
              onChange={(e) => setEditCollection(e.target.value)}
              placeholder="Collection name"
            />
            <Textarea
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              placeholder="Add a personal note..."
            />
          </div>
          <DialogFooter>
            <Button
              size="sm"
              onClick={() => {
                if (editingItem) {
                  updateSavedItem(editingItem.id, {
                    note: editNote,
                    collection: editCollection.trim() || "General",
                  })
                  toast("Saved item updated")
                }
                setEditingItem(null)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
