"use client";

import { useRef } from "react";
import type { CaseChapter, CasePageData } from "@/content/case-data";
import { Panel } from "@/components/ui/Panel";

export function CaseVideo({
  video,
  note,
  chapters,
}: {
  video: CasePageData["work"]["video"];
  note: string;
  chapters: CaseChapter[];
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const playFrom = (seconds: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seconds;
    el.play().catch(() => {});
    el.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className="grid grid-cols-1 gap-x-24 gap-y-32 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <Panel className="overflow-hidden">
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            controls
            playsInline
            preload="none"
            aria-label={video.title}
            className="rounded-4 aspect-video w-full bg-black object-cover"
          >
            <track kind="captions" src={video.captions} srcLang="de" label="Deutsch" default />
          </video>
        </Panel>
        <p className="text-caption-10 mt-12 font-mono text-white/70 uppercase">{note}</p>
      </div>

      <ol className="flex flex-col lg:col-span-4">
        {chapters.map((chapter) => (
          <li
            key={chapter.start}
            className="border-t border-dashed border-white/25 last:border-b"
          >
            <button
              type="button"
              onClick={() => playFrom(chapter.start)}
              className="group flex w-full cursor-pointer flex-col gap-8 py-20 text-left transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99]"
            >
              <span className="text-caption-10 font-mono tabular-nums underline decoration-white/40 decoration-dashed decoration-from-font underline-offset-3 transition-colors group-hover:decoration-white">
                <span className="sr-only">Video abspielen: </span>
                {chapter.label}
              </span>
              <span className="text-body-10 text-ghost-grey">{chapter.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
