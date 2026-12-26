"use client";
import { useState } from "react";
import { PaperBirds } from "../components/PaperBirds";

type Status = { type: "idle" | "sending" | "success" | "error"; text: string };

const fieldClass =
  "w-full bg-transparent border-b-2 border-white/70 py-2 text-xl focus:border-coral focus:outline-none";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>({ type: "idle", text: "" });
  const sending = status.type === "sending";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus({ type: "sending", text: "" });

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        form.reset();
        setStatus({
          type: "success",
          text: "Thank you! Your message has been sent.",
        });
      } else {
        const { error } = await res.json();
        setStatus({ type: "error", text: error });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Your message could not be sent. Please try again.",
      });
    }
  }

  return (
    <section className="bg-linear-to-b from-[#0d41c0] to-ultramarine relative overflow-hidden flex-1 px-6 md:px-10 pt-32 pb-44 md:pb-60 grid gap-12 lg:grid-cols-2 content-start">
      <PaperBirds count={18} className="max-lg:hidden" />
      <h1 className="relative font-display text-[19vw] lg:text-[10vw] leading-[0.85]">
        Write to
        <br />
        Mariel
      </h1>
      <div className="relative w-full max-w-xl lg:pt-4">
        <span data-bird-origin className="absolute -left-8 bottom-0" />
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div>
            <label htmlFor="firstName" className="block font-semibold">
              Name
            </label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              autoComplete="name"
              required
              maxLength={100}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-semibold">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="message" className="block font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              maxLength={5000}
              className={fieldClass}
            />
          </div>
          {/* Spam trap: hidden from people, filled in by bots */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="leaveBlank"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="self-start bg-coral text-night text-xl font-semibold px-8 py-4 cursor-pointer hover:bg-white disabled:bg-ice disabled:cursor-wait"
          >
            {sending ? "Sending…" : "Send message"}
          </button>
        </form>
        <div role="status" className="mt-5">
          {status.text && (
            <p
              className={`p-4 ${
                status.type === "error"
                  ? "bg-white text-red-800"
                  : "bg-ice text-night"
              }`}
            >
              {status.text}
            </p>
          )}
        </div>
        {status.type === "success" && (
          <svg
            aria-hidden="true"
            viewBox="-1 -1 2 2"
            className="bird-away absolute left-24 bottom-24 w-12 h-12 pointer-events-none"
          >
            <path d="M0-1 1 .8 .12 .25Z" fill="#8fb4f2" />
            <path d="M0-1-.8 .95 .12 .25Z" fill="#f4f8ff" />
          </svg>
        )}
      </div>
    </section>
  );
}
