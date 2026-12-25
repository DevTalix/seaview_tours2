"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CurrencyToggle } from "@/components/layout/CurrencyToggle";
import { SITE_CONFIG } from "@/config/site";
import { BRAND } from "@/config/brand";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const allLinks = [...SITE_CONFIG.navLinks, ...SITE_CONFIG.secondaryNavLinks];

  return (
    <header className="sticky top-0 z-40 border-b border-border-slate bg-white/95 backdrop-blur">
      <div className="site-container flex h-[72px] items-center justify-between gap-4">
        {/* Left: Logo */}
        <Logo variant="mark" />

        {/* Center: Desktop Nav — all links visible */}
        <nav
          className="hidden items-center gap-3 xl:gap-4 lg:flex"
          aria-label="Main navigation"
        >
          {allLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] xl:text-sm font-medium text-deep-slate hover:text-brand-cyan transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Currency + BOOK NOW + Mobile toggle */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden sm:block">
            <CurrencyToggle />
          </div>

          <Link
            href="/book"
            className="btn-primary-orange hidden text-sm sm:inline-flex"
          >
            BOOK NOW
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-slate lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-over Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-deep-slate/40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <Logo variant="mark" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-slate"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <CurrencyToggle />
            </div>

            <nav className="mt-6 flex flex-col gap-1 overflow-y-auto">
              {allLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-deep-slate hover:bg-soft-mist"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto space-y-3 border-t border-border-slate pt-5">
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="btn-primary-orange w-full"
              >
                BOOK NOW
              </Link>

              {BRAND.phones.map((phone) => (
                <a
                  key={phone.intl}
                  href={`tel:${phone.intl}`}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-slate text-sm font-medium text-deep-slate"
                >
                  <Phone className="h-4 w-4 text-brand-cyan" />
                  Call {phone.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}