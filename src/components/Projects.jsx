import Reveal from './Reveal.jsx'
import { PROJECTS } from '../data.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Selected work</h2>
        </Reveal>
        <div className="project-list">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} className="project-card" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="project-index">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <span className="badge">{p.badge}</span>
                <h3>{p.title}</h3>
                <p className="pdesc">{p.desc}</p>
                <div className="plinks">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.href}>{l.label}</a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
