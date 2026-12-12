"use client";
/* The homepage also renders directly to HTML without the Next image server. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BlogArtwork } from "./blog-artwork";
import { BlogFeed, type BlogPage } from "./blog-feed";
import { ProjectFrame } from "./project-frame";
import { about, projects as seeds, repositories, replayArticle } from "./project-content";
import { SiteFooter, siteContact } from "../lib/site-footer.mjs";

export type ProjectCard = {
  id: string;
  name: string;
  category?: string;
  description: string;
  href?: string;
  thumbnail: string;
};
type PublicProject = {
  id: string;
  title: string;
  caption: string;
  description: string;
  state: string;
  url: string;
  thumbnail: string;
};
export type HomeData = { projects: ProjectCard[]; blogPage: BlogPage; resumeAvailable: boolean };

const fallbackProjects = seeds.map(project => ({ ...project, thumbnail: "project-" + project.visual }));

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="masthead" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a className="wordmark" href="#top" aria-label="Pixelware, home" onClick={() => setOpen(false)}>
        <span aria-hidden="true" /><b>Pixelware</b>
      </a>
      <button className="menu-toggle" type="button" ref={toggle} aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open} aria-controls="primary" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="primary" aria-label="Main navigation" data-open={open} onClick={() => setOpen(false)}>
        <a className="nav-projects" href="#projects">Projects</a>
        <a href="#about">About</a>
        <a className="nav-blog" href="/blog">Blog</a>
      </nav>
      <a className="nav-contact" href={`mailto:${siteContact.email}`} onClick={() => setOpen(false)}>
        Get in touch
      </a>
    </header>
  );
}

function selectedProjects(projects: ProjectCard[]) {
  const available = projects.filter(project => {
    const sample = !project.href && /^Project \d+$/i.test(project.name) &&
      seeds.some(seed => seed.description === project.description);
    return !sample && project.href !== replayArticle && !/\bitch\s+replay\b/i.test(project.name);
  });
  const selected = [...available.filter(item => item.href), ...available.filter(item => !item.href)];
  for (const repo of repositories) {
    if (!available.some(item => item.href === repo.href || item.name === repo.name)) selected.push(repo);
  }
  return selected.slice(0, 3);
}

function Project({ project }: { project: ProjectCard }) {
  const repository = repositories.find(item => item.id === project.id);
  const painting = repository?.painting ??
    (project.href === seeds[0].href && project.thumbnail === "project-network" ? "/sphere.webp" : null);
  const track = () => {
    if (!repository) navigator.sendBeacon?.(`/api/public/projects/${project.id}/view`);
  };
  const description = project.description === seeds[0].description
    ? "A 3D workspace for exploring how a CPU, cache and memory run C++."
    : project.description;
  return (
    <article className="project" aria-labelledby={`project-${project.id}`}>
      {painting ? (
        <div className="project-print" data-print={painting} aria-hidden="true">
          <img src={painting} width="1152" height="576" loading="lazy" alt="" />
        </div>
      ) : (
        <BlogArtwork preset={project.thumbnail} seed={project.id}
          src={`/blog/art/${project.thumbnail}.svg?seed=${encodeURIComponent(project.id)}`} />
      )}
      <h3 id={`project-${project.id}`}>
        {project.href ? (
          <a href={project.href} onClick={track} onAuxClick={event => { if (event.button === 1) track(); }}>
            {project.name}
          </a>
        ) : project.name}
      </h3>
      <p>{description}</p>
      {!project.href && <span className="teaser">In progress</span>}
    </article>
  );
}

export function Showcase({ initialData }: { initialData?: HomeData } = {}) {
  const [projects, setProjects] = useState<ProjectCard[]>(initialData?.projects ?? fallbackProjects);
  const [resumeAvailable, setResumeAvailable] = useState(initialData?.resumeAvailable ?? false);
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal, cache: "no-store" } as const;
    fetch("/api/public/projects", options)
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (controller.signal.aborted || !data) return;
        setProjects(data.projects.map((project: PublicProject) => ({
          id: project.id, name: project.title, category: project.caption,
          description: project.description, thumbnail: project.thumbnail,
          href: project.state === "published" ? project.url : undefined,
        })));
      }).catch(() => { /* Keep the pre-rendered projects. */ });
    fetch("/api/public/resume", options)
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (!controller.signal.aborted && data) setResumeAvailable(data.available === true);
      }).catch(() => { /* Keep the pre-rendered resume state. */ });
    return () => controller.abort();
  }, []);

  const work = selectedProjects(projects);
  return (
    <div id="top">
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Header />
      <main>
        <h1 className="intro wrap">
          <strong>I’m Okan Can Özbek, a backend and systems engineer in Amsterdam.</strong>{" "}
          I build tools that show how code runs on hardware.
        </h1>
        <ProjectFrame />
        <section id="projects" className="wrap" aria-labelledby="projects-title">
          <h2 className="section-title" id="projects-title">Selected projects</h2>
          <div className="projects-list">
            {work.map(project => <Project project={project} key={project.id} />)}
          </div>
        </section>
        <div className="wrap journal">
          <section id="about" aria-labelledby="about-title">
            <h2 id="about-title" className="section-title">About me</h2>
            <div className="about-copy">
              {about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              <a href={siteContact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <div className="study" aria-hidden="true">
              <img src="/gears.webp" width="1280" height="640" alt="" loading="lazy" />
            </div>
          </section>
          <BlogFeed initialPage={initialData?.blogPage} />
        </div>
      </main>
      <div className="wrap">
        <section className="contact-strip" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Get in touch</h2>
          <a href={`mailto:${siteContact.email}`}>{siteContact.email}</a>
        </section>
        <SiteFooter resumeAvailable={resumeAvailable} />
      </div>
    </div>
  );
}
