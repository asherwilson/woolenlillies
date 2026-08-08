import type { ReactNode } from "react";

interface PageShellProps {
  title: string;
  intro?: string;
  children?: ReactNode;
}

/**
 * Shared frame for every inner page, so headings and spacing stay consistent
 * with the homepage sections as real content gets filled in.
 */
export default function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="dm-serif-display text-3xl text-[#3C3C3B] sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {intro && (
          <p className="mt-5 text-base leading-relaxed text-[#3C3C3B] sm:mt-6 sm:text-lg">
            {intro}
          </p>
        )}
      </div>

      {children && <div className="mx-auto mt-12 max-w-5xl">{children}</div>}
    </section>
  );
}
