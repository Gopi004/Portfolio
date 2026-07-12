import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>A little about me</h2>
        </Reveal>
        <Reveal className="about-grid">
          <div>
            <p>
              I'm a final-year Computer Science student who enjoys the full stack of building
              things — from designing a clean interface to reasoning about what happens when
              a system is put under real, adversarial pressure.
            </p>
            <p>
              I truly enjoy bridging the gap between complex backend logic and clean, intuitive user experiences. My development toolkit focuses heavily on creating dynamic, responsive frontends with React and Tailwind CSS, while building robust, scalable backend systems using FastAPI and Python.
            </p>
            <p>
              Driven by logic in code and creativity in art, I love bringing a unique visual perspective to technical problem-solving. Always open to collaborating on innovative projects and internship opportunities.
            </p>
          </div>
          <div className="fact-list">
            <div className="fact"><span className="k">role</span><span className="v">CS Student & Developer</span></div>
            <div className="fact"><span className="k">focus</span><span className="v">Full-stack + Applied ML</span></div>
            <div className="fact"><span className="k">based in</span><span className="v">Kerala, India</span></div>
            <div className="fact"><span className="k">status</span><span className="v">Open to internships</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
