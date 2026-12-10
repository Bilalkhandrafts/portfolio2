"use client";

import Image from "next/image";
import { useState } from "react";
import type { Collection } from "@/content/portfolio";

export function UiCarousel({ collection }: { collection: Collection }) {
  const [active, setActive] = useState(0);
  const { projects } = collection;

  const project = projects[active];
  if (!project) return null;

  function move(direction: number) {
    setActive(index => (index + direction + projects.length) % projects.length);
  }

  return (
    <section id={collection.id} aria-labelledby="ui-title" className="scroll-mt-6">
      <h2 id="ui-title" className="mb-6 text-center text-base font-medium sm:mb-8 sm:text-xl">
        {collection.heading}
      </h2>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Web design projects"
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        className="mx-auto max-w-[97%] overflow-hidden rounded-2xl border border-black/10 bg-white"
      >
        <div className="relative h-96 bg-[#0b0718] sm:h-136">
          {projects.map((item, index) => (
            <div
              key={item.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${item.title}`}
              aria-hidden={index !== active}
              tabIndex={index === active ? 0 : -1}
              className={`absolute inset-0 overflow-y-auto overscroll-contain motion-safe:transition-opacity motion-safe:duration-500 focus-visible:outline-2 focus-visible:outline-lime-400 focus-visible:-outline-offset-2 ${index === active ? "z-10 opacity-100" : "invisible opacity-0"}`}
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.description ?? item.title}
                  width={1200}
                  height={item.imageHeight ?? 1000}
                  loading="eager"
                  sizes="(max-width: 639px) 90vw, 85vw"
                  className="h-auto w-full"
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 p-4 sm:p-6">
          <div aria-live="polite" aria-atomic="true">
            <p className="font-semibold">{project.title}</p>
            <p className="mt-1 text-xs text-neutral-500">Scroll the preview to explore the full design</p>
          </div>
          {project.href && (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lime-accent px-5 text-sm font-semibold hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4">
              View live site <span aria-hidden="true">↗</span>
              <span className="sr-only"> — {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
        <div className="flex items-center justify-center gap-3 border-t border-black/10 px-4 py-3">
          <button type="button" onClick={() => move(-1)} aria-label="Previous design" className="size-11 rounded-full border border-black/15 hover:bg-lime-accent">←</button>
          {projects.map((item, index) => (
            <button key={item.title} type="button" onClick={() => setActive(index)} aria-label={`Show ${item.title}`} aria-current={index === active ? "true" : undefined} className="grid size-11 place-items-center rounded-full hover:bg-neutral-100">
              <span className={`h-2 rounded-full transition-all motion-reduce:transition-none ${index === active ? "w-6 bg-black" : "w-2 bg-neutral-300"}`} />
            </button>
          ))}
          <button type="button" onClick={() => move(1)} aria-label="Next design" className="size-11 rounded-full border border-black/15 hover:bg-lime-accent">→</button>
        </div>
      </div>
    </section>
  );
}
