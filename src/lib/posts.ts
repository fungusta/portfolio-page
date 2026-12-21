import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import rehypeStringify from "rehype-stringify"
import remarkGfm from "remark-gfm"
import remarkParse from "remark-parse"
import remarkRehype from "remark-rehype"
import { unified } from "unified"

// Blog posts are Markdown files in content/posts/, read at build time (the site is a static export).
// The file name is the URL slug: content/posts/my-first-post.md -> /blog/my-first-post.
// Files starting with "_" are ignored (see _example.md for the format).
const POSTS_DIR = path.join(process.cwd(), "content", "posts")

// Drafts show while running `npm run dev` but never make it into the production build
const SHOW_DRAFTS = process.env.NODE_ENV !== "production"

export type PostMeta = {
  slug: string
  title: string
  // ISO date, YYYY-MM-DD
  date: string
  description?: string
  draft: boolean
}

export type Post = PostMeta & { html: string }

const isPostFile = (file: string): boolean => file.endsWith(".md") && !file.startsWith("_")

const readPostFile = (slug: string): { meta: PostMeta; body: string } => {
  const raw = fs.readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8")
  const { data, content } = matter(raw)

  if (typeof data.title !== "string" || !data.title) throw new Error(`Post "${slug}" needs a title`)
  // YAML turns an unquoted 2026-01-31 into a Date, so accept both
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "")
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Post "${slug}" needs a date as YYYY-MM-DD`)

  return {
    meta: {
      slug,
      title: data.title,
      date,
      description: typeof data.description === "string" ? data.description : undefined,
      draft: data.draft === true,
    },
    body: content,
  }
}

// Newest first
export const getAllPosts = (): PostMeta[] => {
  if (!fs.existsSync(POSTS_DIR)) return []

  return fs
    .readdirSync(POSTS_DIR)
    .filter(isPostFile)
    .map((file) => readPostFile(file.replace(/\.md$/, "")).meta)
    .filter((post) => SHOW_DRAFTS || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date))
}

const markdownToHtml = async (markdown: string): Promise<string> => {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    // Highlights code blocks at build time, so posts ship no highlighting JavaScript
    .use(rehypePrettyCode, { theme: "github-light", keepBackground: false })
    .use(rehypeStringify)
    .process(markdown)

  return String(file)
}

export const getPost = async (slug: string): Promise<Post | null> => {
  const post = getAllPosts().find((meta) => meta.slug === slug)
  if (!post) return null

  const { body } = readPostFile(slug)
  return { ...post, html: await markdownToHtml(body) }
}

// "21 Dec 2026"; parsed as UTC so the day never shifts with the build machine's time zone
export const formatPostDate = (date: string): string =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
