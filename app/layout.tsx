import type { Metadata } from "next";
import { Shell } from "../components/shell";
import { navigation, profile, projects, skills, experiences, certifications } from "../lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "RMA — Rao Muhammad Amaan | AI & Software Portfolio", template: "%s | RMA Portfolio" },
  description: "Explore Rao Muhammad Amaan's work in agentic AI, machine learning and software engineering.",
  applicationName: "RMA Portfolio",
};
const commands: Record<string, string> = {
  help: "Available commands: help, about, skills, projects, experience, certifications, contact, clear.\nUse ↑ / ↓ for history and Tab to complete.",
  about: `${profile.name}\n${profile.objective}\n${profile.university}`,
  skills: skills.map(s => `${s.name}: ${s.items.join(", ")}`).join("\n"),
  projects: projects.map(p => `• ${p.title} — /projects/${p.slug}`).join("\n"),
  experience: experiences.map(e => `• ${e.role} — ${e.organization}`).join("\n"),
  certifications: certifications.map(c => `• ${c}`).join("\n"),
  contact: "Visit /contact for contact options. Public links can be enabled by the portfolio owner.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased"><Shell navigation={navigation} commands={commands}>{children}</Shell></body></html>;
}
