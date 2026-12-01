import TransitMap from "@/components/TransitMap";
import { site, stops, type Stop } from "@/data/stops";

const Icon = {
  github: (
    <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 5.5h18v13H3z M3 6l9 7 9-7"/></svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M6 2.5h8l4 4v15H6z M14 2.5v4h4 M9 12h6 M9 16h6"/></svg>
  ),
};

function Links({ big = false }: { big?: boolean }) {
  return (
    <div className={`social ${big ? "big" : ""}`}>
      <a href={site.github} target="_blank" rel="noreferrer">{Icon.github}<span>GitHub</span></a>
      <a href={site.linkedin} target="_blank" rel="noreferrer">{Icon.linkedin}<span>LinkedIn</span></a>
      <a href={`mailto:${site.email}`}>{Icon.mail}<span>Email</span></a>
      <a href={site.resume} target="_blank" rel="noreferrer">{Icon.doc}<span>Resume</span></a>
    </div>
  );
}

function Mark({ kind }: { kind: Stop["kind"] }) {
  return <span className={`mark ${kind}`} aria-hidden />;
}

export default function Home() {
  const experience = stops.filter((s) => s.kind === "internship").reverse();
  const projects = stops.filter((s) => s.kind === "project").reverse();
  const campus = stops.filter((s) => s.kind === "campus");

  return (
    <main>
      <header className="nav">
        <a href="#top" className="nav-name">
          <span className="roundel" aria-hidden><span /></span>
          {site.name}
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#line">Line</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* ── Hero ── */}
      <section id="top" className="hero wrap">
        <div className="badges">
          <p className="status"><span className="pulse" />{site.status}</p>
          <p className="status roles">{site.roles}</p>
        </div>
        <h1>{site.name}</h1>
        <p className="headline"><em>{site.headline}</em></p>
        <Links />
      </section>

      {/* ── About ── */}
      <section id="about" className="wrap section">
        <h2 className="eyebrow">About</h2>
        <div className="about-grid">
          <div className="summary">
            {site.summary.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <dl className="facts">
            <div>
              <dt>Education</dt>
              <dd>
                <strong>{site.education.school}</strong>
                <span>{site.education.degree}</span>
                <span>{site.education.when} · GPA {site.education.gpa}</span>
                <span className="coursework">{site.education.coursework}</span>
              </dd>
            </div>
            {Object.entries(site.skills).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className="chips">{v.map((x) => <span key={x}>{x}</span>)}</dd>
              </div>
            ))}
            <div>
              <dt>Based in</dt>
              <dd>{site.location}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── Map ── */}
      <section id="line" className="section map-section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="eyebrow">The line so far</h2>
            <div className="legend">
              <span><Mark kind="internship" /> Internship</span>
              <span><Mark kind="project" /> Project</span>
              <span><Mark kind="campus" /> Leadership</span>
            </div>
          </div>
          <p className="hint">Everything in order, oldest on the left. <span className="desk">Click any stop.</span><span className="mob">Swipe to follow the line, tap a stop.</span></p>
        </div>
        <TransitMap />
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="wrap section">
        <h2 className="eyebrow">Experience</h2>
        <div className="rows">
          {experience.map((s) => (
            <article key={s.id} className="row">
              <div className="row-meta">
                <span>{s.when}</span>
                <span>{s.where}</span>
              </div>
              <div className="row-body">
                <h3>{s.title}</h3>
                <p className="row-role">{s.role}</p>
                <p>{s.summary}</p>
                {s.tags && s.tags.length > 0 && (
                  <div className="chips row-tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
                )}
                {s.bullets && s.bullets.length > 0 && (
                  <details className="more">
                    <summary><span className="open-txt">Details</span><span className="close-txt">Less</span></summary>
                    <ul>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="wrap section">
        <h2 className="eyebrow">Projects</h2>
        <div className="cards">
          {projects.map((s, i) => (
            <article key={s.id} className="card">
              <div className="card-top">
                <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
                {s.links?.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="card-link">{l.label} ↗</a>
                ))}
              </div>
              <h3>{s.title}</h3>
              <p className="row-role">{s.role}</p>
              <p>{s.summary}</p>
              {s.tags && s.tags.length > 0 && (
                <div className="chips">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
              )}
              {s.bullets && s.bullets.length > 0 && (
                <details className="more">
                  <summary><span className="open-txt">How I built it</span><span className="close-txt">Less</span></summary>
                  <ul>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
                </details>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="wrap section">
        <h2 className="eyebrow">Leadership</h2>
        <div className="rows">
          {campus.map((s) => (
            <article key={s.id} className="row compact">
              <div className="row-meta"><span>{s.when}</span></div>
              <div className="row-body">
                <h3>{s.title} <span className="row-role inline">{s.role}</span></h3>
                <p>{s.summary}</p>
                {s.bullets && s.bullets.length > 0 && (
                  <details className="more">
                    <summary><span className="open-txt">Details</span><span className="close-txt">Less</span></summary>
                    <ul>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="contact">
        <div className="wrap">
          <p className="eyebrow light">Next stop</p>
          <h2>Let&apos;s build something <em>together.</em></h2>
          <p className="contact-sub">I&apos;m looking for Summer 2027 internships and Spring or Fall 2027 co-ops in software engineering, product management, and AI/ML, especially forward deployed roles. The fastest way to reach me is email.</p>
          <Links big />
          <p className="footnote">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </section>
    </main>
  );
}
