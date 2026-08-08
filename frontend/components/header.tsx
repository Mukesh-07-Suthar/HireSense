"use client"

import { Brain, Sparkles, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function Header() {

  const router = useRouter()

  const handleLogout = () => {

    localStorage.removeItem("token")

    router.push("/login")
  }

  return (

    <header className="glass-strong sticky top-0 z-50 border-b border-border/50">

      <div className="container mx-auto flex h-16 items-center justify-between px-4">

        {/* Logo */}

        <Link href="/" className="flex items-center gap-2">

          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

            <Brain className="h-5 w-5 text-white" />

            <div className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-background" />

          </div>

          <span className="text-xl font-bold tracking-tight">

            <span className="gradient-text">
              HireSense
            </span>

            <span className="text-foreground">
              {" "}AI
            </span>

          </span>

        </Link>

        {/* Middle Navigation */}

        <nav className="hidden items-center gap-6 md:flex">

          <Link
            href="#"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >

            <Sparkles className="h-4 w-4" />

            Features

          </Link>

          <Link
            href="#"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >

            <TrendingUp className="h-4 w-4" />

            Analytics

          </Link>

          <Link
            href="#"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >

            <Users className="h-4 w-4" />

            Candidates

          </Link>

        </nav>

        {/* Right Buttons */}

        <div className="flex items-center gap-3">

          <Link href="/dashboard">

            <button className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">

              Dashboard

            </button>

          </Link>

          <Link href="/history">

            <button className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">

              History

            </button>

          </Link>

          <Link href="/chatbot">

            <button className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">

              Chatbot

            </button>

          </Link>

          <button
            onClick={handleLogout}
            className="rounded-lg px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:text-red-300"
          >

            Logout

          </button>

          <Link href="/">

            <button className="rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-purple-500/25">

              Home

            </button>

          </Link>

        </div>

      </div>

    </header>
  )
}