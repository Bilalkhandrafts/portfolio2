"use client";

import { useEffect, useRef } from "react";
import "./about-dialog.css";

const toolkit = ["After Effects", "Premiere Pro", "Figma", "Photoshop", "Gen AI workflows"];

export function AboutDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);

  function restoreScrolling() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
  }

  useEffect(() => restoreScrolling, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function fitToViewport() {
      if (!dialog?.open) return;
      const availableHeight = (window.visualViewport?.height ?? window.innerHeight) - 48;
      const scale = Math.min(1, availableHeight / dialog.offsetHeight);
      dialog.style.setProperty("--about-scale", String(scale));
    }

    const observer = new ResizeObserver(fitToViewport);
    observer.observe(dialog);
    window.addEventListener("resize", fitToViewport);
    window.visualViewport?.addEventListener("resize", fitToViewport);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fitToViewport);
      window.visualViewport?.removeEventListener("resize", fitToViewport);
    };
  }, []);

  function openAbout() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    previousOverflow.current = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }

  return (
    <>
      <button type="button" className="about-trigger" onClick={openAbout} aria-haspopup="dialog">
        About
      </button>
      <dialog
        ref={dialogRef}
        className="about-dialog"
        aria-labelledby="about-title"
        onClose={restoreScrolling}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
              event.currentTarget.close();
            }
          }
        }}
      >
        <div className="about-content">
          <div className="about-topline">
            <p className="about-label">About Bilal</p>
            <button type="button" className="about-close" aria-label="Close About Bilal" onClick={() => dialogRef.current?.close()} autoFocus>
              <span aria-hidden="true" />
            </button>
          </div>
          <h2 id="about-title" className="about-title">
            I turn ideas into visuals<br className="about-title-break" /> that make brands <span>stand out.</span>
          </h2>
          <div className="about-experience">
            <section className="about-card" aria-labelledby="about-current">
              <h3 id="about-current" className="about-eyebrow">Currently</h3>
              <p className="about-role">Visual Designer · Wrathcode</p>
              <p className="about-description">Building digital experiences,<br /> brand visuals and motion-led content for technology and Web3 brands.</p>
            </section>
            <section className="about-card" aria-labelledby="about-previous">
              <h3 id="about-previous" className="about-eyebrow">Previously</h3>
              <p className="about-role">Blackcoffee Media</p>
              <p className="about-description">Created <strong>700+</strong> social creatives,<br /> ad campaigns, videos and motion content for 20+ brands.</p>
            </section>
          </div>
          <section className="about-toolkit" aria-labelledby="about-toolkit-title">
            <h3 id="about-toolkit-title" className="about-eyebrow">Toolkit</h3>
            <ul className="about-tools">
              {toolkit.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </section>
        </div>
      </dialog>
    </>
  );
}
