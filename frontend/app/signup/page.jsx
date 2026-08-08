"use client"

import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Brain } from "lucide-react"

export default function SignupPage() {

  const router = useRouter()

  const [name, setName] = useState("")

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  const handleSignup = async () => {

    try {

      await axios.post(

        "http://127.0.0.1:8000/signup",

        {
          name,
          email,
          password
        }
      )

      router.push("/login")

    } catch (error) {

      console.log(error)

      alert("Signup Failed")
    }
  }

  return (

    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">

      {/* Background Effects */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-[120px]" />

        <div className="absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[120px]" />

      </div>

      {/* Signup Card */}

      <div className="glass relative z-10 w-full max-w-md rounded-3xl border border-border/50 p-8 shadow-2xl">

        {/* Logo */}

        <div className="mb-8 flex flex-col items-center">

          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

            <Brain className="h-8 w-8 text-white" />

          </div>

          <h1 className="text-4xl font-bold">

            <span className="gradient-text">
              HireSense AI
            </span>

          </h1>

          <p className="mt-2 text-center text-muted-foreground">

            Create your AI recruitment account

          </p>

        </div>

        {/* Inputs */}

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-border/50 bg-zinc-900/50 px-4 py-3 text-white outline-none transition-all focus:border-indigo-500"
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-border/50 bg-zinc-900/50 px-4 py-3 text-white outline-none transition-all focus:border-indigo-500"
          />

          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-border/50 bg-zinc-900/50 px-4 py-3 text-white outline-none transition-all focus:border-indigo-500"
          />

          <button
            onClick={handleSignup}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-3 font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-purple-500/30"
          >

            Signup

          </button>

        </div>

        {/* Login Redirect */}

        <p className="mt-6 text-center text-sm text-muted-foreground">

          Already have an account?

          <Link
            href="/login"
            className="ml-2 font-semibold text-indigo-400 hover:text-indigo-300"
          >

            Login

          </Link>

        </p>

      </div>

    </div>
  )
}