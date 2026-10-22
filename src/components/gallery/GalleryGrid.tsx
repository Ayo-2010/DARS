"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { gallery, type GalleryCategory } from "@/data/gallery";

type Filter = GalleryCategory | "All";

const categories: Filter[] = [
  "All",
  "Campus",
  "Morning School",
  "Evening Madrasah",
  "Details",
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  );

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () =>
      setActiveIndex((index) =>
        index === null ? null : (index + 1) % items.length,
      ),
    [items.length],
  );
  const previous = useCallback(
    () =>
      setActiveIndex((index) =>
        index === null ? null : (index - 1 + items.length) % items.length,
      ),
    [items.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [activeIndex, close, next, previous]);

  const active = activeIndex === null ? null : items[activeIndex];

  return (
    <div className="gallery">
      <div className="gallery__filters" role="group" aria-label="Filter gallery">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={filter === category ? "is-active" : undefined}
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              setActiveIndex(null);
            }}
          >
            {category}
            <span>
              {category === "All"
                ? gallery.length
                : gallery.filter((item) => item.category === category).length}
            </span>
          </button>
        ))}
      </div>

      <div className="gallery__grid">
        {items.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`gallery-card gallery-card--${item.size ?? "standard"}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image: ${item.caption}`}
          >
            <span className="gallery-card__image">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
              />
            </span>
            <span className="gallery-card__meta">
              <span>{item.category}</span>
              <strong>{item.caption}</strong>
            </span>
            <span className="gallery-card__hover" aria-hidden="true">
              <span>View</span>
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button type="button" className="lightbox__close" onClick={close}>
            <X size={22} aria-hidden="true" />
            <span className="sr-only">Close image</span>
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={previous}
          >
            <ArrowLeft size={20} aria-hidden="true" />
            <span className="sr-only">Previous image</span>
          </button>
          <figure className="lightbox__figure">
            <div className="lightbox__image">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="92vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <figcaption>
              <span>{active.category}</span>
              {active.caption}
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={next}
          >
            <ArrowRight size={20} aria-hidden="true" />
            <span className="sr-only">Next image</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
