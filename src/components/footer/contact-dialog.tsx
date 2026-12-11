"use client";

import { useEffect, useRef } from "react";
import { contact } from "@/content/portfolio";
import "./contact-dialog.css";

export function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);

  function restoreScrolling() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
  }

  useEffect(() => restoreScrolling, []);

  return (
    <>
      <button
        type="button"
        className="contact-button"
        aria-haspopup="dialog"
        onClick={() => {
          if (!dialogRef.current || dialogRef.current.open) return;
          previousOverflow.current = document.body.style.overflow;
          dialogRef.current.showModal();
          document.body.style.overflow = "hidden";
        }}
      >
        Contact me
      </button>
      <dialog
        ref={dialogRef}
        className="contact-dialog"
        aria-labelledby="contact-dialog-title"
        aria-describedby="contact-dialog-description"
        onClose={restoreScrolling}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="contact-dialog-topline">
          <p className="contact-dialog-label">Contact me</p>
          <button
            type="button"
            className="contact-dialog-close"
            aria-label="Close contact popup"
            onClick={() => dialogRef.current?.close()}
            autoFocus
          >
            <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="m7 7 18 18M25 7 7 25" />
            </svg>
          </button>
        </div>
        <h2 id="contact-dialog-title">Let’s work together.</h2>
        <p id="contact-dialog-description" className="contact-dialog-description">
          Have a project in mind? I’d love to hear about it.
        </p>
        <div className="contact-dialog-actions">
          <a className="contact-dialog-phone" href={`tel:${contact.telephone}`}>{contact.phone}</a>
          <a
            className="contact-dialog-email"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Compose an email to ${contact.email} in Gmail (opens in a new tab)`}
          ><span>{contact.email}</span><span aria-hidden="true">↗</span></a>
        </div>
      </dialog>
    </>
  );
}
