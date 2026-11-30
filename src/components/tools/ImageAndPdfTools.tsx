import React, { useState } from "react"
import { PDFDocument } from "pdf-lib"
import { Copy, Download, Upload } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

export function ImageResizerTool({
  defaultWidth = 300,
  defaultHeight = 300,
  label = "Photo",
}: {
  defaultWidth?: number
  defaultHeight?: number
  label?: string
}) {
  const [src, setSrc] = useState<string>("")
  const [origDims, setOrigDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 })
  const [width, setWidth] = useState(defaultWidth)
  const [height, setHeight] = useState(defaultHeight)
  const [lockRatio, setLockRatio] = useState(false)
  const [outputUrl, setOutputUrl] = useState<string>("")

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      setOrigDims({ w: img.width, h: img.height })
      setSrc(url)
      setOutputUrl("")
    }
    img.src = url
  }

  const handleWidthChange = (val: number) => {
    setWidth(val)
    if (lockRatio && origDims.w > 0) {
      setHeight(Math.max(1, Math.round((val * origDims.h) / origDims.w)))
    }
  }

  const handleHeightChange = (val: number) => {
    setHeight(val)
    if (lockRatio && origDims.h > 0) {
      setWidth(Math.max(1, Math.round((val * origDims.w) / origDims.h)))
    }
  }

  const processResize = () => {
    if (!src) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.drawImage(img, 0, 0, width, height)
      const dataUrl = canvas.toDataURL("image/jpeg", 0.92)
      setOutputUrl(dataUrl)
      toast(`${label} resized to ${width}×${height} px`)
    }
    img.src = src
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1.5">
          <Label>Upload {label} (JPG / PNG)</Label>
          <Input type="file" accept="image/*" onChange={onFile} />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label>Width (px)</Label>
            <Input
              type="number"
              value={width}
              onChange={(e) => handleWidthChange(Number(e.target.value) || 1)}
            />
          </div>
          <div className="space-y-1">
            <Label>Height (px)</Label>
            <Input
              type="number"
              value={height}
              onChange={(e) => handleHeightChange(Number(e.target.value) || 1)}
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs cursor-pointer">
          <Checkbox
            checked={lockRatio}
            onCheckedChange={(v) => setLockRatio(Boolean(v))}
          />
          Lock aspect ratio
        </label>

        <Button className="w-full h-9 text-xs" disabled={!src} onClick={processResize}>
          Resize {label}
        </Button>

        {(outputUrl || src) && (
          <div className="space-y-2 pt-2 border-t">
            <p className="text-[11px] text-muted-foreground">
              {outputUrl
                ? `Resized Preview (${width}×${height} px)`
                : `Original (${origDims.w}×${origDims.h} px)`}
            </p>
            <img
              src={outputUrl || src}
              alt="Preview"
              className="max-h-48 mx-auto rounded-md border object-contain"
            />
            {outputUrl && (
              <Button variant="outline" className="w-full h-9 text-xs" asChild>
                <a href={outputUrl} download={`${label.toLowerCase()}-${width}x${height}.jpg`}>
                  <Download className="h-3.5 w-3.5 mr-1.5" />
                  Download Resized {label}
                </a>
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function ImageCompressorTool() {
  const [src, setSrc] = useState("")
  const [origSize, setOrigSize] = useState(0)
  const [quality, setQuality] = useState(70)
  const [compressedUrl, setCompressedUrl] = useState("")
  const [compressedSize, setCompressedSize] = useState(0)

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setOrigSize(file.size)
    setSrc(URL.createObjectURL(file))
    setCompressedUrl("")
  }

  const compress = () => {
    if (!src) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.drawImage(img, 0, 0)
      canvas.toBlob(
        (blob) => {
          if (!blob) return
          setCompressedSize(blob.size)
          setCompressedUrl(URL.createObjectURL(blob))
          toast(`Compressed to ${formatBytes(blob.size)}`)
        },
        "image/jpeg",
        quality / 100
      )
    }
    img.src = src
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1.5">
          <Label>Upload Image</Label>
          <Input type="file" accept="image/*" onChange={onFile} />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <Label>Quality</Label>
            <span className="font-medium">{quality}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={95}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-foreground"
          />
        </div>
        <Button className="w-full h-9 text-xs" disabled={!src} onClick={compress}>
          Compress Image
        </Button>
        {origSize > 0 && (
          <div className="text-xs space-y-1 border-t pt-2">
            <p className="text-muted-foreground">Original: {formatBytes(origSize)}</p>
            {compressedSize > 0 && (
              <p className="font-semibold">
                Compressed: {formatBytes(compressedSize)}
              </p>
            )}
          </div>
        )}
        {compressedUrl && (
          <Button variant="outline" className="w-full h-9 text-xs" asChild>
            <a href={compressedUrl} download="compressed-image.jpg">
              <Download className="h-3.5 w-3.5 mr-1.5" />
              Download Compressed Image
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export function PDFToolsComponent() {
  const [mergeFiles, setMergeFiles] = useState<File[]>([])
  const [splitFile, setSplitFile] = useState<File | null>(null)
  const [pageRange, setPageRange] = useState("1")
  const [busy, setBusy] = useState(false)

  const handleMerge = async () => {
    if (mergeFiles.length < 2) {
      toast("Select at least 2 PDF files to merge")
      return
    }
    setBusy(true)
    try {
      const merged = await PDFDocument.create()
      for (const file of mergeFiles) {
        const bytes = await file.arrayBuffer()
        const doc = await PDFDocument.load(bytes)
        const pages = await merged.copyPages(doc, doc.getPageIndices())
        pages.forEach((p) => merged.addPage(p))
      }
      const out = await merged.save()
      const blob = new Blob([out.buffer as ArrayBuffer], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "joba-merged.pdf"
      a.click()
      URL.revokeObjectURL(url)
      toast("Merged PDF downloaded")
    } catch {
      toast("Could not merge selected PDFs")
    } finally {
      setBusy(false)
    }
  }

  const handleSplit = async () => {
    if (!splitFile) return
    setBusy(true)
    try {
      const bytes = await splitFile.arrayBuffer()
      const srcDoc = await PDFDocument.load(bytes)
      const total = srcDoc.getPageCount()
      const outDoc = await PDFDocument.create()
      const indices = pageRange
        .split(",")
        .map((s) => Number(s.trim()) - 1)
        .filter((idx) => !isNaN(idx) && idx >= 0 && idx < total)

      if (indices.length === 0) {
        toast(`Enter valid page numbers (1 to ${total})`)
        setBusy(false)
        return
      }
      const pages = await outDoc.copyPages(srcDoc, indices)
      pages.forEach((p) => outDoc.addPage(p))
      const out = await outDoc.save()
      const blob = new Blob([out.buffer as ArrayBuffer], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "joba-extracted-pages.pdf"
      a.click()
      URL.revokeObjectURL(url)
      toast("Extracted PDF downloaded")
    } catch {
      toast("Could not split PDF")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Tabs defaultValue="merge">
      <TabsList className="grid w-full grid-cols-2 h-8">
        <TabsTrigger value="merge" className="text-xs">Merge PDFs</TabsTrigger>
        <TabsTrigger value="split" className="text-xs">Split / Extract</TabsTrigger>
      </TabsList>

      <TabsContent value="merge" className="mt-3">
        <Card>
          <CardContent className="p-4 space-y-3">
            <Label>Select 2 or more PDF files</Label>
            <Input
              type="file"
              accept="application/pdf"
              multiple
              onChange={(e) => setMergeFiles(Array.from(e.target.files || []))}
            />
            {mergeFiles.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {mergeFiles.length} file(s) selected
              </p>
            )}
            <Button
              className="w-full h-9 text-xs"
              disabled={busy || mergeFiles.length < 2}
              onClick={handleMerge}
            >
              Merge & Download PDF
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="split" className="mt-3">
        <Card>
          <CardContent className="p-4 space-y-3">
            <Label>Select a PDF file</Label>
            <Input
              type="file"
              accept="application/pdf"
              onChange={(e) => setSplitFile(e.target.files?.[0] || null)}
            />
            <div className="space-y-1">
              <Label>Pages to extract (comma-separated, e.g. 1, 2)</Label>
              <Input
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                placeholder="1, 2"
              />
            </div>
            <Button
              className="w-full h-9 text-xs"
              disabled={busy || !splitFile}
              onClick={handleSplit}
            >
              Extract Pages & Download
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

export function OCRScannerDemoTool() {
  const [fileName, setFileName] = useState("")
  const [extracted, setExtracted] = useState("")

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    setExtracted(
      `[DEMO OCR OUTPUT — Simulated Extraction]\nFile: ${file.name}\n\nBANGLADESH PUBLIC SERVICE COMMISSION\n47th BCS Circular — Application Deadline: 31 December 2026\nAge Limit: 21–32 Years | Fee: BDT 700 via Teletalk.\n\n(Note: Live OCR requires a backend vision API; this is a frontend MVP simulation.)`
    )
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold">OCR Text Extraction</span>
          <Badge variant="outline" className="text-[10px]">Simulated Demo</Badge>
        </div>
        <Input type="file" accept="image/*" onChange={handleUpload} />
        {extracted && (
          <div className="space-y-2">
            <pre className="whitespace-pre-wrap rounded-md border bg-muted/40 p-3 text-[11px] font-mono">
              {extracted}
            </pre>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs"
              onClick={async () => {
                await navigator.clipboard.writeText(extracted)
                toast("Demo text copied")
              }}
            >
              <Copy className="h-3.5 w-3.5 mr-1.5" />
              Copy Extracted Text
            </Button>
          </div>
        )}
        {!fileName && (
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Upload className="h-3.5 w-3.5" />
            Upload a circular image to preview simulated OCR extraction.
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export function DocumentScannerDemoTool() {
  const [scanUrl, setScanUrl] = useState("")

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.filter = "grayscale(100%) contrast(155%) brightness(108%)"
      ctx.drawImage(img, 0, 0)
      setScanUrl(canvas.toDataURL("image/jpeg", 0.9))
      toast("High-contrast monochrome scan applied")
    }
    img.src = url
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold">Document Scan Filter</span>
          <Badge variant="outline" className="text-[10px]">Client-Side Demo</Badge>
        </div>
        <Input type="file" accept="image/*" onChange={onFile} />
        {scanUrl && (
          <div className="space-y-2">
            <img src={scanUrl} alt="Scanned document" className="max-h-56 mx-auto rounded-md border" />
            <Button variant="outline" className="w-full h-9 text-xs" asChild>
              <a href={scanUrl} download="scanned-document.jpg">
                <Download className="h-3.5 w-3.5 mr-1.5" />
                Download Scanned Document
              </a>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
