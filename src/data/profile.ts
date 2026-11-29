export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly detail?: string;
  readonly external: boolean;
}

export const profile = {
  name: "Worku Wondoson",
  handle: "worku",
  role: "Backend-Focused Full-Stack Engineer",
  tagline:
    "Backend-focused full-stack engineer studying Software Engineering at AASTU (3.96 GPA), building production systems with Python, Django, FastAPI, Docker, and AI agents.",
  location: "Addis Ababa, Ethiopia",
  hometown: "Debre Birhan, Ethiopia",
  email: "worku0963@gmail.com",
  phone: "+251 963 333 751",
  phoneHref: "tel:+251963333751",
  avatar: "/images/avatar/worku.webp",
  cvUrl: "/Worku_Wondoson_CV.pdf",
  university: "Addis Ababa Science and Technology University",
  links: {
    x: "https://x.com/WWondoson",
    github: "https://github.com/worku404",
    linkedin: "https://www.linkedin.com/in/goldabcd/",
    telegramAccount: "https://t.me/worku404",
    telegramChannel: "https://t.me/kernel2cloud",
  },
  telegramChannelDescription:
    "Daily intermediate & advanced software engineering — architecture, system internals, visual micro-lessons & curated tech news.",
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/worku404",
      detail: "github.com/worku404",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/goldabcd/",
      detail: "linkedin.com/in/goldabcd",
      external: true,
    },
    {
      label: "X",
      href: "https://x.com/WWondoson",
      detail: "@WWondoson",
      external: true,
    },
    {
      label: "Telegram",
      href: "https://t.me/worku404",
      detail: "@worku404",
      external: true,
    },
    {
      label: "Kernel2Cloud",
      href: "https://t.me/kernel2cloud",
      detail: "Daily engineering channel",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:worku0963@gmail.com",
      detail: "worku0963@gmail.com",
      external: true,
    },
    {
      label: "Phone",
      href: "tel:+251963333751",
      detail: "+251 963 333 751",
      external: false,
    },
    {
      label: "CV (PDF)",
      href: "/Worku_Wondoson_CV.pdf",
      detail: "Download resume",
      external: true,
    },
    {
      label: "RSS",
      href: "/rss.xml",
      detail: "Feed",
      external: false,
    },
  ] satisfies readonly SocialLink[],
} as const;
