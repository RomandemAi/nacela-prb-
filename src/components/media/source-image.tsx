"use client"

import Image from "next/image"
import { useState } from "react"
import { ImageOffIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type SourceImageProps = {
  src: string | null
  alt: string
  className?: string
  imageClassName?: string
  sizes?: string
  priority?: boolean
}

export function SourceImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
}: SourceImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={cn(
          "industrial-grid grid place-items-center overflow-hidden rounded-lg border premium-border bg-graphite text-center",
          className
        )}
        role="img"
        aria-label={`${alt}. Imagine indisponibilă.`}
      >
        <div className="grid place-items-center gap-2 px-4 text-muted-foreground">
          <ImageOffIcon className="size-7 text-warm-concrete" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.14em]">Imagine indisponibilă</span>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("relative overflow-hidden rounded-lg border premium-border bg-graphite", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
        onError={() => setFailed(true)}
      />
    </div>
  )
}
