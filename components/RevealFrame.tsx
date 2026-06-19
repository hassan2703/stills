"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type RevealFrameProps = {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  onImageClick?: () => void;
};

export default function RevealFrame({
  src,
  alt,
  className = "",
  caption,
  onImageClick,
}: RevealFrameProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
          } else {
            setInView(false);
            el.style.transitionDelay = "";
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const frameClass = ["frame", className, inView ? "in-view" : ""].filter(Boolean).join(" ");

  return (
    <figure ref={ref} className={frameClass}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={1600}
        onClick={onImageClick}
        style={{ cursor: onImageClick ? "zoom-in" : undefined }}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
