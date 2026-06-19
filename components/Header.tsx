"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/content";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" onClick={() => setNavOpen(false)}>
        STILLS
      </Link>
      <button
        type="button"
        className="nav-toggle"
        aria-label="Menu"
        aria-expanded={navOpen}
        onClick={() => setNavOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav className={`site-nav${navOpen ? " open" : ""}`}>
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={isActive(pathname, href) ? "is-active" : undefined}
            onClick={() => setNavOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
