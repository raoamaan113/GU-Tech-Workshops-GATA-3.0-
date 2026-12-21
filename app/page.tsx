import Link from "next/link";
import Image from "next/image";
import { Globe } from "../components/globe";
import { Icon } from "../components/icon";
import { ProjectTile } from "../components/project-browser";
import { SectionHeading } from "../components/page-parts";
import { projects, profile } from "../lib/content";

export default function Home() {
  return <>
    <section className="hero-wrap">
      <div className="hero-grid-bg" aria-hidden="true"/>
      <div className="hero content-width">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot"/> OPEN TO INTERNSHIPS & TRAINEE ROLES</div>
          <div className="hero-greeting"><span className="prompt-mark">❯</span> Hello, World! I&apos;m</div>
          <h1>Rao Muhammad<br/><span>Amaan<span className="accent">.</span></span></h1>
          <h2>Building Intelligent Systems.<br/>Engineering the Future.</h2>
          <p>I&apos;m a Computer Science student passionate about Artificial Intelligence, machine learning and agentic systems that solve real-world problems.</p>
          <div className="hero-actions">
            <Link href="/projects" className="button primary">View My Projects <Icon name="arrow" size={19}/></Link>
            <Link href="/contact" className="button secondary"><Icon name="mail" size={18}/> Let&apos;s Connect</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-frame">
            <div className="frame-top"><span><i/> GLOBAL NODE</span><span>RMA / 01</span></div>
            {profile.portrait ? <div className="portrait-frame"><Image src={profile.portrait} alt={profile.name} fill sizes="(max-width: 680px) 85vw 450px"/></div> : <Globe/>}
            <div className="frame-bottom"><span><Icon name="globe" size={15}/> KARACHI, PK</span><span>24.86° N / 67.01° E</span></div>
          </div>
        </div>
      </div>
      <div className="hero-meta content-width">
        <div><span>01 / FOCUS</span><strong>Agentic AI & ML</strong></div>
        <div><span>02 / STUDYING</span><strong>BS Computer Science</strong></div>
        <div><span>03 / BASED IN</span><strong>Karachi, Pakistan</strong></div>
        <Link href="/about" className="meta-explore">Explore profile <Icon name="arrow" size={17}/></Link>
      </div>
    </section>
    <div className="tech-strip"><div className="content-width">{["PYTHON", "FASTAPI", "LANGGRAPH", "CREWAI", "RAG", "FLUTTER", "SQL"].map(t => <span key={t}><i>✳</i> {t}</span>)}</div></div>
    <section className="content-width home-section">
      <SectionHeading index="04" title="Selected projects" href="/projects" link="All projects"/>
      <div className="project-grid">{projects.slice(0, 3).map((p, i) => <ProjectTile key={p.slug} project={p} index={i}/>)}</div>
    </section>
    <section className="content-width home-section directory">
      <SectionHeading index="00" title="Explore the portfolio"/>
      <div className="directory-grid">
        {[
          ["About me", "/about", "code"], ["Technical skills", "/skills", "layers"], ["Experience", "/experience", "brief"],
          ["AI laboratory", "/lab", "brain"], ["Education", "/education", "book"], ["Credentials", "/credentials", "grid"],
          ["Leadership", "/leadership", "brief"], ["Research", "/research", "globe"], ["Blog", "/blog", "terminal"],
        ].map(([title, href, icon]) => <Link key={href} href={href}><Icon name={icon}/><strong>{title}</strong><Icon name="diagonal" size={17}/></Link>)}
      </div>
    </section>
    <section className="content-width home-section"><div className="callout"><div><div className="eyebrow">CONTACT / RMA</div><h2>Let&apos;s build something.</h2><p>Explore opportunities to collaborate with {profile.name}.</p></div><Link href="/contact" className="button primary">Get in touch <Icon name="arrow"/></Link></div></section>
  </>;
}
