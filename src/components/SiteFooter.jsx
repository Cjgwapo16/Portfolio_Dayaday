function SiteFooter({ currentYear }) {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <p>&copy; {currentYear} Francis CJ Dayaday. Built as a personal React portfolio.</p>
        <div className="social-links">
          <a href="mailto:cjdayaday@gmail.com" aria-label="Email Francis CJ Dayaday">
            <i className="fas fa-envelope"></i>
          </a>
          <a
            href="https://github.com/Cjgwapo16"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Francis CJ Dayaday on GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
