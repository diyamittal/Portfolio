import '../css/Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Python']
  },
  {
    title: 'Core Skills',
    skills: ['Data Structures and Algorithms', 'OOPS', 'Operating Systems', 'DBMS']
  },
  {
    title: 'AI & ML Tools',
    skills: ['Machine Learning', 'OpenCV', 'LabelImg', 'LabelMe', 'YOLO', 'SegFormer', 'SAM', 'Data Augmentation']
  },
  {
    title: 'UI Frameworks',
    skills: ['HTML', 'CSS', 'Javascript', 'Typescript', 'React.js', 'Node.js', 'Express.js']
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL']
  },
  {
    title: 'Developer Tools',
    skills: ['VS Code', 'GitHub', 'Jupyter Notebook', 'Anaconda']
  }
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div className="skill-category" key={index}>
            <h3 className="category-title">{category.title}</h3>
            <div className="skills-tags">
              {category.skills.map((skill, i) => (
                <span className="skill-tag" key={i}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
