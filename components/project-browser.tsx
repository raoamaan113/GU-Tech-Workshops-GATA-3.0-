"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icon";
import { ProjectArt } from "./project-art";

export type ProjectCard = { title: string; slug: string; category: string; description: string; stack: string[] };
const filters = ["All", "AI", "Agentic AI", "Machine Learning", "Data Science", "Software Engineering"];
export function ProjectBrowser({ projects }: { projects: ProjectCard[] }) {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : filter === "AI"
    ? projects.filter(p => p.category === "Agentic AI" || p.category === "Machine Learning")
    : projects.filter(p => p.category === filter);
  return <>
    <div className="filter-bar" aria-label="Filter projects">{filters.map(f => <button key={f} className={f === filter ? "selected" : ""} onClick={() => setFilter(f)} aria-pressed={f === filter}>{f}</button>)}</div>
    <div className="project-grid">{visible.map(p => <ProjectTile key={p.slug} project={p} index={projects.indexOf(p)}/>)}</div>
    {!visible.length && <p className="muted">No projects in this category yet.</p>}
  </>;
}
export function ProjectTile({ project: p, index }: { project: ProjectCard; index: number }) {
  return <Link href={`/projects/${p.slug}`} className="project-tile">
    <div className={`project-visual visual-${index % 4}`} aria-hidden="true">
      <div className="visual-grid"/><ProjectArt variant={index}/>
      <span className="visual-index">RMA / {String(index + 1).padStart(2, "0")}</span>
    </div>
    <div className="project-body"><span className="eyebrow">{p.category}</span><h3>{p.title}<Icon name="diagonal" size={18}/></h3><p>{p.description}</p><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div></div>
  </Link>;
}
