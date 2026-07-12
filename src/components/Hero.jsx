import Terminal from './Terminal.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="eyebrow"><span className="dot"></span>OPEN TO OPPORTUNITIES</div>
            <h1>
              <span className="hero-greeting">Hello,</span>
              <br />
              <span className="hero-name">I'm Gopikrishna</span>
              <br />
              <span className="hero-role">Web Developer</span>
            </h1>
            <p className="lede">
              I'm Gopi — a computer science student passionate about building intelligent web applications using React, Next.js, and Node.js. I truly enjoy bridging the gap between complex backend logic and clean, intuitive user experiences.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="#projects">View projects →</a>
              <a className="btn btn-ghost" href="#contact">Get in touch</a>
            </div>
          </div>
          <Terminal />
        </div>
      </div>
    </section>
  )
}
