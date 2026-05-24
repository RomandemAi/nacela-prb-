import type { Machine } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function AvailabilityBadge({
  machine,
  className,
}: {
  machine: Pick<Machine, "availabilityLabel" | "availabilityNote">
  className?: string
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "w-fit border-availability-green/35 bg-availability-green/12 text-availability-green shadow-sm shadow-black/20",
        className
      )}
      title={machine.availabilityNote}
    >
      {machine.availabilityLabel}
    </Badge>
  )
}
