function BackToTopButton({ onClick, show }) {
  return (
    <button
      className={show ? "back-to-top show" : "back-to-top"}
      type="button"
      aria-label="Back to top"
      onClick={onClick}
    >
      <i className="fas fa-arrow-up"></i>
    </button>
  );
}

export default BackToTopButton;
