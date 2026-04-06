function ContactSection({
  contactItems,
  feedback,
  formErrors,
  formValues,
  onFormSubmit,
  onInputChange
}) {
  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="grid two">
          <div className="card contact-list">
            {contactItems.map((item) => {
              const content = (
                <>
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                  <small>{item.value}</small>
                </>
              );

              if (item.href) {
                return (
                  <a
                    className="contact-item"
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div className="contact-item is-static" key={item.label}>
                  {content}
                </div>
              );
            })}
          </div>

          <form className="card form" onSubmit={onFormSubmit}>
            <label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your Name"
                value={formValues.name}
                onChange={onInputChange}
              />
              <small className={formErrors.name ? "error-msg visible" : "error-msg"}>
                {formErrors.name}
              </small>
            </label>

            <label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your Email"
                value={formValues.email}
                onChange={onInputChange}
              />
              <small className={formErrors.email ? "error-msg visible" : "error-msg"}>
                {formErrors.email}
              </small>
            </label>

            <label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formValues.message}
                onChange={onInputChange}
              ></textarea>
              <small className={formErrors.message ? "error-msg visible" : "error-msg"}>
                {formErrors.message}
              </small>
            </label>

            <button className="btn btn-primary" type="submit">
              <i className="fas fa-paper-plane"></i> Send Message
            </button>

            <p
              className={
                feedback.message
                  ? `form-feedback ${feedback.type} show`
                  : "form-feedback"
              }
            >
              {feedback.message}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
