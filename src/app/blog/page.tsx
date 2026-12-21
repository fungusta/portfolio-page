import type { ReactElement } from "react"
import { PostList } from "@/components/post-list"
import { SiteFrame } from "@/components/site-frame"
import { SectionHeading } from "@/components/ui/section-heading"
import { getAllPosts } from "@/lib/posts"
import { pageMetadata } from "@/constants/site"

export const metadata = pageMetadata("Blog | Peter Fung", "Posts by Peter Fung, software engineer.", "/blog")

const BlogPage = (): ReactElement => {
  const posts = getAllPosts()

  return (
    <SiteFrame>
      <SectionHeading title="Blog" isPageTitle />
      {posts.length > 0 ? (
        <PostList posts={posts} className="mt-10" />
      ) : (
        <p className="mt-6 text-ink-soft">No posts yet.</p>
      )}
    </SiteFrame>
  )
}

export default BlogPage
