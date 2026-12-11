const education = [
  {
    date: 'Expected December 2027',
    title: 'B.Eng. in Intelligent Systems Engineering',
    organization: 'Universidad Autónoma de San Luis Potosí · Mexico',
    detail: 'Undergraduate studies focused on intelligent systems, programming, and computational problem-solving.',
  },
  {
    date: 'Expected December 2027',
    title: 'B.S. in Applied Computer Science',
    organization: 'City University of Seattle · Dual-degree program',
    detail: 'Complementary studies in applied computer science and software development.',
  },
]

const experience = [
  {
    date: 'Ongoing',
    title: 'LightClass · Astroinformatics research project',
    organization: 'Machine learning and variable-star classification',
    detail: 'Working with DESC-ELAsTiCC2 light-curve data and comparing machine-learning approaches for classifying variable stars. The initial comparison of three models has been completed; the broader project is ongoing.',
  },
  {
    date: '2026',
    title: 'Rubin Community Workshop',
    organization: 'SLAC National Accelerator Laboratory · Menlo Park, California',
    detail: 'Participated in the community workshop and presented research through a poster and flash talk.',
  },
  {
    date: '2026',
    title: 'Stanford University Community Workshop',
    organization: 'Stanford University',
    detail: 'Attended a week-long community workshop and presented a star-classification project.',
  },
]

function TimelineItem({ item }) {
  return (
    <article className="timeline-item">
      <span className="timeline-date">{item.date}</span>
      <div className="timeline-content">
        <h3>{item.title}</h3>
        <p className="timeline-org">{item.organization}</p>
        <p>{item.detail}</p>
      </div>
    </article>
  )
}

function Resume() {
  return (
    <div className="inner-page">
      <section className="page-intro resume-intro">
        <p className="eyebrow">BACKGROUND & EXPERIENCE</p>
        <h1>My <em>resume.</em></h1>
        <p className="intro-lead">
          A snapshot of my education, research experience, and continued growth
          as a developer and researcher.
        </p>
      </section>

      <section className="resume-section">
        <div className="resume-label">
          <span>01</span>
          <h2>Education</h2>
        </div>
        <div className="timeline">
          {education.map((item) => <TimelineItem item={item} key={item.title} />)}
        </div>
      </section>

      <section className="resume-section">
        <div className="resume-label">
          <span>02</span>
          <h2>Research & experiences</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => <TimelineItem item={item} key={item.title} />)}
        </div>
      </section>

      <section className="resume-callout">
        <div>
          <p className="eyebrow">ALWAYS LEARNING</p>
          <h2>Growing through projects, research, and collaboration.</h2>
        </div>
        <p>
          My experience is still developing. I approach each project as an
          opportunity to strengthen my technical foundation and learn from
          people working in different fields.
        </p>
      </section>
    </div>
  )
}

export default Resume
