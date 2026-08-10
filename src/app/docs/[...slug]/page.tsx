import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DocsSidebar from "@/components/site/DocsSidebar";
import TocSidebar from "@/components/site/TocSidebar";
import MdxContent from "@/components/mdx/MdxContent";
import { getAllDocs, getDocBySlug } from "@/lib/content";
import { getDocNeighbors, flatDocs } from "@/lib/nav";
import { siteConfig } from "@/lib/site";
import { extractToc } from "@/lib/toc";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  const fromFiles = getAllDocs().map((doc) => ({ slug: doc.slug }));
  const fromNav = flatDocs.map((item) => ({ slug: item.id.split("/") }));
  const seen = new Set<string>();
  return [...fromFiles, ...fromNav].filter((entry) => {
    const key = entry.slug.join("/");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.frontmatter.description || siteConfig.tagline,
  };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const { prev, next } = getDocNeighbors(doc.id);
  const editUrl = `${siteConfig.editUrl}docs/${doc.id}.mdx`;
  const toc = extractToc(doc.content);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:flex-row lg:items-start">
      <DocsSidebar activeId={doc.id} />
      <article className="min-w-0 flex-1">
        <div className="prose-docs">
          <MdxContent source={doc.content} />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-6 text-sm">
          <div>
            {prev ? (
              <Link href={prev.href} className="text-teal-700 hover:underline">
                ← {prev.label}
              </Link>
            ) : (
              <span />
            )}
          </div>
          <a
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-500 hover:text-stone-800"
          >
            Edit this page
          </a>
          <div>
            {next ? (
              <Link href={next.href} className="text-teal-700 hover:underline">
                {next.label} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </article>
      <TocSidebar items={toc} />
    </div>
  );
}
