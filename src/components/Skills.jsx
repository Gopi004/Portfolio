import Reveal from './Reveal.jsx'
import c from '../assets/c.svg'
import cpp from '../assets/cpp.svg'
import python from '../assets/python.svg'
import java from '../assets/java.svg'
import react from '../assets/react.svg'
import html from '../assets/html.svg'
import css from '../assets/css.svg'
import tailwind from '../assets/tailwind.svg'
import js from '../assets/js.svg'
import fastapi from '../assets/fastapi.svg'
import mysql from '../assets/mysql.svg'
import git from '../assets/git.svg'
import github from '../assets/github.svg'
import vscode from '../assets/vscode.svg'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Tools I reach for</h2>
        </Reveal>

        <div className="skills-list">
          <Reveal className="skill-group" style={{ transitionDelay: '0ms' }}>
            <div className="skill-title">LANGUAGES</div>
            <div className="skill-list">
              <div className="skill-item">
                <img src={python} alt="Python" className="skill-icon" />
                <span className="tag">Python</span>
              </div>
              <div className="skill-item">
                <img src={java} alt="Java" className="skill-icon" />
                <span className="tag">Java</span>
              </div>
              <div className="skill-item">
                <img src={c} alt="C" className="skill-icon" />
                <span className="tag">C</span>
              </div>
              <div className="skill-item">
                <img src={cpp} alt="C++" className="skill-icon" />
                <span className="tag">C++</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="skill-group" style={{ transitionDelay: '60ms' }}>
            <div className="skill-title">FRONTEND</div>
            <div className="skill-list">
              <div className="skill-item">
                <img src={react} alt="React" className="skill-icon" />
                <span className="tag">React</span>
              </div>
              <div className="skill-item">
                <img src={html} alt="HTML5" className="skill-icon" />
                <span className="tag">HTML5</span>
              </div>
              <div className="skill-item">
                <img src={css} alt="CSS3" className="skill-icon" />
                <span className="tag">CSS3</span>
              </div>
              <div className="skill-item">
                <img src={tailwind} alt="Tailwind" className="skill-icon" />
                <span className="tag">Tailwind</span>
              </div>
              <div className="skill-item">
                <img src={js} alt="JavaScript" className="skill-icon" />
                <span className="tag">JavaScript</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="skill-group" style={{ transitionDelay: '120ms' }}>
            <div className="skill-title">BACKEND & DATA</div>
            <div className="skill-list">
              <div className="skill-item">
                <img src={fastapi} alt="FastAPI" className="skill-icon" />
                <span className="tag">FastAPI</span>
              </div>
              <div className="skill-item">
                <img src={mysql} alt="MySQL" className="skill-icon" />
                <span className="tag">MySQL</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="skill-group" style={{ transitionDelay: '180ms' }}>
            <div className="skill-title">TOOLS</div>
            <div className="skill-list">
              <div className="skill-item">
                <img src={git} alt="Git" className="skill-icon" />
                <span className="tag">Git</span>
              </div>
              <div className="skill-item">
                <img src={github} alt="GitHub" className="skill-icon" />
                <span className="tag">GitHub</span>
              </div>
              <div className="skill-item">
                <img src={vscode} alt="VS Code" className="skill-icon" />
                <span className="tag">VS Code</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
