import "./Certificates.css";

function Certificates() {
  return (
    <section className="certificates" id="certificates">
      <h2>📜 Certificates</h2>

      <div className="certificate-container">
        <div className="certificate-card">
          <h3>Cloud Computing</h3>
          <p>Great Learning</p>
        </div>

        <div className="certificate-card">
          <h3>Python Flask</h3>
          <p>GUVI</p>
        </div>

        <div className="certificate-card">
          <h3>Cloud Computing Internship</h3>
          <p>Corizo</p>
        </div>

        <div className="certificate-card">
          <h3>Python Data Structures & Algorithms</h3>
          <p>Udemy</p>
        </div>
      </div>
    </section>
  );
}

export default Certificates;