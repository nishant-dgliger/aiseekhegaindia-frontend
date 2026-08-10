import { notFound } from "next/navigation";
import type { Metadata } from "next";
import MdxContent from "@/components/mdx/MdxContent";
import { getAllBlogPosts } from "@/lib/content";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => {
    const parts = post.href.replace(/^\/blog\//, "").replace(/\/$/, "").split("/");
    return { slug: parts };
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const href = `/blog/${slug.join("/")}/`;
  const post = getAllBlogPosts().find((p) => p.href === href);
  if (!post) return {};
  return {
    title: post.title,
    description: post.frontmatter.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const href = `/blog/${slug.join("/")}/`;
  const post = getAllBlogPosts().find((p) => p.href === href);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="mb-2 text-sm text-stone-500">{post.frontmatter.date}</p>
      <div className="prose-docs">
        <MdxContent source={post.content} />
      </div>
    </main>
  );
}
