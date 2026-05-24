"use client"

import { useMemo, useState } from "react"
import { SearchIcon, SlidersHorizontalIcon } from "lucide-react"

import type { Machine } from "@/lib/types"
import { MachineCard } from "@/components/fleet/machine-card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function MachineFilters({ machines }: { machines: Machine[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")

  const categories = useMemo(
    () => Array.from(new Map(machines.map((machine) => [machine.category, machine.categoryLabel])).entries()),
    [machines]
  )

  const filteredMachines = useMemo(() => {
    return machines.filter((machine) => {
      const matchesQuery = `${machine.name} ${machine.categoryLabel} ${machine.summary} ${machine.knownHeight ?? ""}`
        .toLowerCase()
        .includes(query.toLowerCase())
      const matchesCategory = category === "all" || machine.category === category

      return matchesQuery && matchesCategory
    })
  }, [category, machines, query])

  return (
    <div className="grid gap-6">
      <div className="glass-card grid gap-3 rounded-lg p-3 md:grid-cols-[1fr_240px]">
        <label className="relative">
          <span className="sr-only">Caută utilaj</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Caută după model, tip sau înălțime"
            className="min-h-10 bg-background/70 pl-9"
          />
        </label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="min-h-10 w-full bg-background/70">
            <SelectValue placeholder="Categorie" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toate categoriile</SelectItem>
            {categories.map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="muted-industrial-text flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2">
          <SlidersHorizontalIcon className="size-4" />
          {filteredMachines.length} utilaje și produse sursă
        </span>
        <span className="hidden sm:inline">Disponibilitatea se confirmă telefonic.</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredMachines.map((machine) => (
          <MachineCard key={machine.slug} machine={machine} />
        ))}
      </div>
    </div>
  )
}
