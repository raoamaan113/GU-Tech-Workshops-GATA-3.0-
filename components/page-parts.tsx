import Link from "next/link";
import { Icon } from "./icon";
export function PageIntro({ index, title, description }: { index: string; title: string; description: string }) {
  return <div className="page-intro"><Link className="breadcrumb" href="/">RMA <span>/</span> {title}</Link><div className="eyebrow"><span className="accent">[{index}]</span> PORTFOLIO MODULE</div><h1>{title}<span className="accent">.</span></h1><p>{description}</p></div>;
}
export function SectionHeading({ index, title, href, link }: { index: string; title: string; href?: string; link?: string }) {
  return <div className="section-heading"><div><div className="eyebrow"><span className="accent">[{index}]</span> EXPLORE</div><h2>{title}<span className="accent">.</span></h2></div>{href && <Link className="text-link" href={href}>{link || "View all"} <Icon name="arrow" size={18}/></Link>}</div>;
}
