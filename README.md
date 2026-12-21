# Peter Fung Portfolio

My personal portfolio site, built to share my projects, work experience, and a little bit about how I like to build.

Live site: [https://www.peterjosephfung.com](https://www.peterjosephfung.com)

## Built With

- Next.js
- React
- TypeScript
- Tailwind CSS

## Local Development

```bash
npm install
npm run dev
```

## Writing a Blog Post

1. Copy `content/posts/_example.md` to `content/posts/<url-slug>.md` (for example `my-first-post.md` becomes `/blog/my-first-post`).
2. Fill in the `title`, `date` (YYYY-MM-DD) and optional `description` at the top, then write the post in Markdown.
3. Run `npm run dev` and open `/blog` to preview it. Posts marked `draft: true` only show here.
4. Delete the `draft: true` line, commit, and run `npm run deploy`.

Images for posts go in `public/images/blog/`.

## Production Build

```bash
npm run build
```
