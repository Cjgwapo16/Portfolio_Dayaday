function Header({
  activeSection,
  headerScrolled,
  menuOpen,
  onCloseMenu,
  onToggleMenu,
  onToggleTheme,
  sectionLinks,
  theme
}) {
  return (
    <header className={headerScrolled ? "header scrolled" : "header"}>
      <nav className="nav container">
        <a className="logo" href="#home" onClick={onCloseMenu}>FRANCIS CJ</a>

        <ul className={menuOpen ? "nav-links show" : "nav-links"}>
          {sectionLinks.map((link) => (
            <li key={link.id}>
              <a
                className={activeSection === link.id ? "nav-link active" : "nav-link"}
                href={`#${link.id}`}
                onClick={onCloseMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
          >
            <i className={theme === "dark" ? "fas fa-sun" : "fas fa-moon"}></i>
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <button
            className="menu-btn"
            type="button"
            aria-label="Toggle menu"
            onClick={onToggleMenu}
          >
            <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
