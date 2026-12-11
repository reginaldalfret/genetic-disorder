"use client"
/**
 * @fileoverview Search input and category filter controls for browsing disorders.
 */

import Fuse from "fuse.js"
import { useMemo, useState, useEffect } from "react"
import { disorders, DISORDER_CATEGORIES, type Disorder, allManagement } from "@/data/disorders"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Minimal Web Speech Recognition event shape to avoid third-party types
type SpeechRecognitionEventLike = {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string
      }
    }
  }
}

type Props = {
  onResults: (results: Disorder[]) => void
}

export function SearchAndFilters({ onResults }: Props) {
  const [q, setQ] = useState("")
  const [category, setCategory] = useState<string | "">("")
  const [mgmt, setMgmt] = useState<string[]>([])

  const fuse = useMemo(
    () =>
      new Fuse(disorders, {
        keys: [
          { name: "name", weight: 0.5 },
          { name: "symptoms", weight: 0.3 },
          { name: "management", weight: 0.2 },
          { name: "category", weight: 0.2 },
          { name: "description", weight: 0.1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
        includeScore: true,
      }),
    [],
  )

  const results = useMemo(() => {
    let items: Disorder[] = []
    if (q.trim().length === 0) {
      items = disorders
    } else {
      items = fuse.search(q).map((r) => r.item)
    }
    if (category) items = items.filter((d) => d.category === category)
    if (mgmt.length > 0) {
      items = items.filter((d) => mgmt.every((m) => d.management.includes(m)))
    }
    return items
  }, [q, category, mgmt, fuse])

  useEffect(() => {
    onResults(results)
  }, [results, onResults])

  function toggleMgmt(m: string) {
    setMgmt((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]))
  }

  function voiceSearch() {
    if (typeof window === "undefined") return
    const w = window as any
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition
    if (!SR) return
    const rec = new SR()
    rec.lang = "en-US"
    rec.interimResults = false
    rec.maxAlternatives = 1
    // Use local SpeechRecognitionEventLike type instead of removed import
    rec.onresult = (e: SpeechRecognitionEventLike) => {
      const txt = e.results[0][0].transcript
      setQ(txt)
    }
    rec.start()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search disorders, symptoms, management…"
          aria-label="Search disorders"
        />
        <Button variant="secondary" onClick={voiceSearch} aria-label="Voice search">
          Voice
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          className="rounded-md border bg-background p-2 text-sm"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {DISORDER_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-1">
          {allManagement.slice(0, 12).map((m) => (
            <Badge
              key={m}
              role="button"
              tabIndex={0}
              onClick={() => toggleMgmt(m)}
              onKeyDown={(e) => e.key === "Enter" && toggleMgmt(m)}
              className={`cursor-pointer ${mgmt.includes(m) ? "bg-blue-600 hover:bg-blue-700" : "bg-secondary"}`}
            >
              {m}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}
