"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "/outil", label: "L’outil" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/ressources", label: "Ressources" },
  { href: "/atelier", label: "L’atelier" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // menu du téléphone : Échap le referme et rend le focus au bouton
  useEffect(() => {
    if (!ouvert) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouvert]);

  const fermer = () => setOuvert(false);

  return (
    <>
      <a href="#contenu" className="saut">
        Aller au contenu
      </a>
      <header id="entete" className={`${styles.nav} ${scrolled || ouvert ? styles.navScrolled : ""}`}>
        <div className={styles.progress} style={{ width: `${progress}%` }} />
        <div className={`${styles.inner} ${scrolled ? styles.innerScrolled : ""}`}>
          <a href="/" className={styles.logo} aria-label="PMO Lab — accueil">
            <span className={styles.logoPmo}>PMO</span>
            <span className={styles.logoLab}>LAB</span>
          </a>
          <button
            ref={bouton}
            type="button"
            className={styles.bouton}
            aria-expanded={ouvert}
            aria-controls="menu-principal"
            onClick={() => setOuvert((o) => !o)}
          >
            {ouvert ? "Fermer" : "Menu"}
          </button>
          <nav
            id="menu-principal"
            className={`${styles.links} ${ouvert ? styles.linksOuvert : ""}`}
            aria-label="Navigation principale"
          >
            {/* une vraie liste, annoncée comme telle (role="list" : Safari l'oublie sans puces) */}
            <ul role="list" className={styles.liste}>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={fermer}
                    className={`${styles.link} ${pathname === l.href ? styles.linkActive : ""}`}
                    aria-current={pathname === l.href ? "page" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/connexion"
                  onClick={fermer}
                  className={`${styles.link} ${styles.connexion} ${pathname === "/connexion" ? styles.linkActive : ""}`}
                  aria-current={pathname === "/connexion" ? "page" : undefined}
                >
                  Connexion
                </a>
              </li>
              <li>
                <a href="/atelier#demo" onClick={fermer} className={styles.cta}>
                  Demander une démo
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
