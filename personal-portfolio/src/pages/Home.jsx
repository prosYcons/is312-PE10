import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> COMPUTER SCIENCE · INTELLIGENT SYSTEMS · ASTROINFORMATICS</p>
          <h1>Building thoughtful technology, <em>one idea at a time.</em></h1>
          <p className="hero-description">
            I’m an Intelligent Systems Engineering student interested in software
            development, machine learning, and the ways computing can help us
            explore complex problems—including those beyond our planet.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/portfolio">Explore my work <span>↗</span></Link>
            <Link className="button button-secondary" to="/about">Get to know me</Link>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract illustration of a planet and orbit">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="planet">
            <div className="planet-highlight" />
          </div>
          <span className="orbit-dot dot-one" />
          <span className="orbit-dot dot-two" />
          <span className="star star-one">✳</span>
          <span className="star star-two">✦</span>
          <span className="art-caption">CURIOUS BY NATURE</span>
        </div>
      </section>

      <section className="home-bottom">
        <div>
          <p className="eyebrow">A LITTLE ABOUT MY APPROACH</p>
          <h2>Curiosity meets problem-solving.</h2>
        </div>
        <p>
          From creating applications to exploring astronomical data, I enjoy
          learning new tools, understanding how systems work, and turning ideas
          into practical projects.
        </p>
      </section>

      <section className="quick-links">
        <Link to="/about" className="quick-card">
          <span className="quick-number">01</span>
          <span><strong>My background</strong><small>Education, interests, and skills</small></span>
          <span className="quick-arrow">↗</span>
        </Link>
        <Link to="/resume" className="quick-card">
          <span className="quick-number">02</span>
          <span><strong>Experience</strong><small>Research, workshops, and learning</small></span>
          <span className="quick-arrow">↗</span>
        </Link>
        <Link to="/portfolio" className="quick-card">
          <span className="quick-number">03</span>
          <span><strong>Selected work</strong><small>Projects and technologies</small></span>
          <span className="quick-arrow">↗</span>
        </Link>
      </section>
    </div>
  )
}

export default Home
