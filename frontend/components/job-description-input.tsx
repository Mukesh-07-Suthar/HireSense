"use client"

import { Briefcase } from "lucide-react"

interface JobDescriptionInputProps {
  value: string
  onChange: (value: string) => void
}

export function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
  return (
    <div className="glass gradient-border rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
          <Briefcase className="h-5 w-5 text-purple-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Job Description</h3>
          <p className="text-sm text-muted-foreground">Paste the job requirements</p>
        </div>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job description here...

Example:
We are looking for a Senior Software Engineer with 5+ years of experience in React, TypeScript, and Node.js. The ideal candidate should have:

• Strong experience with modern JavaScript frameworks
• Knowledge of cloud services (AWS/GCP)
• Experience with CI/CD pipelines
• Excellent communication skills"
        className="min-h-[200px] w-full resize-none rounded-xl border border-border/50 bg-secondary/30 p-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-purple-400/50 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all"
      />
      
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>{value.length} characters</span>
        <span>Minimum 50 characters recommended</span>
      </div>
    </div>
  )
}
