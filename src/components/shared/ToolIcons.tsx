import React from "react"
import {
  Briefcase,
  Calculator,
  CalendarDays,
  FileCheck,
  FileText,
  Files,
  ImageDown,
  Maximize2,
  PenTool,
  ScanLine,
  ScanText,
  Wallet,
} from "lucide-react"

export function getToolIcon(slug: string, className = "h-4.5 w-4.5") {
  switch (slug) {
    case "age-calculator":
      return <Calculator className={className} />
    case "photo-resizer":
      return <Maximize2 className={className} />
    case "signature-resizer":
      return <PenTool className={className} />
    case "image-compressor":
      return <ImageDown className={className} />
    case "pdf-tools":
      return <Files className={className} />
    case "ocr-scanner":
      return <ScanText className={className} />
    case "document-scanner":
      return <ScanLine className={className} />
    case "cv-builder":
      return <FileText className={className} />
    case "cover-letter-generator":
      return <FileCheck className={className} />
    case "application-tracker":
      return <Briefcase className={className} />
    case "salary-calculator":
      return <Wallet className={className} />
    case "date-calculator":
      return <CalendarDays className={className} />
    default:
      return <Calculator className={className} />
  }
}
