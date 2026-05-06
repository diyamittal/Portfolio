import '../css/Contact.css';

function Contact() {
  return (
    <section className="contact section" id="contact">
      <h2 className="section-title">Contact Me</h2>
      <div className="contact-links">
        <a href="https://github.com/diyamittal" target="_blank" rel="noreferrer">
          <span className="contact-icon">🐙</span> GitHub
        </a>
        <a href="https://www.linkedin.com/in/diya-mittal-aa21a8228/" target="_blank" rel="noreferrer">
          <span className="contact-icon">💼</span> LinkedIn
        </a>
        <a href="https://mail.google.com/mail/?view=cm&to=mittal22.diya@gmail.com" target="_blank" rel="noreferrer">
          <span className="contact-icon">📧</span> Email
        </a>
      </div>
    </section>
  );
}

export default Contact;
