"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Brain, Clock3, Sparkles } from "lucide-react"
import { Header } from "@/components/header"

export default function HistoryPage() {

  const [history, setHistory] = useState([])

  useEffect(() => {

    fetchHistory()

  }, [])

  const fetchHistory = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/history"
      )

      setHistory(response.data)

    } catch (error) {

      console.log(error)
    }
  }

  return (

    <div className="min-h-screen bg-background">

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-[120px]" />

        <div className="absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[120px]" />

      </div>

      <Header />

      <main className="relative container mx-auto px-4 py-12">

        {/* Page Title */}

        <div className="mb-10 text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5">

            <Sparkles className="h-4 w-4 text-indigo-400" />

            <span className="text-sm font-medium text-indigo-300">

              AI Analysis Records

            </span>

          </div>

          <h1 className="text-5xl font-bold">

            <span className="gradient-text">
              Analysis History
            </span>

          </h1>

          <p className="mt-3 text-muted-foreground">

            Track all previous resume analyses and AI matching reports.

          </p>

        </div>

        {/* History Cards */}

        <div className="grid gap-6">

          {
            history.map((item) => (

              <div
                key={item.id}
                className="glass rounded-2xl border border-border/50 p-6 transition-all hover:scale-[1.01]"
              >

                <div className="mb-4 flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

                      <Brain className="h-6 w-6 text-white" />

                    </div>

                    <div>

                      <h2 className="text-2xl font-bold text-foreground">

                        {item.match_percentage}% Match

                      </h2>

                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">

                        <Clock3 className="h-4 w-4" />

                        AI Resume Analysis

                      </div>

                    </div>

                  </div>

                </div>

                <div className="grid gap-4 md:grid-cols-2">

                  {/* Skills Found */}

                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">

                    <h3 className="mb-2 font-semibold text-emerald-300">

                      Skills Found

                    </h3>

                    <p className="text-sm text-muted-foreground">

                      {item.skills_found}

                    </p>

                  </div>

                  {/* Missing Skills */}

                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">

                    <h3 className="mb-2 font-semibold text-red-300">

                      Missing Skills

                    </h3>

                    <p className="text-sm text-muted-foreground">

                      {item.missing_skills}

                    </p>

                  </div>

                </div>

              </div>
            ))
          }

        </div>

      </main>

    </div>
  )
}