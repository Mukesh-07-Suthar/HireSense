"use client"

import { TrendingUp, Target, Zap } from "lucide-react"

interface MatchPercentageCardProps {
  percentage: number | null
  isAnalyzing: boolean
}

export function MatchPercentageCard({ percentage, isAnalyzing }: MatchPercentageCardProps) {
  const getMatchColor = (value: number) => {
    if (value >= 80) return "from-emerald-500 to-teal-500"
    if (value >= 60) return "from-amber-500 to-orange-500"
    return "from-rose-500 to-pink-500"
  }

  const getMatchLabel = (value: number) => {
    if (value >= 80) return "Excellent Match"
    if (value >= 60) return "Good Match"
    if (value >= 40) return "Moderate Match"
    return "Low Match"
  }

  return (
    <div className="glass gradient-border glow-purple rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
          <Target className="h-5 w-5 text-indigo-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Match Score</h3>
          <p className="text-sm text-muted-foreground">AI-powered analysis</p>
        </div>
      </div>

      <div className="flex flex-col items-center py-6">
        {isAnalyzing ? (
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-32 w-32">
              <div className="absolute inset-0 rounded-full border-4 border-secondary" />
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap className="h-8 w-8 animate-pulse text-indigo-400" />
              </div>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Analyzing resume...</p>
          </div>
        ) : percentage !== null ? (
          <>
            <div className="relative mb-4">
              <svg className="h-36 w-36 -rotate-90 transform">
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  strokeWidth="12"
                  fill="none"
                  className="stroke-secondary"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  className={`stroke-current ${percentage >= 80 ? "text-emerald-500" : percentage >= 60 ? "text-amber-500" : "text-rose-500"}`}
                  strokeDasharray={`${(percentage / 100) * 402} 402`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{percentage}%</span>
              </div>
            </div>
            <div className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${getMatchColor(percentage)} px-4 py-1.5`}>
              <TrendingUp className="h-4 w-4 text-white" />
              <span className="text-sm font-semibold text-white">{getMatchLabel(percentage)}</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary/50">
              <Target className="h-10 w-10 text-muted-foreground/50" />
            </div>
            <p className="text-sm text-muted-foreground">
              Upload a resume and job description to see the match score
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
