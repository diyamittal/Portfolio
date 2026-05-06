import '../css/Hero.css';

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Diya Mittal</h1>
        <h2 className="hero-title">Full Stack Developer</h2>
        <p className="hero-desc">
          I build beautiful, responsive web applications with modern technologies.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
