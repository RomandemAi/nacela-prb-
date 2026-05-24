"use client"

import { FormEvent, useMemo, useState } from "react"
import { MessageCircleIcon, SendIcon } from "lucide-react"

import { AssistantMessage } from "@/components/assistant/assistant-message"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

type Message = {
  role: "assistant" | "user"
  content: string
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content:
      "Spune-mi locația, data, înălțimea, dacă lucrarea este la interior sau exterior și durata. Pot sugera o categorie, dar disponibilitatea se confirmă telefonic.",
  },
]

export function AssistantPanel() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isSending, setIsSending] = useState(false)

  const whatsappHref = useMemo(() => {
    const latestUserMessage = messages.filter((message) => message.role === "user").at(-1)?.content
    return buildWhatsAppUrl(
      [
        "Bună ziua, doresc ajutor pentru alegerea unei nacele.",
        latestUserMessage ? `Detalii lucrare: ${latestUserMessage}` : undefined,
        "Disponibilitatea se confirmă telefonic.",
      ]
        .filter(Boolean)
        .join("\n")
    )
  }, [messages])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedInput = input.trim()

    if (!trimmedInput || isSending) {
      return
    }

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmedInput }]
    setMessages(nextMessages)
    setInput("")
    setIsSending(true)

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ messages: nextMessages }),
      })

      const data = (await response.json()) as { message?: string }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            data.message ??
            "Nu am primit un răspuns complet. Disponibilitatea se confirmă telefonic.",
        },
      ])
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "Asistentul live nu este disponibil momentan. Disponibilitatea se confirmă telefonic.",
        },
      ])
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="grid gap-4">
      <div className="grid max-h-80 gap-3 overflow-y-auto rounded-lg border premium-border bg-background/80 p-3">
        {messages.map((message, index) => (
          <AssistantMessage key={`${message.role}-${index}`} role={message.role}>
            {message.content}
          </AssistantMessage>
        ))}
        {isSending ? (
          <AssistantMessage role="assistant">Verific datele și pregătesc un răspuns...</AssistantMessage>
        ) : null}
      </div>
      <form onSubmit={handleSubmit} className="grid gap-2">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ex: București, 18 m, exterior, 1 zi, acces lângă clădire..."
          className="min-h-24 bg-background/70"
          aria-label="Descrie lucrarea pentru recomandarea utilajului"
          disabled={isSending}
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button asChild variant="outline" className="border-white/15 bg-white/5">
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircleIcon />
              WhatsApp
            </a>
          </Button>
          <Button type="submit" disabled={isSending}>
            <SendIcon />
            {isSending ? "Se trimite" : "Trimite"}
          </Button>
        </div>
      </form>
    </div>
  )
}
