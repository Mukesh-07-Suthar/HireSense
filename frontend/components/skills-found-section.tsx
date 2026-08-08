"use client"

import { CheckCircle2, Code, Palette, Database, Globe, Smartphone, Cloud, Shield, Lightbulb } from "lucide-react"

interface SkillsFoundSectionProps {
  skills: string[]
  isAnalyzing: boolean
}

const skillIcons: Record<string, React.ReactNode> = {
  "React": <Code className="h-3.5 w-3.5" />,
  "TypeScript": <Code className="h-3.5 w-3.5" />,
  "JavaScript": <Code className="h-3.5 w-3.5" />,
  "Node.js": <Database className="h-3.5 w-3.5" />,
  "Python": <Code className="h-3.5 w-3.5" />,
  "AWS": <Cloud className="h-3.5 w-3.5" />,
  "Docker": <Cloud className="h-3.5 w-3.5" />,
  "Kubernetes": <Cloud className="h-3.5 w-3.5" />,
  "CSS": <Palette className="h-3.5 w-3.5" />,
  "Tailwind": <Palette className="h-3.5 w-3.5" />,
  "API Design": <Globe className="h-3.5 w-3.5" />,
  "REST APIs": <Globe className="h-3.5 w-3.5" />,
  "GraphQL": <Globe className="h-3.5 w-3.5" />,
  "Mobile Development": <Smartphone className="h-3.5 w-3.5" />,
  "React Native": <Smartphone className="h-3.5 w-3.5" />,
  "Security": <Shield className="h-3.5 w-3.5" />,
  "Problem Solving": <Lightbulb className="h-3.5 w-3.5" />,
}

export function SkillsFoundSection({ skills, isAnalyzing }: SkillsFoundSectionProps) {
  return (
    <div className="glass gradient-border rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Skills Found</h3>
          <p className="text-sm text-muted-foreground">Matching job requirements</p>
        </div>
        {skills.length > 0 && (
          <span className="ml-auto rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
            {skills.length} found
          </span>
        )}
      </div>

      {isAnalyzing ? (
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-8 animate-pulse rounded-lg bg-secondary/50"
              style={{ width: `${60 + Math.random() * 60}px` }}
            />
          ))}
        </div>
      ) : skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-300 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/20"
            >
              {skillIcons[skill] || <CheckCircle2 className="h-3.5 w-3.5" />}
              {skill}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border/50 bg-secondary/20 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            Skills will appear here after analysis
          </p>
        </div>
      )}
    </div>
  )
}
