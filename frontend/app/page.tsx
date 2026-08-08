import Link from "next/link"
import { Brain } from "lucide-react"

export default function HomePage() {

  return (

    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* Background Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[120px]" />
        <div className="absolute right-[-10%] top-1/3 h-[400px] w-[400px] rounded-full bg-purple-500/20 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">

        <div className="flex items-center gap-2">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
            <Brain className="h-5 w-5 text-white" />
          </div>

          <h1 className="text-2xl font-bold">
            HireSense AI
          </h1>

        </div>

        <div className="flex gap-4">

          <Link href="/login">
            <button className="rounded-xl border border-zinc-700 px-5 py-2 hover:bg-zinc-900">
              Login
            </button>
          </Link>

          <Link href="/signup">
            <button className="rounded-xl bg-indigo-600 px-5 py-2 hover:bg-indigo-700">
              Signup
            </button>
          </Link>

        </div>

      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center px-6 pt-24 text-center">

        <div className="mb-4 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1 text-sm text-indigo-300">
          AI-Powered Recruitment Platform
        </div>

        <h1 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">

          Smart Resume Analysis
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {" "}Powered by AI
          </span>

        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-400">

          Upload resumes, analyze job fit, detect missing skills,
          and streamline recruitment with advanced AI matching technology.

        </p>

        <div className="mt-10 flex gap-4">

          <Link href="/signup">
            <button className="rounded-2xl bg-indigo-600 px-8 py-4 text-lg font-semibold hover:bg-indigo-700">
              Get Started
            </button>
          </Link>

          <Link href="/login">
            <button className="rounded-2xl border border-zinc-700 px-8 py-4 text-lg hover:bg-zinc-900">
              Login
            </button>
          </Link>

        </div>

      </section>

    </main>
  )
}