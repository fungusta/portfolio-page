export type StackItem = { name: string; icon: string; link: string }

export type Project = {
  // URL of the project's own page: /projects/<slug>
  slug: string
  title: string
  // One line for the home page index
  tagline: string
  summary: string
  // Highlight shown in an inset box under the summary
  note?: string
  // Peter's own story behind the project, in his words; shown after the note on the project's page
  reflection?: string
  status?: string
  // 16:10 screenshot (1280x800) shown at the top of the card
  preview: string
  liveLink?: string
  appStoreLink?: string
  codeLink?: string
  stack: readonly StackItem[]
}

// Newest first
export const projects: Project[] = [
  {
    slug: "paymelah",
    title: "PayMeLah",
    tagline: "Bill splitting with receipt scanning, on iOS",
    summary:
      "A group bill-splitting app for receipt scanning, shared expense tracking, and automated settlements, whether it's one dinner or a whole trip.",
    note:
      "Its OCR and AI receipt-parsing pipeline reduces manual input time by over 70%, while itemised and shared-item splitting keeps every group settlement clear.",
    reflection:
      "My friends David and Jared kept complaining about having to pay for Bill Bear, so I built a free alternative where the only one who pays is me, in server bills.",
    preview: "images/projects/paymelah.jpg",
    appStoreLink: "https://apps.apple.com/sg/app/paymelah/id6761058776",
    stack: [
      { name: "FastAPI", icon: "images/tech-logos/fastapi.svg", link: "https://fastapi.tiangolo.com/" },
      { name: "React Native", icon: "images/tech-logos/react.svg", link: "https://reactnative.dev/" },
      { name: "Supabase", icon: "images/tech-logos/supabase.svg", link: "https://supabase.com/" },
      { name: "PostgreSQL", icon: "images/tech-logos/postgresql.svg", link: "https://www.postgresql.org/" },
    ],
  },
  {
    slug: "cat-type",
    title: "Cat Type",
    tagline: "A tiny cat that follows your cursor and types along",
    summary: "A desktop companion for Windows, macOS, and Linux that puts a tiny animated cat beside your cursor and taps along while you type.",
    reflection:
      "It's quite simple why I wanted to create this. My girlfriend had a similar application on her Grab computer, which showed a Bongo Cat in a Grab outfit. I really liked it and wanted to recreate it, but with my own cats and with my own style and outfits. So that's what I did, and I hope that it brings people joy.",
    preview: "images/projects/cattype.jpg",
    liveLink: "https://fungusta.github.io/cat-type/",
    codeLink: "https://github.com/fungusta/cat-type",
    stack: [
      { name: "Python", icon: "images/tech-logos/python.svg", link: "https://www.python.org/" },
      { name: "Tkinter", icon: "images/tech-logos/tkinter.svg", link: "https://docs.python.org/3/library/tkinter.html" },
      { name: "Pillow", icon: "images/tech-logos/pillow.png", link: "https://python-pillow.github.io/" },
      { name: "pynput", icon: "images/tech-logos/pynput.svg", link: "https://pynput.readthedocs.io/" },
    ],
  },
  {
    slug: "homecooked",
    title: "HomeCooked",
    tagline: "Turns any recipe page or Instagram post into a clean recipe",
    summary: "An app for recipe management, web scraping, and AI-assisted recipe creation.",
    note:
      "AI turns web pages and Instagram content into clean, structured recipes in under 30 seconds.",
    preview: "images/projects/homecooked.jpg",
    codeLink: "https://github.com/fungusta/RecipeApp",
    stack: [
      { name: "React", icon: "images/tech-logos/react.svg", link: "https://react.dev/" },
      { name: "Next.js", icon: "images/tech-logos/next-js.svg", link: "https://nextjs.org/" },
      { name: "Supabase", icon: "images/tech-logos/supabase.svg", link: "https://supabase.com/" },
      { name: "OpenAI", icon: "images/tech-logos/openai.svg", link: "https://platform.openai.com/" },
    ],
  },
  {
    slug: "rainoracle",
    title: "RainOracle",
    tagline: "Rain forecasts for exactly where you are",
    summary: "Minimalist weather app for fast, location-specific rain forecasts.",
    preview: "images/projects/rainoracle.jpg",
    liveLink: "https://rain-oracle-nu.vercel.app/",
    stack: [
      { name: "React", icon: "images/tech-logos/react.svg", link: "https://react.dev/" },
      { name: "Next.js", icon: "images/tech-logos/next-js.svg", link: "https://nextjs.org/" },
      { name: "Tailwind", icon: "images/tech-logos/tailwind-css.svg", link: "https://tailwindcss.com/" },
    ],
  },
  {
    slug: "fabook",
    title: "FABook",
    tagline: "Address book for financial advisors",
    summary: "Digital address book for financial advisors.",
    preview: "images/projects/fabook.jpg",
    codeLink: "https://github.com/fungusta/FABook",
    stack: [{ name: "Java", icon: "images/tech-logos/java.svg", link: "https://www.java.com/" }],
  },
  {
    slug: "stiks",
    title: "Stiks The Game",
    tagline: "2D hack-and-slash platformer",
    summary: "2D hack-and-slash platformer.",
    preview: "images/projects/stiks.jpg",
    codeLink: "https://github.com/fungusta/StiksTheGame",
    stack: [
      { name: "Unity", icon: "images/tech-logos/unity.svg", link: "https://unity.com/" },
      { name: "C Sharp", icon: "images/tech-logos/csharp.svg", link: "https://docs.microsoft.com/en-us/dotnet/csharp/" },
    ],
  },
]
