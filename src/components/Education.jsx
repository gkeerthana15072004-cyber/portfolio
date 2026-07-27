import "./Education.css";

function Education() {
  return (
    <section className="education" id="education">

      <p className="education-subtitle">
        MY ACADEMIC JOURNEY
      </p>

      <h2>Education</h2>

      <div className="timeline">

        <div className="timeline-item">
          <div className="dot"></div>

          <div className="education-card">
            <span className="tag">POSTGRADUATE</span>

            <h3>Master of Computer Applications (MCA)</h3>

            <h4>Dr. Mahalingam College of Engineering and Technology</h4>

            <p>Anna University</p>

            <small>2025 - 2027</small>
          </div>
        </div>

        <div className="timeline-item">
          <div className="dot"></div>

          <div className="education-card">
            <span className="tag">UNDERGRADUATE</span>

            <h3>B.Sc Computer Science</h3>

            <h4>NGM College, Pollachi</h4>

            <p>Bharathiar University</p>

            <small>2022 - 2025</small>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Education;