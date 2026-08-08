"use client"

import { Sparkles, Loader2 } from "lucide-react"

interface AnalyzeButtonProps {
  onClick: () => void
  disabled: boolean
  isAnalyzing: boolean
}

export function AnalyzeButton({ onClick, disabled, isAnalyzing }: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isAnalyzing}
      className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[1px] transition-all hover:shadow-xl hover:shadow-purple-500/25 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <div className="flex items-center justify-center gap-2 rounded-[11px] bg-background/80 px-8 py-4 transition-all group-hover:bg-background/60 group-disabled:bg-background/80">
        {isAnalyzing ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin text-indigo-400" />
            <span className="text-lg font-semibold text-foreground">Analyzing Resume...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5 text-indigo-400 transition-transform group-hover:scale-110" />
            <span className="text-lg font-semibold text-foreground">Analyze Resume</span>
          </>
        )}
      </div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 blur-xl transition-opacity group-hover:opacity-50" />
    </button>
  )
}
