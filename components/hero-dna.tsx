"use client"
/**
 * @fileoverview Hero section component featuring DNA visual presentation.
 */

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HeroDNA({
  onExplore,
}: {
  onExplore?: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    const DPR = Math.min(2, window.devicePixelRatio || 1)

    function resize() {
      canvas.width = canvas.clientWidth * DPR
      canvas.height = canvas.clientHeight * DPR
    }
    resize()
    const particles = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }))

    function drawDNA(t: number) {
      const w = canvas.width
      const h = canvas.height
      const midX = w / 2
      const amplitude = Math.min(160 * DPR, w * 0.12)
      const spacing = 14 * DPR

      ctx.lineWidth = 1.2 * DPR

      for (let y = 0; y < h; y += spacing) {
        const phase = (t / 900 + y / (140 * DPR)) % (Math.PI * 2)
        const x1 = midX + Math.sin(phase) * amplitude
        const x2 = midX - Math.sin(phase) * amplitude

        // Strands
        ctx.strokeStyle = "rgba(59,130,246,0.25)" // blue-500
        ctx.beginPath()
        ctx.moveTo(x1, y)
        ctx.lineTo(x2, y)
        ctx.stroke()

        // Beads
        ctx.fillStyle = "rgba(16,185,129,0.6)" // emerald-500
        ctx.beginPath()
        ctx.arc(x1, y, 2.2 * DPR, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = "rgba(34,197,94,0.35)" // green-500 light
        ctx.beginPath()
        ctx.arc(x2, y, 2.2 * DPR, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function loop(t: number) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Particles
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.fillStyle = "rgba(255,255,255,0.2)"
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      })

      drawDNA(t)
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <section className="relative isolate min-h-[70vh] w-full overflow-hidden rounded-2xl border bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {/* glassmorphism panel */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-20 text-center md:py-28">
        <h1
          className={cn(
            "text-balance text-4xl font-semibold tracking-tight md:text-6xl",
            "bg-gradient-to-r from-blue-500 via-teal-600 to-emerald-500 bg-clip-text text-transparent",
          )}
        >
          Genetics, Explained Beautifully
        </h1>
        <p className="text-pretty max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Explore trusted, comprehensive information on genetic disorders with powerful search, interactive visuals, and
          an AI assistant. Designed for clarity, built for discovery.
        </p>
        <div className="backdrop-blur supports-[backdrop-filter]:bg-white/10 rounded-xl border border-white/20 p-5 shadow-lg">
          <p className="text-sm text-foreground">
            Primary color: blue-500 • Accents: teal-600, emerald-500 • Neutrals: white, gray
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-blue-600 hover:bg-blue-700" onClick={onExplore}>
            Explore Disorders
          </Button>
          <a href="#chat" className="text-sm text-blue-600 hover:underline">
            Ask the AI
          </a>
        </div>
      </div>
      {/* brutalist bar */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-2 bg-blue-600" />
    </section>
  )
}
