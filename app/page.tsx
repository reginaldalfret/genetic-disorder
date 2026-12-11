"use client"
/**
 * @fileoverview Main landing page composing hero, search, symptom checker, charts, and chat.
 */

import { useMemo } from "react"

import { useCallback } from "react"

import { useState } from "react"

import { HeroDNA } from "@/components/hero-dna"
import { SearchAndFilters } from "@/components/search-and-filters"
import { DisorderCard } from "@/components/disorder-card"
import { ChartsOverview } from "@/components/charts-overview"
import { SymptomChecker } from "@/components/symptom-checker"
import { disorders as fullList, type Disorder } from "@/data/disorders"
import dynamic from "next/dynamic"

const AIChatLazy = dynamic(() => import("@/components/ai-chat").then((m) => m.AIChat), { ssr: false })

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 p-4 md:p-6">
      <HeroDNA
        onExplore={() => {
          const el = document.getElementById("explore")
          el?.scrollIntoView({ behavior: "smooth", block: "start" })
        }}
      />

      <section id="explore" className="space-y-4">
        <header className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Explore Disorders</h2>
          <p className="text-sm text-muted-foreground">Real-time search, filtering, and voice input</p>
        </header>
        <ResultsArea />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <ChartsOverview />
        <SymptomChecker />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">AI Assistant</h2>
        {/* glass card */}
        <div className="rounded-2xl border bg-white/60 p-1 backdrop-blur supports-[backdrop-filter]:bg-white/40">
          <div className="rounded-xl border bg-background p-3">
            {/* client component */}
            {/* @ts-expect-error Server Components can import client children */}
            <AIChatLazy />
          </div>
        </div>
      </section>
    </main>
  )
}

function ResultsArea() {
  return <ClientResults />
}

function ClientResults() {
  const [items, setItems] = useState<Disorder[]>(fullList)
  const onResults = useCallback((res: Disorder[]) => setItems(res), [])

  const count = items.length
  const grid = useMemo(() => items, [items])

  return (
    <div className="space-y-4">
      <SearchAndFilters onResults={onResults} />
      <p className="text-sm text-muted-foreground">
        {count} result{count === 1 ? "" : "s"}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((d) => (
          <DisorderCard key={d.id} disorder={d} />
        ))}
      </div>
    </div>
  )
}
