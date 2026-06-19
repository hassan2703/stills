export type WorkItem = {
  src: string;
  alt: string;
  caption: string;
  layout: "tall" | "wide";
};

export type AlbumFrame = {
  src: string;
  alt: string;
};

export type Album = {
  title: string;
  meta: string;
  frames: AlbumFrame[];
};

export const selectedWorks: WorkItem[] = [
  { src: "/images/work-01.jpg", alt: "Untitled 01", caption: "01 — Untitled", layout: "tall" },
  { src: "/images/work-02.jpg", alt: "Untitled 02", caption: "02 — Untitled", layout: "tall" },
  { src: "/images/work-03.jpg", alt: "Untitled 03", caption: "03 — Untitled", layout: "tall" },
  { src: "/images/work-04.jpg", alt: "Untitled 04", caption: "04 — Untitled", layout: "wide" },
  { src: "/images/work-05.jpg", alt: "Untitled 05", caption: "05 — Untitled", layout: "wide" },
];

export const albums: Album[] = [
  {
    title: "Monochrome",
    meta: "Studies in shadow and contrast · 4 frames",
    frames: [
      { src: "/images/mono-01.jpg", alt: "Monochrome 1" },
      { src: "/images/mono-02.jpg", alt: "Monochrome 2" },
      { src: "/images/mono-03.jpg", alt: "Monochrome 3" },
      { src: "/images/mono-04.jpg", alt: "Monochrome 4" },
    ],
  },
  {
    title: "Negative Space",
    meta: "Where the frame breathes · 3 frames",
    frames: [
      { src: "/images/neg-01.jpg", alt: "Negative Space 1" },
      { src: "/images/neg-02.jpg", alt: "Negative Space 2" },
      { src: "/images/neg-03.jpg", alt: "Negative Space 3" },
    ],
  },
  {
    title: "Fragments",
    meta: "Detail as the whole · 3 frames",
    frames: [
      { src: "/images/frag-01.jpg", alt: "Fragments 1" },
      { src: "/images/frag-02.jpg", alt: "Fragments 2" },
      { src: "/images/frag-03.jpg", alt: "Fragments 3" },
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const contactEmail = "hassanayman98@hotmail.com";
