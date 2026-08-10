import Link from "next/link";
import { footerLinks } from "@/lib/nav";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-800 bg-stone-900 text-stone-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <h3 className="mb-2 font-semibold text-white">{siteConfig.title}</h3>
          <p className="text-sm text-stone-400">{siteConfig.tagline}</p>
        </div>
        {footerLinks.map((group) => (
          <div key={group.title}>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-300">
              {group.title}
            </h4>
            <ul className="space-y-1.5 text-sm">
              {group.items.map((item) => (
                <li key={item.href}>
                  {"external" in item && item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-400 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="text-stone-400 hover:text-white">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-stone-800 px-4 py-4 text-center text-xs text-stone-500">
        Copyright © {new Date().getFullYear()} {siteConfig.title}
      </div>
    </footer>
  );
}
