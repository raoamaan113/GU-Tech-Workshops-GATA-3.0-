import type { Metadata } from "next";
import { PageIntro } from "../../components/page-parts";
import { ProjectBrowser } from "../../components/project-browser";
import { projects } from "../../lib/content";
export const metadata: Metadata = { title: "Projects" };
export default function ProjectsPage() {
  return <div className="content-width inner-page"><PageIntro index="04" title="Projects" description="A collection of intelligent applications, machine learning experiments and software built through study and practice."/><ProjectBrowser projects={projects}/></div>;
}
