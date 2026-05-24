"use client"

import { useState } from "react"
import { BotIcon, SparklesIcon } from "lucide-react"

import { AssistantPanel } from "@/components/assistant/assistant-panel"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export function AssistantLauncher({ mode = "floating" }: { mode?: "floating" | "inline" }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className={cn(
            mode === "floating" &&
              "fixed bottom-6 right-6 z-40 hidden h-11 shadow-2xl shadow-black/40 md:inline-flex"
          )}
          variant={mode === "inline" ? "default" : "secondary"}
          aria-label="Deschide asistentul de selecție"
        >
          {mode === "inline" ? <SparklesIcon /> : <BotIcon />}
          Asistent selecție
        </Button>
      </DialogTrigger>
      <DialogContent className="premium-border bg-card text-ivory sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Asistent pentru selecție nacelă</DialogTitle>
          <DialogDescription>
            Ghid de selecție. Disponibilitatea și prețul final se confirmă telefonic.
          </DialogDescription>
        </DialogHeader>
        <AssistantPanel />
      </DialogContent>
    </Dialog>
  )
}
