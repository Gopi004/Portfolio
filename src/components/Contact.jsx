import Reveal from './Reveal.jsx'
import { CONTACT } from '../data.js'

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="contact-box">
          <h2>Let's build something.</h2>
          <p>Open to internships, collaborations, and interesting problems. Reach out any time.</p>
          <div className="contact-links">
            <a className="btn btn-primary" href={`mailto:${CONTACT.email}`}>✉ {CONTACT.email}</a>
            <a className="btn btn-ghost" href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
