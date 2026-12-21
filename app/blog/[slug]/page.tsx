import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../../../lib/content";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(a => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: articles.find(a => a.slug === slug)?.title ?? "Field note" };
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const a = articles.find(x => x.slug === slug);
  if (!a) notFound();
  return <article className="content-width inner-page detail-page"><Link className="breadcrumb" href="/blog">← Field notes</Link><div className="eyebrow accent">{a.topic} · {a.minutes} MIN READ</div><h1>{a.title}<span className="accent">.</span></h1><p className="lead">{a.summary}</p>
    <div className="prose">{a.sections.map(s => <section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div>
  </article>;
}
