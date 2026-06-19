export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>© {year} Hassan Badawy</span>
      <span>Cairo, EG</span>
    </footer>
  );
}
