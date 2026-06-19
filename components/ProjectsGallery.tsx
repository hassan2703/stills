"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import RevealFrame from "@/components/RevealFrame";
import { albums } from "@/lib/content";

type LightboxImage = {
  src: string;
  alt: string;
};

export default function ProjectsGallery() {
  const [openAlbums, setOpenAlbums] = useState<Record<number, boolean>>({});
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const toggleAlbum = (index: number) => {
    setOpenAlbums((prev) => {
      const nextOpen = !prev[index];
      if (!nextOpen) {
        document
          .querySelectorAll(`[data-album="${index}"] .frame`)
          .forEach((frame) => {
            frame.classList.remove("in-view");
            (frame as HTMLElement).style.transitionDelay = "";
          });
      }
      return { ...prev, [index]: nextOpen };
    });
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (!lightbox) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightbox, closeLightbox]);

  return (
    <>
      {albums.map((album, index) => (
        <section
          key={album.title}
          className={`album${openAlbums[index] ? " open" : ""}`}
          data-album={index}
        >
          <button
            type="button"
            className="album-head"
            aria-expanded={openAlbums[index] ?? false}
            onClick={() => toggleAlbum(index)}
          >
            <h2>{album.title}</h2>
            <span className="album-meta">{album.meta}</span>
          </button>
          <div className="album-grid">
            {album.frames.map((frame) => (
              <RevealFrame
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                onImageClick={() => setLightbox(frame)}
              />
            ))}
          </div>
        </section>
      ))}

      <div
        className="lightbox"
        aria-hidden={lightbox ? "false" : "true"}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close"
          onClick={closeLightbox}
        >
          ×
        </button>
        {lightbox ? (
          <Image
            src={lightbox.src}
            alt={lightbox.alt}
            width={1600}
            height={1200}
            onClick={(e) => e.stopPropagation()}
          />
        ) : null}
      </div>
    </>
  );
}
