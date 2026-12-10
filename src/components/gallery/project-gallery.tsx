"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Collection, Project } from "@/content/portfolio";
import { MotionMark } from "@/components/illustrations/motion-mark";
import { VideoPreview } from "./video-preview";

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="size-10 sm:size-12"
      fill="none"
    >
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" />
      <path d="M19 14.5 34 24 19 33.5Z" fill="currentColor" />
    </svg>
  );
}

const shapes = {
  portrait: "aspect-[9/16]",
  square: "aspect-square",
  wide: "aspect-[2.23]",
};

export function ProjectGallery({ collection }: { collection: Collection }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const activePreview = useRef<HTMLVideoElement | null>(null);
  const [selected, setSelected] = useState<Project | "all" | null>(null);
  const { id, label, heading, projects, slots, layout, decoration } =
    collection;
  const displayed = projects.slice(0, slots);
  const placeholders = Math.max(0, slots - displayed.length);

  function open(item: Project | "all") {
    setSelected(item);
    dialog.current?.showModal();
  }

  function startPreview(button: HTMLButtonElement) {
    const video = button.querySelector("video");
    if (video) {
      if (activePreview.current && activePreview.current !== video) {
        activePreview.current.pause();
      }
      activePreview.current = video;
      void video.play().catch(() => {});
    }
  }

  function stopPreview(button: HTMLButtonElement) {
    const video = button.querySelector("video");
    if (video) {
      video.pause();
      // Keep the buffered position so re-entering a card doesn't seek again.
    }
  }

  function renderProject(project: Project) {
    return (
      <button
        key={project.title}
        type="button"
        aria-label={project.title}
        onClick={(event) => {
          stopPreview(event.currentTarget);
          open(project);
        }}
        onMouseEnter={(event) => startPreview(event.currentTarget)}
        onMouseLeave={(event) => stopPreview(event.currentTarget)}
        onFocus={(event) => startPreview(event.currentTarget)}
        onBlur={(event) => stopPreview(event.currentTarget)}
        className={`group relative grid w-full place-items-center overflow-hidden rounded-xl bg-tile ${shapes[layout]}`}
      >
        {project.image && !project.video && (
          <Image
            src={project.thumbnail ?? project.image}
            alt=""
            fill
            sizes={layout === "wide" ? "90vw" : "(max-width: 639px) 45vw, 22vw"}
            className={
              id === "graphics"
                ? "object-contain"
                : "object-cover"
            }
          />
        )}
        {project.video && (
          <VideoPreview
            src={project.preview ?? project.video}
            poster={project.image}
          />
        )}
        {project.video && (
          <span className="relative rounded-full bg-white/90 p-1 transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0">
            <PlayIcon />
          </span>
        )}
        {!project.image && !project.video && (
          <span className="p-3 text-sm font-semibold">{project.title}</span>
        )}
      </button>
    );
  }

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <h2
        id={`${id}-title`}
        className="mx-auto mb-6 flex w-fit items-center gap-2 text-center text-base font-medium sm:mb-8 sm:text-xl"
      >
        {heading}
        {decoration?.name === "motion-mark" ? (
          <MotionMark className="h-auto w-18 shrink-0 sm:w-[5.8rem]" />
        ) : (
          decoration && (
            <Image
              alt=""
              src={`/illustrations/${decoration.name}.webp`}
              width={decoration.width}
              height={decoration.height}
              className="hidden h-auto w-14 shrink-0 mix-blend-multiply sm:block"
            />
          )
        )}
      </h2>

      <div
        className={
          layout === "wide"
            ? "mx-auto max-w-[97%]"
            : "grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5"
        }
      >
        {displayed.map(renderProject)}
        {Array.from({ length: placeholders }, (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className={`grid place-items-center rounded-[0.8rem] bg-tile text-neutral-900 ${shapes[layout]}`}
          >
            {layout === "portrait" && <PlayIcon />}
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={() => open("all")}
          className="min-h-11 px-3 text-sm text-neutral-600 underline-offset-4 hover:text-black hover:underline"
        >
          More {layout === "portrait" ? "Videos" : label}
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${id}-dialog-title`}
        onClose={() => setSelected(null)}
        className="m-auto max-h-[85dvh] w-[min(90vw,42rem)] flex-col overflow-hidden rounded-2xl border border-black bg-white p-0 shadow-xl backdrop:bg-black/55 open:flex"
      >
        <div className="z-10 flex shrink-0 items-start justify-between gap-4 border-b border-neutral-200 bg-white p-5 sm:px-8">
          <h3 id={`${id}-dialog-title`} className="text-xl font-semibold">
            {selected && selected !== "all" ? selected.title : label}
          </h3>
          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              className="rounded-full border border-black px-3 py-1.5 text-sm hover:bg-lime-accent"
            >
              Close
            </button>
          </form>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain p-5 scrollbar-gutter-stable sm:p-8">
        {selected === "all" &&
          (projects.length ? (
            <ul
              className={
                id === "graphics" ? "grid grid-cols-2 gap-3" : "grid gap-2"
              }
            >
              {projects.map((project) => (
                <li key={project.title}>
                  <button
                    type="button"
                    className="h-full w-full rounded-lg bg-neutral-100 p-3 text-left transition-colors hover:bg-lime-accent"
                    onClick={() => setSelected(project)}
                  >
                    {id === "graphics" && project.image && (
                      <span className="relative mb-2 block aspect-square">
                        <Image
                          src={project.thumbnail ?? project.image}
                          alt=""
                          fill
                          sizes="(max-width: 639px) 38vw, 260px"
                          className="object-contain"
                        />
                      </span>
                    )}
                    {project.title}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-neutral-700">
              Projects will be added here soon.
            </p>
          ))}
        {selected && selected !== "all" && (
          <div className="space-y-4">
            {selected.video && (
              <video
                key={selected.video}
                className="max-h-[55dvh] w-full rounded-lg bg-black"
                controls
                playsInline
                preload="metadata"
                src={selected.video}
              />
            )}
            {selected.image && !selected.video && (
              <Image
                src={selected.image}
                loading="eager"
                alt={selected.title}
                width={900}
                height={600}
                className="max-h-[55dvh] w-full rounded-lg object-contain"
              />
            )}
            {selected.description && <p>{selected.description}</p>}
            {selected.href && (
              <a
                href={selected.href}
                className="inline-flex rounded-full bg-lime-accent px-4 py-2 font-semibold"
              >
                View project
              </a>
            )}
            <button
              type="button"
              onClick={() => setSelected("all")}
              className="block text-sm underline underline-offset-4"
            >
              All {label.toLowerCase()}
            </button>
          </div>
        )}
        </div>
      </dialog>
    </section>
  );
}
