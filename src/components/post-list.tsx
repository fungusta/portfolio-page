import type { ReactElement } from "react"
import Link from "next/link"
import { formatPostDate, type PostMeta } from "@/lib/posts"
import { TEXT_LINK } from "@/constants/styles"

interface PostListProps {
  posts: PostMeta[]
  className?: string
}

// Dated list of posts: date in a narrow column on wider screens, title and description beside it.
export const PostList = ({ posts, className = "" }: PostListProps): ReactElement => (
  <ul className={`space-y-6 ${className}`}>
    {posts.map((post) => (
      <li key={post.slug} className="grid gap-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6">
        <time dateTime={post.date} className="font-sans text-sm text-ink-faint sm:pt-0.5">
          {formatPostDate(post.date)}
        </time>
        <div>
          <Link href={`/blog/${post.slug}`} className={`font-semibold ${TEXT_LINK}`} tabIndex={0}>
            {post.title}
          </Link>
          {post.draft ? <span className="ml-2 font-sans text-xs text-ink-faint">(draft)</span> : null}
          {post.description ? <p className="mt-1 text-ink-soft leading-relaxed">{post.description}</p> : null}
        </div>
      </li>
    ))}
  </ul>
)
