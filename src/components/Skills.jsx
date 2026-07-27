import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>💻 My Skills</h2>

      <div className="skills-container">
        <div className="skill-card"><span className="skill-icon">☕</span><h3>Java</h3></div>
        <div className="skill-card"><span className="skill-icon">🐍</span><h3>Python</h3></div>
        <div className="skill-card"><span className="skill-icon">⚛️</span><h3>React</h3></div>
        <div className="skill-card"><span className="skill-icon">🌐</span><h3>HTML</h3></div>
        <div className="skill-card"><span className="skill-icon">🎨</span><h3>CSS</h3></div>
        <div className="skill-card"><span className="skill-icon">🗄️</span><h3>MySQL</h3></div>
        <div className="skill-card"><span className="skill-icon">🔥</span><h3>Flask</h3></div>
        <div className="skill-card"><span className="skill-icon">🤖</span><h3>Machine Learning</h3></div>
        <div className="skill-card"><span className="skill-icon">🖼️</span><h3>OpenCV</h3></div>
        <div className="skill-card"><span className="skill-icon">🎯</span><h3>Figma</h3></div>
      </div>
    </section>
  );
}

export default Skills;