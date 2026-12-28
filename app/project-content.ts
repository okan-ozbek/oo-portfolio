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

export const about = "I’m Okan Can Özbek, a backend and systems engineer in Amsterdam.";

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
