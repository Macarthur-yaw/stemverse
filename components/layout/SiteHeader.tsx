"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { buttonClasses } from "@/components/ui/Button";
import { headerCta, nav, type NavItem, type NavLink } from "@/content/site";
import { whatsappUrl } from "@/lib/links";

const isGroup = (item: NavItem): item is { label: string; children: NavLink[] } => "children" in item;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // On the home page the header sits over the dark hero until the page scrolls.
  const overHero = pathname === "/" && !scrolled && !open;

  return (
    <header
      data-over-hero={overHero || undefined}
      className={`group/header fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        overHero ? "border-b border-transparent bg-transparent" : open ? "border-b border-line bg-paper" : "border-b border-line bg-white/90 backdrop-blur-md"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-none focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center gap-4 px-5 sm:px-8">
        <Link href="/" className="group shrink-0 rounded-none" aria-label="StemVerse home">
          <Logo tone={overHero ? "dark" : "light"} />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              isGroup(item) ? (
                <li key={item.label}>
                  <Dropdown label={item.label} items={item.children} isActive={isActive} light={overHero} />
                </li>
              ) : (
                <li key={item.href}>
                  <DesktopLink href={item.href} active={isActive(item.href)} light={overHero}>
                    {item.label}
                  </DesktopLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <Link href={headerCta.href} className={buttonClasses("primary", "md")}>
            {headerCta.label}
          </Link>
        </div>

        <button
          type="button"
          className={`ml-auto inline-flex size-11 items-center justify-center rounded-none transition-colors lg:hidden ${
            overHero ? "text-white hover:bg-white/10" : "text-navy hover:bg-soft"
          }`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-line transition-[grid-template-rows,border-color] duration-400 ease-out-soft lg:hidden ${
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr] border-transparent"
        }`}
        inert={!open}
      >
        <div className="min-h-0 overflow-y-auto" style={{ maxHeight: "calc(100dvh - 4.5rem)" }}>
          <nav aria-label="Mobile" className="px-4 pb-6 pt-2 sm:px-6">
            <ul className="divide-y divide-line">
              {nav.map((item, i) => (
                <li
                  key={item.label}
                  className={`transition duration-500 ease-out-soft ${open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
                  style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                >
                  {isGroup(item) ? (
                    <div className="py-2">
                      <p className="flex min-h-10 items-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand">
                        {item.label}
                      </p>
                      <ul className="grid gap-1 pb-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <MobileLink href={child.href} active={isActive(child.href)} sub={child.description}>
                              {child.label}
                            </MobileLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <MobileLink href={item.href} active={isActive(item.href)}>
                      {item.label}
                    </MobileLink>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href={headerCta.href} className={buttonClasses("primary", "lg")}>
                {headerCta.label}
              </Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg", "", { arrow: false })}>
                <WhatsAppIcon className="size-5 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

function DesktopLink({
  href,
  active,
  light,
  children,
}: {
  href: string;
  active: boolean;
  light: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative inline-flex min-h-10 items-center rounded-none px-3 text-sm transition-colors ${
        light ? (active ? "text-white" : "text-white/75 hover:text-white") : active ? "text-navy" : "text-body hover:text-navy"
      }`}
    >
      {children}
      <span
        aria-hidden
        className={`absolute inset-x-3 bottom-1 h-px origin-left bg-brand transition-transform duration-300 ease-out-soft ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </Link>
  );
}

function MobileLink({
  href,
  active,
  sub,
  children,
}: {
  href: string;
  active: boolean;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-12 flex-col justify-center rounded-none ${sub ? "px-3 py-2 hover:bg-soft" : ""} ${
        active ? "text-brand" : "text-navy"
      }`}
    >
      <span className="font-display text-lg font-semibold">{children}</span>
      {sub && <span className="text-xs text-muted">{sub}</span>}
    </Link>
  );
}

/** Desktop "Programmes" menu: opens on hover or click, closes on outside click or Escape. */
function Dropdown({
  label,
  items,
  isActive,
  light,
}: {
  label: string;
  items: NavLink[];
  isActive: (href: string) => boolean;
  light: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const groupActive = items.some((i) => isActive(i.href));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 120);
      }}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex min-h-10 items-center gap-1 rounded-none px-3 text-sm transition-colors ${
          light
            ? groupActive || open ? "text-white" : "text-white/75 hover:text-white"
            : groupActive || open ? "text-navy" : "text-body hover:text-navy"
        }`}
      >
        {label}
        <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <div
        className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2 transition duration-200 ease-out-soft ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="rounded-none border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgb(16_24_40/0.3)]">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="block rounded-none px-3 py-2.5 transition-colors hover:bg-paper"
              >
                <span className={`block text-sm font-medium ${isActive(item.href) ? "text-brand" : "text-navy"}`}>
                  {item.label}
                </span>
                {item.description && <span className="mt-0.5 block text-xs text-muted">{item.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
