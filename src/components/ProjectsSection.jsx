function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects">
          <article className="project card">
            <div className="mock mock-todo">
              <h3>Awesome Todos</h3>
              <div className="mock-input">
                <span>Enter a new task...</span>
                <span>Add Task</span>
              </div>
              <div className="mock-item"><span>Finish the layout</span><i className="fas fa-trash"></i></div>
              <div className="mock-item"><span>Check the colors</span><i className="fas fa-trash"></i></div>
            </div>

            <div>
              <p className="project-kicker">Practice Project</p>
              <h3>Awesome Todos</h3>
              <p>
                I built this project to practice basic CRUD actions like adding,
                checking, and deleting tasks. It also helped me improve my layout
                and styling skills.
              </p>
              <div className="pills tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>CRUD</span>
                <span>Responsive Design</span>
              </div>
              <a
                className="link-btn"
                href="https://awesometodos-497l.onrender.com/"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fas fa-arrow-up-right-from-square"></i> Live Demo
              </a>
            </div>
          </article>

          <article className="project card">
            <div className="mock mock-portfolio">
              <small>FRANCIS CJ</small>
              <h3>Portfolio Preview</h3>
              <p>This website shows my background, skills, and the projects I want to keep improving.</p>
              <div className="mock-avatar"><i className="fas fa-user"></i></div>
            </div>

            <div>
              <p className="project-kicker">Personal Website</p>
              <h3>My Portfolio</h3>
              <p>
                This portfolio is a one-page website that introduces me, shows my
                current skills, and gives a quick view of the work I have done so far.
              </p>
              <div className="pills tags">
                <span>React</span>
                <span>Vite</span>
                <span>CSS</span>
                <span>UI Design</span>
                <span>Single Page Layout</span>
              </div>
              <a className="link-btn" href="#home">
                <i className="fas fa-up-right-from-square"></i> Portfolio View
              </a>
            </div>
          </article>

          <article className="project card">
            <div className="mock mock-slides">
              <img src="/presentation-deck.png" alt="Quickserv Iloilo presentation preview" />
            </div>

            <div>
              <p className="project-kicker">School Presentation</p>
              <h3>Google Slides Deck</h3>
              <p>
                This is one of the presentation projects I worked on for school.
                It focuses on organizing information clearly and presenting it in
                a simple visual way.
              </p>
              <div className="pills tags">
                <span>Google Slides</span>
                <span>Presentation</span>
                <span>Academic Work</span>
                <span>Visual Communication</span>
              </div>
              <a
                className="link-btn"
                href="https://docs.google.com/presentation/d/1vEGn5qi893pGUi6llOHpxeVpNrJEN9fhmCYxFYr9pqw/edit?slide=id.g278bb9d625c_0_43#slide=id.g278bb9d625c_0_43"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fas fa-up-right-from-square"></i> Open Presentation
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
