"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { docsSidebar } from "@/lib/nav";

export default function DocsSidebar({ activeId }: { activeId: string }) {
  const activeCategory = useMemo(
    () =>
      docsSidebar.find((category) =>
        category.items.some((item) => item.id === activeId),
      )?.label ?? docsSidebar[0]?.label,
    [activeId],
  );

  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        docsSidebar.map((category) => [
          category.label,
          category.label === activeCategory,
        ]),
      ),
  );

  useEffect(() => {
    if (!activeCategory) return;
    setOpenCategories((prev) => ({
      ...prev,
      [activeCategory]: true,
    }));
  }, [activeCategory]);

  function toggleCategory(label: string) {
    setOpenCategories((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  }

  return (
    <aside className="w-full shrink-0 md:w-64 md:sticky md:top-20 md:max-h-[calc(100vh-6rem)] md:overflow-y-auto">
      <nav className="space-y-1 text-sm" aria-label="Docs">
        {docsSidebar.map((category) => {
          const isOpen = openCategories[category.label] ?? false;
          const containsActive = category.items.some((item) => item.id === activeId);

          return (
            <div
              key={category.label}
              className="rounded-lg border border-stone-200 bg-white/70"
            >
              <button
                type="button"
                onClick={() => toggleCategory(category.label)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left font-semibold transition-colors ${
                  containsActive
                    ? "text-teal-800"
                    : "text-stone-800 hover:bg-stone-50"
                }`}
              >
                <span>{category.label}</span>
                <span
                  aria-hidden
                  className={`text-stone-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {isOpen ? (
                <ul className="space-y-0.5 border-t border-stone-100 px-2 py-2">
                  {category.items.map((item) => {
                    const active = item.id === activeId;
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          className={
                            active
                              ? "block rounded-md bg-teal-50 px-2.5 py-1.5 font-medium text-teal-900"
                              : "block rounded-md px-2.5 py-1.5 text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                          }
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
