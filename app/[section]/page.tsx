import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../components/page-parts";
import { Icon } from "../../components/icon";
import { ContactForm } from "../../components/contact-form";
import { profile, skills, experiences, certifications, credentialDetails } from "../../lib/content";
import Image from "next/image";

const sections: Record<string, { index: string; title: string; description: string }> = {
  about: { index: "01", title: "About me", description: "Computer Science student, AI builder and software engineer based in Karachi." },
  skills: { index: "02", title: "Technical skills", description: "The languages, frameworks and tools I use to build intelligent software." },
  experience: { index: "03", title: "Experience", description: "Internships and practical learning across AI, data science and communication." },
  lab: { index: "05", title: "AI laboratory", description: "A closer look at the ideas and methods behind my intelligent systems work." },
  education: { index: "06", title: "Education", description: "My academic foundation in computer science." },
  credentials: { index: "07", title: "Credentials", description: "Certifications, training and continuing learning from my résumé." },
  leadership: { index: "08", title: "Leadership", description: "Team leadership, communication and learning through collaboration." },
  research: { index: "09", title: "Research", description: "Technical exploration, course experiments and writing in progress." },
  contact: { index: "10", title: "Contact", description: "Get in touch about internships, trainee roles and opportunities to collaborate." },
};
type Props = { params: Promise<{ section: string }> };
export function generateStaticParams() { return Object.keys(sections).map(section => ({ section })); }
export async function generateMetadata({ params }: Props) {
  return { title: sections[(await params).section]?.title ?? "Portfolio" };
}
export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  const s = sections[section];
  if (!s) notFound();
  return <div className="content-width inner-page"><PageIntro {...s}/>
    {section === "about" && <div className="detail-panel"><div><h2>My story</h2><p>{profile.objective}</p><p>I enjoy connecting machine learning, software engineering and intelligent automation to build useful applications.</p></div><div><h2>At a glance</h2><p>{profile.degree}<br/>{profile.university}</p><p>Karachi, Pakistan</p></div><Link className="text-link" href="/skills">Explore technical skills <Icon name="arrow"/></Link></div>}
    {section === "skills" && <div className="skill-grid">{skills.map(g => <div className="info-card" key={g.name}><div className="card-icon"><Icon name={g.icon}/></div><h2>{g.name}</h2><div className="tags">{g.items.map(i => <span key={i}>{i}</span>)}</div></div>)}</div>}
    {section === "experience" && <div className="timeline">{experiences.map((e, i) => <details className="timeline-item" key={e.organization} open={i === 0}><summary><span className="eyebrow accent">ROLE / 0{i + 1}</span><h2>{e.organization}</h2><p>{e.role}</p></summary>{("work" in e && e.work) ? <ul>{e.work.map(w => <li key={w}>{w}</li>)}</ul> : <p>Role details and dates have not been published yet.</p>}</details>)}</div>}
    {section === "lab" && <div className="skill-grid">{[
      ["Agent workflows", "Explore task planning, tool use and coordinated agents with CrewAI and LangGraph."],
      ["Retrieval augmented generation", "Connect document retrieval with language models, as in the Pakistan Tourism RAG Chatbot."],
      ["Local language models", "Experiment with Ollama and Llama 3 for the Space Mission Briefing Agent."],
      ["Machine learning", "Build and evaluate classification, forecasting and computer vision workflows."],
    ].map(([title, text]) => <div className="info-card" key={title}><div className="card-icon"><Icon name="brain"/></div><h2>{title}</h2><p>{text}</p></div>)}</div>}
    {section === "education" && <div className="detail-panel"><div className="card-icon"><Icon name="book"/></div><h2>{profile.university}</h2><p>{profile.degree} · Seventh semester</p><p>Course projects include Generative AI and Artificial Intelligence.</p><p className="muted">Graduation date and additional coursework can be added when confirmed.</p></div>}
    {section === "credentials" && <div className="skill-grid">{certifications.map((c, i) => {
      const detail = credentialDetails[c];
      return <div className="info-card" key={c}>
        {detail?.image && <div className="credential-image"><Image src={detail.image} alt={c} fill sizes="(max-width: 680px) 90vw 33vw"/></div>}
        <div className="eyebrow accent">CREDENTIAL / {String(i + 1).padStart(2, "0")}</div><h2>{c}</h2>
        {detail?.issued && <p>Issued {detail.issued}</p>}
        {detail?.verification ? <a className="text-link" href={detail.verification}>Verify credential <Icon name="diagonal"/></a> : <p className="muted">Verification link not yet published.</p>}
      </div>;
    })}</div>}
    {section === "leadership" && <div className="detail-panel"><h2>Project leadership</h2><p>Group lead for the ML Navigator final year project.</p><h2>Communication & collaboration</h2><p>Participation in the Aspire Leadership Program and the ISPR internship contributed to leadership, communication and teamwork practice.</p></div>}
    {section === "research" && <div className="detail-panel"><h2>Technical explorations</h2><p>Course and project work spans retrieval-augmented generation, computer vision and agent-based research workflows.</p><p>Formal publications have not been listed yet.</p><Link className="text-link" href="/blog">Read field notes <Icon name="arrow"/></Link></div>}
    {section === "contact" && <div className="contact-layout"><div className="detail-panel"><div className="card-icon"><Icon name="mail"/></div><h2>Connect with RMA</h2><p>Interested in AI, machine learning or software engineering? Prepare a message using the form.</p>
      {profile.email && <a className="text-link" href={`mailto:${profile.email}`}>Email</a>}
      {profile.linkedin && <a className="text-link" href={profile.linkedin}>LinkedIn <Icon name="diagonal"/></a>}
      {profile.github && <a className="text-link" href={profile.github}>GitHub <Icon name="diagonal"/></a>}
      {!profile.email && <p className="muted">Public contact links have not been enabled yet. The form copies a message draft for you.</p>}
    </div><ContactForm email={profile.email}/></div>}
  </div>;
}
