import '../css/Experience.css';

const experiences = [
  {
    role: 'Research Intern',
    company: 'Institute for Systems Studies and Analyses (ISSA), DRDO',
    duration: 'Jan 2025 – Jun 2025',
    points: [
      'Researched CNN and YOLO architectures for object detection tasks.',
      'Developed a semantic segmentation pipeline using YOLO and SegFormer for a custom icon-based image dataset.',
      'Utilised SAM (Segment Anything Model) to generate high-quality segmentation masks.',
      'Used YOLO-based models for real-time object detection.',
      'Automated the generation of the dataset for raw images, including mask generation, augmentation, and evaluation, enhancing reproducibility and efficiency.',
    ],
  },
];

function Experience() {
  return (
    <section className="experience section" id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <h3>{exp.role}</h3>
              <span className="company">{exp.company}</span>
              <span className="duration">{exp.duration}</span>
              <ul className="exp-points">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
