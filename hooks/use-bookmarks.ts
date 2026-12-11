"use client"
/**
 * @fileoverview Custom React hook for persisting bookmarked disorders in localStorage.
 */

import useSWR from "swr"

const KEY = "genetics-bookmarks"

function load(): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(ids: string[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(ids))
}

export function useBookmarks() {
  const { data, mutate } = useSWR<string[]>(KEY, load, { fallbackData: [] })

  function isBookmarked(id: string) {
    return (data || []).includes(id)
  }

  function toggleBookmark(id: string) {
    const current = new Set(data || [])
    if (current.has(id)) current.delete(id)
    else current.add(id)
    const next = Array.from(current)
    save(next)
    mutate(next, false)
  }

  return { ids: data || [], isBookmarked, toggleBookmark }
}
