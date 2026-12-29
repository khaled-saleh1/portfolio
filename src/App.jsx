import { useState } from 'react'
import MultiView from './MultiView.jsx'
import { education, jobs, links, projects, skills } from './content.js'

function Demo({ video, name }) {
  const [playing, setPlaying] = useState(false)
  if (playing) {
    return (
      <iframe
        className="media"
        src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`}
        title={`${name} demo video`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <button type="button" className="media media-button" onClick={() => setPlaying(true)}>
      <img src={`https://i.ytimg.com/vi/${video}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="play">Play demo<span className="sr-only"> of {name}</span></span>
    </button>
  )
}

function Points({ items }) {
  return (
    <ul className="points">
      {items.map((item) => {
        const { text, link } = typeof item === 'string' ? { text: item } : item
        return (
          <li key={text}>
            {text}
            {link && <> <a href={link.href}>{link.label}</a></>}
          </li>
        )
      })}
    </ul>
  )
}

function Entry({ title, subtitle, dates, place, about, points, stack }) {
  return (
    <li>
      <p className="entry-side">{dates}<br />{place}</p>
      <div className="entry-body">
        <h3>{title}</h3>
        <p className="entry-role">{subtitle}</p>
        {about && <p className="entry-about">{about}</p>}
        <Points items={points} />
        {stack && <p className="stack">{stack}</p>}
      </div>
    </li>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to experience</a>
      <header className="top">
        <a className="name" href="#top">Khaled Saleh</a>
        <nav aria-label="Main">
          <a href="#work">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a className="resume" href={links.resume}>Resume (PDF)</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>I build software that keeps live video connected.</h1>
            <p>
              I’m Khaled, a software developer at Matrox in Montreal. I work mostly in C# and .NET, and across the
              stack when a feature needs it.
            </p>
            <p>
              This is a small version of something I built at work: four sources on one screen. Unplug one and see what
              happens to the others.
            </p>
            <ul className="hero-links">
              <li><a href={links.github}>GitHub</a></li>
              <li><a href={links.linkedin}>LinkedIn</a></li>
              <li><a href={`mailto:${links.email}`}>Email</a></li>
              <li><a href={links.resume}>Resume (PDF)</a></li>
            </ul>
          </div>
          <MultiView />
        </section>

        <section id="work" className="block">
          <h2>Experience</h2>
          <ul className="entries">
            {jobs.map((job) => <Entry key={job.company} title={job.company} subtitle={job.role} {...job} />)}
          </ul>
        </section>

        <section id="projects" className="block">
          <h2>Projects</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.id}>
                {p.video ? <Demo video={p.video} name={p.name} /> : <img className="media" src={p.image} alt={p.alt} loading="lazy" />}
                <div className="project-text">
                  <h3>{p.name}</h3>
                  <p className="project-note">{p.note}</p>
                  <p>{p.text}</p>
                  <Points items={p.points} />
                  <p className="stack">{p.stack}</p>
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href}>{l.label}</a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="block about">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="block">
          <h2>Education</h2>
          <ul className="entries">
            <Entry title={education.school} subtitle={education.degree} {...education} />
          </ul>
        </section>

        <section id="contact" className="contact">
          <h2>Write to me</h2>
          <p className="contact-mail"><a href={`mailto:${links.email}`}>{links.email}</a></p>
          <p className="contact-links">
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.resume}>Resume (PDF)</a>
          </p>
        </section>
      </main>
    </>
  )
}
