import { useNavigate, useParams } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { AppShell } from "@/components/AppShell"
import { BookmarkButton, EmptyState, PageHeader } from "@/components/shared/CommonUI"
import {
  AgeCalculatorTool,
  ApplicationTrackerTool,
  CoverLetterTool,
  CVBuilderTool,
  DateCalculatorTool,
  SalaryCalculatorTool,
} from "@/components/tools/CareerAndCalcTools"
import {
  DocumentScannerDemoTool,
  ImageCompressorTool,
  ImageResizerTool,
  OCRScannerDemoTool,
  PDFToolsComponent,
} from "@/components/tools/ImageAndPdfTools"
import { TOOLS } from "@/data/tools"

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const tool = TOOLS.find((t) => t.slug === slug)

  if (!tool) {
    return (
      <AppShell hideHeader>
        <PageHeader title="Tool Not Found" backTo="/tools" />
        <div className="p-4">
          <EmptyState
            title="Tool not found"
            description="Browse all available career and preparation tools."
            actionLabel="All Tools"
            onAction={() => navigate("/tools")}
          />
        </div>
      </AppShell>
    )
  }

  const renderTool = () => {
    switch (tool.slug) {
      case "age-calculator":
        return <AgeCalculatorTool />
      case "date-calculator":
        return <DateCalculatorTool />
      case "salary-calculator":
        return <SalaryCalculatorTool />
      case "application-tracker":
        return <ApplicationTrackerTool />
      case "cv-builder":
        return <CVBuilderTool />
      case "cover-letter-generator":
        return <CoverLetterTool />
      case "photo-resizer":
        return <ImageResizerTool defaultWidth={300} defaultHeight={300} label="Photo" />
      case "signature-resizer":
        return <ImageResizerTool defaultWidth={300} defaultHeight={80} label="Signature" />
      case "image-compressor":
        return <ImageCompressorTool />
      case "pdf-tools":
        return <PDFToolsComponent />
      case "ocr-scanner":
        return <OCRScannerDemoTool />
      case "document-scanner":
        return <DocumentScannerDemoTool />
      default:
        return <AgeCalculatorTool />
    }
  }

  return (
    <AppShell hideHeader>
      <PageHeader
        title={tool.name}
        backTo="/tools"
        right={
          <BookmarkButton
            refId={tool.slug}
            type="Tools"
            title={tool.name}
            subtitle={tool.shortDescription}
            url={`/tools/${tool.slug}`}
          />
        }
      />
      <div className="p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{tool.shortDescription}</p>
          {tool.isDemo && (
            <Badge variant="outline" className="shrink-0 text-[10px]">
              Demo
            </Badge>
          )}
        </div>
        {renderTool()}
      </div>
    </AppShell>
  )
}
