import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="logo">
        MicroCourses
      </Link>
    </header>
  );
}

export default Header;