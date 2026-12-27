"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { mainNav, whatsappHref } from "@/data/site";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [heliOpen, setHeliOpen] = useState(false);
  const [mobileHeliOpen, setMobileHeliOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heliRef = useRef<HTMLDivElement>(null);
  const overHero = pathname === "/";
  const transparentOverHero = overHero && !scrolled;
  const whatsapp = whatsappHref();

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, [pathname]);

  useEffect(() => {
    if (!heliOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHeliOpen(false);
    };
    const onPointerDown = (event: MouseEvent) => {
      if (!heliRef.current?.contains(event.target as Node)) setHeliOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [heliOpen]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className={overHero ? "sticky top-0 z-50 -mb-[4.5rem]" : "sticky top-0 z-50"}>
      <div
        className={
          transparentOverHero
            ? "relative"
            : "relative border-b border-navy-100/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
        }
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center justify-center h-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4"
            aria-label="Majestic Rentals — home"
          >
            <Image
              src={
                transparentOverHero
                  ? "/images/main-logo-light.png"
                  : "/images/main-logo.png"
              }
              alt="Majestic Rentals — premium professionally-driven car rentals in Nepal"
              width={1280}
              height={360}
              sizes="180px"
              className="block h-12 w-auto object-contain"
              priority
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {mainNav.map((item) => {
              const active = item.children
                ? isActivePath(pathname, item.href) ||
                  item.children.some((child) => isActivePath(pathname, child.href))
                : isActivePath(pathname, item.href);
              const linkClass = `relative rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
                transparentOverHero
                  ? active
                    ? "text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                  : active
                    ? "text-navy-950"
                    : "text-slate-600 hover:bg-navy-50 hover:text-navy-950"
              }`;

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    ref={heliRef}
                    className="relative"
                    onMouseEnter={() => setHeliOpen(true)}
                    onMouseLeave={() => setHeliOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={linkClass}
                      >
                        {item.label}
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400"
                          />
                        ) : null}
                      </Link>
                      <button
                        type="button"
                        aria-label={`${heliOpen ? "Close" : "Open"} ${item.label} menu`}
                        aria-expanded={heliOpen}
                        aria-controls="helicopter-dropdown"
                        onClick={() => setHeliOpen((current) => !current)}
                        className={`rounded-full p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                          transparentOverHero
                            ? "text-white/85 hover:bg-white/10 hover:text-white"
                            : "text-slate-600 hover:bg-navy-50 hover:text-navy-950"
                        }`}
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${heliOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {heliOpen ? (
                      <div
                        id="helicopter-dropdown"
                        className="absolute left-0 top-full z-50 w-72 pt-2"
                      >
                        <ul className="rounded-2xl border border-navy-100 bg-white p-2 shadow-2xl shadow-navy-950/15">
                          {item.children.map((child) => {
                            const childActive = isActivePath(pathname, child.href);
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  aria-current={childActive ? "page" : undefined}
                                  onClick={() => setHeliOpen(false)}
                                  className={`block rounded-xl px-3 py-2.5 transition-colors ${
                                    childActive
                                      ? "bg-navy-50 text-navy-950"
                                      : "text-navy-900 hover:bg-navy-50"
                                  }`}
                                >
                                  <span className="block text-[13px] font-bold">
                                    {child.label}
                                  </span>
                                  {child.description ? (
                                    <span className="mt-0.5 block text-xs leading-5 text-slate-600">
                                      {child.description}
                                    </span>
                                  ) : null}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={linkClass}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Get a Quote
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 xl:hidden ${
                transparentOverHero
                  ? "border-white/45 text-white hover:bg-white/10"
                  : "border-navy-200 text-navy-950 hover:bg-navy-50"
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-navy-100 bg-white shadow-2xl shadow-navy-950/10 xl:hidden ${
            open ? "block" : "hidden"
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-5 py-5 sm:px-8"
          >
            <ul className="divide-y divide-navy-100">
              {mainNav.map((item) => {
                const active = item.children
                  ? isActivePath(pathname, item.href) ||
                    item.children.some((child) => isActivePath(pathname, child.href))
                  : isActivePath(pathname, item.href);

                if (item.children) {
                  const expanded = mobileHeliOpen || active;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => setMobileHeliOpen((current) => !current)}
                        aria-expanded={expanded}
                        aria-controls="mobile-helicopter-menu"
                        className={`flex w-full items-center justify-between py-3.5 text-left text-[0.95rem] font-semibold ${
                          active ? "text-gold-700" : "text-navy-950"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 text-navy-300 transition-transform ${expanded ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      {expanded ? (
                        <ul
                          id="mobile-helicopter-menu"
                          className="divide-y divide-navy-100 border-t border-navy-100 pb-2 pl-4"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpen(false)}
                                aria-current={
                                  isActivePath(pathname, child.href)
                                    ? "page"
                                    : undefined
                                }
                                className={`block py-3 text-sm font-semibold ${
                                  isActivePath(pathname, child.href)
                                    ? "text-gold-700"
                                    : "text-navy-800"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-3.5 text-[0.95rem] font-semibold ${
                        active ? "text-gold-700" : "text-navy-950"
                      }`}
                    >
                      {item.label}
                      <ArrowRight
                        className="h-4 w-4 text-navy-300"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 grid gap-2">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="lg"
                className="w-full"
              >
                Send an Inquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              {whatsapp ? (
                <ButtonLink
                  href={whatsapp}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </ButtonLink>
              ) : null}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
