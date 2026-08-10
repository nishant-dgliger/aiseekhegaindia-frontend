import Link from "next/link";
import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "AISeekhegaIndia blog posts",
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Blog</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.href} className="rounded-lg border border-stone-200 bg-white p-4">
            <Link href={post.href} className="text-lg font-semibold text-teal-800 hover:underline">
              {post.title}
            </Link>
            {post.frontmatter.date ? (
              <p className="mt-1 text-sm text-stone-500">{post.frontmatter.date}</p>
            ) : null}
            {post.frontmatter.description ? (
              <p className="mt-2 text-stone-600">{post.frontmatter.description}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </main>
  );
}
