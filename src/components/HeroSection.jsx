import heroShape from "../assets/hero-shape.svg";

function HeroSection({ typedRole }) {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid container">
        <div>
          <span className="badge">
            <i className="fas fa-laptop-code"></i> 2nd Year BSIT Student
          </span>
          <h1>Hello, I&apos;m <span>Francis CJ Dayaday</span></h1>
          <p className="role"><span>{typedRole}</span></p>
          <p className="lead">
            I am a 19-year-old student from Leganes, Iloilo who enjoys UI design,
            front-end coding, and learning through small personal projects.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#contact">
              <i className="fas fa-paper-plane"></i> Contact Me
            </a>
            <a className="btn btn-outline" href="#projects">
              <i className="fas fa-code"></i> See Projects
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <img className="hero-accent" src={heroShape} alt="" aria-hidden="true" />
          <img src="/profile.png" alt="Francis CJ Dayaday" />
        </div>
      </div>

      <div className="scroll-indicator">
        Scroll Down <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  );
}

export default HeroSection;
