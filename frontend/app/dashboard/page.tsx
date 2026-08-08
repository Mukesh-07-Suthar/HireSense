"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { ResumeUpload } from "@/components/resume-upload"
import { JobDescriptionInput } from "@/components/job-description-input"
import { AnalyzeButton } from "@/components/analyze-button"
import { MatchPercentageCard } from "@/components/match-percentage-card"
import { SkillsFoundSection } from "@/components/skills-found-section"
import { MissingSkillsSection } from "@/components/missing-skills-section"
import { Brain, Sparkles, Shield, Zap, Users, BarChart3 } from "lucide-react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"

const DEMO_SKILLS_FOUND = [
  "React", "TypeScript", "JavaScript", "Node.js", "REST APIs",
  "Git", "Agile", "Problem Solving", "CSS", "Tailwind"
]

const DEMO_SKILLS_MISSING = [
  "AWS", "Docker", "Kubernetes", "CI/CD"
]

export default function HireSenseDashboard() {
  
  const router = useRouter()

useEffect(() => {

  const token = localStorage.getItem("token")

  if (!token) {

    router.push("/login")
  }

}, [])


  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [matchPercentage, setMatchPercentage] = useState<number | null>(null)
  const [skillsFound, setSkillsFound] = useState<string[]>([])
  const [missingSkills, setMissingSkills] = useState<string[]>([])

  const canAnalyze = selectedFile && jobDescription.length >= 50

  const handleAnalyze = useCallback(async () => {

  if (!canAnalyze || !selectedFile) return

  setIsAnalyzing(true)

  setAnalysisComplete(false)

  try {

    const formData = new FormData()

    formData.append("file", selectedFile)

    formData.append(
      "job_description",
      jobDescription
    )

    const response = await axios.post(

      "http://127.0.0.1:8000/upload-resume",

      formData
    )

    setMatchPercentage(
      response.data.match_percentage
    )

    setSkillsFound(
      response.data.skills_found
    )

    setMissingSkills(
      response.data.missing_skills
    )

    setAnalysisComplete(true)

  } catch (error) {

    console.log(error)
  }

  setIsAnalyzing(false)

}, [canAnalyze, selectedFile, jobDescription])

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-[120px]" />
        <div className="absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-pink-500/10 blur-[100px]" />
      </div>

      <Header />

      <main className="relative">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 text-center lg:py-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span className="text-sm font-medium text-indigo-300">AI-Powered Recruitment</span>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            <span className="gradient-text">Smart Resume Analysis</span>
            <br />
            <span className="text-foreground">for Better Hiring</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Upload a resume and job description to instantly analyze candidate fit with our advanced AI matching technology
          </p>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto mb-12 px-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: Users, label: "Resumes Analyzed", value: "50K+", color: "text-indigo-400" },
              { icon: Zap, label: "Avg. Analysis Time", value: "2.5s", color: "text-purple-400" },
              { icon: BarChart3, label: "Matching Accuracy", value: "94%", color: "text-emerald-400" },
              { icon: Shield, label: "Data Protected", value: "100%", color: "text-amber-400" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4 text-center">
                <stat.icon className={`mx-auto mb-2 h-6 w-6 ${stat.color}`} />
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Main Dashboard */}
        <section className="container mx-auto px-4 pb-16">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left Column - Input */}
            <div className="space-y-6">
              <ResumeUpload
                selectedFile={selectedFile}
                onFileSelect={setSelectedFile}
              />
              <JobDescriptionInput
                value={jobDescription}
                onChange={setJobDescription}
              />
              <AnalyzeButton
                onClick={handleAnalyze}
                disabled={!canAnalyze}
                isAnalyzing={isAnalyzing}
              />
              
              {!canAnalyze && (
                <p className="text-center text-sm text-muted-foreground">
                  {!selectedFile && "Upload a resume"} 
                  {!selectedFile && jobDescription.length < 50 && " and "} 
                  {jobDescription.length < 50 && `add ${50 - jobDescription.length} more characters to the job description`} 
                  {" "}to enable analysis
                </p>
              )}
            </div>

            {/* Right Column - Results */}
            <div className="space-y-6">
              <MatchPercentageCard
                percentage={analysisComplete ? matchPercentage : null}
                isAnalyzing={isAnalyzing}
              />
              <SkillsFoundSection
                skills={analysisComplete ? skillsFound : []}
                isAnalyzing={isAnalyzing}
              />
              <MissingSkillsSection
                skills={analysisComplete ? missingSkills : []}
                isAnalyzing={isAnalyzing}
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 pb-16">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-2xl font-bold text-foreground">Why Choose HireSense AI?</h2>
            <p className="text-muted-foreground">Advanced features for modern recruitment teams</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Brain,
                title: "AI-Powered Matching",
                description: "Our advanced algorithms analyze resumes against job requirements with 94% accuracy",
                gradient: "from-indigo-500/20 to-purple-500/20",
                iconColor: "text-indigo-400"
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Get comprehensive analysis results in under 3 seconds, saving hours of manual review",
                gradient: "from-purple-500/20 to-pink-500/20",
                iconColor: "text-purple-400"
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Enterprise-grade security ensures all candidate data remains protected and compliant",
                gradient: "from-emerald-500/20 to-teal-500/20",
                iconColor: "text-emerald-400"
              }
            ].map((feature) => (
              <div key={feature.title} className="glass gradient-border rounded-2xl p-6 transition-all hover:scale-[1.02]">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient}`}>
                  <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="glass-strong border-t border-border/50">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold">
              <span className="gradient-text">HireSense</span> AI
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 HireSense AI. Transforming recruitment with artificial intelligence.
          </p>
        </div>
      </footer>
    </div>
  )
}
