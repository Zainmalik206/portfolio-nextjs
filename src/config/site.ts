export interface SocialLink {
  name: string;
  href: string;
  handle?: string;
}

export const siteConfig = {
  name: "Zain Hassan",
  role: "Full-Stack Web Developer",
  tagline:
    "Building scalable, high-performance web applications with clean architecture and thoughtful UI.",
  email: "zainhasan10n@gmail.com",
  location: "Lahore, Pakistan",
  resumeUrl: "/flies/res.pdf", // Place your PDF file at public/flies/res.pdf
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/Zainmalik206",
      handle: "@Zainmalik206",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/zainhassan206",
      handle: "zainhassan206",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com",
      handle: "@zainhassan",
    },
    {
      name: "Email",
      href: "mailto:zainhasan10n@gmail.com",
      handle: "zainhasan10n@gmail.com",
    },
  ] satisfies SocialLink[],
};
