import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

import { SkeletonImage } from "@/components/skeleton-image"
import { cn } from "@/lib/utils"

type ScreenshotCarouselProps = {
  title: string
  screenshots: string[]
  hideThumbnails?: boolean
  // Drops the card background, border and shadow so the image sits directly on the page.
  transparent?: boolean
}

export function ScreenshotCarousel({
  title,
  screenshots,
  hideThumbnails,
  transparent,
}: ScreenshotCarouselProps) {
  const [index, setIndex] = useState(0)

  const goPrev = () => setIndex((i) => (i === 0 ? screenshots.length - 1 : i - 1))
  const goNext = () => setIndex((i) => (i === screenshots.length - 1 ? 0 : i + 1))

  return (
    <div className="w-full self-stretch">
      {/* The relative wrapper holds only the image + arrows (not the thumbnails
          below), so top-1/2 centers the arrows on the image. overflow-hidden
          lives on the inner div so the arrows can sit outside the image on
          desktop without being clipped. */}
      <div className="relative">
        <div
          className={cn(
            "overflow-hidden rounded-xl",
            !transparent && "border border-surface-card-border bg-card shadow-sm"
          )}
        >
          <SkeletonImage
            src={screenshots[index]}
            alt={`${title} screenshot ${index + 1}`}
            wrapperClassName="w-full"
            loadingClassName="aspect-video"
            imgClassName="w-full"
          />
        </div>

        {screenshots.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={goPrev}
              className="absolute top-1/2 left-2 lg:-left-16 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card text-text-primary shadow-md transition-colors hover:bg-surface-card-border"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={goNext}
              className="absolute top-1/2 right-2 lg:-right-16 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card text-text-primary shadow-md transition-colors hover:bg-surface-card-border"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}
      </div>

      {screenshots.length > 1 && !hideThumbnails && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {screenshots.map((screenshot, i) => (
            <button
              key={screenshot}
              type="button"
              aria-label={`Show screenshot ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "aspect-video w-20 shrink-0 sm:w-32 overflow-hidden rounded-sm border-2 transition-colors",
                i === index ? "border-thumbnail-active-border" : "border-transparent"
              )}
            >
              <SkeletonImage
                src={screenshot}
                alt=""
                wrapperClassName="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
