"use client";

import { useEffect, useState } from "react";
import { siteContact } from "../lib/site-footer.mjs";
import { BlogFeed, type BlogPage } from "./blog-feed";
import { about, fallbackProjects, featuredRepositories, githubRepositoryKey, placeholderProjectNames, type HomeProject } from "./project-content";

export type HomeData = {
  projects: HomeProject[];
  blogPage: BlogPage;
  resumeAvailable: boolean;
};

type PublicProject = {
  id: string;
  title: string;
  state: string;
  url: string;
  description: string;
  caption: string;
};

function ProjectItem({ project, repository, trackView }: { project: HomeProject; repository: boolean; trackView?: boolean }) {
  const { id, name, href, description, caption } = project;
  if (!href) return <li>{name} <small className="home-teaser">Coming soon</small></li>;

  const recordView = trackView ? () => navigator.sendBeacon?.(`/api/public/projects/${id}/view`) : undefined;
  const descriptionId = description ? `${id}-description` : undefined;
  const captionId = caption ? `${id}-caption` : undefined;
  const describedBy = [descriptionId, captionId].filter(Boolean).join(" ");

  return (
    <li>
      <a
        className={repository ? "repository-link" : undefined}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={recordView}
        onAuxClick={event => {
          if (event.button === 1) recordView?.();
        }}
        aria-labelledby={repository ? `${id}-name ${id}-destination` : undefined}
        aria-describedby={repository && describedBy ? describedBy : undefined}
      >
        {repository ? (
          <>
            <span className="repository-name" id={`${id}-name`}>{name}</span>
            {description && <span className="repository-description" id={descriptionId}>{description}</span>}
            {caption && <span className="repository-caption" id={captionId}>{caption}</span>}
            <span className="repository-destination" id={`${id}-destination`}>GitHub</span>
          </>
        ) : name}
      </a>
    </li>
  );
}

export function Showcase({ initialData }: { initialData?: HomeData } = {}) {
  const [projects, setProjects] = useState(initialData?.projects ?? fallbackProjects);
  const [resumeAvailable, setResumeAvailable] = useState(initialData?.resumeAvailable ?? false);

  useEffect(() => {
    if (initialData) return;
    const controller = new AbortController();
    const options = { signal: controller.signal, cache: "no-store" } as const;

    fetch("/api/public/projects", options)
      .then(response => response.ok ? response.json() : null)
      .then((data: { projects: PublicProject[] } | null) => {
        if (controller.signal.aborted || !data) return;
        setProjects(data.projects.map(({ id, title, state, url, description, caption }) => ({
          id,
          name: title,
          href: state === "published" ? url : undefined,
          description,
          caption,
        })));
      })
      .catch(() => { /* Keep the fallback projects if the API is unavailable. */ });

    fetch("/api/public/resume", options)
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (!controller.signal.aborted) setResumeAvailable(data?.available === true);
      })
      .catch(() => { /* A static export does not require the resume service. */ });

    return () => controller.abort();
  }, [initialData]);

  const visibleProjects = projects
    .filter(project => project.href || placeholderProjectNames.get(project.id) !== project.name)
    .map(project => ({ project, repositoryKey: githubRepositoryKey(project.href) }));
  const listedRepositories = new Set(visibleProjects.map(({ repositoryKey }) => repositoryKey));
  const remainingFeatured = featuredRepositories.filter(project => !listedRepositories.has(githubRepositoryKey(project.href)));

  return (
    <div className="home">
      <header className="home-masthead">
        <span className="home-logo" aria-hidden="true" />
        <h1>Pixelware</h1>
      </header>

      <main>
        <section className="home-about" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <p>{about}</p>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <ul className="home-projects" role="list">
            {visibleProjects.map(({ project, repositoryKey }) => (
              <ProjectItem key={project.id} project={project} repository={Boolean(repositoryKey)} trackView />
            ))}
            {remainingFeatured.map(project => (
              <ProjectItem key={project.id} project={project} repository />
            ))}
          </ul>
        </section>

        <BlogFeed initialPage={initialData?.blogPage} />
      </main>

      <footer className="home-footer" id="contact">
        {resumeAvailable && <a href="/resume.pdf" download>Resume PDF</a>}
        <a href={siteContact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={`mailto:${siteContact.email}`}>Email</a>
      </footer>
    </div>
  );
}
