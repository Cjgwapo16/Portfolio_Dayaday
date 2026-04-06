function SkillsSection({ skillItems, skillsVisible, strengthItems, toolItems }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="grid two">
          <article className="card">
            <h3><i className="fas fa-toolbox"></i> Tools I Use</h3>
            <div className="pills">
              {toolItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <h4>Current Skill Level</h4>
            {skillItems.map((skill) => (
              <div className="meter" key={skill.name}>
                <div>
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <b style={{ width: skillsVisible ? `${skill.level}%` : "0%" }}></b>
              </div>
            ))}
          </article>

          <article className="card">
            <h3><i className="fas fa-lightbulb"></i> Strengths</h3>
            <div className="pills">
              {strengthItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <p className="tool-note">
              <i className="fas fa-note-sticky"></i> I usually use Figma for layouts,
              Canva for visuals, and VS Code when practicing HTML, CSS, and JavaScript.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
