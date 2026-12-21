import { ArrowRight, ArrowUpRight, ArrowUp, Terminal, CodeXml, BrainCircuit, Layers3, Box, LayoutGrid, Globe, BriefcaseBusiness, BookOpen, Mail, Menu, X, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
const icons: Record<string, LucideIcon> = {
  arrow: ArrowRight, diagonal: ArrowUpRight, up: ArrowUp, terminal: Terminal,
  code: CodeXml, brain: BrainCircuit, layers: Layers3, box: Box, grid: LayoutGrid,
  globe: Globe, brief: BriefcaseBusiness, book: BookOpen, mail: Mail, menu: Menu, close: X,
};
export function Icon({ name, size = 20, style }: { name: string; size?: number; style?: CSSProperties }) {
  const Component = icons[name] || LayoutGrid;
  return <Component size={size} strokeWidth={1.6} aria-hidden="true" style={style}/>;
}
