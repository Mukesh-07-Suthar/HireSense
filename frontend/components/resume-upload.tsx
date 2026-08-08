"use client"

import { Upload, FileText, X, CheckCircle2 } from "lucide-react"
import { useState, useCallback } from "react"

interface ResumeUploadProps {
  onFileSelect: (file: File | null) => void
  selectedFile: File | null
}

export function ResumeUpload({ onFileSelect, selectedFile }: ResumeUploadProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type === "application/pdf") {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const removeFile = useCallback(() => {
    onFileSelect(null)
  }, [onFileSelect])

  return (
    <div className="glass gradient-border rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
          <FileText className="h-5 w-5 text-indigo-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Resume Upload</h3>
          <p className="text-sm text-muted-foreground">Upload candidate resume (PDF)</p>
        </div>
      </div>

      {!selectedFile ? (
        <label
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-all ${
            isDragging
              ? "border-indigo-400 bg-indigo-500/10"
              : "border-border/50 bg-secondary/30 hover:border-indigo-400/50 hover:bg-secondary/50"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileInput}
          />
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
            <Upload className="h-6 w-6 text-indigo-400" />
          </div>
          <p className="mb-1 text-sm font-medium text-foreground">
            Drop your resume here or click to browse
          </p>
          <p className="text-xs text-muted-foreground">Supports PDF files up to 10MB</p>
        </label>
      ) : (
        <div className="flex items-center gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/20">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate font-medium text-foreground">{selectedFile.name}</p>
            <p className="text-sm text-muted-foreground">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <button
            onClick={removeFile}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
