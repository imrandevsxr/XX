 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Experience", "/experience"],
  ["Services", "/services"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const saved = window.localStorage.getItem("ae-theme");
    const preferred = saved === "light" || saved === "dark" ? saved : "dark";
    setTheme(preferred);
    document.documentElement.dataset.theme = preferred;
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("ae-theme", next);
  }

  function closeMenu() { setMenuOpen(false); }

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="nav-shell">
      <Link href="/" className="brand" onClick={closeMenu} aria-label="AL Emran home"><span className="brand-mark">AE</span><span className="brand-name">AL EMRAN<span>DEVELOPER PORTFOLIO</span></span></Link>
      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => <Link href={href} key={href} onClick={closeMenu}>{label}</Link>)}
        <Link className="mobile-contact" href="/contact" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></Link>
      </nav>
      <div className="nav-actions">
        <button className="theme-button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button>
        <Link href="/contact" className="nav-cta">Let’s talk <ArrowUpRight size={15} /></Link>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>
  </header>;
}
