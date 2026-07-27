import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <div className="about-text">
          <p>
            I'm <strong>Keerthana G</strong>, an MCA student at 
            <strong> Dr. Mahalingam College of Engineering and Technology</strong>, 
            Pollachi. I'm passionate about <strong>Cloud Computing</strong>, 
            <strong> Python</strong>, and <strong>UI/UX Design</strong>.
          </p>

          <p>
            I have a strong foundation in <strong>Java</strong>, <strong>Python</strong>, 
            and modern web technologies. I enjoy creating intuitive digital experiences 
            that solve real-world problems.
          </p>

          <p>
            I'm currently exploring <strong>Machine Learning</strong> and 
            <strong>AI-powered applications</strong> to build intelligent solutions.
          </p>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">🎓</span>
              <span className="stat-label">MCA Student</span>
            </div>
            <div className="stat">
              <span className="stat-number">2</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-number">4</span>
              <span className="stat-label">Certificates</span>
            </div>
          </div>
        </div>

        <div className="about-image">
          <div className="about-emoji">👩‍💻</div>
        </div>
      </div>
    </section>
  );
}

export default About;