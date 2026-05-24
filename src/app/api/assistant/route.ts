import { NextResponse } from "next/server"

import { buildAssistantSystemPrompt } from "@/lib/assistant-context"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type AssistantMessage = {
  role: "assistant" | "user"
  content: string
}

type AnthropicTextBlock = {
  type: "text"
  text: string
}

type AnthropicResponse = {
  content?: AnthropicTextBlock[]
  error?: {
    message?: string
    type?: string
  }
}

const ANTHROPIC_ENDPOINT = "https://api.anthropic.com/v1/messages"
const DEFAULT_MODEL = "claude-3-5-haiku-20241022"

function isAssistantMessage(value: unknown): value is AssistantMessage {
  if (!value || typeof value !== "object") {
    return false
  }

  const message = value as Partial<AssistantMessage>
  return (
    (message.role === "assistant" || message.role === "user") &&
    typeof message.content === "string" &&
    message.content.trim().length > 0
  )
}

function sanitizeMessages(messages: AssistantMessage[]) {
  return messages.slice(-10).map((message) => ({
    role: message.role,
    content: message.content.trim().slice(0, 1200),
  }))
}

function getReply(data: AnthropicResponse) {
  return data.content
    ?.filter((block): block is AnthropicTextBlock => block.type === "text" && typeof block.text === "string")
    .map((block) => block.text)
    .join("\n")
    .trim()
}

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      {
        message:
          "Asistentul live nu este configurat încă. Adaugă ANTHROPIC_API_KEY în .env.local. Disponibilitatea se confirmă telefonic.",
      },
      { status: 503 }
    )
  }

  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "Cererea nu a putut fi citită." }, { status: 400 })
  }

  const messages = (body as { messages?: unknown }).messages

  if (!Array.isArray(messages) || !messages.every(isAssistantMessage)) {
    return NextResponse.json({ message: "Trimite un istoric valid de mesaje." }, { status: 400 })
  }

  try {
    const response = await fetch(ANTHROPIC_ENDPOINT, {
      method: "POST",
      headers: {
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL ?? DEFAULT_MODEL,
        max_tokens: 520,
        temperature: 0.2,
        system: buildAssistantSystemPrompt(),
        messages: sanitizeMessages(messages),
      }),
    })

    const data = (await response.json()) as AnthropicResponse

    if (!response.ok) {
      return NextResponse.json(
        {
          message:
            data.error?.message ??
            "Asistentul live nu a răspuns momentan. Te rugăm să încerci din nou sau să verifici telefonic.",
        },
        { status: response.status }
      )
    }

    const reply = getReply(data)

    return NextResponse.json({
      message:
        reply ??
        "Nu am primit un răspuns complet. Disponibilitatea se confirmă telefonic, iar oferta finală depinde de utilaj, durată și locație.",
    })
  } catch {
    return NextResponse.json(
      {
        message:
          "Asistentul live este indisponibil momentan. Disponibilitatea se confirmă telefonic.",
      },
      { status: 500 }
    )
  }
}
