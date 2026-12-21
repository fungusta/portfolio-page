---
# Copy this file to start a post. The file name becomes the URL:
# content/posts/my-first-post.md -> peterjosephfung.com/blog/my-first-post
# Files starting with "_" (like this one) are ignored.
title: "Your post title"
date: 2026-12-21            # YYYY-MM-DD; posts are listed newest first
description: "One line shown under the title in lists and in link previews (optional)."
draft: true                 # true = visible in `npm run dev` only; delete the line to publish
---

Write in plain Markdown. The first paragraph is a good place for the gist.

## Headings start at level 2

The post title is already the page's top heading, so use `##` and `###` inside a post.

- Lists, **bold**, _italics_ and [links](https://example.com) work as usual.
- Tables and ~~strikethrough~~ work too (GitHub-flavoured Markdown).

> Quotes look like this.

Code blocks are highlighted at build time. Name the language after the backticks:

```ts
const greet = (name: string): string => `Hello, ${name}!`
```

Images go in `public/images/blog/` and are referenced from the site root:

![Alt text describing the image](/images/blog/example.png)
