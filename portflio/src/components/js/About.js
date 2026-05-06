import '../css/About.css';

function About() {
  return (
    <section className="about section" id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-avatar">👩💻</div>
        <div className="about-text">
          <p>
            A self-motivated and detail-oriented Computer Science student with strong foundations in
            software development and machine learning. Experienced in real-world computer vision
            projects, including object detection and semantic segmentation.
          </p>
          <p>
            Passionate about problem-solving and continuously enhancing skills through hands-on
            projects and coding challenges.
          </p>
          <a href="#contact" className="btn btn-primary">Let's Talk</a>
        </div>
      </div>
    </section>
  );
}

export default About;
