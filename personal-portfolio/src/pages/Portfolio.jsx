const projects = [
  {
    number: '01',
    category: 'MOBILE DEVELOPMENT · FLUTTER / DART',
    title: 'AlgoLearn',
    description: 'An educational mobile application designed around programming lessons and interactive learning. The project includes screens for lessons, quizzes, user profiles, rankings, and a learning library.',
    tags: ['Flutter', 'Dart', 'Android'],
    accent: 'project-green',
    visual: 'AL',
  },
  {
    number: '02',
    category: 'COMPUTER GRAPHICS · C++ / OPENGL',
    title: 'OpenGL Graphics Project',
    description: 'A graphics programming project exploring 3D scenes, lighting, and shading. It includes multiple light sources and an option to switch between flat and Gouraud shading.',
    tags: ['C++', 'OpenGL', 'GLFW'],
    accent: 'project-blue',
    visual: '3D',
  },
  {
    number: '03',
    category: 'ASTROINFORMATICS · MACHINE LEARNING',
    title: 'LightClass',
    description: 'An ongoing research project using DESC-ELAsTiCC2 light curves to investigate machine-learning approaches for variable-star classification, with an emphasis on scalable methods relevant to large astronomical surveys.',
    tags: ['Python', 'Machine Learning', 'Astronomy'],
    accent: 'project-violet',
    visual: 'LC',
    status: 'Ongoing research',
  },
  {
    number: '04',
    category: 'WEB DEVELOPMENT · REACT',
    title: 'TaskTrack',
    description: 'A university task-tracking web application concept built with React. Its planned core workflow includes adding, completing, and deleting tasks, with data persistence through localStorage.',
    tags: ['React', 'JavaScript', 'CSS', 'localStorage'],
    accent: 'project-sand',
    visual: 'TT',
    status: 'Course project',
  },
]

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-visual ${project.accent}`}>
        <span className="project-visual-mark">{project.visual}</span>
        <span className="project-index">{project.number}</span>
        <span className="visual-orbit" />
      </div>
      <div className="project-info">
        <div className="project-meta">
          <span>{project.category}</span>
          {project.status && <span className="project-status">{project.status}</span>}
        </div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  )
}

function Portfolio() {
  return (
    <div className="inner-page">
      <section className="page-intro">
        <p className="eyebrow">SELECTED WORK</p>
        <h1>Things I’ve <em>built.</em></h1>
        <p className="intro-lead">
          A selection of academic, personal, and research projects that reflect
          my interests in software, computing, and scientific exploration.
        </p>
      </section>

      <section className="project-list">
        {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
      </section>

      <p className="portfolio-footnote">
        Project descriptions reflect work completed or currently in progress.
        Additional details and source-code links can be added as projects are published.
      </p>
    </div>
  )
}

export default Portfolio
