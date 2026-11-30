import { useEffect, useRef, useState } from "react"
import {
  Bot,
  Copy,
  History,
  MoreVertical,
  Paperclip,
  Pencil,
  Plus,
  Send,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { AppShell } from "@/components/AppShell"
import { useJoba } from "@/lib/storage"
import { cn } from "@/lib/utils"
import type { ChatMessage } from "@/types"

const QUICK_PILLS = [
  "Check this info",
  "Find source",
  "What's the accuracy?",
  "Verify this circular",
  "Summarize key details",
  "Help me prepare for BCS",
]

function buildSimulatedReply(prompt: string, qual: string): { text: string; followUps: string[] } {
  const p = prompt.toLowerCase()
  if (p.includes("check") || p.includes("verify")) {
    return {
      text: "To verify a Bangladesh job circular or notice (simulated check):\n\n1. Cross-check the official domain (`.gov.bd`, `.teletalk.com.bd`, or official bank/company career portal).\n2. Confirm the Reference/Memo number and application fee method.\n3. Never pay fees to personal bKash/Nagad numbers.",
      followUps: ["Find source", "What's the accuracy?"],
    }
  }
  if (p.includes("source")) {
    return {
      text: "Primary official sources for Bangladesh circulars (simulated reference):\n\n• **BPSC**: `bpsc.gov.bd` / `bpsc.teletalk.com.bd`\n• **Bangladesh Bank**: `erecruitment.bb.org.bd`\n• **Primary Education**: `dpe.teletalk.com.bd`\n• **NTRCA**: `ntrca.teletalk.com.bd`",
      followUps: ["Check this info", "What's the accuracy?"],
    }
  }
  if (p.includes("accuracy")) {
    return {
      text: "Accuracy & MVP Note:\n\n• Circulars, notices, and exam data in **Joba** are curated sample records for this frontend MVP.\n• Always verify final dates and fee instructions on the official portal linked inside each circular.",
      followUps: ["Find source", "Verify this circular"],
    }
  }
  if (p.includes("bcs")) {
    return {
      text: "Focused **47th BCS Preliminary** plan (simulated guidance):\n\n1. **High-Weight Subjects**: Bangla (35), English (35), Bangladesh Affairs (30) = 100/200 marks.\n2. **Daily Routine**: 2 hrs Math/Mental Ability + 2 hrs Bangla/English + 1 hr GK.\n3. **Practice**: Open *Prepare for Exams → BCS* to take the interactive MCQ mock test.",
      followUps: ["Check this info", "Summarize key details"],
    }
  }
  return {
    text: `Based on your profile (**${qual}**), here is simulated guidance for "${prompt}":\n\n• Review matching active circulars in **Circulars**.\n• Use **Useful Tools** for Age Calculator, Photo/Signature Resizer, and CV Builder.`,
    followUps: ["Check this info", "Find source"],
  }
}

export function UstadAIPage() {
  const { state, setConversations } = useJoba()
  const [activeId, setActiveId] = useState<string>(state.conversations[0]?.id || "")
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [renameOpen, setRenameOpen] = useState(false)
  const [renameVal, setRenameVal] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)

  const activeConv =
    state.conversations.find((c) => c.id === activeId) || state.conversations[0]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [activeConv?.messages.length, typing])

  const createNewChat = () => {
    const newConv = {
      id: `conv-${Date.now()}`,
      title: "New Chat",
      updatedAt: new Date().toISOString(),
      messages: [],
    }
    setConversations((prev) => [newConv, ...prev])
    setActiveId(newConv.id)
    setHistoryOpen(false)
  }

  const sendMessage = (textToSend?: string) => {
    const text = (textToSend ?? input).trim()
    if (!text || typing) return
    setInput("")

    const userMsg: ChatMessage = {
      id: `m-u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    }

    const targetId = activeConv?.id
    if (!targetId) return

    setConversations((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              title: c.title === "New Chat" ? text.slice(0, 28) : c.title,
              updatedAt: new Date().toISOString(),
              messages: [...c.messages, userMsg],
            }
          : c
      )
    )

    setTyping(true)
    setTimeout(() => {
      const reply = buildSimulatedReply(text, state.profile.qualification)
      const aiMsg: ChatMessage = {
        id: `m-a-${Date.now()}`,
        role: "assistant",
        content: reply.text,
        timestamp: new Date().toISOString(),
        followUps: reply.followUps,
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? { ...c, updatedAt: new Date().toISOString(), messages: [...c.messages, aiMsg] }
            : c
        )
      )
      setTyping(false)
    }, 500)
  }

  const deleteConv = (id: string) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id)
      if (next.length === 0) {
        const fresh = {
          id: `conv-${Date.now()}`,
          title: "New Chat",
          updatedAt: new Date().toISOString(),
          messages: [],
        }
        setActiveId(fresh.id)
        return [fresh]
      }
      if (activeId === id) setActiveId(next[0].id)
      return next
    })
    toast("Conversation deleted")
  }

  const clearChat = () => {
    if (!activeConv) return
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, messages: [] } : c))
    )
    toast("Chat cleared")
  }

  const hasMessages = (activeConv?.messages.length || 0) > 0

  return (
    <AppShell>
      {/* Top sub-bar for chat history / actions */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b bg-background">
        <div className="flex items-center gap-2 min-w-0">
          <Sheet open={historyOpen} onOpenChange={setHistoryOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Chat history">
                <History className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-4 flex flex-col">
              <SheetHeader className="pb-3 border-b">
                <SheetTitle className="text-sm">Conversations</SheetTitle>
              </SheetHeader>
              <Button size="sm" className="mt-3 w-full h-8 text-xs" onClick={createNewChat}>
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                New Chat
              </Button>
              <div className="mt-3 flex-1 overflow-y-auto space-y-1.5">
                {state.conversations.map((c) => (
                  <div
                    key={c.id}
                    className={cn(
                      "flex items-center justify-between rounded-full px-3 py-2 text-xs cursor-pointer",
                      c.id === activeConv?.id ? "bg-foreground text-background" : "hover:bg-muted"
                    )}
                    onClick={() => {
                      setActiveId(c.id)
                      setHistoryOpen(false)
                    }}
                  >
                    <span className="truncate font-medium">{c.title}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteConv(c.id)
                      }}
                      className="opacity-70 hover:opacity-100 p-1 cursor-pointer"
                      aria-label="Delete conversation"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
          <span className="text-xs font-medium truncate">
            {activeConv?.title || "New Chat"}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Badge variant="outline" className="text-[10px]">
            Demo
          </Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={createNewChat} aria-label="New chat">
            <Plus className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Chat options">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  setRenameVal(activeConv?.title || "")
                  setRenameOpen(true)
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                Rename Chat
              </DropdownMenuItem>
              <DropdownMenuItem onClick={clearChat}>
                <Trash2 className="h-3.5 w-3.5" />
                Clear Chat
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main chat area */}
      <div className="flex flex-col min-h-[calc(100vh-11.5rem)] justify-between">
        <div className="flex-1 p-4 space-y-3">
          {!hasMessages ? (
            <div className="flex flex-col items-center justify-center text-center pt-10 pb-4 space-y-5">
              <h1 className="text-xl font-extrabold tracking-tight uppercase">
                OSTAD AI
              </h1>

              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-foreground bg-foreground text-background">
                <Bot className="h-7 w-7" />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 max-w-[340px]">
                {QUICK_PILLS.map((pill) => (
                  <button
                    key={pill}
                    onClick={() => sendMessage(pill)}
                    className="rounded-full border bg-card px-3.5 py-2 text-xs font-medium transition-colors hover:bg-foreground hover:text-background cursor-pointer"
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            activeConv?.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col gap-1.5",
                  msg.role === "user" ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line",
                    msg.role === "user"
                      ? "bg-foreground text-background"
                      : "border bg-card text-foreground"
                  )}
                >
                  {msg.content}
                </div>

                {msg.role === "assistant" && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={async () => {
                        await navigator.clipboard.writeText(msg.content)
                        toast("Response copied")
                      }}
                      className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      Copy
                    </button>
                    {msg.followUps?.map((f) => (
                      <button
                        key={f}
                        onClick={() => sendMessage(f)}
                        className="rounded-full border px-2.5 py-0.5 text-[10px] text-muted-foreground hover:text-foreground hover:bg-muted/50 cursor-pointer"
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}

          {typing && (
            <div className="flex items-start">
              <div className="rounded-2xl border bg-card px-3.5 py-2 text-xs text-muted-foreground">
                OSTAD AI is thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Chat input field sitting cleanly above BottomNavigation */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage()
          }}
          className="sticky bottom-15 z-30 border-t bg-background/95 backdrop-blur-xs p-2.5 flex items-center gap-1.5"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0"
            onClick={() => toast("Attachment upload is a demo in this MVP")}
            aria-label="Attach file (demo)"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask OSTAD AI anything..."
            className="h-9 text-xs"
          />
          <Button type="submit" size="icon" className="h-9 w-9 shrink-0" aria-label="Send message">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>

      <Dialog open={renameOpen} onOpenChange={setRenameOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Conversation</DialogTitle>
          </DialogHeader>
          <Input value={renameVal} onChange={(e) => setRenameVal(e.target.value)} />
          <DialogFooter>
            <Button
              size="sm"
              onClick={() => {
                if (activeConv && renameVal.trim()) {
                  setConversations((prev) =>
                    prev.map((c) =>
                      c.id === activeConv.id ? { ...c, title: renameVal.trim() } : c
                    )
                  )
                }
                setRenameOpen(false)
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
