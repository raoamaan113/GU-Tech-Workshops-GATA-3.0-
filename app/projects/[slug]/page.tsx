import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";
import { Icon } from "../../../components/icon";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: projects.find(x => x.slug === slug)?.title ?? "Project" };
}
export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  return <article className="content-width inner-page detail-page">
    <Link className="breadcrumb" href="/projects">← Projects</Link>
    <div className="eyebrow accent">PROJECT / {p.category.toUpperCase()}</div>
    <h1>{p.title}<span className="accent">.</span></h1><p className="lead">{p.description}</p>
    <div className="detail-panel"><div><h2>Problem explored</h2><p>{p.problem}</p></div><div><h2>My contribution</h2><p>{p.contribution}</p></div><div><h2>Technology</h2><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div></div>
      <div><h2>Project links</h2>{p.repo ? <a className="text-link" href={p.repo}>GitHub repository <Icon name="diagonal"/></a> : <p>Repository and demo links have not been published yet.</p>}{p.demo && <a className="text-link" href={p.demo}>Live demo <Icon name="diagonal"/></a>}</div>
    </div>
  </article>;
}
