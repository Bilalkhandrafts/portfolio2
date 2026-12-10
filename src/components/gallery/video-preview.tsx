"use client";

import { useEffect, useRef, useState } from "react";

export function VideoPreview({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // Warm the small preview before the visitor scrolls to the card.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
      } else {
        video.pause();
      }
    }, { rootMargin: "400px" });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover"
      src={nearby ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={nearby ? "auto" : "none"}
    />
  );
}
