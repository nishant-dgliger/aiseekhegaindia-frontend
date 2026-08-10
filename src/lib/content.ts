import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentRoot = path.join(process.cwd(), "content");

export type DocFrontmatter = {
  title?: string;
  description?: string;
  keywords?: string[];
  sidebar_position?: number;
};

export type DocEntry = {
  id: string;
  slug: string[];
  filepath: string;
  frontmatter: DocFrontmatter;
  content: string;
  title: string;
};

function walk(dir: string, files: string[] = []): string[] {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(mdx?|MDX?)$/.test(entry.name)) files.push(full);
  }
  return files;
}

function firstHeading(content: string): string | undefined {
  const match = content.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim();
}

/** Rewrite relative image/media paths to public URL under /docs/... */
function rewriteRelativeAssets(content: string, id: string): string {
  const dir = path.posix.dirname(id);
  return content
    .replace(/!\[([^\]]*)\]\((\.\/[^)]+|[^/)][^:)]+\.(?:png|jpg|jpeg|gif|svg|webp))\)/gi, (_m, alt, src) => {
      if (src.startsWith("http") || src.startsWith("/") || src.startsWith("data:")) {
        return `![${alt}](${src})`;
      }
      const cleaned = src.replace(/^\.\//, "");
      return `![${alt}](/docs/${dir}/${cleaned})`;
    })
    .replace(/src=["'](\.\/[^"']+)["']/g, (_m, src) => {
      const cleaned = src.replace(/^\.\//, "");
      return `src="/docs/${dir}/${cleaned}"`;
    });
}

function stripMdxImports(content: string): string {
  return content.replace(/^import\s+.+$/gm, "").trimStart();
}

export function getAllDocs(): DocEntry[] {
  const docsDir = path.join(contentRoot, "docs");
  return walk(docsDir).map((filepath) => {
    const rel = path.relative(docsDir, filepath).replace(/\\/g, "/");
    const id = rel.replace(/\.mdx?$/i, "");
    const slug = id.split("/");
    const raw = fs.readFileSync(filepath, "utf8");
    const { data, content: body } = matter(raw);
    const content = rewriteRelativeAssets(stripMdxImports(body), id);
    const frontmatter = data as DocFrontmatter;
    const title = frontmatter.title || firstHeading(body) || id.split("/").pop() || id;
    return { id, slug, filepath, frontmatter, content, title };
  });
}

export function getDocBySlug(slug: string[]): DocEntry | undefined {
  const id = slug.join("/");
  return getAllDocs().find((doc) => doc.id === id);
}

export type BlogEntry = {
  slug: string;
  href: string;
  frontmatter: {
    title?: string;
    description?: string;
    date?: string;
    authors?: string[];
    tags?: string[];
  };
  content: string;
  title: string;
};

export function getAllBlogPosts(): BlogEntry[] {
  const blogDir = path.join(contentRoot, "blog");
  return walk(blogDir)
    .map((filepath) => {
      const raw = fs.readFileSync(filepath, "utf8");
      const { data, content } = matter(raw);
      const filename = path.basename(filepath);
      const match = filename.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.mdx?$/i);
      const date = (data.date as string) || match?.[1] || "";
      const slugPart = match?.[2] || filename.replace(/\.mdx?$/i, "");
      const [y, m, d] = date.split("-");
      const href =
        y && m && d
          ? `/blog/${y}/${m}/${d}/${slugPart}/`
          : `/blog/${slugPart}/`;
      const title =
        (data.title as string) || firstHeading(content) || slugPart;
      return {
        slug: slugPart,
        href,
        frontmatter: {
          title,
          description: data.description as string | undefined,
          date,
          authors: data.authors as string[] | undefined,
          tags: data.tags as string[] | undefined,
        },
        content: stripMdxImports(content),
        title,
      };
    })
    .sort((a, b) => (b.frontmatter.date || "").localeCompare(a.frontmatter.date || ""));
}
