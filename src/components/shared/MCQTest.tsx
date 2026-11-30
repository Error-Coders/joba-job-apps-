import { useState } from "react"
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useJoba } from "@/lib/storage"
import { cn } from "@/lib/utils"
import type { MCQQuestion } from "@/types"

export function MCQTest({
  title,
  questions,
}: {
  title: string
  questions: MCQQuestion[]
}) {
  const { addTestResult } = useJoba()
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false)

  if (questions.length === 0) {
    return (
      <Card>
        <CardContent className="p-4 text-xs text-muted-foreground">
          No sample questions available for this category yet.
        </CardContent>
      </Card>
    )
  }

  const current = questions[currentIdx]
  const answeredCount = Object.keys(answers).length

  const selectOption = (optIdx: number) => {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }))
  }

  const handleSubmit = () => {
    const score = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    )
    setSubmitted(true)
    addTestResult({
      title,
      score,
      total: questions.length,
      date: new Date().toISOString().slice(0, 10),
    })
  }

  const handleRestart = () => {
    setAnswers({})
    setCurrentIdx(0)
    setSubmitted(false)
    setReviewWrongOnly(false)
  }

  if (submitted) {
    const score = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    )
    const pct = Math.round((score / questions.length) * 100)
    const displayList = reviewWrongOnly
      ? questions.filter((q) => answers[q.id] !== q.correctIndex)
      : questions

    return (
      <div className="space-y-3">
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Test Completed</p>
                <h3 className="text-lg font-bold">
                  {score} / {questions.length} ({pct}%)
                </h3>
              </div>
              <Button size="sm" variant="outline" onClick={handleRestart}>
                <RotateCcw className="h-3.5 w-3.5 mr-1" />
                Restart
              </Button>
            </div>
            <Progress value={pct} />
            <div className="flex items-center gap-2 pt-1">
              <Button
                size="sm"
                variant={!reviewWrongOnly ? "default" : "outline"}
                className="h-7 text-xs"
                onClick={() => setReviewWrongOnly(false)}
              >
                All ({questions.length})
              </Button>
              <Button
                size="sm"
                variant={reviewWrongOnly ? "default" : "outline"}
                className="h-7 text-xs"
                onClick={() => setReviewWrongOnly(true)}
              >
                Incorrect ({questions.length - score})
              </Button>
            </div>
          </CardContent>
        </Card>

        {displayList.length === 0 ? (
          <Card>
            <CardContent className="p-4 text-xs text-center text-muted-foreground">
              Great job! You answered every question correctly.
            </CardContent>
          </Card>
        ) : (
          displayList.map((q, idx) => {
            const chosen = answers[q.id]
            const isCorrect = chosen === q.correctIndex
            return (
              <Card key={q.id}>
                <CardContent className="p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold">
                      Q{idx + 1}. {q.question}
                    </span>
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-foreground" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                  </div>
                  <div className="space-y-1 text-xs">
                    <p>
                      <span className="text-muted-foreground">Your answer: </span>
                      <span className="font-medium">
                        {chosen !== undefined ? q.options[chosen] : "Not answered"}
                      </span>
                    </p>
                    <p>
                      <span className="text-muted-foreground">Correct answer: </span>
                      <span className="font-semibold">{q.options[q.correctIndex]}</span>
                    </p>
                  </div>
                  <p className="rounded-md bg-muted/60 p-2 text-[11px] text-muted-foreground">
                    {q.explanation}
                  </p>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Question {currentIdx + 1} of {questions.length}
        </span>
        <span>{answeredCount} answered</span>
      </div>

      {/* Question navigation pills */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q, i) => {
          const isCurrent = i === currentIdx
          const isAnswered = answers[q.id] !== undefined
          return (
            <button
              key={q.id}
              onClick={() => setCurrentIdx(i)}
              className={cn(
                "h-7 w-7 rounded-md border text-[11px] font-medium transition-colors cursor-pointer",
                isCurrent
                  ? "bg-foreground text-background border-foreground"
                  : isAnswered
                  ? "bg-secondary text-foreground border-border"
                  : "bg-background text-muted-foreground"
              )}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            {current.year && (
              <Badge variant="outline" className="text-[10px]">
                {current.year}
              </Badge>
            )}
          </div>
          <p className="text-sm font-semibold leading-snug">{current.question}</p>

          <div className="space-y-2">
            {current.options.map((opt, idx) => {
              const selected = answers[current.id] === idx
              return (
                <button
                  key={idx}
                  onClick={() => selectOption(idx)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-md border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer",
                    selected
                      ? "border-foreground bg-foreground text-background font-medium"
                      : "hover:bg-muted/50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border text-[10px] font-bold",
                      selected ? "border-background/40" : "border-border"
                    )}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
        >
          Previous
        </Button>

        {currentIdx < questions.length - 1 ? (
          <Button
            size="sm"
            onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
          >
            Next
          </Button>
        ) : (
          <Button size="sm" onClick={handleSubmit}>
            Submit Test
          </Button>
        )}
      </div>
    </div>
  )
}
