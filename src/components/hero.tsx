import { Play } from "lucide-react";
import { useState } from "react";

import profilePhoto from "@/assets/profile-photo.svg";
import { VideoModal } from "@/components/video-modal";

export function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="mx-auto flex min-h-[70vh] w-[90%] lg:w-[70%] flex-col items-center gap-10 pt-28 pb-24 sm:flex-row sm:items-center">
      <img
        src={profilePhoto}
        alt="Shahbaz Khan"
        className="aspect-[4/5] w-56 shrink-0 rounded-3xl object-cover object-top sm:w-64"
      />

      <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
        <h1>Shahbaz Khan</h1>
        <p className="text-gradient-label font-dm-sans text-xl leading-7 font-medium">
          Senior Backend Engineer · Python, AI & API Integrations
        </p>
        <p className="max-w-xl text-base leading-relaxed text-text-secondary">
          Senior Backend Engineer with 5+ years of experience building scalable
          backend systems, AI-powered products, business automation platforms,
          and third-party integrations using Python and modern cloud
          technologies.
        </p>
        <button
          type="button"
          onClick={() => setIsVideoOpen(true)}
          className="mt-2 flex items-center gap-3 rounded-full bg-watch-intro-bg py-2 pr-2 pl-5 font-lufga text-sm leading-none font-medium text-text-secondary transition-colors hover:bg-watch-intro-bg-hover"
        >
          Watch Intro
          <span className="flex size-8 items-center justify-center rounded-full bg-brand text-brand-foreground">
            <Play className="size-3.5 fill-current" />
          </span>
        </button>
      </div>

      <VideoModal open={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </section>
  );
}
