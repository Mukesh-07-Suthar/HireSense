"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Brain, SendHorizonal } from "lucide-react"

export default function ChatbotPage() {

  const [message, setMessage] = useState("")

  const [loading, setLoading] = useState(false)

  const [chat, setChat] = useState([
    {
      role: "assistant",
      content:
        "Hello 👋 I am your AI Career Assistant. Ask me anything about resumes, skills, jobs, interview prep, or career guidance."
    }
  ])

  const handleSend = async () => {

    if (!message.trim()) return

    const currentMessage = message

    const userMessage = {
      role: "user",
      content: currentMessage
    }

    setChat((prev) => [
      ...prev,
      userMessage
    ])

    setMessage("")

    setLoading(true)

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            message: currentMessage
          })
        }
      )

      const data = await response.json()

      const botMessage = {

        role: "assistant",

        content:
          data.response ||
          "AI response unavailable."
      }

      setChat((prev) => [
        ...prev,
        botMessage
      ])

    } catch (error) {

      const errorMessage = {

        role: "assistant",

        content:
          "AI service is temporarily unavailable."
      }

      setChat((prev) => [
        ...prev,
        errorMessage
      ])

    } finally {

      setLoading(false)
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

      <main className="relative flex h-[calc(100vh-64px)] flex-col">

        {/* Top Heading */}

        <div className="border-b border-border/50 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

              <Brain className="h-6 w-6 text-white" />

            </div>

            <div>

              <h1 className="text-2xl font-bold">

                <span className="gradient-text">
                  HireSense AI Chatbot
                </span>

              </h1>

              <p className="text-sm text-muted-foreground">

                Your AI-powered career assistant

              </p>

            </div>

          </div>

        </div>

        {/* Chat Area */}

        <div className="flex-1 overflow-y-auto px-4 py-6">

          <div className="mx-auto flex max-w-4xl flex-col gap-4">

            {
              chat.map((msg, index) => (

                <div
                  key={index}
                  className={`flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >

                  <div
                    className={`max-w-[80%] rounded-2xl px-5 py-4 text-sm shadow-lg ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                        : "glass border border-border/50 text-foreground"
                    }`}
                  >

                    {msg.content}

                  </div>

                </div>
              ))
            }

            {
              loading && (

                <div className="flex justify-start">

                  <div className="glass border border-border/50 rounded-2xl px-5 py-4 text-sm text-muted-foreground shadow-lg">

                    AI is thinking...

                  </div>

                </div>
              )
            }

          </div>

        </div>

        {/* Input Area */}

        <div className="border-t border-border/50 p-4">

          <div className="mx-auto flex max-w-4xl items-center gap-3">

            <input
              type="text"
              placeholder="Ask anything about your resume, jobs, skills..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 rounded-2xl border border-border/50 bg-zinc-900/50 px-5 py-4 text-white outline-none transition-all focus:border-indigo-500"
            />

            <button
              onClick={handleSend}
              disabled={loading}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white transition-all hover:opacity-90 disabled:opacity-50"
            >

              <SendHorizonal className="h-5 w-5" />

            </button>

          </div>

        </div>

      </main>

    </div>
  )
}