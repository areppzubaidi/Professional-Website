import React from "react";
import "./App.scss";

import {
  greeting,
  socialMediaLinks,
  activities,
  skillsSection,
  highlights,
  bigProjects,
  hiringHook,
  workExperiences,
  achievementSection,
  contactInfo,
  resumeSection,
  isHireable,
} from "./portfolio";

/* ------------------------------------------------------------------------------------------------
   A word on this file.

   The previous build was the DeveloperFolio template: a splash animation, a lottie illustration, and
   a section order that existed because the template shipped it. The splash had a real cost — search
   engines and link previews that screenshot the page captured the loading screen, not the content.
   That is why the site appeared blank to anything that did not wait two seconds.

   This is a single, self-contained layout. Content still lives in portfolio.js; nothing here invents
   a claim. The ornaments are inline SVG so there is no image request and no font dependency for them.
   ------------------------------------------------------------------------------------------------ */

const Star = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="30" y="30" width="40" height="40" />
      <rect x="30" y="30" width="40" height="40" transform="rotate(45 50 50)" />
      <circle cx="50" cy="50" r="6" />
    </g>
  </svg>
);

const Spark = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <line x1="50" y1="8" x2="50" y2="92" />
      <line x1="8" y1="50" x2="92" y2="50" />
      <line x1="20" y1="20" x2="80" y2="80" />
      <line x1="80" y1="20" x2="20" y2="80" />
    </g>
  </svg>
);

const Songket = () => (
  <svg className="songket" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id="songket-star" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="none" />
        <path d="M12 1.5 L14.4 8 L21 12 L14.4 16 L12 22.5 L9.6 16 L3 12 L9.6 8 Z"
              fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
        <path d="M12 5 L19 12 L12 19 L5 12 Z"
              fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" opacity="0.55" />
      </pattern>
    </defs>
    <rect width="1200" height="24" fill="url(#songket-star)" />
  </svg>
);

const NAV = [
  { id: "hero", label: "intro" },
  { id: "days", label: "days" },
  { id: "stack", label: "stack" },
  { id: "work", label: "work" },
  { id: "trace", label: "trace" },
  { id: "talk", label: "talk" },
];

function App() {
  const stats = highlights?.display ? highlights.stats : [];

  return (
    <div className="page">
      <div className="glow" aria-hidden="true" />

      {/* ── hero ─────────────────────────────────────────────────────────────── */}
      <header className="wrap hero" id="hero">
        <Star className="orn orn--a" />
        <Spark className="orn orn--b" />

        <p className="kicker">
          <span className="kicker__bar" />
          {isHireable ? "open to platform work" : "not looking right now"}
          <span className="kicker__sep">/</span>
          kuala lumpur
        </p>

        <h1 className="name">
          {greeting.username.split(" ").map((word, i) => (
            <span className="name__word" key={word}>
              {word}
              {i === 0 && <span className="name__slash" aria-hidden="true" />}
            </span>
          ))}
        </h1>

        <div className="tagline" aria-label="devops · platform · operations">
          <span>devops engineer</span>
          <span>self-hosted kubernetes</span>
          <span>writes down what broke</span>
        </div>

        <p className="lede">
          I run a Kubernetes platform at home the way production is supposed to be run.{" "}
          <em>I have the restore logs to prove it.</em> Three nodes, one git repository,
          secrets sealed as ciphertext, and a recovery path rehearsed until it passed.
        </p>

        <div className="cta">
          <a className="btn btn--solid" href="#work">See the work</a>
          <a className="btn btn--ghost" href={`mailto:${contactInfo.email_address}`}>Let's talk</a>
          {/* The résumé button appears only when resumeSection.display is true AND a real PDF has been
              dropped at public/resume.pdf. The previous build shipped a template placeholder behind a
              live-looking button, which is worse than no button at all. */}
          {resumeSection?.display && (
            <a
              className="btn btn--ghost"
              href={`${process.env.PUBLIC_URL || ""}/resume.pdf`}
              target="_blank"
              rel="noreferrer"
            >
              Résumé (PDF)
            </a>
          )}
        </div>

        <ul className="socials">
          {socialMediaLinks.display && (
            <>
              <li><a href={socialMediaLinks.github} target="_blank" rel="noreferrer">github</a></li>
              <li><a href={socialMediaLinks.linkedin} target="_blank" rel="noreferrer">linkedin</a></li>
              <li><a href={socialMediaLinks.gitlab} target="_blank" rel="noreferrer">gitlab</a></li>
              <li><a href={`mailto:${socialMediaLinks.gmail}`}>email</a></li>
            </>
          )}
        </ul>
      </header>

      {/* ── stats band ───────────────────────────────────────────────────────── */}
      {stats.length > 0 && (
        <section className="band" aria-label="Numbers from the platform">
          <Songket />
          <div className="wrap band__inner">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
                <span className="stat__caption">{s.caption}</span>
              </div>
            ))}
          </div>
          <Songket />
        </section>
      )}

      {/* ── what I spend my days on ──────────────────────────────────────────── */}
      {hiringHook.display && (
        <section className="wrap hire" aria-label="For hiring managers">
          <p className="hire__kicker">{hiringHook.kicker}</p>
          <h2 className="hire__line">{hiringHook.line}</h2>
          <ol className="hire__points">
            {hiringHook.points.map((p, i) => (
              <li className="hire__point" key={p.title}>
                <span className="hire__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="hire__title">{p.title}</h3>
                <p className="hire__text">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="wrap section" id="days">
        <div className="section__head">
          <h2 className="section__title">{activities.title}</h2>
          <p className="section__note">{activities.subtitle}</p>
        </div>
        <div className="days">
          {activities.cards.map((c, i) => (
            <article className="day" key={c.title}>
              <span className="day__index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="day__title">{c.title}</h3>
              <p className="day__text">{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── stack ────────────────────────────────────────────────────────────── */}
      <section className="wrap section" id="stack">
        <div className="section__head">
          <h2 className="section__title">{skillsSection.title}</h2>
          <p className="section__note">{skillsSection.subTitle}</p>
        </div>

        <ul className="claims">
          {skillsSection.skills.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>

        <div className="chips">
          {skillsSection.softwareSkills.map((s) => (
            <span className="chip" key={s.skillName}>
              <i className={s.fontAwesomeClassname} aria-hidden="true" />
              {s.skillName}
            </span>
          ))}
        </div>
      </section>

      {/* ── work ─────────────────────────────────────────────────────────────── */}
      <section className="wrap section" id="work">
        <div className="section__head">
          <h2 className="section__title">{bigProjects.title}</h2>
          <p className="section__note">{bigProjects.subtitle}</p>
        </div>

        <div className="work">
          {bigProjects.projects.map((p, i) => (
            <article className="work__item" key={p.projectName}>
              <header className="work__head">
                <span className="work__index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="work__title">{p.projectName}</h3>
              </header>
              {p.hook && <p className="work__hook">{p.hook}</p>}
              <p className="work__desc">{p.projectDesc}</p>

              {p.evidence && (
                <ul className="work__evidence">
                  {p.evidence.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              )}

              <div className="work__meta">
                {p.stack && (
                  <ul className="work__stack">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
                {p.linkState === "private" && (
                  <span className="work__badge">private repo — walkthrough on request</span>
                )}
              </div>

              {p.footerLink && (
                <ul className="work__links">
                  {p.footerLink.map((l) => (
                    <li key={l.name}>
                      <a href={l.url} target="_blank" rel="noreferrer">{l.name} →</a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── trace: experience + certifications ───────────────────────────────── */}
      <section className="wrap section" id="trace">
        <div className="section__head">
          <h2 className="section__title">How I got here</h2>
          <p className="section__note">Helpdesk to platform engineering, in one column</p>
        </div>

        <ol className="trace">
          {workExperiences.experience.map((e) => (
            <li className="trace__item" key={`${e.role}-${e.company}`}>
              <span className="trace__date">{e.date}</span>
              <div className="trace__body">
                <h3 className="trace__role">
                  {e.role} <span className="trace__at">· {e.company}</span>
                </h3>
                <p className="trace__desc">{e.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        {achievementSection.display && (
          <div className="certs">
            {achievementSection.achievementsCards.map((c) => (
              <article className="cert" key={c.title}>
                <img className="cert__logo" src={c.image} alt={c.imageAlt || ""} loading="lazy" />
                <h3 className="cert__title">{c.title}</h3>
                <p className="cert__text">{c.subtitle}</p>
                {c.footerLink?.map((l) => (
                  <a className="cert__link" key={l.name} href={l.url} target="_blank" rel="noreferrer">
                    {l.name} →
                  </a>
                ))}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ── contact ──────────────────────────────────────────────────────────── */}
      <section className="wrap section section--talk" id="talk">
        <Star className="orn orn--c" />
        <h2 className="talk__title">{contactInfo.title}</h2>
        <p className="talk__note">{contactInfo.subtitle}</p>
        <a className="talk__mail" href={`mailto:${contactInfo.email_address}`}>
          {contactInfo.email_address}
        </a>
        <a className="talk__phone" href={`tel:${contactInfo.number.replace(/[^+\d]/g, "")}`}>
          {contactInfo.number}
        </a>
      </section>

      <footer className="foot">
        <span>hand-built, not a template</span>
        <span className="foot__dot" />
        <span>{new Date().getFullYear()}</span>
      </footer>

      {/* ── dock ─────────────────────────────────────────────────────────────── */}
      <nav className="dock" aria-label="Sections">
        {NAV.map((n) => (
          <a className="dock__link" href={`#${n.id}`} key={n.id}>{n.label}</a>
        ))}
      </nav>
    </div>
  );
}

export default App;
