import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import HomeLink from "./HomeLink";

export type NavItem = { href: string; label: string };
/** Several items under one label: a dropdown on desktop, a headed group in the mobile panel. */
export type NavGroup = { label: string; items: NavItem[] };
export type NavEntry = NavItem | NavGroup;

const isGroup = (entry: NavEntry): entry is NavGroup => "items" in entry;

const MOBILE_LINK = "flex items-center gap-1.5 rounded-lg px-2 py-3 transition hover:bg-white/10 hover:text-white";

const external = (href: string) => href.startsWith("http");

const Link = ({ item, className, onPick }: { item: NavItem; className: string; onPick?: () => void }) => (
  <a
    href={item.href}
    onClick={onPick}
    {...(external(item.href) ? { target: "_blank", rel: "noopener" } : {})}
    className={className}
  >
    {item.label}
    {external(item.href) && <ArrowUpRight className="h-4 w-4" />}
  </a>
);

/** Desktop dropdown for a NavGroup. Opens on click; closes on a pick, Escape, a click outside or tabbing out. */
const GroupMenu = ({ group }: { group: NavGroup }) => {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onFocus = (e: FocusEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  return (
    <li ref={root} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className={`flex items-center gap-1 transition hover:text-white ${open ? "text-white" : ""}`}
      >
        {group.label} <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          id={id}
          className="absolute left-1/2 top-full mt-4 w-52 -translate-x-1/2 overflow-hidden rounded-2xl bg-wine-900/95 p-2 shadow-xl ring-1 ring-white/10 backdrop-blur"
        >
          {group.items.map((item) => (
            <li key={item.href}>
              <Link
                item={item}
                onPick={() => setOpen(false)}
                className="flex items-center gap-1 rounded-xl px-4 py-2.5 text-white/85 transition hover:bg-white/10 hover:text-white"
              />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

/**
 * The menu for a page with a wine-red hero (/ledare, /styrelse), in the same style as the welcome page's menu:
 * transparent over the hero, solid once you scroll. `items` are the page's sections (a NavGroup puts several under one label), `cta` the button on the right.
 * On mobile the items open in a panel.
 */
const PageNav = ({ items, cta, label }: { items: NavEntry[]; cta: ReactNode; label: string }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        scrolled || open ? "bg-wine-900/95 shadow-lg backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label={label}>
        <div className="flex shrink-0 items-center gap-3">
          <a href="/" aria-label="BK50 startsida" className="flex items-center">
            <img src="/bk50-logo.png" alt="" className="h-9 w-auto" />
          </a>
          <HomeLink />
        </div>
        <ul className="hidden items-center gap-5 text-sm font-medium text-white/80 lg:flex">
          {items.map((entry) =>
            isGroup(entry) ? (
              <GroupMenu key={entry.label} group={entry} />
            ) : (
              <li key={entry.href}>
                <Link item={entry} className="inline-flex items-center gap-1 transition hover:text-white" />
              </li>
            ),
          )}
        </ul>
        <div className="flex items-center gap-2">
          {cta}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="sidmeny"
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            className="-mr-2 rounded-lg p-2 transition hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul
          id="sidmeny"
          className="container-page grid max-h-[calc(100dvh-4rem)] gap-1 overflow-y-auto border-t border-white/10 pb-4 pt-2 text-lg font-semibold lg:hidden"
        >
          {items.map((entry) =>
            isGroup(entry) ? (
              <li key={entry.label}>
                <p className="mt-2 border-t border-white/10 px-2 pb-1 pt-4 text-xs font-semibold uppercase tracking-widest text-white/50">
                  {entry.label}
                </p>
                <ul className="grid gap-1">
                  {entry.items.map((item) => (
                    <li key={item.href}>
                      <Link item={item} onPick={close} className={MOBILE_LINK} />
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={entry.href}>
                <Link item={entry} onPick={close} className={MOBILE_LINK} />
              </li>
            ),
          )}
        </ul>
      )}
    </header>
  );
};

export default PageNav;
