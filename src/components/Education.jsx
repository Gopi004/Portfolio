import Reveal from './Reveal.jsx'
import { TIMELINE } from '../data.js'

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Education</h2>
        </Reveal>
        <Reveal className="timeline">
          {TIMELINE.map((t) => (
            <div className="tl-item" key={t.title}>
              <div className="tl-date">{t.date}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
