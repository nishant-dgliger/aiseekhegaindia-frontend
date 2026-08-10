import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Metadata } from "next";
import MdxContent from "@/components/mdx/MdxContent";

export const metadata: Metadata = {
  title: "Contribute",
  description: "How to contribute to AISeekhegaIndia documentation",
};

export default function ContributePage() {
  const filepath = path.join(process.cwd(), "content", "contribute.mdx");
  const raw = fs.readFileSync(filepath, "utf8");
  const { content } = matter(raw);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="prose-docs">
        <MdxContent source={content} />
      </div>
    </main>
  );
}
