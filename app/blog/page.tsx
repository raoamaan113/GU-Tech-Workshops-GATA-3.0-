import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-parts";
import { Icon } from "../../components/icon";
import { articles } from "../../lib/content";
export const metadata: Metadata = { title: "Blog" };
export default function Blog() {
  return <div className="content-width inner-page"><PageIntro index="11" title="Field notes" description="Practical writing on agentic AI, machine learning and the craft of AI-assisted development."/>
    <div className="article-list">{articles.map((a, i) => <Link key={a.slug} href={`/blog/${a.slug}`} className="article-row"><span className="article-number">0{i + 1}</span><div><div className="eyebrow">{a.topic} · {a.minutes} MIN READ</div><h2>{a.title}</h2><p>{a.summary}</p></div><Icon name="diagonal"/></Link>)}</div>
  </div>;
}
