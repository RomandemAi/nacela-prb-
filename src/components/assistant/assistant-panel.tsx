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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedInput = input.trim()

    if (!trimmedInput) {
      return
    }

    setMessages((current) => [
      ...current,
      { role: "user", content: trimmedInput },
      {
        role: "assistant",
        content:
          "Pentru interior și acces vertical, începe cu o nacelă foarfecă. Pentru obstacole sau acces lateral, ia în calcul braț articulat sau PRB pe autoșasiu. Trimite cererea pe WhatsApp pentru confirmare telefonică.",
      },
    ])
    setInput("")
  }

  return (
    <div className="grid gap-4">
      <div className="grid max-h-80 gap-3 overflow-y-auto rounded-lg border premium-border bg-background/80 p-3">
        {messages.map((message, index) => (
          <AssistantMessage key={`${message.role}-${index}`} role={message.role}>
            {message.content}
          </AssistantMessage>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="grid gap-2">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ex: București, 18 m, exterior, 1 zi, acces lângă clădire..."
          className="min-h-24 bg-background/70"
          aria-label="Descrie lucrarea pentru recomandarea utilajului"
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button asChild variant="outline" className="border-white/15 bg-white/5">
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircleIcon />
              WhatsApp
            </a>
          </Button>
          <Button type="submit">
            <SendIcon />
            Trimite
          </Button>
        </div>
      </form>
    </div>
  )
}
