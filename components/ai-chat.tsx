"use client"
/**
 * @fileoverview Interactive AI chat assistant component for genetic disorder Q&A.
 */

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

type Msg = { role: "user" | "assistant"; content: string }

export function AIChat() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! Ask me about genetic disorders, symptoms, or management." },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  async function send() {
    const content = input.trim()
    if (!content) return
    setInput("")
    const next = [...messages, { role: "user", content }]
    setMessages(next)
    setLoading(true)
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: "assistant", content: data.text || "…" }])
    } catch (e) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry—AI is unavailable right now." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div id="chat" className="rounded-xl border p-4">
      <div className="mb-3 space-y-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-md p-2 text-sm ${m.role === "assistant" ? "bg-blue-50 text-blue-900" : "bg-secondary"}`}
          >
            {m.content}
          </div>
        ))}
      </div>
      <div className="flex items-start gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a disorder, symptom, or management approach…"
          rows={3}
        />
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={send} disabled={loading}>
          {loading ? "Thinking…" : "Send"}
        </Button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        AI powered by the Vercel AI SDK. Answers are for education only and not medical advice.
      </p>
    </div>
  )
}
