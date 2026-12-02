import { VideoOff, X } from "lucide-react"
import { useEffect } from "react"

type VideoModalProps = {
  open: boolean
  onClose: () => void
  videoUrl?: string
}

export function VideoModal({ open, onClose, videoUrl }: VideoModalProps) {
  useEffect(() => {
    if (!open) return

    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-card shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close video"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-card text-text-primary shadow-sm transition-colors hover:bg-surface-card-border"
        >
          <X className="size-4" />
        </button>
        <div className="aspect-video">
          {videoUrl ? (
            <iframe
              src={videoUrl}
              title="Intro video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface-card p-6 text-center">
              <div className="flex size-14 items-center justify-center rounded-full border border-surface-card-border">
                <VideoOff className="size-6 text-text-tertiary" />
              </div>
              <p className="text-heading-xs text-text-primary">Video coming soon</p>
              <p className="text-md text-text-secondary">
                This video isn't available yet — check back later.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
