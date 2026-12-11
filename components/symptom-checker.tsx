"use client"
/**
 * @fileoverview Interactive symptom checker component for matching genetic disorders.
 */

import { useMemo, useState } from "react"
import { disorders, allSymptoms, type Disorder } from "@/data/disorders"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function SymptomChecker() {
  const [selected, setSelected] = useState<string[]>([])

  const matches = useMemo(() => {
    if (selected.length === 0) return []
    const scored = disorders.map((d) => {
      const hits = selected.filter((s) => d.symptoms.includes(s)).length
      const score = hits / Math.max(1, selected.length)
      return { d, score, hits }
    })
    return scored
      .filter((x) => x.hits > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((x) => x.d as Disorder)
  }, [selected])

  function toggle(s: string) {
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Symptom Checker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Select symptoms to see possible matching disorders. This tool is educational and not a diagnosis.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {allSymptoms.slice(0, 30).map((s) => (
            <Badge
              key={s}
              role="button"
              tabIndex={0}
              onClick={() => toggle(s)}
              onKeyDown={(e) => e.key === "Enter" && toggle(s)}
              className={`cursor-pointer ${selected.includes(s) ? "bg-emerald-600 hover:bg-emerald-700" : "bg-secondary"}`}
            >
              {s}
            </Badge>
          ))}
        </div>

        {matches.length > 0 ? (
          <div>
            <p className="mb-2 text-sm font-medium">Top matches</p>
            <ul className="space-y-2">
              {matches.map((m) => (
                <li key={m.id} className="rounded-md border p-2">
                  <span className="font-medium">{m.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">({m.category})</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
