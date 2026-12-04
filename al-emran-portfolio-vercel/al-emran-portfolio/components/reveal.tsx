import type { ReactNode, CSSProperties } from "react";

export default function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const revealStyle = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  return <div className={`reveal ${className}`} style={revealStyle}>{children}</div>;
}
