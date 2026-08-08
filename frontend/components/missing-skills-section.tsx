"use client"

import { AlertCircle, BookOpen, Rocket, TrendingUp } from "lucide-react"

interface MissingSkillsSectionProps {
  skills: string[]
  isAnalyzing: boolean
}

export function MissingSkillsSection({ skills, isAnalyzing }: MissingSkillsSectionProps) {
  return (
    <div className="glass gradient-border rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20">
          <AlertCircle className="h-5 w-5 text-amber-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Missing Skills</h3>
          <p className="text-sm text-muted-foreground">Recommended improvements</p>
        </div>
        {skills.length > 0 && (
          <span className="ml-auto rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-400">
            {skills.length} gaps
          </span>
        )}
      </div>

      {isAnalyzing ? (
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-8 animate-pulse rounded-lg bg-secondary/50"
              style={{ width: `${60 + Math.random() * 60}px` }}
            />
          ))}
        </div>
      ) : skills.length > 0 ? (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-300 transition-all hover:border-amber-500/50 hover:bg-amber-500/20"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                {skill}
              </div>
            ))}
          </div>
          
          <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Rocket className="h-4 w-4 text-indigo-400" />
              <span className="text-sm font-semibold text-indigo-300">Upskilling Suggestions</span>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {skills.slice(0, 3).map((skill) => (
                <li key={skill} className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-4 w-4 text-indigo-400/60" />
                  <span>Consider taking a course on <span className="text-foreground">{skill}</span> to strengthen your profile</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-dashed border-border/50 bg-secondary/20 p-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
            <TrendingUp className="h-6 w-6 text-emerald-400" />
          </div>
          <p className="text-sm font-medium text-foreground">No skill gaps detected!</p>
          <p className="mt-1 text-xs text-muted-foreground">
            The candidate matches all required skills
          </p>
        </div>
      )}
    </div>
  )
}
