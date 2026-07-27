import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>🚀 My Projects</h2>
      <div className="project-container">
        <div className="project-card">
          <span className="project-icon">✈️</span>
          <h3>Online Flight Reservation System</h3>
          <p>Web-based tour planning and booking application for flight reservations, accommodation, and transit management.</p>
          <h4>Technologies</h4>
          <div className="tech">
            <span>PHP</span>
            <span>MySQL</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
        </div>
        <div className="project-card">
          <span className="project-icon">🩺</span>
          <h3>Smart Skin Disease Prediction</h3>
          <p>AI-powered healthcare application using CNN, Flask, and OpenCV to classify seven skin diseases from uploaded images with high accuracy.</p>
          <h4>Technologies</h4>
          <div className="tech">
            <span>CNN</span>
            <span>Flask</span>
            <span>OpenCV</span>
            <span>MySQL</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;