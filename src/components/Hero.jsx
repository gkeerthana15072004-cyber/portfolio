import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="content">

        <p className="welcome">
          👋 Hello, I'm
        </p>

        <h1>
          Keerthana <span>G</span>
        </h1>

        <h2>
          MCA Student | Frontend Developer | UI/UX Designer
        </h2>

        <p className="description">
          Passionate about building responsive web applications,
          creating modern UI/UX designs, and developing AI-powered
          solutions using React, Python, Flask, and Machine Learning.
        </p>

        <div className="btn-group">

          <a href="#contact">
            <button className="contact-btn">
              Contact Me
            </button>
          </a>

        </div>

      </div>

      <div className="image">

        <img
          src="/profile.jpg"
          alt="Keerthana G"
        />

      </div>

    </section>
  );
}

export default Hero;