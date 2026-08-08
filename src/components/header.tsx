"use client";

import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { pages, socialLinks } from "@/lib/navigation";

/**
 * Font Awesome v3 injects `.svg-inline--fa { height: 1em; width: var(--fa-width, 1.25em) }`
 * into <head> at runtime, after Tailwind's stylesheet. Same specificity as `h-8`,
 * so it wins on source order and height/width utilities are ignored. Size it the
 * way FA intends instead: font-size drives height, --fa-width squares it off.
 */
const faSize = "text-xl [--fa-width:1em] sm:text-2xl";

const iconStyles =
  "flex items-center justify-center text-[#665F57] transition-opacity duration-200 hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#665F57]";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.documentElement.classList.add("menu-open");
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.classList.remove("menu-open");
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-height)] w-full bg-[#F4EFE8] px-5 sm:px-6 md:px-8">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between">
        <Link
          href="/"
          aria-label="Woolenlillies — home"
          className="flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#665F57] sm:gap-3"
        >
          <Image
            src="/logo-b.svg"
            alt=""
            width={32}
            height={32}
            className="h-7 w-7 sm:h-8 sm:w-8"
          />

          <span className="dm-serif-display text-xl text-black sm:text-2xl">
            Woolenlillies
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-5">
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Woolenlillies on Facebook"
            className={iconStyles}
          >
            <FontAwesomeIcon icon={faFacebook} className={faSize} />
          </a>

          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Woolenlillies on Instagram"
            className={iconStyles}
          >
            <FontAwesomeIcon icon={faInstagram} className={faSize} />
          </a>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-label="Menu"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={`${iconStyles} ${menuOpen ? "opacity-60" : ""}`}
            >
              <Image
                src="/icons/menu.svg"
                alt=""
                width={32}
                height={32}
                className="h-5 w-5 opacity-95 sm:h-6 sm:w-6"
              />
            </button>

            {menuOpen && (
              <>
                {/* Covers everything below the header; the opaque panel sits on
                    top of it, so this works at any panel height. */}
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="fixed inset-x-0 bottom-0 top-[var(--header-height)] bg-[#3C3C3B]/25 md:hidden"
                />

                <nav
                  aria-label="Site"
                  className="menu-panel fixed inset-x-0 top-[var(--header-height)] max-h-[calc(100svh-var(--header-height))] overflow-y-auto bg-[#F4EFE8] py-4 shadow-[0_16px_40px_-8px_rgba(60,60,59,0.22)] md:absolute md:inset-x-auto md:right-0 md:top-[calc(100%+1rem)] md:max-h-none md:w-56 md:overflow-visible md:py-3 md:ring-1 md:ring-[#3C3C3B]/8"
                >
                  {pages.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={() => setMenuOpen(false)}
                      className="block border-l-2 border-transparent px-6 py-4 text-lg text-[#3C3C3B] transition-colors duration-200 hover:border-[#8B987F] hover:bg-[#A8B89A]/25 md:py-3 md:text-[0.9375rem]"
                    >
                      {page.label}
                    </Link>
                  ))}
                </nav>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
