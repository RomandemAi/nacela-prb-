import { cn } from "@/lib/utils"

export type AssistantMessageRole = "assistant" | "user"

export function AssistantMessage({
  role,
  children,
}: {
  role: AssistantMessageRole
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "max-w-[86%] rounded-lg px-3 py-2 text-sm leading-6 shadow-sm shadow-black/15",
        role === "user"
          ? "ml-auto bg-signal-yellow text-carbon"
          : "border premium-border bg-white/[0.055] text-muted-foreground"
      )}
    >
      {children}
    </div>
  )
}
