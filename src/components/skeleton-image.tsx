import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type SkeletonImageProps = {
  src: string
  alt: string
  wrapperClassName?: string
  imgClassName?: string
  /** Extra classes applied to the wrapper only while loading — e.g. an
   * aspect ratio, for images (like the carousel's main shot) whose wrapper
   * otherwise has no fixed size and would collapse to nothing pre-load. */
  loadingClassName?: string
}

// Pulses a placeholder block in place of an image until it finishes loading,
// then cross-fades to the real image — some of these screenshots are
// multi-MB SVGs, so on a fresh deploy they can take a moment to arrive.
export function SkeletonImage({
  src,
  alt,
  wrapperClassName,
  imgClassName,
  loadingClassName,
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setLoaded(false)
    // If the same image URL is already in the browser's cache (e.g. reused
    // from the home page grid), the <img> can finish loading before this
    // effect attaches its listener, so `onLoad` never fires and the
    // skeleton gets stuck. Catch that case by checking `.complete` directly.
    if (imgRef.current?.complete) {
      setLoaded(true)
    }
  }, [src])

  return (
    <div className={cn("relative", wrapperClassName, !loaded && loadingClassName)}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse rounded-[inherit] bg-surface-card-border" />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={cn(imgClassName, "transition-opacity duration-300", loaded ? "opacity-100" : "opacity-0")}
      />
    </div>
  )
}
