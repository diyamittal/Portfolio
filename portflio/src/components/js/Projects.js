import '../css/Projects.css';

const projects = [
  {
    title: 'Daily Delights — E-commerce Website',
    points: [
      'Built a full-featured e-commerce platform with product listings, cart, and order management.',
      'Integrated React frontend with Node.js/Express backend and MongoDB for data persistence.',
    ],
    tags: ['ReactJS', 'NodeJS', 'MongoDB', 'MERN'],
    code: 'https://github.com/diyamittal/daily-delights-website',
  },
  {
    title: 'SnapText — Text Summarisation Website',
    points: [
      'Developed an intuitive web app for summarising long texts using NLP techniques.',
      'Enabled length-controlled summarisation with a clean UI for user input and result display.',
    ],
    tags: ['Python', 'NLP', 'Flask'],
    demo: null,
    code: 'https://github.com/diyamittal/snapText-text-summarization',
  },
  {
    title: 'ExpenseEase — Personal Expense Tracker',
    points: [
      'Built a web app to track income and expenses with live history and CRUD features.',
      'Designed an intuitive interface for seamless financial record management.',
    ],
    tags: ['ReactJS', 'NodeJS', 'MongoDB', 'MERN'],
    demo: null,
    code: 'https://github.com/diyamittal/expense-tracker',
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <ul className="project-points">
              {project.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-links">
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">Live Demo</a>}
              <a href={project.code} target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
