import profilePhoto from '../assets/me-photo.jpg'

const skillGroups = [
  {
    title: 'Programming',
    skills: ['C++', 'Java', 'JavaScript', 'TypeScript', 'Python', 'Dart'],
  },
  {
    title: 'Development',
    skills: ['React', 'Vite', 'Flutter', 'HTML', 'CSS', 'Git'],
  },
  {
    title: 'Areas of interest',
    skills: ['Machine learning', 'Astroinformatics', 'Data analysis', 'Computer graphics'],
  },
]

function About() {
  return (
    <div className="inner-page">
      <section className="page-intro">
        <p className="eyebrow">A LITTLE CONTEXT</p>
        <h1>About <em>me.</em></h1>
        <p className="intro-lead">
          I’m a student who enjoys working at the intersection of software,
          intelligent systems, and scientific discovery.
        </p>
      </section>

      <section className="about-grid">
        <div className="profile-photo">
            <img src={profilePhoto} alt="Portrait of [Your Name]" />
        </div>
        <div className="about-main">
          <p className="eyebrow">MY STORY</p>
          <h2>Technology is most exciting when it helps answer meaningful questions.</h2>
          <p>
            I study Intelligent Systems Engineering at Universidad Autónoma de
            San Luis Potosí and am also pursuing a dual-degree path in Applied
            Computer Science through City University of Seattle.
          </p>
          <p>
            My interests range from building software applications to exploring
            how machine learning can support astronomy. Through coursework and
            research, I have been developing experience with programming,
            frontend development, data-oriented workflows, and computational
            problem-solving.
          </p>
          <p>
            I value curiosity, continuous learning, and collaboration. I like
            understanding not only how to make something work, but also why a
            particular approach is useful and how it can be improved.
          </p>
        </div>
        <aside className="about-note">
          <span className="note-symbol">✳</span>
          <p className="eyebrow">WHAT DRIVES ME</p>
          <h3>Keep asking better questions.</h3>
          <p>
            Explore unfamiliar ideas, build with intention, and connect
            disciplines that can learn from one another.
          </p>
        </aside>
      </section>

      <section className="skills-section">
        <div className="section-heading">
          <p className="eyebrow">TOOLS & INTERESTS</p>
          <h2>What I work with</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
