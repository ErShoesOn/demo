import Image from "next/image";
import Link from "next/link";
import { footerNav, siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.8fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950"
              aria-label="Majestic Rentals — home"
            >
              <Image
                src="/images/main-logo-light.png"
                alt="Majestic Rentals — EV car rental company in Nepal"
                width={1280}
                height={360}
                sizes="180px"
                className="block h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-sm leading-7 text-navy-100/75">
              Majestic Rentals is an EV car rental company providing professionally
              driven electric vehicles, SUVs and 4WDs for airport transfers and
              private travel across Nepal from its base in Kathmandu.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {footerNav.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-navy-100/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Services
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {footerNav.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-navy-100/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Company
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {footerNav.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-navy-100/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-center">
          <p>© 2027 {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
