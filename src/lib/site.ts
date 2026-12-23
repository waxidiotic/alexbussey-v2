import { getCollection } from "astro:content";

/** Site-wide facts and the short home-page copy that isn't a content collection. */
export const site = {
  name: "Alexander Bussey",
  short: "Alex Bussey",
  role: "Senior Software Engineer",
  location: "Philadelphia, PA",
  url: "https://alexbussey.com",
  description:
    "Alex Bussey is a senior software engineer in Philadelphia. Ten years in tech, eight shipping React and TypeScript, at home anywhere in the stack.",
  email: "awbussey83@gmail.com",
  github: "https://github.com/waxidiotic",
  linkedin: "https://www.linkedin.com/in/alexbussey",
  resume: "/alex-bussey-resume.pdf",
  lede: "Ten years in tech, eight of them shipping React and TypeScript. I've built media and incident-response software used by millions, and I'm at home anywhere in the stack, working closely with product and backend teams.",
  /** Time-sensitive: update when the situation changes. */
  status:
    "Between roles since August and open to remote work. Rebuilding this site and writing in the meantime.",
  /** Placeholder topics for the Writing empty state. Confirm with the owner. */
  topics: [
    "Frontend architecture",
    "AI-assisted development",
    "Web performance",
    "Video and ad tech",
  ],
  toolbox: [
    ["Languages", ["TypeScript", "JavaScript", "HTML", "CSS"]],
    [
      "Frameworks",
      [
        "React",
        "Next.js",
        "TanStack Start",
        "TanStack Query",
        "TanStack Router",
        "Node.js",
        "Tailwind CSS",
      ],
    ],
    [
      "State & data",
      ["Redux Toolkit", "RTK Query", "GraphQL", "Apollo Client"],
    ],
    ["Testing", ["Vitest", "Jest", "Cypress", "Playwright"]],
    ["Tooling", ["Storybook", "Vite", "Git", "CI/CD", "Webpack", "ESLint"]],
    [
      "AI-assisted",
      ["Claude", "GitHub Copilot", "Cursor", "Gemini", "CLAUDE.md"],
    ],
    ["Video & ad tech", ["VAST", "VPAID", "Google IMA"]],
  ] as [string, string[]][],
  education: [
    "University of Phoenix — A.A., Information Technology",
    "Pennsylvania State University — coursework toward B.S., Information Sciences & Technology",
  ],
} as const;

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

/** Published posts, newest first. Drafts are hidden in production builds. */
export async function getPosts() {
  const posts = await getCollection(
    "posts",
    (p) => import.meta.env.DEV || !p.data.draft,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function getProjects() {
  return (await getCollection("projects")).sort(
    (a, b) => a.data.order - b.data.order,
  );
}
export async function getJobs() {
  return (await getCollection("jobs")).sort(
    (a, b) => a.data.order - b.data.order,
  );
}
