import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { email, legalLinks, sitemap, socialLinks } from "@/lib/navigation";

const linkStyles =
  "text-sm text-[#665F57] underline-offset-4 transition-colors duration-300 hover:text-[#3C3C3B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#665F57]";

const socialStyles =
  "flex items-center justify-center text-[#665F57] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#3C3C3B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#665F57]";

export default function Footer() {
  return (
    <footer className="w-full px-6 pb-12 pt-8 text-[#3C3C3B] sm:px-8 md:px-12 md:pb-16 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
        <div>
          <Link
            href="/"
            aria-label="Woolenlillies — home"
            className="flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-70 sm:gap-3"
          >
            <Image
              src="/logo-b.svg"
              alt=""
              width={32}
              height={32}
              className="h-7 w-7 sm:h-8 sm:w-8"
            />

            <span className="dm-serif-display text-xl text-[#3C3C3B] sm:text-2xl">
              Woolenlillies
            </span>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#3C3C3B]">
            Handmade creations inspired by nature, thoughtful design, and the
            simple comforts of home.
          </p>

          <div className="mt-6 flex items-center gap-5">
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woolenlillies on Facebook"
              className={socialStyles}
            >
              <FontAwesomeIcon icon={faFacebook} className="h-5 w-5" />
            </a>

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woolenlillies on Instagram"
              className={socialStyles}
            >
              <FontAwesomeIcon icon={faInstagram} className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav
          aria-label="Sitemap"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12 md:gap-16"
        >
          {sitemap.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-medium uppercase tracking-wider text-[#665F57]">
                {column.heading}
              </h3>

              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkStyles}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-16 max-w-xl text-center md:mt-24">
        <a
          href={`mailto:${email}`}
          className="inline-block text-base font-medium text-[#8B987F] underline-offset-4 transition-colors duration-300 hover:text-[#3C3C3B] hover:underline"
        >
          {email}
        </a>

        <p className="mt-4 text-base leading-relaxed text-[#3C3C3B]">
          Join the Woolenlillies community for new collections and updates.
        </p>
      </div>

      {/* Stacked and centred on mobile; copyright left / legal right on one
          line from md up. `order` flips them so mobile keeps legal on top. */}
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center gap-4 md:mt-16 md:flex-row md:justify-between md:gap-6">
        <p className="order-2 text-xs tracking-wide text-[#665F57]/80 md:order-1">
          © {new Date().getFullYear()} Woolenlillies. All rights reserved.
        </p>

        <ul className="order-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:order-2">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkStyles}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
