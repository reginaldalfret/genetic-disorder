"use client"
/**
 * @fileoverview Card component displaying disorder summary, symptoms, management, and bookmark toggle.
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Disorder } from "@/data/disorders"
import { useBookmarks } from "@/hooks/use-bookmarks"
import { useMemo } from "react"

export function DisorderCard({ disorder }: { disorder: Disorder }) {
  const { isBookmarked, toggleBookmark } = useBookmarks()

  const speechText = useMemo(() => {
    const mgmt = disorder.management.join(", ")
    return `${disorder.name}. Category: ${disorder.category}. Key symptoms: ${disorder.symptoms.join(", ")}. Management: ${mgmt}.`
  }, [disorder])

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    const utter = new SpeechSynthesisUtterance(speechText)
    utter.rate = 1
    utter.pitch = 1
    utter.lang = "en-US"
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  }

  return (
    <Card className="h-full transition-transform hover:-translate-y-0.5">
      <CardHeader>
        <CardTitle className="text-lg">{disorder.name}</CardTitle>
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-teal-600 hover:bg-teal-700">{disorder.category}</Badge>
          {disorder.inheritance ? <Badge variant="secondary">{disorder.inheritance}</Badge> : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{disorder.description}</p>
        <div>
          <p className="text-xs font-medium">Symptoms</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {disorder.symptoms.map((s) => (
              <Badge key={s} variant="outline">
                {s}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium">Management</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {disorder.management.map((m) => (
              <Badge key={m} variant="outline">
                {m}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="secondary" onClick={speak} aria-label={`Speak ${disorder.name} summary`}>
            Text-to-Speech
          </Button>
          <Button
            className="bg-emerald-600 hover:bg-emerald-700"
            onClick={() => toggleBookmark(disorder.id)}
            aria-pressed={isBookmarked(disorder.id)}
          >
            {isBookmarked(disorder.id) ? "Saved" : "Save"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
