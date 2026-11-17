// src/components/ProjectsCarousel.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import type { EnactusProject } from "@/types/enactus";
import enactusyellow from "@/assets/enactusyellow.png";
import { projectAnchorId } from "@/utils/projectAnchorId";

interface ProjectsCarouselProps {
  projects: EnactusProject[];
}

export default function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  // Auto-scroll logic
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let timer: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (timer) return;
      timer = setInterval(() => {
        const el = scrollRef.current;
        if (!el) return;

        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll <= 0) return;

        if (el.scrollLeft >= maxScroll - 1) {
          // loop back to start
          el.scrollLeft = 0;
        } else {
          el.scrollLeft += 1; 
        }
      }, 20); 
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    if (!isHovered && !isFocused && !isPaused && !reducedMotion) start();
    else stop();

    return () => {
      stop();
    };
  }, [isHovered, isFocused, isPaused, reducedMotion]);

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      {!reducedMotion && (
        <div className="mb-3 flex justify-end">
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-pressed={isPaused}
            aria-controls="home-project-carousel"
            className="rounded border border-gray-300 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            {isPaused ? "Resume scrolling" : "Pause scrolling"}
          </button>
        </div>
      )}
      <div
        id="home-project-carousel"
        ref={scrollRef}
        className="flex min-w-full gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => {
          const rawBanner = project.banner;
          const bannerSrc: StaticImageData | string =
            !rawBanner ||
            (typeof rawBanner === "string" && rawBanner.trim() === "")
              ? (enactusyellow as StaticImageData)
              : rawBanner;

          return (
            <Link
              key={project.name}
              href={`/our-ventures#${projectAnchorId(project.name)}`}
              className="group min-w-[260px] max-w-[320px] flex-shrink-0 rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col items-center p-5 text-center sm:p-6">
                <div className="relative mb-4 h-20 w-20 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <Image
                    src={bannerSrc}
                    alt={`${project.name} logo`}
                    fill
                    sizes="80px"
                    className="object-contain p-2.5"
                  />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {project.name}
                </h3>
                <p className="mt-2 line-clamp-4 text-sm text-slate-700">
                  {project.summary}
                </p>
                <span className="mt-4 text-sm font-semibold text-brand-ink group-hover:underline">
                  View on Our Ventures →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
