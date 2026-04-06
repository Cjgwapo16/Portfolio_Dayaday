function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="grid two">
          <article className="card">
            <h3><i className="fas fa-user"></i> Who I Am</h3>
            <p>
              I am currently studying BSIT at Western Institute of Technology.
              I like making simple and clean interfaces, and I enjoy turning ideas
              from class into projects that I can actually build and improve.
            </p>
            <ul className="list">
              <li><i className="fas fa-calendar-alt"></i> <strong>Age:</strong> 19 years old</li>
              <li><i className="fas fa-map-marker-alt"></i> <strong>Location:</strong> Leganes, Iloilo, Philippines</li>
              <li><i className="fas fa-graduation-cap"></i> <strong>Course:</strong> BSIT, 2nd Year</li>
              <li><i className="fas fa-desktop"></i> <strong>Interests:</strong> UI/UX, frontend, and prototyping</li>
            </ul>
          </article>

          <article className="card">
            <h3><i className="fas fa-school"></i> Education</h3>
            <ul className="list">
              <li><i className="fas fa-university"></i> Western Institute of Technology - BSIT, 2nd Year</li>
              <li><i className="fas fa-school"></i> Leganes National High School - Senior High School Graduate, 2024</li>
              <li><i className="fas fa-school"></i> Leganes National High School - Junior High School, 2022</li>
              <li><i className="fas fa-book"></i> Leganes Central Elementary School - Elementary, 2018</li>
            </ul>
            <blockquote className="quote">
              I prefer projects that are simple, useful, and easy for people to understand.
            </blockquote>
          </article>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
