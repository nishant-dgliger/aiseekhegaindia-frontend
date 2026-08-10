"use client";

import Link from "next/link";
import { useState } from "react";
import AuthControls from "@/components/auth/AuthControls";
import { isDropdown, navbarItems } from "@/lib/nav";
import { siteConfig } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#fffdf9]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-stone-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.svg" alt={siteConfig.title} className="h-8 w-8" />
          <span>{siteConfig.title}</span>
        </Link>

        <button
          type="button"
          className="rounded border border-stone-300 px-3 py-1 text-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          Menu
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col gap-1 border-b border-stone-200 bg-[#fffdf9] p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {navbarItems.map((item) =>
            isDropdown(item) ? (
              <details key={item.label} className="group relative md:mx-1">
                <summary className="cursor-pointer list-none rounded px-2 py-1 text-sm text-stone-700 hover:bg-stone-100">
                  {item.label}
                </summary>
                <div className="mt-1 min-w-48 rounded border border-stone-200 bg-white p-2 shadow-sm md:absolute md:right-0">
                  {item.items.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="block rounded px-2 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
                      onClick={() => setOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded px-2 py-1 text-sm text-stone-700 hover:bg-stone-100"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded px-2 py-1 text-sm text-stone-700 hover:bg-stone-100"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
          <div className="mt-2 border-t border-stone-200 pt-2 md:ml-1 md:mt-0 md:border-0 md:pt-0">
            <AuthControls />
          </div>
        </nav>
      </div>
    </header>
  );
}
