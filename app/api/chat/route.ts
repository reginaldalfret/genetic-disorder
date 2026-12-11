/**
 * @fileoverview API route handler for the genetic disorder AI chat endpoint.
 */
import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { groq } from "@ai-sdk/groq"

const preferGrok = !!process.env.XAI_API_KEY
const preferGroq = !!process.env.GROQ_API_KEY

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const model = preferGrok ? xai("grok-4") : preferGroq ? groq("llama-3.1-70b-versatile") : null

    if (!model) {
      return NextResponse.json(
        { text: "AI model is not configured. Please add XAI_API_KEY or GROQ_API_KEY in Project Settings." },
        { status: 200 },
      )
    }

    const { text } = await generateText({
      model,
      system:
        "You are a careful genetics educator. Be concise, accurate, and unbiased. Emphasize that this is not medical advice. Where appropriate, outline symptoms, inheritance, and management. Prefer bullet points. Cite reputable sources (CDC, NIH, GHR) with URLs.",
      messages,
    })

    return NextResponse.json({ text })
  } catch (e: any) {
    return NextResponse.json({ text: "Error generating response." }, { status: 200 })
  }
}
