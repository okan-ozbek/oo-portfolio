import projectSeeds from "../server/project-seed.json";

export type HomeProject = {
  id: string;
  name: string;
  href?: string;
  description?: string;
  caption?: string;
};

export const fallbackProjects: HomeProject[] = projectSeeds
  .filter(project => project.href)
  .map(({ id, name, href, description, category }) => ({ id, name, href, description, caption: category }));

export const placeholderProjectNames = new Map(
  projectSeeds.filter(project => !project.href).map(({ id, name }) => [id, name]),
);

export const about = [
  "I'm Okan, a software engineer with a strong interest in systems programming, low-latency engineering, and high-performance computing. I'm particularly drawn to the intersection of software and hardware, where memory management, concurrency, and architectural decisions directly influence system performance. My primary interests revolve around C++, Rust, and Go.",
  "Currently, I work as a Software Engineer at Warner Bros. Discovery, developing and optimizing large-scale backend systems. Beyond my professional work, I explore performance-critical engineering through personal projects. I approach software engineering with curiosity and a desire to understand systems from the ground up, challenging their limitations and continuously finding ways to make them better.",
];

export function githubRepositoryKey(href = "") {
  const match = /^https?:\/\/(?:www\.)?github\.com\/([a-z0-9][a-z0-9-]*\/[a-z0-9_.-]+)\/?(?:[?#].*)?$/i.exec(href);
  return match?.[1].replace(/\.git$/i, "").toLowerCase();
}

export const featuredRepositories = [
  {
    id: "radish",
    name: "Radish",
    href: "https://github.com/okan-ozbek/radish",
    description: "A Redis-inspired key-value store.",
    caption: "C++",
  },
  {
    id: "data-structures",
    name: "Data structures",
    href: "https://github.com/okan-ozbek/data-structures",
    description: "Core data structures implemented from scratch.",
    caption: "C++",
  },
];
