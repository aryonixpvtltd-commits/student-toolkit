"use client";

import { BookOpenCheck, Menu, X } from "lucide-react";
import { useState } from "react";
import { LinkButton } from "./Button";

const navItems = [
  ["Tools", "#tools"],
  ["Trust", "#trust"],
  ["FAQ", "#faq"],
  ["About", "#about"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass sticky top-3 z-20 rounded-2xl px-4 py-4">
      <div className="flex items-center justify-between gap-4">
        <a href="#" className="focus-ring inline-flex items-center gap-3 rounded-xl" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sea text-ink shadow-glow">
            <BookOpenCheck aria-hidden className="h-5 w-5" />
          </span>
          <span className="text-base font-bold tracking-tight text-white">Student Toolkit</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-2 text-sm text-mist/70 md:flex">
          {navItems.map(([label, href]) => (
            <a key={label} className="focus-ring rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white" href={href}>
              {label}
            </a>
          ))}
          <LinkButton href="https://digitalheroesco.com/" target="_blank" rel="noreferrer" className="ml-2">
            Built for Digital Heroes
          </LinkButton>
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/8 text-mist md:hidden"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden className="h-5 w-5" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <button
            type="button"
            className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
            aria-label="Close mobile navigation backdrop"
            onClick={() => setOpen(false)}
          />
          <div id="mobile-menu" className="glass absolute right-3 top-3 w-[min(22rem,calc(100vw-1.5rem))] rounded-3xl p-4 shadow-glow">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <p className="font-semibold text-white">Navigation</p>
              <button
                type="button"
                className="focus-ring rounded-xl border border-white/12 p-2 text-mist hover:bg-white/10"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <X aria-hidden className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-4 grid gap-2 text-sm text-mist/72" aria-label="Mobile navigation links">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="focus-ring rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 hover:bg-white/10 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
              <LinkButton
                href="https://digitalheroesco.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                Built for Digital Heroes
              </LinkButton>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
