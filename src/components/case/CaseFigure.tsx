"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useLenis } from "lenis/react";
import type { CaseImage } from "@/content/case-data";
import { AsciiImage } from "@/components/sections/AsciiImage";
import { IconButton } from "@/components/ui/SplitButton";
import { cn } from "@/lib/utils";

/** So lange steht das ASCII-Raster, bevor es in die Aufnahme überblendet. */
const DEVELOP_DELAY = 600;

/**
 * Aufnahme mit Vergrößerung. Auf der Startseite deckt der Mauszeiger das Bild hinter dem
 * ASCII-Raster auf, hier übernimmt das der Bildlauf, weil die Aufnahmen Belege sind.
 */
export function CaseFigure({ image }: { image: CaseImage }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const inView = useInView(triggerRef, { once: true, amount: 0.25 });
  const [loaded, setLoaded] = useState(false);
  const [developed, setDeveloped] = useState(false);
  const [open, setOpen] = useState(false);
  const { ascii } = image;

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  useEffect(() => {
    if (!inView || !loaded) return;
    const timer = setTimeout(() => setDeveloped(true), DEVELOP_DELAY);
    return () => clearTimeout(timer);
  }, [inView, loaded]);

  const close = () => {
    setOpen(false);
    // Solange der Dialog modal offen ist, nimmt der Auslöser keinen Fokus an.
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };

  return (
    <figure>
      <button
        ref={triggerRef}
        type="button"
        data-active={developed}
        aria-haspopup="dialog"
        aria-label={`${image.caption} – vergrößern`}
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent focus-visible:outline-solid"
        style={{ aspectRatio: image.width / image.height }}
      >
        {ascii && (
          <AsciiImage
            cells={ascii.cells}
            levels={ascii.levels}
            cols={ascii.cols}
            rows={ascii.rows}
            aspect={ascii.aspect}
            revealOnHover
            className="absolute inset-0 motion-reduce:hidden"
          />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={cn(
            "absolute inset-0 size-full object-cover",
            ascii &&
              "opacity-0 transition-opacity duration-500 ease-out group-data-[active=true]:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none"
          )}
        />
        <span
          aria-hidden="true"
          className="rounded-4 text-caption-10 absolute right-8 bottom-8 bg-black px-8 py-6 font-mono leading-none text-white uppercase ring-1 ring-white/25 transition-colors group-hover:bg-white group-hover:text-black"
        >
          Vergrößern
        </span>
      </button>
      <figcaption className="text-caption-10 mt-12 font-mono text-white/70 uppercase">
        {image.caption}
      </figcaption>
      {open && <ImageDialog image={image} onClose={close} />}
    </figure>
  );
}

function ImageDialog({ image, onClose }: { image: CaseImage; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  // Auf schmalen Bildschirmen wäre die eingepasste Aufnahme unlesbar.
  const [fit, setFit] = useState(() => window.innerWidth >= 1024);

  useEffect(() => {
    const dialog = dialogRef.current;
    lenis?.stop();
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      dialog?.close();
      lenis?.start();
    };
  }, [lenis]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={image.caption}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-none w-full max-w-none bg-transparent p-16 text-white opacity-100 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] starting:scale-95 starting:opacity-0 backdrop:bg-black-deep/85 backdrop:backdrop-blur-sm motion-reduce:transition-none lg:w-fit lg:max-w-[calc(100vw-96px)]"
    >
      <div className="flex max-h-[calc(100svh-32px)] flex-col gap-12">
        <div className="flex items-center justify-between gap-16">
          <button
            type="button"
            onClick={() => setFit((prev) => !prev)}
            className="text-caption-10 cursor-pointer py-8 font-mono uppercase underline decoration-dashed decoration-from-font underline-offset-3"
          >
            {fit ? "Originalgröße" : "Einpassen"}
          </button>
          <IconButton
            label="Schließen"
            icon="✕"
            hideLabel
            size="sm"
            variant="light"
            onClick={onClose}
          />
        </div>
        <div
          tabIndex={0}
          role="group"
          aria-label="Bildausschnitt, verschiebbar"
          data-lenis-prevent
          className="rounded-4 min-h-0 overflow-auto overscroll-contain bg-black"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className={cn(
              fit
                ? "mx-auto h-auto max-h-[calc(100svh-140px)] w-auto max-w-full"
                : "max-w-none"
            )}
          />
        </div>
        <p className="text-caption-10 text-ghost-grey font-mono uppercase">{image.caption}</p>
      </div>
    </dialog>
  );
}
