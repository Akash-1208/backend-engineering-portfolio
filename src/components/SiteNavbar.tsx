import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { motion } from "motion/react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { useTheme } from "@/context/ThemeContext";
import { siteConfig } from "@/config/site";

const anchors = [
  ["Work", "work"],
  ["Experience", "experience"],
  ["Stack", "stack"],
  ["About", "about"],
] as const;

export function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const onHome = pathname === "/";

  return (
    <header className="site-nav">
      <div className="site-nav__inner page-shell">
        <Link className="site-brand" to="/" aria-label="Akash Kanakari homepage">
          <strong>AKASH</strong><span>BACKEND ENGINEER</span>
        </Link>
        <nav className="site-nav__desktop" aria-label="Primary navigation">
          {anchors.map(([label, id]) => {
            const selected = onHome && active === id;
            return (
              <a className={selected ? "is-active" : ""} key={label} href={onHome ? `#${id}` : `/#${id}`}>
                {selected && <motion.span layoutId="nav-packet" className="navigation-packet" transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }} />}
                {label}
              </a>
            );
          })}
          <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
          <Link to={siteConfig.resumeRoute}>Resume</Link>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}<span className="theme-toggle__label">{theme === "dark" ? "LIGHT" : "DARK"}</span>
          </button>
        </nav>
        <div className="site-nav__mobile-actions">
          <button className="theme-toggle theme-toggle--mobile" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button className="site-nav__menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && (
        <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.26 }}>
          {anchors.map(([label, id]) => <a key={label} href={onHome ? `#${id}` : `/#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
          <Link to={siteConfig.resumeRoute} onClick={() => setOpen(false)}>Resume</Link>
          <a href="/#contact" onClick={() => setOpen(false)}>Contact</a>
        </motion.nav>
      )}
    </header>
  );
}
