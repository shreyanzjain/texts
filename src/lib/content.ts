import { about } from "@/content/about";
import { blog } from "@/content/blog";

const markdownFiles = import.meta.glob("/src/content/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function resolvePath(fromFile: string, relativePath: string): string {
  const parts = fromFile.slice(0, fromFile.lastIndexOf("/")).split("/");
  for (const segment of relativePath.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") parts.pop();
    else parts.push(segment);
  }
  return parts.join("/");
}

/** Reads a markdown file by a path relative to the index file that references it. */
export function readMarkdown(fromFile: string, relativePath: string): string {
  const key = resolvePath(fromFile, relativePath);
  const content = markdownFiles[key];
  if (content === undefined) {
    throw new Error(
      `Content file not found: ${relativePath} (resolved: ${key})`,
    );
  }
  return content;
}

export interface ContentSection {
  heading: string;
  body: string;
}

export interface ParsedPage {
  claim: string;
  sections: Record<string, ContentSection>;
}

/** Splits a page markdown file into its claim and `##` sections. */
export function parsePage(markdown: string): ParsedPage {
  const lines = markdown.trim().split(/\r?\n/);
  const claim =
    lines
      .find((line) => line.startsWith("# "))
      ?.slice(2)
      .trim() ?? "";
  const sections: Record<string, ContentSection> = {};

  let heading = "intro";
  let buffer: string[] = [];
  const store = () => {
    sections[heading] = { heading, body: buffer.join("\n").trim() };
  };

  for (const line of lines) {
    if (line.startsWith("# ")) continue;
    if (line.startsWith("## ")) {
      store();
      heading = line.slice(3).trim();
      buffer = [];
      continue;
    }
    buffer.push(line);
  }
  store();

  return { claim, sections };
}

const ABOUT_INDEX = "/src/content/about.ts";
const BLOG_INDEX = "/src/content/blog.ts";

export function loadAbout() {
  const page = parsePage(readMarkdown(ABOUT_INDEX, about.file));
  return {
    claim: page.claim,
    description: page.sections[about.description.section]?.body ?? "",
  };
}

export function loadBlog() {
  const page = parsePage(readMarkdown(BLOG_INDEX, blog.page));
  return {
    claim: page.claim,
    description: page.sections["intro"]?.body ?? "",
    posts: blog.posts.map((post) => ({
      ...post,
      body: readMarkdown(BLOG_INDEX, post.file),
    })),
  };
}

export function loadBlogPost(id: string) {
  const post = blog.posts.find((item) => item.id === id);
  if (!post) return null;
  return { ...post, body: readMarkdown(BLOG_INDEX, post.file) };
}

/** Reduces markdown to a short plain-text preview for the swim lane. */
export function excerpt(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#+\s*/gm, "")
    .replace(/[`*_>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
