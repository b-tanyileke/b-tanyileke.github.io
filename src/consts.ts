import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Tanyieleke Nkolaka",
  DESCRIPTION: "AI / Machine Learning Engineer building intelligent systems with computer vision, retrieval-augmented generation, and production ML pipelines, with a foundation in data analysis and visualization.",
  AUTHOR: "Tanyieleke Nkolaka",
}

// Work Page
export const WORK: Page = {
  TITLE: "Work",
  DESCRIPTION: "Places I have worked.",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Blog",
  DESCRIPTION: "Writing on topics I am passionate about.",
}

// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Projects in AI, machine learning, and data analytics.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search all posts and projects by keyword.",
}

// Links
export const LINKS: Links = [
  { 
    TEXT: "Home", 
    HREF: "/", 
  },
  { 
    TEXT: "Projects",
    HREF: "/projects",
  },
  { 
    TEXT: "Work",
    HREF: "/work",
  },
  {
    TEXT: "Blog",
    HREF: "/blog",
  },
]

// Socials
export const SOCIALS: Socials = [
  { 
    NAME: "Email",
    ICON: "email", 
    TEXT: "blaketanyileke@gmail.com",
    HREF: "mailto:blaketanyileke@gmail.com",
  },
  { 
    NAME: "Github",
    ICON: "github",
    TEXT: "b-tanyileke",
    HREF: "https://github.com/b-tanyileke"
  },
  { 
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "Tanyieleke Nkolaka",
    HREF: "https://www.linkedin.com/in/nk-tanyileke/",
  },
]
