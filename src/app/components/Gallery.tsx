"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Artwork } from "../data/artworks";

const SWIPE_DISTANCE = 50;

function Caption({ art }: { art: Artwork }) {
  const details = [art.year, art.medium, art.size].filter(Boolean).join(" · ");
  if (!art.title && !details) return null;

  return (
    <>
      {art.title && <p className="font-display text-3xl">{art.title}</p>}
      {details && <p className="mt-1">{details}</p>}
    </>
  );
}

export function Gallery({ artworks }: { artworks: Artwork[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isOpen = index !== null;
  const current = isOpen ? artworks[index] : null;

  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.showModal();
    // Stop the page behind from scrolling while a painting is open.
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function move(step: number) {
    setIndex((i) =>
      i === null ? i : (i + step + artworks.length) % artworks.length,
    );
  }

  function close() {
    dialogRef.current?.close();
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || e.touches.length > 0) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  const buttonClass =
    "min-w-11 min-h-11 px-3 rounded hover:underline underline-offset-4 cursor-pointer";

  return (
    <>
      <div>
        {artworks.map((art, i) => (
          <section
            key={art.src}
            style={{ background: art.wall, color: art.ink }}
            className={`wide:min-h-svh flex px-6 md:px-[8vw] py-16 first:pt-32 wide:pt-24 last:pb-[max(12rem,20vw)] items-center ${
              i % 2 === 0 ? "justify-start" : "justify-end"
            } last:justify-center`}
          >
            <figure
              // As large as fits: the full width, or most of the screen's height.
              style={{
                width: `min(100%, ${((86 * art.width) / art.height).toFixed(1)}svh)`,
              }}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Enlarge: ${art.title ?? art.alt}`}
                className="block w-full cursor-zoom-in"
              >
                <Image
                  src={art.src}
                  alt={art.alt}
                  width={art.width}
                  height={art.height}
                  priority={i === 0}
                  sizes="(min-width: 768px) 80vw, 100vw"
                  className="w-full h-auto"
                />
              </button>
              <figcaption className="mt-5 empty:hidden">
                <Caption art={art} />
              </figcaption>
            </figure>
          </section>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Enlarged painting"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => {
          // Ignore pinch gestures so visitors can still zoom in.
          touchStart.current =
            e.touches.length === 1
              ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
              : null;
        }}
        onTouchEnd={handleTouchEnd}
        className="m-0 w-screen h-dvh max-w-none max-h-none"
        style={{ background: current?.wall, color: current?.ink }}
      >
        {current && (
          <div className="h-full flex flex-col p-4 gap-4">
            <div className="flex justify-end">
              <button type="button" onClick={close} className={buttonClass}>
                Close
              </button>
            </div>
            <div className="relative flex-1 min-h-0">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="text-center empty:hidden">
              <Caption art={current} />
            </div>
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => move(-1)}
                className={buttonClass}
              >
                Previous
              </button>
              <p aria-live="polite" className="tabular-nums">
                {index! + 1} of {artworks.length}
              </p>
              <button
                type="button"
                onClick={() => move(1)}
                className={buttonClass}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
