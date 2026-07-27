import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <p className="contact-subtitle">
        LET'S CONNECT
      </p>

      <h2>Get In Touch</h2>

      <div className="contact-container">

        <a
          href="mailto:keerthanababitha@gmail.com"
          className="contact-card"
        >
          <div className="icon">📧</div>

          <h3>Email</h3>

          <p>keerthanababitha@gmail.com</p>

          <span>Send an Email</span>
        </a>

        <a
          href="https://github.com/github.com/gkeerthana15072004-cyber"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <div className="icon">💻</div>

          <h3>GitHub</h3>

          <p>YOUR_GITHUB_USERNAME</p>

          <span>View GitHub Profile</span>
        </a>

        <a
          href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <div className="icon">💼</div>

          <h3>LinkedIn</h3>

          <p>Keerthana G</p>

          <span>Connect on LinkedIn</span>
        </a>

      </div>

    </section>
  );
}

export default Contact;