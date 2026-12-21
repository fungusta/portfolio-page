import type { ReactElement } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteFrame } from "@/components/site-frame"
import { formatPostDate, getAllPosts, getPost } from "@/lib/posts"
import { pageMetadata } from "@/constants/site"
import { TEXT_LINK } from "@/constants/styles"

interface PostPageProps {
  params: Promise<{ slug: string }>
}

// Static export: one page per post, built ahead of time; any other slug is a 404
export const dynamicParams = false

// A static export refuses a dynamic route that builds no pages, so until the first post is published
// it builds this one placeholder slug, which renders the 404 page
const NO_POSTS_PLACEHOLDER = "no-posts-yet"

export const generateStaticParams = (): { slug: string }[] => {
  const slugs = getAllPosts().map(({ slug }) => ({ slug }))
  return slugs.length > 0 ? slugs : [{ slug: NO_POSTS_PLACEHOLDER }]
}

export const generateMetadata = async ({ params }: PostPageProps): Promise<Metadata> => {
  const { slug } = await params
  const post = getAllPosts().find((meta) => meta.slug === slug)
  if (!post) return {}

  return pageMetadata(`${post.title} | Peter Fung`, post.description ?? `${post.title}, by Peter Fung.`, `/blog/${slug}`)
}

const PostPage = async ({ params }: PostPageProps): Promise<ReactElement> => {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  return (
    <SiteFrame>
      <article>
        <header>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">{post.title}</h1>
          <p className="mt-3 font-sans text-sm text-ink-faint">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.draft ? " · Draft" : null}
          </p>
        </header>
        {/* Rendered at build time from the post's own Markdown file in content/posts/ */}
        <div className="prose mt-8 max-w-none" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>

      <p className="mt-14">
        <Link href="/blog" className={TEXT_LINK} tabIndex={0}>
          ← All posts
        </Link>
      </p>
    </SiteFrame>
  )
}

export default PostPage
