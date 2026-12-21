"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "./icon";

type Nav = { label: string; href: string };
function TypedOutput({ text }: { text: string }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setLength(text.length); return; }
    let count = 0;
    const timer = window.setInterval(() => {
      count = Math.min(text.length, count + 8);
      setLength(count);
      if (count === text.length) window.clearInterval(timer);
    }, 16);
    return () => window.clearInterval(timer);
  }, [text]);
  return <pre><span aria-hidden="true">{text.slice(0, length)}</span><span className="sr-only">{text}</span></pre>;
}
export function Shell({ children, navigation, commands }: { children: React.ReactNode; navigation: Nav[]; commands: Record<string, string> }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [boot, setBoot] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ command: string; output: string }[]>([]);
  const [top, setTop] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);
  const historyIndex = useRef(-1);
  useEffect(() => {
    if (!sessionStorage.getItem("rma-booted") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBoot(true);
      const start = performance.now();
      const timer = window.setInterval(() => {
        const value = Math.min(100, Math.round((performance.now() - start) / 8.5));
        setProgress(value);
        if (value === 100) { window.clearInterval(timer); setBoot(false); sessionStorage.setItem("rma-booted", "1"); }
      }, 35);
      return () => window.clearInterval(timer);
    }
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(v => !v); }
      if (e.code === "Space" && boot) { e.preventDefault(); setBoot(false); sessionStorage.setItem("rma-booted", "1"); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [boot]);
  useEffect(() => {
    if (open && !dialog.current?.open) { dialog.current?.showModal(); field.current?.focus(); }
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);
  useEffect(() => { output.current?.scrollTo(0, output.current.scrollHeight); }, [history]);
  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("reveal-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: .08 });
    document.querySelectorAll(".home-section, .info-card, .timeline-item, .article-row").forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("reveal-ready"); observer.observe(el); }
    });
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const scroll = () => setTop(window.scrollY > 500);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  function run(e: FormEvent) {
    e.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") setHistory([]);
    else setHistory(h => [...h, { command, output: commands[command] ?? `Command not found: ${command}. Type help to see commands.` }]);
    setInput(""); historyIndex.current = -1;
  }
  return <>
    {boot && <div className="boot-screen"><div className="boot-inner"><span className="boot-mark">RMA_</span><p>RMA SYSTEM INITIALIZING...</p><div className="boot-track" role="progressbar" aria-label="Initializing portfolio" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><i style={{width: `${progress}%`}}/></div><small>{progress < 35 ? "Starting interface" : progress < 70 ? "Loading portfolio modules" : "Preparing workspace"} · {progress}%</small><button onClick={() => { setBoot(false); sessionStorage.setItem("rma-booted", "1"); }}>Skip [Space]</button></div></div>}
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="RMA home"><span className="brand-mark">R<span>_</span></span><span className="brand-name">RMA<span className="brand-period">.</span><small>PORTFOLIO</small></span></Link>
        <nav className={menu ? "main-nav expanded" : "main-nav"} aria-label="Main navigation">
          {navigation.map(n => <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className={pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href + "/")) ? "active" : ""}>{n.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="terminal-trigger" onClick={() => setOpen(true)} aria-label="Open terminal"><Icon name="terminal" size={19}/><span>⌘ K</span></button>
          <button className="menu-trigger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? "Close navigation" : "Open navigation"}><Icon name={menu ? "close" : "menu"}/></button>
        </div>
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className="site-footer"><div className="footer-inner"><Link href="/" className="footer-brand">RMA<span>.</span></Link><p>Rao Muhammad Amaan · Karachi, Pakistan</p><div><Link href="/education">Education</Link><Link href="/credentials">Credentials</Link><Link href="/contact">Contact</Link></div></div></footer>
    {top && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><Icon name="up"/></button>}
    <dialog ref={dialog} className="terminal-dialog" onClose={() => setOpen(false)} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="terminal-bar"><span className="window-dots"><i/><i/><i/></span><span>amaan@rma ~ terminal</span><button onClick={() => setOpen(false)} aria-label="Close terminal"><Icon name="close" size={17}/></button></div>
      <div className="terminal-output" ref={output} aria-live="polite">
        <p className="terminal-welcome">RMA portfolio shell. Type <b>help</b> to explore.</p>
        {history.map((h, i) => <div key={i}><p><span className="accent">amaan@rma:~$</span> {h.command}</p><TypedOutput text={h.output}/></div>)}
      </div>
      <form className="terminal-input" onSubmit={run}><label htmlFor="terminal-command">amaan@rma:~$</label><input id="terminal-command" ref={field} value={input} onChange={e => setInput(e.target.value)} autoComplete="off" spellCheck={false}
        onKeyDown={e => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault(); const idx = Math.max(-1, Math.min(history.length - 1, historyIndex.current + (e.key === "ArrowUp" ? 1 : -1)));
            historyIndex.current = idx; setInput(idx < 0 ? "" : history[history.length - 1 - idx]?.command ?? "");
          }
          if (e.key === "Tab" && input) { const match = [...Object.keys(commands), "clear"].find(k => k.startsWith(input.toLowerCase())); if (match) { e.preventDefault(); setInput(match); } }
        }}/></form>
    </dialog>
  </>;
}
