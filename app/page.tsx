"use client";

import { useEffect, useState } from "react";

const projects = [
  { title: "Coming soon", description: "A new project is currently in the works.", tag: "01" },
  { title: "Coming soon", description: "A new project is currently in the works.", tag: "02" },
  { title: "Coming soon", description: "A new project is currently in the works.", tag: "03" },
];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const initial =
      saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    queueMicrotask(() => setTheme(initial));
    document.documentElement.dataset.theme = initial;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span>Evanz Kyle</span>
          <span>Tumbaga</span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#stack" onClick={closeMenu}>Tech Stack</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" /></svg>
            )}
          </button>
          <a className="hire-button" href="#contact">Hire me</a>
          <button
            className={menuOpen ? "menu-button menu-open" : "menu-button"}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow">Based in the Philippines</p>
            <h1>Hi, I&apos;m Evanz Kyle<br />Tumbaga.</h1>
            <p className="hero-text">
              I build thoughtful digital products, practical interfaces, and clean experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects <span>↗</span></a>
              <a className="button button-secondary" href="#about">About me</a>
            </div>
          </div>

          <div className="profile-card reveal">
            <img src="/images/pfp123.jpg" alt="Evanz Kyle Tumbaga" onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="profile-fallback">ET</div>
            <div className="profile-label">Evanz Kyle Tumbaga</div>
          </div>
        </section>

        <section className="about section reveal" id="about">
          <h2>About me</h2>
          <p>
            I am a curious designer and developer who enjoys turning simple ideas into useful,
            memorable digital experiences. I care deeply about detail, accessibility, and products
            that feel clear from the very first interaction.
          </p>
        </section>

        <section className="stack-section section reveal" id="stack">
          <h2>Tech stack</h2>
          <div className="stack-list" aria-label="Technologies">
            {["JavaScript", "React", "Next.js", "Tailwind", "TypeScript", "HTML", "CSS", "Git"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading reveal">
            <h2>My projects</h2>
            <a href="#projects">View all <span>↗</span></a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.tag}>
                <div className="project-image coming-soon"><span>{project.tag}</span></div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section reveal" id="education">
          <div className="education-copy">
            <p className="eyebrow">My certificate</p>
            <h2>Educational Trip</h2>
            <p>
              A milestone from my learning journey. This certificate represents growth,
              curiosity, and the work behind every new skill.
            </p>
            <a className="button button-light" href="/images/certificate123.jpg" target="_blank" rel="noreferrer">View certificate</a>
          </div>
          <a className="certificate-card" href="/images/certificate123.jpg" target="_blank" rel="noreferrer" aria-label="View certificate">
            <img src="/images/certificate123.jpg" alt="Certificate" onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <span>Certificate</span>
          </a>
        </section>

        <section className="gallery section" aria-label="Project gallery">
          <div className="section-heading reveal">
            <h2>More moments</h2>
          </div>
          <div className="gallery-grid">
            {["TA1", "TA2", "TA3", "TA4", "TA5", "TA6", "TA7", "TA8"].map((name) => (
              <figure className="gallery-card reveal" key={name}>
                <img src={`/images/${name}.jpg`} alt={`${name} gallery photo`} onError={(event) => { event.currentTarget.style.display = "none"; }} />
              </figure>
            ))}
          </div>
        </section>

        <section className="contact section reveal" id="contact">
          <div>
            <p className="eyebrow">Let&apos;s work together</p>
            <h2>Have a project in mind?<br />Let&apos;s talk.</h2>
          </div>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:kyleevanz13@gmail.com">Send an email <span>↗</span></a>
            <div className="social-links" aria-label="Social links">
              <a href="https://www.instagram.com/ebansotch?fqnt=MW56bDljYWQyNncwZA%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>
              </a>
              <a href="https://www.facebook.com/evanz.kyle96?mibextid=wwXIfr&rdid=HOU4PqMjzUECyfqp&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1AEfzyjdzX%2F%3Fmibextid%3DwwXIfr" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z" /></svg>
              </a>
              <a href="https://github.com/ebansambot-ctrl" target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.88c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 7.3c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Evanz Kyle Tumbaga</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
