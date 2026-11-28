import { ArrowLeft } from "lucide-react";

/**
 * "← Startsidan" next to the logo in the menus of /foralder, /spelare, /ledare and /styrelse, so it's clear how to
 * get back to the welcome page (the logo links there too, but nothing says so).
 * `className` sets the page's own look (rounded on the parent pages, square on /spelare).
 */
const HomeLink = ({ className = "rounded-full" }: { className?: string }) => (
  <a
    href="/"
    className={`inline-flex items-center gap-1.5 border border-white/25 px-2.5 py-1 text-xs font-semibold text-white/85 transition hover:border-white hover:bg-white/10 hover:text-white sm:px-3 sm:text-sm ${className}`}
  >
    <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
    Startsidan
  </a>
);

export default HomeLink;
