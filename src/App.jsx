import { useState } from "react";
import { profile, experience, projects, skills, certifications, hackathons, contact } from "./data";

export default function App() {
  const [active, setActive] = useState(0);
  const p = projects[active];
  const ticker = [...profile.ticker, ...profile.ticker];

  return (
    <>
      <nav className="nav" aria-label="Main">
        <a className="brand" href="#top" aria-label="Home">{profile.name[0]}</a>
        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
        <a className="btn small" href="#contact">Let’s talk</a>
      </nav>

      <header id="top" className="hero">
        <p className="badge">💜 Hello, I’m</p>
        <h1><em>{profile.name}</em><span className="role">{profile.title}</span></h1>
        <p className="lede">{profile.lede}</p>
        <div className="stage">
          <div className="disc"><span aria-hidden="true">{profile.name[0]}</span></div>
          {profile.photo && <img className="photo" src={profile.photo} alt={profile.name} />}
          <div className="chip left"><b>{projects.length}</b> featured projects</div>
          <div className="chip right"><b>2024–2028</b> B.Tech IT</div>
          <div className="cta">
            <a className="btn" href="#projects">View projects ↗</a>
            <a className="btn ghost" href="#contact">Contact me</a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="about">
          <div>
            <h2>About me</h2>
            <p className="aboutText">{profile.about}</p>
            <p className="college">{profile.college}</p>
          </div>
          <div className="minis">
            {profile.aboutCards.map((c) => (
              <div className="mini" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>
            ))}
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">{ticker.map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>

        <section id="experience" className="experience">
          <h2>Internship experience</h2>
          <div className="hackgrid">
            {experience.map((e) => (
              <div className="mini" key={e.role}>
                <h3>{e.role}</h3>
                <p className="kind">{e.place} · {e.when}</p>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="dark">
          <span className="blob b1" /><span className="blob b2" />
          <h2>Tech stack</h2>
          <div className="glassgrid">
            {skills.map((s) => (
              <div className="glass" key={s.group}>
                <h3>{s.group}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="projects">
          <h2>Featured projects</h2>
          <div className="split">
            <ul className="index">
              {projects.map((x, i) => (
                <li key={x.name}>
                  <button className={i === active ? "on" : ""} aria-pressed={i === active} onClick={() => setActive(i)}>{x.name}</button>
                </li>
              ))}
            </ul>
            <article className="detail" key={p.name} aria-live="polite">
              <p className="kind">{p.kind}</p>
              <p>{p.text}</p>
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="links">
                {p.live && <a href={p.live}>Open live demo</a>}
                {p.code && <a href={p.code}>View code ↗</a>}
              </p>
            </article>
          </div>
        </section>

        <section className="hacks">
          <h2>Certifications</h2>
          <div className="hackgrid">
            {certifications.map((c) => (
              <div className="mini" key={c.name}><h3>{c.name}</h3><p>{c.text}</p></div>
            ))}
          </div>
        </section>

        <section className="hacks">
          <h2>Accomplishments</h2>
          <div className="hackgrid">
            {hackathons.map((h) => (
              <div className="mini" key={h.name}><h3>{h.name}</h3><p>{h.text}</p></div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <h2>Let’s connect 💜</h2>
        <p>I’m open to internship and placement conversations.</p>
        <p className="cta2">
          <a className="btn dark" href={`mailto:${contact.email}`}>{contact.email}</a>
          {contact.phone && <a className="btn ghost" href={`tel:+91${contact.phone}`}>{contact.phone}</a>}
          <a className="btn ghost" href={contact.github}>GitHub</a>
          <a className="btn ghost" href={contact.linkedin}>LinkedIn</a>
        </p>
      </footer>
    </>
  );
}
